import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { checkLatex, loadTheoryNotes, validatePack } from '@openmathesis/pack-cli'
import { mathPack } from '../src/index.ts'

const dir = fileURLToPath(new URL('..', import.meta.url))

describe('math pack', () => {
  it('passes omp validate (fewer seeds than CI)', () => {
    const report = validatePack(mathPack, {
      seeds: 40,
      checkLatex,
      theory: { notes: loadTheoryNotes(dir), required: true },
    })
    const errors = report.issues.filter((i) => i.level === 'error')
    expect(errors.map((e) => `${e.where}: ${e.message}`)).toEqual([])
  })
})
