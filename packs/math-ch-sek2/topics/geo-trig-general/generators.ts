/**
 * Generators of geo.trig-general (theory.md), one per skill; each file says what it asks level by
 * level. Triangles are named ABC with sides a, b, c facing α, β, γ.
 */
import { areaGenerator } from './area.ts'
import { cosineRuleGenerator } from './cosine-rule.ts'
import { sineRuleGenerator } from './sine-rule.ts'
import { unitCircleGenerator } from './unit-circle.ts'

export { areaGenerator, cosineRuleGenerator, sineRuleGenerator, unitCircleGenerator }

export const generators = [
  unitCircleGenerator,
  sineRuleGenerator,
  cosineRuleGenerator,
  areaGenerator,
]
