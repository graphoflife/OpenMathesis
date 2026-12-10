/**
 * The outline of every generator (levels, answer format), so the app starts without loading them.
 * And the skills with a lesson, shown before their first item.
 * Written by `pnpm outline`; do not edit. test/outline.test.ts checks it against the generators.
 */
import type { GeneratorOutline } from '@openmathesis/pack-sdk'

export const GENERATOR_OUTLINE: readonly GeneratorOutline[] = [
  {
    id: 'alg.pow.rational.basic',
    skill: 'alg.pow.rational',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'alg.log.def.basic',
    skill: 'alg.log.def',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'alg.log.laws.basic',
    skill: 'alg.log.laws',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.quad.formula.basic',
    skill: 'eq.quad.formula',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.quad.discriminant.basic',
    skill: 'eq.quad.discriminant',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.quad.word.basic',
    skill: 'eq.quad.word',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.ineq.linear.basic',
    skill: 'eq.ineq.linear',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 2,
    facts: false,
  },
  {
    id: 'eq.ineq.quadratic.basic',
    skill: 'eq.ineq.quadratic',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'eq.exp.same-base.basic',
    skill: 'eq.exp.same-base',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.exp.log.basic',
    skill: 'eq.exp.log',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.4,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'eq.log.basic',
    skill: 'eq.log',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'seq.arith.basic',
    skill: 'seq.arith',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'seq.geom.basic',
    skill: 'seq.geom',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'seq.sum.basic',
    skill: 'seq.sum',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'seq.geom.infinite.basic',
    skill: 'seq.geom.infinite',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.notation.basic',
    skill: 'fn.notation',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.domain.basic',
    skill: 'fn.domain',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.inverse.basic',
    skill: 'fn.inverse',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.5,
        extended: true,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'fn.compose.basic',
    skill: 'fn.compose',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.quad.vertex.basic',
    skill: 'fn.quad.vertex',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'point',
    facts: false,
  },
  {
    id: 'fn.quad.zeros.basic',
    skill: 'fn.quad.zeros',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.quad.forms.basic',
    skill: 'fn.quad.forms',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'fn.exp.growth.basic',
    skill: 'fn.exp.growth',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.exp.halflife.basic',
    skill: 'fn.exp.halflife',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.log.graph.basic',
    skill: 'fn.log.graph',
    levels: [
      {
        b: -1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'comb.product.basic',
    skill: 'comb.product',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'comb.permutation.basic',
    skill: 'comb.permutation',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'comb.binomial.basic',
    skill: 'comb.binomial',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'comb.mixed.basic',
    skill: 'comb.mixed',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: true,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'trig.ratios.basic',
    skill: 'trig.ratios',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'trig.solve-right.basic',
    skill: 'trig.solve-right',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'trig.apply.basic',
    skill: 'trig.apply',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'trig.unit-circle.basic',
    skill: 'trig.unit-circle',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'trig.sine-rule.basic',
    skill: 'trig.sine-rule',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'trig.cosine-rule.basic',
    skill: 'trig.cosine-rule',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'trig.area.basic',
    skill: 'trig.area',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'calc.int.antiderivative.basic',
    skill: 'calc.int.antiderivative',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.7,
        extended: false,
      },
      {
        b: -0.2,
        extended: false,
      },
      {
        b: 0.3,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'calc.int.definite.basic',
    skill: 'calc.int.definite',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'calc.int.area.basic',
    skill: 'calc.int.area',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'calc.int.apply.basic',
    skill: 'calc.int.apply',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'calc.diff.rate.basic',
    skill: 'calc.diff.rate',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'calc.diff.power.basic',
    skill: 'calc.diff.power',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'calc.diff.tangent.basic',
    skill: 'calc.diff.tangent',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'calc.diff.functions.basic',
    skill: 'calc.diff.functions',
    levels: [
      {
        b: -1.1,
        extended: false,
      },
      {
        b: -0.3,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.1,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'calc.diff.rules.basic',
    skill: 'calc.diff.rules',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: -0.1,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'calc.limit.point.basic',
    skill: 'calc.limit.point',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'calc.limit.infinity.basic',
    skill: 'calc.limit.infinity',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'calc.continuity.basic',
    skill: 'calc.continuity',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'calc.curve.monotony.basic',
    skill: 'calc.curve.monotony',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'calc.curve.extrema.basic',
    skill: 'calc.curve.extrema',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.5,
        extended: false,
      },
      {
        b: 1,
        extended: false,
      },
      {
        b: 1.4,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'calc.curve.inflection.basic',
    skill: 'calc.curve.inflection',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 3,
    facts: false,
  },
  {
    id: 'calc.optimize.basic',
    skill: 'calc.optimize',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'vec.coords.basic',
    skill: 'vec.coords',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'compound',
    facts: false,
  },
  {
    id: 'vec.length.basic',
    skill: 'vec.length',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'vec.dot.basic',
    skill: 'vec.dot',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.4,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'vec.cross.basic',
    skill: 'vec.cross',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'vec.line.basic',
    skill: 'vec.line',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'compound',
    facts: false,
  },
  {
    id: 'vec.line.position.basic',
    skill: 'vec.line.position',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 2,
    facts: false,
  },
  {
    id: 'vec.plane.basic',
    skill: 'vec.plane',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'vec.plane.intersect.basic',
    skill: 'vec.plane.intersect',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.6,
        extended: false,
      },
      {
        b: 1.2,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.power.basic',
    skill: 'fn.power',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'fraction',
    facts: false,
  },
  {
    id: 'fn.transform.basic',
    skill: 'fn.transform',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'point',
    facts: false,
  },
  {
    id: 'fn.poly.zeros.basic',
    skill: 'fn.poly.zeros',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.poly.division.basic',
    skill: 'fn.poly.division',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.2,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'number',
    facts: false,
  },
  {
    id: 'fn.trig.radian.basic',
    skill: 'fn.trig.radian',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.5,
        extended: false,
      },
      {
        b: 0.1,
        extended: false,
      },
      {
        b: 0.7,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
  {
    id: 'fn.trig.graph.basic',
    skill: 'fn.trig.graph',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 0.9,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'choice',
    choices: 4,
    facts: false,
  },
  {
    id: 'fn.trig.equation.basic',
    skill: 'fn.trig.equation',
    levels: [
      {
        b: -1.2,
        extended: false,
      },
      {
        b: -0.6,
        extended: false,
      },
      {
        b: 0,
        extended: false,
      },
      {
        b: 0.4,
        extended: false,
      },
      {
        b: 0.8,
        extended: false,
      },
      {
        b: 1.3,
        extended: false,
      },
    ],
    format: 'expression',
    facts: false,
  },
]

export const LESSON_SKILLS: readonly string[] = [
  'alg.pow.rational',
  'alg.log.def',
  'alg.log.laws',
  'eq.quad.formula',
  'eq.quad.discriminant',
  'eq.quad.word',
  'eq.ineq.linear',
  'eq.ineq.quadratic',
  'eq.exp.same-base',
  'eq.exp.log',
  'eq.log',
  'seq.arith',
  'seq.geom',
  'seq.sum',
  'seq.geom.infinite',
  'fn.notation',
  'fn.domain',
  'fn.inverse',
  'fn.compose',
  'fn.quad.vertex',
  'fn.quad.zeros',
  'fn.quad.forms',
  'fn.exp.growth',
  'fn.exp.halflife',
  'fn.log.graph',
  'comb.product',
  'comb.permutation',
  'comb.binomial',
  'comb.mixed',
  'trig.ratios',
  'trig.solve-right',
  'trig.apply',
  'trig.unit-circle',
  'trig.sine-rule',
  'trig.cosine-rule',
  'trig.area',
  'calc.int.antiderivative',
  'calc.int.definite',
  'calc.int.area',
  'calc.int.apply',
  'calc.diff.rate',
  'calc.diff.power',
  'calc.diff.tangent',
  'calc.diff.functions',
  'calc.diff.rules',
  'calc.limit.point',
  'calc.limit.infinity',
  'calc.continuity',
  'calc.curve.monotony',
  'calc.curve.extrema',
  'calc.curve.inflection',
  'calc.optimize',
  'vec.coords',
  'vec.length',
  'vec.dot',
  'vec.cross',
  'vec.line',
  'vec.line.position',
  'vec.plane',
  'vec.plane.intersect',
  'fn.power',
  'fn.transform',
  'fn.poly.zeros',
  'fn.poly.division',
  'fn.trig.radian',
  'fn.trig.graph',
  'fn.trig.equation',
]
