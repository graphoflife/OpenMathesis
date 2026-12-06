/**
 * Generators of nl.past (theory.md sections 3, 6 and 7):
 * - nl.past.weak.basic: "Wie heisst «werken» im Imperfekt mit «wij»?" Level 1
 *   chooses among the right form, the wrong ending and a second mistake
 *   (`choice`) for plain stems; level 2 types them (`text`); level 3 types the
 *   stems in t or d and the v/z verbs; level 4 builds a German sentence in
 *   Dutch from tiles (`tiles`), with lachen and wassen (strong participle).
 * - nl.past.strong.basic (fact per verb): level 1 chooses the past of the
 *   eight most frequent verbs (`choice`); level 2 types the singular of the
 *   strong verbs; level 3 the plurals with another spelling (lazen,
 *   schreven); level 4 the mixed verbs, the modals, vroeg and zei; level 5
 *   builds a sentence from tiles.
 * - nl.past.use.basic: past or perfect in a short situation. Level 1 chooses
 *   between the two sentences (`choice`) for was and had; level 2 for all
 *   items; level 3 builds the sentence from tiles; level 4 types it (`text`).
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
  capital,
  ending,
  germanPastOf,
  isPlural,
  lastSound,
  NL,
  orders,
  personOf,
  punctuated,
  rawStem,
  rightSentence,
  sentenceIn,
  strongByInf,
  strongPast,
  strongPresent,
  STRONG,
  STRONG_SENTENCES,
  SUBJECTS,
  typedVariants,
  useById,
  USE_ITEMS,
  weakByInf,
  weakParticiple,
  weakPast,
  weakPresent,
  WEAK,
  WEAK_SENTENCES,
  words,
  wrongSentences,
  type PastSentence,
  type Person,
  type StrongGroup,
  type StrongVerb,
  type UseCategory,
  type UseItem,
  type WeakGroup,
  type WeakVerb,
} from './data.ts'

const W = 'nl.past.weak'
const S = 'nl.past.strong'
const U = 'nl.past.use'

const nl = (t: Toolkit, s: string): Said => t.foreign(NL, s)
const text = (s: string): AnswerValue => ({ kind: 'text', text: s })

type Mistake = { readonly tag: string; readonly text: string }

/** Adds a mistake unless it equals the right form or an earlier mistake. */
function collector(right: string) {
  const out: Mistake[] = []
  const add = (tag: string, s: string | undefined) => {
    if (s && s !== right && !out.some((o) => o.text === s)) out.push({ tag, text: s })
  }
  return { out, add }
}

/** Bugs on the options of a choice item: each wrong option that is a known mistake. */
function choiceBugs(options: readonly string[], right: string, bugs: readonly Mistake[]) {
  const out: BugDef[] = []
  for (const b of bugs) {
    const index = options.indexOf(b.text)
    if (
      index >= 0 &&
      b.text !== right &&
      !out.some((o) => o.answer.kind === 'choice' && o.answer.index === index)
    )
      out.push({ tag: b.tag, answer: { kind: 'choice', index } })
  }
  return out
}

/** The tiles of a sentence with its past verb replaced (keeps a capital at the start). */
const replaced = (sentence: string, form: string, by: string) =>
  words(sentence).map((x, i) => (x.toLowerCase() === form ? (i === 0 ? capital(by) : by) : x))

/** Tiles bugs: each order of the sentence with the verb replaced by a distractor. */
function tilesBugs(x: PastSentence, form: string, mistakes: readonly Mistake[]) {
  const bugs: BugDef[] = []
  for (const m of mistakes)
    for (const order of orders(x))
      bugs.push({ tag: m.tag, answer: { kind: 'tiles', words: replaced(order, form, m.text) } })
  return distinctBugs({ kind: 'tiles', words: words(x.dutch) }, bugs)
}

/** The sentence's tiles plus distractors (capitalised where the verb is first). */
const sentenceTiles = (x: PastSentence, form: string, distractors: readonly string[]) => {
  const first = words(x.dutch)[0]!.toLowerCase() === form
  return [...words(x.dutch), ...distractors.map((d) => (first ? capital(d) : d))]
}

