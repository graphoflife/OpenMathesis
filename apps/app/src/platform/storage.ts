/**
 * Platform port for storage durability (PLAN.md section 5, "Platform adapter").
 * The web implementation uses the Storage API. Tauri and Capacitor builds will
 * provide their own implementation; their storage is not evicted.
 */
export interface StoragePort {
  /** `undefined` when the platform cannot tell. */
  isPersisted(): Promise<boolean | undefined>
  /** Asks the browser not to evict our data. Returns the new state. */
  requestPersistence(): Promise<boolean | undefined>
}

export const webStorage: StoragePort = {
  async isPersisted() {
    if (!navigator.storage?.persisted) return undefined
    try {
      return await navigator.storage.persisted()
    } catch {
      return undefined
    }
  },
  async requestPersistence() {
    if (!navigator.storage?.persist) return undefined
    try {
      return await navigator.storage.persist()
    } catch {
      return undefined
    }
  },
}
