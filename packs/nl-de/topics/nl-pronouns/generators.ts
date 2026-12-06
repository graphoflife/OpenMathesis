/**
 * Generators of nl.pronouns (theory.md sections 6 and 7):
 * - nl.pronouns.subject.match: the Dutch subject pronoun. Level 1: German
 *   pronoun → Dutch, choice of three (ik, jij, hij, zij, het, wij); level 2:
 *   the same typed, every pronoun; level 3: who is meant ("Du sprichst über
 *   deine Eltern"), choice of four; level 4: jij or u by the situation.
 * - nl.pronouns.zijn.form and nl.pronouns.hebben.form: the present of zijn
 *   and hebben. Level 1: fill the gap after ik, hij, wij (typed); level 2: also
 *   jij/je, u, zij/ze (and het for zijn); level 3: every person and questions
 *   with inversion (Ben je …?); level 4: build the sentence from tiles, with
 *   the German form and other wrong forms as distractors.
 */
import {
  defineGenerator,
  inLanguage,
  untranslated,
  type BugDef,
  type LevelDef,
} from '@openmathesis/pack-sdk'
import {
  ABOUT,
  FORMAL,
  HEBBEN_PARTS,
  NL,
  PERSONS,
  personById,
  SLOTS,
  slotById,
  ZIJN_PARTS,
  type Complement,
  type Person,
  type Position,
  type Situation,
} from './persons.ts'

const norm = (s: string) => s.toLowerCase()
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Bugs without the accepted answers and without repeats (first rule wins). */
function distinctBy<T extends { key: string }>(
  accepted: readonly string[],
  list: readonly (T | undefined)[],
): T[] {
  const seen = new Set(accepted.map(norm))
  const out: T[] = []
  for (const x of list) {
    if (!x || seen.has(norm(x.key))) continue
    seen.add(norm(x.key))
    out.push(x)
  }
  return out
}

// Subject pronouns ---------------------------------------------------------------------

const SUB = 'nl.pronouns.subject'

export interface SubjectData {
  /** german: German pronoun → Dutch; about: who is meant; formal: jij or u. */
  readonly form: 'german' | 'about' | 'formal'
  readonly slot: string
  /** The situation (about, formal). */
  readonly situation?: string
  /** Slot ids of the options in display order; absent for a typed answer. */
  readonly options?: readonly string[]
}

interface SubjectLevel extends LevelDef {
  readonly form: SubjectData['form']
  readonly slots: readonly string[]
  readonly typed: boolean
  readonly count: number
}

const FIRST = ['ik', 'jij', 'hij', 'zij', 'het', 'wij']
const ALL_SLOTS = SLOTS.map((s) => s.id)

/** Options: the right slot, its other number, then others with a different spelling. */
function subjectOptions(
  slot: string,
  pool: readonly string[],
  count: number,
  rng: { shuffle<T>(xs: readonly T[]): T[] },
): string[] {
  const shown = (id: string) => slotById(id).shown
  const out = [slot]
  const other = slotById(slot).other
  if (other) out.push(other)
  for (const id of rng.shuffle(pool)) {
    if (out.length >= count) break
    if (!out.some((o) => shown(o) === shown(id))) out.push(id)
  }
  return rng.shuffle(out)
}

const situation = (d: SubjectData): Situation | undefined =>
  (d.form === 'formal' ? FORMAL : ABOUT).find((s) => s.id === d.situation)

