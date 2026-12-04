/**
 * Collected handwriting samples (PLAN.md 9, gate G2): what the collection
 * screen asks a writer to write, and the file it exports. A sample file holds
 * strokes and what they were meant to be; nothing about the writer except a
 * coarse age group and the writing hand, both optional. Training and the
 * acceptance measurement read these files (`pnpm ink train|eval`).
 */
import type { Rng } from '@openmathesis/core'
import type { NumberType } from './read-number.ts'
import { isShape, SHAPES, type Shape } from './shapes.ts'
import type { Guides, Ink, Point } from './types.ts'

export const SAMPLE_FORMAT = 'openmathesis-ink-samples'

export type Prompt =
  | { readonly kind: 'symbol'; readonly shape: Shape }
  /** `text` as it is to be written: digits, "−", "." or ",". */
  | { readonly kind: 'number'; readonly text: string; readonly type: NumberType }
  | { readonly kind: 'expression'; readonly latex: string; readonly variables: readonly string[] }

export interface Sample {
  readonly prompt: Prompt
  readonly ink: Ink
  readonly guides: Guides
  readonly box: { readonly width: number; readonly height: number }
}

export const AGE_GROUPS = ['1-2', '3-4', '5-6', '7-9', '10+', 'adult'] as const
export type AgeGroup = (typeof AGE_GROUPS)[number]
export type Hand = 'left' | 'right'
export type PointerKind = 'pen' | 'touch' | 'mouse'

export interface SampleFile {
  readonly format: typeof SAMPLE_FORMAT
  readonly version: 1
  /** Day of export, YYYY-MM-DD. */
  readonly created: string
  readonly writer: { readonly years?: AgeGroup; readonly hand?: Hand }
  /** The pointer most samples were written with. */
  readonly device: { readonly pointer: PointerKind }
  readonly samples: readonly Sample[]
}

/** The shapes a number prompt is made of, in writing order. */
export function shapesOfText(text: string): Shape[] | undefined {
  const out: Shape[] = []
  for (const ch of text) {
    if (ch >= '0' && ch <= '9') out.push(ch as Shape)
    else if (ch === '−' || ch === '-') out.push('-')
    else if (ch === '.') out.push('dot')
    else if (ch === ',') out.push('comma')
    else return undefined
  }
  return out
}

/** Expressions asked for in a collection round (rendered with KaTeX on the screen). */
export const EXPRESSION_PROMPTS: readonly { latex: string; variables: string[] }[] = [
  { latex: '2x+3', variables: ['x'] },
  { latex: 'x^2', variables: ['x'] },
  { latex: '\\frac{3}{4}', variables: [] },
  { latex: '\\sqrt{16}', variables: [] },
  { latex: '3\\cdot a', variables: ['a'] },
  { latex: '(a+b)^2', variables: ['a', 'b'] },
  { latex: 'y=2x-1', variables: ['x', 'y'] },
  { latex: '12:4', variables: [] },
  { latex: '\\frac{x+1}{2}', variables: ['x'] },
  { latex: '5b-7', variables: ['b'] },
]

/**
 * One round of prompts: every shape once, eight numbers (with many 1s and 7s,
 * the digits that differ most between Swiss and US writing) and four
 * expressions, shuffled within each part. `separator` is the decimal
 * separator of the writer's language.
 */
export function collectionRound(rng: Rng, separator: '.' | ','): Prompt[] {
  const symbols: Prompt[] = rng.shuffle(SHAPES).map((shape) => ({ kind: 'symbol', shape }))
  const digit = () =>
    String(
      rng.weighted([
        [1, 3],
        [7, 3],
        [4, 1],
        [2, 1],
        [3, 1],
        [5, 1],
        [6, 1],
        [8, 1],
        [9, 1],
        [0, 1],
      ]),
    )
  const digits = (n: number) => {
    let s = String(rng.int(1, 9))
    for (let i = 1; i < n; i++) s += digit()
    return s
  }
  const numbers: Prompt[] = [
    { kind: 'number', text: digits(2), type: 'digits' },
    { kind: 'number', text: digits(3), type: 'digits' },
    { kind: 'number', text: digits(4), type: 'digits' },
    { kind: 'number', text: digits(rng.int(2, 5)), type: 'digits' },
    { kind: 'number', text: `${digits(rng.int(1, 2))}${separator}${digits(1)}`, type: 'decimal' },
    {
      kind: 'number',
      text: `${digits(rng.int(1, 3))}${separator}${digit()}${digit()}`,
      type: 'decimal',
    },
    { kind: 'number', text: `−${digits(rng.int(1, 2))}`, type: 'signed' },
    { kind: 'number', text: `−${digits(3)}`, type: 'signed' },
  ]
  const expressions: Prompt[] = rng
    .sample(EXPRESSION_PROMPTS, 4)
    .map((e) => ({ kind: 'expression', latex: e.latex, variables: e.variables }))
  return [...symbols, ...rng.shuffle(numbers), ...expressions]
}

