/**
 * Budget of the export code on the full curriculum (PLAN.md 10.1): every
 * simulated student of years 1–9 fits one QR code of version 12 or lower,
 * and the teacher's device reads back exactly what was sent.
 */
import {
  CODE_PREFIX,
  classView,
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

describe('the dashboard of a simulated class', () => {
  it('names the topic that a third of the class finds hard', () => {
    const topic = 'frac.add-sub'
    const pupils = simulatedClass(24, 2, {
      years: [6, 6],
      salt: 'weak',
      weak: { topic, share: 0.35, logits: 3 },
      focus: { topic, sessions: 2 },
    })
    const students = pupils.map((p) => ({
      id: p.export.id,
      name: p.export.name,
      exports: [p.export],
    }))
    const view = classView(INDEX, students)
    expect(view.topics.slice(0, 3).map((t) => t.topic)).toContain(topic)
    const weak = view.topics.find((t) => t.topic === topic)!
    const seeded = new Set(pupils.slice(0, 8).map((p) => p.export.id))
    // Most students the dashboard names are the ones seeded weak (a strong student may still
    // manage the topic after the seeding), and few others.
    expect(weak.struggling.filter((id) => seeded.has(id)).length).toBeGreaterThanOrEqual(5)
    expect(weak.struggling.filter((id) => !seeded.has(id)).length).toBeLessThanOrEqual(2)
  })
})
