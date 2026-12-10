/**
 * Calibration of one area (PLAN.md 8.5): problems from different school
 * years, one answer each, no help, neutral feedback, and "Not learned yet".
 * The learner is saved after every answer; leaving in the middle only means
 * the next session calibrates again. One check per subject (PLAN.md 18 A): the
 * subject's other areas are placed from this one (`placeLike`); other subjects
 * are checked when they are started.
 */
import { ArrowLeft, Compass } from 'lucide-react'
import { useState } from 'react'
import { createRng, type Rng } from '@openmathesis/core'
import {
  finishCalibration,
  maxCalibrationItems,
  nextCalibrationItem,
  recordCalibration,
  startCalibration,
  startFromZero,
  placeLike,
  placeUnasked,
  type CalibrationState,
  type Choice,
  type EngineContext,
  type LearnerState,
} from '@openmathesis/engine'
import type { Instance } from '@openmathesis/pack-sdk'
import { Button, Card, IconButton } from '@openmathesis/ui'
import { Page } from '../../components/Page.tsx'
import { useApp } from '../../data/StoreProvider.tsx'
import { selectActiveProfile } from '../../data/store.ts'
import { useT } from '../../i18n/I18nProvider.tsx'
import {
  engineContext,
  getCurriculum,
  subjectAreas,
  subjectOfTopic,
  type ProblemResult,
} from '../../learning/engine.ts'
import { attemptOf, GENERATORS, instanceFor, usableChoice } from '../../learning/packContent.ts'
import type { LearnerHandle } from '../../learning/useLearner.ts'
import { platform, randomId } from '../../platform/index.ts'
import { goBack } from '../../router.ts'
import { ProblemView } from './ProblemView.tsx'
import { ProgressRing } from './ProgressRing.tsx'
import styles from './PracticeScreen.module.css'

type View =
  | { kind: 'intro' }
  | { kind: 'problem'; n: number; choice: Choice; instance: Instance }
  | { kind: 'done' }

interface Run {
  readonly learner: LearnerState
  readonly cal: CalibrationState
  readonly recent: readonly Instance[]
  readonly view: View
  /** "Noch nicht gelernt" in a row: from two on, starting from zero is offered. */
  readonly notLearned: number
}

/** "Noch nicht gelernt" this many times in a row offers to start from zero instead. */
const ZERO_OFFER_AFTER = 2

/** The areas of the subject an area belongs to. */
function areasOfSubject(area: string): Set<string> {
  const topic = getCurriculum().areas.get(area)?.topics[0]
  const subject = topic ? subjectOfTopic(topic) : undefined
  return new Set(subject ? subjectAreas(subject) : [area])
}

/**
 * The area's answers become its placement, and the subject's other areas are placed from them
 * (one check per subject); areas of other subjects wait for their own check.
 */
function placeAll(
  learner: LearnerState,
  cal: CalibrationState,
  otherAreas: readonly string[],
  ctx: EngineContext,
  startOf: (area: string) => { g: number; sd: number } | undefined,
): LearnerState {
  const curriculum = getCurriculum()
  const same = areasOfSubject(cal.area)
  let next =
    cal.responses.length > 0
      ? finishCalibration(curriculum, learner, cal, ctx)
      : placeUnasked(curriculum, learner, cal.area, ctx, startOf(cal.area))
  for (const other of otherAreas) {
    if (same.has(other)) next = placeLike(curriculum, next, other, ctx, cal, startOf(other))
  }
  return next
}

/** The next calibration problem, or the end of the area. */
function step(
  run: Omit<Run, 'view'>,
  rng: Rng,
  ctx: EngineContext,
  done: (cal: CalibrationState, learner: LearnerState) => LearnerState,
): Run {
  const curriculum = getCurriculum()
  const picked = run.cal.done ? undefined : nextCalibrationItem(curriculum, run.cal, rng)
  // A listening level without the voice it needs becomes another level or generator.
  const choice = picked && usableChoice(picked, (lang) => platform.speech.canSpeak(lang))
  if (!choice) {
    const learner = done(run.cal, run.learner)
    return { ...run, learner, view: { kind: 'done' } }
  }
  const instance = instanceFor(choice, undefined, run.recent, randomId, ctx.now)
  return {
    ...run,
    recent: [...run.recent.slice(-3), instance],
    view: { kind: 'problem', n: run.cal.responses.length + 1, choice, instance },
  }
}

/** How sure the teacher's starting point is, in school years (the plain prior has 1.5). */
const CLASS_START_SD = 1

