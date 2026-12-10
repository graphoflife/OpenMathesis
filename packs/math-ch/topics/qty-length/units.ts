/**
 * Converting units (`qty.length.units`): m → cm, cm → mm, m → dm, dm → cm; back to the larger unit;
 * mixed into the smaller unit (3 m 5 cm = 305 cm); into mixed units (compound answer) or comparing
 * a mixed length with a single one (choice); m ↔ mm and dm ↔ mm across several steps.
 */
import type { Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, NBSP, numberValue } from '../../src/lib.ts'
import {
  factorEq,
  isWhole,
  joined,
  type Len,
  len,
  type Mixed,
  MM,
  sayLen,
  sayMixed,
  split,
  total,
  type Unit,
  zerosBetween,
} from './length.ts'
import {
  choiceValue,
  compoundValue,
  convertAnswer,
  type ConvertData,
  convertExplain,
  convertHints,
  convertPrompt,
  correctValue,
  joinedOf,
  otherWay,
  relOf,
  RELS,
  withFactor,
} from './common.ts'

type UnitsStage = 'down' | 'up' | 'mixed' | 'split' | 'far'

interface UnitsLevel extends LevelDef {
  readonly stage: UnitsStage
}

const UNITS_LEVELS: readonly UnitsLevel[] = [
  {
    b: -1.2,
    stage: 'down',
    names: localized(
      'In die kleinere Einheit',
      'Vers l’unité plus petite',
      'Nell’unità più piccola',
      'Into the smaller unit',
      'En l’unitad pli pitschna',
    ),
  },
  {
    b: -0.6,
    stage: 'up',
    names: localized(
      'In die grössere Einheit',
      'Vers l’unité plus grande',
      'Nell’unità più grande',
      'Into the larger unit',
      'En l’unitad pli gronda',
    ),
  },
  {
    b: 0,
    stage: 'mixed',
    names: localized(
      'Gemischte Längen: 3 m 5 cm = 305 cm',
      `Longueurs mixtes${NBSP}: 3 m 5 cm = 305 cm`,
      'Lunghezze miste: 3 m 5 cm = 305 cm',
      'Mixed lengths: 3 m 5 cm = 305 cm',
      'Lunghezzas maschadadas: 3 m 5 cm = 305 cm',
    ),
  },
  {
    b: 0.6,
    stage: 'split',
    names: localized(
      'In zwei Einheiten zerlegen, vergleichen',
      'Décomposer en deux unités, comparer',
      'Scomporre in due unità, confrontare',
      'Splitting into two units, comparing',
      'Decumponer en duas unitads, cumparegliar',
    ),
  },
  {
    b: 1.2,
    stage: 'far',
    names: localized(
      'Über mehrere Stufen: m und mm',
      `Sur plusieurs rangs${NBSP}: m et mm`,
      'Su più passi: m e mm',
      'Across several steps: m and mm',
      'Sur pliras stgalims: m e mm',
    ),
  },
]

const NEIGHBOURS: readonly (readonly [Unit, Unit])[] = [
  ['m', 'cm'],
  ['m', 'cm'],
  ['m', 'dm'],
  ['dm', 'cm'],
  ['cm', 'mm'],
]

function unitsItem(stage: UnitsStage, rng: Rng): ConvertData {
  switch (stage) {
    case 'down': {
      const [big, small] = rng.pick(NEIGHBOURS)
      return { form: 'convert', from: [len(rng.int(2, 12), big)], to: small }
    }
    case 'up': {
      const [big, small] = rng.pick(NEIGHBOURS)
      return { form: 'convert', from: [{ mm: MM[big] * rng.int(2, 12), u: small }], to: big }
    }
    case 'mixed': {
      const [big, small] = rng.pick(NEIGHBOURS)
      const f = MM[big] / MM[small]
      const rest = f === 100 && rng.chance(0.5) ? rng.int(1, 9) : rng.int(1, f - 1)
      return {
        form: 'convert',
        from: [len(rng.int(1, 9), big), len(rest, small)],
        to: small,
      }
    }
    case 'split': {
      if (rng.chance(0.5)) {
        const [big, small] = rng.pick([
          ['m', 'cm'],
          ['m', 'cm'],
          ['cm', 'mm'],
        ] as const)
        const f = MM[big] / MM[small]
        const v = f * rng.int(1, 9) + rng.int(1, f - 1)
        return { form: 'split', from: len(v, small), into: [big, small] }
      }
      const a = rng.int(1, 9)
      const b = rng.chance(0.5) ? rng.int(1, 9) : 10 * rng.int(1, 9)
      const from: Mixed = [len(a, 'm'), len(b, 'cm')]
      const value = 100 * a + b
      const rel = rng.pick(RELS)
      const near = rng.pick([joined(a, b) * (b < 10 ? 10 : 1), value + 5 * rng.int(1, 9)])
      const other =
        rel === 'eq'
          ? value
          : rel === 'lt'
            ? Math.max(near, value + 1)
            : value - 5 * rng.int(1, Math.min(9, Math.floor((value - 1) / 5)))
      return { form: 'compare', from, other: len(other, 'cm') }
    }
    case 'far': {
      const [big, small] = rng.pick([
        ['m', 'mm'],
        ['m', 'mm'],
        ['dm', 'mm'],
      ] as const)
      const v = rng.int(2, big === 'm' ? 20 : 30)
      return rng.chance(0.5)
        ? { form: 'convert', from: [len(v, big)], to: small }
        : { form: 'convert', from: [{ mm: MM[big] * v, u: small }], to: big }
    }
  }
}

