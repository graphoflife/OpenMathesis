import { describe, expect, it } from 'vitest'
import { LOCALES } from '@openmathesis/core'
import type { Locale } from '@openmathesis/core'
import { loadCatalog, type Catalog, type MessageKey } from './catalogs.ts'
import { createTranslator } from './translator.ts'

const CATALOGS = Object.fromEntries(
  await Promise.all(LOCALES.map(async (locale) => [locale, await loadCatalog(locale)] as const)),
) as Record<Locale, Catalog>

const keys = Object.keys(CATALOGS.en) as MessageKey[]

/** Sample values for every placeholder used in the catalogs. */
const SAMPLE_VALUES = {
  name: 'Mia',
  term: 'y = 2x + 1',
  profiles: 2,
  classes: 1,
  label: '5b',
  subject: 'Musik',
  language: 'Niederländisch',
  position: 4,
  version: '0.0.0',
  done: 3,
  due: 4,
  known: 2,
  places: 2,
  total: 10,
  page: 2,
  hint: 'selten',
  solution: 'nie',
  guess: 'oft',
  year: 5,
  from: 5,
  to: 6,
  skill: 'Brüche addieren',
  count: 2,
  items: 12,
  minutes: 15,
  date: '24.12.2026',
  secure: 4,
  met: 1,
  value: '11/12',
  variable: 'x',
  char: '#',
  part: 'Frisur',
  n: 3,
  file: 'tennis.json',
  style: 'Tennis',
  author: 'Frau Muster',
  license: 'CC0-1.0',
  where: 'light: color-accent on color-surface',
  ratio: 2.4,
  min: 4.5,
  error: 'out of memory',
  place: 'Laden',
  of: 4,
  money: '3.50',
  item: 'Apfel',
  title: 'Frische Eier',
}

describe.each(LOCALES)('%s catalog', (locale) => {
  const catalog = CATALOGS[locale]

  it('has exactly the reference keys', () => {
    expect(Object.keys(catalog).sort()).toEqual([...keys].sort())
  })

  it('has no empty messages', () => {
    for (const key of keys) expect(catalog[key].trim(), key).not.toBe('')
  })

  it('formats every message', () => {
    const t = createTranslator(locale)
    for (const key of keys) expect(() => t(key, SAMPLE_VALUES), key).not.toThrow()
  })

  it('uses the same placeholders as English', () => {
    const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\s*[,}]/g)].map((m) => m[1]).sort()
    for (const key of keys) {
      expect(placeholders(catalog[key]), key).toEqual(placeholders(CATALOGS.en[key]))
    }
  })
})

describe('language rules', () => {
  it('Swiss German never uses ß', () => {
    for (const key of keys) expect(CATALOGS['de-CH'][key], key).not.toContain('ß')
  })

  it('French puts a no-break space before ? ! : ; and inside « »', () => {
    for (const key of keys) {
      const text = CATALOGS['fr-CH'][key]
      expect(text, key).not.toMatch(/ [?!:;»]/)
      expect(text, key).not.toMatch(/« /)
    }
  })
})
