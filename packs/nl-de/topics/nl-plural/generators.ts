/**
 * Generators of nl.plural (theory.md sections 6 and 7). Each asks the plural
 * of a noun shown with its article and German gloss ("het huis (das Haus)
 * → de ___"), as a choice of three spellings or typed.
 * - nl.plural.en.form: level 1 choice, words where nothing changes (hond);
 *   level 2 typed, short vowel (bal → ballen); level 3 typed, long vowel
 *   (boom → bomen); level 4 s → z, f → v (typed) and -ee → -eeën (choice);
 *   level 5 typed, all mixed.
 * - nl.plural.s.form: level 1 choice -s, -en or -e (tafel); level 2 typed
 *   -el/-er/-en/-e; level 3 typed diminutives in -je; level 4 typed -'s
 *   (auto's); level 5 typed, all mixed.
 * - nl.plural.irregular.form: the special plurals, one fact per word.
 *   Level 1 choice; level 2 typed -eren/-ien, stad, schip; level 3 typed the
 *   others; level 4 typed, all.
 */
import {
  defineGenerator,
  inLanguage,
  untranslated,
  type BugDef,
  type LevelDef,
  type Said,
} from '@openmathesis/pack-sdk'
import type { Toolkit } from '@openmathesis/pack-sdk'
import {
  byId,
  EN_NOUNS,
  IRREGULAR_NOUNS,
  S_NOUNS,
  type EnNoun,
  type IrregularNoun,
  type SNoun,
} from './words.ts'
import { NL } from '../../src/dutch.ts'

export interface PluralData {
  readonly word: string
  /** The options in display order (choice items); absent when typed. */
  readonly options?: readonly string[]
}

interface PluralLevel extends LevelDef {
  readonly words: readonly string[]
  /** Choice for every word, or only for the words that need it (-ee). */
  readonly choice: boolean
}

interface WrongForm {
  readonly key: string
  /** Tag of section 6; a choice option without a known mistake has none. */
  readonly tag?: string
}

interface NounBase {
  readonly id: string
  readonly article: 'de' | 'het'
  readonly plural: string
  readonly german: string
}

interface PluralSpec<N extends NounBase> {
  readonly skill: string
  readonly nouns: readonly N[]
  readonly levels: readonly PluralLevel[]
  readonly fact?: boolean
  /** The wrong forms by the rules of theory.md section 6, first rule wins. */
  wrong(n: N): readonly (WrongForm | undefined)[]
  /** Always a choice (the -ee words: the typed answer forgives a missing ë). */
  forceChoice?(n: N): boolean
  hints(n: N, t: Toolkit): readonly Said[]
  /** The steps before the answer. */
  steps(n: N, t: Toolkit): readonly Said[]
  feedback(tag: string, n: N, t: Toolkit): Said | undefined
}

const lower = (s: string) => s.toLowerCase()
const last = (s: string) => s.charAt(s.length - 1)

/** Wrong forms without the answer and without repeats. */
function distinctWrong(n: NounBase, list: readonly (WrongForm | undefined)[]): WrongForm[] {
  const seen = new Set([lower(n.plural)])
  const out: WrongForm[] = []
  for (const w of list) {
    if (!w || seen.has(lower(w.key))) continue
    seen.add(lower(w.key))
    out.push(w)
  }
  return out
}

const nounSaid = (t: Toolkit, n: NounBase) => t.foreign(NL, `${n.article} ${n.id}`)
const pluralSaid = (t: Toolkit, n: NounBase) => t.foreign(NL, `de ${n.plural}`)

