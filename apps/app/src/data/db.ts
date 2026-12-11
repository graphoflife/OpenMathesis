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

/**
 * What each table holds (PLAN.md 18 E), so that deleting a profile and the backup cannot forget a
 * table (store.test.ts checks the list against the database and the backup):
 * - `owner`: `key` rows are keyed by the profile id, `index` rows carry a `profileId`; both go
 *   with the profile.
 * - `backup`: copied into the backup file. Handwriting stays on the device (PLAN.md 6), imported
 *   packs and themes are installed again from their files.
 */
interface TableInfo {
  readonly owner?: 'key' | 'index'
  readonly backup: boolean
}

const TABLE_INFO = {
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
} satisfies Readonly<Record<string, TableInfo>>

/** The database's tables by name. */
export type TableName = keyof typeof TABLE_INFO
export const TABLES: Readonly<Record<TableName, TableInfo>> = TABLE_INFO

/** One version's `stores()`: only the tables it adds or changes (Dexie keeps the others). */
type Stores = Partial<Record<TableName, string | null>>

/**
 * The local database (IndexedDB via Dexie). Everything the app stores lives here.
 *
 * Schema changes: never edit a released version. Add `this.version(n + 1)` with
 * `stores()` for the tables it adds or changes (null deletes one) and an
 * `.upgrade()` that migrates existing rows, add the table to `TABLES`, and add
 * a test in store.test.ts that opens the old version, writes rows and upgrades.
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
    } satisfies Stores)
    // From version 2 on, each version lists only the tables it adds or changes: Dexie (3 and
    // later) carries the tables of the earlier versions forward. Existing rows need no change.
    this.version(2).stores({ learners: 'profileId' } satisfies Stores)
    this.version(3).stores({
      inkPersonal: 'profileId',
      inkSamples: '++id, createdAt',
    } satisfies Stores)
    // The Rechenblatt sheets.
    this.version(4).stores({ sheets: 'id, profileId' } satisfies Stores)
    // The teacher's classes.
    this.version(5).stores({
      classes: 'id',
      classStudents: 'key, classId',
      scans: '++id, classId, [classId+studentId]',
    } satisfies Stores)
    this.version(6).stores({ playlists: 'id, profileId' } satisfies Stores)
    // Imported theme packs.
    this.version(7).stores({ themes: 'id' } satisfies Stores)
    // Imported content packs (phase 8).
    this.version(8).stores({ packs: 'id' } satisfies Stores)
  }
}
