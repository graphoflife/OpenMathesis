import { fractionLabel } from '../fraction-label.ts'
import { whole, value, text, most } from '../check.ts'
import type { NumberLineScene } from '../types.ts'
import type { Pair } from '../words/types.ts'
import type { SceneKind } from './kind.ts'

export const numberLine: SceneKind<NumberLineScene> = {
  check(scene, add) {
    if (!(scene.max > scene.min)) add('max must be above min')
    const f = scene.fractions
    if (f) add(whole(f.den, 1, 24, 'fractions.den'))
    if (!scene.empty && f) {
      if (!Number.isInteger(scene.min) || !Number.isInteger(scene.max))
        add('min and max must be whole numbers on a fraction scale')
      else if ((scene.max - scene.min) * f.den > 200) add('more than 200 ticks')
    } else if (!scene.empty) {
      if (!(scene.tick > 0)) add('tick must be positive')
      if ((scene.max - scene.min) / scene.tick > 200) add('more than 200 ticks')
    }
    add(value(scene.min, 'min'))
    add(value(scene.max, 'max'))
    add(most(scene.marks?.length ?? 0, 40, 'marks'))
    add(most(scene.jumps?.length ?? 0, 40, 'jumps'))
    for (const m of scene.marks ?? []) {
      if (m.at < scene.min || m.at > scene.max) add('mark outside range')
      add(text(m.label, 'mark label'))
    }
    for (const j of scene.jumps ?? []) {
      for (const at of [j.from, j.to]) {
        if (at < scene.min || at > scene.max) add('jump outside range')
      }
      add(text(j.label, 'jump label'))
    }
  },
  concealed(scene, { w, n }) {
    const range: Pair | null = scene.empty ? null : [n(scene.min), n(scene.max)]
    return w.numberLineHidden(range, scene.marks?.length ?? 0, scene.jumps?.length ?? 0)
  },
  describe(scene, { w, n, field }) {
    const f = scene.fractions
    const value = (x: number) => {
      const label = f && fractionLabel(x, f.den, f.mixed)
      if (!label) return n(x)
      const sign = label.negative ? '−' : ''
      if (label.num === 0) return n(label.negative ? -label.whole : label.whole)
      return `${sign}${label.whole ? `${label.whole} ` : ''}${label.num}/${label.den}`
    }
    const range: Pair | null = scene.empty ? null : [n(scene.min), n(scene.max)]
    // A jump's ends read as the mark there when the mark has its own label (a clock time).
    const at = (x: number) => {
      const mark = scene.marks?.find((m) => m.at === x && m.label !== undefined && m.label !== '?')
      return mark?.label !== undefined ? field(mark.label) : value(x)
    }
    return w.numberLine(
      range,
      (scene.marks ?? []).map((m) => (m.label === undefined ? value(m.at) : field(m.label))),
      (scene.jumps ?? []).map((j) => [at(j.from), at(j.to)]),
    )
  },
}
