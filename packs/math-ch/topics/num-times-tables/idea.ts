/**
 * What multiplying and dividing mean (theory.md sections 1, 3, 5, 8 E and F):
 * `num.mul.idea.basic` reads a · b as a groups of b and finds small products by
 * adding; `num.div.idea.basic` shares out and makes groups. Both use the
 * equal-groups picture; repeated addition and grouping show as jumps on the
 * number line. A division's last step expands into the times-table fact.
 */
import { E, rat, type AnswerSpec } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type DotFieldScene,
  type EqualGroupsScene,
  type LevelDef,
  type NumberLineScene,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  NBSP,
  NNBSP,
  numberValue,
} from '@openmathesis/pack-sdk'
import { factStep } from './generators.ts'
import { repeatedSum, shown, shownAt } from './helpers.ts'

const MINUS = String.fromCharCode(0x2212)

const groupsScene = (groups: number, each: number, loose = 0): EqualGroupsScene => ({
  type: 'equal-groups',
  groups,
  each,
  ...(loose > 0 ? { loose } : {}),
})

/** Jumps of `size` from 0 to `count · size` (repeated addition), or back to 0 (grouping). */
export function jumps(count: number, size: number, back: boolean): NumberLineScene {
  const max = count * size
  const stops = Array.from({ length: count + 1 }, (_, i) => i * size)
  return {
    type: 'number-line',
    min: 0,
    max,
    tick: size,
    labelEvery: 1,
    marks: [{ at: back ? 0 : max, tone: 'c' }],
    jumps: stops
      .slice(1)
      .map((to, i) =>
        back
          ? { from: max - stops[i]!, to: max - to, label: `${MINUS}${size}` }
          : { from: stops[i]!, to, label: `+${size}` },
      ),
  }
}

// num.mul.idea --------------------------------------------------------------------------

export type MulIdeaForm =
  | 'picture'
  | 'array'
  | 'sum-to-product'
  | 'product-to-sum'
  | 'product'
  | 'story'
  | 'is-product'
  | 'picture-product'

export type MulContext = 'plates' | 'socks' | 'chairlift' | 'hands'

/** a · b read as a groups of b (theory.md section 1). */
export interface MulIdeaData {
  readonly form: MulIdeaForm
  /** Number of groups: the first factor. */
  readonly groups: number
  /** Size of each group: the second factor. */
  readonly each: number
  /** Context of a story ('plates' for the other forms). */
  readonly context: MulContext
  /** 'is-product': the last addend differs from the others by this (0: all equal). */
  readonly odd: number
  /** Choice forms: how far the options are rotated. */
  readonly shift: number
}

type IdeaStage = 'picture' | 'plus-times' | 'add' | 'is-product'

interface MulIdeaLevel extends LevelDef {
  readonly stage: IdeaStage
}

const MUL_IDEA_LEVELS: readonly MulIdeaLevel[] = [
  {
    b: -1.2,
    stage: 'picture',
    names: localized(
      'Gleich grosse Gruppen im Bild',
      'Des groupes égaux en image',
      'Gruppi uguali in un’immagine',
      'Equal groups in a picture',
      'Gruppas da la medema grondezza en in maletg',
    ),
  },
  {
    b: -0.6,
    stage: 'plus-times',
    names: localized(
      'Plus und mal mit 2, 5 und 10',
      'Plus et fois avec 2, 5 et 10',
      'Più e per con 2, 5 e 10',
      'Plus and times with 2, 5 and 10',
      'Plus e giadas cun 2, 5 e 10',
    ),
  },
  {
    b: 0,
    stage: 'add',
    names: localized(
      'Kleine Malrechnungen durch Addieren',
      'Petites multiplications en additionnant',
      'Piccole moltiplicazioni addizionando',
      'Small products by adding',
      'Pitschnas multiplicaziuns cun addir',
    ),
  },
  {
    b: 0.6,
    stage: 'is-product',
    names: localized(
      'Ist es eine Malrechnung?',
      `Est-ce une multiplication${NNBSP}?`,
      'È una moltiplicazione?',
      'Is it a product?',
      'Èsi ina multiplicaziun?',
    ),
  },
]

