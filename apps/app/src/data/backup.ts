/**
 * The backup file (PLAN.md section 5: "a profile backup file"; phase 10). One
 * JSON file with everything a person made on this device: the profiles with
 * their learning state, Rechenblatt sheets and playlists, and on a teacher's
 * device the classes, the read codes and the signing key. Saved where the
 * user chooses and read back on this or another device; nothing is sent.
 *
 * Not in the file: imported packs and themes (large, and imported again from
 * their own files), personal handwriting prototypes and collected handwriting
 * samples (they stay on the device that recorded them).
 *
 * Restoring merges: a profile, sheet, playlist or class with the same id is
 * replaced by the one in the file, everything else on the device stays.
 * Spec: docs/architecture/app.md, "Backup".
 */
import { LOCALES, type Locale } from '@openmathesis/core'
import type { AppDatabase } from './db.ts'
import { DEFAULT_SETTINGS } from './model.ts'
import type {
  ClassRecord,
  ClassStudentRecord,
  DeviceState,
  LearnerRecord,
  PlaylistRecord,
  Profile,
  Role,
  ScanRecord,
  SheetRecord,
} from './model.ts'

export const BACKUP_FORMAT = 'openmathesis-backup'
export const BACKUP_VERSION = 1
/** Larger files are not read (a year of daily practice is well under 1 MB per profile). */
export const BACKUP_MAX_BYTES = 50_000_000

export interface BackupFile {
  readonly format: typeof BACKUP_FORMAT
  readonly version: typeof BACKUP_VERSION
  /** Milliseconds since 1970, from the injected clock. */
  readonly createdAt: number
  readonly device: {
    readonly role?: Role
    readonly locale: Locale
    readonly teacherKey?: DeviceState['teacherKey']
  }
  readonly profiles: readonly Profile[]
  readonly learners: readonly LearnerRecord[]
  readonly sheets: readonly SheetRecord[]
  readonly playlists: readonly PlaylistRecord[]
  readonly classes: readonly ClassRecord[]
  readonly classStudents: readonly ClassStudentRecord[]
  readonly scans: readonly ScanRecord[]
}

/** What the confirmation before a restore shows. */
export interface BackupSummary {
  readonly createdAt: number
  readonly profiles: readonly string[]
  readonly classes: number
  readonly sheets: number
}

/** Everything worth keeping on this device, as one file. */
export async function makeBackup(db: AppDatabase, now: number): Promise<BackupFile> {
  const [device, profiles, learners, sheets, playlists, classes, classStudents, scans] =
    await Promise.all([
      db.device.get('device'),
      db.profiles.orderBy('createdAt').toArray(),
      db.learners.toArray(),
      db.sheets.toArray(),
      db.playlists.toArray(),
      db.classes.toArray(),
      db.classStudents.toArray(),
      db.scans.toArray(),
    ])
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    createdAt: now,
    device: {
      ...(device?.role ? { role: device.role } : {}),
      locale: device?.locale ?? 'de-CH',
      ...(device?.teacherKey ? { teacherKey: device.teacherKey } : {}),
    },
    profiles,
    learners,
    sheets,
    playlists,
    classes,
    classStudents,
    // The auto-increment id is the device's own; a restore numbers them anew.
    scans: scans.map(({ id: _id, ...scan }) => scan),
  }
}

/** A file name such as `openmathesis-backup-2026-12-06.json`, from the local day as ISO date. */
export function backupFileName(isoDay: string): string {
  return `openmathesis-backup-${isoDay}.json`
}

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)
const isRows = (v: unknown, key: string) =>
  Array.isArray(v) && v.every((row) => isObject(row) && typeof row[key] === 'string')

/**
 * Reads a backup file; `undefined` when the text is not one (another file, a
 * newer version, damaged). The rows are checked for their keys only: the file
 * comes from the user's own device.
 */
export function readBackup(text: string): BackupFile | undefined {
  let value: unknown
  try {
    value = JSON.parse(text)
  } catch {
    return undefined
  }
  if (!isObject(value) || value.format !== BACKUP_FORMAT || value.version !== BACKUP_VERSION)
    return undefined
  const device = value.device
  if (typeof value.createdAt !== 'number' || !isObject(device)) return undefined
  if (!LOCALES.includes(device.locale as Locale)) return undefined
  const ok =
    isRows(value.profiles, 'id') &&
    (value.profiles as Record<string, unknown>[]).every(
      (p) => typeof p.name === 'string' && typeof p.createdAt === 'number',
    ) &&
    isRows(value.learners, 'profileId') &&
    isRows(value.sheets, 'id') &&
    isRows(value.playlists, 'id') &&
    isRows(value.classes, 'id') &&
    isRows(value.classStudents, 'key') &&
    isRows(value.scans, 'classId')
  return ok ? (value as unknown as BackupFile) : undefined
}

export function summarizeBackup(file: BackupFile): BackupSummary {
  return {
    createdAt: file.createdAt,
    profiles: file.profiles.map((p) => p.name),
    classes: file.classes.length,
    sheets: file.sheets.length,
  }
}

/**
 * Writes a backup into the database (one transaction: all or nothing). Rows
 * with the same id are replaced; the read codes of a class in the file are
 * replaced by the file's. The device keeps its language and settings; it
 * takes the file's role and signing key only when it has none.
 */
export async function restoreBackup(db: AppDatabase, file: BackupFile): Promise<void> {
  const tables = [
    db.device,
    db.profiles,
    db.learners,
    db.sheets,
    db.playlists,
    db.classes,
    db.classStudents,
    db.scans,
  ]
  await db.transaction('rw', tables, async () => {
    const device = await db.device.get('device')
    if (device) {
      await db.device.put({
        ...device,
        role: device.role ?? file.device.role,
        ...(device.teacherKey || !file.device.teacherKey
          ? {}
          : { teacherKey: file.device.teacherKey }),
      })
    } else {
      const { teacherKey, ...rest } = file.device
      await db.device.put({
        key: 'device',
        ...rest,
        settings: { ...DEFAULT_SETTINGS },
        ...(teacherKey ? { teacherKey } : {}),
      })
    }
    await db.profiles.bulkPut([...file.profiles])
    await db.learners.bulkPut([...file.learners])
    await db.sheets.bulkPut([...file.sheets])
    await db.playlists.bulkPut([...file.playlists])
    await db.classes.bulkPut([...file.classes])
    await db.classStudents.bulkPut([...file.classStudents])
    const classIds = file.classes.map((c) => c.id)
    if (classIds.length) await db.scans.where('classId').anyOf(classIds).delete()
    await db.scans.bulkAdd(file.scans.map(({ id: _id, ...scan }) => scan))
  })
}

const DAY = 24 * 60 * 60 * 1000
/** The first reminder comes two weeks after the first profile; then a month after each backup. */
export const BACKUP_FIRST_AFTER = 14 * DAY
export const BACKUP_EVERY = 30 * DAY
/** "Later" puts the reminder off for a week. */
export const BACKUP_LATER = 7 * DAY

/**
 * Whether the calm backup reminder shows: only on a device with something to
 * lose (`firstDataAt`: when the first learner state or class was made), at
 * most monthly, never while put off.
 */
export function backupReminderDue(
  device: Pick<DeviceState, 'lastBackupAt' | 'backupReminderAfter'>,
  firstDataAt: number | undefined,
  now: number,
): boolean {
  if (firstDataAt === undefined) return false
  if (now < (device.backupReminderAfter ?? 0)) return false
  if (device.lastBackupAt !== undefined) return now >= device.lastBackupAt + BACKUP_EVERY
  return now >= firstDataAt + BACKUP_FIRST_AFTER
}
