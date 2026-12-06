/**
 * `omp sample`: generated problems as readable text, for reviewing a generator
 * (and for agents that check their own work, PLAN.md section 13).
 */
import {
  answerValueOf,
  toText,
  NOTATION,
  fractionExpr,
  formatNumber,
  R,
  type AnswerValue,
  type Locale,
} from '@openmathesis/core'
import {
  describeScene,
  generateInstance,
  generatorIndex,
  packToolkit,
  problemOf,
  type AnyGenerator,
  type InputSpec,
  type PackDef,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'

export interface SampleOptions {
  readonly levels?: readonly number[]
  readonly seeds: readonly string[]
  readonly locales: readonly Locale[]
  readonly steps?: boolean
}

/** An answer value as plain text in a locale's notation. */
export function valueText(value: AnswerValue, locale: Locale, input?: InputSpec): string {
  const n = NOTATION[locale]
  switch (value.kind) {
    case 'number':
    case 'fraction': {
      // A number answer that terminates reads as a decimal (Fr. 3.75), like the exam's answer key.
      const text =
        value.kind === 'number' && R.decimalPlaces(value.value) !== undefined
          ? formatNumber(value.value, n, { maxFractionDigits: 12 })
          : toText(fractionExpr(value.value), n)
      const unit = input?.kind === 'number' || input?.kind === 'fraction' ? input.unit : undefined
      if (!unit) return text
      return unit.before ? `${unit.text} ${text}` : `${text} ${unit.text}`
    }
    case 'expression':
      return toText(value.value, n)
    case 'choice':
      return `option ${value.index + 1}`
    case 'quotientRemainder':
      return `${value.quotient} R ${value.remainder}`
    case 'point':
      return `(${formatNumber(value.x, n)} | ${formatNumber(value.y, n)})`
    case 'compound': {
      const units = input?.kind === 'compound' ? input.units : []
      return value.values
        .map((v, i) => [formatNumber(v, n), units[i]].filter(Boolean).join(' '))
        .join(' ')
    }
    case 'sort': {
      // "Gemüse: Karotte, Kartoffel | Obst: Apfel"; indices without the input.
      const items = input?.kind === 'sort' ? input.items : []
      const groups = input?.kind === 'sort' ? input.groups : []
      const byGroup = new Map<number, string[]>()
      value.groups.forEach((g, i) => {
        byGroup.set(g, [...(byGroup.get(g) ?? []), items[i]?.label ?? `item ${i + 1}`])
      })
      return [...byGroup.keys()]
        .sort((a, b) => a - b)
        .map((g) => `${groups[g]?.label ?? `group ${g + 1}`}: ${byGroup.get(g)!.join(', ')}`)
        .join(' | ')
    }
    case 'order': {
      const items = input?.kind === 'order' ? input.items : []
      return value.order.map((i) => items[i]?.label ?? `item ${i + 1}`).join(' → ')
    }
    case 'text':
      return value.text
    case 'tiles':
      return value.words.join(' ')
  }
}

/** A label with its picture name: "Kuh [cow]". */
const pictured = (item: { label: string; picture?: string | undefined }) =>
  item.picture ? `${item.label} [${item.picture}]` : item.label

/** Options, units: what the input shows besides its boxes. */
function inputDetail(input: InputSpec): string {
  switch (input.kind) {
    case 'choice':
      return ` (${input.options
        .map((o, i) => pictured({ label: o, picture: input.pictures?.[i] }))
        .join(' | ')})`
    case 'sort':
      return ` (${input.items.map(pictured).join(', ')} into ${input.groups.map(pictured).join(' / ')})`
    case 'order':
      return ` (${input.items.map(pictured).join(', ')})`
    case 'number':
    case 'fraction':
      if (!input.unit) return ''
      return input.unit.before ? ` [${input.unit.text} □]` : ` [□ ${input.unit.text}]`
    case 'compound':
      return ` [${input.units.map((u) => `□ ${u}`).join(' ')}]`
    case 'text':
      return ` [${input.lang}]`
    case 'tiles':
      return ` [${input.lang}] (${input.tiles.map((w) => `[${w}]`).join(' ')})`
    default:
      return ''
  }
}

function stepLines(
  steps: readonly Step[],
  t: Toolkit,
  generators: ReadonlyMap<string, AnyGenerator>,
  indent: string,
): string[] {
  const lines: string[] = []
  steps.forEach((step, i) => {
    lines.push(`${indent}${i + 1}. ${step.text}${step.math ? `   [${step.math}]` : ''}`)
    if (step.scene) lines.push(`${indent}   (${describeScene(step.scene, t.locale)})`)
    if (step.sub) {
      const sub = generators.get(step.sub.generator)
      lines.push(`${indent}   ▸ ${step.sub.skill}`)
      if (sub)
        lines.push(...stepLines(sub.explain(step.sub.data, t), t, generators, `${indent}     `))
    }
  })
  return lines
}

export function sampleText(pack: PackDef, generatorId: string, options: SampleOptions): string {
  const generators = generatorIndex(pack)
  const gen = generators.get(generatorId)
  if (!gen) throw new Error(`unknown generator ${generatorId}`)
  const levels = options.levels ?? gen.levels.map((_, i) => i)
  const out: string[] = []
  for (const level of levels) {
    for (const seed of options.seeds) {
      const instance = generateInstance(gen, level, seed)
      out.push(
        `── ${gen.id} · level ${level} · seed ${seed}`,
        `   data: ${JSON.stringify(instance.data)}`,
      )
      for (const locale of options.locales) {
        const t = packToolkit(pack, locale)
        const problem = problemOf(gen, instance, t)
        out.push(`   [${locale}] ${problem.prompt.text}`)
        out.push(`        spoken: ${problem.prompt.spoken}`)
        for (const scene of problem.prompt.scenes ?? [])
          out.push(`        scene: ${describeScene(scene, locale)}`)
        const input = problem.prompt.input
        const answer = problem.answer
        const also = answer.kind === 'text' || answer.kind === 'tiles' ? answer.accept.slice(1) : []
        out.push(
          `        input: ${input.kind}${inputDetail(input)}` +
            `   answer: ${valueText(answerValueOf(answer), locale, input)}` +
            also.map((a) => ` / ${typeof a === 'string' ? a : a.join(' ')}`).join(''),
        )
        if (answer.kind === 'text' && answer.article)
          out.push(`        article: ${answer.article.article} (near miss ${answer.article.tag})`)
        for (const bug of problem.bugs) {
          const feedback = gen.feedback?.(bug.tag, instance.data, t)
          out.push(
            `        bug ${bug.tag}: ${valueText(bug.answer, locale, input)}${feedback ? ` → ${feedback.text}` : ''}`,
          )
        }
        for (const hint of gen.hints?.(instance.data, t) ?? [])
          out.push(`        hint: ${hint.text}`)
        if (options.steps !== false) {
          out.push(...stepLines(gen.explain(instance.data, t), t, generators, '        '))
        }
      }
      out.push('')
    }
  }
  return out.join('\n')
}
