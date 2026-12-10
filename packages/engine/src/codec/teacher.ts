/**
 * Codes from the teacher to the students (PLAN.md 10.1, 8.9, 8.10; spec:
 * docs/specs/export-codec.md): the class (C), a class session (S), goals (G)
 * and a playlist (P). Every code names its class by a random class id and may
 * carry an Ed25519 signature made with the class key; the first class code
 * carries the public key, which the student device keeps. Signing and
 * verifying happen in the app (WebCrypto); this module only says which bytes
 * are signed (`teacherMessage`).
 *
 * A class session also has a short typed code (`sessionShortCode`) for a
 * device without a camera: mode, length and up to three focus topics in eight
 * characters, without class id or signature.
 */
import type { SkipLimit } from '../skip.ts'
import type { SessionMode } from '../types.ts'
import { BitReader, BitWriter, widthFor } from './bits.ts'
import { CodecError } from './errors.ts'
import { frame, unframe, type CodeKind } from './frame.ts'
import { fnv1a } from './hash.ts'
import type { CodecIndex } from './export.ts'
import {
  at,
  bool,
  bytes,
  hexId,
  label,
  list,
  map,
  oneOf,
  optional,
  struct,
  text,
  u32,
  uint,
  valid,
  type Field,
} from './schema.ts'

export const TEACHER_VERSION = 1
/** UTF-8 bytes of a class label or playlist name. */
export const LABEL_BYTES = 15
export const PUBLIC_KEY_BYTES = 32
export const SIGNATURE_BYTES = 64
export const SESSION_TOPICS_MAX = 15
export const SHORT_TOPICS_MAX = 3
export const GOALS_MAX = 7
export const GOAL_TOPICS_MAX = 15
export const GOAL_SKILLS_MAX = 31
export const PLAYLIST_ENTRIES_MAX = 31
export const ENTRY_COUNT_MAX = 31

const MODES: readonly SessionMode[] = ['timed', 'rounds', 'endless']

export type Difficulty = 'easy' | 'medium' | 'hard'
export const DIFFICULTIES: readonly Difficulty[] = ['easy', 'medium', 'hard']

/** The class: its label, the key later codes are signed with, and the teacher's starting points. */
export interface ClassCode {
  readonly kind: 'C'
  readonly classId: number
  readonly label: string
  /** School year of the class, 0 for none. */
  readonly schoolYear: number
  /** Raw Ed25519 public key (32 bytes); later codes of the class must be signed with it. */
  readonly publicKey?: Uint8Array
  /** The teacher's estimate of where the class stands, per area, in school years (quarters). */
  readonly start: Readonly<Record<string, number>>
}

export interface SessionCode {
  readonly kind: 'S'
  readonly classId: number
  readonly mode: SessionMode
  /** Minutes (timed, 5–45) or problems (rounds, 1–63); 0 for endless. */
  readonly amount: number
  /** Show the export code at the end. */
  readonly exportAtEnd: boolean
  /** Focus topics; empty: the feed chooses freely. */
  readonly topics: readonly string[]
}

export interface GoalItem {
  readonly due: number
  readonly topics: readonly string[]
  /** Only these skills of the topics; absent: all of them. */
  readonly skills?: readonly string[]
}

export interface GoalsCode {
  readonly kind: 'G'
  readonly classId: number
  readonly goals: readonly GoalItem[]
}

export interface PlaylistEntry {
  /** A topic or a skill id. */
  readonly id: string
  readonly difficulty: Difficulty
  /** Problems, 1–31. */
  readonly count: number
}

export interface PlaylistCode {
  readonly kind: 'P'
  readonly classId: number
  readonly name: string
  /** Fixed seed: every student gets the same problems. */
  readonly seed?: number
  readonly entries: readonly PlaylistEntry[]
}

/**
 * Rules for one student (PLAN.md 8.4): a personal code, made from the student's
 * export, that only the device with that profile id applies. Today it carries the
 * skip limit (0 free … 3 none, engine `skip.ts`); the student does not see it as
 * a setting.
 */
export interface RulesCode {
  readonly kind: 'R'
  readonly classId: number
  /** The student's profile id, 12 hex characters (as in the export). */
  readonly student: string
  readonly skipLimit: SkipLimit
}

/** Bytes of a quest template id. */
export const QUEST_ID_BYTES = 63
/** Quests a class goal can ask for. */
export const CLASS_GOAL_MAX = 63
/** Pictures a class goal can grow into (the app draws them). */
export const CLASS_GOAL_PICTURES = 16

