/**
 * Generators of nl.separable (theory.md sections 3, 6 and 7):
 * - nl.separable.present.basic: a German sentence built in Dutch from word
 *   tiles (`tiles`), the prefix at the end. Level 1 short sentences without
 *   an object, one distractor (the German prefix); level 2 with an object or a
 *   place, two (also the unsplit verb); level 3 something in front and
 *   questions, three (also a wrong verb form); level 4 with a modal or gaan,
 *   where the verb stays together; level 5 the sentence typed (`text`).
 * - nl.separable.perfect.basic: level 1 types the participle of a weak verb
 *   (`text`, ge- between prefix and stem), level 2 of a strong verb; level 3
 *   chooses hebben or zijn for a gap (`choice`); level 4 builds the sentence
 *   from tiles; level 5 types it.
 */
import type { AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  untranslated,
  type BugDef,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  asSentence,
  AUX,
  baseParticiple,
  capital,
  ending,
  finiteAt,
  isStrong,
  NL,
  participleCore,
  perfectById,
  PERFECT,
  PRESENT,
  presentById,
  subjectEnd,
  typedVariants,
  verbByInf,
  VERBS,
  type PerfSentence,
  type SepSentence,
  type SepVerb,
} from './data.ts'

const P = 'nl.separable.present'
const Q = 'nl.separable.perfect'

const nl = (t: Toolkit, words: readonly string[] | string): Said =>
  t.foreign(NL, typeof words === 'string' ? words : words.join(' '))
const text = (s: string): AnswerValue => ({ kind: 'text', text: s })
const tilesValue = (words: readonly string[]): AnswerValue => ({ kind: 'tiles', words })

/** True when `words` can be laid with `tiles` (each tile once). */
function layable(words: readonly string[], tiles: readonly string[]): boolean {
  const pool = tiles.map((x) => x.toLowerCase())
  for (const w of words) {
    const i = pool.indexOf(w.toLowerCase())
    if (i < 0) return false
    pool.splice(i, 1)
  }
  return true
}

type Mistake = { readonly tag: string; readonly words: readonly string[] }

/** Sentence bugs as tiles (only those the tiles allow) or as typed text. */
function sentenceBugs(
  correct: readonly string[],
  bugs: readonly Mistake[],
  tiles: readonly string[] | undefined,
  end: string,
): BugDef[] {
  if (tiles)
    return distinctBugs(
      tilesValue(correct),
      bugs
        .filter((b) => layable(b.words, tiles))
        .map((b) => ({ tag: b.tag, answer: tilesValue(b.words) })),
    )
  return distinctBugs(
    text(asSentence(correct, end)),
    bugs.map((b) => ({ tag: b.tag, answer: text(asSentence(b.words, end)) })),
  )
}

const replaceAt = (words: readonly string[], i: number, w: string) =>
  words.map((x, k) => (k === i ? w : x))
const insertAt = (words: readonly string[], i: number, w: readonly string[]) => [
  ...words.slice(0, i),
  ...w,
  ...words.slice(i),
]
/** The asked order's first word with a capital, as the tiles show it. */
const askedOf = (orders: readonly (readonly string[])[]) =>
  orders[0]!.map((w, i) => (i === 0 ? capital(w) : w))

// Present ----------------------------------------------------------------------------

export interface PresentData {
  readonly sentence: string
  /** The tiles in display order, distractors included; absent when typed. */
  readonly tiles?: readonly string[]
}

type PresentDistractor = 'german' | 'unsplit' | 'form' | 'base' | 'prefix'

interface PresentLevel extends LevelDef {
  readonly groups: readonly SepSentence['group'][]
  readonly distractors: readonly PresentDistractor[]
}

const endOf = (x: { question?: boolean }) => (x.question ? '?' : '.')
const sentencesOf = (groups: readonly SepSentence['group'][]) =>
  PRESENT.filter((x) => groups.includes(x.group)).map((x) => x.id)

/** The verb form a student puts in by the wrong ending rule. */
function wrongForm(verb: SepVerb, x: SepSentence): string {
  if (x.person === 'ik' || x.person === 'jijInv') return verb.t === verb.stem ? verb.inf : verb.t
  if (x.person === 'plural') return verb.t
  return verb.t === verb.stem ? verb.base : verb.stem
}

