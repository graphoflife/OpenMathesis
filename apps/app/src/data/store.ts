import { createStore, type StoreApi } from 'zustand/vanilla'
import type { Locale, SchoolYear } from '@openmathesis/core'
import type { LearnerState } from '@openmathesis/engine'
import type { Personal } from '@openmathesis/ink'
import { BACKUP_LATER, makeBackup, restoreBackup, type BackupFile } from './backup.ts'
import { TABLES, type AppDatabase } from './db.ts'
import {
  DEFAULT_SETTINGS,
  PROFILE_NAME_MAX,
  TEACHER_SHEETS,
  type DeviceState,
  type Profile,
  type Role,
  type Settings,
  type ThemeRecord,
} from './model.ts'

export interface StoreDeps {
  db: AppDatabase
  /** Locale guessed from the system, used on first start. */
  systemLocale: Locale
  now: () => number
  newId: () => string
}

export interface NewProfileInput {
  name: string
  schoolYear: SchoolYear
  color: string
  locale: Locale
}

export type ProfilePatch = Partial<
  Pick<
    Profile,
    | 'name'
    | 'schoolYear'
    | 'color'
    | 'locale'
    | 'classLink'
    | 'skipLimit'
    | 'avatar'
    | 'space'
    | 'world'
  >
>

export interface AppState {
  status: 'loading' | 'ready'
  device: DeviceState
  /** Profiles in creation order. */
  profiles: Profile[]
  /** The learning engine's state per profile id; absent until the first session. */
  learners: Record<string, LearnerState>
  /** Personal handwriting prototypes per profile id (never exported). */
  inkPersonal: Record<string, Personal>
  /** Imported theme packs, oldest first (the built-in ones are not stored). */
  themes: ThemeRecord[]

  load: () => Promise<void>
  setDeviceLocale: (locale: Locale) => Promise<void>
  /** `undefined` returns the device to the first-start screens. */
  setRole: (role: Role | undefined) => Promise<void>
  createProfile: (input: NewProfileInput) => Promise<Profile>
  /** Makes a profile active; `undefined` returns to the profile picker. */
  selectProfile: (id: string | undefined) => Promise<void>
  updateProfile: (id: string, patch: ProfilePatch) => Promise<void>
  /** Changes the settings in effect: the active profile's in student mode, otherwise the device's. */
  updateSettings: (patch: Partial<Settings>) => Promise<void>
  /** Changes the language in effect (and the device language, so pickers follow). */
  setLocale: (locale: Locale) => Promise<void>
  deleteProfile: (id: string) => Promise<void>
  /** Saves a profile's learner state (after every problem). */
  saveLearner: (profileId: string, state: LearnerState) => Promise<void>
  saveInkPersonal: (profileId: string, personal: Personal) => Promise<void>
  /** Keeps the teacher's signing key on this device. */
  saveTeacherKey: (key: NonNullable<DeviceState['teacherKey']>) => Promise<void>
  /** Stores a checked theme pack; a pack with the same id is replaced. */
  installTheme: (pack: ThemeRecord['pack']) => Promise<void>
  removeTheme: (id: string) => Promise<void>
  /** Everything worth keeping as one file (backup.ts); notes the time for the reminder. */
  makeBackup: () => Promise<BackupFile>
  /** Merges a backup file into this device and reloads the state. */
  restoreBackup: (file: BackupFile) => Promise<void>
  /** "Later" on the backup reminder. */
  remindBackupLater: () => Promise<void>
  /** When the first thing worth a backup was made (a learner state or a class); none: undefined. */
  firstDataAt: () => Promise<number | undefined>
}

export type AppStore = StoreApi<AppState>

export function cleanProfileName(name: string): string {
  return Array.from(name.trim().replace(/\s+/g, ' ')).slice(0, PROFILE_NAME_MAX).join('')
}

