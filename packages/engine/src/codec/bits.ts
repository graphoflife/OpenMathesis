/**
 * Bit packing for the QR payloads (PLAN.md 10.1, spec: docs/specs/export-codec.md).
 * Fields are written most significant bit first; the last byte is padded with
 * zeros. Widths are at most 32 bits per call.
 */
import { CodecError } from './errors.ts'

export class BitWriter {
  private readonly bytes: number[] = []
  private bit = 0

  /** Appends `value` as an unsigned integer of `width` bits (0–32). */
  write(value: number, width: number): this {
    if (!Number.isInteger(value) || value < 0 || value >= 2 ** width) {
      throw new RangeError(`value ${value} does not fit in ${width} bits`)
    }
    for (let i = width - 1; i >= 0; i--) {
      const set = Math.floor(value / 2 ** i) % 2
      if (this.bit === 0) this.bytes.push(0)
      if (set) this.bytes[this.bytes.length - 1]! |= 0x80 >> this.bit
      this.bit = (this.bit + 1) % 8
    }
    return this
  }

  writeBool(value: boolean): this {
    return this.write(value ? 1 : 0, 1)
  }

  /** Whole bytes (each 0–255), 8 bits each. */
  writeBytes(bytes: readonly number[] | Uint8Array): this {
    for (const b of bytes) this.write(b, 8)
    return this
  }

  get bitLength(): number {
    return this.bytes.length * 8 - (this.bit === 0 ? 0 : 8 - this.bit)
  }

  toBytes(): Uint8Array {
    return Uint8Array.from(this.bytes)
  }
}

export class BitReader {
  private pos = 0

  private readonly bytes: Uint8Array

  constructor(bytes: Uint8Array) {
    this.bytes = bytes
  }

  read(width: number): number {
    if (this.pos + width > this.bytes.length * 8) throw new CodecError('format')
    let value = 0
    for (let i = 0; i < width; i++) {
      const byte = this.bytes[this.pos >> 3]!
      const set = (byte >> (7 - (this.pos & 7))) & 1
      value = value * 2 + set
      this.pos++
    }
    return value
  }

  readBool(): boolean {
    return this.read(1) === 1
  }

  readBytes(count: number): Uint8Array {
    const out = new Uint8Array(count)
    for (let i = 0; i < count; i++) out[i] = this.read(8)
    return out
  }

  /** Bits left before the end (padding included). */
  get remaining(): number {
    return this.bytes.length * 8 - this.pos
  }
}

/** Bits needed to write any index below `count` (at least 1). */
export function widthFor(count: number): number {
  let width = 1
  while (2 ** width < count) width++
  return width
}
