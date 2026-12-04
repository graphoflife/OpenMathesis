import type { Locale } from '@openmathesis/core'
import type { FractionLabel } from '@openmathesis/pack-sdk'
import { baseline, textWidth } from './Field.tsx'
import { formatValue } from './labels.ts'
import { TEXT } from './tones.tsx'

const SMALL = 15
const LARGE = 18

/**
 * A fraction label stacked numerator over denominator, centred on `x` with its fraction bar
 * at `y`; a sign and a whole part (mixed numbers) stand in front. Whole numbers are plain.
 */
export function StackedFraction({
  x,
  y,
  parts,
  locale,
  bold = false,
}: {
  x: number
  y: number
  parts: FractionLabel
  locale: Locale
  bold?: boolean
}) {
  const { negative, whole, num, den } = parts
  const weight = bold ? 700 : 400
  if (num === 0) {
    return (
      <text
        x={x}
        y={baseline(y, LARGE)}
        textAnchor="middle"
        fontSize={LARGE}
        fontWeight={weight}
        style={TEXT}
        data-fraction={formatValue(negative ? -whole : whole, locale)}
      >
        {formatValue(negative ? -whole : whole, locale)}
      </text>
    )
  }
  const lead = (negative ? '−' : '') + (whole ? formatValue(whole, locale) : '')
  const leadWidth = lead ? textWidth(lead, LARGE) + 3 : 0
  const fracWidth = Math.max(String(num).length, String(den).length) * SMALL * 0.6 + 6
  const left = x - (leadWidth + fracWidth) / 2
  const fx = left + leadWidth + fracWidth / 2
  return (
    <g data-fraction={`${negative ? '−' : ''}${whole ? `${whole} ` : ''}${num}/${den}`}>
      {lead && (
        <text x={left} y={baseline(y, LARGE)} fontSize={LARGE} fontWeight={weight} style={TEXT}>
          {lead}
        </text>
      )}
      <text x={fx} y={y - 4} textAnchor="middle" fontSize={SMALL} fontWeight={weight} style={TEXT}>
        {num}
      </text>
      <line
        x1={fx - fracWidth / 2 + 1}
        x2={fx + fracWidth / 2 - 1}
        y1={y}
        y2={y}
        style={{ stroke: 'var(--color-text)', strokeWidth: bold ? 2 : 1.3 }}
      />
      <text
        x={fx}
        y={y + SMALL + 1}
        textAnchor="middle"
        fontSize={SMALL}
        fontWeight={weight}
        style={TEXT}
      >
        {den}
      </text>
    </g>
  )
}
