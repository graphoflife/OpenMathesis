/**
 * Engine days (days since 1970-01-01, see `localDay`) to and from what the
 * screens show and the native date input uses.
 */
import { LOCALE_INFO, type Locale } from '@openmathesis/core'
import { MS_PER_DAY } from '@openmathesis/engine'

/** "2026-12-24" for an `<input type="date">`. */
export function dayToIso(day: number): string {
  return new Date(day * MS_PER_DAY).toISOString().slice(0, 10)
}

/** The engine day of an `<input type="date">` value, or undefined when it is empty or invalid. */
export function isoToDay(iso: string): number | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return undefined
  const ms = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  return Number.isFinite(ms) ? ms / MS_PER_DAY : undefined
}

/**
 * A day as a Swiss numeric date (24.12.2026). Intl has no Romansh data, and
 * English in Switzerland writes dates the Swiss way too.
 */
export function formatDay(day: number, locale: Locale): string {
  const tag = locale === 'rm' ? 'de-CH' : locale === 'en' ? 'en-CH' : LOCALE_INFO[locale].intlTag
  return new Intl.DateTimeFormat(tag, {
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(day * MS_PER_DAY))
}
