/** Messages of `num.addsub10` (plus and minus within 10). Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const addSub10Messages: Messages = {
  'de-CH': {
    'num.addsub10.prompt.family': 'Du weisst: {known}. Rechne {expr}.',
    'num.addsub10.step.lay-add': 'Lege {a} Plättchen hin. Lege {b} dazu.',
    'num.addsub10.step.lay-sub': 'Lege {a} Plättchen hin. Nimm {b} weg.',
    'num.addsub10.step.zero-add': 'Plus 0 heisst: Es kommt nichts dazu.',
    'num.addsub10.step.zero-sub': 'Minus 0 heisst: Du nimmst nichts weg.',
    'num.addsub10.step.five': 'Sieh die Fünf: {x} ist 5 und {rest}.',
    'num.addsub10.step.together': 'Zusammen sind es {x}: {eq}',
    'num.addsub10.step.left':
      '{x, plural, =0 {Es bleibt nichts übrig} one {# Plättchen bleibt übrig} other {# Plättchen bleiben übrig}}: {eq}',
    'num.addsub10.step.swap': 'Tauschaufgabe: {eq}. Das Ergebnis bleibt gleich.',
    'num.addsub10.step.family': 'Du weisst: {known}. Nimm die {b} wieder weg.',
    'num.addsub10.hint.frame': 'Stell dir die Plättchen in der Zehnerreihe vor.',
    'num.addsub10.hint.add': 'Lege {a} Plättchen hin und {b} dazu. Wie viele sind es?',
    'num.addsub10.hint.sub': 'Lege {a} Plättchen hin und nimm {b} weg. Wie viele bleiben?',
    'num.addsub10.hint.zero': '0 heisst: nichts.',
    'num.addsub10.hint.family': 'Die Zahlen {p}, {q} und {s} gehören zusammen.',
    'num.addsub10.hint.reverse': 'Welche Zahl und {b} sind zusammen {a}?',
    'num.addsub10.hint.swap': 'Tauschaufgabe: Das Ergebnis bleibt gleich.',
    'num.addsub10.feedback.count-on':
      'Beim Weiterzählen zählst du die Sprünge, nicht die Startzahl.',
    'num.addsub10.feedback.count-back':
      'Beim Rückwärtszählen zählst du die Sprünge, nicht die Startzahl.',
    'num.addsub10.feedback.adds': 'Schau das Zeichen an: Minus heisst wegnehmen. Nimm {b} weg.',
    'num.addsub10.feedback.zero':
      '0 heisst: nichts. Kommt nichts dazu oder geht nichts weg, bleibt die Zahl gleich.',
    'num.addsub10.lesson.explain':
      'Die Fünf hilft: 5 und 3 sind 8. Du siehst es ohne Zählen: {eq}.',
  },
  'fr-CH': {
    'num.addsub10.prompt.family': `Tu sais${NBSP}: {known}. Calcule {expr}.`,
    'num.addsub10.step.lay-add':
      'Pose {a, plural, one {# jeton} other {# jetons}}. Ajoute encore {b}.',
    'num.addsub10.step.lay-sub':
      'Pose {a, plural, one {# jeton} other {# jetons}}. Enlèves-en {b}.',
    'num.addsub10.step.zero-add': `Plus 0 veut dire${NBSP}: on n’ajoute rien.`,
    'num.addsub10.step.zero-sub': `Moins 0 veut dire${NBSP}: tu n’enlèves rien.`,
    'num.addsub10.step.five': `Regarde le cinq${NBSP}: {x}, c’est 5 et {rest}.`,
    'num.addsub10.step.together': `En tout, il y en a {x}${NBSP}: {eq}`,
    'num.addsub10.step.left': `{x, plural, =0 {Il ne reste rien} one {Il reste # jeton} other {Il reste # jetons}}${NBSP}: {eq}`,
    'num.addsub10.step.swap': `Échange les nombres${NBSP}: {eq}. Le résultat reste le même.`,
    'num.addsub10.step.family': `Tu sais${NBSP}: {known}. Enlève de nouveau les {b}.`,
    'num.addsub10.hint.frame': 'Imagine les jetons dans la rangée de dix.',
    'num.addsub10.hint.add': `Pose {a, plural, one {# jeton} other {# jetons}}, puis encore {b}. Combien y en a-t-il${NNBSP}?`,
    'num.addsub10.hint.sub': `Pose {a, plural, one {# jeton} other {# jetons}}, puis enlèves-en {b}. Combien en reste-t-il${NNBSP}?`,
    'num.addsub10.hint.zero': `0 veut dire${NBSP}: rien.`,
    'num.addsub10.hint.family': 'Les nombres {p}, {q} et {s} vont ensemble.',
    'num.addsub10.hint.reverse': `Quel nombre et {b} font {a} ensemble${NNBSP}?`,
    'num.addsub10.hint.swap': `Échange les nombres${NBSP}: le résultat reste le même.`,
    'num.addsub10.feedback.count-on':
      'Quand tu comptes en avançant, compte les sauts, pas le nombre de départ.',
    'num.addsub10.feedback.count-back':
      'Quand tu comptes à rebours, compte les sauts, pas le nombre de départ.',
    'num.addsub10.feedback.adds': `Regarde le signe${NBSP}: moins veut dire enlever. Enlèves-en {b}.`,
    'num.addsub10.feedback.zero': `0 veut dire${NBSP}: rien. Si on n’ajoute rien ou si on n’enlève rien, le nombre reste le même.`,
    'num.addsub10.lesson.explain': `Le cinq aide${NBSP}: 5 et 3 font 8. Tu le vois sans compter${NBSP}: {eq}.`,
  },
  'it-CH': {
    'num.addsub10.prompt.family': 'Sai che {known}. Calcola {expr}.',
    'num.addsub10.step.lay-add':
      'Metti {a, plural, one {# gettone} other {# gettoni}}. Aggiungine {b}.',
    'num.addsub10.step.lay-sub':
      'Metti {a, plural, one {# gettone} other {# gettoni}}. Togline {b}.',
    'num.addsub10.step.zero-add': 'Più 0 vuol dire: non si aggiunge niente.',
    'num.addsub10.step.zero-sub': 'Meno 0 vuol dire: non togli niente.',
    'num.addsub10.step.five': 'Guarda il cinque: {x} è 5 e {rest}.',
    'num.addsub10.step.together': 'In tutto sono {x}: {eq}',
    'num.addsub10.step.left':
      '{x, plural, =0 {Non resta niente} one {Resta # gettone} other {Restano # gettoni}}: {eq}',
    'num.addsub10.step.swap': 'Scambia i numeri: {eq}. Il risultato resta uguale.',
    'num.addsub10.step.family': 'Sai che {known}. Togli di nuovo {b}.',
    'num.addsub10.hint.frame': 'Immagina i gettoni nella fila da dieci.',
    'num.addsub10.hint.add':
      'Metti {a, plural, one {# gettone} other {# gettoni}} e aggiungine {b}. Quanti sono?',
    'num.addsub10.hint.sub':
      'Metti {a, plural, one {# gettone} other {# gettoni}} e togline {b}. Quanti ne restano?',
    'num.addsub10.hint.zero': '0 vuol dire: niente.',
    'num.addsub10.hint.family': 'I numeri {p}, {q} e {s} vanno insieme.',
    'num.addsub10.hint.reverse': 'Quale numero e {b} fanno insieme {a}?',
    'num.addsub10.hint.swap': 'Scambia i numeri: il risultato resta uguale.',
    'num.addsub10.feedback.count-on':
      'Quando conti in avanti, conta i salti, non il numero di partenza.',
    'num.addsub10.feedback.count-back':
      'Quando conti all’indietro, conta i salti, non il numero di partenza.',
    'num.addsub10.feedback.adds': 'Guarda il segno: meno vuol dire togliere. Togline {b}.',
    'num.addsub10.feedback.zero':
      '0 vuol dire: niente. Se non aggiungi niente e non togli niente, il numero resta uguale.',
    'num.addsub10.lesson.explain': 'Il cinque aiuta: 5 e 3 fanno 8. Lo vedi senza contare: {eq}.',
  },
  en: {
    'num.addsub10.prompt.family': 'You know: {known}. Work out {expr}.',
    'num.addsub10.step.lay-add':
      'Lay out {a, plural, one {# counter} other {# counters}}. Add {b} more.',
    'num.addsub10.step.lay-sub':
      'Lay out {a, plural, one {# counter} other {# counters}}. Take {b} away.',
    'num.addsub10.step.zero-add': 'Plus 0 means: nothing is added.',
    'num.addsub10.step.zero-sub': 'Minus 0 means: you take nothing away.',
    'num.addsub10.step.five': 'See the five: {x} is 5 and {rest}.',
    'num.addsub10.step.together': 'Together there are {x}: {eq}',
    'num.addsub10.step.left':
      '{x, plural, =0 {Nothing is left} one {# counter is left} other {# counters are left}}: {eq}',
    'num.addsub10.step.swap': 'Swap the numbers: {eq}. The result stays the same.',
    'num.addsub10.step.family': 'You know: {known}. Take the {b} away again.',
    'num.addsub10.hint.frame': 'Picture the counters in the row of ten.',
    'num.addsub10.hint.add':
      'Lay out {a, plural, one {# counter} other {# counters}} and {b} more. How many are there?',
    'num.addsub10.hint.sub':
      'Lay out {a, plural, one {# counter} other {# counters}} and take {b} away. How many are left?',
    'num.addsub10.hint.zero': '0 means: nothing.',
    'num.addsub10.hint.family': 'The numbers {p}, {q} and {s} belong together.',
    'num.addsub10.hint.reverse': 'Which number and {b} make {a} together?',
    'num.addsub10.hint.swap': 'Swap the numbers: the result stays the same.',
    'num.addsub10.feedback.count-on': 'When you count on, count the jumps, not the start number.',
    'num.addsub10.feedback.count-back':
      'When you count back, count the jumps, not the start number.',
    'num.addsub10.feedback.adds': 'Look at the sign: minus means take away. Take {b} away.',
    'num.addsub10.feedback.zero':
      '0 means: nothing. If nothing is added or taken away, the number stays the same.',
    'num.addsub10.lesson.explain':
      'Five helps: 5 and 3 make 8. You can see it without counting: {eq}.',
  },
  rm: {
    'num.addsub10.prompt.family': 'Ti sas: {known}. Quinta {expr}.',
    'num.addsub10.step.lay-add':
      'Metta {a, plural, one {# plattina} other {# plattinas}}. Metta {b} vitiers.',
    'num.addsub10.step.lay-sub':
      'Metta {a, plural, one {# plattina} other {# plattinas}}. Prenda {b} davent.',
    'num.addsub10.step.zero-add': 'Plus 0 vul dir: i na vegn nagut vitiers.',
    'num.addsub10.step.zero-sub': 'Minus 0 vul dir: ti na prendas nagut davent.',
    'num.addsub10.step.five': 'Guarda il tschintg: {x} è 5 e {rest}.',
    'num.addsub10.step.together': 'Ensemen èn quai {x}: {eq}',
    'num.addsub10.step.left':
      '{x, plural, =0 {I na resta nagut} one {I resta # plattina} other {I restan # plattinas}}: {eq}',
    'num.addsub10.step.swap': 'Baratta ils dumbers: {eq}. Il resultat resta il medem.',
    'num.addsub10.step.family': 'Ti sas: {known}. Prenda puspè davent ils {b}.',
    'num.addsub10.hint.frame': 'Ta imaginescha las plattinas en la retscha da diesch.',
    'num.addsub10.hint.add':
      'Metta {a, plural, one {# plattina} other {# plattinas}} e {b} vitiers. Quantas èn quai?',
    'num.addsub10.hint.sub':
      'Metta {a, plural, one {# plattina} other {# plattinas}} e prenda {b} davent. Quantas restan?',
    'num.addsub10.hint.zero': '0 vul dir: nagut.',
    'num.addsub10.hint.family': 'Ils dumbers {p}, {q} e {s} tutgan ensemen.',
    'num.addsub10.hint.reverse': 'Tge dumber e {b} fan ensemen {a}?',
    'num.addsub10.hint.swap': 'Baratta ils dumbers: il resultat resta il medem.',
    'num.addsub10.feedback.count-on':
      'Cun dumbrar vinavant dumbras ti ils sigls, betg il dumber da partenza.',
    'num.addsub10.feedback.count-back':
      'Cun dumbrar enavos dumbras ti ils sigls, betg il dumber da partenza.',
    'num.addsub10.feedback.adds':
      'Guarda il segn: minus vul dir prender davent. Prenda {b} davent.',
    'num.addsub10.feedback.zero':
      '0 vul dir: nagut. Sche nagut vegn vitiers u davent, resta il dumber il medem.',
    'num.addsub10.lesson.explain':
      'Il tschintg gida: 5 e 3 fan 8. Quai vesas ti senza dumbrar: {eq}.',
  },
}