const FORMS: Readonly<Record<IdeaStage, readonly MulIdeaForm[]>> = {
  picture: ['picture', 'array'],
  'plus-times': ['sum-to-product', 'product-to-sum'],
  add: ['product', 'story'],
  'is-product': ['is-product', 'picture-product'],
}

/** Which story fits a group size: pairs of socks are 2, a hand has 5 fingers. */
const CONTEXT_SIZES: Readonly<Record<MulContext, readonly number[]>> = {
  plates: [2, 3, 4, 5],
  socks: [2],
  chairlift: [2, 3, 4],
  hands: [5],
}

/** Options of 'product-to-sum' and 'picture-product': right, a + b, one group less, one more. */
const GROUP_OPTIONS = ['right', 'added', 'fewer', 'more'] as const
/** Options of 'is-product': n · b, (n − 1) · b, none. */
const IS_PRODUCT_OPTIONS = ['all', 'plus-signs', 'none'] as const

const isTotal = (d: MulIdeaData) =>
  d.form === 'picture' || d.form === 'array' || d.form === 'product' || d.form === 'story'

function mulIdeaProblems(d: MulIdeaData, level: MulIdeaLevel): string[] {
  const problems: string[] = []
  if (!FORMS[level.stage].includes(d.form)) problems.push(`form ${d.form} is not in the level`)
  if (d.groups < 2 || d.each < 2) problems.push('one group or groups of one')
  if (d.groups > 6) problems.push('more than six groups')
  const tens = level.stage === 'plus-times'
  if (tens ? ![2, 5, 10].includes(d.each) : d.each > 5) problems.push('group size not in the level')
  if (d.groups * d.each > (d.each === 10 ? 60 : 30)) problems.push('product too large')
  if (d.form === 'product-to-sum' || d.form === 'picture-product') {
    if (d.groups < 3 || d.groups > 5) problems.push('options need 3–5 groups')
  }
  if (d.form === 'sum-to-product' && d.groups < 3) problems.push('fewer than three addends')
  if (d.form === 'is-product' && (d.groups < 3 || ![-1, 0, 1].includes(d.odd)))
    problems.push('is-product needs three addends and odd −1, 0 or 1')
  if (d.form !== 'is-product' && d.odd !== 0) problems.push('only is-product has an odd addend')
  if (d.form === 'story' ? !CONTEXT_SIZES[d.context].includes(d.each) : d.context !== 'plates')
    problems.push('context does not fit the size')
  return problems
}

const mulIdeaGroups = (d: MulIdeaData) => (d.form === 'array' ? 'rows' : 'groups')

function mulIdeaScene(d: MulIdeaData): EqualGroupsScene | DotFieldScene {
  return d.form === 'array'
    ? { type: 'dot-field', rows: d.groups, cols: d.each }
    : groupsScene(d.groups, d.each)
}

function mulIdeaOptions(d: MulIdeaData, t: Toolkit): string[] {
  if (d.form === 'is-product') {
    return shown(IS_PRODUCT_OPTIONS, d.shift).map((id) =>
      id === 'none'
        ? t.msg('num.mul.idea.option.none')
        : t.math(E.mul(E.num(id === 'all' ? d.groups : d.groups - 1), E.num(d.each))),
    )
  }
  const sums = d.form === 'product-to-sum'
  return shown(GROUP_OPTIONS, d.shift).map((id) => {
    if (id === 'added') return t.math(E.add(E.num(d.groups), E.num(d.each)))
    const count = id === 'right' ? d.groups : id === 'fewer' ? d.groups - 1 : d.groups + 1
    return t.math(sums ? repeatedSum(count, d.each) : E.mul(E.num(count), E.num(d.each)))
  })
}

