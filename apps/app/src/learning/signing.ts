/**
 * Signed teacher codes (PLAN.md 10.1): the teacher's device has one Ed25519
 * key pair; the class code carries the public key, the student's device keeps
 * it, and every later code of that class must be signed with it. WebCrypto
 * does the work; keys are stored as plain bytes (raw public key, PKCS#8
 * private key) in the device record, because they never leave the device.
 *
 * Where the browser has no Ed25519, the teacher's codes are not signed and
 * the class code carries no key, so the students accept unsigned codes of
 * that class; the check animal still shows a wrong code.
 */

export interface KeyPair {
  /** Raw Ed25519 public key, 32 bytes. */
  readonly publicKey: number[]
  /** PKCS#8 private key. */
  readonly privateKey: number[]
}

const ALGORITHM = { name: 'Ed25519' } as const

export async function signingSupported(): Promise<boolean> {
  try {
    await crypto.subtle.generateKey(ALGORITHM, true, ['sign', 'verify'])
    return true
  } catch {
    return false
  }
}

export async function newKeyPair(): Promise<KeyPair | undefined> {
  try {
    const pair = await crypto.subtle.generateKey(ALGORITHM, true, ['sign', 'verify'])
    const [publicKey, privateKey] = await Promise.all([
      crypto.subtle.exportKey('raw', pair.publicKey),
      crypto.subtle.exportKey('pkcs8', pair.privateKey),
    ])
    return {
      publicKey: [...new Uint8Array(publicKey)],
      privateKey: [...new Uint8Array(privateKey)],
    }
  } catch {
    return undefined
  }
}

export async function sign(pair: KeyPair, message: Uint8Array): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    'pkcs8',
    Uint8Array.from(pair.privateKey),
    ALGORITHM,
    false,
    ['sign'],
  )
  return new Uint8Array(await crypto.subtle.sign(ALGORITHM, key, toBuffer(message)))
}

/** False for a wrong signature, and also when the browser cannot check Ed25519. */
export async function verify(
  publicKey: readonly number[],
  message: Uint8Array,
  signature: Uint8Array,
): Promise<boolean> {
  try {
    const key = await crypto.subtle.importKey('raw', Uint8Array.from(publicKey), ALGORITHM, false, [
      'verify',
    ])
    return await crypto.subtle.verify(ALGORITHM, key, toBuffer(signature), toBuffer(message))
  } catch {
    return false
  }
}

/** A copy with its own ArrayBuffer (WebCrypto's types want exactly that). */
function toBuffer(bytes: Uint8Array): ArrayBuffer {
  return Uint8Array.from(bytes).buffer
}
