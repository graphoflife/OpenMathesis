import { text } from '../check.ts'
import type { AreaModelScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const areaModel: SceneKind<AreaModelScene> = {
  check(scene, add) {
    if (scene.rows.length < 1 || scene.rows.length > 4) add('1–4 rows')
    if (scene.cols.length < 1 || scene.cols.length > 4) add('1–4 cols')
    for (const [sizes, parts, what] of [
      [scene.rowSizes, scene.rows, 'rowSizes'],
      [scene.colSizes, scene.cols, 'colSizes'],
    ] as const) {
      if (!sizes) continue
      if (sizes.length !== parts.length) add(`${what} must match the parts`)
      if (sizes.some((s) => !(s > 0) || !Number.isFinite(s))) add(`${what} must be positive`)
    }
    ;[...scene.rows, ...scene.cols].forEach((s) => add(text(s, 'part')))
    if (scene.cells) {
      if (
        scene.cells.length !== scene.rows.length ||
        scene.cells.some((row) => row.length !== scene.cols.length)
      )
        add('cells must be rows × cols')
      scene.cells.forEach((row) => row.forEach((c) => add(text(c, 'cell'))))
    }
  },
  concealed(scene, { w }) {
    const name = w.area[scene.cross ? 1 : 0]
    return `${name}, ${scene.rows.length} ${w.by} ${scene.cols.length} ${w.cells}`
  },
  describe(scene, { w, field }) {
    const name = w.area[scene.cross ? 1 : 0]
    const factor = (parts: readonly string[]) => {
      const shown = parts.map((p) => field(p))
      // A negative part reads as a minus: (x − 4), not (x + −4).
      const sum = shown
        .map((p, i) => (i === 0 ? p : /^[−-]/.test(p) ? ` − ${p.slice(1)}` : ` + ${p}`))
        .join('')
      return shown.length > 1 ? `(${sum})` : sum
    }
    const cells = scene.cells
      ? `, ${w.cells}${w.colon}${scene.cells.map((row) => row.map(field).join(', ')).join(w.semi)}`
      : ''
    return `${name} ${factor(scene.rows)} ${w.times} ${factor(scene.cols)}${cells}`
  },
}
