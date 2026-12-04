/**
 * Scenes: declarative pictures and manipulatives (PLAN.md 7.5; catalog:
 * docs/authoring/scene-catalog.md). A generator never draws; it returns one of
 * these JSON objects and the trusted app renders it on screen and as SVG for
 * print. Every scene gets a generated text alternative (`describeScene`).
 *
 * Colours are tones ('a', 'b', 'c'), never colour values: the theme decides.
 */
import { formatNumber, NOTATION, rat, type Locale } from '@openmathesis/core'

export type Tone = 'a' | 'b' | 'c'

/** Zwanzigerfeld: two rows of ten, each split 5 + 5; counters fill row by row. */
export interface TwentyFrameScene {
  readonly type: 'twenty-frame'
  readonly counters: readonly { readonly count: number; readonly tone: Tone }[]
  /** The last `crossedOut` counters are crossed out (taking away). */
  readonly crossedOut?: number
}

/** Number line or empty number line (Rechenstrich) with marks and jumps. */
export interface NumberLineScene {
  readonly type: 'number-line'
  readonly min: number
  readonly max: number
  /** Distance between ticks; ignored when `empty`. */
  readonly tick: number
  /** Label every n-th tick (1 = every tick). */
  readonly labelEvery: number
  /** Rechenstrich: no scale, only the marks and jumps. */
  readonly empty?: boolean
  readonly marks?: readonly { readonly at: number; readonly tone?: Tone; readonly label?: string }[]
  readonly jumps?: readonly {
    readonly from: number
    readonly to: number
    readonly label?: string
  }[]
}

/** Stellenwerttafel: columns by power of ten, e.g. [2, 1, 0] = H Z E, [0, -1, -2] = E z h. */
export interface PlaceValueTableScene {
  readonly type: 'place-value-table'
  readonly places: readonly number[]
  readonly rows: readonly {
    readonly digits: readonly (number | null)[]
    /** Operator shown before the row: '+', '−' or '=' (result row). */
    readonly op?: '+' | '−' | '='
  }[]
}

/** Base-ten blocks: hundreds plates, tens rods, unit cubes, in groups. */
export interface BaseTenBlocksScene {
  readonly type: 'base-ten-blocks'
  readonly groups: readonly {
    readonly hundreds: number
    readonly tens: number
    readonly ones: number
    readonly tone?: Tone
  }[]
}

/** Fraction bars of equal length, one under the other. */
export interface FractionBarsScene {
  readonly type: 'fraction-bars'
  readonly bars: readonly {
    readonly parts: number
    readonly shaded: number
    readonly tone?: Tone
  }[]
}

/** Balance scale with variable boxes and unit weights on both sides (equations). */
export interface BalanceScaleScene {
  readonly type: 'balance-scale'
  readonly variable: string
  readonly left: { readonly x: number; readonly units: number }
  readonly right: { readonly x: number; readonly units: number }
}

export type Scene =
  | TwentyFrameScene
  | NumberLineScene
  | PlaceValueTableScene
  | BaseTenBlocksScene
  | FractionBarsScene
  | BalanceScaleScene

export type SceneType = Scene['type']

export const SCENE_TYPES: readonly SceneType[] = [
  'twenty-frame',
  'number-line',
  'place-value-table',
  'base-ten-blocks',
  'fraction-bars',
  'balance-scale',
]

