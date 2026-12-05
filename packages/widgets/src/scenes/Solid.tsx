import type { CSSProperties } from 'react'
import type { SolidScene } from '@openmathesis/pack-sdk'
import { Canvas, type Xy } from './Canvas.tsx'
import { EMPTY, LINE } from './tones.tsx'

type V3 = [number, number, number]

/** Oblique (cabinet) projection: depth drawn up and to the right at half length. */
const K = 0.5 * Math.SQRT1_2
const project = ([x, y, z]: V3): Xy => [x + K * z, -(y + K * z)]
/** Direction the viewer looks in; a face is visible when its outward normal points against it. */
const VIEW: V3 = [-K, -K, 1]

const VISIBLE: CSSProperties = { ...LINE, strokeWidth: 2.5, strokeLinecap: 'round', fill: 'none' }
const HIDDEN: CSSProperties = { ...LINE, strokeWidth: 1.5, strokeDasharray: '6 5', fill: 'none' }
const HELPER: CSSProperties = { ...LINE, strokeWidth: 1.5, strokeDasharray: '3 4', fill: 'none' }

const minus = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** Edges of a polyhedron, hidden when every face next to them faces away. */
function polyhedronEdges(vertices: V3[], faces: number[][]): [V3, V3, boolean][] {
  const centre = vertices
    .reduce<V3>((s, v) => [s[0] + v[0], s[1] + v[1], s[2] + v[2]], [0, 0, 0])
    .map((t) => t / vertices.length) as V3
  const edges = new Map<string, [V3, V3, boolean]>()
  for (const face of faces) {
    const [a, b, c] = face.map((i) => vertices[i]!) as [V3, V3, V3]
    let normal = cross(minus(b, a), minus(c, a))
    if (dot(normal, minus(a, centre)) < 0) normal = [-normal[0], -normal[1], -normal[2]]
    const visible = dot(normal, VIEW) < 0
    face.forEach((i, k) => {
      const j = face[(k + 1) % face.length]!
      const key = i < j ? `${i}-${j}` : `${j}-${i}`
      const seen = edges.get(key)
      edges.set(key, [vertices[i]!, vertices[j]!, visible || (seen?.[2] ?? false)])
    })
  }
  return [...edges.values()]
}

function box(a: number, c: number, b: number): [V3[], number[][]] {
  const v: V3[] = []
  for (const z of [0, b]) for (const y of [0, c]) for (const x of [0, a]) v.push([x, y, z])
  // Vertex index: x bit 1, y bit 2, z bit 4.
  return [
    v,
    [
      [0, 1, 3, 2],
      [4, 5, 7, 6],
      [0, 1, 5, 4],
      [2, 3, 7, 6],
      [0, 2, 6, 4],
      [1, 3, 7, 5],
    ],
  ]
}

