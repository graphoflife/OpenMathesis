/**
 * comb.permutation (theory.md sections 4 and 6): factorials and ordered choices. Level 1: n! for
 * n ≤ 6 in context. 2: n! for n from 7 to 10, or a row with one place fixed, (n − 1)!. 3: k of n in
 * order (podium, offices, first places), n ≤ 20, k ≤ 4. 4: cancelling n!/m! and n!/(m! · j!),
 * n ≤ 15. 5 (extended): letter strings with repeated letters, and round tables, (n − 1)!.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  binomTex,
  fact,
  factSaid,
  factTex,
  falling,
  fallingTex,
  mathSaid,
  multiplicities,
  numTex,
  wordCount,
  wordQuotientTex,
  wordSaid,
} from './count.ts'
import { PRODUCT_TAG } from './product.ts'

export const PERM_TAG = {
  nTimesK: 'comb.permutation.n-times-k',
  withRepetition: 'comb.permutation.with-repetition',
  factorialSubtract: 'comb.permutation.factorial-subtract',
  duplicatesIgnored: 'comb.permutation.duplicates-ignored',
} as const

/** comb.binomial's tag: counted in order where order does not matter (n!/(n − k)!). */
export const BINOMIAL_ORDERED = 'comb.binomial.ordered'

export type PermForm = 'row' | 'fixed' | 'ordered' | 'quotient' | 'quotient2' | 'word' | 'round'
export type PermCtx = 'people' | 'books' | 'runners' | 'podium' | 'offices' | 'places' | 'bare'

export interface PermData {
  readonly stage: 1 | 2 | 3 | 4 | 5
  readonly form: PermForm
  readonly ctx: PermCtx
  readonly n: number
  /** ordered: places; quotient: n − m; quotient2: j in n!/(m! · j!). */
  readonly k?: number
  /** word: the letter string. */
  readonly word?: string
}

interface PermLevel extends LevelDef {
  readonly stage: PermData['stage']
}

const LEVELS: readonly PermLevel[] = [
  {
    b: -1.2,
    stage: 1,
    names: localized(
      'Bis 6 in einer Reihe',
      'Jusqu’à 6 en rang',
      'Fino a 6 in fila',
      'Up to 6 in a row',
      'Fin 6 en ina retscha',
    ),
  },
  {
    b: -0.6,
    stage: 2,
    names: localized(
      'Grössere Fakultäten',
      'Factorielles plus grandes',
      'Fattoriali più grandi',
      'Larger factorials',
      'Factorials pli gronds',
    ),
  },
  {
    b: 0,
    stage: 3,
    names: localized(
      'k von n geordnet',
      'k parmi n dans l’ordre',
      'k di n in ordine',
      'k of n in order',
      'k da n en urden',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Fakultäten kürzen',
      'Simplifier des factorielles',
      'Semplificare i fattoriali',
      'Cancelling factorials',
      'Scursanir factorials',
    ),
  },
  {
    b: 1.3,
    stage: 5,
    extended: true,
    names: localized(
      'Gleiche Buchstaben, runder Tisch',
      'Lettres identiques, table ronde',
      'Lettere uguali, tavolo rotondo',
      'Equal letters, round table',
      'Bustabs tuttina, maisa rotunda',
    ),
  },
]

/** Classic strings from the note; the same in every locale. */
const CLASSICS = ['ANANAS', 'BANANA', 'ABBA', 'AABBC'] as const
const LETTERS = ['A', 'B', 'E', 'L', 'M', 'N', 'O', 'R', 'S', 'T'] as const

/** A letter string of length 4–8 with at least one repeated letter, at most three repeated kinds. */
function randomWord(rng: Rng): string {
  if (rng.chance(0.25)) return rng.pick(CLASSICS)
  for (let i = 0; i < 50; i++) {
    const length = rng.int(4, 8)
    const kinds = rng.int(2, Math.min(4, length - 1))
    // Random composition of length into `kinds` positive parts.
    const cuts = rng.sample(
      Array.from({ length: length - 1 }, (_, j) => j + 1),
      kinds - 1,
    )
    const bounds = [0, ...cuts.sort((a, b) => a - b), length]
    const parts = bounds.slice(1).map((b, j) => b - bounds[j]!)
    const repeated = parts.filter((p) => p > 1).length
    if (repeated < 1 || repeated > 3) continue
    const letters = rng.sample(LETTERS, kinds)
    const chars = parts.flatMap((p, j) => Array.from({ length: p }, () => letters[j]!))
    return rng.shuffle(chars).join('')
  }
  return 'ANANAS'
}

