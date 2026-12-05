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
import { truncateUtf8, utf8Decode, utf8Encode } from './utf8.ts'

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
  const code = readBody(kind as TeacherCode['kind'], classId, r, index)
  const bodyBytes = payload.length - (signed ? SIGNATURE_BYTES : 0)
  // Everything after the fields up to the signature is padding (less than a byte).
  if (r.remaining - (signed ? SIGNATURE_BYTES * 8 : 0) >= 8) throw new CodecError('format')
  if (bodyBytes <= 0) throw new CodecError('format')
  const message = withKind(kind, payload.slice(0, bodyBytes))
  return signed ? { code, message, signature: payload.slice(bodyBytes) } : { code, message }
}

// Bodies ---------------------------------------------------------------------------------

function body(code: TeacherCode, index: CodecIndex, signed: boolean): Uint8Array {
  const w = new BitWriter()
  w.write(TEACHER_VERSION, 4)
    .writeBool(signed)
    .write(code.classId >>> 0, 32)
    .write(index.hash, 32)
  const topicWidth = widthFor(index.topics.length)
  const skillWidth = widthFor(index.skills.length)
  const topicIndex = (id: string) =>
    indexIn(
      index.topics.map((t) => t.id),
      id,
      'topic',
    )
  const skillIndex = (id: string) => indexIn(index.skills, id, 'skill')
  switch (code.kind) {
    case 'C': {
      writeLabel(w, code.label)
      w.write(code.schoolYear, 4)
      w.writeBool(code.publicKey !== undefined)
      if (code.publicKey) {
        if (code.publicKey.length !== PUBLIC_KEY_BYTES) throw new RangeError('public key length')
        w.writeBytes(code.publicKey)
      }
      const start = Object.entries(code.start)
      w.write(start.length, 4)
      const areaWidth = widthFor(index.areas.length)
      for (const [area, g] of start) {
        w.write(indexIn(index.areas, area, 'area'), areaWidth).write(quarter(g), 6)
      }
      break
    }
    case 'S': {
      w.write(MODES.indexOf(code.mode), 2).write(code.amount, 6).writeBool(code.exportAtEnd)
      if (code.topics.length > SESSION_TOPICS_MAX) throw new RangeError('too many topics')
      w.write(code.topics.length, 4)
      for (const t of code.topics) w.write(topicIndex(t), topicWidth)
      break
    }
    case 'G': {
      if (!code.goals.length || code.goals.length > GOALS_MAX) throw new RangeError('goal count')
      w.write(code.goals.length, 3)
      for (const g of code.goals) {
        if (!g.topics.length || g.topics.length > GOAL_TOPICS_MAX) throw new RangeError('topics')
        w.write(g.due, 16).write(g.topics.length, 4)
        for (const t of g.topics) w.write(topicIndex(t), topicWidth)
        w.writeBool(g.skills !== undefined)
        if (g.skills) {
          if (!g.skills.length || g.skills.length > GOAL_SKILLS_MAX) throw new RangeError('skills')
          w.write(g.skills.length, 5)
          for (const s of g.skills) w.write(skillIndex(s), skillWidth)
        }
      }
      break
    }
    case 'P': {
      writeLabel(w, code.name)
      w.writeBool(code.seed !== undefined)
      if (code.seed !== undefined) w.write(code.seed >>> 0, 32)
      if (!code.entries.length || code.entries.length > PLAYLIST_ENTRIES_MAX) {
        throw new RangeError('entry count')
      }
      w.write(code.entries.length, 5)
      for (const e of code.entries) {
        const isSkill = index.skills.includes(e.id)
        w.writeBool(isSkill)
        w.write(isSkill ? skillIndex(e.id) : topicIndex(e.id), isSkill ? skillWidth : topicWidth)
        if (e.count < 1 || e.count > ENTRY_COUNT_MAX) throw new RangeError('entry count')
        w.write(DIFFICULTIES.indexOf(e.difficulty), 2).write(e.count, 5)
      }
      break
    }
    case 'R': {
      if (!/^[0-9a-f]{12}$/.test(code.student)) throw new RangeError('student id')
      w.write(parseInt(code.student.slice(0, 6), 16), 24).write(
        parseInt(code.student.slice(6), 16),
        24,
      )
      w.write(code.skipLimit, 2)
      break
    }
    case 'Q': {
      const id = utf8Encode(code.template)
      if (id.length < 1 || id.length > QUEST_ID_BYTES) throw new RangeError('quest template id')
      if (code.goal < 0 || code.goal > CLASS_GOAL_MAX) throw new RangeError('class goal')
      if (code.picture < 0 || code.picture >= CLASS_GOAL_PICTURES) throw new RangeError('picture')
      w.write(id.length, 6).writeBytes(id)
      w.write(code.seed >>> 0, 32)
        .writeBool(code.policy === 'same')
        .write(code.goal, 6)
        .write(code.picture, 4)
      break
    }
  }
  return w.toBytes()
}

