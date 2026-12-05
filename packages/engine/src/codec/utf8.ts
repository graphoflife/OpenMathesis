/**
 * UTF-8 by hand: the engine also runs where `TextEncoder` is missing (QuickJS).
 */
import { CodecError } from './errors.ts'

export function utf8Encode(text: string): number[] {
  const out: number[] = []
  for (const ch of text) {
    const c = ch.codePointAt(0)!
    if (c < 0x80) out.push(c)
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63))
    else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63))
    else
      out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63))
  }
  return out
}

export function utf8Decode(bytes: Uint8Array): string {
  let out = ''
  let i = 0
  const cont = (): number => {
    const b = bytes[i++]
    if (b === undefined || (b & 0xc0) !== 0x80) throw new CodecError('format')
    return b & 63
  }
  while (i < bytes.length) {
    const b = bytes[i++]!
    let c: number
    if (b < 0x80) c = b
    else if (b >> 5 === 6) c = ((b & 31) << 6) | cont()
    else if (b >> 4 === 14) c = ((b & 15) << 12) | (cont() << 6) | cont()
    else if (b >> 3 === 30) c = ((b & 7) << 18) | (cont() << 12) | (cont() << 6) | cont()
    else throw new CodecError('format')
    out += String.fromCodePoint(c)
  }
  return out
}

/** The longest prefix of `text` (whole characters) whose UTF-8 form has at most `max` bytes. */
export function truncateUtf8(text: string, max: number): number[] {
  const out: number[] = []
  for (const ch of text) {
    const bytes = utf8Encode(ch)
    if (out.length + bytes.length > max) break
    out.push(...bytes)
  }
  return out
}
