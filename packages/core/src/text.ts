import type { Locale } from './locale.ts'

/** A short text given in every locale. Used for names and labels in content data. */
export type LocalizedText = Readonly<Record<Locale, string>>

export function localize(text: LocalizedText, locale: Locale): string {
  return text[locale]
}

/**
 * Problems found in a localized text: missing or empty translations, and the
 * letter ß, which Swiss Standard German never uses.
 */
export function checkLocalizedText(text: LocalizedText): string[] {
  const problems: string[] = []
  for (const [locale, value] of Object.entries(text)) {
    if (typeof value !== 'string' || value.trim() === '') problems.push(`${locale}: empty`)
    else if (locale === 'de-CH' && value.includes('ß')) problems.push(`${locale}: contains ß`)
  }
  return problems
}
