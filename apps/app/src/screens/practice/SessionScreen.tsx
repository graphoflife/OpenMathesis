/**
 * A practice session driven by the learning engine (PLAN.md 8.3, 8.4): the
 * scheduler picks every problem, the learner model learns from every answer
 * and is saved after each one. Three misses on a skill offer its lesson; the
 * end shows a summary of what was learned. A session can always be left:
 * leaving shows the summary of what was done so far.
 * No countdown, no score, no rank (PLAN.md 3.3). What comes after what is
 * decided in learning/session.ts; this screen shows it, saves and celebrates.
 */
import { BookOpen, Calculator } from 'lucide-react'
import { useMemo, useState } from 'react'
import { createRng, hasTool, localize } from '@openmathesis/core'
import { subjectById } from '@openmathesis/subjects'
import {
  collectAfterRound,
  expectedMs,
  recordExpansion,
  skillLevel,
  skipRule,
  type SessionPlan,
  type SessionSummary,
  type SkipLimit,
} from '@openmathesis/engine'
import { Button, Card, IconButton, useToast } from '@openmathesis/ui'
import { BackButton, Page } from '../../components/Page.tsx'
import { useApp } from '../../data/StoreProvider.tsx'
import { selectActiveProfile, selectSettings } from '../../data/store.ts'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import {
  engineContext,
  getCurriculum,
  offerChoice,
  type ProblemResult,
  skillDef,
  subjectOfTopic,
} from '../../learning/engine.ts'
import { contentToolkit, GENERATORS, lessonFor } from '../../learning/packContent.ts'
import { schedulerSource, scriptSource, type Script } from '../../learning/feed.ts'
import {
  advance,
  closeFeed,
  lessonDone,
  openAgain,
  openFeed,
  settleProblem,
  skipProblem,
  wordShown,
  type Feed,
  type ProblemStep,
} from '../../learning/session.ts'
import type { LearnerHandle } from '../../learning/useLearner.ts'
import { randomId } from '../../platform/index.ts'
import { RechenblattPanel } from '../../rechenblatt/RechenblattPanel.tsx'
import rechenblatt from '../../rechenblatt/Rechenblatt.module.css'
import { goBack } from '../../router.ts'
import { spaceOf } from '../../personal/Board.tsx'
import { stickerCatalog, type StickerEntry } from '../../personal/catalog.ts'
import { useReward } from '../../personal/Reward.tsx'
import { ProblemView } from './ProblemView.tsx'
import { ProgressRing } from './ProgressRing.tsx'
import { SessionSummaryView } from './SessionSummaryView.tsx'
import { LessonFlow } from './LessonFlow.tsx'
import { TheoryDeck } from './TheoryDeck.tsx'
import { WordIntro } from './WordIntro.tsx'
import { ExplainContext, type ExplainContextValue } from './Steps.tsx'
import styles from './PracticeScreen.module.css'

