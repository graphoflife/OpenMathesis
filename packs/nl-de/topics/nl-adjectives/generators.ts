/**
 * Generators of nl.adjectives (theory.md sections 4, 6 and 7):
 * - nl.adjectives.ending.basic: the ending -e. Level 1: after zijn or after
 *   de/het/dit/mijn, choice of two (groot or grote); level 2: after
 *   de/het/dit/mijn, typed; level 3: after een or without article, het- and
 *   de-words mixed, typed; level 4: all situations with the plural and the
 *   spelling changes (dikke, lieve, grijze), typed; level 5: a German
 *   sentence built from word tiles with two adjectives (Het grote huis is erg
 *   oud), the wrong form, the -e after erg and the German form as distractors.
 * - nl.adjectives.comparison.basic: comparative and superlative. Level 1:
 *   groter dan, choice (the form, or dan against als); level 2: sentences with
 *   dan and with net zo … als from word tiles; level 3: the comparative typed
 *   with the spelling changes and -der; level 4: the superlative typed (het
 *   grootst, de grootste); level 5: beter, best, meer, meest, minder, liever.
 */
import type { AnswerValue } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  inLanguage,
  untranslated,
  type BugDef,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  adjective,
  ADJECTIVES,
  askedForm,
  comparable,
  COMP_SENTENCES,
  compSentence,
  determiners,
  fill,
  fits,
  gapSentence,
  germanAttributive,
  germanTilesSentence,
  germanWithArticle,
  noun,
  NOUNS,
  plainE,
  sentenceWords,
  takesE,
  tilesAdjective,
  tilesWords,
  type CompKind,
  type Noun,
  type Situation,
  type Spelling,
  type TilesDet,
} from './data.ts'
import { capitalFirst as capitalized, NL } from '../../src/dutch.ts'

const E = 'nl.adjectives.ending'
const C = 'nl.adjectives.comparison'

const nl = (t: Toolkit, text: string) => t.foreign(NL, text)

/** Text without accents, to keep mistakes out that the text check accepts with an accent note. */
const bare = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')

// The ending -e -----------------------------------------------------------------------

export interface EndingData {
  readonly form: 'choice' | 'text' | 'tiles'
  readonly noun: string
  readonly adj: string
  readonly sit: Situation
  /** The determiner of the gap sentence ('' for none). */
  readonly det: string
  /** Choice: the stem and the -e form in display order. */
  readonly options?: readonly string[]
  /** Tiles: how the subject starts, the adjective after erg, the tiles in display order. */
  readonly tilesDet?: TilesDet
  readonly adj2?: string
  readonly tiles?: readonly string[]
}

interface EndingLevel extends LevelDef {
  readonly form: EndingData['form']
  readonly sits: readonly Situation[]
  readonly spellings: readonly Spelling[]
}

/** The right form of the asked adjective. */
function rightEnding(d: EndingData): string {
  const x = noun(d.noun)
  const y = adjective(d.adj)
  if (d.form === 'tiles') return tilesAdjective(d.tilesDet!, x, y)
  return takesE(d.sit, x) ? y.e : y.stem
}

/** The situation of a tiles item's first adjective, as a gap situation. */
const tilesSit = (d: EndingData): Situation => (d.tilesDet === 'een' ? 'een' : 'def')

/** The tag of the other form (stem for -e, -e for the stem), theory.md section 6. */
function otherFormTag(sit: Situation, x: Noun): string {
  if (!takesE(sit, x)) return sit === 'pred' ? `${E}.e-predicative` : `${E}.e-on-het`
  if (sit === 'plural') return x.article === 'het' ? `${E}.no-e-plural` : `${E}.no-e`
  if (sit === 'een' || sit === 'bare') return `${E}.het-with-de`
  return `${E}.no-e`
}

/** Wrong forms of the asked adjective with their tags (text and tiles). */
function endingMistakes(sit: Situation, x: Noun, adj: string): { tag: string; form: string }[] {
  const y = adjective(adj)
  const e = takesE(sit, x)
  const out = [{ tag: otherFormTag(sit, x), form: e ? y.stem : y.e }]
  if (e && y.spelling !== 'plain') out.push({ tag: `${E}.spelling-${y.spelling}`, form: plainE(y) })
  if (!e && sit !== 'pred') out.push({ tag: `${E}.german-ending`, form: `${y.stem}es` })
  return out
}

