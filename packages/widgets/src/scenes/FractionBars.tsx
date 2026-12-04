import { useId } from 'react'
import { ASKED, type FractionBarsScene } from '@openmathesis/pack-sdk'
import { baseline, FieldBox, textWidth } from './Field.tsx'
import { EMPTY, LINE, TEXT, ToneDefs, toneFill } from './tones.tsx'

const WIDTH = 480
const BAR = 34
const GAP = 12
const PAD = 3
const FONT = 18
/** Space between a bar's right end and its label. */
const LABEL_GAP = 12
const ASK_WIDTH = 44

/** Fraction bars of equal length, one under the other, the first parts shaded, totals at the right. */
export function FractionBars({ scene, label }: { scene: FractionBarsScene; label: string }) {
  const id = useId()
  const height = PAD * 2 + scene.bars.length * BAR + (scene.bars.length - 1) * GAP
  const labelWidth = Math.max(
    0,
    ...scene.bars.map((b) =>
      b.label === undefined ? 0 : b.label === ASKED ? ASK_WIDTH : textWidth(b.label, FONT),
    ),
  )
  const width = WIDTH + 2 * PAD + (labelWidth ? LABEL_GAP + labelWidth : 0)
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="fraction-bars"
    >
      <ToneDefs id={id} />
      {scene.bars.map((bar, b) => {
        const y = PAD + b * (BAR + GAP)
        const part = WIDTH / bar.parts
        const fill = toneFill(id, bar.tone)
        const thin = bar.parts > 24
        const labelX = PAD + WIDTH + LABEL_GAP
        return (
          <g key={b} data-bar={b}>
            {Array.from({ length: bar.parts }, (_, i) => (
              <rect
                key={i}
                data-part={i < bar.shaded ? 'shaded' : 'empty'}
                x={PAD + i * part}
                y={y}
                width={part}
                height={BAR}
                style={{
                  ...(i < bar.shaded ? fill : EMPTY),
                  ...LINE,
                  strokeWidth: thin ? 0.6 : 1.2,
                }}
              />
            ))}
            <rect
              x={PAD}
              y={y}
              width={WIDTH}
              height={BAR}
              rx={2}
              style={{ ...LINE, fill: 'none', strokeWidth: 2 }}
            />
            {bar.label === ASKED ? (
              <FieldBox
                x={labelX}
                y={y + 2}
                width={ASK_WIDTH}
                height={BAR - 4}
                value={ASKED}
                fontSize={FONT}
              />
            ) : (
              bar.label !== undefined && (
                <text
                  x={labelX}
                  y={baseline(y + BAR / 2, FONT)}
                  fontSize={FONT}
                  style={TEXT}
                  data-label={bar.label}
                >
                  {bar.label}
                </text>
              )
            )}
          </g>
        )
      })}
    </svg>
  )
}
