import { useId } from 'react'
import { ASKED, type DoubleLineScene } from '@openmathesis/pack-sdk'
import { baseline, FieldBox, textWidth } from './Field.tsx'
import { EMPTY, LINE, TEXT, ToneDefs, toneFill } from './tones.tsx'

const LENGTH = 400
const FONT = 17
/** Distance between the two scales (the bar's height). */
const GAP = 34
/** Height of a label row above and below. */
const LABEL_H = 30
const BOX_W = 48
const BOX_H = 28
const PAD = 4

/** Double number line (two lines) or percent bar: matching labels above and below one length. */
export function DoubleLine({ scene, label }: { scene: DoubleLineScene; label: string }) {
  const id = useId()
  const labelW = (v: string | null | undefined) =>
    v === undefined ? 0 : v === null || v === ASKED ? BOX_W : textWidth(v, FONT)
  const half = (m: DoubleLineScene['marks'][number]) =>
    Math.max(labelW(m.top), labelW(m.bottom)) / 2
  const leftOver = Math.max(0, ...scene.marks.map((m) => half(m) - m.at * LENGTH))
  const rightOver = Math.max(0, ...scene.marks.map((m) => half(m) - (1 - m.at) * LENGTH))
  const x0 = PAD + leftOver
  const x = (at: number) => x0 + at * LENGTH
  const unitW = Math.max(
    textWidth(scene.topUnit ?? '', FONT),
    textWidth(scene.bottomUnit ?? '', FONT),
  )
  const unitX = x(1) + rightOver + 8
  const width = Math.ceil((unitW ? unitX + unitW : x(1) + rightOver) + PAD)
  const y1 = PAD + LABEL_H + 6
  const y2 = y1 + GAP
  const height = y2 + 6 + LABEL_H + PAD
  const topMid = y1 - 6 - LABEL_H / 2
  const bottomMid = y2 + 6 + LABEL_H / 2
  const line = { ...LINE, strokeWidth: 2 }

  const labelAt = (v: string | null | undefined, cx: number, cy: number) => {
    if (v === undefined) return null
    if (v === null || v === ASKED) {
      return (
        <FieldBox
          x={cx - BOX_W / 2}
          y={cy - BOX_H / 2}
          width={BOX_W}
          height={BOX_H}
          value={v}
          fontSize={FONT}
        />
      )
    }
    return (
      <text
        x={cx}
        y={baseline(cy, FONT)}
        textAnchor="middle"
        fontSize={FONT}
        style={{ ...TEXT, fontVariantNumeric: 'tabular-nums' }}
      >
        {v}
      </text>
    )
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="double-line"
    >
      <ToneDefs id={id} />
      {scene.bar && <rect x={x0} y={y1} width={LENGTH} height={GAP} style={EMPTY} />}
      {scene.shaded !== undefined && scene.shaded > 0 && (
        <rect
          data-shaded
          x={x0}
          y={y1}
          width={scene.shaded * LENGTH}
          height={GAP}
          style={toneFill(id, 'a')}
        />
      )}
      {scene.bar ? (
        <rect
          x={x0}
          y={y1}
          width={LENGTH}
          height={GAP}
          rx={2}
          style={{ ...LINE, fill: 'none', strokeWidth: 2 }}
        />
      ) : (
        <g>
          {[y1, y2].map((y) => (
            <line key={y} x1={x0} x2={x(1)} y1={y} y2={y} style={line} />
          ))}
          {[0, 1].map((at) => (
            <g key={at}>
              <line x1={x(at)} x2={x(at)} y1={y1 - 9} y2={y1 + 9} style={line} />
              <line x1={x(at)} x2={x(at)} y1={y2 - 9} y2={y2 + 9} style={line} />
            </g>
          ))}
        </g>
      )}
      {scene.marks.map((m, i) => {
        const mx = x(m.at)
        return (
          <g key={i} data-mark={i}>
            {scene.bar ? (
              <line x1={mx} x2={mx} y1={y1 - 6} y2={y2 + 6} style={{ ...LINE, strokeWidth: 1.5 }} />
            ) : (
              <g>
                <line x1={mx} x2={mx} y1={y1 - 7} y2={y1 + 7} style={line} />
                <line x1={mx} x2={mx} y1={y2 - 7} y2={y2 + 7} style={line} />
                <line
                  x1={mx}
                  x2={mx}
                  y1={y1 + 7}
                  y2={y2 - 7}
                  style={{ ...LINE, strokeWidth: 1, strokeDasharray: '3 4' }}
                />
              </g>
            )}
            {m.tone && (
              <circle
                cx={mx}
                cy={y1}
                r={6}
                style={{ ...toneFill(id, m.tone), ...LINE, strokeWidth: 1 }}
              />
            )}
            {labelAt(m.top, mx, topMid)}
            {labelAt(m.bottom, mx, bottomMid)}
          </g>
        )
      })}
      {scene.topUnit && (
        <text x={unitX} y={baseline(topMid, FONT)} fontSize={FONT} style={TEXT}>
          {scene.topUnit}
        </text>
      )}
      {scene.bottomUnit && (
        <text x={unitX} y={baseline(bottomMid, FONT)} fontSize={FONT} style={TEXT}>
          {scene.bottomUnit}
        </text>
      )}
    </svg>
  )
}
