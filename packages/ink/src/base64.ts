/** Base64 for weight arrays: core's (`bytes.ts`); a weight text that is not base64 throws. */
import { decodeBase64 as decode } from '@openmathesis/core'

export { encodeBase64 } from '@openmathesis/core'

export function decodeBase64(text: string): Uint8Array {
  const bytes = decode(text)
  if (!bytes) throw new Error('invalid base64')
  return bytes
}
