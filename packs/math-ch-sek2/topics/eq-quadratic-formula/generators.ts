/**
 * Generators of eq.quadratic-formula (theory.md): the formula (formula.ts), the number of
 * solutions (discriminant.ts) and word problems (word.ts).
 */
import { discriminantGenerator } from './discriminant.ts'
import { formulaGenerator } from './formula.ts'
import { wordGenerator } from './word.ts'

export const generators = [formulaGenerator, discriminantGenerator, wordGenerator]