/** The gap sentence as a said text, the gap shown as ___ and spoken as a pause. */
function gapSaid(d: EndingData): Said {
  const g = gapSentence(d.sit, d.det, noun(d.noun))
  return {
    text: inLanguage(NL, `${g.before} ___${g.after}`),
    spoken: inLanguage(NL, `${g.before} …${g.after}`),
  }
}

const filledSentence = (d: EndingData, form: string) => {
  const g = gapSentence(d.sit, d.det, noun(d.noun))
  return `${g.before} ${form}${g.after}`
}

/** Hint and step key of the situation: pred, def, een-het, een-de, bare-het, bare-de, plural. */
const sitKey = (sit: Situation, x: Noun) =>
  sit === 'een' || sit === 'bare' ? `${sit}-${x.article}` : sit

/** Adjectives of a noun with a spelling of the level. */
const adjectivesFor = (x: Noun, spellings: readonly Spelling[]) =>
  x.adjectives.filter((s) => spellings.includes(adjective(s).spelling))

/** Pairs for a tiles sentence: the second adjective after erg, of another kind than the first. */
const secondAdjectives = (x: Noun, first: string) =>
  x.adjectives.filter((s) => {
    const y = adjective(s)
    return s !== first && y.erg && y.dim !== adjective(first).dim
  })

const TILES_NOUNS = NOUNS.filter(
  (x) => x.see && x.plural && x.adjectives.some((s) => secondAdjectives(x, s).length > 0),
)
const TILES_DETS: readonly TilesDet[] = ['def', 'mijn', 'een']

/** The tiles distractors: the other form of the first adjective, the second with -e, the German form. */
function tilesExtras(d: EndingData): { tag: string; index: number; word: string }[] {
  const x = noun(d.noun)
  const y = adjective(d.adj)
  const z = adjective(d.adj2!)
  const right = rightEnding(d)
  const out = [
    { tag: otherFormTag(tilesSit(d), x), index: 1, word: right === y.e ? y.stem : y.e },
    { tag: `${E}.e-predicative`, index: 5, word: z.e },
    // The German ending -er/-es/-e after ein/mein; after der/die/das German has -e too.
    ...(d.tilesDet === 'def'
      ? []
      : [{ tag: `${E}.german-ending`, index: 1, word: germanAttributive(d.tilesDet!, x, y) }]),
  ]
  const words = tilesWords(d.tilesDet!, x, right, z.stem).map((w) => w.toLowerCase())
  const seen = new Set(words)
  return out.filter((o) => {
    const w = o.word.toLowerCase()
    if (seen.has(w)) return false
    seen.add(w)
    return true
  })
}

