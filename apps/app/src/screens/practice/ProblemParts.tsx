/**
 * The parts of a problem (ProblemView): the help with hints and steps, the
 * "?" panel on how to answer, and the feedback box.
 */
import { Lightbulb } from 'lucide-react'
import type { Ref } from 'react'
import type { AnswerInput as Draft, FormIssue, TypoSpot } from '@openmathesis/core'
import {
  escapeRich,
  type InputSpec,
  type Problem,
  type Said,
  type Step,
} from '@openmathesis/pack-sdk'
import { Button } from '@openmathesis/ui'
import { RichText } from '@openmathesis/widgets'
import { HearWords, ReadAloud } from '../../components/ReadAloud.tsx'
import type { MessageKey } from '../../i18n/catalogs.ts'
import { useT } from '../../i18n/I18nProvider.tsx'
import { StepList } from './Steps.tsx'
import styles from './PracticeScreen.module.css'

export type Feedback =
  /**
   * `words`: the problem's words in a target language, marked (`⟦nl-NL|het huis⟧`): the
   * right answer when it is in that language, else the words of the prompt. Shown with a
   * speaker that reads only them. `note`: what to notice, e.g. the accents left out.
   */
  | { kind: 'correct'; words?: string; note?: Said }
  /** `typo`: where a typed word is one letter off; `lang` is its language. */
  | { kind: 'form'; issue: FormIssue; typo?: TypoSpot; lang?: string }
  | { kind: 'unreadable' }
  /** `words`: only the prompt's target-language words, so the answer is not given away. */
  | { kind: 'retry'; said?: Said; words?: string }
  | { kind: 'reveal'; said?: Said; words?: string }
  | { kind: 'noted' }
  /** A handwritten answer is wrong: was it read right? */
  | { kind: 'confirmRead'; shown: string }
  | { kind: 'misread' }

export interface Help {
  open: boolean
  hints: number
  steps: number
}

/** Hints one by one, then the worked steps one by one or all at once. */
export function HelpPanel({
  help,
  hints,
  steps,
  onChange,
  ref,
}: {
  help: Help
  hints: readonly Said[]
  steps: readonly Step[]
  onChange: (help: Help) => void
  ref: Ref<HTMLElement>
}) {
  const t = useT()
  return (
    <section ref={ref} className={styles.help} aria-label={t('practice.help')} data-help>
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
          <Button variant="ghost" onClick={() => onChange({ ...help, hints: help.hints + 1 })}>
            {help.hints === 0 ? t('practice.hint') : t('practice.moreHint')}
          </Button>
        ) : null}
        {help.steps === 0 ? (
          <Button variant="ghost" onClick={() => onChange({ ...help, steps: 1 })}>
            {t('practice.showSteps')}
          </Button>
        ) : null}
        {help.steps > 0 && help.steps < steps.length ? (
          <>
            <Button variant="ghost" onClick={() => onChange({ ...help, steps: help.steps + 1 })}>
              {t('practice.nextStep')}
            </Button>
            <Button variant="ghost" onClick={() => onChange({ ...help, steps: steps.length })}>
              {t('practice.allSteps')}
            </Button>
          </>
        ) : null}
      </div>
    </section>
  )
}

/**
 * The "?" beside the instruction: how to give the answer (from the input and
 * the answer's form rules), and the pack's longer instruction if it has one.
 */
export function HowPanel({ problem, penHint }: { problem: Problem; penHint: boolean }) {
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
    point: 'practice.how.point',
    compound: 'practice.how.compound',
    sort: 'practice.how.sort',
    order: 'practice.how.order',
    text: 'practice.how.text',
    tiles: 'practice.how.tiles',
  }
  lines.push(t(key[input.kind]))
  if (answer.kind === 'text' && answer.article) lines.push(t('practice.how.article'))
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

/** A draft as rich text, the way the pen reading showed it, with the input's units. */
export function shownAnswer(draft: Draft, input?: InputSpec): string {
  switch (draft.kind) {
    case 'text': {
      const text = /[\\^{]/.test(draft.text) ? `$${draft.text}$` : draft.text
      const unit = input?.kind === 'number' ? input.unit : undefined
      if (!unit) return text
      return unit.before ? `${escapeRich(unit.text)} ${text}` : `${text} ${escapeRich(unit.text)}`
    }
    case 'fraction':
      return `$${draft.whole ?? ''}\\frac{${draft.num}}{${draft.den}}$`
    case 'quotientRemainder':
      return `${draft.quotient} R ${draft.remainder}`
    case 'point':
      return `(${draft.x} | ${draft.y})`
    case 'compound': {
      const units = input?.kind === 'compound' ? input.units : []
      if (input?.kind === 'compound' && input.layout === 'vector') {
        return `$\\begin{pmatrix}${draft.parts.join('\\\\')}\\end{pmatrix}$`
      }
      return draft.parts
        .map((part, i) => [part, units[i] ? escapeRich(units[i]) : ''].filter(Boolean).join(' '))
        .join(' ')
    }
    case 'sort': {
      // "Im Boden: Karotte, Kartoffel; Am Baum: Apfel", groups in their order.
      if (input?.kind !== 'sort') return ''
      return input.groups
        .map((group, g) => {
          const members = input.items.filter((_, i) => draft.groups[i] === g)
          return members.length ? `${group.label}: ${members.map((m) => m.label).join(', ')}` : ''
        })
        .filter(Boolean)
        .join('; ')
    }
    case 'order':
      if (input?.kind !== 'order') return ''
      return draft.order.map((i) => input.items[i]?.label ?? '').join(' → ')
    case 'tiles':
      if (input?.kind !== 'tiles') return ''
      return escapeRich(draft.order.map((i) => input.tiles[i] ?? '').join(' '))
    case 'choice':
      return ''
  }
}

export function FeedbackBox({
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
  // Shown after the line: a note.
  let after: Said[] = []
  // The target-language words, with their own speaker.
  let words: string | undefined
  switch (feedback.kind) {
    case 'correct':
      tone = 'success'
      line = t('practice.correct')
      words = feedback.words
      after = feedback.note ? [feedback.note] : []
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
      words = feedback.words
      break
    case 'reveal':
      tone = 'retry'
      said = feedback.said
      line = t('practice.reveal')
      words = feedback.words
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
  const spoken = [said?.spoken, line, words, ...after.map((s) => s.spoken)]
    .filter(Boolean)
    .join(' ')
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
        {feedback.kind === 'form' && feedback.typo ? (
          <TypoLine typo={feedback.typo} lang={feedback.lang} />
        ) : null}
        {words ? <HearWords words={words} /> : null}
        {after.map((s, i) => (
          <RichText key={i} text={s.text} as="p" />
        ))}
      </div>
      <ReadAloud text={spoken} variant="plain" />
    </div>
  )
}

/** The typed text with the letter that is off marked (a missing letter: an empty mark). */
function TypoLine({ typo, lang }: { typo: TypoSpot; lang: string | undefined }) {
  const t = useT()
  const chars = [...typo.typed]
  return (
    <p className={styles.typo} data-typo={typo.at}>
      <span lang={lang}>
        {chars.slice(0, typo.at).join('')}
        <mark className={styles.typoMark}>{chars[typo.at] ?? '\u00a0'}</mark>
        {chars.slice(typo.at + 1).join('')}
      </span>
      <span className="visually-hidden">, {t('practice.typoAt', { position: typo.at + 1 })}</span>
    </p>
  )
}
