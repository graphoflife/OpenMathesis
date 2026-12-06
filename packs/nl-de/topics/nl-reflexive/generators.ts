/**
 * Generators of nl.reflexive (theory.md sections 3, 6 and 7):
 * - nl.reflexive.forms.basic (fact per person): the reflexive pronoun. Level
 *   1 chooses it in a present sentence (`choice`); level 2 types it (`text`);
 *   level 3 types it in the perfect, with a modal, after inversion, in a
 *   subordinate clause, a question or an imperative; level 4 builds the
 *   sentence from tiles, the pronoun in its place.
 * - nl.reflexive.verbs.basic (fact per verb): which verbs are reflexive.
 *   A German sentence in Dutch: level 1 the right one of three sentences
 *   (`choice`); level 2 built from tiles; level 3 typed; level 4 the perfect
 *   from tiles; level 5 the perfect typed.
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
  formById,
  FORMS,
  GERMAN,
  NL,
  PERSON_NAME,
  PRONOUN,
  pronounMistakes,
  STRESSED,
  SUBJECT_SWAP,
  verbById,
  VERBS,
  zelf,
  ZIJN_FOR,
  type FormItem,
  type VerbItem,
} from './data.ts'

const F = 'nl.reflexive.forms'
const W = 'nl.reflexive.verbs'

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

/** The words of `bug` that are not in `right` (as a multiset): the tiles a mistake needs. */
function extraWords(right: readonly string[], bug: readonly string[]): string[] {
  const pool = right.map((x) => x.toLowerCase())
  const out: string[] = []
  for (const w of bug) {
    const i = pool.indexOf(w.toLowerCase())
    if (i >= 0) pool.splice(i, 1)
    else out.push(w)
  }
  return out
}

/** True when the tiles are the answer's words plus `n` new, distinct distractors. */
const tilesOk = (tiles: readonly string[], answer: readonly string[], n: number) =>
  tiles.length === answer.length + n &&
  new Set(tiles.map((w) => w.toLowerCase())).size ===
    new Set(answer.map((w) => w.toLowerCase())).size + n

/** The first word capitalized, as the tiles show it. */
const capitalized = (words: readonly string[]) =>
  words.map((w, i) => (i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w))

type Mistake = { readonly tag: string; readonly words: readonly string[] }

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

/**
 * Every typed form of a sentence: each order, the subject in its short form
 * (wij/we, zij/ze, jij/je), the stressed pronoun (mij, jou).
 */
function typedForms(
  orders: readonly (readonly string[])[],
  end: string,
  swaps: (order: readonly string[]) => Record<number, string>,
): string[] {
  const out: string[] = []
  for (const order of orders) {
    let variants: string[][] = [[...order]]
    for (const [i, other] of Object.entries(swaps(order))) {
      const k = Number(i)
      variants = variants.flatMap((v) => [v, v.map((w, j) => (j === k ? other : w))])
    }
    for (const v of variants) {
      const s = asSentence(v, end)
      if (!out.includes(s)) out.push(s)
    }
  }
  return out
}

/** Sentence bugs as tiles (only those the tiles allow) or as typed text. */
function sentenceBugs(
  right: readonly string[],
  end: string,
  mistakes: readonly Mistake[],
  tiles: readonly string[] | undefined,
): BugDef[] {
  if (tiles)
    return distinctBugs(
      tilesValue(right),
      mistakes
        .filter((m) => layable(m.words, tiles))
        .map((m) => ({ tag: m.tag, answer: tilesValue(m.words) })),
    )
  return distinctBugs(
    text(asSentence(right, end)),
    mistakes.map((m) => ({ tag: m.tag, answer: text(asSentence(m.words, end)) })),
  )
}

// Forms -----------------------------------------------------------------------------------

export interface FormsData {
  readonly item: string
  /** Level 1: three pronouns in display order. */
  readonly options?: readonly string[]
  /** Level 4: the tiles in display order, distractors included. */
  readonly tiles?: readonly string[]
}

interface FormsLevel extends LevelDef {
  readonly group: 'present' | 'position' | 'tiles'
  readonly form: 'choice' | 'text' | 'tiles'
}

