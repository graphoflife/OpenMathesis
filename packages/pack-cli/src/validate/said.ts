/**
 * Checks for what a student reads or hears, shared by generators, lessons,
 * summaries and uses cards: names, said text (with its spoken form), rich text
 * and LaTeX, scenes, worked steps (with their sub-steps) and worked examples.
 * `group` caps and merges the issues of one generator or content item.
 */
import {
  checkLocalizedText,
  frenchTypography,
  type Locale,
  type LocalizedText,
} from '@openmathesis/core'
import {
  checkScene,
  describeScene,
  generateInstance,
  isPlainJson,
  parseRich,
  type ExampleRef,
  type Said,
  type Scene,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { isPicture } from '@openmathesis/pictures'
import { describeError, type Ctx } from './context.ts'

/**
 * Names in the pack's declared locales; ß is rejected in de-CH. French spacing in names (which no
 * toolkit sets) is one warning for the pack, counted, with the first name.
 */
export function checkNames(ctx: Ctx, where: string, names: LocalizedText | undefined) {
  const { c, declared: locales } = ctx
  if (!names || typeof names !== 'object') {
    c.error(where, 'names are missing')
    return
  }
  for (const locale of locales) {
    if (typeof names[locale] !== 'string') c.error(where, `name in ${locale} is missing`)
  }
  const declared = Object.fromEntries(
    locales.flatMap((l) => (typeof names[l] === 'string' ? [[l, names[l]]] : [])),
  ) as unknown as LocalizedText
  for (const problem of checkLocalizedText(declared)) c.error(where, `names: ${problem}`)
  const fr = declared['fr-CH']
  if (typeof fr === 'string' && frenchTypography(fr) !== fr)
    c.add('warning', where, `${FRENCH_SPACING} in names, first "${fr}"`, 'names|french-spacing')
}

const FRENCH_SPACING =
  'French spacing (U+202F before ? ! ; and inside « », U+00A0 before :) is missing or wrong'

export function checkSaid(
  ctx: Ctx,
  said: Said | undefined,
  where: string,
  locale: Locale,
  group: string,
) {
  const add = (message: string) =>
    ctx.c.add('error', where, message, `${group}|${locale}|${message}`, group)
  if (!said || typeof said.text !== 'string' || typeof said.spoken !== 'string') {
    add('text or spoken form is missing')
    return
  }
  if (said.text.trim() === '') add('text is empty')
  if (said.spoken.trim() === '') add('spoken text is empty')
  if (/[$\\{}]/.test(said.spoken)) add(`spoken text contains LaTeX: "${said.spoken}"`)
  for (const s of [said.text, said.spoken]) {
    if (/undefined|NaN|\[object Object\]/.test(s))
      add(`text contains "${/undefined|NaN|\[object Object\]/.exec(s)![0]}"`)
    if (locale === 'de-CH' && s.includes('ß')) add('text contains ß')
    if (/\bTODO\b/.test(s)) add('text is an unfinished placeholder (TODO, from omp scaffold)')
  }
  checkFrench(ctx, said.spoken, where, locale, group)
  checkRich(ctx, said.text, where, locale, group)
}

/**
 * French spacing (core `frenchTypography`, the rule of the app's catalogs): `t.say` and `t.msg`
 * apply it, so a miss is text put together outside the messages. One warning per group.
 */
function checkFrench(ctx: Ctx, text: string, where: string, locale: Locale, group: string) {
  if (locale !== 'fr-CH' || frenchTypography(text) === text) return
  ctx.c.add(
    'warning',
    where,
    `${FRENCH_SPACING}: "${text}"`,
    `${group}|${locale}|french-spacing`,
    group,
  )
}

export function checkRich(ctx: Ctx, rich: string, where: string, locale: Locale, group: string) {
  checkFrench(ctx, rich, where, locale, group)
  try {
    for (const part of parseRich(rich)) {
      if (part.kind !== 'math') continue
      checkMath(ctx, part.latex, where, locale, group)
    }
  } catch (error) {
    ctx.c.add(
      'error',
      where,
      `rich text: ${describeError(error)}`,
      `${group}|${locale}|rich`,
      group,
    )
  }
}

export function checkMath(ctx: Ctx, latex: string, where: string, locale: Locale, group: string) {
  const problem = ctx.options.checkLatex?.(latex)
  if (problem)
    ctx.c.add(
      'error',
      where,
      `LaTeX "${latex}": ${problem}`,
      `${group}|${locale}|latex|${problem}`,
      group,
    )
}

export function checkSceneIn(ctx: Ctx, scene: Scene, where: string, locale: Locale, group: string) {
  const problems = checkScene(scene)
  if (scene.type === 'picture') {
    const pictures: readonly { readonly picture?: unknown }[] = Array.isArray(scene.pictures)
      ? scene.pictures
      : []
    for (const entry of pictures) {
      const name = entry?.picture
      if (typeof name === 'string' && !isPicture(name))
        problems.push(`picture: "${name}" is not in the picture set`)
    }
  }
  for (const problem of problems) ctx.c.add('error', where, problem, `${group}|${problem}`, group)
  try {
    describeScene(scene, locale)
  } catch (error) {
    ctx.c.add('error', where, `scene description: ${describeError(error)}`, `${group}|scene`, group)
  }
}

/** Worked steps; sub-steps are explained by their generator, four levels deep at most. */
export function checkSteps(
  ctx: Ctx,
  steps: readonly Step[],
  where: string,
  locale: Locale,
  t: Toolkit,
  group: string,
  depth: number,
) {
  const add = (message: string) => ctx.c.add('error', where, message, `${group}|${message}`, group)
  if (!(steps as unknown) || steps.length === 0) {
    add('explain returned no steps')
    return
  }
  for (const step of steps) {
    checkSaid(ctx, step, where, locale, group)
    if (step.math !== undefined) checkMath(ctx, step.math, where, locale, group)
    if (step.scene) checkSceneIn(ctx, step.scene, where, locale, group)
    if (step.uses !== undefined && !ctx.skills.has(step.uses))
      add(`step uses unknown skill ${step.uses}`)
    if (step.sub) {
      const sub = ctx.generators.get(step.sub.generator)
      if (!sub) add(`sub-step names unknown generator ${step.sub.generator}`)
      else {
        if (sub.skill !== step.sub.skill)
          add(`sub-step skill ${step.sub.skill} is not the skill of ${sub.id}`)
        if (!isPlainJson(step.sub.data)) add('sub-step data is not plain JSON')
        if (depth < 4) {
          try {
            checkSteps(
              ctx,
              sub.explain(step.sub.data, t),
              `${where} › ${sub.id}`,
              locale,
              t,
              group,
              depth + 1,
            )
          } catch (error) {
            add(`sub-step ${sub.id} explain threw: ${describeError(error)}`)
          }
        }
      }
    }
  }
}

/** A worked example in a lesson or a summary. */
export function checkExample(
  ctx: Ctx,
  ref: ExampleRef,
  where: string,
  locale: Locale,
  t: Toolkit,
  group: string,
) {
  const { c } = ctx
  if (ref.intro) checkSaid(ctx, ref.intro, where, locale, group)
  const gen = ctx.generators.get(ref.generator)
  if (!gen) {
    c.error(where, `example names unknown generator ${ref.generator}`)
    return
  }
  if (ref.level < 0 || ref.level >= gen.levels.length) {
    c.error(where, `example names level ${ref.level} of ${gen.id}`)
    return
  }
  if (ref.data !== undefined && !isPlainJson(ref.data))
    c.error(where, 'example data is not plain JSON')
  const data = ref.data ?? generateInstance(gen, ref.level, ref.seed).data
  checkSaid(ctx, gen.render(data, t), where, locale, group)
  checkSteps(ctx, gen.explain(data, t), where, locale, t, group, 0)
}
