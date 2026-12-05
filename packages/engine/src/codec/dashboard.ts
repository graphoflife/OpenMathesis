/**
 * The teacher's dashboard (PLAN.md 10.1) from the scanned export codes. Pure:
 * the teacher's device stores the decoded exports and calls these functions.
 * Spec: docs/specs/export-codec.md, section "Dashboard".
 *
 * Nothing here ranks students against each other: the grid is sorted by who
 * needs the teacher, and every list names topics and skills, not scores.
 *
 * Two different things are kept apart. A topic is *not secure yet* when it is
 * due (it starts in the student's school year or earlier) and its level is
 * below secure: normal while a class works on it. A student *struggles* in a
 * topic when they keep failing at the first try although the feed adapts the
 * difficulty (success bucket 1), or lean on hints and solutions (help bucket
 * 3). The class view and the groups are built from struggling.
 */
import { levelRank } from '../model.ts'
import type { Level } from '../types.ts'
import type { AttentionReason, CodecIndex, ExportData, ExportTopic } from './export.ts'

/** A student on the teacher's device: the decoded exports, oldest first. */
export interface ScannedStudent {
  readonly id: string
  readonly name: string
  readonly exports: readonly ExportData[]
}

const SECURE = levelRank('secure')

const latest = (s: ScannedStudent): ExportData | undefined => s.exports.at(-1)

/** The export was made with the teacher's curriculum (same app version). */
export function isReadable(data: ExportData, index: CodecIndex): boolean {
  return data.curriculum === index.hash
}

/** Bits set in the lowest `days` bits of the activity mask. */
export function activeDayCount(mask: number, days = 7): number {
  let n = 0
  for (let i = 0; i < days; i++) if (mask & (1 << i)) n++
  return n
}

/** Keeps failing at the first try (success bucket 1). */
export const isStruggling = (t: ExportTopic): boolean => t.success === 1
/** Leans on hints and solutions (help bucket 3). */
export const leansOnHelp = (t: ExportTopic): boolean => t.help === 3
const needsWork = (t: ExportTopic): boolean => isStruggling(t) || leansOnHelp(t)

/** Due for the student (it starts in their school year or earlier) and below secure. */
export function notSecureYet(
  index: CodecIndex,
  topic: string,
  t: ExportTopic,
  schoolYear: number,
): boolean {
  const info = index.topics.find((x) => x.id === topic)
  return info !== undefined && info.years[0] <= schoolYear && levelRank(t.level) < SECURE
}

function topicsOf(data: ExportData, index: CodecIndex): [string, ExportTopic][] {
  return isReadable(data, index) ? Object.entries(data.topics) : []
}

// Grid ----------------------------------------------------------------------------------------------

export interface GridRow {
  readonly id: string
  readonly name: string
  /** Empty for a student whose code came from another app version. */
  readonly topics: Readonly<Record<string, ExportTopic>>
  /** How much the student needs the teacher now (sort key, never shown as a number). */
  readonly need: number
  readonly attention: number
  /** Topics the student struggles in or leans on help. */
  readonly struggles: number
  /** No practice in the last seven days before the export. */
  readonly inactive: boolean
  readonly readable: boolean
  readonly day: number
}

export interface ClassGrid {
  /** Topics that appear in at least one export, in curriculum order. */
  readonly topics: readonly string[]
  /** Students, those who need the teacher most first, then by name. */
  readonly rows: readonly GridRow[]
}

export function classGrid(index: CodecIndex, students: readonly ScannedStudent[]): ClassGrid {
  const seen = new Set<string>()
  const rows: GridRow[] = []
  for (const s of students) {
    const data = latest(s)
    if (!data) continue
    const readable = isReadable(data, index)
    const topics = topicsOf(data, index)
    for (const [id] of topics) seen.add(id)
    const struggles = topics.filter(([, t]) => needsWork(t)).length
    const inactive = activeDayCount(data.activeDays) === 0
    const attention = readable ? data.attention.length : 0
    rows.push({
      id: s.id,
      name: s.name,
      topics: Object.fromEntries(topics),
      need: 2 * attention + 2 * struggles + (inactive ? 2 : 0),
      attention,
      struggles,
      inactive,
      readable,
      day: data.day,
    })
  }
  rows.sort((a, b) => b.need - a.need || a.name.localeCompare(b.name))
  return { topics: index.topics.map((t) => t.id).filter((id) => seen.has(id)), rows }
}

// Class view -------------------------------------------------------------------------------------------

