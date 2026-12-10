/**
 * The mathematics pack without its generators, lessons and messages: what the
 * app needs to start (areas, topics, skills, the generators' outline). The
 * full pack (`./index.ts`) loads when a screen needs it.
 */
import type { PackOutline } from '@openmathesis/pack-sdk'
import { AREAS, SKILLS, TOPICS } from './curriculum.ts'
import { GENERATOR_OUTLINE, LESSON_SKILLS } from './outline-generators.ts'

export const MATH_META = {
  id: 'math-ch',
  version: '0.1.0',
  subject: 'math',
  names: {
    'de-CH': 'Mathematik',
    'fr-CH': 'Mathématiques',
    'it-CH': 'Matematica',
    en: 'Mathematics',
    rm: 'Matematica',
  },
} as const

export const mathOutline: PackOutline = {
  ...MATH_META,
  areas: AREAS,
  topics: TOPICS,
  skills: SKILLS,
  generators: GENERATOR_OUTLINE,
  lessons: LESSON_SKILLS,
}

/** Subject metadata used by the app's home and subject screens. */
export const MATH_PACK = { id: MATH_META.id, subject: MATH_META.subject, areas: AREAS } as const
