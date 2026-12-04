/**
 * Words of the pen input and the scratchpad in every locale. Romansh is
 * AI-written and unreviewed (gate G4).
 */
import type { Locale } from '@openmathesis/core'

export interface InkLabels {
  /** Switch to writing by hand. */
  pen: string
  /** Switch to the keypad. */
  keys: string
  /** Group name of the two switches. */
  inputMode: string
  /** Accessible name of a writing box. */
  writeHere: string
  scratchpad: string
  scratchpadHint: string
  undo: string
  clear: string
  eraser: string
  /** Before the reading of the student's writing: "Gelesen: 42". */
  read: string
  nothingRead: string
  /** Above the alternatives for a symbol. */
  meant: string
  /** Accessible suffix of a symbol button: "7, ändern". */
  change: string
  loading: string
  /** Accessible suffix of a symbol the reader is unsure about. */
  unsure: string
}

export const INK_LABELS: Record<Locale, InkLabels> = {
  'de-CH': {
    pen: 'Stift',
    keys: 'Tasten',
    inputMode: 'Eingabe',
    writeHere: 'Schreibfeld',
    scratchpad: 'Notizblatt',
    scratchpadHint:
      'Hier kannst du rechnen und skizzieren. Nichts davon wird gespeichert oder ausgewertet.',
    undo: 'Rückgängig',
    clear: 'Alles löschen',
    eraser: 'Radierer',
    read: 'Gelesen',
    nothingRead: 'Schreibe deine Antwort ins Feld.',
    meant: 'Was hast du geschrieben?',
    change: 'ändern',
    loading: 'Der Stift wird vorbereitet …',
    unsure: 'unsicher',
  },
  'fr-CH': {
    pen: 'Stylet',
    keys: 'Touches',
    inputMode: 'Saisie',
    writeHere: 'Zone d’écriture',
    scratchpad: 'Brouillon',
    scratchpadHint: 'Ici, tu peux calculer et dessiner. Rien n’est enregistré ni analysé.',
    undo: 'Annuler',
    clear: 'Tout effacer',
    eraser: 'Gomme',
    read: 'Lu',
    nothingRead: 'Écris ta réponse dans la zone.',
    meant: 'Qu’as-tu écrit ?',
    change: 'modifier',
    loading: 'Préparation du stylet…',
    unsure: 'incertain',
  },
  'it-CH': {
    pen: 'Penna',
    keys: 'Tasti',
    inputMode: 'Inserimento',
    writeHere: 'Campo di scrittura',
    scratchpad: 'Foglio di brutta',
    scratchpadHint: 'Qui puoi calcolare e disegnare. Niente viene salvato o analizzato.',
    undo: 'Annulla',
    clear: 'Cancella tutto',
    eraser: 'Gomma',
    read: 'Letto',
    nothingRead: 'Scrivi la tua risposta nel campo.',
    meant: 'Che cosa hai scritto?',
    change: 'cambia',
    loading: 'Preparo la penna…',
    unsure: 'incerto',
  },
  en: {
    pen: 'Pen',
    keys: 'Keys',
    inputMode: 'Input',
    writeHere: 'Writing area',
    scratchpad: 'Scratchpad',
    scratchpadHint: 'Work things out here. Nothing on it is saved or analysed.',
    undo: 'Undo',
    clear: 'Clear all',
    eraser: 'Eraser',
    read: 'Read as',
    nothingRead: 'Write your answer in the box.',
    meant: 'What did you write?',
    change: 'change',
    loading: 'Getting the pen ready…',
    unsure: 'unsure',
  },
  rm: {
    pen: 'Rispli',
    keys: 'Tastas',
    inputMode: 'Endataziun',
    writeHere: 'Champ da scriver',
    scratchpad: 'Fegl da notizias',
    scratchpadHint: 'Qua pos ti quintar e skizzar. Nagut na vegn memorisà u evaluà.',
    undo: 'Revocar',
    clear: 'Stizzar tut',
    eraser: 'Gumma',
    read: 'Legì',
    nothingRead: 'Scriva tia resposta en il champ.',
    meant: 'Tge has ti scrit?',
    change: 'midar',
    loading: 'Il rispli vegn preparà…',
    unsure: 'malsegir',
  },
}
