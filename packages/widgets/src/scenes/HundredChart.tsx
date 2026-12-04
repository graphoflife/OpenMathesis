import { useId } from 'react'
import type { Locale } from '@openmathesis/core'
import type { HundredChartScene, Tone } from '@openmathesis/pack-sdk'
import { baseline, textWidth } from './Field.tsx'
import { formatValue } from './labels.ts'
import { ASK_BOX, EMPTY, LINE, TEXT, ToneDefs, toneFill, toneText } from './tones.tsx'

const CELL_H = 34
const MIN_CELL_W = 40
const PAD = 3
const FONT = 15

/** Hundertertafel: rows of ten, a thicker line after five columns and after the fifth row. */
export function HundredChart({
  scene,
  label,
  locale,
}: {
  scene: HundredChartScene
  label: string
  locale: Locale
}) {
  const id = useId()
  const rows = scene.rows ?? 10
  const last = scene.start + rows * 10 - 1
  const cellW = Math.max(MIN_CELL_W, textWidth(formatValue(last, locale), FONT) + 18)
  const width = 10 * cellW + 2 * PAD
  const height = rows * CELL_H + 2 * PAD
  const blank = new Set(scene.blank ?? [])
  const tones = new Map<number, Tone[]>()
  for (const m of scene.marks ?? []) {
    const list = tones.get(m.at) ?? []
    const tone = m.tone ?? 'a'
    if (!list.includes(tone)) list.push(tone)
    tones.set(m.at, list)
  }
  // Row of the hundred (0–9) a window row belongs to: the thick line goes above row 5.
  const first = Math.floor((scene.start - (scene.start % 10)) / 10)
  const fifth = Array.from({ length: rows }, (_, r) => r).find(
    (r) => r > 0 && (first + r) % 10 === 5,
  )

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="hundred-chart"
    >
      <ToneDefs id={id} />
      {Array.from({ length: rows * 10 }, (_, i) => {
        const k = scene.start + i
        const x = PAD + (i % 10) * cellW
        const y = PAD + Math.floor(i / 10) * CELL_H
        const cellTones = tones.get(k) ?? []
        const asked = scene.ask === k
        const shown = !asked && !blank.has(k)
        const strip = cellW / Math.max(1, cellTones.length)
        return (
          <g
            key={k}
            data-cell={k}
            data-mark={cellTones.join('') || undefined}
            data-blank={blank.has(k) || undefined}
            data-asked={asked || undefined}
          >
            <rect x={x} y={y} width={cellW} height={CELL_H} style={EMPTY} />
            {cellTones.map((tone, t) => (
              <rect
                key={tone}
                x={x + t * strip}
                y={y}
                width={strip}
                height={CELL_H}
                style={toneFill(id, tone)}
              />
            ))}
            <rect
              x={x}
              y={y}
              width={cellW}
              height={CELL_H}
              style={{ ...LINE, fill: 'none', strokeWidth: 1 }}
            />
            {asked && (
              <rect
                x={x + 3}
                y={y + 3}
                width={cellW - 6}
                height={CELL_H - 6}
                rx={3}
                style={ASK_BOX}
              />
            )}
            {(shown || asked) && (
              <text
                x={x + cellW / 2}
                y={baseline(y + CELL_H / 2, FONT)}
                textAnchor="middle"
                fontSize={FONT}
                fontWeight={asked ? 700 : 400}
                style={{
                  ...(cellTones.length && !asked ? toneText(cellTones) : TEXT),
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {asked ? '?' : formatValue(k, locale)}
              </text>
            )}
          </g>
        )
      })}
      <line
        x1={PAD + 5 * cellW}
        x2={PAD + 5 * cellW}
        y1={PAD}
        y2={height - PAD}
        style={{ ...LINE, strokeWidth: 2.5 }}
      />
      {fifth !== undefined && (
        <line
          x1={PAD}
          x2={width - PAD}
          y1={PAD + fifth * CELL_H}
          y2={PAD + fifth * CELL_H}
          style={{ ...LINE, strokeWidth: 2.5 }}
        />
      )}
      <rect
        x={PAD}
        y={PAD}
        width={10 * cellW}
        height={rows * CELL_H}
        style={{ ...LINE, fill: 'none', strokeWidth: 2 }}
      />
    </svg>
  )
}
