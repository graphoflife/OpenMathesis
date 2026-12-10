/**
 * Percentage change (`pct.change`, theory.md section 8 C): L1 the new value in two steps; L2 with
 * the factor; L3 the change as a rate; L4 back to the original value; L5 two changes in a row
 * (extended).
 */
import { E, R, rat, toRappen, type Rational, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  moneyInput,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  barScene,
  BENCH,
  divEq,
  eq,
  isMoney,
  MONEY_BASES,
  mulEq,
  n,
  type Num,
  of,
  partSteps,
  pct,
  places,
  q,
  rateSteps,
  roundTo,
  say,
} from './common.ts'

type ChangeStage = 'two-steps' | 'factor' | 'rate' | 'back' | 'twice'

interface ChangeLevel extends LevelDef {
  readonly stage: ChangeStage
}

type Dir = 'up' | 'down'
type Ctx = 'sale' | 'raise' | 'vat'

/**
 * - new: G changed by p % (sale: down; raise: pocket money up; vat: up by a VAT rate given as an example).
 * - factor: the factor for "up or down by p %".
 * - rate: the change from G to N in percent.
 * - back: the old value G from the new value after a discount (sale) or VAT (vat).
 * - twice: two changes in a row (extended).
 */
export type PctChangeData =
  | { readonly form: 'new'; readonly G: Rational; readonly p: Rational; readonly ctx: Ctx }
  | { readonly form: 'factor'; readonly p: number; readonly dir: Dir }
  | { readonly form: 'rate'; readonly G: number; readonly p: number; readonly dir: Dir }
  | {
      readonly form: 'back'
      readonly G: Rational
      readonly p: Rational
      readonly ctx: 'sale' | 'vat'
    }
  | {
      readonly form: 'twice'
      readonly G: number
      readonly p1: number
      readonly dir1: Dir
      readonly p2: number
      readonly dir2: Dir
    }

const CHANGE_LEVELS: readonly ChangeLevel[] = [
  {
    b: -0.9,
    stage: 'two-steps',
    names: localized(
      'Neuer Wert in zwei Schritten',
      'Nouvelle valeur en deux étapes',
      'Nuovo valore in due passi',
      'New value in two steps',
      'Nova valur en dus pass',
    ),
  },
  {
    b: -0.2,
    stage: 'factor',
    names: localized(
      'Mit dem Faktor',
      'Avec le facteur',
      'Con il fattore',
      'With the factor',
      'Cun il factur',
    ),
  },
  {
    b: 0.4,
    stage: 'rate',
    names: localized(
      'Änderung in Prozent',
      'Variation en pourcentage',
      'Variazione percentuale',
      'Percentage change',
      'Midada en procents',
    ),
  },
  {
    b: 1,
    stage: 'back',
    names: localized(
      'Zurück zum Grundwert',
      'Retour à la valeur de départ',
      'Ritorno al valore di base',
      'Back to the original value',
      'Enavos a la valur da basa',
    ),
  },
  {
    b: 1.6,
    stage: 'twice',
    extended: true,
    names: localized(
      'Zwei Änderungen nacheinander',
      'Deux variations successives',
      'Due variazioni di seguito',
      'Two changes in a row',
      'Duas midadas ina suenter l’autra',
    ),
  },
]

/** The example VAT rate (section 1: the normal Swiss rate on 2026-12-04; an example, not a fact). */
export const VAT = rat(81, 10)
/** Net prices whose price with VAT is a whole number of 5 Rappen. */
const VAT_BASES = [50, 100, 150, 200, 250, 300, 400, 500]

const dirOf = (ctx: Ctx): Dir => (ctx === 'sale' ? 'down' : 'up')
const factorOf = (p: Num, dir: Dir): Rational =>
  dir === 'up' ? R.add(rat(1), R.div(q(p), rat(100))) : R.sub(rat(1), R.div(q(p), rat(100)))
const changed = (G: Num, p: Num, dir: Dir): Rational => R.mul(q(G), factorOf(p, dir))

