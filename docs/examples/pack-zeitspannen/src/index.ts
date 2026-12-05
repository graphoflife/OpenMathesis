/**
 * The pack (made with omp init). Curriculum: pack.json; content: the topic
 * folders, listed in topics.ts (written by omp, do not edit).
 */
import { definePack, mergeMessages, type PackDef } from '@openmathesis/pack-sdk'
import data from './pack.json' with { type: 'json' }
import { CONTENT } from './topics.ts'

const json = data as unknown as Pick<
  PackDef,
  'id' | 'version' | 'subject' | 'names' | 'areas' | 'topics' | 'skills'
>

export default definePack({
  ...json,
  kind: 'content',
  generators: CONTENT.flatMap((c) => c.generators),
  lessons: CONTENT.flatMap((c) => c.lessons),
  summaries: CONTENT.flatMap((c) => (c.summary ? [c.summary] : [])),
  uses: CONTENT.flatMap((c) => c.uses ?? []),
  messages: mergeMessages(...CONTENT.map((c) => c.messages)),
})
