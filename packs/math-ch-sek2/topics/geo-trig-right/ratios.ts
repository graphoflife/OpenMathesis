/**
 * Ratios in the right triangle (`trig.ratios`): which side is the Gegen-/Ankathete/Hypotenuse (α
 * and β); sin, cos, tan as a fraction from a triple; turned triangles with other letters and "x/h
 * is … of α"; exact values at 30°, 45°, 60°; cos and tan from a given sin (or sin and tan from
 * cos).
 */
import { E, rat, type AnswerValue, type Rational } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  type FigureScene,
  type LevelDef,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  asSaid,
  chain,
  degSaid,
  type Fn,
  GREEK_SYMBOL,
  greekSaid,
  type M,
  mDeg,
  mExpr,
  mFn,
  mFrac,
  mGreek,
  mNum,
  mVar,
  partner,
  rightTriangle,
  varSaid,
} from './trig.ts'
import {
  ALL_ORIENTS,
  byRole,
  definitionM,
  DENOMINATOR,
  EXACT,
  exactExpr,
  exactValue,
  K,
  makeTri,
  MEDIUM,
  nameOf,
  nameStep,
  NUMERATOR,
  PRIMITIVE,
  type Role,
  roleSaid,
  SMALL,
  specialTriangle,
  STANDARD_NAMES,
  type Tri,
  triFigure,
  type Triple,
  triProblems,
  WHICH_PAIRS,
} from './common.ts'

export type RatiosData =
  | { readonly form: 'name'; readonly tri: Tri; readonly t: Triple; readonly side: Role }
  | { readonly form: 'ratio'; readonly tri: Tri; readonly t: Triple; readonly fn: Fn }
  | {
      readonly form: 'which'
      readonly tri: Tri
      readonly t: Triple
      readonly num: Role
      readonly den: Role
    }
  | { readonly form: 'exact'; readonly fn: Fn; readonly deg: 30 | 45 | 60 }
  | {
      readonly form: 'identity'
      readonly given: 'sin' | 'cos'
      readonly ask: Fn
      /** Gegenkathete, Ankathete, Hypotenuse: a primitive triple. */
      readonly t: Triple
    }

type RatiosForm = RatiosData['form']

interface RatiosLevel extends LevelDef {
  readonly forms: readonly RatiosForm[]
  readonly pool: readonly Triple[]
  readonly letters: 'standard' | 'any'
  readonly orients: readonly number[]
}

const RATIOS_LEVELS: readonly RatiosLevel[] = [
  {
    b: -1.2,
    forms: ['name'],
    pool: SMALL,
    letters: 'standard',
    orients: ALL_ORIENTS,
    names: localized(
      'Gegenkathete, Ankathete, Hypotenuse',
      'Cathète opposée, cathète adjacente, hypoténuse',
      'Cateto opposto, cateto adiacente, ipotenusa',
      'Opposite, adjacent, hypotenuse',
      'Catheta opposta, catheta adiacenta, ipotenusa',
    ),
  },
  {
    b: -0.6,
    forms: ['ratio'],
    pool: SMALL,
    letters: 'standard',
    orients: [0, 1, 2, 3],
    names: localized(
      'Sinus, Kosinus, Tangens als Bruch',
      'Sinus, cosinus, tangente en fraction',
      'Seno, coseno, tangente come frazione',
      'Sine, cosine, tangent as a fraction',
      'Sinus, cosinus, tangens sco fracziun',
    ),
  },
  {
    b: 0,
    forms: ['ratio', 'which', 'name'],
    pool: MEDIUM,
    letters: 'any',
    orients: ALL_ORIENTS,
    names: localized(
      'Gedrehte Dreiecke, andere Buchstaben',
      'Triangles tournés, autres lettres',
      'Triangoli ruotati, altre lettere',
      'Turned triangles, other letters',
      'Triangels girads, autras letras',
    ),
  },
  {
    b: 0.6,
    forms: ['exact'],
    pool: [],
    letters: 'standard',
    orients: [0],
    names: localized(
      'Exakte Werte bei 30°, 45°, 60°',
      'Valeurs exactes à 30°, 45°, 60°',
      'Valori esatti a 30°, 45°, 60°',
      'Exact values at 30°, 45°, 60°',
      'Valurs exactas tar 30°, 45°, 60°',
    ),
  },
  {
    b: 1.2,
    forms: ['identity'],
    pool: PRIMITIVE,
    letters: 'standard',
    orients: [0],
    names: localized(
      'Aus sin α die anderen Werte',
      'Les autres valeurs à partir de sin α',
      'Gli altri valori da sin α',
      'The other values from sin α',
      'Las autras valurs da sin α',
    ),
  },
]

