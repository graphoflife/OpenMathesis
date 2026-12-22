import 'fake-indexeddb/auto'
import Dexie from 'dexie'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import type { ExportData, LearnerState } from '@openmathesis/engine'
import { BUILTIN_THEMES } from '@openmathesis/pack-themes-default'
import { makeBackup } from './backup.ts'
import { AppDatabase, TABLES } from './db.ts'
import { DEFAULT_SETTINGS, SCANS_PER_STUDENT, TEACHER_SHEETS, type SheetRecord } from './model.ts'
import { createRecords, isBlankSheet, type Records } from './records.ts'
import {
  createAppStore,
  selectActiveProfile,
  selectLocale,
  selectSettings,
  selectSheetOwner,
  type AppStore,
} from './store.ts'

let db: AppDatabase
let records: Records
let counter = 0

const now = () => 1_000 + counter
const newId = () => `id${String(++counter).padStart(10, '0')}`

function makeStore(): AppStore {
  return createAppStore({ db, systemLocale: 'fr-CH', now, newId })
}

beforeEach(() => {
  counter = 0
  db = new AppDatabase(`test-${Math.random()}`)
  records = createRecords({ db, now, newId })
})

afterEach(async () => {
  db.close()
  await db.delete()
})

const mia = { name: '  Mia  ', schoolYear: 3, color: '#3e63dd', locale: 'de-CH' } as const

