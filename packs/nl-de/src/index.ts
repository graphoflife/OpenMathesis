/**
 * First-party pack Niederländisch für Deutschsprachige (subject `nl`,
 * docs/architecture/dutch.md): German instructions only (`locales`), Dutch
 * words spoken by the device's Dutch voice, new ones once by themselves
 * (`language.autoSpeak`). A sample with one A1 topic so far. Uses only the
 * public pack SDK.
 */
import { definePack, mergeMessages, type TopicContent } from '@openmathesis/pack-sdk'
import { content as greetings } from '../topics/nl-greetings/content.ts'
import { AREAS, SKILLS, TOPICS } from './curriculum.ts'
import { NL_META } from './outline.ts'

const CONTENT: readonly TopicContent[] = [greetings]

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