/** Choice index of "x / y is … of α": sin, cos, tan, none. */
function whichIndex(num: Role, den: Role): number {
  if (num === 'opp' && den === 'hyp') return 0
  if (num === 'adj' && den === 'hyp') return 1
  if (num === 'opp' && den === 'adj') return 2
  return 3
}

const roleLength = (tr: Triple, role: Role) =>
  role === 'opp' ? tr[0] : role === 'adj' ? tr[1] : tr[2]
const ratioOf = (tr: Triple, fn: Fn) =>
  rat(roleLength(tr, NUMERATOR[fn]), roleLength(tr, DENOMINATOR[fn]))

/** Choice options of a name item: the three letters in alphabetical order. */
const letterOptions = (tri: Tri) => [...tri.names].sort()
const nameIndex = (tri: Tri, role: Role) => letterOptions(tri).indexOf(nameOf(tri, role))

function ratiosFigure(t: Toolkit, d: { tri: Tri; t: Triple }, values: boolean): FigureScene {
  const [o, a, h] = d.t
  const lengths = byRole(d.tri, o, a, h)
  const labels: Partial<Record<Role, string>> = values
    ? {
        opp: `${nameOf(d.tri, 'opp')} = ${t.num(o)}`,
        adj: `${nameOf(d.tri, 'adj')} = ${t.num(a)}`,
        hyp: `${nameOf(d.tri, 'hyp')} = ${t.num(h)}`,
      }
    : {}
  const standard = d.tri.names.join() === STANDARD_NAMES.join()
  return triFigure(d.tri, lengths, labels, GREEK_SYMBOL[d.tri.angle], {
    other: standard ? GREEK_SYMBOL[d.tri.at === 'A' ? 'beta' : 'alpha'] : null,
  })
}

const exactLhs = (t: Toolkit, fn: Fn, deg: number) => mFn(t, fn, mDeg(t, deg))

