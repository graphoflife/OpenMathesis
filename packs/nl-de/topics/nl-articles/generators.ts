/**
 * Generators of nl.articles (theory.md sections 3 and 7):
 * - nl.articles.dehet.choose: the article of a word, one review card per
 *   word (`fact`). Level 1: de or het, with a picture, words whose German
 *   gender gives the right article; level 2: de or het, all words (also those
 *   where German misleads: das Velo → de fiets); level 3: typed with the
 *   article, the first words; level 4: typed, all words.
 * - nl.articles.rules.choose: the article by rule (diminutive, language,
 *   infinitive → het; plural, -ing/-heid/-teit/-tie → de). Level 1:
 *   diminutives and plurals; level 2: all rules; level 3: the base word with
 *   the other article beside it (de hond → het hondje, het huis → de
 *   huizen); level 4: typed with the article.
 * - nl.articles.demonstratives.choose: dit, dat, deze or die. Level 1: near,
 *   singular, dit or deze; level 2: near or far, four options; level 3: also
 *   plurals; level 4: a sentence from word tiles with the wrong forms and the
 *   German word as distractors.
 */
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
  ARTICLES,
  contrasts,
  demoNoun,
  DEMO_NOUNS,
  demonstrative,
  DEMONSTRATIVES,
  fromGerman,
  germanPhrase,
  misleads,
  NL,
  nounById,
  NOUNS,
  RULE_ARTICLE,
  RULE_TAG,
  RULE_WORDS,
  ruleWord,
  withArticle,
  type Article,
  type Demonstrative,
  type Rule,
} from './words.ts'

const D = 'nl.articles.dehet'
const R = 'nl.articles.rules'
const M = 'nl.articles.demonstratives'

const other = (a: Article): Article => (a === 'de' ? 'het' : 'de')
const articleOptions = ARTICLES.map((a) => inLanguage(NL, a))
const articleArgs = (t: Toolkit) => ({ de: t.foreign(NL, 'de'), het: t.foreign(NL, 'het') })

// de or het --------------------------------------------------------------------------

export interface DehetData {
  readonly noun: string
  readonly typed: boolean
}

interface DehetLevel extends LevelDef {
  /** Also the words where the German gender gives the wrong article. */
  readonly misleading: boolean
  readonly pictures: boolean
  readonly typed: boolean
}

const dehetWords = (level: DehetLevel) =>
  NOUNS.filter((x) => (level.misleading || !misleads(x)) && (!level.pictures || x.picture))

/** german-gender where German gives the wrong article, else other-article (theory.md 6). */
const dehetTag = (noun: string) =>
  `${D}.${misleads(nounById(noun)) ? 'german-gender' : 'other-article'}`