/** A solid as a line drawing with hidden edges dashed, or the net of a cube or cuboid. */
export function Solid({ scene, label }: { scene: SolidScene; label: string }) {
  const c = new Canvas()
  const labels = scene.labels ?? {}
  let key = 0
  const segment = (a: Xy, b: Xy, style: CSSProperties, data?: string) => {
    c.extend(...a)
    c.extend(...b)
    c.push(
      <line key={key++} data-edge={data} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={style} />,
    )
  }
  /** Label at the middle of a–b, pushed out in direction `dir`. */
  const along = (text: string | undefined, a: Xy, b: Xy, dir: Xy, gap = 6) => {
    if (text !== undefined) c.label([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dir, text, gap)
  }
  const edges = (vertices: V3[], faces: number[][]) => {
    for (const [a, b, visible] of polyhedronEdges(vertices, faces))
      segment(project(a), project(b), visible ? VISIBLE : HIDDEN, visible ? 'visible' : 'hidden')
  }
  /** An ellipse (circle seen from the side) centred at (cx, cy); `back` dashes its far half. */
  const ellipse = (cx: number, cy: number, rx: number, ry: number, back: 'solid' | 'dashed') => {
    c.extend(cx, cy, rx, ry)
    c.push(
      <path
        key={key++}
        d={`M${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`}
        style={VISIBLE}
      />,
    )
    c.push(
      <path
        key={key++}
        d={`M${cx - rx} ${cy}A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`}
        style={back === 'solid' ? VISIBLE : HIDDEN}
      />,
    )
  }

  if (scene.net && (scene.kind === 'cube' || scene.kind === 'cuboid')) {
    const cube = scene.kind === 'cube'
    const [a, b, h] = cube ? [60, 60, 60] : [90, 48, 60]
    // Cross net: side, front, side, back in a row; top and bottom on the front face.
    const faces: [number, number, number, number][] = [
      [0, b, b, h],
      [b, b, a, h],
      [b + a, b, b, h],
      [2 * b + a, b, a, h],
      [b, 0, a, b],
      [b, b + h, a, b],
    ]
    for (const [x, y, w, hh] of faces) {
      c.extend(x, y)
      c.extend(x + w, y + hh)
      c.push(
        <rect
          key={key++}
          data-face
          x={x}
          y={y}
          width={w}
          height={hh}
          style={{ ...EMPTY, ...LINE, strokeWidth: 2 }}
        />,
      )
    }
    along(labels.a, [b, 2 * b + h], [b + a, 2 * b + h], [0, 1])
    if (!cube) {
      along(labels.b, [b, b + h], [b, 2 * b + h], [-1, 0])
      along(labels.c, [0, b], [0, b + h], [-1, 0])
    }
  } else {
    switch (scene.kind) {
      case 'cube':
      case 'cuboid': {
        const [a, h, b] = scene.kind === 'cube' ? [110, 110, 110] : [170, 90, 110]
        edges(...box(a, h, b))
        along(labels.a, project([0, 0, 0]), project([a, 0, 0]), [0, 1])
        along(labels.b, project([a, 0, 0]), project([a, 0, b]), [1, 0.4])
        along(labels.c, project([0, 0, 0]), project([0, h, 0]), [-1, 0])
        break
      }
      case 'prism-triangle': {
        const [w, h, d] = [130, 100, 150]
        const v: V3[] = [
          [0, 0, 0],
          [w, 0, 0],
          [w / 2, h, 0],
          [0, 0, d],
          [w, 0, d],
          [w / 2, h, d],
        ]
        edges(v, [
          [0, 1, 2],
          [3, 4, 5],
          [0, 1, 4, 3],
          [1, 2, 5, 4],
          [0, 2, 5, 3],
        ])
        along(labels.a, project(v[0]!), project(v[1]!), [0, 1])
        along(labels.c ?? labels.b, project(v[1]!), project(v[4]!), [1, 0.4])
        if (labels.h !== undefined) {
          const top = project(v[2]!)
          const foot = project([w / 2, 0, 0])
          segment(top, foot, HELPER)
          along(labels.h, top, foot, [-1, 0])
        }
        break
      }
      case 'pyramid-square': {
        const [s, h] = [140, 150]
        const v: V3[] = [
          [0, 0, 0],
          [s, 0, 0],
          [s, 0, s],
          [0, 0, s],
          [s / 2, h, s / 2],
        ]
        edges(v, [
          [0, 1, 2, 3],
          [0, 1, 4],
          [1, 2, 4],
          [2, 3, 4],
          [3, 0, 4],
        ])
        along(labels.a, project(v[0]!), project(v[1]!), [0, 1])
        if (labels.h !== undefined) {
          const top = project(v[4]!)
          const foot = project([s / 2, 0, s / 2])
          segment(top, foot, HELPER)
          along(labels.h, top, foot, [1, 0])
        }
        break
      }
      case 'cylinder': {
        const [r, ry, h] = [70, 30, 150]
        ellipse(0, -h, r, ry, 'solid')
        ellipse(0, 0, r, ry, 'dashed')
        segment([-r, 0], [-r, -h], VISIBLE)
        segment([r, 0], [r, -h], VISIBLE)
        if (labels.r !== undefined) {
          segment([0, -h], [r, -h], HELPER)
          along(labels.r, [0, -h], [r, -h], [0, -1], 3)
        }
        along(labels.h, [r, 0], [r, -h], [1, 0])
        break
      }
      case 'cone': {
        const [r, ry, h] = [80, 28, 160]
        ellipse(0, 0, r, ry, 'dashed')
        segment([-r, 0], [0, -h], VISIBLE)
        segment([r, 0], [0, -h], VISIBLE)
        if (labels.r !== undefined) {
          segment([0, 0], [r, 0], HELPER)
          along(labels.r, [0, 0], [r, 0], [0, -1], 3)
        }
        if (labels.h !== undefined) {
          segment([0, 0], [0, -h], HELPER)
          along(labels.h, [0, -h * 0.35], [0, -h * 0.35], [1, 0])
        }
        break
      }
      case 'sphere': {
        const r = 90
        c.extend(0, 0, r)
        c.push(<circle key={key++} cx={0} cy={0} r={r} style={VISIBLE} />)
        ellipse(0, 0, r, r * 0.3, 'dashed')
        if (labels.r !== undefined) {
          segment([0, 0], [r, 0], HELPER)
          along(labels.r, [0, 0], [r, 0], [0, 1], 3)
        }
        break
      }
    }
  }

  const [x0, y0, w, h] = c.viewBox()
  return (
    <svg
      viewBox={`${x0} ${y0} ${w} ${h}`}
      width={w}
      height={h}
      role="img"
      aria-label={label}
      data-scene="solid"
    >
      {c.nodes}
    </svg>
  )
}
