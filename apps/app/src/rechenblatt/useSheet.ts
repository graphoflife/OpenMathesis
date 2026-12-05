/**
 * A Rechenblatt sheet from the database: changed on screen at once and saved
 * shortly after, and at the latest when the screen goes away or the page is
 * hidden. A sheet that is still blank is never stored (store.saveSheet).
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Locale } from '@openmathesis/core'
import type { SheetLine, SheetRecord } from '../data/model.ts'
import { useApp } from '../data/StoreProvider.tsx'
import { selectSheetOwner } from '../data/store.ts'
import type { Translate } from '../i18n/translator.ts'
import { formatDay } from '../learning/dates.ts'
import { localDay } from '../learning/engine.ts'
import { randomId } from '../platform/index.ts'

/** Typing pauses this long before the sheet is written. */
const SAVE_DELAY_MS = 300

export function newLine(text = ''): SheetLine {
  return { id: randomId(), text }
}

export function newSheet(owner: string, id: string, scratch = false): SheetRecord {
  const time = Date.now()
  return {
    id,
    profileId: owner,
    title: '',
    lines: [newLine()],
    ...(scratch ? { scratch: true } : {}),
    createdAt: time,
    updatedAt: time,
  }
}

/** The id of the sheet beside the problems in practice: one per profile. */
export const scratchId = (owner: string): string => `scratch-${owner}`

/** The name of a sheet: its title, or "Beim Üben" for the practice sheet, or its date. */
export function sheetTitle(sheet: SheetRecord, t: Translate, locale: Locale): string {
  if (sheet.title.trim()) return sheet.title.trim()
  if (sheet.scratch) return t('rechenblatt.scratch')
  return t('rechenblatt.dated', { date: formatDay(localDay(sheet.createdAt), locale) })
}

export type SheetStatus = 'loading' | 'ready' | 'foreign'

export interface SheetHandle {
  /** `foreign`: the id belongs to a sheet of another profile. */
  readonly status: SheetStatus
  readonly sheet: SheetRecord | undefined
  /** Changes the sheet on screen now and saves it after a short pause. */
  readonly change: (update: (sheet: SheetRecord) => SheetRecord) => void
  /** False while a change waits to be written. */
  readonly saved: boolean
}

interface Loaded {
  readonly id: string
  readonly status: SheetStatus
  readonly sheet?: SheetRecord
}

/** The sheet with this id, or a new blank one with this id. */
export function useSheet(id: string, scratch = false): SheetHandle {
  const owner = useApp(selectSheetOwner)
  const load = useApp((s) => s.sheet)
  const save = useApp((s) => s.saveSheet)
  const [loaded, setLoaded] = useState<Loaded>({ id, status: 'loading' })
  const [saved, setSaved] = useState(true)
  const current = useRef<SheetRecord | undefined>(undefined)
  const pending = useRef<SheetRecord | undefined>(undefined)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const flush = useCallback(() => {
    clearTimeout(timer.current)
    const sheet = pending.current
    if (!sheet) return
    pending.current = undefined
    void save(sheet).then(() => {
      if (!pending.current) setSaved(true)
    })
  }, [save])

  useEffect(() => {
    let alive = true
    if (owner) {
      void load(id).then((found) => {
        if (!alive) return
        if (found && found.profileId !== owner) {
          setLoaded({ id, status: 'foreign' })
          return
        }
        const sheet = found ?? newSheet(owner, id, scratch)
        current.current = sheet
        setLoaded({ id, status: 'ready', sheet })
      })
    }
    return () => {
      alive = false
      flush()
    }
  }, [id, owner, scratch, load, flush])

  // Leaving the page (closing the tab, switching apps) writes what is pending.
  useEffect(() => {
    const hide = () => {
      if (document.visibilityState === 'hidden') flush()
    }
    window.addEventListener('pagehide', flush)
    document.addEventListener('visibilitychange', hide)
    return () => {
      window.removeEventListener('pagehide', flush)
      document.removeEventListener('visibilitychange', hide)
    }
  }, [flush])

  const change = useCallback(
    (update: (sheet: SheetRecord) => SheetRecord) => {
      const sheet = current.current
      if (!sheet) return
      const next = update(sheet)
      current.current = next
      pending.current = next
      setLoaded((l) => (l.id === next.id ? { ...l, sheet: next } : l))
      setSaved(false)
      clearTimeout(timer.current)
      timer.current = setTimeout(flush, SAVE_DELAY_MS)
    },
    [flush],
  )

  const fresh = loaded.id === id
  return {
    status: fresh ? loaded.status : 'loading',
    sheet: fresh ? loaded.sheet : undefined,
    change,
    saved,
  }
}
