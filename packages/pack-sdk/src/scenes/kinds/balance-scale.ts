import { natural, value, text } from '../check.ts'
import type { BalanceScaleScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const balanceScale: SceneKind<BalanceScaleScene> = {
  check(scene, add) {
    for (const side of [scene.left, scene.right]) {
      add(natural(side.x, 'x'))
      add(natural(side.units, 'units'))
      add(value(side.x, 'x'))
      add(value(side.units, 'units'))
    }
    add(text(scene.variable, 'variable'))
  },
  concealed(scene, { w }) {
    return w.balanceHidden
  },
  describe(scene, { w }) {
    return w.balance(
      w.balanceSide(scene.left.x, scene.left.units, scene.variable),
      w.balanceSide(scene.right.x, scene.right.units, scene.variable),
    )
  },
}