function bodyOf(stage: PermData['stage'], rng: Rng): PermData {
  switch (stage) {
    case 1:
      return {
        stage,
        form: 'row',
        ctx: rng.pick(['people', 'books', 'runners'] as const),
        n: rng.int(3, 6),
      }
    case 2:
      if (rng.chance(0.6))
        return {
          stage,
          form: 'row',
          ctx: rng.pick(['people', 'books'] as const),
          n: rng.int(7, 10),
        }
      return { stage, form: 'fixed', ctx: 'people', n: rng.int(5, 9) }
    case 3: {
      const ctx = rng.pick(['podium', 'offices', 'places'] as const)
      const k = ctx === 'podium' ? 3 : ctx === 'offices' ? rng.int(2, 3) : rng.int(2, 4)
      return { stage, form: 'ordered', ctx, n: rng.int(Math.max(5, k + 2), 20), k }
    }
    case 4:
      if (rng.chance(0.55))
        return { stage, form: 'quotient', ctx: 'bare', n: rng.int(7, 15), k: rng.int(2, 3) }
      return { stage, form: 'quotient2', ctx: 'bare', n: rng.int(6, 15), k: rng.int(2, 3) }
    case 5:
      if (rng.chance(0.65)) return { stage, form: 'word', ctx: 'bare', n: 0, word: randomWord(rng) }
      return { stage, form: 'round', ctx: 'people', n: rng.int(4, 8) }
  }
}

export function permCount(d: PermData): number {
  const k = d.k ?? 1
  switch (d.form) {
    case 'row':
      return fact(d.n)
    case 'fixed':
      return fact(d.n - 1)
    case 'ordered':
    case 'quotient':
      return falling(d.n, k)
    case 'quotient2':
      return falling(d.n, k) / fact(k)
    case 'word':
      return wordCount(d.word ?? 'AB')
    case 'round':
      return fact(d.n - 1)
  }
}

function fits(d: PermData, level: PermLevel): string[] {
  const problems: string[] = []
  if (d.stage !== level.stage) problems.push(`stage ${level.stage}`)
  const k = d.k ?? 0
  switch (level.stage) {
    case 1:
      if (d.form !== 'row' || d.n < 3 || d.n > 6) problems.push('n! with n ≤ 6')
      break
    case 2:
      if (!(d.form === 'row' && d.n >= 7 && d.n <= 10) && !(d.form === 'fixed' && d.n <= 9))
        problems.push('n! up to 10! or a fixed place')
      break
    case 3:
      if (d.form !== 'ordered' || d.n > 20 || k < 2 || k > 4 || d.n < k + 2)
        problems.push('k ≤ 4 of n ≤ 20 in order')
      break
    case 4:
      if (!['quotient', 'quotient2'].includes(d.form) || d.n > 15 || k < 2 || k > 3)
        problems.push('cancelling with n ≤ 15')
      break
    case 5: {
      if (d.form === 'word') {
        const w = d.word ?? ''
        const reps = multiplicities(w).filter((m) => m > 1).length
        if (w.length < 4 || w.length > 8 || reps < 1 || reps > 3)
          problems.push('length 4–8, one to three repeated letters')
      } else if (d.form !== 'round' || d.n < 4 || d.n > 8) problems.push('round table, 4–8')
      break
    }
  }
  return problems
}

