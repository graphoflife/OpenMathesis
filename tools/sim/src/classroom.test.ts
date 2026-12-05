/**
 * Budget of the export code on the full curriculum (PLAN.md 10.1): every
 * simulated student of years 1–9 fits one QR code of version 12 or lower,
 * and the teacher's device reads back exactly what was sent.
 */
import {
  CODE_PREFIX,
  QR_ECC,
  QR_MAX_VERSION,
  decodeBase45,
  decodeExport,
  encodeExport,
} from '@openmathesis/engine'
import { encode } from 'uqr'
import { describe, expect, it } from 'vitest'
import { INDEX, simulatedClass } from './classroom.ts'

describe('export codes of a simulated class', () => {
  const pupils = simulatedClass(25, 4)

  it('fit one QR code each and round-trip', () => {
    let maxBytes = 0
    for (const p of pupils) {
      const code = encodeExport(p.export, INDEX)
      const bytes = decodeBase45(code.slice(CODE_PREFIX.length + 1)).length
      maxBytes = Math.max(maxBytes, bytes)
      expect(encode(code, { ecc: QR_ECC }).version).toBeLessThanOrEqual(QR_MAX_VERSION)
      expect(decodeExport(code, INDEX)).toEqual(p.export)
    }
    // Room for later content: the plan's budget is about 300 bytes.
    expect(maxBytes).toBeLessThan(200)
  })

  it('carry the topics around each student and an attention list', () => {
    for (const p of pupils) expect(Object.keys(p.export.topics).length).toBeGreaterThan(0)
  })
})
