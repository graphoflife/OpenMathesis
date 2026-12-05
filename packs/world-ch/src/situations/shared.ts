/**
 * Helpers shared by the village situations: money in rappen, the money input,
 * small range checks. Money is stored as whole rappen in the data (plain JSON)
 * and shown as "Fr. 3.50" through the message `village.sit.common.money`.
 */
import { E, R, rat, type AnswerSpec, type Expr, type Rational } from '@openmathesis/core'
import type { InputSpec, Said, Toolkit } from '@openmathesis/pack-sdk'
import { messages } from '../text.ts'

export const n = (v: number): Expr => E.num(v)

/** Rappen as francs. */
export const francs = (rappen: number): Rational => rat(rappen, 100)

/** "Fr. 3.50", "Fr. 8.–"; spoken "3 Franken 50". */
export function money(t: Toolkit, rappen: number): Said {
  const v = francs(rappen)
  const whole = R.isInteger(v)
  const fr = Math.floor(rappen / 100)
  return t.say('village.sit.common.money', {
    x: t.num(v, whole ? {} : { minFractionDigits: 2 }),
    fr,
    rp: rappen % 100,
    cents: whole ? 'none' : fr === 0 ? 'only' : 'some',
  })
}

/** A number box with the currency after it. */
export const moneyInput = (t: Toolkit): InputSpec => ({
  kind: 'number',
  keypad: 'decimal',
  after: t.msg('village.sit.common.unit'),
})

/** The answer of an amount in rappen: two places unless it is whole francs. */
export function moneyAnswer(rappen: number): AnswerSpec {
  const value = francs(rappen)
  return R.isInteger(value) ? { kind: 'number', value } : { kind: 'number', value, places: 2 }
}

/** A number box with a unit after it ("g"). */
export const unitInput = (t: Toolkit, key: string): InputSpec => ({
  kind: 'number',
  after: t.msg(key),
})

/** "x must be lo–hi" when x is outside, for `check`. */
export function within(name: string, x: number, lo: number, hi: number): string[] {
  return Number.isInteger(x) && x >= lo && x <= hi ? [] : [`${name} must be ${lo}–${hi}`]
}

export const COMMON_MESSAGES = messages({
  'village.sit.common.money': [
    '{cents, select, none {Fr. {x}.–} other {Fr. {x}}}',
    'Fr. {x}',
    'fr. {x}',
    'CHF {x}',
    '{cents, select, none {fr. {x}.–} other {fr. {x}}}',
  ],
  'village.sit.common.money.spoken': [
    '{cents, select, none {{fr} Franken} only {{rp} Rappen} other {{fr} Franken {rp}}}',
    '{cents, select, none {{fr, plural, one {# franc} other {# francs}}} only {{rp} centimes} other {{fr, plural, one {# franc} other {# francs}} {rp}}}',
    '{cents, select, none {{fr, plural, one {# franco} other {# franchi}}} only {{rp} centesimi} other {{fr, plural, one {# franco} other {# franchi}} e {rp}}}',
    '{cents, select, none {{fr, plural, one {# franc} other {# francs}}} only {{rp} centimes} other {{fr, plural, one {# franc} other {# francs}} {rp}}}',
    '{cents, select, none {{fr} francs} only {{rp} raps} other {{fr} francs {rp}}}',
  ],
  'village.sit.common.unit': ['Fr.', 'Fr.', 'fr.', 'CHF', 'fr.'],
  'village.sit.common.g': ['g', 'g', 'g', 'g', 'g'],
  'village.sit.common.span': [
    'Von {from} bis {to} sind es {d}.',
    'De {from} à {to}, il y a {d}.',
    'Da {from} a {to} ci sono {d}.',
    'From {from} to {to} is {d}.',
    'Da {from} fin {to} èn {d}.',
  ],
  'village.sit.common.count-up': [
    'Zähl von {from} bis {to}.',
    "Compte de {from} jusqu'à {to}.",
    'Conta da {from} fino a {to}.',
    'Count on from {from} to {to}.',
    'Dumbra da {from} fin {to}.',
  ],
  'village.sit.common.to-ten': [
    'Geh zuerst bis 10.',
    "Va d'abord jusqu'à 10.",
    'Prima arriva a 10.',
    'Go to 10 first.',
    "Va l'emprim fin 10.",
  ],
  'village.sit.common.calc': [
    'Rechne {expr}.',
    'Calcule {expr}.',
    'Calcola {expr}.',
    'Work out {expr}.',
    'Quinta {expr}.',
  ],
  'village.sit.common.add-rest': [
    'Dann noch {rest} dazu: {eq}.',
    'Puis ajoute encore {rest} : {eq}.',
    'Poi aggiungi ancora {rest}: {eq}.',
    'Then add {rest} more: {eq}.',
    'Lura anc {rest} vitiers: {eq}.',
  ],
  'village.sit.common.take-rest': [
    'Dann noch {rest} weg: {eq}.',
    'Puis enlève encore {rest} : {eq}.',
    'Poi togli ancora {rest}: {eq}.',
    'Then take away {rest} more: {eq}.',
    'Lura anc {rest} davent: {eq}.',
  ],
  'village.sit.common.total': [
    '{eq}. Zusammen kostet es {price}.',
    '{eq}. Ensemble, cela coûte {price}.',
    '{eq}. Insieme costa {price}.',
    '{eq}. Together it costs {price}.',
    '{eq}. Ensemen custa quai {price}.',
  ],
  'village.sit.common.join': [
    'Zusammen: {eq}.',
    'Ensemble\u00A0: {eq}.',
    'Insieme: {eq}.',
    'Together: {eq}.',
    'Ensemen: {eq}.',
  ],
  'village.sit.common.total-only': [
    'Zusammen kostet es {price}.',
    'Ensemble, cela coûte {price}.',
    'Insieme costa {price}.',
    'Together it costs {price}.',
    'Ensemen custa quai {price}.',
  ],
})