/**
 * A quest for the class (world, spec docs/specs/quests.md section 8): the
 * template, its seed, whether everyone gets the same numbers, and an
 * optional class goal shown as a picture.
 */
export interface QuestCode {
  readonly kind: 'Q'
  readonly classId: number
  readonly template: string
  readonly seed: number
  readonly policy: 'same' | 'own'
  /** Quests the class finishes together; 0 for none. */
  readonly goal: number
  /** Index of the class goal's picture. */
  readonly picture: number
}

export type TeacherCode = ClassCode | SessionCode | GoalsCode | PlaylistCode | RulesCode | QuestCode
export type TeacherKind = TeacherCode['kind']
export const TEACHER_KINDS: readonly TeacherKind[] = ['C', 'S', 'G', 'P', 'R', 'Q']

export interface ReadTeacherCode {
  readonly code: TeacherCode
  /** The signed bytes, for verification with the class key. */
  readonly message: Uint8Array
  readonly signature?: Uint8Array
}

/** The bytes a signature covers: the kind letter and the payload without the signature. */
export function teacherMessage(code: TeacherCode, index: CodecIndex): Uint8Array {
  return withKind(code.kind, body(code, index, true))
}

/** The code text; with `signature` (made over `teacherMessage`) the code is signed. */
export function encodeTeacherCode(
  code: TeacherCode,
  index: CodecIndex,
  signature?: Uint8Array,
): string {
  if (signature && signature.length !== SIGNATURE_BYTES) throw new RangeError('signature length')
  const bytes = body(code, index, signature !== undefined)
  if (!signature) return frame(code.kind, bytes)
  const payload = new Uint8Array(bytes.length + SIGNATURE_BYTES)
  payload.set(bytes)
  payload.set(signature, bytes.length)
  return frame(code.kind, payload)
}

export function decodeTeacherCode(
  text: string,
  index: CodecIndex,
  kinds: readonly TeacherKind[] = TEACHER_KINDS,
): ReadTeacherCode {
  const { kind, payload } = unframe(text, kinds)
  const r = new BitReader(payload)
  if (r.read(4) !== TEACHER_VERSION) throw new CodecError('version')
  const signed = r.readBool()
  const classId = r.read(32)
  if (r.read(32) !== index.hash) throw new CodecError('version')
  const code = readBody(kind as TeacherKind, classId, r, index)
  const bodyBytes = payload.length - (signed ? SIGNATURE_BYTES : 0)
  // Everything after the fields up to the signature is padding (less than a byte).
  if (r.remaining - (signed ? SIGNATURE_BYTES * 8 : 0) >= 8) throw new CodecError('format')
  if (bodyBytes <= 0) throw new CodecError('format')
  const message = withKind(kind, payload.slice(0, bodyBytes))
  return signed ? { code, message, signature: payload.slice(bodyBytes) } : { code, message }
}

// Bodies ---------------------------------------------------------------------------------

/** What a code carries besides its kind and class (the header). */
type Body<K extends TeacherKind> = Omit<Extract<TeacherCode, { kind: K }>, 'kind' | 'classId'>
type Schemas = { readonly [K in TeacherKind]: Field<Body<K>> }

const schemaCache = new WeakMap<CodecIndex, Schemas>()

