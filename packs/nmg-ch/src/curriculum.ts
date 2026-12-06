/**
 * Areas, topics and skills of the NMG pack (Natur, Mensch, Gesellschaft,
 * Lehrplan 21 years 1–6; docs/curriculum-notes.md section 8,
 * docs/architecture/nmg.md). A skeleton: the year 1 topic "farm animals"
 * with its deck of cards. The other areas and topics come with the year 1
 * content.
 *
 * Skill indexes are stable forever and start at 2001, apart from math-ch's
 * and math-ch-sek2's. New skills take the next free number (NEXT_SKILL_INDEX).
 *
 * Romansh names are AI-written and unreviewed (gate G4).
 */
import type { AreaDef } from '@openmathesis/core'
import {
  defineSkill,
  defineTopic,
  localized,
  type SkillDef,
  type TopicDef,
} from '@openmathesis/pack-sdk'

export const NEXT_SKILL_INDEX = 2003

export const AREAS: readonly AreaDef[] = [
  {
    id: 'nature',
    code: 'NMG.2',
    icon: 'nmg',
    names: localized(
      'Tiere, Pflanzen und Lebensräume',
      'Animaux, plantes et milieux de vie',
      'Animali, piante e ambienti di vita',
      'Animals, plants and habitats',
      'Animals, plantas e spazis da viver',
    ),
  },
]

export const TOPICS: readonly TopicDef[] = [
  defineTopic({
    id: 'nmg.farm-animals',
    icon: 'paw',
    area: 'nature',
    years: [1, 1],
    lp21: ['NMG.2.1', 'NMG.6.1'],
    names: localized(
      'Nutztiere',
      'Les animaux de la ferme',
      'Gli animali della fattoria',
      'Farm animals',
      'Animals da niz',
    ),
    skills: ['nmg.farm-animals.names', 'nmg.farm-animals.products'],
  }),
]

export const SKILLS: readonly SkillDef[] = [
  defineSkill({
    id: 'nmg.farm-animals.names',
    index: 2001,
    topic: 'nmg.farm-animals',
    year: 1.0,
    tier: 'basic',
    // The deck's cards: each card is a fact with its own review card.
    kind: 'fact',
    prerequisites: [],
    lp21: ['NMG.2.1'],
    names: localized(
      'Die Tiere auf dem Bauernhof kennen',
      'Reconnaître les animaux de la ferme',
      'Riconoscere gli animali della fattoria',
      'Know the farm animals',
      'Enconuscher ils animals dal bain puril',
    ),
  }),
  defineSkill({
    id: 'nmg.farm-animals.products',
    index: 2002,
    topic: 'nmg.farm-animals',
    year: 1.2,
    tier: 'basic',
    kind: 'concept',
    // Mixed into the feed with the cards from the start (no prerequisite).
    prerequisites: [],
    lp21: ['NMG.6.1'],
    names: localized(
      'Wissen, was die Tiere uns geben',
      'Savoir ce que les animaux nous donnent',
      'Sapere che cosa ci danno gli animali',
      'Know what the animals give us',
      'Savair tge che ls animals ans dattan',
    ),
  }),
]
