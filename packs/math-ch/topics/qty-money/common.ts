/**
 * Helpers shared by the generators of qty.money: the two-unit form "3 Fr. 45 Rp.",
 * the money scene and the running totals of "count from the largest". Amounts are
 * in rappen and written with the toolkit: `t.money` ("Fr. 3.50", "Fr. 8.–"),
 * `t.unit('rp', n)` ("80 Rp.").
 */
import type { MessageArgs, MoneyScene, Said, Toolkit } from '@openmathesis/pack-sdk'

/** `t.say` without a doubled full stop after an abbreviation at the end of a sentence ("80 Rp."). */
export function say(t: Toolkit, key: string, args?: MessageArgs): Said {
  const said = t.say(key, args)
  return { ...said, text: said.text.replace(/\.\.(?=\s|$)/g, '.') }
}

/** Francs and rappen of an amount in rappen. */
export const francs = (rp: number) => Math.floor(rp / 100)
export const rappen = (rp: number) => rp % 100

/**
 * The units of the two-unit form "3 Fr. 45 Rp." that comes before decimal notation: "Fr." in every
 * locale, also in English (where a price is "CHF 3.45" and "3 CHF" would read oddly), and the
 * rappen symbol from core. Matches the message `qty.money.fr-rp`.
 */
export const frRpUnits = (t: Toolkit): readonly [string, string] => ['Fr.', t.unit('rp').text]

/** "3 Fr. 45 Rp." (two units side by side, before decimal notation). */
export const frRp = (t: Toolkit, amount: number): Said =>
  t.say('qty.money.fr-rp', { francs: francs(amount), rappen: rappen(amount) })

/** An amount below 1 Fr. in rappen, otherwise in francs ("60 Rp.", "Fr. 6.–"). */
export const jumpAmount = (t: Toolkit, amount: number): Said =>
  amount < 100 ? t.unit('rp', amount) : t.money(amount)

/** The money scene of some pieces (values in rappen), equal pieces counted together, in the order first met. */
export function purse(pieces: readonly number[], conceal = false): MoneyScene {
  const items: { value: number; count: number }[] = []
  for (const value of pieces) {
    const item = items.find((i) => i.value === value)
    if (item) item.count++
    else items.push({ value, count: 1 })
  }
  return { type: 'money', items, ...(conceal ? { conceal } : {}) }
}

export const sum = (pieces: readonly number[]) => pieces.reduce((s, p) => s + p, 0)

/** Notes are the pieces from 10 Fr. on. */
export const isNote = (value: number) => value >= 1000

/** The value with every note counted as 1 Fr. (note-as-one). */
export const notesAsOne = (pieces: readonly number[]) =>
  sum(pieces.map((p) => (isNote(p) ? 100 : p)))

/** Pieces sorted from the largest. */
export const largestFirst = (pieces: readonly number[]) => [...pieces].sort((a, b) => b - a)

/** Running totals from the largest piece, in the given unit (100 = francs, 1 = rappen): "10, 15, 17". */
export function runningTotals(t: Toolkit, pieces: readonly number[], unit: 1 | 100): string {
  let total = 0
  return largestFirst(pieces)
    .map((p) => {
      total += p
      return t.num(total / unit)
    })
    .join(', ')
}

/** Splits an amount in rappen into pieces, largest first, from the allowed values. */
export function greedy(amount: number, values: readonly number[]): number[] {
  const out: number[] = []
  let rest = amount
  for (const v of [...values].sort((a, b) => b - a)) {
    while (rest >= v) {
      out.push(v)
      rest -= v
    }
  }
  return out
}

export const FRANC_COINS = [100, 200, 500] as const
export const RAPPEN_COINS = [5, 10, 20, 50] as const