/** The layout of every kind's body, once for writing and reading (spec: export-codec.md). */
function schemas(index: CodecIndex): Schemas {
  const cached = schemaCache.get(index)
  if (cached) return cached
  const topic = oneOf(
    index.topics.map((t) => t.id),
    widthFor(index.topics.length),
    'topic',
  )
  const skill = oneOf(index.skills, widthFor(index.skills.length), 'skill')
  const area = oneOf(index.areas, widthFor(index.areas.length), 'area')
  /** A playlist entry names a skill or a topic: a flag, then its index. */
  const topicOrSkill: Field<string> = {
    write: (w, id) => {
      const isSkill = index.skills.includes(id)
      w.writeBool(isSkill)
      ;(isSkill ? skill : topic).write(w, id)
    },
    read: (r) => (r.readBool() ? skill : topic).read(r),
  }
  /** Where the class starts, per area, in quarter school years (1–63). */
  const start = map(
    list(4, struct({ area, quarters: uint(6, { min: 1, what: 'start' }) })),
    (items): Readonly<Record<string, number>> =>
      Object.fromEntries(items.map((i) => [i.area, i.quarters / 4])),
    (record) => Object.entries(record).map(([a, g]) => ({ area: a, quarters: Math.round(g * 4) })),
  )
  const built: Schemas = {
    C: struct<Body<'C'>>({
      label: label(LABEL_BYTES, 4),
      schoolYear: uint(4),
      publicKey: optional(bytes(PUBLIC_KEY_BYTES, 'public key')),
      start,
    }),
    S: valid(
      struct<Body<'S'>>({
        mode: oneOf(MODES, 2, 'mode'),
        amount: uint(6),
        exportAtEnd: bool,
        topics: list(4, topic, { max: SESSION_TOPICS_MAX, what: 'topics' }),
      }),
      (s) => validAmount(s.mode, s.amount),
    ),
    G: struct<Body<'G'>>({
      goals: list(
        3,
        struct<GoalItem>({
          due: uint(16),
          topics: list(4, topic, { min: 1, max: GOAL_TOPICS_MAX, what: 'topics' }),
          skills: optional(list(5, skill, { min: 1, max: GOAL_SKILLS_MAX, what: 'skills' })),
        }),
        { min: 1, max: GOALS_MAX, what: 'goal count' },
      ),
    }),
    P: struct<Body<'P'>>({
      name: label(LABEL_BYTES, 4),
      seed: optional(u32),
      entries: list(
        5,
        struct<PlaylistEntry>({
          id: topicOrSkill,
          difficulty: oneOf(DIFFICULTIES, 2, 'difficulty'),
          count: uint(5, { min: 1, max: ENTRY_COUNT_MAX, what: 'entry count' }),
        }),
        { min: 1, max: PLAYLIST_ENTRIES_MAX, what: 'entry count' },
      ),
    }),
    R: struct<Body<'R'>>({
      student: hexId('student id'),
      skipLimit: map(
        uint(2),
        (n) => n as SkipLimit,
        (n) => n,
      ),
    }),
    Q: struct<Body<'Q'>>({
      template: text(QUEST_ID_BYTES, 6, 'quest template id'),
      seed: u32,
      policy: map(
        bool,
        (same): 'same' | 'own' => (same ? 'same' : 'own'),
        (p) => p === 'same',
      ),
      goal: uint(6, { max: CLASS_GOAL_MAX, what: 'class goal' }),
      picture: uint(4, { max: CLASS_GOAL_PICTURES - 1, what: 'picture' }),
    }),
  }
  schemaCache.set(index, built)
  return built
}

/** The header (version, signed, class, curriculum), then the kind's body. */
function body(code: TeacherCode, index: CodecIndex, signed: boolean): Uint8Array {
  const w = new BitWriter()
  w.write(TEACHER_VERSION, 4)
    .writeBool(signed)
    .write(code.classId >>> 0, 32)
    .write(index.hash, 32)
  const { kind, classId: _classId, ...rest } = code
  ;(schemas(index)[kind] as Field<object>).write(w, rest)
  return w.toBytes()
}

function readBody(
  kind: TeacherKind,
  classId: number,
  r: BitReader,
  index: CodecIndex,
): TeacherCode {
  return { kind, classId, ...(schemas(index)[kind] as Field<object>).read(r) } as TeacherCode
}

/** Minutes 5–45 for a timed session, 1–63 problems for rounds, 0 for endless. */
export function validAmount(mode: SessionMode, amount: number): boolean {
  if (mode === 'timed') return amount >= 5 && amount <= 45
  if (mode === 'rounds') return amount >= 1 && amount <= 63
  return amount === 0
}

// Short session code ---------------------------------------------------------------------

/** Crockford Base32 without I, L, O, U: easy to read off a projector and to type. */
const BASE32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
const SHORT_CHARS = 8

/**
 * Eight characters (`ABCD-EFGH`) for a session without camera: mode, length,
 * export at the end and up to three focus topics, with a check that also
 * fails for another app version. Undefined when the session does not fit.
 */
export function sessionShortCode(
  code: Omit<SessionCode, 'classId' | 'kind'>,
  index: CodecIndex,
): string | undefined {
  if (code.topics.length > SHORT_TOPICS_MAX) return undefined
  const topicWidth = widthFor(index.topics.length + 1)
  const bits: [number, number][] = [
    [MODES.indexOf(code.mode), 2],
    [code.amount, 6],
    [code.exportAtEnd ? 1 : 0, 1],
  ]
  for (let i = 0; i < SHORT_TOPICS_MAX; i++) {
    const t = code.topics[i]
    bits.push([
      t === undefined
        ? 0
        : indexIn(
            index.topics.map((x) => x.id),
            t,
            'topic',
          ) + 1,
      topicWidth,
    ])
  }
  const dataBits = bits.reduce((n, [, w]) => n + w, 0)
  const checkBits = SHORT_CHARS * 5 - dataBits
  if (checkBits < 6) return undefined
  let value = 0n
  for (const [v, w] of bits) value = (value << BigInt(w)) | BigInt(v)
  value = (value << BigInt(checkBits)) | BigInt(shortCheck(value, index) % 2 ** checkBits)
  let text = ''
  for (let i = SHORT_CHARS - 1; i >= 0; i--) text += BASE32[Number((value >> BigInt(i * 5)) & 31n)]
  return `${text.slice(0, 4)}-${text.slice(4)}`
}

