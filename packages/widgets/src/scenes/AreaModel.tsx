import type { ReactNode } from 'react'
import type { Locale } from '@openmathesis/core'
import { ASKED, type AreaModelScene } from '@openmathesis/pack-sdk'
import { baseline, FieldBox, textWidth } from './Field.tsx'
import { operator } from './labels.ts'
import { EMPTY, LINE, TEXT } from './tones.tsx'

const FONT = 18
const PAD = 4
/** Rectangle: the largest drawing when parts are to scale, and the size of equal parts. */
const MAX_W = 360
const MAX_H = 240
const PART_W = 96
const PART_H = 64
const MIN_W = 44
const MIN_H = 36
/** Height of the column labels above the rectangle. */
const HEAD = 30
const ASK_W = 44
const ASK_H = 30
/** Malkreuz: box height. */
const BOX_H = 44

/** Rechteck cut into parts (to scale when sizes are given) or the Malkreuz grid. */
export function AreaModel({
  scene,
  label,
  locale,
}: {
  scene: AreaModelScene
  label: string
  locale: Locale
}) {
  const cells = scene.cells ?? scene.rows.map(() => scene.cols.map(() => null))
  const width = (s: string | null) => (s === null ? 0 : s === ASKED ? ASK_W : textWidth(s, FONT))
  const svg = (w: number, h: number, children: ReactNode) => (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      role="img"
      aria-label={label}
      data-scene="area-model"
    >
      {children}
    </svg>
  )

  if (scene.cross) {
    const boxW = Math.max(
      64,
      ...[...scene.rows, ...scene.cols, ...cells.flat()].map((s) => width(s) + 20),
    )
    const w = (scene.cols.length + 1) * boxW + 2 * PAD
    const h = (scene.rows.length + 1) * BOX_H + 2 * PAD
    const head = (text: string, x: number, y: number, key: string) =>
      text === ASKED ? (
        <FieldBox
          key={key}
          x={x + 4}
          y={y + 4}
          width={boxW - 8}
          height={BOX_H - 8}
          value={ASKED}
          fontSize={FONT}
        />
      ) : (
        <text
          key={key}
          x={x + boxW / 2}
          y={baseline(y + BOX_H / 2, FONT)}
          textAnchor="middle"
          fontSize={FONT}
          fontWeight={700}
          style={TEXT}
        >
          {text}
        </text>
      )
    return svg(
      w,
      h,
      <>
        <text
          x={PAD + boxW / 2}
          y={baseline(PAD + BOX_H / 2, 26)}
          textAnchor="middle"
          fontSize={26}
          fontWeight={700}
          style={TEXT}
        >
          {operator('·', locale)}
        </text>
        {scene.cols.map((c, j) => head(c, PAD + (j + 1) * boxW, PAD, `c${j}`))}
        {scene.rows.map((r, i) => head(r, PAD, PAD + (i + 1) * BOX_H, `r${i}`))}
        {cells.map((row, i) =>
          row.map((value, j) => (
            <FieldBox
              key={`${i}-${j}`}
              x={PAD + (j + 1) * boxW + 3}
              y={PAD + (i + 1) * BOX_H + 3}
              width={boxW - 6}
              height={BOX_H - 6}
              value={value}
              fontSize={FONT}
            />
          )),
        )}
        <line
          x1={PAD}
          x2={w - PAD}
          y1={PAD + BOX_H}
          y2={PAD + BOX_H}
          style={{ ...LINE, strokeWidth: 2.5 }}
        />
        <line
          x1={PAD + boxW}
          x2={PAD + boxW}
          y1={PAD}
          y2={h - PAD}
          style={{ ...LINE, strokeWidth: 2.5 }}
        />
      </>,
    )
  }

  // Rectangle: one scale for both sides when both are proportional.
  const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0)
  const scale =
    scene.rowSizes && scene.colSizes
      ? Math.min(MAX_W / sum(scene.colSizes), MAX_H / sum(scene.rowSizes))
      : undefined
  const widths = scene.cols.map((_, j) => {
    const size = scene.colSizes?.[j]
    const w = size === undefined ? PART_W : size * (scale ?? MAX_W / sum(scene.colSizes!))
    const content = Math.max(width(scene.cols[j]!), ...cells.map((row) => width(row[j] ?? null)))
    return Math.max(MIN_W, content + 12, w)
  })
  const heights = scene.rows.map((_, i) => {
    const size = scene.rowSizes?.[i]
    const h = size === undefined ? PART_H : size * (scale ?? MAX_H / sum(scene.rowSizes!))
    return Math.max(MIN_H, h)
  })
  const side = Math.max(30, ...scene.rows.map((r) => width(r) + 14))
  const left = PAD + side
  const top = PAD + HEAD
  const xs = widths.map((_, j) => left + sum(widths.slice(0, j)))
  const ys = heights.map((_, i) => top + sum(heights.slice(0, i)))
  const w = left + sum(widths) + PAD
  const h = top + sum(heights) + PAD
  const partLabel = (text: string, cx: number, cy: number, anchor: 'middle' | 'end') =>
    text === ASKED ? (
      <FieldBox
        x={anchor === 'end' ? cx - ASK_W : cx - ASK_W / 2}
        y={cy - ASK_H / 2}
        width={ASK_W}
        height={ASK_H}
        value={ASKED}
        fontSize={FONT}
      />
    ) : (
      <text
        x={cx}
        y={baseline(cy, FONT)}
        textAnchor={anchor}
        fontSize={FONT}
        fontWeight={700}
        style={TEXT}
      >
        {text}
      </text>
    )

  return svg(
    w,
    h,
    <>
      <rect
        x={left}
        y={top}
        width={sum(widths)}
        height={sum(heights)}
        style={{ ...EMPTY, ...LINE, strokeWidth: 2.5 }}
      />
      {xs.slice(1).map((x, j) => (
        <line
          key={`v${j}`}
          x1={x}
          x2={x}
          y1={top}
          y2={h - PAD}
          style={{ ...LINE, strokeWidth: 1.5 }}
        />
      ))}
      {ys.slice(1).map((y, i) => (
        <line
          key={`h${i}`}
          x1={left}
          x2={w - PAD}
          y1={y}
          y2={y}
          style={{ ...LINE, strokeWidth: 1.5 }}
        />
      ))}
      {scene.cols.map((c, j) => (
        <g key={`c${j}`} data-part="col">
          {partLabel(c, xs[j]! + widths[j]! / 2, PAD + HEAD / 2, 'middle')}
        </g>
      ))}
      {scene.rows.map((r, i) => (
        <g key={`r${i}`} data-part="row">
          {partLabel(r, left - 8, ys[i]! + heights[i]! / 2, 'end')}
        </g>
      ))}
      {cells.map((row, i) =>
        row.map((value, j) => {
          const cx = xs[j]! + widths[j]! / 2
          const cy = ys[i]! + heights[i]! / 2
          if (value === null) return null
          if (value === ASKED) {
            const bw = Math.min(widths[j]! - 8, 52)
            const bh = Math.min(heights[i]! - 8, 34)
            return (
              <FieldBox
                key={`${i}-${j}`}
                x={cx - bw / 2}
                y={cy - bh / 2}
                width={bw}
                height={bh}
                value={ASKED}
                fontSize={FONT}
              />
            )
          }
          return (
            <text
              key={`${i}-${j}`}
              data-cell={value}
              x={cx}
              y={baseline(cy, FONT)}
              textAnchor="middle"
              fontSize={FONT}
              style={{ ...TEXT, fontVariantNumeric: 'tabular-nums' }}
            >
              {value}
            </text>
          )
        }),
      )}
    </>,
  )
}
