/** Decks (Lernkarten) and their cards: ids, pictures, names, one-sentence facts. */
import type { Locale } from '@openmathesis/core'
import {
  DECK_MIN_CARDS,
  deckGeneratorId,
  DOTTED_ID,
  isPlainJson,
  LANG_TAG,
  type CardDef,
  type DeckDef,
} from '@openmathesis/pack-sdk'
import { isPicture } from '@openmathesis/pictures'
import { sentencesOf, YOUNG_BEFORE_YEAR, youngReaderIssue } from '../readability.ts'
import { TAG_TAIL, type Ctx } from './context.ts'
import { checkNames } from './said.ts'

/** Words in a card's fact beyond years 1–2 (young readers: `youngReaderIssue`). */
const FACT_WORDS = 20
/** Words in a card's name before the validator warns. */
const CARD_NAME_WORDS = 3

export function checkDecks(ctx: Ctx) {
  const seenDecks = new Set<string>()
  const deckTopics = new Set<string>()
  const seenCards = new Set<string>()
  for (const deck of ctx.pack.decks ?? []) {
    const W = `deck ${deck.id}`
    if (seenDecks.has(deck.id)) ctx.c.error(W, 'duplicate id')
    seenDecks.add(deck.id)
    checkDeck(ctx, deck, W, deckTopics)
    const cards: readonly CardDef[] = Array.isArray(deck.cards) ? deck.cards : []
    if (cards.length < DECK_MIN_CARDS)
      ctx.c.error(
        W,
        `needs at least ${DECK_MIN_CARDS} cards (the wrong options come from the deck)`,
      )
    const young = (ctx.topics.get(deck.topic)?.years[0] ?? 99) < YOUNG_BEFORE_YEAR
    const pictures = new Map<string, string>()
    const names = new Map<string, string>()
    for (const card of cards) {
      const C = `card ${card.id}`
      if (seenCards.has(card.id)) ctx.c.error(C, 'duplicate id')
      seenCards.add(card.id)
      checkCard(ctx, card, C, young, pictures, names)
    }
  }
}

/** The deck itself: id, topic (one deck each), fact skill, language and its generator. */
function checkDeck(ctx: Ctx, deck: DeckDef, W: string, deckTopics: Set<string>) {
  const { c } = ctx
  if (!DOTTED_ID.test(deck.id)) c.error(W, 'id must be dotted lowercase words')
  if (!isPlainJson(deck)) c.error(W, 'is not plain JSON')
  const topic = ctx.topics.get(deck.topic)
  if (!topic) c.error(W, `unknown topic ${deck.topic}`)
  else if (deckTopics.has(deck.topic)) c.error(W, `topic ${deck.topic} has another deck`)
  deckTopics.add(deck.topic)
  const skill = ctx.skills.get(deck.skill)
  if (!skill) c.error(W, `unknown skill ${deck.skill}`)
  else {
    if (skill.kind !== 'fact') c.error(W, `skill ${deck.skill} must be of kind fact`)
    if (skill.topic !== deck.topic) c.error(W, `skill ${deck.skill} is not in topic ${deck.topic}`)
  }
  if (deck.lang !== undefined && !LANG_TAG.test(String(deck.lang)))
    c.error(W, 'lang must be a language tag such as nl-NL')
  const genId = deckGeneratorId(deck)
  const gen = ctx.pack.generators.find((g) => g.id === genId)
  if (!gen) c.error(W, `has no generator: add deckGenerator(deck) (id ${genId})`)
  else if (gen.skill !== deck.skill) c.error(W, `generator ${genId} serves ${gen.skill}`)
}

/**
 * One card: id, picture (unique in the deck), names (unique in the deck,
 * short), fact, village link and tags. `pictures` and `names` collect the
 * deck's cards so far.
 */
function checkCard(
  ctx: Ctx,
  card: CardDef,
  C: string,
  young: boolean,
  pictures: Map<string, string>,
  names: Map<string, string>,
) {
  const { c } = ctx
  if (typeof card.id !== 'string' || !DOTTED_ID.test(card.id))
    c.error(C, 'id must be dotted lowercase words')
  if (typeof card.picture !== 'string' || !isPicture(card.picture))
    c.error(C, `picture ${JSON.stringify(card.picture)} is not in the picture set`)
  else {
    const other = pictures.get(card.picture)
    if (other) c.error(C, `has the same picture as ${other}`)
    pictures.set(card.picture, card.id)
  }
  checkNames(ctx, C, card.names)
  checkNames(ctx, `${C} · fact`, card.fact)
  for (const locale of ctx.declared) {
    const name = card.names?.[locale]
    if (typeof name === 'string' && name.trim() !== '') {
      const key = `${locale}|${name.trim().toLocaleLowerCase(locale)}`
      const other = names.get(key)
      if (other) c.error(C, `has the same name in ${locale} as ${other}: "${name}"`)
      names.set(key, card.id)
      if (sentencesOf(name).flat().length > CARD_NAME_WORDS)
        c.warn(C, `name in ${locale} is long for a card: "${name}"`)
    }
    checkFact(ctx, card, C, locale, young)
  }
  if (card.village !== undefined) {
    const v = card.village as Record<string, unknown>
    if (typeof v !== 'object' || v === null || Array.isArray(v))
      c.error(C, 'village must be { item?, place? }')
    else
      for (const [k, value] of Object.entries(v))
        if (!['item', 'place'].includes(k) || typeof value !== 'string' || value === '')
          c.error(C, `village.${k} must be item or place, a non-empty id`)
  }
  const tags: unknown = card.tags
  if (
    tags !== undefined &&
    (!Array.isArray(tags) || tags.some((tag: unknown) => !TAG_TAIL.test(String(tag))))
  )
    c.error(C, 'tags must be kebab-case words')
}

/** A card's fact in one locale: one short sentence ending in a full stop. */
function checkFact(ctx: Ctx, card: CardDef, C: string, locale: Locale, young: boolean) {
  const { c } = ctx
  const fact = card.fact?.[locale]
  if (typeof fact !== 'string' || fact.trim() === '') return
  const F = `${C} · fact · ${locale}`
  const sentences = sentencesOf(fact)
  if (sentences.length !== 1 || !/[.!?]$/.test(fact.trim()))
    c.error(F, `must be one sentence ending in a full stop: "${fact}"`)
  const issue = young
    ? youngReaderIssue(fact)
    : sentences.flat().length > FACT_WORDS
      ? `${sentences.flat().length} words (at most ${FACT_WORDS})`
      : undefined
  if (issue) c.error(F, `too long${young ? ' for young readers' : ''}: ${issue}: "${fact}"`)
  if (locale === 'de-CH' && fact.includes('ß')) c.error(F, 'contains ß')
}
