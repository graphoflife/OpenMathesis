/**
 * Generators of nl.present (theory.md sections 4 and 7):
 * - nl.present.stem.basic: "Wie heisst der Stamm von «lopen»?", typed (`text`).
 *   Level 1 verbs where only -en goes (group A), level 2 with a doubled vowel
 *   (A, B), level 3 the single consonant and v/z → f/s (C, D), level 4 all
 *   groups with gaan, doen, zien (A–E).
 * - nl.present.endings.basic: a Dutch sentence with a gap for the verb, the
 *   infinitive and the German sentence given. Level 1 chooses among stem,
 *   stem + t and infinitive (`choice`) for ik and the plural; level 2 types
 *   the same; level 3 types all persons; level 4 verbs whose stem ends in t
 *   or d and gaan, staan, doen, zien.
 * - nl.present.inversion.basic: a German question built in Dutch from word
 *   tiles (`tiles`). Level 1 only jij/je with one distractor, level 2 jij,
 *   u, hij, zij with two, level 3 also gaan/doen and d stems with three;
 *   level 4 types the question for a Dutch statement (`text`).
 */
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
  column,
  dutchQuestion,
  dutchStatement,
  endingClass,
  form,
  frameById,
  frameVerb,
  FRAMES,
  germanQuestion,
  germanStatement,
  NL,
  pronoun,
  questionWords,
  verbByInf,
  VERBS,
  withoutEn,
  type EndingClass,
  type Frame,
  type Person,
  type Verb,
} from './verbs.ts'

const S = 'nl.present.stem'
const E = 'nl.present.endings'
const I = 'nl.present.inversion'

const nl = (t: Toolkit, text: string): Said => t.foreign(NL, text)
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const text = (s: string) => ({ kind: 'text' as const, text: s })

/** The Dutch pronouns as message arguments, marked for the Dutch voice. */
const pronouns = (t: Toolkit) => ({
  ik: nl(t, 'ik'),
  jij: nl(t, 'jij'),
  je: nl(t, 'je'),
  u: nl(t, 'u'),
  hij: nl(t, 'hij'),
  zij: nl(t, 'zij'),
  wij: nl(t, 'wij'),
  jullie: nl(t, 'jullie'),
})

// Stem -------------------------------------------------------------------------------

export interface StemData {
  readonly verb: string
}

interface StemLevel extends LevelDef {
  readonly groups: readonly string[]
}

const stemVerbs = (groups: readonly string[]) =>
  VERBS.filter((x) => x.group !== undefined && groups.includes(x.group)).map((x) => x.inf)

/** The stem's main rule for the second hint and the explanation. */
const mainRule = (verb: Verb) =>
  verb.rules.includes('short')
    ? 'short'
    : verb.rules.includes('vz')
      ? 'vz'
      : (verb.rules[0] ?? 'none')

