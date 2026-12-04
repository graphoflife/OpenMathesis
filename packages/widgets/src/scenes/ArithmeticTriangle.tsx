import { useId } from 'react'
import type { Locale } from '@openmathesis/core'
import { ASKED, type ArithmeticTriangleScene } from '@openmathesis/pack-sdk'
import { baseline, FieldBox, textWidth } from './Field.tsx'
import { formatValue } from './labels.ts'
import { EMPTY, LINE, TEXT, ToneDefs, toneFill } from './tones.tsx'

type Point = readonly [number, number]

const SIDE = 300
const TRI_H = (SIDE * Math.sqrt(3)) / 2
const BOX_H = 40
const MIN_BOX_W = 60
/** Distance between a side and its outer box. */
const GAP = 10
const FONT = 22
const INNER_FONT = 26
const DOT_R = 5.5
const DOT_PITCH = 15
const PAD = 4

const mid = (p: Point, q: Point): Point => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
const centre = (points: Point[]): Point => [
  points.reduce((s, p) => s + p[0], 0) / points.length,
  points.reduce((s, p) => s + p[1], 0) / points.length,
]

// Triangle with the top corner at (0, 0); lines from the centre to the middle of each side.
const T: Point = [0, 0]
const L: Point = [-SIDE / 2, TRI_H]
const R: Point = [SIDE / 2, TRI_H]
const G: Point = [0, (2 * TRI_H) / 3]
const SIDE_MIDS: Point[] = [mid(T, L), mid(L, R), mid(T, R)]
const NORMALS: Point[] = [
  [-Math.sqrt(3) / 2, -0.5],
  [0, 1],
  [Math.sqrt(3) / 2, -0.5],
]
/** Where the inner fields' contents sit: the middle of each corner region. */
const CORNERS: Point[] = [
  centre([T, SIDE_MIDS[0]!, G, SIDE_MIDS[2]!]),
  centre([L, SIDE_MIDS[1]!, G, SIDE_MIDS[0]!]),
  centre([R, SIDE_MIDS[2]!, G, SIDE_MIDS[1]!]),
]

/** Rechendreieck: corner fields inside (numbers or dots), the sums in boxes outside the sides. */
export function ArithmeticTriangle({
  scene,
  label,
  locale,
}: {
  scene: ArithmeticTriangleScene
  label: string
  locale: Locale
}) {
  const id = useId()
  const asked = (place: 'inner' | 'outer', i: number) =>
    scene.ask?.place === place && scene.ask.index === i
  const outer = scene.outer.map((v, i) =>
    asked('outer', i) ? ASKED : v === null ? null : formatValue(v, locale),
  )
  const boxW = Math.max(MIN_BOX_W, ...outer.map((t) => (t ? textWidth(t, FONT) + 20 : 0)))
  const boxes = SIDE_MIDS.map(([mx, my], i): Point => {
    const [nx, ny] = NORMALS[i]!
    const d = (Math.abs(nx) * boxW) / 2 + (Math.abs(ny) * BOX_H) / 2 + GAP
    return [mx + nx * d, my + ny * d]
  })
  const xs = [L[0], R[0], ...boxes.flatMap(([bx]) => [bx - boxW / 2, bx + boxW / 2])]
  const ys = [T[1], L[1], ...boxes.flatMap(([, by]) => [by - BOX_H / 2, by + BOX_H / 2])]
  const ox = PAD - Math.min(...xs)
  const oy = PAD - Math.min(...ys)
  const width = Math.ceil(Math.max(...xs) - Math.min(...xs) + 2 * PAD)
  const height = Math.ceil(Math.max(...ys) - Math.min(...ys) + 2 * PAD)
  const at = ([px, py]: Point): Point => [px + ox, py + oy]
  const [gx, gy] = at(G)

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="arithmetic-triangle"
    >
      <ToneDefs id={id} />
      <polygon
        points={[T, L, R].map((p) => at(p).join(',')).join(' ')}
        style={{ ...EMPTY, ...LINE, strokeWidth: 2.5, strokeLinejoin: 'round' }}
      />
      {SIDE_MIDS.map((m, i) => {
        const [mx, my] = at(m)
        return (
          <line key={i} x1={gx} y1={gy} x2={mx} y2={my} style={{ ...LINE, strokeWidth: 1.5 }} />
        )
      })}
      {scene.inner.map((v, i) => {
        const [cx, cy] = at(CORNERS[i]!)
        if (asked('inner', i)) {
          return (
            <g key={i} data-inner={i}>
              <FieldBox
                x={cx - 26}
                y={cy - 20}
                width={52}
                height={40}
                value={ASKED}
                fontSize={FONT}
              />
            </g>
          )
        }
        if (v === null) return <g key={i} data-inner={i} />
        if (scene.dots) {
          return (
            <g key={i} data-inner={i}>
              {dotPositions(v).map(([dx, dy], k) => (
                <circle
                  key={k}
                  data-dot
                  cx={cx + dx}
                  cy={cy + dy}
                  r={DOT_R}
                  style={{ ...toneFill(id, 'a'), ...LINE, strokeWidth: 1 }}
                />
              ))}
            </g>
          )
        }
        return (
          <text
            key={i}
            data-inner={i}
            x={cx}
            y={baseline(cy, INNER_FONT)}
            textAnchor="middle"
            fontSize={INNER_FONT}
            style={{ ...TEXT, fontVariantNumeric: 'tabular-nums' }}
          >
            {formatValue(v, locale)}
          </text>
        )
      })}
      {boxes.map((b, i) => {
        const [bx, by] = at(b)
        return (
          <g key={i} data-outer={i}>
            <FieldBox
              x={bx - boxW / 2}
              y={by - BOX_H / 2}
              width={boxW}
              height={BOX_H}
              value={outer[i] ?? null}
              fontSize={FONT}
            />
          </g>
        )
      })}
    </svg>
  )
}

/** Dots in rows of five, a small gap after ten, centred on (0, 0). */
function dotPositions(count: number): Point[] {
  const rows = Math.ceil(count / 5)
  const cols = Math.min(count, 5)
  const w = (cols - 1) * DOT_PITCH
  const h = (rows - 1) * DOT_PITCH + (rows > 2 ? 4 : 0)
  return Array.from({ length: count }, (_, i): Point => {
    const row = Math.floor(i / 5)
    return [-w / 2 + (i % 5) * DOT_PITCH, -h / 2 + row * DOT_PITCH + (row >= 2 ? 4 : 0)]
  })
}
