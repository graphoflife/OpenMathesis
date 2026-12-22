/**
 * One problem: prompt, answer input, feedback, a second attempt, and "How does
 * this work?" with hints and steps (PLAN.md 7.3, 7.4, 12). It reports what
 * happened in the terms the engine learns from (`ProblemResult`) as soon as
 * the problem is over, and asks for the next one when the student taps Next.
 *
 * Calibration mode (8.5): one answer, no help, neutral feedback, and a
 * "Not learned yet" button that is enabled after a few seconds.
 * No countdown, no score, no penalty for help.
 *
 * Pen (PLAN.md 9): side calculations, typed or by hand, go on the Rechenblatt
 * beside the problem (SessionScreen). An answer
 * written by hand is checked exactly as it was read and shown; when it is
 * wrong, the student is first asked whether it was read right, once per
 * problem, and a misread never counts as a mistake.
 *
 * Words in a target language (docs/architecture/dutch.md 5): the texts come
 * in the pack's own locale (`toolkitFor`); a language pack with `autoSpeak`
 * has new marked words of the prompt spoken once when the problem appears,
 * and the right answer once when the problem is over; a button replays them.
 */
import { Check, CircleHelp, Lightbulb, SkipForward } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Verdict } from '@openmathesis/core'
import { config } from '@openmathesis/engine'
import {
  checkProblem,
  asChoice,
  explainInstance,
  feedbackFor,
  layoutPrompt,
  noteSaid,
  problemOf,
  type AnyGenerator,
  type Instance,
  type Toolkit,
  answerWords,
} from '@openmathesis/pack-sdk'
import { Button, Card, Dialog, IconButton } from '@openmathesis/ui'
import {
  AnswerInput,
  emptyDraft,
  isDraftReady,
  MathBlock,
  penSupports,
  RichText,
  SceneView,
} from '@openmathesis/widgets'
import { ReadAloud, VoiceMissing } from '../../components/ReadAloud.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { type ProblemResult } from '../../learning/engine.ts'
import { foreignWords, takeNewWords } from '../../learning/autoSpeak.ts'
import { languageOf, toolkitFor } from '../../learning/packContent.ts'
import { platform } from '../../platform/index.ts'
import { usePen } from '../../learning/usePen.ts'
import { FitWidth } from './FitWidth.tsx'
import { useAutoFit } from './useAutoFit.ts'
import {
  FeedbackBox,
  HelpPanel,
  HowPanel,
  shownAnswer,
  type Feedback,
  type Help,
} from './ProblemParts.tsx'
import styles from './PracticeScreen.module.css'

