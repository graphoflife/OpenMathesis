import { describe, expect, it } from 'vitest'
import { BUILT_IN_PACKS, contentOutlines, installedPacks } from './content.ts'
import { CONTENT_PACKS } from './learning/packContent.ts'

describe('the built-in pack registry (phase 18 E)', () => {
  const ids = BUILT_IN_PACKS.map((p) => p.outline.id)

  it('gives every built-in pack its generators, outline and metadata, in one order', () => {
    expect(CONTENT_PACKS.slice(0, ids.length).map((p) => p?.id)).toEqual(ids)
    expect(
      contentOutlines()
        .slice(0, ids.length)
        .map((o) => o.id),
    ).toEqual(ids)
    expect(
      installedPacks()
        .slice(0, ids.length)
        .map((p) => p.id),
    ).toEqual(ids)
  })

  it('keeps outline and metadata of a pack together', () => {
    for (const { outline, meta } of BUILT_IN_PACKS) {
      expect(meta.id).toBe(outline.id)
      expect(meta.subject).toBe(outline.subject)
    }
  })
})
