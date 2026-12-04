import { useId } from 'react'
import { NOTATION, type Locale } from '@openmathesis/core'
import { ASKED, type ColumnCalcScene } from '@openmathesis/pack-sdk'
import { baseline } from './Field.tsx'
import { operator } from './labels.ts'
import { ASK_BOX, LINE, TEXT, ToneDefs, toneFill } from './tones.tsx'

/** One square of the paper (Häuschenpapier, 5 mm). */
const SQ = 28
const PAD = 2
const FONT = 20
const SMALL = 13

/** Written calculation on squared paper: one character per square, small carries, result rules. */
export function ColumnCalc({
  scene,
  label,
  locale,
}: {
  scene: ColumnCalcScene
  label: string
  locale: Locale
}) {
  const id = useId()
  const show = (c: string) =>
    c === '.' || c === ',' ? NOTATION[locale].decimal : operator(c, locale)
  const width = scene.width * SQ + 2 * PAD
  const height = scene.lines.length * SQ + 2 * PAD
  const placed = scene.lines.map((line) => {
    const chars = [...line.text]
    return { line, chars, start: (line.end ?? scene.width) - chars.length }
  })
  const filled = (p: (typeof placed)[number]) =>
    p.chars.flatMap((c, i) => (c === ' ' ? [] : [p.start + i]))
  // A rule spans the squares the calculation uses.
  const used = placed.flatMap(filled)
  const from = used.length ? Math.min(...used) : 0
  const to = used.length ? Math.max(...used) + 1 : scene.width
  const grid = { ...LINE, strokeWidth: 0.6, strokeOpacity: 0.4 }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="column-calc"
    >
      <ToneDefs id={id} />
      {Array.from({ length: scene.width + 1 }, (_, i) => (
        <line
          key={`v${i}`}
          x1={PAD + i * SQ}
          x2={PAD + i * SQ}
          y1={PAD}
          y2={height - PAD}
          style={grid}
        />
      ))}
      {Array.from({ length: scene.lines.length + 1 }, (_, j) => (
        <line
          key={`h${j}`}
          x1={PAD}
          x2={width - PAD}
          y1={PAD + j * SQ}
          y2={PAD + j * SQ}
          style={grid}
        />
      ))}
      {placed.map((p, j) => {
        const y = PAD + j * SQ
        const cols = filled(p)
        return (
          <g key={j} data-line={p.line.small ? 'small' : 'digits'}>
            {p.line.tone && cols.length > 0 && (
              <rect
                data-tone={p.line.tone}
                x={PAD + Math.min(...cols) * SQ + 2}
                y={y + SQ - 5}
                width={(Math.max(...cols) - Math.min(...cols) + 1) * SQ - 4}
                height={4}
                style={toneFill(id, p.line.tone)}
              />
            )}
            {p.chars.map((c, i) => {
              if (c === ' ') return null
              const x = PAD + (p.start + i) * SQ
              if (c === ASKED) {
                return (
                  <g key={i} data-field="asked">
                    <rect
                      x={x + 3}
                      y={y + 3}
                      width={SQ - 6}
                      height={SQ - 6}
                      rx={3}
                      style={ASK_BOX}
                    />
                    <text
                      x={x + SQ / 2}
                      y={baseline(y + SQ / 2, p.line.small ? SMALL : FONT - 2)}
                      textAnchor="middle"
                      fontSize={p.line.small ? SMALL : FONT - 2}
                      fontWeight={700}
                      style={TEXT}
                    >
                      ?
                    </text>
                  </g>
                )
              }
              return (
                <text
                  key={i}
                  x={x + SQ / 2}
                  y={p.line.small ? y + SQ - 5 : baseline(y + SQ / 2, FONT)}
                  textAnchor="middle"
                  fontSize={p.line.small ? SMALL : FONT}
                  style={{ ...TEXT, fontVariantNumeric: 'tabular-nums' }}
                >
                  {show(c)}
                </text>
              )
            })}
            {p.line.rule && (
              <line
                data-rule
                x1={PAD + from * SQ}
                x2={PAD + to * SQ}
                y1={y}
                y2={y}
                style={{ ...LINE, strokeWidth: 2.5 }}
              />
            )}
          </g>
        )
      })}
    </svg>
  )
}
