import { describe, expect, it } from 'vitest'
import type { InputSpec } from '@openmathesis/pack-sdk'
import { boxesOf, isBoxSpec } from './boxes.ts'
import { INPUT_LABELS } from './labels.ts'

const labels = INPUT_LABELS.en

describe('boxesOf (phase 18 E)', () => {
  it('names the boxes of each answer kind once, for keys and pen alike', () => {
    const mixed: InputSpec = { kind: 'fraction', mixed: true }
    expect(
      isBoxSpec(mixed) && boxesOf(mixed, labels).map((b) => [b.name, b.type, b.compact]),
    ).toEqual([
      ['whole', 'signed', false],
      ['num', 'signed', true],
      ['den', 'digits', true],
    ])
    const vector: InputSpec = { kind: 'compound', units: ['', ''], layout: 'vector' }
    expect(
      isBoxSpec(vector) && boxesOf(vector, labels).map((b) => [b.name, b.type, b.compact]),
    ).toEqual([
      ['part0', 'signedDecimal', true],
      ['part1', 'signedDecimal', true],
    ])
    const term: InputSpec = { kind: 'expression', variables: ['x'] }
    expect(isBoxSpec(term) && boxesOf(term, labels)[0]?.type).toBeUndefined()
  })

  it('leaves tapped answers out', () => {
    expect(isBoxSpec({ kind: 'choice', options: ['a', 'b'] })).toBe(false)
    expect(isBoxSpec({ kind: 'number' })).toBe(true)
  })
})