/** The session of a short code; refuses typos (check) and codes of another app version. */
export function readSessionShortCode(
  text: string,
  index: CodecIndex,
): Omit<SessionCode, 'classId' | 'kind'> {
  const clean = text.toUpperCase().replace(/[\s-]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1')
  if (clean.length !== SHORT_CHARS) throw new CodecError('format')
  let value = 0n
  for (const ch of clean) {
    const v = BASE32.indexOf(ch)
    if (v < 0) throw new CodecError('base45')
    value = (value << 5n) | BigInt(v)
  }
  const topicWidth = widthFor(index.topics.length + 1)
  const widths = [2, 6, 1, ...Array<number>(SHORT_TOPICS_MAX).fill(topicWidth)]
  const dataBits = widths.reduce((a, b) => a + b, 0)
  const checkBits = SHORT_CHARS * 5 - dataBits
  const check = Number(value & ((1n << BigInt(checkBits)) - 1n))
  const data = value >> BigInt(checkBits)
  if (shortCheck(data, index) % 2 ** checkBits !== check) throw new CodecError('crc')
  const fields: number[] = []
  let rest = data
  for (const w of [...widths].reverse()) {
    fields.unshift(Number(rest & ((1n << BigInt(w)) - 1n)))
    rest >>= BigInt(w)
  }
  const mode = at(MODES, fields[0]!)
  const amount = fields[1]!
  if (!validAmount(mode, amount)) throw new CodecError('format')
  const topics = fields
    .slice(3)
    .filter((v) => v > 0)
    .map((v) => at(index.topics, v - 1).id)
  return { mode, amount, exportAtEnd: fields[2] === 1, topics }
}

function shortCheck(value: bigint, index: CodecIndex): number {
  return fnv1a(`${value.toString(16)}|${index.hash}`)
}

// Check animal ---------------------------------------------------------------------------

/**
 * The picture beside every teacher code (PLAN.md 10.1): species, two colours,
 * a pattern and an accessory from a hash of the code's content, so the
 * teacher's screen and every student's screen show the same animal. The
 * playlist's animal comes from its entries alone (`playlistAnimalKey`), so a
 * playlist rebuilt by hand shows the same animal as the board.
 */
export interface CheckAnimal {
  readonly species: number
  readonly body: number
  readonly accent: number
  readonly pattern: number
  readonly accessory: number
}

export const ANIMAL_SPECIES = 8
export const ANIMAL_COLORS = 8
export const ANIMAL_PATTERNS = 4
export const ANIMAL_ACCESSORIES = 5

export function checkAnimal(key: string): CheckAnimal {
  let h = fnv1a(key)
  const take = (n: number) => {
    const v = h % n
    h = Math.floor(h / n)
    return v
  }
  const species = take(ANIMAL_SPECIES)
  const body = take(ANIMAL_COLORS)
  // The accent differs from the body colour.
  const accent = (body + 1 + take(ANIMAL_COLORS - 1)) % ANIMAL_COLORS
  const pattern = take(ANIMAL_PATTERNS)
  const accessory = take(ANIMAL_ACCESSORIES)
  return { species, body, accent, pattern, accessory }
}

/** The key of a playlist's animal: its entries in order, not its name, seed or class. */
export function playlistAnimalKey(entries: readonly PlaylistEntry[]): string {
  return entries.map((e) => `${e.id}:${e.difficulty}:${e.count}`).join('|')
}

/** The key of any other teacher code's animal: the code text without its signature. */
export function codeAnimalKey(read: ReadTeacherCode): string {
  return Array.from(read.message, (b) => b.toString(16).padStart(2, '0')).join('')
}

// Helpers --------------------------------------------------------------------------------

function withKind(kind: CodeKind, bytes: Uint8Array): Uint8Array {
  const out = new Uint8Array(bytes.length + 1)
  out[0] = kind.charCodeAt(0)
  out.set(bytes, 1)
  return out
}

function indexIn(list: readonly string[], id: string, what: string): number {
  const i = list.indexOf(id)
  if (i < 0) throw new RangeError(`unknown ${what} ${id}`)
  return i
}
