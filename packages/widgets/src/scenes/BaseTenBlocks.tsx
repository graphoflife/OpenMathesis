import { useId, type ReactNode } from 'react'
import type { BaseTenBlocksScene } from '@openmathesis/pack-sdk'
import { LINE, ToneDefs, toneFill } from './tones.tsx'

/** One unit cube; a rod is 10 units long, a plate 10 × 10. */
const U = 7
const SIDE = 10 * U
const GAP = 5
const GROUP_GAP = 28
const PAD = 4

/** Base-ten blocks: hundreds plates, tens rods and unit cubes, in groups side by side. */
export function BaseTenBlocks({ scene, label }: { scene: BaseTenBlocksScene; label: string }) {
  const id = useId()
  const shapes: ReactNode[] = []
  const grid = { ...LINE, strokeWidth: 0.6, strokeOpacity: 0.7 }
  const outline = { ...LINE, strokeWidth: 1.2 }
  let x = PAD

  scene.groups.forEach((g, gi) => {
    const fill = toneFill(id, g.tone)
    if (gi > 0) x += GROUP_GAP - GAP
    for (let h = 0; h < g.hundreds; h++) {
      const x0 = x
      const lines = Array.from({ length: 9 }, (_, k) => (k + 1) * U)
      shapes.push(
        <g key={`${gi}h${h}`} data-block="hundred">
          <rect x={x0} y={PAD} width={SIDE} height={SIDE} style={{ ...fill, ...outline }} />
          {lines.map((d) => (
            <path key={d} d={`M${x0 + d} ${PAD}v${SIDE}M${x0} ${PAD + d}h${SIDE}`} style={grid} />
          ))}
        </g>,
      )
      x += SIDE + GAP
    }
    for (let t = 0; t < g.tens; t++) {
      const x0 = x
      shapes.push(
        <g key={`${gi}t${t}`} data-block="ten">
          <rect x={x0} y={PAD} width={U} height={SIDE} style={{ ...fill, ...outline }} />
          {Array.from({ length: 9 }, (_, k) => (
            <path key={k} d={`M${x0} ${PAD + (k + 1) * U}h${U}`} style={grid} />
          ))}
        </g>,
      )
      x += U + GAP - 1
    }
    // Unit cubes stand in columns of five from the bottom, like a counting tower.
    const columns = Math.ceil(g.ones / 5)
    for (let o = 0; o < g.ones; o++) {
      const col = Math.floor(o / 5)
      const row = o % 5
      shapes.push(
        <rect
          key={`${gi}o${o}`}
          data-block="one"
          x={x + col * (U + 3)}
          y={PAD + SIDE - (row + 1) * (U + 3) + 3}
          width={U}
          height={U}
          style={{ ...fill, ...outline }}
        />,
      )
    }
    x += columns > 0 ? columns * (U + 3) - 3 + GAP : 0
  })

  const width = Math.max(x - GAP + PAD, 2 * PAD + U)
  return (
    <svg
      viewBox={`0 0 ${width} ${SIDE + 2 * PAD}`}
      width={width}
      height={SIDE + 2 * PAD}
      role="img"
      aria-label={label}
      data-scene="base-ten-blocks"
    >
      <ToneDefs id={id} />
      {shapes}
    </svg>
  )
}
