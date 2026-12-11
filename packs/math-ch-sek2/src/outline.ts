/**
 * The Gymnasium and university pack without its generators, lessons and
 * messages: what the app needs to start. The full pack (`./index.ts`) loads
 * when a screen needs it (docs/architecture/app.md, "Content loading").
 */
import type { PackOutline } from '@openmathesis/pack-sdk'
import { SKILLS, TOPICS } from './curriculum.ts'
import { GENERATOR_OUTLINE, LESSON_SKILLS } from './outline-generators.ts'

export const SEK2_META = {
  id: 'math-ch-sek2',
  version: '0.1.0',
  subject: 'math',
  names: {
    'de-CH': 'Mathematik: Gymnasium und erstes Studienjahr',
    'fr-CH': 'Mathématiques\u00a0: gymnase et première année d’études',
    'it-CH': 'Matematica: liceo e primo anno di studi',
    en: 'Mathematics: Gymnasium and first university year',
    rm: 'Matematica: gimnasi ed emprim onn da studi',
  },
} as const

export const sek2Outline: PackOutline = {
  ...SEK2_META,
  // The topics sit in math-ch's areas.
  areas: [],
  topics: TOPICS,
  skills: SKILLS,
  generators: GENERATOR_OUTLINE,
  lessons: LESSON_SKILLS,
}

/** Subject metadata used by the app's home and subject screens. */
export const SEK2_PACK = { id: SEK2_META.id, subject: SEK2_META.subject, areas: [] } as const