export const dehetGenerator = defineGenerator<DehetData, DehetLevel>({
  id: `${D}.choose`,
  skill: D,
  levels: [
    {
      b: -1.2,
      misleading: false,
      pictures: true,
      typed: false,
      names: untranslated('de oder het? Mit Bild'),
    },
    {
      b: -0.4,
      misleading: true,
      pictures: false,
      typed: false,
      names: untranslated('de oder het? Auch Wörter, die anders sind als im Deutschen'),
    },
    {
      b: 0.4,
      misleading: false,
      pictures: false,
      typed: true,
      names: untranslated('Mit Artikel schreiben'),
    },
    {
      b: 1.1,
      misleading: true,
      pictures: false,
      typed: true,
      names: untranslated('Mit Artikel schreiben: alle Wörter'),
    },
  ],
  generate: (level, rng) => ({ noun: rng.pick(dehetWords(level)).noun, typed: level.typed }),
  fact: (d) => d.noun,
  answer(d) {
    const x = nounById(d.noun)
    if (!d.typed) return { kind: 'choice', count: 2, correct: ARTICLES.indexOf(x.article) }
    return {
      kind: 'text',
      accept: [withArticle(x)],
      article: { article: x.article, word: x.noun, articles: ARTICLES, tag: dehetTag(d.noun) },
    }
  },
  bugs(d): readonly BugDef[] {
    // Typed: the article near miss of the answer carries the tag.
    if (d.typed) return []
    const x = nounById(d.noun)
    return [
      {
        tag: dehetTag(d.noun),
        answer: { kind: 'choice', index: ARTICLES.indexOf(other(x.article)) },
      },
    ]
  },
  render(d, t) {
    const x = nounById(d.noun)
    if (d.typed)
      return {
        ...t.say(`${D}.prompt.typed`, { german: x.german }),
        input: { kind: 'text', lang: NL },
      }
    return {
      ...t.say(`${D}.prompt.choice`, {
        ...articleArgs(t),
        noun: t.foreign(NL, x.noun),
        german: x.german,
      }),
      ...(x.picture
        ? {
            scenes: [
              { type: 'picture' as const, pictures: [{ picture: x.picture }], label: x.german },
            ],
          }
        : {}),
      input: { kind: 'choice', options: articleOptions },
    }
  },
  hints(d, t) {
    const x = nounById(d.noun)
    return [
      t.say(`${D}.hint.german`, articleArgs(t)),
      t.say(misleads(x) ? `${D}.hint.misleads` : `${D}.hint.fits`, { german: x.german }),
    ]
  },
  feedback(tag, d, t) {
    const x = nounById(d.noun)
    const right = t.foreign(NL, withArticle(x))
    if (tag === `${D}.german-gender`)
      return t.say(`${D}.feedback.german-gender`, { german: x.german, right })
    if (tag === `${D}.other-article`) return t.say(`${D}.feedback.other-article`, { right })
    return undefined
  },
  explain(d, t) {
    const x = nounById(d.noun)
    const right = t.foreign(NL, withArticle(x))
    const steps: Said[] = [t.say(`${D}.step.two`, articleArgs(t))]
    if (misleads(x))
      steps.push(
        t.say(`${D}.step.misleads`, {
          german: x.german,
          guess: t.foreign(NL, fromGerman(x.german)),
          article: t.foreign(NL, x.article),
        }),
      )
    steps.push(t.say(`${D}.step.answer`, { german: x.german, right }))
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    const x = nounById(d.noun)
    if (!level.misleading && misleads(x)) problems.push(`${d.noun}: German misleads at this level`)
    if (level.pictures && !x.picture) problems.push(`${d.noun} has no picture`)
    if (d.typed !== level.typed) problems.push('wrong item form')
    return problems
  },
})

// Rules ------------------------------------------------------------------------------

type RuleForm = 'choice' | 'contrast' | 'typed'

export interface RulesData {
  readonly noun: string
  readonly form: RuleForm
}

interface RulesLevel extends LevelDef {
  readonly rules: readonly Rule[]
  readonly form: RuleForm
}

const rulesWords = (level: RulesLevel) =>
  RULE_WORDS.filter(
    (x) => level.rules.includes(x.rule) && (level.form !== 'contrast' || contrasts(x)),
  )

