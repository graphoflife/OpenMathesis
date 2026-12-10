import { createStore, type StoreApi } from 'zustand/vanilla'
import type { Locale, SchoolYear } from '@openmathesis/core'
import type { ExportData, LearnerState, ScannedStudent } from '@openmathesis/engine'
import type { Personal } from '@openmathesis/ink'
import { BACKUP_LATER, makeBackup, restoreBackup, type BackupFile } from './backup.ts'
import { TABLES, type AppDatabase } from './db.ts'
import {
  DEFAULT_SETTINGS,
  PROFILE_NAME_MAX,
  SCANS_PER_STUDENT,
  type ClassRecord,
  TEACHER_SHEETS,
  type DeviceState,
  type InkSampleRecord,
  type PlaylistRecord,
  type Profile,
  type Role,
  type Settings,
  type SheetRecord,
  type PackRecord,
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
  /** Collected handwriting samples: kept apart from the state, they can be many. */
  addInkSample: (record: InkSampleRecord) => Promise<void>
  inkSamples: () => Promise<InkSampleRecord[]>
  clearInkSamples: () => Promise<void>
  /** Rechenblatt sheets of a profile (or TEACHER_SHEETS), most recently changed first. */
  sheets: (owner: string) => Promise<SheetRecord[]>
  sheet: (id: string) => Promise<SheetRecord | undefined>
  /** Saves a sheet, stamped with the time; a blank sheet (no text, no title) is removed instead. */
  saveSheet: (sheet: SheetRecord) => Promise<void>
  deleteSheet: (id: string) => Promise<void>
  /** The teacher's classes, newest first. */
  classes: () => Promise<ClassRecord[]>
  saveClass: (input: { id?: string; name: string }) => Promise<ClassRecord>
  /** Deletes a class with its students and their codes. */
  deleteClass: (id: string) => Promise<void>
  /** The students of a class with their exports, oldest first. */
  classStudents: (classId: string) => Promise<ScannedStudent[]>
  /**
   * Stores a read export code. `same`: this exact code is already stored (read twice);
   * `new`: a student the class did not have; `updated`: a newer code of a known student.
   */
  addScan: (classId: string, code: string, data: ExportData) => Promise<'new' | 'updated' | 'same'>
  deleteStudent: (classId: string, studentId: string) => Promise<void>
  /** Changes a class's code settings, year plan or school year. */
  updateClass: (id: string, patch: ClassPatch) => Promise<ClassRecord | undefined>
  /** Keeps the teacher's signing key on this device. */
  saveTeacherKey: (key: NonNullable<DeviceState['teacherKey']>) => Promise<void>
  /** A profile's playlists, newest first. */
  playlists: (profileId: string) => Promise<PlaylistRecord[]>
  playlist: (id: string) => Promise<PlaylistRecord | undefined>
  savePlaylist: (playlist: PlaylistRecord) => Promise<void>
  deletePlaylist: (id: string) => Promise<void>
  /** Stores a checked theme pack; a pack with the same id is replaced. */
  installTheme: (pack: ThemeRecord['pack']) => Promise<void>
  removeTheme: (id: string) => Promise<void>
  /** Imported content packs (whole files; read at start, see packs/startup.ts). */
  installedPacks: () => Promise<PackRecord[]>
  /** Stores a checked content pack; a pack with the same id is replaced. Takes effect on the next start. */
  installPack: (file: PackRecord['file']) => Promise<void>
  removePack: (id: string) => Promise<void>
  /** Everything worth keeping as one file (backup.ts); notes the time for the reminder. */
  makeBackup: () => Promise<BackupFile>
  /** Merges a backup file into this device and reloads the state. */
  restoreBackup: (file: BackupFile) => Promise<void>
  /** "Later" on the backup reminder. */
  remindBackupLater: () => Promise<void>
  /** When the first thing worth a backup was made (a learner state or a class); none: undefined. */
  firstDataAt: () => Promise<number | undefined>
}

export type ClassPatch = Partial<Pick<ClassRecord, 'code' | 'schoolYear' | 'start' | 'plan'>>

/** Class names are short labels such as "5b" or "Mathe Gruppe 2". */
export const CLASS_NAME_MAX = 40

