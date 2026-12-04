import { useId } from 'react'
import type { EqualGroupsScene } from '@openmathesis/pack-sdk'
import { EMPTY, LINE, ToneDefs, toneFill } from './tones.tsx'

const PLATE_R = 36
const PITCH = 84
const DOT_R = 5.5
const DOT_PITCH = 13.5
const LOOSE_R = 7
const LOOSE_PITCH = 18
/** Extra gap after five loose counters. */
const FIVE_GAP = 6
const PAD = 4

/** Equal groups: plates in up to two rows, the same counters on each, loose counters below. */
export function EqualGroups({ scene, label }: { scene: EqualGroupsScene; label: string }) {
  const id = useId()
  const fill = { ...toneFill(id, scene.tone), ...LINE, strokeWidth: 1 }
  const loose = scene.loose ?? 0
  const perRow = scene.groups <= 6 ? scene.groups : Math.ceil(scene.groups / 2)
  const plateRows = scene.groups ? Math.ceil(scene.groups / perRow) : 0
  const looseCols = Math.min(loose, 10)
  const looseRows = Math.ceil(loose / 10)
  const looseX = (i: number) => PAD + LOOSE_R + i * LOOSE_PITCH + (i >= 5 ? FIVE_GAP : 0)
  const looseW = looseCols ? looseX(looseCols - 1) + LOOSE_R + PAD : 0
  const looseTop = PAD + plateRows * PITCH + (plateRows ? 6 : 0)
  const width = Math.max(perRow * PITCH + 2 * PAD, looseW)
  const height = looseRows
    ? looseTop + looseRows * LOOSE_PITCH + PAD
    : PAD + plateRows * PITCH + PAD

  const cols = scene.each <= 3 ? scene.each : scene.each === 4 ? 2 : scene.each <= 9 ? 3 : 4
  const dotRows = cols ? Math.ceil(scene.each / cols) : 0
  const dots = Array.from({ length: scene.each }, (_, k) => {
    const row = Math.floor(k / cols)
    const inRow = row === dotRows - 1 ? scene.each - row * cols : cols
    return {
      dx: ((k % cols) - (inRow - 1) / 2) * DOT_PITCH,
      dy: (row - (dotRows - 1) / 2) * DOT_PITCH,
    }
  })

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="equal-groups"
    >
      <ToneDefs id={id} />
      {Array.from({ length: scene.groups }, (_, g) => {
        const cx = PAD + (g % perRow) * PITCH + PITCH / 2
        const cy = PAD + Math.floor(g / perRow) * PITCH + PITCH / 2
        return (
          <g key={g} data-group={g}>
            <circle cx={cx} cy={cy} r={PLATE_R} style={{ ...EMPTY, ...LINE, strokeWidth: 2 }} />
            {dots.map(({ dx, dy }, k) => (
              <circle
                key={k}
                data-counter="plate"
                cx={cx + dx}
                cy={cy + dy}
                r={DOT_R}
                style={fill}
              />
            ))}
          </g>
        )
      })}
      {Array.from({ length: loose }, (_, k) => (
        <circle
          key={k}
          data-counter="loose"
          cx={looseX(k % 10)}
          cy={looseTop + Math.floor(k / 10) * LOOSE_PITCH + LOOSE_R}
          r={LOOSE_R}
          style={fill}
        />
      ))}
    </svg>
  )
}
