/**
 * One "Wozu?" card (PLAN.md section 12): who uses the topic, the situation,
 * an optional picture and an optional model to play with (a slider and the
 * values it changes, computed exactly with core's parser and arithmetic).
 */
import { useId, useMemo, useState } from 'react'
import {
  evaluateForDisplay,
  formatNumber,
  NOTATION,
  parseExpr,
  R,
  type Locale,
  type Rational,
} from '@openmathesis/core'
import type { UseDef, UseModel } from '@openmathesis/pack-sdk'
import { RichText, SceneView } from '@openmathesis/widgets'
import { ReadAloud } from '../../components/ReadAloud.tsx'
import { useT } from '../../i18n/I18nProvider.tsx'
import { contentToolkit } from '../../learning/packContent.ts'
import { FieldIcon } from './fields.tsx'
import styles from './Uses.module.css'

export function UseCardView({ use, locale }: { use: UseDef; locale: Locale }) {
  const t = useT()
  const card = useMemo(() => use.card(contentToolkit(locale)), [use, locale])
  return (
    <article className={styles.card} data-use={use.id}>
      <header className={styles.cardHead}>
        <span className={styles.fieldIcon}>
          <FieldIcon field={use.field} size={22} />
        </span>
        <div className={styles.cardWho}>
          <RichText text={card.who.text} className={styles.who} />
          <span className={styles.perspective}>{t(`uses.perspective.${use.perspective}`)}</span>
        </div>
      </header>
      <div className={styles.situation}>
        <RichText text={card.said.text} as="p" />
        <ReadAloud text={`${card.who.spoken}. ${card.said.spoken}`} />
      </div>
      {card.scene ? (
        <SceneView scene={card.scene} locale={locale} className={styles.scene} />
      ) : null}
      {card.model ? <ModelView model={card.model} locale={locale} /> : null}
    </article>
  )
}

/** Exact value, rounded to `digits` places, or exact up to 2 places. */
function show(value: Rational, digits: number | undefined, locale: Locale): string {
  const notation = NOTATION[locale]
  const places = R.decimalPlaces(value)
  const max = digits ?? (places !== undefined && places <= 2 ? places : 2)
  return formatNumber(value, notation, { maxFractionDigits: max })
}

function ModelView({ model, locale }: { model: UseModel; locale: Locale }) {
  const id = useId()
  const [x, setX] = useState(model.start)
  const lines = useMemo(
    () =>
      model.lines.map((line) => {
        const parsed = parseExpr(line.expr)
        if (!parsed.ok) return undefined
        try {
          return evaluateForDisplay(parsed.value, { [model.variable]: R.fromNumber(x) })
        } catch {
          return undefined
        }
      }),
    [model, x],
  )
  const notation = NOTATION[locale]
  return (
    <div className={styles.model} data-use-model>
      <label htmlFor={id} className={styles.modelLabel}>
        <RichText text={model.label.text} />
        <output htmlFor={id} className={styles.modelValue}>
          {formatNumber(R.fromNumber(x), notation)}
        </output>
      </label>
      <input
        id={id}
        type="range"
        min={model.min}
        max={model.max}
        step={model.step}
        value={x}
        onChange={(e) => setX(Number(e.target.value))}
        className={styles.slider}
      />
      <dl className={styles.modelLines} aria-live="polite">
        {model.lines.map((line, i) => {
          const value = lines[i]
          return (
            <div key={i} className={styles.modelLine}>
              <dt>
                <RichText text={line.label.text} />
              </dt>
              <dd>
                {value ? show(value, line.digits, locale) : '–'}
                {line.unit ? ` ${line.unit}` : ''}
              </dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
