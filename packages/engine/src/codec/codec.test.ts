import fc from 'fast-check'
import { encode } from 'uqr'
import { describe, expect, it } from 'vitest'
import { CURRICULUM, DAY, attempt, ctxAt } from '../fixture.test-util.ts'
import { newLearner } from '../learner.ts'
import { recordAttempt } from '../record.ts'
import { summarizeProgress } from '../progress.ts'
import type { LearnerState } from '../types.ts'
import { decodeBase45, encodeBase45 } from './base45.ts'
import { BitReader, BitWriter } from './bits.ts'
import { CodecError } from './errors.ts'
import {
  buildExport,
  codecIndex,
  decodeExport,
  encodeExport,
  exportBand,
  type ExportInput,
} from './export.ts'
import { MAX_CODE_CHARS, QR_ECC, QR_MAX_VERSION, frame, kindOf, unframe } from './frame.ts'
import { crc16, hash16 } from './hash.ts'
import { truncateUtf8, utf8Decode, utf8Encode } from './utf8.ts'

const text = (s: string) => Uint8Array.from(utf8Encode(s))

describe('Base45 (RFC 9285)', () => {
  it('matches the examples of the RFC', () => {
    expect(encodeBase45(text('AB'))).toBe('BB8')
    expect(encodeBase45(text('Hello!!'))).toBe('%69 VD92EX0')
    expect(encodeBase45(text('base-45'))).toBe('UJCLQE7W581')
    expect(utf8Decode(decodeBase45('QED8WEX0'))).toBe('ietf!')
  })

  it('round-trips any bytes', () => {
    fc.assert(
      fc.property(fc.uint8Array({ maxLength: 300 }), (bytes) => {
        expect(decodeBase45(encodeBase45(bytes))).toEqual(bytes)
      }),
    )
  })

  it('refuses impossible groups and foreign characters', () => {
    expect(() => decodeBase45('GGW')).toThrow(CodecError) // 65 535 + 1
    expect(() => decodeBase45('ZZZ')).toThrow(CodecError)
    expect(() => decodeBase45('abc')).toThrow(CodecError)
    expect(() => decodeBase45('A')).toThrow(CodecError)
  })
})

describe('bits, hashes and text', () => {
  it('reads back what was written', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc
            .integer({ min: 1, max: 32 })
            .chain((w) => fc.tuple(fc.constant(w), fc.nat({ max: 2 ** w - 1 }))),
        ),
        (fields) => {
          const w = new BitWriter()
          for (const [width, value] of fields) w.write(value, width)
          const r = new BitReader(w.toBytes())
          for (const [width, value] of fields) expect(r.read(width)).toBe(value)
        },
      ),
    )
  })

  it('refuses values that do not fit', () => {
    expect(() => new BitWriter().write(8, 3)).toThrow(RangeError)
    expect(() => new BitWriter().write(-1, 3)).toThrow(RangeError)
  })

  it('CRC-16/CCITT-FALSE of "123456789" is 0x29B1', () => {
    expect(crc16(text('123456789'))).toBe(0x29b1)
  })

  it('hash16 is never 0', () => {
    expect(hash16('')).not.toBe(0)
    expect(hash16('fractions.add.adds-denominators')).toBe(
      hash16('fractions.add.adds-denominators'),
    )
  })

  it('encodes UTF-8 and cuts at whole characters', () => {
    expect(utf8Encode('aë€🦊')).toEqual([
      0x61, 0xc3, 0xab, 0xe2, 0x82, 0xac, 0xf0, 0x9f, 0xa6, 0x8a,
    ])
    fc.assert(
      fc.property(fc.string({ unit: 'grapheme' }), (s) => {
        expect(utf8Decode(Uint8Array.from(utf8Encode(s)))).toBe(s)
      }),
    )
    expect(utf8Decode(Uint8Array.from(truncateUtf8('Zoë Müller-Lüdenscheid', 12)))).toBe(
      'Zoë Müller',
    )
    expect(truncateUtf8('🦊🦊🦊🦊', 12)).toHaveLength(12)
  })
})

