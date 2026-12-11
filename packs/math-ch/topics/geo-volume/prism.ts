/**
 * Prisms (theory.md sections 3–6): triangular prism with a right-angled base; any triangle with its
 * height and a labelled slanted side; base area given (V or the length asked); extended: an L-shaped
 * base on squared paper.
 */
import { E, rat, type Rational } from '@openmathesis/core'
import {
  defineGenerator,
  distinctBugs,
  localized,
  numberValue,
  type FigureScene,
  type LevelDef,
  type Scene,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { eq, label, resultStep, times, unit, unitInput } from './helpers.ts'

export type PrismData =
  /** Right-angled triangle with legs g and hg, prism length l. */
  | { readonly form: 'right'; readonly g: number; readonly hg: number; readonly l: number }
  /** Triangle with base g, height hg, apex dx to the left of the right corner; slanted side s. */
  | {
      readonly form: 'slant'
      readonly g: number
      readonly hg: number
      readonly dx: number
      readonly s: number
      readonly l: number
    }
  /** Base area G and length l given, V asked (base-v) or V and G given, l asked (base-h). */
  | { readonly form: 'base-v' | 'base-h'; readonly G: number; readonly l: number }
  /** L-shaped base: a w × h rectangle without its top right cw × ch corner. */
  | {
      readonly form: 'lshape'
      readonly w: number
      readonly h: number
      readonly cw: number
      readonly ch: number
      readonly l: number
    }

type PrismForm = PrismData['form']

interface PrismLevel extends LevelDef {
  readonly forms: readonly PrismForm[]
}

const PRISM_LEVELS: readonly PrismLevel[] = [
  {
    b: -1,
    forms: ['right'],
    names: localized(
      'Rechtwinkliges Dreieck als Grundfläche',
      'Base en triangle rectangle',
      'Base a triangolo rettangolo',
      'Right-angled triangle as base',
      'Triangul rectangular sco basa',
    ),
  },
  {
    b: -0.1,
    forms: ['slant'],
    names: localized(
      'Dreieck mit Höhe',
      'Triangle avec hauteur',
      'Triangolo con altezza',
      'Triangle with its height',
      'Triangul cun autezza',
    ),
  },
  {
    b: 0.6,
    forms: ['base-v', 'base-h'],
    names: localized(
      'Grundfläche gegeben',
      'Aire de la base donnée',
      'Area di base data',
      'Base area given',
      'Surfatscha da basa dada',
    ),
  },
  {
    b: 1.3,
    forms: ['lshape'],
    extended: true,
    names: localized(
      'Zusammengesetzte Grundfläche',
      'Base composée',
      'Base composta',
      'Composite base',
      'Basa cumponida',
    ),
  },
]

/** Integer triples (dx, hg, s) with dx² + hg² = s²: the slanted side is a whole number. */
const TRIPLES: readonly (readonly [number, number, number])[] = [
  [3, 4, 5],
  [4, 3, 5],
  [6, 8, 10],
  [8, 6, 10],
  [5, 12, 13],
  [9, 12, 15],
]

/** Base area of the prism (may be a half). */
function baseArea(d: PrismData): Rational {
  switch (d.form) {
    case 'right':
    case 'slant':
      return rat(d.g * d.hg, 2)
    case 'lshape':
      return rat(d.w * d.h - d.cw * d.ch)
    default:
      return rat(d.G)
  }
}

const volume = (d: PrismData): number => (baseArea(d).n * d.l) / baseArea(d).d

const prismAnswer = (d: PrismData): number => (d.form === 'base-h' ? d.l : volume(d))

/** The base triangle (slant form) or the L-shape on squared paper. */
function baseFigure(d: PrismData, t: Toolkit): FigureScene | undefined {
  if (d.form === 'slant') {
    const x = d.g - d.dx + 1
    return {
      type: 'figure',
      grid: { width: d.g + 2, height: d.hg + 2 },
      items: [
        {
          kind: 'polygon',
          points: [
            [1, 1],
            [d.g + 1, 1],
            [x, d.hg + 1],
          ],
          fill: true,
          sideLabels: [label(t, d.g, 'cm'), label(t, d.s, 'cm'), null],
        },
        {
          kind: 'segment',
          from: [x, 1],
          to: [x, d.hg + 1],
          label: label(t, d.hg, 'cm'),
          dashed: true,
        },
        { kind: 'angle', vertex: [x, 1], from: [d.g + 1, 1], to: [x, d.hg + 1], right: true },
      ],
    }
  }
  if (d.form === 'lshape') {
    const { w, h, cw, ch } = d
    return {
      type: 'figure',
      grid: { width: w + 2, height: h + 2 },
      items: [
        {
          kind: 'polygon',
          points: [
            [1, 1],
            [w + 1, 1],
            [w + 1, h - ch + 1],
            [w - cw + 1, h - ch + 1],
            [w - cw + 1, h + 1],
            [1, h + 1],
          ],
          fill: true,
          sideLabels: [
            label(t, w, 'cm'),
            label(t, h - ch, 'cm'),
            null,
            null,
            label(t, w - cw, 'cm'),
            label(t, h, 'cm'),
          ],
          rightAngles: [0, 1, 2, 4, 5],
        },
      ],
    }
  }
  return undefined
}

function prismScene(d: PrismData, t: Toolkit): Scene {
  if (d.form === 'right' || d.form === 'slant') {
    return {
      type: 'solid',
      kind: 'prism-triangle',
      labels: { a: label(t, d.g, 'cm'), h: label(t, d.hg, 'cm'), c: label(t, d.l, 'cm') },
    }
  }
  return {
    type: 'solid',
    kind: 'prism-triangle',
    labels: { c: d.form === 'base-h' ? '?' : label(t, d.l, 'cm') },
  }
}

export const prismVolumeGenerator = defineGenerator({
  id: 'geo.prism.volume.basic',
  skill: 'geo.prism.volume',
  levels: PRISM_LEVELS,
  generate(level, rng): PrismData {
    const form = rng.pick(level.forms)
    switch (form) {
      case 'right': {
        const g = rng.int(3, 12)
        let hg = rng.int(3, 12)
        if (hg === g) hg = hg === 12 ? 11 : hg + 1
        const l = (g * hg) % 2 === 0 ? rng.int(5, 20) : 2 * rng.int(3, 10)
        return { form, g, hg, l }
      }
      case 'slant': {
        const [dx, hg, s] = rng.pick(TRIPLES)
        const g = dx + rng.int(1, 5)
        const l = (g * hg) % 2 === 0 ? rng.int(5, 20) : 2 * rng.int(3, 10)
        return { form, g, hg, dx, s, l }
      }
      case 'base-v':
      case 'base-h':
        return { form, G: rng.int(6, 60), l: rng.int(3, 15) }
      case 'lshape': {
        const w = rng.int(4, 10)
        const h = rng.int(4, 8)
        return { form, w, h, cw: rng.int(1, w - 2), ch: rng.int(1, h - 2), l: rng.int(5, 20) }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    if (!level.forms.includes(d.form)) problems.push('form not in the level')
    if (!Number.isInteger(volume(d))) problems.push('volume must be a whole number')
    if (d.form === 'slant') {
      if (d.dx * d.dx + d.hg * d.hg !== d.s * d.s) problems.push('slanted side does not fit')
      if (d.dx >= d.g) problems.push('the foot of the height must lie on the base')
      if (d.s === d.hg) problems.push('the slanted side must differ from the height')
    }
    if (d.form === 'lshape' && (d.cw > d.w - 2 || d.ch > d.h - 2 || d.cw < 1 || d.ch < 1))
      problems.push('the cut corner does not fit')
    if (d.l < 3 || d.l > 20) problems.push('length out of range')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(prismAnswer(d)) }),
  bugs(d) {
    const correct = numberValue(prismAnswer(d))
    if (d.form === 'right')
      return distinctBugs(correct, [
        { tag: 'geo.prism.volume.no-half', answer: numberValue(2 * volume(d)) },
      ])
    if (d.form === 'slant') {
      const slant = rat(d.s * d.g * d.l, 2)
      return distinctBugs(correct, [
        { tag: 'geo.prism.volume.no-half', answer: numberValue(2 * volume(d)) },
        { tag: 'geo.prism.volume.slant-side', answer: numberValue(slant) },
      ])
    }
    return []
  },
  render(d, t) {
    const figure = baseFigure(d, t)
    return {
      ...t.say(`geo.prism.volume.prompt.${d.form}`, { ...d, V: volume(d) }),
      scenes:
        d.form === 'lshape' ? [figure!] : figure ? [prismScene(d, t), figure] : [prismScene(d, t)],
      input: { kind: 'number', unit: unitInput(t, d.form === 'base-h' ? 'cm' : 'cm3') },
    }
  },
  explain(d, t): Step[] {
    const K = 'geo.prism.volume.step'
    const cm2 = unit(t, 'cm2')
    const cm3 = unit(t, 'cm3')
    const G = baseArea(d)
    const V = volume(d)
    switch (d.form) {
      case 'right':
      case 'slant': {
        const first = d.form === 'slant' ? [t.say(`${K}.which-height`, { hg: d.hg, s: d.s })] : []
        return [
          ...first,
          t.say(`${K}.triangle`, { eq: eq(E.frac(times(d.g, d.hg), 2), G), u: cm2 }),
          t.say(`${K}.volume`, { eq: eq(times(G, d.l), V), u: cm3 }),
          resultStep(t, 'volume', V, 'cm3'),
        ]
      }
      case 'base-v':
        return [
          t.say(`${K}.volume`, { eq: eq(times(d.G, d.l), V), u: cm3 }),
          resultStep(t, 'volume', V, 'cm3'),
        ]
      case 'base-h':
        return [
          t.say(`${K}.length`, { eq: eq(E.divide(E.num(V), E.num(d.G)), d.l), u: unit(t, 'cm') }),
          resultStep(t, 'length', d.l, 'cm'),
        ]
      case 'lshape': {
        const { w, h, cw, ch } = d
        return [
          t.say(`${K}.lshape`, {
            eq: eq(E.sub(times(w, h), times(cw, ch)), G),
            big: eq(times(w, h), w * h),
            cut: eq(times(cw, ch), cw * ch),
            u: cm2,
          }),
          t.say(`${K}.volume`, { eq: eq(times(G, d.l), V), u: cm3 }),
          resultStep(t, 'volume', V, 'cm3'),
        ]
      }
    }
  },
  hints(d, t) {
    const K = 'geo.prism.volume.hint'
    switch (d.form) {
      case 'right':
        return [t.say(`${K}.layers`), t.say(`${K}.half`)]
      case 'slant':
        return [t.say(`${K}.layers`), t.say(`${K}.height`, { hg: d.hg })]
      case 'base-v':
        return [t.say(`${K}.layers`), t.say(`${K}.multiply`, { G: d.G, l: d.l })]
      case 'base-h':
        return [t.say(`${K}.layers`), t.say(`${K}.divide`, { V: volume(d), G: d.G })]
      case 'lshape':
        return [t.say(`${K}.layers`), t.say(`${K}.lshape`)]
    }
  },
  feedback(tag, d, t) {
    const K = 'geo.prism.volume.feedback'
    if (tag === 'geo.prism.volume.no-half') return t.say(`${K}.no-half`)
    if (tag === 'geo.prism.volume.slant-side' && d.form === 'slant')
      return t.say(`${K}.slant-side`, { s: d.s, hg: d.hg })
    return undefined
  },
})
