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
 * Pen (PLAN.md 9): the scratchpad is one tap away on every problem. An answer
 * written by hand is checked exactly as it was read and shown; when it is
 * wrong, the student is first asked whether it was read right, once per
 * problem, and a misread never counts as a mistake.
 */
import { Check, CircleHelp, Lightbulb, NotebookPen } from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type Ref } from 'react'
import type { AnswerInput as Draft, FormIssue, Verdict } from '@openmathesis/core'
import { config } from '@openmathesis/engine'
import {
  checkProblem,
  asChoice,
  explainInstance,
  layoutPrompt,
  packToolkit,
  problemOf,
  type AnyGenerator,
  type Instance,
  type Problem,
  type Said,
} from '@openmathesis/pack-sdk'
import { mathPack } from '@openmathesis/pack-math-ch'
import { Button, Card, Dialog, IconButton } from '@openmathesis/ui'
import {
  AnswerInput,
  emptyDraft,
  isDraftReady,
  MathBlock,
  penSupports,
  RichText,
  SceneView,
  Scratchpad,
} from '@openmathesis/widgets'
import { ReadAloud } from '../../components/ReadAloud.tsx'
import { useLocale, useT } from '../../i18n/I18nProvider.tsx'
import type { MessageKey } from '../../i18n/catalogs.ts'
import type { ProblemResult } from '../../learning/engine.ts'
import { usePen } from '../../learning/usePen.ts'
import { StepList } from './Steps.tsx'
import styles from './PracticeScreen.module.css'

type Feedback =
  | { kind: 'correct' }
  | { kind: 'form'; issue: FormIssue }
  | { kind: 'unreadable' }
  | { kind: 'retry'; said?: Said }
  | { kind: 'reveal'; said?: Said }
  | { kind: 'noted' }
  /** A handwritten answer is wrong: was it read right? */
  | { kind: 'confirmRead'; shown: string }
  | { kind: 'misread' }

interface Help {
  open: boolean
  hints: number
  steps: number
}

