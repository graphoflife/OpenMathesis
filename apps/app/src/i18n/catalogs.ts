import type { Locale } from '@openmathesis/core'
import deCH from './messages/de-CH.json'
import en from './messages/en.json'
import frCH from './messages/fr-CH.json'
import itCH from './messages/it-CH.json'
import rm from './messages/rm.json'

/** English is the reference catalog: its keys define the message keys. */
export type MessageKey = keyof typeof en

export type Catalog = Readonly<Record<MessageKey, string>>

/**
 * UI message catalogs in ICU MessageFormat syntax. A missing key in any
 * language is a type error here and a test failure in catalogs.test.ts.
 */
export const CATALOGS: Readonly<Record<Locale, Catalog>> = {
  'de-CH': deCH,
  'fr-CH': frCH,
  'it-CH': itCH,
  en,
  rm,
}
