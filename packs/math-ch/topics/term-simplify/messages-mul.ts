/**
 * Messages of the skill term.mul (theory.md sections 5, 6 and 8 G).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP } from '@openmathesis/pack-sdk'

export const mulMessages: Messages = {
  'de-CH': {
    'term.mul.prompt': 'Vereinfache das Produkt {term}.',
    'term.mul.step.square': 'Quadrieren heisst: mit sich selbst multiplizieren. {eq}',
    'term.mul.step.sign':
      '{count, plural, one {Ein Faktor ist negativ, also ist das Produkt negativ.} other {Zwei Faktoren sind negativ. Minus mal Minus gibt Plus, also ist das Produkt positiv.}}',
    'term.mul.step.numbers': 'Zahlen mal Zahlen: {eq}',
    'term.mul.step.power': 'Gleiche Variablen ergeben eine Potenz: {eq}',
    'term.mul.step.letters':
      'Variablen mal Variablen: Du schreibst sie alphabetisch hinter die Zahl, {letters}.',
    'term.mul.hint.square': 'Schreibe das Quadrat als Produkt: {eq}',
    'term.mul.hint.split': 'Rechne Zahlen mal Zahlen und Variablen mal Variablen.',
    'term.mul.hint.sign':
      'Zähle zuerst die negativen Faktoren. Dann rechnest du ohne Vorzeichen weiter.',
    'term.mul.hint.power': 'Gleiche Variablen werden zur Potenz: {eq}',
    'term.mul.hint.numbers': 'Rechne zuerst {product}.',
    'term.mul.feedback.power-dropped':
      'Kommt {v} in zwei Faktoren vor, entsteht eine Potenz: {eq}. Gleiche Variablen verschwinden nicht.',
    'term.mul.feedback.added-instead':
      'Das ist ein Produkt, keine Summe. Teste mit {test}: {right}, aber {wrong}.',
    'term.mul.feedback.sign-lost':
      '{count, plural, one {Ein Faktor ist negativ, also ist das Produkt negativ.} other {Minus mal Minus gibt Plus, also ist das Produkt positiv.}}',
    'term.mul.feedback.sign-lost-square':
      'Ein Quadrat ist ein Produkt aus zwei gleichen Faktoren: {eq}. Minus mal Minus gibt Plus.',
    'term.mul.feedback.square-coefficient-kept':
      'Das Quadrat gilt für den ganzen Inhalt der Klammer: {eq}. Auch die Zahl wird quadriert: {num}.',
  },
  'fr-CH': {
    'term.mul.prompt': 'Simplifie le produit {term}.',
    'term.mul.step.square': `Élever au carré, c’est multiplier par lui-même${NBSP}: {eq}`,
    'term.mul.step.sign': `{count, plural, one {Un facteur est négatif, donc le produit est négatif.} other {Deux facteurs sont négatifs. Moins fois moins donne plus, donc le produit est positif.}}`,
    'term.mul.step.numbers': `Les nombres entre eux${NBSP}: {eq}`,
    'term.mul.step.power': `Des lettres égales donnent une puissance${NBSP}: {eq}`,
    'term.mul.step.letters': `Les lettres entre elles${NBSP}: tu les écris dans l’ordre alphabétique après le nombre, {letters}.`,
    'term.mul.hint.square': `Écris le carré comme un produit${NBSP}: {eq}`,
    'term.mul.hint.split': 'Multiplie les nombres entre eux et les lettres entre elles.',
    'term.mul.hint.sign': 'Compte d’abord les facteurs négatifs. Ensuite, calcule sans les signes.',
    'term.mul.hint.power': `Des lettres égales deviennent une puissance${NBSP}: {eq}`,
    'term.mul.hint.numbers': 'Calcule d’abord {product}.',
    'term.mul.feedback.power-dropped': `Si {v} apparaît dans deux facteurs, on obtient une puissance${NBSP}: {eq}. Les lettres égales ne disparaissent pas.`,
    'term.mul.feedback.added-instead': `C’est un produit, pas une somme. Vérifie avec {test}${NBSP}: {right}, mais {wrong}.`,
    'term.mul.feedback.sign-lost':
      '{count, plural, one {Un facteur est négatif, donc le produit est négatif.} other {Moins fois moins donne plus, donc le produit est positif.}}',
    'term.mul.feedback.sign-lost-square': `Un carré est le produit de deux facteurs égaux${NBSP}: {eq}. Moins fois moins donne plus.`,
    'term.mul.feedback.square-coefficient-kept': `Le carré porte sur tout le contenu de la parenthèse${NBSP}: {eq}. Le nombre aussi est élevé au carré${NBSP}: {num}.`,
  },
  'it-CH': {
    'term.mul.prompt': 'Semplifica il prodotto {term}.',
    'term.mul.step.square': 'Elevare al quadrato significa moltiplicare per sé stesso: {eq}',
    'term.mul.step.sign':
      '{count, plural, one {Un fattore è negativo, quindi il prodotto è negativo.} other {Due fattori sono negativi. Meno per meno dà più, quindi il prodotto è positivo.}}',
    'term.mul.step.numbers': 'I numeri con i numeri: {eq}',
    'term.mul.step.power': 'Lettere uguali danno una potenza: {eq}',
    'term.mul.step.letters':
      'Le lettere con le lettere: le scrivi in ordine alfabetico dopo il numero, {letters}.',
    'term.mul.hint.square': 'Scrivi il quadrato come prodotto: {eq}',
    'term.mul.hint.split': 'Moltiplica i numeri con i numeri e le lettere con le lettere.',
    'term.mul.hint.sign': 'Conta prima i fattori negativi. Poi calcola senza segni.',
    'term.mul.hint.power': 'Lettere uguali diventano una potenza: {eq}',
    'term.mul.hint.numbers': 'Calcola prima {product}.',
    'term.mul.feedback.power-dropped':
      'Se {v} compare in due fattori, si ottiene una potenza: {eq}. Le lettere uguali non spariscono.',
    'term.mul.feedback.added-instead':
      'È un prodotto, non una somma. Prova con {test}: {right}, ma {wrong}.',
    'term.mul.feedback.sign-lost':
      '{count, plural, one {Un fattore è negativo, quindi il prodotto è negativo.} other {Meno per meno dà più, quindi il prodotto è positivo.}}',
    'term.mul.feedback.sign-lost-square':
      'Un quadrato è il prodotto di due fattori uguali: {eq}. Meno per meno dà più.',
    'term.mul.feedback.square-coefficient-kept':
      'Il quadrato vale per tutto il contenuto della parentesi: {eq}. Anche il numero va elevato al quadrato: {num}.',
  },
  en: {
    'term.mul.prompt': 'Simplify the product {term}.',
    'term.mul.step.square': 'Squaring means multiplying by itself: {eq}',
    'term.mul.step.sign':
      '{count, plural, one {One factor is negative, so the product is negative.} other {Two factors are negative. Minus times minus gives plus, so the product is positive.}}',
    'term.mul.step.numbers': 'Numbers with numbers: {eq}',
    'term.mul.step.power': 'Equal letters make a power: {eq}',
    'term.mul.step.letters':
      'Letters with letters: write them in alphabetical order after the number, {letters}.',
    'term.mul.hint.square': 'Write the square as a product: {eq}',
    'term.mul.hint.split': 'Multiply numbers with numbers and letters with letters.',
    'term.mul.hint.sign': 'First count the negative factors. Then work without the signs.',
    'term.mul.hint.power': 'Equal letters become a power: {eq}',
    'term.mul.hint.numbers': 'First work out {product}.',
    'term.mul.feedback.power-dropped':
      'If {v} is in two factors, you get a power: {eq}. Equal letters do not disappear.',
    'term.mul.feedback.added-instead':
      'This is a product, not a sum. Test with {test}: {right}, but {wrong}.',
    'term.mul.feedback.sign-lost':
      '{count, plural, one {One factor is negative, so the product is negative.} other {Minus times minus gives plus, so the product is positive.}}',
    'term.mul.feedback.sign-lost-square':
      'A square is a product of two equal factors: {eq}. Minus times minus gives plus.',
    'term.mul.feedback.square-coefficient-kept':
      'The square applies to everything in the bracket: {eq}. The number is squared too: {num}.',
  },
  rm: {
    'term.mul.prompt': 'Simplifitgescha il product {term}.',
    'term.mul.step.square': 'Quadrar vul dir: multiplitgar cun sasez. {eq}',
    'term.mul.step.sign':
      '{count, plural, one {In factur è negativ, pia è il product negativ.} other {Dus facturs èn negativs. Minus giada minus dat plus, pia è il product positiv.}}',
    'term.mul.step.numbers': 'Dumbers giada dumbers: {eq}',
    'term.mul.step.power': 'Medemas variablas dattan ina potenza: {eq}',
    'term.mul.step.letters':
      'Variablas giada variablas: ti las scrivas en urden alfabetic suenter il dumber, {letters}.',
    'term.mul.hint.square': 'Scriva il quadrat sco product: {eq}',
    'term.mul.hint.split': 'Quinta dumbers giada dumbers e variablas giada variablas.',
    'term.mul.hint.sign': 'Dumbra l’emprim ils facturs negativs. Lura quintas ti senza segns.',
    'term.mul.hint.power': 'Medemas variablas daventan ina potenza: {eq}',
    'term.mul.hint.numbers': 'Quinta l’emprim {product}.',
    'term.mul.feedback.power-dropped':
      'Sche {v} è en dus facturs, dat quai ina potenza: {eq}. Medemas variablas na svaneschan betg.',
    'term.mul.feedback.added-instead':
      'Quai è in product, betg ina summa. Emprova cun {test}: {right}, ma {wrong}.',
    'term.mul.feedback.sign-lost':
      '{count, plural, one {In factur è negativ, pia è il product negativ.} other {Minus giada minus dat plus, pia è il product positiv.}}',
    'term.mul.feedback.sign-lost-square':
      'In quadrat è in product da dus facturs medems: {eq}. Minus giada minus dat plus.',
    'term.mul.feedback.square-coefficient-kept':
      'Il quadrat vala per l’entir cuntegn da la parantesa: {eq}. Er il dumber vegn quadrà: {num}.',
  },
}
