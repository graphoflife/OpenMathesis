/**
 * Messages of eq.brackets (theory.md sections 6, 8 F and 9). Romansh is
 * AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP } from '@openmathesis/pack-sdk'

export const bracketsMessages: Messages = {
  'de-CH': {
    'eq.brackets.hint.minus':
      'Ein Minus vor einer Klammer ist ein −1: Es ändert das Vorzeichen jedes Summanden in der Klammer. Löse zuerst alle Klammern auf.',
    'eq.brackets.feedback.sign-second-kept':
      'Das Minus vor der Klammer ändert das Vorzeichen jedes Summanden in der Klammer, auch des zweiten: {eq}.',
    'eq.brackets.feedback.difference-times-bracket':
      'Punkt vor Strich: In {term} rechnest du zuerst das Produkt {product}, nicht {wrong}. Richtig ist {eq}.',
    'eq.brackets.lesson.explain':
      'Ein Minus vor einer Klammer bedeutet mal −1: {minus}. Die −1 multipliziert jeden Summanden in der Klammer, auch den zweiten. Genauso bei einem negativen Faktor: {factor}.',
    'eq.brackets.lesson.order':
      'Punkt vor Strich gilt auch hier: In {term} gehört die {k} zur Klammer. Löse die Klammer auf: {eq}. Rechne nie zuerst die Zahl davor minus {k}.',
  },
  'fr-CH': {
    'eq.brackets.hint.minus': `Un signe moins devant une parenthèse, c’est un −1${NBSP}: il change le signe de chaque terme de la parenthèse. Supprime d’abord toutes les parenthèses.`,
    'eq.brackets.feedback.sign-second-kept': `Le signe moins devant la parenthèse change le signe de chaque terme de la parenthèse, aussi du deuxième${NBSP}: {eq}.`,
    'eq.brackets.feedback.difference-times-bracket': `La multiplication d’abord${NBSP}: dans {term}, tu calcules d’abord le produit {product}, et non {wrong}. Juste${NBSP}: {eq}.`,
    'eq.brackets.lesson.explain': `Un signe moins devant une parenthèse veut dire fois −1${NBSP}: {minus}. Le −1 multiplie chaque terme de la parenthèse, aussi le deuxième. C’est pareil avec un facteur négatif${NBSP}: {factor}.`,
    'eq.brackets.lesson.order': `La multiplication passe aussi ici avant la soustraction${NBSP}: dans {term}, le {k} appartient à la parenthèse. Développe${NBSP}: {eq}. Ne calcule jamais d’abord le nombre devant moins {k}.`,
  },
  'it-CH': {
    'eq.brackets.hint.minus':
      'Un segno meno davanti a una parentesi è un −1: cambia il segno di ogni termine nella parentesi. Togli prima tutte le parentesi.',
    'eq.brackets.feedback.sign-second-kept':
      'Il segno meno davanti alla parentesi cambia il segno di ogni termine nella parentesi, anche del secondo: {eq}.',
    'eq.brackets.feedback.difference-times-bracket':
      'Prima la moltiplicazione: in {term} calcoli prima il prodotto {product}, non {wrong}. Giusto è {eq}.',
    'eq.brackets.lesson.explain':
      'Un segno meno davanti a una parentesi vuol dire per −1: {minus}. Il −1 moltiplica ogni termine nella parentesi, anche il secondo. Lo stesso vale per un fattore negativo: {factor}.',
    'eq.brackets.lesson.order':
      'Anche qui la moltiplicazione viene prima: in {term} il {k} appartiene alla parentesi. Togli la parentesi: {eq}. Non calcolare mai prima il numero davanti meno {k}.',
  },
  en: {
    'eq.brackets.hint.minus':
      'A minus before a bracket is a −1: it changes the sign of every term in the bracket. Remove all brackets first.',
    'eq.brackets.feedback.sign-second-kept':
      'The minus before the bracket changes the sign of every term in the bracket, the second one too: {eq}.',
    'eq.brackets.feedback.difference-times-bracket':
      'Multiplication first: in {term} you work out the product {product} first, not {wrong}. Correct is {eq}.',
    'eq.brackets.lesson.explain':
      'A minus before a bracket means times −1: {minus}. The −1 multiplies every term in the bracket, the second one too. It is the same with a negative factor: {factor}.',
    'eq.brackets.lesson.order':
      'Multiplication still comes first: in {term} the {k} belongs to the bracket. Expand it: {eq}. Never work out the number in front minus {k} first.',
  },
  rm: {
    'eq.brackets.hint.minus':
      'In minus davant ina parantesa è in −1: El mida il segn da mintga summand en la parantesa. Dissolva l’emprim tut las parantesas.',
    'eq.brackets.feedback.sign-second-kept':
      'Il minus davant la parantesa mida il segn da mintga summand en la parantesa, era dal segund: {eq}.',
    'eq.brackets.feedback.difference-times-bracket':
      'L’emprim la multiplicaziun: En {term} quintas ti l’emprim il product {product}, betg {wrong}. Correct è {eq}.',
    'eq.brackets.lesson.explain':
      'In minus davant ina parantesa munta giada −1: {minus}. Il −1 multiplitgescha mintga summand en la parantesa, era il segund. Il medem vala per in factur negativ: {factor}.',
    'eq.brackets.lesson.order':
      'Era qua vegn la multiplicaziun l’emprim: En {term} tutga il {k} tar la parantesa. Dissolva la parantesa: {eq}. Quinta mai l’emprim il dumber davant minus {k}.',
  },
}