export const subjectGenerator = defineGenerator<SubjectData, SubjectLevel>({
  id: `${SUB}.match`,
  skill: SUB,
  levels: [
    {
      b: -1.1,
      form: 'german',
      slots: FIRST,
      typed: false,
      count: 3,
      names: untranslated('ich, du, er: wählen'),
    },
    {
      b: -0.4,
      form: 'german',
      slots: ALL_SLOTS,
      typed: true,
      count: 0,
      names: untranslated('Alle Pronomen: schreiben'),
    },
    {
      b: 0.3,
      form: 'about',
      slots: ALL_SLOTS,
      typed: false,
      count: 4,
      names: untranslated('Wer ist gemeint?'),
    },
    {
      b: 0.9,
      form: 'formal',
      slots: ['jij', 'u'],
      typed: false,
      count: 2,
      names: untranslated('jij oder u?'),
    },
  ],
  generate(level, rng) {
    if (level.form === 'german') {
      const slot = rng.pick(level.slots)
      if (level.typed) return { form: 'german', slot }
      return { form: 'german', slot, options: subjectOptions(slot, level.slots, level.count, rng) }
    }
    if (level.form === 'about') {
      const s = rng.pick(ABOUT)
      return {
        form: 'about',
        slot: s.slot,
        situation: s.id,
        options: subjectOptions(
          s.slot,
          ALL_SLOTS.filter((x) => x !== 'u'),
          level.count,
          rng,
        ),
      }
    }
    const s = rng.pick(FORMAL)
    return { form: 'formal', slot: s.slot, situation: s.id, options: rng.shuffle(['jij', 'u']) }
  },
  fact: (d) => d.slot,
  answer(d) {
    if (!d.options) return { kind: 'text', accept: slotById(d.slot).accept }
    return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(d.slot) }
  },
  bugs(d): readonly BugDef[] {
    const slot = slotById(d.slot)
    if (!d.options) {
      const other = slot.other ? slotById(slot.other).accept[0] : undefined
      return distinctBy(slot.accept, [
        { key: slot.germanWord, tag: `${SUB}.german-pronoun` },
        other ? { key: other, tag: `${SUB}.sing-plural` } : undefined,
      ]).map((b) => ({ tag: b.tag, answer: { kind: 'text', text: b.key } }))
    }
    const bugs: BugDef[] = []
    d.options.forEach((id, index) => {
      if (id === d.slot) return
      let tag: string | undefined
      if (d.form === 'formal') tag = d.slot === 'u' ? `${SUB}.jij-for-u` : `${SUB}.u-for-jij`
      else if (id === slot.other) tag = `${SUB}.sing-plural`
      if (tag) bugs.push({ tag, answer: { kind: 'choice', index } })
    })
    return bugs
  },
  render(d, t) {
    const slot = slotById(d.slot)
    const options = d.options?.map((id) => inLanguage(NL, slotById(id).shown))
    if (d.form === 'german') {
      const said = t.say(`${SUB}.prompt.german`, { german: slot.german })
      return options
        ? { ...said, input: { kind: 'choice', options } }
        : { ...said, input: { kind: 'text', lang: NL } }
    }
    const key = d.form === 'formal' ? `${SUB}.prompt.formal` : `${SUB}.prompt.about`
    return {
      ...t.say(key, { situation: situation(d)!.german }),
      input: { kind: 'choice', options: options! },
    }
  },
  hints(d, t) {
    if (d.form === 'formal') return [t.say(`${SUB}.hint.formal`), t.say(`${SUB}.hint.formal.sie`)]
    const slot = slotById(d.slot)
    const many = ['wij', 'jullie', 'zij-pl'].includes(d.slot)
    return [
      t.say(many ? `${SUB}.hint.many` : `${SUB}.hint.one`),
      t.say(`${SUB}.hint.german`, { german: slot.german }),
    ]
  },
  feedback(tag, d, t) {
    const slot = slotById(d.slot)
    if (tag === `${SUB}.german-pronoun`)
      return t.say(`${SUB}.feedback.german`, { german: slot.germanWord })
    if (tag === `${SUB}.sing-plural`) return t.say(`${SUB}.feedback.number`)
    if (tag === `${SUB}.jij-for-u`) return t.say(`${SUB}.feedback.jij-for-u`)
    if (tag === `${SUB}.u-for-jij`) return t.say(`${SUB}.feedback.u-for-jij`)
    return undefined
  },
  explain(d, t) {
    const slot = slotById(d.slot)
    const dutch = t.foreign(NL, slot.shown)
    if (d.form === 'formal')
      return [
        t.say(d.slot === 'u' ? `${SUB}.step.formal.u` : `${SUB}.step.formal.jij`),
        t.say(`${SUB}.step.answer`, { german: slot.german, dutch }),
      ]
    const steps = []
    if (d.form === 'about') steps.push(t.say(`${SUB}.step.about`, { german: slot.german }))
    if (slot.accept.length > 1)
      steps.push(
        t.say(`${SUB}.step.short`, {
          long: t.foreign(NL, slot.accept[0]!),
          short: t.foreign(NL, slot.accept[1]!),
        }),
      )
    steps.push(t.say(`${SUB}.step.answer`, { german: slot.german, dutch }))
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form !== level.form) problems.push(`form ${d.form} at a ${level.form} level`)
    if (!level.slots.includes(d.slot)) problems.push(`${d.slot} is not asked at this level`)
    if (level.typed !== !d.options) problems.push('typed and choice mixed up')
    if (d.options) {
      if (d.options.length !== level.count) problems.push(`${d.options.length} options`)
      const shown = new Set(d.options.map((id) => slotById(id).shown))
      if (shown.size !== d.options.length) problems.push('two options look the same')
    }
    if (d.form !== 'german' && !situation(d)) problems.push('no situation')
    return problems
  },
})

