import { useId } from 'react'
import type { DotFieldScene, Tone } from '@openmathesis/pack-sdk'
import { EMPTY, LINE, ToneDefs, toneFill } from './tones.tsx'

const PITCH = 22
const DOT_R = 8
/** Extra gap after every five dots (the 5-structure). */
const FIVE_GAP = 8
const SQUARE = 20
const PAD = 5

/** Punktefeld (dots in fives) or, with `squares`, a grid of squares with a thick line every five. */
export function DotField({ scene, label }: { scene: DotFieldScene; label: string }) {
  const id = useId()
  const total = scene.rows * scene.cols
  const tones: Tone[] = scene.fill
    ? scene.fill.flatMap((f) => Array<Tone>(f.count).fill(f.tone))
    : Array<Tone>(total).fill('a')
  const squares = scene.squares === true
  /** Centre of dot i (dots) or top-left of square i (squares) along one axis. */
  const pos = (i: number) =>
    squares ? PAD + i * SQUARE : PAD + DOT_R + i * PITCH + Math.floor(i / 5) * FIVE_GAP
  const extent = (n: number) => (squares ? pos(n) + PAD : pos(n - 1) + DOT_R + PAD)
  const width = extent(scene.cols)
  const height = extent(scene.rows)
  /** Where a split line goes after `n` rows or columns. */
  const between = (n: number) => (squares ? pos(n) : (pos(n - 1) + pos(n)) / 2)
  const split = { ...LINE, strokeWidth: squares ? 4 : 3, strokeLinecap: 'round' as const }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="dot-field"
    >
      <ToneDefs id={id} />
      {Array.from({ length: total }, (_, i) => {
        const tone = tones[i]
        const col = i % scene.cols
        const row = Math.floor(i / scene.cols)
        const style = tone
          ? { ...toneFill(id, tone), ...LINE, strokeWidth: squares ? 0.8 : 1 }
          : { ...EMPTY, ...LINE, strokeWidth: squares ? 0.8 : 1.2 }
        return squares ? (
          <rect
            key={i}
            data-cell={tone ?? 'empty'}
            x={pos(col)}
            y={pos(row)}
            width={SQUARE}
            height={SQUARE}
            style={style}
          />
        ) : (
          <circle
            key={i}
            data-cell={tone ?? 'empty'}
            cx={pos(col)}
            cy={pos(row)}
            r={DOT_R}
            style={style}
          />
        )
      })}
      {squares && (
        <g>
          {Array.from({ length: Math.floor((scene.cols - 1) / 5) }, (_, k) => (
            <line
              key={`c${k}`}
              x1={pos(5 * (k + 1))}
              x2={pos(5 * (k + 1))}
              y1={PAD}
              y2={height - PAD}
              style={{ ...LINE, strokeWidth: 2 }}
            />
          ))}
          {Array.from({ length: Math.floor((scene.rows - 1) / 5) }, (_, k) => (
            <line
              key={`r${k}`}
              x1={PAD}
              x2={width - PAD}
              y1={pos(5 * (k + 1))}
              y2={pos(5 * (k + 1))}
              style={{ ...LINE, strokeWidth: 2 }}
            />
          ))}
          <rect
            x={PAD}
            y={PAD}
            width={width - 2 * PAD}
            height={height - 2 * PAD}
            style={{ ...LINE, fill: 'none', strokeWidth: 2 }}
          />
        </g>
      )}
      {scene.splitRow !== undefined && (
        <line
          data-split="row"
          x1={PAD / 2}
          x2={width - PAD / 2}
          y1={between(scene.splitRow)}
          y2={between(scene.splitRow)}
          style={split}
        />
      )}
      {scene.splitCol !== undefined && (
        <line
          data-split="col"
          x1={between(scene.splitCol)}
          x2={between(scene.splitCol)}
          y1={PAD / 2}
          y2={height - PAD / 2}
          style={split}
        />
      )}
    </svg>
  )
}
