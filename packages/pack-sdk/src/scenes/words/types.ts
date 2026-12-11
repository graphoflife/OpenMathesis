/**
 * The words and sentence patterns of one locale for the scene descriptions (`describeScene`).
 * Each locale file implements `SceneWords`; Romansh is AI-written and unreviewed (gate G4).
 */
import type { ChanceTone, FractionShapeScene, SolidKind, Tone } from '../types.ts'

export type Pair = [string, string]

/** Grammatical gender of the counted thing (French, Italian and Romansh tone words agree). */
export type Gender = 'm' | 'f'

export interface SceneWords {
  and: string
  /** ": " and "; " (French: U+00A0 before the colon, U+202F before the semicolon). */
  colon: string
  semi: string
  empty: string
  asked: string
  /** Typography applied to the whole description (French: core `frenchTypography`). */
  typeset?: (text: string) => string

  // Numbers and counters ---------------------------------------------------------------

  /** A picture scene with `conceal`. */
  pictureHidden: string
  twentyFrame(groups: number[], crossed: number): string
  twentyFrameHidden(crossed: boolean): string
  numberLine(range: Pair | null, marks: string[], jumps: Pair[]): string
  numberLineHidden(range: Pair | null, marks: number, jumps: number): string
  placeValue(places: string[], rows: string[]): string
  placeValueHidden(places: string[]): string
  blocks(groups: [number, number, number][]): string
  blocksHidden: string
  fractionBars(bars: [number, number, string | undefined][]): string
  fractionBarsHidden: string
  balance(left: string, right: string): string
  balanceHidden: string
  /** One pan of the balance: "2 Kisten x und 3 Gewichte", "nichts". */
  balanceSide(x: number, units: number, variable: string): string
  /** "Zahlenmauer mit 3 Reihen", "von unten nach oben". */
  wall(rows: number): string
  bottomUp: string
  /** Triangle: name, inside, top, bottom left, bottom right, outside, left, bottom, right. */
  triangle: [string, string, string, string, string, string, string, string, string]
  dots(n: number): string
  withDots: string
  chart(range: Pair | null, rows: number): string
  /** Tone words for marked cells; `marked` when the chart uses one tone. */
  cellTones: Record<Tone, string>
  marked: string
  blankCells: string
  cell(row: number, col: number): string
  chartHidden(marked: boolean, blank: boolean): string
  dotField(
    squares: boolean,
    rows: number,
    cols: number,
    fill: [Tone | 'empty', number][],
    split: [number, number],
  ): string
  dotFieldHidden(squares: boolean, split: boolean): string
  /** Rectangle and Malkreuz names, "mal", "Felder", "2 mal 3" in the concealed form. */
  area: [string, string]
  times: string
  cells: string
  by: string
  groups(groups: number, each: number, loose: number): string
  groupsHidden(groups: boolean, filled: boolean, loose: boolean): string
  /** Factor tree and Rechenbaum. */
  tree: [string, string]
  /** Written calculation, the rule, carries. */
  column: [string, string, string]
  /** Percent bar and double number line. */
  doubleLine: [string, string]
  corresponds: string
  shadedTo(x: string): string
  partlyShaded: string
  shape(shape: FractionShapeScene['shape'], parts: number, equal: boolean, shaded: number): string
  shapeHidden(shape: FractionShapeScene['shape'], shaded: boolean): string
  placeNames: Record<number, string>

  // Form und Raum; Grössen, Funktionen, Daten und Zufall --------------------------------

  /** Point notation: (2|3), (2 ; 3), (2, 3). */
  coords(x: string, y: string): string
  clock: [name: string, digital: string]
  /** "2.30 Uhr", "2 h 30", "2:30"; seconds after. */
  time(h: number, mm: string, s: number | undefined): string
  /** "Uhr, 2.30 Uhr", "Clock showing 2:30". */
  clockText(name: string, time: string): string
  money(coins: [number, string][], notes: [number, string][]): string
  moneyHidden(coins: boolean, notes: boolean): string
  ruler(length: string, object: [string, string] | null, label: string | null): string
  rulerHidden(object: boolean): string
  /** Figure: name, on squared paper, on a dot grid, "on". */
  figure: [string, string, string, string]
  polygon(n: number): string
  corners: string
  sides: string
  corner(i: number): string
  rightAngles(at: string[]): string
  angleAt(label: string, at: string): string
  circle: string
  centred: string
  radius: string
  diameter: string
  segment: string
  fromTo(a: string, b: string): string
  dashed: string
  point: string
  axis: string
  angle: string
  rightAngle: string
  solids: Record<SolidKind, string>
  nets: [cube: string, cuboid: string]
  solidHidden: [solid: string, net: string]
  cubes(total: number, top: boolean): string
  cubesHidden(top: boolean): string
  backToFront: string
  plane: string
  ranges(x: Pair, y: Pair): string
  /** Concealed: "mit Punkten, Figuren und Linien". */
  planeHidden(points: boolean, polygons: boolean, lines: boolean): string
  pointsWord: string
  line: string
  curve: string
  through: string
  charts: Record<'bar' | 'column' | 'pictogram' | 'tally' | 'line', string>
  perIcon(n: string): string
  table: [name: string, withColumns: string]
  spinner(total: number): string
  urn(total: number): string
  chanceHidden: [spinner: string, urn: string]
  chanceTone(t: ChanceTone, gender: Gender, n: number): string
  dice(faces: string[]): string
  diceHidden(n: number): string
  coin(faces: (0 | 1)[] | null): string
  coinHidden(n: number): string
}
