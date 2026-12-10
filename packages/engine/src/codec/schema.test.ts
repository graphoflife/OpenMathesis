import { describe, expect, it } from 'vitest'
import { BitReader, BitWriter } from './bits.ts'
import { CodecError } from './errors.ts'
import { list, oneOf, optional, struct, toBytes, uint, valid } from './schema.ts'

describe('field schemas (phase 18 E)', () => {
  const item = struct<{ n: number; tag?: string }>({
    n: uint(5, { min: 1 }),
    tag: optional(oneOf(['a', 'b'], 1)),
  })
  const items = list(3, item, { min: 1, max: 4 })

  it('reads back what it wrote, leaving absent optional fields out', () => {
    const value = [{ n: 3 }, { n: 31, tag: 'b' }]
    expect(items.read(new BitReader(toBytes(items, value)))).toEqual(value)
  })

  it('refuses to write what does not fit, and to read what cannot be valid', () => {
    expect(() => toBytes(items, [])).toThrow(RangeError)
    expect(() => toBytes(items, [{ n: 0 }])).toThrow(RangeError)
    expect(() => toBytes(items, [{ n: 1, tag: 'c' }])).toThrow(RangeError)
    const zero = new BitWriter().write(1, 3).write(0, 5).toBytes()
    expect(() => items.read(new BitReader(zero))).toThrow(CodecError)
    const odd = valid(uint(4), (n) => n % 2 === 0)
    expect(() => odd.read(new BitReader(toBytes(uint(4), 3)))).toThrow(CodecError)
  })
})
