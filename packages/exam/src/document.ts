/**
 * The exam as a printable document in one language (PLAN.md 10.2): per
 * variant the problems with the answer space their input asks for, and the
 * solution key with the answer and, if wanted, the short steps. Plain JSON:
 * a renderer (the app's PDF writer, a preview) only lays it out.
 */
import {
  answerValueOf,
  formatNumber,
  fractionExpr,
  mixedExpr,
  NOTATION,
  toLatex,
  type AnswerSpec,
  type Locale,
} from '@openmathesis/core'
import {
  escapeRich,
  layoutPrompt,
  mathRich,
  problemOf,
  type InputUnit,
  type Rich,
  type Scene,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import type { Exam, ExamCatalog, ExamVariantLabel } from './compose.ts'

/** Room for the answer, by the problem's input. */
export type AnswerSpace =
  /** A box on a line, with the labels of the screen ("x =") and its unit ("cm"). */
  | {
      readonly kind: 'box'
      readonly before?: Rich
      readonly after?: Rich
      readonly unit?: InputUnit
    }
  /** Numerator over denominator, with a box for the whole part when mixed. */
  | {
      readonly kind: 'fraction'
      readonly mixed: boolean
      readonly before?: Rich
      readonly unit?: InputUnit
    }
  /**
   * Lines for a term, an equation's working, or words in a target language.
   * `words`: the word tiles to build the sentence from, printed above the line.
   */
  | {
      readonly kind: 'lines'
      readonly rows: number
      readonly before?: Rich
      readonly words?: readonly string[]
    }
  /** Options to tick. */
  | { readonly kind: 'choice'; readonly options: readonly Rich[] }
  /** Quotient and remainder boxes. */
  | { readonly kind: 'quotientRemainder' }
  /** Two small boxes for a point: ( x | y ). */
  | { readonly kind: 'point' }
  /** One small box per part, each followed by its unit: □ m □ cm. */
  | { readonly kind: 'compound'; readonly units: readonly string[] }
  /**
   * Sort: the groups lettered A, B, C, then each item with a small box for the
   * letter of its group. Pictures stay on screen; paper shows the labels.
   */
  | { readonly kind: 'sort'; readonly items: readonly Rich[]; readonly groups: readonly Rich[] }
  /** Order: each item with a small box for its place (1, 2, 3, …). */
  | { readonly kind: 'order'; readonly items: readonly Rich[] }

export interface DocProblem {
  readonly n: number
  readonly points: number
  /** The instruction (rich text). */
  readonly lead: Rich
  /** The calculation on its own line (LaTeX), if the prompt has one. */
  readonly math?: string
  readonly scenes: readonly Scene[]
  readonly space: AnswerSpace
  /** Squared paper for the working (Häuschen): rows of 5 mm, 0 for none. */
  readonly working: number
}

export interface DocSolution {
  readonly n: number
  readonly points: number
  /** The answer as rich text. */
  readonly answer: Rich
  /** Short steps (rich text and display math), empty unless asked for. */
  readonly steps: readonly { readonly text: Rich; readonly math?: string }[]
}

export interface DocVariant {
  readonly label: ExamVariantLabel
  readonly problems: readonly DocProblem[]
  readonly solutions: readonly DocSolution[]
}

export interface ExamDoc {
  readonly title: string
  readonly locale: Locale
  readonly points: number
  /** A worksheet: no points and no marks field, otherwise the same. */
  readonly worksheet: boolean
  /** Several variants: each page names its variant. */
  readonly labelled: boolean
  readonly variants: readonly DocVariant[]
}

export interface DocOptions {
  /** Short steps in the solution key. */
  readonly steps: boolean
  /** A worksheet instead of an exam. */
  readonly worksheet?: boolean
}

/** Rows of squared paper per input kind and level: more for terms and harder levels. */
function workingRows(space: AnswerSpace['kind'], level: number): number {
  const base =
    space === 'lines' ? 3 : space === 'choice' || space === 'sort' || space === 'order' ? 0 : 2
  return base === 0 ? 0 : base + Math.min(level, 2)
}

export function examDocument(
  exam: Exam,
  catalog: ExamCatalog,
  t: Toolkit,
  options: DocOptions,
): ExamDoc {
  const variants = exam.variants.map((variant) => {
    const problems: DocProblem[] = []
    const solutions: DocSolution[] = []
    variant.instances.forEach((instance, i) => {
      const slot = exam.slots[i]!
      const gen = catalog.generators.get(instance.generator)!
      const problem = problemOf(gen, instance, t)
      const layout = layoutPrompt(problem.prompt.text)
      const space = answerSpace(problem.prompt.input)
      problems.push({
        n: slot.n,
        points: slot.points,
        lead: layout.lead,
        ...(layout.math ? { math: layout.math } : {}),
        scenes: problem.prompt.scenes ?? [],
        space,
        working: workingRows(space.kind, instance.level),
      })
      solutions.push({
        n: slot.n,
        points: slot.points,
        answer: answerRich(problem.answer, problem.prompt.input, t.locale),
        steps: options.steps
          ? gen.explain(instance.data, t).map((s) => ({
              text: s.text,
              ...(s.math ? { math: s.math } : {}),
            }))
          : [],
      })
    })
    return { label: variant.label, problems, solutions }
  })
  return {
    title: exam.spec.title,
    locale: t.locale,
    points: exam.slots.reduce((sum, s) => sum + s.points, 0),
    worksheet: !!options.worksheet,
    labelled: variants.length > 1,
    variants,
  }
}

function answerSpace(input: ReturnType<typeof problemOf>['prompt']['input']): AnswerSpace {
  switch (input.kind) {
    case 'number':
      return {
        kind: 'box',
        ...(input.before ? { before: input.before } : {}),
        ...(input.after ? { after: input.after } : {}),
        ...(input.unit ? { unit: input.unit } : {}),
      }
    case 'fraction':
      return {
        kind: 'fraction',
        mixed: !!input.mixed,
        ...(input.before ? { before: input.before } : {}),
        ...(input.unit ? { unit: input.unit } : {}),
      }
    case 'expression':
      return { kind: 'lines', rows: 2, ...(input.before ? { before: input.before } : {}) }
    case 'choice':
      return { kind: 'choice', options: input.options }
    case 'quotientRemainder':
      return { kind: 'quotientRemainder' }
    case 'point':
      return { kind: 'point' }
    case 'compound':
      return { kind: 'compound', units: input.units }
    case 'sort':
      return {
        kind: 'sort',
        items: input.items.map((i) => i.label),
        groups: input.groups.map((g) => g.label),
      }
    case 'order':
      return { kind: 'order', items: input.items.map((i) => i.label) }
    // Words in a target language: written on a line; the tiles are printed to choose from.
    case 'text':
      return { kind: 'lines', rows: 1, ...(input.before ? { before: input.before } : {}) }
    case 'tiles':
      return { kind: 'lines', rows: 1, words: input.tiles }
  }
}

/** A, B, C, … for options and groups. */
const letter = (index: number) => String.fromCharCode(65 + index)

/** The answer in the notation of the locale, as the key prints it. */
export function answerRich(
  spec: AnswerSpec,
  input: ReturnType<typeof problemOf>['prompt']['input'],
  locale: Locale,
): Rich {
  const n = NOTATION[locale]
  const unit = input.kind === 'number' || input.kind === 'fraction' ? input.unit : undefined
  const withUnit = (rich: Rich): Rich =>
    !unit
      ? rich
      : unit.before
        ? `${escapeRich(unit.text)} ${rich}`
        : `${rich} ${escapeRich(unit.text)}`
  switch (spec.kind) {
    case 'number':
      return withUnit(
        mathRich(
          formatNumber(spec.value, n, {
            maxFractionDigits: 12,
            ...(spec.places !== undefined ? { minFractionDigits: spec.places } : {}),
          }),
        ),
      )
    case 'fraction':
      return withUnit(
        mathRich(
          toLatex(spec.mixed === 'require' ? mixedExpr(spec.value) : fractionExpr(spec.value), n),
        ),
      )
    case 'expression':
      return mathRich(toLatex(spec.value, n))
    case 'choice': {
      const option = input.kind === 'choice' ? input.options[spec.correct] : undefined
      return `${letter(spec.correct)}${option ? `: ${option}` : ''}`
    }
    case 'quotientRemainder': {
      const value = answerValueOf(spec)
      return value.kind === 'quotientRemainder'
        ? mathRich(`${value.quotient}\\ \\mathrm{R}\\ ${value.remainder}`)
        : ''
    }
    case 'point':
      return mathRich(`(${formatNumber(spec.x, n)}\\mid ${formatNumber(spec.y, n)})`)
    case 'compound': {
      const units = input.kind === 'compound' ? input.units : spec.parts.map((p) => p.unit)
      return spec.parts
        .map((p, i) => `${mathRich(formatNumber(p.value, n))} ${escapeRich(units[i] ?? p.unit)}`)
        .join(' ')
    }
    case 'sort': {
      // "A (Gemüse): Karotte, Kartoffel; B (Obst): Apfel"
      const items = input.kind === 'sort' ? input.items : []
      const groups = input.kind === 'sort' ? input.groups : []
      return groups
        .map((g, gi) => {
          const members = spec.groups.flatMap((at, i) => (at === gi ? [items[i]?.label ?? ''] : []))
          return members.length ? `${letter(gi)} (${g.label}): ${members.join(', ')}` : ''
        })
        .filter(Boolean)
        .join('; ')
    }
    case 'order': {
      const items = input.kind === 'order' ? input.items : []
      return spec.order.map((i, k) => `${k + 1}. ${items[i]?.label ?? ''}`).join(', ')
    }
    case 'text':
      return escapeRich(spec.accept[0] ?? '')
    case 'tiles':
      return escapeRich((spec.accept[0] ?? []).join(' '))
  }
}
