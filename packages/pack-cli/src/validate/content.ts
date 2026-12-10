/** Lessons, topic summaries and uses cards ("Wozu?"), in every checked locale. */
import { evaluateForDisplay, parseExpr, R, variablesOf } from '@openmathesis/core'
import {
  DOTTED_ID,
  isPlainJson,
  USE_FIELDS,
  USE_PERSPECTIVES,
  type LessonDef,
  type SummaryDef,
  type UseDef,
  type UseModel,
} from '@openmathesis/pack-sdk'
import { describeError, type Ctx } from './context.ts'
import { checkExample, checkMath, checkNames, checkSaid, checkSceneIn } from './said.ts'

export function checkLessons(ctx: Ctx) {
  const seen = new Set<string>()
  for (const lesson of ctx.pack.lessons) {
    const W = `lesson ${lesson.id}`
    if (seen.has(lesson.id)) ctx.c.error(W, 'duplicate id')
    seen.add(lesson.id)
    checkLesson(ctx, lesson, W)
  }
}

function checkLesson(ctx: Ctx, lesson: LessonDef, W: string) {
  const { c, only } = ctx
  if (!ctx.skills.has(lesson.skill)) c.error(W, `unknown skill ${lesson.skill}`)
  checkNames(ctx, W, lesson.names)
  if (only && !ctx.pack.generators.some((g) => only.has(g.id) && g.skill === lesson.skill)) return
  for (const locale of ctx.locales) {
    const t = ctx.toolkits.get(locale)!
    const L = `${W} · ${locale}`
    try {
      const cards = lesson.cards(t)
      if (cards.length === 0) c.error(L, 'has no cards')
      for (const card of cards) {
        if (card.kind === 'explain') {
          checkSaid(ctx, card.said, L, locale, lesson.id)
          if (card.scene) checkSceneIn(ctx, card.scene, L, locale, lesson.id)
          continue
        }
        if (card.kind === 'example') {
          checkExample(ctx, card, L, locale, t, lesson.id)
          continue
        }
        checkSaid(ctx, card.said, L, locale, lesson.id)
        const gen = ctx.generators.get(card.generator)
        if (!gen) c.error(L, `practice card names unknown generator ${card.generator}`)
        else if (card.level < 0 || card.level >= gen.levels.length)
          c.error(L, `practice card names level ${card.level} of ${gen.id}`)
      }
    } catch (error) {
      c.error(L, `cards threw: ${describeError(error)}`)
    }
  }
}

export function checkSummaries(ctx: Ctx) {
  const seen = new Set<string>()
  for (const summary of ctx.pack.summaries ?? []) {
    const W = `summary ${summary.topic}`
    if (!ctx.topics.has(summary.topic)) ctx.c.error(W, `unknown topic ${summary.topic}`)
    if (seen.has(summary.topic)) ctx.c.error(W, 'a topic has one summary')
    seen.add(summary.topic)
    if (!ctx.only) checkSummary(ctx, summary, W)
  }
}

function checkSummary(ctx: Ctx, summary: SummaryDef, W: string) {
  const { c } = ctx
  for (const locale of ctx.locales) {
    const t = ctx.toolkits.get(locale)!
    const L = `${W} · ${locale}`
    try {
      const blocks = summary.blocks(t)
      if (blocks.length === 0) c.error(L, 'has no blocks')
      // The page already shows the topic name as its title.
      const first = blocks.find((b) => b.kind === 'heading')
      const name = ctx.topics.get(summary.topic)?.names[locale]
      if (first?.kind === 'heading' && name && first.said.text.trim() === name.trim())
        c.warn(L, 'the first heading repeats the topic name, which is the page title')
      for (const block of blocks) {
        switch (block.kind) {
          case 'heading':
          case 'text':
            checkSaid(ctx, block.said, L, locale, W)
            break
          case 'rule':
            checkSaid(ctx, block.said, L, locale, W)
            if (block.math !== undefined) checkMath(ctx, block.math, L, locale, W)
            break
          case 'picture':
            checkSceneIn(ctx, block.scene, L, locale, W)
            if (block.said) checkSaid(ctx, block.said, L, locale, W)
            break
          case 'example':
            checkExample(ctx, block, L, locale, t, W)
            break
          case 'words':
            if (block.items.length === 0) c.error(L, 'words block is empty')
            for (const item of block.items) {
              checkSaid(ctx, item.word, L, locale, W)
              checkSaid(ctx, item.meaning, L, locale, W)
            }
            break
          default:
            c.error(L, `unknown block kind ${String((block as { kind: unknown }).kind)}`)
        }
      }
    } catch (error) {
      c.error(L, `blocks threw: ${describeError(error)}`)
    }
  }
}

