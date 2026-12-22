import { createContext, useContext, type ReactNode } from 'react'
import { useStore } from 'zustand'
import type { Records } from './records.ts'
import type { AppState, AppStore } from './store.ts'

const StoreContext = createContext<AppStore | null>(null)
const RecordsContext = createContext<Records | null>(null)

export function StoreProvider({
  store,
  records,
  children,
}: {
  store: AppStore
  records: Records
  children: ReactNode
}) {
  return (
    <StoreContext.Provider value={store}>
      <RecordsContext.Provider value={records}>{children}</RecordsContext.Provider>
    </StoreContext.Provider>
  )
}

/** Reads from the app store. Pass a selector that returns a stable value. */
export function useApp<T>(selector: (state: AppState) => T): T {
  const store = useContext(StoreContext)
  if (!store) throw new Error('StoreProvider is missing')
  return useStore(store, selector)
}

/** The store itself, for handlers that need the state as it is now (several taps before a render). */
export function useAppStore(): AppStore {
  const store = useContext(StoreContext)
  if (!store) throw new Error('StoreProvider is missing')
  return store
}

/** What the database keeps besides the state (records.ts); its functions never change. */
export function useRecords(): Records {
  const records = useContext(RecordsContext)
  if (!records) throw new Error('StoreProvider is missing')
  return records
}
