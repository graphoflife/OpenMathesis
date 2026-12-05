import { IntlMessageFormat } from 'intl-messageformat'
import { LOCALE_INFO, type Locale } from '@openmathesis/core'
import { catalogFor, type MessageKey } from './catalogs.ts'

export type MessageValues = Record<string, string | number>
export type Translate = (key: MessageKey, values?: MessageValues) => string

const formatters = new Map<string, IntlMessageFormat>()

/**
 * Returns a translate function for a locale whose catalog is loaded
 * (`loadCatalog`). Formatters are cached per locale and key.
 */
export function createTranslator(locale: Locale): Translate {
  const catalog = catalogFor(locale)
  if (!catalog) throw new Error(`the ${locale} catalog is not loaded`)
  const tag = LOCALE_INFO[locale].intlTag
  return (key, values) => {
    const cacheKey = `${locale}\u0000${key}`
    let formatter = formatters.get(cacheKey)
    if (!formatter) {
      formatter = new IntlMessageFormat(catalog[key], tag)
      formatters.set(cacheKey, formatter)
    }
    return String(formatter.format(values))
  }
}
