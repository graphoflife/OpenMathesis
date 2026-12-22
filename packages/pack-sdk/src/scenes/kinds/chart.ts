import { whole, text } from '../check.ts'
import type { ChartScene } from '../types.ts'
import { NB } from '../words/text.ts'
import type { SceneKind, Speech } from './kind.ts'

/** "Säulendiagramm"; a pictogram says what one picture stands for. */
function titleOf(scene: ChartScene, { w, n }: Speech): string {
  const per =
    scene.kind === 'pictogram' && scene.perIcon !== undefined && scene.perIcon !== 1
      ? w.perIcon(n(scene.perIcon))
      : ''
  return `${w.charts[scene.kind]}${per}`
}

export const chart: SceneKind<ChartScene> = {
  check(scene, add) {
    const n = scene.categories.length
    if (n < 1 || n > 12) add('1–12 categories')
    if (scene.values.length !== n) add('one value per category')
    scene.categories.forEach((s) => add(text(s, 'category')))
    add(text(scene.unit, 'unit'))
    for (const v of scene.values) {
      if (!(v >= 0 && v <= 1e6) || !Number.isFinite(v)) add('values must be from 0 to 10^6')
      if (scene.kind === 'tally') add(whole(v, 0, 50, 'tally value'))
    }
    const top = Math.max(0, ...scene.values)
    if (scene.max !== undefined) {
      if (!(scene.max > 0) || !Number.isFinite(scene.max)) add('max must be positive')
      else if (scene.max < top) add('a value is above max')
    }
    if (scene.step !== undefined) {
      if (!(scene.step > 0) || !Number.isFinite(scene.step)) add('step must be positive')
      else if ((scene.max ?? top) / scene.step > 20) add('more than 20 axis steps')
    }
    if (scene.perIcon !== undefined && !(scene.perIcon > 0 && Number.isFinite(scene.perIcon)))
      add('perIcon must be positive')
    if (scene.kind === 'pictogram' && top / (scene.perIcon ?? 1) > 20)
      add('more than 20 icons in a row')
    if (scene.ask !== undefined) add(whole(scene.ask, 0, n - 1, 'ask'))
  },
  concealed(scene, speech) {
    return `${titleOf(scene, speech)}${speech.w.colon}${scene.categories.join(', ')}`
  },
  describe(scene, speech) {
    const { w, n } = speech
    const unit = scene.unit ? `${NB}${scene.unit}` : ''
    // "Mo: 12 kg; Di: 8 kg": categories may be numbers themselves (dice results).
    const pairs = scene.categories.map(
      (c, i) => `${c}${w.colon}${scene.ask === i ? w.asked : `${n(scene.values[i] ?? 0)}${unit}`}`,
    )
    return `${titleOf(scene, speech)}${w.colon}${pairs.join(w.semi)}`
  },
}
