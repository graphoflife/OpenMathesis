import type { Locale } from '@openmathesis/core'
import { ASKED, type TableScene } from '@openmathesis/pack-sdk'
import { baseline, FieldBox, textWidth } from './Field.tsx'
import { formatValue } from './labels.ts'
import { EMPTY, LINE, TEXT } from './tones.tsx'

const FONT = 18
const ROW_H = 40
const PAD = 3

/** A value or data table: heads in bold on a tinted ground, numbers in the locale notation. */
export function Table({
  scene,
  label,
  locale,
}: {
  scene: TableScene
  label: string
  locale: Locale
}) {
  const show = (cell: string | number | null) =>
    typeof cell === 'number' ? formatValue(cell, locale) : cell
  const rows = [...(scene.header ? [scene.header] : []), ...scene.rows].map((row) => row.map(show))
  const cols = rows[0]?.length ?? 0
  const widths = Array.from({ length: cols }, (_, k) =>
    Math.max(52, ...rows.map((row) => textWidth(row[k] ?? '', FONT) + 22)),
  )
  const xs = widths.reduce<number[]>((acc, w) => [...acc, acc.at(-1)! + w], [PAD])
  const width = xs.at(-1)! + PAD
  const height = rows.length * ROW_H + 2 * PAD
  const isHead = (r: number, k: number) =>
    (scene.header !== undefined && r === 0) || (scene.firstColumnHeader === true && k === 0)

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="table"
    >
      {rows.map((row, r) =>
        row.map((cell, k) => {
          const x = xs[k]!
          const y = PAD + r * ROW_H
          const w = widths[k]!
          const head = isHead(r, k)
          return (
            <g
              key={`${r}-${k}`}
              data-cell={
                head ? 'head' : cell === null ? 'empty' : cell === ASKED ? 'asked' : 'value'
              }
            >
              <rect
                x={x}
                y={y}
                width={w}
                height={ROW_H}
                style={{ ...EMPTY, ...LINE, strokeWidth: 1.2 }}
              />
              {head && (
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={ROW_H}
                  style={{ fill: 'var(--tone-a)', fillOpacity: 0.14, ...LINE, strokeWidth: 1.2 }}
                />
              )}
              {cell === ASKED ? (
                <FieldBox
                  x={x + 6}
                  y={y + 5}
                  width={w - 12}
                  height={ROW_H - 10}
                  value={ASKED}
                  fontSize={FONT}
                />
              ) : cell !== null ? (
                <text
                  x={x + w / 2}
                  y={baseline(y + ROW_H / 2, FONT)}
                  textAnchor="middle"
                  fontSize={FONT}
                  fontWeight={head ? 700 : 400}
                  style={{ ...TEXT, fontVariantNumeric: 'tabular-nums' }}
                >
                  {cell}
                </text>
              ) : null}
            </g>
          )
        }),
      )}
      {/* A thicker line under the head row and after the head column. */}
      {scene.header && (
        <line
          x1={PAD}
          y1={PAD + ROW_H}
          x2={width - PAD}
          y2={PAD + ROW_H}
          style={{ ...LINE, strokeWidth: 3 }}
        />
      )}
      {scene.firstColumnHeader && (
        <line
          x1={xs[1]}
          y1={PAD}
          x2={xs[1]}
          y2={height - PAD}
          style={{ ...LINE, strokeWidth: 3 }}
        />
      )}
    </svg>
  )
}
