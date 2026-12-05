/**
 * prob.likely (theory.md sections 3–6): sorting events into impossible,
 * possible and certain (urn or die); likely or unlikely (spinner or urn);
 * which of two urns or spinners gives the better chance, first with the same
 * total, then with different totals (share, not count); and "a die has no
 * memory". All answers are choices.
 *
 * Left out: the mistake `prob.likely.sector-count` needs sectors of different
 * sizes; the chance scene draws only equal sectors.
 */
import { E, lcm, type AnswerValue, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  type LevelDef,
  type Said,
  type Scene,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import {
  adj,
  chanceScene,
  coinScene,
  contentsSaid,
  countOf,
  dieScene,
  type Device,
  fracExpr,
  NAMES,
  numList,
  oneThing,
  type Part,
  splitRuns,
  type Tone,
  totalOf,
} from './helpers.ts'

export const LIKELY_GENERATOR = 'prob.likely.basic'

/** An event of one die: a face, below k, above k, an even number. */
export type DieEvent =
  | { readonly kind: 'face'; readonly k: number }
  | { readonly kind: 'below'; readonly k: number }
  | { readonly kind: 'above'; readonly k: number }
  | { readonly kind: 'even' }

export type LikelyData =
  /** One urn or spinner: is "a ball / sector of tone `ask`" impossible … certain? */
  | {
      readonly form: 'scale'
      readonly scale: 'words' | 'likely'
      readonly device: Device
      readonly parts: readonly Part[]
      readonly ask: Tone
    }
  /** One die: impossible, possible or certain. */
  | { readonly form: 'die'; readonly event: DieEvent }
  /** Two urns or spinners A and B: where is tone a more likely? */
  | {
      readonly form: 'compare'
      readonly device: Device
      readonly a: readonly Part[]
      readonly b: readonly Part[]
    }
  /** After `times` equal results in a row: is that result now less likely? */
  | {
      readonly form: 'memory'
      readonly name: string
      readonly device: 'die' | 'coin'
      readonly outcome: number
      readonly times: number
    }

type Stage = 'words' | 'likely' | 'same' | 'different' | 'memory'

interface LikelyLevel extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly LikelyLevel[] = [
  {
    b: -1.2,
    stage: 'words',
    names: localized(
      'Unmöglich, möglich, sicher',
      'Impossible, possible, certain',
      'Impossibile, possibile, certo',
      'Impossible, possible, certain',
      'Nunpussaivel, pussaivel, segir',
    ),
  },
  {
    b: -0.5,
    stage: 'likely',
    names: localized(
      'Wahrscheinlich oder unwahrscheinlich',
      'Probable ou peu probable',
      'Probabile o poco probabile',
      'Likely or unlikely',
      'Probabel u improbabel',
    ),
  },
  {
    b: 0.2,
    stage: 'same',
    names: localized(
      'Chancen vergleichen, gleich viele',
      'Comparer des chances, même total',
      'Confrontare probabilità, stesso totale',
      'Comparing chances, same total',
      'Cumparegliar schanzas, medem total',
    ),
  },
  {
    b: 0.8,
    stage: 'different',
    names: localized(
      'Chancen vergleichen, verschieden viele',
      'Comparer des chances, totaux différents',
      'Confrontare probabilità, totali diversi',
      'Comparing chances, different totals',
      'Cumparegliar schanzas, totals differents',
    ),
  },
  {
    b: 1.3,
    stage: 'memory',
    names: localized(
      'Der Würfel hat kein Gedächtnis',
      'Le dé n’a pas de mémoire',
      'Il dado non ha memoria',
      'A die has no memory',
      'Il dad n’ha nagina memoria',
    ),
  },
]

// Options -----------------------------------------------------------------------------

const WORDS = ['impossible', 'possible', 'certain'] as const
const SCALE = ['impossible', 'unlikely', 'likely', 'certain'] as const
const COMPARE = ['a', 'b', 'same'] as const
type MemoryOption = 'less' | 'same' | 'more'

/** Memory options: the order turns with the data so "same" is not always in the middle. */
const memoryOptions = (times: number): readonly MemoryOption[] =>
  times % 2 === 0 ? ['less', 'same', 'more'] : ['same', 'less', 'more']

/** Favourable and possible outcomes of a scale or die item. */
function counts(d: LikelyData): { f: number; total: number } {
  switch (d.form) {
    case 'scale':
      return { f: countOf(d.parts, d.ask), total: totalOf(d.parts) }
    case 'die':
      return { f: dieFaces(d.event).length, total: 6 }
    default:
      return { f: 0, total: 1 }
  }
}

export function dieFaces(e: DieEvent): number[] {
  const all = [1, 2, 3, 4, 5, 6]
  switch (e.kind) {
    case 'face':
      return all.filter((x) => x === e.k)
    case 'below':
      return all.filter((x) => x < e.k)
    case 'above':
      return all.filter((x) => x > e.k)
    case 'even':
      return all.filter((x) => x % 2 === 0)
  }
}

type Verdict = (typeof SCALE)[number] | 'possible'

function verdict(d: LikelyData): Verdict {
  const { f, total } = counts(d)
  if (f === 0) return 'impossible'
  if (f === total) return 'certain'
  if (d.form === 'scale' && d.scale === 'likely') return 2 * f > total ? 'likely' : 'unlikely'
  return 'possible'
}

/** Which urn gives the better chance for tone a: 'a', 'b' or 'same'. */
function better(d: Extract<LikelyData, { form: 'compare' }>): (typeof COMPARE)[number] {
  const pa = countOf(d.a, 'a') * totalOf(d.b)
  const pb = countOf(d.b, 'a') * totalOf(d.a)
  return pa > pb ? 'a' : pb > pa ? 'b' : 'same'
}

function optionsOf(d: LikelyData): readonly string[] {
  switch (d.form) {
    case 'scale':
      return d.scale === 'words' ? WORDS : SCALE
    case 'die':
      return WORDS
    case 'compare':
      return COMPARE
    case 'memory':
      return memoryOptions(d.times)
  }
}

function correctIndex(d: LikelyData): number {
  const options = optionsOf(d)
  switch (d.form) {
    case 'scale':
    case 'die':
      return options.indexOf(verdict(d))
    case 'compare':
      return options.indexOf(better(d))
    case 'memory':
      return options.indexOf('same')
  }
}

// Generation --------------------------------------------------------------------------

function wordsItem(rng: Rng): LikelyData {
  const target = rng.pick(['impossible', 'possible', 'certain'] as const)
  if (rng.chance(0.5)) {
    const event: DieEvent =
      target === 'impossible'
        ? rng.pick<DieEvent>([
            { kind: 'face', k: rng.int(7, 9) },
            { kind: 'above', k: rng.int(6, 8) },
            { kind: 'below', k: 1 },
          ])
        : target === 'certain'
          ? rng.pick<DieEvent>([
              { kind: 'below', k: rng.int(7, 10) },
              { kind: 'above', k: 0 },
            ])
          : rng.pick<DieEvent>([
              { kind: 'face', k: rng.int(1, 6) },
              { kind: 'below', k: rng.int(2, 6) },
              { kind: 'above', k: rng.int(1, 5) },
              { kind: 'even' },
            ])
    return { form: 'die', event }
  }
  const [x, y, z] = rng.sample(['a', 'b', 'c'] as const, 3) as [Tone, Tone, Tone]
  if (target === 'certain')
    return {
      form: 'scale',
      scale: 'words',
      device: 'urn',
      parts: [{ tone: x, count: rng.int(3, 10) }],
      ask: x,
    }
  const parts = [
    { tone: x, count: rng.int(2, 6) },
    { tone: y, count: rng.int(1, 6) },
  ]
  return {
    form: 'scale',
    scale: 'words',
    device: 'urn',
    parts,
    ask: target === 'possible' ? rng.pick([x, y]) : z,
  }
}

function likelyItem(rng: Rng): LikelyData {
  const device: Device = rng.chance(0.6) ? 'spinner' : 'urn'
  const total = device === 'spinner' ? rng.pick([6, 8, 10, 12]) : rng.int(5, 12)
  let f = rng.int(1, total - 1)
  if (2 * f === total) f += rng.pick([-1, 1])
  const ask: Tone = rng.pick(['a', 'b'] as const)
  const other: Tone = ask === 'a' ? 'b' : 'a'
  const parts =
    device === 'spinner' && total - f >= 2 && f >= 2 && rng.chance(0.5)
      ? interleave(rng, ask, f, other, total - f)
      : [
          { tone: 'a' as const, count: ask === 'a' ? f : total - f },
          { tone: 'b' as const, count: ask === 'a' ? total - f : f },
        ]
  return { form: 'scale', scale: 'likely', device, parts, ask }
}

/** Sectors of two tones in alternating runs (at most 8 parts). */
function interleave(rng: Rng, x: Tone, fx: number, y: Tone, fy: number): Part[] {
  const runs = rng.int(2, Math.min(3, fx, fy))
  const rx = splitRuns(rng, fx, runs)
  const ry = splitRuns(rng, fy, runs)
  return rx.flatMap((c, i) => [
    { tone: x, count: c },
    { tone: y, count: ry[i]! },
  ])
}

const urnOf = (fav: number, other: number): Part[] => [
  { tone: 'a', count: fav },
  { tone: 'b', count: other },
]

function sameItem(rng: Rng): LikelyData {
  const device: Device = rng.chance(0.5) ? 'spinner' : 'urn'
  const total = device === 'spinner' ? rng.pick([4, 6, 8, 10, 12]) : rng.int(4, 12)
  const [fa, fb] = rng.sample(
    Array.from({ length: total - 1 }, (_, i) => i + 1),
    2,
  ) as [number, number]
  return { form: 'compare', device, a: urnOf(fa, total - fa), b: urnOf(fb, total - fb) }
}

function differentItem(rng: Rng): LikelyData {
  const device: Device = rng.chance(0.65) ? 'urn' : 'spinner'
  const totals = device === 'spinner' ? [3, 4, 5, 6, 8, 10, 12] : [3, 4, 5, 6, 7, 8, 9, 10, 12]
  const kind = rng.weighted([
    ['trap', 6],
    ['equal', 2],
    ['plain', 2],
  ] as const)
  let small: [number, number] = [3, 4]
  let big: [number, number] = [4, 10]
  for (let i = 0; i < 100; i++) {
    const ns = rng.pick(totals.slice(0, -2))
    const nb = rng.pick(totals.filter((x) => x > ns + 1))
    const fs = rng.int(1, ns - 1)
    if (kind === 'equal') {
      if ((fs * nb) % ns !== 0) continue
      small = [fs, ns]
      big = [(fs * nb) / ns, nb]
      break
    }
    const fb = rng.int(fs + 1, nb - 1)
    if (fb <= fs || fb * ns === fs * nb) continue
    const bigWins = fb * ns > fs * nb
    if ((kind === 'trap') === bigWins) continue
    small = [fs, ns]
    big = [fb, nb]
    break
  }
  const sa = urnOf(small[0], small[1] - small[0])
  const sb = urnOf(big[0], big[1] - big[0])
  return rng.chance(0.5)
    ? { form: 'compare', device, a: sa, b: sb }
    : { form: 'compare', device, a: sb, b: sa }
}

function memoryItem(rng: Rng): LikelyData {
  const device = rng.chance(0.7) ? 'die' : 'coin'
  return {
    form: 'memory',
    name: rng.pick(NAMES),
    device,
    outcome: device === 'die' ? rng.int(1, 6) : rng.int(0, 1),
    times: rng.int(3, 6),
  }
}

// Text -------------------------------------------------------------------------------

const deviceScene = (device: Device, parts: readonly Part[]): Scene => chanceScene(device, parts)

function dieEventSaid(t: Toolkit, e: DieEvent): Said {
  return t.say(`prob.die.${e.kind}`, 'k' in e ? { k: e.k } : {})
}

function optionTexts(t: Toolkit, d: LikelyData): string[] {
  const options = optionsOf(d)
  if (d.form === 'compare')
    return options.map((o) => t.msg(`prob.likely.option.${o}`, { device: d.device }))
  if (d.form === 'memory')
    return options.map((o) =>
      t.msg(`prob.likely.option.${o}.${d.device}`, {
        outcome: d.outcome,
        side: d.outcome === 0 ? 'h' : 't',
      }),
    )
  return options.map((o) => t.msg(`prob.word.${o}`))
}

const shareStep = (t: Toolkit, device: Device, name: string, parts: readonly Part[]): Said =>
  t.say('prob.likely.step.share', {
    name,
    device,
    f: countOf(parts, 'a'),
    total: totalOf(parts),
    adj: adj(t, 'a'),
    p: fracExpr(countOf(parts, 'a'), totalOf(parts)),
  })

export const likelyGenerator = defineGenerator<LikelyData, LikelyLevel>({
  id: LIKELY_GENERATOR,
  skill: 'prob.likely',
  levels: LEVELS,
  generate(level, rng): LikelyData {
    switch (level.stage) {
      case 'words':
        return wordsItem(rng)
      case 'likely':
        return likelyItem(rng)
      case 'same':
        return sameItem(rng)
      case 'different':
        return differentItem(rng)
      case 'memory':
        return memoryItem(rng)
    }
  },
  check(d, level) {
    const problems: string[] = []
    const forms: Record<Stage, readonly LikelyData['form'][]> = {
      words: ['scale', 'die'],
      likely: ['scale'],
      same: ['compare'],
      different: ['compare'],
      memory: ['memory'],
    }
    if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} is not in the level`)
    if (d.form === 'scale') {
      const { f, total } = counts(d)
      if (total < 3 || total > 12) problems.push('3 to 12 balls or sectors')
      if (level.stage === 'likely' && (f === 0 || f === total || 2 * f === total))
        problems.push('likely or unlikely, not even, impossible or certain')
    }
    if (d.form === 'compare') {
      const na = totalOf(d.a)
      const nb = totalOf(d.b)
      const fa = countOf(d.a, 'a')
      const fb = countOf(d.b, 'a')
      if (fa === 0 || fb === 0 || fa === na || fb === nb) problems.push('both urns mixed')
      if (level.stage === 'same' && (na !== nb || fa === fb))
        problems.push('same total, different counts')
      if (level.stage === 'different' && (na === nb || fa === fb))
        problems.push('different totals and counts')
      if (na > 12 || nb > 12) problems.push('at most 12 balls or sectors')
    }
    if (d.form === 'memory' && (d.times < 3 || d.times > 6)) problems.push('3 to 6 in a row')
    return problems
  },
  answer: (d) => ({ kind: 'choice', count: optionsOf(d).length, correct: correctIndex(d) }),
  bugs(d) {
    const correct: AnswerValue = { kind: 'choice', index: correctIndex(d) }
    const options = optionsOf(d)
    const pick = (tag: string, option: string) => {
      const index = options.indexOf(option)
      return index >= 0 ? { tag, answer: { kind: 'choice' as const, index } } : undefined
    }
    switch (d.form) {
      case 'scale':
      case 'die': {
        const { f, total } = counts(d)
        return distinctBugs(correct, [
          2 * f > total && f < total
            ? pick('prob.likely.possible-as-certain', 'certain')
            : undefined,
        ])
      }
      case 'compare': {
        const fa = countOf(d.a, 'a')
        const fb = countOf(d.b, 'a')
        const more = fa > fb ? 'a' : 'b'
        return distinctBugs(correct, [
          better(d) !== more ? pick('prob.likely.more-balls-better', more) : undefined,
        ])
      }
      case 'memory':
        return distinctBugs(correct, [pick('prob.likely.due-outcome', 'less')])
    }
  },
  render(d, t) {
    const options = optionTexts(t, d)
    switch (d.form) {
      case 'scale':
        return {
          ...t.say(`prob.likely.prompt.${d.device}`, {
            contents: contentsSaid(t, d.device, d.parts),
            thing: oneThing(t, d.device, d.ask),
          }),
          scenes: [deviceScene(d.device, d.parts)],
          input: { kind: 'choice', options },
        }
      case 'die':
        return {
          ...t.say('prob.likely.prompt.die', { event: dieEventSaid(t, d.event) }),
          scenes: [dieScene()],
          input: { kind: 'choice', options },
        }
      case 'compare':
        return {
          ...t.say('prob.likely.prompt.compare', {
            device: d.device,
            thing: oneThing(t, d.device, 'a'),
          }),
          scenes: [deviceScene(d.device, d.a), deviceScene(d.device, d.b)],
          input: { kind: 'choice', options },
        }
      case 'memory':
        return {
          ...t.say(`prob.likely.prompt.memory.${d.device}`, {
            name: d.name,
            times: d.times,
            outcome: d.outcome,
            side: d.outcome === 0 ? 'h' : 't',
          }),
          scenes: [
            d.device === 'die'
              ? dieScene([d.outcome])
              : coinScene(Array.from({ length: Math.min(d.times, 3) }, () => d.outcome)),
          ],
          input: { kind: 'choice', options },
        }
    }
  },
  explain(d, t): Step[] {
    switch (d.form) {
      case 'scale':
      case 'die': {
        const { f, total } = counts(d)
        const first: Step =
          d.form === 'scale'
            ? {
                ...t.say(`prob.likely.step.count.${d.device}`, {
                  total,
                  f,
                  adj: adj(t, d.ask),
                }),
                scene: deviceScene(d.device, d.parts),
              }
            : t.say('prob.likely.step.die', {
                f,
                list: f > 0 ? numList(t, dieFaces(d.event)) : '–',
              })
        return [first, t.say('prob.likely.step.verdict', { verdict: verdict(d), f, total })]
      }
      case 'compare': {
        const na = totalOf(d.a)
        const nb = totalOf(d.b)
        const fa = countOf(d.a, 'a')
        const fb = countOf(d.b, 'a')
        const steps: Step[] = [
          { ...shareStep(t, d.device, 'A', d.a), scene: deviceScene(d.device, d.a) },
          { ...shareStep(t, d.device, 'B', d.b), scene: deviceScene(d.device, d.b) },
        ]
        if (na !== nb) {
          const common = lcm(na, nb)
          const widen = (f: number, total: number) =>
            total === common
              ? fracExpr(f, total)
              : E.eq(fracExpr(f, total), fracExpr((f * common) / total, common))
          steps.push(t.say('prob.likely.step.common', { a: widen(fa, na), b: widen(fb, nb) }))
        }
        steps.push(t.say('prob.likely.step.better', { better: better(d), device: d.device }))
        return steps
      }
      case 'memory':
        return [
          t.say('prob.likely.step.memory', { device: d.device }),
          t.say(`prob.likely.step.memory.${d.device}`, {
            outcome: d.outcome,
            side: d.outcome === 0 ? 'h' : 't',
            p: d.device === 'die' ? fracExpr(1, 6) : fracExpr(1, 2),
          }),
        ]
    }
  },
  hints(d, t): Said[] {
    switch (d.form) {
      case 'scale':
        return [
          t.say(`prob.likely.hint.${d.scale}`),
          t.say(`prob.likely.hint.count.${d.device}`, { adj: adj(t, d.ask, 'en') }),
        ]
      case 'die':
        return [t.say('prob.likely.hint.words'), t.say('prob.likely.hint.die')]
      case 'compare':
        return [
          t.say('prob.likely.hint.share'),
          t.say('prob.likely.hint.fractions', {
            a: fracExpr(countOf(d.a, 'a'), totalOf(d.a)),
            b: fracExpr(countOf(d.b, 'a'), totalOf(d.b)),
          }),
        ]
      case 'memory':
        return [
          t.say('prob.likely.hint.memory', { device: d.device }),
          t.say('prob.likely.hint.single', { device: d.device }),
        ]
    }
  },
  feedback(tag, d, t) {
    if (tag === 'prob.likely.possible-as-certain') {
      const { f, total } = counts(d)
      return t.say('prob.likely.feedback.possible-as-certain', { other: total - f })
    }
    if (tag === 'prob.likely.more-balls-better' && d.form === 'compare') {
      const moreIsA = countOf(d.a, 'a') > countOf(d.b, 'a')
      const parts = moreIsA ? d.a : d.b
      return t.say('prob.likely.feedback.more-balls-better', {
        name: moreIsA ? 'A' : 'B',
        device: d.device,
        other: countOf(parts, 'b'),
        p: fracExpr(countOf(parts, 'a'), totalOf(parts)),
      })
    }
    if (tag === 'prob.likely.due-outcome' && d.form === 'memory')
      return t.say('prob.likely.feedback.due-outcome', { device: d.device })
    return undefined
  },
})
