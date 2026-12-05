import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { negotiateLocale } from '@openmathesis/core'
import '@openmathesis/ui/styles.css'
import { AppDatabase } from './data/db.ts'
import { StoreProvider } from './data/StoreProvider.tsx'
import { createAppStore } from './data/store.ts'
import { randomId } from './platform/index.ts'
import { watchInstall } from './pwa/install.ts'

// Match the system theme before the stored settings are loaded, to avoid a flash.
document.documentElement.dataset.theme = window.matchMedia('(prefers-color-scheme: dark)').matches
  ? 'dark'
  : 'light'

// Before anything awaits: the browser may offer installing right after load.
watchInstall()

const db = new AppDatabase()
const store = createAppStore({
  db,
  systemLocale: negotiateLocale(navigator.languages),
  now: () => Date.now(),
  newId: randomId,
})
void store.getState().load()

const root = document.getElementById('root')
if (!root) throw new Error('#root is missing in index.html')

// Imported content packs start before the screens load: the modules that read
// the packs (learning/engine.ts and everything that uses it) see them all.
const records = await db.packs.toArray().catch(() => [])
if (records.length) {
  const { startImportedPacks } = await import('./packs/startup.ts')
  await startImportedPacks(records)
}
const { App } = await import('./App.tsx')

createRoot(root).render(
  <StrictMode>
    <StoreProvider store={store}>
      <App />
    </StoreProvider>
  </StrictMode>,
)
