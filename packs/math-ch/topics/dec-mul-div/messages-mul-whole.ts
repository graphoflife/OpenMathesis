/** Messages of dec.mul.whole.basic. Romansh is AI-written and unreviewed (gate G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const mulWholeMessages: Messages = {
  'de-CH': {
    'dec.mulw.prompt.money': 'Ein Stück kostet {price}. Wie viel kosten {n} Stück?',
    'dec.mulw.prompt.story':
      '{story, select, pastry {Ein Gipfeli kostet {x}. Wie viel kosten {n} Gipfeli?} cable {Für jede von {n} Steckdosen braucht es {x} Kabel. Wie viele Meter Kabel braucht es für alle?} bottles {Eine Flasche enthält {x}. Wie viele Liter enthalten {n} Flaschen?} other {Auf einer Palette stehen {n} Kartons zu je {x}. Wie viele Kilogramm wiegen sie zusammen?}} Überschlage zuerst.',
    'dec.mulw.step.units': '{x} sind {amount}.',
    'dec.mulw.step.whole': 'Rechne mit ganzen Zahlen: {eq}, also {amount}.',
    'dec.mulw.step.back': '{amount} sind {x}.',
    'dec.mulw.step.story-result':
      '{story, select, money {Zusammen kostet das {total}.} pastry {Zusammen kostet das {total}.} cable {Es braucht {total} Kabel.} bottles {Zusammen sind das {total}.} other {Die Kartons wiegen zusammen {total}.}}',
    'dec.mulw.hint.estimate': 'Überschlage zuerst: Wie gross ist das Ergebnis ungefähr?',
    'dec.mulw.hint.story': 'Rechne: ein Stück mal die Anzahl Stücke. Überschlage zuerst.',
    'dec.mulw.hint.units':
      'Rechne in der letzten Stelle: {x} sind {amount}. Multipliziere, dann rechne zurück.',
    'dec.mulw.hint.rappen': 'Rechne in Rappen: {x} sind {amount}.',
    'dec.mulw.feedback.separate-parts':
      'Du hast vor und nach dem Punkt getrennt gerechnet. Rechne mit der ganzen Zahl in der letzten Stelle: {x} sind {amount}.',
    'dec.mulw.feedback.separate-money':
      'Du hast Franken und Rappen getrennt gerechnet. Rechne alles in Rappen: {x} sind {amount}. 100 Rappen sind 1 Franken.',
    'dec.mulw.feedback.point-dropped':
      'Der Punkt fehlt. {x} ist weniger als {up}, also ist das Ergebnis weniger als {bound}.',
  },
  'fr-CH': {
    'dec.mulw.prompt.money': `Un article coûte {price}. Combien coûtent {n} articles${NNBSP}?`,
    'dec.mulw.prompt.story': `{story, select, pastry {Un croissant coûte {x}. Combien coûtent {n} croissants${NNBSP}?} cable {Pour chacune des {n} prises, il faut {x} de câble. Combien de mètres de câble faut-il en tout${NNBSP}?} bottles {Une bouteille contient {x}. Combien de litres contiennent {n} bouteilles${NNBSP}?} other {Sur une palette, il y a {n} cartons de {x} chacun. Combien de kilogrammes pèsent-ils en tout${NNBSP}?}} Estime d’abord.`,
    'dec.mulw.step.units': '{x}, ce sont {amount}.',
    'dec.mulw.step.whole': `Calcule avec des nombres entiers${NBSP}: {eq}, donc {amount}.`,
    'dec.mulw.step.back': '{amount}, c’est {x}.',
    'dec.mulw.step.story-result':
      '{story, select, money {En tout, cela coûte {total}.} pastry {En tout, cela coûte {total}.} cable {Il faut {total} de câble.} bottles {En tout, cela fait {total}.} other {Les cartons pèsent {total} en tout.}}',
    'dec.mulw.hint.estimate': `Estime d’abord${NBSP}: environ combien vaut le résultat${NNBSP}?`,
    'dec.mulw.hint.story': `Calcule${NBSP}: un élément fois le nombre d’éléments. Estime d’abord.`,
    'dec.mulw.hint.units': `Compte dans le dernier rang${NBSP}: {x}, ce sont {amount}. Multiplie, puis reviens au nombre décimal.`,
    'dec.mulw.hint.rappen': `Calcule en centimes${NBSP}: {x}, ce sont {amount}.`,
    'dec.mulw.feedback.separate-parts': `Tu as calculé séparément avant et après la virgule. Calcule avec tout le nombre dans le dernier rang${NBSP}: {x}, ce sont {amount}.`,
    'dec.mulw.feedback.separate-money': `Tu as calculé séparément les francs et les centimes. Calcule tout en centimes${NBSP}: {x}, ce sont {amount}. 100 centimes font 1 franc.`,
    'dec.mulw.feedback.point-dropped':
      'Il manque la virgule. {x} est plus petit que {up}, donc le résultat est plus petit que {bound}.',
  },
  'it-CH': {
    'dec.mulw.prompt.money': 'Un pezzo costa {price}. Quanto costano {n} pezzi?',
    'dec.mulw.prompt.story':
      '{story, select, pastry {Un cornetto costa {x}. Quanto costano {n} cornetti?} cable {Per ognuna delle {n} prese servono {x} di cavo. Quanti metri di cavo servono in tutto?} bottles {Una bottiglia contiene {x}. Quanti litri contengono {n} bottiglie?} other {Su un bancale ci sono {n} cartoni da {x} ciascuno. Quanti chilogrammi pesano in tutto?}} Prima fai una stima.',
    'dec.mulw.step.units': '{x} sono {amount}.',
    'dec.mulw.step.whole': 'Calcola con i numeri interi: {eq}, quindi {amount}.',
    'dec.mulw.step.back': '{amount} sono {x}.',
    'dec.mulw.step.story-result':
      '{story, select, money {In tutto costa {total}.} pastry {In tutto costa {total}.} cable {Servono {total} di cavo.} bottles {In tutto sono {total}.} other {I cartoni pesano in tutto {total}.}}',
    'dec.mulw.hint.estimate': 'Prima fai una stima: quanto vale circa il risultato?',
    'dec.mulw.hint.story': 'Calcola: un pezzo per il numero di pezzi. Prima fai una stima.',
    'dec.mulw.hint.units':
      'Conta nell’ultima posizione: {x} sono {amount}. Moltiplica, poi torna al numero decimale.',
    'dec.mulw.hint.rappen': 'Calcola in centesimi: {x} sono {amount}.',
    'dec.mulw.feedback.separate-parts':
      'Hai calcolato separatamente prima e dopo la virgola. Calcola con tutto il numero nell’ultima posizione: {x} sono {amount}.',
    'dec.mulw.feedback.separate-money':
      'Hai calcolato separatamente franchi e centesimi. Calcola tutto in centesimi: {x} sono {amount}. 100 centesimi sono 1 franco.',
    'dec.mulw.feedback.point-dropped':
      'Manca la virgola. {x} è minore di {up}, quindi il risultato è minore di {bound}.',
  },
  en: {
    'dec.mulw.prompt.money': 'One item costs {price}. How much do {n} items cost?',
    'dec.mulw.prompt.story':
      '{story, select, pastry {A croissant costs {x}. How much do {n} croissants cost?} cable {Each of {n} sockets needs {x} of cable. How many metres of cable are needed in all?} bottles {A bottle holds {x}. How many litres do {n} bottles hold?} other {A pallet holds {n} boxes of {x} each. How many kilograms do they weigh in all?}} Estimate first.',
    'dec.mulw.step.units': '{x} is {amount}.',
    'dec.mulw.step.whole': 'Work with whole numbers: {eq}, so {amount}.',
    'dec.mulw.step.back': '{amount} is {x}.',
    'dec.mulw.step.story-result':
      '{story, select, money {Altogether it costs {total}.} pastry {Altogether it costs {total}.} cable {You need {total} of cable.} bottles {Altogether that is {total}.} other {The boxes weigh {total} altogether.}}',
    'dec.mulw.hint.estimate': 'Estimate first: about how big is the result?',
    'dec.mulw.hint.story': 'Work out one item times the number of items. Estimate first.',
    'dec.mulw.hint.units': 'Count in the last place: {x} is {amount}. Multiply, then change back.',
    'dec.mulw.hint.rappen': 'Work in centimes: {x} is {amount}.',
    'dec.mulw.feedback.separate-parts':
      'You worked out the parts before and after the point separately. Work with the whole number in the last place: {x} is {amount}.',
    'dec.mulw.feedback.separate-money':
      'You worked out francs and centimes separately. Work everything out in centimes: {x} is {amount}. 100 centimes make 1 franc.',
    'dec.mulw.feedback.point-dropped':
      'The point is missing. {x} is less than {up}, so the result is less than {bound}.',
  },
  rm: {
    'dec.mulw.prompt.money': 'In toc custa {price}. Quant custan {n} tocs?',
    'dec.mulw.prompt.story':
      '{story, select, pastry {In gipfel custa {x}. Quant custan {n} gipfels?} cable {Per mintga da las {n} prisas dovri {x} cabel. Quants meters cabel dovri en tut?} bottles {Ina buttiglia cuntegna {x}. Quants liters cuntegnan {n} buttiglias?} other {Sin ina paletta stattan {n} cartuns da {x}. Quants kilograms pesan els ensemen?}} Stima l’emprim.',
    'dec.mulw.step.units': '{x} èn {amount}.',
    'dec.mulw.step.whole': 'Quinta cun dumbers entirs: {eq}, pia {amount}.',
    'dec.mulw.step.back': '{amount} èn {x}.',
    'dec.mulw.step.story-result':
      '{story, select, money {Ensemen custa quai {total}.} pastry {Ensemen custa quai {total}.} cable {I dovra {total} cabel.} bottles {Ensemen èn quai {total}.} other {Ils cartuns pesan ensemen {total}.}}',
    'dec.mulw.hint.estimate': 'Stima l’emprim: quant grond è il resultat var?',
    'dec.mulw.hint.story': 'Quinta: in toc giadas il dumber da tocs. Stima l’emprim.',
    'dec.mulw.hint.units':
      'Dumbra en l’ultima posiziun: {x} èn {amount}. Multiplitgescha e turna lura al dumber decimal.',
    'dec.mulw.hint.rappen': 'Quinta en raps: {x} èn {amount}.',
    'dec.mulw.feedback.separate-parts':
      'Ti has quintà separadamain avant e suenter il punct. Quinta cun l’entir dumber en l’ultima posiziun: {x} èn {amount}.',
    'dec.mulw.feedback.separate-money':
      'Ti has quintà separadamain francs e raps. Quinta tut en raps: {x} èn {amount}. 100 raps èn 1 franc.',
    'dec.mulw.feedback.point-dropped':
      'Il punct manca. {x} è pli pitschen che {up}, pia è il resultat pli pitschen che {bound}.',
  },
}
