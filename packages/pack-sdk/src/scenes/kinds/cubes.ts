import { whole } from '../check.ts'
import type { CubesScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const cubes: SceneKind<CubesScene> = {
  check(scene, add) {
    const rows = scene.heights.length
    const cols = scene.heights[0]?.length ?? 0
    if (rows < 1 || rows > 6 || cols < 1 || cols > 6) add('1–6 rows and 1–6 columns')
    if (scene.heights.some((row) => row.length !== cols)) add('rows must have the same length')
    scene.heights.forEach((row) => row.forEach((h) => add(whole(h, 0, 9, 'height'))))
  },
  concealed(scene, { w }) {
    const top = scene.view === 'top'
    return w.cubesHidden(top)
  },
  describe(scene, { w }) {
    const top = scene.view === 'top'
    const total = scene.heights.flat().reduce((a, b) => a + b, 0)
    const rows = scene.heights.map((row) => row.join(', '))
    return `${w.cubes(total, top)}, ${w.backToFront}${w.colon}${rows.join(w.semi)}`
  },
}
