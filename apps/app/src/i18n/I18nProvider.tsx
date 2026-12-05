import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import type { Locale } from '@openmathesis/core'
import { anyCatalogLocale, catalogFor, loadCatalog, subscribeCatalogs } from './catalogs.ts'
import { createTranslator, type Translate } from './translator.ts'

interface I18nValue {
  locale: Locale
  t: Translate
}

const I18nContext = createContext<I18nValue | null>(null)

/** Whether a language's catalog is loaded; starts loading it if not. */
function useCatalogLoaded(locale: Locale): boolean {
  const loaded = useSyncExternalStore(subscribeCatalogs, () => catalogFor(locale) !== undefined)
  useEffect(() => {
    if (!loaded) void loadCatalog(locale)
  }, [loaded, locale])
  return loaded
}

/**
 * The language of everything below. While a newly chosen language loads (a
 * moment, from the service worker's cache), the screens keep the language
 * they had, so nothing unmounts.
 */
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const loaded = useCatalogLoaded(locale)
  const shown = loaded ? locale : anyCatalogLocale()
  const value = useMemo(
    () => (shown ? { locale: shown, t: createTranslator(shown) } : null),
    [shown],
  )
  if (!value) return null
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

function useI18n(): I18nValue {
  const value = useContext(I18nContext)
  if (!value) throw new Error('I18nProvider is missing')
  return value
}

export function useT(): Translate {
  return useI18n().t
}

export function useLocale(): Locale {
  return useI18n().locale
}

/** A translator for another language (an exam in French); undefined while it loads. */
export function useTranslatorFor(locale: Locale): Translate | undefined {
  const loaded = useCatalogLoaded(locale)
  return useMemo(() => (loaded ? createTranslator(locale) : undefined), [loaded, locale])
}
