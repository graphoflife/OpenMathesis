import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { checkLatex, loadTheoryNotes, validatePack } from '@openmathesis/pack-cli'
import { mathPack } from '@openmathesis/pack-math-ch'
import { sek2Pack } from '../src/index.ts'

const dir = fileURLToPath(new URL('..', import.meta.url))

describe('sek2 pack', () => {
  // CI also runs `omp validate` with 500 seeds; this is the quick check while working.
  it('passes omp validate on top of math-ch (fewer seeds than CI)', { timeout: 180_000 }, () => {
    const report = validatePack(sek2Pack, {
      base: [mathPack],
      seeds: 20,
      checkLatex,
      theory: { notes: loadTheoryNotes(dir), required: true },
    })
    const errors = report.issues.filter((i) => i.level === 'error')
    expect(errors.map((e) => `${e.where}: ${e.message}`)).toEqual([])
  })
})