const germanOf = (x: FormItem) => x.germanPronoun ?? GERMAN[x.person]
const formMistakes = (x: FormItem) =>
  pronounMistakes(x.person, germanOf(x)).map((m) => ({ tag: `${F}.${m.tag}`, text: m.word }))

/** The accepted pronouns: the weak form, and the stressed one (mij, jou) where it exists. */
const acceptedPronouns = (x: FormItem) => {
  const stressed = STRESSED[x.person]
  return stressed ? [PRONOUN[x.person], stressed] : [PRONOUN[x.person]]
}

/** Every sentence mistake of a tiles item, by its rule. */
function formSentenceMistakes(x: FormItem): Mistake[] {
  const out: Mistake[] = []
  const add = (tag: string, words: readonly string[]) => out.push({ tag: `${F}.${tag}`, words })
  for (const m of pronounMistakes(x.person, germanOf(x)))
    add(
      m.tag,
      x.words.map((w, i) => (i === x.pron ? m.word : w)),
    )
  const without = x.words.filter((_, i) => i !== x.pron)
  add('pronoun-missing', without)
  const late = x.late ?? without.length
  add('position', [...without.slice(0, late), PRONOUN[x.person], ...without.slice(late)])
  if (x.question && x.subj !== undefined && x.subj >= 0)
    add(
      'question-pronoun',
      x.words.filter((_, i) => i !== x.subj),
    )
  return out
}

const formPool = (group: FormsLevel['group']) =>
  FORMS.filter((x) => (group === 'tiles' ? x.tiles : x.group === group)).map((x) => x.id)

export const formsGenerator = defineGenerator<FormsData, FormsLevel>({
  id: `${F}.basic`,
  skill: F,
  levels: [
    {
      b: -1.2,
      group: 'present',
      form: 'choice',
      names: untranslated('me, je, zich, ons: auswählen'),
    },
    { b: -0.5, group: 'present', form: 'text', names: untranslated('Das Pronomen schreiben') },
    {
      b: 0.2,
      group: 'position',
      form: 'text',
      names: untranslated('Perfekt, Fragen, Nebensätze'),
    },
    { b: 0.9, group: 'tiles', form: 'tiles', names: untranslated('Das Pronomen an seinem Platz') },
  ],
  generate(level, rng) {
    const x = formById(rng.pick(formPool(level.group)))
    if (level.form === 'text') return { item: x.id }
    if (level.form === 'choice') {
      const wrong = formMistakes(x)
        .map((m) => m.text)
        .slice(0, 2)
      return { item: x.id, options: rng.shuffle([PRONOUN[x.person], ...wrong]) }
    }
    const right = capitalized(x.words)
    const extra = [formMistakes(x)[0]!.text, germanOf(x)]
    return { item: x.id, tiles: rng.shuffle([...right, ...extra]) }
  },
  fact: (d) => formById(d.item).person,
  answer(d) {
    const x = formById(d.item)
    if (d.options)
      return {
        kind: 'choice',
        count: d.options.length,
        correct: d.options.indexOf(PRONOUN[x.person]),
      }
    if (d.tiles)
      return { kind: 'tiles', tiles: d.tiles, accept: [capitalized(x.words), ...(x.alt ?? [])] }
    return { kind: 'text', accept: acceptedPronouns(x) }
  },
  bugs(d): readonly BugDef[] {
    const x = formById(d.item)
    if (d.options) return choiceBugs(d.options, PRONOUN[x.person], formMistakes(x))
    if (d.tiles) return sentenceBugs(x.words, x.end, formSentenceMistakes(x), d.tiles)
    return distinctBugs(
      text(PRONOUN[x.person]),
      formMistakes(x)
        .filter((m) => !acceptedPronouns(x).includes(m.text))
        .map((m) => ({ tag: m.tag, answer: text(m.text) })),
    )
  },
  render(d, t) {
    const x = formById(d.item)
    if (d.options) {
      const gap = (g: string) =>
        asSentence(
          x.words.map((w, i) => (i === x.pron ? g : w)),
          x.end,
        )
      return {
        ...t.say(`${F}.prompt`, {
          german: x.german,
          gap: nl(t, gap('___')),
          gapSpoken: nl(t, gap('…')),
        }),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, o).text) },
      }
    }
    if (d.tiles)
      return {
        ...t.say(`${F}.prompt.tiles`, { german: x.german }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    const before = asSentence(x.words.slice(0, x.pron), '')
    const after = x.words.slice(x.pron + 1).join(' ') + x.end
    return {
      ...t.say(`${F}.prompt.text`, { german: x.german }),
      input: { kind: 'text', lang: NL, before: nl(t, before).text, after: nl(t, after).text },
    }
  },
  hints(d, t) {
    const x = formById(d.item)
    const args = formArgs(t, x)
    const kind = ['ik', 'wij'].includes(x.person)
      ? 'first'
      : ['jij', 'jullie'].includes(x.person)
        ? 'second'
        : 'third'
    const second = d.tiles ? 'position' : kind
    return [t.say(`${F}.hint1`, args), t.say(`${F}.hint2.${second}`, args)]
  },
  feedback(tag, d, t) {
    const x = formById(d.item)
    return t.say(`${F}.feedback.${tag.slice(F.length + 1)}`, formArgs(t, x))
  },
  explain(d, t) {
    const x = formById(d.item)
    const args = formArgs(t, x)
    const steps: Said[] = [t.say(`${F}.step.person`, args)]
    if (x.group === 'position' || d.tiles) steps.push(t.say(`${F}.step.position`, args))
    steps.push(
      t.say(`${F}.step.answer`, { sentence: x.german, dutch: nl(t, asSentence(x.words, x.end)) }),
    )
    return steps
  },
  check(d, level) {
    const x = formById(d.item)
    const problems: string[] = []
    if (!formPool(level.group).includes(x.id)) problems.push(`${x.id} is not asked at this level`)
    if ((level.form === 'choice') !== Boolean(d.options)) problems.push('choice and level disagree')
    if ((level.form === 'tiles') !== Boolean(d.tiles)) problems.push('tiles and level disagree')
    if (d.options && new Set(d.options).size !== 3) problems.push('options not distinct')
    if (d.tiles && !tilesOk(d.tiles, x.words, 2)) problems.push('not 2 new distractors')
    if (x.words[x.pron] !== PRONOUN[x.person]) problems.push('pronoun not found')
    return problems
  },
})

