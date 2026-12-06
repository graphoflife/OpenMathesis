/**
 * First-party pack for Natur, Mensch, Gesellschaft (NMG, years 1–6): topics
 * and skills (curriculum.ts) and, per topic folder, the deck of cards,
 * generators and messages (topics/<folder>/content.ts). A skeleton with one
 * year 1 topic so far (docs/architecture/nmg.md). Uses only the public pack SDK.
 */
import { definePack, mergeMessages, type TopicContent } from '@openmathesis/pack-sdk'
import { content as farmAnimals } from '../topics/nmg-farm-animals/content.ts'
import { AREAS, SKILLS, TOPICS } from './curriculum.ts'
import { NMG_META } from './outline.ts'

const CONTENT: readonly TopicContent[] = [farmAnimals]

export const nmgPack = definePack({
  ...NMG_META,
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

export { NMG_PACK, NMG_META, nmgOutline } from './outline.ts'
