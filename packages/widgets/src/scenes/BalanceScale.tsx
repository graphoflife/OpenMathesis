import { useId, type ReactNode } from 'react'
import type { BalanceScaleScene } from '@openmathesis/pack-sdk'
import { EMPTY, LINE, TEXT, ToneDefs, toneFill, toneStroke } from './tones.tsx'

const ITEM = 30
const STEP = ITEM + 4
const PER_ROW = 6
const PAN = PER_ROW * STEP + 16
const MIDDLE = 64
const WIDTH = 2 * PAN + MIDDLE
/** Drawn one by one up to these counts; above, one labelled block stands for all. */
const MAX_BOXES = 6
const MAX_UNITS = 12

type Side = BalanceScaleScene['left']

/** Balance scale in equilibrium: boxes for the variable and unit weights on each pan. */
export function BalanceScale({ scene, label }: { scene: BalanceScaleScene; label: string }) {
  const id = useId()
  const rowsOf = (s: Side) => {
    const items = (s.x > MAX_BOXES ? 1 : s.x) + (s.units > MAX_UNITS ? 1 : s.units)
    return Math.max(1, Math.ceil(items / PER_ROW))
  }
  const rows = Math.max(rowsOf(scene.left), rowsOf(scene.right))
  const panY = 40 + rows * STEP + 10
  const height = panY + 70

  const pan = (side: Side, left: number, key: string) => {
    const items: ReactNode[] = []
    const place = (k: number) => ({
      x: left + 8 + (k % PER_ROW) * STEP,
      y: panY - 4 - (Math.floor(k / PER_ROW) + 1) * STEP + 4,
    })
    let k = 0
    const box = (text: string, wide = false) => {
      const p = place(k++)
      items.push(
        <g key={`${key}x${k}`} data-item="x">
          <rect
            x={p.x}
            y={p.y}
            width={wide ? ITEM * 1.6 : ITEM}
            height={ITEM}
            rx={4}
            style={{ ...toneFill(id, 'a'), ...LINE, strokeWidth: 1 }}
          />
          <text
            x={p.x + (wide ? ITEM * 0.8 : ITEM / 2)}
            y={p.y + ITEM / 2 + 6}
            textAnchor="middle"
            fontSize={17}
            fontStyle="italic"
            fontWeight={700}
            style={{ fill: 'var(--tone-on-a)' }}
          >
            {text}
          </text>
        </g>,
      )
      if (wide) k++
    }
    const unit = (text: string) => {
      const p = place(k++)
      items.push(
        <g key={`${key}u${k}`} data-item="unit">
          <circle
            cx={p.x + ITEM / 2}
            cy={p.y + ITEM / 2}
            r={ITEM / 2 - 2}
            style={{ ...EMPTY, ...toneStroke('b'), strokeWidth: 3 }}
          />
          <text
            x={p.x + ITEM / 2}
            y={p.y + ITEM / 2 + 5}
            textAnchor="middle"
            fontSize={text.length > 2 ? 11 : 14}
            fontWeight={700}
            style={TEXT}
          >
            {text}
          </text>
        </g>,
      )
    }
    if (side.x > MAX_BOXES) box(`${side.x}${scene.variable}`, true)
    else for (let i = 0; i < side.x; i++) box(scene.variable)
    if (side.units > MAX_UNITS) unit(String(side.units))
    else for (let i = 0; i < side.units; i++) unit('1')
    return items
  }

  const center = WIDTH / 2
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${height}`}
      width={WIDTH}
      height={height}
      role="img"
      aria-label={label}
      data-scene="balance-scale"
    >
      <ToneDefs id={id} />
      {/* stand and beam */}
      <path
        d={`M${center} 26V${height - 14}M${center - 46} ${height - 12}h92`}
        style={{ ...LINE, strokeWidth: 5, strokeLinecap: 'round' }}
      />
      <path
        d={`M${center - 9} 34L${center} 18L${center + 9} 34z`}
        style={{ fill: 'var(--scene-line)' }}
      />
      <line
        x1={PAN / 2}
        x2={WIDTH - PAN / 2}
        y1={26}
        y2={26}
        style={{ ...LINE, strokeWidth: 5, strokeLinecap: 'round' }}
      />
      {[0, WIDTH - PAN].map((left) => (
        <g key={left}>
          <path
            d={`M${left + PAN / 2} 26L${left + 6} ${panY}M${left + PAN / 2} 26L${left + PAN - 6} ${panY}`}
            style={{ ...LINE, strokeWidth: 1.2 }}
          />
          <path
            d={`M${left} ${panY}h${PAN}l-14 12h${-(PAN - 28)}z`}
            style={{ fill: 'var(--scene-line)' }}
          />
        </g>
      ))}
      {pan(scene.left, 0, 'l')}
      {pan(scene.right, WIDTH - PAN, 'r')}
    </svg>
  )
}