function pluralGenerator<N extends NounBase>(spec: PluralSpec<N>) {
  const S = spec.skill
  const noun = (d: PluralData) => byId(spec.nouns, d.word)
  const isChoice = (level: PluralLevel, n: N) => level.choice || !!spec.forceChoice?.(n)

  return defineGenerator<PluralData, PluralLevel>({
    id: `${S}.form`,
    skill: S,
    levels: spec.levels,
    generate(level, rng) {
      const word = rng.pick(level.words)
      const n = byId(spec.nouns, word)
      if (!isChoice(level, n)) return { word }
      const wrong = distinctWrong(n, spec.wrong(n)).slice(0, 2)
      return { word, options: rng.shuffle([n.plural, ...wrong.map((w) => w.key)]) }
    },
    ...(spec.fact ? { fact: (d: PluralData) => d.word } : {}),
    answer(d) {
      const n = noun(d)
      if (d.options)
        return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(n.plural) }
      return { kind: 'text', accept: [n.plural, `de ${n.plural}`] }
    },
    bugs(d): readonly BugDef[] {
      const wrong = distinctWrong(noun(d), spec.wrong(noun(d))).filter((w) => w.tag)
      if (!d.options)
        return wrong.map((w) => ({ tag: w.tag!, answer: { kind: 'text', text: w.key } }))
      return wrong.flatMap((w) => {
        const index = d.options!.indexOf(w.key)
        return index < 0 ? [] : [{ tag: w.tag!, answer: { kind: 'choice' as const, index } }]
      })
    },
    render(d, t) {
      const n = noun(d)
      const said = t.say('nl.plural.prompt', { singular: nounSaid(t, n), german: n.german })
      if (d.options)
        return {
          ...said,
          input: { kind: 'choice', options: d.options.map((o) => inLanguage(NL, `de ${o}`)) },
        }
      return { ...said, input: { kind: 'text', lang: NL, before: inLanguage(NL, 'de') } }
    },
    hints: (d, t) => spec.hints(noun(d), t),
    feedback: (tag, d, t) => spec.feedback(tag, noun(d), t),
    explain(d, t) {
      const n = noun(d)
      return [
        ...spec.steps(n, t),
        t.say('nl.plural.step.answer', { singular: nounSaid(t, n), plural: pluralSaid(t, n) }),
      ]
    },
    check(d, level) {
      const n = noun(d)
      const problems: string[] = []
      if (!level.words.includes(d.word)) problems.push(`${d.word} is not asked at this level`)
      if (isChoice(level, n) !== !!d.options) problems.push('choice and typed mixed up')
      if (d.options && d.options.length !== 3) problems.push(`${d.options.length} options`)
      return problems
    },
  })
}

// -en ----------------------------------------------------------------------------------

const EN = 'nl.plural.en'
const ids = <N extends { id: string; rule: string }>(list: readonly N[], ...rules: string[]) =>
  list.filter((n) => rules.includes(n.rule)).map((n) => n.id)

/** Two examples per rule; the hint shows one that is not the asked word. */
const EN_EXAMPLES: Readonly<Record<EnNoun['rule'], readonly string[]>> = {
  none: ['hond', 'boek'],
  short: ['bal', 'kat'],
  long: ['boom', 'jaar'],
  z: ['huis', 'kaas'],
  v: ['huis'],
  ee: ['zee', 'idee'],
}

const example = (t: Toolkit, list: readonly NounBase[], id: string) => {
  const n = byId(list, id)
  return t.foreign(NL, `${n.id} → ${n.plural}`)
}

/** "bal-len", "bo-men": where the syllables split. */
function syllables(n: EnNoun): string {
  const cut = n.rule === 'short' ? n.id.length : n.plural.length - 3
  return `${n.plural.slice(0, cut)}-${n.plural.slice(cut)}`
}