describe('app store', () => {
  it('starts with the system locale and no role on an empty device', async () => {
    const store = makeStore()
    await store.getState().load()
    const state = store.getState()
    expect(state.status).toBe('ready')
    expect(state.device.role).toBeUndefined()
    expect(selectLocale(state)).toBe('fr-CH')
    expect(selectSettings(state)).toEqual(DEFAULT_SETTINGS)
  })

  it('creates a profile, makes it active and keeps it after a restart', async () => {
    const store = makeStore()
    await store.getState().load()
    const profile = await store.getState().createProfile(mia)
    expect(profile.name).toBe('Mia')
    expect(selectActiveProfile(store.getState())?.id).toBe(profile.id)
    expect(selectLocale(store.getState())).toBe('de-CH')

    const restarted = makeStore()
    await restarted.getState().load()
    expect(restarted.getState().device.role).toBe('student')
    expect(selectActiveProfile(restarted.getState())?.name).toBe('Mia')
  })

  it('keeps settings per profile and separate from the device', async () => {
    const store = makeStore()
    await store.getState().load()
    await store.getState().createProfile(mia)
    await store.getState().updateSettings({ theme: 'dark' })
    expect(selectSettings(store.getState()).theme).toBe('dark')

    await store.getState().selectProfile(undefined)
    expect(selectSettings(store.getState()).theme).toBe('system')

    await store.getState().createProfile({ ...mia, name: 'Luca' })
    expect(selectSettings(store.getState()).theme).toBe('system')
  })

  it('in teacher mode, settings and language belong to the device', async () => {
    const store = makeStore()
    await store.getState().load()
    await store.getState().createProfile(mia)
    await store.getState().setRole('teacher')
    expect(selectActiveProfile(store.getState())).toBeUndefined()
    await store.getState().updateSettings({ textSize: 'large' })
    await store.getState().setLocale('it-CH')
    expect(store.getState().device.settings.textSize).toBe('large')
    expect(selectLocale(store.getState())).toBe('it-CH')
    expect(store.getState().profiles[0]?.settings.textSize).toBe('normal')
  })

  it('ignores an empty name and trims long names', async () => {
    const store = makeStore()
    await store.getState().load()
    const p = await store.getState().createProfile(mia)
    await store.getState().updateProfile(p.id, { name: '   ' })
    expect(store.getState().profiles[0]?.name).toBe('Mia')
    await store.getState().updateProfile(p.id, { name: 'Maximiliane-Alexandra Sophie' })
    expect(store.getState().profiles[0]?.name).toHaveLength(20)
  })

  it('deleting the active profile returns to the picker', async () => {
    const store = makeStore()
    await store.getState().load()
    const p = await store.getState().createProfile(mia)
    await store.getState().deleteProfile(p.id)
    expect(store.getState().profiles).toHaveLength(0)
    expect(store.getState().device.activeProfileId).toBeUndefined()
    expect(await db.profiles.count()).toBe(0)
  })

  it('saves the learner state per profile, reloads it and deletes it with the profile', async () => {
    const store = makeStore()
    await store.getState().load()
    const p = await store.getState().createProfile(mia)
    const state = { v: 1, marker: 'test' } as unknown as LearnerState
    await store.getState().saveLearner(p.id, state)
    const again = makeStore()
    await again.getState().load()
    expect(again.getState().learners[p.id]).toEqual(state)
    await again.getState().deleteProfile(p.id)
    expect(again.getState().learners[p.id]).toBeUndefined()
    expect(await db.learners.count()).toBe(0)
  })

  it('keeps personal handwriting per profile and deletes it with the profile', async () => {
    const store = makeStore()
    await store.getState().load()
    const p = await store.getState().createProfile(mia)
    const personal = { prototypes: [{ shape: '7' as const, v: [1, 0] }] }
    await store.getState().saveInkPersonal(p.id, personal)
    const again = makeStore()
    await again.getState().load()
    expect(again.getState().inkPersonal[p.id]).toEqual(personal)
    await again.getState().deleteProfile(p.id)
    expect(await db.inkPersonal.count()).toBe(0)
  })

  it('stores, lists and clears collected samples', async () => {
    const store = makeStore()
    await store.getState().load()
    const sample = {
      prompt: { kind: 'symbol' as const, shape: '1' as const },
      ink: [[[0, 0, 0, 0.5] as const]],
      guides: { top: 10, baseline: 50 },
      box: { width: 100, height: 60 },
    }
    await records.inkSamples.add({ sample, writer: { hand: 'left' }, pointer: 'pen', createdAt: 2 })
    await records.inkSamples.add({ sample, writer: {}, pointer: 'pen', createdAt: 1 })
    expect((await records.inkSamples.all()).map((r) => r.createdAt)).toEqual([1, 2])
    await records.inkSamples.clear()
    expect(await records.inkSamples.all()).toEqual([])
  })

  const sheetOf = (id: string, profileId: string, text: string): SheetRecord => ({
    id,
    profileId,
    title: '',
    lines: [{ id: `${id}-1`, text }],
    createdAt: 1,
    updatedAt: 1,
  })

  it('keeps Rechenblatt sheets per profile, newest first, and drops blank ones', async () => {
    const store = makeStore()
    await store.getState().load()
    const p = await store.getState().createProfile(mia)
    expect(selectSheetOwner(store.getState())).toBe(p.id)
    await records.sheets.save(sheetOf('s1', p.id, '3/4 + 1/6'))
    counter++
    await records.sheets.save(sheetOf('s2', p.id, '2x + 3 = 11'))
    await records.sheets.save(sheetOf('s3', 'someone-else', '1 + 1'))
    expect((await records.sheets.of(p.id)).map((s) => s.id)).toEqual(['s2', 's1'])

    // Emptied: removed instead of kept as a blank sheet.
    await records.sheets.save(sheetOf('s1', p.id, '  '))
    expect(await records.sheets.get('s1')).toBeUndefined()
    expect(isBlankSheet({ title: 'Brüche', lines: [] })).toBe(false)
    expect(isBlankSheet({ title: '', lines: [], ink: [[[1, 2, 0, 0.5]]] })).toBe(false)

    await records.sheets.delete('s2')
    expect(await records.sheets.of(p.id)).toEqual([])
  })

  it('deletes a profile’s sheets with it; a teacher has the device’s sheets', async () => {
    const store = makeStore()
    await store.getState().load()
    const p = await store.getState().createProfile(mia)
    await records.sheets.save(sheetOf('s1', p.id, '1 + 1'))
    await records.sheets.save(sheetOf('t1', TEACHER_SHEETS, '2 + 2'))
    await store.getState().deleteProfile(p.id)
    expect(await db.sheets.count()).toBe(1)
    await store.getState().setRole('teacher')
    expect(selectSheetOwner(store.getState())).toBe(TEACHER_SHEETS)
  })
})

const exportOf = (id: string, name: string, day: number): ExportData => ({
  v: 2,
  id,
  name,
  day,
  schoolYear: 5,
  challenge: 'balanced',
  locale: 'de-CH',
  activeDays: 1,
  minutes7: 10,
  items7: 20,
  rates: { hint: 0, solution: 0, guess: 0, skip: 0 },
  curriculum: 1,
  frontier: {},
  topics: {},
  attention: [],
})

