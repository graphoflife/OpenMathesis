/**
 * A practice session driven by the learning engine (PLAN.md 8.3, 8.4): the
 * scheduler picks every problem, the learner model learns from every answer
 * and is saved after each one. Three misses on a skill offer its lesson; the
 * end shows a summary of what was learned. A session can always be left:
 * leaving shows the summary of what was done so far.
 * No countdown, no score, no rank (PLAN.md 3.3).
 */
import { ArrowLeft, BookOpen, Calculator } from 'lucide-react'
import { useMemo, useState } from 'react'
import { createRng, localize, type Rng } from '@openmathesis/core'
import {
  afterAttempt,
  attemptAt,
  collectAfterRound,
  endSession,
  expectedMs,
  introduceFact,
  nextItem,
  recordSkip,
  skipRule,
  type SkipLimit,
  recordAttempt,
  recordExpansion,
  sessionProgress,
  testOut,
  skillLevel,
  startSession,
  summarizeSession,
  type Choice,
  type EngineContext,
  type LearnerState,
  type SessionPlan,
  type SessionState,
  type SessionSummary,
} from '@openmathesis/engine'
import { generateInstance, type Instance } from '@openmathesis/pack-sdk'
import { Button, Card, IconButton, useToast } from '@openmathesis/ui'
import { Page } from '../../components/Page.tsx'
import { useApp } from '../../data/StoreProvider.tsx'
import { selectActiveProfile, selectSettings } from '../../data/store.ts'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import {
  engineContext,
  getCurriculum,
  NO_REPEAT,
  offerChoice,
  type ProblemResult,
  skillDef,
  subjectOfTopic,
} from '../../learning/engine.ts'
import {
  attemptOf,
  contentToolkit,
  factToIntroduce,
  GENERATORS,
  instanceFor,
  lessonFor,
  usableChoice,
} from '../../learning/packContent.ts'
import type { LearnerHandle } from '../../learning/useLearner.ts'
import { platform, randomId } from '../../platform/index.ts'
import { RechenblattPanel } from '../../rechenblatt/RechenblattPanel.tsx'
import rechenblatt from '../../rechenblatt/Rechenblatt.module.css'
import { goBack } from '../../router.ts'
import { spaceOf } from '../../personal/Board.tsx'
import { stickerCatalog, type StickerEntry } from '../../personal/catalog.ts'
import { useReward } from '../../personal/Reward.tsx'
import { ProblemView } from './ProblemView.tsx'
import { ProgressRing } from './ProgressRing.tsx'
import { SessionSummaryView } from './SessionSummaryView.tsx'
import { LessonFlow, type Attempt as LessonAttempt } from './LessonFlow.tsx'
import { TheoryDeck } from './TheoryDeck.tsx'
import { WordIntro } from './WordIntro.tsx'
import { ExplainContext, type ExplainContextValue } from './Steps.tsx'
import styles from './PracticeScreen.module.css'

type ProblemViewState = {
  kind: 'problem'
  n: number
  choice: Choice
  instance: Instance
  /** The engine asked for a guided item and the lesson before it was read to the end. */
  guided?: boolean
}
/** A new word or card shown before it is asked (WordIntro); the session asks it later. */
type WordViewState = { kind: 'word'; problem: ProblemViewState; fact: string }

type View =
  | ProblemViewState
  | WordViewState
  | { kind: 'offer'; skill: string }
  /**
   * The theory pages of a skill; `then` is what waits behind them. With `mode`, the lesson before
   * the skill's first item (LessonFlow: try first, then the steps, then the pages).
   */
  | {
      kind: 'lesson'
      skill: string
      then?: ProblemViewState | WordViewState
      mode?: 'full' | 'short'
      attempt?: LessonAttempt
    }
  /** `found`: a sticker that turned up after this round (phase 7). */
  | { kind: 'summary'; summary: SessionSummary; found?: StickerEntry }
  | { kind: 'empty' }

