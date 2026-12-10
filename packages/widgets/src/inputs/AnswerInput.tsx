/**
 * The answer area of a problem: the boxes an InputSpec asks for plus the
 * keypad. It edits a draft (core AnswerInput); checking is the app's job.
 *
 * Boxes are <input inputmode="none">: a hardware keyboard types into them, but
 * touch devices show our keypad instead of the system keyboard.
 */
import { Keyboard, PenLine } from 'lucide-react'
import { lazy, Suspense, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { AnswerInput as Draft, Locale } from '@openmathesis/core'
import { inkVariables, type Personal, type Shape } from '@openmathesis/ink'
import type { InputSpec, InputUnit } from '@openmathesis/pack-sdk'
import { INK_LABELS } from '../ink/labels.ts'
import { PenAnswer } from '../ink/PenAnswer.tsx'
import { RichText } from '../rich/RichText.tsx'
import { boxesOf, isBoxSpec, type BoxDef, type BoxSpec, type TapSpec } from './boxes.ts'
import {
  emptyDraft,
  fieldsOf,
  fieldValue,
  isDraftReady,
  withField,
  type FieldName,
} from './draft.ts'
import { Card, OrderInput, SortInput } from './Cards.tsx'
import { Keypad } from './Keypad.tsx'
import { TilesInput, WordsInput } from './Words.tsx'
import { allowedChars, keypadFor, type Key } from './keys.ts'
import { INPUT_LABELS, type InputLabels } from './labels.ts'
import type { MathFieldHandle } from './MathField.tsx'
import cards from './cards.module.css'
import styles from './inputs.module.css'

const MathField = lazy(() => import('./MathField.tsx').then((m) => ({ default: m.MathField })))

export interface AnswerInputProps {
  spec: InputSpec
  locale: Locale
  value: Draft
  onChange: (value: Draft) => void
  /** Enter in a box when the draft is complete. */
  onSubmit: () => void
  disabled?: boolean
  /** Hide the on-screen keypad (it is shown by default). */
  hideKeypad?: boolean
  autoFocus?: boolean
  /** Writing by hand (PLAN.md 9). Without it there is no pen switch. */
  pen?: PenOptions
}

export type InputMode = 'keys' | 'pen'

export interface PenOptions {
  mode: InputMode
  onMode: (mode: InputMode) => void
  /** The student's personal prototypes (never exported). */
  personal: Personal
  onCorrect?: (shape: Shape, embedding: Float32Array) => void
  /** Free-form terms (Ink B, a setting while it is below its target) may be written. */
  terms: boolean
}

/** True when this answer can be written by hand with these options. */
export function penSupports(spec: InputSpec, terms: boolean): boolean {
  if (!isBoxSpec(spec)) return false
  return spec.kind !== 'expression' || (terms && inkVariables(spec.variables))
}

export function AnswerInput(props: AnswerInputProps) {
  const { spec } = props
  return isBoxSpec(spec) ? <BoxInput {...props} spec={spec} /> : <TapInput {...props} spec={spec} />
}

/** Answers given by tapping: choices, cards to sort or order, words. */
function TapInput(props: AnswerInputProps & { spec: TapSpec }) {
  const { spec, value, onChange, disabled } = props
  const labels = INPUT_LABELS[props.locale]
  switch (spec.kind) {
    case 'choice':
      return (
        <ChoiceInput
          {...props}
          options={spec.options}
          pictures={spec.pictures}
          pictureOnly={spec.pictureOnly === true}
          labels={labels}
        />
      )
    case 'sort':
      return (
        <div className={styles.answer} data-input="sort">
          <SortInput
            items={spec.items}
            groups={spec.groups}
            value={value}
            onChange={onChange}
            disabled={disabled}
            labels={labels}
          />
        </div>
      )
    case 'text':
      return (
        <div className={styles.answer} data-input="text">
          <WordsInput
            spec={spec}
            value={value}
            onChange={onChange}
            onSubmit={props.onSubmit}
            disabled={disabled}
            autoFocus={props.autoFocus}
            labels={labels}
          />
        </div>
      )
    case 'tiles':
      return (
        <div className={styles.answer} data-input="tiles">
          <TilesInput
            tiles={spec.tiles}
            lang={spec.lang}
            value={value}
            onChange={onChange}
            disabled={disabled}
            labels={labels}
          />
        </div>
      )
    case 'order':
      return (
        <div className={styles.answer} data-input="order">
          <OrderInput
            items={spec.items}
            value={value}
            onChange={onChange}
            disabled={disabled}
            labels={labels}
          />
        </div>
      )
    default:
      return spec satisfies never
  }
}

/** Answers typed (or written) into boxes, with the keypad. */
function BoxInput(props: AnswerInputProps & { spec: BoxSpec }) {
  const { spec, locale, value, onChange, disabled } = props
  const labels = INPUT_LABELS[locale]
  const fields = fieldsOf(value)
  const [active, setActive] = useState<FieldName>(fields[0] ?? 'text')
  const boxes = useRef(new Map<FieldName, HTMLInputElement>())
  const math = useRef<MathFieldHandle>(null)

  const pen = props.pen && penSupports(spec, props.pen.terms) ? props.pen : undefined
  const modes = pen ? (
    <ModeSwitch
      locale={locale}
      mode={pen.mode}
      disabled={disabled}
      onMode={(mode) => {
        if (mode === pen.mode) return
        // The pen starts on an empty page; the keypad keeps what the pen read, to edit it.
        if (mode === 'pen') onChange(emptyDraft(spec))
        pen.onMode(mode)
      }}
    />
  ) : null
  if (pen?.mode === 'pen') {
    return (
      <div className={styles.answer} data-input={spec.kind} data-mode="pen">
        {modes}
        <PenAnswer
          spec={spec}
          locale={locale}
          onChange={onChange}
          disabled={disabled}
          personal={pen.personal}
          onCorrect={pen.onCorrect}
        />
      </div>
    )
  }

  const press = (key: Key) => {
    if (spec.kind === 'expression') {
      math.current?.press(key)
      return
    }
    const box = boxes.current.get(active)
    const current = fieldValue(value, active)
    const start = box?.selectionStart ?? current.length
    const end = box?.selectionEnd ?? current.length
    let next = current
    let caret = start
    if (key.kind === 'insert') {
      next = current.slice(0, start) + key.text + current.slice(end)
      caret = start + key.text.length
    } else if (key.kind === 'delete') {
      if (start !== end) next = current.slice(0, start) + current.slice(end)
      else if (start > 0) {
        next = current.slice(0, start - 1) + current.slice(start)
        caret = start - 1
      }
    } else if (key.kind === 'left') caret = Math.max(0, start - 1)
    else caret = Math.min(current.length, end + 1)
    if (next !== current) onChange(withField(value, active, next))
    requestAnimationFrame(() => {
      box?.focus()
      box?.setSelectionRange(caret, caret)
    })
  }

  // Enter submits a complete draft, otherwise moves on to the next empty box.
  const enter = () => {
    if (isDraftReady(value)) {
      props.onSubmit()
      return
    }
    const empty = fields.find((f) => fieldValue(value, f).trim() === '' && f !== 'whole')
    if (empty) boxes.current.get(empty)?.focus()
  }

  const box = (def: BoxDef) => (
    <Box
      key={def.name}
      value={fieldValue(value, def.name)}
      name={def.label}
      size={def.compact ? 'small' : 'normal'}
      allowed={allowedChars(spec)}
      disabled={disabled}
      autoFocus={props.autoFocus && def.name === fields[0]}
      setElement={(el) => {
        if (el) boxes.current.set(def.name, el)
        else boxes.current.delete(def.name)
      }}
      onFocus={() => setActive(def.name)}
      onChange={(text) => onChange(withField(value, def.name, text))}
      onEnter={enter}
    />
  )
  const shown = boxesOf(spec, labels).map(box)

  let area: ReactNode
  switch (spec.kind) {
    case 'number':
      area = (
        <Labelled before={spec.before} after={spec.after} unit={spec.unit}>
          {shown}
        </Labelled>
      )
      break
    case 'fraction':
      area = (
        <Labelled before={spec.before} unit={spec.unit}>
          <span className={styles.mixed}>
            {spec.mixed ? shown[0] : null}
            <span className={styles.fraction}>
              {shown.at(-2)}
              <span className={styles.fractionBar} aria-hidden="true" />
              {shown.at(-1)}
            </span>
          </span>
        </Labelled>
      )
      break
    case 'quotientRemainder':
      area = (
        <span className={styles.labelled}>
          {shown[0]}
          <span className={styles.word}>{labels.remainderWord}</span>
          {shown[1]}
        </span>
      )
      break
    case 'point':
      area = (
        <span className={styles.labelled}>
          <span className={styles.word} aria-hidden="true">
            (
          </span>
          {shown[0]}
          <span className={styles.word} aria-hidden="true">
            |
          </span>
          {shown[1]}
          <span className={styles.word} aria-hidden="true">
            )
          </span>
        </span>
      )
      break
    case 'compound':
      area =
        spec.layout === 'vector' ? (
          <span className={styles.vector} data-layout="vector">
            {shown}
          </span>
        ) : (
          <span className={styles.labelled}>
            {spec.units.map((unit, i) => (
              <span key={i} className={styles.labelled}>
                {shown[i]}
                <span className={styles.word} aria-hidden="true">
                  {unit}
                </span>
              </span>
            ))}
          </span>
        )
      break
    case 'expression':
      area = (
        <Labelled before={spec.before}>
          <Suspense fallback={<span className={styles.mathHost} />}>
            <MathField
              ref={math}
              value={value.kind === 'text' ? value.text : ''}
              label={labels.answer}
              disabled={disabled}
              autoFocus={props.autoFocus}
              onChange={(latex) => onChange({ kind: 'text', text: latex })}
              onEnter={enter}
            />
          </Suspense>
        </Labelled>
      )
      break
    default:
      area = spec satisfies never
  }

  return (
    <div className={styles.answer} data-input={spec.kind} data-mode="keys">
      {modes}
      <div className={styles.area}>{area}</div>
      {props.hideKeypad ? null : (
        <Keypad rows={keypadFor(spec, locale)} locale={locale} onKey={press} disabled={disabled} />
      )}
    </div>
  )
}

function ModeSwitch({
  locale,
  mode,
  disabled,
  onMode,
}: {
  locale: Locale
  mode: InputMode
  disabled?: boolean
  onMode: (mode: InputMode) => void
}) {
  const labels = INK_LABELS[locale]
  const option = (value: InputMode, icon: ReactNode, text: string) => (
    <button
      type="button"
      className={styles.mode}
      aria-pressed={mode === value}
      disabled={disabled}
      data-mode-switch={value}
      onClick={() => onMode(value)}
    >
      {icon}
      {text}
    </button>
  )
  return (
    <div className={styles.modes} role="group" aria-label={labels.inputMode}>
      {option('keys', <Keyboard aria-hidden="true" />, labels.keys)}
      {option('pen', <PenLine aria-hidden="true" />, labels.pen)}
    </div>
  )
}

function Labelled({
  before,
  after,
  unit,
  children,
}: {
  before?: string
  after?: string
  unit?: InputUnit
  children: ReactNode
}) {
  // The unit is part of the boxes' names, so screen readers skip the visible text.
  const unitText = (
    <span className={styles.word} data-unit aria-hidden="true">
      {unit?.text}
    </span>
  )
  return (
    <span className={styles.labelled}>
      {before ? <RichText text={before} className={styles.word} /> : null}
      {unit?.before ? unitText : null}
      {children}
      {unit && !unit.before ? unitText : null}
      {after ? <RichText text={after} className={styles.word} /> : null}
    </span>
  )
}

interface BoxProps {
  value: string
  name: string
  size: 'normal' | 'small'
  allowed: RegExp
  disabled?: boolean
  autoFocus?: boolean
  setElement: (el: HTMLInputElement | null) => void
  onFocus: () => void
  onChange: (text: string) => void
  onEnter: () => void
}

function Box({
  value,
  name,
  size,
  allowed,
  disabled,
  autoFocus,
  setElement,
  onFocus,
  onChange,
  onEnter,
}: BoxProps) {
  const keep = (text: string) => [...text].filter((c) => allowed.test(c)).join('')
  return (
    <input
      ref={setElement}
      className={`${styles.box} ${size === 'small' ? styles.small : ''}`}
      value={value}
      aria-label={name}
      inputMode="none"
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
      disabled={disabled}
      autoFocus={autoFocus}
      size={Math.max(size === 'small' ? 2 : 3, value.length + 1)}
      onFocus={onFocus}
      onChange={(e) => onChange(keep(e.target.value))}
      onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
          e.preventDefault()
          onEnter()
        }
      }}
    />
  )
}

