/**
 * The text of every code: `OM1:` + kind letter + Base45 of (payload + CRC-16).
 * One QR code each, at most MAX_CODE_CHARS characters (QR version 12, error
 * correction M, alphanumeric mode). Parsing is strict: anything unexpected is
 * refused, nothing in a code is ever executed or opened.
 */
import { decodeBase45, encodeBase45 } from './base45.ts'
import { CodecError } from './errors.ts'
import { crc16 } from './hash.ts'

/**
 * E export, S class session, C class, G goals, P playlist, R rules for one student.
 * (T, themes, travel as files.)
 */
export type CodeKind = 'E' | 'S' | 'C' | 'G' | 'P' | 'R' | 'Q'

export const CODE_KINDS: readonly CodeKind[] = ['E', 'S', 'C', 'G', 'P', 'R', 'Q']

export const CODE_PREFIX = 'OM1:'

/** Alphanumeric capacity of a QR code of version 12 with error correction M (codec tests check it). */
export const MAX_CODE_CHARS = 419

/** QR settings every code is drawn with. */
export const QR_ECC = 'M'
export const QR_MAX_VERSION = 12

export function frame(kind: CodeKind, payload: Uint8Array): string {
  const crc = crc16(payload)
  const bytes = new Uint8Array(payload.length + 2)
  bytes.set(payload)
  bytes[payload.length] = crc >> 8
  bytes[payload.length + 1] = crc & 0xff
  const text = CODE_PREFIX + kind + encodeBase45(bytes)
  if (text.length > MAX_CODE_CHARS) throw new RangeError(`code too long: ${text.length} characters`)
  return text
}

/** The kind of a code without checking the rest, or undefined when it is not one of ours. */
export function kindOf(text: string): CodeKind | undefined {
  const clean = stripLineEnds(text)
  if (!clean.startsWith(CODE_PREFIX)) return undefined
  const kind = clean[CODE_PREFIX.length] as CodeKind
  return CODE_KINDS.includes(kind) ? kind : undefined
}

export function unframe(
  text: string,
  expected?: CodeKind | readonly CodeKind[],
): { readonly kind: CodeKind; readonly payload: Uint8Array } {
  const clean = stripLineEnds(text)
  const kind = kindOf(clean)
  if (!kind) throw new CodecError('prefix')
  const allowed =
    expected === undefined ? CODE_KINDS : typeof expected === 'string' ? [expected] : expected
  if (!allowed.includes(kind)) throw new CodecError('kind')
  if (clean.length > MAX_CODE_CHARS) throw new CodecError('length')
  const bytes = decodeBase45(clean.slice(CODE_PREFIX.length + 1))
  if (bytes.length < 3) throw new CodecError('format')
  const payload = bytes.slice(0, -2)
  const crc = (bytes[bytes.length - 2]! << 8) | bytes[bytes.length - 1]!
  if (crc16(payload) !== crc) throw new CodecError('crc')
  return { kind, payload }
}

/** A code read from a file or pasted may end in a line break; Base45 itself may contain spaces. */
function stripLineEnds(text: string): string {
  return text.replace(/^[\r\n]+|[\r\n]+$/g, '')
}