/** Rounds a point for the file: 0.1 px, whole milliseconds, pressure to 0.01. */
export function compactPoint(p: Point): Point {
  return [
    Math.round(p[0] * 10) / 10,
    Math.round(p[1] * 10) / 10,
    Math.round(p[2]),
    Math.round(p[3] * 100) / 100,
  ]
}

export type Checked =
  { readonly ok: true; readonly file: SampleFile } | { readonly ok: false; readonly error: string }

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)
const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)

function checkInk(ink: unknown): boolean {
  return (
    Array.isArray(ink) &&
    ink.every(
      (stroke) =>
        Array.isArray(stroke) &&
        stroke.length > 0 &&
        stroke.every((p) => Array.isArray(p) && p.length === 4 && p.every(isNum)),
    )
  )
}

function checkPrompt(p: unknown): boolean {
  if (!isObject(p)) return false
  if (p['kind'] === 'symbol') return isShape(p['shape'])
  if (p['kind'] === 'number') {
    return (
      typeof p['text'] === 'string' &&
      shapesOfText(p['text']) !== undefined &&
      (p['type'] === 'digits' || p['type'] === 'decimal' || p['type'] === 'signed')
    )
  }
  if (p['kind'] === 'expression') {
    return (
      typeof p['latex'] === 'string' &&
      Array.isArray(p['variables']) &&
      p['variables'].every((v) => typeof v === 'string')
    )
  }
  return false
}

/** Checks a parsed sample file; the error names the first problem. */
export function checkSampleFile(value: unknown): Checked {
  if (!isObject(value)) return { ok: false, error: 'not an object' }
  if (value['format'] !== SAMPLE_FORMAT) return { ok: false, error: 'not a sample file' }
  if (value['version'] !== 1)
    return { ok: false, error: `unknown version ${String(value['version'])}` }
  if (typeof value['created'] !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value['created'])) {
    return { ok: false, error: 'created must be YYYY-MM-DD' }
  }
  const writer = value['writer']
  if (!isObject(writer)) return { ok: false, error: 'writer missing' }
  if (
    writer['years'] !== undefined &&
    !(AGE_GROUPS as readonly unknown[]).includes(writer['years'])
  ) {
    return { ok: false, error: 'unknown age group' }
  }
  if (writer['hand'] !== undefined && writer['hand'] !== 'left' && writer['hand'] !== 'right') {
    return { ok: false, error: 'unknown hand' }
  }
  if (Object.keys(writer).some((k) => k !== 'years' && k !== 'hand')) {
    return { ok: false, error: 'writer may only have years and hand' }
  }
  const device = value['device']
  if (!isObject(device) || !['pen', 'touch', 'mouse'].includes(device['pointer'] as string)) {
    return { ok: false, error: 'device.pointer must be pen, touch or mouse' }
  }
  const samples = value['samples']
  if (!Array.isArray(samples)) return { ok: false, error: 'samples missing' }
  for (let i = 0; i < samples.length; i++) {
    const s: unknown = samples[i]
    if (!isObject(s)) return { ok: false, error: `sample ${i}: not an object` }
    if (!checkPrompt(s['prompt'])) return { ok: false, error: `sample ${i}: bad prompt` }
    if (!checkInk(s['ink'])) return { ok: false, error: `sample ${i}: bad ink` }
    const g = s['guides']
    if (!isObject(g) || !isNum(g['top']) || !isNum(g['baseline']) || g['baseline'] <= g['top']) {
      return { ok: false, error: `sample ${i}: bad guides` }
    }
    const box = s['box']
    if (!isObject(box) || !isNum(box['width']) || !isNum(box['height'])) {
      return { ok: false, error: `sample ${i}: bad box` }
    }
  }
  return { ok: true, file: value as unknown as SampleFile }
}
