import { describe, expect, it } from 'vitest'
import { outlineOf } from '@openmathesis/pack-sdk'
import { nmgPack } from '../src/index.ts'
import { nmgOutline } from '../src/outline.ts'

describe('nmg pack outline', () => {
  it('matches the generators and decks (after changing them, run pnpm outline)', () => {
    const computed = outlineOf(nmgPack)
    expect(nmgOutline.generators).toEqual(computed.generators)
    expect(nmgOutline.decks).toEqual(computed.decks)
    expect({ ...nmgOutline, generators: [], decks: [] }).toEqual({
      ...computed,
      generators: [],
      decks: [],
    })
  })
})