// Weak -------------------------------------------------------------------------------

export interface WeakData {
  readonly verb: string
  /** Form levels: the subject (ik, wij, de kinderen). */
  readonly subject?: string
  /** Level 1: the three forms in display order. */
  readonly options?: readonly string[]
  /** Level 4: the sentence id and its tiles in display order. */
  readonly sentence?: string
  readonly tiles?: readonly string[]
}

interface WeakLevel extends LevelDef {
  readonly groups: readonly WeakGroup[]
  readonly mode: 'choice' | 'text' | 'tiles'
}

/** The verbs of the groups; the newer groups of a level twice as often. */
const weakPool = (groups: readonly WeakGroup[]) => {
  const pool = WEAK.filter((x) => groups.includes(x.group)).map((x) => x.inf)
  const fresh = groups.length > 2 ? groups.slice(2) : []
  return [...pool, ...WEAK.filter((x) => fresh.includes(x.group)).map((x) => x.inf)]
}

/** The known wrong forms of a weak past (theory.md section 6), in feedback order. */
function weakMistakes(verb: WeakVerb, p: Person): Mistake[] {
  const plural = isPlural(p)
  const right = weakPast(verb, plural)
  const n = plural ? 'n' : ''
  const { out, add } = collector(right)
  const end = ending(verb)
  const raw = rawStem(verb)
  if (verb.stem.endsWith('t') || verb.stem.endsWith('d'))
    add(`${W}.german-e`, `${verb.stem}ete${n}`)
  if (end === 'te') add(`${W}.d-for-t`, `${verb.stem}de${n}`)
  else add(`${W}.t-for-d`, `${verb.stem}te${n}`)
  if (!verb.noGe) add(`${W}.ge-prefix`, `ge${right}`)
  const doubled = raw.at(-1) === raw.at(-2)
  if (doubled && !'td'.includes(raw.at(-1) ?? '')) add(`${W}.double-consonant`, `${raw}${end}${n}`)
  else if (!doubled && raw !== verb.stem && verb.group !== 'vz')
    add(`${W}.stem-spelling`, `${raw}${end}${n}`)
  add(`${W}.present-form`, weakPresent(verb, p))
  if (plural) add(`${W}.plural-singular`, weakPast(verb, false))
  else {
    add(`${W}.infinitive`, verb.inf)
    add(`${W}.singular-plural`, weakPast(verb, true))
  }
  add(`${W}.german-word`, germanPastOf(verb, plural))
  return out
}

/** The distractors of a sentence: the wrong ending, ge- or German, and the present. */
function weakDistractors(verb: WeakVerb, p: Person): Mistake[] {
  const all = weakMistakes(verb, p)
  const pick = (tags: string[]) => all.find((m) => tags.includes(m.tag))
  return [
    pick([`${W}.german-e`, `${W}.d-for-t`, `${W}.t-for-d`]),
    pick([`${W}.ge-prefix`, `${W}.german-word`]),
    pick([`${W}.present-form`]),
  ].filter((m): m is Mistake => m !== undefined)
}

const weakSentencePool = (groups: readonly WeakGroup[]) =>
  WEAK_SENTENCES.filter((x) => groups.includes(weakByInf(x.verb).group)).map((x) => x.id)

/** The rule key for hints and steps: te, de, td-te, td-de, vz, watch. */
const weakRule = (verb: WeakVerb) =>
  verb.group === 'vz' ? 'vz' : verb.group === 'td' ? `td-${ending(verb)}` : ending(verb)

/** The person of a weak item (subject or sentence). */
const weakPerson = (d: WeakData): Person =>
  d.sentence ? sentenceIn(WEAK_SENTENCES, d.sentence).person : personOf(d.subject ?? 'ik')

