/**
 * Scene descriptions in French: U+00A0 before a colon, U+202F before a semicolon (`typeset`
 * makes sure of it for the whole description); 0 and 1 count in the singular.
 */
import { frenchTypography } from '@openmathesis/core'
import type { ChanceTone, Tone } from '../types.ts'
import { balanceSide, count, join, NB, placeParts, withParts } from './text.ts'
import type { Gender, SceneWords } from './types.ts'

// Tones as words. Dots read as hachuré and pointillé; chance devices as rayé and à pois, with
// the gender and number of the sectors (m) or balls (f).

const fillTones: Record<Tone | 'empty', [string, string]> = {
  a: ['plein', 'pleins'],
  b: ['hachuré', 'hachurés'],
  c: ['pointillé', 'pointillés'],
  empty: ['vide', 'vides'],
}

const chanceTone = (t: ChanceTone, g: Gender, n: number): string => {
  const pl = n >= 2 ? 's' : ''
  const e = g === 'f' ? 'e' : ''
  return { a: `plein${e}${pl}`, b: `rayé${e}${pl}`, c: 'à pois', d: `quadrillé${e}${pl}` }[t]
}

const POLYGONS: Record<number, string> = {
  3: 'triangle',
  4: 'quadrilatère',
  5: 'pentagone',
  6: 'hexagone',
  8: 'octogone',
}

