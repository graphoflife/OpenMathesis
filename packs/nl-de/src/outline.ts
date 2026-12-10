/**
 * The Dutch pack without its generators and texts: what the app needs to
 * start (areas, topics, skills, the generators' outline, the decks' card ids,
 * the language it teaches). The full pack (`./index.ts`) loads when a screen
 * needs it (docs/architecture/app.md, "Content loading").
 */
import { untranslated, type PackOutline } from '@openmathesis/pack-sdk'
import { AREAS, SKILLS, TOPICS } from './curriculum.ts'
import { DECK_OUTLINE, GENERATOR_OUTLINE, LESSON_SKILLS } from './outline-generators.ts'

export const NL_META = {
  id: 'nl-de',
  version: '0.1.0',
  subject: 'nl',
  names: untranslated('Niederländisch für Deutschsprachige'),
  locales: ['de-CH'],
  language: { lang: 'nl-NL', autoSpeak: true },
} as const

export const nlOutline: PackOutline = {
  id: NL_META.id,
  version: NL_META.version,
  subject: NL_META.subject,
  names: NL_META.names,
  areas: AREAS,
  topics: TOPICS,
  skills: SKILLS,
  generators: GENERATOR_OUTLINE,
  lessons: LESSON_SKILLS,
  decks: DECK_OUTLINE,
}

/** Subject metadata used by the app's home and subject screens. */
export const NL_PACK = {
  id: NL_META.id,
  subject: NL_META.subject,
  areas: AREAS,
  language: NL_META.language,
} as const
