import { useId, type CSSProperties, type ReactNode } from 'react'
import type { Locale } from '@openmathesis/core'
import type { ChartScene } from '@openmathesis/pack-sdk'
import { Label, textWidth } from './Field.tsx'
import { formatValue, niceStep } from './labels.ts'
import { LINE, TEXT, ToneDefs, toneFill, toneStroke } from './tones.tsx'

const FONT = 14
const PLOT = 200
const BAR_LENGTH = 300
const ROW = 36
const ICON_R = 11
const ICON_STEP = 26
const TALLY_GAP = 7
const ASK_FONT = 16

/** Bar, column and line charts with a value axis; pictograms and tally charts in rows. */
export function Chart({
  scene,
  label,
  locale,
}: {
  scene: ChartScene
  label: string
  locale: Locale
}) {
  const id = useId()
  const n = scene.categories.length
  const top = Math.max(0, ...scene.values)
  const step = scene.step ?? niceStep(scene.max ?? top, scene.values.every(Number.isInteger))
  const max = scene.max ?? Math.max(step, Math.ceil(top / step - 1e-9) * step)
  const ticks: number[] = []
  for (let k = 0; k * step <= max + 1e-9; k++) ticks.push(k * step)
  const fmt = (v: number) => formatValue(v, locale)
  const catWidth = Math.max(...scene.categories.map((c) => textWidth(c, FONT)))
  const fill = toneFill(id, scene.tone)
  const thin: CSSProperties = { ...LINE, strokeWidth: 0.6, opacity: 0.45 }
  const axis: CSSProperties = { ...LINE, strokeWidth: 1.8 }
  const nodes: ReactNode[] = []
  let width: number
  let height: number

  if (scene.kind === 'column' || scene.kind === 'line') {
    const numWidth = Math.max(...ticks.map((t) => textWidth(fmt(t), FONT)))
    const left = numWidth + 14
    const unitW = scene.unit ? textWidth(scene.unit, FONT) : 0
    const topY = 28
    const base = topY + PLOT
    const slot = Math.max(46, catWidth + 12)
    const cx = (i: number) => left + (i + 0.5) * slot
    const Y = (v: number) => base - (v / max) * PLOT
    width = Math.max(left + n * slot + 8, left + unitW + 8)
    height = base + 30
    for (const t of ticks) {
      nodes.push(
        <g key={`t${t}`}>
          <line x1={left} y1={Y(t)} x2={left + n * slot} y2={Y(t)} style={thin} />
          <text x={left - 8} y={Y(t) + 5} textAnchor="end" fontSize={FONT} style={TEXT}>
            {fmt(t)}
          </text>
        </g>,
      )
    }
    if (scene.unit)
      nodes.push(
        <text key="unit" x={left} y={topY - 12} textAnchor="start" fontSize={FONT} style={TEXT}>
          {scene.unit}
        </text>,
      )
    scene.categories.forEach((c, i) => {
      nodes.push(
        <text
          key={`c${i}`}
          x={cx(i)}
          y={base + 20}
          textAnchor="middle"
          fontSize={FONT}
          style={TEXT}
        >
          {c}
        </text>,
      )
    })
    if (scene.kind === 'column') {
      const bar = slot * 0.6
      scene.values.forEach((v, i) => {
        if (scene.ask === i) return
        nodes.push(
          <rect
            key={`b${i}`}
            data-bar={i}
            x={cx(i) - bar / 2}
            y={Y(v)}
            width={bar}
            height={base - Y(v)}
            style={{ ...fill, ...LINE, strokeWidth: 1 }}
          />,
        )
      })
    } else {
      const known = scene.values.map((v, i) => (scene.ask === i ? null : ([cx(i), Y(v)] as const)))
      known.forEach((p, i) => {
        const q = known[i + 1]
        if (p && q)
          nodes.push(
            <line
              key={`l${i}`}
              x1={p[0]}
              y1={p[1]}
              x2={q[0]}
              y2={q[1]}
              style={{
                ...toneStroke(scene.tone === undefined ? 'a' : scene.tone),
                strokeWidth: 2.5,
              }}
            />,
          )
      })
      known.forEach((p, i) => {
        if (p)
          nodes.push(
            <circle
              key={`p${i}`}
              data-bar={i}
              cx={p[0]}
              cy={p[1]}
              r={5}
              style={{ ...fill, ...LINE, strokeWidth: 1 }}
            />,
          )
      })
    }
    if (scene.ask !== undefined)
      nodes.push(<Label key="ask" x={cx(scene.ask)} y={base - 20} text="?" fontSize={ASK_FONT} />)
    nodes.push(
      <line key="ax" x1={left} y1={base} x2={left + n * slot} y2={base} style={axis} />,
      <line key="ay" x1={left} y1={base} x2={left} y2={topY - 4} style={axis} />,
    )
  } else {
    // Rows: the category on the left, then bars, icons or tally marks.
    const left = catWidth + 12
    const rowY = (i: number) => 6 + i * ROW + ROW / 2
    const rowsEnd = 6 + n * ROW
    scene.categories.forEach((c, i) => {
      nodes.push(
        <text
          key={`c${i}`}
          x={left - 10}
          y={rowY(i) + 5}
          textAnchor="end"
          fontSize={FONT}
          style={TEXT}
        >
          {c}
        </text>,
      )
      if (scene.ask === i)
        nodes.push(<Label key="ask" x={left + 22} y={rowY(i)} text="?" fontSize={ASK_FONT} />)
    })
    if (scene.kind === 'bar') {
      const X = (v: number) => left + (v / max) * BAR_LENGTH
      const unitW = scene.unit ? textWidth(scene.unit, FONT) + 8 : 0
      const lastW = textWidth(fmt(max), FONT) / 2
      width = X(max) + Math.max(lastW, unitW) + 8
      height = rowsEnd + 28
      for (const t of ticks)
        nodes.push(
          <g key={`t${t}`}>
            <line x1={X(t)} y1={6} x2={X(t)} y2={rowsEnd} style={thin} />
            <text x={X(t)} y={rowsEnd + 20} textAnchor="middle" fontSize={FONT} style={TEXT}>
              {fmt(t)}
            </text>
          </g>,
        )
      if (scene.unit)
        nodes.push(
          <text key="unit" x={X(max) + 8} y={rowsEnd + 5} fontSize={FONT} style={TEXT}>
            {scene.unit}
          </text>,
        )
      scene.values.forEach((v, i) => {
        if (scene.ask === i) return
        nodes.push(
          <rect
            key={`b${i}`}
            data-bar={i}
            x={left}
            y={rowY(i) - 11}
            width={X(v) - left}
            height={22}
            style={{ ...fill, ...LINE, strokeWidth: 1 }}
          />,
        )
      })
      nodes.push(
        <line key="ax" x1={left} y1={rowsEnd} x2={X(max)} y2={rowsEnd} style={axis} />,
        <line key="ay" x1={left} y1={2} x2={left} y2={rowsEnd} style={axis} />,
      )
    } else if (scene.kind === 'pictogram') {
      const per = scene.perIcon ?? 1
      const icon = (key: string, x: number, y: number, part = 1) => {
        const clip = `${id}-${key}`
        return (
          <g key={key} data-icon={part}>
            {part < 1 && (
              <defs>
                <clipPath id={clip}>
                  <rect
                    x={x - ICON_R - 1}
                    y={y - ICON_R - 1}
                    width={(2 * ICON_R + 2) * part}
                    height={2 * ICON_R + 2}
                  />
                </clipPath>
              </defs>
            )}
            <circle
              cx={x}
              cy={y}
              r={ICON_R}
              clipPath={part < 1 ? `url(#${clip})` : undefined}
              style={{ ...fill, ...LINE, strokeWidth: 1.5 }}
            />
          </g>
        )
      }
      let widest = 0
      scene.values.forEach((v, i) => {
        if (scene.ask === i) return
        const count = v / per
        for (let k = 0; k < Math.ceil(count - 1e-9); k++) {
          const x = left + ICON_R + k * ICON_STEP
          nodes.push(icon(`i${i}-${k}`, x, rowY(i), Math.min(1, count - k)))
          widest = Math.max(widest, x + ICON_R)
        }
      })
      // Legend: one icon stands for `per`.
      const legendY = rowsEnd + 18
      nodes.push(icon('legend', left + ICON_R, legendY))
      const legend = `= ${fmt(per)}${scene.unit ? ` ${scene.unit}` : ''}`
      nodes.push(
        <text
          key="legend-text"
          x={left + 2 * ICON_R + 8}
          y={legendY + 5}
          fontSize={FONT}
          style={TEXT}
        >
          {legend}
        </text>,
      )
      width = Math.max(widest, left + 2 * ICON_R + 8 + textWidth(legend, FONT), left + 48) + 8
      height = legendY + ICON_R + 6
    } else {
      // Tally: groups of five, four strokes and one across.
      let widest = left + 48
      scene.values.forEach((v, i) => {
        if (scene.ask === i) return
        const y = rowY(i)
        const strokes: ReactNode[] = []
        for (let k = 0; k < v; k++) {
          const group = Math.floor(k / 5)
          const gx = left + group * (4 * TALLY_GAP + 14)
          if (k % 5 === 4) {
            strokes.push(
              <line
                key={k}
                x1={gx - 4}
                y1={y + 8}
                x2={gx + 3 * TALLY_GAP + 4}
                y2={y - 8}
                style={{ ...LINE, strokeWidth: 2 }}
              />,
            )
          } else {
            const x = gx + (k % 5) * TALLY_GAP
            strokes.push(
              <line
                key={k}
                x1={x}
                y1={y - 11}
                x2={x}
                y2={y + 11}
                style={{ ...LINE, strokeWidth: 2 }}
              />,
            )
            widest = Math.max(widest, x + 8)
          }
        }
        nodes.push(
          <g key={`t${i}`} data-bar={i}>
            {strokes}
          </g>,
        )
      })
      width = widest + 8
      height = rowsEnd + 6
    }
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="chart"
    >
      <ToneDefs id={id} />
      {nodes}
    </svg>
  )
}