export const frCH: SceneWords = {
  and: 'et',
  colon: '\u00a0: ',
  semi: '\u202f; ',
  empty: 'vide',
  asked: 'à trouver',
  typeset: frenchTypography,
  pictureHidden: 'une image',
  twentyFrame: (g, c) =>
    `Cadre de vingt avec ${join(g.map(String), 'et')} ${g.reduce((a, b) => a + b, 0) === 1 ? 'jeton' : 'jetons'}` +
    (c ? `, dont ${c} ${c === 1 ? 'barré' : 'barrés'}` : ''),
  twentyFrameHidden: (c) => 'Cadre de vingt avec des jetons' + (c ? ', certains barrés' : ''),
  numberLine: (range, marks, jumps) =>
    (range ? `Droite numérique de ${range[0]} à ${range[1]}` : 'Droite numérique vide') +
    (marks.length ? `, marqués\u00a0: ${marks.join(', ')}` : '') +
    (jumps.length ? `, sauts\u00a0: ${jumps.map(([a, b]) => `de ${a} à ${b}`).join(', ')}` : ''),
  numberLineHidden: (range, marks, jumps) =>
    (range ? `Droite numérique de ${range[0]} à ${range[1]}` : 'Droite numérique vide') +
    withParts(
      [
        marks === 1 ? 'un point marqué' : marks ? 'des points marqués' : '',
        jumps === 1 ? 'un saut' : jumps ? 'des sauts' : '',
      ],
      'avec',
      'et',
    ),
  placeValue: (places, rows) =>
    `Tableau de numération avec ${places.join(', ')}\u00a0: ${rows.join('\u202f; ')}`,
  placeValueHidden: (places) => `Tableau de numération avec ${places.join(', ')}`,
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
  blocksHidden: 'Matériel en base dix',
  fractionBars: (b) =>
    `Bandes de fractions\u00a0: ${b
      .map(
        ([p, s, l]) =>
          `${s} ${s < 2 ? 'part colorée' : 'parts colorées'} sur ${p}` +
          (l ? ` (le tout\u00a0: ${l})` : ''),
      )
      .join('\u202f; ')}`,
  fractionBarsHidden: 'Bandes de fractions avec des parts colorées',
  balance: (l, r) => `Balance en équilibre\u00a0: à gauche ${l}, à droite ${r}`,
  balanceHidden: 'Balance en équilibre avec des boîtes et des poids',
  balanceSide: balanceSide(['boîte', 'boîtes'], ['poids', 'poids'], 'et', 'rien'),
  wall: (n) => `Mur de nombres de ${n} rangées`,
  bottomUp: 'de bas en haut',
  triangle: [
    'Triangle de calcul',
    'à l’intérieur',
    'en haut',
    'en bas à gauche',
    'en bas à droite',
    'à l’extérieur',
    'à gauche',
    'en bas',
    'à droite',
  ],
  dots: (n) => count(n, 'point', 'points', true),
  withDots: 'avec des points',
  chart: (range, rows) =>
    range
      ? `Tableau des nombres de ${range[0]} à ${range[1]}`
      : `Tableau des nombres, ${count(rows, 'ligne', 'lignes', true)}`,
  cellTones: { a: 'cases pleines', b: 'cases hachurées', c: 'cases pointillées' },
  marked: 'marqués',
  blankCells: 'cases vides',
  cell: (r, c) => `ligne ${r} colonne ${c}`,
  chartHidden: (marked, blank) =>
    withParts([marked ? 'des cases marquées' : '', blank ? 'des cases vides' : ''], 'avec', 'et'),
  dotField: (squares, rows, cols, fill, [sr, sc]) =>
    `${squares ? 'Grille' : 'Champ de points'} de ${count(rows, 'rangée', 'rangées', true)} de ` +
    (squares ? count(cols, 'carré', 'carrés', true) : count(cols, 'point', 'points', true)) +
    (fill.length
      ? `, dont ${join(
          fill.map(([t, c]) => count(c, ...fillTones[t], true)),
          'et',
        )}`
      : '') +
    (sr ? `, trait de séparation après ${count(sr, 'rangée', 'rangées', true)}` : '') +
    (sc ? `, trait de séparation après ${count(sc, 'colonne', 'colonnes', true)}` : ''),
  dotFieldHidden: (squares, split) =>
    (squares ? 'Grille' : 'Champ de points') + (split ? ' avec un trait de séparation' : ''),
  area: ['Rectangle', 'Croix de multiplication'],
  times: 'fois',
  cells: 'cases',
  by: 'sur',
  groups: (g, e, l) =>
    [
      g === 0
        ? ''
        : e === 0
          ? count(g, 'assiette vide', 'assiettes vides', true)
          : `${count(g, 'assiette', 'assiettes', true)} avec ${count(e, 'jeton', 'jetons', true)}${g > 1 ? ' chacune' : ''}`,
      l === 0
        ? ''
        : g === 0
          ? count(l, 'jeton', 'jetons', true)
          : `et ${count(l, 'jeton', 'jetons', true)} à part`,
    ]
      .filter(Boolean)
      .join(', '),
  groupsHidden: (g, filled, loose) =>
    !g
      ? 'Jetons'
      : filled
        ? 'Assiettes avec des jetons' + (loose ? ', et des jetons à part' : '')
        : 'Assiettes vides' + (loose ? ' et jetons' : ''),
  tree: ['Arbre des facteurs', 'Arbre de calcul'],
  column: ['Calcul écrit', 'trait', 'retenues'],
  doubleLine: ['Barre de pourcentage', 'Double droite numérique'],
  corresponds: 'correspond à',
  shadedTo: (x) => `colorée jusqu’à ${x}`,
  partlyShaded: 'partiellement colorée',
  shape: (shape, p, equal, s) => {
    const name = { circle: 'Cercle', rect: 'Rectangle', square: 'Carré' }[shape]
    return p === 1
      ? `${name} non partagé${s ? ', coloré' : ''}`
      : `${name} partagé en ${p} parts ${equal ? 'égales' : 'inégales'}, dont ${s} ${s < 2 ? 'colorée' : 'colorées'}`
  },
  shapeHidden: (shape, s) =>
    `${{ circle: 'Cercle', rect: 'Rectangle', square: 'Carré' }[shape]} partagé en parts` +
    (s ? ', certaines colorées' : ''),
  placeNames: {
    9: 'milliards',
    8: 'centaines de millions',
    7: 'dizaines de millions',
    6: 'millions',
    5: 'centaines de mille',
    4: 'dizaines de mille',
    3: 'milliers',
    2: 'centaines',
    1: 'dizaines',
    0: 'unités',
    [-1]: 'dixièmes',
    [-2]: 'centièmes',
    [-3]: 'millièmes',
    [-4]: 'dix-millièmes',
    [-5]: 'cent-millièmes',
    [-6]: 'millionièmes',
  },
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
  ruler: (length, object, label) =>
    `Règle de 0 à ${length}${NB}cm` +
    (object ? `, au-dessus une bande de ${object[0]}${NB}cm à ${object[1]}${NB}cm` : '') +
    (label ? ` (${label})` : ''),
  rulerHidden: (object) => 'Règle' + (object ? ' avec une bande au-dessus' : ''),
  figure: ['Figure', 'sur papier quadrillé', 'sur une grille de points', 'en'],
  polygon: (n) => POLYGONS[n] ?? 'polygone',
  corners: 'de sommets',
  sides: 'côtés',
  corner: (i) => `sommet ${i}`,
  rightAngles: (at) => `${at.length === 1 ? 'angle droit' : 'angles droits'} en ${join(at, 'et')}`,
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
  chanceTone,
  dice: (f) =>
    f.length === 1 ? `Dé, face du dessus ${f[0]}` : `Deux dés, faces du dessus ${join(f, 'et')}`,
  diceHidden: (n) => (n === 2 ? 'Deux dés' : 'Un dé'),
  coin: (f) =>
    !f
      ? 'Pièce, côté face et côté pile'
      : `${f.length === 1 ? 'Pièce' : `${f.length} pièces`}\u00a0: ${f.map((x) => (x ? 'pile' : 'face')).join(', ')}`,
  coinHidden: (n) => (n > 1 ? 'Pièces' : 'Pièce'),
}