export const stemGenerator = defineGenerator<StemData, StemLevel>({
  id: `${S}.basic`,
  skill: S,
  levels: [
    { b: -1.2, groups: ['A'], names: untranslated('Nur -en weg') },
    { b: -0.4, groups: ['A', 'B'], names: untranslated('Langer Vokal doppelt') },
    { b: 0.4, groups: ['C', 'D'], names: untranslated('Doppelkonsonant, v und z') },
    { b: 1.1, groups: ['A', 'B', 'C', 'D', 'E'], names: untranslated('Alle Verben') },
  ],
  generate: (level, rng) => ({ verb: rng.pick(stemVerbs(level.groups)) }),
  answer: (d) => ({ kind: 'text', accept: [verbByInf(d.verb).stem] }),
  bugs(d): readonly BugDef[] {
    const verb = verbByInf(d.verb)
    const raw = withoutEn(verb)
    const bugs: BugDef[] = []
    if (verb.group === 'B') bugs.push({ tag: `${S}.single-vowel`, answer: text(raw) })
    if (verb.group === 'C') bugs.push({ tag: `${S}.double-consonant-kept`, answer: text(raw) })
    if (verb.group === 'D') {
      bugs.push({ tag: `${S}.v-z-kept`, answer: text(raw) })
      if (verb.rules.includes('vowel')) {
        // leven: "leev" (vowel doubled, v kept) and "lef" (v changed, vowel single).
        bugs.push({ tag: `${S}.v-z-kept`, answer: text(verb.stem.slice(0, -1) + raw.slice(-1)) })
        bugs.push({
          tag: `${S}.single-vowel`,
          answer: text(raw.slice(0, -1) + verb.stem.slice(-1)),
        })
      }
    }
    bugs.push({ tag: `${S}.infinitive`, answer: text(verb.inf) })
    return distinctBugs(text(verb.stem), bugs)
  },
  render(d, t) {
    const verb = verbByInf(d.verb)
    return {
      ...t.say(`${S}.prompt`, { inf: nl(t, verb.inf), german: verb.german }),
      input: { kind: 'text', lang: NL },
    }
  },
  hints(d, t) {
    const verb = verbByInf(d.verb)
    return [t.say(`${S}.hint1`), t.say(`${S}.hint2.${mainRule(verb)}`, { inf: nl(t, verb.inf) })]
  },
  feedback(tag, d, t) {
    const verb = verbByInf(d.verb)
    const key = tag.slice(S.length + 1)
    return t.say(`${S}.feedback.${key}`, { inf: nl(t, verb.inf), stem: nl(t, verb.stem) })
  },
  explain(d, t) {
    const verb = verbByInf(d.verb)
    const args = { inf: nl(t, verb.inf), raw: nl(t, withoutEn(verb)), stem: nl(t, verb.stem) }
    const steps: Said[] = []
    if (verb.rules.includes('short')) steps.push(t.say(`${S}.step.short`, args))
    else {
      steps.push(t.say(`${S}.step.remove`, args))
      if (verb.rules.length === 0) steps.push(t.say(`${S}.step.none`, args))
      for (const rule of verb.rules) steps.push(t.say(`${S}.step.${rule}`, args))
    }
    steps.push(t.say(`${S}.step.answer`, { ...args, ik: nl(t, `ik ${verb.stem}`) }))
    return steps
  },
  check: (d, level) =>
    stemVerbs(level.groups).includes(d.verb) ? [] : [`${d.verb} is not asked at this level`],
})

// Endings ----------------------------------------------------------------------------

export interface EndingsData {
  readonly frame: string
  readonly person: Person
  /** Level 1: the three forms in display order. */
  readonly options?: readonly string[]
}

interface EndingsLevel extends LevelDef {
  readonly persons: readonly Person[]
  readonly classes: readonly EndingClass[]
  readonly choice?: boolean
}

const FIRST_PERSONS: readonly Person[] = ['ik', 'ik', 'wij', 'we', 'jullie', 'zijPl']
const ALL_PERSONS: readonly Person[] = [
  'ik',
  'jij',
  'je',
  'u',
  'hij',
  'zij',
  'wij',
  'we',
  'jullie',
  'zijPl',
]
/** All persons, the t-column twice as often (it is where the mistakes are). */
const SINGULAR_WEIGHTED: readonly Person[] = [...ALL_PERSONS, 'jij', 'je', 'u', 'hij', 'zij']

const framesOf = (classes: readonly EndingClass[]) =>
  FRAMES.filter((fr) => classes.includes(endingClass(frameVerb(fr))))

