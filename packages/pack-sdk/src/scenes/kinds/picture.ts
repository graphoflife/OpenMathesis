import { PICTURE_NAME, whole, most } from '../check.ts'
import type { PictureScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const picture: SceneKind<PictureScene> = {
  check(scene, add) {
    // Pack data is untrusted JSON: check the shape, not only the type.
    const pictures: PictureScene['pictures'] = Array.isArray(scene.pictures) ? scene.pictures : []
    if (pictures.length < 1) add('no pictures')
    add(most(pictures.length, 6, 'entries'))
    let total = 0
    for (const entry of pictures) {
      const name: unknown = entry?.picture
      if (typeof name !== 'string' || !PICTURE_NAME.test(name))
        add(`"${String(name)}" is not a picture name`)
      add(whole(entry.count, 1, 10, 'count'))
      total += entry.count ?? 1
    }
    add(most(total, 20, 'pictures'))
    if (typeof scene.label !== 'string' || scene.label.trim() === '') add('label is missing')
    else if (scene.label.length > 200) add('label longer than 200 characters')
    else if (/[$\n]/.test(scene.label)) add('label must be plain text (no $ or line break)')
  },
  concealed(scene, { w }) {
    return w.pictureHidden
  },
  describe(scene) {
    return scene.label
  },
}
