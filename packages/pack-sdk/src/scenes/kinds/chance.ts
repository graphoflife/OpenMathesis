import { TONES_D, natural, whole, text, most } from '../check.ts'
import type { ChanceScene } from '../types.ts'
import { join } from '../words/text.ts'
import type { Gender } from '../words/types.ts'
import type { SceneKind } from './kind.ts'

export const chance: SceneKind<ChanceScene> = {
  check(scene, add) {
    scene.parts.forEach((p) => {
      add(natural(p.count, 'count'))
      add(text(p.label, 'label'))
      if (p.tone !== undefined && !TONES_D.includes(p.tone)) add('tone must be a, b, c or d')
    })
    add(most(scene.parts.length, 8, 'parts'))
    const total = scene.parts.reduce((sum, p) => sum + p.count, 0)
    if (scene.kind === 'spinner') {
      if (total < 1) add('a spinner needs sectors')
      add(most(total, 24, 'sectors'))
    } else if (scene.kind === 'urn') {
      if (total < 1) add('an urn needs balls')
      add(most(total, 30, 'balls'))
    } else if (scene.faces) {
      const [lo, hi, max] = scene.kind === 'dice' ? [1, 6, 2] : [0, 1, 3]
      if (scene.faces.length < 1) add('faces must not be empty')
      add(most(scene.faces.length, max, scene.kind === 'dice' ? 'dice' : 'coins'))
      scene.faces.forEach((f) => add(whole(f, lo, hi, 'face')))
    }
  },
  concealed(scene, { w }) {
    if (scene.kind === 'dice') return w.diceHidden(scene.faces?.length ?? 1)
    if (scene.kind === 'coin') return w.coinHidden(scene.faces?.length ?? 1)
    return w.chanceHidden[scene.kind === 'spinner' ? 0 : 1]
  },
  describe(scene, { w, field }) {
    if (scene.kind === 'dice') {
      // One die in perspective shows no result.
      return scene.faces ? w.dice(scene.faces.map(String)) : w.diceHidden(1)
    }
    if (scene.kind === 'coin') {
      return w.coin(scene.faces ? scene.faces.map((f) => (f ? 1 : 0)) : null)
    }
    const spinner = scene.kind === 'spinner'
    const total = scene.parts.reduce((sum, p) => sum + p.count, 0)
    const gender: Gender = spinner ? 'm' : 'f'
    const parts = scene.parts
      .filter((p) => p.count > 0)
      .map(
        (p) =>
          `${p.count} ${w.chanceTone(p.tone ?? 'a', gender, p.count)}` +
          (p.label !== undefined ? ` (${field(p.label)})` : ''),
      )
    return `${spinner ? w.spinner(total) : w.urn(total)}${w.colon}${join(parts, w.and)}`
  },
}