export const mulIdeaGenerator = defineGenerator({
  id: 'num.mul.idea.basic',
  skill: 'num.mul.idea',
  levels: MUL_IDEA_LEVELS,
  generate(level, rng): MulIdeaData {
    const base = { context: 'plates' as MulContext, odd: 0, shift: 0 }
    const form = rng.pick(FORMS[level.stage])
    switch (form) {
      case 'picture':
      case 'array':
        return { ...base, form, groups: rng.int(2, 5), each: rng.int(2, 5) }
      case 'sum-to-product':
        return { ...base, form, groups: rng.int(3, 6), each: rng.pick([2, 5, 10]) }
      case 'product-to-sum':
        return {
          ...base,
          form,
          groups: rng.int(3, 5),
          each: rng.pick([2, 5, 10]),
          shift: rng.int(0, 3),
        }
      case 'product':
        return { ...base, form, groups: rng.int(2, 6), each: rng.int(2, 5) }
      case 'story': {
        const context = rng.pick<MulContext>(['plates', 'socks', 'chairlift', 'hands'])
        return {
          ...base,
          form,
          context,
          groups: rng.int(2, 6),
          each: rng.pick(CONTEXT_SIZES[context]),
        }
      }
      case 'is-product':
        return {
          ...base,
          form,
          groups: rng.int(3, 5),
          each: rng.int(2, 5),
          odd: rng.pick([0, 0, 1, -1]),
          shift: rng.int(0, 2),
        }
      case 'picture-product':
        return { ...base, form, groups: rng.int(3, 5), each: rng.int(2, 5), shift: rng.int(0, 3) }
    }
  },
  check: mulIdeaProblems,
  answer(d): AnswerSpec {
    if (isTotal(d)) return { kind: 'number', value: rat(d.groups * d.each) }
    if (d.form === 'sum-to-product') return { kind: 'number', value: rat(d.groups) }
    if (d.form === 'is-product') {
      const right = d.odd === 0 ? 'all' : 'none'
      return { kind: 'choice', count: 3, correct: shownAt(IS_PRODUCT_OPTIONS, d.shift, right) }
    }
    return { kind: 'choice', count: 4, correct: shownAt(GROUP_OPTIONS, d.shift, 'right') }
  },
  bugs(d): BugDef[] {
    const choice = (index: number) => ({ kind: 'choice' as const, index })
    if (isTotal(d)) {
      const p = d.groups * d.each
      return distinctBugs(numberValue(p), [
        { tag: 'num.mul.idea.factors-added', answer: numberValue(d.groups + d.each) },
        { tag: 'num.mul.idea.group-miscounted', answer: numberValue((d.groups - 1) * d.each) },
        { tag: 'num.mul.idea.group-miscounted', answer: numberValue((d.groups + 1) * d.each) },
      ])
    }
    if (d.form === 'sum-to-product') {
      return distinctBugs(numberValue(d.groups), [
        { tag: 'num.mul.idea.counts-plus-signs', answer: numberValue(d.groups - 1) },
      ])
    }
    if (d.form === 'is-product') {
      if (d.odd !== 0) return []
      const at = shownAt(IS_PRODUCT_OPTIONS, d.shift, 'plus-signs')
      return [{ tag: 'num.mul.idea.counts-plus-signs', answer: choice(at) }]
    }
    const at = (id: (typeof GROUP_OPTIONS)[number]) => choice(shownAt(GROUP_OPTIONS, d.shift, id))
    return [
      { tag: 'num.mul.idea.factors-added', answer: at('added') },
      { tag: 'num.mul.idea.group-miscounted', answer: at('fewer') },
      { tag: 'num.mul.idea.group-miscounted', answer: at('more') },
    ]
  },
  render(d, t): Prompt {
    const number = { kind: 'number' } as const
    const fact = E.mul(E.num(d.groups), E.num(d.each))
    switch (d.form) {
      case 'picture':
      case 'array':
        return {
          ...t.say('num.mul.idea.prompt.picture', { kind: mulIdeaGroups(d) }),
          scenes: [mulIdeaScene(d)],
          input: number,
        }
      case 'sum-to-product': {
        const sum = repeatedSum(d.groups, d.each)
        const op = t.latex(E.mul(E.num(1), E.num(2))).slice(1, -1)
        const eq: Said = {
          text: `$${t.latex(sum)} = \\square${op}${t.latex(E.num(d.each))}$`,
          spoken: t.plain(sum),
        }
        return {
          ...t.say('num.mul.idea.prompt.sum-to-product', { eq, sum, each: d.each }),
          input: number,
        }
      }
      case 'product':
        return { ...t.say('common.calculate', { expr: fact }), input: number }
      case 'story':
        return {
          ...t.say('num.mul.idea.prompt.story', {
            context: d.context,
            groups: d.groups,
            each: d.each,
          }),
          input: number,
        }
      case 'product-to-sum':
        return {
          ...t.say('num.mul.idea.prompt.product-to-sum', { fact }),
          input: { kind: 'choice', options: mulIdeaOptions(d, t) },
        }
      case 'is-product':
        return {
          ...t.say('num.mul.idea.prompt.is-product', {
            sum: repeatedSum(d.groups, d.each, d.each + d.odd),
          }),
          input: { kind: 'choice', options: mulIdeaOptions(d, t) },
        }
      case 'picture-product':
        return {
          ...t.say('num.mul.idea.prompt.picture-product'),
          scenes: [groupsScene(d.groups, d.each)],
          input: { kind: 'choice', options: mulIdeaOptions(d, t) },
        }
    }
  },
  explain(d, t): Step[] {
    const p = d.groups * d.each
    const fact = E.mul(E.num(d.groups), E.num(d.each))
    const sum = repeatedSum(d.groups, d.each)
    const groupsStep: Step = {
      ...t.say('num.mul.idea.step.groups', {
        kind: mulIdeaGroups(d),
        groups: d.groups,
        each: d.each,
      }),
      scene: mulIdeaScene(d),
    }
    if (isTotal(d)) {
      return [
        groupsStep,
        {
          ...t.say('num.mul.idea.step.add', { eq: E.eq(sum, E.num(p)) }),
          scene: jumps(d.groups, d.each, false),
        },
        t.say('num.mul.idea.step.short', {
          eq: E.eq(fact, E.num(p)),
          groups: d.groups,
          each: d.each,
        }),
      ]
    }
    switch (d.form) {
      case 'sum-to-product':
        return [
          {
            ...t.say('num.mul.idea.step.count', { each: d.each, groups: d.groups }),
            scene: jumps(d.groups, d.each, false),
          },
          t.say('num.mul.idea.step.missing', { eq: E.eq(sum, fact), groups: d.groups }),
        ]
      case 'product-to-sum':
        return [
          {
            ...t.say('num.mul.idea.step.means', { fact, groups: d.groups, each: d.each }),
            scene: groupsScene(d.groups, d.each),
          },
          t.say('num.mul.idea.step.as-sum', { eq: E.eq(fact, sum) }),
        ]
      case 'is-product':
        if (d.odd === 0) {
          return [
            t.say('num.mul.idea.step.all-equal', { each: d.each, groups: d.groups }),
            t.say('num.mul.idea.step.as-product', { eq: E.eq(sum, fact) }),
          ]
        }
        return [
          t.say('num.mul.idea.step.not-equal', { other: d.each + d.odd, each: d.each }),
          t.say('num.mul.idea.step.no-product'),
        ]
      default:
        return [groupsStep, t.say('num.mul.idea.step.product', { fact, groups: d.groups })]
    }
  },
  hints(d, t): Said[] {
    const fact = E.mul(E.num(d.groups), E.num(d.each))
    if (isTotal(d)) {
      return [
        t.say('num.mul.idea.hint.groups'),
        t.say('num.mul.idea.hint.add', { sum: repeatedSum(d.groups, d.each) }),
      ]
    }
    switch (d.form) {
      case 'sum-to-product':
        return [
          t.say('num.mul.idea.hint.count', { each: d.each }),
          t.say('num.mul.idea.hint.point', { each: d.each }),
        ]
      case 'product-to-sum':
        return [
          t.say('num.mul.idea.hint.means', { fact, groups: d.groups, each: d.each }),
          t.say('num.mul.idea.hint.how-often', { each: d.each }),
        ]
      case 'is-product':
        return [t.say('num.mul.idea.hint.equal'), t.say('num.mul.idea.hint.check')]
      default:
        return [t.say('num.mul.idea.hint.groups'), t.say('num.mul.idea.hint.first')]
    }
  },
  feedback(tag, d, t) {
    const fact = E.mul(E.num(d.groups), E.num(d.each))
    switch (tag) {
      case 'num.mul.idea.factors-added':
        return t.say('num.mul.idea.feedback.added', { fact, groups: d.groups, each: d.each })
      case 'num.mul.idea.group-miscounted':
        return t.say('num.mul.idea.feedback.miscounted', { groups: d.groups, each: d.each })
      case 'num.mul.idea.counts-plus-signs':
        return t.say('num.mul.idea.feedback.plus-signs', { each: d.each, groups: d.groups })
      default:
        return undefined
    }
  },
})

