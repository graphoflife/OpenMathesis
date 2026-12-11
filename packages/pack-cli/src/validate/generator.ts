/**
 * Generators: every level, many seeds, every locale. Per seed the data must be
 * plain JSON and deterministic, the answer well formed, every bug recognized
 * with its own tag, the correct answer judged correct; per locale the prompt,
 * its input, the worked solution, hints and feedback are checked.
 */
import {
  answerValueOf,
  checkAnswer,
  sameAnswer,
  type AnswerSpec,
  type AnswerValue,
  type Locale,
} from '@openmathesis/core'
import {
  drawData,
  generateInstance,
  inputFor as inputWithKeys,
  isPlainJson,
  LANG_TAG,
  type AnyGenerator,
  type InputSpec,
  type LevelDef,
  type Said,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { YOUNG_BEFORE_YEAR, youngReaderIssue } from '../readability.ts'
import {
  answerForms,
  checkInputUnits,
  checkPictureInput,
  checkSpec,
  fitsAnswer,
  inputFor,
} from './answers.ts'
import { describeError, skillFromTag, TAG_TAIL, type Ctx } from './context.ts'
import { checkNames, checkRich, checkSaid, checkSceneIn, checkSteps } from './said.ts'

/** An error of one seed, in one locale if given; merged across the seeds of the level. */
type Fail = (message: string, locale?: string) => void

/** One level of a generator while its seeds run. */
interface LevelRun {
  readonly gen: AnyGenerator
  readonly level: LevelDef
  readonly levelIndex: number
  /** The distinct data generated (as JSON), for the pool size. */
  readonly distinct: Set<string>
  /** The facts the level asks (`gen.fact`), checked against `gen.factOrder`. */
  readonly produced: Set<string>
  /** Bug tags without specific feedback, across the generator's levels. */
  readonly feedbackMissing: Set<string>
}

/** One generated instance: its data, answer and bugs. */
interface Item extends LevelRun {
  /** The seed's number (the seed is its string). */
  readonly s: number
  readonly fail: Fail
  readonly data: unknown
  readonly spec: AnswerSpec
  readonly bugs: readonly { tag: string; answer: AnswerValue }[]
  readonly correct: AnswerValue
}

/** Generator ids are unique, also against the packs this one builds on. */
export function checkGeneratorIds(ctx: Ctx) {
  const seen = new Set<string>()
  for (const gen of ctx.pack.generators) {
    if (seen.has(gen.id)) ctx.c.error(`generator ${gen.id}`, 'duplicate id')
    seen.add(gen.id)
  }
  for (const gen of ctx.base.flatMap((b) => b.generators)) {
    if (seen.has(gen.id))
      ctx.c.error(`generator ${gen.id}`, 'id is already used by a pack this one builds on')
    else seen.add(gen.id)
  }
}

export function checkGenerators(ctx: Ctx) {
  for (const gen of ctx.pack.generators) {
    if (ctx.only && !ctx.only.has(gen.id)) continue
    checkGenerator(ctx, gen)
  }
}

function checkGenerator(ctx: Ctx, gen: AnyGenerator) {
  const { c } = ctx
  const G = `generator ${gen.id}`
  if (!ctx.skills.has(gen.skill)) c.error(G, `unknown skill ${gen.skill}`)
  const levels = gen.levels
  if (levels.length === 0 || levels.length > 6) c.error(G, 'must have 1–6 levels')
  else if (levels.length < 3) c.warn(G, 'has fewer than 3 levels')
  levels.forEach((level, i) => {
    if (!Number.isFinite(level.b)) c.error(`${G} · level ${i}`, 'b must be a finite number')
    if (i > 0 && level.b < levels[i - 1]!.b)
      c.warn(`${G} · level ${i}`, 'levels should be ordered easiest first')
    checkNames(ctx, `${G} · level ${i}`, level.names)
    const voice: unknown = level.needs?.voice
    if (voice !== undefined && (typeof voice !== 'string' || !LANG_TAG.test(voice)))
      c.error(`${G} · level ${i}`, 'needs.voice must be a language tag such as nl-NL')
  })
  const feedbackMissing = new Set<string>()
  for (const [levelIndex, level] of levels.entries()) {
    checkLevel(ctx, {
      gen,
      level,
      levelIndex,
      distinct: new Set(),
      produced: new Set(),
      feedbackMissing,
    })
  }
  for (const tag of feedbackMissing) c.warn(G, `no specific feedback for ${tag}`)
}

function checkLevel(ctx: Ctx, run: LevelRun) {
  const { c, seeds } = ctx
  const { gen, level, levelIndex } = run
  const now = ctx.options.now
  const budget = ctx.options.budgetMs ?? 20
  const W = `generator ${gen.id} · level ${levelIndex}`
  const start = now?.() ?? 0
  for (let s = 0; s < seeds; s++) checkSeed(ctx, run, s)
  // A sampling generator's fallback is hardly ever drawn, so it is checked here (PLAN.md 18 E).
  if (gen.fallback) {
    let data: unknown
    try {
      data = gen.fallback(level)
    } catch (error) {
      c.error(W, `fallback throws: ${describeError(error)}`)
    }
    if (data !== undefined) {
      if (!isPlainJson(data)) c.error(W, 'fallback is not plain JSON')
      for (const problem of gen.check?.(data, level) ?? []) c.error(W, `fallback: ${problem}`)
    }
  }
  // The order of new facts (PLAN.md 18 C) must name every fact the level asks.
  if (gen.factOrder) {
    const order = new Set(gen.factOrder(level))
    const missing = [...run.produced].filter((f) => !order.has(f))
    if (missing.length) {
      c.error(
        W,
        `factOrder lacks ${missing.slice(0, 3).join(', ')}${missing.length > 3 ? ' …' : ''}`,
      )
    }
  }
  const ms = now ? (now() - start) / Math.max(1, seeds) : 0
  ctx.stats.push({
    generator: gen.id,
    level: levelIndex,
    seeds,
    distinct: run.distinct.size,
    msPerInstance: ms,
  })
  // Pool sizes are reported in the stats, not as warnings: some skills have few problems (bonds to 10).
  if (now && ms > budget) c.warn(W, `${ms.toFixed(1)} ms per instance (budget ${budget} ms)`)
}

function checkSeed(ctx: Ctx, run: LevelRun, s: number) {
  const { gen, level, levelIndex } = run
  const seed = String(s)
  const W = `generator ${gen.id} · level ${levelIndex} · seed ${seed}`
  const fail: Fail = (message, locale = '') =>
    ctx.c.add(
      'error',
      locale ? `${W} · ${locale}` : W,
      message,
      `${gen.id}|${levelIndex}|${message}`,
      gen.id,
    )

  let raw: unknown
  try {
    raw = drawData(gen, levelIndex, seed)
  } catch (error) {
    fail(`generate threw: ${describeError(error)}`)
    return
  }
  if (!isPlainJson(raw)) fail('generated data is not plain JSON')
  const data = generateInstance(gen, levelIndex, seed).data
  const json = JSON.stringify(data)
  if (JSON.stringify(raw) !== json) fail('generate is not deterministic for the same seed')
  const repeat = run.distinct.has(json)
  run.distinct.add(json)
  ctx.instances++
  if (gen.factOrder && gen.fact) run.produced.add(gen.fact(data))

  try {
    for (const problem of gen.check?.(data, level) ?? []) fail(`check: ${problem}`)
  } catch (error) {
    fail(`check threw: ${describeError(error)}`)
  }
  // The rest is a pure function of the data: data already checked at this level would only
  // repeat the same findings (a pool of 40 problems is drawn 500 times).
  if (repeat) return

  let spec: AnswerSpec
  let bugs: readonly { tag: string; answer: AnswerValue }[]
  try {
    spec = gen.answer(data)
    bugs = gen.bugs?.(data) ?? []
  } catch (error) {
    fail(`answer or bugs threw: ${describeError(error)}`)
    return
  }
  const specProblems = checkSpec(spec)
  for (const problem of specProblems) fail(problem)
  const item: Item = { ...run, s, fail, data, spec, bugs, correct: answerValueOf(spec) }
  if (specProblems.length === 0) checkArticle(ctx, item)
  checkBugs(ctx, item)
  for (const locale of ctx.locales) {
    const t = ctx.toolkits.get(locale)!
    const L = `${W} · ${locale}`
    checkInstanceAnswer(item, locale)
    const shownInput = checkPrompt(ctx, item, locale, t, L)
    checkSolution(ctx, item, locale, t, L, shownInput)
    checkHints(ctx, item, locale, t, L)
  }
}

/** A tag must be `<skill id>.<kebab-case description>`. */
function isTag(ctx: Ctx, tag: string): boolean {
  const owner = skillFromTag(ctx, tag)
  return !!owner && TAG_TAIL.test(tag.slice(owner.length + 1))
}

/** A text answer's article near miss: a tag like a bug's, recognized without the article. */
function checkArticle(ctx: Ctx, { spec, bugs, fail }: Item) {
  if (spec.kind !== 'text' || !spec.article) return
  const { tag, word } = spec.article
  ctx.codeTags.add(tag)
  if (!isTag(ctx, tag)) fail(`article tag "${tag}" is not <skill id>.<kebab-case description>`)
  const verdict = checkAnswer(spec, { kind: 'text', text: word }, bugs)
  if (verdict.verdict !== 'bug' || verdict.tag !== tag)
    fail(`the word without its article is judged ${verdict.verdict}`)
}

/** Bugs: well-formed, distinct, recognized with their own tag. */
function checkBugs(ctx: Ctx, { spec, bugs, correct, fail }: Item) {
  bugs.forEach((bug, i) => {
    ctx.codeTags.add(bug.tag)
    if (!isTag(ctx, bug.tag)) {
      fail(`bug tag "${bug.tag}" is not <skill id>.<kebab-case description>`)
    }
    if (!fitsAnswer(bug.answer.kind, spec.kind)) {
      fail(`bug ${bug.tag} has kind ${bug.answer.kind}, the answer is ${spec.kind}`)
      return
    }
    if (sameAnswer(bug.answer, correct)) {
      fail(`bug ${bug.tag} gives the correct answer`)
      return
    }
    const earlier = bugs
      .slice(0, i)
      .find((b) => b.answer.kind === bug.answer.kind && sameAnswer(b.answer, bug.answer))
    if (earlier) {
      fail(`bug ${bug.tag} gives the same answer as ${earlier.tag}`)
      return
    }
    for (const locale of ctx.locales) {
      const verdict = checkAnswer(spec, inputFor(bug.answer, spec, locale), bugs)
      if (verdict.verdict !== 'bug' || verdict.tag !== bug.tag) {
        fail(
          `bug ${bug.tag} is judged ${verdict.verdict}${verdict.verdict === 'bug' ? ` (${verdict.tag})` : ''}`,
          locale,
        )
      }
    }
  })
}

/** The correct answer, typed as a student would in the locale, is judged correct. */
function checkInstanceAnswer({ spec, bugs, correct, fail }: Item, locale: Locale) {
  const verdict = checkAnswer(spec, inputFor(correct, spec, locale), bugs)
  if (verdict.verdict !== 'correct') {
    fail(
      `the correct answer is judged ${verdict.verdict}${verdict.verdict === 'wrongForm' ? ` (${verdict.issue})` : ''}`,
      locale,
    )
  }
}

/** The prompt, its scenes and its input; returns the input as rendered (for the last step). */
function checkPrompt(
  ctx: Ctx,
  item: Item,
  locale: Locale,
  t: Toolkit,
  L: string,
): InputSpec | undefined {
  const { gen, data, spec, fail } = item
  let shownInput: InputSpec | undefined
  try {
    const prompt = gen.render(data, t)
    shownInput = prompt.input
    checkSaid(ctx, prompt, L, locale, gen.id)
    for (const scene of prompt.scenes ?? []) checkSceneIn(ctx, scene, L, locale, gen.id)
    checkInput(ctx, item, inputWithKeys(prompt.input, spec), locale, L)
    if (item.s === 0 && JSON.stringify(gen.render(data, t)) !== JSON.stringify(prompt)) {
      fail('render is not deterministic', locale)
    }
  } catch (error) {
    fail(`render threw: ${describeError(error)}`, locale)
  }
  return shownInput
}

/** The input fits the answer: its kind, options, items, tiles, language and units. */
function checkInput(
  ctx: Ctx,
  { gen, spec, fail }: Item,
  input: InputSpec | undefined,
  locale: Locale,
  L: string,
) {
  if (!input || input.kind !== spec.kind) {
    fail(`input ${input?.kind ?? 'missing'} does not fit answer ${spec.kind}`, locale)
  } else if (input.kind === 'choice') {
    if (spec.kind === 'choice' && input.options.length !== spec.count) {
      fail('number of options differs from the answer count', locale)
    }
    for (const option of input.options) checkRich(ctx, option, L, locale, gen.id)
    for (const problem of checkPictureInput(input, spec)) fail(problem, locale)
  } else if (input.kind === 'text' || input.kind === 'tiles') {
    if (!LANG_TAG.test(String(input.lang)))
      fail('the input lang must be a language tag such as nl-NL', locale)
    if (
      input.kind === 'tiles' &&
      spec.kind === 'tiles' &&
      JSON.stringify(input.tiles) !== JSON.stringify(spec.tiles)
    )
      fail('the input tiles differ from the answer tiles', locale)
    if (input.kind === 'text') {
      for (const label of [input.before, input.after])
        if (label !== undefined) checkRich(ctx, label, L, locale, gen.id)
    }
  } else if (input.kind === 'sort' || input.kind === 'order') {
    for (const problem of checkPictureInput(input, spec)) fail(problem, locale)
    const labelled = input.kind === 'sort' ? [...input.items, ...input.groups] : input.items
    for (const item of labelled) {
      if (typeof item?.label === 'string') checkRich(ctx, item.label, L, locale, gen.id)
    }
  } else {
    for (const problem of checkInputUnits(input, spec)) fail(problem, locale)
  }
}

const squeeze = (s: string) => s.replace(/\s+/g, '')

/** The worked solution; its last step shows the answer. */
function checkSolution(
  ctx: Ctx,
  { gen, data, spec, fail }: Item,
  locale: Locale,
  t: Toolkit,
  L: string,
  shownInput: InputSpec | undefined,
) {
  try {
    const steps = gen.explain(data, t)
    checkSteps(ctx, steps, L, locale, t, gen.id, 0)
    const last = steps.at(-1)
    const forms = answerForms(spec, t, shownInput).map(squeeze)
    if (last && forms.length > 0) {
      const shown = squeeze(`${last.text} ${last.math ?? ''}`)
      if (!forms.some((f) => shown.includes(f))) {
        ctx.c.add(
          'warning',
          L,
          'the last step does not show the answer',
          `${gen.id}|last-step`,
          gen.id,
        )
      }
    }
  } catch (error) {
    fail(`explain threw: ${describeError(error)}`, locale)
  }
}

/** Hints and feedback; short and simple for young readers. */
function checkHints(
  ctx: Ctx,
  { gen, data, bugs, fail, feedbackMissing }: Item,
  locale: Locale,
  t: Toolkit,
  L: string,
) {
  const young = (ctx.skills.get(gen.skill)?.year ?? 99) < YOUNG_BEFORE_YEAR
  const readable = (said: Said, what: string) => {
    const issue = young ? youngReaderIssue(said.text) : undefined
    if (issue) {
      ctx.c.add(
        'warning',
        L,
        `${what} too long for young readers: ${issue}: "${said.text}"`,
        // One line per generator and locale (the first example); not capped per generator.
        `${gen.id}|young|${locale}`,
      )
    }
  }
  try {
    for (const hint of gen.hints?.(data, t) ?? []) {
      checkSaid(ctx, hint, L, locale, gen.id)
      readable(hint, 'hint')
    }
    for (const bug of bugs) {
      const said = gen.feedback?.(bug.tag, data, t)
      if (said) {
        checkSaid(ctx, said, L, locale, gen.id)
        readable(said, 'feedback')
      } else feedbackMissing.add(bug.tag)
    }
  } catch (error) {
    fail(`hints or feedback threw: ${describeError(error)}`, locale)
  }
}
