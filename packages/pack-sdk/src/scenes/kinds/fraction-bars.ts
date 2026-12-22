import { natural, text, most } from '../check.ts'
import type { FractionBarsScene } from '../types.ts'
import type { SceneKind } from './kind.ts'

export const fractionBars: SceneKind<FractionBarsScene> = {
  check(scene, add) {
    add(most(scene.bars.length, 12, 'bars'))
    for (const bar of scene.bars) {
      add(natural(bar.parts, 'parts'))
      add(natural(bar.shaded, 'shaded'))
      if (bar.parts < 1 || bar.parts > 60) add('1–60 parts')
      if (bar.shaded > bar.parts) add('more shaded than parts')
      add(text(bar.label, 'label'))
    }
  },
  concealed(scene, { w }) {
    return w.fractionBarsHidden
  },
  describe(scene, { w, field }) {
    return w.fractionBars(
      scene.bars.map((b) => [
        b.parts,
        b.shaded,
        b.label === undefined ? undefined : field(b.label),
      ]),
    )
  },
}
