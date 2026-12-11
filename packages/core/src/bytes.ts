/**
 * Base64 and UTF-8 by hand, for the pure packages: no `atob`, `Buffer` or
 * `TextEncoder` (the engine and pack code also run in QuickJS). Used by the
 * handwriting model's weights (ink), theme pictures (pack-sdk) and the codes
 * of the engine's codec.
 */

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
const LOOKUP = new Int16Array(128).fill(-1)
for (let i = 0; i < ALPHABET.length; i++) LOOKUP[ALPHABET.charCodeAt(i)] = i

/** Base64 with padding. */
export function encodeBase64(bytes: Uint8Array): string {
  let out = ''
  let i = 0
  for (; i + 2 < bytes.length; i += 3) {
    const n = (bytes[i]! << 16) | (bytes[i + 1]! << 8) | bytes[i + 2]!
    out +=
      ALPHABET[(n >> 18) & 63]! +
      ALPHABET[(n >> 12) & 63]! +
      ALPHABET[(n >> 6) & 63] +
      ALPHABET[n & 63]
  }
  const rest = bytes.length - i
  if (rest === 1) {
    const n = bytes[i]! << 16
    out += ALPHABET[(n >> 18) & 63]! + ALPHABET[(n >> 12) & 63]! + '=='
  } else if (rest === 2) {
    const n = (bytes[i]! << 16) | (bytes[i + 1]! << 8)
    out += ALPHABET[(n >> 18) & 63]! + ALPHABET[(n >> 12) & 63]! + ALPHABET[(n >> 6) & 63] + '='
  }
  return out
}

/**
 * Decodes base64 (white space ignored, padding optional); undefined when the
 * text is not base64: another character, padded to a length that is not a
 * multiple of 4, or a length no byte count gives.
 */
export function decodeBase64(text: string): Uint8Array | undefined {
  const clean = /\s/.test(text) ? text.replace(/\s+/g, '') : text
  const body = clean.replace(/={1,2}$/, '')
  if (body.length !== clean.length && clean.length % 4 !== 0) return undefined
  if (body.length % 4 === 1) return undefined
  const out = new Uint8Array(Math.floor((body.length * 3) / 4))
  let bits = 0
  let value = 0
  let o = 0
  for (let i = 0; i < body.length; i++) {
    const code = body.charCodeAt(i)
    const v = code < 128 ? LOOKUP[code]! : -1
    if (v < 0) return undefined
    value = ((value << 6) | v) & 0xffffff
    bits += 6
    if (bits >= 8) {
      bits -= 8
      out[o++] = (value >> bits) & 255
    }
  }
  return out
}

/** The UTF-8 bytes of a text. */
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

/** The text of UTF-8 bytes; undefined when they are not UTF-8. */
export function utf8Decode(bytes: Uint8Array): string | undefined {
  let out = ''
  let i = 0
  let bad = false
  const cont = (): number => {
    const b = bytes[i++]
    if (b === undefined || (b & 0xc0) !== 0x80) {
      bad = true
      return 0
    }
    return b & 63
  }
  while (i < bytes.length) {
    const b = bytes[i++]!
    let c: number
    if (b < 0x80) c = b
    else if (b >> 5 === 6) c = ((b & 31) << 6) | cont()
    else if (b >> 4 === 14) c = ((b & 15) << 12) | (cont() << 6) | cont()
    else if (b >> 3 === 30) c = ((b & 7) << 18) | (cont() << 12) | (cont() << 6) | cont()
    else return undefined
    if (bad || c > 0x10ffff) return undefined
    out += String.fromCodePoint(c)
  }
  return out
}

/** The size of a text in UTF-8, in bytes. */
export function utf8Length(text: string): number {
  let n = 0
  for (const ch of text) {
    const c = ch.codePointAt(0)!
    n += c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4
  }
  return n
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