export const endingGenerator = defineGenerator<EndingData, EndingLevel>({
  id: `${E}.basic`,
  skill: E,
  levels: [
    {
      b: -1.2,
      form: 'choice',
      sits: ['pred', 'def'],
      spellings: ['plain', 'long'],
      names: untranslated('Nach is oder nach de/het: groot oder grote?'),
    },
    {
      b: -0.5,
      form: 'text',
      sits: ['def'],
      spellings: ['long', 'plain'],
      names: untranslated('Nach de, het, dit, mijn: schreiben'),
    },
    {
      b: 0.2,
      form: 'text',
      sits: ['een', 'bare'],
      spellings: ['long', 'plain'],
      names: untranslated('Nach een: een groot huis, een grote auto'),
    },
    {
      b: 0.8,
      form: 'text',
      sits: ['pred', 'def', 'een', 'bare', 'plural', 'plural'],
      spellings: ['short', 'fv', 'sz', 'long'],
      names: untranslated('Alle Fälle, Mehrzahl und Schreibung (dikke, lieve, grijze)'),
    },
    {
      b: 1.3,
      form: 'tiles',
      sits: [],
      spellings: [],
      names: untranslated('Sätze mit zwei Adjektiven bauen'),
    },
  ],
  generate(level, rng) {
    if (level.form === 'tiles') {
      const x = rng.pick(TILES_NOUNS)
      const adj = rng.pick(x.adjectives.filter((s) => secondAdjectives(x, s).length > 0))
      const adj2 = rng.pick(secondAdjectives(x, adj))
      const tilesDet = rng.pick(x.person ? ['def' as const] : TILES_DETS)
      const d: EndingData = {
        form: 'tiles',
        noun: x.noun,
        adj,
        sit: 'def',
        det: '',
        tilesDet,
        adj2,
      }
      const words = tilesWords(tilesDet, x, rightEnding(d), adj2)
      const extras = tilesExtras(d).map((o) => o.word)
      return { ...d, tiles: rng.shuffle([...words, ...extras]) }
    }
    const sit = rng.pick(level.sits)
    const x = rng.pick(
      NOUNS.filter((y) => fits(sit, y) && adjectivesFor(y, level.spellings).length > 0),
    )
    const adj = rng.pick(adjectivesFor(x, level.spellings))
    const det = rng.pick(determiners(sit, x))
    const d: EndingData = { form: level.form, noun: x.noun, adj, sit, det }
    if (level.form === 'text') return d
    const y = adjective(adj)
    return { ...d, options: rng.shuffle([y.stem, y.e]) }
  },
  answer(d) {
    if (d.form === 'tiles') {
      const x = noun(d.noun)
      return {
        kind: 'tiles',
        tiles: d.tiles!,
        accept: [tilesWords(d.tilesDet!, x, rightEnding(d), d.adj2!)],
      }
    }
    if (d.form === 'choice')
      return { kind: 'choice', count: 2, correct: d.options!.indexOf(rightEnding(d)) }
    return { kind: 'text', accept: [rightEnding(d)] }
  },
  bugs(d): readonly BugDef[] {
    const x = noun(d.noun)
    if (d.form === 'tiles') {
      const right = tilesWords(d.tilesDet!, x, rightEnding(d), d.adj2!)
      const bugs = tilesExtras(d).map((o) => ({
        tag: o.tag,
        answer: {
          kind: 'tiles' as const,
          words: capitalized(right.map((w, i) => (i === o.index ? o.word : w.toLowerCase()))),
        },
      }))
      return distinctBugs({ kind: 'tiles', words: right }, bugs)
    }
    if (d.form === 'choice') {
      const wrong = d.options!.find((o) => o !== rightEnding(d))!
      return [
        {
          tag: otherFormTag(d.sit, x),
          answer: { kind: 'choice', index: d.options!.indexOf(wrong) },
        },
      ]
    }
    const value = (text: string): AnswerValue => ({ kind: 'text', text })
    return distinctBugs(
      value(rightEnding(d)),
      endingMistakes(d.sit, x, d.adj).map((m) => ({ tag: m.tag, answer: value(m.form) })),
    )
  },
  render(d, t) {
    const x = noun(d.noun)
    if (d.form === 'tiles') {
      const german = germanTilesSentence(d.tilesDet!, x, adjective(d.adj), adjective(d.adj2!))
      return {
        ...t.say(`${E}.prompt.tiles`, { german }),
        input: { kind: 'tiles', tiles: d.tiles!, lang: NL },
      }
    }
    const args = { sentence: gapSaid(d), stem: nl(t, d.adj) }
    if (d.form === 'choice')
      return {
        ...t.say(`${E}.prompt.choice`, args),
        input: { kind: 'choice', options: d.options!.map((o) => inLanguage(NL, o)) },
      }
    return { ...t.say(`${E}.prompt.text`, args), input: { kind: 'text', lang: NL } }
  },
  hints(d, t) {
    const x = noun(d.noun)
    const y = adjective(d.adj)
    const sit = d.form === 'tiles' ? tilesSit(d) : d.sit
    const args = {
      noun: nl(t, `${x.article} ${x.noun}`),
      german: germanWithArticle(x),
      stem: nl(t, y.stem),
      e: nl(t, y.e),
      wrong: nl(t, plainE(y)),
    }
    const first = t.say(`${E}.hint.${sitKey(sit, x)}`, args)
    if (d.form === 'tiles')
      return [first, t.say(`${E}.hint.tiles-pred`, { adj2: nl(t, `erg ${d.adj2!}`) })]
    if (takesE(sit, x) && y.spelling !== 'plain')
      return [first, t.say(`${E}.hint.spelling-${y.spelling}`, args)]
    return [first, t.say(`${E}.hint.rule`)]
  },
  feedback(tag, d, t) {
    const key = `${E}.feedback.${tag.slice(E.length + 1)}`
    if (!t.has(key)) return undefined
    const x = noun(d.noun)
    const y = adjective(d.adj)
    const pred = d.form === 'tiles' && tag === `${E}.e-predicative`
    return t.say(key, {
      right: nl(t, pred ? d.adj2! : rightEnding(d)),
      noun: nl(t, `${x.article} ${x.noun}`),
      stem: nl(t, y.stem),
      e: nl(t, y.e),
      wrong: nl(t, plainE(y)),
      german: d.form === 'tiles' ? germanAttributive(d.tilesDet!, x, y) : `${y.german}es`,
      adj2: nl(t, d.adj2 ?? y.stem),
    })
  },
  explain(d, t) {
    const x = noun(d.noun)
    const y = adjective(d.adj)
    const sit = d.form === 'tiles' ? tilesSit(d) : d.sit
    const args = {
      noun: nl(t, `${x.article} ${x.noun}`),
      stem: nl(t, y.stem),
      e: nl(t, y.e),
    }
    const steps: Said[] = [t.say(`${E}.step.${sitKey(sit, x)}`, args)]
    if (takesE(sit, x) && y.spelling !== 'plain')
      steps.push(t.say(`${E}.step.spelling-${y.spelling}`, args))
    if (d.form === 'tiles') {
      steps.push(t.say(`${E}.step.pred`, { stem: nl(t, d.adj2!) }))
      const words = tilesWords(d.tilesDet!, x, rightEnding(d), d.adj2!)
      steps.push(t.say(`${E}.step.answer`, { dutch: nl(t, `${words.join(' ')}.`) }))
    } else {
      steps.push(t.say(`${E}.step.answer`, { dutch: nl(t, filledSentence(d, rightEnding(d))) }))
    }
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    const x = noun(d.noun)
    if (d.form !== level.form) problems.push(`form ${d.form}`)
    if (!x.adjectives.includes(d.adj)) problems.push(`${d.adj} does not fit ${d.noun}`)
    if (d.form === 'tiles') {
      if (!d.adj2 || !secondAdjectives(x, d.adj).includes(d.adj2))
        problems.push(`${d.adj2} after erg does not fit`)
      if (d.tiles && d.tiles.length - 6 > 3) problems.push('more than three distractors')
      if (x.person && d.tilesDet !== 'def') problems.push('mijn or een with a person')
      return problems
    }
    if (!level.sits.includes(d.sit)) problems.push(`${d.sit} is not asked at this level`)
    if (!fits(d.sit, x)) problems.push(`${d.noun} does not fit ${d.sit}`)
    if (!level.spellings.includes(adjective(d.adj).spelling))
      problems.push(`${d.adj}: spelling not asked at this level`)
    if (!determiners(d.sit, x).includes(d.det)) problems.push(`determiner ${d.det}`)
    if (x.person && d.det === 'mijn') problems.push('mijn with a person')
    return problems
  },
})

