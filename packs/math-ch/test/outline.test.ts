import { describe, expect, it } from 'vitest'
import { outlineOf } from '@openmathesis/pack-sdk'
import { mathPack } from '../src/index.ts'
import { mathOutline } from '../src/outline.ts'

describe('math pack outline', () => {
  it('matches the generators (after changing levels or answer kinds, run pnpm outline)', () => {
    const computed = outlineOf(mathPack)
    expect(mathOutline.generators).toEqual(computed.generators)
    expect({ ...mathOutline, generators: [] }).toEqual({ ...computed, generators: [] })
  })
})