function presentDistractor(x: SepSentence, kind: PresentDistractor): string {
  const verb = verbByInf(x.verb)
  const words = x.orders[0]!
  switch (kind) {
    case 'german':
      return verb.germanPrefix ?? verb.wrongPrefix ?? verb.base
    case 'unsplit':
      return verb.prefix + words[finiteAt(x)]!
    case 'form':
      return wrongForm(verb, x)
    case 'base':
      return verb.base
    case 'prefix':
      return verb.prefix
  }
}

/** Every present mistake of theory.md section 6 that applies to a split sentence. */
function presentMistakes(x: SepSentence): Mistake[] {
  if (x.group === 'modal') return []
  const verb = verbByInf(x.verb)
  const words = x.orders[0]!
  const v = finiteAt(x)
  const finite = words[v]!
  const body = words.slice(0, -1)
  const out: Mistake[] = []
  const add = (tag: string, w: readonly string[]) => out.push({ tag: `${P}.${tag}`, words: w })
  add('not-split', replaceAt(body, v, verb.prefix + finite))
  const early = x.shape === 'straight' ? v + 1 : subjectEnd(x)
  add('prefix-early', insertAt(body, early, [verb.prefix]))
  add('infinitive', replaceAt(body, v, verb.inf))
  if (x.person === 'ik') add('t-ik', replaceAt(words, v, verb.t))
  if (x.person === 't' && !verb.stem.endsWith('t')) add('t-missing', replaceAt(words, v, verb.stem))
  if (x.person === 'jijInv') add('jij-t-inverted', replaceAt(words, v, verb.t))
  if (verb.wrongPrefix) add('prefix-wrong', replaceAt(words, words.length - 1, verb.wrongPrefix))
  if (verb.germanPrefix) add('german-word', replaceAt(words, words.length - 1, verb.germanPrefix))
  return out
}

export const presentGenerator = defineGenerator<PresentData, PresentLevel>({
  id: `${P}.basic`,
  skill: P,
  levels: [
    {
      b: -1.2,
      groups: ['short'],
      distractors: ['german'],
      names: untranslated('Kurze Sätze, die Vorsilbe am Ende'),
    },
    {
      b: -0.5,
      groups: ['object'],
      distractors: ['german', 'unsplit'],
      names: untranslated('Mit Objekt: die Vorsilbe ganz hinten'),
    },
    {
      b: 0.1,
      groups: ['front'],
      distractors: ['german', 'unsplit', 'form'],
      names: untranslated('Etwas anderes vorn, Fragen'),
    },
    {
      b: 0.7,
      groups: ['modal'],
      distractors: ['base', 'prefix', 'form'],
      names: untranslated('Mit Modalverb oder gaan: zusammen'),
    },
    {
      b: 1.3,
      groups: ['short', 'object', 'front', 'modal'],
      distractors: [],
      names: untranslated('Den Satz schreiben'),
    },
  ],
  generate(level, rng) {
    const x = presentById(rng.pick(sentencesOf(level.groups)))
    if (level.distractors.length === 0) return { sentence: x.id }
    return {
      sentence: x.id,
      tiles: rng.shuffle([
        ...askedOf(x.orders),
        ...level.distractors.map((k) => presentDistractor(x, k)),
      ]),
    }
  },
  answer(d) {
    const x = presentById(d.sentence)
    if (d.tiles)
      return { kind: 'tiles', tiles: d.tiles, accept: [askedOf(x.orders), ...x.orders.slice(1)] }
    const finite = x.orders[0]![finiteAt(x)]!
    return {
      kind: 'text',
      accept: typedVariants(x.orders, finite).map((w) => asSentence(w, endOf(x))),
    }
  },
  bugs(d): readonly BugDef[] {
    const x = presentById(d.sentence)
    return sentenceBugs(x.orders[0]!, presentMistakes(x), d.tiles, endOf(x))
  },
  render(d, t) {
    const x = presentById(d.sentence)
    const verb = verbByInf(x.verb)
    const args = { german: x.german, inf: nl(t, verb.inf) }
    if (d.tiles)
      return { ...t.say(`${P}.prompt`, args), input: { kind: 'tiles', tiles: d.tiles, lang: NL } }
    return { ...t.say(`${P}.prompt.text`, args), input: { kind: 'text', lang: NL } }
  },
  hints(d, t) {
    const x = presentById(d.sentence)
    const verb = verbByInf(x.verb)
    const args = {
      inf: nl(t, verb.inf),
      prefix: nl(t, verb.prefix),
      base: nl(t, verb.base),
      finite: nl(t, x.orders[0]![finiteAt(x)]!),
      gaan: nl(t, 'gaan'),
    }
    if (x.group === 'modal')
      return [t.say(`${P}.hint1.modal`, args), t.say(`${P}.hint2.modal`, args)]
    return [t.say(`${P}.hint1`, args), t.say(`${P}.hint2`, args)]
  },
  feedback(tag, d, t) {
    const x = presentById(d.sentence)
    const verb = verbByInf(x.verb)
    const key = tag.slice(P.length + 1)
    return t.say(`${P}.feedback.${key}`, {
      inf: nl(t, verb.inf),
      prefix: nl(t, verb.prefix),
      finite: nl(t, x.orders[0]![finiteAt(x)]!),
      german: verb.germanPrefix ?? '',
      germanInf: verb.german,
      wrong: nl(t, verb.wrongPrefix ?? ''),
      ik: nl(t, 'ik'),
      je: nl(t, 'je'),
      pronouns: nl(t, 'jij, u, hij, zij'),
    })
  },
  explain(d, t) {
    const x = presentById(d.sentence)
    const verb = verbByInf(x.verb)
    const words = x.orders[0]!
    const v = finiteAt(x)
    const args = {
      inf: nl(t, verb.inf),
      prefix: nl(t, verb.prefix),
      base: nl(t, verb.base),
      finite: nl(t, words[v]!),
      modal: nl(t, words[v]!),
      german: verb.german,
    }
    const steps: Said[] = []
    if (x.group === 'modal') {
      steps.push(t.say(`${P}.step.modal`, args))
    } else {
      steps.push(t.say(`${P}.step.split`, args))
      steps.push(
        t.say(
          x.shape === 'verbFirst'
            ? `${P}.step.question`
            : x.shape === 'fronted'
              ? `${P}.step.fronted`
              : `${P}.step.straight`,
          args,
        ),
      )
      steps.push(t.say(`${P}.step.end`, args))
    }
    steps.push(
      t.say(`${P}.step.answer`, { german: x.german, dutch: nl(t, asSentence(words, endOf(x))) }),
    )
    return steps
  },
  check(d, level) {
    const x = presentById(d.sentence)
    const problems: string[] = []
    if (!level.groups.includes(x.group)) problems.push(`${x.id} is not asked at this level`)
    const extra = d.tiles ? d.tiles.length - x.orders[0]!.length : 0
    if (extra !== level.distractors.length) problems.push(`${extra} distractors`)
    if (d.tiles && new Set(d.tiles.map((w) => w.toLowerCase())).size !== d.tiles.length)
      problems.push('repeated tiles')
    return problems
  },
})

