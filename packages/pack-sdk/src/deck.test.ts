import { describe, expect, it } from 'vitest'
import { LOCALES } from '@openmathesis/core'
import {
  DECK_LEVELS,
  deckGenerator,
  deckGeneratorId,
  deckOutline,
  defineDeck,
  type CardItemData,
} from './deck.ts'
import { localized } from './define.ts'
import { generateInstance } from './instance.ts'
import { createToolkit } from './toolkit.ts'
import type { CardDef } from './types.ts'
import { NO_MESSAGES } from './helpers.ts'

const card = (id: string, de: string, en: string): CardDef => ({
  id: `test.card.${id}`,
  picture: id,
  names: localized(de, en, en, en, en),
  fact: localized(
    `${de} lebt hier.`,
    `${en} vit ici.`,
    `${en} vive qui.`,
    `${en} lives here.`,
    `${en} viva qua.`,
  ),
})

const DECK = defineDeck({
  id: 'test.animals.deck',
  topic: 'test.animals',
  skill: 'test.animals.names',
  cards: [
    card('cow', 'Kuh', 'cow'),
    card('pig', 'Schwein', 'pig'),
    card('hen', 'Huhn', 'hen'),
    card('sheep', 'Schaf', 'sheep'),
    card('goat', 'Ziege', 'goat'),
  ],
})

const gen = deckGenerator(DECK)
const de = createToolkit('de-CH', NO_MESSAGES)

describe('deckGenerator', () => {
  it('serves the deck skill with a fact per card', () => {
    expect(gen.id).toBe(deckGeneratorId(DECK))
    expect(gen.id).toBe('test.animals.names.cards')
    expect(gen.skill).toBe(DECK.skill)
    expect(gen.printable).toBe(false)
    const { data } = generateInstance(gen, 0, 'a')
    expect(gen.fact?.(data as CardItemData)).toBe((data as CardItemData).card)
  })

  it('is deterministic for a seed', () => {
    for (let level = 0; level < DECK_LEVELS.length; level++) {
      for (const seed of ['1', '2', 'x']) {
        expect(generateInstance(gen, level, seed)).toEqual(generateInstance(gen, level, seed))
      }
    }
  })

  it('picks distractors from the deck, distinct, the asked card among them', () => {
    for (let s = 0; s < 200; s++) {
      for (let level = 0; level < DECK_LEVELS.length; level++) {
        const data = generateInstance(gen, level, String(s)).data as CardItemData
        expect(gen.check?.(data, DECK_LEVELS[level]!)).toEqual([])
        const answer = gen.answer(data)
        expect(answer).toEqual({
          kind: 'choice',
          count: data.options.length,
          correct: data.options.indexOf(data.card),
        })
      }
    }
  })

  it('asks every card and both forms over many seeds', () => {
    const cards = new Set<string>()
    const forms = new Set<string>()
    for (let s = 0; s < 200; s++) {
      const data = generateInstance(gen, 2, String(s)).data as CardItemData
      cards.add(data.card)
      forms.add(data.form)
    }
    expect(cards.size).toBe(DECK.cards.length)
    expect([...forms].sort()).toEqual(['name', 'picture'])
  })

  it('names the picture: concealed picture, names to choose, read aloud with the options', () => {
    const data: CardItemData = {
      form: 'name',
      card: 'test.card.cow',
      options: ['test.card.pig', 'test.card.cow', 'test.card.hen'],
    }
    const prompt = gen.render(data, de)
    expect(prompt.text).toBe('Was ist das?')
    expect(prompt.spoken).toBe('Was ist das? Schwein, Kuh oder Huhn?')
    expect(prompt.scenes).toEqual([
      { type: 'picture', pictures: [{ picture: 'cow' }], label: 'Kuh', conceal: true },
    ])
    expect(prompt.input).toEqual({ kind: 'choice', options: ['Schwein', 'Kuh', 'Huhn'] })
  })

  it('finds the picture: picture options without their names shown', () => {
    const data: CardItemData = {
      form: 'picture',
      card: 'test.card.hen',
      options: ['test.card.hen', 'test.card.goat', 'test.card.cow'],
    }
    const prompt = gen.render(data, de)
    expect(prompt.text).toBe('Welches Bild ist «Huhn»?')
    expect(prompt.input).toEqual({
      kind: 'choice',
      options: ['Huhn', 'Ziege', 'Kuh'],
      pictures: ['hen', 'goat', 'cow'],
      pictureOnly: true,
    })
    const fr = gen.render(data, createToolkit('fr-CH', NO_MESSAGES))
    expect(fr.text).toBe('Quelle image est « hen » ?')
  })

  it('explains with the name and the fact, in every locale', () => {
    const data = generateInstance(gen, 1, '7').data as CardItemData
    for (const locale of LOCALES) {
      const steps = gen.explain(data, createToolkit(locale, NO_MESSAGES))
      expect(steps).toHaveLength(2)
      expect(steps[1]!.text).toMatch(/\.$/)
    }
  })

  it('uses fewer options in a small deck', () => {
    const small = deckGenerator({ ...DECK, cards: DECK.cards.slice(0, 3) })
    const data = generateInstance(small, 2, '3').data as CardItemData
    expect(data.options).toHaveLength(3)
  })

  it('outlines a deck as card ids', () => {
    expect(deckOutline(DECK)).toEqual({
      id: DECK.id,
      topic: DECK.topic,
      skill: DECK.skill,
      cards: DECK.cards.map((c) => c.id),
    })
  })
})