describe('theme packs', () => {
  it('installs, replaces and removes imported themes, kept after a restart', async () => {
    const store = makeStore()
    await store.getState().load()
    const pack = { ...BUILTIN_THEMES[0]!, id: 'tennis' }
    await store.getState().installTheme(pack)
    await store.getState().installTheme({ ...pack, version: '1.1.0' })
    const restarted = makeStore()
    await restarted.getState().load()
    expect(restarted.getState().themes.map((t) => [t.id, t.pack.version])).toEqual([
      ['tennis', '1.1.0'],
    ])
    await restarted.getState().removeTheme('tennis')
    expect(await db.themes.count()).toBe(0)
  })
})

describe('teacher classes', () => {
  it('keeps classes, students and their codes, and ignores a code read twice', async () => {
    const cls = await records.classes.save({ name: '  5b  ' })
    expect(cls.name).toBe('5b')
    expect(
      await records.classes.addScan(cls.id, 'OM1:E1', exportOf('aaaaaaaaaaaa', 'Mia', 100)),
    ).toBe('new')
    expect(
      await records.classes.addScan(cls.id, 'OM1:E1', exportOf('aaaaaaaaaaaa', 'Mia', 100)),
    ).toBe('same')
    expect(
      await records.classes.addScan(cls.id, 'OM1:E2', exportOf('aaaaaaaaaaaa', 'Mia R.', 107)),
    ).toBe('updated')
    // A second code on the same day replaces the first of that day.
    expect(
      await records.classes.addScan(cls.id, 'OM1:E3', exportOf('aaaaaaaaaaaa', 'Mia R.', 107)),
    ).toBe('updated')
    await records.classes.addScan(cls.id, 'OM1:E4', exportOf('bbbbbbbbbbbb', 'Ben', 107))
    const students = await records.classes.students(cls.id)
    expect(students.map((x) => [x.name, x.exports.map((e) => e.day)])).toEqual([
      ['Ben', [107]],
      ['Mia R.', [100, 107]],
    ])
    const renamed = await records.classes.save({ id: cls.id, name: '6b' })
    expect(renamed.createdAt).toBe(cls.createdAt)
    expect((await records.classes.all()).map((c) => c.name)).toEqual(['6b'])
  })

  it('keeps at most the newest codes per student', async () => {
    const cls = await records.classes.save({ name: '5b' })
    for (let d = 0; d < SCANS_PER_STUDENT + 4; d++) {
      await records.classes.addScan(cls.id, `OM1:E${d}`, exportOf('aaaaaaaaaaaa', 'Mia', 100 + d))
    }
    const [mia] = await records.classes.students(cls.id)
    expect(mia!.exports).toHaveLength(SCANS_PER_STUDENT)
    expect(mia!.exports[0]!.day).toBe(104)
  })

  it('deletes a student, and a class with everything in it', async () => {
    const a = await records.classes.save({ name: '5a' })
    const b = await records.classes.save({ name: '5b' })
    await records.classes.addScan(a.id, 'OM1:E1', exportOf('aaaaaaaaaaaa', 'Mia', 100))
    await records.classes.addScan(a.id, 'OM1:E2', exportOf('bbbbbbbbbbbb', 'Ben', 100))
    await records.classes.addScan(b.id, 'OM1:E1', exportOf('aaaaaaaaaaaa', 'Mia', 100))
    await records.classes.deleteStudent(a.id, 'aaaaaaaaaaaa')
    expect((await records.classes.students(a.id)).map((x) => x.name)).toEqual(['Ben'])
    expect((await records.classes.students(b.id)).map((x) => x.name)).toEqual(['Mia'])
    await records.classes.delete(a.id)
    expect(await db.scans.where('classId').equals(a.id).count()).toBe(0)
    expect(await db.classStudents.count()).toBe(1)
    expect((await records.classes.all()).map((c) => c.name)).toEqual(['5b'])
  })
})