export const weakGenerator = defineGenerator<WeakData, WeakLevel>({
  id: `${W}.basic`,
  skill: W,
  levels: [
    {
      b: -1.2,
      groups: ['te', 'de'],
      mode: 'choice',
      names: untranslated('-te oder -de? Auswählen'),
    },
    {
      b: -0.5,
      groups: ['te', 'de'],
      mode: 'text',
      names: untranslated('Stamm + -te(n)/-de(n) schreiben'),
    },
    {
      b: 0.3,
      groups: ['te', 'de', 'td', 'vz'],
      mode: 'text',
      names: untranslated('praatte, antwoordde; leefde, reisde'),
    },
    {
      b: 1.0,
      groups: ['te', 'de', 'td', 'vz', 'watch'],
      mode: 'tiles',
      names: untranslated('Sätze bauen'),
    },
  ],
  generate(level, rng) {
    if (level.mode === 'tiles') {
      const x = sentenceIn(WEAK_SENTENCES, rng.pick(weakSentencePool(level.groups)))
      const verb = weakByInf(x.verb)
      const form = weakPast(verb, isPlural(x.person))
      const distractors = weakDistractors(verb, x.person).map((m) => m.text)
      return {
        verb: verb.inf,
        sentence: x.id,
        tiles: rng.shuffle(sentenceTiles(x, form, distractors)),
      }
    }
    const verb = weakByInf(rng.pick(weakPool(level.groups)))
    const subject = rng.pick(SUBJECTS).subject
    if (level.mode === 'text') return { verb: verb.inf, subject }
    const p = personOf(subject)
    const mistakes = weakMistakes(verb, p)
    const wrongEnding = mistakes.find((m) => m.tag.endsWith('-for-t') || m.tag.endsWith('-for-d'))!
    const second =
      mistakes.find((m) => m.tag === `${W}.ge-prefix`) ?? mistakes.find((m) => m !== wrongEnding)!
    const options = [weakPast(verb, isPlural(p)), wrongEnding.text, second.text]
    return { verb: verb.inf, subject, options: rng.shuffle(options) }
  },
  answer(d) {
    const verb = weakByInf(d.verb)
    const p = weakPerson(d)
    const right = weakPast(verb, isPlural(p))
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(right) }
    if (d.tiles) {
      const x = sentenceIn(WEAK_SENTENCES, d.sentence ?? '')
      return { kind: 'tiles', tiles: d.tiles, accept: orders(x).map(words) }
    }
    return { kind: 'text', accept: [right] }
  },
  bugs(d): readonly BugDef[] {
    const verb = weakByInf(d.verb)
    const p = weakPerson(d)
    const right = weakPast(verb, isPlural(p))
    if (d.options) return choiceBugs(d.options, right, weakMistakes(verb, p))
    if (d.tiles)
      return tilesBugs(
        sentenceIn(WEAK_SENTENCES, d.sentence ?? ''),
        right,
        weakDistractors(verb, p),
      )
    return distinctBugs(
      text(right),
      weakMistakes(verb, p).map((m) => ({ tag: m.tag, answer: text(m.text) })),
    )
  },
  render(d, t) {
    const verb = weakByInf(d.verb)
    if (d.tiles) {
      const x = sentenceIn(WEAK_SENTENCES, d.sentence ?? '')
      return {
        ...t.say(`${W}.prompt.tiles`, { german: x.german }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    }
    const subject = d.subject ?? 'ik'
    const args = { inf: nl(t, verb.inf), german: verb.german, subject: nl(t, subject) }
    if (d.options)
      return {
        ...t.say(`${W}.prompt.choice`, args),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, `${subject} ${o}`).text) },
      }
    return {
      ...t.say(`${W}.prompt`, args),
      input: { kind: 'text', lang: NL, before: nl(t, subject).text },
    }
  },
  hints(d, t) {
    const verb = weakByInf(d.verb)
    const plural = isPlural(weakPerson(d))
    const args = {
      inf: nl(t, verb.inf),
      stem: nl(t, verb.stem),
      letter: lastSound(verb),
      last: verb.stem.slice(-1),
    }
    const first = d.tiles ? 'order' : plural ? 'pl' : 'sg'
    const rule = verb.group === 'watch' ? 'watch' : weakRule(verb)
    return [
      t.say(`${W}.hint1.${first}`, args),
      t.say(`${W}.hint2.${rule}`, { ...args, part: nl(t, weakParticiple(verb)) }),
    ]
  },
  feedback(tag, d, t) {
    const verb = weakByInf(d.verb)
    const p = weakPerson(d)
    const key = tag.slice(W.length + 1)
    const variant = key === 't-for-d' && verb.group === 'vz' ? '.vz' : ''
    return t.say(`${W}.feedback.${key}${variant}`, {
      inf: nl(t, verb.inf),
      stem: nl(t, verb.stem),
      right: nl(t, weakPast(verb, isPlural(p))),
      part: nl(t, weakParticiple(verb)),
      letter: lastSound(verb),
      end: `-${ending(verb)}${isPlural(p) ? 'n' : ''}`,
    })
  },
  explain(d, t) {
    const verb = weakByInf(d.verb)
    const p = weakPerson(d)
    const right = weakPast(verb, isPlural(p))
    const args = {
      inf: nl(t, verb.inf),
      stem: nl(t, verb.stem),
      letter: lastSound(verb),
      last: verb.stem.slice(-1),
      right: nl(t, right),
      part: nl(t, weakParticiple(verb)),
      end: `-${ending(verb)}`,
    }
    const steps = [t.say(`${W}.step.stem`, args), t.say(`${W}.step.${weakRule(verb)}`, args)]
    if (verb.group === 'watch') steps.push(t.say(`${W}.step.watch`, args))
    steps.push(t.say(isPlural(p) ? `${W}.step.pl` : `${W}.step.sg`, args))
    if (d.sentence) {
      const x = sentenceIn(WEAK_SENTENCES, d.sentence)
      steps.push(
        t.say(`${W}.step.answer`, { dutch: nl(t, punctuated(x, x.dutch)), german: x.german }),
      )
    }
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    const verb = weakByInf(d.verb)
    if (!level.groups.includes(verb.group)) problems.push(`${d.verb} is not asked at this level`)
    if ((level.mode === 'choice') !== Boolean(d.options)) problems.push('choice and level disagree')
    if ((level.mode === 'tiles') !== Boolean(d.tiles)) problems.push('tiles and level disagree')
    if (d.options && new Set(d.options).size !== 3) problems.push('options not distinct')
    if (d.tiles) {
      const x = sentenceIn(WEAK_SENTENCES, d.sentence ?? '')
      if (x.verb !== d.verb) problems.push('sentence and verb disagree')
      if (d.tiles.length - words(x.dutch).length < 2) problems.push('distractors missing')
      if (!words(x.dutch).some((w) => w.toLowerCase() === weakPast(verb, isPlural(x.person))))
        problems.push(`${x.id}: verb form not found`)
    }
    return problems
  },
})

