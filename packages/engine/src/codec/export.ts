/**
 * The student's export (kind E, PLAN.md 10.1): where the student stands, in one
 * QR code for the teacher. Layout and budgets: docs/specs/export-codec.md.
 *
 * `buildExport` reduces the learner state to exactly what the code carries
 * (already quantized), so `decodeExport(encodeExport(x)) = x` holds for every
 * built export. Topics are sent only in a band around the student's frontier;
 * the band is computed from fields in the code, so the teacher's device finds
 * the same topics without a list.
 */
import { LOCALES, type Locale } from '@openmathesis/core'
import type { Challenge } from '../config.ts'
import { LEVELS } from '../model.ts'
import { recentActivity, type ProgressSummary } from '../progress.ts'
import type { Curriculum, LearnerState, Level } from '../types.ts'
import { BitReader, BitWriter, widthFor } from './bits.ts'
import { CodecError } from './errors.ts'
import { frame, unframe } from './frame.ts'
import { fnv1a, hash16 } from './hash.ts'
import { bool, hexId, label, list, map, oneOf, struct, u32, uint, type Field } from './schema.ts'
import { truncateUtf8, utf8Decode } from './utf8.ts'

/** 2 (phase 5): adds the skip rate. */
export const EXPORT_VERSION = 2
/** UTF-8 bytes of the display name in the code. */
export const EXPORT_NAME_BYTES = 12
export const ATTENTION_MAX = 12
/** Days of activity the code shows. */
export const ACTIVE_DAYS = 14
/** Topics from this many school years below the frontier to BAND_ABOVE above it. */
export const BAND_BELOW = 2
export const BAND_ABOVE = 1

const CHALLENGES: readonly Challenge[] = ['gentle', 'balanced', 'bold']

const NOT_STARTED: ExportTopic = { level: 'notStarted', inferred: false, help: 0, success: 0 }

/**
 * What both devices must agree on: areas, topics (with their years) and skills
 * in curriculum order. Its hash travels in the code; a different app version
 * gives a different hash and the topic part is not read.
 */
export interface CodecIndex {
  readonly hash: number
  readonly areas: readonly string[]
  readonly topics: readonly {
    readonly id: string
    readonly area: string
    readonly years: readonly [number, number]
  }[]
  readonly skills: readonly string[]
}

export function codecIndex(curriculum: Curriculum): CodecIndex {
  const topics = [...curriculum.topics.values()]
    .sort((a, b) => a.order - b.order)
    .map((t) => ({ id: t.id, area: t.area, years: t.years }))
  const areas = [...curriculum.areas.keys()].filter((a) => topics.some((t) => t.area === a))
  const skills = [...curriculum.skillOrder]
  const text = [
    areas.join(','),
    topics.map((t) => `${t.id}@${t.area}:${t.years[0]}-${t.years[1]}`).join(','),
    skills.join(','),
  ].join('\n')
  return { hash: fnv1a(text), areas, topics, skills }
}

/** Why a skill is on the teacher's attention list. */
export type AttentionReason = 'parked' | 'stuck' | 'shaky' | 'misconception'
const REASONS: readonly AttentionReason[] = ['parked', 'stuck', 'shaky', 'misconception']

export interface AttentionItem {
  readonly skill: string
  readonly reason: AttentionReason
  /** `hash16` of the most frequent misconception tag of the skill; 0 when none. */
  readonly bug: number
}

/** 0 no practice yet, 1 hardly any help, 2 some, 3 a lot (hints and solutions per problem). */
export type HelpBucket = 0 | 1 | 2 | 3

/**
 * Right at the first try in the topic: 0 fewer than SUCCESS_MIN_ATTEMPTS
 * problems, 1 under 40 %, 2 under 70 %, 3 more. The feed aims at about 75 %,
 * so 1 means the student keeps failing even at the easy levels.
 */
export type SuccessBucket = 0 | 1 | 2 | 3
export const SUCCESS_MIN_ATTEMPTS = 6

export interface ExportTopic {
  readonly level: Level
  /** Known from calibration or prerequisites rather than practice. */
  readonly inferred: boolean
  readonly help: HelpBucket
  readonly success: SuccessBucket
}

