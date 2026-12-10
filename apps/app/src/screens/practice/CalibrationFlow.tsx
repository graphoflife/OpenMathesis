/**
 * Calibration of one area (PLAN.md 8.5): problems from different school
 * years, one answer each, no help, neutral feedback, and "Not learned yet".
 * The learner is saved after every answer; leaving in the middle only means
 * the next session calibrates again. More areas are calibrated at the start of
 * later sessions, not in one long test.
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
import { engineContext, getCurriculum, type ProblemResult } from '../../learning/engine.ts'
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
}

/** The next calibration problem, or the end of the area. */
function step(
  run: Omit<Run, 'view'>,
  rng: Rng,
  ctx: EngineContext,
  save: LearnerHandle['save'],
): Run {
  const curriculum = getCurriculum()
  const picked = run.cal.done ? undefined : nextCalibrationItem(curriculum, run.cal, rng)
  // A listening level without the voice it needs becomes another level or generator.
  const choice = picked && usableChoice(picked, (lang) => platform.speech.canSpeak(lang))
  if (!choice) {
    const learner = finishCalibration(curriculum, run.learner, run.cal, ctx)
    save(learner)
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
    cal: startCalibration(area, engineContext(schoolYear), classStart),
    recent: [],
    view: { kind: 'intro' },
  }))
  const { view } = run
  const total = maxCalibrationItems(engineContext(schoolYear).schoolYear)

  const settled = (result: ProblemResult) => {
    if (view.kind !== 'problem') return
    const ctx = engineContext(schoolYear)
    const attempt = attemptOf(view.instance, view.choice.skill, result, ctx)
    const out = recordCalibration(getCurriculum(), run.learner, run.cal, attempt, ctx)
    save(out.learner)
    const after = { ...run, learner: out.learner, cal: out.calibration }
    // "Not learned yet" moves on at once; otherwise the student taps Next.
    setRun(result.notLearned ? step(after, rng, ctx, save) : after)
  }

  const next = () => setRun(step(run, rng, engineContext(schoolYear), save))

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
    let learner =
      run.cal.responses.length > 0
        ? finishCalibration(curriculum, run.learner, run.cal, ctx)
        : placeUnasked(curriculum, run.learner, area, ctx, classStart)
    for (const other of otherAreas) {
      learner = placeUnasked(curriculum, learner, other, ctx, startOf(other))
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
          </div>
        </Card>
      ) : view.kind === 'problem' ? (
        <ProblemView
          key={view.n}
          gen={GENERATORS.get(view.choice.generator)!}
          instance={view.instance}
          calibration
          onSettled={settled}
          onNext={next}
        />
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
