/**
 * Messages written as one row per key with the five locales. French: a narrow
 * no-break space (U+202F) before ? ! ; and inside « », a no-break space
 * (U+00A0) before : (both written as escapes or as the characters themselves).
 */
import { LOCALES, type Locale } from '@openmathesis/core'
import type { Messages } from '@openmathesis/pack-sdk'

export type Row = readonly [de: string, fr: string, it: string, en: string, rm: string]

const ORDER: readonly Locale[] = ['de-CH', 'fr-CH', 'it-CH', 'en', 'rm']

export function messages(rows: Readonly<Record<string, Row>>): Messages {
  const out: Record<Locale, Record<string, string>> = Object.fromEntries(
    LOCALES.map((l) => [l, {}]),
  ) as Record<Locale, Record<string, string>>
  for (const [key, row] of Object.entries(rows)) ORDER.forEach((l, i) => (out[l][key] = row[i]!))
  return out
}
