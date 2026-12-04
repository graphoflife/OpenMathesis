import 'fake-indexeddb/auto'
import Dexie from 'dexie'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import type { LearnerState } from '@openmathesis/engine'
import { AppDatabase } from './db.ts'
import { DEFAULT_SETTINGS } from './model.ts'
import {
  createAppStore,
  selectActiveProfile,
  selectLocale,
  selectSettings,
  type AppStore,
} from './store.ts'

let db: AppDatabase
let counter = 0

function makeStore(): AppStore {
  return createAppStore({
    db,
    systemLocale: 'fr-CH',
    now: () => 1_000 + counter,
    newId: () => `id${String(++counter).padStart(10, '0')}`,
  })
}

beforeEach(() => {
  counter = 0
  db = new AppDatabase(`test-${Math.random()}`)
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
    await store
      .getState()
      .addInkSample({ sample, writer: { hand: 'left' }, pointer: 'pen', createdAt: 2 })
    await store.getState().addInkSample({ sample, writer: {}, pointer: 'pen', createdAt: 1 })
    expect((await store.getState().inkSamples()).map((r) => r.createdAt)).toEqual([1, 2])
    await store.getState().clearInkSamples()
    expect(await store.getState().inkSamples()).toEqual([])
  })
})

describe('database versions', () => {
  it('upgrades a version-1 database to version 3 and keeps its rows', async () => {
    const name = `upgrade-${Math.random()}`
    const v1 = new Dexie(name)
    v1.version(1).stores({ profiles: 'id, createdAt', device: 'key' })
    await v1.open()
    await v1.table('profiles').add({ id: 'p1', name: 'Mia', createdAt: 1 })
    await v1.table('device').put({ key: 'device', role: 'student' })
    v1.close()

    const v2 = new AppDatabase(name)
    await v2.open()
    expect(v2.verno).toBe(3)
    expect(await v2.profiles.get('p1')).toMatchObject({ name: 'Mia' })
    expect(await v2.device.get('device')).toMatchObject({ role: 'student' })
    expect(await v2.learners.count()).toBe(0)
    expect(await v2.inkPersonal.count()).toBe(0)
    expect(await v2.inkSamples.count()).toBe(0)
    v2.close()
    await v2.delete()
  })
})