function changeAnswer(d: PctChangeData): Rational {
  switch (d.form) {
    case 'new':
      return changed(d.G, d.p, dirOf(d.ctx))
    case 'factor':
      return factorOf(d.p, d.dir)
    case 'rate':
      return rat(d.p)
    case 'back':
      return d.G
    case 'twice':
      return changed(changed(d.G, d.p1, d.dir1), d.p2, d.dir2)
  }
}

const newValue = (d: Extract<PctChangeData, { form: 'back' }>): Rational =>
  changed(d.G, d.p, d.ctx === 'sale' ? 'down' : 'up')
const rateN = (d: Extract<PctChangeData, { form: 'rate' }>): Rational => changed(d.G, d.p, d.dir)

function changeProblems(d: PctChangeData, level: ChangeLevel): string[] {
  const out: string[] = []
  const stage: Readonly<Record<PctChangeData['form'], readonly ChangeStage[]>> = {
    new: ['two-steps', 'factor'],
    factor: ['factor'],
    rate: ['rate'],
    back: ['back'],
    twice: ['twice'],
  }
  if (!stage[d.form].includes(level.stage)) out.push(`${d.form} not at stage ${level.stage}`)
  switch (d.form) {
    case 'new': {
      const N = changeAnswer(d)
      if (!isMoney(N) || !isMoney(d.G)) out.push('new: money amounts')
      const pn = R.toNumber(d.p)
      if (level.stage === 'two-steps' && (!BENCH[pn] || !R.isInteger(N) || d.ctx === 'vat')) {
        out.push('two steps: benchmark rates, whole results')
      }
      if (d.ctx === 'vat' && !R.eq(d.p, VAT)) out.push('vat: the example rate')
      if (d.ctx === 'sale' && pn >= 100) out.push('sale below 100 %')
      break
    }
    case 'factor':
      if (d.p <= 0 || d.p >= 100 || d.p % 5 !== 0) out.push('factor: rates 5 to 95')
      break
    case 'rate': {
      const N = rateN(d)
      if (!R.isInteger(N) || d.p % 5 !== 0 || d.p > 60)
        out.push('rate: whole values, rates of 5 to 60')
      break
    }
    case 'back': {
      const N = newValue(d)
      if (!isMoney(N) || !isMoney(d.G)) out.push('back: money amounts')
      if (d.ctx === 'sale' && !R.isInteger(N)) out.push('back: whole price after the discount')
      break
    }
    case 'twice': {
      const A = changed(d.G, d.p1, d.dir1)
      const N = changeAnswer(d)
      if (!R.isInteger(A) || !isMoney(N)) out.push('twice: whole first value, money result')
      if (d.dir1 === d.dir2) out.push('twice: one increase and one decrease')
      break
    }
  }
  return out
}

function changeCandidate(level: ChangeLevel, rng: Rng): PctChangeData {
  switch (level.stage) {
    case 'two-steps':
      return {
        form: 'new',
        G: rat(rng.pick([20, 40, 60, 80, 120, 160, 200, 240, 300, 400])),
        p: rat(rng.pick([50, 25, 20, 10])),
        ctx: rng.chance(0.6) ? 'sale' : 'raise',
      }
    case 'factor': {
      const k = rng.weighted([
        ['factor', 0.35],
        ['vat', 0.2],
        ['new', 0.45],
      ] as const)
      if (k === 'factor') {
        return {
          form: 'factor',
          p: rng.pick([5, 15, 20, 25, 30, 35, 40, 60, 75]),
          dir: rng.chance(0.5) ? 'up' : 'down',
        }
      }
      if (k === 'vat') return { form: 'new', G: rat(rng.pick(VAT_BASES)), p: VAT, ctx: 'vat' }
      return {
        form: 'new',
        G: rat(rng.pick(MONEY_BASES)),
        p: rat(rng.pick([15, 30, 35, 40, 45, 60, 70, 75])),
        ctx: rng.chance(0.6) ? 'sale' : 'raise',
      }
    }
    case 'rate':
      return {
        form: 'rate',
        G: rng.pick([20, 40, 60, 80, 120, 160, 200, 240, 400, 500]),
        p: rng.pick([5, 10, 15, 20, 25, 30, 40, 50, 60]),
        dir: rng.chance(0.5) ? 'up' : 'down',
      }
    case 'back':
      if (rng.chance(0.35)) {
        return { form: 'back', G: rat(rng.pick(VAT_BASES)), p: VAT, ctx: 'vat' }
      }
      return {
        form: 'back',
        G: rat(rng.pick([40, 50, 60, 80, 100, 120, 150, 160, 200, 240, 250, 300, 400, 500])),
        p: rat(rng.pick([10, 20, 25, 30, 40, 50])),
        ctx: 'sale',
      }
    case 'twice': {
      // One increase and one decrease, often by the same rate: +10 % then −10 % is not 0 %.
      const p1 = rng.pick([10, 20, 25, 50])
      const up = rng.chance(0.6)
      return {
        form: 'twice',
        G: rng.pick([40, 80, 100, 200, 400, 800]),
        p1,
        dir1: up ? 'up' : 'down',
        p2: rng.chance(0.5) ? p1 : rng.pick([10, 20, 25, 50]),
        dir2: up ? 'down' : 'up',
      }
    }
  }
}

