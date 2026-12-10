import type { WorldState } from '@openmathesis/world'
import type { Locale, SchoolYear } from '@openmathesis/core'
import type { Ink } from '@openmathesis/ink'
import type { Pattern, Tint } from '@openmathesis/ui'
import type { ExportData, LearnerState, PlaylistEntry, SkipLimit } from '@openmathesis/engine'
import type { AgeGroup, Hand, Personal, PointerKind, Sample } from '@openmathesis/ink'
import type { CollectState } from '@openmathesis/engine'
import type { PackFile } from '@openmathesis/pack-sdk'
import { type ThemePack } from '@openmathesis/pack-sdk/theme'
import type { AvatarSpec } from '@openmathesis/pack-themes-default'

export type Role = 'student' | 'teacher'

/** Appearance and comfort settings. Students have their own; the device has one set for teacher mode. */
export interface Settings {
  theme: 'system' | 'light' | 'dark'
  textSize: 'normal' | 'large' | 'larger'
  /** `auto` uses the school font in school years 1–2. */
  font: 'auto' | 'default' | 'school'
  motion: 'system' | 'full' | 'reduced'
  rewards: 'full' | 'calm' | 'off'
  sound: 'on' | 'off'
  /** How answers are entered: the keypad or a pen (PLAN.md 9). The last choice is kept. */
  input: 'keys' | 'pen'
  /** Terms written by hand (Ink B): a setting until it reaches its target on real samples. */
  inkTerms: 'off' | 'on'
  /** Now and then a problem's answer is picked from four options instead of typed. */
  choice: 'mixed' | 'off'
  /** Page colour (packages/ui backgrounds.css). */
  tint: Tint
  /** Abstract pattern behind the pages, drifting slowly unless motion is reduced. */
  pattern: Pattern | 'none'
  /** Theme (phase 7): `default`, a built-in theme's id or an imported pack's id. */
  themePack: string
  /** The animation for a correct answer (PLAN.md 11). */
  rewardStyle: RewardStyle
  /** A built-in sound set's id, or `theme` for the active theme pack's sounds. */
  soundSet: string
}

export const REWARD_STYLES = ['stars', 'confetti', 'bubbles', 'hearts'] as const
export type RewardStyle = (typeof REWARD_STYLES)[number]

/** Sound is off by default because the app is used in classrooms (PLAN.md 3.2). */
export const DEFAULT_SETTINGS: Readonly<Settings> = {
  theme: 'system',
  textSize: 'normal',
  font: 'auto',
  motion: 'system',
  rewards: 'full',
  sound: 'off',
  input: 'keys',
  inkTerms: 'off',
  choice: 'mixed',
  tint: 'neutral',
  pattern: 'none',
  themePack: 'default',
  rewardStyle: 'stars',
  soundSet: 'chimes',
}

export interface Profile {
  /** 12 hex characters (6 random bytes). Also the id used in exports. */
  id: string
  /** Display name chosen by the student, at most PROFILE_NAME_MAX characters. */
  name: string
  schoolYear: SchoolYear
  locale: Locale
  /** Avatar colour, one of AVATAR_COLORS. */
  color: string
  settings: Settings
  /** The class whose code the student scanned (PLAN.md 10.1); absent until then. */
  classLink?: ClassLink
  /** Skip limit set by the teacher's personal code (PLAN.md 8.4); not shown in the settings. */
  skipLimit?: SkipLimit
  /** The figure from the avatar builder (phase 7); absent until changed, then drawn from the id. */
  avatar?: AvatarSpec
  /** Found stickers and the home board (phase 7). */
  space?: PersonalSpace
  /** The student's place in the world (phase W1, docs/specs/quests.md section 6). */
  world?: WorldState
  createdAt: number
  updatedAt: number
}

/** A sticker on the home board: position of its centre as fractions of the board. */
export interface PlacedSticker {
  /** `<set or pack id>/<sticker id>`. */
  key: string
  x: number
  y: number
  /** Size, 0.6–1.6 times the normal size. */
  scale: number
  /** Turn in degrees, -30 to 30. */
  turn: number
}

/** The student's collection (engine collect.ts) and their board. */
export interface PersonalSpace extends CollectState {
  board: PlacedSticker[]
}

/** An imported theme pack (version 7, phase 7), shared by all profiles of the device. */
export interface ThemeRecord {
  id: string
  pack: ThemePack
  installedAt: number
}

/** An imported content pack (PLAN.md section 13), shared by all profiles of the device. */
export interface PackRecord {
  id: string
  version: string
  file: PackFile
  installedAt: number
}

/** What a student's device keeps from the class code. */
export interface ClassLink {
  /** The class id inside the teacher's codes. */
  classId: number
  label: string
  schoolYear: number
  /** The teacher's public key: later codes of this class must be signed with it. */
  publicKey?: number[]
  /** The teacher's starting point per area, in school years (calibration prior, PLAN.md 8.5). */
  start?: Record<string, number>
  joinedAt: number
}

export const PROFILE_NAME_MAX = 20

