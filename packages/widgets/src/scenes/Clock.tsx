import type { ClockScene } from '@openmathesis/pack-sdk'
import { baseline } from './Field.tsx'
import { EMPTY, LINE, TEXT, toneFill, toneStroke } from './tones.tsx'

const R = 100
const PAD = 6
const C = PAD + R
const FONT = 20
const DIGITAL_H = 40
const DIGITAL_GAP = 12

/** A point at `r` from the centre, `turn` of a full circle clockwise from 12 o'clock. */
const at = (turn: number, r: number): [number, number] => [
  C + r * Math.sin(turn * 2 * Math.PI),
  C - r * Math.cos(turn * 2 * Math.PI),
]

/** Analogue Swiss school clock: bar ticks, numbers 1–12, hands; the seconds hand in tone a. */
export function Clock({ scene, label }: { scene: ClockScene; label: string }) {
  const minutes = scene.minutes + (scene.seconds ?? 0) / 60
  const hours = (scene.hours % 12) + minutes / 60
  const everyMinute = (scene.ticks ?? 'minutes') === 'minutes'
  const width = 2 * C
  const height = 2 * C + (scene.digital ? DIGITAL_GAP + DIGITAL_H : 0)
  const hand = (turn: number, length: number, strokeWidth: number, tail = 0) => {
    const [x1, y1] = at(turn + 0.5, tail)
    const [x2, y2] = at(turn, length)
    return { x1, y1, x2, y2, strokeWidth }
  }
  const pad = (n: number) => String(n).padStart(2, '0')
  const digital =
    `${pad(scene.hours)}:${pad(scene.minutes)}` +
    (scene.seconds === undefined ? '' : `:${pad(scene.seconds)}`)

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="clock"
    >
      <circle cx={C} cy={C} r={R} style={{ ...EMPTY, ...LINE, strokeWidth: 4 }} />
      {Array.from({ length: 60 }, (_, i) => {
        const hour = i % 5 === 0
        if (!hour && !everyMinute) return null
        const [x1, y1] = at(i / 60, R - (hour ? 18 : 7))
        const [x2, y2] = at(i / 60, R - 3)
        return (
          <line
            key={i}
            data-tick={hour ? 'hour' : 'minute'}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            style={{ ...LINE, strokeWidth: hour ? 5 : 2 }}
          />
        )
      })}
      {scene.numbers !== false &&
        Array.from({ length: 12 }, (_, i) => {
          const [x, y] = at((i + 1) / 12, R - 34)
          return (
            <text
              key={i}
              x={x}
              y={baseline(y, FONT)}
              textAnchor="middle"
              fontSize={FONT}
              style={TEXT}
            >
              {i + 1}
            </text>
          )
        })}
      <line
        data-hand="hour"
        {...hand(hours / 12, R * 0.52, 8, 14)}
        style={{ ...LINE, strokeLinecap: 'round' }}
      />
      <line
        data-hand="minute"
        {...hand(minutes / 60, R * 0.82, 5, 16)}
        style={{ ...LINE, strokeLinecap: 'round' }}
      />
      {scene.seconds !== undefined && (
        <g data-hand="second">
          <line {...hand(scene.seconds / 60, R * 0.6, 2, 22)} style={toneStroke('a')} />
          <circle
            cx={at(scene.seconds / 60, R * 0.6)[0]}
            cy={at(scene.seconds / 60, R * 0.6)[1]}
            r={8}
            style={toneFill('', 'a')}
          />
        </g>
      )}
      <circle cx={C} cy={C} r={5} style={{ fill: 'var(--scene-line)' }} />
      {scene.digital && (
        <g data-digital={digital}>
          <rect
            x={C - 62}
            y={2 * C + DIGITAL_GAP}
            width={124}
            height={DIGITAL_H}
            rx={6}
            style={{ ...EMPTY, ...LINE, strokeWidth: 2 }}
          />
          <text
            x={C}
            y={baseline(2 * C + DIGITAL_GAP + DIGITAL_H / 2, 24)}
            textAnchor="middle"
            fontSize={24}
            fontWeight={700}
            style={{ ...TEXT, fontVariantNumeric: 'tabular-nums' }}
          >
            {digital}
          </text>
        </g>
      )}
    </svg>
  )
}
