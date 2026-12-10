import { describe, expect, it } from 'vitest'
import { rat } from '@openmathesis/core'
import { answerRich, valueRich } from './answer-text.ts'

describe('answer text (phase 18 E)', () => {
  it('names the groups with their items and the order with places', () => {
    const items = [{ label: 'Karotte' }, { label: 'Apfel' }, { label: 'Kartoffel' }]
    const sort = answerRich(
      { kind: 'sort', groups: [0, 1, 0] },
      { kind: 'sort', items, groups: [{ label: 'Boden' }, { label: 'Baum' }] },
      'de-CH',
    )
    expect(sort).toBe('A (Boden): Karotte, Kartoffel; B (Baum): Apfel')
    const order = answerRich({ kind: 'order', order: [2, 0, 1] }, { kind: 'order', items }, 'de-CH')
    expect(order).toBe('1. Kartoffel, 2. Karotte, 3. Apfel')
  })

  it('writes money with its places, and a bug as the key would', () => {
    const input = { kind: 'number', unit: { text: 'Fr.', before: true } } as const
    expect(answerRich({ kind: 'number', value: rat(7, 2), places: 2 }, input, 'fr-CH')).toBe(
      'Fr. $3,50$',
    )
    expect(valueRich({ kind: 'number', value: rat(1, 3) }, { kind: 'number' }, 'en')).toBe(
      '$\\frac{1}{3}$',
    )
    expect(
      valueRich({ kind: 'choice', index: 1 }, { kind: 'choice', options: ['2', '3'] }, 'en'),
    ).toBe('B: 3')
  })
})