export function ProblemView({
  gen,
  instance,
  calibration = false,
  choice = false,
  onSettled,
  onNext,
}: {
  gen: AnyGenerator
  instance: Instance
  calibration?: boolean
  /** Show the problem as multiple choice when its answer allows it (`asChoice`). */
  choice?: boolean
  /**
   * The problem is over (solved, missed, or "Not learned yet"). Called once.
   * After "Not learned yet" there is no Next button: the parent moves on.
   */
  onSettled: (result: ProblemResult) => void
  onNext: () => void
}) {
  const t = useT()
  const locale = useLocale()
  const toolkit = useMemo(() => packToolkit(mathPack, locale), [locale])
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
  const [help, setHelp] = useState<Help>({ open: false, hints: 0, steps: 0 })
  const [notLearnedReady, setNotLearnedReady] = useState(false)
  const [scratchpad, setScratchpad] = useState(false)
  const [how, setHow] = useState(false)
  const layout = useMemo(() => layoutPrompt(problem.prompt.text), [problem])
  const helpRef = useRef<HTMLElement>(null)
  const feedbackRef = useRef<HTMLDivElement>(null)
  const [misreadUsed, setMisreadUsed] = useState(false)
  const pen = usePen()
  const byPen = pen.mode === 'pen' && penSupports(problem.prompt.input, pen.terms)

  // Feedback and help open inside the scrolling prompt area: bring them into view.
  useEffect(() => {
    const target = help.open ? helpRef.current : feedbackRef.current
    target?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' })
  }, [help.open, help.hints, help.steps, feedback])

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
      setFeedback({ kind: 'form', issue: verdict.issue })
      return
    }
    if (verdict.verdict === 'unreadable') {
      setFeedback({ kind: 'unreadable' })
      return
    }
    if (verdict.verdict !== 'correct' && byPen && !misreadUsed) {
      setFeedback({ kind: 'confirmRead', shown: shownAnswer(draft) })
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
      setFeedback({ kind: 'correct' })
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
    const said = tag ? gen.feedback?.(tag, instance.data, toolkit) : undefined
    if (attempts === 0) {
      setAttempts(1)
      setFeedback({ kind: 'retry', said })
    } else {
      setAttempts(2)
      setFeedback({ kind: 'reveal', said })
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
    <div className={styles.problem}>
      <div className={styles.stage}>
        <Card padding="md" className={styles.promptCard} data-prompt>
          <div className={styles.prompt}>
            {layout.lead ? (
              <RichText text={layout.lead} as="p" className={styles.promptText} />
            ) : null}
            <div className={styles.promptTools}>
              <ReadAloud text={problem.prompt.spoken} />
              <IconButton
                label={t('practice.how.title')}
                icon={<CircleHelp aria-hidden="true" />}
                aria-expanded={how}
                onClick={() => setHow(!how)}
                data-how-toggle
              />
              <IconButton
                label={t('practice.scratchpad')}
                icon={<NotebookPen aria-hidden="true" />}
                aria-expanded={scratchpad}
                onClick={() => setScratchpad(!scratchpad)}
                data-scratchpad-toggle
              />
            </div>
          </div>
          {layout.math !== undefined ? (
            <div className={styles.promptMath} data-prompt-math>
              <MathBlock latex={layout.math} />
            </div>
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

        {scratchpad ? <Scratchpad locale={locale} /> : null}

        <FeedbackBox feedback={feedback} ref={feedbackRef} />

        {help.open && !calibration ? (
          <section ref={helpRef} className={styles.help} aria-label={t('practice.help')}>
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
                  <Button
                    variant="ghost"
                    onClick={() => setHelp({ ...help, steps: help.steps + 1 })}
                  >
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
          <div className={styles.actions}>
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
                {t('practice.help')}
              </Button>
            )}
            {/* Distinct keys: Next is a new element, so it takes the focus and Enter moves on. */}
            {settled ? (
              <Button key="next" onClick={onNext} autoFocus data-next>
                {t('practice.next')}
              </Button>
            ) : (
              <Button
                key="check"
                icon={<Check aria-hidden="true" />}
                disabled={!isDraftReady(draft)}
                onClick={check}
              >
                {t('practice.check')}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * The "?" beside the instruction: how to give the answer (from the input and
 * the answer's form rules), and the pack's longer instruction if it has one.
 */
function HowPanel({ problem, penHint }: { problem: Problem; penHint: boolean }) {
  const t = useT()
  const input = problem.prompt.input
  const answer = problem.answer
  const lines: string[] = []
  const key: Record<typeof input.kind, MessageKey> = {
    number: 'practice.how.number',
    fraction: 'practice.how.fraction',
    expression: 'practice.how.expression',
    choice: 'practice.how.choice',
    quotientRemainder: 'practice.how.quotientRemainder',
  }
  lines.push(t(key[input.kind]))
  if (input.kind === 'fraction' && input.mixed) lines.push(t('practice.how.mixed'))
  if (answer.kind === 'fraction' && answer.reduced) lines.push(t('practice.how.reduced'))
  if (answer.kind === 'fraction' && answer.mixed === 'require') {
    lines.push(t('practice.how.mixedRequired'))
  }
  if (answer.kind === 'number' && answer.places) {
    lines.push(t('practice.how.places', { places: answer.places }))
  }
  if (penHint) lines.push(t('practice.how.pen'))
  return (
    <div className={styles.how} data-how>
      {problem.prompt.details ? <RichText text={problem.prompt.details.text} as="p" /> : null}
      <ul className={styles.howList}>
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  )
}

/** A draft as rich text, the way the pen reading showed it. */
function shownAnswer(draft: Draft): string {
  switch (draft.kind) {
    case 'text':
      return /[\\^{]/.test(draft.text) ? `$${draft.text}$` : draft.text
    case 'fraction':
      return `$${draft.whole ?? ''}\\frac{${draft.num}}{${draft.den}}$`
    case 'quotientRemainder':
      return `${draft.quotient} R ${draft.remainder}`
    case 'choice':
      return ''
  }
}

function FeedbackBox({
  feedback,
  ref,
}: {
  feedback: Feedback | undefined
  ref: Ref<HTMLDivElement>
}) {
  const t = useT()
  if (!feedback) return <div ref={ref} role="status" className={styles.feedbackEmpty} />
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
    case 'noted':
      line = t('calibration.noted')
      break
    case 'confirmRead':
      said = { text: `${t('practice.readAs')} ${feedback.shown}`, spoken: '' }
      line = t('practice.confirmRead')
      break
    case 'misread':
      line = t('practice.misreadThanks')
      break
  }
  const spoken = [said?.spoken, line].filter(Boolean).join(' ')
  return (
    <div
      ref={ref}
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