describe('database versions', () => {
  it('upgrades a version-1 database to version 8 and keeps its rows', async () => {
    const name = `upgrade-${Math.random()}`
    const v1 = new Dexie(name)
    v1.version(1).stores({ profiles: 'id, createdAt', device: 'key' })
    await v1.open()
    await v1.table('profiles').add({ id: 'p1', name: 'Mia', createdAt: 1 })
    await v1.table('device').put({ key: 'device', role: 'student' })
    v1.close()

    const v2 = new AppDatabase(name)
    await v2.open()
    expect(v2.verno).toBe(8)
    expect(await v2.profiles.get('p1')).toMatchObject({ name: 'Mia' })
    expect(await v2.device.get('device')).toMatchObject({ role: 'student' })
    expect(await v2.learners.count()).toBe(0)
    expect(await v2.inkPersonal.count()).toBe(0)
    expect(await v2.inkSamples.count()).toBe(0)
    expect(await v2.sheets.count()).toBe(0)
    expect(await v2.classes.count()).toBe(0)
    expect(await v2.scans.count()).toBe(0)
    expect(await v2.themes.count()).toBe(0)
    v2.close()
    await v2.delete()
  })

  it('upgrades a version-3 database to version 8 and keeps its rows', async () => {
    const name = `upgrade3-${Math.random()}`
    const v3 = new Dexie(name)
    v3.version(3).stores({
      profiles: 'id, createdAt',
      device: 'key',
      learners: 'profileId',
      inkPersonal: 'profileId',
      inkSamples: '++id, createdAt',
    })
    await v3.open()
    await v3.table('profiles').add({ id: 'p1', name: 'Mia', createdAt: 1 })
    await v3.table('learners').put({ profileId: 'p1', state: { v: 1 }, updatedAt: 1 })
    await v3.table('inkSamples').add({ createdAt: 5 })
    v3.close()

    const v4 = new AppDatabase(name)
    await v4.open()
    expect(v4.verno).toBe(8)
    expect(await v4.learners.get('p1')).toMatchObject({ state: { v: 1 } })
    expect(await v4.inkSamples.count()).toBe(1)
    await v4.sheets.put({
      id: 's1',
      profileId: 'p1',
      title: '',
      lines: [{ id: 'l1', text: '1 + 1' }],
      createdAt: 1,
      updatedAt: 1,
    })
    expect(await v4.sheets.where('profileId').equals('p1').count()).toBe(1)
    v4.close()
    await v4.delete()
  })

  it('has every table with its indexes, though later versions list only what they add', async () => {
    const full: Record<string, string> = {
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
    }
    // A version-1 database upgraded in one go, and a new one: the same schema in IndexedDB.
    const name = `schema-${Math.random()}`
    const v1 = new Dexie(name)
    v1.version(1).stores({ profiles: 'id, createdAt', device: 'key' })
    await v1.open()
    v1.close()
    for (const db of [new AppDatabase(name), new AppDatabase(`fresh-${Math.random()}`)]) {
      await db.open()
      const raw = await new Promise<IDBDatabase>((resolve, reject) => {
        const request = indexedDB.open(db.name)
        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error ?? new Error('open failed'))
      })
      expect([...raw.objectStoreNames].sort()).toEqual(Object.keys(full).sort())
      const tx = raw.transaction([...raw.objectStoreNames])
      for (const [table, spec] of Object.entries(full)) {
        const store = tx.objectStore(table)
        const [primary, ...indexes] = spec.split(', ')
        expect(store.keyPath).toBe(primary!.replace('++', ''))
        expect(store.autoIncrement).toBe(primary!.startsWith('++'))
        expect([...store.indexNames].sort()).toEqual(indexes.sort())
      }
      raw.close()
      db.close()
      await db.delete()
    }
  })
})

describe('the table registry (phase 18 E)', () => {
  it('lists every table of the database, and the backup copies those it marks', async () => {
    const db = new AppDatabase(`tables-${Math.random()}`)
    await db.open()
    expect(Object.keys(TABLES).sort()).toEqual(db.tables.map((t) => t.name).sort())
    const file = await makeBackup(db, 1)
    const inFile = Object.keys(file).filter((k) => !['format', 'version', 'createdAt'].includes(k))
    const marked = Object.entries(TABLES)
      .filter(([, t]) => t.backup)
      .map(([name]) => name)
    expect(inFile.sort()).toEqual(marked.sort())
    db.close()
    await db.delete()
  })
})
