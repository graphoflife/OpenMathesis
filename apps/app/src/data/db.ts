import Dexie, { type Table } from 'dexie'
import type {
  DeviceState,
  InkPersonalRecord,
  InkSampleRecord,
  LearnerRecord,
  Profile,
  SheetRecord,
} from './model.ts'

export const DATABASE_NAME = 'openmathesis'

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
  declare device: Table<DeviceState, string>
  /** The learning engine's state per student profile (version 2, phase 2). */
  declare learners: Table<LearnerRecord, string>
  /** Personal handwriting prototypes per student profile (version 3, phase 3). */
  declare inkPersonal: Table<InkPersonalRecord, string>
  /** Collected handwriting samples (version 3, phase 3). */
  declare inkSamples: Table<InkSampleRecord, number>
  /** Rechenblatt sheets per profile (version 4, phase 4). */
  declare sheets: Table<SheetRecord, string>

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
  }
}