export const endingsGenerator = defineGenerator<EndingsData, EndingsLevel>({
  id: `${E}.basic`,
  skill: E,
  levels: [
    {
      b: -1.2,
      persons: FIRST_PERSONS,
      classes: ['plain'],
      choice: true,
      names: untranslated('ik und Mehrzahl, auswählen'),
    },
    {
      b: -0.5,
      persons: FIRST_PERSONS,
      classes: ['plain'],
      names: untranslated('ik und Mehrzahl, schreiben'),
    },
    {
      b: 0.2,
      persons: SINGULAR_WEIGHTED,
      classes: ['plain'],
      names: untranslated('Alle Personen'),
    },
    {
      b: 0.9,
      persons: SINGULAR_WEIGHTED,
      classes: ['t', 'd', 'short'],
      names: untranslated('Stamm auf t oder d; gaan, doen, zien'),
    },
  ],
  generate(level, rng) {
    const frame = rng.pick(framesOf(level.classes))
    const person = rng.pick(level.persons)
    if (!level.choice) return { frame: frame.id, person }
    const verb = frameVerb(frame)
    return { frame: frame.id, person, options: rng.shuffle([verb.stem, verb.t, verb.inf]) }
  },
  answer(d) {
    const verb = frameVerb(frameById(d.frame))
    const right = form(verb, d.person)
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(right) }
    return { kind: 'text', accept: [right] }
  },
  bugs(d): readonly BugDef[] {
    const verb = frameVerb(frameById(d.frame))
    const right = form(verb, d.person)
    const cls = endingClass(verb)
    const p = d.person
    const col = column(p)
    const bugs: { tag: string; text: string }[] = []
    const add = (tag: string, s: string) => bugs.push({ tag: `${E}.${tag}`, text: s })
    if (p === 'ik') {
      if (cls !== 'short') add('ik-e', `${verb.stem}e`)
      if (cls !== 't') add('ik-t', verb.t)
    }
    if (col !== 'plural') add('infinitive-singular', verb.inf)
    if (col === 't') {
      if (cls === 't') add('double-t', `${verb.stem}t`)
      if (cls === 'd') add('d-dropped', `${verb.stem.slice(0, -1)}t`)
      if (cls !== 't') {
        if (p === 'jij' || p === 'je') add('jij-no-t', verb.stem)
        else if (p === 'u') add('u-no-t', verb.stem)
        else add('hij-no-t', verb.stem)
      }
      if ((p === 'jij' || p === 'je') && cls !== 'short') add('jij-st', `${verb.stem}st`)
    }
    if (col === 'plural') add('plural-t', verb.t)
    if (d.options) {
      const out: BugDef[] = []
      for (const b of bugs) {
        const index = d.options.indexOf(b.text)
        if (
          index >= 0 &&
          b.text !== right &&
          !out.some((o) => o.answer.kind === 'choice' && o.answer.index === index)
        )
          out.push({ tag: b.tag, answer: { kind: 'choice', index } })
      }
      return out
    }
    return distinctBugs(
      text(right),
      bugs.map((b) => ({ tag: b.tag, answer: text(b.text) })),
    )
  },
  render(d, t) {
    const frame = frameById(d.frame)
    const verb = frameVerb(frame)
    const who =
      d.person === 'u' ? t.msg(`${E}.polite`) : d.person === 'zijPl' ? t.msg(`${E}.plural`) : ''
    const subject = capital(pronoun(d.person))
    const german = germanStatement(frame, d.person).replace(' ', `${who} `)
    const args = { inf: nl(t, verb.inf), german }
    if (d.options)
      return {
        ...t.say(`${E}.prompt.choice`, {
          ...args,
          gap: nl(t, `${subject} ___ ${frame.rest}.`),
          gapSpoken: nl(t, `${subject} … ${frame.rest}.`),
        }),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, o).text) },
      }
    return {
      ...t.say(`${E}.prompt`, args),
      input: {
        kind: 'text',
        lang: NL,
        before: nl(t, subject).text,
        after: nl(t, `${frame.rest}.`).text,
      },
    }
  },
  hints(d, t) {
    const verb = frameVerb(frameById(d.frame))
    const cls = endingClass(verb)
    const col = column(d.person)
    const args = { ...pronouns(t), inf: nl(t, verb.inf), pron: nl(t, pronoun(d.person)) }
    const second =
      col === 'stem'
        ? 'ik'
        : col === 'plural'
          ? 'plural'
          : cls === 't'
            ? 't-stem'
            : cls === 'd'
              ? 'd-stem'
              : d.person === 'u'
                ? 'u'
                : d.person === 'jij' || d.person === 'je'
                  ? 'jij'
                  : 'hij'
    return [t.say(`${E}.hint1`, args), t.say(`${E}.hint2.${second}`, args)]
  },
  feedback(tag, d, t) {
    const verb = frameVerb(frameById(d.frame))
    const key = tag.slice(E.length + 1)
    return t.say(`${E}.feedback.${key}`, {
      ...pronouns(t),
      inf: nl(t, verb.inf),
      pron: nl(t, pronoun(d.person)),
      right: nl(t, `${pronoun(d.person)} ${form(verb, d.person)}`),
    })
  },
  explain(d, t) {
    const frame = frameById(d.frame)
    const verb = frameVerb(frame)
    const cls = endingClass(verb)
    const col = column(d.person)
    const args = {
      ...pronouns(t),
      inf: nl(t, verb.inf),
      stem: nl(t, verb.stem),
      pron: nl(t, pronoun(d.person)),
      form: nl(t, form(verb, d.person)),
    }
    const rule =
      col === 'stem'
        ? 'ik'
        : col === 'plural'
          ? 'plural'
          : cls === 'plain'
            ? 't'
            : cls === 'short'
              ? 't-short'
              : `t-${cls}`
    return [
      t.say(`${E}.step.stem`, args),
      t.say(`${E}.step.${rule}`, args),
      t.say(`${E}.step.answer`, {
        dutch: nl(t, dutchStatement(frame, d.person)),
        german: germanStatement(frame, d.person),
      }),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    const frame = frameById(d.frame)
    if (!level.classes.includes(endingClass(frameVerb(frame))))
      problems.push(`${d.frame} is not asked at this level`)
    if (!level.persons.includes(d.person)) problems.push(`${d.person} is not asked at this level`)
    if (Boolean(level.choice) !== Boolean(d.options)) problems.push('choice and level disagree')
    if (d.options && new Set(d.options).size !== 3) problems.push('options not distinct')
    return problems
  },
})

