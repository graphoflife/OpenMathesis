/**
 * Practice of one skill (phase 1). One problem per screen; feedback, a second
 * attempt, "How does this work?" with hints and steps that open into
 * sub-skills, a similar problem after help, and the skill's lesson.
 * PLAN.md 7.3, 7.4, 12 (problem screen). No countdown, no score, no penalty
 * for help.
 */
import { ArrowLeft, BookOpen, Check, CircleHelp, Lightbulb, RefreshCw } from 'lucide-react'
import { useMemo, useState } from 'react'
import { localize, type FormIssue, type Locale } from '@openmathesis/core'
import { mathPack } from '@openmathesis/pack-math-ch'
import {
  checkProblem,
  explainInstance,
  generateInstance,
  generatorIndex,
  packToolkit,
  problemOf,
  type AnyGenerator,
  type Instance,
  type LessonDef,
  type Said,
} from '@openmathesis/pack-sdk'
import { Button, Card, IconButton } from '@openmathesis/ui'
import { AnswerInput, emptyDraft, isDraftReady, RichText, SceneView } from '@openmathesis/widgets'
import { Page } from '../../components/Page.tsx'
import { ReadAloud } from '../../components/ReadAloud.tsx'
import { Redirect } from '../../components/Redirect.tsx'
import { useApp } from '../../data/StoreProvider.tsx'
import { selectActiveProfile } from '../../data/store.ts'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { randomId } from '../../platform/index.ts'
import { goBack } from '../../router.ts'
import {
  generatorFor,
  NO_REPEAT,
  nextInstance,
  nextLevel,
  ROUND,
  skillRecords,
  type Outcome,
} from '../../practice/session.ts'
import { ProgressRing } from './ProgressRing.tsx'
import { ExplainContext, StepList, type ExplainContextValue } from './Steps.tsx'
import styles from './PracticeScreen.module.css'

const GENERATORS = generatorIndex(mathPack)

interface Round {
  level: number
  outcomes: Outcome[]
  done: number
  /** The current problem is the last one. */
  instances: Instance[]
}

export function PracticeScreen({ skill }: { skill: string }) {
  const t = useT()
  const locale = useLocale()
  const profile = useApp(selectActiveProfile)?.id ?? 'device'
  const gen = generatorFor(mathPack, skill)
  const skillDef = mathPack.skills.find((s) => s.id === skill)
  const lesson = mathPack.lessons.find((l) => l.skill === skill)
  const toolkit = useMemo(() => packToolkit(mathPack, locale), [locale])
  const explain = useMemo<ExplainContextValue>(
    () => ({ t: toolkit, locale, generators: GENERATORS, profile }),
    [toolkit, locale, profile],
  )
  const [round, setRound] = useState<Round | undefined>(() =>
    gen
      ? { level: 0, outcomes: [], done: 0, instances: [generateInstance(gen, 0, randomId())] }
      : undefined,
  )
  const [showLesson, setShowLesson] = useState(false)

  const instance = round?.instances.at(-1)
  if (!gen || !skillDef || !round || !instance) return <Redirect route={{ name: 'home' }} />

  const finish = (outcome: Outcome, twin: boolean) => {
    const outcomes = [...round.outcomes, outcome]
    const level = twin ? round.level : nextLevel(round.level, gen.levels.length, outcomes)
    const next = nextInstance(gen, level, randomId, round.instances)
    setRound({
      level,
      outcomes,
      done: round.done + 1,
      instances: [...round.instances.slice(-NO_REPEAT), next],
    })
  }
  const roundDone = round.done >= ROUND

  return (
    <ExplainContext.Provider value={explain}>
      <Page width="narrow" className={styles.page}>
        <header className={styles.top}>
          <IconButton
            label={t('common.back')}
            icon={<ArrowLeft aria-hidden="true" />}
            onClick={() => goBack()}
          />
          <h1 className={styles.skill}>{localize(skillDef.names, locale)}</h1>
          {lesson ? (
            <IconButton
              label={t('practice.lesson')}
              aria-pressed={showLesson}
              icon={<BookOpen aria-hidden="true" />}
              onClick={() => setShowLesson(!showLesson)}
            />
          ) : null}
          <ProgressRing
            done={round.done}
            total={ROUND}
            label={t('practice.progress', { done: Math.min(round.done + 1, ROUND), total: ROUND })}
          />
        </header>

        {showLesson && lesson ? (
          <LessonView lesson={lesson} onDone={() => setShowLesson(false)} />
        ) : roundDone ? (
          <Card padding="lg" className={styles.roundDone}>
            <h2>{t('practice.roundDone')}</h2>
            <p>{t('practice.roundDoneBody', { total: ROUND })}</p>
            <div className={styles.actions}>
              <Button variant="secondary" onClick={() => goBack()}>
                {t('practice.backToOverview')}
              </Button>
              <Button onClick={() => setRound({ ...round, done: 0 })} autoFocus>
                {t('practice.again')}
              </Button>
            </div>
          </Card>
        ) : (
          <ProblemView
            key={instance.seed}
            gen={gen}
            instance={instance}
            profile={profile}
            onFinish={finish}
          />
        )}
      </Page>
    </ExplainContext.Provider>
  )
}