/** Problems with a scene's data (negative counts, too many counters, …). */
export function checkScene(scene: Scene): string[] {
  const problems: string[] = []
  const natural = (n: number, what: string) => {
    if (!Number.isInteger(n) || n < 0)
      problems.push(`${scene.type}: ${what} must be a natural number`)
  }
  switch (scene.type) {
    case 'twenty-frame': {
      scene.counters.forEach((c) => natural(c.count, 'count'))
      const total = scene.counters.reduce((sum, c) => sum + c.count, 0)
      if (total > 20) problems.push('twenty-frame: more than 20 counters')
      if ((scene.crossedOut ?? 0) > total)
        problems.push('twenty-frame: crosses out more than shown')
      break
    }
    case 'number-line':
      if (!(scene.max > scene.min)) problems.push('number-line: max must be above min')
      if (!scene.empty && !(scene.tick > 0)) problems.push('number-line: tick must be positive')
      if (!scene.empty && (scene.max - scene.min) / scene.tick > 200) {
        problems.push('number-line: more than 200 ticks')
      }
      for (const m of scene.marks ?? []) {
        if (m.at < scene.min || m.at > scene.max) problems.push('number-line: mark outside range')
      }
      for (const j of scene.jumps ?? []) {
        for (const at of [j.from, j.to]) {
          if (at < scene.min || at > scene.max) problems.push('number-line: jump outside range')
        }
      }
      break
    case 'place-value-table':
      for (const row of scene.rows) {
        if (row.digits.length !== scene.places.length)
          problems.push('place-value-table: row length')
        row.digits.forEach((d) => {
          if (d !== null && (!Number.isInteger(d) || d < 0 || d > 9)) {
            problems.push('place-value-table: digits are 0–9')
          }
        })
      }
      break
    case 'base-ten-blocks':
      for (const g of scene.groups) {
        natural(g.hundreds, 'hundreds')
        natural(g.tens, 'tens')
        natural(g.ones, 'ones')
      }
      break
    case 'fraction-bars':
      for (const bar of scene.bars) {
        natural(bar.parts, 'parts')
        natural(bar.shaded, 'shaded')
        if (bar.parts < 1 || bar.parts > 60) problems.push('fraction-bars: 1–60 parts')
        if (bar.shaded > bar.parts) problems.push('fraction-bars: more shaded than parts')
      }
      break
    case 'balance-scale':
      for (const side of [scene.left, scene.right]) {
        natural(side.x, 'x')
        natural(side.units, 'units')
      }
      break
  }
  return problems
}

// Text alternatives ------------------------------------------------------------------

type Describe = {
  twentyFrame(groups: number[], crossed: number): string
  numberLine(min: string, max: string, marks: string[], jumps: [string, string][]): string
  placeValue(places: string[], rows: string[]): string
  blocks(groups: [number, number, number][]): string
  fractionBars(bars: [number, number][]): string
  balance(left: string, right: string): string
  placeNames: Record<number, string>
}

const join = (items: string[], and: string): string =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} ${and} ${items.at(-1)}`

/** "1 box", "3 boxes". */
const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`

/** Hundreds, tens and ones of a block group, leaving out empty places ("0" when all are empty). */
const placeParts = (
  [h, t, o]: [number, number, number],
  names: [[string, string], [string, string], [string, string]],
  and: string,
): string =>
  join(
    [h, t, o].flatMap((n, i) => (n ? [count(n, names[i]![0], names[i]![1])] : [])),
    and,
  ) || '0'