const CHANGE_FALLBACK: Readonly<Record<ChangeStage, PctChangeData>> = {
  'two-steps': { form: 'new', G: rat(80), p: rat(25), ctx: 'sale' },
  factor: { form: 'factor', p: 15, dir: 'up' },
  rate: { form: 'rate', G: 80, p: 25, dir: 'up' },
  back: { form: 'back', G: rat(100), p: rat(20), ctx: 'sale' },
  twice: { form: 'twice', G: 200, p1: 10, dir1: 'up', p2: 10, dir2: 'down' },
}

function renderChange(d: PctChangeData, t: Toolkit): Prompt {
  switch (d.form) {
    case 'new':
      return {
        ...say(t, `pct.change.prompt.${d.ctx}`, { G: t.money(toRappen(d.G)), p: pct(t, d.p) }),
        input: moneyInput(t),
      }
    case 'factor':
      return {
        ...say(t, `pct.change.prompt.factor-${d.dir}`, { p: pct(t, d.p) }),
        input: { kind: 'number', keypad: 'decimal' },
      }
    case 'rate':
      return {
        ...say(t, `pct.change.prompt.rate-${d.dir}`, {
          G: t.money(toRappen(d.G)),
          N: t.money(toRappen(rateN(d))),
        }),
        input: { kind: 'number', keypad: 'decimal', after: '%' },
      }
    case 'back':
      return {
        ...say(t, `pct.change.prompt.back-${d.ctx}`, {
          N: t.money(toRappen(newValue(d))),
          p: pct(t, d.p),
        }),
        input: moneyInput(t),
      }
    case 'twice':
      return {
        ...say(t, 'pct.change.prompt.twice', {
          G: t.money(toRappen(d.G)),
          c1: say(t, `pct.change.word.${d.dir1}`, { p: pct(t, d.p1) }),
          c2: say(t, `pct.change.word.${d.dir2}`, { p: pct(t, d.p2) }),
        }),
        input: moneyInput(t),
      }
  }
}

/** "You pay 75 %, so times 0.75." */
function factorStep(t: Toolkit, p: Num, dir: Dir): Step {
  const share = dir === 'up' ? R.add(rat(100), q(p)) : R.sub(rat(100), q(p))
  return say(t, 'pct.change.step.factor', {
    dir,
    p: pct(t, p),
    share: pct(t, share),
    f: factorOf(p, dir),
  })
}

