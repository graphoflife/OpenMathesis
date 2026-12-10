import Dexie, { type Table } from 'dexie'
import type {
  ClassRecord,
  ClassStudentRecord,
  DeviceState,
  InkPersonalRecord,
  InkSampleRecord,
  LearnerRecord,
  PlaylistRecord,
  Profile,
  ScanRecord,
  SheetRecord,
  PackRecord,
  ThemeRecord,
} from './model.ts'

export const DATABASE_NAME = 'openmathesis'

/** The database's tables by name. */
export type TableName =
  | 'profiles'
  | 'packs'
  | 'device'
  | 'learners'
  | 'inkPersonal'
  | 'inkSamples'
  | 'sheets'
  | 'classes'
  | 'classStudents'
  | 'scans'
  | 'playlists'
  | 'themes'

/**
 * What each table holds (PLAN.md 18 E), so that deleting a profile and the backup cannot forget a
 * table (store.test.ts checks the list against the database and the backup):
 * - `owner`: `key` rows are keyed by the profile id, `index` rows carry a `profileId`; both go
 *   with the profile.
 * - `backup`: copied into the backup file. Handwriting stays on the device (PLAN.md 6), imported
 *   packs and themes are installed again from their files.
 */
export const TABLES: Readonly<
  Record<TableName, { readonly owner?: 'key' | 'index'; readonly backup: boolean }>
> = {
  profiles: { owner: 'key', backup: true },
  learners: { owner: 'key', backup: true },
  inkPersonal: { owner: 'key', backup: false },
  sheets: { owner: 'index', backup: true },
  playlists: { owner: 'index', backup: true },
  device: { backup: true },
  classes: { backup: true },
  classStudents: { backup: true },
  scans: { backup: true },
  inkSamples: { backup: false },
  packs: { backup: false },
  themes: { backup: false },
}

/**
 * The local database (IndexedDB via Dexie). Everything the app stores lives here.
 *
 * Schema changes: never edit a released version. Add `this.version(n + 1)` with
 * the new `stores()` and an `.upgrade()` that migrates existing rows, and add a
 * test in db.test.ts that opens the old version, writes rows and upgrades.
 * See docs/architecture/app.md.
 */
export class AppDatabase extends Dexie {
  declare profiles: Table<Profile, string>
  /** Imported content packs (version 8, phase 8). */
  declare packs: Table<PackRecord, string>
  declare device: Table<DeviceState, string>
  /** The learning engine's state per student profile (version 2, phase 2). */
  declare learners: Table<LearnerRecord, string>
  /** Personal handwriting prototypes per student profile (version 3, phase 3). */
  declare inkPersonal: Table<InkPersonalRecord, string>
  /** Collected handwriting samples (version 3, phase 3). */
  declare inkSamples: Table<InkSampleRecord, number>
  /** Rechenblatt sheets per profile (version 4, phase 4). */
  declare sheets: Table<SheetRecord, string>
  /** The teacher's classes, students and read export codes (version 5, phase 5). */
  declare classes: Table<ClassRecord, string>
  declare classStudents: Table<ClassStudentRecord, string>
  declare scans: Table<ScanRecord, number>
  /** Playlists per profile (version 6, phase 5). */
  declare playlists: Table<PlaylistRecord, string>
  /** Imported theme packs (version 7, phase 7). */
  declare themes: Table<ThemeRecord, string>

  constructor(name: string = DATABASE_NAME) {
    super(name)
    this.version(1).stores({
      profiles: 'id, createdAt',
      device: 'key',
    })
    // Version 2 adds a table; existing rows need no change.
    this.version(2).stores({
      profiles: 'id, createdAt',
      device: 'key',
      learners: 'profileId',
    })
    // Version 3 adds two tables; existing rows need no change.
    this.version(3).stores({
      profiles: 'id, createdAt',
      device: 'key',
      learners: 'profileId',
      inkPersonal: 'profileId',
      inkSamples: '++id, createdAt',
    })
    // Version 4 adds the Rechenblatt sheets; existing rows need no change.
    this.version(4).stores({
      profiles: 'id, createdAt',
      device: 'key',
      learners: 'profileId',
      inkPersonal: 'profileId',
      inkSamples: '++id, createdAt',
      sheets: 'id, profileId',
    })
    // Version 5 adds the teacher's classes; existing rows need no change.
    this.version(5).stores({
      profiles: 'id, createdAt',
      device: 'key',
      learners: 'profileId',
      inkPersonal: 'profileId',
      inkSamples: '++id, createdAt',
      sheets: 'id, profileId',
      classes: 'id',
      classStudents: 'key, classId',
      scans: '++id, classId, [classId+studentId]',
    })
    // Version 6 adds the playlists; existing rows need no change.
    this.version(6).stores({
      profiles: 'id, createdAt',
      device: 'key',
      learners: 'profileId',
      inkPersonal: 'profileId',
      inkSamples: '++id, createdAt',
      sheets: 'id, profileId',
      classes: 'id',
      classStudents: 'key, classId',
      scans: '++id, classId, [classId+studentId]',
      playlists: 'id, profileId',
    })
    // Version 7 adds the imported theme packs; existing rows need no change.
    this.version(7).stores({
      profiles: 'id, createdAt',
      device: 'key',
      learners: 'profileId',
      inkPersonal: 'profileId',
      inkSamples: '++id, createdAt',
      sheets: 'id, profileId',
      classes: 'id',
      classStudents: 'key, classId',
      scans: '++id, classId, [classId+studentId]',
      playlists: 'id, profileId',
      themes: 'id',
    })
    // Version 8 adds the imported content packs (phase 8); existing rows need no change.
    this.version(8).stores({
      profiles: 'id, createdAt',
      device: 'key',
      learners: 'profileId',
      inkPersonal: 'profileId',
      inkSamples: '++id, createdAt',
      sheets: 'id, profileId',
      classes: 'id',
      classStudents: 'key, classId',
      scans: '++id, classId, [classId+studentId]',
      playlists: 'id, profileId',
      themes: 'id',
      packs: 'id',
    })
  }
}
