/**
 * `omp validate` as a library (PLAN.md section 13; contract:
 * docs/specs/problem-contract.md section 7). Runs every generator for every
 * level and many seeds in every locale and checks the contract. Pure apart from
 * the injected LaTeX check and clock, so tests can run it on fixture packs.
 */
import {
  answerValueOf,
  checkAnswer,
  checkLocalizedText,
  createRng,
  fractionExpr,
  LOCALES,
  mixedExpr,
  NOTATION,
  R,
  evaluateForDisplay,
  parseExpr,
  sameAnswer,
  seedOf,
  toText,
  variablesOf,
  formatNumber,
  normalizeWords,
  SORT_GROUPS_MAX,
  type CompoundPart,
  type AnswerInput,
  type AnswerSpec,
  type AnswerValue,
  type Locale,
  type LocalizedText,
} from '@openmathesis/core'
import {
  checkMessages,
  checkScene,
  createToolkit,
  AREA_ID,
  DECK_MIN_CARDS,
  DOTTED_ID,
  LANG_TAG,
  PACK_ID,
  PACK_VERSION,
  deckGeneratorId,
  TOPIC_ICONS,
  USE_FIELDS,
  USE_PERSPECTIVES,
  describeScene,
  generateInstance,
  inputFor as inputWithKeys,
  isPlainJson,
  packLocales,
  parseRich,
  type AnyGenerator,
  type CardDef,
  type ExampleRef,
  type UseModel,
  type InputSpec,
  type LevelDef,
  type Messages,
  type PackDef,
  type Said,
  type Scene,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { isPicture } from '@openmathesis/pictures'
import { sentencesOf, YOUNG_BEFORE_YEAR, youngReaderIssue } from './readability.ts'
import { parseTheoryNote, theoryFolder } from './theory.ts'

export type IssueLevel = 'error' | 'warning'

export interface Issue {
  readonly level: IssueLevel
  /** Where it happened, e.g. "frac.add.unlike.basic · level 2 · seed 17 · fr-CH". */
  readonly where: string
  readonly message: string
  /**
   * `coverage`: something the pack does not have yet (a lesson, a summary, a theory note) or does
   * not use (a message); `content`: something wrong in what it has. A world's situation pack is
   * checked for content only.
   */
  readonly kind: 'content' | 'coverage'
  /** How often the same problem occurred (other seeds or locales). */
  count: number
}

export interface LevelStats {
  readonly generator: string
  readonly level: number
  readonly seeds: number
  readonly distinct: number
  readonly msPerInstance: number
}

export interface Report {
  readonly issues: readonly Issue[]
  readonly stats: readonly LevelStats[]
  readonly counts: {
    readonly topics: number
    readonly skills: number
    readonly generators: number
    readonly lessons: number
    readonly summaries: number
    readonly uses: number
    readonly decks: number
    readonly cards: number
    readonly skillsWithGenerator: number
    readonly skillsWithLesson: number
    readonly instances: number
  }
}

export interface ValidateOptions {
  /** Seeds per level (default 500). */
  readonly seeds?: number
  readonly locales?: readonly Locale[]
  /** Only these generators (and lessons of their skills). */
  readonly generators?: readonly string[]
  /** Returns an error message if the LaTeX does not render. */
  readonly checkLatex?: (latex: string) => string | undefined
  /** Theory notes by folder name; `required` makes a missing note an error. */
  readonly theory?: { readonly notes: ReadonlyMap<string, string>; readonly required: boolean }
  /** Clock in milliseconds for timing (default: no timing). */
  readonly now?: () => number
  /** Average time budget per instance in ms (all locales); default 20. */
  readonly budgetMs?: number
  /**
   * Packs this one builds on (its `requires`): their areas, skills and
   * generators may be referenced (a topic in a math area, a prerequisite, a
   * sub-step). Their own content is not checked.
   */
  readonly base?: readonly PackDef[]
  /**
   * Warn about messages no generator, lesson, summary or card reads (default
   * true). Off for a pack hosted in the sandbox: its generators read their
   * messages inside the sandbox, out of sight of the tracker.
   */
  readonly unusedMessages?: boolean
}

const TAG_TAIL = /^[a-z0-9]+(-[a-z0-9]+)*$/
/** Words in a card's fact beyond years 1–2 (young readers: `youngReaderIssue`). */
const FACT_WORDS = 20
/** Words in a card's name before the validator warns. */
const CARD_NAME_WORDS = 3
const MAX_DISTINCT_ISSUES_PER_GENERATOR = 25

class Collector {
  readonly issues: Issue[] = []
  private readonly byKey = new Map<string, Issue>()
  private readonly perGenerator = new Map<string, number>()

  add(
    level: IssueLevel,
    where: string,
    message: string,
    key = `${where}|${message}`,
    group = '',
    kind: Issue['kind'] = 'content',
  ) {
    const existing = this.byKey.get(key)
    if (existing) {
      existing.count++
      return
    }
    if (group) {
      const n = (this.perGenerator.get(group) ?? 0) + 1
      this.perGenerator.set(group, n)
      if (n > MAX_DISTINCT_ISSUES_PER_GENERATOR) {
        if (n === MAX_DISTINCT_ISSUES_PER_GENERATOR + 1) {
          this.issues.push({
            level: 'error',
            where: group,
            message: 'too many problems, stopped listing',
            kind: 'content',
            count: 1,
          })
        }
        return
      }
    }
    const issue: Issue = { level, where, message, kind, count: 1 }
    this.byKey.set(key, issue)
    this.issues.push(issue)
  }

  error(where: string, message: string) {
    this.add('error', where, message)
  }

  warn(where: string, message: string) {
    this.add('warning', where, message)
  }

  /** Something the pack does not have or use yet (`Issue.kind` coverage). */
  missing(level: IssueLevel, where: string, message: string) {
    this.add(level, where, message, undefined, '', 'coverage')
  }
}

/** Records which message keys are read, by wrapping each catalog in a proxy. */
function trackMessages(messages: Messages, used: Set<string>): Messages {
  const out: Partial<Record<Locale, Readonly<Record<string, string>>>> = {}
  for (const locale of LOCALES) {
    out[locale] = new Proxy(messages[locale], {
      get(target, key, receiver) {
        if (typeof key === 'string' && Object.hasOwn(target, key)) used.add(key)
        return Reflect.get(target, key, receiver) as unknown
      },
    })
  }
  return out as Messages
}

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

/** Names in the given locales (a pack's declared locales); ß is rejected in de-CH. */
function checkNames(
  c: Collector,
  where: string,
  names: LocalizedText | undefined,
  locales: readonly Locale[] = LOCALES,
) {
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
}

/** A BCP 47 language tag as used for target languages and voices: `nl-NL`, `nl`. */

/** Tile indices that spell `words` (each tile once; equal tiles are interchangeable; case does not count). */
function tileOrder(words: readonly string[], tiles: readonly string[]): number[] {
  const used = new Set<number>()
  return words.map((w) => {
    const word = normalizeWords(w)
    const i = tiles.findIndex((tile, k) => normalizeWords(tile) === word && !used.has(k))
    used.add(i)
    return i
  })
}

/** The input a student would give for an answer value, written as shown in the locale. */
export function inputFor(value: AnswerValue, spec: AnswerSpec, locale: Locale): AnswerInput {
  const notation = NOTATION[locale]
  switch (value.kind) {
    case 'number':
    case 'fraction': {
      const v = value.value
      if (spec.kind === 'fraction') {
        const improper = Math.abs(v.n) > v.d && v.d !== 1
        if (v.n < 0) {
          const e = spec.mixed === 'require' && improper ? mixedExpr(v) : fractionExpr(v)
          return { kind: 'text', text: toText(e, notation) }
        }
        if (spec.mixed === 'require' && improper) {
          const m = R.toMixed(v)
          return { kind: 'fraction', whole: String(m.whole), num: String(m.n), den: String(m.d) }
        }
        return { kind: 'fraction', num: String(v.n), den: String(v.d) }
      }
      if (R.decimalPlaces(v) === undefined) {
        return { kind: 'text', text: toText(fractionExpr(v), notation) }
      }
      const places = spec.kind === 'number' ? spec.places : undefined
      const options =
        places === undefined
          ? {}
          : {
              minFractionDigits: places,
              maxFractionDigits: Math.max(places, R.decimalPlaces(v) ?? 0),
            }
      return { kind: 'text', text: formatNumber(v, notation, options) }
    }
    case 'expression':
      return { kind: 'text', text: toText(value.value, notation) }
    case 'choice':
      return { kind: 'choice', index: value.index }
    case 'quotientRemainder':
      return {
        kind: 'quotientRemainder',
        quotient: String(value.quotient),
        remainder: String(value.remainder),
      }
    case 'point':
      return {
        kind: 'point',
        x: formatNumber(R.fromNumber(value.x), notation),
        y: formatNumber(R.fromNumber(value.y), notation),
      }
    case 'compound':
      return {
        kind: 'compound',
        parts: value.values.map((v) => formatNumber(R.fromNumber(v), notation)),
      }
    case 'sort':
      return { kind: 'sort', groups: value.groups }
    case 'order':
      return { kind: 'order', order: value.order }
    case 'text':
      return { kind: 'text', text: value.text }
    case 'tiles':
      return {
        kind: 'tiles',
        order: tileOrder(value.words, spec.kind === 'tiles' ? spec.tiles : []),
      }
  }
}

const COMPATIBLE: Record<AnswerSpec['kind'], readonly AnswerValue['kind'][]> = {
  number: ['number', 'fraction'],
  fraction: ['number', 'fraction'],
  expression: ['expression'],
  choice: ['choice'],
  quotientRemainder: ['quotientRemainder'],
  point: ['point'],
  compound: ['compound'],
  sort: ['sort'],
  order: ['order'],
  text: ['text'],
  tiles: ['tiles'],
}

const INPUT_FOR_ANSWER: Record<AnswerSpec['kind'], InputSpec['kind']> = {
  number: 'number',
  fraction: 'fraction',
  expression: 'expression',
  choice: 'choice',
  quotientRemainder: 'quotientRemainder',
  point: 'point',
  compound: 'compound',
  sort: 'sort',
  order: 'order',
  text: 'text',
  tiles: 'tiles',
}

function checkSpec(spec: AnswerSpec): string[] {
  const problems: string[] = []
  const rational = (v: unknown) => R.isRational(v) && R.eq(v, R.rat(v.n, v.d))
  switch (spec.kind) {
    case 'number':
      if (!rational(spec.value)) problems.push('answer value is not a normalized rational')
      else if (R.decimalPlaces(spec.value) === undefined) {
        problems.push('a number answer must be a terminating decimal (use kind "fraction")')
      } else if (spec.places !== undefined && (R.decimalPlaces(spec.value) ?? 0) > spec.places) {
        problems.push(`answer has more than ${spec.places} decimal places`)
      }
      break
    case 'fraction':
      if (!rational(spec.value)) problems.push('answer value is not a normalized rational')
      break
    case 'choice':
      if (!Number.isInteger(spec.correct) || spec.correct < 0 || spec.correct >= spec.count) {
        problems.push('choice answer index is out of range')
      }
      break
    case 'quotientRemainder':
      if (spec.remainder < 0 || spec.remainder >= spec.divisor)
        problems.push('remainder must be below the divisor')
      break
    case 'point':
      if (!Number.isFinite(spec.x) || !Number.isFinite(spec.y)) {
        problems.push('point coordinates must be finite numbers')
      }
      break
    case 'compound':
      // Pack code is untrusted JSON: check the shape, not only the type.
      if (!Array.isArray(spec.parts) || spec.parts.length < 2 || spec.parts.length > 3) {
        problems.push('a compound answer has 2 or 3 parts')
      } else {
        for (const part of spec.parts as readonly CompoundPart[]) {
          if (!Number.isFinite(part.value)) problems.push('compound part values must be numbers')
          if (typeof part.unit !== 'string' || part.unit.trim() === '') {
            problems.push('every compound part needs a unit')
          }
        }
      }
      break
    case 'sort': {
      const groups: unknown = spec.groups
      if (!Array.isArray(groups) || groups.length < 3 || groups.length > 8) {
        problems.push('a sort answer has 3 to 8 items')
      } else if (!groups.every((g) => Number.isInteger(g) && g >= 0 && g < SORT_GROUPS_MAX)) {
        problems.push(`sort groups must be indices from 0 to ${SORT_GROUPS_MAX - 1}`)
      }
      break
    }
    case 'order': {
      const order: unknown = spec.order
      if (!Array.isArray(order) || order.length < 3 || order.length > 8) {
        problems.push('an order answer has 3 to 8 items')
      } else if (!isPermutation(order)) {
        problems.push('an order answer must list every item index exactly once')
      }
      break
    }
    case 'text': {
      const accept: unknown = spec.accept
      if (!Array.isArray(accept) || accept.length === 0) {
        problems.push('a text answer needs at least one accepted answer')
        break
      }
      if (!accept.every((a) => typeof a === 'string' && normalizeWords(a) !== ''))
        problems.push('accepted text answers must be non-empty strings')
      else if (new Set(accept.map((a: string) => normalizeWords(a))).size !== accept.length)
        problems.push('an accepted text answer is listed twice')
      const article = spec.article
      if (article !== undefined) {
        if (
          typeof article.article !== 'string' ||
          typeof article.word !== 'string' ||
          !article.article.trim() ||
          !article.word.trim()
        )
          problems.push('a text article needs the article and the word')
        else if (
          typeof accept[0] === 'string' &&
          normalizeWords(accept[0]) !== normalizeWords(`${article.article} ${article.word}`)
        )
          problems.push('the first accepted answer must be the article and the word')
        if (article.articles?.some((a) => normalizeWords(a) === normalizeWords(article.word)))
          problems.push('the word is listed as an article')
      }
      break
    }
    case 'tiles': {
      const tiles: unknown = spec.tiles
      const accept: unknown = spec.accept
      if (
        !Array.isArray(tiles) ||
        tiles.length < 2 ||
        tiles.length > 16 ||
        !tiles.every((t) => typeof t === 'string' && t.trim() !== '' && t === t.trim())
      ) {
        problems.push('a tiles answer has 2 to 16 tiles, each a non-empty word')
        break
      }
      if (!Array.isArray(accept) || accept.length === 0) {
        problems.push('a tiles answer needs at least one accepted sentence')
        break
      }
      for (const sentence of accept as unknown[]) {
        if (!Array.isArray(sentence) || sentence.length === 0) {
          problems.push('an accepted tile sentence must be a non-empty list of words')
          continue
        }
        if (tileOrder(sentence as string[], tiles as string[]).includes(-1))
          problems.push(`the sentence "${sentence.join(' ')}" cannot be built from the tiles`)
      }
      const longest = Math.max(
        ...(accept as unknown[][]).map((a) => (Array.isArray(a) ? a.length : 0)),
      )
      if (tiles.length - longest > 3) problems.push('more than three distractor tiles')
      break
    }
    case 'expression':
      break
  }
  return problems
}

/** True if the array holds 0 … n − 1, each once. */
function isPermutation(order: readonly unknown[]): boolean {
  const seen = new Set<unknown>(order)
  return seen.size === order.length && order.every((i, _, all) => isIndexIn(i, all.length))
}

const isIndexIn = (i: unknown, count: number) =>
  typeof i === 'number' && Number.isInteger(i) && i >= 0 && i < count

/**
 * Problems with the pictures and items of an input: every picture name exists
 * in the picture set; choice pictures parallel the options; sort and order
 * inputs fit their answer (item and group counts, indices).
 */
export function checkPictureInput(input: InputSpec, spec: AnswerSpec): string[] {
  const problems: string[] = []
  const picture = (name: unknown, what: string) => {
    if (name !== undefined && !isPicture(name))
      problems.push(`${what}: ${JSON.stringify(name)} is not in the picture set`)
  }
  const items = (list: unknown, what: string, min: number, max: number) => {
    if (!Array.isArray(list) || list.length < min || list.length > max) {
      problems.push(`${what}: ${min} to ${max} needed`)
      return 0
    }
    for (const item of list as readonly { label?: unknown; picture?: unknown }[]) {
      if (typeof item?.label !== 'string' || item.label.trim() === '')
        problems.push(`${what}: every one needs a label`)
      picture(item?.picture, what)
    }
    return list.length
  }
  switch (input.kind) {
    case 'choice':
      if (input.pictures !== undefined) {
        if (!Array.isArray(input.pictures) || input.pictures.length !== input.options.length)
          problems.push('choice pictures must be parallel to the options')
        else input.pictures.forEach((name) => picture(name, 'choice picture'))
      }
      break
    case 'sort': {
      const n = items(input.items, 'sort items', 3, 8)
      const g = items(input.groups, 'sort groups', 2, SORT_GROUPS_MAX)
      if (spec.kind === 'sort' && n > 0 && g > 0) {
        if (spec.groups.length !== n) problems.push('number of sort items differs from the answer')
        if (spec.groups.some((i) => !isIndexIn(i, g)))
          problems.push('a sort answer names a group the input does not have')
      }
      break
    }
    case 'order': {
      const n = items(input.items, 'order items', 3, 8)
      if (spec.kind === 'order' && n > 0 && spec.order.length !== n)
        problems.push('number of order items differs from the answer')
      break
    }
    default:
      break
  }
  return problems
}

/** Strings under which the answer may appear in the last step. */
/** Forms of the answer a last step may show; a compound answer uses the box's units in the locale. */
function answerForms(spec: AnswerSpec, t: Toolkit, input?: InputSpec): string[] {
  switch (spec.kind) {
    case 'number':
      return [t.latex({ t: 'num', v: spec.value }), t.num(spec.value)]
    case 'fraction':
      return [t.latex(fractionExpr(spec.value)), t.latex(mixedExpr(spec.value))]
    case 'expression':
      return [t.latex(spec.value)]
    case 'quotientRemainder':
      return [String(spec.quotient)]
    case 'compound':
      if (input?.kind === 'compound' && input.layout === 'vector') {
        // A column vector or a point in space: as a pmatrix, or written (1 | 2 | 3).
        const latexNums = spec.parts.map((p) => t.latex({ t: 'num', v: R.fromNumber(p.value) }))
        const textNums = spec.parts.map((p) => t.num(p.value))
        return [
          `\\begin{pmatrix}${latexNums.join('\\\\')}\\end{pmatrix}`,
          ...[latexNums, textNums].flatMap((nums) =>
            ['|', '\\mid', '\\vert', ';', ','].map((sep) => `(${nums.join(sep)})`),
          ),
        ]
      }
      return [
        spec.parts
          .map(
            (p, i) =>
              `${t.num(p.value)}${input?.kind === 'compound' ? (input.units[i] ?? p.unit) : p.unit}`,
          )
          .join(''),
      ]
    case 'point': {
      // (3 | 5) as text or LaTeX, with "|", \mid or \vert between the coordinates; fr and it write
      // (3 ; 5), English (3, 5).
      const coords = (v: number) => [t.num(v), t.latex({ t: 'num', v: R.fromNumber(v) })]
      return coords(spec.x).flatMap((x) =>
        coords(spec.y).flatMap((y) =>
          ['|', '\\mid', '\\vert', ';', ','].map((sep) => `(${x}${sep}${y})`),
        ),
      )
    }
    case 'text':
      return spec.accept.slice(0, 1)
    case 'tiles':
      return spec.accept.slice(0, 1).map((words) => words.join(' '))
    case 'choice':
    case 'sort':
    case 'order':
      return []
  }
}

/** Problems with the units of an input (plain text, one per compound part). */
export function checkInputUnits(input: InputSpec, spec: AnswerSpec): string[] {
  const plain = (text: unknown) =>
    typeof text === 'string' && text.trim() !== '' && !/[$\n]/.test(text)
  const problems: string[] = []
  if ((input.kind === 'number' || input.kind === 'fraction') && input.unit !== undefined) {
    if (!plain(input.unit.text)) problems.push('the unit must be non-empty plain text')
  }
  if (input.kind === 'compound') {
    if (!Array.isArray(input.units) || !input.units.every(plain)) {
      problems.push('compound units must be non-empty plain text')
    } else if (spec.kind === 'compound' && input.units.length !== spec.parts.length) {
      problems.push('number of compound units differs from the answer parts')
    } else if (
      spec.kind === 'compound' &&
      spec.parts.some((p) => p.value < 0) &&
      !input.signed &&
      input.layout !== 'vector'
    ) {
      problems.push('a negative compound part needs signed: true (no minus key)')
    }
  }
  // The keypad (and the keys a keyboard may type) must be able to enter the answer.
  if (input.kind === 'number' && spec.kind === 'number') {
    const negative = spec.value.n < 0
    const whole = spec.value.d === 1
    const keypad = input.keypad ?? 'digits'
    if (negative && (keypad === 'digits' || keypad === 'decimal')) {
      problems.push(`a negative answer needs keypad 'signed' or 'signedDecimal', not '${keypad}'`)
    } else if (!whole && (keypad === 'digits' || keypad === 'signed')) {
      problems.push(`a decimal answer needs keypad 'decimal' or 'signedDecimal', not '${keypad}'`)
    }
  }
  return problems
}

const squeeze = (s: string) => s.replace(/\s+/g, '')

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

export function validatePack(pack: PackDef, options: ValidateOptions = {}): Report {
  const c = new Collector()
  const seeds = options.seeds ?? 500
  // A pack written in fewer locales is checked in those only (docs/specs/pack-format.md).
  const declared = packLocales(pack)
  const asked = (options.locales ?? LOCALES).filter((l) => declared.includes(l))
  const locales = asked.length > 0 ? asked : declared.slice(0, 1)
  const only = options.generators ? new Set(options.generators) : undefined
  const now = options.now
  const budget = options.budgetMs ?? 20
  const stats: LevelStats[] = []
  const usedMessages = new Set<string>()
  const messages = trackMessages(pack.messages, usedMessages)
  const toolkits = new Map(locales.map((l) => [l, createToolkit(l, messages)]))
  const codeTags = new Set<string>()
  let instances = 0

  // Pack, areas, topics, skills ------------------------------------------------------

  const P = `pack ${pack.id}`
  if (!PACK_ID.test(pack.id)) c.error(P, 'id must be 2–40 lowercase letters, digits and hyphens')
  if (!PACK_VERSION.test(pack.version)) c.error(P, 'version must be x.y.z')
  checkNames(c, P, pack.names, declared)
  if (pack.locales !== undefined) {
    const list: unknown = pack.locales
    if (
      !Array.isArray(list) ||
      list.length === 0 ||
      !list.every((l) => (LOCALES as readonly unknown[]).includes(l)) ||
      new Set(list).size !== list.length
    )
      c.error(P, `locales must be distinct app locales (${LOCALES.join(', ')})`)
  }
  if (pack.language !== undefined && !LANG_TAG.test(String(pack.language?.lang)))
    c.error(P, 'language.lang must be a language tag such as nl-NL')

  const base = options.base ?? []
  const areaIds = new Set<string>()
  const baseAreas = new Set(base.flatMap((b) => b.areas.map((a) => a.id)))
  for (const area of pack.areas) {
    if (areaIds.has(area.id)) c.error(`area ${area.id}`, 'duplicate id')
    if (!AREA_ID.test(area.id))
      c.error(`area ${area.id}`, 'id must be lowercase letters, digits and hyphens')
    areaIds.add(area.id)
    checkNames(c, `area ${area.id}`, area.names, declared)
  }

  const baseSkillIds = new Set(base.flatMap((b) => b.skills.map((s) => s.id)))
  const skills = new Map([...base.flatMap((b) => b.skills), ...pack.skills].map((s) => [s.id, s]))
  const topics = new Map(pack.topics.map((t) => [t.id, t]))
  const seenIndexes = new Map<number, string>()
  const seenSkills = new Set<string>()
  for (const skill of pack.skills) {
    const W = `skill ${skill.id}`
    if (seenSkills.has(skill.id)) c.error(W, 'duplicate id')
    if (baseSkillIds.has(skill.id)) c.error(W, 'id is already used by a pack this one builds on')
    seenSkills.add(skill.id)
    if (!DOTTED_ID.test(skill.id)) c.error(W, 'id must be dotted lowercase words')
    if (!Number.isInteger(skill.index) || skill.index < 0)
      c.error(W, 'index must be a natural number')
    const other = seenIndexes.get(skill.index)
    if (other) c.error(W, `index ${skill.index} is also used by ${other}`)
    seenIndexes.set(skill.index, skill.id)
    checkNames(c, W, skill.names, declared)
    const topic = topics.get(skill.topic)
    if (!topic) c.error(W, `unknown topic ${skill.topic}`)
    else if (!topic.skills.includes(skill.id)) c.error(W, `not listed in topic ${topic.id}`)
    if (!(skill.year >= 1 && skill.year < 14)) c.error(W, 'year must be between 1.0 and 13.9')
    for (const p of skill.prerequisites) {
      const pre = skills.get(p)
      if (!pre) c.error(W, `unknown prerequisite ${p}`)
      else if (pre.year > skill.year)
        c.warn(W, `prerequisite ${p} is taught later (year ${pre.year})`)
    }
  }
  // The prerequisite graph must be acyclic.
  const state = new Map<string, 'visiting' | 'done'>()
  const visit = (id: string, path: string[]): void => {
    if (state.get(id) === 'done') return
    if (state.get(id) === 'visiting') {
      c.error(`skill ${id}`, `prerequisite cycle: ${[...path, id].join(' → ')}`)
      return
    }
    state.set(id, 'visiting')
    for (const p of skills.get(id)?.prerequisites ?? []) if (skills.has(p)) visit(p, [...path, id])
    state.set(id, 'done')
  }
  for (const id of skills.keys()) visit(id, [])

  const seenTopics = new Set<string>()
  for (const topic of pack.topics) {
    const W = `topic ${topic.id}`
    if (seenTopics.has(topic.id)) c.error(W, 'duplicate id')
    if (!DOTTED_ID.test(topic.id)) c.error(W, 'id must be dotted lowercase words')
    seenTopics.add(topic.id)
    checkNames(c, W, topic.names, declared)
    if (!(TOPIC_ICONS as readonly string[]).includes(topic.icon)) {
      c.error(W, `unknown icon ${String(topic.icon)} (see TOPIC_ICONS)`)
    }
    if (!areaIds.has(topic.area) && !baseAreas.has(topic.area))
      c.error(W, `unknown area ${topic.area}`)
    const [first, last] = topic.years
    if (!(first >= 1 && first <= last && last <= 13))
      c.error(W, 'years must be [first, last] within 1–13')
    if (topic.skills.length === 0) c.error(W, 'has no skills')
    for (const id of topic.skills) {
      const skill = skills.get(id)
      if (!skill) c.error(W, `unknown skill ${id}`)
      else if (skill.topic !== topic.id) c.error(W, `skill ${id} belongs to topic ${skill.topic}`)
    }
  }

  for (const problem of checkMessages(pack.messages, declared)) c.error('messages', problem)

  // Generators -----------------------------------------------------------------------

  const generators = new Map<string, AnyGenerator>()
  for (const gen of pack.generators) {
    if (generators.has(gen.id)) c.error(`generator ${gen.id}`, 'duplicate id')
    generators.set(gen.id, gen)
  }
  for (const gen of base.flatMap((b) => b.generators)) {
    if (generators.has(gen.id))
      c.error(`generator ${gen.id}`, 'id is already used by a pack this one builds on')
    else generators.set(gen.id, gen)
  }

  const skillFromTag = (tag: string): string | undefined => {
    let best: string | undefined
    for (const id of skills.keys()) {
      if (tag.startsWith(`${id}.`) && (!best || id.length > best.length)) best = id
    }
    return best
  }

  const checkSaid = (said: Said | undefined, where: string, locale: Locale, group: string) => {
    const add = (message: string) =>
      c.add('error', where, message, `${group}|${locale}|${message}`, group)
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
    checkRich(said.text, where, locale, group)
  }

  const checkRich = (rich: string, where: string, locale: Locale, group: string) => {
    try {
      for (const part of parseRich(rich)) {
        if (part.kind !== 'math') continue
        checkMath(part.latex, where, locale, group)
      }
    } catch (error) {
      c.add('error', where, `rich text: ${describeError(error)}`, `${group}|${locale}|rich`, group)
    }
  }

  const checkMath = (latex: string, where: string, locale: Locale, group: string) => {
    const problem = options.checkLatex?.(latex)
    if (problem)
      c.add(
        'error',
        where,
        `LaTeX "${latex}": ${problem}`,
        `${group}|${locale}|latex|${problem}`,
        group,
      )
  }

  const checkSceneIn = (scene: Scene, where: string, locale: Locale, group: string) => {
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
    for (const problem of problems) c.add('error', where, problem, `${group}|${problem}`, group)
    try {
      describeScene(scene, locale)
    } catch (error) {
      c.add('error', where, `scene description: ${describeError(error)}`, `${group}|scene`, group)
    }
  }

  const checkSteps = (
    steps: readonly Step[],
    where: string,
    locale: Locale,
    t: Toolkit,
    group: string,
    depth: number,
  ) => {
    const add = (message: string) => c.add('error', where, message, `${group}|${message}`, group)
    if (!(steps as unknown) || steps.length === 0) {
      add('explain returned no steps')
      return
    }
    for (const step of steps) {
      checkSaid(step, where, locale, group)
      if (step.math !== undefined) checkMath(step.math, where, locale, group)
      if (step.scene) checkSceneIn(step.scene, where, locale, group)
      if (step.uses !== undefined && !skills.has(step.uses))
        add(`step uses unknown skill ${step.uses}`)
      if (step.sub) {
        const sub = generators.get(step.sub.generator)
        if (!sub) add(`sub-step names unknown generator ${step.sub.generator}`)
        else {
          if (sub.skill !== step.sub.skill)
            add(`sub-step skill ${step.sub.skill} is not the skill of ${sub.id}`)
          if (!isPlainJson(step.sub.data)) add('sub-step data is not plain JSON')
          if (depth < 4) {
            try {
              checkSteps(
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
  const checkExample = (
    ref: ExampleRef,
    where: string,
    locale: Locale,
    t: Toolkit,
    group: string,
  ) => {
    if (ref.intro) checkSaid(ref.intro, where, locale, group)
    const gen = generators.get(ref.generator)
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
    checkSaid(gen.render(data, t), where, locale, group)
    checkSteps(gen.explain(data, t), where, locale, t, group, 0)
  }

  for (const gen of pack.generators) {
    if (only && !only.has(gen.id)) continue
    const G = `generator ${gen.id}`
    if (!skills.has(gen.skill)) c.error(G, `unknown skill ${gen.skill}`)
    const levels = gen.levels as readonly LevelDef[]
    if (levels.length === 0 || levels.length > 6) c.error(G, 'must have 1–6 levels')
    else if (levels.length < 3) c.warn(G, 'has fewer than 3 levels')
    levels.forEach((level, i) => {
      if (!Number.isFinite(level.b)) c.error(`${G} · level ${i}`, 'b must be a finite number')
      if (i > 0 && level.b < levels[i - 1]!.b)
        c.warn(`${G} · level ${i}`, 'levels should be ordered easiest first')
      checkNames(c, `${G} · level ${i}`, level.names, declared)
      const voice: unknown = level.needs?.voice
      if (voice !== undefined && (typeof voice !== 'string' || !LANG_TAG.test(voice)))
        c.error(`${G} · level ${i}`, 'needs.voice must be a language tag such as nl-NL')
    })
    const feedbackMissing = new Set<string>()

    for (const [levelIndex, level] of levels.entries()) {
      const distinct = new Set<string>()
      const produced = new Set<string>()
      const start = now?.() ?? 0
      for (let s = 0; s < seeds; s++) {
        const seed = String(s)
        const W = `${G} · level ${levelIndex} · seed ${seed}`
        const fail = (message: string, locale = '') =>
          c.add(
            'error',
            locale ? `${W} · ${locale}` : W,
            message,
            `${gen.id}|${levelIndex}|${message}`,
            gen.id,
          )

        let raw: unknown
        try {
          raw = gen.seeded
            ? gen.seeded(levelIndex, seed)
            : gen.generate(level, createRng(seedOf(gen.id, levelIndex, seed)))
        } catch (error) {
          fail(`generate threw: ${describeError(error)}`)
          continue
        }
        if (!isPlainJson(raw)) fail('generated data is not plain JSON')
        const data = generateInstance(gen, levelIndex, seed).data
        const json = JSON.stringify(data)
        if (JSON.stringify(raw) !== json) fail('generate is not deterministic for the same seed')
        distinct.add(json)
        instances++
        if (gen.factOrder && gen.fact) produced.add(gen.fact(data))

        try {
          for (const problem of gen.check?.(data, level) ?? []) fail(`check: ${problem}`)
        } catch (error) {
          fail(`check threw: ${describeError(error)}`)
        }

        let spec: AnswerSpec
        let bugs: readonly { tag: string; answer: AnswerValue }[]
        try {
          spec = gen.answer(data)
          bugs = gen.bugs?.(data) ?? []
        } catch (error) {
          fail(`answer or bugs threw: ${describeError(error)}`)
          continue
        }
        const specProblems = checkSpec(spec)
        for (const problem of specProblems) fail(problem)
        const correct = answerValueOf(spec)

        // A text answer's article near miss: a tag like a bug's, recognized without the article.
        if (spec.kind === 'text' && spec.article && specProblems.length === 0) {
          const { tag, word } = spec.article
          codeTags.add(tag)
          const owner = skillFromTag(tag)
          if (!owner || !TAG_TAIL.test(tag.slice(owner.length + 1)))
            fail(`article tag "${tag}" is not <skill id>.<kebab-case description>`)
          const verdict = checkAnswer(spec, { kind: 'text', text: word }, bugs)
          if (verdict.verdict !== 'bug' || verdict.tag !== tag)
            fail(`the word without its article is judged ${verdict.verdict}`)
        }

        // Bugs: well-formed, distinct, recognized with their own tag.
        bugs.forEach((bug, i) => {
          codeTags.add(bug.tag)
          const owner = skillFromTag(bug.tag)
          if (!owner || !TAG_TAIL.test(bug.tag.slice(owner.length + 1))) {
            fail(`bug tag "${bug.tag}" is not <skill id>.<kebab-case description>`)
          }
          if (!COMPATIBLE[spec.kind].includes(bug.answer.kind)) {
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
          for (const locale of locales) {
            const verdict = checkAnswer(spec, inputFor(bug.answer, spec, locale), bugs)
            if (verdict.verdict !== 'bug' || verdict.tag !== bug.tag) {
              fail(
                `bug ${bug.tag} is judged ${verdict.verdict}${verdict.verdict === 'bug' ? ` (${verdict.tag})` : ''}`,
                locale,
              )
            }
          }
        })

        for (const locale of locales) {
          const t = toolkits.get(locale)!
          const L = `${W} · ${locale}`
          const verdict = checkAnswer(spec, inputFor(correct, spec, locale), bugs)
          if (verdict.verdict !== 'correct') {
            fail(
              `the correct answer is judged ${verdict.verdict}${verdict.verdict === 'wrongForm' ? ` (${verdict.issue})` : ''}`,
              locale,
            )
          }

          // Prompt.
          let shownInput: InputSpec | undefined
          try {
            const prompt = gen.render(data, t)
            shownInput = prompt.input
            checkSaid(prompt, L, locale, gen.id)
            for (const scene of prompt.scenes ?? []) checkSceneIn(scene, L, locale, gen.id)
            const input = inputWithKeys(prompt.input, spec)
            if (!input || input.kind !== INPUT_FOR_ANSWER[spec.kind]) {
              fail(`input ${input?.kind ?? 'missing'} does not fit answer ${spec.kind}`, locale)
            } else if (input.kind === 'choice') {
              if (spec.kind === 'choice' && input.options.length !== spec.count) {
                fail('number of options differs from the answer count', locale)
              }
              for (const option of input.options) checkRich(option, L, locale, gen.id)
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
                  if (label !== undefined) checkRich(label, L, locale, gen.id)
              }
            } else if (input.kind === 'sort' || input.kind === 'order') {
              for (const problem of checkPictureInput(input, spec)) fail(problem, locale)
              const labelled =
                input.kind === 'sort' ? [...input.items, ...input.groups] : input.items
              for (const item of labelled) {
                if (typeof item?.label === 'string') checkRich(item.label, L, locale, gen.id)
              }
            } else {
              for (const problem of checkInputUnits(input, spec)) fail(problem, locale)
            }
            if (s === 0 && JSON.stringify(gen.render(data, t)) !== JSON.stringify(prompt)) {
              fail('render is not deterministic', locale)
            }
          } catch (error) {
            fail(`render threw: ${describeError(error)}`, locale)
          }

          // Worked solution.
          try {
            const steps = gen.explain(data, t)
            checkSteps(steps, L, locale, t, gen.id, 0)
            const last = steps.at(-1)
            const forms = answerForms(spec, t, shownInput).map(squeeze)
            if (last && forms.length > 0) {
              const shown = squeeze(`${last.text} ${last.math ?? ''}`)
              if (!forms.some((f) => shown.includes(f))) {
                c.add(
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

          // Hints and feedback; short and simple for young readers.
          const young = (skills.get(gen.skill)?.year ?? 99) < YOUNG_BEFORE_YEAR
          const readable = (said: Said, what: string) => {
            const issue = young ? youngReaderIssue(said.text) : undefined
            if (issue) {
              c.add(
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
              checkSaid(hint, L, locale, gen.id)
              readable(hint, 'hint')
            }
            for (const bug of bugs) {
              const said = gen.feedback?.(bug.tag, data, t)
              if (said) {
                checkSaid(said, L, locale, gen.id)
                readable(said, 'feedback')
              } else feedbackMissing.add(bug.tag)
            }
          } catch (error) {
            fail(`hints or feedback threw: ${describeError(error)}`, locale)
          }
        }
      }
      // The order of new facts (PLAN.md 18 C) must name every fact the level asks.
      if (gen.factOrder) {
        const order = new Set(gen.factOrder(level))
        const missing = [...produced].filter((f) => !order.has(f))
        if (missing.length) {
          c.error(
            `${G} · level ${levelIndex}`,
            `factOrder lacks ${missing.slice(0, 3).join(', ')}${missing.length > 3 ? ' …' : ''}`,
          )
        }
      }
      const ms = now ? (now() - start) / Math.max(1, seeds) : 0
      stats.push({
        generator: gen.id,
        level: levelIndex,
        seeds,
        distinct: distinct.size,
        msPerInstance: ms,
      })
      // Pool sizes are reported in the stats, not as warnings: some skills have few problems (bonds to 10).
      if (now && ms > budget) {
        c.warn(
          `${G} · level ${levelIndex}`,
          `${ms.toFixed(1)} ms per instance (budget ${budget} ms)`,
        )
      }
    }
    for (const tag of feedbackMissing) c.warn(G, `no specific feedback for ${tag}`)
  }

  // Lessons --------------------------------------------------------------------------

  const seenLessons = new Set<string>()
  for (const lesson of pack.lessons) {
    const W = `lesson ${lesson.id}`
    if (seenLessons.has(lesson.id)) c.error(W, 'duplicate id')
    seenLessons.add(lesson.id)
    if (!skills.has(lesson.skill)) c.error(W, `unknown skill ${lesson.skill}`)
    checkNames(c, W, lesson.names, declared)
    if (only && !pack.generators.some((g) => only.has(g.id) && g.skill === lesson.skill)) continue
    for (const locale of locales) {
      const t = toolkits.get(locale)!
      const L = `${W} · ${locale}`
      try {
        const cards = lesson.cards(t)
        if (cards.length === 0) c.error(L, 'has no cards')
        for (const card of cards) {
          if (card.kind === 'explain') {
            checkSaid(card.said, L, locale, lesson.id)
            if (card.scene) checkSceneIn(card.scene, L, locale, lesson.id)
            continue
          }
          if (card.kind === 'example') {
            checkExample(card, L, locale, t, lesson.id)
            continue
          }
          checkSaid(card.said, L, locale, lesson.id)
          const gen = generators.get(card.generator)
          if (!gen) c.error(L, `practice card names unknown generator ${card.generator}`)
          else if (card.level < 0 || card.level >= gen.levels.length)
            c.error(L, `practice card names level ${card.level} of ${gen.id}`)
        }
      } catch (error) {
        c.error(L, `cards threw: ${describeError(error)}`)
      }
    }
  }

  // Summaries ------------------------------------------------------------------------

  const summaryTopics = new Set<string>()
  for (const summary of pack.summaries ?? []) {
    const W = `summary ${summary.topic}`
    if (!topics.has(summary.topic)) c.error(W, `unknown topic ${summary.topic}`)
    if (summaryTopics.has(summary.topic)) c.error(W, 'a topic has one summary')
    summaryTopics.add(summary.topic)
    if (only) continue
    for (const locale of locales) {
      const t = toolkits.get(locale)!
      const L = `${W} · ${locale}`
      try {
        const blocks = summary.blocks(t)
        if (blocks.length === 0) c.error(L, 'has no blocks')
        // The page already shows the topic name as its title.
        const first = blocks.find((b) => b.kind === 'heading')
        const name = topics.get(summary.topic)?.names[locale]
        if (first?.kind === 'heading' && name && first.said.text.trim() === name.trim())
          c.warn(L, 'the first heading repeats the topic name, which is the page title')
        for (const block of blocks) {
          switch (block.kind) {
            case 'heading':
            case 'text':
              checkSaid(block.said, L, locale, W)
              break
            case 'rule':
              checkSaid(block.said, L, locale, W)
              if (block.math !== undefined) checkMath(block.math, L, locale, W)
              break
            case 'picture':
              checkSceneIn(block.scene, L, locale, W)
              if (block.said) checkSaid(block.said, L, locale, W)
              break
            case 'example':
              checkExample(block, L, locale, t, W)
              break
            case 'words':
              if (block.items.length === 0) c.error(L, 'words block is empty')
              for (const item of block.items) {
                checkSaid(item.word, L, locale, W)
                checkSaid(item.meaning, L, locale, W)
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

  // Uses ("Wozu?") -------------------------------------------------------------------

  const usesByTopic = new Map<string, Set<string>>()
  const seenUses = new Set<string>()
  for (const use of pack.uses ?? []) {
    const W = `use ${use.id}`
    if (seenUses.has(use.id)) c.error(W, 'duplicate id')
    seenUses.add(use.id)
    if (!DOTTED_ID.test(use.id)) c.error(W, 'id must be dotted lowercase words')
    const topic = topics.get(use.topic)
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
    const kinds = usesByTopic.get(use.topic) ?? new Set<string>()
    kinds.add(use.perspective)
    usesByTopic.set(use.topic, kinds)
    if (only) continue
    for (const locale of locales) {
      const t = toolkits.get(locale)!
      const L = `${W} · ${locale}`
      try {
        const card = use.card(t)
        checkSaid(card.who, L, locale, W)
        checkSaid(card.said, L, locale, W)
        if (card.scene) checkSceneIn(card.scene, L, locale, W)
        if (card.model) {
          for (const problem of checkUseModel(card.model)) c.error(L, `model: ${problem}`)
          checkSaid(card.model.label, L, locale, W)
          for (const line of card.model.lines) checkSaid(line.label, L, locale, W)
        }
        if (!isPlainJson(card)) c.error(L, 'card is not plain JSON')
      } catch (error) {
        c.error(L, `card threw: ${describeError(error)}`)
      }
    }
  }

  // Decks (Lernkarten) ---------------------------------------------------------------

  const seenDecks = new Set<string>()
  const deckTopics = new Set<string>()
  const seenCards = new Set<string>()
  for (const deck of pack.decks ?? []) {
    const W = `deck ${deck.id}`
    if (seenDecks.has(deck.id)) c.error(W, 'duplicate id')
    seenDecks.add(deck.id)
    if (!DOTTED_ID.test(deck.id)) c.error(W, 'id must be dotted lowercase words')
    if (!isPlainJson(deck)) c.error(W, 'is not plain JSON')
    const topic = topics.get(deck.topic)
    if (!topic) c.error(W, `unknown topic ${deck.topic}`)
    else if (deckTopics.has(deck.topic)) c.error(W, `topic ${deck.topic} has another deck`)
    deckTopics.add(deck.topic)
    const skill = skills.get(deck.skill)
    if (!skill) c.error(W, `unknown skill ${deck.skill}`)
    else {
      if (skill.kind !== 'fact') c.error(W, `skill ${deck.skill} must be of kind fact`)
      if (skill.topic !== deck.topic)
        c.error(W, `skill ${deck.skill} is not in topic ${deck.topic}`)
    }
    if (deck.lang !== undefined && !LANG_TAG.test(String(deck.lang)))
      c.error(W, 'lang must be a language tag such as nl-NL')
    const genId = deckGeneratorId(deck)
    const gen = pack.generators.find((g) => g.id === genId)
    if (!gen) c.error(W, `has no generator: add deckGenerator(deck) (id ${genId})`)
    else if (gen.skill !== deck.skill) c.error(W, `generator ${genId} serves ${gen.skill}`)
    const cards: readonly CardDef[] = Array.isArray(deck.cards) ? deck.cards : []
    if (cards.length < DECK_MIN_CARDS)
      c.error(W, `needs at least ${DECK_MIN_CARDS} cards (the wrong options come from the deck)`)
    const young = (topic?.years[0] ?? 99) < YOUNG_BEFORE_YEAR
    const pictures = new Map<string, string>()
    const names = new Map<string, string>()
    for (const card of cards) {
      const C = `card ${card.id}`
      if (seenCards.has(card.id)) c.error(C, 'duplicate id')
      seenCards.add(card.id)
      if (typeof card.id !== 'string' || !DOTTED_ID.test(card.id))
        c.error(C, 'id must be dotted lowercase words')
      if (typeof card.picture !== 'string' || !isPicture(card.picture))
        c.error(C, `picture ${JSON.stringify(card.picture)} is not in the picture set`)
      else {
        const other = pictures.get(card.picture)
        if (other) c.error(C, `has the same picture as ${other}`)
        pictures.set(card.picture, card.id)
      }
      checkNames(c, C, card.names, declared)
      checkNames(c, `${C} · fact`, card.fact, declared)
      for (const locale of declared) {
        const name = card.names?.[locale]
        if (typeof name === 'string' && name.trim() !== '') {
          const key = `${locale}|${name.trim().toLocaleLowerCase(locale)}`
          const other = names.get(key)
          if (other) c.error(C, `has the same name in ${locale} as ${other}: "${name}"`)
          names.set(key, card.id)
          if (sentencesOf(name).flat().length > CARD_NAME_WORDS)
            c.warn(C, `name in ${locale} is long for a card: "${name}"`)
        }
        const fact = card.fact?.[locale]
        if (typeof fact !== 'string' || fact.trim() === '') continue
        const F = `${C} · fact · ${locale}`
        const sentences = sentencesOf(fact)
        if (sentences.length !== 1 || !/[.!?]$/.test(fact.trim()))
          c.error(F, `must be one sentence ending in a full stop: "${fact}"`)
        const issue = young
          ? youngReaderIssue(fact)
          : sentences.flat().length > FACT_WORDS
            ? `${sentences.flat().length} words (at most ${FACT_WORDS})`
            : undefined
        if (issue) c.error(F, `too long${young ? ' for young readers' : ''}: ${issue}: "${fact}"`)
        if (locale === 'de-CH' && fact.includes('ß')) c.error(F, 'contains ß')
      }
      if (card.village !== undefined) {
        const v = card.village as Record<string, unknown>
        if (typeof v !== 'object' || v === null || Array.isArray(v))
          c.error(C, 'village must be { item?, place? }')
        else
          for (const [k, value] of Object.entries(v))
            if (!['item', 'place'].includes(k) || typeof value !== 'string' || value === '')
              c.error(C, `village.${k} must be item or place, a non-empty id`)
      }
      const tags: unknown = card.tags
      if (
        tags !== undefined &&
        (!Array.isArray(tags) || tags.some((tag: unknown) => !TAG_TAIL.test(String(tag))))
      )
        c.error(C, 'tags must be kebab-case words')
    }
  }

  // Coverage -------------------------------------------------------------------------

  const withGenerator = new Set(pack.generators.map((g) => g.skill))
  const withLesson = new Set(pack.lessons.map((l) => l.skill))
  for (const gen of pack.generators) {
    if (!withLesson.has(gen.skill))
      c.missing('warning', `skill ${gen.skill}`, 'has a generator but no lesson')
  }
  if (!only) {
    // Summaries and uses come with the topic's generators (PLAN.md section 12).
    for (const topic of pack.topics) {
      if (!topic.skills.some((id) => withGenerator.has(id))) continue
      const W = `topic ${topic.id}`
      if (!summaryTopics.has(topic.id)) c.missing('warning', W, 'has no summary')
      const kinds = usesByTopic.get(topic.id)
      if (!kinds) c.warn(W, 'has no uses cards')
      else {
        if (!kinds.has('everyday')) c.warn(W, 'has no everyday uses card')
        if (!kinds.has('trade')) c.warn(W, 'has no trade uses card')
      }
    }
    for (const key of options.unusedMessages === false
      ? []
      : Object.keys(pack.messages[locales[0] ?? 'de-CH'])) {
      if (!usedMessages.has(key)) c.missing('warning', 'messages', `"${key}" is never used`)
    }
  }

  // Theory notes ---------------------------------------------------------------------

  if (options.theory) {
    const { notes, required } = options.theory
    const noteTags = new Set<string>()
    const folders = new Set<string>()
    for (const topic of pack.topics) {
      const folder = theoryFolder(topic.id)
      folders.add(folder)
      const W = `theory ${folder}/theory.md`
      const text = notes.get(folder)
      if (text === undefined) {
        c.missing(required ? 'error' : 'warning', W, `topic ${topic.id} has no theory note`)
        continue
      }
      const note = parseTheoryNote(text)
      for (const problem of note.problems) c.error(W, problem)
      if (note.front['topic'] !== topic.id) c.error(W, `front matter topic is not ${topic.id}`)
      if (!['draft', 'reviewed'].includes(String(note.front['status'])))
        c.error(W, 'status must be draft or reviewed')
      const listed = note.front['skills']
      const noteSkills = new Set<string>(typeof listed === 'object' ? listed : [])
      for (const id of noteSkills) if (!skills.has(id)) c.error(W, `names unknown skill ${id}`)
      for (const id of topic.skills) if (!noteSkills.has(id)) c.warn(W, `does not list skill ${id}`)
      for (const tag of note.tags) {
        noteTags.add(tag)
        if (!skillFromTag(tag)) c.error(W, `mistake tag ${tag} names no known skill`)
      }
    }
    for (const folder of notes.keys()) {
      if (!folders.has(folder))
        c.warn(`theory ${folder}/theory.md`, 'belongs to no topic of the pack')
    }
    for (const tag of codeTags) {
      if (!noteTags.has(tag))
        c.missing('warning', `tag ${tag}`, 'is not described in any theory note')
    }
    if (!only) {
      for (const tag of noteTags) {
        const skill = skillFromTag(tag)
        if (skill && withGenerator.has(skill) && !codeTags.has(tag)) {
          c.warn(
            `tag ${tag}`,
            `is listed in a theory note, but no generator of ${skill} produces it`,
          )
        }
      }
    }
  }

  return {
    issues: c.issues,
    stats,
    counts: {
      topics: pack.topics.length,
      skills: pack.skills.length,
      generators: pack.generators.length,
      lessons: pack.lessons.length,
      summaries: pack.summaries?.length ?? 0,
      uses: pack.uses?.length ?? 0,
      decks: pack.decks?.length ?? 0,
      cards: (pack.decks ?? []).reduce(
        (n, d) => n + (Array.isArray(d.cards) ? d.cards.length : 0),
        0,
      ),
      skillsWithGenerator: [...withGenerator].filter((id) => skills.has(id)).length,
      skillsWithLesson: [...withLesson].filter((id) => skills.has(id)).length,
      instances,
    },
  }
}