export interface TopicNeed {
  readonly topic: string
  /** Students whose export carries the topic. */
  readonly students: number
  /** Students who keep failing at the first try. */
  readonly struggling: readonly string[]
  /** Students who lean on hints and solutions. */
  readonly help: readonly string[]
  /** Students for whom it is due and not secure yet (also those still learning normally). */
  readonly notYet: number
  /** Share of students that struggle or lean on help (0–1), the sort key. */
  readonly share: number
}

export interface MisconceptionCount {
  readonly skill: string
  /** `hash16` of the tag; the app names it with the tags it knows. */
  readonly bug: number
  readonly students: readonly string[]
}

export interface ClassView {
  /** Topics where at least two students (one in a class of one) struggle; largest share first. */
  readonly topics: readonly TopicNeed[]
  readonly misconceptions: readonly MisconceptionCount[]
  /** Skills on several attention lists, with the reasons. */
  readonly skills: readonly {
    readonly skill: string
    readonly students: readonly string[]
    readonly reasons: readonly AttentionReason[]
  }[]
  /** Students whose code is readable (same app version). */
  readonly readable: number
}

export function classView(index: CodecIndex, students: readonly ScannedStudent[]): ClassView {
  const byTopic = new Map<
    string,
    { n: number; struggling: string[]; help: string[]; notYet: number }
  >()
  const bugs = new Map<string, { skill: string; bug: number; students: string[] }>()
  const skills = new Map<string, { students: string[]; reasons: Set<AttentionReason> }>()
  let readable = 0
  for (const s of students) {
    const data = latest(s)
    if (!data || !isReadable(data, index)) continue
    readable++
    for (const [id, t] of Object.entries(data.topics)) {
      const entry = byTopic.get(id) ?? { n: 0, struggling: [], help: [], notYet: 0 }
      entry.n++
      if (isStruggling(t)) entry.struggling.push(s.id)
      if (leansOnHelp(t)) entry.help.push(s.id)
      if (notSecureYet(index, id, t, data.schoolYear)) entry.notYet++
      byTopic.set(id, entry)
    }
    for (const a of data.attention) {
      const sk = skills.get(a.skill) ?? { students: [], reasons: new Set() }
      sk.students.push(s.id)
      sk.reasons.add(a.reason)
      skills.set(a.skill, sk)
      if (a.bug) {
        const key = `${a.skill}|${a.bug}`
        const b = bugs.get(key) ?? { skill: a.skill, bug: a.bug, students: [] }
        b.students.push(s.id)
        bugs.set(key, b)
      }
    }
  }
  const topicOrder = new Map(index.topics.map((t, i) => [t.id, i]))
  const skillOrder = new Map(index.skills.map((id, i) => [id, i]))
  const minimum = Math.min(2, readable)
  const topics = [...byTopic.entries()]
    .map(([topic, e]) => {
      const needing = new Set([...e.struggling, ...e.help]).size
      const need: TopicNeed = {
        topic,
        students: e.n,
        struggling: e.struggling,
        help: e.help,
        notYet: e.notYet,
        share: needing / e.n,
      }
      return { need, needing }
    })
    .filter((t) => t.needing > 0 && t.needing >= minimum)
    .sort(
      (a, b) =>
        b.need.share - a.need.share ||
        b.needing - a.needing ||
        topicOrder.get(a.need.topic)! - topicOrder.get(b.need.topic)!,
    )
    .map((t) => t.need)
  return {
    topics,
    misconceptions: [...bugs.values()].sort(
      (a, b) =>
        b.students.length - a.students.length ||
        skillOrder.get(a.skill)! - skillOrder.get(b.skill)!,
    ),
    skills: [...skills.entries()]
      .filter(([, v]) => v.students.length >= 2)
      .map(([skill, v]) => ({ skill, students: v.students, reasons: [...v.reasons] }))
      .sort(
        (a, b) =>
          b.students.length - a.students.length ||
          skillOrder.get(a.skill)! - skillOrder.get(b.skill)!,
      ),
    readable,
  }
}

// Groups ------------------------------------------------------------------------------------------------

export interface GroupSuggestion {
  /** What the group shares: a skill on their attention lists, or a topic they struggle in. */
  readonly kind: 'skill' | 'topic'
  readonly id: string
  readonly students: readonly string[]
}

/**
 * Students sharing the same gap, for a small group with the teacher: shared
 * attention skills first (more precise), then topics they struggle in. A
 * group has two to `maxSize` students; a larger shared gap is a lesson for the
 * whole class and shows in the class view instead.
 */
