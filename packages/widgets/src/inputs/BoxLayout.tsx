/**
 * Where the boxes of an answer stand: beside their words and units, over a fraction bar, in a
 * vector. The boxes are typed into (AnswerInput) or written into (PenAnswer); the layout is one.
 */
import type { ReactNode } from 'react'
import { RichText } from '../rich/RichText.tsx'
import type { BoxSpec } from './boxes.ts'
import type { InputLabels } from './labels.ts'
import styles from './inputs.module.css'

/** Said by the boxes' names already, so screen readers skip it. */
function Word({ text, unit }: { text: string; unit?: boolean }) {
  return (
    <span className={styles.word} aria-hidden="true" {...(unit ? { 'data-unit': true } : {})}>
      {text}
    </span>
  )
}

export function BoxLayout({
  spec,
  labels,
  boxes,
  row = styles.labelled,
}: {
  spec: BoxSpec
  labels: InputLabels
  /** One box per `boxesOf(spec)`, in that order. */
  boxes: readonly ReactNode[]
  /** The class of the row (the pen's boxes need its whole width). */
  row?: string | undefined
}) {
  switch (spec.kind) {
    case 'number':
    case 'fraction':
    case 'expression': {
      const unit = spec.kind === 'expression' ? undefined : spec.unit
      const after = spec.kind === 'number' ? spec.after : undefined
      return (
        <span className={row}>
          {spec.before ? <RichText text={spec.before} className={styles.word} /> : null}
          {unit?.before ? <Word text={unit.text} unit /> : null}
          {spec.kind === 'fraction' ? (
            <span className={styles.mixed}>
              {spec.mixed ? boxes[0] : null}
              <span className={styles.fraction}>
                {boxes.at(-2)}
                <span className={styles.fractionBar} aria-hidden="true" />
                {boxes.at(-1)}
              </span>
            </span>
          ) : (
            boxes[0]
          )}
          {unit && !unit.before ? <Word text={unit.text} unit /> : null}
          {after ? <RichText text={after} className={styles.word} /> : null}
        </span>
      )
    }
    case 'quotientRemainder':
      return (
        <span className={row}>
          {boxes[0]}
          <span className={styles.word}>{labels.remainderWord}</span>
          {boxes[1]}
        </span>
      )
    case 'point':
      return (
        <span className={row}>
          <Word text="(" />
          {boxes[0]}
          <Word text="|" />
          {boxes[1]}
          <Word text=")" />
        </span>
      )
    case 'compound':
      return spec.layout === 'vector' ? (
        <span className={styles.vector} data-layout="vector">
          {boxes}
        </span>
      ) : (
        <span className={row}>
          {spec.units.map((unit, i) => (
            <span key={i} className={styles.labelled}>
              {boxes[i]}
              <Word text={unit} />
            </span>
          ))}
        </span>
      )
  }
}
