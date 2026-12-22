import { natural, most } from '../check.ts'
import type { BaseTenBlocksScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const baseTenBlocks: SceneKind<BaseTenBlocksScene> = {
  check(scene, add) {
    add(most(scene.groups.length, 6, 'groups'))
    for (const g of scene.groups) {
      add(natural(g.hundreds, 'hundreds'))
      add(natural(g.tens, 'tens'))
      add(natural(g.ones, 'ones'))
      add(most(g.hundreds, 20, 'hundreds in a group'))
      add(most(g.tens, 50, 'tens in a group'))
      add(most(g.ones, 50, 'ones in a group'))
    }
  },
  concealed(scene, { w }) {
    return w.blocksHidden
  },
  describe(scene, { w }) {
    return w.blocks(scene.groups.map((g) => [g.hundreds, g.tens, g.ones]))
  },
}