// Comparison --------------------------------------------------------------------------

type CompForm = 'choiceForm' | 'choiceThan' | 'tiles' | 'text'

export interface CompData {
  readonly sentence: string
  readonly form: CompForm
  /** Choice: the options in display order (forms, or dan and als). */
  readonly options?: readonly string[]
  /** Tiles: the tiles in display order. */
  readonly tiles?: readonly string[]
}

interface CompLevel extends LevelDef {
  readonly forms: readonly CompForm[]
  readonly kinds: readonly CompKind[]
  /** Only these stems (undefined: all regular ones). */
  readonly stems?: readonly string[]
  readonly irregular: boolean
}

/** Stems for the first levels: no spelling change, and the German comparative differs. */
const FIRST_STEMS = [
  'groot',
  'lang',
  'kort',
  'oud',
  'jong',
  'nieuw',
  'mooi',
  'warm',
  'koud',
  'leuk',
  'rijk',
]

const compSentences = (level: CompLevel) =>
  COMP_SENTENCES.filter(
    (x) =>
      level.kinds.includes(x.kind) &&
      (level.stems ? level.stems.includes(x.stem) : true) &&
      (comparable(x.stem).spelling === 'irregular') === level.irregular,
  )

/** The German-looking comparative: the umlaut form where there is one, else the German word. */
function germanLike(stem: string): { tag: string; word: string } | undefined {
  const y = comparable(stem)
  if (y.umlaut) return { tag: `${C}.umlaut`, word: y.umlaut }
  if (y.germanComp.toLowerCase() === y.comp) return undefined
  return { tag: `${C}.german-word`, word: y.germanComp }
}

