import { useId } from 'react'
import type { Locale } from '@openmathesis/core'
import type { NumberLineScene } from '@openmathesis/pack-sdk'
import { formatValue } from './labels.ts'
import { LINE, TEXT, ToneDefs, toneFill } from './tones.tsx'

const WIDTH = 480
const PAD = 24
const LINE_Y = 84
const FONT = 18

/** Number line (Zahlenstrahl) or, with `empty`, the empty number line (Rechenstrich). */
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

  const ticks: { at: number; labelled: boolean }[] = []
  if (!scene.empty) {
    const count = Math.round(span / scene.tick)
    for (let i = 0; i <= count; i++) {
      ticks.push({
        at: scene.min + i * scene.tick,
        labelled: i % Math.max(1, scene.labelEvery) === 0,
      })
    }
  }
  // Marks are labelled with their value on the empty line, or with their own label.
  const markLabels = marks.map(
    (m) => m.label ?? (scene.empty ? formatValue(m.at, locale) : undefined),
  )
  const near = (a: number, b: number) => Math.abs(x(a) - x(b)) < 1
  const tickLabelHidden = (at: number) =>
    marks.some((m, i) => markLabels[i] !== undefined && near(m.at, at))

  return (
    <svg
      viewBox={`0 0 ${WIDTH} 128`}
      width={WIDTH}
      height={128}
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
      {ticks.map((t) => (
        <g key={t.at} data-tick={t.labelled ? 'labelled' : 'plain'}>
          <line
            x1={x(t.at)}
            x2={x(t.at)}
            y1={LINE_Y - (t.labelled ? 9 : 5)}
            y2={LINE_Y + (t.labelled ? 9 : 5)}
            style={{ ...LINE, strokeWidth: t.labelled ? 2 : 1 }}
          />
          {t.labelled && !tickLabelHidden(t.at) && (
            <text x={x(t.at)} y={LINE_Y + 28} textAnchor="middle" fontSize={FONT} style={TEXT}>
              {formatValue(t.at, locale)}
            </text>
          )}
        </g>
      ))}
      {jumps.map((j, i) => {
        const x1 = x(j.from)
        const x2 = x(j.to)
        const lift = Math.min(56, 18 + Math.abs(x2 - x1) * 0.25)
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
          {markLabels[i] !== undefined && (
            <text
              x={x(m.at)}
              y={LINE_Y + 28}
              textAnchor="middle"
              fontSize={FONT}
              fontWeight={700}
              style={TEXT}
            >
              {markLabels[i]}
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}