export const rulesGenerator = defineGenerator<RulesData, RulesLevel>({
  id: `${R}.choose`,
  skill: R,
  levels: [
    {
      b: -1.0,
      rules: ['diminutive', 'plural'],
      form: 'choice',
      names: untranslated('Verkleinerung und Mehrzahl'),
    },
    {
      b: -0.3,
      rules: ['diminutive', 'language', 'infinitive', 'plural', 'suffix'],
      form: 'choice',
      names: untranslated('Alle Regeln'),
    },
    {
      b: 0.4,
      rules: ['diminutive', 'plural'],
      form: 'contrast',
      names: untranslated('Das Grundwort hat den anderen Artikel'),
    },
    {
      b: 1.1,
      rules: ['diminutive', 'language', 'infinitive', 'plural', 'suffix'],
      form: 'typed',
      names: untranslated('Mit Artikel schreiben'),
    },
  ],
  generate: (level, rng) => ({ noun: rng.pick(rulesWords(level)).noun, form: level.form }),
  answer(d) {
    const x = ruleWord(d.noun)
    const article = RULE_ARTICLE[x.rule]
    if (d.form !== 'typed') return { kind: 'choice', count: 2, correct: ARTICLES.indexOf(article) }
    return {
      kind: 'text',
      accept: [withArticle({ article, noun: x.noun })],
      article: { article, word: x.noun, articles: ARTICLES, tag: `${R}.${RULE_TAG[x.rule]}` },
    }
  },
  bugs(d): readonly BugDef[] {
    if (d.form === 'typed') return []
    const x = ruleWord(d.noun)
    const wrong = ARTICLES.indexOf(other(RULE_ARTICLE[x.rule]))
    return [{ tag: `${R}.${RULE_TAG[x.rule]}`, answer: { kind: 'choice', index: wrong } }]
  },
  render(d, t) {
    const x = ruleWord(d.noun)
    const noun = t.foreign(NL, x.noun)
    if (d.form === 'typed')
      return {
        ...t.say(`${R}.prompt.typed`, { noun, german: x.german }),
        input: { kind: 'text', lang: NL },
      }
    const key = d.form === 'contrast' && x.base ? `${R}.prompt.contrast` : `${R}.prompt.choice`
    return {
      ...t.say(key, {
        ...articleArgs(t),
        noun,
        german: x.german,
        base: x.base ? t.foreign(NL, withArticle(x.base)) : '',
      }),
      input: { kind: 'choice', options: articleOptions },
    }
  },
  hints(d, t) {
    const x = ruleWord(d.noun)
    return [t.say(`${R}.hint.rules`), t.say(`${R}.hint.${x.rule}`, articleArgs(t))]
  },
  feedback(tag, d, t) {
    const x = ruleWord(d.noun)
    const key = `${R}.feedback.${tag.slice(R.length + 1)}`
    const right = t.foreign(NL, withArticle({ article: RULE_ARTICLE[x.rule], noun: x.noun }))
    return t.has(key) ? t.say(key, { right }) : undefined
  },
  explain(d, t) {
    const x = ruleWord(d.noun)
    const right = t.foreign(NL, withArticle({ article: RULE_ARTICLE[x.rule], noun: x.noun }))
    const steps: Said[] = [
      t.say(`${R}.step.${x.rule}`, { ...articleArgs(t), noun: t.foreign(NL, x.noun) }),
    ]
    if (x.base && contrasts(x))
      steps.push(t.say(`${R}.step.base`, { base: t.foreign(NL, withArticle(x.base)) }))
    steps.push(t.say(`${R}.step.answer`, { german: x.german, right }))
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    const x = ruleWord(d.noun)
    if (!level.rules.includes(x.rule)) problems.push(`${x.rule} is not asked at this level`)
    if (d.form !== level.form) problems.push('wrong item form')
    if (d.form === 'contrast' && !contrasts(x)) problems.push(`${d.noun}: no contrast`)
    return problems
  },
})

// Demonstratives ---------------------------------------------------------------------

type Sentence = 'is' | 'buy'

export interface DemoData {
  readonly noun: string
  readonly plural: boolean
  readonly near: boolean
  /** Choice: the forms to choose from; tiles: empty. */
  readonly options: readonly Demonstrative[]
  /** Tiles: the sentence pattern and the tiles in display order. */
  readonly sentence?: Sentence
  readonly tiles?: readonly string[]
}

interface DemoLevel extends LevelDef {
  readonly options: readonly Demonstrative[] | 'tiles'
  readonly far: boolean
  readonly plural: boolean
}

const capital = (w: string) => w.charAt(0).toUpperCase() + w.slice(1)

/** The right form for the item. */
const rightForm = (d: DemoData): Demonstrative =>
  demonstrative(demoNoun(d.noun).article, d.plural, d.near)

const isHetForm = (o: Demonstrative) => o === 'dit' || o === 'dat'
const isNear = (o: Demonstrative) => o === 'dit' || o === 'deze'

