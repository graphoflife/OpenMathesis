import { describe, expect, it } from 'vitest'
import { deckGeneratorId } from '@openmathesis/pack-sdk'
import { getCurriculum } from './engine.ts'
import { deckFor, GENERATORS } from './packContent.ts'

describe('decks in the app', () => {
  it('knows the built-in decks from the outlines, with their cards and generator', () => {
    const outline = getCurriculum().decks.get('nmg.farm-animals.deck')
    expect(outline).toBeDefined()
    const deck = deckFor('nmg.farm-animals')!
    expect(deck.cards.map((c) => c.id)).toEqual(outline!.cards)
    expect(GENERATORS.get(deckGeneratorId(deck))?.skill).toBe(outline!.skill)
    expect(deckFor('num.times-tables')).toBeUndefined()
  })
})
