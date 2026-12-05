/**
 * Base45 (RFC 9285): bytes as characters of the QR alphanumeric set, so a QR
 * code can use alphanumeric mode and `BarcodeDetector` (which returns strings)
 * gives the bytes back unchanged.
 */
import { CodecError } from './errors.ts'

export const BASE45_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:'

const VALUE = new Map([...BASE45_ALPHABET].map((c, i) => [c, i]))

export function encodeBase45(bytes: Uint8Array): string {
  let out = ''
  for (let i = 0; i < bytes.length; i += 2) {
    if (i + 1 < bytes.length) {
      let n = bytes[i]! * 256 + bytes[i + 1]!
      const c = n % 45
      n = (n - c) / 45
      const d = n % 45
      const e = (n - d) / 45
      out += BASE45_ALPHABET[c]! + BASE45_ALPHABET[d]! + BASE45_ALPHABET[e]!
    } else {
      const n = bytes[i]!
      out += BASE45_ALPHABET[n % 45]! + BASE45_ALPHABET[Math.floor(n / 45)]!
    }
  }
  return out
}

export function decodeBase45(text: string): Uint8Array {
  if (text.length % 3 === 1) throw new CodecError('base45')
  const out: number[] = []
  for (let i = 0; i < text.length; i += 3) {
    const group = text.slice(i, i + 3)
    const values = [...group].map((ch) => VALUE.get(ch))
    if (values.some((v) => v === undefined)) throw new CodecError('base45')
    const [c, d, e] = values as number[]
    if (group.length === 3) {
      const n = c! + d! * 45 + e! * 2025
      if (n > 0xffff) throw new CodecError('base45')
      out.push(n >> 8, n & 0xff)
    } else {
      const n = c! + d! * 45
      if (n > 0xff) throw new CodecError('base45')
      out.push(n)
    }
  }
  return Uint8Array.from(out)
}
