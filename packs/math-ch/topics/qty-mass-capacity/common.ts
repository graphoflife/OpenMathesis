/**
 * What the four generators of qty.mass-capacity share: one data shape (`QtyData`) with its items,
 * stage rules and checks, the mistakes, and one answer, renderer and explanation.
 */
import {
  E,
  R,
  rat,
  type AnswerSpec,
  type AnswerValue,
  type Rational,
  type Rng,
} from '@openmathesis/core'
import {
  localized,
  type BugDef,
  type LevelDef,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import {
  amount,
  BASE,
  equals,
  factor,
  type Family,
  inUnit,
  mixed,
  placesOf,
  qty,
  relation,
  splitParts,
  type Unit,
  unitSaid,
  unitTable,
  unitText,
} from './quantity.ts'

/** An amount in base units (mg, ml) written in one unit. */
export interface Amount {
  readonly base: number
  readonly unit: Unit
}

/** Objects with a typical mass or capacity, for "what weighs about …?" (theory.md 5). */
export const OBJECTS = {
  letter: { family: 'mass', value: 20, unit: 'g', band: 0 },
  chocolate: { family: 'mass', value: 100, unit: 'g', band: 1 },
  apple: { family: 'mass', value: 200, unit: 'g', band: 1 },
  butter: { family: 'mass', value: 250, unit: 'g', band: 1 },
  flour: { family: 'mass', value: 1, unit: 'kg', band: 2 },
  melon: { family: 'mass', value: 4, unit: 'kg', band: 2 },
  bike: { family: 'mass', value: 12, unit: 'kg', band: 3 },
  child: { family: 'mass', value: 30, unit: 'kg', band: 3 },
  teaspoon: { family: 'capacity', value: 5, unit: 'ml', band: 0 },
  glass: { family: 'capacity', value: 2, unit: 'dl', band: 1 },
  bottle: { family: 'capacity', value: 5, unit: 'dl', band: 1 },
  milk: { family: 'capacity', value: 1, unit: 'l', band: 2 },
  bucket: { family: 'capacity', value: 10, unit: 'l', band: 2 },
  bathtub: { family: 'capacity', value: 150, unit: 'l', band: 3 },
} as const satisfies Record<string, { family: Family; value: number; unit: Unit; band: number }>
export type ObjectId = keyof typeof OBJECTS

export type QtyData =
  /** v from → □ to. */
  | { readonly form: 'convert'; readonly base: number; readonly from: Unit; readonly to: Unit }
  /** "a big b small" → □ to (the small unit, or the big one as a decimal). */
  | {
      readonly form: 'mixed'
      readonly base: number
      readonly big: Unit
      readonly small: Unit
      readonly to: Unit
    }
  /** v small → □ big □ small. */
  | { readonly form: 'split'; readonly base: number; readonly big: Unit; readonly small: Unit }
  /** How many glasses of `glass` (in `unit`) from a bottle of `bottle` litres. */
  | {
      readonly form: 'glasses'
      readonly bottle: number
      readonly glass: number
      readonly unit: 'dl' | 'ml'
    }
  /** How many crates of `crate` kg on a truck that may load `load` t. */
  | { readonly form: 'truck'; readonly load: number; readonly crate: number }
  /** Which object weighs (holds) about the amount of `objects[correct]`? */
  | {
      readonly form: 'benchmark'
      readonly objects: readonly ObjectId[]
      readonly correct: number
    }
  /** Which is more, a or b? */
  | { readonly form: 'compare'; readonly a: Amount; readonly b: Amount }
  /** a + b = □ to. */
  | { readonly form: 'add'; readonly a: Amount; readonly b: Amount; readonly to: Unit }

export type QtyForm = QtyData['form']

type Skill = 'qty.mass.units' | 'qty.capacity.units' | 'qty.mass.tonnes' | 'qty.units.decimal'

export interface QtyLevel extends LevelDef {
  readonly stage: number
}

// Helpers ------------------------------------------------------------------------------

const big = (x: Unit, y: Unit): Unit => (BASE[x] > BASE[y] ? x : y)
const small = (x: Unit, y: Unit): Unit => (BASE[x] > BASE[y] ? y : x)
export const pow10 = (n: number) => 10 ** n
const digitCount = (n: number) => String(n).length
export const isWhole = (v: number) => Number.isInteger(v)

/** The correct numeric answer of the number forms. */
export function numericAnswer(d: QtyData): Rational | undefined {
  switch (d.form) {
    case 'convert':
    case 'mixed':
      return inUnit(d.base, d.to)
    case 'glasses':
      return rat((d.bottle * 1000) / (d.glass * BASE[d.unit]))
    case 'truck':
      return rat((d.load * 1000) / d.crate)
    case 'add':
      return inUnit(d.a.base + d.b.base, d.to)
    default:
      return undefined
  }
}

const compareIndex = (d: { a: Amount; b: Amount }) =>
  d.a.base > d.b.base ? 0 : d.a.base === d.b.base ? 1 : 2

/** Whole number of units drawn from [lo, hi] in steps of `step`. */
export const stepInt = (rng: Rng, lo: number, hi: number, step = 1) =>
  step * rng.int(Math.ceil(lo / step), Math.floor(hi / step))

/** A convert item from a whole number of `unit` (`n`), in either direction. */
export function convertFrom(
  rng: Rng,
  n: number,
  bigU: Unit,
  smallU: Unit,
  toSmall?: boolean,
): QtyData {
  const down = toSmall ?? rng.chance(0.5)
  return down
    ? { form: 'convert', base: n * BASE[bigU], from: bigU, to: smallU }
    : { form: 'convert', base: n * BASE[bigU], from: smallU, to: bigU }
}

export function benchmark(rng: Rng, family: Family): QtyData {
  const ids = (Object.keys(OBJECTS) as ObjectId[]).filter((id) => OBJECTS[id].family === family)
  const bands = rng.sample([0, 1, 2, 3], 3)
  const objects = bands.map((band) => rng.pick(ids.filter((id) => OBJECTS[id].band === band)))
  return { form: 'benchmark', objects, correct: rng.int(0, 2) }
}

// Mistakes -----------------------------------------------------------------------------

/** The skill's tag for using a wrong factor between two units, and that factor. */
function wrongFactor(skill: Skill, x: Unit, y: Unit): { tag: string; f: number } | undefined {
  const pair = `${big(x, y)}-${small(x, y)}`
  switch (skill) {
    case 'qty.mass.units':
      return pair === 'kg-g' ? { tag: 'qty.mass.units.factor-hundred', f: 100 } : undefined
    case 'qty.capacity.units':
      if (pair === 'l-dl') return { tag: 'qty.capacity.units.dl-factor-hundred', f: 100 }
      if (pair === 'l-ml') return { tag: 'qty.capacity.units.ml-factor-hundred', f: 100 }
      if (pair === 'dl-ml') return { tag: 'qty.capacity.units.dl-ml-ten', f: 10 }
      return undefined
    case 'qty.mass.tonnes':
      if (pair === 't-kg' || pair === 'g-mg')
        return { tag: 'qty.mass.tonnes.factor-hundred', f: 100 }
      if (pair === 'kg-mg' || pair === 't-g') return { tag: 'qty.mass.tonnes.one-step', f: 1000 }
      return undefined
    default:
      return undefined
  }
}

/** v (in `from`) converted with factor f instead of the right one (same direction). */
function withFactor(v: Rational, from: Unit, to: Unit, f: number): Rational {
  return BASE[from] > BASE[to] ? R.mul(v, rat(f)) : R.div(v, rat(f))
}

/** digits-as-unit: 2.5 kg → 2005 g (the decimal digits read as small units). */
function digitsAsUnit(v: Rational, from: Unit, to: Unit): Rational | undefined {
  const f = factor(from, to)
  const p = placesOf(v)
  if (f <= 1 || p === 0 || p >= Math.round(Math.log10(f))) return undefined
  const whole = Math.floor(R.toNumber(v))
  const digits = Math.round((R.toNumber(v) - whole) * pow10(p))
  return rat(whole * f + digits)
}

/** zero-dropped and dl-two-places: "a big b small" written as a decimal of the big unit. */
function decimalBugs(base: number, bigU: Unit, smallU: Unit): (BugDef | undefined)[] {
  const { a, b } = splitParts(base, bigU, smallU)
  if (!isWhole(b) || b === 0) return []
  const n = digitCount(b)
  return [
    {
      tag: 'qty.units.decimal.zero-dropped',
      answer: numberValue(rat(a * pow10(n) + b, pow10(n))),
    },
    bigU === 'l' && smallU === 'dl'
      ? { tag: 'qty.units.decimal.dl-two-places', answer: numberValue(rat(a * 100 + b, 100)) }
      : undefined,
  ]
}

function bugsOf(skill: Skill, d: QtyData): readonly BugDef[] {
  switch (d.form) {
    case 'convert': {
      const correct = inUnit(d.base, d.to)
      const v = inUnit(d.base, d.from)
      const out: (BugDef | undefined)[] = []
      const w = wrongFactor(skill, d.from, d.to)
      if (w) out.push({ tag: w.tag, answer: numberValue(withFactor(v, d.from, d.to, w.f)) })
      if (skill === 'qty.mass.units') {
        const f = factor(big(d.from, d.to), small(d.from, d.to))
        const wrong = BASE[d.from] > BASE[d.to] ? R.div(v, rat(f)) : R.mul(v, rat(f))
        out.push({ tag: 'qty.mass.units.wrong-direction', answer: numberValue(wrong) })
      }
      if (skill === 'qty.units.decimal') {
        const dig = digitsAsUnit(v, d.from, d.to)
        if (dig) out.push({ tag: 'qty.units.decimal.digits-as-unit', answer: numberValue(dig) })
        if (BASE[d.to] > BASE[d.from]) out.push(...decimalBugs(d.base, d.to, d.from))
      }
      return distinctBugs(numberValue(correct), out)
    }
    case 'mixed': {
      const correct = inUnit(d.base, d.to)
      const { a, b } = splitParts(d.base, d.big, d.small)
      const out: (BugDef | undefined)[] = []
      if (d.to === d.small) {
        const w = wrongFactor(skill, d.big, d.small)
        if (w) out.push({ tag: w.tag, answer: numberValue(a * w.f + b) })
        if (skill === 'qty.mass.units')
          out.push({ tag: 'qty.mass.units.mixed-joined', answer: numberValue(Number(`${a}${b}`)) })
      } else if (skill === 'qty.units.decimal') {
        out.push(...decimalBugs(d.base, d.big, d.small))
      }
      return distinctBugs(numberValue(correct), out)
    }
    case 'split': {
      const { a, b } = splitParts(d.base, d.big, d.small)
      const v = d.base / BASE[d.small]
      const w = wrongFactor(skill, d.big, d.small)
      const correct: AnswerValue = { kind: 'compound', values: [a, b] }
      return distinctBugs(correct, [
        w && Math.floor(v / w.f) >= 1
          ? {
              tag: w.tag,
              answer: { kind: 'compound', values: [Math.floor(v / w.f), v % w.f] },
            }
          : undefined,
      ])
    }
    case 'glasses': {
      const w = wrongFactor(skill, 'l', d.unit)
      if (!w) return []
      const n = (d.bottle * w.f) / d.glass
      return isWhole(n)
        ? distinctBugs(numberValue(numericAnswer(d)!), [{ tag: w.tag, answer: numberValue(n) }])
        : []
    }
    case 'truck': {
      const n = (d.load * 100) / d.crate
      return isWhole(n)
        ? distinctBugs(numberValue(numericAnswer(d)!), [
            { tag: 'qty.mass.tonnes.factor-hundred', answer: numberValue(n) },
          ])
        : []
    }
    case 'add': {
      if (skill !== 'qty.units.decimal') return []
      const out: (BugDef | undefined)[] = []
      for (const [x, y] of [
        [d.a, d.b],
        [d.b, d.a],
      ] as const) {
        const dig = digitsAsUnit(inUnit(x.base, x.unit), x.unit, d.to)
        if (dig)
          out.push({
            tag: 'qty.units.decimal.digits-as-unit',
            answer: numberValue(R.add(dig, inUnit(y.base, d.to))),
          })
      }
      return distinctBugs(numberValue(numericAnswer(d)!), out)
    }
    default:
      return []
  }
}

// Answer, render, explain ----------------------------------------------------------------

function answerOf(d: QtyData): AnswerSpec {
  switch (d.form) {
    case 'split': {
      const { a, b } = splitParts(d.base, d.big, d.small)
      return {
        kind: 'compound',
        parts: [
          { value: a, unit: d.big },
          { value: b, unit: d.small },
        ],
      }
    }
    case 'benchmark':
      return { kind: 'choice', count: 3, correct: d.correct }
    case 'compare':
      return { kind: 'choice', count: 3, correct: compareIndex(d) }
    default:
      return { kind: 'number', value: numericAnswer(d)! }
  }
}

const K = 'qty.mass-capacity'

/** "a big b small" or a single amount, as the item shows it. */
const shown = (t: Toolkit, x: Amount): Said => amount(t, x.base, x.unit)

function renderOf(skill: Skill, d: QtyData, t: Toolkit): Prompt {
  const keypad = skill === 'qty.units.decimal' ? ({ keypad: 'decimal' } as const) : {}
  const box = (u: Unit) => ({ kind: 'number', ...keypad, unit: { text: unitText(t, u) } }) as const
  switch (d.form) {
    case 'convert':
      return {
        ...t.say(`${K}.prompt.convert`, { q: amount(t, d.base, d.from), unit: unitSaid(t, d.to) }),
        input: box(d.to),
      }
    case 'mixed':
      return {
        ...t.say(`${K}.prompt.convert`, {
          q: mixed(t, d.base, d.big, d.small),
          unit: unitSaid(t, d.to),
        }),
        input: box(d.to),
      }
    case 'split':
      return {
        ...t.say(`${K}.prompt.split`, {
          q: amount(t, d.base, d.small),
          big: unitSaid(t, d.big),
          small: unitSaid(t, d.small),
        }),
        input: { kind: 'compound', units: [unitText(t, d.big), unitText(t, d.small)] },
      }
    case 'glasses':
      return {
        ...t.say(`${K}.prompt.glasses`, {
          bottle: qty(t, d.bottle, 'l'),
          glass: qty(t, d.glass, d.unit),
        }),
        input: { kind: 'number' },
      }
    case 'truck':
      return {
        ...t.say(`${K}.prompt.truck`, { load: qty(t, d.load, 't'), crate: qty(t, d.crate, 'kg') }),
        input: { kind: 'number' },
      }
    case 'benchmark': {
      const target = OBJECTS[d.objects[d.correct]!]
      return {
        ...t.say(`${K}.prompt.benchmark`, {
          family: target.family,
          q: qty(t, target.value, target.unit),
        }),
        input: { kind: 'choice', options: d.objects.map((id) => t.msg(`${K}.object.${id}`)) },
      }
    }
    case 'compare': {
      const a = shown(t, d.a)
      const b = shown(t, d.b)
      return {
        ...t.say(`${K}.prompt.compare`, { a, b }),
        input: {
          kind: 'choice',
          options: [
            t.msg(`${K}.compare.more`, { x: a, y: b }),
            t.msg(`${K}.compare.same`),
            t.msg(`${K}.compare.more`, { x: b, y: a }),
          ],
        },
      }
    }
    case 'add':
      return {
        ...t.say(`${K}.prompt.add`, {
          a: shown(t, d.a),
          b: shown(t, d.b),
          unit: unitSaid(t, d.to),
        }),
        input: box(d.to),
      }
  }
}

/** "1 kg = 1000 g." */
const relationStep = (t: Toolkit, bigU: Unit, smallU: Unit): Said =>
  t.say(`${K}.step.relation`, {
    rel: relation(t, bigU, smallU),
  })

const withScene = (said: Said, scene: ReturnType<typeof unitTable>): Step =>
  scene ? { ...said, scene } : said

const result = (t: Toolkit, x: Said, y: Said): Step =>
  t.say('common.result', { result: equals(t, x, y) })

function explainOf(d: QtyData, t: Toolkit): readonly Step[] {
  switch (d.form) {
    case 'convert': {
      const bigU = big(d.from, d.to)
      const smallU = small(d.from, d.to)
      const f = factor(bigU, smallU)
      const v = inUnit(d.base, d.from)
      const w = inUnit(d.base, d.to)
      const down = d.from === bigU
      const eq = down
        ? E.eq(E.mul(E.num(v), E.num(f)), E.num(w))
        : E.eq(E.divide(E.num(v), E.num(f)), E.num(w))
      return [
        relationStep(t, bigU, smallU),
        withScene(
          t.say(down ? `${K}.step.multiply` : `${K}.step.divide`, { f, eq }),
          unitTable(t, bigU, smallU, d.base),
        ),
        result(t, amount(t, d.base, d.from), amount(t, d.base, d.to)),
      ]
    }
    case 'mixed': {
      const { a, b } = splitParts(d.base, d.big, d.small)
      const bigPart = a * BASE[d.big]
      const smallPart = d.base - bigPart
      const sum = t.say(`${K}.step.add-parts`, {
        x: amount(t, bigPart, d.to),
        y: amount(t, smallPart, d.to),
        z: amount(t, d.base, d.to),
      })
      const first =
        d.to === d.small
          ? t.say(`${K}.step.big-part`, {
              eq: equals(t, qty(t, a, d.big), amount(t, bigPart, d.to)),
            })
          : t.say(`${K}.step.small-part`, {
              eq: equals(t, qty(t, b, d.small), amount(t, smallPart, d.to)),
            })
      return [
        relationStep(t, d.big, d.small),
        first,
        withScene(sum, unitTable(t, d.big, d.small, d.base)),
        result(t, mixed(t, d.base, d.big, d.small), amount(t, d.base, d.to)),
      ]
    }
    case 'split': {
      const { a } = splitParts(d.base, d.big, d.small)
      const bigPart = a * BASE[d.big]
      return [
        relationStep(t, d.big, d.small),
        withScene(
          t.say(`${K}.step.split`, {
            full: amount(t, bigPart, d.small),
            whole: qty(t, a, d.big),
            rest: amount(t, d.base - bigPart, d.small),
          }),
          unitTable(t, d.big, d.small, d.base),
        ),
        result(t, amount(t, d.base, d.small), mixed(t, d.base, d.big, d.small)),
      ]
    }
    case 'glasses': {
      const total = (d.bottle * 1000) / BASE[d.unit]
      const n = total / d.glass
      return [
        relationStep(t, 'l', d.unit),
        t.say(`${K}.step.glasses-total`, {
          eq: equals(t, qty(t, d.bottle, 'l'), qty(t, total, d.unit)),
        }),
        t.say(`${K}.step.glasses-divide`, {
          eq: E.eq(E.divide(E.num(total), E.num(d.glass)), E.num(n)),
          n,
        }),
      ]
    }
    case 'truck': {
      const kg = d.load * 1000
      const n = kg / d.crate
      return [
        relationStep(t, 't', 'kg'),
        t.say(`${K}.step.truck-kg`, { eq: equals(t, qty(t, d.load, 't'), qty(t, kg, 'kg')) }),
        t.say(`${K}.step.truck-divide`, {
          eq: E.eq(E.divide(E.num(kg), E.num(d.crate)), E.num(n)),
          n,
        }),
      ]
    }
    case 'benchmark': {
      const steps: Step[] = d.objects.map((id) =>
        t.say(`${K}.step.benchmark`, {
          object: t.say(`${K}.object.${id}`),
          family: OBJECTS[id].family,
          q: qty(t, OBJECTS[id].value, OBJECTS[id].unit),
        }),
      )
      steps.push(
        t.say(`${K}.step.benchmark-answer`, {
          object: t.say(`${K}.object.${d.objects[d.correct]}`),
        }),
      )
      return steps
    }
    case 'compare':
    case 'add': {
      const to = d.form === 'add' ? d.to : small(d.a.unit, d.b.unit)
      const steps: Step[] = [
        relationStep(t, big(d.a.unit, d.b.unit), small(d.a.unit, d.b.unit)),
        t.say(`${K}.step.same-unit`, { unit: unitSaid(t, to) }),
      ]
      for (const x of [d.a, d.b])
        if (x.unit !== to)
          steps.push(
            withScene(
              t.say(`${K}.step.write`, { eq: equals(t, shown(t, x), amount(t, x.base, to)) }),
              unitTable(t, x.unit, to, x.base),
            ),
          )
      if (d.form === 'add') {
        steps.push(
          t.say(`${K}.step.sum`, {
            x: amount(t, d.a.base, to),
            y: amount(t, d.b.base, to),
            z: amount(t, d.a.base + d.b.base, to),
          }),
        )
        return steps
      }
      const i = compareIndex(d)
      const [x, y] = i === 2 ? [d.b, d.a] : [d.a, d.b]
      steps.push(
        t.say(`${K}.step.compare`, {
          rel: i === 1 ? 'same' : 'more',
          x: amount(t, x.base, to),
          y: amount(t, y.base, to),
          a: shown(t, x),
          b: shown(t, y),
        }),
      )
      return steps
    }
  }
}

/** The pair of units an item is about (for hints and feedback). */
function pairOf(d: QtyData): [Unit, Unit] | undefined {
  switch (d.form) {
    case 'convert':
      return [big(d.from, d.to), small(d.from, d.to)]
    case 'mixed':
    case 'split':
      return [d.big, d.small]
    case 'glasses':
      return ['l', d.unit]
    case 'truck':
      return ['t', 'kg']
    case 'compare':
    case 'add':
      return [big(d.a.unit, d.b.unit), small(d.a.unit, d.b.unit)]
    default:
      return undefined
  }
}

function hintsOf(skill: Skill, d: QtyData, t: Toolkit): readonly Said[] {
  if (d.form === 'benchmark') {
    const family = OBJECTS[d.objects[0]!].family
    return [
      t.say(`${K}.hint.benchmark`, { family }),
      t.say(`${K}.hint.benchmark-known`, { family }),
    ]
  }
  const pair = pairOf(d)!
  return [
    t.say(`${skill}.hint`),
    t.say(`${K}.hint.relation`, {
      rel: relation(t, pair[0], pair[1]),
    }),
  ]
}

function feedbackOf(skill: Skill, tag: string, d: QtyData, t: Toolkit): Said | undefined {
  if (!tag.startsWith(`${skill}.`)) return undefined
  const pair = pairOf(d)
  const rel = pair ? relation(t, pair[0], pair[1]) : { text: '', spoken: '' }
  const places = pair ? Math.round(Math.log10(factor(pair[0], pair[1]))) : 0
  return t.say(`${skill}.feedback.${tag.slice(skill.length + 1)}`, { rel, places })
}

function checkCommon(d: QtyData): string[] {
  const problems: string[] = []
  const answer = numericAnswer(d)
  if (answer && R.decimalPlaces(answer) === undefined) problems.push('answer must be a decimal')
  if (answer && R.toNumber(answer) <= 0) problems.push('answer must be positive')
  if (d.form === 'mixed' || d.form === 'split') {
    const { a, b } = splitParts(d.base, d.big, d.small)
    if (a < 1 || !isWhole(b) || (d.form === 'mixed' && b === 0)) problems.push('bad mixed amount')
  }
  return problems
}

/** The parts every generator shares. */
export function shared(skill: Skill) {
  return {
    answer: answerOf,
    bugs: (d: QtyData) => bugsOf(skill, d),
    render: (d: QtyData, t: Toolkit) => renderOf(skill, d, t),
    explain: explainOf,
    hints: (d: QtyData, t: Toolkit) => hintsOf(skill, d, t),
    feedback: (tag: string, d: QtyData, t: Toolkit) => feedbackOf(skill, tag, d, t),
  }
}

/** What a stage allows: the item forms and the unit pairs ("kg-g"). */
export interface StageRule {
  readonly forms: readonly QtyForm[]
  readonly pairs: readonly string[]
  /** Largest number of the big unit in an amount (whole part). */
  readonly maxBig?: number
}

export function checkStage(d: QtyData, rule: StageRule | undefined): string[] {
  const problems = checkCommon(d)
  if (!rule) return ['unknown stage']
  if (!rule.forms.includes(d.form)) problems.push(`form ${d.form} not in the level`)
  const pair = pairOf(d)
  if (pair && d.form !== 'glasses' && d.form !== 'truck' && d.form !== 'benchmark') {
    if (!rule.pairs.includes(`${pair[0]}-${pair[1]}`)) problems.push('units not in the level')
    if (rule.maxBig !== undefined) {
      const amounts = d.form === 'compare' || d.form === 'add' ? [d.a.base, d.b.base] : [d.base]
      if (amounts.some((b) => b / BASE[pair[0]] > rule.maxBig!)) problems.push('amount too large')
    }
  }
  return problems
}

export const names = localized