export const enGenerator = pluralGenerator<EnNoun>({
  skill: EN,
  nouns: EN_NOUNS,
  levels: [
    {
      b: -1.1,
      // vrouw has no doubled-consonant mistake, so too few options.
      words: ids(EN_NOUNS, 'none').filter((id) => id !== 'vrouw'),
      choice: true,
      names: untranslated('Wort plus -en: wählen'),
    },
    {
      b: -0.4,
      words: ids(EN_NOUNS, 'short'),
      choice: false,
      names: untranslated('Kurzer Vokal: ballen'),
    },
    {
      b: 0.2,
      words: ids(EN_NOUNS, 'long'),
      choice: false,
      names: untranslated('Langer Vokal: bomen'),
    },
    {
      b: 0.7,
      words: [...ids(EN_NOUNS, 'z', 'v', 'ee'), 'bus', 'vis', 'tas', 'les'],
      choice: false,
      names: untranslated('s → z, f → v, zeeën'),
    },
    {
      b: 1.2,
      words: ids(EN_NOUNS, 'none', 'short', 'long', 'z', 'v'),
      choice: false,
      names: untranslated('Alles gemischt'),
    },
  ],
  forceChoice: (n) => n.rule === 'ee',
  wrong(n) {
    const w = n.id
    const plus = `${w}en`
    const doubled =
      n.rule === 'none' && !w.endsWith('w')
        ? `${w}${last(w)}en`
        : n.rule === 'long'
          ? `${n.plural.slice(0, -2)}${n.plural.charAt(n.plural.length - 3)}en`
          : undefined
    return [
      n.rule === 'long' ? { key: plus, tag: `${EN}.vowel-not-shortened` } : undefined,
      n.rule === 'short' ? { key: plus, tag: `${EN}.consonant-not-doubled` } : undefined,
      n.rule === 'z' ? { key: n.plural.replace('z', 's'), tag: `${EN}.s-not-z` } : undefined,
      n.rule === 'z' ? { key: plus, tag: `${EN}.s-not-z` } : undefined,
      n.rule === 'v' ? { key: plus, tag: `${EN}.f-not-v` } : undefined,
      n.rule === 'ee' ? { key: plus, tag: `${EN}.ee-diaeresis` } : undefined,
      doubled ? { key: doubled, tag: `${EN}.consonant-doubled` } : undefined,
      w.endsWith('s') ? undefined : { key: `${w}s`, tag: `${EN}.s-for-en` },
    ]
  },
  hints(n, t) {
    const ex = EN_EXAMPLES[n.rule].find((id) => id !== n.id) ?? EN_EXAMPLES[n.rule][0]!
    return [
      t.say(`${EN}.hint.default`),
      t.say(`${EN}.hint.${n.rule}`, { example: example(t, EN_NOUNS, ex) }),
    ]
  },
  steps(n, t) {
    const steps = [t.say(`${EN}.step.${n.rule}`, { singular: t.foreign(NL, n.id) })]
    if (n.rule === 'short' || n.rule === 'long')
      steps.push(t.say(`${EN}.step.syllables`, { cut: t.foreign(NL, syllables(n)) }))
    return steps
  },
  feedback(tag, n, t) {
    const name = tag.slice(EN.length + 1)
    if (!t.has(`${EN}.feedback.${name}`)) return undefined
    return t.say(`${EN}.feedback.${name}`, { singular: t.foreign(NL, n.id) })
  },
})

// -s -----------------------------------------------------------------------------------

const SS = 'nl.plural.s'

const S_EXAMPLES: Readonly<Record<SNoun['rule'], readonly string[]>> = {
  el: ['tafel', 'vader'],
  e: ['tante', 'pauze'],
  je: ['meisje', 'koekje'],
  apo: ['auto', 'oma'],
}

