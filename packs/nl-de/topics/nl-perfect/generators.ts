/**
 * Generators of nl.perfect (theory.md sections 3, 6 and 7):
 * - nl.perfect.weak.basic: "Wie heisst das Partizip von «werken»?" Level 1
 *   chooses among the right form, the wrong ending and ge- + infinitive
 *   (`choice`) for plain stems; level 2 types them (`text`); level 3 adds stems
 *   ending in t or d and v/z infinitives; level 4 the verbs without ge-.
 * - nl.perfect.strong.basic (fact per verb): the participle of a strong or
 *   mixed verb. Level 1 chooses among the right form, the German participle
 *   and a regular form (`choice`) for look-alikes; level 2 types them; level 3
 *   types those with another vowel or letter; level 4 the mixed verbs and those
 *   without ge-.
 * - nl.perfect.auxiliary.basic: hebben or zijn in a sentence with a gap. Level
 *   1 chooses between the two (`choice`) in clear cases; level 2 with the
 *   wrong person as a third option and the state and posture verbs; level 3
 *   types the auxiliary (`text`), all cases with goal verbs; level 4 builds
 *   the German sentence in Dutch from tiles (`tiles`).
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
import type { AnswerValue } from '@openmathesis/core'
import {
  auxForm,
  auxIndex,
  capital,
  ending,
  hasGe,
  kofschipEnding,
  lastSound,
  NL,
  otherAux,
  participleOf,
  prefixOf,
  punctuated,
  rawStem,
  sentenceById,
  SENTENCES,
  STRONG,
  strongByInf,
  subjectOf,
  WEAK,
  weakByInf,
  weakParticiple,
  withAux,
  words,
  wrongPersonForm,
  type Category,
  type Sentence,
  type StrongGroup,
  type WeakGroup,
  type WeakVerb,
} from './verbs.ts'

const W = 'nl.perfect.weak'
const S = 'nl.perfect.strong'
const A = 'nl.perfect.auxiliary'

const nl = (t: Toolkit, s: string): Said => t.foreign(NL, s)
const text = (s: string): AnswerValue => ({ kind: 'text', text: s })

/** Bugs on the options of a choice item: each wrong option that is a known mistake. */
function choiceBugs(
  options: readonly string[],
  right: string,
  bugs: readonly { tag: string; text: string }[],
): BugDef[] {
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

const auxPhrase = (aux: 'hebben' | 'zijn') => (aux === 'hebben' ? 'ik heb' : 'ik ben')

/** The participle with "ik heb" or "ik ben" in front, or alone where both are usual. */
const withIk = (aux: 'hebben' | 'zijn' | undefined, part: string) =>
  aux ? `${auxPhrase(aux)} ${part}` : part

// Weak -------------------------------------------------------------------------------

export interface WeakData {
  readonly verb: string
  /** Level 1: the three forms in display order. */
  readonly options?: readonly string[]
}

interface WeakLevel extends LevelDef {
  readonly groups: readonly WeakGroup[]
  readonly choice?: boolean
}

/** The verbs of the groups; the newer groups of a level twice as often. */
const weakPool = (groups: readonly WeakGroup[]) => {
  const pool = WEAK.filter((x) => groups.includes(x.group)).map((x) => x.inf)
  const fresh = groups.length > 1 ? groups.slice(1) : []
  return [...pool, ...WEAK.filter((x) => fresh.includes(x.group)).map((x) => x.inf)]
}

/** The known wrong forms of a weak participle (theory.md section 6), in feedback order. */
function weakMistakes(verb: WeakVerb): { tag: string; text: string }[] {
  const part = weakParticiple(verb)
  const ge = hasGe(verb) ? 'ge' : ''
  const out: { tag: string; text: string }[] = []
  const add = (tag: string, s: string) => out.push({ tag: `${W}.${tag}`, text: s })
  const end = ending(verb)
  if (end === 't') add('d-for-t', `${ge}${verb.stem}d`)
  if (end === 'd') add('t-for-d', `${ge}${verb.stem}t`)
  if (end === '' && verb.stem.endsWith('d')) add('t-for-d', `${ge}${verb.stem}t`)
  if (end === '' && verb.stem.endsWith('t')) add('double-t', `${part}t`)
  if (hasGe(verb)) add('ge-missing', `${verb.stem}${end}`)
  else add('ge-after-prefix', `ge${part}`)
  const raw = rawStem(verb)
  if (raw !== verb.stem) {
    const rawEnd = raw.endsWith('t') || raw.endsWith('d') ? '' : kofschipEnding(verb)
    add('stem-spelling', `${ge}${raw}${rawEnd}`)
  }
  add('infinitive', `${ge}${verb.inf}`)
  if (verb.germanPart) add('german-word', verb.germanPart)
  return out
}

/** The first hint's second half and the explanation's ending step. */
const weakRule = (verb: WeakVerb) =>
  verb.group === 'vz' ? 'vz' : ending(verb) === '' ? 'td' : ending(verb) === 't' ? 't' : 'd'

export const weakGenerator = defineGenerator<WeakData, WeakLevel>({
  id: `${W}.basic`,
  skill: W,
  levels: [
    { b: -1.2, groups: ['easy'], choice: true, names: untranslated('-t oder -d? Auswählen') },
    { b: -0.5, groups: ['easy'], names: untranslated('ge- + Stamm + t/d schreiben') },
    { b: 0.3, groups: ['easy', 'td', 'vz'], names: untranslated('Stamm auf t oder d; v und z') },
    {
      b: 1.0,
      groups: ['td', 'vz', 'prefix'],
      names: untranslated('Ohne ge-: bestellen, verhuizen'),
    },
  ],
  generate(level, rng) {
    const verb = weakByInf(rng.pick(weakPool(level.groups)))
    if (!level.choice) return { verb: verb.inf }
    const mistakes = weakMistakes(verb)
    const wrongEnding = mistakes.find((m) => m.tag.endsWith('-for-t') || m.tag.endsWith('-for-d'))
    const infinitive = mistakes.find((m) => m.tag === `${W}.infinitive`)
    const options = [weakParticiple(verb), wrongEnding?.text ?? '', infinitive?.text ?? '']
    return { verb: verb.inf, options: rng.shuffle(options) }
  },
  answer(d) {
    const right = weakParticiple(weakByInf(d.verb))
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(right) }
    return { kind: 'text', accept: [right] }
  },
  bugs(d): readonly BugDef[] {
    const verb = weakByInf(d.verb)
    const right = weakParticiple(verb)
    const mistakes = weakMistakes(verb)
    if (d.options) return choiceBugs(d.options, right, mistakes)
    return distinctBugs(
      text(right),
      mistakes.map((m) => ({ tag: m.tag, answer: text(m.text) })),
    )
  },
  render(d, t) {
    const verb = weakByInf(d.verb)
    const args = { inf: nl(t, verb.inf), german: verb.german }
    if (d.options)
      return {
        ...t.say(`${W}.prompt.choice`, args),
        input: {
          kind: 'choice',
          options: d.options.map((o) => nl(t, `${auxPhrase(verb.aux)} ${o}`).text),
        },
      }
    return {
      ...t.say(`${W}.prompt`, args),
      input: { kind: 'text', lang: NL, before: nl(t, auxPhrase(verb.aux)).text },
    }
  },
  hints(d, t) {
    const verb = weakByInf(d.verb)
    const args = { inf: nl(t, verb.inf), stem: nl(t, verb.stem) }
    const second = verb.group === 'prefix' ? 'prefix' : weakRule(verb)
    return [t.say(`${W}.hint1`, args), t.say(`${W}.hint2.${second}`, args)]
  },
  feedback(tag, d, t) {
    const verb = weakByInf(d.verb)
    const key = tag.slice(W.length + 1)
    const variant =
      key === 't-for-d' ? (verb.group === 'vz' ? '.vz' : ending(verb) === '' ? '.td' : '') : ''
    return t.say(`${W}.feedback.${key}${variant}`, {
      inf: nl(t, verb.inf),
      stem: nl(t, verb.stem),
      part: nl(t, weakParticiple(verb)),
      letter: lastSound(verb),
    })
  },
  explain(d, t) {
    const verb = weakByInf(d.verb)
    const part = weakParticiple(verb)
    const args = {
      inf: nl(t, verb.inf),
      stem: nl(t, verb.stem),
      letter: lastSound(verb),
      last: verb.stem.slice(-1),
      part: nl(t, part),
      prefix: prefixOf(verb.inf),
      sentence: nl(t, `${auxPhrase(verb.aux)} ${part}`),
    }
    return [
      t.say(`${W}.step.stem`, args),
      t.say(`${W}.step.${weakRule(verb)}`, args),
      t.say(hasGe(verb) ? `${W}.step.ge` : `${W}.step.prefix`, args),
      t.say(`${W}.step.answer`, args),
    ]
  },
  check(d, level) {
    const problems: string[] = []
    const verb = weakByInf(d.verb)
    if (!level.groups.includes(verb.group)) problems.push(`${d.verb} is not asked at this level`)
    if (Boolean(level.choice) !== Boolean(d.options)) problems.push('choice and level disagree')
    if (d.options && (new Set(d.options).size !== 3 || d.options.includes('')))
      problems.push('options not distinct')
    return problems
  },
})

