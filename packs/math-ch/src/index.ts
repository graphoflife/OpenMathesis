/**
 * First-party mathematics pack (Lehrplan 21): areas, topics and skills
 * (curriculum.ts) and, per topic folder, generators, lessons and messages
 * (topics/<folder>/content.ts). Uses only the public pack SDK.
 */
import { definePack } from '@openmathesis/pack-sdk'
import { content as decAddSub } from '../topics/dec-add-sub/content.ts'
import { content as eqLinear } from '../topics/eq-linear/content.ts'
import { content as fracAddSub } from '../topics/frac-add-sub/content.ts'
import { content as fracEquivalent } from '../topics/frac-equivalent/content.ts'
import { content as intAddSub } from '../topics/int-add-sub/content.ts'
import { content as numAddSub100 } from '../topics/num-add-sub-100/content.ts'
import { content as numAddSub1000 } from '../topics/num-add-sub-1000/content.ts'
import { content as numAddSub20 } from '../topics/num-add-sub-20/content.ts'
import { content as numDiv1digit } from '../topics/num-div-1digit/content.ts'
import { content as numMultiplesDivisors } from '../topics/num-multiples-divisors/content.ts'
import { content as numTimesTables } from '../topics/num-times-tables/content.ts'
import { content as powBasics } from '../topics/pow-basics/content.ts'
import { content as termSimplify } from '../topics/term-simplify/content.ts'
import { AREAS, SKILLS, TOPICS } from './curriculum.ts'
import { COMMON_MESSAGES, mergeMessages } from './lib.ts'

const CONTENT = [
  decAddSub,
  eqLinear,
  fracAddSub,
  fracEquivalent,
  intAddSub,
  numAddSub100,
  numAddSub1000,
  numAddSub20,
  numDiv1digit,
  numMultiplesDivisors,
  numTimesTables,
  powBasics,
  termSimplify,
]

export const mathPack = definePack({
  id: 'math-ch',
  version: '0.1.0',
  kind: 'content',
  subject: 'math',
  names: {
    'de-CH': 'Mathematik',
    'fr-CH': 'Mathématiques',
    'it-CH': 'Matematica',
    en: 'Mathematics',
    rm: 'Matematica',
  },
  areas: AREAS,
  topics: TOPICS,
  skills: SKILLS,
  generators: CONTENT.flatMap((c) => c.generators),
  lessons: CONTENT.flatMap((c) => c.lessons),
  summaries: CONTENT.flatMap((c) => (c.summary ? [c.summary] : [])),
  uses: CONTENT.flatMap((c) => c.uses ?? []),
  messages: mergeMessages(COMMON_MESSAGES, ...CONTENT.map((c) => c.messages)),
})

/** Subject metadata used by the app's home and subject screens. */
export const MATH_PACK = {
  id: mathPack.id,
  subject: mathPack.subject,
  areas: AREAS,
} as const