/** The Dutch words the forms messages name. */
function formArgs(t: Toolkit, x: FormItem) {
  const subject = x.subj !== undefined && x.subj >= 0 ? x.words[x.subj]! : PERSON_NAME[x.person]
  return {
    subject: nl(t, x.person === 'plural' && x.subj === -1 ? 'de kinderen' : subject),
    pronoun: nl(t, PRONOUN[x.person]),
    german: germanOf(x),
    anchor: nl(t, x.words[x.pron - 1]!),
    ik: nl(t, 'ik'),
    wij: nl(t, 'wij'),
    u: nl(t, 'u'),
    me: nl(t, 'me'),
    je: nl(t, 'je'),
    ons: nl(t, 'ons'),
    zich: nl(t, 'zich'),
    jij: nl(t, 'jij'),
    jullie: nl(t, 'jullie'),
    hem: nl(
      t,
      pronounMistakes(x.person, germanOf(x)).find((m) => m.tag === 'hem-for-zich')?.word ?? 'hem',
    ),
  }
}

// Verbs -----------------------------------------------------------------------------------

export interface VerbsData {
  readonly item: string
  /** Level 1: the three sentences in display order, as item keys ('right', a tag). */
  readonly options?: readonly string[]
  /** Tiles levels: the tiles in display order, distractors included. */
  readonly tiles?: readonly string[]
}

interface VerbsLevel extends LevelDef {
  readonly perfect: boolean
  readonly form: 'choice' | 'tiles' | 'text'
}