// Strong -----------------------------------------------------------------------------

export interface StrongData {
  readonly verb: string
  /** Level 1: the three forms in display order. */
  readonly options?: readonly string[]
}

interface StrongLevel extends LevelDef {
  readonly groups: readonly StrongGroup[]
  readonly choice?: boolean
}

const strongPool = (groups: readonly StrongGroup[], choice: boolean) =>
  STRONG.filter((x) => groups.includes(x.group))
    .filter((x) => !choice || strongMistakes(x.inf).length >= 2)
    .map((x) => x.inf)

/** The known wrong forms of a strong participle (theory.md section 6), in feedback order. */
function strongMistakes(inf: string): { tag: string; text: string }[] {
  const verb = strongByInf(inf)
  const out: { tag: string; text: string }[] = []
  const add = (tag: string, s: string) => {
    if (s !== verb.part && !out.some((o) => o.text === s)) out.push({ tag: `${S}.${tag}`, text: s })
  }
  if (verb.germanPart)
    add(verb.germanKind === 'vowel' ? 'german-vowel' : 'german-word', verb.germanPart)
  if (verb.noGe) add('no-ge', `ge${verb.part}`)
  if (verb.mixed) add('mixed-ending', `ge${verb.inf}`)
  if (verb.weak) add('weak-ending', verb.weak)
  if (!verb.noGe && !verb.mixed) add('infinitive', `ge${verb.inf}`)
  return out
}

