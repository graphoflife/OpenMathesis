/**
 * The five languages of the app. Internal ids are BCP 47 tags.
 * `rm` is Rumantsch Grischun. See PLAN.md section 11.
 */
export const LOCALES = ['de-CH', 'fr-CH', 'it-CH', 'en', 'rm'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'de-CH'

export interface LocaleInfo {
  /** Name of the language in the language itself, as shown in a language picker. */
  readonly nativeName: string
  /** English name, for documentation and logs. */
  readonly englishName: string
  /** Tag passed to `Intl` APIs for plural rules and formatting. */
  readonly intlTag: string
  /** Shown with a "beta" marker until a native speaker has reviewed the texts (gate G4). */
  readonly beta: boolean
}

export const LOCALE_INFO: Readonly<Record<Locale, LocaleInfo>> = {
  'de-CH': { nativeName: 'Deutsch', englishName: 'German', intlTag: 'de-CH', beta: false },
  'fr-CH': { nativeName: 'Français', englishName: 'French', intlTag: 'fr-CH', beta: false },
  'it-CH': { nativeName: 'Italiano', englishName: 'Italian', intlTag: 'it-CH', beta: false },
  en: { nativeName: 'English', englishName: 'English', intlTag: 'en', beta: false },
  rm: { nativeName: 'Rumantsch', englishName: 'Romansh', intlTag: 'rm', beta: true },
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

/** Primary language subtags that map onto one of our locales. `gsw` is Swiss German. */
const LANGUAGE_TO_LOCALE: Readonly<Record<string, Locale>> = {
  de: 'de-CH',
  gsw: 'de-CH',
  fr: 'fr-CH',
  it: 'it-CH',
  en: 'en',
  rm: 'rm',
}

/**
 * Picks the best supported locale for a list of preferred language tags
 * (for example `navigator.languages`). Matching is by primary language,
 * because all our variants are the Swiss ones.
 */
export function negotiateLocale(
  preferred: readonly string[],
  fallback: Locale = DEFAULT_LOCALE,
): Locale {
  for (const tag of preferred) {
    const primary = tag.trim().toLowerCase().split(/[-_]/)[0]
    if (primary === undefined) continue
    const match = LANGUAGE_TO_LOCALE[primary]
    if (match) return match
  }
  return fallback
}

/**
 * CLDR plural category of a cardinal (the subset our five languages need):
 * fr: one for 0 ≤ n < 2; de, it, en, rm: one for exactly 1.
 */
export function pluralCategory(locale: Locale, value: number): 'one' | 'other' {
  const n = Math.abs(value)
  if (locale === 'fr-CH') return n < 2 ? 'one' : 'other'
  return n === 1 ? 'one' : 'other'
}