/** Every mistake of theory.md section 6 that applies to the item, by its rule. */
function verbMistakes(x: VerbItem): Mistake[] {
  const out: Mistake[] = []
  const add = (tag: string, words: readonly string[]) => out.push({ tag: `${W}.${tag}`, words })
  const w = x.words
  if (x.kind === 'refl') {
    const p = x.pron!
    if (x.prep) add('preposition-kept', [...w.slice(0, p + 1), x.prep, ...w.slice(p + 1)])
    if (x.perfect) {
      const a = x.aux!
      add(
        'auxiliary-zijn',
        w.map((v, i) => (i === a ? (ZIJN_FOR[v] ?? v) : v)),
      )
      if (x.noGe)
        add(
          'participle',
          w.map((v, i) => (i === w.length - 1 ? `ge${v}` : v)),
        )
    }
    add(
      'reflexive-missing',
      w.filter((_, i) => i !== p),
    )
    add(
      'zichzelf-for-zich',
      w.map((v, i) => (i === p ? zelf(v) : v)),
    )
  }
  if (x.kind === 'not') {
    add('reflexive-added', x.added!)
    add('reflexive-added', [...w, PRONOUN[x.person]])
  }
  if (x.kind === 'body') {
    add('body-part-dative', x.dative!)
    add('reflexive-added', x.added!)
  }
  return out
}

/** The accepted orders and their typed forms. */
function verbOrders(x: VerbItem) {
  return [x.words, ...(x.alt ?? [])]
}
function verbTyped(x: VerbItem): string[] {
  return typedForms(verbOrders(x), x.end, (order) => {
    const swaps: Record<number, string> = {}
    const subjectWord = x.subj >= 0 ? x.words[x.subj] : undefined
    const s = subjectWord ? order.indexOf(subjectWord) : -1
    if (s >= 0 && SUBJECT_SWAP[order[s]!]) swaps[s] = SUBJECT_SWAP[order[s]!]!
    if (x.pron !== undefined && x.subj >= 0) {
      const stressed = STRESSED[x.person]
      const p = order.indexOf(PRONOUN[x.person], s + 1)
      if (stressed && p > 0) swaps[p] = stressed
    }
    return swaps
  })
}

const verbPool = (perfect: boolean) =>
  VERBS.filter((x) => Boolean(x.perfect) === perfect).map((x) => x.id)

