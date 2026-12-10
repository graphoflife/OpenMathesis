/**
 * Symmetric field codecs for the QR payloads (PLAN.md 18 E): each field is written and read by one
 * description, so a code's layout exists once and encoder and decoder cannot drift apart. Writing
 * a value that does not fit throws a RangeError (a bug in the caller); reading one that cannot be
 * a valid code throws a CodecError (a damaged or foreign code).
 */
import { BitWriter, type BitReader } from './bits.ts'
import { CodecError } from './errors.ts'
import { truncateUtf8, utf8Decode, utf8Encode } from './utf8.ts'

export interface Field<T> {
  write(w: BitWriter, value: T): void
  read(r: BitReader): T
}

/** An unsigned integer of `bits` bits; `min` and `max` are checked both ways. */
export function uint(
  bits: number,
  range: { min?: number; max?: number; what?: string } = {},
): Field<number> {
  const { min = 0, max = 2 ** bits - 1, what = 'value' } = range
  return {
    write: (w, v) => {
      if (v < min || v > max) throw new RangeError(`${what} ${v} out of range`)
      w.write(v, bits)
    },
    read: (r) => {
      const v = r.read(bits)
      if (v < min || v > max) throw new CodecError('format')
      return v
    },
  }
}

/** A 32-bit seed or id; any integer is written as its unsigned 32 bits. */
export const u32: Field<number> = {
  write: (w, v) => w.write(v >>> 0, 32),
  read: (r) => r.read(32),
}

export const bool: Field<boolean> = {
  write: (w, v) => w.writeBool(v),
  read: (r) => r.readBool(),
}

/** One of `list`, as its index in `bits` bits. */
export function oneOf<T>(list: readonly T[], bits: number, what = 'value'): Field<T> {
  return {
    write: (w, v) => {
      const i = list.indexOf(v)
      if (i < 0) throw new RangeError(`unknown ${what} ${String(v)}`)
      w.write(i, bits)
    },
    read: (r) => at(list, r.read(bits)),
  }
}

/** Text of at most `maxBytes` UTF-8 bytes (longer text is cut at a character), length first. */
export function label(maxBytes: number, lengthBits: number): Field<string> {
  return {
    write: (w, v) => {
      const bytes = truncateUtf8(v, maxBytes)
      w.write(bytes.length, lengthBits).writeBytes(bytes)
    },
    read: (r) => {
      const n = r.read(lengthBits)
      if (n > maxBytes) throw new CodecError('format')
      return utf8Decode(r.readBytes(n))
    },
  }
}

/** Text that must fit whole: 1 to `maxBytes` UTF-8 bytes, length first. */
export function text(maxBytes: number, lengthBits: number, what: string): Field<string> {
  return {
    write: (w, v) => {
      const bytes = utf8Encode(v)
      if (bytes.length < 1 || bytes.length > maxBytes) throw new RangeError(what)
      w.write(bytes.length, lengthBits).writeBytes(bytes)
    },
    read: (r) => {
      const n = r.read(lengthBits)
      if (n < 1 || n > maxBytes) throw new CodecError('format')
      return utf8Decode(r.readBytes(n))
    },
  }
}

/** Exactly `count` raw bytes. */
export function bytes(count: number, what: string): Field<Uint8Array> {
  return {
    write: (w, v) => {
      if (v.length !== count) throw new RangeError(`${what} length`)
      w.writeBytes(v)
    },
    read: (r) => r.readBytes(count),
  }
}

/** A flag, then the value if present. */
export function optional<T>(field: Field<T>): Field<T | undefined> {
  return {
    write: (w, v) => {
      w.writeBool(v !== undefined)
      if (v !== undefined) field.write(w, v)
    },
    read: (r) => (r.readBool() ? field.read(r) : undefined),
  }
}

/** A count of `countBits` bits (`min`–`max` items), then the items. */
export function list<T>(
  countBits: number,
  field: Field<T>,
  range: { min?: number; max?: number; what?: string } = {},
): Field<readonly T[]> {
  const count = uint(countBits, { ...range, what: range.what ?? 'count' })
  return {
    write: (w, v) => {
      count.write(w, v.length)
      for (const item of v) field.write(w, item)
    },
    read: (r) => Array.from({ length: count.read(r) }, () => field.read(r)),
  }
}

/** The same bits read as another value (`to` after reading, `from` before writing). */
export function map<A, B>(field: Field<A>, to: (a: A) => B, from: (b: B) => A): Field<B> {
  return {
    write: (w, v) => field.write(w, from(v)),
    read: (r) => to(field.read(r)),
  }
}

/** A value that must also pass `valid` when read (a damaged code is refused). */
export function valid<T>(field: Field<T>, ok: (value: T) => boolean): Field<T> {
  return {
    write: (w, v) => field.write(w, v),
    read: (r) => {
      const v = field.read(r)
      if (!ok(v)) throw new CodecError('format')
      return v
    },
  }
}

type Fields<T> = { readonly [K in keyof T]-?: Field<T[K]> }

/** Fields in the order of the object; an optional field that is absent is left out when read. */
export function struct<T extends object>(fields: Fields<T>): Field<T> {
  const entries = Object.entries(fields) as [keyof T & string, Field<unknown>][]
  return {
    write: (w, v) => {
      for (const [key, field] of entries) field.write(w, v[key])
    },
    read: (r) => {
      const out: Record<string, unknown> = {}
      for (const [key, field] of entries) {
        const value = field.read(r)
        if (value !== undefined) out[key] = value
      }
      return out as T
    },
  }
}

/** A random id of 12 hex digits (a profile), in 48 bits. */
export function hexId(what: string): Field<string> {
  return {
    write: (w, id) => {
      if (!/^[0-9a-f]{12}$/.test(id)) throw new RangeError(`${what} ${id} is not 12 hex digits`)
      w.write(parseInt(id.slice(0, 6), 16), 24).write(parseInt(id.slice(6), 16), 24)
    },
    read: (r) => {
      const hex = (n: number) => n.toString(16).padStart(6, '0')
      return hex(r.read(24)) + hex(r.read(24))
    },
  }
}

/** Writes `value` on its own (for a message to sign or a test). */
export function toBytes<T>(field: Field<T>, value: T): Uint8Array {
  const w = new BitWriter()
  field.write(w, value)
  return w.toBytes()
}

export function at<T>(list: readonly T[], i: number): T {
  const v = list[i]
  if (v === undefined) throw new CodecError('format')
  return v
}