// zijn and hebben ----------------------------------------------------------------------

type Verb = 'zijn' | 'hebben'

export interface VerbData {
  readonly person: string
  readonly part: string
  readonly question: boolean
  /** The tiles in display order (tiles levels only). */
  readonly tiles?: readonly string[]
}

interface VerbLevel extends LevelDef {
  readonly persons: readonly string[]
  /** Share of questions: 0 none, 0.5 half. */
  readonly questions: number
  readonly tiles: boolean
}

const NEXT: Readonly<Record<Position, Position>> = { ik: 'hij', hij: 'wij', wij: 'jij', jij: 'ik' }
const PREV: Readonly<Record<Position, Position>> = { ik: 'jij', hij: 'ik', wij: 'hij', jij: 'wij' }

interface VerbSpec {
  readonly verb: Verb
  readonly german: string
  readonly parts: readonly Complement[]
  readonly form: (p: Person) => string
  readonly also: (p: Person) => string | undefined
  readonly germanForm: (p: Person) => string
  /** The stem: the question form after jij/je. */
  readonly stem: string
}

const SPECS: Readonly<Record<Verb, VerbSpec>> = {
  zijn: {
    verb: 'zijn',
    german: 'sein',
    parts: ZIJN_PARTS,
    form: (p) => p.zijn,
    also: () => undefined,
    germanForm: (p) => p.germanZijn,
    stem: 'ben',
  },
  hebben: {
    verb: 'hebben',
    german: 'haben',
    parts: HEBBEN_PARTS,
    form: (p) => p.hebben,
    also: (p) => p.hebbenAlso,
    germanForm: (p) => p.germanHebben,
    stem: 'heb',
  },
}

const ringForm = (spec: VerbSpec, pos: Position) => spec.form(personById(pos))

/** The verb forms that count as right for this item, the usual one first. */
function rightForms(spec: VerbSpec, d: VerbData): string[] {
  const p = personById(d.person)
  if (d.question && p.drop) return [spec.stem]
  const also = spec.also(p)
  return also ? [spec.form(p), also] : [spec.form(p)]
}

interface VerbBug {
  readonly key: string
  readonly tag: string
}

/** The wrong verb forms of theory.md section 6, by their rules, first rule wins. */
function verbBugs(spec: VerbSpec, d: VerbData): VerbBug[] {
  const p = personById(d.person)
  const V = `nl.pronouns.${spec.verb}`
  const right = rightForms(spec, d)
  const noT =
    spec.verb === 'zijn'
      ? p.position === 'jij' && (!d.question || !p.drop)
        ? 'ben'
        : undefined
      : p.drop && !d.question
        ? 'heb'
        : undefined
  const hijHebt = spec.verb === 'hebben' && p.position === 'hij' ? 'hebt' : undefined
  const tInQuestion = d.question && p.drop ? spec.form(p) : undefined
  const bugs: (VerbBug | undefined)[] = [
    { key: spec.germanForm(p), tag: `${V}.german-form` },
    noT ? { key: noT, tag: `${V}.no-t` } : undefined,
    hijHebt ? { key: hijHebt, tag: `${V}.hij-hebt` } : undefined,
    tInQuestion ? { key: tInQuestion, tag: `${V}.t-in-question` } : undefined,
  ]
  const taken = new Set([...right, ...bugs.flatMap((b) => (b ? [b.key] : []))])
  const neighbour = [NEXT[p.position], PREV[p.position]]
    .map((pos) => ringForm(spec, pos))
    .find((f) => !taken.has(f))
  if (neighbour) bugs.push({ key: neighbour, tag: `${V}.wrong-person` })
  return distinctBy(right, bugs)
}

