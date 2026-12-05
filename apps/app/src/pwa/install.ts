/**
 * Installing the web app (phase 10). Chromium browsers fire
 * `beforeinstallprompt`; the event is kept so a button in the settings can
 * show the browser's own install dialog later. Safari on iPad and iPhone has
 * no such event: there the settings explain "Teilen → Zum Home-Bildschirm".
 * Started from `main.tsx` before the screens load, so an early event is kept.
 */
import { useSyncExternalStore } from 'react'

/** The part of the (non-standard) BeforeInstallPromptEvent that is used. */
interface InstallPromptEvent extends Event {
  prompt: () => Promise<unknown>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export type InstallState = 'installed' | 'prompt' | 'ios' | 'manual'

let deferred: InstallPromptEvent | undefined
let installedNow = false
const listeners = new Set<() => void>()
const notify = () => {
  for (const listener of listeners) listener()
}

export function watchInstall(): void {
  window.addEventListener('beforeinstallprompt', (event) => {
    // Keep the browser's own mini bar away; the settings offer the button.
    event.preventDefault()
    deferred = event as InstallPromptEvent
    notify()
  })
  window.addEventListener('appinstalled', () => {
    deferred = undefined
    installedNow = true
    notify()
  })
}

function isStandalone(): boolean {
  return (
    installedNow ||
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as { standalone?: boolean }).standalone === true
  )
}

/** iPhone, iPod, or an iPad (which reports itself as a Mac with touch). */
function isAppleMobile(): boolean {
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1)
  )
}

export function installState(): InstallState {
  if (isStandalone()) return 'installed'
  if (deferred) return 'prompt'
  if (isAppleMobile()) return 'ios'
  return 'manual'
}

/** Shows the browser's install dialog; resolves to whether the user accepted. */
export async function promptInstall(): Promise<boolean> {
  const event = deferred
  if (!event) return false
  deferred = undefined
  await event.prompt()
  const { outcome } = await event.userChoice
  if (outcome === 'accepted') installedNow = true
  notify()
  return outcome === 'accepted'
}

export function useInstallState(): InstallState {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    installState,
    () => 'manual' as const,
  )
}