/** The tiles distractors of a sentence and the word each replaces. */
function compTilesExtras(id: string): { tag: string; replaces: string; word: string }[] {
  const x = compSentence(id)
  const y = comparable(x.stem)
  if (x.kind === 'equal')
    return [
      { tag: `${C}.dan-for-als`, replaces: 'als', word: 'dan' },
      { tag: `${C}.wie-for-als`, replaces: 'als', word: 'wie' },
      { tag: `${C}.german-word`, replaces: 'zo', word: 'so' },
    ]
  const g = germanLike(x.stem)
  return [
    { tag: `${C}.als-for-dan`, replaces: 'dan', word: 'als' },
    ...(g ? [{ ...g, replaces: y.comp }] : []),
  ]
}

/** Typed mistakes of a sentence (theory.md section 6), each a full typed answer. */
function compMistakes(id: string): { tag: string; text: string }[] {
  const x = compSentence(id)
  const y = comparable(x.stem)
  const out: { tag: string; text: string }[] = []
  const spellingTag = {
    long: `${C}.spelling-vowel`,
    short: `${C}.spelling-doubling`,
    r: `${C}.no-der`,
    irregular: `${C}.regular-irregular`,
    plain: undefined,
  }[y.spelling]
  const meerOk = y.stem !== 'veel' && y.stem !== 'weinig'
  if (x.kind === 'comp') {
    if (spellingTag) out.push({ tag: spellingTag, text: `${y.stem}er` })
    if (meerOk) out.push({ tag: `${C}.meer-groot`, text: `meer ${y.stem}` })
    if (bare(y.germanComp) !== bare(y.comp))
      out.push({ tag: `${C}.german-word`, text: y.germanComp })
  }
  if (x.kind === 'supVerb') {
    out.push({ tag: `${C}.superlative-het`, text: y.sup })
    out.push({ tag: `${C}.superlative-het`, text: `de ${y.sup}` })
    if (y.spelling === 'irregular') out.push({ tag: spellingTag!, text: `het ${y.stem}st` })
    else out.push({ tag: `${C}.superlative-st`, text: `het ${y.stem}est` })
    if (meerOk) out.push({ tag: `${C}.meer-groot`, text: `het meest ${y.stem}` })
  }
  if (x.kind === 'supNoun') {
    if (y.spelling === 'irregular') out.push({ tag: spellingTag!, text: `${y.stem}ste` })
    const e = ADJECTIVES.find((z) => z.stem === y.stem)?.e
    if (e && meerOk) out.push({ tag: `${C}.meer-groot`, text: `meest ${e}` })
  }
  return out
}

/** The accepted typed answers: het grootst also as het grootste (theory.md section 10). */
function compAccept(id: string): string[] {
  const x = compSentence(id)
  const right = askedForm(x)
  return x.kind === 'supVerb' ? [right, `${right}e`] : [right]
}

