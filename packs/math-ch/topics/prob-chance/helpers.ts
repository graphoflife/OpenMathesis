/**
 * Shared pieces of prob.chance: urns and spinners as parts of tones, the
 * pattern words for the tones (the theme picks the colours, so a pack names
 * balls and sectors by their pattern: ausgemalt, gestreift, gepunktet, kariert),
 * fractions and first names.
 */
import { E, gcd, type Expr, type Rng } from '@openmathesis/core'
import type { ChanceScene, ChanceTone, Said, TableScene, Toolkit } from '@openmathesis/pack-sdk'
import { fracExpr, reducedExpr } from '../../src/lib.ts'

export type Tone = ChanceTone

/** `count` balls (urn) or equal sectors (spinner) in one tone. */
export interface Part {
  readonly tone: Tone
  readonly count: number
}

export type Device = 'urn' | 'spinner'

export const TONES: readonly Tone[] = ['a', 'b', 'c', 'd']

export const n = (x: number): Expr => E.num(x)
export { fracExpr, reducedExpr }

export const totalOf = (parts: readonly Part[]): number => parts.reduce((s, p) => s + p.count, 0)

export const countOf = (parts: readonly Part[], tone: Tone): number =>
  parts.filter((p) => p.tone === tone).reduce((s, p) => s + p.count, 0)

/** The tones that occur, in order of first appearance. */
export const tonesOf = (parts: readonly Part[]): Tone[] => [
  ...new Set(parts.filter((p) => p.count > 0).map((p) => p.tone)),
]

export const chanceScene = (
  kind: Device,
  parts: readonly Part[],
  conceal = false,
): ChanceScene => ({
  type: 'chance',
  kind,
  parts: parts.filter((p) => p.count > 0).map((p) => ({ tone: p.tone, count: p.count })),
  ...(conceal ? { conceal: true } : {}),
})

export const dieScene = (faces?: readonly number[]): ChanceScene => ({
  type: 'chance',
  kind: 'dice',
  parts: [],
  ...(faces ? { faces } : {}),
})

export const coinScene = (faces?: readonly number[]): ChanceScene => ({
  type: 'chance',
  kind: 'coin',
  parts: [],
  ...(faces ? { faces } : {}),
})

/**
 * The pattern word of a tone with a German adjective ending: '' (ausgemalt),
 * 'e' (ausgemalte Kugel), 'es' (ein ausgemaltes Feld), 'en' (einem ausgemalten
 * Feld). Other languages may use the same word for all.
 */
export const adj = (t: Toolkit, tone: Tone, ending: '' | 'e' | 'es' | 'en' = ''): Said =>
  t.say(ending ? `prob.adj.${ending}` : 'prob.adj', { tone })

/** "eine gestreifte Kugel" / "ein gestreiftes Feld" (accusative singular). */
export const oneThing = (t: Toolkit, device: Device, tone: Tone): Said =>
  t.say(`prob.one.${device}`, { adj: adj(t, tone, device === 'urn' ? 'e' : 'es') })

/** "3 gestreifte Kugeln" / "1 gestreiftes Feld". */
export const things = (t: Toolkit, device: Device, tone: Tone, count: number): Said =>
  t.say(`prob.many.${device}`, {
    count,
    adj: adj(t, tone, device === 'urn' || count !== 1 ? 'e' : 'es'),
  })

/** "Im Säckchen sind 3 ausgemalte, 2 gestreifte und 1 gepunktete Kugel." */
export function contentsSaid(t: Toolkit, device: Device, parts: readonly Part[]): Said {
  const tones = tonesOf(parts)
  const list = tones.map((tone) => things(t, device, tone, countOf(parts, tone)))
  const joined =
    list.length === 1
      ? list[0]!
      : list.length === 2
        ? t.say('prob.and2', { a: list[0]!, b: list[1]! })
        : t.say('prob.and3', { a: list[0]!, b: list[1]!, c: list[2]! })
  return t.say(`prob.contents.${device}`, { list: joined, total: totalOf(parts) })
}

/** The probability f/d, written as is, and reduced when that differs. */
export function probEq(f: number, d: number): Expr | ReturnType<typeof E.eq> {
  return gcd(f, d) > 1 || f === d ? E.eq(fracExpr(f, d), reducedExpr(f, d)) : fracExpr(f, d)
}

/** The prerequisite step "reduce f/d" (frac.reduce) when f/d is a reducible proper fraction. */
export const reduceSub = (f: number, d: number) =>
  f > 0 && f < d && gcd(f, d) > 1
    ? {
        uses: 'frac.reduce',
        sub: { skill: 'frac.reduce', generator: 'frac.reduce.basic', data: { n: f, d } },
      }
    : {}

/** First names of Swiss classes (all language regions). */
export const NAMES: readonly string[] = [
  'Ana',
  'Ben',
  'Chiara',
  'Dario',
  'Elif',
  'Flurin',
  'Gianna',
  'Hugo',
  'Ines',
  'Jonas',
  'Lea',
  'Luca',
  'Mia',
  'Noah',
  'Rahel',
  'Sven',
  'Timo',
  'Yara',
]

/** Split `count` into `runs` positive parts (for sectors that are not side by side). */
export function splitRuns(rng: Rng, count: number, runs: number): number[] {
  if (runs <= 1 || count < runs) return [count]
  const first = rng.int(1, count - runs + 1)
  return [first, ...splitRuns(rng, count - first, runs - 1)]
}

/** Two dice: a 6 × 6 table of the sums, only the cells where `keep` holds filled in. */
export function sumTable(keep: (a: number, b: number) => boolean): TableScene {
  const faces = [1, 2, 3, 4, 5, 6]
  return {
    type: 'table',
    header: ['+', ...faces.map(String)],
    rows: faces.map((a) => [String(a), ...faces.map((b) => (keep(a, b) ? a + b : null))]),
    firstColumnHeader: true,
  }
}

/** A list of numbers for running text: "1, 3, 5". */
export const numList = (t: Toolkit, values: readonly number[]): string =>
  values.map((v) => t.num(v)).join(', ')