/** Bugs of the units skill (theory.md section 6). */
function unitsBugs(d: ConvertData): BugDef[] {
  const correct = correctValue(d)
  if (d.form === 'convert' && d.from.length === 1) {
    const from = d.from[0]!
    const big = Math.max(MM[from.u], MM[d.to]) / Math.min(MM[from.u], MM[d.to]) >= 100
    const ten = big ? withFactor(from, d.to, 10) : undefined
    const other = otherWay(from, d.to)
    return distinctBugs(correct, [
      ten ? { tag: 'qty.length.units.factor-ten', answer: ten } : undefined,
      other ? { tag: 'qty.length.units.wrong-direction', answer: other } : undefined,
    ])
  }
  if (d.form === 'convert') {
    const [a, b] = d.from as [Len, Len]
    const f = MM[a.u] / MM[b.u]
    const av = a.mm / MM[a.u]
    const bv = b.mm / MM[b.u]
    return distinctBugs(correct, [
      { tag: 'qty.length.units.mixed-joined', answer: numberValue(joinedOf(d.from)) },
      f === 100
        ? { tag: 'qty.length.units.factor-ten', answer: numberValue(av * 10 + bv) }
        : undefined,
    ])
  }
  if (d.form === 'split') {
    const f = MM[d.into[0]] / MM[d.into[1]]
    const v = d.from.mm / MM[d.from.u]
    return f === 100
      ? distinctBugs(correct, [
          {
            tag: 'qty.length.units.factor-ten',
            answer: compoundValue([Math.floor(v / 10), v % 10]),
          },
        ])
      : []
  }
  const wrong = relOf(joinedOf(d.from), d.other.mm / MM[d.other.u])
  return distinctBugs(correct, [
    { tag: 'qty.length.units.mixed-joined', answer: choiceValue(RELS.indexOf(wrong)) },
  ])
}

function feedbackArgs(d: ConvertData, t: Toolkit) {
  if (d.form === 'split') return { eq: factorEq(t, ...d.into), a: sayLen(t, d.from) }
  const to = d.form === 'convert' ? d.to : d.other.u
  return { eq: factorEq(t, d.from[0]!.u, to), a: sayMixed(t, d.from) }
}

export const unitsGenerator = defineGenerator({
  id: 'qty.length.units.basic',
  skill: 'qty.length.units',
  levels: UNITS_LEVELS,
  generate: (level, rng): ConvertData => unitsItem(level.stage, rng),
  check(d, level) {
    const problems: string[] = []
    const units: Unit[] =
      d.form === 'split'
        ? [d.from.u, ...d.into]
        : [...d.from.map((p) => p.u), d.form === 'convert' ? d.to : d.other.u]
    if (units.includes('km')) problems.push('no km in this skill')
    const lens =
      d.form === 'split' ? [d.from] : d.form === 'convert' ? d.from : [...d.from, d.other]
    if (lens.some((l) => l.mm <= 0 || !isWhole(l.mm, l.u))) problems.push('whole numbers only')
    if (d.form === 'convert' && !isWhole(total(d.from), d.to)) problems.push('result must be whole')
    const result = d.form === 'convert' ? total(d.from) / MM[d.to] : 0
    if (result > 100_000) problems.push('result above 100 000')
    const expected: Record<UnitsStage, ConvertData['form'][]> = {
      down: ['convert'],
      up: ['convert'],
      mixed: ['convert'],
      split: ['split', 'compare'],
      far: ['convert'],
    }
    if (!expected[level.stage].includes(d.form)) problems.push('form does not fit the level')
    if (d.form === 'convert') {
      const from = d.from[0]!.u
      const steps = zerosBetween(from, d.to)
      if (level.stage === 'mixed' && d.from.length !== 2) problems.push('mixed length expected')
      if (level.stage !== 'mixed' && d.from.length !== 1) problems.push('one length expected')
      if (level.stage === 'down' && MM[d.to] >= MM[from]) problems.push('into the smaller unit')
      if (level.stage === 'up' && MM[d.to] <= MM[from]) problems.push('into the larger unit')
      if (level.stage === 'far' && steps < 2) problems.push('several steps expected')
      if (level.stage !== 'far' && level.stage !== 'mixed' && steps > 2)
        problems.push('too many steps')
    }
    if (d.form === 'split' && split(d.from.mm, d.into[0], d.into[1])[1]!.mm === 0)
      problems.push('both parts must be non-zero')
    return problems
  },
  answer: (d) => convertAnswer(d),
  bugs: unitsBugs,
  render: (d, t) => convertPrompt(d, t, 'digits'),
  explain: convertExplain,
  hints: convertHints,
  feedback(tag, d, t) {
    const args = feedbackArgs(d, t)
    if (tag === 'qty.length.units.factor-ten') return t.say('qty.length.feedback.factor-ten', args)
    if (tag === 'qty.length.units.wrong-direction')
      return t.say('qty.length.feedback.wrong-direction', args)
    if (tag === 'qty.length.units.mixed-joined')
      return t.say('qty.length.feedback.mixed-joined', args)
    return undefined
  },
})