/** The sentence's words for tiles, with one word replaced. */
function compWords(id: string, replace?: { replaces: string; word: string }): string[] {
  const x = compSentence(id)
  const words = sentenceWords(fill(x, askedForm(x)))
  if (!replace) return words
  return capitalized(words.map((w) => (w === replace.replaces ? replace.word : w)))
}

/** The gap sentence as said text. */
function compGap(id: string, gap: 'x' | 'than'): Said {
  const x = compSentence(id)
  const filled = gap === 'x' ? x.dutch : fill(x, askedForm(x)).replace(' dan ', ' {x} ')
  return {
    text: inLanguage(NL, filled.replace('{x}', '___')),
    spoken: inLanguage(NL, filled.replace('{x}', '…')),
  }
}

export const comparisonGenerator = defineGenerator<CompData, CompLevel>({
  id: `${C}.basic`,
  skill: C,
  levels: [
    {
      b: -1.2,
      forms: ['choiceForm', 'choiceThan'],
      kinds: ['comp'],
      stems: FIRST_STEMS,
      irregular: false,
      names: untranslated('groter dan: wählen'),
    },
    {
      b: -0.5,
      forms: ['tiles'],
      kinds: ['comp', 'equal'],
      stems: FIRST_STEMS.concat(['klein', 'snel', 'duur']),
      irregular: false,
      names: untranslated('dan und net zo … als: Sätze bauen'),
    },
    {
      b: 0.2,
      forms: ['text'],
      kinds: ['comp'],
      irregular: false,
      names: untranslated('Komparativ schreiben: dikker, duurder'),
    },
    {
      b: 0.8,
      forms: ['text'],
      kinds: ['supVerb', 'supNoun'],
      irregular: false,
      names: untranslated('Superlativ: het grootst, de grootste'),
    },
    {
      b: 1.3,
      forms: ['text'],
      kinds: ['comp', 'supVerb', 'supNoun'],
      irregular: true,
      names: untranslated('beter, best, meer, meest, liever'),
    },
  ],
  generate(level, rng) {
    const form = rng.pick(level.forms)
    const x = rng.pick(compSentences(level))
    const y = comparable(x.stem)
    switch (form) {
      case 'choiceThan':
        return { sentence: x.id, form, options: rng.shuffle(['dan', 'als']) }
      case 'choiceForm':
        return {
          sentence: x.id,
          form,
          options: rng.shuffle([y.comp, `meer ${y.stem}`, germanLike(x.stem)!.word]),
        }
      case 'tiles':
        return {
          sentence: x.id,
          form,
          tiles: rng.shuffle([...compWords(x.id), ...compTilesExtras(x.id).map((o) => o.word)]),
        }
      case 'text':
        return { sentence: x.id, form }
    }
  },
  answer(d) {
    const x = compSentence(d.sentence)
    switch (d.form) {
      case 'choiceThan':
        return { kind: 'choice', count: 2, correct: d.options!.indexOf('dan') }
      case 'choiceForm':
        return { kind: 'choice', count: 3, correct: d.options!.indexOf(askedForm(x)) }
      case 'tiles':
        return { kind: 'tiles', tiles: d.tiles!, accept: [compWords(d.sentence)] }
      case 'text':
        return { kind: 'text', accept: compAccept(d.sentence) }
    }
  },
  bugs(d): readonly BugDef[] {
    const x = compSentence(d.sentence)
    const y = comparable(x.stem)
    switch (d.form) {
      case 'choiceThan':
        return [
          { tag: `${C}.als-for-dan`, answer: { kind: 'choice', index: d.options!.indexOf('als') } },
        ]
      case 'choiceForm': {
        const g = germanLike(x.stem)!
        return [
          {
            tag: `${C}.meer-groot`,
            answer: { kind: 'choice', index: d.options!.indexOf(`meer ${y.stem}`) },
          },
          { tag: g.tag, answer: { kind: 'choice', index: d.options!.indexOf(g.word) } },
        ]
      }
      case 'tiles':
        return distinctBugs(
          { kind: 'tiles', words: compWords(d.sentence) },
          compTilesExtras(d.sentence).map((o) => ({
            tag: o.tag,
            answer: { kind: 'tiles', words: compWords(d.sentence, o) },
          })),
        )
      case 'text':
        return distinctBugs(
          { kind: 'text', text: askedForm(x) },
          compMistakes(d.sentence)
            .filter((m) => !compAccept(d.sentence).includes(m.text))
            .map((m) => ({ tag: m.tag, answer: { kind: 'text', text: m.text } })),
        )
    }
  },
  render(d, t) {
    const x = compSentence(d.sentence)
    switch (d.form) {
      case 'choiceThan':
        return {
          ...t.say(`${C}.prompt.than`, { sentence: compGap(d.sentence, 'than') }),
          input: { kind: 'choice', options: d.options!.map((o) => inLanguage(NL, o)) },
        }
      case 'choiceForm':
        return {
          ...t.say(`${C}.prompt.choice`, {
            sentence: compGap(d.sentence, 'x'),
            german: x.german,
          }),
          input: { kind: 'choice', options: d.options!.map((o) => inLanguage(NL, o)) },
        }
      case 'tiles':
        return {
          ...t.say(`${C}.prompt.tiles`, { german: x.german }),
          input: { kind: 'tiles', tiles: d.tiles!, lang: NL },
        }
      case 'text':
        return {
          ...t.say(`${C}.prompt.text`, {
            sentence: compGap(d.sentence, 'x'),
            stem: nl(t, x.stem),
            german: x.german,
          }),
          input: { kind: 'text', lang: NL },
        }
    }
  },
  hints(d, t) {
    const x = compSentence(d.sentence)
    const y = comparable(x.stem)
    const args = {
      stem: nl(t, y.stem),
      comp: nl(t, y.comp),
      sup: nl(t, y.sup),
      dan: nl(t, 'dan'),
      als: nl(t, 'als'),
      netzo: nl(t, 'net zo'),
    }
    if (d.form === 'choiceThan')
      return [t.say(`${C}.hint.than`, args), t.say(`${C}.hint.than-german`, args)]
    if (x.kind === 'equal')
      return [t.say(`${C}.hint.equal`, args), t.say(`${C}.hint.equal-german`, args)]
    return [t.say(`${C}.hint.${x.kind}`, args), t.say(`${C}.hint.spelling-${y.spelling}`, args)]
  },
  feedback(tag, d, t) {
    const x = compSentence(d.sentence)
    const name =
      tag === `${C}.german-word` && x.kind === 'equal' ? 'german-so' : tag.slice(C.length + 1)
    const key = `${C}.feedback.${name}`
    if (!t.has(key)) return undefined
    const y = comparable(x.stem)
    return t.say(key, {
      right: nl(t, askedForm(x)),
      stem: nl(t, y.stem),
      comp: nl(t, y.comp),
      sup: nl(t, y.sup),
      german: y.germanComp,
      dan: nl(t, 'dan'),
      als: nl(t, 'als'),
    })
  },
  explain(d, t) {
    const x = compSentence(d.sentence)
    const y = comparable(x.stem)
    const args = {
      stem: nl(t, y.stem),
      comp: nl(t, y.comp),
      sup: nl(t, y.sup),
      supE: nl(t, `${y.sup}e`),
      dan: nl(t, 'dan'),
      als: nl(t, 'als'),
      netzo: nl(t, 'net zo'),
    }
    const steps: Said[] = [t.say(`${C}.step.${x.kind}`, args)]
    if (x.kind !== 'equal' && y.spelling !== 'plain')
      steps.push(t.say(`${C}.step.spelling-${y.spelling}`, args))
    steps.push(t.say(`${C}.step.answer`, { dutch: nl(t, fill(x, askedForm(x))), german: x.german }))
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    const x = compSentence(d.sentence)
    if (!level.forms.includes(d.form)) problems.push(`form ${d.form}`)
    if (!compSentences(level).includes(x)) problems.push(`${x.id} is not asked at this level`)
    if (d.form === 'choiceForm' && !germanLike(x.stem)) problems.push(`${x.stem}: no German form`)
    return problems
  },
})

export const generators = [endingGenerator, comparisonGenerator]
