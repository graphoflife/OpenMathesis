import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { checkLatex, loadTheoryNotes, validatePack } from '@openmathesis/pack-cli'
import { generateInstance, type CardItemData } from '@openmathesis/pack-sdk'
import { nmgPack } from '../src/index.ts'

const dir = fileURLToPath(new URL('..', import.meta.url))

describe('nmg pack', () => {
  // CI also runs `omp validate` with 500 seeds; this is the quick check while working.
  it('passes omp validate (fewer seeds than CI)', { timeout: 180_000 }, () => {
    const report = validatePack(nmgPack, {
      seeds: 50,
      checkLatex,
      theory: { notes: loadTheoryNotes(dir), required: true },
    })
    const errors = report.issues.filter((i) => i.level === 'error')
    expect(errors.map((e) => `${e.where}: ${e.message}`)).toEqual([])
    expect(report.counts).toMatchObject({ decks: 1, cards: 8 })
  })

  it('asks every card of the deck', () => {
    const gen = nmgPack.generators.find((g) => g.id === 'nmg.farm-animals.names.cards')!
    const asked = new Set<string>()
    for (let s = 0; s < 100; s++)
      asked.add((generateInstance(gen, 0, String(s)).data as CardItemData).card)
    expect(asked.size).toBe(nmgPack.decks![0]!.cards.length)
  })
})