// Inversion --------------------------------------------------------------------------

export interface InversionData {
  readonly frame: string
  readonly person: Person
  /** The tiles in display order, distractors included; absent for the typed level. */
  readonly tiles?: readonly string[]
}

interface InversionLevel extends LevelDef {
  readonly persons: readonly Person[]
  readonly classes: readonly EndingClass[]
  /** Distractor tiles; 0 means the question is typed. */
  readonly distractors: number
}

const isJij = (p: Person) => p === 'jij' || p === 'je'
const INV_SINGULAR: readonly Person[] = ['jij', 'je', 'jij', 'je', 'u', 'hij', 'zij']
const INV_CLASSES: readonly EndingClass[] = ['plain', 'd', 'short']

/** Inversion frames: no stems ending in t (nothing visible changes) and no houden (check). */
const inversionFrames = (classes: readonly EndingClass[]) =>
  framesOf(classes).filter((fr) => fr.verb !== 'houden')

/** The wrong tiles: the other verb form, the infinitive, a pronoun of the other kind. */
function distractorTiles(frame: Frame, p: Person): string[] {
  const verb = frameVerb(frame)
  return isJij(p)
    ? [capital(verb.t), verb.inf, 'u']
    : [capital(verb.stem), verb.inf, p === 'u' ? 'jij' : 'je']
}

/** The question with the statement's pronoun, and for jij/je the other one too. */
function acceptedQuestions(frame: Frame, p: Person): string[][] {
  const main = questionWords(frame, p)
  if (!isJij(p)) return [main]
  return [main, questionWords(frame, p === 'jij' ? 'je' : 'jij')]
}

