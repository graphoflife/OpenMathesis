/**
 * Areas, topics and skills of the Dutch pack (Niederländisch für
 * Deutschsprachige, docs/architecture/dutch.md). A sample so far: one A1
 * topic with three skills, to exercise the engine pieces (text and tiles
 * answers, target-language speech, CEFR labels). The real A1–B1 content comes
 * through the content pipeline.
 *
 * Written in German only (`locales: ['de-CH']`): names are `untranslated`.
 * CEFR on the year scale (packs/subjects CEFR_LEVELS): A1 = years 3–5,
 * A2 = 6–7, B1 = 8–9.
 *
 * Skill indexes are stable forever and start at 3001, apart from the other
 * packs'. New skills take the next free number (NEXT_SKILL_INDEX).
 */
import type { AreaDef } from '@openmathesis/core'
import {
  defineSkill,
  defineTopic,
  untranslated,
  type SkillDef,
  type TopicDef,
} from '@openmathesis/pack-sdk'

export const NEXT_SKILL_INDEX = 3004

export const AREAS: readonly AreaDef[] = [
  {
    id: 'vocabulary',
    code: 'NL.W',
    icon: 'lang-nl',
    names: untranslated('Wortschatz'),
  },
]

export const TOPICS: readonly TopicDef[] = [
  defineTopic({
    id: 'nl.greetings',
    icon: 'chat',
    area: 'vocabulary',
    years: [3, 3],
    names: untranslated('Begrüssung und erste Wörter'),
    skills: ['nl.greetings.cards', 'nl.greetings.words', 'nl.greetings.sentences'],
  }),
]

export const SKILLS: readonly SkillDef[] = [
  defineSkill({
    id: 'nl.greetings.cards',
    index: 3001,
    topic: 'nl.greetings',
    year: 3.0,
    tier: 'basic',
    // The deck's cards: each card is a fact with its own review card.
    kind: 'fact',
    prerequisites: [],
    names: untranslated('Erste Wörter am Bild erkennen'),
  }),
  defineSkill({
    id: 'nl.greetings.words',
    index: 3002,
    topic: 'nl.greetings',
    year: 3.1,
    tier: 'basic',
    // Every word is a fact with its own review card.
    kind: 'fact',
    prerequisites: ['nl.greetings.cards'],
    names: untranslated('Erste Wörter mit Artikel schreiben'),
  }),
  defineSkill({
    id: 'nl.greetings.sentences',
    index: 3003,
    topic: 'nl.greetings',
    year: 3.2,
    tier: 'basic',
    kind: 'procedure',
    prerequisites: [],
    names: untranslated('Sich begrüssen und vorstellen'),
  }),
]