export const ratiosGenerator = defineGenerator({
  id: 'trig.ratios.basic',
  skill: 'trig.ratios',
  levels: RATIOS_LEVELS,
  generate(level, rng): RatiosData {
    const form = rng.pick(level.forms)
    if (form === 'exact') {
      return {
        form,
        fn: rng.pick(['sin', 'cos', 'tan'] as const),
        deg: rng.pick([30, 45, 60] as const),
      }
    }
    const base = rng.pick(level.pool)
    const tr: Triple = rng.chance(0.5) ? base : [base[1], base[0], base[2]]
    if (form === 'identity') {
      const given = rng.pick(['sin', 'cos'] as const)
      return { form, given, ask: rng.pick([partner(given), 'tan'] as const), t: tr }
    }
    const tri = makeTri(rng, level.letters, level.orients, true)
    if (form === 'name')
      return { form, tri, t: tr, side: rng.pick(['opp', 'adj', 'opp', 'adj', 'hyp'] as const) }
    if (form === 'ratio') return { form, tri, t: tr, fn: rng.pick(['sin', 'cos', 'tan'] as const) }
    const [num, den] = rng.pick(WHICH_PAIRS)
    return { form, tri, t: tr, num, den }
  },
  check(d, level) {
    const out: string[] = []
    if (!level.forms.includes(d.form)) out.push('item form not in the level')
    if (d.form === 'exact') return out
    const [o, a, h] = d.t
    if (o * o + a * a !== h * h) out.push('sides must form a right triangle')
    const inPool = level.pool.some(
      (p) => p[2] === h && [p[0], p[1]].sort().join() === [o, a].sort().join(),
    )
    if (!inPool) out.push('triple not in the level')
    if (d.form !== 'identity') out.push(...triProblems(d.tri, level.letters, level.orients))
    if (d.form === 'identity' && d.ask === d.given) out.push('asks for the given value')
    return out
  },
  answer(d) {
    switch (d.form) {
      case 'name':
        return { kind: 'choice', count: 3, correct: nameIndex(d.tri, d.side) }
      case 'which':
        return { kind: 'choice', count: 4, correct: whichIndex(d.num, d.den) }
      case 'ratio':
        return { kind: 'fraction', value: ratioOf(d.t, d.fn) }
      case 'identity':
        return { kind: 'fraction', value: ratioOf(d.t, d.ask) }
      case 'exact':
        return { kind: 'expression', value: exactExpr(EXACT[d.fn][d.deg]) }
    }
  },
  bugs(d) {
    const frac = (x: Rational): AnswerValue => ({ kind: 'fraction', value: x })
    switch (d.form) {
      case 'name':
        if (d.side === 'hyp') return []
        return [
          {
            tag: 'trig.ratios.sin-cos-swapped',
            answer: { kind: 'choice', index: nameIndex(d.tri, d.side === 'opp' ? 'adj' : 'opp') },
          },
        ]
      case 'which': {
        const correct = whichIndex(d.num, d.den)
        const pick = (tag: string, index: number) =>
          index === correct ? undefined : { tag, answer: { kind: 'choice', index } as AnswerValue }
        if (d.num === 'opp' && d.den === 'hyp') return [pick('trig.ratios.sin-cos-swapped', 1)!]
        if (d.num === 'adj' && d.den === 'hyp') return [pick('trig.ratios.sin-cos-swapped', 0)!]
        if (d.num === 'adj' && d.den === 'opp') return [pick('trig.ratios.tan-inverted', 2)!]
        if (d.num === 'hyp' && d.den === 'opp') return [pick('trig.ratios.hyp-in-numerator', 0)!]
        if (d.num === 'hyp' && d.den === 'adj') return [pick('trig.ratios.hyp-in-numerator', 1)!]
        return []
      }
      case 'ratio': {
        const [o, a, h] = d.t
        const correct = frac(ratioOf(d.t, d.fn))
        if (d.fn === 'tan')
          return distinctBugs(correct, [
            { tag: 'trig.ratios.tan-inverted', answer: frac(rat(a, o)) },
          ])
        return distinctBugs(correct, [
          {
            tag: 'trig.ratios.sin-cos-swapped',
            answer: frac(d.fn === 'sin' ? rat(a, h) : rat(o, h)),
          },
          {
            tag: 'trig.ratios.hyp-in-numerator',
            answer: frac(d.fn === 'sin' ? rat(h, o) : rat(h, a)),
          },
        ])
      }
      case 'identity': {
        const [o, a, h] = d.t
        const correct = frac(ratioOf(d.t, d.ask))
        const p = d.given === 'sin' ? o : a
        if (d.ask === 'tan') {
          return distinctBugs(correct, [
            { tag: 'trig.ratios.tan-inverted', answer: frac(rat(a, o)) },
          ])
        }
        return distinctBugs(correct, [
          { tag: 'trig.ratios.no-squares', answer: frac(rat(h - p, h)) },
          { tag: 'trig.ratios.sin-cos-swapped', answer: frac(rat(p, h)) },
        ])
      }
      case 'exact': {
        const correct = exactValue(EXACT[d.fn][d.deg])
        const comp = (90 - d.deg) as 30 | 45 | 60
        return distinctBugs(correct, [
          { tag: 'trig.ratios.exact-complement', answer: exactValue(EXACT[d.fn][comp]) },
        ])
      }
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'name':
        return {
          ...t.say(`${K}.ratios.prompt.name`, {
            role: roleSaid(t, d.side),
            angle: greekSaid(t, d.tri.angle),
          }),
          scenes: [ratiosFigure(t, d, false)],
          input: { kind: 'choice', options: letterOptions(d.tri).map((n) => t.math(E.v(n))) },
        }
      case 'which': {
        const ratio = asSaid(mFrac(t, mVar(t, nameOf(d.tri, d.num)), mVar(t, nameOf(d.tri, d.den))))
        const angle = mGreek(t, d.tri.angle)
        return {
          ...t.say(`${K}.ratios.prompt.which`, { ratio, angle: greekSaid(t, d.tri.angle) }),
          scenes: [ratiosFigure(t, d, false)],
          input: {
            kind: 'choice',
            options: [
              `$${mFn(t, 'sin', angle).latex}$`,
              `$${mFn(t, 'cos', angle).latex}$`,
              `$${mFn(t, 'tan', angle).latex}$`,
              t.msg(`${K}.ratios.none`),
            ],
          },
        }
      }
      case 'ratio':
        return {
          ...t.say(`${K}.ratios.prompt.ratio`, {
            fn: asSaid(mFn(t, d.fn, mGreek(t, d.tri.angle))),
          }),
          scenes: [ratiosFigure(t, d, true)],
          input: {
            kind: 'fraction',
            before: `$${mFn(t, d.fn, mGreek(t, d.tri.angle)).latex} =$`,
          },
        }
      case 'identity': {
        const [o, a, h] = d.t
        const p = d.given === 'sin' ? o : a
        const alpha = mGreek(t, 'alpha')
        return {
          ...t.say(`${K}.ratios.prompt.identity`, {
            given: chain(t, mFn(t, d.given, alpha), ['=', mFrac(t, mNum(t, p), mNum(t, h))]),
            ask: asSaid(mFn(t, d.ask, alpha)),
          }),
          input: { kind: 'fraction', before: `$${mFn(t, d.ask, alpha).latex} =$` },
        }
      }
      case 'exact':
        return {
          ...t.say(`${K}.ratios.prompt.exact`, { fn: asSaid(exactLhs(t, d.fn, d.deg)) }),
          input: {
            kind: 'expression',
            variables: [],
            before: `$${exactLhs(t, d.fn, d.deg).latex} =$`,
          },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'name':
        return [
          { ...nameStep(t, d.tri), scene: ratiosFigure(t, d, false) },
          t.say(`${K}.ratios.step.name-result`, {
            role: roleSaid(t, d.side),
            x: varSaid(t, nameOf(d.tri, d.side)),
          }),
        ]
      case 'which': {
        const idx = whichIndex(d.num, d.den)
        const ratio = asSaid(mFrac(t, mVar(t, nameOf(d.tri, d.num)), mVar(t, nameOf(d.tri, d.den))))
        return [
          { ...nameStep(t, d.tri), scene: ratiosFigure(t, d, false) },
          t.say(`${K}.ratios.step.which-roles`, {
            ratio,
            num: roleSaid(t, d.num),
            den: roleSaid(t, d.den),
          }),
          idx === 3
            ? t.say(`${K}.ratios.step.which-none`, { ratio })
            : t.say(`${K}.ratios.step.which-result`, {
                def: definitionM(t, d.tri, (['sin', 'cos', 'tan'] as const)[idx]!),
              }),
        ]
      }
      case 'ratio': {
        const [o, a, h] = d.t
        const lengths: Record<Role, number> = { opp: o, adj: a, hyp: h }
        const num = lengths[NUMERATOR[d.fn]]
        const den = lengths[DENOMINATOR[d.fn]]
        const value = rat(num, den)
        const lhs = mFn(t, d.fn, mGreek(t, d.tri.angle))
        const parts: (readonly ['=' | '≈', M])[] = [
          [
            '=',
            mFrac(
              t,
              mVar(t, nameOf(d.tri, NUMERATOR[d.fn])),
              mVar(t, nameOf(d.tri, DENOMINATOR[d.fn])),
            ),
          ],
          ['=', mFrac(t, mNum(t, num), mNum(t, den))],
        ]
        if (value.d !== den) parts.push(['=', mExpr(t, E.frac(E.num(value.n), E.num(value.d)))])
        return [
          { ...nameStep(t, d.tri), scene: ratiosFigure(t, d, true) },
          t.say(`${K}.ratios.step.ratio-rule`, {
            fn: t.say(`${K}.fn-name.${d.fn}`),
            num: roleSaid(t, NUMERATOR[d.fn]),
            den: roleSaid(t, DENOMINATOR[d.fn]),
          }),
          t.say(`${K}.ratios.step.ratio-result`, { chain: chain(t, lhs, ...parts) }),
        ]
      }
      case 'identity': {
        const [o, a, h] = d.t
        const p = d.given === 'sin' ? o : a
        const other = d.given === 'sin' ? a : o
        const alpha = mGreek(t, 'alpha')
        const known: Role = d.given === 'sin' ? 'opp' : 'adj'
        const missing: Role = d.given === 'sin' ? 'adj' : 'opp'
        const lengths = { ca: a, cb: o, ab: h }
        const scene = rightTriangle(lengths.ca, lengths.cb, 0, {
          ca: d.given === 'sin' ? '?' : t.num(a),
          ab: t.num(h),
          bc: d.given === 'sin' ? t.num(o) : '?',
          atA: 'α',
          atB: null,
        })
        const value = ratioOf(d.t, d.ask)
        return [
          {
            ...t.say(`${K}.ratios.step.identity-draw`, {
              known: roleSaid(t, known),
              p,
              h,
            }),
            scene,
          },
          t.say(`${K}.ratios.step.identity-pyth`, {
            missing: roleSaid(t, missing),
            chain: chain(
              t,
              mExpr(t, E.fn('sqrt', E.sub(E.pow(E.num(h), 2), E.pow(E.num(p), 2)))),
              ['=', mExpr(t, E.fn('sqrt', E.num(h * h - p * p)))],
              ['=', mNum(t, other)],
            ),
          }),
          t.say(`${K}.ratios.step.identity-result`, {
            chain: chain(
              t,
              mFn(t, d.ask, alpha),
              [
                '=',
                mFrac(
                  t,
                  mNum(t, roleLength(d.t, NUMERATOR[d.ask])),
                  mNum(t, roleLength(d.t, DENOMINATOR[d.ask])),
                ),
              ],
              ...(value.d === roleLength(d.t, DENOMINATOR[d.ask])
                ? []
                : [['=', mExpr(t, E.frac(E.num(value.n), E.num(value.d)))] as const]),
            ),
          }),
        ]
      }
      case 'exact': {
        const value = EXACT[d.fn][d.deg]
        return [
          {
            ...t.say(
              d.deg === 45 ? `${K}.ratios.step.exact-square` : `${K}.ratios.step.exact-half`,
            ),
            scene: specialTriangle(d.deg),
          },
          t.say(`${K}.ratios.step.exact-result`, {
            chain: chain(t, exactLhs(t, d.fn, d.deg), ['=', mExpr(t, exactExpr(value))]),
          }),
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'name':
      case 'which':
        return [t.say(`${K}.ratios.hint.mark`), t.say(`${K}.ratios.hint.roles`)]
      case 'ratio':
        return [
          t.say(`${K}.ratios.hint.mark`),
          t.say(`${K}.ratios.hint.def`, { def: definitionM(t, d.tri, d.fn) }),
        ]
      case 'identity':
        return [t.say(`${K}.ratios.hint.identity-draw`), t.say(`${K}.ratios.hint.identity-pyth`)]
      case 'exact':
        return [
          t.say(d.deg === 45 ? `${K}.ratios.hint.exact-square` : `${K}.ratios.hint.exact-half`),
          t.say(`${K}.ratios.hint.exact-read`),
        ]
    }
  },
  feedback(tag, d, t) {
    const suffix = tag.slice('trig.ratios.'.length)
    if (suffix === 'sin-cos-swapped' && d.form !== 'exact' && d.form !== 'identity')
      return t.say(`${K}.ratios.feedback.sin-cos-swapped`, { angle: greekSaid(t, d.tri.angle) })
    if (suffix === 'sin-cos-swapped') return t.say(`${K}.ratios.feedback.sin-cos-swapped-identity`)
    if (suffix === 'exact-complement' && d.form === 'exact')
      return t.say(`${K}.ratios.feedback.exact-complement`, {
        deg: degSaid(t, d.deg),
        other: degSaid(t, 90 - d.deg),
      })
    return t.say(`${K}.ratios.feedback.${suffix}`)
  },
})
