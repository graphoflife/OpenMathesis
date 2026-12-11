/**
 * Decks of cards (Lernkarten, PLAN.md 7.9; spec: docs/specs/decks.md). A deck
 * is plain data; `deckGenerator` turns it into an ordinary generator for the
 * deck's skill (kind `fact`), so its cards enter the topic's feed with the
 * other skills and each card is a fact with its own review card (FSRS, 8.2).
 * No new scheduling machinery: the engine already picks the weakest of a few
 * candidate instances of a fact skill.
 *
 * Two item forms:
 * - `name`: the card's picture, "What is this?", the names of three cards of
 *   the deck to choose from (words only; the prompt's spoken form reads them).
 * - `picture`: "Which picture is «cow»?", three pictures to choose from,
 *   without their names (`pictureOnly`), which would give the answer away.
 *
 * The prompt texts live here, in five languages, so every deck works the same
 * in every pack.
 */
import type { Locale, LocalizedText } from '@openmathesis/core'
import { localized } from './define.ts'
import { escapeRich, inLanguage } from './rich.ts'
import type { CardDef, DeckDef, GeneratorDef, LevelDef, Prompt, Step } from './types.ts'

export function defineDeck(def: DeckDef): DeckDef {
  return def
}

/** A deck needs at least this many cards: the wrong options come from the same deck. */
export const DECK_MIN_CARDS = 3

export type CardForm = 'name' | 'picture'

/** The data of a card item: the asked card and the options (card ids, in display order). */
export interface CardItemData {
  readonly form: CardForm
  readonly card: string
  readonly options: readonly string[]
}

export interface DeckLevel extends LevelDef {
  readonly forms: readonly CardForm[]
  /** Options shown (fewer when the deck is smaller). */
  readonly options: number
}

export const DECK_LEVELS: readonly DeckLevel[] = [
  {
    b: -1.2,
    forms: ['name'],
    options: 3,
    names: localized(
      'Bild benennen',
      'Nommer l’image',
      'Dare un nome all’immagine',
      'Name the picture',
      'Numnar il maletg',
    ),
  },
  {
    b: -0.4,
    forms: ['picture'],
    options: 3,
    names: localized(
      'Bild finden',
      'Trouver l’image',
      'Trovare l’immagine',
      'Find the picture',
      'Chattar il maletg',
    ),
  },
  {
    b: 0.4,
    forms: ['name', 'picture'],
    options: 4,
    names: localized(
      'Aus vier wählen',
      'Choisir parmi quatre',
      'Scegliere tra quattro',
      'Choose from four',
      'Tscherner ord quatter',
    ),
  },
]

const NAME_PROMPT: LocalizedText = {
  'de-CH': 'Was ist das?',
  'fr-CH': 'Qu’est-ce que c’est ?',
  'it-CH': 'Che cos’è?',
  en: 'What is this?',
  rm: 'Tge è quai?',
}

const OR: Readonly<Record<Locale, string>> = {
  'de-CH': 'oder',
  'fr-CH': 'ou',
  'it-CH': 'o',
  en: 'or',
  rm: 'u',
}

/** The question mark after a list of options read aloud (French: U+202F before it). */
const QUESTION: Readonly<Record<Locale, string>> = {
  'de-CH': '?',
  'fr-CH': '\u202f?',
  'it-CH': '?',
  en: '?',
  rm: '?',
}

/** "Which picture is «cow»?" with the locale's quotation marks and spacing. */
function picturePrompt(locale: Locale, name: string): { text: string; spoken: string } {
  switch (locale) {
    case 'de-CH':
      return { text: `Welches Bild ist «${name}»?`, spoken: `Welches Bild ist: ${name}?` }
    case 'fr-CH':
      return {
        text: `Quelle image est «\u202f${name}\u202f»\u202f?`,
        spoken: `Quelle image est\u00a0: ${name}\u202f?`,
      }
    case 'it-CH':
      return { text: `Quale immagine è «${name}»?`, spoken: `Quale immagine è: ${name}?` }
    case 'en':
      return { text: `Which picture is “${name}”?`, spoken: `Which picture is: ${name}?` }
    case 'rm':
      return { text: `Tge maletg è «${name}»?`, spoken: `Tge maletg è: ${name}?` }
  }
}

/** Options as they are read aloud: "Kuh, Schaf oder Ziege". */
export function orList(locale: Locale, names: readonly string[]): string {
  if (names.length < 2) return names.join('')
  return `${names.slice(0, -1).join(', ')} ${OR[locale]} ${names.at(-1)!}`
}