// num.div.idea --------------------------------------------------------------------------

export type DivIdeaForm = 'share' | 'group' | 'picture' | 'bare' | 'story' | 'which'
export type DivKind = 'share' | 'group'
export type DivContext = 'strawberries' | 'grapes' | 'guetzli' | 'teams'

/** a : d = q, met as sharing out (verteilen) or making groups (aufteilen). */
export interface DivIdeaData {
  readonly form: DivIdeaForm
  /** Dividend, at most 30. */
  readonly a: number
  /** Divisor: 2–5 or 10. */
  readonly d: number
  /** Sharing out among d, or groups of d. */
  readonly kind: DivKind
  readonly context: DivContext
  /** 'which': how far the options are rotated. */
  readonly shift: number
}

interface DivIdeaLevel extends LevelDef {
  readonly forms: readonly DivIdeaForm[]
  readonly divisors: readonly number[]
}

const DIV_IDEA_LEVELS: readonly DivIdeaLevel[] = [
  {
    b: -1.2,
    forms: ['share'],
    divisors: [2, 3, 4, 5],
    names: localized(
      'Gerecht verteilen',
      'Partager équitablement',
      'Distribuire in parti uguali',
      'Sharing fairly',
      'Partir gist',
    ),
  },
  {
    b: -0.6,
    forms: ['group'],
    divisors: [2, 3, 4, 5],
    names: localized(
      'Gleich grosse Gruppen bilden',
      'Faire des groupes égaux',
      'Fare gruppi uguali',
      'Making equal groups',
      'Far gruppas da la medema grondezza',
    ),
  },
  {
    b: 0,
    forms: ['picture', 'bare'],
    divisors: [2, 3, 4, 5, 10],
    names: localized(
      'Geteiltrechnung und Malrechnung',
      'Division et multiplication',
      'Divisione e moltiplicazione',
      'Division and multiplication',
      'Divisiun e multiplicaziun',
    ),
  },
  {
    b: 0.6,
    forms: ['story', 'which'],
    divisors: [2, 3, 4, 5, 10],
    names: localized(
      'Verteilen oder aufteilen: dieselbe Rechnung',
      `Partager ou grouper${NBSP}: le même calcul`,
      'Distribuire o raggruppare: lo stesso calcolo',
      'Sharing or grouping: the same division',
      'Distribuir u gruppar: il medem quint',
    ),
  },
]

