import { whole } from '../check.ts'
import type { FractionShapeScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const fractionShape: SceneKind<FractionShapeScene> = {
  check(scene, add) {
    add(whole(scene.parts, 1, 24, 'parts'))
    if (scene.shaded.some((i) => !Number.isInteger(i) || i < 0 || i >= scene.parts))
      add('shaded part outside the shape')
    if (new Set(scene.shaded).size !== scene.shaded.length) add('a part is shaded twice')
    if (scene.sizes) {
      if (scene.sizes.length !== scene.parts) add('one size per part')
      if (scene.sizes.some((s) => !(s > 0) || !Number.isFinite(s))) add('sizes must be positive')
    }
  },
  concealed(scene, { w }) {
    return w.shapeHidden(scene.shape, scene.shaded.length > 0)
  },
  describe(scene, { w }) {
    const equal = !scene.sizes || scene.sizes.every((s) => Math.abs(s - scene.sizes![0]!) < 1e-9)
    return w.shape(scene.shape, scene.parts, equal, scene.shaded.length)
  },
}