export interface ExportData {
  readonly v: typeof EXPORT_VERSION
  /** Random profile id, 12 hex characters. */
  readonly id: string
  readonly name: string
  readonly day: number
  readonly schoolYear: number
  readonly challenge: Challenge
  readonly locale: Locale
  /** Bit i set: practice on `day − i` (i < ACTIVE_DAYS). */
  readonly activeDays: number
  /** Minutes of practice in the last 7 days, in steps of 5 (at most 1275). */
  readonly minutes7: number
  /** Problems in the last 7 days, in steps of 5 (at most 1275). */
  readonly items7: number
  /** Rolling rates as buckets 0–7 of 5 % each (7: 35 % or more). */
  readonly rates: {
    readonly hint: number
    readonly solution: number
    readonly guess: number
    /** Problems skipped (PLAN.md 8.4). */
    readonly skip: number
  }
  /** Hash of the sender's curriculum; topics and attention are only present when it matches. */
  readonly curriculum: number
  /** School year per area in steps of a quarter; absent when the area has no estimate yet. */
  readonly frontier: Readonly<Record<string, number>>
  readonly topics: Readonly<Record<string, ExportTopic>>
  readonly attention: readonly AttentionItem[]
}

export interface ExportInput {
  readonly profile: {
    readonly id: string
    readonly name: string
    readonly schoolYear: number
    readonly locale: Locale
  }
  readonly learner: LearnerState
  readonly progress: ProgressSummary
  readonly day: number
}

const rateBucket = (rate: number): number => Math.max(0, Math.min(7, Math.floor(rate * 20)))
const step5 = (n: number): number => Math.max(0, Math.min(255, Math.round(n / 5))) * 5
const quarter = (g: number): number => Math.max(1, Math.min(63, Math.round(g * 4))) / 4

/** Topics the code carries, in index order: a band around the frontier of their area. */
export function exportBand(
  index: CodecIndex,
  frontier: Readonly<Record<string, number>>,
  schoolYear: number,
): readonly string[] {
  return index.topics
    .filter((t) => {
      const f = frontier[t.area] ?? schoolYear
      return t.years[1] >= f - BAND_BELOW && t.years[0] <= f + BAND_ABOVE
    })
    .map((t) => t.id)
}

function successBucket(attempts: number, firstTry: number): SuccessBucket {
  if (attempts < SUCCESS_MIN_ATTEMPTS) return 0
  const rate = firstTry / attempts
  return rate < 0.4 ? 1 : rate < 0.7 ? 2 : 3
}

function helpBucket(attempts: number, hints: number, solutions: number): HelpBucket {
  if (attempts === 0) return 0
  const rate = Math.min(1, (hints + solutions) / attempts)
  return rate < 0.1 ? 1 : rate < 0.3 ? 2 : 3
}

/** Skills that need the teacher, most urgent first (parked, stuck, shaky, misconception). */
export function attentionList(
  index: CodecIndex,
  learner: LearnerState,
  progress: ProgressSummary,
): readonly AttentionItem[] {
  const items: (AttentionItem & { order: number })[] = []
  index.skills.forEach((id, order) => {
    const s = learner.skills[id]
    const p = progress.skills[id]
    if (!s || !p) return
    const bugs = Object.entries(s.bugs).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    const top = bugs[0]
    const unsure = p.level === 'started' || p.level === 'gettingThere'
    let reason: AttentionReason | undefined
    if (s.parked > 0 && p.level !== 'mastered') reason = 'parked'
    else if (unsure && s.practice >= 12 && s.firstTry < s.attempts / 2) reason = 'stuck'
    else if (s.shaky) reason = 'shaky'
    else if (top && top[1] >= 3 && p.level !== 'mastered') reason = 'misconception'
    if (!reason) return
    items.push({ skill: id, reason, bug: top && top[1] >= 2 ? hash16(top[0]) : 0, order })
  })
  return items
    .sort((a, b) => REASONS.indexOf(a.reason) - REASONS.indexOf(b.reason) || a.order - b.order)
    .slice(0, ATTENTION_MAX)
    .map(({ skill, reason, bug }) => ({ skill, reason, bug }))
}

export function buildExport(input: ExportInput, index: CodecIndex): ExportData {
  const { profile, learner, progress, day } = input
  const days = new Set(learner.days)
  let activeDays = 0
  for (let i = 0; i < ACTIVE_DAYS; i++) if (days.has(day - i)) activeDays |= 1 << i
  const frontier: Record<string, number> = {}
  for (const area of index.areas) {
    const g = learner.areas[area]?.g
    if (g !== undefined && Number.isFinite(g)) frontier[area] = quarter(g)
  }
  const topics: Record<string, ExportTopic> = {}
  for (const id of exportBand(index, frontier, profile.schoolYear)) {
    const t = progress.topics[id]
    topics[id] = t
      ? {
          level: t.level,
          inferred: t.inferred,
          help: helpBucket(t.attempts, t.hints, t.solutions),
          success: successBucket(t.attempts, t.firstTry),
        }
      : NOT_STARTED
  }
  const t = learner.traits
  const week = recentActivity(learner, day)
  return {
    v: EXPORT_VERSION,
    id: profile.id.toLowerCase(),
    name: utf8Decode(Uint8Array.from(truncateUtf8(profile.name, EXPORT_NAME_BYTES))),
    day,
    schoolYear: profile.schoolYear,
    challenge: t.challenge,
    locale: profile.locale,
    activeDays,
    minutes7: step5(week.minutes),
    items7: step5(week.items),
    rates: {
      hint: rateBucket(t.hint),
      solution: rateBucket(t.solution),
      guess: rateBucket(t.guess),
      skip: rateBucket(t.skip ?? 0),
    },
    curriculum: index.hash,
    frontier,
    topics,
    attention: attentionList(index, learner, progress),
  }
}

