import { whole, text } from '../check.ts'
import type { RulerScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const ruler: SceneKind<RulerScene> = {
  check(scene, add) {
    add(whole(scene.length, 1, 30, 'length'))
    if (scene.object) {
      const { from, to } = scene.object
      if (!(from >= 0 && to > from && to <= scene.length * 10))
        add('object must lie on the ruler, from < to')
      add(text(scene.object.label, 'object label'))
    }
  },
  concealed(scene, { w }) {
    return w.rulerHidden(scene.object !== undefined)
  },
  describe(scene, { w, n, field }) {
    const o = scene.object
    return w.ruler(
      n(scene.length),
      o ? [n(o.from / 10), n(o.to / 10)] : null,
      o?.label !== undefined ? field(o.label) : null,
    )
  },
}
