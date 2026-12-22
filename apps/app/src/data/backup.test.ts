import 'fake-indexeddb/auto'
import { afterEach, describe, expect, it } from 'vitest'
import type { ExportData, LearnerState } from '@openmathesis/engine'
import {
  BACKUP_EVERY,
  BACKUP_FIRST_AFTER,
  backupFileName,
  backupReminderDue,
  readBackup,
  summarizeBackup,
} from './backup.ts'
import { AppDatabase } from './db.ts'
import { createRecords, type Records } from './records.ts'
import { createAppStore, type AppStore } from './store.ts'

const opened: AppDatabase[] = []
let counter = 0
let clock = 1_000

function makeStore(): { db: AppDatabase; store: AppStore; records: Records } {
  const db = new AppDatabase(`backup-${Math.random()}`)
  opened.push(db)
  const now = () => clock
  const newId = () => `id${String(++counter).padStart(10, '0')}`
  const store = createAppStore({ db, systemLocale: 'de-CH', now, newId })
  return { db, store, records: createRecords({ db, now, newId }) }
}

afterEach(async () => {
  for (const db of opened.splice(0)) {
    db.close()
    await db.delete()
  }
})

const exportOf = (id: string, name: string): ExportData => ({
  v: 2,
  id,
  name,
  day: 100,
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

async function deviceWithData() {
  const { db, store, records } = makeStore()
  const s = store.getState()
  await s.load()
  const mia = await s.createProfile({
    name: 'Mia',
    schoolYear: 3,
    color: '#3e63dd',
    locale: 'de-CH',
  })
  await s.setRole('teacher')
  await s.saveTeacherKey({ publicKey: [1, 2], privateKey: [3, 4] })
  await s.saveLearner(mia.id, { v: 1, marker: 'mia' } as unknown as LearnerState)
  await records.sheets.save({
    id: 'sheet1',
    profileId: mia.id,
    title: 'Brüche',
    lines: [{ id: 'l1', text: '1/2 + 1/3' }],
    createdAt: clock,
    updatedAt: clock,
  })
  const cls = await records.classes.save({ name: '5b' })
  await records.classes.addScan(cls.id, 'OM1:E1', exportOf('aaaaaaaaaaaa', 'Ben'))
  return { db, store, mia, cls }
}

describe('backup file', () => {
  it('carries profiles, learning state, sheets, classes and codes to another device', async () => {
    const source = await deviceWithData()
    clock = 5_000
    const file = await source.store.getState().makeBackup()
    expect(source.store.getState().device.lastBackupAt).toBe(5_000)
    const text = JSON.stringify(file)

    const target = makeStore()
    await target.store.getState().load()
    const read = readBackup(text)
    expect(read).toBeDefined()
    expect(summarizeBackup(read!)).toEqual({
      createdAt: 5_000,
      profiles: ['Mia'],
      classes: 1,
      sheets: 1,
    })
    await target.store.getState().restoreBackup(read!)
    // Twice: the same file again changes nothing (no doubled codes).
    await target.store.getState().restoreBackup(read!)

    const t = target.store.getState()
    expect(t.profiles.map((p) => p.name)).toEqual(['Mia'])
    expect(t.learners[source.mia.id]).toEqual({ v: 1, marker: 'mia' })
    expect((await target.records.sheets.of(source.mia.id)).map((s) => s.title)).toEqual(['Brüche'])
    expect((await target.records.classes.all()).map((c) => c.name)).toEqual(['5b'])
    const students = await target.records.classes.students(source.cls.id)
    expect(students.map((s) => [s.name, s.exports.length])).toEqual([['Ben', 1]])
    expect(t.device.role).toBe('teacher')
    expect(t.device.teacherKey).toEqual({ publicKey: [1, 2], privateKey: [3, 4] })
  })

  it("keeps each card's state with its generator and day (phase 18 C)", async () => {
    const { store } = makeStore()
    const s = store.getState()
    await s.load()
    const mia = await s.createProfile({
      name: 'Mia',
      schoolYear: 3,
      color: '#3e63dd',
      locale: 'de-CH',
    })
    const facts = {
      'nl.body.words|rood': {
        card: { due: 9, stability: 3.2, difficulty: 5.1, reps: 2, lapses: 0, state: 2 },
        last: 4_000,
        known: 3_000,
        gen: 'nl.body.words.translate',
        day: 101,
      },
    }
    await s.saveLearner(mia.id, { v: 1, facts } as unknown as LearnerState)
    const text = JSON.stringify(await s.makeBackup())

    const target = makeStore()
    await target.store.getState().load()
    await target.store.getState().restoreBackup(readBackup(text)!)
    expect(target.store.getState().learners[mia.id]?.facts).toEqual(facts)
  })

  it('keeps what the device has and replaces only what the file has', async () => {
    const source = await deviceWithData()
    const file = await source.store.getState().makeBackup()
    const target = makeStore()
    const s = target.store.getState()
    await s.load()
    await s.setRole('student')
    const lea = await s.createProfile({
      name: 'Lea',
      schoolYear: 6,
      color: '#e5484d',
      locale: 'fr-CH',
    })
    await s.restoreBackup(file)
    const t = target.store.getState()
    expect(t.profiles.map((p) => p.name).sort()).toEqual(['Lea', 'Mia'])
    expect(t.profiles.find((p) => p.id === lea.id)?.locale).toBe('fr-CH')
    // The device's own role stays.
    expect(t.device.role).toBe('student')
  })

  it('reads only its own format', () => {
    expect(readBackup('not json')).toBeUndefined()
    expect(readBackup('{"format":"openmathesis-backup","version":2}')).toBeUndefined()
    expect(readBackup('OM1:E1ABC')).toBeUndefined()
    expect(
      readBackup(
        JSON.stringify({
          format: 'openmathesis-backup',
          version: 1,
          createdAt: 1,
          device: { locale: 'de-CH' },
          profiles: [{ id: 1 }],
          learners: [],
          sheets: [],
          playlists: [],
          classes: [],
          classStudents: [],
          scans: [],
        }),
      ),
    ).toBeUndefined()
  })

  it('is named by the date', () => {
    expect(backupFileName('2026-12-06')).toBe('openmathesis-backup-2026-12-06.json')
  })
})

describe('backup reminder', () => {
  const start = 1_000_000
  it('waits for data, then two weeks, then a month after each backup', () => {
    expect(backupReminderDue({}, undefined, start + BACKUP_FIRST_AFTER * 9)).toBe(false)
    expect(backupReminderDue({}, start, start + BACKUP_FIRST_AFTER - 1)).toBe(false)
    expect(backupReminderDue({}, start, start + BACKUP_FIRST_AFTER)).toBe(true)
    const saved = { lastBackupAt: start + BACKUP_FIRST_AFTER }
    expect(backupReminderDue(saved, start, saved.lastBackupAt + BACKUP_EVERY - 1)).toBe(false)
    expect(backupReminderDue(saved, start, saved.lastBackupAt + BACKUP_EVERY)).toBe(true)
  })

  it('stays away while put off', () => {
    const now = start + BACKUP_FIRST_AFTER * 3
    expect(backupReminderDue({ backupReminderAfter: now + 1 }, start, now)).toBe(false)
    expect(backupReminderDue({ backupReminderAfter: now }, start, now)).toBe(true)
  })
})