export function ProblemView({
  gen,
  instance,
  calibration = false,
  choice = false,
  onSettled,
  onNext,
  skip,
  toolkit: ownToolkit,
  fill,
  before,
  guided = false,
}: {
  gen: AnyGenerator
  instance: Instance
  /** The toolkit for the texts (default: the messages of every content pack); the world passes its own. */
  toolkit?: Toolkit
  /**
   * An answer typed by a helper beside the input (the world's coins, basket,
   * scales): replaces the answer box's text whenever `n` changes.
   */
  fill?: { readonly text: string; readonly n: number }
  /** Shown above the problem (the world: who asks, and the helper). */
  before?: ReactNode
  /**
   * A guided item, the first after a lesson (PLAN.md 18 B): the help is open from the start with
   * the first hint, or else the first step. It counts as help, as if the learner had opened it.
   */
  guided?: boolean
  calibration?: boolean
  /** Show the problem as multiple choice when its answer allows it (`asChoice`). */
  choice?: boolean
  /**
   * The problem is over (solved, missed, or "Not learned yet"). Called once.
   * After "Not learned yet" there is no Next button: the parent moves on.
   */
  onSettled: (result: ProblemResult) => void
  onNext: () => void
  /**
   * Skipping (PLAN.md 8.4): offered before the first answer, after `afterMs`.
   * A skip is no answer: the problem is not settled, the parent moves on.
   */
  skip?: { afterMs: number; onSkip: () => void }
}) {
  const t = useT()
  const locale = useLocale()
  const defaultToolkit = useMemo(() => toolkitFor(gen.id, locale), [gen.id, locale])
  const toolkit = ownToolkit ?? defaultToolkit
  // `asOptions`: a written-answer problem turned into multiple choice (half the evidence).
  const [problem, asOptions] = useMemo(() => {
    const written = problemOf(gen, instance, toolkit)
    const options = choice ? asChoice(written, toolkit, instance.seed) : undefined
    return [options ?? written, options !== undefined] as const
  }, [gen, instance, toolkit, choice])
  const steps = useMemo(() => explainInstance(gen, instance, toolkit), [gen, instance, toolkit])
  const hints = useMemo(() => gen.hints?.(instance.data, toolkit) ?? [], [gen, instance, toolkit])
  const [shownAt] = useState(() => Date.now())
  const [firstMs, setFirstMs] = useState<number | undefined>()
  const [bug, setBug] = useState<string | undefined>()
  const [draft, setDraft] = useState(() => emptyDraft(problem.prompt.input))
  const [attempts, setAttempts] = useState(0)
  const [settled, setSettled] = useState(false)
  const [feedback, setFeedback] = useState<Feedback | undefined>()
  const [help, setHelp] = useState<Help>(() =>
    guided && (hints.length > 0 || steps.length > 0)
      ? { open: true, hints: hints.length > 0 ? 1 : 0, steps: hints.length > 0 ? 0 : 1 }
      : { open: false, hints: 0, steps: 0 },
  )
  const [notLearnedReady, setNotLearnedReady] = useState(false)
  const [skipReady, setSkipReady] = useState(skip?.afterMs === 0)
  const [how, setHow] = useState(false)
  const layout = useMemo(() => layoutPrompt(problem.prompt.text), [problem])
  const helpRef = useRef<HTMLElement>(null)
  const problemRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  useAutoFit(problemRef, stageRef, instance)
  const feedbackRef = useRef<HTMLDivElement>(null)
  const [misreadUsed, setMisreadUsed] = useState(false)
  const pen = usePen()
  const byPen = pen.mode === 'pen' && penSupports(problem.prompt.input, pen.terms)
  // A language pack: the language of its words, and whether new ones are spoken by themselves.
  const language = languageOf(gen.id)
  const input = problem.prompt.input
  const answerLang = input.kind === 'text' || input.kind === 'tiles' ? input.lang : language?.lang
  const promptWords = useMemo(() => foreignWords(problem.prompt.spoken), [problem])
  /** The right answer in a target language, marked; empty when the answer is not in one. */
  const answer = useMemo(() => answerWords(problem), [problem])
  /** The words to hear once the problem is answered: the answer's, else the prompt's. */
  const heard = answer || promptWords
  /** Speaks the words of `text` not heard in this session yet (autoSpeak packs only). */
  const speakNew = (text: string) => {
    if (!language?.autoSpeak) return
    const words = takeNewWords(text)
    if (words) void platform.speech.speak(words, toolkit.locale)
  }

  // A new word in the prompt is spoken once by itself (docs/architecture/dutch.md 5).
  const autoSpeak = language?.autoSpeak === true
  const toolkitLocale = toolkit.locale
  useEffect(() => {
    if (!autoSpeak || !promptWords) return
    const words = takeNewWords(promptWords)
    if (words) void platform.speech.speak(words, toolkitLocale)
  }, [autoSpeak, promptWords, toolkitLocale])

  // Feedback and help open inside the scrolling prompt area: bring them into view.
  useEffect(() => {
    const target = help.open ? helpRef.current : feedbackRef.current
    target?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' })
  }, [help.open, help.hints, help.steps, feedback])

  // A helper of the world typed into the answer box (adjusting state on a prop change).
  const [fillSeen, setFillSeen] = useState(fill?.n)
  if (fill && fill.n !== fillSeen) {
    setFillSeen(fill.n)
    setDraft({ kind: 'text', text: fill.text })
    setFeedback(undefined)
  }

  const skipAfter = skip?.afterMs
  useEffect(() => {
    if (skipAfter === undefined || skipAfter === 0 || !Number.isFinite(skipAfter)) return
    const timer = setTimeout(() => setSkipReady(true), skipAfter)
    return () => clearTimeout(timer)
  }, [skipAfter])

  useEffect(() => {
    if (!calibration) return
    const timer = setTimeout(() => setNotLearnedReady(true), config.NOT_LEARNED_DELAY_MS)
    return () => clearTimeout(timer)
  }, [calibration])

  const settle = (result: ProblemResult['result'], extra: Partial<ProblemResult> = {}) => {
    setSettled(true)
    onSettled({
      result,
      hints: help.hints,
      // Steps the student opened before the end; the reveal after two misses does not count.
      solution: help.steps > 0,
      ms: firstMs ?? Date.now() - shownAt,
      ...(bug ? { bug } : {}),
      ...(asOptions ? { choice: true } : {}),
      ...extra,
    })
  }

  const check = () => {
    if (settled || !isDraftReady(draft)) return
    const verdict = checkProblem(problem, draft)
    if (verdict.verdict === 'wrongForm') {
      setFeedback({
        kind: 'form',
        issue: verdict.issue,
        ...(verdict.typo ? { typo: verdict.typo, lang: answerLang } : {}),
      })
      return
    }
    if (verdict.verdict === 'unreadable') {
      setFeedback({ kind: 'unreadable' })
      return
    }
    if (verdict.verdict !== 'correct' && byPen && !misreadUsed) {
      setFeedback({ kind: 'confirmRead', shown: shownAnswer(draft, problem.prompt.input) })
      return
    }
    commit(verdict)
  }

  // The student says the handwriting was misread: nothing is counted, they correct it.
  const misread = () => {
    setMisreadUsed(true)
    setFeedback({ kind: 'misread' })
  }

  const commit = (verdict: Verdict) => {
    const ms = firstMs ?? Date.now() - shownAt
    if (firstMs === undefined) setFirstMs(ms)
    if (verdict.verdict === 'correct') {
      const note = verdict.note ? noteSaid(verdict.note, answerLang, toolkit.locale) : undefined
      setFeedback({
        kind: 'correct',
        ...(heard ? { words: heard } : {}),
        ...(note ? { note } : {}),
      })
      if (answer) speakNew(answer)
      settle(attempts === 0 && help.steps === 0 ? 'first' : 'second', { ms })
      return
    }
    const tag = verdict.verdict === 'bug' ? verdict.tag : undefined
    const firstBug = bug ?? tag
    if (bug === undefined && tag) setBug(tag)
    if (calibration) {
      setFeedback({ kind: 'noted' })
      settle('missed', { ms, ...(firstBug ? { bug: firstBug } : {}) })
      return
    }
    const said = feedbackFor(gen, verdict, instance.data, toolkit, answerLang)
    if (attempts === 0) {
      setAttempts(1)
      setFeedback({ kind: 'retry', said, ...(promptWords ? { words: promptWords } : {}) })
    } else {
      setAttempts(2)
      setFeedback({ kind: 'reveal', said, ...(heard ? { words: heard } : {}) })
      if (answer) speakNew(answer)
      setHelp({ open: true, hints: help.hints, steps: steps.length })
      settle('missed', { ms, ...(firstBug ? { bug: firstBug } : {}) })
    }
  }

  // The parent moves on to the next problem by itself.
  const notLearned = () => {
    if (settled) return
    settle('missed', { notLearned: true, ms: Date.now() - shownAt })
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

  const confirming = feedback?.kind === 'confirmRead'

  return (
    <div className={styles.problem} ref={problemRef}>
      <div className={styles.stage} ref={stageRef}>
        {before}
        {language ? <VoiceMissing lang={language.lang} /> : null}
        <Card padding="md" className={styles.promptCard} data-prompt>
          <div className={styles.prompt}>
            {layout.lead ? (
              <RichText text={layout.lead} as="p" className={styles.promptText} />
            ) : null}
            <div className={styles.promptTools}>
              <ReadAloud text={problem.prompt.spoken} lang={toolkit.locale} />
              {promptWords ? <ReadAloud text={promptWords} label={t('readAloud.words')} /> : null}
              <IconButton
                label={t('practice.how.title')}
                icon={<CircleHelp aria-hidden="true" />}
                aria-expanded={how}
                onClick={() => setHow(!how)}
                data-how-toggle
              />
            </div>
          </div>
          {layout.math !== undefined ? (
            <FitWidth className={styles.promptMath}>
              <MathBlock latex={layout.math} />
            </FitWidth>
          ) : null}
          {problem.prompt.scenes?.map((scene, i) => (
            <SceneView key={i} scene={scene} locale={locale} className={styles.scene} />
          ))}
        </Card>
        <Dialog
          open={how}
          onClose={() => setHow(false)}
          title={t('practice.how.title')}
          closeLabel={t('common.close')}
        >
          <HowPanel
            problem={problem}
            penHint={!byPen && penSupports(problem.prompt.input, pen.terms)}
          />
        </Dialog>

        <FeedbackBox feedback={feedback} ref={feedbackRef} />

        {help.open && !calibration ? (
          <HelpPanel help={help} hints={hints} steps={steps} onChange={setHelp} ref={helpRef} />
        ) : null}
      </div>

      <div className={styles.dock}>
        <AnswerInput
          spec={problem.prompt.input}
          locale={locale}
          value={draft}
          onChange={(d) => {
            setDraft(d)
            if (
              feedback?.kind === 'form' ||
              feedback?.kind === 'unreadable' ||
              feedback?.kind === 'misread'
            ) {
              setFeedback(undefined)
            }
          }}
          onSubmit={check}
          disabled={settled || confirming}
          // Once the problem is over the keypad goes, so feedback and steps have the room.
          hideKeypad={settled}
          autoFocus
          pen={pen}
        />

        {confirming ? (
          <div className={styles.actions} data-confirm-read>
            <Button variant="secondary" onClick={misread} data-misread>
              {t('practice.misread')}
            </Button>
            <Button onClick={() => commit(checkProblem(problem, draft))} data-read-right>
              {t('practice.readRight')}
            </Button>
          </div>
        ) : (
          // Two halves: the primary button starts at the middle in every state, so
          // "Prüfen" and "Weiter" sit on the same spot and a student can tap on.
          <div className={styles.actionRow}>
            <div className={styles.actionSide}>
              {calibration ? (
                settled ? null : (
                  <Button
                    variant="secondary"
                    disabled={!notLearnedReady}
                    onClick={notLearned}
                    data-not-learned
                  >
                    {t('calibration.notLearned')}
                  </Button>
                )
              ) : (
                <Button
                  variant="secondary"
                  icon={<Lightbulb aria-hidden="true" />}
                  aria-expanded={help.open}
                  onClick={openHelp}
                >
                  <span className={styles.narrowHidden}>{t('practice.help')}</span>
                </Button>
              )}
              {skip && !settled && attempts === 0 ? (
                <Button
                  variant="ghost"
                  icon={<SkipForward aria-hidden="true" />}
                  disabled={!skipReady}
                  onClick={skip.onSkip}
                  data-skip
                >
                  <span className={styles.narrowHidden}>{t('skip.button')}</span>
                </Button>
              ) : null}
            </div>
            <div className={styles.actionMain}>
              {/* Distinct keys: Next is a new element, so it takes the focus and Enter moves on. */}
              {settled ? (
                <Button key="next" onClick={onNext} autoFocus data-next className={styles.primary}>
                  {t('practice.next')}
                </Button>
              ) : (
                <Button
                  key="check"
                  icon={<Check aria-hidden="true" />}
                  disabled={!isDraftReady(draft)}
                  onClick={check}
                  className={styles.primary}
                >
                  {t('practice.check')}
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
