/**
 * Words of the answer inputs in every locale: accessible names of keys and
 * boxes, and the word between quotient and remainder. Romansh is AI-written
 * and unreviewed (gate G4).
 */
import type { Locale } from '@openmathesis/core'

export interface InputLabels {
  answer: string
  chooseAnswer: string
  whole: string
  numerator: string
  denominator: string
  quotient: string
  remainder: string
  /** Shown between the quotient and remainder boxes: "17 : 5 = 3 Rest 2". */
  remainderWord: string
  /** The two boxes of a point ( x | y ). */
  xCoordinate: string
  yCoordinate: string
  keypad: string
  delete: string
  point: string
  comma: string
  plus: string
  minus: string
  times: string
  divide: string
  open: string
  close: string
  fraction: string
  power: string
  left: string
  right: string
  /** Sort: the cards not placed yet (a group's name for screen readers). */
  toSort: string
  /** Sort: hidden before a group's name on its button ("Hierhin legen: Gemüse"). */
  putInto: string
  /** Sort and order: after a placed card's name ("Karotte, zurücknehmen"). */
  takeBack: string
  /** Order: the cards not placed yet. */
  toOrder: string
  /** Order: the numbered slots. */
  sequence: string
  /** Order: one slot ("Platz 2"). */
  slot: string
  /** Order: an empty slot. */
  empty: string
  /** Tiles: the sentence built so far. */
  sentence: string
  /** Tiles: the tiles not used yet. */
  tiles: string
  /** Text: the row of keys with accented letters. */
  accents: string
}

/** The accessible name of a box with a unit: "Antwort, cm". */
export function withUnit(name: string, unit: string | undefined): string {
  return unit ? `${name}, ${unit}` : name
}

export const INPUT_LABELS: Record<Locale, InputLabels> = {
  'de-CH': {
    answer: 'Antwort',
    chooseAnswer: 'Wähle eine Antwort',
    whole: 'Ganze',
    numerator: 'Zähler',
    denominator: 'Nenner',
    quotient: 'Ergebnis',
    remainder: 'Rest',
    remainderWord: 'Rest',
    xCoordinate: 'x-Koordinate',
    yCoordinate: 'y-Koordinate',
    keypad: 'Zahlentasten',
    delete: 'Löschen',
    point: 'Punkt',
    comma: 'Komma',
    plus: 'plus',
    minus: 'minus',
    times: 'mal',
    divide: 'geteilt durch',
    open: 'Klammer auf',
    close: 'Klammer zu',
    fraction: 'Bruch',
    power: 'Hochzahl',
    left: 'nach links',
    right: 'nach rechts',
    toSort: 'Karten zum Einordnen',
    putInto: 'Hierhin legen:',
    takeBack: 'zurücknehmen',
    toOrder: 'Karten zum Ordnen',
    sequence: 'Reihenfolge',
    slot: 'Platz',
    empty: 'leer',
    sentence: 'Dein Satz',
    tiles: 'Wörter',
    accents: 'Buchstaben mit Akzent',
  },
  'fr-CH': {
    answer: 'Réponse',
    chooseAnswer: 'Choisis une réponse',
    whole: 'Entiers',
    numerator: 'Numérateur',
    denominator: 'Dénominateur',
    quotient: 'Quotient',
    remainder: 'Reste',
    remainderWord: 'reste',
    xCoordinate: 'coordonnée x',
    yCoordinate: 'coordonnée y',
    keypad: 'Pavé numérique',
    delete: 'Effacer',
    point: 'point',
    comma: 'virgule',
    plus: 'plus',
    minus: 'moins',
    times: 'fois',
    divide: 'divisé par',
    open: 'parenthèse ouvrante',
    close: 'parenthèse fermante',
    fraction: 'fraction',
    power: 'exposant',
    left: 'vers la gauche',
    right: 'vers la droite',
    toSort: 'Cartes à classer',
    putInto: 'Mettre ici :',
    takeBack: 'reprendre',
    toOrder: 'Cartes à ranger',
    sequence: 'Ordre',
    slot: 'Place',
    empty: 'vide',
    sentence: 'Ta phrase',
    tiles: 'Mots',
    accents: 'Lettres accentuées',
  },
  'it-CH': {
    answer: 'Risposta',
    chooseAnswer: 'Scegli una risposta',
    whole: 'Interi',
    numerator: 'Numeratore',
    denominator: 'Denominatore',
    quotient: 'Quoziente',
    remainder: 'Resto',
    remainderWord: 'resto',
    xCoordinate: 'coordinata x',
    yCoordinate: 'coordinata y',
    keypad: 'Tastierino numerico',
    delete: 'Cancella',
    point: 'punto',
    comma: 'virgola',
    plus: 'più',
    minus: 'meno',
    times: 'per',
    divide: 'diviso',
    open: 'parentesi aperta',
    close: 'parentesi chiusa',
    fraction: 'frazione',
    power: 'esponente',
    left: 'a sinistra',
    right: 'a destra',
    toSort: 'Carte da classificare',
    putInto: 'Metti qui:',
    takeBack: 'riprendi',
    toOrder: 'Carte da ordinare',
    sequence: 'Ordine',
    slot: 'Posto',
    empty: 'vuoto',
    sentence: 'La tua frase',
    tiles: 'Parole',
    accents: 'Lettere accentate',
  },
  en: {
    answer: 'Answer',
    chooseAnswer: 'Choose an answer',
    whole: 'Whole number',
    numerator: 'Numerator',
    denominator: 'Denominator',
    quotient: 'Quotient',
    remainder: 'Remainder',
    remainderWord: 'R',
    xCoordinate: 'x-coordinate',
    yCoordinate: 'y-coordinate',
    keypad: 'Number keys',
    delete: 'Delete',
    point: 'point',
    comma: 'comma',
    plus: 'plus',
    minus: 'minus',
    times: 'times',
    divide: 'divided by',
    open: 'open bracket',
    close: 'close bracket',
    fraction: 'fraction',
    power: 'exponent',
    left: 'left',
    right: 'right',
    toSort: 'Cards to sort',
    putInto: 'Put here:',
    takeBack: 'take back',
    toOrder: 'Cards to put in order',
    sequence: 'Order',
    slot: 'Place',
    empty: 'empty',
    sentence: 'Your sentence',
    tiles: 'Words',
    accents: 'Letters with accents',
  },
  rm: {
    answer: 'Resposta',
    chooseAnswer: 'Tscherna ina resposta',
    whole: 'Entirs',
    numerator: 'Dumbrader',
    denominator: 'Numnader',
    quotient: 'Quozient',
    remainder: 'Rest',
    remainderWord: 'rest',
    xCoordinate: 'coordinata x',
    yCoordinate: 'coordinata y',
    keypad: 'Tastas da cifras',
    delete: 'Stizzar',
    point: 'punct',
    comma: 'comma',
    plus: 'plus',
    minus: 'minus',
    times: 'giada',
    divide: 'dividì tras',
    open: 'parantesa averta',
    close: 'parantesa serrada',
    fraction: 'fracziun',
    power: 'exponent',
    left: 'a sanestra',
    right: 'a dretga',
    toSort: 'Cartas da classifitgar',
    putInto: 'Metter qua:',
    takeBack: 'prender enavos',
    toOrder: 'Cartas da metter en urden',
    sequence: 'Urden',
    slot: 'Plaz',
    empty: 'vid',
    sentence: 'Tia frasa',
    tiles: 'Pleds',
    accents: 'Bustabs cun accent',
  },
}
