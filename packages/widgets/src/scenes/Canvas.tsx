import type { ReactNode } from 'react'
import { Label, labelSize } from './Field.tsx'

const FONT = 16
const MARGIN = 6

export type Xy = [number, number]

export const sub = (a: Xy, b: Xy): Xy => [a[0] - b[0], a[1] - b[1]]
export const add = (a: Xy, b: Xy, k = 1): Xy => [a[0] + k * b[0], a[1] + k * b[1]]
export const unit = (v: Xy): Xy => {
  const len = Math.hypot(v[0], v[1]) || 1
  return [v[0] / len, v[1] / len]
}

/**
 * Collects what is drawn and the box around it, so the viewBox fits labels outside the
 * figure (figure, solid). Text and asked boxes come from `Label`.
 */
export class Canvas {
  readonly nodes: ReactNode[] = []
  minX = Infinity
  minY = Infinity
  maxX = -Infinity
  maxY = -Infinity

  extend(x: number, y: number, halfW = 0, halfH = halfW) {
    this.minX = Math.min(this.minX, x - halfW)
    this.maxX = Math.max(this.maxX, x + halfW)
    this.minY = Math.min(this.minY, y - halfH)
    this.maxY = Math.max(this.maxY, y + halfH)
  }

  /** A label whose centre sits `gap` px beyond `p` in direction `dir`. */
  label(p: Xy, dir: Xy, text: string, gap = 8, fontSize = FONT) {
    const [w, h] = labelSize(text, fontSize)
    const d = unit(dir)
    const reach = gap + (Math.abs(d[0]) * w + Math.abs(d[1]) * h) / 2
    const [x, y] = add(p, d, reach)
    this.extend(x, y, w / 2, h / 2 + 2)
    this.nodes.push(
      <Label key={`label-${this.nodes.length}`} x={x} y={y} text={text} fontSize={fontSize} />,
    )
  }

  push(node: ReactNode) {
    this.nodes.push(node)
  }

  viewBox(): [number, number, number, number] {
    return [
      this.minX - MARGIN,
      this.minY - MARGIN,
      this.maxX - this.minX + 2 * MARGIN,
      this.maxY - this.minY + 2 * MARGIN,
    ]
  }
}
