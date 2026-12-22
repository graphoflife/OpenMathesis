import { whole } from '../check.ts'
import type { EqualGroupsScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const equalGroups: SceneKind<EqualGroupsScene> = {
  check(scene, add) {
    add(whole(scene.groups, 0, 12, 'groups'))
    add(whole(scene.each, 0, 12, 'each'))
    add(whole(scene.loose, 0, 40, 'loose'))
    if (scene.groups === 0 && !scene.loose) add('nothing to show')
  },
  concealed(scene, { w }) {
    return w.groupsHidden(scene.groups > 0, scene.each > 0, (scene.loose ?? 0) > 0)
  },
  describe(scene, { w }) {
    return w.groups(scene.groups, scene.each, scene.loose ?? 0)
  },
}