// Perfect ----------------------------------------------------------------------------

export interface PerfectData {
  /** Participle levels: the verb asked. */
  readonly verb?: string
  /** Sentence levels: the sentence. */
  readonly sentence?: string
  /** Level 3: hebben/zijn forms in display order. */
  readonly options?: readonly string[]
  /** Level 4: the tiles in display order, distractors included. */
  readonly tiles?: readonly string[]
}

interface PerfectLevel extends LevelDef {
  readonly form: 'weak' | 'strong' | 'aux' | 'tiles' | 'text'
}

const WEAK = VERBS.filter((x) => !isStrong(x)).map((x) => x.inf)
const STRONG = VERBS.filter(isStrong).map((x) => x.inf)

/** The participle mistakes of theory.md section 6, by their rules. */
function participleMistakes(verb: SepVerb): { tag: string; text: string }[] {
  const core = participleCore(verb)
  const out: { tag: string; text: string }[] = []
  const add = (tag: string, s: string) => out.push({ tag: `${Q}.${tag}`, text: s })
  add('ge-front', `ge${verb.prefix}${core}`)
  add('ge-missing', `${verb.prefix}${core}`)
  add('ge-twice', `ge${verb.participle}`)
  if (isStrong(verb)) add('strong-weak', verb.weakGuess!)
  else if (ending(verb) === 'd') add('t-for-d', `${verb.participle.slice(0, -1)}t`)
  else add('d-for-t', `${verb.participle.slice(0, -1)}d`)
  add('german-word', verb.germanParticiple)
  return out
}

const otherAux = (x: PerfSentence) => {
  const verb = verbByInf(x.verb)
  return AUX[verb.aux === 'hebben' ? 'zijn' : 'hebben'][x.person]
}
const auxTag = (verb: SepVerb) =>
  verb.aux === 'hebben' ? `${Q}.zijn-for-hebben` : `${Q}.hebben-for-zijn`

