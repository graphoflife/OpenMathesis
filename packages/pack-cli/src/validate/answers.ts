/**
 * Answers and inputs: the shape of an answer spec, what a student would type
 * for a value, the forms a last step may show the answer in, and whether an
 * input (units, keypad, pictures, items) fits its answer.
 */
import {
  fractionExpr,
  formatNumber,
  mixedExpr,
  normalizeWords,
  NOTATION,
  R,
  SORT_GROUPS_MAX,
  toText,
  type AnswerInput,
  type AnswerSpec,
  type AnswerValue,
  type CompoundPart,
  type Locale,
} from '@openmathesis/core'
import type { InputSpec, Toolkit } from '@openmathesis/pack-sdk'
import { isPicture } from '@openmathesis/pictures'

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

const numeric = (kind: string) => kind === 'number' || kind === 'fraction'

/**
 * True if a value of this kind may stand for an answer of that kind: the same
 * kind, or number and fraction for each other.
 */
export const fitsAnswer = (value: AnswerValue['kind'], answer: AnswerSpec['kind']) =>
  value === answer || (numeric(value) && numeric(answer))

/** Problems with the shape of an answer spec (pack code is untrusted JSON). */
export function checkSpec(spec: AnswerSpec): string[] {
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
    case 'text':
      checkTextSpec(spec, problems)
      break
    case 'tiles':
      checkTilesSpec(spec, problems)
      break
    case 'expression':
      break
  }
  return problems
}

function checkTextSpec(spec: Extract<AnswerSpec, { kind: 'text' }>, problems: string[]) {
  const accept: unknown = spec.accept
  if (!Array.isArray(accept) || accept.length === 0) {
    problems.push('a text answer needs at least one accepted answer')
    return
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
}

function checkTilesSpec(spec: Extract<AnswerSpec, { kind: 'tiles' }>, problems: string[]) {
  const tiles: unknown = spec.tiles
  const accept: unknown = spec.accept
  if (
    !Array.isArray(tiles) ||
    tiles.length < 2 ||
    tiles.length > 16 ||
    !tiles.every((t) => typeof t === 'string' && t.trim() !== '' && t === t.trim())
  ) {
    problems.push('a tiles answer has 2 to 16 tiles, each a non-empty word')
    return
  }
  if (!Array.isArray(accept) || accept.length === 0) {
    problems.push('a tiles answer needs at least one accepted sentence')
    return
  }
  for (const sentence of accept as unknown[]) {
    if (!Array.isArray(sentence) || sentence.length === 0) {
      problems.push('an accepted tile sentence must be a non-empty list of words')
      continue
    }
    if (tileOrder(sentence as string[], tiles as string[]).includes(-1))
      problems.push(`the sentence "${sentence.join(' ')}" cannot be built from the tiles`)
  }
  const longest = Math.max(...(accept as unknown[][]).map((a) => (Array.isArray(a) ? a.length : 0)))
  if (tiles.length - longest > 3) problems.push('more than three distractor tiles')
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

/** Forms of the answer a last step may show; a compound answer uses the box's units in the locale. */
export function answerForms(spec: AnswerSpec, t: Toolkit, input?: InputSpec): string[] {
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
