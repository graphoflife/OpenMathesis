import { useId, type ReactNode } from 'react'
import type { Locale } from '@openmathesis/core'
import { fractionLabel, type NumberLineScene } from '@openmathesis/pack-sdk'
import { formatValue } from './labels.ts'
import { StackedFraction } from './StackedFraction.tsx'
import { LINE, TEXT, ToneDefs, toneFill } from './tones.tsx'

const WIDTH = 480
const PAD = 24
const LINE_Y = 84
const FONT = 18
/** Middle of the label row under the line; stacked fractions need a deeper row. */
const LABEL_MID = 22
const FRACTION_MID = 34

/** Number line (Zahlenstrahl), with `fractions` a fraction scale, with `empty` a Rechenstrich. */
export function NumberLine({
  scene,
  label,
  locale,
}: {
  scene: NumberLineScene
  label: string
  locale: Locale
}) {
  const id = useId()
  const arrow = `${id}-arrow`
  const span = scene.max - scene.min
  const x = (v: number) => PAD + ((v - scene.min) / span) * (WIDTH - 2 * PAD)
  const marks = scene.marks ?? []
  const jumps = scene.jumps ?? []
  const fractions = scene.fractions
  const labelMid = LINE_Y + (fractions ? FRACTION_MID : LABEL_MID)
  const bottom = fractions ? 144 : 128

  const ticks: { at: number; labelled: boolean; whole: boolean }[] = []
  const every = Math.max(1, scene.labelEvery)
  if (!scene.empty && fractions) {
    const den = fractions.den
    const count = Math.round(span * den)
    for (let i = 0; i <= count; i++) {
      const k = scene.min * den + i
      const whole = k % den === 0
      ticks.push({ at: k / den, labelled: whole || i % every === 0, whole })
    }
  } else if (!scene.empty) {
    const count = Math.round(span / scene.tick)
    for (let i = 0; i <= count; i++) {
      ticks.push({ at: scene.min + i * scene.tick, labelled: i % every === 0, whole: false })
    }
  }

  /** A value under the line: a stacked fraction on a fraction scale, else the number. */
  const valueLabel = (at: number, bold = false): ReactNode => {
    const parts = fractions && fractionLabel(at, fractions.den, fractions.mixed)
    if (parts) {
      return <StackedFraction x={x(at)} y={labelMid} parts={parts} locale={locale} bold={bold} />
    }
    return (
      <text
        x={x(at)}
        y={labelMid + 6}
        textAnchor="middle"
        fontSize={FONT}
        fontWeight={bold ? 700 : 400}
        style={TEXT}
      >
        {formatValue(at, locale)}
      </text>
    )
  }
  // Marks are labelled with their value on the empty line, or with their own label.
  const markLabels = marks.map((m) =>
    m.label !== undefined ? (
      <text
        x={x(m.at)}
        y={labelMid + 6}
        textAnchor="middle"
        fontSize={FONT}
        fontWeight={700}
        style={TEXT}
      >
        {m.label}
      </text>
    ) : scene.empty ? (
      valueLabel(m.at, true)
    ) : undefined,
  )
  const liftOf = (from: number, to: number) => Math.min(56, 18 + Math.abs(x(to) - x(from)) * 0.25)
  // Room above the line only for what is drawn there (jump arcs and their labels).
  const highest = jumps.reduce(
    (top, j) => Math.min(top, LINE_Y - 10 - liftOf(j.from, j.to) - FONT - (j.label ? 0 : -FONT)),
    LINE_Y - 20,
  )
  const top = Math.max(0, Math.floor(highest))
  const height = bottom - top
  const near = (a: number, b: number) => Math.abs(x(a) - x(b)) < 1
  const tickLabelHidden = (at: number) =>
    marks.some((m, i) => markLabels[i] !== undefined && near(m.at, at))

  return (
    <svg
      viewBox={`0 ${top} ${WIDTH} ${height}`}
      width={WIDTH}
      height={height}
      role="img"
      aria-label={label}
      data-scene="number-line"
    >
      <ToneDefs id={id} />
      <defs>
        <marker
          id={arrow}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" style={{ fill: 'var(--scene-line)' }} />
        </marker>
      </defs>
      <line
        x1={PAD - 12}
        y1={LINE_Y}
        x2={WIDTH - PAD + 12}
        y2={LINE_Y}
        style={{ ...LINE, strokeWidth: 2 }}
      />
      {ticks.map((t) => {
        const reach = t.whole ? 12 : t.labelled ? 9 : 5
        return (
          <g key={t.at} data-tick={t.labelled ? 'labelled' : 'plain'}>
            <line
              x1={x(t.at)}
              x2={x(t.at)}
              y1={LINE_Y - reach}
              y2={LINE_Y + reach}
              style={{ ...LINE, strokeWidth: t.whole ? 2.5 : t.labelled ? 2 : 1 }}
            />
            {t.labelled && !tickLabelHidden(t.at) && valueLabel(t.at)}
          </g>
        )
      })}
      {jumps.map((j, i) => {
        const x1 = x(j.from)
        const x2 = x(j.to)
        const lift = liftOf(j.from, j.to)
        const mid = (x1 + x2) / 2
        return (
          <g key={i} data-jump={i}>
            <path
              d={`M${x1} ${LINE_Y - 4}Q${mid} ${LINE_Y - 4 - 2 * lift} ${x2} ${LINE_Y - 4}`}
              markerEnd={`url(#${arrow})`}
              style={{ ...LINE, fill: 'none', strokeWidth: 2 }}
            />
            {j.label && (
              <text
                x={mid}
                y={LINE_Y - 10 - lift}
                textAnchor="middle"
                fontSize={FONT}
                fontWeight={600}
                style={TEXT}
              >
                {j.label}
              </text>
            )}
          </g>
        )
      })}
      {marks.map((m, i) => (
        <g key={i} data-mark={m.tone ?? 'a'}>
          <circle
            cx={x(m.at)}
            cy={LINE_Y}
            r={7}
            style={{ ...toneFill(id, m.tone), ...LINE, strokeWidth: 1 }}
          />
          {markLabels[i]}
        </g>
      ))}
    </svg>
  )
}
