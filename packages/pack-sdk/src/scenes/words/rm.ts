/** Scene descriptions in Romansh (Rumantsch Grischun): AI-written and unreviewed (gate G4). */
import type { ChanceTone } from '../types.ts'
import { balanceSide, count, join, NB, placeParts, withParts } from './text.ts'
import type { Gender, SceneWords } from './types.ts'

/** Tones as words for dots and chance devices, agreeing with the gender and number of the things. */
const tone = (t: ChanceTone, g: Gender, n: number): string => {
  const f = g === 'f'
  const pl = n === 1 ? '' : 's'
  return {
    a: `plain${f ? 'a' : ''}${pl}`,
    b: f ? `striblada${pl}` : n === 1 ? 'striblà' : 'striblads',
    c: f ? `puntegiada${pl}` : n === 1 ? 'puntegià' : 'puntegiads',
    d: f ? `quadrettada${pl}` : n === 1 ? 'quadrettà' : 'quadrettads',
  }[t]
}

const POLYGONS: Record<number, string> = {
  3: 'triangul',
  4: 'quadrangul',
  5: 'tschintgangul',
  6: 'sisangul',
  8: 'otgangul',
}

export const rm: SceneWords = {
  and: 'e',
  colon: ': ',
  semi: '; ',
  empty: 'vid',
  asked: 'da chattar',
  pictureHidden: 'in maletg',
  twentyFrame: (g, c) =>
    `Champ da ventg cun ${join(g.map(String), 'e')} ${g.reduce((a, b) => a + b, 0) === 1 ? 'plattina' : 'plattinas'}` +
    (c ? `, da quellas ${c} stritgadas` : ''),
  twentyFrameHidden: (c) => 'Champ da ventg cun plattinas' + (c ? ', in pèr stritgadas' : ''),
  numberLine: (range, marks, jumps) =>
    (range ? `Lingia da numers da ${range[0]} fin ${range[1]}` : 'Lingia da numers vida') +
    (marks.length ? `, marcà: ${marks.join(', ')}` : '') +
    (jumps.length ? `, sigls: ${jumps.map(([a, b]) => `da ${a} fin ${b}`).join(', ')}` : ''),
  numberLineHidden: (range, marks, jumps) =>
    (range ? `Lingia da numers da ${range[0]} fin ${range[1]}` : 'Lingia da numers vida') +
    withParts(
      [
        marks === 1 ? 'in punct marcà' : marks ? 'puncts marcads' : '',
        jumps === 1 ? 'in sigl' : jumps ? 'sigls' : '',
      ],
      'cun',
      'e',
    ),
  placeValue: (places, rows) =>
    `Tabella da las posiziuns cun ${places.join(', ')}: ${rows.join('; ')}`,
  placeValueHidden: (places) => `Tabella da las posiziuns cun ${places.join(', ')}`,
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
  blocksHidden: 'Material decimal',
  fractionBars: (b) =>
    `Strivlas da fracziuns: ${b
      .map(([p, s, l]) => `${s} da ${p} parts colurads` + (l ? ` (l’entir: ${l})` : ''))
      .join('; ')}`,
  fractionBarsHidden: 'Strivlas da fracziuns cun parts coluradas',
  balance: (l, r) => `Stadera en equiliber: a sanestra ${l}, a dretga ${r}`,
  balanceHidden: 'Stadera en equiliber cun scatlas e paisas',
  balanceSide: balanceSide(['scatla', 'scatlas'], ['paisa', 'paisas'], 'e', 'nagut'),
  wall: (n) => `Mir da numers cun ${n} retschas`,
  bottomUp: 'da sut ensi',
  triangle: [
    'Triangul da quint',
    'endadens',
    'sura',
    'sut a sanestra',
    'sut a dretga',
    'ordadora',
    'a sanestra',
    'sut',
    'a dretga',
  ],
  dots: (n) => count(n, 'punct', 'puncts'),
  withDots: 'cun puncts',
  chart: (range, rows) =>
    range
      ? `Tabla da tschient da ${range[0]} fin ${range[1]}`
      : `Tabla da tschient, ${count(rows, 'retscha', 'retschas')}`,
  cellTones: { a: 'champs plains', b: 'champs striblads', c: 'champs puntegiads' },
  marked: 'marcà',
  blankCells: 'champs vids',
  cell: (r, c) => `retscha ${r} colonna ${c}`,
  chartHidden: (marked, blank) =>
    withParts([marked ? 'champs marcads' : '', blank ? 'champs vids' : ''], 'cun', 'e'),
  dotField: (squares, rows, cols, fill, [sr, sc]) =>
    `${squares ? 'Grilla' : 'Champ da puncts'} cun ${count(rows, 'retscha', 'retschas')} da ` +
    (squares ? count(cols, 'quadrat', 'quadrats') : count(cols, 'punct', 'puncts')) +
    (fill.length
      ? `, da quels ${join(
          fill.map(([t, c]) =>
            t === 'empty' ? count(c, 'vid', 'vids') : `${c} ${tone(t, 'm', c)}`,
          ),
          'e',
        )}`
      : '') +
    (sr ? `, lingia suenter ${count(sr, 'retscha', 'retschas')}` : '') +
    (sc ? `, lingia suenter ${count(sc, 'colonna', 'colonnas')}` : ''),
  dotFieldHidden: (squares, split) =>
    (squares ? 'Grilla' : 'Champ da puncts') + (split ? ' cun ina lingia da separaziun' : ''),
  area: ['Rectangul', 'Crusch da multiplicaziun'],
  times: 'ga',
  cells: 'champs',
  by: 'ga',
  groups: (g, e, l) =>
    [
      g === 0
        ? ''
        : e === 0
          ? count(g, 'taglier vid', 'tagliers vids')
          : `${count(g, 'taglier', 'tagliers')} cun ${count(e, 'plattina', 'plattinas')}${g > 1 ? ' mintgin' : ''}`,
      l === 0
        ? ''
        : g === 0
          ? count(l, 'plattina', 'plattinas')
          : `e ${count(l, 'plattina singula', 'plattinas singulas')}`,
    ]
      .filter(Boolean)
      .join(', '),
  groupsHidden: (g, filled, loose) =>
    !g
      ? 'Plattinas'
      : filled
        ? 'Tagliers cun plattinas' + (loose ? ', e plattinas singulas' : '')
        : 'Tagliers vids' + (loose ? ' e plattinas' : ''),
  tree: ['Planta da facturs', 'Planta da quint'],
  column: ['Quint en scrit', 'lingia', 'transports'],
  doubleLine: ['Strivla da procents', 'Lingia da numers dubla'],
  corresponds: 'correspunda a',
  shadedTo: (x) => `colurada fin ${x}`,
  partlyShaded: 'per part colurada',
  shape: (shape, p, equal, s) => {
    const name = { circle: 'Rudè', rect: 'Rectangul', square: 'Quadrat' }[shape]
    return p === 1
      ? `${name} betg partì${s ? ', colurà' : ''}`
      : `${name} partì en ${p} parts ${equal ? 'egualas' : 'inegualas'}, da quellas ${s} ${s === 1 ? 'colurada' : 'coluradas'}`
  },
  shapeHidden: (shape, s) =>
    `${{ circle: 'Rudè', rect: 'Rectangul', square: 'Quadrat' }[shape]} partì en parts` +
    (s ? ', in pèr coluradas' : ''),
  placeNames: {
    9: 'milliardas',
    8: 'tschientmilliuns',
    7: 'dieschmilliuns',
    6: 'milliuns',
    5: 'tschientmillers',
    4: 'dieschmillers',
    3: 'millers',
    2: 'tschientaners',
    1: 'dieschers',
    0: 'unitads',
    [-1]: 'decims',
    [-2]: 'tschientavels',
    [-3]: 'millavels',
    [-4]: 'dieschmillavels',
    [-5]: 'tschientmillavels',
    [-6]: 'milliunavels',
  },
  coords: (x, y) => `(${x}|${y})`,
  clock: ['Ura cun manetschas', 'Ura cun manetschas ed indicaziun digitala'],
  time: (h, mm, s) =>
    `las ${h}.${mm}` + (s === undefined ? '' : ` e ${count(s, 'secunda', 'secundas')}`),
  clockText: (name, time) => `${name}, ${time}`,
  money: (coins, notes) =>
    'Daners: ' +
    join(
      [
        ...coins.map(([c, v]) => `${count(c, 'munaida', 'munaidas')} da ${v}`),
        ...notes.map(([c, v]) => `${count(c, 'bancnota', 'bancnotas')} da ${v}`),
      ],
      'e',
    ),
  moneyHidden: (coins, notes) =>
    join([coins ? 'munaidas' : '', notes ? 'bancnotas' : ''].filter(Boolean), 'e').replace(
      /^./,
      (c) => c.toUpperCase(),
    ),
  currency: ['fr.', 'rp.'],
  ruler: (length, object, label) =>
    `Lingiel da 0 fin ${length}${NB}cm` +
    (object ? `, sura ina strivla da ${object[0]}${NB}cm fin ${object[1]}${NB}cm` : '') +
    (label ? ` (${label})` : ''),
  rulerHidden: (object) => 'Lingiel' + (object ? ' cun ina strivla sura' : ''),
  figure: ['Figura', 'sin palpiri quadrettà', 'sin ina grilla da puncts', 'tar'],
  polygon: (n) => POLYGONS[n] ?? 'poligon',
  corners: 'cun ils cantuns',
  sides: 'varts',
  corner: (i) => `cantun ${i}`,
  rightAngles: (at) => `${at.length === 1 ? 'angul dretg' : 'anguls dretgs'} tar ${join(at, 'e')}`,
  angleAt: (label, at) => `angul ${label} tar ${at}`,
  circle: 'rudè',
  centred: 'enturn',
  radius: 'radius',
  diameter: 'diameter',
  segment: 'distanza',
  fromTo: (a, b) => `da ${a} fin ${b}`,
  dashed: 'stritgà',
  point: 'punct',
  axis: 'axa da simetria',
  angle: 'angul',
  rightAngle: 'angul dretg',
  solids: {
    cube: 'Cubus',
    cuboid: 'Quader',
    'prism-triangle': 'Prisma triangular',
    'pyramid-square': 'Piramida quadrata',
    cylinder: 'Cilinder',
    cone: 'Cun',
    sphere: 'Bulla',
  },
  nets: ['Rait d’in cubus', 'Rait d’in quader'],
  solidHidden: ['Corp geometric', 'Rait d’in corp'],
  cubes: (total, top) =>
    top ? 'Plan da construcziun da sura' : `Construcziun da ${count(total, 'cub', 'cubs')}`,
  cubesHidden: (top) => (top ? 'Plan da construcziun da sura' : 'Construcziun da cubs'),
  backToFront: 'autezzas da davos anavant',
  plane: 'Sistem da coordinatas',
  ranges: (x, y) => `x da ${x[0]} fin ${x[1]}, y da ${y[0]} fin ${y[1]}`,
  planeHidden: (p, f, l) =>
    join([p ? 'puncts' : '', f ? 'figuras' : '', l ? 'lingias' : ''].filter(Boolean), 'e').replace(
      /^(?=.)/,
      ' cun ',
    ),
  pointsWord: 'puncts',
  line: 'retta',
  curve: 'curva',
  through: 'tras',
  charts: {
    bar: 'Diagram da travs',
    column: 'Diagram da colonnas',
    pictogram: 'Pictogram',
    tally: 'Glista da strichs',
    line: 'Diagram da lingias',
  },
  perIcon: (n) => `, in simbol stat per ${n}`,
  table: ['Tabella', 'cun las colonnas'],
  spinner: (t) => `Roda da fortuna cun ${count(t, 'champ equal', 'champs equals')}`,
  urn: (t) => `Urna cun ${count(t, 'balla', 'ballas')}`,
  chanceHidden: ['Roda da fortuna cun champs', 'Urna cun ballas'],
  chanceTone: tone,
  dice: (f) => (f.length === 1 ? `Dad, sura ${f[0]}` : `Dus dads, sura ${join(f, 'e')}`),
  diceHidden: (n) => (n === 2 ? 'Dus dads' : 'In dad'),
  coin: (f) =>
    !f
      ? 'Munaida, chau e cifra'
      : `${f.length === 1 ? 'Munaida' : `${f.length} munaidas`}: ${f.map((x) => (x ? 'cifra' : 'chau')).join(', ')}`,
  coinHidden: (n) => (n > 1 ? 'Munaidas' : 'Munaida'),
}
