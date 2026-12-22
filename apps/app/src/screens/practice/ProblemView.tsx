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
 * What an answer leads to is decided in learning/problem.ts; this component shows it.
 *
 * Words in a target language (docs/architecture/dutch.md 5): the texts come
 * in the pack's own locale (`toolkitFor`); a language pack with `autoSpeak`
 * has new marked words of the prompt spoken once when the problem appears,
 * and the right answer once when the problem is over; a button replays them.
 */
import { Check, CircleHelp, Lightbulb, SkipForward } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { config } from '@openmathesis/engine'
import {
  layoutPrompt,
  type AnyGenerator,
  type Instance,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { Button, Card, Dialog, IconButton } from '@openmathesis/ui'
import {
  AnswerInput,
  isDraftReady,
  MathBlock,
  penSupports,
  RichText,
  SceneView,
} from '@openmathesis/widgets'
import { ReadAloud, VoiceMissing } from '../../components/ReadAloud.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import { type ProblemResult } from '../../learning/engine.ts'
import { takeNewWords } from '../../learning/autoSpeak.ts'
import { languageOf, toolkitFor } from '../../learning/packContent.ts'
import {
  checkAnswer,
  editAnswer,
  fillAnswer,
  isUntried,
  misread,
  notLearned,
  readRight,
  setupProblem,
  startProblem,
  toggleHelp,
  type ProblemState,
} from '../../learning/problem.ts'
import { platform } from '../../platform/index.ts'
import { usePen } from '../../learning/usePen.ts'
import { FitWidth } from './FitWidth.tsx'
import { useAutoFit } from './useAutoFit.ts'
import { FeedbackBox, HelpPanel, HowPanel } from './ProblemParts.tsx'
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
  // A language pack: the language of its words, and whether new ones are spoken by themselves.
  const language = languageOf(gen.id)
  const lang = language?.lang
  const setup = useMemo(
    () => setupProblem(gen, instance, toolkit, { choice, calibration, lang }),
    [gen, instance, toolkit, choice, calibration, lang],
  )
  const { problem, hints, steps, promptWords } = setup
  const [state, setState] = useState(() => startProblem(setup, guided, Date.now()))
  const { draft, feedback, help } = state
  const settled = state.result !== undefined
  const [notLearnedReady, setNotLearnedReady] = useState(false)
  const [skipReady, setSkipReady] = useState(skip?.afterMs === 0)
  const [how, setHow] = useState(false)
  const layout = useMemo(() => layoutPrompt(problem.prompt.text), [problem])
  const helpRef = useRef<HTMLElement>(null)
  const problemRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  useAutoFit(problemRef, stageRef, instance)
  const feedbackRef = useRef<HTMLDivElement>(null)
  const pen = usePen()
  const byPen = pen.mode === 'pen' && penSupports(problem.prompt.input, pen.terms)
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
    setState(fillAnswer(state, fill.text))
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

  /** The next state; when it ends the problem, the answer is heard and the result reported. */
  const move = (next: ProblemState) => {
    setState(next)
    if (!next.result || state.result) return
    const shown = next.feedback?.kind
    if (setup.answer && autoSpeak && (shown === 'correct' || shown === 'reveal')) {
      const words = takeNewWords(setup.answer)
      if (words) void platform.speech.speak(words, toolkitLocale)
    }
    onSettled(next.result)
  }
  const check = () => move(checkAnswer(setup, state, byPen, Date.now()))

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
          <HelpPanel
            help={help}
            hints={hints}
            steps={steps}
            onChange={(h) => setState({ ...state, help: h })}
            ref={helpRef}
          />
        ) : null}
      </div>

      <div className={styles.dock}>
        <AnswerInput
          spec={problem.prompt.input}
          locale={locale}
          value={draft}
          onChange={(d) => setState(editAnswer(state, d))}
          onSubmit={check}
          disabled={settled || confirming}
          // Once the problem is over the keypad goes, so feedback and steps have the room.
          hideKeypad={settled}
          autoFocus
          pen={pen}
        />

        {confirming ? (
          <div className={styles.actions} data-confirm-read>
            <Button variant="secondary" onClick={() => move(misread(state))} data-misread>
              {t('practice.misread')}
            </Button>
            <Button onClick={() => move(readRight(setup, state, Date.now()))} data-read-right>
              {t('practice.readRight')}
            </Button>
          </div>
        ) : (
          // The right column has a fixed width: the primary button starts at one place in every state, so
          // "Prüfen" and "Weiter" sit on the same spot and a student can tap on.
          <div className={styles.actionRow}>
            <div className={styles.actionSide}>
              {calibration ? (
                settled ? null : (
                  <Button
                    variant="secondary"
                    disabled={!notLearnedReady}
                    onClick={() => move(notLearned(setup, state, Date.now()))}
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
                  onClick={() => setState(toggleHelp(setup, state))}
                >
                  <span className={styles.narrowHidden}>{t('practice.help')}</span>
                </Button>
              )}
              {skip && !settled && isUntried(state) ? (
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