// Strong -----------------------------------------------------------------------------

export interface StrongData {
  readonly verb: string
  readonly subject?: string
  /** Level 1: the three forms in display order. */
  readonly options?: readonly string[]
  /** Level 5: the sentence id and its tiles in display order. */
  readonly sentence?: string
  readonly tiles?: readonly string[]
}

type StrongMode = 'choice' | 'sg' | 'plural' | 'any' | 'tiles'

interface StrongLevel extends LevelDef {
  readonly groups: readonly StrongGroup[]
  readonly mode: StrongMode
}

/** The verbs of a level: in the plural level only those whose plural spelling changes. */
const strongPool = (groups: readonly StrongGroup[], mode: StrongMode) =>
  STRONG.filter((x) => groups.includes(x.group))
    .filter((x) => mode !== 'plural' || x.plBug !== undefined)
    .map((x) => x.inf)

/** The known wrong forms of a strong past (theory.md section 6), in feedback order. */
function strongMistakes(verb: StrongVerb, p: Person): Mistake[] {
  const plural = isPlural(p)
  const right = strongPast(verb, plural)
  const { out, add } = collector(right)
  const n = plural ? 'n' : ''
  if (plural) add(`${S}.plural-spelling`, verb.plBug)
  if (verb.inf === 'zijn') {
    if (!plural) add(`${S}.was-german`, 'war')
  } else add(`${S}.german-word`, germanPastOf(verb, plural))
  if (verb.part) add(`${S}.participle`, verb.part)
  const weakTag =
    verb.group === 'mixed'
      ? `${S}.mixed-weak`
      : verb.group === 'modal'
        ? `${S}.modal-weak`
        : `${S}.weak-ending`
  if (verb.weak) add(weakTag, `${verb.weak}${n}`)
  add(`${S}.present-form`, strongPresent(verb, p))
  add(plural ? `${S}.plural-singular` : `${S}.singular-plural`, strongPast(verb, !plural))
  if (verb.inf === 'zijn' && !plural) add(`${S}.was-german`, 'wor')
  return out
}

