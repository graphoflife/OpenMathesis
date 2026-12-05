import { useId, type CSSProperties } from 'react'
import type { Locale } from '@openmathesis/core'
import type { PlaneScene, Tone } from '@openmathesis/pack-sdk'
import { Label, labelSize } from './Field.tsx'
import { formatValue } from './labels.ts'
import { LINE, TEXT, ToneDefs, toneFill, toneStroke } from './tones.tsx'

const FONT = 14
const LABEL_FONT = 16
/** Room around the plot for numbers, arrows and axis names. */
const PAD = { left: 44, right: 26, top: 26, bottom: 30 }

const strokeOf = (tone: Tone | undefined): CSSProperties =>
  tone ? toneStroke(tone) : { stroke: 'var(--scene-line)' }

/** Coordinate plane: grid, axes with arrows and numbers, points, polygons, lines and curves. */
export function Plane({
  scene,
  label,
  locale,
}: {
  scene: PlaneScene
  label: string
  locale: Locale
}) {
  const id = useId()
  const clip = `${id}-plot`
  const [x0, x1] = scene.x
  const [y0, y1] = scene.y
  const step = scene.step ?? 1
  const u = Math.min(40, 420 / (x1 - x0), 360 / (y1 - y0))
  const X = (v: number) => PAD.left + (v - x0) * u
  const Y = (v: number) => PAD.top + (y1 - v) * u
  const width = X(x1) + PAD.right
  const height = Y(y0) + PAD.bottom
  // Axes through 0, or along the edge when 0 is outside the window.
  const ax = Math.min(Math.max(0, y0), y1)
  const ay = Math.min(Math.max(0, x0), x1)
  /** Both axes pass through 0: the origin gets one "0" at the corner. */
  const origin = x0 <= 0 && x1 >= 0 && y0 <= 0 && y1 >= 0
  const steps = (lo: number, hi: number) => {
    const out: number[] = []
    for (let k = Math.ceil(lo / step - 1e-9); k * step <= hi + 1e-9; k++) out.push(k * step)
    return out
  }
  const xs = steps(x0, x1)
  const ys = steps(y0, y1)
  const every = scene.labelEvery ?? (Math.max(xs.length, ys.length) > 21 ? 2 : 1)
  const labelled = (v: number) => Math.round(v / step) % every === 0
  const thin: CSSProperties = { ...LINE, strokeWidth: 0.6, opacity: 0.4 }
  const axis: CSSProperties = { ...LINE, strokeWidth: 1.8 }
  const arrow = 9

  const lines = (scene.lines ?? []).map((line, i) => {
    const style = {
      ...strokeOf(line.tone),
      strokeWidth: 2.5,
      fill: 'none',
      strokeLinecap: 'round' as const,
    }
    let end: [number, number] | undefined
    let shape = null
    if (line.kind === 'line') {
      // Clip y = mx + q to the window by hand, so the line element stays inside.
      let a = x0
      let b = x1
      if (line.m !== 0) {
        const p = (y0 - line.q) / line.m
        const q = (y1 - line.q) / line.m
        a = Math.max(x0, Math.min(p, q))
        b = Math.min(x1, Math.max(p, q))
      } else if (line.q < y0 || line.q > y1) b = a - 1
      if (b > a) {
        const f = (x: number) => line.m * x + line.q
        shape = <line x1={X(a)} y1={Y(f(a))} x2={X(b)} y2={Y(f(b))} style={style} />
        end = [X(b), Y(f(b))]
      }
    } else if (line.kind === 'segment') {
      shape = (
        <line
          x1={X(line.from[0])}
          y1={Y(line.from[1])}
          x2={X(line.to[0])}
          y2={Y(line.to[1])}
          style={style}
        />
      )
      end = [X(line.to[0]), Y(line.to[1])]
    } else {
      const pts = line.points.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')
      shape = (
        <polyline
          points={pts}
          clipPath={`url(#${clip})`}
          style={{ ...style, strokeLinejoin: 'round' }}
        />
      )
      const last = [...line.points]
        .reverse()
        .find(([x, y]) => x >= x0 && x <= x1 && y >= y0 && y <= y1)
      if (last) end = [X(last[0]), Y(last[1])]
    }
    let text = null
    if (line.label !== undefined && end) {
      const [w, h] = labelSize(line.label, LABEL_FONT)
      // Inside the plot, beside the end of the line.
      const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi)
      const lx = clamp(end[0] - w / 2 - 8, X(x0) + w / 2 + 2, X(x1) - w / 2 - 2)
      const ly = clamp(end[1] + h, Y(y1) + h / 2 + 2, Y(y0) - h / 2 - 2)
      text = <Label x={lx} y={ly} text={line.label} fontSize={LABEL_FONT} />
    }
    return (
      <g key={i} data-line={line.kind}>
        {shape}
        {text}
      </g>
    )
  })

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="plane"
    >
      <ToneDefs id={id} />
      <defs>
        <clipPath id={clip}>
          <rect x={X(x0)} y={Y(y1)} width={X(x1) - X(x0)} height={Y(y0) - Y(y1)} />
        </clipPath>
      </defs>
      {xs.map((v) => (
        <line key={`gx${v}`} x1={X(v)} y1={Y(y0)} x2={X(v)} y2={Y(y1)} style={thin} />
      ))}
      {ys.map((v) => (
        <line key={`gy${v}`} x1={X(x0)} y1={Y(v)} x2={X(x1)} y2={Y(v)} style={thin} />
      ))}
      <line x1={X(x0)} y1={Y(ax)} x2={X(x1) + 14} y2={Y(ax)} style={axis} data-axis="x" />
      <line x1={X(ay)} y1={Y(y0)} x2={X(ay)} y2={Y(y1) - 14} style={axis} data-axis="y" />
      <path
        d={
          `M${X(x1) + 14} ${Y(ax)}l${-arrow} ${-arrow / 2}v${arrow}z` +
          `M${X(ay)} ${Y(y1) - 14}l${-arrow / 2} ${arrow}h${arrow}z`
        }
        style={{ fill: 'var(--scene-line)' }}
      />
      <text
        x={X(x1) + 14}
        y={Y(ax) - 9}
        textAnchor="end"
        fontSize={16}
        fontStyle="italic"
        style={TEXT}
      >
        x
      </text>
      <text
        x={X(ay) + 9}
        y={Y(y1) - 6}
        textAnchor="start"
        fontSize={16}
        fontStyle="italic"
        style={TEXT}
      >
        y
      </text>
      {xs.map((v) =>
        labelled(v) && !(origin && v === 0) ? (
          <g key={`tx${v}`}>
            <line x1={X(v)} y1={Y(ax) - 4} x2={X(v)} y2={Y(ax) + 4} style={axis} />
            <text x={X(v)} y={Y(ax) + 18} textAnchor="middle" fontSize={FONT} style={TEXT}>
              {formatValue(v, locale)}
            </text>
          </g>
        ) : null,
      )}
      {ys.map((v) =>
        labelled(v) && Math.abs(v - ax) > 1e-9 ? (
          <g key={`ty${v}`}>
            <line x1={X(ay) - 4} y1={Y(v)} x2={X(ay) + 4} y2={Y(v)} style={axis} />
            <text x={X(ay) - 7} y={Y(v) + 5} textAnchor="end" fontSize={FONT} style={TEXT}>
              {formatValue(v, locale)}
            </text>
          </g>
        ) : null,
      )}
      {origin && (
        <text x={X(0) - 7} y={Y(0) + 18} textAnchor="end" fontSize={FONT} style={TEXT}>
          {formatValue(0, locale)}
        </text>
      )}
      {(scene.polygons ?? []).map((poly, i) => (
        <path
          key={i}
          data-polygon
          d={`M${poly.points.map(([x, y]) => `${X(x)} ${Y(y)}`).join('L')}${poly.points.length > 2 ? 'Z' : ''}`}
          style={{
            ...(poly.fill ? { ...toneFill(id, poly.tone), fillOpacity: 0.45 } : { fill: 'none' }),
            ...strokeOf(poly.tone),
            strokeWidth: 2.5,
            strokeLinejoin: 'round',
          }}
        />
      ))}
      {lines}
      {(scene.points ?? []).map((p, i) => {
        const [cx, cy] = [X(p.x), Y(p.y)]
        const s = 5
        let text = null
        if (p.label !== undefined) {
          const [w, h] = labelSize(p.label, LABEL_FONT)
          // Upper right of the point, flipped inwards at the right and top edges.
          const right = cx + 8 + w <= width - 2
          const lx = right ? cx + 8 + w / 2 : cx - 8 - w / 2
          const ly = cy - 8 - h / 2 >= 2 ? cy - 8 - h / 2 : cy + 8 + h / 2
          text = <Label x={lx} y={ly} text={p.label} fontSize={LABEL_FONT} bold />
        }
        return (
          <g key={i} data-point={p.label ?? ''}>
            <path
              d={`M${cx - s} ${cy - s}L${cx + s} ${cy + s}M${cx - s} ${cy + s}L${cx + s} ${cy - s}`}
              style={{ ...strokeOf(p.tone), strokeWidth: 2.5, strokeLinecap: 'round' }}
            />
            {text}
          </g>
        )
      })}
    </svg>
  )
}
