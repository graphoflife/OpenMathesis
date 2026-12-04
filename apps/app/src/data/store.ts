import { createStore, type StoreApi } from 'zustand/vanilla'
import type { Locale, SchoolYear } from '@openmathesis/core'
import type { AppDatabase } from './db.ts'
import {
  DEFAULT_SETTINGS,
  PROFILE_NAME_MAX,
  type DeviceState,
  type Profile,
  type Role,
  type Settings,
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

export type ProfilePatch = Partial<Pick<Profile, 'name' | 'schoolYear' | 'color' | 'locale'>>

export interface AppState {
  status: 'loading' | 'ready'
  device: DeviceState
  /** Profiles in creation order. */
  profiles: Profile[]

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

      async load() {
        const [stored, profiles] = await Promise.all([
          db.device.get('device'),
          db.profiles.orderBy('createdAt').toArray(),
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
        })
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
        set({ profiles: get().profiles.filter((p) => p.id !== id) })
        await db.profiles.delete(id)
        if (get().device.activeProfileId === id) await saveDevice({ activeProfileId: undefined })
      },
    }
  })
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
