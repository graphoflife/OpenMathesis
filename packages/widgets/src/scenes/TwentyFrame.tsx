import { useId } from 'react'
import type { Tone, TwentyFrameScene } from '@openmathesis/pack-sdk'
import { EMPTY, LINE, ToneDefs, toneFill } from './tones.tsx'

const CELL = 40
const GAP = 4
/** Extra gap between the two groups of five (the frame's 5 + 5 structure). */
const MIDDLE = 10
const PAD = 4

const cellX = (col: number) => PAD + col * (CELL + GAP) + (col >= 5 ? MIDDLE : 0)
const cellY = (row: number) => PAD + row * (CELL + GAP)

/** Zwanzigerfeld: two rows of ten, counters fill row by row. */
export function TwentyFrame({ scene, label }: { scene: TwentyFrameScene; label: string }) {
  const id = useId()
  const tones: Tone[] = scene.counters.flatMap((c) => Array<Tone>(c.count).fill(c.tone))
  const crossedFrom = tones.length - (scene.crossedOut ?? 0)
  const width = cellX(9) + CELL + PAD
  const height = cellY(1) + CELL + PAD
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="twenty-frame"
    >
      <ToneDefs id={id} />
      {Array.from({ length: 20 }, (_, i) => (
        <rect
          key={i}
          x={cellX(i % 10)}
          y={cellY(Math.floor(i / 10))}
          width={CELL}
          height={CELL}
          rx={6}
          style={{ ...EMPTY, ...LINE, strokeWidth: 1.5 }}
        />
      ))}
      {tones.map((tone, i) => {
        const cx = cellX(i % 10) + CELL / 2
        const cy = cellY(Math.floor(i / 10)) + CELL / 2
        const crossed = i >= crossedFrom
        return (
          <g key={i} data-counter={tone} data-crossed={crossed || undefined}>
            <circle
              cx={cx}
              cy={cy}
              r={14}
              style={{ ...toneFill(id, tone), opacity: crossed ? 0.45 : 1 }}
            />
            {crossed && (
              <path
                d={`M${cx - 12} ${cy - 12}L${cx + 12} ${cy + 12}M${cx + 12} ${cy - 12}L${cx - 12} ${cy + 12}`}
                style={{ ...LINE, strokeWidth: 3, strokeLinecap: 'round' }}
              />
            )}
          </g>
        )
      })}
    </svg>
  )
}