export const sGenerator = pluralGenerator<SNoun>({
  skill: SS,
  nouns: S_NOUNS,
  levels: [
    {
      b: -0.9,
      words: ids(S_NOUNS, 'el'),
      choice: true,
      names: untranslated('-s oder -en: wählen'),
    },
    {
      b: -0.3,
      words: ids(S_NOUNS, 'el', 'e'),
      choice: false,
      names: untranslated('Auf -el, -er, -e'),
    },
    {
      b: 0.2,
      words: ids(S_NOUNS, 'je'),
      choice: false,
      names: untranslated('Verkleinerung auf -je'),
    },
    {
      b: 0.7,
      words: ids(S_NOUNS, 'apo'),
      choice: false,
      names: untranslated("Mit Apostroph: auto's"),
    },
    {
      b: 1.2,
      words: S_NOUNS.map((n) => n.id),
      choice: false,
      names: untranslated('Alles gemischt'),
    },
  ],
  wrong(n) {
    const w = n.id
    return [
      n.rule === 'el' ? { key: `${w}en`, tag: `${SS}.en-for-s` } : undefined,
      n.rule === 'e' || n.rule === 'je' ? { key: `${w}n`, tag: `${SS}.en-for-s` } : undefined,
      n.rule === 'apo' ? { key: `${w}s`, tag: `${SS}.apostrophe-missing` } : undefined,
      n.rule !== 'apo' ? { key: `${w}'s`, tag: `${SS}.apostrophe-extra` } : undefined,
      n.rule === 'el' ? { key: `${w}e`, tag: `${SS}.german-plural` } : undefined,
    ]
  },
  hints(n, t) {
    const ex = S_EXAMPLES[n.rule].find((id) => id !== n.id)!
    return [
      t.say(n.rule === 'apo' ? `${SS}.hint.vowel` : `${SS}.hint.ending`),
      t.say(`${SS}.hint.${n.rule}`, { example: example(t, S_NOUNS, ex) }),
    ]
  },
  steps: (n, t) => [t.say(`${SS}.step.${n.rule}`, { singular: t.foreign(NL, n.id) })],
  feedback(tag, n, t) {
    const name = tag.slice(SS.length + 1)
    if (!t.has(`${SS}.feedback.${name}`)) return undefined
    return t.say(`${SS}.feedback.${name}`, { singular: t.foreign(NL, n.id) })
  },
})

// Special plurals ----------------------------------------------------------------------

const IR = 'nl.plural.irregular'

/** The regular rules applied to an irregular word (`regular-en`). */
const REGULAR: Readonly<Record<string, string>> = {
  kind: 'kinden',
  ei: 'eien',
  blad: 'bladden',
  koe: 'koeen',
  stad: 'stadden',
  schip: 'schippen',
  lid: 'lidden',
  glas: 'glassen',
  dag: 'daggen',
  weg: 'weggen',
  bad: 'badden',
  spel: 'spellen',
}

/** `german-plural`: the plural without its last -en (kinderen → kinder) or -n (dagen → dage). */
const germanLike = (plural: string) =>
  plural.endsWith('eren') ? plural.slice(0, -2) : plural.slice(0, -1)

export const irregularGenerator = pluralGenerator<IrregularNoun>({
  skill: IR,
  nouns: IRREGULAR_NOUNS,
  fact: true,
  levels: [
    {
      b: -0.9,
      words: IRREGULAR_NOUNS.map((n) => n.id),
      choice: true,
      names: untranslated('Wählen'),
    },
    {
      b: -0.2,
      words: ['kind', 'ei', 'blad', 'koe', 'stad', 'schip'],
      choice: false,
      names: untranslated('kinderen, eieren, steden'),
    },
    {
      b: 0.4,
      words: ['lid', 'glas', 'school', 'dag', 'weg', 'bad', 'spel'],
      choice: false,
      names: untranslated('glazen, dagen, spelen'),
    },
    { b: 1.0, words: IRREGULAR_NOUNS.map((n) => n.id), choice: false, names: untranslated('Alle') },
  ],
  wrong(n) {
    const regular = REGULAR[n.id]
    return [
      regular ? { key: regular, tag: `${IR}.regular-en` } : undefined,
      { key: germanLike(n.plural), tag: `${IR}.german-plural` },
      // A third option when the rules give only one wrong form (school → schoolen).
      { key: `${n.id}en` },
    ]
  },
  hints: (n, t) => [
    t.say(`${IR}.hint.german`, { german: n.germanPlural }),
    t.say(`${IR}.hint.${n.rule}`),
  ],
  steps: (n, t) => [
    t.say(`${IR}.step.${n.rule}`, { german: n.germanPlural, plural: t.foreign(NL, n.plural) }),
  ],
  feedback(tag, n, t) {
    if (tag === `${IR}.regular-en`) return t.say(`${IR}.feedback.regular-en`)
    if (tag === `${IR}.german-plural`) return t.say(`${IR}.feedback.german-plural`)
    return undefined
  },
})

export const generators = [enGenerator, sGenerator, irregularGenerator]
