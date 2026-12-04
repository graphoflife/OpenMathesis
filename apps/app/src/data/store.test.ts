import 'fake-indexeddb/auto'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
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
})
