import { useId, type ReactNode } from 'react'
import type { Locale } from '@openmathesis/core'
import { ASKED, type TreeNode, type TreeScene } from '@openmathesis/pack-sdk'
import { baseline, FieldBox, textWidth } from './Field.tsx'
import { operator } from './labels.ts'
import { EMPTY, LINE, TEXT, ToneDefs, toneFill, toneText } from './tones.tsx'

const BOX_H = 36
const MIN_BOX_W = 44
const FONT = 18
/** Vertical distance between two levels (box tops). */
const LEVEL = 84
const SLOT_GAP = 16
const PAD = 4
/** The operation circle sits this far from the box it leads to. */
const JOIN = 18
const OP_R = 11

interface Placed {
  node: TreeNode
  x: number
  level: number
  kids: Placed[]
}

/**
 * Factor tree (root on top, branches down) or Rechenbaum (the numbers on top, each operation
 * joining two results below them, the result at the bottom).
 */
export function Tree({
  scene,
  label,
  locale,
}: {
  scene: TreeScene
  label: string
  locale: Locale
}) {
  const id = useId()
  const nodes: TreeNode[] = []
  const collect = (n: TreeNode) => {
    nodes.push(n)
    n.children?.forEach(collect)
  }
  collect(scene.root)
  const boxW = (n: TreeNode) =>
    Math.max(MIN_BOX_W, n.label === null ? 0 : textWidth(n.label, FONT) + 20)
  const slot = Math.max(...nodes.map(boxW)) + SLOT_GAP

  let leaves = 0
  const place = (node: TreeNode, depth: number): Placed => {
    const kids = (node.children ?? []).map((c) => place(c, depth + 1))
    if (!kids.length) {
      const x = PAD + leaves++ * slot + (slot - SLOT_GAP) / 2
      return { node, x, level: scene.kind === 'factor' ? depth : 0, kids }
    }
    const x = (kids[0]!.x + kids.at(-1)!.x) / 2
    const level = scene.kind === 'factor' ? depth : 1 + Math.max(...kids.map((k) => k.level))
    return { node, x, level, kids }
  }
  const root = place(scene.root, 0)
  const placed: Placed[] = []
  const flatten = (p: Placed) => {
    placed.push(p)
    p.kids.forEach(flatten)
  }
  flatten(root)
  const levels = Math.max(...placed.map((p) => p.level)) + 1
  const width = leaves * slot - SLOT_GAP + 2 * PAD
  const height = 2 * PAD + (levels - 1) * LEVEL + BOX_H
  const top = (p: Placed) => PAD + p.level * LEVEL
  const line = { ...LINE, strokeWidth: 1.8 }

  const edges: ReactNode[] = []
  placed.forEach((p, n) => {
    if (!p.kids.length) return
    const op = p.node.op
    if (scene.kind === 'factor') {
      const from = top(p) + BOX_H
      const start = op ? from + JOIN : from
      if (op) edges.push(<line key={n} x1={p.x} x2={p.x} y1={from} y2={start} style={line} />)
      p.kids.forEach((k, i) =>
        edges.push(
          <line key={`${n}-${i}`} x1={p.x} y1={start} x2={k.x} y2={top(k)} style={line} />,
        ),
      )
    } else {
      const end = op ? top(p) - JOIN : top(p)
      if (op) edges.push(<line key={n} x1={p.x} x2={p.x} y1={end} y2={top(p)} style={line} />)
      p.kids.forEach((k, i) =>
        edges.push(
          <line key={`${n}-${i}`} x1={k.x} y1={top(k) + BOX_H} x2={p.x} y2={end} style={line} />,
        ),
      )
    }
  })

  const ops = placed.flatMap((p, n) => {
    if (!p.kids.length || !p.node.op) return []
    const cy = scene.kind === 'factor' ? top(p) + BOX_H + JOIN : top(p) - JOIN
    return [
      <g key={n} data-op={p.node.op}>
        <circle cx={p.x} cy={cy} r={OP_R} style={{ ...EMPTY, ...LINE, strokeWidth: 1.5 }} />
        <text
          x={p.x}
          y={baseline(cy, FONT)}
          textAnchor="middle"
          fontSize={FONT}
          fontWeight={700}
          style={TEXT}
        >
          {operator(p.node.op, locale)}
        </text>
      </g>,
    ]
  })

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      data-scene="tree"
    >
      <ToneDefs id={id} />
      {edges}
      {ops}
      {placed.map((p, n) => {
        const w = boxW(p.node)
        const x = p.x - w / 2
        const y = top(p)
        if (!p.node.tone || p.node.label === ASKED) {
          return (
            <g key={n} data-node={p.kids.length ? 'inner' : 'leaf'}>
              <FieldBox x={x} y={y} width={w} height={BOX_H} value={p.node.label} fontSize={FONT} />
            </g>
          )
        }
        return (
          <g key={n} data-node={p.kids.length ? 'inner' : 'leaf'} data-tone={p.node.tone}>
            <rect
              x={x}
              y={y}
              width={w}
              height={BOX_H}
              rx={3}
              style={{ ...toneFill(id, p.node.tone), ...LINE, strokeWidth: 1.5 }}
            />
            {p.node.label !== null && (
              <text
                x={p.x}
                y={baseline(y + BOX_H / 2, FONT)}
                textAnchor="middle"
                fontSize={FONT}
                fontWeight={700}
                style={{ ...toneText([p.node.tone]), fontVariantNumeric: 'tabular-nums' }}
              >
                {p.node.label}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