export function createAppStore({ db, systemLocale, now, newId }: StoreDeps): AppStore {
  return createStore<AppState>()((set, get) => {
    const saveDevice = async (patch: Partial<DeviceState>) => {
      const device = { ...get().device, ...patch }
      set({ device })
      await db.device.put(device)
    }

    const saveProfile = async (id: string, change: (p: Profile) => Profile) => {
      const current = get().profiles.find((p) => p.id === id)
      if (!current) return
      const updated = { ...change(current), updatedAt: now() }
      set({ profiles: get().profiles.map((p) => (p.id === id ? updated : p)) })
      await db.profiles.put(updated)
    }

    return {
      status: 'loading',
      device: { key: 'device', locale: systemLocale, settings: { ...DEFAULT_SETTINGS } },
      profiles: [],
      learners: {},
      inkPersonal: {},
      themes: [],

      async load() {
        const [stored, profiles, learners, personal, themes] = await Promise.all([
          db.device.get('device'),
          db.profiles.orderBy('createdAt').toArray(),
          db.learners.toArray(),
          db.inkPersonal.toArray(),
          db.themes.toArray(),
        ])
        const device: DeviceState = stored
          ? { ...stored, settings: { ...DEFAULT_SETTINGS, ...stored.settings } }
          : get().device
        const activeExists = profiles.some((p) => p.id === device.activeProfileId)
        set({
          status: 'ready',
          profiles: profiles.map((p) => ({
            ...p,
            settings: { ...DEFAULT_SETTINGS, ...p.settings },
          })),
          device: activeExists ? device : { ...device, activeProfileId: undefined },
          learners: Object.fromEntries(learners.map((r) => [r.profileId, r.state])),
          inkPersonal: Object.fromEntries(personal.map((r) => [r.profileId, r.personal])),
          themes: themes.sort((a, b) => a.installedAt - b.installedAt),
        })
      },

      async installTheme(pack) {
        const record: ThemeRecord = { id: pack.id, pack, installedAt: now() }
        set({ themes: [...get().themes.filter((t) => t.id !== pack.id), record] })
        await db.themes.put(record)
      },

      async removeTheme(id) {
        set({ themes: get().themes.filter((t) => t.id !== id) })
        await db.themes.delete(id)
      },

      async setDeviceLocale(locale) {
        await saveDevice({ locale })
      },

      async setRole(role) {
        await saveDevice({ role })
      },

      async createProfile(input) {
        const time = now()
        const profile: Profile = {
          id: newId(),
          name: cleanProfileName(input.name),
          schoolYear: input.schoolYear,
          locale: input.locale,
          color: input.color,
          settings: { ...DEFAULT_SETTINGS },
          createdAt: time,
          updatedAt: time,
        }
        set({ profiles: [...get().profiles, profile] })
        await db.profiles.add(profile)
        await saveDevice({ activeProfileId: profile.id, role: 'student' })
        return profile
      },

      async selectProfile(id) {
        await saveDevice({ activeProfileId: id })
      },

      async updateProfile(id, patch) {
        const clean =
          patch.name === undefined ? patch : { ...patch, name: cleanProfileName(patch.name) }
        if (clean.name === '') return
        await saveProfile(id, (p) => ({ ...p, ...clean }))
      },

      async updateSettings(patch) {
        const active = selectActiveProfile(get())
        if (active) {
          await saveProfile(active.id, (p) => ({ ...p, settings: { ...p.settings, ...patch } }))
        } else {
          await saveDevice({ settings: { ...get().device.settings, ...patch } })
        }
      },

      async setLocale(locale) {
        const active = selectActiveProfile(get())
        if (active) await saveProfile(active.id, (p) => ({ ...p, locale }))
        await saveDevice({ locale })
      },

      async deleteProfile(id) {
        const { [id]: _gone, ...learners } = get().learners
        const { [id]: _ink, ...inkPersonal } = get().inkPersonal
        set({ profiles: get().profiles.filter((p) => p.id !== id), learners, inkPersonal })
        // Every table that belongs to a profile (TABLES), so none keeps its data.
        const owned = Object.entries(TABLES).flatMap(([name, t]) =>
          t.owner ? [{ table: db.table(name), owner: t.owner }] : [],
        )
        await db.transaction(
          'rw',
          owned.map((o) => o.table),
          async () => {
            for (const { table, owner } of owned) {
              if (owner === 'key') await table.delete(id)
              else await table.where('profileId').equals(id).delete()
            }
          },
        )
        if (get().device.activeProfileId === id) await saveDevice({ activeProfileId: undefined })
      },

      async saveLearner(profileId, state) {
        set({ learners: { ...get().learners, [profileId]: state } })
        await db.learners.put({ profileId, state, updatedAt: now() })
      },

      async saveInkPersonal(profileId, personal) {
        set({ inkPersonal: { ...get().inkPersonal, [profileId]: personal } })
        await db.inkPersonal.put({ profileId, personal, updatedAt: now() })
      },

      async saveTeacherKey(teacherKey) {
        await saveDevice({ teacherKey })
      },

      async makeBackup() {
        const time = now()
        const file = await makeBackup(db, time)
        await saveDevice({ lastBackupAt: time })
        return file
      },
      async restoreBackup(file) {
        await restoreBackup(db, file)
        await get().load()
      },
      async remindBackupLater() {
        await saveDevice({ backupReminderAfter: now() + BACKUP_LATER })
      },
      async firstDataAt() {
        const [learners, classes] = await Promise.all([db.learners.toArray(), db.classes.toArray()])
        const times = [
          ...learners.map((l) => {
            const owner = get().profiles.find((p) => p.id === l.profileId)
            return owner?.createdAt ?? l.updatedAt
          }),
          ...classes.map((c) => c.createdAt),
        ]
        return times.length ? Math.min(...times) : undefined
      },
    }
  })
}

/** Whose Rechenblatt sheets are shown: the active profile's, or the teacher's on this device. */
export function selectSheetOwner(state: Pick<AppState, 'device' | 'profiles'>): string | undefined {
  if (state.device.role === 'teacher') return TEACHER_SHEETS
  return selectActiveProfile(state)?.id
}

/** The active student profile, if the device is in student mode and one is chosen. */
export function selectActiveProfile(
  state: Pick<AppState, 'device' | 'profiles'>,
): Profile | undefined {
  if (state.device.role !== 'student') return undefined
  return state.profiles.find((p) => p.id === state.device.activeProfileId)
}

export function selectLocale(state: Pick<AppState, 'device' | 'profiles'>): Locale {
  return selectActiveProfile(state)?.locale ?? state.device.locale
}

export function selectSettings(state: Pick<AppState, 'device' | 'profiles'>): Settings {
  return selectActiveProfile(state)?.settings ?? state.device.settings
}