function explainChange(d: PctChangeData, t: Toolkit): Step[] {
  switch (d.form) {
    case 'new': {
      const dir = dirOf(d.ctx)
      const N = changeAnswer(d)
      const P = of(d.G, d.p)
      if (R.isInteger(d.p) && BENCH[R.toNumber(d.p)] && d.ctx !== 'vat') {
        return [
          ...partSteps(t, d.G, d.p, true),
          {
            ...say(t, 'pct.change.step.new', {
              dir,
              calc: eq(dir === 'up' ? E.add(n(d.G), n(P)) : E.sub(n(d.G), n(P)), n(N)),
            }),
            scene: barScene(
              t,
              [
                { p: dir === 'up' ? 100 : R.sub(rat(100), d.p), top: dir === 'up' ? d.G : N },
                { p: dir === 'up' ? R.add(rat(100), d.p) : 100, top: dir === 'up' ? N : d.G },
              ],
              true,
              dir === 'up' ? 100 : R.sub(rat(100), d.p),
            ),
          },
          say(t, 'pct.change.step.result', { N: t.money(toRappen(N)) }),
        ]
      }
      return [
        factorStep(t, d.p, dir),
        say(t, 'pct.change.step.times', { calc: mulEq(d.G, factorOf(d.p, dir)) }),
        say(t, 'pct.change.step.result', { N: t.money(toRappen(N)) }),
      ]
    }
    case 'factor':
      return [
        factorStep(t, d.p, d.dir),
        say(t, 'pct.change.step.factor-result', { f: factorOf(d.p, d.dir) }),
      ]
    case 'rate': {
      const N = rateN(d)
      const diff = R.abs(R.sub(N, rat(d.G)))
      return [
        say(t, 'pct.change.step.diff', {
          calc: eq(d.dir === 'up' ? E.sub(n(N), n(d.G)) : E.sub(n(d.G), n(N)), n(diff)),
        }),
        say(t, 'pct.change.step.of-old', { d: t.money(toRappen(diff)), G: t.money(toRappen(d.G)) }),
        ...rateSteps(t, R.toNumber(diff), d.G),
        say(t, 'pct.change.step.rate-result', { dir: d.dir, p: pct(t, d.p) }),
      ]
    }
    case 'back': {
      const N = newValue(d)
      const dir: Dir = d.ctx === 'sale' ? 'down' : 'up'
      const share = dir === 'up' ? R.add(rat(100), d.p) : R.sub(rat(100), d.p)
      const first = say(t, 'pct.change.step.back-share', {
        N: t.money(toRappen(N)),
        share: pct(t, share),
        p: pct(t, d.p),
        dir,
      })
      // With VAT the factor is quicker (theory.md section 8 C); after a discount, the rule of three.
      const middle =
        d.ctx === 'vat'
          ? [
              say(t, 'pct.change.step.back-factor', {
                f: factorOf(d.p, dir),
                calc: divEq(N, factorOf(d.p, dir)),
              }),
            ]
          : [
              {
                ...say(t, 'pct.change.step.back-one', { calc: divEq(N, share) }),
                scene: barScene(
                  t,
                  [
                    { p: share, top: N },
                    { p: 100, top: '?' },
                  ],
                  true,
                  share,
                ),
              },
              say(t, 'pct.change.step.back-hundred', { calc: mulEq(100, R.div(N, share)) }),
            ]
      return [
        first,
        ...middle,
        say(t, 'pct.change.step.back-result', { ctx: d.ctx, G: t.money(toRappen(d.G)) }),
      ]
    }
    case 'twice': {
      const A = changed(d.G, d.p1, d.dir1)
      const N = changeAnswer(d)
      return [
        say(t, 'pct.change.step.first', { calc: mulEq(d.G, factorOf(d.p1, d.dir1)) }),
        say(t, 'pct.change.step.second', {
          A: t.money(toRappen(A)),
          calc: mulEq(A, factorOf(d.p2, d.dir2)),
        }),
        say(t, 'pct.change.step.result', { N: t.money(toRappen(N)) }),
      ]
    }
  }
}

function changeBugs(d: PctChangeData): BugDef[] {
  const r = changeAnswer(d)
  switch (d.form) {
    case 'new': {
      const dir = dirOf(d.ctx)
      return distinctBugs(numberValue(r), [
        { tag: 'pct.change.only-change', answer: numberValue(of(d.G, d.p)) },
        // A negative price is no answer anyone gives: no bug for 50 % off Fr. 40.–.
        dir === 'up' || R.compare(d.G, d.p) > 0
          ? {
              tag: 'pct.change.pct-as-francs',
              answer: numberValue(dir === 'up' ? R.add(d.G, d.p) : R.sub(d.G, d.p)),
            }
          : undefined,
      ])
    }
    case 'rate': {
      const N = rateN(d)
      const diff = R.abs(R.sub(N, rat(d.G)))
      const wrong = R.mul(R.div(diff, N), rat(100))
      return distinctBugs(numberValue(r), [
        {
          tag: 'pct.change.rate-of-new',
          answer: numberValue(places(wrong) <= 2 ? wrong : roundTo(wrong, 1)),
        },
      ])
    }
    case 'back': {
      const N = newValue(d)
      return distinctBugs(numberValue(r), [
        {
          tag: 'pct.change.reverse-on-new',
          answer: numberValue(roundTo(changed(N, d.p, d.ctx === 'sale' ? 'up' : 'down'), 2)),
        },
      ])
    }
    default:
      return []
  }
}

