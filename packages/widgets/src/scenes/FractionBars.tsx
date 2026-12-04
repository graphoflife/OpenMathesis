import { useId } from 'react'
import type { FractionBarsScene } from '@openmathesis/pack-sdk'
import { EMPTY, LINE, ToneDefs, toneFill } from './tones.tsx'

const WIDTH = 480
const BAR = 34
const GAP = 12
const PAD = 3

/** Fraction bars of equal length, one under the other, the first parts shaded. */
export function FractionBars({ scene, label }: { scene: FractionBarsScene; label: string }) {
  const id = useId()
  const height = PAD * 2 + scene.bars.length * BAR + (scene.bars.length - 1) * GAP
  return (
    <svg
      viewBox={`0 0 ${WIDTH + 2 * PAD} ${height}`}
      width={WIDTH + 2 * PAD}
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
          </g>
        )
      })}
    </svg>
  )
}