export function checkUses(ctx: Ctx) {
  const seen = new Set<string>()
  for (const use of ctx.pack.uses ?? []) {
    const W = `use ${use.id}`
    if (seen.has(use.id)) ctx.c.error(W, 'duplicate id')
    seen.add(use.id)
    checkUse(ctx, use, W)
  }
}

function checkUse(ctx: Ctx, use: UseDef, W: string) {
  const { c } = ctx
  if (!DOTTED_ID.test(use.id)) c.error(W, 'id must be dotted lowercase words')
  const topic = ctx.topics.get(use.topic)
  if (!topic) c.error(W, `unknown topic ${use.topic}`)
  const [first, last] = use.years
  if (!(first >= 1 && first <= last && last <= 13))
    c.error(W, 'years must be [first, last] within 1–13')
  else if (topic && last < topic.years[0])
    c.error(W, `years ${first}–${last} end before the topic is taught`)
  if (!(USE_PERSPECTIVES as readonly string[]).includes(use.perspective))
    c.error(W, `unknown perspective ${String(use.perspective)}`)
  if (!(USE_FIELDS as readonly string[]).includes(use.field))
    c.error(W, `unknown field ${String(use.field)} (see USE_FIELDS)`)
  if (ctx.only) return
  for (const locale of ctx.locales) {
    const t = ctx.toolkits.get(locale)!
    const L = `${W} · ${locale}`
    try {
      const card = use.card(t)
      checkSaid(ctx, card.who, L, locale, W)
      checkSaid(ctx, card.said, L, locale, W)
      if (card.scene) checkSceneIn(ctx, card.scene, L, locale, W)
      if (card.model) {
        for (const problem of checkUseModel(card.model)) c.error(L, `model: ${problem}`)
        checkSaid(ctx, card.model.label, L, locale, W)
        for (const line of card.model.lines) checkSaid(ctx, line.label, L, locale, W)
      }
      if (!isPlainJson(card)) c.error(L, 'card is not plain JSON')
    } catch (error) {
      c.error(L, `card threw: ${describeError(error)}`)
    }
  }
}

/** Problems with a uses card's slider model (PLAN.md section 12). */
export function checkUseModel(model: UseModel): string[] {
  const problems: string[] = []
  const { variable, min, max, step, start } = model
  if (!/^[a-z]$/.test(variable)) problems.push('variable must be one lowercase letter')
  if (![min, max, step, start].every(Number.isFinite)) {
    problems.push('min, max, step and start must be numbers')
    return problems
  }
  if (!(min < max)) problems.push('min must be below max')
  if (!(step > 0)) problems.push('step must be positive')
  else {
    const count = (max - min) / step
    if (Math.abs(count - Math.round(count)) > 1e-9)
      problems.push('max − min must be a multiple of step')
    if (count > 200) problems.push('more than 200 slider positions')
    const at = (start - min) / step
    if (start < min || start > max || Math.abs(at - Math.round(at)) > 1e-9)
      problems.push('start must be a slider position')
  }
  if (model.lines.length === 0) problems.push('has no lines')
  for (const line of model.lines) {
    const parsed = parseExpr(line.expr)
    if (!parsed.ok) {
      problems.push(`"${line.expr}" does not parse`)
      continue
    }
    const others = variablesOf(parsed.value).filter((name) => name !== variable)
    if (others.length) problems.push(`"${line.expr}" uses ${others.join(', ')}`)
    else {
      for (const x of [min, max, start]) {
        try {
          evaluateForDisplay(parsed.value, { [variable]: R.fromNumber(x) })
        } catch (error) {
          problems.push(`"${line.expr}" fails at ${x}: ${describeError(error)}`)
        }
      }
    }
    if (
      line.digits !== undefined &&
      !(Number.isInteger(line.digits) && line.digits >= 0 && line.digits <= 6)
    )
      problems.push('digits must be 0–6')
  }
  return problems
}