/** Options read aloud as the end of a question: "Kuh, Schaf oder Ziege?", "vache ou chèvre ?". */
export function orQuestion(locale: Locale, names: readonly string[]): string {
  return `${orList(locale, names)}${QUESTION[locale]}`
}

/** The id of a deck's generator: `<skill>.cards`. */
export const deckGeneratorId = (deck: Pick<DeckDef, 'skill'>): string => `${deck.skill}.cards`

/**
 * The generator of a deck's skill. Add it to the pack's generators next to
 * the deck; `omp validate` checks the pair.
 */
export function deckGenerator(deck: DeckDef): GeneratorDef<CardItemData, DeckLevel> {
  const byId = new Map(deck.cards.map((c) => [c.id, c]))
  const card = (id: string): CardDef => {
    const c = byId.get(id)
    if (!c) throw new Error(`${deck.id} has no card ${id}`)
    return c
  }
  // Names in a target language are marked for its voice (`DeckDef.lang`), in text and spoken form.
  const lang = deck.lang
  const marked = (name: string) => (lang ? inLanguage(lang, name) : name)
  const shown = (name: string) => (lang ? inLanguage(lang, name) : escapeRich(name))
  return {
    id: deckGeneratorId(deck),
    skill: deck.skill,
    levels: DECK_LEVELS,
    // Pictures and picture options are made for the screen.
    printable: false,
    generate(level, rng) {
      const form = rng.pick(level.forms)
      const asked = rng.pick(deck.cards)
      const count = Math.min(level.options, deck.cards.length)
      const others = rng.sample(
        deck.cards.filter((c) => c.id !== asked.id),
        count - 1,
      )
      const options = rng.shuffle([asked, ...others]).map((c) => c.id)
      return { form, card: asked.id, options }
    },
    answer: (d) => ({
      kind: 'choice',
      count: d.options.length,
      correct: d.options.indexOf(d.card),
    }),
    fact: (d) => d.card,
    // New cards in the order of the pack file (PLAN.md 18 C).
    factOrder: () => deck.cards.map((c) => c.id),
    render(d, t): Prompt {
      const names = d.options.map((id) => t.pick(card(id).names))
      const asked = card(d.card)
      const name = t.pick(asked.names)
      if (d.form === 'name') {
        const text = t.pick(NAME_PROMPT)
        return {
          text: escapeRich(text),
          spoken: `${text} ${orQuestion(t.locale, names.map(marked))}`,
          scenes: [
            { type: 'picture', pictures: [{ picture: asked.picture }], label: name, conceal: true },
          ],
          input: { kind: 'choice', options: names.map(shown) },
        }
      }
      // The name goes into the prompt marked (not escaped): the prompt text has no other `$`.
      const prompt = picturePrompt(t.locale, lang ? marked(name) : name)
      return {
        text: lang ? prompt.text : escapeRich(prompt.text),
        spoken: prompt.spoken,
        input: {
          kind: 'choice',
          options: names.map(shown),
          pictures: d.options.map((id) => card(id).picture),
          pictureOnly: true,
        },
      }
    },
    explain(d, t): readonly Step[] {
      const asked = card(d.card)
      const name = t.pick(asked.names)
      const fact = t.pick(asked.fact)
      return [
        {
          text: shown(name),
          spoken: marked(name),
          scene: { type: 'picture', pictures: [{ picture: asked.picture }], label: name },
        },
        { text: escapeRich(fact), spoken: fact },
      ]
    },
    check(d, level) {
      const problems: string[] = []
      if (!byId.has(d.card)) problems.push(`unknown card ${d.card}`)
      if (!d.options.includes(d.card)) problems.push('the asked card is not an option')
      if (new Set(d.options).size !== d.options.length) problems.push('an option appears twice')
      if (d.options.length !== Math.min(level.options, deck.cards.length))
        problems.push(`${d.options.length} options, the level has ${level.options}`)
      if (!level.forms.includes(d.form)) problems.push(`form ${d.form} is not one of the level`)
      return problems
    },
  }
}

/** What the app needs of a deck without its texts: which cards belong to which skill and topic. */
export interface DeckOutline {
  readonly id: string
  readonly topic: string
  readonly skill: string
  /** Card ids, in deck order. */
  readonly cards: readonly string[]
}

export function deckOutline(deck: DeckDef): DeckOutline {
  return { id: deck.id, topic: deck.topic, skill: deck.skill, cards: deck.cards.map((c) => c.id) }
}