/** The tag of a wrong form (theory.md section 6), or undefined for a form wrong twice over. */
function demoTag(d: DemoData, o: Demonstrative): string | undefined {
  const right = rightForm(d)
  if (o === right) return undefined
  const sameDistance = isNear(o) === isNear(right)
  if (!sameDistance) return isHetForm(o) === isHetForm(right) ? `${M}.near-far` : undefined
  if (d.plural) return `${M}.plural-dit`
  return isHetForm(right) ? `${M}.deze-for-het` : `${M}.dit-for-de`
}

/** The Dutch sentence of a tiles item, word by word, the form in place. */
function sentenceWords(d: DemoData, form: string): string[] {
  const x = demoNoun(d.noun)
  const noun = d.plural ? x.plural : x.noun
  if (d.sentence === 'buy') return ['Wat', d.plural ? 'kosten' : 'kost', form, noun]
  return [capital(form), noun, d.plural ? 'zijn' : 'is', x.adjective]
}

const sentenceText = (d: DemoData) =>
  `${sentenceWords(d, rightForm(d)).join(' ')}${d.sentence === 'buy' ? '?' : '.'}`

/** The German sentence: "Dieses Haus ist gross.", "Was kostet das Velo dort?" */
function germanSentence(d: DemoData): string {
  const x = demoNoun(d.noun)
  const phrase = germanPhrase(x, d.plural, d.near)
  if (d.sentence === 'buy') return `Was ${d.plural ? 'kosten' : 'kostet'} ${phrase}?`
  return `${capital(phrase)} ${d.plural ? 'sind' : 'ist'} ${x.germanAdjective}.`
}

/** The German demonstrative or article of the German sentence ("dieses", "das"), the German-word distractor. */
const germanWord = (d: DemoData) => germanPhrase(demoNoun(d.noun), d.plural, d.near).split(' ')[0]!

/** Distractor forms for tiles: wrong class (same distance), wrong distance (same class). */
function wrongForms(d: DemoData): Demonstrative[] {
  return DEMONSTRATIVES.filter((o) => o !== rightForm(d) && demoTag(d, o) !== undefined)
}

