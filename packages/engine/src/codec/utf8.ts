/**
 * UTF-8 from core (`bytes.ts`, by hand: the engine also runs where `TextEncoder` is missing);
 * text that is not UTF-8 is a damaged code.
 */
import { utf8Decode as decode } from '@openmathesis/core'
import { CodecError } from './errors.ts'

export { truncateUtf8, utf8Encode } from '@openmathesis/core'

export function utf8Decode(bytes: Uint8Array): string {
  const text = decode(bytes)
  if (text === undefined) throw new CodecError('format')
  return text
}