export const inversionGenerator = defineGenerator<InversionData, InversionLevel>({
  id: `${I}.basic`,
  skill: I,
  levels: [
    {
      b: -1.0,
      persons: ['jij', 'je'],
      classes: ['plain'],
      distractors: 1,
      names: untranslated('Fragen mit jij und je'),
    },
    {
      b: -0.2,
      persons: INV_SINGULAR,
      classes: ['plain'],
      distractors: 2,
      names: untranslated('jij, u, hij und zij'),
    },
    {
      b: 0.5,
      persons: INV_SINGULAR,
      classes: INV_CLASSES,
      distractors: 3,
      names: untranslated('Mehr Verben, mehr falsche Wörter'),
    },
    {
      b: 1.2,
      persons: INV_SINGULAR,
      classes: INV_CLASSES,
      distractors: 0,
      names: untranslated('Die Frage schreiben'),
    },
  ],
  generate(level, rng) {
    const frame = rng.pick(inversionFrames(level.classes))
    const person = rng.pick(level.persons)
    if (level.distractors === 0) return { frame: frame.id, person }
    const tiles = [
      ...questionWords(frame, person),
      ...distractorTiles(frame, person).slice(0, level.distractors),
    ]
    return { frame: frame.id, person, tiles: rng.shuffle(tiles) }
  },
  answer(d) {
    const frame = frameById(d.frame)
    if (d.tiles) return { kind: 'tiles', tiles: d.tiles, accept: [questionWords(frame, d.person)] }
    return {
      kind: 'text',
      accept: acceptedQuestions(frame, d.person).map((w) => `${w.join(' ')}?`),
    }
  },
  bugs(d): readonly BugDef[] {
    const frame = frameById(d.frame)
    const verb = frameVerb(frame)
    const rest = frame.rest.split(' ')
    const variants: { tag: string; words: string[] }[] = []
    const pronounsAsked = isJij(d.person) ? (d.tiles ? [d.person] : ['jij', 'je']) : [d.person]
    for (const p of pronounsAsked) {
      if (isJij(d.person))
        variants.push({ tag: `${I}.t-kept`, words: [capital(verb.t), p, ...rest] })
      else variants.push({ tag: `${I}.t-dropped`, words: [capital(verb.stem), p, ...rest] })
      variants.push({ tag: `${I}.statement-order`, words: [capital(p), verb.t, ...rest] })
    }
    if (d.tiles) {
      const correct = { kind: 'tiles' as const, words: questionWords(frame, d.person) }
      return distinctBugs(
        correct,
        variants.map((b) => ({ tag: b.tag, answer: { kind: 'tiles', words: b.words } })),
      )
    }
    return distinctBugs(
      text(dutchQuestion(frame, d.person)),
      variants.map((b) => ({ tag: b.tag, answer: text(`${b.words.join(' ')}?`) })),
    )
  },
  render(d, t) {
    const frame = frameById(d.frame)
    if (d.tiles)
      return {
        ...t.say(`${I}.prompt`, { german: germanQuestion(frame, d.person) }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    return {
      ...t.say(`${I}.prompt.text`, {
        dutch: nl(t, dutchStatement(frame, d.person)),
        german: germanQuestion(frame, d.person),
      }),
      input: { kind: 'text', lang: NL },
    }
  },
  hints(d, t) {
    const args = { ...pronouns(t), pron: nl(t, pronoun(d.person)) }
    return [
      t.say(`${I}.hint1`, args),
      t.say(isJij(d.person) ? `${I}.hint2.jij` : `${I}.hint2.other`, args),
    ]
  },
  feedback(tag, d, t) {
    const verb = frameVerb(frameById(d.frame))
    const key = tag.slice(I.length + 1)
    return t.say(`${I}.feedback.${key}`, {
      ...pronouns(t),
      pron: nl(t, pronoun(d.person)),
      verb: nl(t, isJij(d.person) ? verb.stem : verb.t),
    })
  },
  explain(d, t) {
    const frame = frameById(d.frame)
    const verb = frameVerb(frame)
    const args = {
      ...pronouns(t),
      pron: nl(t, pronoun(d.person)),
      statement: nl(t, dutchStatement(frame, d.person)),
      t: nl(t, verb.t),
      stem: nl(t, verb.stem),
    }
    return [
      t.say(`${I}.step.front`, args),
      t.say(isJij(d.person) ? `${I}.step.jij` : `${I}.step.other`, args),
      t.say(`${I}.step.answer`, {
        dutch: nl(t, dutchQuestion(frame, d.person)),
        german: germanQuestion(frame, d.person),
      }),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    const frame = frameById(d.frame)
    if (!inversionFrames(level.classes).includes(frame))
      problems.push(`${d.frame} is not asked at this level`)
    if (!level.persons.includes(d.person)) problems.push(`${d.person} is not asked at this level`)
    const extra = d.tiles ? d.tiles.length - questionWords(frame, d.person).length : 0
    if (extra !== level.distractors) problems.push(`${extra} distractors`)
    return problems
  },
})

export const generators = [stemGenerator, endingsGenerator, inversionGenerator]
