import { text, most } from '../check.ts'
import { ASKED, type DoubleLineScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const doubleLine: SceneKind<DoubleLineScene> = {
  check(scene, add) {
    add(most(scene.marks.length, 12, 'marks'))
    for (const m of scene.marks) {
      if (!(m.at >= 0 && m.at <= 1)) add('mark outside 0–1')
      add(text(m.top, 'label'))
      add(text(m.bottom, 'label'))
    }
    if (scene.shaded !== undefined && !(scene.shaded >= 0 && scene.shaded <= 1))
      add('shaded outside 0–1')
    add(text(scene.topUnit, 'unit'))
    add(text(scene.bottomUnit, 'unit'))
  },
  concealed(scene, { w }) {
    return w.doubleLine[scene.bar ? 0 : 1]
  },
  describe(scene, { w, field }) {
    const name = w.doubleLine[scene.bar ? 0 : 1]
    const unit = (v: string | null | undefined, u: string | undefined) =>
      v === null || v === undefined || v === ASKED || !u ? field(v) : `${v}\u00a0${u}`
    const marks = [...scene.marks].sort((a, b) => a.at - b.at)
    const pairs = marks.map((m) => {
      const top = m.top === undefined ? '' : unit(m.top, scene.topUnit)
      const bottom = m.bottom === undefined ? '' : unit(m.bottom, scene.bottomUnit)
      return top && bottom ? `${top} ${w.corresponds} ${bottom}` : top || bottom
    })
    let shaded = ''
    if (scene.shaded !== undefined && scene.shaded > 0) {
      const end = marks.find((m) => Math.abs(m.at - scene.shaded!) < 1e-9)
      const to = end?.bottom ?? end?.top
      shaded =
        w.semi +
        (to !== undefined && to !== null && to !== ASKED
          ? w.shadedTo(unit(to, end?.bottom != null ? scene.bottomUnit : scene.topUnit))
          : w.partlyShaded)
    }
    return (pairs.length ? `${name}${w.colon}${pairs.join(', ')}` : name) + shaded
  },
}
