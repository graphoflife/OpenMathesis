import Dexie, { type Table } from 'dexie'
import type { DeviceState, Profile } from './model.ts'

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

  constructor(name: string = DATABASE_NAME) {
    super(name)
    this.version(1).stores({
      profiles: 'id, createdAt',
      device: 'key',
    })
  }
}
