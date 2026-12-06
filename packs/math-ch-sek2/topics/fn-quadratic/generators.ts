/**
 * Generators of fn.quadratic (theory.md section 7), one per skill:
 * - fn.quad.vertex.basic (vertex.ts): S from the vertex form, from the normal form with a = 1, with
 *   a ≠ 1 (or the extreme value), with a decimal vertex, from the factored form or a value table.
 * - fn.quad.zeros.basic (zeros.ts): zeros from the factored, vertex and normal form, the number of
 *   zeros, root zeros exactly or rounded.
 * - fn.quad.forms.basic (forms.ts): vertex or factored form to normal form, normal form to vertex
 *   and factored form, f from given facts, the right form and a maximum in context.
 */
import { fnQuadFormsGenerator } from './forms.ts'
import { fnQuadVertexGenerator } from './vertex.ts'
import { fnQuadZerosGenerator } from './zeros.ts'

export { fnQuadFormsGenerator, fnQuadVertexGenerator, fnQuadZerosGenerator }

export const generators = [fnQuadVertexGenerator, fnQuadZerosGenerator, fnQuadFormsGenerator]
