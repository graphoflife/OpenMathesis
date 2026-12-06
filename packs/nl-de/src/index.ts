/**
 * First-party pack Niederländisch für Deutschsprachige (subject `nl`,
 * docs/architecture/dutch.md): German instructions only (`locales`), Dutch
 * words spoken by the device's Dutch voice, new ones once by themselves
 * (`language.autoSpeak`). A1 first (curriculum.ts). Uses only the
 * public pack SDK.
 */
import { definePack, mergeMessages, type TopicContent } from '@openmathesis/pack-sdk'
import { content as greetings } from '../topics/nl-greetings/content.ts'
import { content as nlSounds } from '../topics/nl-sounds/content.ts'
import { content as nlArticles } from '../topics/nl-articles/content.ts'
import { content as nlPronouns } from '../topics/nl-pronouns/content.ts'
import { content as nlPlural } from '../topics/nl-plural/content.ts'
import { content as nlPresent } from '../topics/nl-present/content.ts'
import { content as nlWordOrder } from '../topics/nl-word-order/content.ts'
import { content as nlNegation } from '../topics/nl-negation/content.ts'
import { content as nlNumbers } from '../topics/nl-numbers/content.ts'
import { content as nlTime } from '../topics/nl-time/content.ts'
import { content as nlFamily } from '../topics/nl-family/content.ts'
import { content as nlFood } from '../topics/nl-food/content.ts'
import { content as nlHouse } from '../topics/nl-house/content.ts'
import { content as nlBody } from '../topics/nl-body/content.ts'
import { content as nlModals } from '../topics/nl-modals/content.ts'
import { content as nlPerfect } from '../topics/nl-perfect/content.ts'
import { content as nlSeparable } from '../topics/nl-separable/content.ts'
import { content as nlPossessives } from '../topics/nl-possessives/content.ts'
import { content as nlDiminutives } from '../topics/nl-diminutives/content.ts'
import { content as nlAdjectives } from '../topics/nl-adjectives/content.ts'
import { content as nlFalseFriends } from '../topics/nl-false-friends/content.ts'
import { content as nlTown } from '../topics/nl-town/content.ts'
import { content as nlTravel } from '../topics/nl-travel/content.ts'
import { content as nlWork } from '../topics/nl-work/content.ts'
import { content as nlPast } from '../topics/nl-past/content.ts'
import { content as nlSubordinate } from '../topics/nl-subordinate/content.ts'
import { content as nlEr } from '../topics/nl-er/content.ts'
import { content as nlRelative } from '../topics/nl-relative/content.ts'
import { content as nlReflexive } from '../topics/nl-reflexive/content.ts'
import { content as nlTe } from '../topics/nl-te/content.ts'
import { content as nlPassive } from '../topics/nl-passive/content.ts'
import { content as nlHealth } from '../topics/nl-health/content.ts'
import { content as nlFeelings } from '../topics/nl-feelings/content.ts'
import { content as nlMedia } from '../topics/nl-media/content.ts'
import { content as nlNature } from '../topics/nl-nature/content.ts'
import { content as nlSociety } from '../topics/nl-society/content.ts'
import { AREAS, SKILLS, TOPICS } from './curriculum.ts'
import { NL_META } from './outline.ts'

const CONTENT: readonly TopicContent[] = [
  greetings,
  nlSounds,
  nlArticles,
  nlPronouns,
  nlPlural,
  nlPresent,
  nlWordOrder,
  nlNegation,
  nlNumbers,
  nlTime,
  nlFamily,
  nlFood,
  nlHouse,
  nlBody,
  nlModals,
  nlPerfect,
  nlSeparable,
  nlPossessives,
  nlDiminutives,
  nlAdjectives,
  nlFalseFriends,
  nlTown,
  nlTravel,
  nlWork,
  nlPast,
  nlSubordinate,
  nlEr,
  nlRelative,
  nlReflexive,
  nlTe,
  nlPassive,
  nlHealth,
  nlFeelings,
  nlMedia,
  nlNature,
  nlSociety,
]

export const nlPack = definePack({
  ...NL_META,
  kind: 'content',
  areas: AREAS,
  topics: TOPICS,
  skills: SKILLS,
  generators: CONTENT.flatMap((c) => c.generators),
  lessons: CONTENT.flatMap((c) => c.lessons),
  summaries: CONTENT.flatMap((c) => (c.summary ? [c.summary] : [])),
  uses: CONTENT.flatMap((c) => c.uses ?? []),
  decks: CONTENT.flatMap((c) => (c.deck ? [c.deck] : [])),
  messages: mergeMessages(...CONTENT.map((c) => c.messages)),
})

export { NL_PACK, NL_META, nlOutline } from './outline.ts'