/** The distractors of a sentence: participle, present, German or weak form. */
function strongDistractors(verb: StrongVerb, p: Person): Mistake[] {
  const all = strongMistakes(verb, p)
  const pick = (tags: string[]) => all.find((m) => tags.includes(m.tag))
  const chosen = [
    pick([`${S}.participle`, `${S}.weak-ending`, `${S}.mixed-weak`, `${S}.modal-weak`]),
    pick([`${S}.present-form`]),
    pick([`${S}.german-word`, `${S}.was-german`, `${S}.plural-singular`, `${S}.singular-plural`]),
  ]
  return chosen.filter((m): m is Mistake => m !== undefined)
}

const strongSentencePool = () => STRONG_SENTENCES.map((x) => x.id)

const strongPerson = (d: StrongData): Person =>
  d.sentence ? sentenceIn(STRONG_SENTENCES, d.sentence).person : personOf(d.subject ?? 'ik')

const PLURAL_SUBJECTS = SUBJECTS.filter((x) => x.person === 'pl').map((x) => x.subject)
/** Strong form items leave out jij (bent, hebt differ from the hij form). */
const STRONG_SG = SUBJECTS.filter((x) => x.person === 'ik' || x.person === 'sg').map(
  (x) => x.subject,
)

/** The first hint's kind: core and alike verbs by German look, the groups otherwise. */
const strongKind = (verb: StrongVerb) =>
  verb.group === 'mixed' || verb.group === 'modal' || verb.group === 'odd'
    ? verb.group
    : verb.inf === 'zijn' || verb.inf === 'hebben'
      ? 'zijn-hebben'
      : verb.germanPast
        ? 'german'
        : 'strong'

