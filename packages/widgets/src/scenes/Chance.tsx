import { useId, type ReactNode } from 'react'
import type { Locale } from '@openmathesis/core'
import { ASKED, type ChanceScene, type ChanceTone } from '@openmathesis/pack-sdk'
import { baseline, Label } from './Field.tsx'
import { COIN_SIDES } from './labels.ts'
import { EMPTY, LINE, TEXT, ToneDefs, toneFill, toneText } from './tones.tsx'

const PAD = 6
const R = 100
const BALL_R = 13
const BALL_STEP = 30
const PER_ROW = 7
const DIE = 86
const DEPTH = 34
const COIN_R = 46

/** Pip positions on a die face, in units of the face (0–1). */
const PIPS: Record<number, [number, number][]> = {
  1: [[0.5, 0.5]],
  2: [
    [0.27, 0.27],
    [0.73, 0.73],
  ],
  3: [
    [0.25, 0.25],
    [0.5, 0.5],
    [0.75, 0.75],
  ],
  4: [
    [0.27, 0.27],
    [0.73, 0.27],
    [0.27, 0.73],
    [0.73, 0.73],
  ],
  5: [
    [0.25, 0.25],
    [0.75, 0.25],
    [0.5, 0.5],
    [0.25, 0.75],
    [0.75, 0.75],
  ],
  6: [
    [0.27, 0.22],
    [0.73, 0.22],
    [0.27, 0.5],
    [0.73, 0.5],
    [0.27, 0.78],
    [0.73, 0.78],
  ],
}