function hintsChange(d: PctChangeData, t: Toolkit): Said[] {
  switch (d.form) {
    case 'new': {
      const dir = dirOf(d.ctx)
      const share = dir === 'up' ? R.add(rat(100), d.p) : R.sub(rat(100), d.p)
      return [
        say(t, 'pct.change.hint.two-steps'),
        say(t, 'pct.change.hint.share', { share: pct(t, share) }),
      ]
    }
    case 'factor': {
      const share = d.dir === 'up' ? 100 + d.p : 100 - d.p
      return [
        say(t, 'pct.change.hint.hundred'),
        say(t, 'pct.change.hint.share', { share: pct(t, share) }),
      ]
    }
    case 'rate': {
      const diff = R.abs(R.sub(rateN(d), rat(d.G)))
      return [
        say(t, 'pct.change.hint.old', { G: t.money(toRappen(d.G)) }),
        say(t, 'pct.change.hint.diff', { d: t.money(toRappen(diff)), G: t.money(toRappen(d.G)) }),
      ]
    }
    case 'back': {
      const share = d.ctx === 'sale' ? R.sub(rat(100), d.p) : R.add(rat(100), d.p)
      return [
        say(t, 'pct.change.hint.back', { N: t.money(toRappen(newValue(d))), share: pct(t, share) }),
        say(t, 'pct.change.hint.back-one', { calc: E.divide(n(newValue(d)), n(share)) }),
      ]
    }
    case 'twice':
      return [
        say(t, 'pct.change.hint.second'),
        say(t, 'pct.change.hint.first', { A: t.money(toRappen(changed(d.G, d.p1, d.dir1))) }),
      ]
  }
}

function feedbackChange(tag: string, d: PctChangeData, t: Toolkit): Said | undefined {
  switch (tag) {
    case 'pct.change.only-change':
      return d.form === 'new'
        ? say(t, 'pct.change.feedback.only-change', { dir: dirOf(d.ctx) })
        : undefined
    case 'pct.change.pct-as-francs':
      return d.form === 'new'
        ? say(t, 'pct.change.feedback.pct-as-francs', {
            p: pct(t, d.p),
            francs: t.money(toRappen(d.p)),
            G: t.money(toRappen(d.G)),
          })
        : undefined
    case 'pct.change.rate-of-new':
      return d.form === 'rate'
        ? say(t, 'pct.change.feedback.rate-of-new', {
            N: t.money(toRappen(rateN(d))),
            G: t.money(toRappen(d.G)),
          })
        : undefined
    case 'pct.change.reverse-on-new': {
      if (d.form !== 'back') return undefined
      const share = d.ctx === 'sale' ? R.sub(rat(100), d.p) : R.add(rat(100), d.p)
      return say(t, 'pct.change.feedback.reverse-on-new', {
        p: pct(t, d.p),
        N: t.money(toRappen(newValue(d))),
        share: pct(t, share),
      })
    }
  }
  return undefined
}

export const pctChangeGenerator = defineGenerator({
  id: 'pct.change.basic',
  skill: 'pct.change',
  levels: CHANGE_LEVELS,
  candidate: changeCandidate,
  fallback: (level) => CHANGE_FALLBACK[level.stage],
  check: changeProblems,
  answer: (d) => ({ kind: 'number', value: changeAnswer(d) }),
  bugs: changeBugs,
  render: renderChange,
  explain: explainChange,
  hints: hintsChange,
  feedback: feedbackChange,
})