/** Every sentence mistake: wrong auxiliary, wrong participle, prefix split off. */
function perfectMistakes(x: PerfSentence): Mistake[] {
  const verb = verbByInf(x.verb)
  const words = x.orders[0]!
  const last = words.length - 1
  const a = finiteAt(x)
  const out: Mistake[] = [{ tag: auxTag(verb), words: replaceAt(words, a, otherAux(x)) }]
  for (const m of participleMistakes(verb))
    out.push({ tag: m.tag, words: replaceAt(words, last, m.text) })
  // «Ik heb gebeld je op» and «Ik heb je gebeld op»: the prefix split off as in the present.
  const body = words.slice(0, -1)
  const after = x.shape === 'straight' ? a + 1 : subjectEnd(x)
  out.push({
    tag: `${Q}.separated`,
    words: [...insertAt(body, after, [baseParticiple(verb)]), verb.prefix],
  })
  out.push({ tag: `${Q}.separated`, words: [...body, baseParticiple(verb), verb.prefix] })
  return out
}

export const perfectGenerator = defineGenerator<PerfectData, PerfectLevel>({
  id: `${Q}.basic`,
  skill: Q,
  levels: [
    { b: -1.2, form: 'weak', names: untranslated('Partizip: regelmässige Verben') },
    { b: -0.5, form: 'strong', names: untranslated('Partizip: unregelmässige Verben') },
    { b: 0.1, form: 'aux', names: untranslated('hebben oder zijn?') },
    { b: 0.7, form: 'tiles', names: untranslated('Sätze im Perfekt bauen') },
    { b: 1.3, form: 'text', names: untranslated('Den Satz schreiben') },
  ],
  generate(level, rng) {
    if (level.form === 'weak') return { verb: rng.pick(WEAK) }
    if (level.form === 'strong') return { verb: rng.pick(STRONG) }
    const x = rng.pick(PERFECT)
    const verb = verbByInf(x.verb)
    const right = x.orders[0]![finiteAt(x)]!
    if (level.form === 'aux') return { sentence: x.id, options: rng.shuffle([right, otherAux(x)]) }
    if (level.form === 'text') return { sentence: x.id }
    // Three distractors: the other auxiliary and either the participle without ge- and the
    // German participle, or the base participle and the prefix (to split it off).
    const extra = rng.chance(0.5)
      ? [
          participleMistakes(verb).find((m) => m.tag === `${Q}.ge-missing`)!.text,
          verb.germanParticiple,
        ]
      : [baseParticiple(verb), verb.prefix]
    return { sentence: x.id, tiles: rng.shuffle([...askedOf(x.orders), otherAux(x), ...extra]) }
  },
  answer(d) {
    if (d.verb) return { kind: 'text', accept: [verbByInf(d.verb).participle] }
    const x = perfectById(d.sentence!)
    if (d.options)
      return {
        kind: 'choice',
        count: d.options.length,
        correct: d.options.indexOf(x.orders[0]![finiteAt(x)]!),
      }
    if (d.tiles)
      return { kind: 'tiles', tiles: d.tiles, accept: [askedOf(x.orders), ...x.orders.slice(1)] }
    const finite = x.orders[0]![finiteAt(x)]!
    return {
      kind: 'text',
      accept: typedVariants(x.orders, finite).map((w) => asSentence(w, endOf(x))),
    }
  },
  bugs(d): readonly BugDef[] {
    if (d.verb) {
      const verb = verbByInf(d.verb)
      return distinctBugs(
        text(verb.participle),
        participleMistakes(verb).map((m) => ({ tag: m.tag, answer: text(m.text) })),
      )
    }
    const x = perfectById(d.sentence!)
    const verb = verbByInf(x.verb)
    if (d.options) {
      const index = d.options.indexOf(otherAux(x))
      return [{ tag: auxTag(verb), answer: { kind: 'choice', index } }]
    }
    return sentenceBugs(x.orders[0]!, perfectMistakes(x), d.tiles, endOf(x))
  },
  render(d, t) {
    if (d.verb) {
      const verb = verbByInf(d.verb)
      return {
        ...t.say(`${Q}.prompt.participle`, { inf: nl(t, verb.inf), german: verb.german }),
        input: { kind: 'text', lang: NL, before: nl(t, `ik ${AUX[verb.aux].ik}`).text },
      }
    }
    const x = perfectById(d.sentence!)
    const verb = verbByInf(x.verb)
    if (d.options) {
      const gap = asSentence(replaceAt(x.orders[0]!, finiteAt(x), '___'), endOf(x))
      return {
        ...t.say(`${Q}.prompt.aux`, {
          german: x.german,
          gap: nl(t, gap),
          gapSpoken: nl(t, gap.replace('___', '…')),
        }),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, o).text) },
      }
    }
    const args = { german: x.german, inf: nl(t, verb.inf) }
    if (d.tiles)
      return { ...t.say(`${Q}.prompt`, args), input: { kind: 'tiles', tiles: d.tiles, lang: NL } }
    return { ...t.say(`${Q}.prompt.text`, args), input: { kind: 'text', lang: NL } }
  },
  hints(d, t) {
    const verb = verbByInf(d.verb ?? perfectById(d.sentence!).verb)
    const args = {
      inf: nl(t, verb.inf),
      prefix: nl(t, verb.prefix),
      base: nl(t, verb.base),
      baseParticiple: nl(t, baseParticiple(verb)),
      hebben: nl(t, 'hebben'),
      zijn: nl(t, 'zijn'),
      ge: nl(t, 'ge'),
      kofschip: nl(t, "'t kofschip"),
    }
    if (d.verb)
      return [
        t.say(`${Q}.hint1.participle`, args),
        t.say(isStrong(verb) ? `${Q}.hint2.strong` : `${Q}.hint2.weak`, args),
      ]
    if (d.options)
      return [
        t.say(`${Q}.hint1.aux`, args),
        t.say(verb.aux === 'zijn' ? `${Q}.hint2.zijn` : `${Q}.hint2.hebben`, args),
      ]
    return [t.say(`${Q}.hint1.sentence`, args), t.say(`${Q}.hint2.sentence`, args)]
  },
  feedback(tag, d, t) {
    const verb = verbByInf(d.verb ?? perfectById(d.sentence!).verb)
    const key = tag.slice(Q.length + 1)
    return t.say(`${Q}.feedback.${key}`, {
      kofschip: nl(t, "'t kofschip"),
      inf: nl(t, verb.inf),
      prefix: nl(t, verb.prefix),
      participle: nl(t, verb.participle),
      baseParticiple: nl(t, baseParticiple(verb)),
      stem: nl(t, verb.stem),
      hebben: nl(t, 'hebben'),
      zijn: nl(t, 'zijn'),
      ge: nl(t, 'ge'),
    })
  },
  explain(d, t) {
    const verb = verbByInf(d.verb ?? perfectById(d.sentence!).verb)
    const args = {
      inf: nl(t, verb.inf),
      prefix: nl(t, verb.prefix),
      base: nl(t, verb.base),
      baseParticiple: nl(t, baseParticiple(verb)),
      participle: nl(t, verb.participle),
      stem: nl(t, verb.stem),
      end: ending(verb),
      aux: nl(t, verb.aux),
      ge: nl(t, 'ge'),
      kofschip: nl(t, "'t kofschip"),
    }
    const participleSteps = [
      t.say(isStrong(verb) ? `${Q}.step.strong` : `${Q}.step.weak`, args),
      t.say(`${Q}.step.sandwich`, args),
    ]
    if (d.verb)
      return [
        ...participleSteps,
        t.say(`${Q}.step.participle`, { ...args, german: verb.germanParticiple }),
      ]
    const x = perfectById(d.sentence!)
    const auxStep = t.say(verb.aux === 'zijn' ? `${Q}.step.zijn` : `${Q}.step.hebben`, args)
    const answer = t.say(`${Q}.step.answer`, {
      german: x.german,
      dutch: nl(t, asSentence(x.orders[0]!, endOf(x))),
    })
    // The auxiliary item explains the auxiliary only; sentences also build the participle.
    return d.options ? [auxStep, answer] : [...participleSteps, auxStep, answer]
  },
  check(d, level) {
    const problems: string[] = []
    if (level.form === 'weak' && !(d.verb && WEAK.includes(d.verb))) problems.push('not weak')
    if (level.form === 'strong' && !(d.verb && STRONG.includes(d.verb))) problems.push('not strong')
    if ((level.form === 'aux') !== Boolean(d.options)) problems.push('choice and level disagree')
    if ((level.form === 'tiles') !== Boolean(d.tiles)) problems.push('tiles and level disagree')
    if (d.tiles && d.sentence) {
      const extra = d.tiles.length - perfectById(d.sentence).orders[0]!.length
      if (extra !== 3) problems.push(`${extra} distractors`)
      if (new Set(d.tiles.map((w) => w.toLowerCase())).size !== d.tiles.length)
        problems.push('repeated tiles')
    }
    return problems
  },
})

export const generators = [presentGenerator, perfectGenerator]
