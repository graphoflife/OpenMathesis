/**
 * Text alternatives of the v3 scenes (scenes-v3.ts) in five languages, with their concealed forms.
 * Called by `describeScene`. Romansh is AI-written and unreviewed (gate G4).
 */
import { formatNumber, NOTATION, rat, type Locale } from '@openmathesis/core'
import type { ChanceTone, FigureItem, Point, SceneV3, SolidKind } from './scenes-v3.ts'

const ASKED = '?'
/** No-break space between a number and its unit. */
const NB = '\u00a0'

/** "a, b und c". */
const join = (items: string[], and: string): string =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} ${and} ${items.at(-1)}`

/** "1 Kugel", "3 Kugeln"; French counts 0 and 1 in the singular (`french`). */
const count = (n: number, one: string, many: string, french = false): string =>
  `${n} ${(french ? n < 2 : n === 1) ? one : many}`

type Gender = 'm' | 'f'

interface Words {
  and: string
  colon: string
  semi: string
  empty: string
  asked: string
  /** Point notation: (2|3), (2 ; 3), (2, 3). */
  coords(x: string, y: string): string
  clock: [name: string, digital: string]
  /** "2.30 Uhr", "2 h 30", "2:30"; seconds after. */
  time(h: number, mm: string, s: number | undefined): string
  /** "Uhr, 2.30 Uhr", "Clock showing 2:30". */
  clockText(name: string, time: string): string
  money(coins: [number, string][], notes: [number, string][]): string
  moneyHidden(coins: boolean, notes: boolean): string
  /** Franc and Rappen abbreviations. */
  currency: [string, string]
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

type Pair = [string, string]

/** Tone words that do not change: German and English. */
const fixedTones =
  (words: Record<ChanceTone, string>) =>
  (t: ChanceTone): string =>
    words[t]

const deTone = fixedTones({ a: 'ausgemalt', b: 'gestreift', c: 'gepunktet', d: 'kariert' })
const enTone = fixedTones({ a: 'filled', b: 'striped', c: 'dotted', d: 'checked' })

const POLY_DE: Record<number, string> = {
  3: 'Dreieck',
  4: 'Viereck',
  5: 'Fünfeck',
  6: 'Sechseck',
  8: 'Achteck',
}
const POLY_FR: Record<number, string> = {
  3: 'triangle',
  4: 'quadrilatère',
  5: 'pentagone',
  6: 'hexagone',
  8: 'octogone',
}
const POLY_IT: Record<number, string> = {
  3: 'triangolo',
  4: 'quadrilatero',
  5: 'pentagono',
  6: 'esagono',
  8: 'ottagono',
}
const POLY_EN: Record<number, string> = {
  3: 'triangle',
  4: 'quadrilateral',
  5: 'pentagon',
  6: 'hexagon',
  8: 'octagon',
}
const POLY_RM: Record<number, string> = {
  3: 'triangul',
  4: 'quadrangul',
  5: 'tschintgangul',
  6: 'sisangul',
  8: 'otgangul',
}

const WORDS: Record<Locale, Words> = {
  'de-CH': {
    and: 'und',
    colon: ': ',
    semi: '; ',
    empty: 'leer',
    asked: 'gesucht',
    coords: (x, y) => `(${x}|${y})`,
    clock: ['Zeigeruhr', 'Zeigeruhr mit Digitalanzeige'],
    time: (h, mm, s) =>
      `${h}.${mm} Uhr` + (s === undefined ? '' : ` und ${count(s, 'Sekunde', 'Sekunden')}`),
    clockText: (name, time) => `${name}, ${time}`,
    money: (coins, notes) =>
      'Geld: ' +
      join(
        [
          ...coins.map(([c, v]) => `${count(c, 'Münze', 'Münzen')} zu ${v}`),
          ...notes.map(([c, v]) => `${count(c, 'Note', 'Noten')} zu ${v}`),
        ],
        'und',
      ),
    moneyHidden: (coins, notes) =>
      join([coins ? 'Münzen' : '', notes ? 'Noten' : ''].filter(Boolean), 'und'),
    currency: ['Fr.', 'Rp.'],
    ruler: (length, object, label) =>
      `Lineal von 0 bis ${length}${NB}cm` +
      (object ? `, darüber ein Streifen von ${object[0]}${NB}cm bis ${object[1]}${NB}cm` : '') +
      (label ? ` (${label})` : ''),
    rulerHidden: (object) => 'Lineal' + (object ? ' mit einem Streifen darüber' : ''),
    figure: ['Figur', 'auf Karopapier', 'auf einem Punkteraster', 'bei'],
    polygon: (n) => POLY_DE[n] ?? 'Vieleck',
    corners: 'mit den Ecken',
    sides: 'Seiten',
    corner: (i) => `Ecke ${i}`,
    rightAngles: (at) =>
      `${at.length === 1 ? 'rechter Winkel' : 'rechte Winkel'} bei ${join(at, 'und')}`,
    angleAt: (label, at) => `Winkel ${label} bei ${at}`,
    circle: 'Kreis',
    centred: 'um',
    radius: 'Radius',
    diameter: 'Durchmesser',
    segment: 'Strecke',
    fromTo: (a, b) => `von ${a} bis ${b}`,
    dashed: 'gestrichelt',
    point: 'Punkt',
    axis: 'Spiegelachse',
    angle: 'Winkel',
    rightAngle: 'rechter Winkel',
    solids: {
      cube: 'Würfel',
      cuboid: 'Quader',
      'prism-triangle': 'Dreiecksprisma',
      'pyramid-square': 'Quadratische Pyramide',
      cylinder: 'Zylinder',
      cone: 'Kegel',
      sphere: 'Kugel',
    },
    nets: ['Würfelnetz', 'Quadernetz'],
    solidHidden: ['Geometrischer Körper', 'Körpernetz'],
    cubes: (total, top) =>
      top ? 'Bauplan von oben' : `Würfelgebäude aus ${count(total, 'Würfel', 'Würfeln')}`,
    cubesHidden: (top) => (top ? 'Bauplan von oben' : 'Würfelgebäude'),
    backToFront: 'Höhen von hinten nach vorne',
    plane: 'Koordinatensystem',
    ranges: (x, y) => `x von ${x[0]} bis ${x[1]}, y von ${y[0]} bis ${y[1]}`,
    planeHidden: (p, f, l) =>
      join(
        [p ? 'Punkten' : '', f ? 'Figuren' : '', l ? 'Linien' : ''].filter(Boolean),
        'und',
      ).replace(/^(?=.)/, ' mit '),
    pointsWord: 'Punkte',
    line: 'Gerade',
    curve: 'Kurve',
    through: 'durch',
    charts: {
      bar: 'Balkendiagramm',
      column: 'Säulendiagramm',
      pictogram: 'Piktogramm',
      tally: 'Strichliste',
      line: 'Liniendiagramm',
    },
    perIcon: (n) => `, ein Symbol steht für ${n}`,
    table: ['Tabelle', 'mit den Spalten'],
    spinner: (t) => `Glücksrad mit ${t} gleich grossen ${t === 1 ? 'Feld' : 'Feldern'}`,
    urn: (t) => `Urne mit ${count(t, 'Kugel', 'Kugeln')}`,
    chanceHidden: ['Glücksrad mit Feldern', 'Urne mit Kugeln'],
    chanceTone: deTone,
    dice: (f) =>
      f.length === 1 ? `Spielwürfel, oben ${f[0]}` : `Zwei Spielwürfel, oben ${join(f, 'und')}`,
    diceHidden: (n) => (n === 2 ? 'Zwei Spielwürfel' : 'Ein Spielwürfel'),
    coin: (f) =>
      !f
        ? 'Münze, Kopf und Zahl'
        : `${f.length === 1 ? 'Münze' : `${f.length} Münzen`}: ${f.map((x) => (x ? 'Zahl' : 'Kopf')).join(', ')}`,
    coinHidden: (n) => (n > 1 ? 'Münzen' : 'Münze'),
  },
  'fr-CH': {
    and: 'et',
    colon: '\u00a0: ',
    semi: '\u202f; ',
    empty: 'vide',
    asked: 'à trouver',
    coords: (x, y) => `(${x}\u202f; ${y})`,
    clock: ['Horloge à aiguilles', 'Horloge à aiguilles avec affichage numérique'],
    time: (h, mm, s) =>
      `${h}${NB}h${NB}${mm}` +
      (s === undefined ? '' : ` et ${count(s, 'seconde', 'secondes', true)}`),
    clockText: (name, time) => `${name}, ${time}`,
    money: (coins, notes) =>
      'Argent\u00a0: ' +
      join(
        [
          ...coins.map(([c, v]) => `${count(c, 'pièce', 'pièces', true)} de ${v}`),
          ...notes.map(([c, v]) => `${count(c, 'billet', 'billets', true)} de ${v}`),
        ],
        'et',
      ),
    moneyHidden: (coins, notes) =>
      join([coins ? 'des pièces' : '', notes ? 'des billets' : ''].filter(Boolean), 'et').replace(
        /^d/,
        'D',
      ),
    currency: ['fr.', 'ct.'],
    ruler: (length, object, label) =>
      `Règle de 0 à ${length}${NB}cm` +
      (object ? `, au-dessus une bande de ${object[0]}${NB}cm à ${object[1]}${NB}cm` : '') +
      (label ? ` (${label})` : ''),
    rulerHidden: (object) => 'Règle' + (object ? ' avec une bande au-dessus' : ''),
    figure: ['Figure', 'sur papier quadrillé', 'sur une grille de points', 'en'],
    polygon: (n) => POLY_FR[n] ?? 'polygone',
    corners: 'de sommets',
    sides: 'côtés',
    corner: (i) => `sommet ${i}`,
    rightAngles: (at) =>
      `${at.length === 1 ? 'angle droit' : 'angles droits'} en ${join(at, 'et')}`,
    angleAt: (label, at) => `angle ${label} en ${at}`,
    circle: 'cercle',
    centred: 'de centre',
    radius: 'rayon',
    diameter: 'diamètre',
    segment: 'segment',
    fromTo: (a, b) => `de ${a} à ${b}`,
    dashed: 'en pointillé',
    point: 'point',
    axis: 'axe de symétrie',
    angle: 'angle',
    rightAngle: 'angle droit',
    solids: {
      cube: 'Cube',
      cuboid: 'Pavé droit',
      'prism-triangle': 'Prisme à base triangulaire',
      'pyramid-square': 'Pyramide à base carrée',
      cylinder: 'Cylindre',
      cone: 'Cône',
      sphere: 'Boule',
    },
    nets: ['Patron d’un cube', 'Patron d’un pavé droit'],
    solidHidden: ['Solide géométrique', 'Patron d’un solide'],
    cubes: (total, top) =>
      top
        ? 'Plan de construction vu de dessus'
        : `Construction de ${count(total, 'cube', 'cubes', true)}`,
    cubesHidden: (top) => (top ? 'Plan de construction vu de dessus' : 'Construction en cubes'),
    backToFront: 'hauteurs de l’arrière vers l’avant',
    plane: 'Repère',
    ranges: (x, y) => `x de ${x[0]} à ${x[1]}, y de ${y[0]} à ${y[1]}`,
    planeHidden: (p, f, l) =>
      join(
        [p ? 'des points' : '', f ? 'des figures' : '', l ? 'des lignes' : ''].filter(Boolean),
        'et',
      ).replace(/^(?=.)/, ' avec '),
    pointsWord: 'points',
    line: 'droite',
    curve: 'courbe',
    through: 'passant par',
    charts: {
      bar: 'Diagramme à barres',
      column: 'Diagramme en bâtons',
      pictogram: 'Pictogramme',
      tally: 'Liste de pointage',
      line: 'Diagramme en ligne',
    },
    perIcon: (n) => `, un symbole vaut ${n}`,
    table: ['Tableau', 'avec les colonnes'],
    spinner: (t) => `Roue de la chance à ${count(t, 'secteur égal', 'secteurs égaux', true)}`,
    urn: (t) => `Urne avec ${count(t, 'boule', 'boules', true)}`,
    chanceHidden: ['Roue de la chance avec des secteurs', 'Urne avec des boules'],
    chanceTone: (t, g, n) => {
      const pl = n >= 2 ? 's' : ''
      const e = g === 'f' ? 'e' : ''
      return { a: `plein${e}${pl}`, b: `rayé${e}${pl}`, c: 'à pois', d: `quadrillé${e}${pl}` }[t]
    },
    dice: (f) =>
      f.length === 1 ? `Dé, face du dessus ${f[0]}` : `Deux dés, faces du dessus ${join(f, 'et')}`,
    diceHidden: (n) => (n === 2 ? 'Deux dés' : 'Un dé'),
    coin: (f) =>
      !f
        ? 'Pièce, côté face et côté pile'
        : `${f.length === 1 ? 'Pièce' : `${f.length} pièces`}\u00a0: ${f.map((x) => (x ? 'pile' : 'face')).join(', ')}`,
    coinHidden: (n) => (n > 1 ? 'Pièces' : 'Pièce'),
  },
  'it-CH': {
    and: 'e',
    colon: ': ',
    semi: '; ',
    empty: 'vuoto',
    asked: 'da trovare',
    coords: (x, y) => `(${x}; ${y})`,
    clock: ['Orologio a lancette', 'Orologio a lancette con display digitale'],
    time: (h, mm, s) =>
      `ore ${h}.${mm}` + (s === undefined ? '' : ` e ${count(s, 'secondo', 'secondi')}`),
    clockText: (name, time) => `${name}, ${time}`,
    money: (coins, notes) =>
      'Denaro: ' +
      join(
        [
          ...coins.map(([c, v]) => `${count(c, 'moneta', 'monete')} da ${v}`),
          ...notes.map(([c, v]) => `${count(c, 'banconota', 'banconote')} da ${v}`),
        ],
        'e',
      ),
    moneyHidden: (coins, notes) =>
      join([coins ? 'monete' : '', notes ? 'banconote' : ''].filter(Boolean), 'e').replace(
        /^./,
        (c) => c.toUpperCase(),
      ),
    currency: ['fr.', 'ct.'],
    ruler: (length, object, label) =>
      `Righello da 0 a ${length}${NB}cm` +
      (object ? `, sopra una striscia da ${object[0]}${NB}cm a ${object[1]}${NB}cm` : '') +
      (label ? ` (${label})` : ''),
    rulerHidden: (object) => 'Righello' + (object ? ' con una striscia sopra' : ''),
    figure: ['Figura', 'su carta quadrettata', 'su una griglia di punti', 'in'],
    polygon: (n) => POLY_IT[n] ?? 'poligono',
    corners: 'con i vertici',
    sides: 'lati',
    corner: (i) => `vertice ${i}`,
    rightAngles: (at) => `${at.length === 1 ? 'angolo retto' : 'angoli retti'} in ${join(at, 'e')}`,
    angleAt: (label, at) => `angolo ${label} in ${at}`,
    circle: 'cerchio',
    centred: 'di centro',
    radius: 'raggio',
    diameter: 'diametro',
    segment: 'segmento',
    fromTo: (a, b) => `da ${a} a ${b}`,
    dashed: 'tratteggiato',
    point: 'punto',
    axis: 'asse di simmetria',
    angle: 'angolo',
    rightAngle: 'angolo retto',
    solids: {
      cube: 'Cubo',
      cuboid: 'Parallelepipedo',
      'prism-triangle': 'Prisma triangolare',
      'pyramid-square': 'Piramide a base quadrata',
      cylinder: 'Cilindro',
      cone: 'Cono',
      sphere: 'Sfera',
    },
    nets: ['Sviluppo di un cubo', 'Sviluppo di un parallelepipedo'],
    solidHidden: ['Solido geometrico', 'Sviluppo di un solido'],
    cubes: (total, top) =>
      top ? 'Pianta vista dall’alto' : `Costruzione di ${count(total, 'cubetto', 'cubetti')}`,
    cubesHidden: (top) => (top ? 'Pianta vista dall’alto' : 'Costruzione di cubetti'),
    backToFront: 'altezze da dietro in avanti',
    plane: 'Sistema di coordinate',
    ranges: (x, y) => `x da ${x[0]} a ${x[1]}, y da ${y[0]} a ${y[1]}`,
    planeHidden: (p, f, l) =>
      join([p ? 'punti' : '', f ? 'figure' : '', l ? 'linee' : ''].filter(Boolean), 'e').replace(
        /^(?=.)/,
        ' con ',
      ),
    pointsWord: 'punti',
    line: 'retta',
    curve: 'curva',
    through: 'per',
    charts: {
      bar: 'Diagramma a barre',
      column: 'Diagramma a colonne',
      pictogram: 'Pittogramma',
      tally: 'Tabella di conteggio',
      line: 'Diagramma a linee',
    },
    perIcon: (n) => `, un simbolo vale ${n}`,
    table: ['Tabella', 'con le colonne'],
    spinner: (t) => `Ruota della fortuna con ${count(t, 'settore uguale', 'settori uguali')}`,
    urn: (t) => `Urna con ${count(t, 'pallina', 'palline')}`,
    chanceHidden: ['Ruota della fortuna con settori', 'Urna con palline'],
    chanceTone: (t, g, n) => {
      const pl = n === 1 ? (g === 'f' ? 'a' : 'o') : g === 'f' ? 'e' : 'i'
      return { a: `pien${pl}`, b: 'a righe', c: 'a puntini', d: 'a quadretti' }[t]
    },
    dice: (f) =>
      f.length === 1
        ? `Dado, faccia superiore ${f[0]}`
        : `Due dadi, facce superiori ${join(f, 'e')}`,
    diceHidden: (n) => (n === 2 ? 'Due dadi' : 'Un dado'),
    coin: (f) =>
      !f
        ? 'Moneta, testa e croce'
        : `${f.length === 1 ? 'Moneta' : `${f.length} monete`}: ${f.map((x) => (x ? 'croce' : 'testa')).join(', ')}`,
    coinHidden: (n) => (n > 1 ? 'Monete' : 'Moneta'),
  },
  en: {
    and: 'and',
    colon: ': ',
    semi: '; ',
    empty: 'empty',
    asked: 'to find',
    coords: (x, y) => `(${x}, ${y})`,
    clock: ['Analogue clock', 'Analogue clock with a digital display'],
    time: (h, mm, s) =>
      `${h}:${mm}` + (s === undefined ? '' : ` and ${count(s, 'second', 'seconds')}`),
    clockText: (name, time) => `${name} showing ${time}`,
    money: (coins, notes) =>
      'Money: ' +
      join(
        [
          ...coins.map(([c, v]) => `${count(c, 'coin', 'coins')} of ${v}`),
          ...notes.map(([c, v]) => `${count(c, 'note', 'notes')} of ${v}`),
        ],
        'and',
      ),
    moneyHidden: (coins, notes) =>
      join([coins ? 'coins' : '', notes ? 'notes' : ''].filter(Boolean), 'and').replace(/^./, (c) =>
        c.toUpperCase(),
      ),
    currency: ['Fr.', 'Rp.'],
    ruler: (length, object, label) =>
      `Ruler from 0 to ${length}${NB}cm` +
      (object ? `, above it a strip from ${object[0]}${NB}cm to ${object[1]}${NB}cm` : '') +
      (label ? ` (${label})` : ''),
    rulerHidden: (object) => 'Ruler' + (object ? ' with a strip above it' : ''),
    figure: ['Figure', 'on squared paper', 'on a dot grid', 'at'],
    polygon: (n) => POLY_EN[n] ?? 'polygon',
    corners: 'with corners',
    sides: 'sides',
    corner: (i) => `corner ${i}`,
    rightAngles: (at) =>
      `${at.length === 1 ? 'right angle' : 'right angles'} at ${join(at, 'and')}`,
    angleAt: (label, at) => `angle ${label} at ${at}`,
    circle: 'circle',
    centred: 'centred at',
    radius: 'radius',
    diameter: 'diameter',
    segment: 'segment',
    fromTo: (a, b) => `from ${a} to ${b}`,
    dashed: 'dashed',
    point: 'point',
    axis: 'mirror line',
    angle: 'angle',
    rightAngle: 'right angle',
    solids: {
      cube: 'Cube',
      cuboid: 'Cuboid',
      'prism-triangle': 'Triangular prism',
      'pyramid-square': 'Square pyramid',
      cylinder: 'Cylinder',
      cone: 'Cone',
      sphere: 'Sphere',
    },
    nets: ['Net of a cube', 'Net of a cuboid'],
    solidHidden: ['Geometric solid', 'Net of a solid'],
    cubes: (total, top) =>
      top ? 'Building plan from above' : `Building of ${count(total, 'cube', 'cubes')}`,
    cubesHidden: (top) => (top ? 'Building plan from above' : 'Building of cubes'),
    backToFront: 'heights from back to front',
    plane: 'Coordinate plane',
    ranges: (x, y) => `x from ${x[0]} to ${x[1]}, y from ${y[0]} to ${y[1]}`,
    planeHidden: (p, f, l) =>
      join([p ? 'points' : '', f ? 'shapes' : '', l ? 'lines' : ''].filter(Boolean), 'and').replace(
        /^(?=.)/,
        ' with ',
      ),
    pointsWord: 'points',
    line: 'line',
    curve: 'curve',
    through: 'through',
    charts: {
      bar: 'Bar chart',
      column: 'Column chart',
      pictogram: 'Pictogram',
      tally: 'Tally chart',
      line: 'Line chart',
    },
    perIcon: (n) => `, one symbol stands for ${n}`,
    table: ['Table', 'with columns'],
    spinner: (t) => `Spinner with ${count(t, 'equal sector', 'equal sectors')}`,
    urn: (t) => `Urn with ${count(t, 'ball', 'balls')}`,
    chanceHidden: ['Spinner with sectors', 'Urn with balls'],
    chanceTone: enTone,
    dice: (f) => (f.length === 1 ? `Die showing ${f[0]}` : `Two dice showing ${join(f, 'and')}`),
    diceHidden: (n) => (n === 2 ? 'Two dice' : 'A die'),
    coin: (f) =>
      !f
        ? 'Coin, heads and tails'
        : `${f.length === 1 ? 'Coin' : `${f.length} coins`}: ${f.map((x) => (x ? 'tails' : 'heads')).join(', ')}`,
    coinHidden: (n) => (n > 1 ? 'Coins' : 'Coin'),
  },
  // Romansh texts are AI-written and unreviewed (gate G4).
  rm: {
    and: 'e',
    colon: ': ',
    semi: '; ',
    empty: 'vid',
    asked: 'da chattar',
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
    polygon: (n) => POLY_RM[n] ?? 'poligon',
    corners: 'cun ils cantuns',
    sides: 'varts',
    corner: (i) => `cantun ${i}`,
    rightAngles: (at) =>
      `${at.length === 1 ? 'angul dretg' : 'anguls dretgs'} tar ${join(at, 'e')}`,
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
      join(
        [p ? 'puncts' : '', f ? 'figuras' : '', l ? 'lingias' : ''].filter(Boolean),
        'e',
      ).replace(/^(?=.)/, ' cun '),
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
    chanceTone: (t, g, n) => {
      const f = g === 'f'
      const pl = n === 1 ? '' : 's'
      return {
        a: `plain${f ? 'a' : ''}${pl}`,
        b: f ? `striblada${pl}` : n === 1 ? 'striblà' : 'striblads',
        c: f ? `puntegiada${pl}` : n === 1 ? 'puntegià' : 'puntegiads',
        d: f ? `quadrettada${pl}` : n === 1 ? 'quadrettà' : 'quadrettads',
      }[t]
    },
    dice: (f) => (f.length === 1 ? `Dad, sura ${f[0]}` : `Dus dads, sura ${join(f, 'e')}`),
    diceHidden: (n) => (n === 2 ? 'Dus dads' : 'In dad'),
    coin: (f) =>
      !f
        ? 'Munaida, chau e cifra'
        : `${f.length === 1 ? 'Munaida' : `${f.length} munaidas`}: ${f.map((x) => (x ? 'cifra' : 'chau')).join(', ')}`,
    coinHidden: (n) => (n > 1 ? 'Munaidas' : 'Munaida'),
  },
}

/** The text alternative of a v3 scene (see describeScene). */
export function describeSceneV3(scene: SceneV3, locale: Locale): string {
  const w = WORDS[locale]
  const notation = NOTATION[locale]
  const hide = scene.conceal === true
  const n = (x: number) => formatNumber(rat(Math.round(x * 1000), 1000), notation)
  const field = (v: string | number | null | undefined) =>
    v === null || v === undefined
      ? w.empty
      : v === ASKED
        ? w.asked
        : typeof v === 'number'
          ? n(v)
          : v
  const at = (p: Point) => w.coords(n(p[0]), n(p[1]))

  switch (scene.type) {
    case 'clock': {
      const [name, digital] = w.clock
      const title = scene.digital ? digital : name
      if (hide) return title
      const h = scene.digital ? scene.hours : scene.hours % 12 || 12
      const mm = String(scene.minutes).padStart(2, '0')
      return w.clockText(title, w.time(h, mm, scene.seconds))
    }
    case 'money': {
      const coins = scene.items.filter((i) => i.value <= 500 && i.count > 0)
      const notes = scene.items.filter((i) => i.value > 500 && i.count > 0)
      if (hide) return w.moneyHidden(coins.length > 0, notes.length > 0)
      const [fr, rp] = w.currency
      const sum = (list: typeof coins): [number, string][] => {
        const byValue = new Map<number, number>()
        for (const i of list) byValue.set(i.value, (byValue.get(i.value) ?? 0) + i.count)
        return [...byValue]
          .sort((a, b) => b[0] - a[0])
          .map(([v, c]) => [c, v < 100 ? `${v}${NB}${rp}` : `${n(v / 100)}${NB}${fr}`])
      }
      return w.money(sum(coins), sum(notes))
    }
    case 'ruler': {
      if (hide) return w.rulerHidden(scene.object !== undefined)
      const o = scene.object
      return w.ruler(
        n(scene.length),
        o ? [n(o.from / 10), n(o.to / 10)] : null,
        o?.label !== undefined ? field(o.label) : null,
      )
    }
    case 'figure': {
      const [name, squares, dots, atWord] = w.figure
      const g = scene.grid
      const title = g ? `${name} ${g.kind === 'dots' ? dots : squares}` : name
      if (hide) {
        // Polygons read as "Figur" without their corners, so counting items keep their answer.
        const kinds = [
          ...new Set(
            scene.items.map((item) => (item.kind === 'polygon' ? name : kindName(item, w))),
          ),
        ]
        return `${title}${w.colon}${kinds.join(', ')}`
      }
      const items = scene.items.map((item) =>
        describeItem(item, w, g !== undefined, field, at, atWord),
      )
      return `${title}${w.colon}${items.join(w.semi)}`
    }
    case 'solid': {
      const net = scene.net === true
      if (hide) return w.solidHidden[net ? 1 : 0]
      const name = net ? w.nets[scene.kind === 'cube' ? 0 : 1] : w.solids[scene.kind]
      const labels = (['a', 'b', 'c', 'r', 'h'] as const).flatMap((k) => {
        const v = scene.labels?.[k]
        if (v === undefined) return []
        // A label that is just the letter ("r") reads as the letter, not "r = r".
        return [v === ASKED ? `${k} ${w.asked}` : v === k ? k : `${k} = ${v}`]
      })
      return [name, ...labels].join(', ')
    }
    case 'cubes': {
      const top = scene.view === 'top'
      if (hide) return w.cubesHidden(top)
      const total = scene.heights.flat().reduce((a, b) => a + b, 0)
      const rows = scene.heights.map((row) => row.join(', '))
      return `${w.cubes(total, top)}, ${w.backToFront}${w.colon}${rows.join(w.semi)}`
    }
    case 'plane': {
      const points = scene.points ?? []
      const polygons = scene.polygons ?? []
      const lines = scene.lines ?? []
      if (hide)
        return w.plane + w.planeHidden(points.length > 0, polygons.length > 0, lines.length > 0)
      const sections = [w.ranges([n(scene.x[0]), n(scene.x[1])], [n(scene.y[0]), n(scene.y[1])])]
      if (points.length)
        sections.push(
          `${w.pointsWord} ${points
            .map((p) => (p.label === ASKED ? w.asked : `${p.label ?? ''}${at([p.x, p.y])}`))
            .join(', ')}`,
        )
      for (const poly of polygons) {
        const kind = poly.points.length === 2 ? w.segment : w.polygon(poly.points.length)
        sections.push(`${kind} ${poly.points.map(at).join(', ')}`)
      }
      for (const line of lines) {
        const label = line.label === undefined ? '' : ` ${field(line.label)}`
        if (line.kind === 'line')
          sections.push(`${w.line}${label}${w.colon}${equation(line.m, line.q, n)}`)
        else if (line.kind === 'segment')
          sections.push(`${w.segment}${label} ${w.fromTo(at(line.from), at(line.to))}`)
        else {
          const pts = line.points
          sections.push(
            `${w.curve}${label} ` +
              (pts.length <= 8
                ? `${w.through} ${pts.map(at).join(', ')}`
                : w.fromTo(at(pts[0]!), at(pts.at(-1)!))),
          )
        }
      }
      return `${w.plane}, ${sections.join(w.semi)}`
    }
    case 'chart': {
      const name = w.charts[scene.kind]
      const per =
        scene.kind === 'pictogram' && scene.perIcon !== undefined && scene.perIcon !== 1
          ? w.perIcon(n(scene.perIcon))
          : ''
      if (hide) return `${name}${per}${w.colon}${scene.categories.join(', ')}`
      const unit = scene.unit ? `${NB}${scene.unit}` : ''
      // "Mo: 12 kg; Di: 8 kg": categories may be numbers themselves (dice results).
      const pairs = scene.categories.map(
        (c, i) =>
          `${c}${w.colon}${scene.ask === i ? w.asked : `${n(scene.values[i] ?? 0)}${unit}`}`,
      )
      return `${name}${per}${w.colon}${pairs.join(w.semi)}`
    }
    case 'table': {
      const [name, withColumns] = w.table
      const head = scene.header ? `${name} ${withColumns} ${scene.header.join(', ')}` : name
      // Concealed: the heads only (column heads, and the head column of a table laid out across).
      if (hide)
        return scene.firstColumnHeader
          ? `${head}${w.colon}${scene.rows.map((row) => field(row[0])).join(', ')}`
          : head
      const rows = scene.rows.map((row) => {
        const cells = row.map(field)
        return scene.firstColumnHeader && cells.length > 1
          ? `${cells[0]}${w.colon}${cells.slice(1).join(', ')}`
          : cells.join(', ')
      })
      return `${head}${w.colon}${rows.join(w.semi)}`
    }
    case 'chance': {
      if (scene.kind === 'dice') {
        const faces = scene.faces
        if (hide || !faces) return w.diceHidden(faces?.length ?? 1)
        return w.dice(faces.map(String))
      }
      if (scene.kind === 'coin') {
        const faces = scene.faces
        if (hide) return w.coinHidden(faces?.length ?? 1)
        return w.coin(faces ? faces.map((f) => (f ? 1 : 0)) : null)
      }
      const spinner = scene.kind === 'spinner'
      if (hide) return w.chanceHidden[spinner ? 0 : 1]
      const total = scene.parts.reduce((sum, p) => sum + p.count, 0)
      const gender: Gender = spinner ? 'm' : 'f'
      const parts = scene.parts
        .filter((p) => p.count > 0)
        .map(
          (p) =>
            `${p.count} ${w.chanceTone(p.tone ?? 'a', gender, p.count)}` +
            (p.label !== undefined ? ` (${field(p.label)})` : ''),
        )
      return `${spinner ? w.spinner(total) : w.urn(total)}${w.colon}${join(parts, w.and)}`
    }
  }

  function kindName(item: FigureItem, words: Words): string {
    switch (item.kind) {
      case 'polygon':
        return words.polygon(item.points.length)
      case 'circle':
        return words.circle
      case 'segment':
        return words.segment
      case 'point':
        return words.point
      case 'axis':
        return words.axis
      case 'angle':
        return item.right ? words.rightAngle : words.angle
    }
  }
}

/** "y = 2x + 1", "y = −x", "y = 3" in the locale's numbers. */
function equation(m: number, q: number, n: (x: number) => string): string {
  const slope = m === 0 ? '' : m === 1 ? 'x' : m === -1 ? '−x' : `${n(m)}x`
  if (!slope) return `y = ${n(q)}`
  if (q === 0) return `y = ${slope}`
  return q > 0 ? `y = ${slope} + ${n(q)}` : `y = ${slope} − ${n(-q)}`
}

/** One figure item read aloud. */
function describeItem(
  item: FigureItem,
  w: Words,
  grid: boolean,
  field: (v: string | null | undefined) => string,
  at: (p: Point) => string,
  atWord: string,
): string {
  const label = (s: string | undefined) => (s === undefined ? '' : ` ${field(s)}`)
  switch (item.kind) {
    case 'polygon': {
      const names = item.vertexLabels ?? []
      const named = names.length === item.points.length && names.every((s) => s && s !== ASKED)
      const corner = (i: number) => {
        const s = names[i]
        if (s && s !== ASKED) return s
        return grid ? at(item.points[i]!) : w.corner(i + 1)
      }
      const parts = [w.polygon(item.points.length) + (named ? ` ${names.join('')}` : '')]
      if (grid) parts[0] += ` ${w.corners} ${item.points.map(at).join(', ')}`
      // Sides by their corners when every corner is named: "AB 5 cm, DA gesucht".
      const n = item.points.length
      const sides = (item.sideLabels ?? []).flatMap((s, i) =>
        s === null ? [] : [named ? `${names[i]}${names[(i + 1) % n]} ${field(s)}` : field(s)],
      )
      if (sides.length) parts.push(`${w.sides} ${sides.join(', ')}`)
      if (item.rightAngles?.length) parts.push(w.rightAngles(item.rightAngles.map(corner)))
      ;(item.angleLabels ?? []).forEach((s, i) => {
        if (s !== null) parts.push(w.angleAt(field(s), corner(i)))
      })
      return parts.join(', ')
    }
    case 'circle': {
      const onLine = item.radius === true || item.diameter === true
      let text = w.circle + (onLine ? '' : label(item.label))
      if (grid) text += ` ${w.centred} ${at(item.center)}`
      if (item.radius) text += `, ${w.radius}${label(item.label)}`
      if (item.diameter) text += `, ${w.diameter}${label(item.label)}`
      return text
    }
    case 'segment':
      return (
        w.segment +
        label(item.label) +
        (grid ? ` ${w.fromTo(at(item.from), at(item.to))}` : '') +
        (item.dashed ? `, ${w.dashed}` : '')
      )
    case 'point': {
      // "Punkt P(8|6)" like a point in the plane; an asked label keeps the coordinates apart.
      const named = item.label !== undefined && item.label !== ASKED
      return w.point + label(item.label) + (grid ? `${named ? '' : ' '}${at(item.at)}` : '')
    }
    case 'axis':
      return w.axis + label(item.label) + (grid ? ` ${w.fromTo(at(item.from), at(item.to))}` : '')
    case 'angle':
      return (
        (item.right ? w.rightAngle : w.angle) +
        label(item.label) +
        (grid ? ` ${atWord} ${at(item.vertex)}` : '')
      )
  }
}