describe('frames', () => {
  it('round-trips with prefix, kind and checksum', () => {
    const code = frame('G', Uint8Array.from([1, 2, 3]))
    expect(code.startsWith('OM1:G')).toBe(true)
    expect(kindOf(code)).toBe('G')
    expect(unframe(code).payload).toEqual(Uint8Array.from([1, 2, 3]))
    expect(unframe(`${code}\r\n`, 'G').kind).toBe('G')
  })

  it('refuses foreign, wrong-kind, changed and too long codes', () => {
    const code = frame('E', Uint8Array.from([10, 20, 30, 40]))
    expect(() => unframe('https://example.com')).toThrow(/prefix/)
    expect(() => unframe('OM1:X123')).toThrow(/prefix/)
    expect(() => unframe(code, 'G')).toThrow(/kind/)
    const changed = code.slice(0, -1) + (code.endsWith('0') ? '1' : '0')
    expect(() => unframe(changed)).toThrow(CodecError)
    expect(() => unframe('OM1:E' + '0'.repeat(MAX_CODE_CHARS))).toThrow(/length/)
  })

  it('a code of the maximum length fits a QR code of version 12, correction M', () => {
    const longest = 'OM1:E' + 'A'.repeat(MAX_CODE_CHARS - 5)
    expect(encode(longest, { ecc: QR_ECC, maxVersion: QR_MAX_VERSION }).version).toBe(12)
    expect(() => encode(`${longest}A`, { ecc: QR_ECC, maxVersion: QR_MAX_VERSION })).toThrow()
  })
})

describe('export', () => {
  const index = codecIndex(CURRICULUM)

  function practised(): LearnerState {
    const ctx = ctxAt()
    let learner = newLearner(CURRICULUM, ctx)
    const run = (skill: string, result: 'first' | 'missed', extra = {}) => {
      learner = recordAttempt(CURRICULUM, learner, attempt(skill, result, extra, ctx), ctx).learner
    }
    for (let i = 0; i < 6; i++) run('a', 'first')
    for (let i = 0; i < 14; i++)
      run('b', i % 3 === 0 ? 'first' : 'missed', { bug: 'b.swaps-digits', hints: 1 })
    learner = { ...learner, skills: { ...learner.skills, d: { ...learner.skills.b!, parked: 1 } } }
    return {
      ...learner,
      activity: [
        { day: DAY - 8, minutes: 30, items: 40 },
        { day: DAY - 1, minutes: 20, items: 25 },
        { day: DAY, minutes: 27, items: 36 },
      ],
    }
  }

  const input = (learner: LearnerState, name = 'Zoë'): ExportInput => ({
    profile: { id: '0A1B2C3D4E5F', name, schoolYear: 2, locale: 'fr-CH' },
    learner,
    progress: summarizeProgress(CURRICULUM, learner, ctxAt()),
    day: DAY,
  })

  it('round-trips a built export exactly', () => {
    const data = buildExport(input(practised()), index)
    expect(data.id).toBe('0a1b2c3d4e5f')
    expect(data.minutes7).toBe(45)
    expect(data.activeDays & 1).toBe(1)
    expect(data.attention.map((a) => [a.skill, a.reason])).toEqual([
      ['d', 'parked'],
      ['b', 'stuck'],
    ])
    expect(data.attention[1]!.bug).toBe(hash16('b.swaps-digits'))
    const code = encodeExport(data, index)
    expect(code).toMatch(/^OM1:E[0-9A-Z $%*+\-./:]+$/)
    expect(decodeExport(code, index)).toEqual(data)
  })

  it('carries the topics of the band and fits one QR code', () => {
    const data = buildExport(input(newLearner(CURRICULUM, ctxAt()), 'Maximilian-Alexander'), index)
    expect(Object.keys(data.topics)).toEqual(exportBand(index, data.frontier, 2))
    expect(data.name).toBe('Maximilian-A')
    const code = encodeExport(data, index)
    expect(encode(code, { ecc: QR_ECC }).version).toBeLessThanOrEqual(QR_MAX_VERSION)
  })

  it('keeps the header when the curriculum differs, and refuses other kinds', () => {
    const data = buildExport(input(practised()), index)
    const code = encodeExport(data, index)
    const other = { ...index, hash: index.hash ^ 1 }
    const decoded = decodeExport(code, other)
    expect(decoded.name).toBe('Zoë')
    expect(decoded.topics).toEqual({})
    expect(() => decodeExport(frame('G', Uint8Array.from([1])), index)).toThrow(/kind/)
    expect(() => decodeExport(frame('E', Uint8Array.from([0x30])), index)).toThrow(/version/)
    expect(() => decodeExport(frame('E', Uint8Array.from([0x20])), index)).toThrow(/format/)
  })

  it('never throws anything but CodecError on random input', () => {
    fc.assert(
      fc.property(fc.uint8Array({ maxLength: 200 }), (bytes) => {
        try {
          decodeExport(frame('E', bytes), index)
        } catch (error) {
          expect(error).toBeInstanceOf(CodecError)
        }
      }),
    )
  })
})