export const strongGenerator = defineGenerator<StrongData, StrongLevel>({
  id: `${S}.basic`,
  skill: S,
  levels: [
    {
      b: -1.0,
      groups: ['alike'],
      choice: true,
      names: untranslated('Wie im Deutschen, auswählen'),
    },
    { b: -0.4, groups: ['alike'], names: untranslated('Wie im Deutschen, schreiben') },
    { b: 0.3, groups: ['vowel'], names: untranslated('Anderer Vokal: geschreven, gegaan') },
    { b: 1.0, groups: ['mixed'], names: untranslated('gekocht, gebracht; ohne ge-') },
  ],
  generate(level, rng) {
    const inf = rng.pick(strongPool(level.groups, Boolean(level.choice)))
    if (!level.choice) return { verb: inf }
    const wrong = strongMistakes(inf)
      .slice(0, 2)
      .map((m) => m.text)
    return { verb: inf, options: rng.shuffle([strongByInf(inf).part, ...wrong]) }
  },
  fact: (d) => d.verb,
  answer(d) {
    const right = strongByInf(d.verb).part
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(right) }
    return { kind: 'text', accept: [right] }
  },
  bugs(d): readonly BugDef[] {
    const verb = strongByInf(d.verb)
    const mistakes = strongMistakes(d.verb)
    if (d.options) return choiceBugs(d.options, verb.part, mistakes)
    return distinctBugs(
      text(verb.part),
      mistakes.map((m) => ({ tag: m.tag, answer: text(m.text) })),
    )
  },
  render(d, t) {
    const verb = strongByInf(d.verb)
    const args = { inf: nl(t, verb.inf), german: verb.german }
    if (d.options)
      return {
        ...t.say(`${S}.prompt.choice`, args),
        input: {
          kind: 'choice',
          options: d.options.map((o) => nl(t, withIk(verb.aux, o)).text),
        },
      }
    return {
      ...t.say(`${S}.prompt`, args),
      input: verb.aux
        ? { kind: 'text', lang: NL, before: nl(t, auxPhrase(verb.aux)).text }
        : { kind: 'text', lang: NL },
    }
  },
  hints(d, t) {
    const verb = strongByInf(d.verb)
    const first = verb.noGe
      ? 'no-ge'
      : verb.mixed
        ? 'mixed'
        : verb.germanPart?.endsWith('en')
          ? 'german'
          : 'strong'
    const start = verb.part.slice(0, Math.ceil(verb.part.length / 2))
    return [
      t.say(`${S}.hint1.${first}`, {
        inf: nl(t, verb.inf),
        germanPart: verb.germanPart ?? '',
        german: verb.german,
      }),
      t.say(`${S}.hint2`, { start: nl(t, `${start}…`) }),
    ]
  },
  feedback(tag, d, t) {
    const verb = strongByInf(d.verb)
    const key = tag.slice(S.length + 1)
    return t.say(`${S}.feedback.${key}`, {
      inf: nl(t, verb.inf),
      part: nl(t, verb.part),
      germanPart: verb.germanPart ?? '',
    })
  },
  explain(d, t) {
    const verb = strongByInf(d.verb)
    const args = {
      hebben: nl(t, 'hebben'),
      zijn: nl(t, 'zijn'),
      inf: nl(t, verb.inf),
      part: nl(t, verb.part),
      german: verb.german,
      germanPart: verb.germanPart ?? '',
      sentence: nl(t, withIk(verb.aux, verb.part)),
    }
    const kind = verb.noGe ? 'no-ge' : verb.mixed ? 'mixed' : 'strong'
    const steps = [t.say(`${S}.step.${kind}`, args)]
    if (verb.germanPart) steps.push(t.say(`${S}.step.german`, args))
    steps.push(t.say(verb.aux ? `${S}.step.answer` : `${S}.step.answer.both`, args))
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    if (!strongPool(level.groups, Boolean(level.choice)).includes(d.verb))
      problems.push(`${d.verb} is not asked at this level`)
    if (Boolean(level.choice) !== Boolean(d.options)) problems.push('choice and level disagree')
    if (d.options && new Set(d.options).size !== 3) problems.push('options not distinct')
    return problems
  },
})