type Feedback =
  | { kind: 'correct' }
  | { kind: 'form'; issue: FormIssue }
  | { kind: 'unreadable' }
  | { kind: 'retry'; said?: Said }
  | { kind: 'reveal'; said?: Said }

interface Help {
  open: boolean
  hints: number
  steps: number
}

function ProblemView({
  gen,
  instance,
  profile,
  onFinish,
}: {
  gen: AnyGenerator
  instance: Instance
  profile: string
  onFinish: (outcome: Outcome, twin: boolean) => void
}) {
  const t = useT()
  const locale = useLocale()
  const toolkit = useMemo(() => packToolkit(mathPack, locale), [locale])
  const problem = useMemo(() => problemOf(gen, instance, toolkit), [gen, instance, toolkit])
  const steps = useMemo(() => explainInstance(gen, instance, toolkit), [gen, instance, toolkit])
  const hints = useMemo(() => gen.hints?.(instance.data, toolkit) ?? [], [gen, instance, toolkit])
  const [draft, setDraft] = useState(() => emptyDraft(problem.prompt.input))
  const [attempts, setAttempts] = useState(0)
  const [outcome, setOutcome] = useState<Outcome | undefined>()
  const [feedback, setFeedback] = useState<Feedback | undefined>()
  const [help, setHelp] = useState<Help>({ open: false, hints: 0, steps: 0 })
  const finished = outcome !== undefined
  const helpUsed = help.hints > 0 || help.steps > 0

  const settle = (result: Outcome) => {
    setOutcome(result)
    skillRecords.outcome(profile, gen.skill, result)
  }

  const check = () => {
    if (finished || !isDraftReady(draft)) return
    const verdict = checkProblem(problem, draft)
    switch (verdict.verdict) {
      case 'correct':
        setFeedback({ kind: 'correct' })
        settle(attempts === 0 && help.steps === 0 ? 'first' : 'second')
        return
      case 'wrongForm':
        setFeedback({ kind: 'form', issue: verdict.issue })
        return
      case 'unreadable':
        setFeedback({ kind: 'unreadable' })
        return
      default: {
        const said =
          verdict.verdict === 'bug'
            ? gen.feedback?.(verdict.tag, instance.data, toolkit)
            : undefined
        if (attempts === 0) {
          setAttempts(1)
          setFeedback({ kind: 'retry', said })
        } else {
          setAttempts(2)
          setFeedback({ kind: 'reveal', said })
          setHelp({ open: true, hints: 0, steps: steps.length })
          settle('missed')
        }
      }
    }
  }

  const openHelp = () => {
    if (help.open) setHelp({ ...help, open: false })
    else
      setHelp({
        open: true,
        hints: Math.max(help.hints, hints.length > 0 ? 1 : 0),
        steps: help.steps,
      })
  }

  return (
    <div className={styles.problem}>
      <Card padding="lg" className={styles.promptCard}>
        <div className={styles.prompt} data-prompt>
          <RichText text={problem.prompt.text} as="p" className={styles.promptText} />
          <ReadAloud text={problem.prompt.spoken} />
        </div>
        {problem.prompt.scenes?.map((scene, i) => (
          <SceneView key={i} scene={scene} locale={locale} className={styles.scene} />
        ))}
      </Card>

      <AnswerInput
        spec={problem.prompt.input}
        locale={locale}
        value={draft}
        onChange={(d) => {
          setDraft(d)
          if (feedback?.kind === 'form' || feedback?.kind === 'unreadable') setFeedback(undefined)
        }}
        onSubmit={check}
        disabled={finished}
        autoFocus
      />

      <FeedbackBox feedback={feedback} />

      <div className={styles.actions}>
        <Button
          variant="secondary"
          icon={<CircleHelp aria-hidden="true" />}
          aria-expanded={help.open}
          onClick={openHelp}
        >
          {t('practice.help')}
        </Button>
        {finished ? (
          <>
            {helpUsed || outcome === 'missed' ? (
              <Button
                variant="secondary"
                icon={<RefreshCw aria-hidden="true" />}
                onClick={() => onFinish(outcome, true)}
              >
                {t('practice.twin')}
              </Button>
            ) : null}
            <Button onClick={() => onFinish(outcome, false)} autoFocus>
              {t('practice.next')}
            </Button>
          </>
        ) : (
          <Button
            icon={<Check aria-hidden="true" />}
            disabled={!isDraftReady(draft)}
            onClick={check}
          >
            {t('practice.check')}
          </Button>
        )}
      </div>

      {help.open ? (
        <section className={styles.help} aria-label={t('practice.help')}>
          {hints.slice(0, help.hints).map((hint, i) => (
            <p key={i} className={styles.hint}>
              <Lightbulb aria-hidden="true" className={styles.hintIcon} />
              <RichText text={hint.text} />
              <ReadAloud text={hint.spoken} variant="plain" />
            </p>
          ))}
          {help.steps > 0 ? (
            <>
              <h2 className={styles.stepsTitle}>{t('practice.steps')}</h2>
              <StepList steps={steps.slice(0, help.steps)} />
            </>
          ) : null}
          <div className={styles.helpActions}>
            {help.steps === 0 && help.hints < hints.length ? (
              <Button variant="ghost" onClick={() => setHelp({ ...help, hints: help.hints + 1 })}>
                {help.hints === 0 ? t('practice.hint') : t('practice.moreHint')}
              </Button>
            ) : null}
            {help.steps === 0 ? (
              <Button variant="ghost" onClick={() => setHelp({ ...help, steps: 1 })}>
                {t('practice.showSteps')}
              </Button>
            ) : null}
            {help.steps > 0 && help.steps < steps.length ? (
              <>
                <Button variant="ghost" onClick={() => setHelp({ ...help, steps: help.steps + 1 })}>
                  {t('practice.nextStep')}
                </Button>
                <Button variant="ghost" onClick={() => setHelp({ ...help, steps: steps.length })}>
                  {t('practice.allSteps')}
                </Button>
              </>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  )
}

function FeedbackBox({ feedback }: { feedback: Feedback | undefined }) {
  const t = useT()
  if (!feedback) return <div role="status" className={styles.feedbackEmpty} />
  let tone: 'success' | 'info' | 'retry' = 'info'
  let said: Said | undefined
  let line: string | undefined
  switch (feedback.kind) {
    case 'correct':
      tone = 'success'
      line = t('practice.correct')
      break
    case 'form':
      line = t(`practice.form.${feedback.issue}`)
      break
    case 'unreadable':
      line = t('practice.unreadable')
      break
    case 'retry':
      tone = 'retry'
      said = feedback.said
      line = t('practice.retry')
      break
    case 'reveal':
      tone = 'retry'
      said = feedback.said
      line = t('practice.reveal')
      break
  }
  const spoken = [said?.spoken, line].filter(Boolean).join(' ')
  return (
    <div
      role="status"
      className={`${styles.feedback} ${styles[tone]}`}
      data-feedback={feedback.kind}
    >
      <div className={styles.feedbackText}>
        {said ? <RichText text={said.text} as="p" /> : null}
        {line ? <p className={said ? styles.feedbackLine : undefined}>{line}</p> : null}
      </div>
      <ReadAloud text={spoken} variant="plain" />
    </div>
  )
}

/** The skill's lesson, card by card (PLAN.md 7.6). */
function LessonView({ lesson, onDone }: { lesson: LessonDef; onDone: () => void }) {
  const t = useT()
  const locale = useLocale()
  const toolkit = useMemo(() => packToolkit(mathPack, locale), [locale])
  const cards = useMemo(() => lesson.cards(toolkit), [lesson, toolkit])
  const [index, setIndex] = useState(0)
  const card = cards[index]
  if (!card) return null
  const last = index === cards.length - 1

  return (
    <Card padding="lg" className={styles.lesson}>
      <h2 className={styles.lessonTitle}>{localize(lesson.names, locale)}</h2>
      <LessonCardView card={card} locale={locale} />
      <div className={styles.actions}>
        {index > 0 ? (
          <Button variant="ghost" onClick={() => setIndex(index - 1)}>
            {t('common.back')}
          </Button>
        ) : null}
        <Button onClick={() => (last ? onDone() : setIndex(index + 1))} autoFocus>
          {t('practice.next')}
        </Button>
      </div>
    </Card>
  )
}

function LessonCardView({
  card,
  locale,
}: {
  card: ReturnType<LessonDef['cards']>[number]
  locale: Locale
}) {
  const t = useT()
  const toolkit = useMemo(() => packToolkit(mathPack, locale), [locale])
  switch (card.kind) {
    case 'explain':
      return (
        <div className={styles.lessonCard}>
          <div className={styles.prompt}>
            <RichText text={card.said.text} as="p" className={styles.lessonText} />
            <ReadAloud text={card.said.spoken} />
          </div>
          {card.scene ? (
            <SceneView scene={card.scene} locale={locale} className={styles.scene} />
          ) : null}
        </div>
      )
    case 'example': {
      const gen = GENERATORS.get(card.generator)
      if (!gen) return null
      const instance: Instance =
        card.data !== undefined
          ? { generator: gen.id, level: card.level, seed: card.seed, data: card.data }
          : generateInstance(gen, card.level, card.seed)
      const prompt = gen.render(instance.data, toolkit)
      return (
        <div className={styles.lessonCard}>
          <p className={styles.eyebrow}>{t('practice.example')}</p>
          {card.intro ? <RichText text={card.intro.text} as="p" /> : null}
          <RichText text={prompt.text} as="p" className={styles.lessonText} />
          <StepList steps={explainInstance(gen, instance, toolkit)} />
        </div>
      )
    }
    case 'practice':
      return (
        <div className={styles.lessonCard}>
          <div className={styles.prompt}>
            <RichText text={card.said.text} as="p" className={styles.lessonText} />
            <ReadAloud text={card.said.spoken} />
          </div>
        </div>
      )
  }
}
