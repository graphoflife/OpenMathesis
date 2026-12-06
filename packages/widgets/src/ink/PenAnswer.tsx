/**
 * Answering with a pen (PLAN.md 9, Ink A and Ink B). Every box of the answer
 * becomes a writing box with guide lines; what is read appears under it at
 * once, symbol by symbol, and fills the draft. The draft is what the Check
 * button checks, so the student always sees and confirms exactly what will be
 * checked. Tapping a symbol offers the other symbols the answer type allows;
 * choosing one corrects it and keeps the student's writing as a personal
 * prototype (stage 4).
 *
 * The reader knows the answer type, never the expected value.
 */
import { Trash2, Undo2 } from 'lucide-react'
import { Fragment, useEffect, useMemo, useState } from 'react'
import type { AnswerInput as Draft, Locale } from '@openmathesis/core'
import type {
  ExpressionReading,
  Ink,
  NumberReading,
  NumberType,
  Overrides,
  Personal,
  ReadSymbol,
  Shape,
} from '@openmathesis/ink'
import type { InputSpec } from '@openmathesis/pack-sdk'
import { RichText } from '../rich/RichText.tsx'
import { emptyDraft, partName, withField, type FieldName } from '../inputs/draft.ts'
import { INPUT_LABELS, withUnit, type InputLabels } from '../inputs/labels.ts'
import { guidesFor, InkCanvas } from './InkCanvas.tsx'
import { INK_LABELS } from './labels.ts'
import type { createRecognizer, Recognizer } from './recognizer.ts'
import styles from './ink.module.css'

/** Inputs written by hand: not the tap-only ones (choice, sort, order). */
type PenSpec = Exclude<InputSpec, { kind: 'choice' | 'sort' | 'order' | 'text' | 'tiles' }>

interface FieldDef {
  readonly name: FieldName
  /** A number box (Ink A), or `undefined` for a free-form term (Ink B). */
  readonly type: NumberType | undefined
  readonly label: string
  readonly size: 'wide' | 'small' | 'term'
}

function fieldsFor(spec: PenSpec, labels: InputLabels): FieldDef[] {
  switch (spec.kind) {
    case 'number':
      return [
        {
          name: 'text',
          type:
            spec.keypad === 'decimal' || spec.keypad === 'signed' || spec.keypad === 'signedDecimal'
              ? spec.keypad
              : 'digits',
          label: withUnit(labels.answer, spec.unit?.text),
          size: 'wide',
        },
      ]
    case 'fraction': {
      const unit = (name: string) => withUnit(name, spec.unit?.text)
      return [
        ...(spec.mixed
          ? [{ name: 'whole', type: 'signed', label: unit(labels.whole), size: 'small' } as const]
          : []),
        { name: 'num', type: 'signed', label: unit(labels.numerator), size: 'small' },
        { name: 'den', type: 'digits', label: unit(labels.denominator), size: 'small' },
      ]
    }
    case 'quotientRemainder':
      return [
        { name: 'quotient', type: 'digits', label: labels.quotient, size: 'small' },
        { name: 'remainder', type: 'digits', label: labels.remainder, size: 'small' },
      ]
    case 'point':
      return [
        { name: 'x', type: 'signedDecimal', label: labels.xCoordinate, size: 'small' },
        { name: 'y', type: 'signedDecimal', label: labels.yCoordinate, size: 'small' },
      ]
    case 'compound':
      return spec.units.map((unit, i) => ({
        name: partName(i),
        type: spec.layout === 'vector' || spec.signed ? 'signedDecimal' : 'decimal',
        label: withUnit(labels.answer, unit),
        size: 'small',
      }))
    case 'expression':
      return [{ name: 'text', type: undefined, label: labels.answer, size: 'term' }]
  }
}

interface FieldState {
  readonly ink: Ink
  readonly height: number
  readonly overrides: Overrides
  readonly reading: NumberReading | ExpressionReading | undefined
}

const EMPTY: FieldState = { ink: [], height: 0, overrides: {}, reading: undefined }

function textOf(reading: FieldState['reading']): string {
  if (!reading) return ''
  return 'latex' in reading ? reading.latex : reading.text
}

export interface PenAnswerProps {
  spec: PenSpec
  locale: Locale
  onChange: (draft: Draft) => void
  disabled?: boolean
  /** The student's personal prototypes (never exported). */
  personal: Personal
  /** A symbol was corrected: keep this writing as a prototype of `shape`. */
  onCorrect?: (shape: Shape, embedding: Float32Array) => void
}

/** Shown for a symbol: digits as they are, the rest as the sign (a dot in a term as a times dot). */
function symbolText(shape: Shape, term: boolean): string {
  switch (shape) {
    case '-':
      return '−'
    case 'dot':
      return term ? '·' : '.'
    case 'comma':
      return ','
    case 'root':
      return '√'
    default:
      return shape
  }
}