// Auxiliary --------------------------------------------------------------------------

export interface AuxData {
  readonly sentence: string
  /** Choice levels: the auxiliary forms in display order. */
  readonly options?: readonly string[]
  /** Tiles level: the tiles in display order, distractors included. */
  readonly tiles?: readonly string[]
}

type AuxMode = 'choice2' | 'choice3' | 'text' | 'tiles'

interface AuxLevel extends LevelDef {
  readonly categories: readonly Category[]
  readonly mode: AuxMode
}

const auxPool = (categories: readonly Category[]) =>
  SENTENCES.filter((x) => categories.includes(x.category)).map((x) => x.id)

/** The tag of the other auxiliary in this sentence. */
const otherAuxTag = (sentence: Sentence) =>
  sentence.aux === 'zijn'
    ? `${A}.hebben-for-zijn`
    : sentence.category === 'posture'
      ? `${A}.posture-zijn`
      : `${A}.zijn-for-hebben`

/** All accepted word orders. */
const orders = (sentence: Sentence) => [sentence.dutch, ...(sentence.alt ?? [])]

const indexIn = (s: string, form: string) =>
  words(s)
    .map((x) => x.toLowerCase())
    .indexOf(form)

/** The tile distractors: the other auxiliary, the infinitive, the German participle. */
function distractors(sentence: Sentence): string[] {
  const a = auxIndex(sentence)
  const other = auxForm(otherAux(sentence.aux), sentence.person)
  const out = [a === 0 ? capital(other) : other, sentence.inf]
  if (sentence.germanPart && sentence.germanPart !== participleOf(sentence))
    out.push(sentence.germanPart)
  return out
}