/** Which stories fit sharing out and making groups. */
const DIV_CONTEXTS: Readonly<Record<DivKind, readonly DivContext[]>> = {
  share: ['strawberries', 'grapes', 'guetzli'],
  group: ['strawberries', 'guetzli', 'teams'],
}

/** Options of 'which': a : d, a − d, a · d, a + d. */
const WHICH_OPTIONS = ['div', 'minus', 'times', 'plus'] as const

const quotient = (d: DivIdeaData) => d.a / d.d

function divIdeaProblems(d: DivIdeaData, level: DivIdeaLevel): string[] {
  const problems: string[] = []
  if (!level.forms.includes(d.form)) problems.push(`form ${d.form} is not in the level`)
  if (!level.divisors.includes(d.d)) problems.push('divisor not in the level')
  if (d.a % d.d !== 0) problems.push('remainder')
  if (d.a > 30) problems.push('dividend above 30')
  if (quotient(d) < 2) problems.push('quotient below 2')
  if (d.form === 'share' && d.kind !== 'share') problems.push('share form must share')
  if (d.form === 'group' && d.kind !== 'group') problems.push('group form must group')
  if (!DIV_CONTEXTS[d.kind].includes(d.context)) problems.push('context does not fit the kind')
  return problems
}

const divEq = (d: DivIdeaData) => E.eq(E.divide(E.num(d.a), E.num(d.d)), E.num(quotient(d)))

