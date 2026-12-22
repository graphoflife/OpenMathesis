import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { negotiateLocale } from '@openmathesis/core'
import '@openmathesis/ui/styles.css'
import { AppDatabase } from './data/db.ts'
import { createRecords } from './data/records.ts'
import { StoreProvider } from './data/StoreProvider.tsx'
import { createAppStore, selectLocale } from './data/store.ts'
import { loadCatalog } from './i18n/catalogs.ts'
import { randomId } from './platform/index.ts'
import { watchInstall } from './pwa/install.ts'

// Match the system theme before the stored settings are loaded, to avoid a flash.
document.documentElement.dataset.theme = window.matchMedia('(prefers-color-scheme: dark)').matches
  ? 'dark'
  : 'light'

// Before anything awaits: the browser may offer installing right after load.
watchInstall()

const db = new AppDatabase()
const deps = { db, now: () => Date.now(), newId: randomId }
const store = createAppStore({ ...deps, systemLocale: negotiateLocale(navigator.languages) })
const records = createRecords(deps)
// The texts of the language in use load with the stored settings; the other
// languages only when chosen.
const ready = store
  .getState()
  .load()
  .catch(() => undefined)
  .then(() => loadCatalog(selectLocale(store.getState())))
  .catch(() => undefined)

const root = document.getElementById('root')
if (!root) throw new Error('#root is missing in index.html')

// Imported content packs start before the screens load: the modules that read
// the packs (learning/engine.ts and everything that uses it) see them all. Only
// the count is read first, so without imported packs the screens load at once
// (alongside the settings) instead of after reading whole pack files.
async function loadApp() {
  if ((await db.packs.count().catch(() => 0)) > 0) {
    const [records, { startImportedPacks }] = await Promise.all([
      db.packs.toArray().catch(() => []),
      import('./packs/startup.ts'),
    ])
    await startImportedPacks(records)
  }
  return import('./App.tsx')
}
const [{ App }] = await Promise.all([loadApp(), ready])

createRoot(root).render(
  <StrictMode>
    <StoreProvider store={store} records={records}>
      <App />
    </StoreProvider>
  </StrictMode>,
)
