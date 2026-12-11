import { unitSymbol, type Locale } from '@openmathesis/core'
import type { MoneyScene, Tone } from '@openmathesis/pack-sdk'
import { baseline } from './Field.tsx'
import { formatValue } from './labels.ts'
import { EMPTY, LINE, TEXT, ToneDefs, toneFill } from './tones.tsx'
import { useId } from 'react'

const WIDTH = 480
const GAP = 10
const PAD = 4
/** Diameters of the Swiss coins in mm; drawn at MM px per mm. */
const COIN_MM: Record<number, number> = {
  5: 17.15,
  10: 19.15,
  20: 21.05,
  50: 18.2,
  100: 23.2,
  200: 27.4,
  500: 31.45,
}
const MM = 1.9
const NOTE_W = 118
const NOTE_H = 62
/** The band at the left of a note: a tone per value, so neighbouring values differ. */
const NOTE_TONE: Record<number, Tone> = {
  1000: 'c',
  2000: 'b',
  5000: 'a',
  10000: 'c',
  20000: 'b',
  100000: 'a',
}

interface Piece {
  value: number
  note: boolean
  w: number
  h: number
  x: number
  y: number
}

/** Swiss coins (round, sized like the real ones) and notes (labelled rectangles), in rows. */
export function Money({
  scene,
  label,
  locale,
}: {
  scene: MoneyScene
  label: string
  locale: Locale
}) {
  const id = useId()
  // The symbols of core's unit table, as in the texts (PLAN.md decision log, 18 E money).
  const franc = unitSymbol('fr', locale)
  const rappen = unitSymbol('rp', locale)
  const pieces: Piece[] = []
  const all = scene.items.flatMap((item) => Array<number>(item.count).fill(item.value))
  // Notes first, then coins, each in the order given; rows wrap at the width.
  const ordered = [...all.filter((v) => v > 500), ...all.filter((v) => v <= 500)]
  let x = PAD
  let y = PAD
  let rowH = 0
  let lastNote: boolean | undefined
  for (const value of ordered) {
    const note = value > 500
    const w = note ? NOTE_W : (COIN_MM[value] ?? 20) * MM
    const h = note ? NOTE_H : w
    if (x > PAD && (x + w > WIDTH - PAD || note !== lastNote)) {
      x = PAD
      y += rowH + GAP
      rowH = 0
    }
    pieces.push({ value, note, w, h, x, y })
    x += w + GAP
    rowH = Math.max(rowH, h)
    lastNote = note
  }
  // Centre coins vertically in their row.
  const rows = new Map<number, number>()
  for (const p of pieces) rows.set(p.y, Math.max(rows.get(p.y) ?? 0, p.h))
  const width = Math.max(...pieces.map((p) => p.x + p.w)) + PAD
  const height = y + rowH + PAD

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="money"
    >
      <ToneDefs id={id} />
      {pieces.map((p, i) => {
        const big = p.value >= 100 ? formatValue(p.value / 100, locale) : String(p.value)
        const unit = p.value >= 100 ? franc : rappen
        if (p.note) {
          return (
            <g key={i} data-piece="note" data-value={p.value}>
              <rect
                x={p.x}
                y={p.y}
                width={p.w}
                height={p.h}
                rx={4}
                style={{ ...EMPTY, ...LINE, strokeWidth: 2 }}
              />
              <rect
                x={p.x + 4}
                y={p.y + 4}
                width={16}
                height={p.h - 8}
                rx={2}
                style={toneFill(id, NOTE_TONE[p.value])}
              />
              <text
                x={p.x + 28}
                y={baseline(p.y + p.h / 2, 26)}
                fontSize={26}
                fontWeight={700}
                style={TEXT}
              >
                {big}
              </text>
              <text
                x={p.x + p.w - 8}
                y={p.y + p.h - 10}
                textAnchor="end"
                fontSize={14}
                style={TEXT}
              >
                {unit}
              </text>
            </g>
          )
        }
        const r = p.w / 2
        const cx = p.x + r
        const cy = p.y + (rows.get(p.y) ?? p.h) / 2
        const font = Math.max(11, Math.min(20, r * 0.75))
        return (
          <g key={i} data-piece="coin" data-value={p.value}>
            <circle cx={cx} cy={cy} r={r} style={{ ...EMPTY, ...LINE, strokeWidth: 2 }} />
            <circle cx={cx} cy={cy} r={r - 3.5} style={{ fill: 'none', ...LINE, strokeWidth: 1 }} />
            <text
              x={cx}
              y={baseline(cy - font * 0.25, font)}
              textAnchor="middle"
              fontSize={font}
              fontWeight={700}
              style={TEXT}
            >
              {big}
            </text>
            <text
              x={cx}
              y={baseline(cy + font * 0.6, 9)}
              textAnchor="middle"
              fontSize={9}
              style={TEXT}
            >
              {unit}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