export const verbsGenerator = defineGenerator<VerbsData, VerbsLevel>({
  id: `${W}.basic`,
  skill: W,
  levels: [
    { b: -1.2, perfect: false, form: 'choice', names: untranslated('Welcher Satz ist richtig?') },
    {
      b: -0.5,
      perfect: false,
      form: 'tiles',
      names: untranslated('Mit oder ohne Pronomen: bauen'),
    },
    {
      b: 0.2,
      perfect: false,
      form: 'text',
      names: untranslated('Mit oder ohne Pronomen: schreiben'),
    },
    { b: 0.8, perfect: true, form: 'tiles', names: untranslated('Im Perfekt: bauen') },
    { b: 1.3, perfect: true, form: 'text', names: untranslated('Im Perfekt: schreiben') },
  ],
  generate(level, rng) {
    const x = verbById(rng.pick(verbPool(level.perfect)))
    const mistakes = verbMistakes(x)
    if (level.form === 'text') return { item: x.id }
    if (level.form === 'choice') {
      const keys = mistakes.slice(0, 2).map((_, i) => `bug${i}`)
      return { item: x.id, options: rng.shuffle(['right', ...keys]) }
    }
    const extra: string[] = []
    for (const m of mistakes)
      for (const word of extraWords(x.words, m.words))
        if (extra.length < 2 && !extra.includes(word) && !x.words.includes(word)) extra.push(word)
    return { item: x.id, tiles: rng.shuffle([...capitalized(x.words), ...extra]) }
  },
  fact: (d) => verbById(d.item).lemma,
  answer(d) {
    const x = verbById(d.item)
    if (d.options)
      return { kind: 'choice', count: d.options.length, correct: d.options.indexOf('right') }
    if (d.tiles) {
      const tiles = d.tiles
      const alt = (x.alt ?? []).filter((a) => layable(a, tiles))
      return { kind: 'tiles', tiles, accept: [capitalized(x.words), ...alt] }
    }
    return { kind: 'text', accept: verbTyped(x) }
  },
  bugs(d): readonly BugDef[] {
    const x = verbById(d.item)
    const mistakes = verbMistakes(x)
    if (d.options)
      return d.options.flatMap((o, index) =>
        o === 'right'
          ? []
          : [{ tag: mistakes[Number(o.slice(3))]!.tag, answer: { kind: 'choice', index } }],
      )
    const typed = verbTyped(x).map((s) => s.toLowerCase())
    return sentenceBugs(
      x.words,
      x.end,
      d.tiles
        ? mistakes
        : mistakes.filter((m) => !typed.includes(asSentence(m.words, x.end).toLowerCase())),
      d.tiles,
    )
  },
  render(d, t) {
    const x = verbById(d.item)
    if (d.options) {
      const mistakes = verbMistakes(x)
      const sentence = (o: string) =>
        asSentence(o === 'right' ? x.words : mistakes[Number(o.slice(3))]!.words, x.end)
      return {
        ...t.say(`${W}.prompt.choice`, { german: x.german }),
        input: { kind: 'choice', options: d.options.map((o) => nl(t, sentence(o)).text) },
      }
    }
    if (d.tiles)
      return {
        ...t.say(`${W}.prompt.tiles`, { german: x.german }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    return { ...t.say(`${W}.prompt.text`, { german: x.german }), input: { kind: 'text', lang: NL } }
  },
  hints(d, t) {
    const x = verbById(d.item)
    const args = verbArgs(t, x)
    if (x.perfect && x.kind === 'refl')
      return [t.say(`${W}.hint1.perfect`, args), t.say(`${W}.hint2.${x.kind}`, args)]
    return [t.say(`${W}.hint1`, args), t.say(`${W}.hint2.${x.kind}`, args)]
  },
  feedback(tag, d, t) {
    const x = verbById(d.item)
    return t.say(`${W}.feedback.${tag.slice(W.length + 1)}`, verbArgs(t, x))
  },
  explain(d, t) {
    const x = verbById(d.item)
    const args = verbArgs(t, x)
    const steps: Said[] = [t.say(`${W}.step.${x.kind}`, args)]
    if (x.perfect)
      steps.push(t.say(x.kind === 'refl' ? `${W}.step.perfect` : `${W}.step.perfect.not`, args))
    steps.push(
      t.say(`${W}.step.answer`, { german: x.german, dutch: nl(t, asSentence(x.words, x.end)) }),
    )
    return steps
  },
  check(d, level) {
    const x = verbById(d.item)
    const problems: string[] = []
    if (Boolean(x.perfect) !== level.perfect) problems.push(`${x.id} is not asked at this level`)
    if ((level.form === 'choice') !== Boolean(d.options)) problems.push('choice and level disagree')
    if ((level.form === 'tiles') !== Boolean(d.tiles)) problems.push('tiles and level disagree')
    if (d.options && d.options.length !== 3) problems.push('not three options')
    if (d.tiles && !(tilesOk(d.tiles, x.words, 1) || tilesOk(d.tiles, x.words, 2)))
      problems.push('not 1–2 new distractors')
    if (x.pron !== undefined && x.words[x.pron] !== PRONOUN[x.person])
      problems.push('pronoun not found')
    return problems
  },
})

/** The Dutch words the verbs messages name. */
function verbArgs(t: Toolkit, x: VerbItem) {
  const last = x.words[x.words.length - 1]!
  /** Dutch, or nothing where the item has no such word. */
  const opt = (s: string) => (s === '' ? '' : t.foreign(NL, s))
  return {
    lemma: opt(x.lemma),
    germanLemma: x.germanLemma,
    pronoun: opt(PRONOUN[x.person]),
    zelf: opt(zelf(PRONOUN[x.person])),
    prep: opt(x.prep ?? ''),
    aux: opt(x.aux !== undefined ? x.words[x.aux]! : ''),
    zijn: opt(x.aux !== undefined ? (ZIJN_FOR[x.words[x.aux]!] ?? '') : ''),
    participle: opt(last),
    geParticiple: opt(`ge${last}`),
    possessive: opt(x.kind === 'body' ? x.words[2]! : ''),
    hebben: opt('hebben'),
    blij: opt('Ik ben blij.'),
    wash: opt('Ik was mijn handen.'),
  }
}

export const generators = [formsGenerator, verbsGenerator]
