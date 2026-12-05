/**
 * Small checksums and hashes for the codes. Not cryptographic: the CRC finds
 * misreads, the FNV hash names a curriculum or a misconception tag compactly.
 * Signatures (teacher codes) use Ed25519 elsewhere.
 */
import { utf8Encode } from './utf8.ts'

/** CRC-16/CCITT-FALSE (polynomial 0x1021, start 0xFFFF). */
export function crc16(bytes: Uint8Array): number {
  let crc = 0xffff
  for (const b of bytes) {
    crc ^= b << 8
    for (let i = 0; i < 8; i++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff
    }
  }
  return crc
}

/** FNV-1a, 32 bits, over the UTF-8 bytes of `text`. */
export function fnv1a(text: string): number {
  let h = 0x811c9dc5
  for (const b of utf8Encode(text)) {
    h ^= b
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h >>> 0
}

/** 16 bits of FNV-1a, never 0 (0 means "none" in the payloads). */
export function hash16(text: string): number {
  const h = fnv1a(text)
  return (h >>> 16) ^ (h & 0xffff) || 1
}
