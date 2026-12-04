import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { negotiateLocale } from '@openmathesis/core'
import '@openmathesis/ui/styles.css'
import { App } from './App.tsx'
import { AppDatabase } from './data/db.ts'
import { StoreProvider } from './data/StoreProvider.tsx'
import { createAppStore } from './data/store.ts'
import { randomId } from './platform/index.ts'

// Match the system theme before the stored settings are loaded, to avoid a flash.
document.documentElement.dataset.theme = window.matchMedia('(prefers-color-scheme: dark)').matches
  ? 'dark'
  : 'light'

const store = createAppStore({
  db: new AppDatabase(),
  systemLocale: negotiateLocale(navigator.languages),
  now: () => Date.now(),
  newId: randomId,
})
void store.getState().load()

const root = document.getElementById('root')
if (!root) throw new Error('#root is missing in index.html')

createRoot(root).render(
  <StrictMode>
    <StoreProvider store={store}>
      <App />
    </StoreProvider>
  </StrictMode>,
)