export function groupSuggestions(
  index: CodecIndex,
  students: readonly ScannedStudent[],
  maxSize = 6,
): readonly GroupSuggestion[] {
  const view = classView(index, students)
  const groups: GroupSuggestion[] = []
  for (const s of view.skills) {
    if (s.students.length <= maxSize) {
      groups.push({ kind: 'skill', id: s.skill, students: s.students })
    }
  }
  for (const t of view.topics) {
    const members = [...new Set([...t.struggling, ...t.help])]
    if (members.length >= 2 && members.length <= maxSize) {
      groups.push({ kind: 'topic', id: t.topic, students: members })
    }
  }
  return groups
}

// Student sheet -----------------------------------------------------------------------------------------

export interface TopicChange {
  readonly topic: string
  readonly from: Level
  readonly to: Level
}

export interface StudentSheet {
  readonly id: string
  readonly name: string
  readonly latest: ExportData
  readonly readable: boolean
  /** Topics secure or mastered from practice, most advanced first. */
  readonly strengths: readonly string[]
  /** Topics the student struggles in or leans on help, earliest first. */
  readonly struggles: readonly string[]
  /** Due topics below secure where the student is learning normally. */
  readonly notYet: readonly string[]
  readonly attention: ExportData['attention']
  /** Days with practice in the last 7 and 14 days before the export. */
  readonly active7: number
  readonly active14: number
  /** Level changes since the scan before (topics in both exports). */
  readonly changes: readonly TopicChange[]
  /** Number of scans and the day of the first. */
  readonly scans: number
  readonly firstDay: number
}

export function studentSheet(index: CodecIndex, student: ScannedStudent): StudentSheet | undefined {
  const data = latest(student)
  if (!data) return undefined
  const readable = isReadable(data, index)
  const order = new Map(index.topics.map((t, i) => [t.id, i]))
  const entries = topicsOf(data, index)
  const byOrder = (a: string, b: string) => order.get(a)! - order.get(b)!
  const previous = student.exports
    .slice(0, -1)
    .reverse()
    .find((e) => isReadable(e, index) && e.day < data.day)
  const changes: TopicChange[] = []
  if (previous) {
    for (const [id, t] of entries) {
      const before = previous.topics[id]
      if (before && before.level !== t.level) {
        changes.push({ topic: id, from: before.level, to: t.level })
      }
    }
    changes.sort((a, b) => byOrder(a.topic, b.topic))
  }
  return {
    id: student.id,
    name: student.name,
    latest: data,
    readable,
    strengths: entries
      .filter(([, t]) => !t.inferred && levelRank(t.level) >= SECURE)
      .map(([id]) => id)
      .sort((a, b) => byOrder(b, a)),
    struggles: entries
      .filter(([, t]) => needsWork(t))
      .map(([id]) => id)
      .sort(byOrder),
    notYet: entries
      .filter(([id, t]) => !needsWork(t) && notSecureYet(index, id, t, data.schoolYear))
      .map(([id]) => id)
      .sort(byOrder),
    attention: readable ? data.attention : [],
    active7: activeDayCount(data.activeDays, 7),
    active14: activeDayCount(data.activeDays, 14),
    changes,
    scans: student.exports.length,
    firstDay: student.exports[0]!.day,
  }
}

// Report ------------------------------------------------------------------------------------------------

/**
 * The class as CSV (RFC 4180, comma-separated, quoted where needed): one row
 * per student with the level of every topic of the grid. `label` names
 * levels and topics in the teacher's language.
 */
export function classCsv(
  grid: ClassGrid,
  label: {
    readonly topic: (id: string) => string
    readonly level: (level: Level) => string
    readonly header: { readonly name: string; readonly day: string; readonly attention: string }
    readonly day: (day: number) => string
  },
): string {
  const quote = (raw: string) => {
    // A leading = + - @ would start a formula in a spreadsheet: keep it text.
    const s = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }
  const lines = [
    [label.header.name, label.header.day, label.header.attention, ...grid.topics.map(label.topic)],
  ]
  for (const r of grid.rows) {
    lines.push([
      r.name,
      label.day(r.day),
      String(r.attention),
      ...grid.topics.map((t) => (r.topics[t] ? label.level(r.topics[t].level) : '')),
    ])
  }
  return lines.map((l) => l.map(quote).join(',')).join('\r\n') + '\r\n'
}
