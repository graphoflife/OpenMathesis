/**
 * Loading data into a screen (PLAN.md 18 E): one hook instead of a hand-written effect with a
 * `live` flag in every screen. `useLiveQuery` follows the database: when a write touches what the
 * query read, it loads again (Dexie's `liveQuery`), so a list saved in one place is current in
 * every other, and screens need no `reload` or optimistic copies. `useQuery` loads once per key
 * (a record a running session or an editor works on, or something outside the database).
 *
 * Both return undefined while loading; a value that may itself be undefined is wrapped by the caller.
 */
import { liveQuery } from 'dexie'
import { useEffect, useState } from 'react'

type Subscribe<T> = (set: (value: T) => void) => () => void

function useSubscribed<T>(key: string, subscribe: Subscribe<T>): T | undefined {
  const [state, setState] = useState<{ key: string; value: T }>()
  useEffect(
    () => subscribe((value) => setState({ key, value })),
    // The key names everything the query depends on; the function is new on every render.
    [key],
  )
  return state?.key === key ? state.value : undefined
}

/** The value of `load` for `key`, loaded once per key. */
export function useQuery<T>(key: string, load: () => Promise<T>): T | undefined {
  return useSubscribed<T>(key, (set) => {
    let live = true
    void load().then((value) => {
      if (live) set(value)
    })
    return () => {
      live = false
    }
  })
}

/** The value of `query` for `key`, loaded again whenever the tables it read change. */
export function useLiveQuery<T>(key: string, query: () => Promise<T>): T | undefined {
  return useSubscribed<T>(key, (set) => {
    const subscription = liveQuery(query).subscribe({ next: set })
    return () => subscription.unsubscribe()
  })
}