/**
 * What the learning engine knows about a student (PLAN.md 8.1), saved after
 * every problem. Losing it is not a disaster: the next session calibrates
 * again (8.5).
 */
export interface LearnerRecord {
  profileId: string
  state: LearnerState
  updatedAt: number
}

/**
 * A student's personal handwriting prototypes (PLAN.md 9, stage 4), version 3.
 * Kept apart from the learner state: never exported.
 */
export interface InkPersonalRecord {
  profileId: string
  personal: Personal
  updatedAt: number
}

/** One collected handwriting sample (gate G2), version 3. Exported only from the collection screen. */
export interface InkSampleRecord {
  id?: number
  sample: Sample
  writer: { years?: AgeGroup; hand?: Hand }
  pointer: PointerKind
  createdAt: number
}

/** One line of a Rechenblatt sheet; `id` keeps keys and animations stable when lines move. */
export interface SheetLine {
  id: string
  text: string
}

/** Owner of the sheets made in teacher mode, which has no profile. */
export const TEACHER_SHEETS = 'teacher'

/** A Rechenblatt sheet (PLAN.md section 12), version 4. Kept per profile, never exported. */
export interface SheetRecord {
  id: string
  /** The profile it belongs to, or TEACHER_SHEETS. */
  profileId: string
  /** Empty until the student names it; lists then show the date. */
  title: string
  lines: SheetLine[]
  /** The handwritten page of the sheet (pen strokes, never read or exported). */
  ink?: Ink
  /** The page the sheet was last used with. */
  page?: 'typed' | 'pen'
  /** The sheet beside the problems in practice: one per profile. */
  scratch?: boolean
  createdAt: number
  updatedAt: number
}

/** The single device record: role, active profile, and settings used outside a student profile. */
export interface DeviceState {
  key: 'device'
  role?: Role
  activeProfileId?: string
  locale: Locale
  settings: Settings
  /** The teacher's signing key (PLAN.md 10.1), made when the first class code is shown. */
  teacherKey?: { publicKey: number[]; privateKey: number[] }
  /** When a backup file was last saved on this device (phase 10). */
  lastBackupAt?: number
  /** "Later" on the backup reminder: not before this time. */
  backupReminderAfter?: number
}

export type AvatarColorName =
  'blue' | 'red' | 'green' | 'orange' | 'purple' | 'teal' | 'pink' | 'gold'

/** Avatar colours, taken from the subject palette (all reach 4.5:1 with white text). */
export const AVATAR_COLORS: readonly { name: AvatarColorName; hex: string }[] = [
  { name: 'blue', hex: '#3e63dd' },
  { name: 'red', hex: '#d13438' },
  { name: 'green', hex: '#218358' },
  { name: 'orange', hex: '#c2510c' },
  { name: 'purple', hex: '#8e4ec6' },
  { name: 'teal', hex: '#0b7d70' },
  { name: 'pink', hex: '#d6336c' },
  { name: 'gold', hex: '#946800' },
]

/** A class on the teacher's device (PLAN.md 10.1), version 5. Never leaves the device. */
export interface ClassRecord {
  id: string
  name: string
  /** The class id inside the class's codes (32 bits, random), made with the first code. */
  code?: number
  /** School year of the class, for the year plan and the class code; 0 for none. */
  schoolYear?: number
  /** The teacher's starting point per area, in school years (class code, PLAN.md 8.5). */
  start?: Record<string, number>
  /** The year plan: exam dates per topic, as edited by the teacher (PLAN.md 8.9). */
  plan?: PlannedExam[]
  createdAt: number
  updatedAt: number
}

/** One exam of the year plan; several topics when the teacher merged dates. */
export interface PlannedExam {
  id: string
  topics: string[]
  /** The skills taught in the class's year; all of the topics' skills when absent. */
  skills?: string[]
  day: number
  /** Sent to the class as a goal (shown as a goal code). */
  sent?: boolean
}

/**
 * A playlist (PLAN.md 8.10), version 6: built by the student, or rebuilt from
 * the teacher's board or code. Kept per profile, never exported.
 */
export interface PlaylistRecord {
  id: string
  profileId: string
  name: string
  entries: PlaylistEntry[]
  /** The teacher's fixed seed: every student gets the same problems. */
  seed?: number
  /** Problems done per entry. */
  done: number[]
  /** Wochenplan: weekdays (1 Monday … 5 Friday) the playlist is planned for. */
  days?: number[]
  createdAt: number
  updatedAt: number
}

/** A student as the teacher's device knows them: from their export codes, version 5. */
export interface ClassStudentRecord {
  /** `<class id>|<profile id>`: the same student may be in two classes of the teacher. */
  key: string
  classId: string
  /** The profile id from the export (12 hex characters, random, no other meaning). */
  studentId: string
  /** The name from the newest export. */
  name: string
  createdAt: number
  updatedAt: number
}

/** One read export code, version 5. The newest SCANS_PER_STUDENT per student are kept. */
export interface ScanRecord {
  id?: number
  classId: string
  studentId: string
  /** The code as read, so it can be read again after an app update. */
  code: string
  data: ExportData
  at: number
}

export const SCANS_PER_STUDENT = 26
