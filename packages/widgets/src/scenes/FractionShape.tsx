import { useId } from 'react'
import type { FractionShapeScene } from '@openmathesis/pack-sdk'
import { EMPTY, LINE, ToneDefs, toneFill } from './tones.tsx'

const RADIUS = 90
const RECT_W = 240
const RECT_H = 150
const SQUARE = 180
const PAD = 4

/** Rows and columns of an equal grid: the most square split of `parts`. */
export function gridOf(parts: number): [number, number] {
  let rows = 1
  for (let r = 1; r * r <= parts; r++) if (parts % r === 0) rows = r
  return [rows, parts / rows]
}

/**
 * Fraction shape: a circle cut into sectors from 12 o'clock clockwise, or a rectangle or
 * square cut into a grid (equal parts) or strips (unequal parts).
 */
export function FractionShape({ scene, label }: { scene: FractionShapeScene; label: string }) {
  const id = useId()
  const sizes = scene.sizes ?? Array<number>(scene.parts).fill(1)
  const total = sizes.reduce((a, b) => a + b, 0)
  const shaded = new Set(scene.shaded)
  const part = (i: number) => ({
    ...(shaded.has(i) ? toneFill(id, scene.tone) : EMPTY),
    ...LINE,
    strokeWidth: 1.5,
    strokeLinejoin: 'round' as const,
  })
  const outline = { ...LINE, fill: 'none', strokeWidth: 2.5 }

  if (scene.shape === 'circle') {
    const c = PAD + RADIUS
    const size = 2 * c
    /** Angle where part i starts, from 12 o'clock clockwise. */
    const start = (i: number) =>
      -Math.PI / 2 + (sizes.slice(0, i).reduce((a, b) => a + b, 0) / total) * 2 * Math.PI
    const sectors = sizes.map((s, i) => {
      const a0 = start(i)
      const angle = a0 + (s / total) * 2 * Math.PI
      const large = angle - a0 > Math.PI ? 1 : 0
      const p = (a: number) => `${c + RADIUS * Math.cos(a)} ${c + RADIUS * Math.sin(a)}`
      return scene.parts === 1 ? (
        <circle
          key={i}
          data-part={shaded.has(i) ? 'shaded' : 'empty'}
          cx={c}
          cy={c}
          r={RADIUS}
          style={part(i)}
        />
      ) : (
        <path
          key={i}
          data-part={shaded.has(i) ? 'shaded' : 'empty'}
          d={`M${c} ${c}L${p(a0)}A${RADIUS} ${RADIUS} 0 ${large} 1 ${p(angle)}Z`}
          style={part(i)}
        />
      )
    })
    return (
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        role="img"
        aria-label={label}
        data-scene="fraction-shape"
      >
        <ToneDefs id={id} />
        {sectors}
        <circle cx={c} cy={c} r={RADIUS} style={outline} />
      </svg>
    )
  }

  const w = scene.shape === 'square' ? SQUARE : RECT_W
  const h = scene.shape === 'square' ? SQUARE : RECT_H
  const rects: { x: number; y: number; w: number; h: number }[] = []
  if (scene.sizes) {
    let x = PAD
    for (const s of sizes) {
      rects.push({ x, y: PAD, w: (s / total) * w, h })
      x += (s / total) * w
    }
  } else {
    const [rows, cols] = gridOf(scene.parts)
    for (let i = 0; i < scene.parts; i++) {
      rects.push({
        x: PAD + (i % cols) * (w / cols),
        y: PAD + Math.floor(i / cols) * (h / rows),
        w: w / cols,
        h: h / rows,
      })
    }
  }
  return (
    <svg
      viewBox={`0 0 ${w + 2 * PAD} ${h + 2 * PAD}`}
      width={w + 2 * PAD}
      height={h + 2 * PAD}
      role="img"
      aria-label={label}
      data-scene="fraction-shape"
    >
      <ToneDefs id={id} />
      {rects.map((r, i) => (
        <rect
          key={i}
          data-part={shaded.has(i) ? 'shaded' : 'empty'}
          x={r.x}
          y={r.y}
          width={r.w}
          height={r.h}
          style={part(i)}
        />
      ))}
      <rect x={PAD} y={PAD} width={w} height={h} rx={2} style={outline} />
    </svg>
  )
}
