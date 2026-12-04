import type { Locale } from '@openmathesis/core'
import type { PlaceValueTableScene } from '@openmathesis/pack-sdk'
import { placeHead } from './labels.ts'
import { EMPTY, LINE, TEXT } from './tones.tsx'

const COL = 48
const ROW = 46
const HEAD = 34
const OP = 30
const PAD = 2

/** Stellenwerttafel: one column per place, rows of digits, an optional result row. */
export function PlaceValueTable({
  scene,
  label,
  locale,
}: {
  scene: PlaceValueTableScene
  label: string
  locale: Locale
}) {
  const cols = scene.places.length
  const width = PAD * 2 + OP + cols * COL
  const height = PAD * 2 + HEAD + scene.rows.length * ROW
  const colX = (i: number) => PAD + OP + i * COL
  const rowY = (r: number) => PAD + HEAD + r * ROW
  // A thicker line between ones and tenths marks the decimal point.
  const decimalAfter = scene.places.findIndex((p, i) => p === 0 && scene.places[i + 1] === -1)

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="place-value-table"
    >
      <rect
        x={colX(0)}
        y={PAD}
        width={cols * COL}
        height={height - 2 * PAD}
        rx={8}
        style={{ ...EMPTY, ...LINE, strokeWidth: 1.5 }}
      />
      {scene.places.map((place, i) => (
        <text
          key={place}
          x={colX(i) + COL / 2}
          y={PAD + HEAD - 11}
          textAnchor="middle"
          fontSize={16}
          fontWeight={700}
          style={{ fill: 'var(--color-text-muted)' }}
        >
          {placeHead(place, locale)}
        </text>
      ))}
      <line
        x1={colX(0)}
        x2={colX(cols)}
        y1={rowY(0)}
        y2={rowY(0)}
        style={{ ...LINE, strokeWidth: 1.5 }}
      />
      {scene.places.slice(1).map((_, i) => (
        <line
          key={i}
          x1={colX(i + 1)}
          x2={colX(i + 1)}
          y1={PAD}
          y2={height - PAD}
          style={{ ...LINE, strokeWidth: i === decimalAfter ? 4 : 1 }}
        />
      ))}
      {scene.rows.map((row, r) => (
        <g key={r} data-row={row.op ?? 'digits'}>
          {row.op === '=' && (
            <line
              x1={colX(0)}
              x2={colX(cols)}
              y1={rowY(r)}
              y2={rowY(r)}
              style={{ ...LINE, strokeWidth: 3 }}
            />
          )}
          {row.op && row.op !== '=' && (
            <text
              x={PAD + OP / 2}
              y={rowY(r) + ROW / 2 + 8}
              textAnchor="middle"
              fontSize={24}
              style={TEXT}
            >
              {row.op}
            </text>
          )}
          {row.digits.map((digit, i) =>
            digit === null ? null : (
              <text
                key={i}
                x={colX(i) + COL / 2}
                y={rowY(r) + ROW / 2 + 9}
                textAnchor="middle"
                fontSize={26}
                fontWeight={row.op === '=' ? 700 : 400}
                style={{ ...TEXT, fontVariantNumeric: 'tabular-nums' }}
              >
                {digit}
              </text>
            ),
          )}
        </g>
      ))}
    </svg>
  )
}
