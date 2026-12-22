import { natural } from '../check.ts'
import type { TwentyFrameScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const twentyFrame: SceneKind<TwentyFrameScene> = {
  check(scene, add) {
    scene.counters.forEach((c) => add(natural(c.count, 'count')))
    const total = scene.counters.reduce((sum, c) => sum + c.count, 0)
    if (total > 20) add('more than 20 counters')
    if ((scene.crossedOut ?? 0) > total) add('crosses out more than shown')
  },
  concealed(scene, { w }) {
    return w.twentyFrameHidden((scene.crossedOut ?? 0) > 0)
  },
  describe(scene, { w }) {
    return w.twentyFrame(
      scene.counters.map((c) => c.count),
      scene.crossedOut ?? 0,
    )
  },
}
