import { text } from '../check.ts'
import { ASKED, type SolidScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const solid: SceneKind<SolidScene> = {
  check(scene, add) {
    for (const s of Object.values(scene.labels ?? {})) add(text(s, 'label'))
    if (scene.net && scene.kind !== 'cube' && scene.kind !== 'cuboid')
      add('a net only for cube and cuboid')
  },
  concealed(scene, { w }) {
    return w.solidHidden[scene.net ? 1 : 0]
  },
  describe(scene, { w }) {
    const name = scene.net ? w.nets[scene.kind === 'cube' ? 0 : 1] : w.solids[scene.kind]
    const labels = (['a', 'b', 'c', 'r', 'h'] as const).flatMap((k) => {
      const v = scene.labels?.[k]
      if (v === undefined) return []
      // A label that is just the letter ("r") reads as the letter, not "r = r".
      return [v === ASKED ? `${k} ${w.asked}` : v === k ? k : `${k} = ${v}`]
    })
    return [name, ...labels].join(', ')
  },
}
