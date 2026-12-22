import { unitSymbol } from '@openmathesis/core'
import { natural, most } from '../check.ts'
import { MONEY_VALUES, type MoneyScene } from '../types.ts'
import { NB } from '../words/text.ts'
import type { SceneKind } from './kind.ts'

export const money: SceneKind<MoneyScene> = {
  check(scene, add) {
    if (scene.items.length < 1) add('no coins or notes')
    add(most(scene.items.length, MONEY_VALUES.length, 'items'))
    for (const item of scene.items) {
      if (!(MONEY_VALUES as readonly number[]).includes(item.value))
        add(`${item.value} Rappen is not a Swiss coin or note`)
      add(natural(item.count, 'count'))
    }
    const pieces = scene.items.reduce((sum, item) => sum + item.count, 0)
    add(most(pieces, 30, 'coins and notes'))
    if (pieces === 0) add('no coins or notes')
  },
  concealed(scene, { w }) {
    const coins = scene.items.filter((i) => i.value <= 500 && i.count > 0)
    const notes = scene.items.filter((i) => i.value > 500 && i.count > 0)
    return w.moneyHidden(coins.length > 0, notes.length > 0)
  },
  describe(scene, { w, locale, n }) {
    const coins = scene.items.filter((i) => i.value <= 500 && i.count > 0)
    const notes = scene.items.filter((i) => i.value > 500 && i.count > 0)
    const fr = unitSymbol('fr', locale)
    const rp = unitSymbol('rp', locale)
    const sum = (list: typeof coins): [number, string][] => {
      const byValue = new Map<number, number>()
      for (const i of list) byValue.set(i.value, (byValue.get(i.value) ?? 0) + i.count)
      return [...byValue]
        .sort((a, b) => b[0] - a[0])
        .map(([v, c]) => [c, v < 100 ? `${v}${NB}${rp}` : `${n(v / 100)}${NB}${fr}`])
    }
    return w.money(sum(coins), sum(notes))
  },
}
