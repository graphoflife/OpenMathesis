import { describe, expect, it } from 'vitest'
import { outlineOf } from '@openmathesis/pack-sdk'
import { nlPack } from '../src/index.ts'
import { nlOutline } from '../src/outline.ts'

describe('nl pack outline', () => {
  it('matches the generators and decks (after changing them, run pnpm outline)', () => {
    const computed = outlineOf(nlPack)
    expect(nlOutline.generators).toEqual(computed.generators)
    expect(nlOutline.decks).toEqual(computed.decks)
    expect({ ...nlOutline, generators: [], decks: [] }).toEqual({
      ...computed,
      generators: [],
      decks: [],
    })
  })
})
