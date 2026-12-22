import { natural, whole, most } from '../check.ts'
import { type Tone, type DotFieldScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const dotField: SceneKind<DotFieldScene> = {
  check(scene, add) {
    add(whole(scene.rows, 1, 20, 'rows'))
    add(whole(scene.cols, 1, 20, 'cols'))
    add(most(scene.fill?.length ?? 0, 6, 'fill entries'))
    ;(scene.fill ?? []).forEach((f) => add(natural(f.count, 'count')))
    const filled = (scene.fill ?? []).reduce((sum, f) => sum + f.count, 0)
    if (filled > scene.rows * scene.cols) add('more filled than cells')
    add(whole(scene.splitRow, 1, scene.rows - 1, 'splitRow'))
    add(whole(scene.splitCol, 1, scene.cols - 1, 'splitCol'))
  },
  concealed(scene, { w }) {
    const split = scene.splitRow !== undefined || scene.splitCol !== undefined
    return w.dotFieldHidden(scene.squares === true, split)
  },
  describe(scene, { w }) {
    const fill: [Tone | 'empty', number][] = []
    if (scene.fill) {
      for (const f of scene.fill) {
        const same = fill.find(([t]) => t === f.tone)
        if (same) same[1] += f.count
        else if (f.count > 0) fill.push([f.tone, f.count])
      }
      const rest = scene.rows * scene.cols - scene.fill.reduce((sum, f) => sum + f.count, 0)
      if (rest > 0) fill.push(['empty', rest])
      // All cells in tone a reads like the default: no "davon".
      if (fill.length === 1 && fill[0]![0] === 'a') fill.length = 0
    }
    return w.dotField(scene.squares === true, scene.rows, scene.cols, fill, [
      scene.splitRow ?? 0,
      scene.splitCol ?? 0,
    ])
  },
}