export function cleanClassName(name: string): string {
  return Array.from(name.trim().replace(/\s+/g, ' ')).slice(0, CLASS_NAME_MAX).join('')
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

      installedPacks: () => db.packs.toArray(),
      async installPack(file) {
        await db.packs.put({ id: file.id, version: file.version, file, installedAt: now() })
      },
      async removePack(id) {
        await db.packs.delete(id)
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

      async addInkSample(record) {
        await db.inkSamples.add(record)
      },

      async inkSamples() {
        return db.inkSamples.orderBy('createdAt').toArray()
      },

      async clearInkSamples() {
        await db.inkSamples.clear()
      },

      async sheets(owner) {
        const list = await db.sheets.where('profileId').equals(owner).toArray()
        return list.sort((a, b) => b.updatedAt - a.updatedAt)
      },

      async sheet(id) {
        return db.sheets.get(id)
      },

      async saveSheet(sheet) {
        if (isBlankSheet(sheet)) await db.sheets.delete(sheet.id)
        else await db.sheets.put({ ...sheet, updatedAt: now() })
      },

      async deleteSheet(id) {
        await db.sheets.delete(id)
      },

      async classes() {
        const list = await db.classes.toArray()
        return list.sort((a, b) => b.createdAt - a.createdAt)
      },

      async updateClass(id, patch) {
        const existing = await db.classes.get(id)
        if (!existing) return undefined
        const record: ClassRecord = { ...existing, ...patch, updatedAt: now() }
        await db.classes.put(record)
        return record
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

      async playlists(profileId) {
        const list = await db.playlists.where('profileId').equals(profileId).toArray()
        return list.sort((a, b) => b.createdAt - a.createdAt)
      },

      async playlist(id) {
        return db.playlists.get(id)
      },

      async savePlaylist(playlist) {
        await db.playlists.put({ ...playlist, updatedAt: now() })
      },

      async deletePlaylist(id) {
        await db.playlists.delete(id)
      },

      async saveClass({ id, name }) {
        const time = now()
        const existing = id ? await db.classes.get(id) : undefined
        const record: ClassRecord = existing
          ? { ...existing, name: cleanClassName(name), updatedAt: time }
          : { id: id ?? newId(), name: cleanClassName(name), createdAt: time, updatedAt: time }
        await db.classes.put(record)
        return record
      },

      async deleteClass(id) {
        await db.transaction('rw', [db.classes, db.classStudents, db.scans], async () => {
          await db.scans.where('classId').equals(id).delete()
          await db.classStudents.where('classId').equals(id).delete()
          await db.classes.delete(id)
        })
      },

      async classStudents(classId) {
        const [students, scans] = await Promise.all([
          db.classStudents.where('classId').equals(classId).toArray(),
          db.scans.where('classId').equals(classId).toArray(),
        ])
        return students
          .map((s) => ({
            id: s.studentId,
            name: s.name,
            exports: scans
              .filter((x) => x.studentId === s.studentId)
              .sort((a, b) => a.data.day - b.data.day || a.at - b.at)
              .map((x) => x.data),
          }))
          .filter((s) => s.exports.length > 0)
          .sort((a, b) => a.name.localeCompare(b.name))
      },

      async addScan(classId, code, data) {
        return db.transaction('rw', [db.classStudents, db.scans], async () => {
          const key = `${classId}|${data.id}`
          const scans = await db.scans
            .where('[classId+studentId]')
            .equals([classId, data.id])
            .toArray()
          if (scans.some((x) => x.code === code)) return 'same' as const
          const time = now()
          const existing = await db.classStudents.get(key)
          await db.classStudents.put({
            key,
            classId,
            studentId: data.id,
            name: data.name,
            createdAt: existing?.createdAt ?? time,
            updatedAt: time,
          })
          // One code per day: a newer code of the same day replaces the earlier one.
          const sameDay = scans.filter((x) => x.data.day === data.day).map((x) => x.id!)
          await db.scans.bulkDelete(sameDay)
          await db.scans.add({ classId, studentId: data.id, code, data, at: time })
          const kept = scans
            .filter((x) => x.data.day !== data.day)
            .sort((a, b) => b.data.day - a.data.day)
            .slice(SCANS_PER_STUDENT - 1)
          await db.scans.bulkDelete(kept.map((x) => x.id!))
          return existing ? ('updated' as const) : ('new' as const)
        })
      },

      async deleteStudent(classId, studentId) {
        await db.transaction('rw', [db.classStudents, db.scans], async () => {
          await db.scans.where('[classId+studentId]').equals([classId, studentId]).delete()
          await db.classStudents.delete(`${classId}|${studentId}`)
        })
      },
    }
  })
}

/** A sheet with no text and no name is not kept: opening a new sheet and leaving it leaves nothing. */
export function isBlankSheet(sheet: Pick<SheetRecord, 'title' | 'lines' | 'ink'>): boolean {
  return (
    sheet.title.trim() === '' &&
    sheet.lines.every((line) => line.text.trim() === '') &&
    !sheet.ink?.length
  )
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