export const strongGenerator = defineGenerator<StrongData, StrongLevel>({
  id: `${S}.basic`,
  skill: S,
  levels: [
    { b: -1.2, groups: ['core'], mode: 'choice', names: untranslated('was, had, ging: auswählen') },
    {
      b: -0.5,
      groups: ['core', 'alike'],
      mode: 'sg',
      names: untranslated('Singular schreiben: kwam, gaf, bleef'),
    },
    {
      b: 0.1,
      groups: ['core', 'alike', 'spelling'],
      mode: 'plural',
      names: untranslated('Plural mit neuer Schreibung: lazen, schreven'),
    },
    {
      b: 0.7,
      groups: ['mixed', 'modal', 'odd'],
      mode: 'any',
      names: untranslated('kocht, kon, moest; vroeg, zei'),
    },
    {
      b: 1.3,
      groups: ['core', 'alike', 'spelling', 'mixed', 'modal', 'odd'],
      mode: 'tiles',
      names: untranslated('Sätze bauen'),
    },
  ],
  generate(level, rng) {
    if (level.mode === 'tiles') {
      const x = sentenceIn(STRONG_SENTENCES, rng.pick(strongSentencePool()))
      const verb = strongByInf(x.verb)
      const form = strongPast(verb, isPlural(x.person))
      const distractors = strongDistractors(verb, x.person).map((m) => m.text)
      return {
        verb: verb.inf,
        sentence: x.id,
        tiles: rng.shuffle(sentenceTiles(x, form, distractors)),
      }
    }
    const inf = rng.pick(strongPool(level.groups, level.mode))
    const subject =
      level.mode === 'plural'
        ? rng.pick(PLURAL_SUBJECTS)
        : level.mode === 'any'
          ? rng.pick([...STRONG_SG, ...PLURAL_SUBJECTS])
          : rng.pick(STRONG_SG)
    if (level.mode !== 'choice') return { verb: inf, subject }
    const verb = strongByInf(inf)
    const wrong = strongMistakes(verb, personOf(subject))
      .slice(0, 2)
      .map((m) => m.text)
    return { verb: inf, subject, options: rng.shuffle([verb.sg, ...wrong]) }
  },
  fact: (d) => d.verb,
  answer(d) {
    const verb = strongByInf(d.verb)
    const right = strongPast(verb, isPlural(strongPerson(d)))
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(right) }
    if (d.tiles) {
      const x = sentenceIn(STRONG_SENTENCES, d.sentence ?? '')
      return { kind: 'tiles', tiles: d.tiles, accept: orders(x).map(words) }
    }
    return { kind: 'text', accept: [right] }
  },
  bugs(d): readonly BugDef[] {
    const verb = strongByInf(d.verb)
    const p = strongPerson(d)
    const right = strongPast(verb, isPlural(p))
    if (d.options) return choiceBugs(d.options, right, strongMistakes(verb, p))
    if (d.tiles)
      return tilesBugs(
        sentenceIn(STRONG_SENTENCES, d.sentence ?? ''),
        right,
        strongDistractors(verb, p),
      )
    return distinctBugs(
      text(right),
      strongMistakes(verb, p).map((m) => ({ tag: m.tag, answer: text(m.text) })),
    )
  },
  render(d, t) {
    const verb = strongByInf(d.verb)
    if (d.tiles) {
      const x = sentenceIn(STRONG_SENTENCES, d.sentence ?? '')
      return {
        ...t.say(`${S}.prompt.tiles`, { german: x.german }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    }
    const subject = d.subject ?? 'ik'
    const args = { inf: nl(t, verb.inf), german: verb.german, subject: nl(t, subject) }
    if (d.options)
      return {
        ...t.say(`${S}.prompt.choice`, args),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, `${subject} ${o}`).text) },
      }
    return {
      ...t.say(`${S}.prompt`, args),
      input: { kind: 'text', lang: NL, before: nl(t, subject).text },
    }
  },
  hints(d, t) {
    const verb = strongByInf(d.verb)
    const plural = isPlural(strongPerson(d))
    const right = strongPast(verb, plural)
    const kind = strongKind(verb)
    const first = t.say(`${S}.hint1.${kind}`, {
      inf: nl(t, verb.inf),
      germanPast: verb.germanPast ?? '',
    })
    if (plural) return [first, t.say(`${S}.hint2.pl`, { sg: nl(t, verb.sg) })]
    const start = right.slice(0, Math.ceil(right.length / 2))
    return [first, t.say(`${S}.hint2`, { start: nl(t, `${start}…`) })]
  },
  feedback(tag, d, t) {
    const verb = strongByInf(d.verb)
    const p = strongPerson(d)
    const plural = isPlural(p)
    const key = tag.slice(S.length + 1)
    return t.say(`${S}.feedback.${key}`, {
      inf: nl(t, verb.inf),
      right: nl(t, strongPast(verb, plural)),
      sg: nl(t, verb.sg),
      part: nl(t, verb.part ?? ''),
      germanPast: germanPastOf(verb, plural) ?? '',
      hebben: nl(t, 'hebben'),
      zijn: nl(t, 'zijn'),
    })
  },
  explain(d, t) {
    const verb = strongByInf(d.verb)
    const plural = isPlural(strongPerson(d))
    const args = {
      inf: nl(t, verb.inf),
      sg: nl(t, verb.sg),
      pl: nl(t, verb.pl),
      part: nl(t, verb.part ?? ''),
      germanPast: verb.germanPast ?? '',
    }
    const group = verb.group === 'mixed' || verb.group === 'modal' || verb.group === 'odd'
    const steps = [
      t.say(`${S}.step.${group ? verb.group : 'strong'}`, args),
      t.say(verb.part ? `${S}.step.parts` : `${S}.step.parts.modal`, args),
    ]
    if (verb.germanPast) steps.push(t.say(`${S}.step.german`, args))
    steps.push(t.say(plural ? `${S}.step.pl` : `${S}.step.sg`, args))
    if (d.sentence) {
      const x = sentenceIn(STRONG_SENTENCES, d.sentence)
      steps.push(
        t.say(`${S}.step.answer`, { dutch: nl(t, punctuated(x, x.dutch)), german: x.german }),
      )
    }
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    const verb = strongByInf(d.verb)
    if (!level.groups.includes(verb.group)) problems.push(`${d.verb} is not asked at this level`)
    if ((level.mode === 'choice') !== Boolean(d.options)) problems.push('choice and level disagree')
    if ((level.mode === 'tiles') !== Boolean(d.tiles)) problems.push('tiles and level disagree')
    if (d.options && new Set(d.options).size !== 3) problems.push('options not distinct')
    if (level.mode === 'plural' && !isPlural(strongPerson(d))) problems.push('plural asked')
    if (d.tiles) {
      const x = sentenceIn(STRONG_SENTENCES, d.sentence ?? '')
      if (x.verb !== d.verb) problems.push('sentence and verb disagree')
      if (d.tiles.length - words(x.dutch).length < 2) problems.push('distractors missing')
      if (!words(x.dutch).some((w) => w.toLowerCase() === strongPast(verb, isPlural(x.person))))
        problems.push(`${x.id}: verb form not found`)
    }
    return problems
  },
})