export const demonstrativesGenerator = defineGenerator<DemoData, DemoLevel>({
  id: `${M}.choose`,
  skill: M,
  levels: [
    {
      b: -1.0,
      options: ['dit', 'deze'],
      far: false,
      plural: false,
      names: untranslated('Hier: dit oder deze?'),
    },
    {
      b: -0.3,
      options: DEMONSTRATIVES,
      far: true,
      plural: false,
      names: untranslated('Hier und dort: dit, dat, deze, die'),
    },
    {
      b: 0.4,
      options: DEMONSTRATIVES,
      far: true,
      plural: true,
      names: untranslated('Auch in der Mehrzahl'),
    },
    {
      b: 1.1,
      options: 'tiles',
      far: true,
      plural: true,
      names: untranslated('Sätze bauen'),
    },
  ],
  generate(level, rng) {
    const plural = level.plural && rng.chance(0.4)
    const near = !level.far || rng.chance(0.5)
    if (level.options !== 'tiles')
      return { noun: rng.pick(DEMO_NOUNS).noun, plural, near, options: level.options }
    const x = rng.pick(DEMO_NOUNS)
    const sentence: Sentence = x.buy && rng.chance(0.5) ? 'buy' : 'is'
    const d: DemoData = { noun: x.noun, plural, near, options: [], sentence }
    const right = sentenceWords(d, rightForm(d))
    const at = sentence === 'buy' ? 2 : 0
    const fit = (w: string) => (at === 0 ? capital(w) : w)
    const used = new Set(right.map((w) => w.toLowerCase()))
    const extra = [...wrongForms(d), germanWord(d)].filter((w) => !used.has(w.toLowerCase()))
    return { ...d, tiles: rng.shuffle([...right, ...extra.map(fit)]) }
  },
  answer(d) {
    if (d.tiles) return { kind: 'tiles', tiles: d.tiles, accept: [sentenceWords(d, rightForm(d))] }
    return { kind: 'choice', count: d.options.length, correct: d.options.indexOf(rightForm(d)) }
  },
  bugs(d): readonly BugDef[] {
    if (d.tiles) {
      const tiles = new Set(d.tiles.map((w) => w.toLowerCase()))
      const right = { kind: 'tiles' as const, words: sentenceWords(d, rightForm(d)) }
      const bugs: BugDef[] = []
      for (const o of wrongForms(d))
        if (tiles.has(o))
          bugs.push({ tag: demoTag(d, o)!, answer: { kind: 'tiles', words: sentenceWords(d, o) } })
      const german = germanWord(d)
      if (tiles.has(german))
        bugs.push({
          tag: `${M}.german-word`,
          answer: { kind: 'tiles', words: sentenceWords(d, german) },
        })
      return distinctBugs(right, bugs)
    }
    return d.options.flatMap((o, index) => {
      const tag = demoTag(d, o)
      return tag ? [{ tag, answer: { kind: 'choice' as const, index } }] : []
    })
  },
  render(d, t) {
    const x = demoNoun(d.noun)
    if (d.tiles)
      return {
        ...t.say(`${M}.prompt.tiles`, { german: germanSentence(d) }),
        input: { kind: 'tiles', tiles: d.tiles, lang: NL },
      }
    return {
      ...t.say(`${M}.prompt.choice`, {
        noun: t.foreign(NL, d.plural ? x.plural : x.noun),
        german: germanPhrase(x, d.plural, d.near),
      }),
      input: { kind: 'choice', options: d.options.map((o) => inLanguage(NL, o)) },
    }
  },
  hints(d, t) {
    const x = demoNoun(d.noun)
    const kind = d.plural ? 'plural' : x.article
    return [
      t.say(`${M}.hint.order`),
      t.say(`${M}.hint.${kind}.${d.near ? 'near' : 'far'}`, {
        noun: t.foreign(NL, d.plural ? x.plural : withArticle(x)),
      }),
    ]
  },
  feedback(tag, d, t) {
    const key = `${M}.feedback.${tag.slice(M.length + 1)}`
    if (!t.has(key)) return undefined
    const x = demoNoun(d.noun)
    return t.say(key, {
      right: t.foreign(NL, rightForm(d)),
      noun: t.foreign(NL, withArticle(x)),
      german: germanWord(d),
    })
  },
  explain(d, t) {
    const x = demoNoun(d.noun)
    const steps: Said[] = [
      d.plural
        ? t.say(`${M}.step.plural`, { plural: t.foreign(NL, x.plural) })
        : t.say(`${M}.step.${x.article}`, { noun: t.foreign(NL, withArticle(x)) }),
      t.say(d.near ? `${M}.step.near` : `${M}.step.far`, { right: t.foreign(NL, rightForm(d)) }),
    ]
    if (d.tiles) steps.push(t.say(`${M}.step.sentence`, { dutch: t.foreign(NL, sentenceText(d)) }))
    else
      steps.push(
        t.say(`${M}.step.answer`, {
          dutch: t.foreign(NL, `${rightForm(d)} ${d.plural ? x.plural : x.noun}`),
          german: germanPhrase(x, d.plural, d.near),
        }),
      )
    return steps
  },
  check(d, level) {
    const problems: string[] = []
    if (d.plural && !level.plural) problems.push('no plurals at this level')
    if (!d.near && !level.far) problems.push('only near at this level')
    if ((level.options === 'tiles') !== (d.tiles !== undefined)) problems.push('wrong item form')
    if (level.options !== 'tiles' && !d.options.includes(rightForm(d)))
      problems.push('the right form is not an option')
    if (d.tiles && d.tiles.length - 4 > 3) problems.push('more than three distractors')
    return problems
  },
})

export const generators = [dehetGenerator, rulesGenerator, demonstrativesGenerator]
