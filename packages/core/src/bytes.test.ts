import { describe, expect, it } from 'vitest'
import {
  decodeBase64,
  encodeBase64,
  truncateUtf8,
  utf8Decode,
  utf8Encode,
  utf8Length,
} from './bytes.ts'

describe('base64', () => {
  it('round-trips every length', () => {
    for (let n = 0; n < 9; n++) {
      const bytes = Uint8Array.from({ length: n }, (_, i) => (i * 97 + 13) & 255)
      expect(decodeBase64(encodeBase64(bytes))).toEqual(bytes)
    }
  })

  it('reads padded, unpadded and wrapped text', () => {
    expect([...decodeBase64('AQID')!]).toEqual([1, 2, 3])
    expect([...decodeBase64('AQI=')!]).toEqual([1, 2])
    expect([...decodeBase64('AQI')!]).toEqual([1, 2])
    expect([...decodeBase64('AQ\nID')!]).toEqual([1, 2, 3])
  })

  it('refuses what is not base64', () => {
    expect(decodeBase64('***')).toBeUndefined()
    expect(decodeBase64('AQI==')).toBeUndefined()
    expect(decodeBase64('AQIDA')).toBeUndefined()
    expect(decodeBase64('AQ€D')).toBeUndefined()
  })
})

describe('utf8', () => {
  it('encodes, measures and decodes', () => {
    expect(utf8Encode('aë€🦊')).toEqual([
      0x61, 0xc3, 0xab, 0xe2, 0x82, 0xac, 0xf0, 0x9f, 0xa6, 0x8a,
    ])
    for (const s of ['', 'Zoë', 'Grüezi «mitenand»', '🦊 ü'])
      expect(utf8Decode(Uint8Array.from(utf8Encode(s)))).toBe(s)
    expect(utf8Length('aë€🦊')).toBe(10)
  })

  it('refuses bytes that are not UTF-8', () => {
    expect(utf8Decode(Uint8Array.from([0xc3]))).toBeUndefined()
    expect(utf8Decode(Uint8Array.from([0xff]))).toBeUndefined()
    expect(utf8Decode(Uint8Array.from([0xe2, 0x41, 0xac]))).toBeUndefined()
  })

  it('truncates on whole characters', () => {
    expect(utf8Decode(Uint8Array.from(truncateUtf8('aë€', 4)))).toBe('aë')
  })
})