function ChoiceInput({
  options,
  pictures,
  pictureOnly,
  value,
  onChange,
  onSubmit,
  disabled,
  labels,
}: AnswerInputProps & {
  options: readonly string[]
  pictures: readonly string[] | undefined
  /** Pictures without their visible labels (the label stays the accessible name). */
  pictureOnly: boolean
  labels: InputLabels
}) {
  const selected = value.kind === 'choice' ? value.index : -1
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const select = (index: number) => {
    onChange({ kind: 'choice', index })
    buttons.current[index]?.focus()
  }
  return (
    <div
      className={pictures ? cards.pictureChoices : styles.choices}
      role="radiogroup"
      aria-label={labels.chooseAnswer}
    >
      {options.map((option, i) => (
        <button
          key={i}
          ref={(el) => {
            buttons.current[i] = el
          }}
          type="button"
          role="radio"
          aria-checked={selected === i}
          tabIndex={selected === i || (selected < 0 && i === 0) ? 0 : -1}
          className={pictures ? cards.pictureChoice : styles.choice}
          disabled={disabled}
          onClick={() => select(i)}
          onKeyDown={(e) => {
            const n = options.length
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') select((i + 1) % n)
            else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') select((i - 1 + n) % n)
            else if (e.key === 'Enter' && selected >= 0) onSubmit()
            else return
            e.preventDefault()
          }}
        >
          {pictures ? (
            <Card item={{ label: option, picture: pictures[i] }} hideLabel={pictureOnly} />
          ) : (
            <RichText text={option} />
          )}
        </button>
      ))}
    </div>
  )
}
