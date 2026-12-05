import { useId } from 'react'
import type { Locale } from '@openmathesis/core'
import type { RulerScene } from '@openmathesis/pack-sdk'
import { Label, labelSize } from './Field.tsx'
import { formatValue } from './labels.ts'
import { EMPTY, LINE, TEXT, ToneDefs, toneFill } from './tones.tsx'

const PAD = 14
const MAX_WIDTH = 470
/** At most this many px per mm: short rulers are not blown up. */
const MAX_SCALE = 3.6
const RULER_H = 50
const OBJECT_H = 16
const GUIDE_GAP = 12
const FONT = 14
const LABEL_FONT = 16

/** A ruler in cm (and mm), with a strip or pencil lying above it from `from` to `to` mm. */
export function Ruler({
  scene,
  label,
  locale,
}: {
  scene: RulerScene
  label: string
  locale: Locale
}) {
  const id = useId()
  const mm = scene.length * 10
  const scale = Math.min(MAX_SCALE, (MAX_WIDTH - 2 * PAD) / mm)
  const x = (v: number) => PAD + v * scale
  const object = scene.object
  const labelH = object?.label !== undefined ? labelSize(object.label, LABEL_FONT)[1] + 8 : 0
  const objectTop = 4 + labelH
  const rulerTop = object ? objectTop + OBJECT_H + GUIDE_GAP : 4
  const width = x(mm) + PAD
  const height = rulerTop + RULER_H + 4
  const showMm = (scene.unit ?? 'mm') === 'mm' && scale >= 1.2
  // Label every cm, or every second cm when they would crowd.
  const labelEvery = scale * 10 >= 22 ? 1 : 2

  const ticks: { at: number; reach: number; width: number }[] = []
  for (let i = 0; i <= mm; i++) {
    if (i % 10 === 0) ticks.push({ at: i, reach: 18, width: 1.6 })
    else if (i % 5 === 0 && showMm) ticks.push({ at: i, reach: 12, width: 1.2 })
    else if (showMm) ticks.push({ at: i, reach: 7, width: 0.8 })
  }

  let objectShape = null
  if (object) {
    const x1 = x(object.from)
    const x2 = x(object.to)
    const tip = Math.min(16, (x2 - x1) / 3)
    const y = objectTop
    objectShape = (
      <g data-object>
        <path
          d={
            `M${x1} ${y}H${x2 - tip}L${x2} ${y + OBJECT_H / 2}L${x2 - tip} ${y + OBJECT_H}` +
            `H${x1}Z`
          }
          style={{ ...toneFill(id, 'a'), ...LINE, strokeWidth: 1.5, strokeLinejoin: 'round' }}
        />
        {[x1, x2].map((gx, i) => (
          <line
            key={i}
            x1={gx}
            y1={y + OBJECT_H + 2}
            x2={gx}
            y2={rulerTop}
            style={{ ...LINE, strokeWidth: 1, strokeDasharray: '3 3' }}
          />
        ))}
        {object.label !== undefined && (
          <Label
            x={(x1 + x2) / 2}
            y={4 + labelH / 2 - 2}
            text={object.label}
            fontSize={LABEL_FONT}
          />
        )}
      </g>
    )
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="ruler"
    >
      <ToneDefs id={id} />
      <rect
        x={x(0) - PAD + 2}
        y={rulerTop}
        width={x(mm) - x(0) + 2 * PAD - 4}
        height={RULER_H}
        rx={4}
        style={{ ...EMPTY, ...LINE, strokeWidth: 1.5 }}
      />
      {ticks.map((t) => (
        <line
          key={t.at}
          data-tick={t.at % 10 === 0 ? 'cm' : 'mm'}
          x1={x(t.at)}
          y1={rulerTop}
          x2={x(t.at)}
          y2={rulerTop + t.reach}
          style={{ ...LINE, strokeWidth: t.width }}
        />
      ))}
      {Array.from({ length: scene.length + 1 }, (_, cm) =>
        cm % labelEvery === 0 ? (
          <text
            key={cm}
            x={x(cm * 10)}
            y={rulerTop + 36}
            textAnchor="middle"
            fontSize={FONT}
            style={TEXT}
          >
            {formatValue(cm, locale)}
          </text>
        ) : null,
      )}
      <text x={x(mm) - 2} y={rulerTop + RULER_H - 3} textAnchor="end" fontSize={11} style={TEXT}>
        cm
      </text>
      {objectShape}
    </svg>
  )
}