export function SessionScreen({
  plan,
  title,
  handle,
  script,
  onItemDone,
  onDone,
  doneLabel,
  taught = [],
}: {
  plan: SessionPlan
  title: string
  handle: LearnerHandle
  /** Fixed problems instead of the scheduler's (playlists); no "again" at the end. */
  script?: Script
  /** Called with the index of each problem once it is answered. */
  onItemDone?: (index: number) => void
  /** What the end of the session leads to (a class session: the export code). */
  onDone?: () => void
  doneLabel?: string
  /** Skills whose theory was just shown before the session. */
  taught?: readonly string[]
}) {
  const t = useT()
  const locale = useLocale()
  const toast = useToast()
  const { rewards, choice: choiceSetting } = useApp(selectSettings)
  const role = useApp((s) => s.device.role)
  const activeProfile = useApp(selectActiveProfile)
  const updateProfile = useApp((s) => s.updateProfile)
  const installedThemes = useApp((s) => s.themes)
  const { celebrate, burst } = useReward()
  const curriculum = getCurriculum()
  const { schoolYear, save } = handle
  const now = () => engineContext(schoolYear)
  const toolkit = useMemo(() => contentToolkit(locale), [locale])
  const [rng] = useState(() => createRng(randomId()))
  const [source] = useState(() => (script ? scriptSource(script) : schedulerSource))
  const drawing = { source, rng }
  const [feed, setFeed] = useState(() => openFeed(handle.learner, plan, taught, drawing, now()))
  /** A sticker that turned up after this round (phase 7). */
  const [found, setFound] = useState<StickerEntry | undefined>()
  const [showLesson, setShowLesson] = useState(false)
  /** The Rechenblatt beside the problems; `focus` when opened with a keyboard and mouse. */
  const [sheet, setSheet] = useState<{ focus: boolean } | undefined>()
  const { view } = feed

  const toggleSheet = () => {
    if (sheet) return closeSheet()
    setSheet({ focus: window.matchMedia('(pointer: fine)').matches })
  }
  const closeSheet = () => {
    setSheet(undefined)
    document.querySelector<HTMLElement>('[data-rechenblatt-toggle]')?.focus()
  }

  /** The next state of the session: the learner is saved, and the end may bring a sticker. */
  const show = (next: Feed) => {
    if (next.learner !== feed.learner) save(next.learner)
    if (next.view !== view && next.view.kind === 'summary') {
      setShowLesson(false)
      setFound(role === 'student' ? collect(next.view.summary) : undefined)
    }
    setFeed(next)
  }

  /** Effort of the round toward a surprise sticker (engine collect.ts); never for a teacher. */
  const collect = (summary: SessionSummary): StickerEntry | undefined => {
    if (!activeProfile) return undefined
    const space = spaceOf(activeProfile)
    const catalog = stickerCatalog(installedThemes)
    const out = collectAfterRound(
      space,
      {
        attempts: summary.items,
        persisted: summary.persisted,
        mastered: summary.mastered.length,
        day: now().day,
      },
      [...catalog.keys()],
      rng,
    )
    void updateProfile(activeProfile.id, { space: { ...space, ...out.state } })
    const sticker = out.found ? catalog.get(out.found) : undefined
    if (sticker) celebrate('collect')
    return sticker
  }

  const next = () => show(advance(feed, drawing, now()))

  const settled = (problem: ProblemStep, result: ProblemResult) => {
    const { feed: after, step } = settleProblem(feed, problem, result, now())
    show(after)
    onItemDone?.(feed.served - 1)
    const mastered = step.events.filter((e) => e.kind === 'mastered')
    if (mastered.length) celebrate('mastered')
    else if (result.result !== 'missed' && !result.notLearned) celebrate('correct')
    if (rewards !== 'off') {
      for (const event of mastered) {
        const names = skillDef(event.skill)?.names
        if (names) toast.show(t('session.mastered', { skill: localize(names, locale) }))
      }
    }
    if (step.suggestBreak === 'time') toast.show(t('session.breakTime'))
    if (step.suggestBreak === 'tired') toast.show(t('session.breakTired'))
  }

  // The teacher's limit for this student; a teacher practising has none (PLAN.md 8.4).
  const skipLimit: SkipLimit = role === 'teacher' ? 0 : (activeProfile?.skipLimit ?? 0)
  const skipOffer =
    view.kind === 'problem'
      ? skipRule(
          skipLimit,
          expectedMs(curriculum, view.choice.generator, view.choice.level),
          feed.served,
          feed.skipped,
        )
      : { offered: false, afterMs: 0 }

  const leave = () => {
    if (view.kind === 'summary' || view.kind === 'empty' || feed.session.items.length === 0) {
      goBack()
    } else show(closeFeed(feed, !feed.session.over, now()))
  }

  const explain: ExplainContextValue = {
    t: toolkit,
    locale,
    generators: GENERATORS,
    known: (skill) => {
      const level = skillLevel(curriculum, feed.learner, skill, now()).level
      return level === 'secure' || level === 'mastered'
    },
    onExpandKnown: (skill) => {
      const learner = recordExpansion(feed.learner, skill, now().day)
      show({ ...feed, learner })
    },
  }

  const lesson = view.kind === 'problem' ? lessonFor(view.choice.skill) : undefined
  const roundItems = plan.items ?? 10
  const done = feed.session.items.length
  // Fact skills train recall, so the Rechenblatt is not offered beside them (decision log, phase 4).
  const itemSkill = view.kind === 'problem' ? skillDef(view.choice.skill) : undefined
  const factItem = itemSkill?.kind === 'fact'
  // The Rechenblatt is a tool of some subjects (maths), not beside the items of others (NMG).
  const itemSubject = itemSkill && subjectOfTopic(itemSkill.topic)
  const withSheet =
    itemSkill === undefined ||
    (itemSubject !== undefined && hasTool(subjectById(itemSubject), 'rechenblatt'))
  const sheetOffered = view.kind !== 'summary' && !factItem && withSheet
  const sheetOpen = sheet !== undefined && sheetOffered

  return (
    <ExplainContext.Provider value={explain}>
      <div className={sheetOpen ? rechenblatt.withPanel : undefined}>
        <Page
          width="narrow"
          className={view.kind === 'problem' && !showLesson ? styles.fit : styles.page}
        >
          <header className={styles.top}>
            <BackButton variant="plain" onClick={leave} />
            <h1 className={styles.skill}>{title}</h1>
            {sheetOffered ? (
              <IconButton
                label={t('rechenblatt.title')}
                aria-expanded={sheetOpen}
                icon={<Calculator aria-hidden="true" />}
                onClick={toggleSheet}
                data-rechenblatt-toggle
              />
            ) : null}
            {lesson ? (
              <IconButton
                label={t('practice.lesson')}
                aria-pressed={showLesson}
                icon={<BookOpen aria-hidden="true" />}
                onClick={() => setShowLesson(!showLesson)}
              />
            ) : null}
            {view.kind !== 'problem' ? null : plan.mode === 'rounds' ? (
              <ProgressRing
                done={done}
                total={roundItems}
                label={t('practice.progress', {
                  done: Math.min(done + 1, roundItems),
                  total: roundItems,
                })}
              />
            ) : feed.progress !== undefined ? (
              <ProgressRing
                done={Math.round(feed.progress * 100)}
                total={100}
                label={t('session.progressTimed')}
              />
            ) : (
              <span className={styles.count} data-session-count>
                {t('session.count', { count: done })}
              </span>
            )}
          </header>

          {showLesson && lesson && view.kind === 'problem' ? (
            <TheoryDeck
              overlay
              lessons={[lesson]}
              title={localize(lesson.names, locale)}
              doneLabel={t('theory.back')}
              onDone={() => setShowLesson(false)}
            />
          ) : null}

          {view.kind === 'problem' ? (
            // Hidden, not unmounted, while the lesson is open: the answer typed so far stays.
            <div hidden={showLesson} className={styles.problemHost}>
              <ProblemView
                key={view.n}
                gen={GENERATORS.get(view.choice.generator)!}
                instance={view.instance}
                choice={choiceSetting !== 'off' && offerChoice(view.instance, view.choice.skill)}
                guided={view.guided === true}
                onSettled={(result) => settled(view, result)}
                onNext={next}
                {...(skipOffer.offered
                  ? {
                      skip: {
                        afterMs: skipOffer.afterMs,
                        onSkip: () => show(skipProblem(feed, drawing, now())),
                      },
                    }
                  : {})}
              />
            </div>
          ) : view.kind === 'word' ? (
            <WordIntro
              key={view.problem.n}
              instance={view.problem.instance}
              onDone={() => show(wordShown(feed, view, drawing, now()))}
            />
          ) : view.kind === 'offer' ? (
            <LessonOffer
              skill={view.skill}
              onShow={() => show({ ...feed, view: { kind: 'theory', skill: view.skill } })}
              onSkip={next}
            />
          ) : view.kind === 'lesson' ? (
            <LessonFlow
              key={`${view.skill}-lesson`}
              lesson={lessonFor(view.skill)!}
              title={localize(skillDef(view.skill)?.names ?? lessonFor(view.skill)!.names, locale)}
              {...(view.attempt ? { attempt: view.attempt } : {})}
              onDone={(read) => show(lessonDone(feed, view, read, drawing, now()))}
            />
          ) : view.kind === 'theory' ? (
            <TheoryDeck
              overlay
              lessons={[lessonFor(view.skill)!]}
              title={localize(skillDef(view.skill)?.names ?? lessonFor(view.skill)!.names, locale)}
              onDone={next}
            />
          ) : view.kind === 'summary' ? (
            <SessionSummaryView
              summary={view.summary}
              {...(found ? { found } : {})}
              {...(script ? {} : { onAgain: () => show(openAgain(feed, drawing, now())) })}
              onDone={onDone ?? (() => goBack())}
              {...(doneLabel ? { doneLabel } : {})}
            />
          ) : (
            <Card padding="lg" className={styles.roundDone}>
              <p>{t('session.empty')}</p>
              <div className={styles.actions}>
                <Button onClick={onDone ?? (() => goBack())} autoFocus>
                  {doneLabel ?? t('practice.backToOverview')}
                </Button>
              </div>
            </Card>
          )}
        </Page>
        {sheet && sheetOpen ? (
          <RechenblattPanel onClose={closeSheet} autoFocus={sheet.focus} />
        ) : null}
        {burst}
      </div>
    </ExplainContext.Provider>
  )
}

/** After three misses on a skill: its lesson, offered and never forced (PLAN.md 8.3). */
function LessonOffer({
  skill,
  onShow,
  onSkip,
}: {
  skill: string
  onShow: () => void
  onSkip: () => void
}) {
  const t = useT()
  const locale = useLocale()
  const names = skillDef(skill)?.names
  return (
    <Card padding="lg" className={styles.roundDone} data-lesson-offer>
      <h2 className={styles.lessonTitle}>{t('session.offer.title')}</h2>
      <p>{t('session.offer.body', { skill: names ? localize(names, locale) : '' })}</p>
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onSkip}>
          {t('session.offer.skip')}
        </Button>
        <Button icon={<BookOpen aria-hidden="true" />} onClick={onShow} autoFocus>
          {t('session.offer.show')}
        </Button>
      </div>
    </Card>
  )
}