const DESCRIBE: Record<Locale, Describe> = {
  'de-CH': {
    twentyFrame: (g, c) =>
      `Zwanzigerfeld mit ${join(g.map(String), 'und')} Plättchen` +
      (c ? `, davon ${c} durchgestrichen` : ''),
    numberLine: (min, max, marks, jumps) =>
      `Zahlenstrahl von ${min} bis ${max}` +
      (marks.length ? `, markiert: ${marks.join(', ')}` : '') +
      (jumps.length ? `, Sprünge: ${jumps.map(([a, b]) => `von ${a} nach ${b}`).join(', ')}` : ''),
    placeValue: (places, rows) => `Stellenwerttafel mit ${places.join(', ')}: ${rows.join('; ')}`,
    blocks: (g) =>
      `Zehnersystem-Material: ${join(
        g.map((p) =>
          placeParts(
            p,
            [
              ['Hunderter', 'Hunderter'],
              ['Zehner', 'Zehner'],
              ['Einer', 'Einer'],
            ],
            'und',
          ),
        ),
        'und',
      )}`,
    fractionBars: (b) =>
      `Bruchstreifen: ${b.map(([p, s]) => `${s} von ${p} Teilen gefärbt`).join('; ')}`,
    balance: (l, r) => `Waage im Gleichgewicht: links ${l}, rechts ${r}`,
    placeNames: {
      3: 'Tausender',
      2: 'Hunderter',
      1: 'Zehner',
      0: 'Einer',
      [-1]: 'Zehntel',
      [-2]: 'Hundertstel',
      [-3]: 'Tausendstel',
    },
  },
  'fr-CH': {
    twentyFrame: (g, c) =>
      `Cadre de vingt avec ${join(g.map(String), 'et')} ${g.reduce((a, b) => a + b, 0) === 1 ? 'jeton' : 'jetons'}` +
      (c ? `, dont ${c} ${c === 1 ? 'barré' : 'barrés'}` : ''),
    numberLine: (min, max, marks, jumps) =>
      `Droite numérique de ${min} à ${max}` +
      (marks.length ? `, marqués\u00a0: ${marks.join(', ')}` : '') +
      (jumps.length ? `, sauts\u00a0: ${jumps.map(([a, b]) => `de ${a} à ${b}`).join(', ')}` : ''),
    placeValue: (places, rows) =>
      `Tableau de numération avec ${places.join(', ')}\u00a0: ${rows.join('\u202f; ')}`,
    blocks: (g) =>
      `Matériel en base dix\u00a0: ${join(
        g.map((p) =>
          placeParts(
            p,
            [
              ['centaine', 'centaines'],
              ['dizaine', 'dizaines'],
              ['unité', 'unités'],
            ],
            'et',
          ),
        ),
        'et',
      )}`,
    fractionBars: (b) =>
      `Bandes de fractions\u00a0: ${b.map(([p, s]) => `${s} ${s < 2 ? 'part colorée' : 'parts colorées'} sur ${p}`).join('\u202f; ')}`,
    balance: (l, r) => `Balance en équilibre\u00a0: à gauche ${l}, à droite ${r}`,
    placeNames: {
      3: 'milliers',
      2: 'centaines',
      1: 'dizaines',
      0: 'unités',
      [-1]: 'dixièmes',
      [-2]: 'centièmes',
      [-3]: 'millièmes',
    },
  },
  'it-CH': {
    twentyFrame: (g, c) =>
      `Tabella del venti con ${join(g.map(String), 'e')} ${g.reduce((a, b) => a + b, 0) === 1 ? 'gettone' : 'gettoni'}` +
      (c ? `, di cui ${c} ${c === 1 ? 'barrato' : 'barrati'}` : ''),
    numberLine: (min, max, marks, jumps) =>
      `Retta dei numeri da ${min} a ${max}` +
      (marks.length ? `, segnati: ${marks.join(', ')}` : '') +
      (jumps.length ? `, salti: ${jumps.map(([a, b]) => `da ${a} a ${b}`).join(', ')}` : ''),
    placeValue: (places, rows) =>
      `Tabella dei valori posizionali con ${places.join(', ')}: ${rows.join('; ')}`,
    blocks: (g) =>
      `Materiale in base dieci: ${join(
        g.map((p) =>
          placeParts(
            p,
            [
              ['centinaio', 'centinaia'],
              ['decina', 'decine'],
              ['unità', 'unità'],
            ],
            'e',
          ),
        ),
        'e',
      )}`,
    fractionBars: (b) =>
      `Strisce delle frazioni: ${b.map(([p, s]) => `${s} ${s === 1 ? 'parte colorata' : 'parti colorate'} su ${p}`).join('; ')}`,
    balance: (l, r) => `Bilancia in equilibrio: a sinistra ${l}, a destra ${r}`,
    placeNames: {
      3: 'migliaia',
      2: 'centinaia',
      1: 'decine',
      0: 'unità',
      [-1]: 'decimi',
      [-2]: 'centesimi',
      [-3]: 'millesimi',
    },
  },
  en: {
    twentyFrame: (g, c) =>
      `Twenty frame with ${join(g.map(String), 'and')} ${g.reduce((a, b) => a + b, 0) === 1 ? 'counter' : 'counters'}` +
      (c ? `, ${c} of them crossed out` : ''),
    numberLine: (min, max, marks, jumps) =>
      `Number line from ${min} to ${max}` +
      (marks.length ? `, marked: ${marks.join(', ')}` : '') +
      (jumps.length ? `, jumps: ${jumps.map(([a, b]) => `from ${a} to ${b}`).join(', ')}` : ''),
    placeValue: (places, rows) => `Place value chart with ${places.join(', ')}: ${rows.join('; ')}`,
    blocks: (g) =>
      `Base-ten blocks: ${join(
        g.map((p) =>
          placeParts(
            p,
            [
              ['hundred', 'hundreds'],
              ['ten', 'tens'],
              ['one', 'ones'],
            ],
            'and',
          ),
        ),
        'and',
      )}`,
    fractionBars: (b) =>
      `Fraction bars: ${b.map(([p, s]) => `${s} of ${p} parts shaded`).join('; ')}`,
    balance: (l, r) => `Balanced scale: left ${l}, right ${r}`,
    placeNames: {
      3: 'thousands',
      2: 'hundreds',
      1: 'tens',
      0: 'ones',
      [-1]: 'tenths',
      [-2]: 'hundredths',
      [-3]: 'thousandths',
    },
  },
  // Romansh texts are AI-written and unreviewed (gate G4).
  rm: {
    twentyFrame: (g, c) =>
      `Champ da ventg cun ${join(g.map(String), 'e')} ${g.reduce((a, b) => a + b, 0) === 1 ? 'plattina' : 'plattinas'}` +
      (c ? `, da quellas ${c} stritgadas` : ''),
    numberLine: (min, max, marks, jumps) =>
      `Lingia da numers da ${min} fin ${max}` +
      (marks.length ? `, marcà: ${marks.join(', ')}` : '') +
      (jumps.length ? `, sigls: ${jumps.map(([a, b]) => `da ${a} fin ${b}`).join(', ')}` : ''),
    placeValue: (places, rows) =>
      `Tabella da las posiziuns cun ${places.join(', ')}: ${rows.join('; ')}`,
    blocks: (g) =>
      `Material decimal: ${join(
        g.map((p) =>
          placeParts(
            p,
            [
              ['tschientaner', 'tschientaners'],
              ['diescher', 'dieschers'],
              ['unitad', 'unitads'],
            ],
            'e',
          ),
        ),
        'e',
      )}`,
    fractionBars: (b) =>
      `Strivlas da fracziuns: ${b.map(([p, s]) => `${s} da ${p} parts colurads`).join('; ')}`,
    balance: (l, r) => `Stadera en equiliber: a sanestra ${l}, a dretga ${r}`,
    placeNames: {
      3: 'millers',
      2: 'tschientaners',
      1: 'dieschers',
      0: 'unitads',
      [-1]: 'decims',
      [-2]: 'tschientavels',
      [-3]: 'millavels',
    },
  },
}