/** The participle moved next to the auxiliary (after the subject in a question). */
function participleEarly(sentence: Sentence): string[] {
  const list = words(sentence.dutch)
  const part = list.pop() ?? ''
  const a = auxIndex(sentence)
  const at = a === 0 ? a + 2 : a + 1
  return [...list.slice(0, at), part, ...list.slice(at)]
}

const gapped = (sentence: Sentence, gap: string) =>
  punctuated(
    sentence,
    words(sentence.dutch)
      .map((x, i) => (i === auxIndex(sentence) ? gap : x))
      .join(' '),
  )

export const auxiliaryGenerator = defineGenerator<AuxData, AuxLevel>({
  id: `${A}.basic`,
  skill: A,
  levels: [
    {
      b: -1.0,
      categories: ['clear'],
      mode: 'choice2',
      names: untranslated('hebben oder zijn? Klare Fälle'),
    },
    {
      b: -0.3,
      categories: ['clear', 'state', 'posture'],
      mode: 'choice3',
      names: untranslated('Mit blijven, worden, zitten'),
    },
    {
      b: 0.4,
      categories: ['clear', 'state', 'posture', 'goal'],
      mode: 'text',
      names: untranslated('Hilfsverb schreiben, mit Ziel'),
    },
    {
      b: 1.1,
      categories: ['clear', 'state', 'posture', 'goal'],
      mode: 'tiles',
      names: untranslated('Den ganzen Satz bauen'),
    },
  ],
  generate(level, rng) {
    const sentence = sentenceById(rng.pick(auxPool(level.categories)))
    const right = auxForm(sentence.aux, sentence.person)
    const other = auxForm(otherAux(sentence.aux), sentence.person)
    if (level.mode === 'choice2')
      return { sentence: sentence.id, options: rng.shuffle([right, other]) }
    if (level.mode === 'choice3')
      return {
        sentence: sentence.id,
        options: rng.shuffle([right, other, wrongPersonForm(sentence.aux, sentence.person)]),
      }
    if (level.mode === 'text') return { sentence: sentence.id }
    return {
      sentence: sentence.id,
      tiles: rng.shuffle([...words(sentence.dutch), ...distractors(sentence)]),
    }
  },
  answer(d) {
    const sentence = sentenceById(d.sentence)
    const right = auxForm(sentence.aux, sentence.person)
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(right) }
    if (d.tiles) return { kind: 'tiles', tiles: d.tiles, accept: orders(sentence).map(words) }
    return { kind: 'text', accept: [right] }
  },
  bugs(d): readonly BugDef[] {
    const sentence = sentenceById(d.sentence)
    const right = auxForm(sentence.aux, sentence.person)
    const other = auxForm(otherAux(sentence.aux), sentence.person)
    const wrongPerson = wrongPersonForm(sentence.aux, sentence.person)
    const mistakes = [
      { tag: otherAuxTag(sentence), text: other },
      { tag: `${A}.wrong-person`, text: wrongPerson },
    ]
    if (d.options) return choiceBugs(d.options, right, mistakes)
    if (d.tiles) {
      const bugs: BugDef[] = orders(sentence).map((s) => ({
        tag: otherAuxTag(sentence),
        answer: { kind: 'tiles', words: words(withAux(s, indexIn(s, right), other)) },
      }))
      bugs.push({
        tag: `${A}.participle-early`,
        answer: { kind: 'tiles', words: participleEarly(sentence) },
      })
      return distinctBugs({ kind: 'tiles', words: words(sentence.dutch) }, bugs)
    }
    return distinctBugs(
      text(right),
      mistakes.map((m) => ({ tag: m.tag, answer: text(m.text) })),
    )
  },
  render(d, t) {
    const sentence = sentenceById(d.sentence)
    const german = sentence.german
    if (d.tiles)
      return {
        ...t.say(`${A}.prompt.tiles`, { german }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    const args = {
      german,
      gap: nl(t, gapped(sentence, '___')),
      gapSpoken: nl(t, gapped(sentence, '…')),
      hebben: nl(t, 'hebben'),
      zijn: nl(t, 'zijn'),
    }
    if (d.options)
      return {
        ...t.say(`${A}.prompt.choice`, args),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, o).text) },
      }
    return { ...t.say(`${A}.prompt`, args), input: { kind: 'text', lang: NL } }
  },
  hints(d, t) {
    const sentence = sentenceById(d.sentence)
    const args = { hebben: nl(t, 'hebben'), zijn: nl(t, 'zijn'), inf: nl(t, sentence.inf) }
    const first = d.tiles ? (auxIndex(sentence) === 0 ? 'order.question' : 'order') : 'rule'
    const second =
      sentence.category === 'goal'
        ? `goal-${sentence.aux}`
        : sentence.category === 'clear'
          ? `clear-${sentence.aux}`
          : sentence.category
    return [t.say(`${A}.hint1.${first}`, args), t.say(`${A}.hint2.${second}`, args)]
  },
  feedback(tag, d, t) {
    const sentence = sentenceById(d.sentence)
    const base = tag.slice(A.length + 1)
    const key = base === 'hebben-for-zijn' && sentence.category === 'state' ? `${base}.state` : base
    return t.say(`${A}.feedback.${key}`, {
      inf: nl(t, sentence.inf),
      hebben: nl(t, 'hebben'),
      zijn: nl(t, 'zijn'),
      subject: nl(t, subjectOf(sentence)),
      form: nl(t, auxForm(sentence.aux, sentence.person)),
      right: nl(t, punctuated(sentence, sentence.dutch)),
    })
  },
  explain(d, t) {
    const sentence = sentenceById(d.sentence)
    const args = {
      inf: nl(t, sentence.inf),
      hebben: nl(t, 'hebben'),
      zijn: nl(t, 'zijn'),
      subject: nl(t, subjectOf(sentence)),
      form: nl(t, auxForm(sentence.aux, sentence.person)),
      part: nl(t, participleOf(sentence)),
      dutch: nl(t, punctuated(sentence, sentence.dutch)),
      german: sentence.german,
    }
    const why =
      sentence.category === 'goal'
        ? `goal-${sentence.aux}`
        : sentence.category === 'clear'
          ? `clear-${sentence.aux}`
          : sentence.category
    const steps = [
      t.say(`${A}.step.${why}`, args),
      t.say(sentence.person === 'inv' ? `${A}.step.form.inv` : `${A}.step.form`, args),
    ]
    if (d.tiles)
      steps.push(
        t.say(auxIndex(sentence) === 0 ? `${A}.step.order.question` : `${A}.step.order`, args),
      )
    steps.push(
      t.say(auxIndex(sentence) === 0 ? `${A}.step.answer.question` : `${A}.step.answer`, args),
    )
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    const sentence = sentenceById(d.sentence)
    if (!level.categories.includes(sentence.category))
      problems.push(`${d.sentence} is not asked at this level`)
    if (auxIndex(sentence) < 0) problems.push(`${d.sentence}: auxiliary not found`)
    const wantOptions = level.mode === 'choice2' ? 2 : level.mode === 'choice3' ? 3 : 0
    if ((d.options?.length ?? 0) !== wantOptions) problems.push('options and level disagree')
    if (d.options && new Set(d.options).size !== d.options.length)
      problems.push('options not distinct')
    if ((level.mode === 'tiles') !== Boolean(d.tiles)) problems.push('tiles and level disagree')
    if (d.tiles && d.tiles.length - words(sentence.dutch).length !== distractors(sentence).length)
      problems.push('distractors missing')
    return problems
  },
})

export const generators = [weakGenerator, strongGenerator, auxiliaryGenerator]