// Use --------------------------------------------------------------------------------

export interface UseData {
  readonly item: string
  /** Choice levels: the two sentences in display order. */
  readonly options?: readonly string[]
  /** Tiles level: the tiles in display order, distractors included. */
  readonly tiles?: readonly string[]
}

type UseMode = 'choice' | 'tiles' | 'text'

interface UseLevel extends LevelDef {
  readonly categories: readonly UseCategory[]
  readonly mode: UseMode
}

const ALL_CATEGORIES: readonly UseCategory[] = [
  'story',
  'habit',
  'state',
  'toen',
  'news',
  'experience',
]

const usePool = (categories: readonly UseCategory[]) =>
  USE_ITEMS.filter((x) => categories.includes(x.category)).map((x) => x.id)

/** The tag of the wrong tense in this item. */
const useTag = (x: UseItem) =>
  x.correct === 'perfect'
    ? `${U}.past-for-news`
    : x.category === 'state'
      ? `${U}.perfect-for-was`
      : x.category === 'toen'
        ? `${U}.toen-perfect`
        : `${U}.perfect-in-narration`

/** The words of the wrong sentence that the right one has not (the tile distractors). */
function useDistractors(x: UseItem): string[] {
  const pool = words(rightSentence(x)).map((w) => w.toLowerCase())
  const out: string[] = []
  for (const w of words(wrongSentences(x)[0]!)) {
    const i = pool.indexOf(w.toLowerCase())
    if (i >= 0) pool.splice(i, 1)
    else out.push(bare(w))
  }
  return out
}

/** A tile without its comma (the check ignores it, and it would give the order away). */
const bare = (w: string) => w.replace(/,$/, '')