/** The part every export carries, whatever the curriculum (the version is read before it). */
type ExportHeader = Omit<ExportData, 'v' | 'frontier' | 'topics' | 'attention'>

const fives = map(
  uint(8),
  (n) => n * 5,
  (n: number) => n / 5,
)
const bucket = <T extends number>() =>
  map(
    uint(2),
    (n) => n as T,
    (n: T) => n,
  )

const HEADER = struct<ExportHeader>({
  id: hexId('profile id'),
  name: label(EXPORT_NAME_BYTES, 4),
  day: uint(16),
  schoolYear: uint(4),
  challenge: oneOf(CHALLENGES, 2, 'challenge'),
  locale: oneOf(LOCALES, 3, 'locale'),
  activeDays: uint(ACTIVE_DAYS),
  minutes7: fives,
  items7: fives,
  rates: struct<ExportHeader['rates']>({
    hint: uint(3),
    solution: uint(3),
    guess: uint(3),
    skip: uint(3),
  }),
  curriculum: u32,
})

const TOPIC = struct<ExportTopic>({
  level: oneOf(LEVELS, 3, 'level'),
  inferred: bool,
  help: bucket<HelpBucket>(),
  success: bucket<SuccessBucket>(),
})

interface ExportBody {
  /** Per area of the index a quarter school year, 0 for none. */
  readonly frontier: Field<Readonly<Record<string, number>>>
  /** At most ATTENTION_MAX items; a longer list is cut. */
  readonly attention: Field<readonly AttentionItem[]>
}

const bodyCache = new WeakMap<CodecIndex, ExportBody>()

/** The fields that depend on the curriculum. The topics in between follow `exportBand`. */
function exportBody(index: CodecIndex): ExportBody {
  const cached = bodyCache.get(index)
  if (cached) return cached
  const body: ExportBody = {
    frontier: {
      write: (w, f) => {
        for (const area of index.areas) {
          const g = f[area]
          w.write(g === undefined ? 0 : Math.round(g * 4), 6)
        }
      },
      read: (r) => {
        const out: Record<string, number> = {}
        for (const area of index.areas) {
          const q = r.read(6)
          if (q > 0) out[area] = q / 4
        }
        return out
      },
    },
    attention: map(
      list(
        4,
        struct<AttentionItem>({
          skill: oneOf(index.skills, widthFor(index.skills.length), 'skill'),
          reason: oneOf(REASONS, 2, 'reason'),
          bug: uint(16),
        }),
        { max: ATTENTION_MAX },
      ),
      (items) => items,
      (items) => items.slice(0, ATTENTION_MAX),
    ),
  }
  bodyCache.set(index, body)
  return body
}

export function encodeExport(data: ExportData, index: CodecIndex): string {
  if (data.curriculum !== index.hash) throw new RangeError('export built for another curriculum')
  const w = new BitWriter()
  w.write(EXPORT_VERSION, 4)
  HEADER.write(w, data)
  const body = exportBody(index)
  body.frontier.write(w, data.frontier)
  for (const id of exportBand(index, data.frontier, data.schoolYear))
    TOPIC.write(w, data.topics[id] ?? NOT_STARTED)
  body.attention.write(w, data.attention)
  return frame('E', w.toBytes())
}

/**
 * Reads an export. Throws CodecError for anything that is not a valid export.
 * When the sender used another curriculum (another app version), the header
 * and the activity are still returned, with empty topics and attention.
 */
export function decodeExport(text: string, index: CodecIndex): ExportData {
  const { payload } = unframe(text, 'E')
  const r = new BitReader(payload)
  if (r.read(4) !== EXPORT_VERSION) throw new CodecError('version')
  const header = { v: EXPORT_VERSION, ...HEADER.read(r) } as const
  if (header.curriculum !== index.hash)
    return { ...header, frontier: {}, topics: {}, attention: [] }
  const body = exportBody(index)
  const frontier = body.frontier.read(r)
  const topics: Record<string, ExportTopic> = {}
  for (const id of exportBand(index, frontier, header.schoolYear)) topics[id] = TOPIC.read(r)
  const attention = body.attention.read(r)
  if (r.remaining >= 8) throw new CodecError('format')
  return { ...header, frontier, topics, attention }
}
