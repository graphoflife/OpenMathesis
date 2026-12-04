import { ASKED } from '@openmathesis/pack-sdk'
import { ASK_BOX, EMPTY, LINE, TEXT } from './tones.tsx'

/** Rough width of a label in the scene font: digits are about 0.6 em wide. */
export function textWidth(text: string, fontSize: number): number {
  return [...text].length * fontSize * 0.6
}

/** Baseline that centres text of this size vertically on `middle`. */
export function baseline(middle: number, fontSize: number): number {
  return middle + fontSize * 0.35
}

/**
 * A box (brick, cell, node) that shows a value, nothing (null) or the asked "?" (bold, with
 * the asked outline).
 */
export function FieldBox({
  x,
  y,
  width,
  height,
  value,
  fontSize = 20,
  bold = false,
}: {
  x: number
  y: number
  width: number
  height: number
  value: string | null
  fontSize?: number
  bold?: boolean
}) {
  const asked = value === ASKED
  return (
    <g data-field={asked ? 'asked' : value === null ? 'empty' : 'value'}>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={3}
        style={asked ? ASK_BOX : { ...EMPTY, ...LINE, strokeWidth: 1.5 }}
      />
      {value !== null && (
        <text
          x={x + width / 2}
          y={baseline(y + height / 2, fontSize)}
          textAnchor="middle"
          fontSize={fontSize}
          fontWeight={asked || bold ? 700 : 400}
          style={{ ...TEXT, fontVariantNumeric: 'tabular-nums' }}
        >
          {value}
        </text>
      )}
    </g>
  )
}
