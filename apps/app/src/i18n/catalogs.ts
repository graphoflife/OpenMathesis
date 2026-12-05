import type { Locale } from '@openmathesis/core'
import type en from './messages/en.json'

/** English is the reference catalog: its keys define the message keys. */
export type MessageKey = keyof typeof en

export type Catalog = Readonly<Record<MessageKey, string>>

/**
 * UI message catalogs in ICU MessageFormat syntax, one chunk per language:
 * the shell loads only the language in use (main.tsx), another one when the
 * language changes. A missing key in any language is a type error here and a
 * test failure in catalogs.test.ts.
 */
const LOADERS: Readonly<Record<Locale, () => Promise<{ default: Catalog }>>> = {
  'de-CH': () => import('./messages/de-CH.json'),
  'fr-CH': () => import('./messages/fr-CH.json'),
  'it-CH': () => import('./messages/it-CH.json'),
  en: () => import('./messages/en.json'),
  rm: () => import('./messages/rm.json'),
}

const loaded = new Map<Locale, Catalog>()
const pending = new Map<Locale, Promise<Catalog>>()
const listeners = new Set<() => void>()

/** The catalog of a language, if it has been loaded. */
export function catalogFor(locale: Locale): Catalog | undefined {
  return loaded.get(locale)
}

/** Some loaded catalog: shown while another language loads. */
export function anyCatalogLocale(): Locale | undefined {
  return loaded.keys().next().value
}

export function loadCatalog(locale: Locale): Promise<Catalog> {
  const ready = loaded.get(locale)
  if (ready) return Promise.resolve(ready)
  let promise = pending.get(locale)
  if (!promise) {
    promise = LOADERS[locale]().then(({ default: catalog }) => {
      loaded.set(locale, catalog)
      pending.delete(locale)
      for (const listener of listeners) listener()
      return catalog
    })
    pending.set(locale, promise)
  }
  return promise
}

export function subscribeCatalogs(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