/** Everything the session screen shows, changed as a whole by each handler. */
interface Feed {
  readonly learner: LearnerState
  readonly session: SessionState
  readonly recent: readonly Instance[]
  readonly served: number
  /** Skills whose theory was shown in this session. */
  readonly taught?: readonly string[]
  /** Problems skipped in this session (PLAN.md 8.4). */
  readonly skipped?: number
  /** A lesson to offer before the next problem. */
  readonly offer?: string
  readonly view: View
  /** Share of a timed session done when the view was made. */
  readonly progress?: number
}

/**
 * A fixed sequence of problems instead of the scheduler's choice (a playlist,
 * PLAN.md 8.10): the problem for the `served`-th item of the session.
 */
export type Script = (
  served: number,
) => { skill: string; generator: string; level: number; seed?: string } | undefined

function scripted(script: Script, feed: Omit<Feed, 'view'>) {
  const item = script(feed.served)
  if (!item) return undefined
  const choice: Choice = {
    skill: item.skill,
    generator: item.generator,
    level: item.level,
    slot: 'learn',
    p: 0.7,
    reason: 'slot',
  }
  return { choice, seed: item.seed }
}

/** The next problem the scheduler (or the script) picks, as a new feed state. */
function serve(feed: Omit<Feed, 'view'>, rng: Rng, ctx: EngineContext, script?: Script): Feed {
  const progress = sessionProgress(feed.session, ctx.now)
  const fixed = script ? scripted(script, feed) : undefined
  const picked = script
    ? fixed?.choice
    : nextItem(getCurriculum(), feed.learner, feed.session, ctx, rng)
  // A listening level without the voice it needs becomes another level or generator.
  const choice = picked && usableChoice(picked, (lang) => platform.speech.canSpeak(lang))
  if (!choice) return { ...feed, view: { kind: 'empty' }, progress }
  const instance = fixed?.seed
    ? generateInstance(GENERATORS.get(choice.generator)!, choice.level, fixed.seed)
    : instanceFor(choice, feed.learner, feed.recent, randomId, ctx.now, feed.session)
  const served = feed.served + 1
  const asked: ProblemViewState = { kind: 'problem', n: served, choice, instance }
  // A word or card met for the first time is shown before it is asked.
  const fact = script ? undefined : factToIntroduce(choice, instance, feed.learner, feed.session)
  const problem: ProblemViewState | WordViewState =
    fact !== undefined ? { kind: 'word', problem: asked, fact } : asked
  // A skill's first item comes after its lesson (PLAN.md 18 B), whatever route served it; a
  // playlist's fixed item too. Once per session (the theory before a round counts).
  const mode: 'full' | 'short' | undefined = script
    ? (feed.learner.skills[choice.skill]?.practice ?? 0) === 0
      ? 'full'
      : undefined
    : choice.lesson
  const teach =
    mode !== undefined &&
    lessonFor(choice.skill) !== undefined &&
    !(feed.taught ?? []).includes(choice.skill)
  const gen = GENERATORS.get(choice.generator)!
  const attempt: LessonAttempt | undefined =
    teach && mode === 'full'
      ? {
          generator: gen.id,
          level: 0,
          instance: generateInstance(gen, 0, `try-${randomId()}`),
        }
      : undefined
  return {
    ...feed,
    recent: [...feed.recent.slice(-NO_REPEAT), instance],
    served,
    view: teach
      ? {
          kind: 'lesson',
          skill: choice.skill,
          then: problem,
          mode,
          ...(attempt ? { attempt } : {}),
        }
      : problem,
    ...(teach ? { taught: [...(feed.taught ?? []), choice.skill] } : {}),
    progress,
  }
}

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
  const toolkit = useMemo(() => contentToolkit(locale), [locale])
  const [rng] = useState(() => createRng(randomId()))
  const [feed, setFeed] = useState<Feed>(() => {
    const ctx = engineContext(schoolYear)
    const session = startSession(curriculum, handle.learner, plan, ctx)
    return serve(
      { learner: handle.learner, session, recent: [], served: 0, taught },
      rng,
      ctx,
      script,
    )
  })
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

  const finish = (quit: boolean, base: Feed = feed) => {
    const ctx = engineContext(schoolYear)
    const learner = endSession(curriculum, base.learner, base.session, ctx, quit)
    save(learner)
    setShowLesson(false)
    const summary = summarizeSession(curriculum, learner, base.session, ctx)
    const found = role === 'student' ? collect(summary, ctx.day) : undefined
    setFeed({ ...base, learner, view: { kind: 'summary', summary, ...(found ? { found } : {}) } })
  }

  /** Effort of the round toward a surprise sticker (engine collect.ts); never for a teacher. */
  const collect = (summary: SessionSummary, day: number): StickerEntry | undefined => {
    if (!activeProfile) return undefined
    const space = spaceOf(activeProfile)
    const catalog = stickerCatalog(installedThemes)
    const out = collectAfterRound(
      space,
      {
        attempts: summary.items,
        persisted: summary.persisted,
        mastered: summary.mastered.length,
        day,
      },
      [...catalog.keys()],
      rng,
    )
    void updateProfile(activeProfile.id, { space: { ...space, ...out.state } })
    const found = out.found ? catalog.get(out.found) : undefined
    if (found) celebrate('collect')
    return found
  }

  const next = () => {
    const ctx = engineContext(schoolYear)
    if (feed.session.over) return finish(false)
    if (feed.offer) {
      setFeed({ ...feed, offer: undefined, view: { kind: 'offer', skill: feed.offer } })
      return
    }
    const following = serve(feed, rng, ctx, script)
    if (following.view.kind === 'empty' && feed.session.items.length > 0) return finish(false)
    setFeed(following)
  }

  /** After "Neues Wort": the word goes into the session's queue and the next item comes. */
  const introduced = (word: WordViewState) => {
    const ctx = engineContext(schoolYear)
    const session = introduceFact(feed.session, word.problem.choice, word.fact)
    setFeed(serve({ ...feed, session }, rng, ctx, script))
  }

  const settled = (result: ProblemResult) => {
    if (view.kind !== 'problem') return
    const ctx = engineContext(schoolYear)
    const attempt = attemptAt(view.choice, attemptOf(view.instance, view.choice.skill, result, ctx))
    const out = recordAttempt(curriculum, feed.learner, attempt, ctx)
    const step = afterAttempt(curriculum, feed.session, view.choice, attempt, out.s)
    save(out.learner)
    onItemDone?.(feed.served - 1)
    const offer = step.offerLesson && lessonFor(step.offerLesson) ? step.offerLesson : feed.offer
    setFeed({
      ...feed,
      learner: out.learner,
      session: step.session,
      progress: sessionProgress(step.session, ctx.now),
      ...(offer ? { offer } : {}),
    })
    const mastered = out.events.filter((e) => e.kind === 'mastered')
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
          feed.skipped ?? 0,
        )
      : { offered: false, afterMs: 0 }

  const skipProblem = () => {
    if (view.kind !== 'problem') return
    const ctx = engineContext(schoolYear)
    const learner = recordSkip(feed.learner)
    save(learner)
    const skipped = { ...feed, learner, skipped: (feed.skipped ?? 0) + 1 }
    if (feed.session.over) return finish(false, skipped)
    const following = serve(skipped, rng, ctx, script)
    if (following.view.kind === 'empty' && feed.session.items.length > 0) {
      return finish(false, skipped)
    }
    setFeed(following)
  }

  const leave = () => {
    if (view.kind === 'summary' || view.kind === 'empty' || feed.session.items.length === 0) {
      goBack()
    } else finish(!feed.session.over)
  }

  const again = () => {
    const ctx = engineContext(schoolYear)
    const session = startSession(curriculum, feed.learner, plan, ctx)
    setFeed(serve({ ...feed, session, offer: undefined }, rng, ctx, script))
  }

  const explain: ExplainContextValue = {
    t: toolkit,
    locale,
    generators: GENERATORS,
    known: (skill) => {
      const level = skillLevel(curriculum, feed.learner, skill, engineContext(schoolYear)).level
      return level === 'secure' || level === 'mastered'
    },
    onExpandKnown: (skill) => {
      const learner = recordExpansion(feed.learner, skill, engineContext(schoolYear).day)
      save(learner)
      setFeed({ ...feed, learner })
    },
  }

  const lesson = view.kind === 'problem' ? lessonFor(view.choice.skill) : undefined
  const roundItems = plan.items ?? 10
  const done = feed.session.items.length
  // Fact skills train recall, so the Rechenblatt is not offered beside them (decision log, phase 4).
  const itemSkill = view.kind === 'problem' ? skillDef(view.choice.skill) : undefined
  const factItem = itemSkill?.kind === 'fact'
  // The Rechenblatt is a mathematics tool: not beside the items of other subjects (NMG).
  const otherSubject = itemSkill !== undefined && subjectOfTopic(itemSkill.topic) !== 'math'
  const sheetOffered = view.kind !== 'summary' && !factItem && !otherSubject
  const sheetOpen = sheet !== undefined && sheetOffered

  return (
    <ExplainContext.Provider value={explain}>
      <div className={sheetOpen ? rechenblatt.withPanel : undefined}>
        <Page
          width="narrow"
          className={view.kind === 'problem' && !showLesson ? styles.fit : styles.page}
        >
          <header className={styles.top}>
            <IconButton
              label={t('common.back')}
              icon={<ArrowLeft aria-hidden="true" />}
              onClick={leave}
            />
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
                onSettled={settled}
                onNext={next}
                {...(skipOffer.offered
                  ? { skip: { afterMs: skipOffer.afterMs, onSkip: skipProblem } }
                  : {})}
              />
            </div>
          ) : view.kind === 'word' ? (
            <WordIntro
              key={view.problem.n}
              instance={view.problem.instance}
              onDone={() => introduced(view)}
            />
          ) : view.kind === 'offer' ? (
            <LessonOffer
              skill={view.skill}
              onShow={() => setFeed({ ...feed, view: { kind: 'lesson', skill: view.skill } })}
              onSkip={next}
            />
          ) : view.kind === 'lesson' && view.mode ? (
            <LessonFlow
              key={`${view.skill}-lesson`}
              lesson={lessonFor(view.skill)!}
              title={localize(skillDef(view.skill)?.names ?? lessonFor(view.skill)!.names, locale)}
              mode={view.mode}
              {...(view.attempt ? { attempt: view.attempt } : {})}
              onDone={(read) => {
                const then = view.then
                if (!then) return next()
                // "Kenne ich schon": the skill is tested out at its top level instead of the
                // easiest item (PLAN.md 18 A); a skill of cards has its own way through new cards.
                if (!read && !script && then.kind === 'problem' && then.choice.fact === undefined) {
                  const session = testOut(feed.session, view.skill)
                  const ctx = engineContext(schoolYear)
                  return setFeed(serve({ ...feed, session, served: feed.served - 1 }, rng, ctx))
                }
                const guided = read && then.kind === 'problem' && then.choice.guided === true
                setFeed({ ...feed, view: guided ? { ...then, guided } : then })
              }}
            />
          ) : view.kind === 'lesson' ? (
            <TheoryDeck
              overlay
              lessons={[lessonFor(view.skill)!]}
              title={localize(skillDef(view.skill)?.names ?? lessonFor(view.skill)!.names, locale)}
              onDone={() => (view.then ? setFeed({ ...feed, view: view.then }) : next())}
            />
          ) : view.kind === 'summary' ? (
            <SessionSummaryView
              summary={view.summary}
              {...(view.found ? { found: view.found } : {})}
              {...(script ? {} : { onAgain: again })}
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
