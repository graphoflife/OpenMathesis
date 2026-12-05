import { describe, expect, it } from 'vitest'
import { newKeyPair, sign, verify } from './signing.ts'

describe('signed teacher codes', () => {
  it('a signature made with the key verifies, a changed message does not', async () => {
    const pair = await newKeyPair()
    expect(pair?.publicKey).toHaveLength(32)
    const message = Uint8Array.from([83, 1, 2, 3])
    const signature = await sign(pair!, message)
    expect(signature).toHaveLength(64)
    expect(await verify(pair!.publicKey, message, signature)).toBe(true)
    expect(await verify(pair!.publicKey, Uint8Array.from([83, 1, 2, 4]), signature)).toBe(false)
    const other = await newKeyPair()
    expect(await verify(other!.publicKey, message, signature)).toBe(false)
  })
})
