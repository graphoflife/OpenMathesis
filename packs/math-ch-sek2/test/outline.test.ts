import { describe, expect, it } from 'vitest'
import { outlineOf } from '@openmathesis/pack-sdk'
import { sek2Pack } from '../src/index.ts'
import { sek2Outline } from '../src/outline.ts'

describe('sek2 pack outline', () => {
  it('matches the generators (after changing levels or answer kinds, run pnpm outline)', () => {
    const computed = outlineOf(sek2Pack)
    expect(sek2Outline.generators).toEqual(computed.generators)
    expect({ ...sek2Outline, generators: [] }).toEqual({ ...computed, generators: [] })
  })
})
