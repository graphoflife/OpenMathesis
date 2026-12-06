/**
 * First-party mathematics pack for the Gymnasium (years 10–13) and the first
 * university year (14–15): topics and skills (curriculum.ts) and, per topic
 * folder, generators, lessons and messages (topics/<folder>/content.ts).
 * Requires math-ch, whose areas and skills it builds on. Uses only the public
 * pack SDK.
 */
import { definePack, type TopicContent } from '@openmathesis/pack-sdk'
import { content as algPowersLogs } from '../topics/alg-powers-logs/content.ts'
import { content as eqQuadraticFormula } from '../topics/eq-quadratic-formula/content.ts'
import { content as eqInequalities } from '../topics/eq-inequalities/content.ts'
import { content as eqExpLog } from '../topics/eq-exp-log/content.ts'
import { content as seqSeries } from '../topics/seq-series/content.ts'
import { content as fnConcept } from '../topics/fn-concept/content.ts'
import { content as fnQuadratic } from '../topics/fn-quadratic/content.ts'
import { content as fnExpLog } from '../topics/fn-exp-log/content.ts'
import { content as stochCombinatorics } from '../topics/stoch-combinatorics/content.ts'
import { content as geoTrigRight } from '../topics/geo-trig-right/content.ts'
import { content as geoTrigGeneral } from '../topics/geo-trig-general/content.ts'
import { content as calcCurves } from '../topics/calc-curves/content.ts'
import { content as calcLimits } from '../topics/calc-limits/content.ts'
import { content as calcDerivative } from '../topics/calc-derivative/content.ts'
import { content as calcIntegral } from '../topics/calc-integral/content.ts'
import { content as fnTrig } from '../topics/fn-trig/content.ts'
import { content as fnPoly } from '../topics/fn-poly/content.ts'
import { content as vecLines } from '../topics/vec-lines/content.ts'
import { content as vecBasics } from '../topics/vec-basics/content.ts'
import { SKILLS, TOPICS } from './curriculum.ts'
import { COMMON_MESSAGES, mergeMessages } from './lib.ts'
import { SEK2_META } from './outline.ts'

const CONTENT: readonly TopicContent[] = [
  algPowersLogs,
  eqQuadraticFormula,
  eqInequalities,
  eqExpLog,
  seqSeries,
  fnConcept,
  fnQuadratic,
  fnExpLog,
  stochCombinatorics,
  geoTrigRight,
  geoTrigGeneral,
  calcIntegral,
  calcDerivative,
  calcLimits,
  calcCurves,
  vecBasics,
  vecLines,
  fnPoly,
  fnTrig,
]

export const sek2Pack = definePack({
  ...SEK2_META,
  kind: 'content',
  areas: [],
  topics: TOPICS,
  skills: SKILLS,
  generators: CONTENT.flatMap((c) => c.generators),
  lessons: CONTENT.flatMap((c) => c.lessons),
  summaries: CONTENT.flatMap((c) => (c.summary ? [c.summary] : [])),
  uses: CONTENT.flatMap((c) => c.uses ?? []),
  messages: mergeMessages(COMMON_MESSAGES, ...CONTENT.map((c) => c.messages)),
})

export { SEK2_PACK, SEK2_META, sek2Outline } from './outline.ts'