function readBody(
  kind: TeacherCode['kind'],
  classId: number,
  r: BitReader,
  index: CodecIndex,
): TeacherCode {
  const topicWidth = widthFor(index.topics.length)
  const skillWidth = widthFor(index.skills.length)
  const topic = () => at(index.topics, r.read(topicWidth)).id
  const skill = () => at(index.skills, r.read(skillWidth))
  switch (kind) {
    case 'C': {
      const label = readLabel(r)
      const schoolYear = r.read(4)
      const publicKey = r.readBool() ? r.readBytes(PUBLIC_KEY_BYTES) : undefined
      const start: Record<string, number> = {}
      const areaWidth = widthFor(index.areas.length)
      const n = r.read(4)
      for (let i = 0; i < n; i++) {
        const area = at(index.areas, r.read(areaWidth))
        const g = r.read(6)
        if (g === 0) throw new CodecError('format')
        start[area] = g / 4
      }
      return {
        kind,
        classId,
        label,
        schoolYear,
        ...(publicKey ? { publicKey } : {}),
        start,
      }
    }
    case 'S': {
      const mode = at(MODES, r.read(2))
      const amount = r.read(6)
      const exportAtEnd = r.readBool()
      const n = r.read(4)
      const topics = Array.from({ length: n }, topic)
      if (!validAmount(mode, amount)) throw new CodecError('format')
      return { kind, classId, mode, amount, exportAtEnd, topics }
    }
    case 'G': {
      const n = r.read(3)
      if (n === 0) throw new CodecError('format')
      const goals: GoalItem[] = []
      for (let i = 0; i < n; i++) {
        const due = r.read(16)
        const m = r.read(4)
        if (m === 0) throw new CodecError('format')
        const topics = Array.from({ length: m }, topic)
        const skills = r.readBool() ? Array.from({ length: r.read(5) }, skill) : undefined
        if (skills && skills.length === 0) throw new CodecError('format')
        goals.push({ due, topics, ...(skills ? { skills } : {}) })
      }
      return { kind, classId, goals }
    }
    case 'P': {
      const name = readLabel(r)
      const seed = r.readBool() ? r.read(32) : undefined
      const n = r.read(5)
      if (n === 0) throw new CodecError('format')
      const entries: PlaylistEntry[] = []
      for (let i = 0; i < n; i++) {
        const id = r.readBool() ? skill() : topic()
        const difficulty = at(DIFFICULTIES, r.read(2))
        const count = r.read(5)
        if (count === 0) throw new CodecError('format')
        entries.push({ id, difficulty, count })
      }
      return { kind, classId, name, ...(seed !== undefined ? { seed } : {}), entries }
    }
    case 'R': {
      const hex = (n: number) => n.toString(16).padStart(6, '0')
      const student = hex(r.read(24)) + hex(r.read(24))
      const skipLimit = r.read(2) as SkipLimit
      return { kind, classId, student, skipLimit }
    }
    case 'Q': {
      const n = r.read(6)
      if (n === 0) throw new CodecError('format')
      const template = utf8Decode(r.readBytes(n))
      const seed = r.read(32)
      const policy = r.readBool() ? 'same' : 'own'
      const goal = r.read(6)
      const picture = r.read(4)
      return { kind, classId, template, seed, policy, goal, picture }
    }
  }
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

function writeLabel(w: BitWriter, text: string): void {
  const bytes = truncateUtf8(text, LABEL_BYTES)
  w.write(bytes.length, 4).writeBytes(bytes)
}

function readLabel(r: BitReader): string {
  return utf8Decode(r.readBytes(r.read(4)))
}

function quarter(g: number): number {
  const q = Math.round(g * 4)
  if (q < 1 || q > 63) throw new RangeError(`start ${g} out of range`)
  return q
}

function indexIn(list: readonly string[], id: string, what: string): number {
  const i = list.indexOf(id)
  if (i < 0) throw new RangeError(`unknown ${what} ${id}`)
  return i
}

function at<T>(list: readonly T[], i: number): T {
  const v = list[i]
  if (v === undefined) throw new CodecError('format')
  return v
}
