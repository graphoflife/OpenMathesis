import { useId, type CSSProperties } from 'react'
import type { FigureItem, FigureScene, Point, Tone } from '@openmathesis/pack-sdk'
import { add, Canvas, sub, unit, type Xy } from './Canvas.tsx'
import { LINE, ToneDefs, toneFill, toneStroke } from './tones.tsx'

const strokeOf = (tone: Tone | undefined): CSSProperties =>
  tone ? toneStroke(tone) : { stroke: 'var(--scene-line)' }

/** An arc (or a right-angle square) at `p` between the unit directions e1 and e2. */
function angleMark(p: Xy, e1: Xy, e2: Xy, right: boolean, r: number): string {
  if (right) {
    const s = r * 0.5
    const a = add(p, e1, s)
    const b = add(a, e2, s)
    const c = add(p, e2, s)
    return `M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${c[0]} ${c[1]}`
  }
  const a = add(p, e1, r)
  const b = add(p, e2, r)
  const sweep = e1[0] * e2[1] - e1[1] * e2[0] > 0 ? 1 : 0
  return `M${a[0]} ${a[1]}A${r} ${r} 0 0 ${sweep} ${b[0]} ${b[1]}`
}

/** Plane figures on squared paper, a dot grid or blank: polygons, circles, segments, points, axes, angles. */
export function Figure({ scene, label }: { scene: FigureScene; label: string }) {
  const id = useId()
  const grid = scene.grid
  const all = scene.items.flatMap((item): Point[] => {
    switch (item.kind) {
      case 'polygon':
        return [...item.points]
      case 'circle':
        return [
          [item.center[0] - item.r, item.center[1] - item.r],
          [item.center[0] + item.r, item.center[1] + item.r],
        ]
      case 'point':
        return [item.at]
      case 'angle':
        return [item.vertex, item.from, item.to]
      default:
        return [item.from, item.to]
    }
  })
  const xs = grid ? [0, grid.width] : all.map((p) => p[0])
  const ys = grid ? [0, grid.height] : all.map((p) => p[1])
  const spanX = Math.max(1, Math.max(...xs) - Math.min(...xs))
  const spanY = Math.max(1, Math.max(...ys) - Math.min(...ys))
  const u = Math.min(grid ? 36 : 40, 440 / spanX, 320 / spanY)
  /** Grid units to px, y up. */
  const P = (p: Point): Xy => [p[0] * u, -p[1] * u]

  const c = new Canvas()
  if (grid) {
    c.extend(0, 0)
    c.extend(grid.width * u, -grid.height * u)
    const thin: CSSProperties = { ...LINE, strokeWidth: 0.6, opacity: 0.45 }
    if (grid.kind === 'dots') {
      for (let i = 0; i <= grid.width; i++)
        for (let j = 0; j <= grid.height; j++)
          c.push(
            <circle
              key={`d${i}-${j}`}
              cx={i * u}
              cy={-j * u}
              r={1.6}
              style={{ fill: 'var(--scene-line)', opacity: 0.6 }}
            />,
          )
    } else {
      for (let i = 0; i <= grid.width; i++)
        c.push(
          <line key={`v${i}`} x1={i * u} y1={0} x2={i * u} y2={-grid.height * u} style={thin} />,
        )
      for (let j = 0; j <= grid.height; j++)
        c.push(
          <line key={`h${j}`} x1={0} y1={-j * u} x2={grid.width * u} y2={-j * u} style={thin} />,
        )
    }
  }
  for (const p of all) c.extend(...P(p))
  scene.items.forEach((item, i) => drawItem(c, item, i, P, u, id))

  const [x0, y0, w, h] = c.viewBox()
  return (
    <svg
      viewBox={`${x0} ${y0} ${w} ${h}`}
      width={w}
      height={h}
      role="img"
      aria-label={label}
      data-scene="figure"
    >
      <ToneDefs id={id} />
      {c.nodes}
    </svg>
  )
}