function permBugs(d: PermData) {
  const k = d.k ?? 1
  const right = numberValue(permCount(d))
  switch (d.form) {
    case 'row':
      return distinctBugs(right, [
        { tag: PERM_TAG.withRepetition, answer: numberValue(d.n ** d.n) },
      ])
    case 'fixed':
      return distinctBugs(right, [
        { tag: PRODUCT_TAG.restrictionIgnored, answer: numberValue(fact(d.n)) },
      ])
    case 'ordered':
      return distinctBugs(right, [
        { tag: PERM_TAG.nTimesK, answer: numberValue(d.n * k) },
        { tag: PERM_TAG.withRepetition, answer: numberValue(d.n ** k) },
      ])
    case 'quotient':
      return distinctBugs(right, [
        { tag: PERM_TAG.factorialSubtract, answer: numberValue(fact(k)) },
      ])
    case 'quotient2':
      return distinctBugs(right, [{ tag: BINOMIAL_ORDERED, answer: numberValue(falling(d.n, k)) }])
    case 'word':
      return distinctBugs(right, [
        { tag: PERM_TAG.duplicatesIgnored, answer: numberValue(fact((d.word ?? '').length)) },
      ])
    case 'round':
      return distinctBugs(right, [
        { tag: PERM_TAG.duplicatesIgnored, answer: numberValue(fact(d.n)) },
      ])
  }
}

/** n!/m! or n!/(m! · j!) as rich math with a spoken form. */
function quotientSaid(d: PermData, t: Toolkit): Said {
  const k = d.k ?? 1
  const m = d.n - k
  if (d.form === 'quotient')
    return mathSaid(
      `\\frac{${factTex(d.n)}}{${factTex(m)}}`,
      t.say('comb.read.fact-quotient', { n: d.n, m }),
    )
  return mathSaid(
    `\\frac{${factTex(d.n)}}{${factTex(m)} \\cdot ${factTex(k)}}`,
    t.say('comb.read.fact-quotient2', { n: d.n, m, j: k }),
  )
}

/** n! written out: 5 · 4 · 3 · 2 · 1. */
const factorialOut = (n: number) => fallingTex(n, n)

function permPrompt(d: PermData, t: Toolkit): Said {
  switch (d.form) {
    case 'row':
      return t.say('comb.permutation.prompt.row', { ctx: d.ctx, n: d.n })
    case 'fixed':
      return t.say('comb.permutation.prompt.fixed', { n: d.n })
    case 'ordered':
      return t.say('comb.permutation.prompt.ordered', { ctx: d.ctx, n: d.n, k: d.k ?? 1 })
    case 'quotient':
    case 'quotient2':
      return t.say('comb.permutation.prompt.quotient', { expr: quotientSaid(d, t) })
    case 'word':
      return t.say('comb.permutation.prompt.word', { word: wordSaid(d.word ?? '') })
    case 'round':
      return t.say('comb.permutation.prompt.round', { n: d.n })
  }
}

function permExplain(d: PermData, t: Toolkit): Step[] {
  const k = d.k ?? 1
  const total = permCount(d)
  switch (d.form) {
    case 'row':
      return [
        t.say('comb.permutation.step.row', { n: d.n, next: d.n - 1 }),
        {
          ...t.say('comb.permutation.step.factorial', { f: factSaid(t, d.n) }),
          math: `${factTex(d.n)} = ${factorialOut(d.n)} = ${numTex(t, total)}`,
        },
      ]
    case 'fixed':
      return [
        t.say('comb.permutation.step.fixed', { rest: d.n - 1 }),
        {
          ...t.say('comb.permutation.step.factorial', { f: factSaid(t, d.n - 1) }),
          math: `${factTex(d.n - 1)} = ${factorialOut(d.n - 1)} = ${numTex(t, total)}`,
        },
      ]
    case 'ordered':
      return [
        t.say('comb.permutation.step.slots', { n: d.n, next: d.n - 1, k }),
        {
          ...t.say('comb.permutation.step.multiply'),
          math: `${fallingTex(d.n, k)} = ${numTex(t, total)}`,
        },
      ]
    case 'quotient': {
      const m = d.n - k
      return [
        t.say('comb.permutation.step.cancel', { f: factSaid(t, m) }),
        {
          ...t.say('comb.permutation.step.cancelled'),
          math: `\\frac{${factTex(d.n)}}{${factTex(m)}} = \\frac{${fallingTex(d.n, k)} \\cdot ${factTex(m)}}{${factTex(m)}} = ${fallingTex(d.n, k)} = ${numTex(t, total)}`,
        },
      ]
    }
    case 'quotient2': {
      const m = d.n - k
      return [
        t.say('comb.permutation.step.cancel', { f: factSaid(t, m) }),
        {
          ...t.say('comb.permutation.step.cancelled'),
          math: `\\frac{${factTex(d.n)}}{${factTex(m)} \\cdot ${factTex(k)}} = \\frac{${fallingTex(d.n, k)}}{${factorialOut(k)}} = \\frac{${numTex(t, falling(d.n, k))}}{${numTex(t, fact(k))}} = ${numTex(t, total)}`,
        },
        t.say('comb.permutation.step.is-binomial', {
          b: mathSaid(binomTex(d.n, k), t.say('comb.read.binom', { n: d.n, k })),
          total,
        }),
      ]
    }
    case 'word': {
      const w = d.word ?? ''
      const reps = multiplicities(w).filter((m) => m > 1)
      return [
        t.say('comb.permutation.step.word-all', { len: w.length, f: factSaid(t, w.length) }),
        t.say('comb.permutation.step.word-same', { kinds: reps.length }),
        {
          ...t.say('comb.permutation.step.divide'),
          math: `${wordQuotientTex(w)} = \\frac{${numTex(t, fact(w.length))}}{${numTex(
            t,
            reps.reduce((a, m) => a * fact(m), 1),
          )}} = ${numTex(t, total)}`,
        },
      ]
    }
    case 'round':
      return [
        t.say('comb.permutation.step.round', { n: d.n, rest: d.n - 1 }),
        {
          ...t.say('comb.permutation.step.factorial', { f: factSaid(t, d.n - 1) }),
          math: `${factTex(d.n - 1)} = ${factorialOut(d.n - 1)} = ${numTex(t, total)}`,
        },
      ]
  }
}