/** The multiplication behind it: □ · d = a, expanding into the times-table fact. */
function thinkStep(d: DivIdeaData, t: Toolkit): Step {
  const q = quotient(d)
  return factStep(
    t.say('num.div.idea.step.think', {
      a: d.a,
      d: d.d,
      eq: E.eq(E.mul(E.num(q), E.num(d.d)), E.num(d.a)),
    }),
    { a: q, b: d.d, missing: 'a' },
  )
}

/** Sharing a among d (d groups of q) or grouping a into groups of d (q groups). */
const isShare = (d: DivIdeaData) => d.kind === 'share' || d.form === 'picture'

export const divIdeaGenerator = defineGenerator({
  id: 'num.div.idea.basic',
  skill: 'num.div.idea',
  levels: DIV_IDEA_LEVELS,
  generate(level, rng): DivIdeaData {
    const form = rng.pick(level.forms)
    const d = rng.pick(level.divisors)
    const q = rng.int(2, Math.min(6, Math.floor(30 / d)))
    // A bare division asks "how many d fit into a?" (grouping).
    const kind: DivKind =
      form === 'share' || form === 'picture'
        ? 'share'
        : form === 'group' || form === 'bare'
          ? 'group'
          : rng.chance(0.5)
            ? 'share'
            : 'group'
    const context =
      form === 'share' || form === 'group' || form === 'picture' || form === 'bare'
        ? 'strawberries'
        : rng.pick(DIV_CONTEXTS[kind])
    return { form, a: q * d, d, kind, context, shift: form === 'which' ? rng.int(0, 3) : 0 }
  },
  check: divIdeaProblems,
  answer(d): AnswerSpec {
    if (d.form === 'which')
      return { kind: 'choice', count: 4, correct: shownAt(WHICH_OPTIONS, d.shift, 'div') }
    return { kind: 'number', value: rat(quotient(d)) }
  },
  bugs(d): BugDef[] {
    if (d.form === 'which') {
      const at = (id: (typeof WHICH_OPTIONS)[number]) => ({
        kind: 'choice' as const,
        index: shownAt(WHICH_OPTIONS, d.shift, id),
      })
      return [
        { tag: 'num.div.idea.subtracted-once', answer: at('minus') },
        { tag: 'num.div.idea.multiplied', answer: at('times') },
      ]
    }
    return distinctBugs(numberValue(quotient(d)), [
      { tag: 'num.div.idea.subtracted-once', answer: numberValue(d.a - d.d) },
      { tag: 'num.div.idea.gave-divisor', answer: numberValue(d.d) },
      { tag: 'num.div.idea.multiplied', answer: numberValue(d.a * d.d) },
    ])
  },
  render(d, t): Prompt {
    const number = { kind: 'number' } as const
    const story = t.say('num.div.idea.story', {
      kind: d.kind,
      context: d.context,
      a: d.a,
      d: d.d,
    })
    switch (d.form) {
      case 'share':
        return { ...story, scenes: [groupsScene(d.d, 0, d.a)], input: number }
      case 'group':
        return { ...story, scenes: [groupsScene(0, 0, d.a)], input: number }
      case 'picture':
        return {
          ...t.say('num.div.idea.prompt.picture', {
            a: d.a,
            d: d.d,
            eq: {
              text: `$${t.latex(E.divide(E.num(d.a), E.num(d.d)))} = \\square$`,
              spoken: t.speak(E.divide(E.num(d.a), E.num(d.d))),
            },
          }),
          scenes: [{ ...groupsScene(d.d, quotient(d)), conceal: true }],
          input: number,
        }
      case 'bare':
        return {
          ...t.say('common.calculate', { expr: E.divide(E.num(d.a), E.num(d.d)) }),
          input: number,
        }
      case 'story':
        return { ...story, input: number }
      case 'which': {
        const options = shown(WHICH_OPTIONS, d.shift).map((id) => {
          const [x, y] = [E.num(d.a), E.num(d.d)]
          const expr =
            id === 'div'
              ? E.divide(x, y)
              : id === 'minus'
                ? E.sub(x, y)
                : id === 'times'
                  ? E.mul(x, y)
                  : E.add(x, y)
          return t.math(expr)
        })
        return {
          ...t.say('num.div.idea.prompt.which', { story }),
          input: { kind: 'choice', options },
        }
      }
    }
  },
  explain(d, t): Step[] {
    const q = quotient(d)
    const model: Step[] =
      d.form === 'bare'
        ? [
            {
              ...t.say('num.div.idea.step.question', { a: d.a, d: d.d }),
              scene: groupsScene(q, d.d),
            },
          ]
        : isShare(d)
          ? [
              {
                ...t.say('num.div.idea.step.share', { d: d.d }),
                scene: groupsScene(d.d, q),
              },
              t.say('num.div.idea.step.each', { q }),
            ]
          : [
              { ...t.say('num.div.idea.step.group', { d: d.d }), scene: jumps(q, d.d, true) },
              t.say('num.div.idea.step.jumps', { q, d: d.d }),
            ]
    if (d.form === 'which') {
      return [
        t.say('num.div.idea.step.which', { kind: d.kind, div: E.divide(E.num(d.a), E.num(d.d)) }),
        ...model,
        t.say('common.result', { result: divEq(d) }),
      ]
    }
    return [...model, thinkStep(d, t), t.say('num.div.idea.step.result', { eq: divEq(d) })]
  },
  hints(d, t): Said[] {
    const think = t.say('num.div.idea.hint.think', { a: d.a, d: d.d })
    if (d.form === 'which')
      return [t.say('num.div.idea.hint.which'), t.say('num.div.idea.hint.same')]
    if (d.form === 'bare') return [t.say('num.div.idea.hint.question', { a: d.a, d: d.d }), think]
    return [
      isShare(d) ? t.say('num.div.idea.hint.share') : t.say('num.div.idea.hint.group', { d: d.d }),
      think,
    ]
  },
  feedback(tag, d, t) {
    const which = d.form === 'which'
    switch (tag) {
      case 'num.div.idea.subtracted-once':
        return which
          ? t.say('num.div.idea.feedback.which-minus', { d: d.d })
          : t.say('num.div.idea.feedback.subtracted-once', { d: d.d })
      case 'num.div.idea.gave-divisor':
        return t.say('num.div.idea.feedback.gave-divisor', { d: d.d, kind: d.kind })
      case 'num.div.idea.multiplied':
        return which
          ? t.say('num.div.idea.feedback.which-times', { a: d.a })
          : t.say('num.div.idea.feedback.multiplied', { a: d.a, d: d.d })
      default:
        return undefined
    }
  },
})