export const useGenerator = defineGenerator<UseData, UseLevel>({
  id: `${U}.basic`,
  skill: U,
  levels: [
    {
      b: -1.0,
      categories: ['state', 'story'],
      mode: 'choice',
      names: untranslated('was und had; erzählen: auswählen'),
    },
    {
      b: -0.3,
      categories: ALL_CATEGORIES,
      mode: 'choice',
      names: untranslated('Mit al, net, ooit, toen: auswählen'),
    },
    { b: 0.4, categories: ALL_CATEGORIES, mode: 'tiles', names: untranslated('Den Satz bauen') },
    { b: 1.1, categories: ALL_CATEGORIES, mode: 'text', names: untranslated('Den Satz schreiben') },
  ],
  generate(level, rng) {
    const x = useById(rng.pick(usePool(level.categories)))
    if (level.mode === 'choice')
      return { item: x.id, options: rng.shuffle([x.past, x.perfect[0]!]) }
    if (level.mode === 'tiles')
      return {
        item: x.id,
        tiles: rng.shuffle([...words(rightSentence(x)).map(bare), ...useDistractors(x)]),
      }
    return { item: x.id }
  },
  answer(d) {
    const x = useById(d.item)
    const right = rightSentence(x)
    if (d.options) return { kind: 'choice', count: 2, correct: d.options.indexOf(right) }
    if (d.tiles) return { kind: 'tiles', tiles: d.tiles, accept: [words(right)] }
    return { kind: 'text', accept: typedVariants(right) }
  },
  bugs(d): readonly BugDef[] {
    const x = useById(d.item)
    const right = rightSentence(x)
    const tag = useTag(x)
    if (d.options) {
      const index = d.options.findIndex((o) => o !== right)
      return [{ tag, answer: { kind: 'choice', index } }]
    }
    if (d.tiles)
      return distinctBugs(
        { kind: 'tiles', words: words(right) },
        wrongSentences(x).map((s) => ({ tag, answer: { kind: 'tiles', words: words(s) } })),
      )
    return distinctBugs(
      text(right),
      wrongSentences(x)
        .flatMap(typedVariants)
        .map((s) => ({ tag, answer: text(s) })),
    )
  },
  render(d, t) {
    const x = useById(d.item)
    const end = x.question ? '?' : '.'
    const args = { context: nl(t, x.context), frame: nl(t, `${x.frame}${end}`) }
    if (d.options)
      return {
        ...t.say(`${U}.prompt.choice`, args),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, `${o}${end}`).text) },
      }
    if (d.tiles)
      return {
        ...t.say(`${U}.prompt.tiles`, args),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    return { ...t.say(`${U}.prompt`, args), input: { kind: 'text', lang: NL } }
  },
  hints(d, t) {
    const x = useById(d.item)
    return [
      t.say(`${U}.hint1`, { al: nl(t, 'al'), net: nl(t, 'net'), ooit: nl(t, 'ooit') }),
      t.say(`${U}.hint2.${x.category}`, {
        cue: nl(t, x.cue ?? ''),
        hebben: nl(t, 'hebben'),
        zijn: nl(t, 'zijn'),
      }),
    ]
  },
  feedback(tag, d, t) {
    const x = useById(d.item)
    const end = x.question ? '?' : '.'
    return t.say(`${U}.feedback.${tag.slice(U.length + 1)}`, {
      right: nl(t, `${rightSentence(x)}${end}`),
      cue: nl(t, x.cue ?? ''),
      toen: nl(t, 'toen'),
      hebben: nl(t, 'hebben'),
      zijn: nl(t, 'zijn'),
    })
  },
  explain(d, t) {
    const x = useById(d.item)
    const end = x.question ? '?' : '.'
    return [
      t.say(`${U}.step.${x.category}`, { cue: nl(t, x.cue ?? ''), inf: nl(t, x.inf) }),
      t.say(`${U}.step.answer`, {
        context: nl(t, x.context),
        dutch: nl(t, `${rightSentence(x)}${end}`),
        german: x.german,
      }),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    const x = useById(d.item)
    if (!level.categories.includes(x.category))
      problems.push(`${d.item} is not asked at this level`)
    if ((level.mode === 'choice') !== Boolean(d.options)) problems.push('choice and level disagree')
    if ((level.mode === 'tiles') !== Boolean(d.tiles)) problems.push('tiles and level disagree')
    if (d.tiles) {
      const extra = d.tiles.length - words(rightSentence(x)).length
      if (extra < 1 || extra > 3) problems.push('distractors: 1 to 3')
    }
    if ((x.cue === undefined) !== (x.category === 'story' || x.category === 'state'))
      problems.push(`${x.id}: cue and category disagree`)
    return problems
  },
})

export const generators = [weakGenerator, strongGenerator, useGenerator]
