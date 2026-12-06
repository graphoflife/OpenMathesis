/**
 * The NMG pack without its generators and texts: what the app needs to start
 * (areas, topics, skills, the generators' outline, the decks' card ids). The
 * full pack (`./index.ts`) loads when a screen needs it
 * (docs/architecture/app.md, "Content loading").
 */
import type { PackOutline } from '@openmathesis/pack-sdk'
import { AREAS, SKILLS, TOPICS } from './curriculum.ts'
import { DECK_OUTLINE, GENERATOR_OUTLINE } from './outline-generators.ts'

export const NMG_META = {
  id: 'nmg-ch',
  version: '0.1.0',
  subject: 'nmg',
  names: {
    'de-CH': 'Natur, Mensch, Gesellschaft',
    'fr-CH': 'Connaissance de l’environnement',
    'it-CH': 'Studio d’ambiente',
    en: 'Nature, people, society',
    rm: 'Natira, uman e societad',
  },
} as const

export const nmgOutline: PackOutline = {
  ...NMG_META,
  areas: AREAS,
  topics: TOPICS,
  skills: SKILLS,
  generators: GENERATOR_OUTLINE,
  decks: DECK_OUTLINE,
}

/** Subject metadata used by the app's home and subject screens. */
export const NMG_PACK = { id: NMG_META.id, subject: NMG_META.subject, areas: AREAS } as const
