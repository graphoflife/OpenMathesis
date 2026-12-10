import 'fake-indexeddb/auto'
import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { AppDatabase } from './db.ts'
import { createAppStore } from './store.ts'
import { useLiveQuery, useQuery } from './useQuery.ts'

const opened: AppDatabase[] = []
afterEach(async () => {
  for (const db of opened.splice(0)) {
    db.close()
    await db.delete()
  }
})

function makeStore() {
  const db = new AppDatabase(`query-${Math.random()}`)
  opened.push(db)
  let n = 0
  return createAppStore({ db, systemLocale: 'de-CH', now: () => 1_000, newId: () => `id${++n}` })
}

const sheet = (id: string, profileId: string) => ({
  id,
  profileId,
  title: id,
  lines: [],
  createdAt: 1,
  updatedAt: 1,
})

describe('loading data into a screen (phase 18 E)', () => {
  it('follows the database: a write through the store shows without a reload', async () => {
    const store = makeStore()
    await store.getState().load()
    const { result } = renderHook(() =>
      useLiveQuery('sheets:p1', () => store.getState().sheets('p1')),
    )
    await waitFor(() => expect(result.current).toEqual([]))
    await act(() => store.getState().saveSheet(sheet('s1', 'p1')))
    await waitFor(() => expect(result.current?.map((s) => s.id)).toEqual(['s1']))
  })

  it('loads once per key, and nothing of an old key shows under a new one', async () => {
    const { result, rerender } = renderHook(
      ({ key }) => useQuery(key, () => Promise.resolve(key)),
      {
        initialProps: { key: 'a' },
      },
    )
    await waitFor(() => expect(result.current).toBe('a'))
    rerender({ key: 'b' })
    expect(result.current).toBeUndefined()
    await waitFor(() => expect(result.current).toBe('b'))
  })
})