/** German pronoun (lower case unless formal Sie), with the note for the ambiguous sie. */
function germanPronoun(p: Person) {
  const [, word = p.german, note] = /^(\S+)(?: (\(.*\)))?$/.exec(p.german) ?? []
  return { word: p.id === 'u' ? word : word.toLowerCase(), note }
}

/** "du bist", for hints and steps. */
const germanPair = (spec: VerbSpec, p: Person) => `${germanPronoun(p).word} ${spec.germanForm(p)}`

/** The Dutch sentence as words, the verb's index, and the German sentence. */
function sentence(spec: VerbSpec, d: VerbData, verb: string) {
  const p = personById(d.person)
  const part = spec.parts.find((c) => c.id === d.part)!
  const words = d.question
    ? [cap(verb), p.dutch, ...part.dutch]
    : [cap(p.dutch), verb, ...part.dutch]
  const verbAt = d.question ? 0 : 1
  const { word: pron, note } = germanPronoun(p)
  const gVerb = spec.germanForm(p)
  const full = note ? `${pron} ${note}` : pron
  const german = d.question
    ? `${cap(gVerb)} ${full} ${part.german}?`
    : `${cap(full)} ${gVerb} ${part.german}.`
  return {
    words,
    verbAt,
    german,
    dutch: `${words.join(' ')}${d.question ? '?' : '.'}`,
  }
}