function drawItem(
  c: Canvas,
  item: FigureItem,
  i: number,
  P: (p: Point) => Xy,
  u: number,
  id: string,
) {
  const line: CSSProperties = { ...strokeOf(item.kind === 'axis' ? undefined : item.tone) }
  switch (item.kind) {
    case 'polygon': {
      const pts = item.points.map(P)
      const n = pts.length
      const centre: Xy = [
        pts.reduce((s, p) => s + p[0], 0) / n,
        pts.reduce((s, p) => s + p[1], 0) / n,
      ]
      c.push(
        <path
          key={`p${i}`}
          data-item="polygon"
          d={`M${pts.map((p) => p.join(' ')).join('L')}Z`}
          style={{
            ...(item.fill ? { ...toneFill(id, item.tone), fillOpacity: 0.45 } : { fill: 'none' }),
            ...line,
            strokeWidth: 2.5,
            strokeLinejoin: 'round',
          }}
        />,
      )
      const edges = (k: number): [Xy, Xy] => [
        unit(sub(pts[(k + n - 1) % n]!, pts[k]!)),
        unit(sub(pts[(k + 1) % n]!, pts[k]!)),
      ]
      for (const k of item.rightAngles ?? []) {
        const p = pts[k]
        if (!p) continue
        const [e1, e2] = edges(k)
        c.push(
          <path
            key={`r${i}-${k}`}
            data-right-angle
            d={angleMark(p, e1, e2, true, 24)}
            style={{ fill: 'none', ...LINE, strokeWidth: 1.5 }}
          />,
        )
      }
      item.angleLabels?.forEach((text, k) => {
        const p = pts[k]
        if (text === null || !p) return
        const [e1, e2] = edges(k)
        c.push(
          <path
            key={`a${i}-${k}`}
            data-angle
            d={angleMark(p, e1, e2, false, 24)}
            style={{ fill: 'none', ...LINE, strokeWidth: 1.5 }}
          />,
        )
        c.label(p, add(e1, e2), text, 30)
      })
      item.sideLabels?.forEach((text, k) => {
        const a = pts[k]
        const b = pts[(k + 1) % n]
        if (text === null || !a || !b) return
        const mid: Xy = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
        const along = sub(b, a)
        let normal: Xy = [along[1], -along[0]]
        if (normal[0] * (mid[0] - centre[0]) + normal[1] * (mid[1] - centre[1]) < 0)
          normal = [-normal[0], -normal[1]]
        c.label(mid, normal, text, 6)
      })
      item.vertexLabels?.forEach((text, k) => {
        const p = pts[k]
        if (text === null || !p) return
        c.label(p, sub(p, centre), text, 6)
      })
      return
    }
    case 'circle': {
      const [cx, cy] = P(item.center)
      const r = item.r * u
      const onLine = item.radius === true || item.diameter === true
      c.push(
        <circle
          key={`c${i}`}
          data-item="circle"
          cx={cx}
          cy={cy}
          r={r}
          style={{
            ...(item.fill ? { ...toneFill(id, item.tone), fillOpacity: 0.45 } : { fill: 'none' }),
            ...line,
            strokeWidth: 2.5,
          }}
        />,
      )
      if (item.diameter || item.radius) {
        c.push(
          <line
            key={`cr${i}`}
            x1={item.diameter ? cx - r : cx}
            y1={cy}
            x2={cx + r}
            y2={cy}
            style={{ ...LINE, strokeWidth: 1.5 }}
          />,
        )
      }
      if (onLine || item.centerDot)
        c.push(
          <circle key={`cc${i}`} cx={cx} cy={cy} r={3} style={{ fill: 'var(--scene-line)' }} />,
        )
      if (item.label !== undefined) {
        if (onLine) c.label([item.diameter ? cx : cx + r / 2, cy], [0, -1], item.label, 4)
        else c.label([cx + r * 0.71, cy - r * 0.71], [1, -1], item.label, 4)
      }
      return
    }
    case 'segment':
    case 'axis': {
      const a = P(item.from)
      const b = P(item.to)
      const axis = item.kind === 'axis'
      c.push(
        <line
          key={`s${i}`}
          data-item={item.kind}
          x1={a[0]}
          y1={a[1]}
          x2={b[0]}
          y2={b[1]}
          style={{
            ...line,
            strokeWidth: axis ? 2 : 2.5,
            strokeLinecap: 'round',
            strokeDasharray: axis ? '14 4 3 4' : item.dashed ? '7 5' : undefined,
          }}
        />,
      )
      if (!axis)
        for (const [x, y] of [a, b])
          c.push(
            <circle
              key={`s${i}-${x}-${y}`}
              cx={x}
              cy={y}
              r={3}
              style={{ fill: 'var(--scene-line)' }}
            />,
          )
      if (item.label !== undefined) {
        if (axis) c.label(b, sub(b, a), item.label, 6)
        else {
          const along = sub(b, a)
          let normal: Xy = [along[1], -along[0]]
          if (normal[1] > 0 || (normal[1] === 0 && normal[0] < 0)) normal = [-normal[0], -normal[1]]
          c.label([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], normal, item.label, 6)
        }
      }
      return
    }
    case 'point': {
      const [x, y] = P(item.at)
      const s = 5
      c.push(
        <path
          key={`x${i}`}
          data-item="point"
          d={`M${x - s} ${y - s}L${x + s} ${y + s}M${x - s} ${y + s}L${x + s} ${y - s}`}
          style={{ ...line, strokeWidth: 2.5, strokeLinecap: 'round' }}
        />,
      )
      c.extend(x, y, s)
      if (item.label !== undefined) c.label([x, y], [1, -1], item.label, 6)
      return
    }
    case 'angle': {
      const v = P(item.vertex)
      const a = P(item.from)
      const b = P(item.to)
      const e1 = unit(sub(a, v))
      const e2 = unit(sub(b, v))
      c.push(
        <path
          key={`g${i}`}
          data-item="angle"
          d={`M${a[0]} ${a[1]}L${v[0]} ${v[1]}L${b[0]} ${b[1]}`}
          style={{ fill: 'none', ...line, strokeWidth: 2.5, strokeLinejoin: 'round' }}
        />,
      )
      c.push(
        <path
          key={`ga${i}`}
          d={angleMark(v, e1, e2, item.right === true, 30)}
          style={{ fill: 'none', ...LINE, strokeWidth: 1.5 }}
        />,
      )
      if (item.label !== undefined) c.label(v, add(e1, e2), item.label, 36)
      return
    }
  }
}