function shapeName(shape: Shape, labels: InputLabels): string | undefined {
  switch (shape) {
    case '-':
      return labels.minus
    case '+':
      return labels.plus
    case 'dot':
      return labels.point
    case 'comma':
      return labels.comma
    case ':':
      return labels.divide
    case '(':
      return labels.open
    case ')':
      return labels.close
    default:
      return undefined
  }
}

export function PenAnswer({
  spec,
  locale,
  onChange,
  disabled,
  personal,
  onCorrect,
}: PenAnswerProps) {
  const labels = INK_LABELS[locale]
  const inputLabels = INPUT_LABELS[locale]
  const defs = fieldsFor(spec, inputLabels)
  const [module, setModule] = useState<{ createRecognizer: typeof createRecognizer } | null>(null)
  const [fields, setFields] = useState<Partial<Record<FieldName, FieldState>>>({})
  const [open, setOpen] = useState<{ field: FieldName; key: string } | null>(null)
  const [order, setOrder] = useState<FieldName[]>([])

  useEffect(() => {
    let alive = true
    void import('./recognizer.ts').then((m) => {
      if (alive) setModule(m)
    })
    return () => {
      alive = false
    }
  }, [])

  const rec = useMemo<Recognizer | null>(
    () => (module ? module.createRecognizer(personal) : null),
    [module, personal],
  )

  const read = (def: FieldDef, state: Omit<FieldState, 'reading'>): FieldState['reading'] => {
    if (!rec || state.ink.length === 0) return undefined
    const guides = guidesFor(state.height)
    if (def.type) return rec.number(state.ink, guides, def.type, state.overrides)
    const variables = spec.kind === 'expression' ? spec.variables : []
    return rec.expression(state.ink, guides, {
      variables,
      decimalComma: locale === 'fr-CH' || locale === 'it-CH',
      overrides: state.overrides,
    })
  }

  const update = (def: FieldDef, patch: Partial<Omit<FieldState, 'reading'>>) => {
    const before = fields[def.name] ?? EMPTY
    const base = { ink: before.ink, height: before.height, overrides: before.overrides, ...patch }
    const next = { ...fields, [def.name]: { ...base, reading: read(def, base) } }
    setFields(next)
    let draft = emptyDraft(spec)
    for (const d of defs) draft = withField(draft, d.name, textOf(next[d.name]?.reading))
    onChange(draft)
  }

  const write = (def: FieldDef, ink: Ink, height: number) => {
    const before = fields[def.name] ?? EMPTY
    // Corrections stay valid while their strokes are still there.
    const keep = Object.fromEntries(
      Object.entries(before.overrides).filter(([key]) =>
        key.split(',').every((s) => Number(s) < ink.length),
      ),
    )
    setOpen(null)
    setOrder([...order.filter((n) => n !== def.name), def.name])
    update(def, { ink, height, overrides: ink.length < before.ink.length ? {} : keep })
  }

  const undo = () => {
    const last = order[order.length - 1]
    const def = defs.find((d) => d.name === last)
    const state = last ? fields[last] : undefined
    if (!def || !state) return
    const ink = state.ink.slice(0, -1)
    if (ink.length === 0) setOrder(order.slice(0, -1))
    setOpen(null)
    update(def, { ink, overrides: {} })
  }

  const clear = () => {
    setFields({})
    setOrder([])
    setOpen(null)
    onChange(emptyDraft(spec))
  }

  const correct = (def: FieldDef, symbol: ReadSymbol, shape: Shape) => {
    const state = fields[def.name]
    if (!state) return
    setOpen(null)
    if (rec && onCorrect)
      onCorrect(shape, rec.embedding(state.ink, symbol.strokes, guidesFor(state.height)))
    update(def, { overrides: { ...state.overrides, [symbol.key]: shape } })
  }

  const box = (def: FieldDef) => {
    const term = def.type === undefined
    const state = fields[def.name] ?? EMPTY
    const reading = state.reading
    const symbols = reading?.symbols ?? []
    const opened = open?.field === def.name ? symbols.find((s) => s.key === open.key) : undefined
    return (
      <div
        className={`${styles.field} ${
          def.size === 'wide'
            ? styles.fieldWide
            : def.size === 'term'
              ? styles.fieldTerm
              : styles.fieldSmall
        }`}
        key={def.name}
        data-pen-field={def.name}
      >
        <InkCanvas
          ink={state.ink}
          onChange={(ink, size) => write(def, ink, size.height)}
          label={`${labels.writeHere}: ${def.label}`}
          guides
          disabled={disabled || !rec}
          className={
            def.size === 'wide'
              ? styles.boxWide
              : def.size === 'term'
                ? styles.boxTerm
                : styles.boxSmall
          }
          name={def.name}
        />
        <div className={styles.reading} aria-live="polite" data-reading={textOf(reading)}>
          {!rec ? (
            labels.loading
          ) : symbols.length === 0 ? (
            def.size === 'small' ? null : (
              labels.nothingRead
            )
          ) : (
            <>
              <span>{labels.read}:</span>
              {reading && 'latex' in reading ? (
                <RichText text={`$${reading.latex}$`} className={styles.latex} />
              ) : null}
              {symbols.map((s) => {
                const shown = symbolText(s.shape, term)
                const unsure = s.p < 0.6
                return (
                  <button
                    key={s.key}
                    type="button"
                    className={styles.symbol}
                    data-unsure={unsure ? '' : undefined}
                    data-symbol={s.shape}
                    aria-expanded={opened?.key === s.key}
                    aria-label={`${shapeName(s.shape, inputLabels) ?? shown}${unsure ? `, ${labels.unsure}` : ''}, ${labels.change}`}
                    disabled={disabled || s.alternatives.length === 0}
                    onClick={() =>
                      setOpen(opened?.key === s.key ? null : { field: def.name, key: s.key })
                    }
                  >
                    {shown}
                  </button>
                )
              })}
            </>
          )}
        </div>
        {opened ? (
          <div className={styles.alternatives} role="group" aria-label={labels.meant}>
            <span className={styles.alternativesLabel}>{labels.meant}</span>
            {opened.alternatives.map((shape) => (
              <button
                key={shape}
                type="button"
                className={styles.symbol}
                data-alternative={shape}
                aria-label={shapeName(shape, inputLabels) ?? shape}
                onClick={() => correct(def, opened, shape)}
              >
                {symbolText(shape, term)}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    )
  }

  const byName = (name: FieldName) => defs.find((d) => d.name === name)!
  let area
  switch (spec.kind) {
    case 'fraction':
      area = (
        <>
          {spec.before ? <RichText text={spec.before} className={styles.word} /> : null}
          {spec.unit?.before ? (
            <span className={styles.word} aria-hidden="true">
              {spec.unit.text}
            </span>
          ) : null}
          {spec.mixed ? box(byName('whole')) : null}
          <span className={styles.fraction}>
            {box(byName('num'))}
            <span className={styles.fractionBar} aria-hidden="true" />
            {box(byName('den'))}
          </span>
          {spec.unit && !spec.unit.before ? (
            <span className={styles.word} aria-hidden="true">
              {spec.unit.text}
            </span>
          ) : null}
        </>
      )
      break
    case 'quotientRemainder':
      area = (
        <>
          {box(byName('quotient'))}
          <span className={styles.word}>{inputLabels.remainderWord}</span>
          {box(byName('remainder'))}
        </>
      )
      break
    case 'point':
      area = (
        <>
          <span className={styles.word} aria-hidden="true">
            (
          </span>
          {box(byName('x'))}
          <span className={styles.word} aria-hidden="true">
            |
          </span>
          {box(byName('y'))}
          <span className={styles.word} aria-hidden="true">
            )
          </span>
        </>
      )
      break
    case 'compound':
      area = (
        <>
          {spec.units.map((unit, i) => (
            <Fragment key={i}>
              {box(defs[i]!)}
              <span className={styles.word} aria-hidden="true">
                {unit}
              </span>
            </Fragment>
          ))}
        </>
      )
      break
    case 'number':
    case 'expression': {
      const unit = spec.kind === 'number' ? spec.unit : undefined
      const unitText = unit ? (
        <span className={styles.word} aria-hidden="true">
          {unit.text}
        </span>
      ) : null
      area = (
        <>
          {spec.before ? <RichText text={spec.before} className={styles.word} /> : null}
          {unit?.before ? unitText : null}
          {box(defs[0]!)}
          {unit && !unit.before ? unitText : null}
          {spec.kind === 'number' && spec.after ? (
            <RichText text={spec.after} className={styles.word} />
          ) : null}
        </>
      )
    }
  }

  const empty = defs.every((d) => (fields[d.name]?.ink.length ?? 0) === 0)
  return (
    <div className={styles.pen} data-pen>
      <div className={styles.penArea}>{area}</div>
      <div className={styles.tools}>
        <button
          type="button"
          className={styles.tool}
          disabled={disabled || empty}
          onClick={undo}
          data-pen-undo
        >
          <Undo2 aria-hidden="true" />
          {labels.undo}
        </button>
        <button
          type="button"
          className={styles.tool}
          disabled={disabled || empty}
          onClick={clear}
          data-pen-clear
        >
          <Trash2 aria-hidden="true" />
          {labels.clear}
        </button>
      </div>
    </div>
  )
}