export function CalibrationFlow({
  area,
  otherAreas = [],
  handle,
  onDone,
}: {
  area: string
  /** The subject's other areas still to calibrate: skipping skips them too. */
  otherAreas?: readonly string[]
  handle: LearnerHandle
  onDone: () => void
}) {
  const t = useT()
  const { schoolYear, save } = handle
  // The teacher's starting point for the class narrows the prior (PLAN.md 8.5).
  const link = useApp(selectActiveProfile)?.classLink
  const startOf = (a: string) => {
    const g = link?.start?.[a]
    return g === undefined ? undefined : { g, sd: CLASS_START_SD }
  }
  const classStart = startOf(area)
  const [rng] = useState(() => createRng(randomId()))
  const [run, setRun] = useState<Run>(() => ({
    learner: handle.learner,
    cal: startCalibration(getCurriculum(), area, engineContext(schoolYear), classStart),
    recent: [],
    view: { kind: 'intro' },
    notLearned: 0,
  }))
  const finish = (cal: CalibrationState, learner: LearnerState) => {
    const placed = placeAll(learner, cal, otherAreas, engineContext(schoolYear), startOf)
    save(placed)
    return placed
  }
  const { view } = run
  const total = maxCalibrationItems(engineContext(schoolYear).schoolYear)

  const settled = (result: ProblemResult) => {
    if (view.kind !== 'problem') return
    const ctx = engineContext(schoolYear)
    const attempt = attemptOf(view.instance, view.choice.skill, result, ctx)
    const out = recordCalibration(getCurriculum(), run.learner, run.cal, attempt, ctx)
    save(out.learner)
    const after = {
      ...run,
      learner: out.learner,
      cal: out.calibration,
      notLearned: result.notLearned ? run.notLearned + 1 : 0,
    }
    // "Not learned yet" moves on at once; otherwise the student taps Next.
    setRun(result.notLearned ? step(after, rng, ctx, finish) : after)
  }

  const next = () => setRun(step(run, rng, engineContext(schoolYear), finish))

  /** "Ich kann schon viel": the check starts one spread above the usual guess. */
  const ahead = () => {
    const ctx = engineContext(schoolYear)
    setRun(
      step(
        { ...run, cal: startCalibration(getCurriculum(), area, ctx, classStart, true) },
        rng,
        ctx,
        finish,
      ),
    )
  }

  /**
   * "Skip the rest" during the test: the answers so far and the prior (school
   * year or the teacher's starting point) are the estimate; the feed corrects it
   * as the student practises (PLAN.md 8.5). There is no skip before the first
   * answer: with no answers the prior alone would mark skills as probably
   * secure (user, 2026-12-10); "I start from zero" is the way to start at once.
   */
  const skip = () => {
    const ctx = engineContext(schoolYear)
    const curriculum = getCurriculum()
    let learner = placeAll(run.learner, run.cal, otherAreas, ctx, startOf)
    const same = areasOfSubject(area)
    for (const other of otherAreas) {
      if (!same.has(other)) learner = placeUnasked(curriculum, learner, other, ctx, startOf(other))
    }
    save(learner)
    onDone()
  }

  /** "I start from zero": every area of the subject begins at its first skills, no test. */
  const fromZero = () => {
    const ctx = engineContext(schoolYear)
    const curriculum = getCurriculum()
    let learner = run.learner
    for (const a of [area, ...otherAreas]) learner = startFromZero(curriculum, learner, a, ctx)
    save(learner)
    onDone()
  }

  return (
    <Page width="narrow" className={styles.page}>
      <header className={styles.top}>
        <IconButton
          label={t('common.back')}
          icon={<ArrowLeft aria-hidden="true" />}
          onClick={() => goBack()}
        />
        <h1 className={styles.skill}>{t('calibration.title')}</h1>
        {view.kind === 'problem' ? (
          <Button variant="ghost" onClick={skip} data-skip-calibration>
            {t('calibration.skipRest')}
          </Button>
        ) : null}
        {view.kind === 'problem' ? (
          <ProgressRing
            done={run.cal.responses.length}
            total={total}
            label={t('calibration.progress')}
          />
        ) : null}
      </header>

      {view.kind === 'intro' ? (
        <Card padding="lg" className={styles.roundDone} data-calibration-intro>
          <Compass aria-hidden="true" className={styles.bigIcon} />
          <h2 className={styles.lessonTitle}>{t('calibration.introTitle')}</h2>
          <p>{t('calibration.introBody')}</p>
          <p>{t('calibration.introHint')}</p>
          <div className={styles.actions}>
            <Button onClick={fromZero} data-from-zero>
              {t('calibration.fromZero')}
            </Button>
            <Button onClick={next} autoFocus data-find-level>
              {t('calibration.start')}
            </Button>
            <Button variant="secondary" onClick={ahead} data-know-much>
              {t('calibration.knowMuch')}
            </Button>
          </div>
        </Card>
      ) : view.kind === 'problem' ? (
        <>
          {run.notLearned >= ZERO_OFFER_AFTER ? (
            <Card padding="lg" className={styles.tryIntro} data-zero-offer>
              <p>{t('calibration.zeroOffer')}</p>
              <Button onClick={fromZero} data-from-zero>
                {t('calibration.fromZero')}
              </Button>
            </Card>
          ) : null}
          <ProblemView
            key={view.n}
            gen={GENERATORS.get(view.choice.generator)!}
            instance={view.instance}
            calibration
            onSettled={settled}
            onNext={next}
          />
        </>
      ) : (
        <Card padding="lg" className={styles.roundDone} data-calibration-done>
          <h2 className={styles.lessonTitle}>{t('calibration.doneTitle')}</h2>
          <p>{t('calibration.doneBody')}</p>
          <div className={styles.actions}>
            <Button onClick={onDone} autoFocus>
              {t('calibration.continue')}
            </Button>
          </div>
        </Card>
      )}
    </Page>
  )
}