const side =
  (box: [string, string], weight: [string, string], and: string, nothing: string) =>
  (x: number, u: number, v: string): string =>
    join(
      [x ? `${count(x, ...box)} ${v}` : '', u ? count(u, ...weight) : ''].filter(Boolean),
      and,
    ) || nothing

const SIDE: Record<Locale, (x: number, units: number, v: string) => string> = {
  'de-CH': side(['Kiste', 'Kisten'], ['Gewicht', 'Gewichte'], 'und', 'nichts'),
  'fr-CH': side(['boîte', 'boîtes'], ['poids', 'poids'], 'et', 'rien'),
  'it-CH': side(['scatola', 'scatole'], ['peso', 'pesi'], 'e', 'niente'),
  en: side(['box', 'boxes'], ['weight', 'weights'], 'and', 'nothing'),
  rm: side(['scatla', 'scatlas'], ['paisa', 'paisas'], 'e', 'nagut'),
}

/** The text alternative of a scene in a locale (for screen readers and read-aloud). */
export function describeScene(scene: Scene, locale: Locale): string {
  const d = DESCRIBE[locale]
  const n = (x: number) => formatNumber(rat(Math.round(x * 1000), 1000), NOTATION[locale])
  switch (scene.type) {
    case 'twenty-frame':
      return d.twentyFrame(
        scene.counters.map((c) => c.count),
        scene.crossedOut ?? 0,
      )
    case 'number-line':
      return d.numberLine(
        n(scene.min),
        n(scene.max),
        (scene.marks ?? []).map((m) => m.label ?? n(m.at)),
        (scene.jumps ?? []).map((j) => [n(j.from), n(j.to)]),
      )
    case 'place-value-table':
      return d.placeValue(
        scene.places.map((p) => d.placeNames[p] ?? `10^${p}`),
        scene.rows.map(
          (row) =>
            (row.op ? `${row.op} ` : '') +
            row.digits.map((x) => (x === null ? '–' : String(x))).join(' '),
        ),
      )
    case 'base-ten-blocks':
      return d.blocks(scene.groups.map((g) => [g.hundreds, g.tens, g.ones]))
    case 'fraction-bars':
      return d.fractionBars(scene.bars.map((b) => [b.parts, b.shaded]))
    case 'balance-scale':
      return d.balance(
        SIDE[locale](scene.left.x, scene.left.units, scene.variable),
        SIDE[locale](scene.right.x, scene.right.units, scene.variable),
      )
  }
}
