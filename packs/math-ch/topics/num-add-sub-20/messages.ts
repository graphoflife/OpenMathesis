/**
 * Messages of the topic num.add-sub-20 (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'num.bonds10.prompt.fill': 'Ergänze bis 10: {eq}',
    'num.bonds10.prompt.fill.spoken': '{part} plus wie viel gibt 10?',
    'num.bonds10.prompt.split': 'Zerlege {whole}: {eq}',
    'num.bonds10.prompt.split.spoken': '{whole} ist {part} plus wie viel?',
    'num.bonds10.step.row':
      '{part, plural, one {In der oberen Reihe liegt # Plättchen.} other {In der oberen Reihe liegen # Plättchen.}} Die Reihe hat 10 Plätze.',
    'num.bonds10.step.empty':
      '{rest, plural, one {# Platz ist noch leer} other {# Plätze sind noch leer}}: {eq}',
    'num.bonds10.step.lay': 'Lege {whole} Plättchen hin. Schiebe {part} davon zur Seite.',
    'num.bonds10.step.rest':
      '{rest, plural, one {# Plättchen bleibt übrig} other {# Plättchen bleiben übrig}}: {eq}',
    'num.bonds10.hint.row': 'Denk an die Zehnerreihe: Sie hat 10 Plätze.',
    'num.bonds10.hint.empty':
      '{part, plural, one {# Platz ist besetzt} other {# Plätze sind besetzt}}. Wie viele sind noch leer?',
    'num.bonds10.hint.lay': 'Lege {whole} Plättchen hin.',
    'num.bonds10.hint.take': 'Schiebe {part} davon zur Seite. Wie viele bleiben übrig?',
    'num.bonds10.feedback.adds-given':
      'Du hast die beiden Zahlen zusammengezählt. Lies die Aufgabe als Frage: {part} und wie viel sind zusammen {whole}?',
    'num.bonds10.lesson.explain':
      'Die obere Reihe hat 10 Plätze. Mit 7 Plättchen bleiben 3 Plätze leer. 7 und 3 sind Zehnerpartner: {eq}.',

    'num.add20.cross.prompt.missing-second': 'Ergänze: {eq}',
    'num.add20.cross.prompt.missing-second.spoken': '{a} plus wie viel gibt {sum}?',
    'num.add20.cross.prompt.missing-first': 'Ergänze: {eq}',
    'num.add20.cross.prompt.missing-first.spoken': 'Wie viel plus {b} gibt {sum}?',
    'num.add20.cross.step.up-to-ten':
      '{fill, plural, one {Von {known} bis 10 ist es #} other {Von {known} bis 10 sind es #}}: {eq}',
    'num.add20.cross.step.up-to-sum':
      '{rest, plural, one {Von 10 bis {sum} ist es noch #} other {Von 10 bis {sum} sind es noch #}}: {eq}',
    'num.add20.cross.step.together': 'Zusammen {eq}. Also ist {result}.',
    'num.add20.cross.step.swap': 'Tauschaufgabe: {eq}. Beginne mit der grösseren Zahl.',
    'num.add20.cross.step.fill': 'Fülle zuerst den Zehner: {big} braucht noch {fill} bis 10.',
    'num.add20.cross.step.split': 'Zerlege {small} in {fill} und {rest}.',
    'num.add20.cross.step.add': '{first} und {second}. Also ist {result}.',
    'num.add20.cross.hint.count-up': 'Rechne von {known} bis {sum}: zuerst bis 10, dann weiter.',
    'num.add20.cross.hint.count-up-rest':
      '{fill, plural, one {Von {known} bis 10 ist es #.} other {Von {known} bis 10 sind es #.}} Wie viele sind es von 10 bis {sum}?',
    'num.add20.cross.hint.fill': 'Fülle zuerst den Zehner.',
    'num.add20.cross.hint.need': 'Wie viele braucht {big} bis 10?',
    'num.add20.cross.hint.left': '{eq}. Wie viele von den {small} sind noch übrig?',
    'num.add20.cross.feedback.count-on':
      'Beim Weiterzählen zählst du die Sprünge, nicht die Startzahl. Sicherer geht es so: Fülle zuerst den Zehner. {big} braucht {fill} bis 10.',
    'num.add20.cross.feedback.ten-dropped':
      'Das Ergebnis ist grösser als 10. Der volle Zehner bleibt: 10 und {rest}.',
    'num.add20.cross.feedback.not-split':
      '{fill, plural, one {Das Plättchen, mit dem du den Zehner füllst, kommt} other {Die # Plättchen, mit denen du den Zehner füllst, kommen}} aus den {b}. Wie viele von den {b} sind dann noch übrig?',
    'num.add20.cross.feedback.digits-reversed':
      'Achtung, Zahlendreher! Das Ergebnis hat 1 Zehner und {ones} Einer. Der Zehner steht vorne.',
    'num.add20.cross.feedback.adds-given':
      'Du hast {known} und {sum} zusammengezählt. Gesucht ist aber: {known} und wie viel sind zusammen {sum}?',
    'num.add20.cross.lesson.explain':
      '{task}: Lege 8 Plättchen in die obere Reihe. 2 Plätze sind noch leer. Nimm 2 von den 5 Plättchen und fülle die Reihe: Jetzt ist sie ein voller Zehner. 3 Plättchen bleiben unten. Zehn und drei ist dreizehn: {eq}.',
    'num.add20.cross.lesson.near-double':
      'Du weisst: {double}. {task} ist eins mehr, denn 7 ist eins mehr als 6: {eq}.',
    'num.add20.cross.lesson.near-double-more':
      'Genauso bei {task}: {double}, dazu noch eins: {eq}.',
  },
  'fr-CH': {
    'num.bonds10.prompt.fill': `Complète jusqu’à 10${NBSP}: {eq}`,
    'num.bonds10.prompt.fill.spoken': `{part} plus combien font 10${NNBSP}?`,
    'num.bonds10.prompt.split': `Décompose {whole}${NBSP}: {eq}`,
    'num.bonds10.prompt.split.spoken': `{whole}, c’est {part} plus combien${NNBSP}?`,
    'num.bonds10.step.row':
      '{part, plural, one {Il y a # jeton dans la rangée du haut.} other {Il y a # jetons dans la rangée du haut.}} La rangée a 10 cases.',
    'num.bonds10.step.empty': `{rest, plural, one {# case est encore vide} other {# cases sont encore vides}}${NBSP}: {eq}`,
    'num.bonds10.step.lay': 'Pose {whole} jetons. Mets-en {part} de côté.',
    'num.bonds10.step.rest': `{rest, plural, one {Il reste # jeton} other {Il reste # jetons}}${NBSP}: {eq}`,
    'num.bonds10.hint.row': `Pense à la rangée de dix${NBSP}: elle a 10 cases.`,
    'num.bonds10.hint.empty': `{part, plural, one {# case est occupée} other {# cases sont occupées}}. Combien sont encore vides${NNBSP}?`,
    'num.bonds10.hint.lay': 'Pose {whole} jetons.',
    'num.bonds10.hint.take': `Mets-en {part} de côté. Combien en reste-t-il${NNBSP}?`,
    'num.bonds10.feedback.adds-given': `Tu as additionné les deux nombres. Lis la tâche comme une question${NBSP}: {part} et combien font {whole}${NNBSP}?`,
    'num.bonds10.lesson.explain': `La rangée du haut a 10 cases. Avec 7 jetons, 3 cases restent vides. 7 et 3 sont des compléments à 10${NBSP}: {eq}.`,

    'num.add20.cross.prompt.missing-second': `Complète${NBSP}: {eq}`,
    'num.add20.cross.prompt.missing-second.spoken': `{a} plus combien font {sum}${NNBSP}?`,
    'num.add20.cross.prompt.missing-first': `Complète${NBSP}: {eq}`,
    'num.add20.cross.prompt.missing-first.spoken': `Combien plus {b} font {sum}${NNBSP}?`,
    'num.add20.cross.step.up-to-ten': `De {known} à 10, il y a {fill}${NBSP}: {eq}`,
    'num.add20.cross.step.up-to-sum': `De 10 à {sum}, il y a encore {rest}${NBSP}: {eq}`,
    'num.add20.cross.step.together': `Au total${NBSP}: {eq}. Donc {result}.`,
    'num.add20.cross.step.swap': `Échange les nombres${NBSP}: {eq}. Commence par le plus grand.`,
    'num.add20.cross.step.fill': `Complète d’abord la dizaine${NBSP}: il manque {fill} à {big} pour faire 10.`,
    'num.add20.cross.step.split': 'Décompose {small} en {fill} et {rest}.',
    'num.add20.cross.step.add': '{first} et {second}. Donc {result}.',
    'num.add20.cross.hint.count-up': `Compte de {known} jusqu’à {sum}${NBSP}: d’abord jusqu’à 10.`,
    'num.add20.cross.hint.count-up-rest': `De {known} à 10, il y a {fill}. Et de 10 à {sum}${NNBSP}?`,
    'num.add20.cross.hint.fill': 'Complète d’abord la dizaine.',
    'num.add20.cross.hint.need': `Combien manque-t-il à {big} pour faire 10${NNBSP}?`,
    'num.add20.cross.hint.left': `{eq}. Sur les {small}, combien en reste-t-il${NNBSP}?`,
    'num.add20.cross.feedback.count-on': `Quand tu comptes en avançant, compte les sauts, pas le nombre de départ. Plus sûr${NBSP}: complète d’abord la dizaine. Il manque {fill} à {big} pour faire 10.`,
    'num.add20.cross.feedback.ten-dropped': `Le résultat est plus grand que 10. La dizaine complète reste${NBSP}: 10 et {rest}.`,
    'num.add20.cross.feedback.not-split': `{fill, plural, one {Le jeton qui complète la dizaine vient} other {Les # jetons qui complètent la dizaine viennent}} des {b}. Sur les {b}, combien en reste-t-il${NNBSP}?`,
    'num.add20.cross.feedback.digits-reversed': `Attention, tu as inversé les chiffres${NNBSP}! Le résultat a 1 dizaine et {ones, plural, one {# unité} other {# unités}}. La dizaine s’écrit à gauche.`,
    'num.add20.cross.feedback.adds-given': `Tu as additionné {known} et {sum}. Mais on cherche${NBSP}: {known} et combien font {sum}${NNBSP}?`,
    'num.add20.cross.lesson.explain': `{task}${NBSP}: pose 8 jetons dans la rangée du haut. 2 cases sont encore vides. Prends 2 des 5 jetons et remplis la rangée${NBSP}: c’est maintenant une dizaine complète. 3 jetons restent en bas. Dix et trois font treize${NBSP}: {eq}.`,
    'num.add20.cross.lesson.near-double': `Tu sais${NBSP}: {double}. {task}, c’est un de plus, car 7 est un de plus que 6${NBSP}: {eq}.`,
    'num.add20.cross.lesson.near-double-more': `Pareil pour {task}${NBSP}: {double}, et encore un${NBSP}: {eq}.`,
  },
  'it-CH': {
    'num.bonds10.prompt.fill': 'Completa fino a 10: {eq}',
    'num.bonds10.prompt.fill.spoken': '{part} più quanto fa 10?',
    'num.bonds10.prompt.split': 'Scomponi {whole}: {eq}',
    'num.bonds10.prompt.split.spoken': '{whole} è {part} più quanto?',
    'num.bonds10.step.row':
      '{part, plural, one {Nella fila in alto c’è # gettone.} other {Nella fila in alto ci sono # gettoni.}} La fila ha 10 posti.',
    'num.bonds10.step.empty':
      '{rest, plural, one {# posto è ancora vuoto} other {# posti sono ancora vuoti}}: {eq}',
    'num.bonds10.step.lay': 'Metti {whole} gettoni. Spostane {part} da parte.',
    'num.bonds10.step.rest':
      '{rest, plural, one {Resta # gettone} other {Restano # gettoni}}: {eq}',
    'num.bonds10.hint.row': 'Pensa alla fila da dieci: ha 10 posti.',
    'num.bonds10.hint.empty':
      '{part, plural, one {# posto è occupato} other {# posti sono occupati}}. Quanti sono ancora vuoti?',
    'num.bonds10.hint.lay': 'Metti {whole} gettoni.',
    'num.bonds10.hint.take': 'Spostane {part} da parte. Quanti ne restano?',
    'num.bonds10.feedback.adds-given':
      'Hai addizionato i due numeri. Leggi il compito come una domanda: {part} e quanto fanno insieme {whole}?',
    'num.bonds10.lesson.explain':
      'La fila in alto ha 10 posti. Con 7 gettoni restano vuoti 3 posti. 7 e 3 sono amici del 10: {eq}.',

    'num.add20.cross.prompt.missing-second': 'Completa: {eq}',
    'num.add20.cross.prompt.missing-second.spoken': '{a} più quanto fa {sum}?',
    'num.add20.cross.prompt.missing-first': 'Completa: {eq}',
    'num.add20.cross.prompt.missing-first.spoken': 'Quanto più {b} fa {sum}?',
    'num.add20.cross.step.up-to-ten':
      '{fill, plural, one {Da {known} a 10 manca #} other {Da {known} a 10 mancano #}}: {eq}',
    'num.add20.cross.step.up-to-sum':
      '{rest, plural, one {Da 10 a {sum} manca ancora #} other {Da 10 a {sum} mancano ancora #}}: {eq}',
    'num.add20.cross.step.together': 'In tutto {eq}. Quindi {result}.',
    'num.add20.cross.step.swap': 'Scambia i numeri: {eq}. Comincia dal numero più grande.',
    'num.add20.cross.step.fill':
      'Prima completa la decina: {fill, plural, one {a {big} manca ancora # per arrivare a 10} other {a {big} mancano ancora # per arrivare a 10}}.',
    'num.add20.cross.step.split': 'Scomponi {small} in {fill} e {rest}.',
    'num.add20.cross.step.add': '{first} e {second}. Quindi {result}.',
    'num.add20.cross.hint.count-up': 'Conta da {known} fino a {sum}: prima fino a 10.',
    'num.add20.cross.hint.count-up-rest':
      '{fill, plural, one {Da {known} a 10 manca #} other {Da {known} a 10 mancano #}}. Quanto manca da 10 a {sum}?',
    'num.add20.cross.hint.fill': 'Prima completa la decina.',
    'num.add20.cross.hint.need': 'Quanto manca a {big} per arrivare a 10?',
    'num.add20.cross.hint.left': '{eq}. Togli {fill} da {small}: quanti ne restano?',
    'num.add20.cross.feedback.count-on':
      'Quando conti in avanti, conta i salti, non il numero di partenza. Più sicuro: prima completa la decina. {fill, plural, one {A {big} manca # per arrivare a 10.} other {A {big} mancano # per arrivare a 10.}}',
    'num.add20.cross.feedback.ten-dropped':
      'Il risultato è maggiore di 10. La decina piena resta: 10 e {rest}.',
    'num.add20.cross.feedback.not-split':
      'Per completare la decina prendi {fill, plural, one {# gettone} other {# gettoni}} da {b}. Quanti ne restano?',
    'num.add20.cross.feedback.digits-reversed':
      'Attenzione, hai invertito le cifre! Il risultato ha 1 decina e {ones} unità. La decina si scrive a sinistra.',
    'num.add20.cross.feedback.adds-given':
      'Hai addizionato {known} e {sum}. Ma si cerca: {known} e quanto fanno insieme {sum}?',
    'num.add20.cross.lesson.explain':
      '{task}: metti 8 gettoni nella fila in alto. 2 posti sono ancora vuoti. Prendi 2 dei 5 gettoni e riempi la fila: ora è una decina piena. In basso restano 3 gettoni. Dieci più tre fa tredici: {eq}.',
    'num.add20.cross.lesson.near-double':
      'Sai che {double}. {task} è uno in più, perché 7 è uno in più di 6: {eq}.',
    'num.add20.cross.lesson.near-double-more':
      'Lo stesso per {task}: {double}, e ancora uno: {eq}.',
  },
  en: {
    'num.bonds10.prompt.fill': 'Make 10: {eq}',
    'num.bonds10.prompt.fill.spoken': '{part} plus what makes 10?',
    'num.bonds10.prompt.split': 'Split {whole}: {eq}',
    'num.bonds10.prompt.split.spoken': '{whole} is {part} plus what?',
    'num.bonds10.step.row':
      '{part, plural, one {There is # counter in the top row.} other {There are # counters in the top row.}} The row has 10 places.',
    'num.bonds10.step.empty':
      '{rest, plural, one {# place is still empty} other {# places are still empty}}: {eq}',
    'num.bonds10.step.lay': 'Lay out {whole} counters. Move {part} of them to one side.',
    'num.bonds10.step.rest':
      '{rest, plural, one {# counter is left} other {# counters are left}}: {eq}',
    'num.bonds10.hint.row': 'Think of the row of ten: it has 10 places.',
    'num.bonds10.hint.empty':
      '{part, plural, one {# place is taken} other {# places are taken}}. How many are still empty?',
    'num.bonds10.hint.lay': 'Lay out {whole} counters.',
    'num.bonds10.hint.take': 'Move {part} of them to one side. How many are left?',
    'num.bonds10.feedback.adds-given':
      'You added the two numbers. Read the task as a question: {part} and how many make {whole}?',
    'num.bonds10.lesson.explain':
      'The top row has 10 places. With 7 counters, 3 places stay empty. 7 and 3 are partners of ten: {eq}.',

    'num.add20.cross.prompt.missing-second': 'Find the missing number: {eq}',
    'num.add20.cross.prompt.missing-second.spoken': '{a} plus what makes {sum}?',
    'num.add20.cross.prompt.missing-first': 'Find the missing number: {eq}',
    'num.add20.cross.prompt.missing-first.spoken': 'What plus {b} makes {sum}?',
    'num.add20.cross.step.up-to-ten': 'From {known} to 10 is {fill}: {eq}',
    'num.add20.cross.step.up-to-sum': 'From 10 to {sum} is {rest} more: {eq}',
    'num.add20.cross.step.together': 'Together {eq}. So {result}.',
    'num.add20.cross.step.swap': 'Swap the numbers: {eq}. Start with the larger one.',
    'num.add20.cross.step.fill': 'Make ten first: {big} needs {fill} more to make 10.',
    'num.add20.cross.step.split': 'Split {small} into {fill} and {rest}.',
    'num.add20.cross.step.add': '{first} and {second}. So {result}.',
    'num.add20.cross.hint.count-up': 'Count up from {known} to {sum}: to 10 first.',
    'num.add20.cross.hint.count-up-rest':
      'From {known} to 10 is {fill}. How far is it from 10 to {sum}?',
    'num.add20.cross.hint.fill': 'Make ten first.',
    'num.add20.cross.hint.need': 'How many does {big} need to make 10?',
    'num.add20.cross.hint.left': '{eq}. How many of the {small} are still left?',
    'num.add20.cross.feedback.count-on':
      'When you count on, count the jumps, not the start number. Safer: make ten first. {big} needs {fill} to make 10.',
    'num.add20.cross.feedback.ten-dropped':
      'The result is more than 10. The full ten is still there: 10 and {rest}.',
    'num.add20.cross.feedback.not-split':
      '{fill, plural, one {The counter that fills the ten comes} other {The # counters that fill the ten come}} out of the {b}. How many of the {b} are still left?',
    'num.add20.cross.feedback.digits-reversed':
      'Careful, the digits are swapped! The result has 1 ten and {ones, plural, one {# one} other {# ones}}. The ten is written on the left.',
    'num.add20.cross.feedback.adds-given':
      'You added {known} and {sum}. But the question is: {known} and how many make {sum}?',
    'num.add20.cross.lesson.explain':
      '{task}: put 8 counters in the top row. 2 places are still empty. Take 2 of the 5 counters and fill the row: now it is a full ten. 3 counters stay below. Ten and three is thirteen: {eq}.',
    'num.add20.cross.lesson.near-double':
      'You know: {double}. {task} is one more, because 7 is one more than 6: {eq}.',
    'num.add20.cross.lesson.near-double-more': 'The same for {task}: {double}, and one more: {eq}.',
  },
  rm: {
    'num.bonds10.prompt.fill': 'Cumpletta fin 10: {eq}',
    'num.bonds10.prompt.fill.spoken': '{part} plus quant dat 10?',
    'num.bonds10.prompt.split': 'Decumpona {whole}: {eq}',
    'num.bonds10.prompt.split.spoken': '{whole} è {part} plus quant?',
    'num.bonds10.step.row':
      '{part, plural, one {En la retscha sura è # plattina.} other {En la retscha sura èn # plattinas.}} La retscha ha 10 plazzas.',
    'num.bonds10.step.empty':
      '{rest, plural, one {# plazza è anc vida} other {# plazzas èn anc vidas}}: {eq}',
    'num.bonds10.step.lay': 'Metta {whole} plattinas. Metta {part} da quellas da la vart.',
    'num.bonds10.step.rest':
      '{rest, plural, one {I resta # plattina} other {I restan # plattinas}}: {eq}',
    'num.bonds10.hint.row': 'Pensa a la retscha da diesch: ella ha 10 plazzas.',
    'num.bonds10.hint.empty':
      '{part, plural, one {# plazza è occupada} other {# plazzas èn occupadas}}. Quantas èn anc vidas?',
    'num.bonds10.hint.lay': 'Metta {whole} plattinas.',
    'num.bonds10.hint.take': 'Metta {part} da quellas da la vart. Quantas restan?',
    'num.bonds10.feedback.adds-given':
      'Ti has fatg plus cun omadus dumbers. Legia la lavur sco dumonda: {part} e quant fan ensemen {whole}?',
    'num.bonds10.lesson.explain':
      'La retscha sura ha 10 plazzas. Cun 7 plattinas restan 3 plazzas vidas. 7 e 3 fan ensemen 10: {eq}.',

    'num.add20.cross.prompt.missing-second': 'Cumpletta: {eq}',
    'num.add20.cross.prompt.missing-second.spoken': '{a} plus quant dat {sum}?',
    'num.add20.cross.prompt.missing-first': 'Cumpletta: {eq}',
    'num.add20.cross.prompt.missing-first.spoken': 'Quant plus {b} dat {sum}?',
    'num.add20.cross.step.up-to-ten':
      '{fill, plural, one {Da {known} fin 10 manca #} other {Da {known} fin 10 mancan #}}: {eq}',
    'num.add20.cross.step.up-to-sum':
      '{rest, plural, one {Da 10 fin {sum} manca anc #} other {Da 10 fin {sum} mancan anc #}}: {eq}',
    'num.add20.cross.step.together': 'Ensemen {eq}. Pia: {result}.',
    'num.add20.cross.step.swap': 'Baratta ils dumbers: {eq}. Cumenza cun il dumber pli grond.',
    'num.add20.cross.step.fill':
      'Emplenescha l’emprim la diesch: {fill, plural, one {a {big} manca anc # fin 10} other {a {big} mancan anc # fin 10}}.',
    'num.add20.cross.step.split': 'Decumpona {small} en {fill} e {rest}.',
    'num.add20.cross.step.add': '{first} e {second}. Pia: {result}.',
    'num.add20.cross.hint.count-up': 'Dumbra da {known} fin {sum}: l’emprim fin 10.',
    'num.add20.cross.hint.count-up-rest':
      '{fill, plural, one {Da {known} fin 10 manca #} other {Da {known} fin 10 mancan #}}. Quants mancan da 10 fin {sum}?',
    'num.add20.cross.hint.fill': 'Emplenescha l’emprim la diesch.',
    'num.add20.cross.hint.need': 'Quants mancan a {big} fin 10?',
    'num.add20.cross.hint.left': '{eq}. Quants dals {small} restan anc?',
    'num.add20.cross.feedback.count-on':
      'Cun dumbrar vinavant dumbras ti ils sigls, betg il dumber da partenza. Pli segir: emplenescha l’emprim la diesch. {fill, plural, one {A {big} manca # fin 10.} other {A {big} mancan # fin 10.}}',
    'num.add20.cross.feedback.ten-dropped':
      'Il resultat è pli grond che 10. La diesch plaina resta: 10 e {rest}.',
    'num.add20.cross.feedback.not-split':
      '{fill, plural, one {La plattina che emplenescha la diesch vegn} other {Las # plattinas che empleneschan la diesch vegnan}} dals {b}. Quantas dals {b} restan anc?',
    'num.add20.cross.feedback.digits-reversed':
      'Attenziun, ti has barattà las cifras! Il resultat ha 1 dieschina e {ones, plural, one {# unitad} other {# unitads}}. La dieschina stat a sanestra.',
    'num.add20.cross.feedback.adds-given':
      'Ti has fatg plus cun {known} e {sum}. Ma i vegn tschertgà: {known} e quant fan ensemen {sum}?',
    'num.add20.cross.lesson.explain':
      '{task}: metta 8 plattinas en la retscha sura. 2 plazzas èn anc vidas. Prenda 2 da las 5 plattinas ed emplenescha la retscha: ussa è ella ina diesch plaina. 3 plattinas restan sutvart. Diesch e trais fan tredesch: {eq}.',
    'num.add20.cross.lesson.near-double':
      'Ti sas: {double}. {task} è in dapli, perquai che 7 è in dapli che 6: {eq}.',
    'num.add20.cross.lesson.near-double-more':
      'Medemamain tar {task}: {double}, ed anc in vitiers: {eq}.',
  },
}
