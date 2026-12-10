/**
 * Word problems for systems of equations (theory.md section 7, level 6):
 * tickets, coins, the school kiosk and two numbers with a given sum and
 * difference. A letter is always a number (the number of adult tickets),
 * never an object. Prices are examples, not real prices.
 */
import { R, toRappen, type Rng } from '@openmathesis/core'
import type { Rich, Said, Step, Toolkit } from '@openmathesis/pack-sdk'
import type { SystemData } from './generator.ts'
import { X, Y, det, type Line, type Q, type Var } from './system.ts'

export const WORD_CONTEXTS = ['tickets', 'coins', 'kiosk', 'numbers'] as const
export type WordCtx = (typeof WORD_CONTEXTS)[number]

const std = (a: number, b: number, c: number): Line => ({ t: 'std', a, b, c })

function tickets(rng: Rng): Omit<SystemData, 'ask'> | undefined {
  const pa = rng.pick([12, 14, 15, 16, 18, 20, 24] as const)
  const pc = rng.pick([5, 6, 7, 8, 9, 10] as const)
  const x = rng.int(5, 40)
  const y = rng.int(5, 40)
  if (x === y) return undefined
  return { form: 'word', ctx: 'tickets', one: std(1, 1, x + y), two: std(pa, pc, pa * x + pc * y) }
}

function coins(rng: Rng): Omit<SystemData, 'ask'> | undefined {
  const x = rng.int(2, 20)
  const y = rng.int(2, 20)
  if (x === y) return undefined
  return { form: 'word', ctx: 'coins', one: std(1, 1, x + y), two: std(2, 5, 2 * x + 5 * y) }
}

/** Prices in half francs: a Gipfeli 1.50 to 2.50 Fr., a cocoa 2.50 to 3.50 Fr. */
function kiosk(rng: Rng): Omit<SystemData, 'ask'> | undefined {
  const gx = rng.pick([3, 4, 5] as const)
  const ky = rng.pick([5, 6, 7] as const)
  if (gx === ky) return undefined
  const g1 = rng.int(1, 4)
  const k1 = rng.int(1, 3)
  const g2 = rng.int(1, 4)
  const k2 = rng.int(1, 3)
  const c1 = g1 * gx + k1 * ky
  const c2 = g2 * gx + k2 * ky
  if (c1 % 2 !== 0 || c2 % 2 !== 0) return undefined
  const one = std(g1, k1, c1 / 2)
  const two = std(g2, k2, c2 / 2)
  if (det({ a: g1, b: k1, c: 0 }, { a: g2, b: k2, c: 0 }) === 0) return undefined
  // Not two baskets where one is a multiple of the other, and not both single items.
  if ((g1 === 1 && k1 === 1) || (g2 === 1 && k2 === 1)) return undefined
  return { form: 'word', ctx: 'kiosk', one, two }
}

function numbers(rng: Rng): Omit<SystemData, 'ask'> | undefined {
  const x = rng.int(12, 60)
  const y = rng.int(2, x - 2)
  return { form: 'word', ctx: 'numbers', one: std(1, 1, x + y), two: std(1, -1, x - y) }
}

const BUILDERS = { tickets, coins, kiosk, numbers } as const

export function generateWord(rng: Rng): Omit<SystemData, 'ask'> {
  const ctx = rng.weighted([
    ['tickets', 0.3],
    ['coins', 0.25],
    ['kiosk', 0.3],
    ['numbers', 0.15],
  ] as const)
  for (let i = 0; i < 60; i++) {
    const d = BUILDERS[ctx](rng)
    if (d) return d
  }
  return { form: 'word', ctx: 'coins', one: std(1, 1, 17), two: std(2, 5, 55) }
}

const valueOf = (sol: readonly [Q, Q], v: Var) => (v === 'x' ? sol[0] : sol[1])

/** An amount in francs as text and spoken. */
const chf = (t: Toolkit, francs: number): Said => t.money(toRappen(francs))

export function wordPrompt(t: Toolkit, d: SystemData, ctx: WordCtx, which: Var): Said {
  const one = d.one.t === 'std' ? d.one : undefined
  const two = d.two.t === 'std' ? d.two : undefined
  if (!one || !two) return t.say('eq.system.word.numbers', { sum: 0, diff: 0, which })
  switch (ctx) {
    case 'tickets':
      return t.say('eq.system.word.tickets', {
        pa: chf(t, two.a),
        pc: chf(t, two.b),
        n: one.c,
        total: chf(t, two.c),
        which,
      })
    case 'coins':
      return t.say('eq.system.word.coins', { n: one.c, total: chf(t, two.c), which })
    case 'kiosk':
      return t.say('eq.system.word.kiosk', {
        g1: one.a,
        k1: one.b,
        c1: chf(t, one.c),
        g2: two.a,
        k2: two.b,
        c2: chf(t, two.c),
        which,
      })
    case 'numbers':
      return t.say('eq.system.word.numbers', { sum: one.c, diff: two.c, which })
  }
}

/** The label after the answer box: "Erwachsene", …; none for two numbers and for money (kiosk). */
export const wordAfter = (t: Toolkit, ctx: WordCtx, which: Var): Rich | undefined =>
  ctx === 'numbers' || ctx === 'kiosk' ? undefined : t.msg(`eq.system.word.${ctx}.after`, { which })

export const wordUnknowns = (t: Toolkit, ctx: WordCtx): Step =>
  t.say(`eq.system.word.${ctx}.unknowns`, { x: X, y: Y })

export const wordFacts = (t: Toolkit, _ctx: WordCtx, sys: Said): Step =>
  t.say('eq.system.word.step.facts', { sys })

export function wordAnswer(t: Toolkit, ctx: WordCtx, sol: readonly [Q, Q]): Step {
  if (ctx === 'kiosk')
    return t.say('eq.system.word.kiosk.answer', {
      x: t.money(toRappen(valueOf(sol, 'x'))),
      y: t.money(toRappen(valueOf(sol, 'y'))),
    })
  return t.say(`eq.system.word.${ctx}.answer`, {
    x: R.toNumber(sol[0]),
    y: R.toNumber(sol[1]),
  })
}

export const wordHint = (t: Toolkit, ctx: WordCtx): Said =>
  t.say(`eq.system.word.${ctx}.hint`, { x: X, y: Y })

export const wordSwapped = (t: Toolkit, ctx: WordCtx, asked: Var): Said =>
  t.say(`eq.system.word.${ctx}.swapped`, { which: asked })