/** Spinner (equal sectors), urn with balls, dice faces or coins. Tones d is a check pattern. */
export function Chance({
  scene,
  label,
  locale,
}: {
  scene: ChanceScene
  label: string
  locale: Locale
}) {
  const id = useId()
  const nodes: ReactNode[] = []
  let width: number
  let height: number
  /** One tone (and label) per unit: a sector or a ball. */
  const units = scene.parts.flatMap((p) =>
    Array.from({ length: p.count }, () => ({ tone: p.tone ?? 'a', label: p.label })),
  )
  const unitLabel = (
    key: string,
    x: number,
    y: number,
    text: string | undefined,
    tone: ChanceTone,
    font: number,
  ) =>
    text === undefined ? null : text === ASKED ? (
      <Label key={key} x={x} y={y} text={ASKED} fontSize={font} />
    ) : (
      <text
        key={key}
        x={x}
        y={baseline(y, font)}
        textAnchor="middle"
        fontSize={font}
        fontWeight={700}
        style={toneText([tone])}
      >
        {text}
      </text>
    )

  if (scene.kind === 'spinner') {
    const c = PAD + R
    const n = units.length
    const p = (turn: number, r: number) =>
      `${c + r * Math.sin(turn * 2 * Math.PI)} ${c - r * Math.cos(turn * 2 * Math.PI)}`
    units.forEach((u, i) => {
      nodes.push(
        n === 1 ? (
          <circle
            key={`s${i}`}
            data-sector={u.tone}
            cx={c}
            cy={c}
            r={R}
            style={{ ...toneFill(id, u.tone), ...LINE, strokeWidth: 1.5 }}
          />
        ) : (
          <path
            key={`s${i}`}
            data-sector={u.tone}
            d={`M${c} ${c}L${p(i / n, R)}A${R} ${R} 0 ${n === 2 ? 1 : 0} 1 ${p((i + 1) / n, R)}Z`}
            style={{ ...toneFill(id, u.tone), ...LINE, strokeWidth: 1.5, strokeLinejoin: 'round' }}
          />
        ),
      )
    })
    units.forEach((u, i) => {
      const turn = (i + 0.5) / n
      const x = c + R * 0.7 * Math.sin(turn * 2 * Math.PI)
      const y = c - R * 0.7 * Math.cos(turn * 2 * Math.PI)
      nodes.push(unitLabel(`l${i}`, x, y, u.label, u.tone, n > 12 ? 13 : 17))
    })
    // The pointer, standing up from the hub.
    nodes.push(
      <circle key="rim" cx={c} cy={c} r={R} style={{ fill: 'none', ...LINE, strokeWidth: 3 }} />,
      <path
        key="needle"
        data-needle
        d={`M${c - 5} ${c}L${c} ${c - R * 0.48}L${c + 5} ${c}Z`}
        style={{ ...EMPTY, ...LINE, strokeWidth: 2, strokeLinejoin: 'round' }}
      />,
      <circle key="hub" cx={c} cy={c} r={8} style={{ ...EMPTY, ...LINE, strokeWidth: 2 }} />,
    )
    width = height = 2 * c
  } else if (scene.kind === 'urn') {
    const rows = Math.max(1, Math.ceil(units.length / PER_ROW))
    const half = (PER_ROW * BALL_STEP) / 2 + 14
    const cx = PAD + half
    const bottom = PAD + 44 + rows * BALL_STEP + 14
    nodes.push(
      <path
        key="urn"
        data-urn
        d={
          `M${cx - 66} ${PAD}V${PAD + 22}Q${cx - half} ${PAD + 28} ${cx - half} ${PAD + 58}` +
          `V${bottom - 18}Q${cx - half} ${bottom} ${cx - half + 18} ${bottom}H${cx + half - 18}` +
          `Q${cx + half} ${bottom} ${cx + half} ${bottom - 18}V${PAD + 58}` +
          `Q${cx + half} ${PAD + 28} ${cx + 66} ${PAD + 22}V${PAD}`
        }
        style={{ ...EMPTY, ...LINE, strokeWidth: 3, strokeLinejoin: 'round' }}
      />,
    )
    units.forEach((u, i) => {
      const row = Math.floor(i / PER_ROW)
      const inRow = Math.min(PER_ROW, units.length - row * PER_ROW)
      const x = cx + ((i % PER_ROW) - (inRow - 1) / 2) * BALL_STEP
      const y = bottom - 10 - BALL_R - row * BALL_STEP
      nodes.push(
        <circle
          key={`b${i}`}
          data-ball={u.tone}
          cx={x}
          cy={y}
          r={BALL_R}
          style={{ ...toneFill(id, u.tone), ...LINE, strokeWidth: 1.5 }}
        />,
        unitLabel(`l${i}`, x, y, u.label, u.tone, 12),
      )
    })
    width = 2 * cx
    height = bottom + PAD
  } else if (scene.kind === 'dice') {
    const pip = (key: string, x: number, y: number, r = 7) => (
      <circle key={key} cx={x} cy={y} r={r} style={{ fill: 'var(--scene-line)' }} />
    )
    if (scene.faces) {
      scene.faces.forEach((f, i) => {
        const x = PAD + i * (DIE + 24)
        nodes.push(
          <g key={`d${i}`} data-die={f}>
            <rect
              x={x}
              y={PAD}
              width={DIE}
              height={DIE}
              rx={12}
              style={{ ...EMPTY, ...LINE, strokeWidth: 3 }}
            />
            {(PIPS[f] ?? []).map(([u, v], k) => pip(`p${k}`, x + u * DIE, PAD + v * DIE))}
          </g>,
        )
      })
      width = PAD + scene.faces.length * (DIE + 24) - 24 + PAD
      height = DIE + 2 * PAD
    } else {
      // One die in perspective: 1 in front, 2 on top, 3 on the right.
      const ox = PAD
      const oy = PAD + DEPTH
      const face = (
        key: string,
        o: [number, number],
        e1: [number, number],
        e2: [number, number],
        value: number,
        r: number,
      ) => (
        <g key={key} data-die={value}>
          <path
            d={`M${o[0]} ${o[1]}l${e1[0]} ${e1[1]}l${e2[0]} ${e2[1]}l${-e1[0]} ${-e1[1]}Z`}
            style={{ ...EMPTY, ...LINE, strokeWidth: 3, strokeLinejoin: 'round' }}
          />
          {(PIPS[value] ?? []).map(([u, v], k) =>
            pip(`p${k}`, o[0] + u * e1[0] + v * e2[0], o[1] + u * e1[1] + v * e2[1], r),
          )}
        </g>
      )
      nodes.push(
        face('front', [ox, oy], [DIE, 0], [0, DIE], 1, 7),
        // Pips on the receding faces are smaller: the faces are seen at a slant.
        face('top', [ox + DEPTH, oy - DEPTH], [DIE, 0], [-DEPTH, DEPTH], 2, 4.5),
        face('right', [ox + DIE, oy], [DEPTH, -DEPTH], [0, DIE], 3, 4.5),
      )
      width = ox + DIE + DEPTH + PAD
      height = oy + DIE + PAD
    }
  } else {
    const sides = COIN_SIDES[locale]
    const faces = scene.faces ?? [0, 1]
    faces.forEach((f, i) => {
      const cx = PAD + COIN_R + i * (2 * COIN_R + 20)
      const cy = PAD + COIN_R
      nodes.push(
        <g key={`c${i}`} data-coin={f}>
          <circle cx={cx} cy={cy} r={COIN_R} style={{ ...EMPTY, ...LINE, strokeWidth: 3 }} />
          <circle
            cx={cx}
            cy={cy}
            r={COIN_R - 6}
            style={{ fill: 'none', ...LINE, strokeWidth: 1 }}
          />
          <text
            x={cx}
            y={baseline(cy, 18)}
            textAnchor="middle"
            fontSize={18}
            fontWeight={700}
            style={TEXT}
          >
            {sides[f === 1 ? 1 : 0]}
          </text>
        </g>,
      )
    })
    width = PAD + faces.length * (2 * COIN_R + 20) - 20 + PAD
    height = 2 * (PAD + COIN_R)
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="chance"
    >
      <ToneDefs id={id} />
      {nodes}
    </svg>
  )
}