function verbGenerator(verb: Verb) {
  const spec = SPECS[verb]
  const V = `nl.pronouns.${verb}`
  const withIt = verb === 'zijn'
  const level1 = ['ik', 'hij', 'wij']
  const level2 = [...level1, 'jij', 'je', 'u', 'zij', 'ze', ...(withIt ? ['het'] : [])]
  const all = PERSONS.map((p) => p.id).filter((id) => withIt || id !== 'het')
  const partsFor = (person: string) => spec.parts.filter((c) => c.it === (person === 'het'))

  return defineGenerator<VerbData, VerbLevel>({
    id: `${V}.form`,
    skill: V,
    levels: [
      { b: -1.1, persons: level1, questions: 0, tiles: false, names: untranslated('ik, hij, wij') },
      {
        b: -0.4,
        persons: level2,
        questions: 0,
        tiles: false,
        names: untranslated('Mit jij, je und u'),
      },
      {
        b: 0.3,
        persons: all,
        questions: 0.5,
        tiles: false,
        names: untranslated('Alle Personen und Fragen'),
      },
      {
        b: 0.9,
        persons: all,
        questions: 0.5,
        tiles: true,
        names: untranslated('Ganze Sätze bauen'),
      },
    ],
    generate(level, rng) {
      const person = rng.pick(level.persons)
      const part = rng.pick(partsFor(person)).id
      const question = level.questions > 0 && rng.int(0, 1) === 1
      const d: VerbData = { person, part, question }
      if (!level.tiles) return d
      const s = sentence(spec, d, rightForms(spec, d)[0]!)
      const wrong = verbBugs(spec, d)
      const german = wrong.filter((b) => b.tag.endsWith('.german-form'))
      const others = rng.sample(
        wrong.filter((b) => !b.tag.endsWith('.german-form')),
        Math.min(2, wrong.length - german.length),
      )
      const extra = [...german, ...others].map((b) => (s.verbAt === 0 ? cap(b.key) : b.key))
      return { ...d, tiles: rng.shuffle([...s.words, ...extra]) }
    },
    fact: (d) => `${personById(d.person).fact}${d.question ? '?' : ''}`,
    answer(d) {
      const right = rightForms(spec, d)
      if (!d.tiles) return { kind: 'text', accept: d.question ? right.map(cap) : right }
      const s = sentence(spec, d, right[0]!)
      return { kind: 'tiles', tiles: d.tiles, accept: [s.words] }
    },
    bugs(d): readonly BugDef[] {
      const wrong = verbBugs(spec, d)
      if (!d.tiles) return wrong.map((b) => ({ tag: b.tag, answer: { kind: 'text', text: b.key } }))
      const tiles = d.tiles.map(norm)
      return wrong
        .filter((b) => tiles.includes(norm(b.key)))
        .map((b) => ({
          tag: b.tag,
          answer: { kind: 'tiles', words: sentence(spec, d, b.key).words },
        }))
    },
    render(d, t) {
      const s = sentence(spec, d, '___')
      if (d.tiles)
        return {
          ...t.say(`nl.pronouns.verb.prompt.tiles`, { german: s.german }),
          input: { kind: 'tiles', tiles: d.tiles, lang: NL },
        }
      const before = s.words.slice(0, s.verbAt).join(' ')
      const after = `${s.words.slice(s.verbAt + 1).join(' ')}${d.question ? '?' : '.'}`
      return {
        ...t.say(`nl.pronouns.verb.prompt.gap`, {
          verb: t.foreign(NL, verb),
          germanVerb: spec.german,
          german: s.german,
        }),
        input: {
          kind: 'text',
          lang: NL,
          ...(before ? { before: inLanguage(NL, before) } : {}),
          after: inLanguage(NL, after),
        },
      }
    },
    hints(d, t) {
      const p = personById(d.person)
      const second =
        d.question && p.drop
          ? t.say(`nl.pronouns.verb.hint.question`)
          : t.say(`nl.pronouns.verb.hint.german`, {
              german: germanPair(spec, p),
              pronoun: t.foreign(NL, p.dutch),
            })
      return [t.say(`${V}.hint.chant`, { chant: t.foreign(NL, CHANT[verb]) }), second]
    },
    feedback(tag, d, t) {
      const p = personById(d.person)
      const right = rightForms(spec, d)[0]!
      const pronoun = t.foreign(NL, p.dutch)
      const form = t.foreign(NL, right)
      const wrong = verbBugs(spec, d).find((b) => b.tag === tag)
      if (!wrong) return undefined
      const typed = t.foreign(NL, wrong.key)
      if (tag.endsWith('.german-form'))
        return t.say(`nl.pronouns.verb.feedback.german`, {
          typed: wrong.key,
          chant: t.foreign(NL, CHANT[verb]),
        })
      if (tag.endsWith('.wrong-person'))
        return t.say(`nl.pronouns.verb.feedback.person`, { typed, pronoun })
      if (tag.endsWith('.no-t')) return t.say(`${V}.feedback.no-t`, { pronoun, form })
      if (tag.endsWith('.hij-hebt')) return t.say(`${V}.feedback.hij-hebt`, { pronoun })
      if (tag.endsWith('.t-in-question'))
        return t.say(`nl.pronouns.verb.feedback.question`, { typed, form })
      return undefined
    },
    explain(d, t) {
      const p = personById(d.person)
      const right = rightForms(spec, d)
      const s = sentence(spec, d, right[0]!)
      const steps = [
        t.say(`nl.pronouns.verb.step.form`, {
          pronoun: t.foreign(NL, p.dutch),
          form: t.foreign(NL, spec.form(p)),
          german: germanPair(spec, p),
        }),
      ]
      if (d.question)
        steps.push(
          t.say(p.drop ? `nl.pronouns.verb.step.drop` : `nl.pronouns.verb.step.keep`, {
            pair: t.foreign(NL, `${cap(right[0]!)} ${p.dutch} …?`),
          }),
        )
      if (right.length > 1) steps.push(t.say(`nl.pronouns.hebben.step.u`))
      steps.push(t.say(`nl.pronouns.verb.step.answer`, { dutch: t.foreign(NL, s.dutch) }))
      return steps
    },
    check(d, level) {
      const problems: string[] = []
      if (!level.persons.includes(d.person)) problems.push(`${d.person} is not asked at this level`)
      if (!partsFor(d.person).some((c) => c.id === d.part))
        problems.push(`${d.part} does not fit ${d.person}`)
      if (d.question && level.questions === 0)
        problems.push('a question at a level without questions')
      if (level.tiles !== !!d.tiles) problems.push('tiles at the wrong level')
      if (d.tiles) {
        const s = sentence(spec, d, rightForms(spec, d)[0]!)
        const extra = d.tiles.length - s.words.length
        if (extra < 1 || extra > 3) problems.push(`${extra} distractors`)
      }
      return problems
    },
  })
}

const CHANT: Readonly<Record<Verb, string>> = {
  zijn: 'ik ben, jij bent, hij is, wij zijn',
  hebben: 'ik heb, jij hebt, hij heeft, wij hebben',
}

export const zijnGenerator = verbGenerator('zijn')
export const hebbenGenerator = verbGenerator('hebben')

export const generators = [subjectGenerator, zijnGenerator, hebbenGenerator]