function permHints(d: PermData, t: Toolkit): Said[] {
  const k = d.k ?? 1
  switch (d.form) {
    case 'row':
    case 'fixed':
    case 'ordered':
      return [
        t.say('comb.permutation.hint.slots', { k: d.form === 'ordered' ? k : 0 }),
        t.say('comb.permutation.hint.first', { n: d.form === 'fixed' ? d.n - 1 : d.n }),
      ]
    case 'quotient':
    case 'quotient2':
      return [
        t.say('comb.permutation.hint.write-out'),
        t.say('comb.permutation.hint.cancel', { f: factSaid(t, d.n - k) }),
      ]
    case 'word':
      return [
        t.say('comb.permutation.hint.word', { f: factSaid(t, (d.word ?? '').length) }),
        t.say('comb.permutation.hint.word-divide'),
      ]
    case 'round':
      return [t.say('comb.permutation.hint.round'), t.say('comb.permutation.hint.round-fix')]
  }
}

export function permFeedback(tag: string, d: PermData, t: Toolkit): Said | undefined {
  const k = d.k ?? 1
  switch (tag) {
    case PERM_TAG.nTimesK:
      return t.say('comb.permutation.feedback.n-times-k', { n: d.n, next: d.n - 1 })
    case PERM_TAG.withRepetition:
      return t.say('comb.permutation.feedback.with-repetition', { n: d.n, next: d.n - 1 })
    case PERM_TAG.factorialSubtract:
      return t.say('comb.permutation.feedback.factorial-subtract', {
        expr: quotientSaid(d, t),
        product: E.mul(...Array.from({ length: k }, (_, i) => E.num(d.n - i))),
      })
    case PERM_TAG.duplicatesIgnored:
      return t.say('comb.permutation.feedback.duplicates-ignored', { form: d.form })
    case PRODUCT_TAG.restrictionIgnored:
      return t.say('comb.permutation.feedback.fixed-ignored')
    case BINOMIAL_ORDERED:
      return t.say('comb.permutation.feedback.forgot-j', { f: factSaid(t, k) })
    default:
      return undefined
  }
}

export const permutationGenerator = defineGenerator({
  id: 'comb.permutation.basic',
  skill: 'comb.permutation',
  levels: LEVELS,
  generate(level, rng): PermData {
    return bodyOf(level.stage, rng)
  },
  check: (d, level) => fits(d, level),
  answer: (d) => ({ kind: 'number', value: rat(permCount(d)) }),
  bugs: permBugs,
  render: (d, t) => ({ ...permPrompt(d, t), input: { kind: 'number' } }),
  explain: permExplain,
  hints: permHints,
  feedback: permFeedback,
})
