import { useSyncExternalStore } from 'react'
import { NO_PERSONAL, remember, type Personal } from '@openmathesis/ink'
import type { PenOptions } from '@openmathesis/widgets'
import { useApp } from '../data/StoreProvider.tsx'
import { selectActiveProfile, selectSettings } from '../data/store.ts'

// In teacher mode, corrections teach a prototype set in memory only.
let teacherPersonal: Personal = NO_PERSONAL
const listeners = new Set<() => void>()
function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

/**
 * Pen options for the answer input (PLAN.md 9): the remembered input mode,
 * whether terms may be written (Ink B setting), and the student's personal
 * prototypes, which a correction extends. Prototypes are stored apart from
 * the learner state and never exported.
 */
export function usePen(): PenOptions {
  const settings = useApp(selectSettings)
  const updateSettings = useApp((s) => s.updateSettings)
  const profile = useApp(selectActiveProfile)
  const stored = useApp((s) => (profile ? s.inkPersonal[profile.id] : undefined))
  const save = useApp((s) => s.saveInkPersonal)
  const teacher = useSyncExternalStore(subscribe, () => teacherPersonal)
  const personal = profile ? (stored ?? NO_PERSONAL) : teacher
  return {
    mode: settings.input,
    onMode: (mode) => void updateSettings({ input: mode }),
    personal,
    onCorrect: (shape, embedding) => {
      const next = remember(personal, shape, embedding)
      if (profile) void save(profile.id, next)
      else {
        teacherPersonal = next
        for (const listener of listeners) listener()
      }
    },
    terms: settings.inkTerms === 'on',
  }
}
