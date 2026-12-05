/**
 * Helpers shared by the generators of qty.money: amounts in rappen written as
 * "Fr. 3.50" / "Fr. 8.–" / "80 Rp.", answer boxes, the money scene and the
 * running totals of "count from the largest".
 */
import { rat } from '@openmathesis/core'
import type { InputSpec, MessageArgs, MoneyScene, Said, Toolkit } from '@openmathesis/pack-sdk'

/** `t.say` without a doubled full stop after an abbreviation at the end of a sentence ("80 Rp."). */
export function say(t: Toolkit, key: string, args?: MessageArgs): Said {
  const said = t.say(key, args)
  return { ...said, text: said.text.replace(/\.\.(?=\s|$)/g, '.') }
}

/** Francs and rappen of an amount in rappen. */
export const francs = (rp: number) => Math.floor(rp / 100)
export const rappen = (rp: number) => rp % 100

/** The value of an amount in rappen, in francs (exact). */
export const inFrancs = (rp: number) => rat(rp, 100)

/**
 * "Fr. 3.50", "Fr. 8.–" or "Fr. 0.80", spoken "3 Franken 50", "8 Franken", "80 Rappen"
 * ("0 Franken 80" with `spokenFrancs`, where the spoken rappen would give the answer away).
 */
export function money(t: Toolkit, rp: number, spokenFrancs = false): Said {
  const f = francs(rp)
  const r = rappen(rp)
  const value = t.num(inFrancs(rp), { minFractionDigits: 2 })
  if (r === 0) return t.say('qty.money.amount-whole', { francs: f })
  if (f === 0 && !spokenFrancs) return t.say('qty.money.amount-rappen', { value, rappen: r })
  return t.say('qty.money.amount', { value, francs: f, rappen: r })
}

/** "80 Rp.", spoken "80 Rappen". */
export const rp = (t: Toolkit, amount: number): Said => t.say('qty.money.rp', { n: amount })

/** "3 Fr. 45 Rp." (two units side by side, before decimal notation). */
export const frRp = (t: Toolkit, amount: number): Said =>
  t.say('qty.money.fr-rp', { francs: francs(amount), rappen: rappen(amount) })

/** An amount below 1 Fr. in rappen, otherwise in francs ("60 Rp.", "Fr. 6.–"). */
export const jumpAmount = (t: Toolkit, amount: number): Said =>
  amount < 100 ? rp(t, amount) : money(t, amount)

/** Answer box "Fr. □": decimal keypad when rappen occur. */
export function francBox(t: Toolkit, withRappen: boolean): InputSpec {
  return {
    kind: 'number',
    keypad: withRappen ? 'decimal' : 'digits',
    unit: { text: t.msg('qty.money.unit.fr'), before: true },
  }
}

/** Answer box "□ Rp.". */
export function rappenBox(t: Toolkit): InputSpec {
  return { kind: 'number', keypad: 'digits', unit: { text: t.msg('qty.money.unit.rp') } }
}

/** Answer in francs; `places: 2` when the amount has rappen. */
export function francAnswer(amount: number) {
  return rappen(amount) === 0
    ? ({ kind: 'number', value: inFrancs(amount) } as const)
    : ({ kind: 'number', value: inFrancs(amount), places: 2 } as const)
}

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
