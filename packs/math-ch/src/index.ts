/**
 * First-party mathematics pack (Lehrplan 21): areas, topics and skills
 * (curriculum.ts) and, per topic folder, generators, lessons and messages
 * (topics/<folder>/content.ts). Uses only the public pack SDK.
 */
import { definePack } from '@openmathesis/pack-sdk'
import { content as decAddSub } from '../topics/dec-add-sub/content.ts'
import { content as decMulDiv } from '../topics/dec-mul-div/content.ts'
import { content as eqLinear } from '../topics/eq-linear/content.ts'
import { content as eqQuadratic } from '../topics/eq-quadratic/content.ts'
import { content as eqSystems } from '../topics/eq-systems/content.ts'
import { content as fracAddSub } from '../topics/frac-add-sub/content.ts'
import { content as fracBasics } from '../topics/frac-basics/content.ts'
import { content as fracConvert } from '../topics/frac-convert/content.ts'
import { content as fracEquivalent } from '../topics/frac-equivalent/content.ts'
import { content as fracMulDiv } from '../topics/frac-mul-div/content.ts'
import { content as intAddSub } from '../topics/int-add-sub/content.ts'
import { content as intMulDiv } from '../topics/int-mul-div/content.ts'
import { content as numAddSub100 } from '../topics/num-add-sub-100/content.ts'
import { content as numAddSub1000 } from '../topics/num-add-sub-1000/content.ts'
import { content as numAddSub20 } from '../topics/num-add-sub-20/content.ts'
import { content as numDiv1digit } from '../topics/num-div-1digit/content.ts'
import { content as numLargeNumbers } from '../topics/num-large-numbers/content.ts'
import { content as numMulSemi } from '../topics/num-mul-semi/content.ts'
import { content as numMultiplesDivisors } from '../topics/num-multiples-divisors/content.ts'
import { content as numNumbers100 } from '../topics/num-numbers-100/content.ts'
import { content as numNumbers1000 } from '../topics/num-numbers-1000/content.ts'
import { content as numNumbers20 } from '../topics/num-numbers-20/content.ts'
import { content as numOrderOfOperations } from '../topics/num-order-of-operations/content.ts'
import { content as numPatterns } from '../topics/num-patterns/content.ts'
import { content as numRoundEstimate } from '../topics/num-round-estimate/content.ts'
import { content as numTimesTables } from '../topics/num-times-tables/content.ts'
import { content as numWrittenAddSub } from '../topics/num-written-add-sub/content.ts'
import { content as numWrittenMulDiv } from '../topics/num-written-mul-div/content.ts'
import { content as pctCalc } from '../topics/pct-calc/content.ts'
import { content as powBasics } from '../topics/pow-basics/content.ts'
import { content as powLaws } from '../topics/pow-laws/content.ts'
import { content as rootSquare } from '../topics/root-square/content.ts'
import { content as termExpand } from '../topics/term-expand/content.ts'
import { content as termSimplify } from '../topics/term-simplify/content.ts'
import { content as geoPlaneShapes } from '../topics/geo-plane-shapes/content.ts'
import { content as geoSymmetry } from '../topics/geo-symmetry/content.ts'
import { content as geoSolids } from '../topics/geo-solids/content.ts'
import { content as geoPerimeterArea } from '../topics/geo-perimeter-area/content.ts'
import { content as geoAngles } from '../topics/geo-angles/content.ts'
import { content as geoCoordinates } from '../topics/geo-coordinates/content.ts'
import { content as geoVolume } from '../topics/geo-volume/content.ts'
import { content as geoCircle } from '../topics/geo-circle/content.ts'
import { content as geoPythagoras } from '../topics/geo-pythagoras/content.ts'
import { content as geoSimilarity } from '../topics/geo-similarity/content.ts'
import { content as qtyMoney } from '../topics/qty-money/content.ts'
import { content as qtyTime } from '../topics/qty-time/content.ts'
import { content as qtyLength } from '../topics/qty-length/content.ts'
import { content as qtyMassCapacity } from '../topics/qty-mass-capacity/content.ts'
import { content as qtyAreaVolumeUnits } from '../topics/qty-area-volume-units/content.ts'
import { content as qtyProportion } from '../topics/qty-proportion/content.ts'
import { content as qtySpeed } from '../topics/qty-speed/content.ts'
import { content as fnLinear } from '../topics/fn-linear/content.ts'
import { content as dataCharts } from '../topics/data-charts/content.ts'
import { content as dataStatistics } from '../topics/data-statistics/content.ts'
import { content as probChance } from '../topics/prob-chance/content.ts'
import { AREAS, SKILLS, TOPICS } from './curriculum.ts'
import { COMMON_MESSAGES, mergeMessages } from './lib.ts'

const CONTENT = [
  geoPlaneShapes,
  geoSymmetry,
  geoSolids,
  geoPerimeterArea,
  geoAngles,
  geoCoordinates,
  geoVolume,
  geoCircle,
  geoPythagoras,
  geoSimilarity,
  qtyMoney,
  qtyTime,
  qtyLength,
  qtyMassCapacity,
  qtyAreaVolumeUnits,
  qtyProportion,
  qtySpeed,
  fnLinear,
  dataCharts,
  dataStatistics,
  probChance,
  decAddSub,
  decMulDiv,
  eqLinear,
  eqQuadratic,
  eqSystems,
  fracAddSub,
  fracBasics,
  fracConvert,
  fracEquivalent,
  fracMulDiv,
  intAddSub,
  intMulDiv,
  numAddSub100,
  numAddSub1000,
  numAddSub20,
  numDiv1digit,
  numLargeNumbers,
  numMulSemi,
  numMultiplesDivisors,
  numNumbers100,
  numNumbers1000,
  numNumbers20,
  numOrderOfOperations,
  numPatterns,
  numRoundEstimate,
  numTimesTables,
  numWrittenAddSub,
  numWrittenMulDiv,
  pctCalc,
  powBasics,
  powLaws,
  rootSquare,
  termExpand,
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
