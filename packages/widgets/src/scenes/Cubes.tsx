import type { CSSProperties } from 'react'
import type { Locale } from '@openmathesis/core'
import type { CubesScene } from '@openmathesis/pack-sdk'
import { Canvas, type Xy } from './Canvas.tsx'
import { baseline } from './Field.tsx'
import { formatValue } from './labels.ts'
import { EMPTY, LINE, TEXT } from './tones.tsx'

/** Cube edge in px; isometric axes at 30°. */
const S = 32
const A = S * Math.cos(Math.PI / 6)
const B = S * Math.sin(Math.PI / 6)
const CELL = 44

const FACE: CSSProperties = { ...LINE, strokeWidth: 1.5, strokeLinejoin: 'round' }
/** Side faces are shaded with tone a over the empty colour, so the building reads as solid. */
const SHADE: Record<'top' | 'right' | 'front', number> = { top: 0, right: 0.55, front: 0.3 }

/** Screen point of column x, row z (towards the front), height y. */
const iso = (x: number, z: number, y: number): Xy => [(x - z) * A, (x + z) * B - y * S]

/** A building of unit cubes (isometric), or its plan from above with the heights. */
export function Cubes({
  scene,
  label,
  locale,
}: {
  scene: CubesScene
  label: string
  locale: Locale
}) {
  const rows = scene.heights.length
  const cols = scene.heights[0]?.length ?? 0
  const c = new Canvas()

  if (scene.view === 'top') {
    scene.heights.forEach((row, r) =>
      row.forEach((h, k) => {
        const x = k * CELL
        const y = r * CELL
        c.extend(x, y)
        c.extend(x + CELL, y + CELL)
        c.push(
          <g key={`${r}-${k}`} data-cell={h}>
            <rect
              x={x}
              y={y}
              width={CELL}
              height={CELL}
              style={{ ...EMPTY, ...LINE, strokeWidth: 1.5 }}
            />
            {h > 0 && (
              <text
                x={x + CELL / 2}
                y={baseline(y + CELL / 2, 20)}
                textAnchor="middle"
                fontSize={20}
                fontWeight={700}
                style={TEXT}
              >
                {formatValue(h, locale)}
              </text>
            )}
          </g>,
        )
      }),
    )
    // The front edge, where the viewer stands, is drawn thick.
    c.push(
      <line
        key="front"
        data-front
        x1={0}
        y1={rows * CELL}
        x2={cols * CELL}
        y2={rows * CELL}
        style={{ ...LINE, strokeWidth: 5, strokeLinecap: 'round' }}
      />,
    )
    c.extend(0, rows * CELL + 4)
  } else {
    const poly = (pts: Xy[]) => `M${pts.map((p) => p.join(' ')).join('L')}Z`
    // The floor plate, so empty places show.
    for (let r = 0; r < rows; r++)
      for (let k = 0; k < cols; k++) {
        const pts = [iso(k, r, 0), iso(k + 1, r, 0), iso(k + 1, r + 1, 0), iso(k, r + 1, 0)]
        pts.forEach((p) => c.extend(...p))
        c.push(
          <path
            key={`f${r}-${k}`}
            d={poly(pts)}
            style={{ fill: 'none', ...LINE, strokeWidth: 0.8, opacity: 0.5 }}
          />,
        )
      }
    // Back to front, left to right, bottom to top: nearer cubes cover farther ones.
    for (let r = 0; r < rows; r++)
      for (let k = 0; k < cols; k++)
        for (let y = 0; y < (scene.heights[r]?.[k] ?? 0); y++) {
          const faces: ['top' | 'right' | 'front', Xy[]][] = [
            [
              'top',
              [
                iso(k, r, y + 1),
                iso(k + 1, r, y + 1),
                iso(k + 1, r + 1, y + 1),
                iso(k, r + 1, y + 1),
              ],
            ],
            [
              'right',
              [
                iso(k + 1, r, y),
                iso(k + 1, r + 1, y),
                iso(k + 1, r + 1, y + 1),
                iso(k + 1, r, y + 1),
              ],
            ],
            [
              'front',
              [
                iso(k, r + 1, y),
                iso(k + 1, r + 1, y),
                iso(k + 1, r + 1, y + 1),
                iso(k, r + 1, y + 1),
              ],
            ],
          ]
          c.push(
            <g key={`c${r}-${k}-${y}`} data-cube>
              {faces.map(([side, pts]) => {
                pts.forEach((p) => c.extend(...p))
                return (
                  <g key={side}>
                    <path d={poly(pts)} style={{ ...EMPTY, ...FACE }} />
                    {SHADE[side] > 0 && (
                      <path
                        d={poly(pts)}
                        style={{ fill: 'var(--tone-a)', fillOpacity: SHADE[side], ...FACE }}
                      />
                    )}
                  </g>
                )
              })}
            </g>,
          )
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
      data-scene="cubes"
    >
      {c.nodes}
    </svg>
  )
}
