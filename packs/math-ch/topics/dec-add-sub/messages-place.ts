/**
 * Messages of dec.place-value and dec.compare (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const placeMessages: Messages = {
  'de-CH': {
    'dec.place.amount':
      '{n} {unit, select, thousands {Tausender} hundreds {Hunderter} tens {Zehner} ones {Einer} tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}}',
    'dec.place.and': '{a} und {b}',
    'dec.place.or': '{a} oder {b}',
    'dec.place.prompt.table': 'Welche Zahl steht in der Stellenwerttafel?',
    'dec.place.prompt.words': 'Schreibe als Dezimalzahl: {parts}.',
    'dec.place.prompt.digit': 'Welchen Wert hat die Ziffer {digit} in {x}?',
    'dec.place.prompt.compose': 'Schreibe als eine Zahl: {sum}.',
    'dec.place.prompt.count':
      'Wie viele {unit, select, tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}} sind {x}?',
    'dec.place.prompt.missing': 'Welche Zahl fehlt? {eq}',
    'dec.place.prompt.missing.spoken':
      '{known} und eine fehlende Zahl ergeben zusammen {x}. Welche Zahl fehlt?',
    'dec.place.step.read': 'Lies die Stellenwerttafel von links nach rechts: {parts}.',
    'dec.place.step.write':
      'Schreibe jede Ziffer in ihre Spalte der Stellenwerttafel. Wo nichts steht, steht 0: {parts}.',
    'dec.place.step.zero':
      'Die 0 hält einen Platz frei. Ohne sie rutschen die Ziffern an eine falsche Stelle.',
    'dec.place.step.point':
      'Nach den Einern kommt der Punkt, dann die Zehntel, die Hundertstel und die Tausendstel.',
    'dec.place.step.number': 'Die Zahl ist {x}.',
    'dec.place.step.digit-place':
      'Die Ziffer {digit} steht bei den {unit, select, tenths {Zehnteln} hundredths {Hundertsteln} other {Tausendsteln}}.',
    'dec.place.step.digit-value': 'Sie bedeutet {amount}: {eq}',
    'dec.place.step.digit-result': 'Die Ziffer {digit} in {x} hat den Wert {value}.',
    'dec.place.step.count-places': 'In der Stellenwerttafel: {parts}.',
    'dec.place.step.count-fraction':
      'Zähle alles in der kleinsten Stelle: {eq}, das sind {amount}.',
    'dec.place.step.count-result': '{x} sind {amount}.',
    'dec.place.step.missing':
      '{n, plural, one {Es fehlt} other {Es fehlen}} {amount}, also {value}.',
    'dec.place.hint.point':
      'Links vom Punkt stehen die Einer, rechts davon die Zehntel, die Hundertstel und die Tausendstel.',
    'dec.place.hint.zero': 'Eine leere Stelle zwischen anderen Ziffern bekommt eine 0.',
    'dec.place.hint.places': 'Jede Ziffer gehört in ihre eigene Spalte.',
    'dec.place.hint.compose':
      'Schreibe jeden Teil in die Stellenwerttafel: Einer, Zehntel, Hundertstel, Tausendstel.',
    'dec.place.hint.digit': 'Suche die Spalte der Ziffer in der Stellenwerttafel.',
    'dec.place.hint.names':
      'Die erste Stelle nach dem Punkt sind die Zehntel, die zweite die Hundertstel, die dritte die Tausendstel.',
    'dec.place.hint.count':
      'Zähle die ganze Zahl in {unit, select, tenths {Zehnteln} hundredths {Hundertsteln} other {Tausendsteln}}, nicht nur die letzte Ziffer.',
    'dec.place.hint.count-fraction': 'Schreibe die Zahl als Bruch: {eq}.',
    'dec.place.hint.missing':
      'Zerlege die Zahl nach Stellen: Einer, Zehntel, Hundertstel, Tausendstel.',
    'dec.place.feedback.zero-dropped':
      '{wrong} ist eine andere Zahl. Eine leere Stelle bekommt eine 0, sonst rutschen die Ziffern an eine falsche Stelle: {x}.',
    'dec.place.feedback.tens-for-tenths':
      '{wrong, select, tens {Zehner} hundreds {Hunderter} other {Tausender}} stehen links vom Punkt. Rechts vom Punkt stehen die {right, select, tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}}: Sie sind kleiner als 1.',
    'dec.place.feedback.digit-only-count':
      'Es zählen alle Ziffern, nicht nur die letzte: {x} sind {amount}.',
    'dec.place.feedback.digit-only-missing':
      'Die {digit} steht bei den {unit, select, tenths {Zehnteln} hundredths {Hundertsteln} other {Tausendsteln}}. Ihr Wert ist {value}, nicht {digit}.',

    'dec.compare.relation':
      '{a} {rel, select, lt {ist kleiner als} gt {ist grösser als} other {ist gleich}} {b}',
    'dec.compare.word.lt': 'ist kleiner als',
    'dec.compare.prompt.relation': 'Vergleiche {a} und {b}. Was stimmt?',
    'dec.compare.prompt.larger': 'Welche Zahl ist grösser: {a} oder {b}?',
    'dec.compare.prompt.extreme':
      '{dir, select, largest {Welche Zahl ist am grössten} other {Welche Zahl ist am kleinsten}}: {list}?',
    'dec.compare.padded': '{short} = {long}',
    'dec.compare.padded.spoken': '{short} gleich {long}',
    'dec.compare.step.pad':
      'Schreibe alle Zahlen mit gleich vielen Dezimalstellen. Eine 0 am Ende ändert nichts: {list}.',
    'dec.compare.step.same-places':
      'Beide Zahlen haben gleich viele Dezimalstellen. Schreibe sie Stelle unter Stelle.',
    'dec.compare.step.wholes':
      'Vergleiche von links. Schon die ganzen Zahlen sind verschieden: {rel}.',
    'dec.compare.step.place':
      'Vergleiche Stelle für Stelle von links. Die ganzen Zahlen sind gleich. Zuerst verschieden sind die {unit, select, tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}}: {rel}.',
    'dec.compare.step.all-equal': 'Alle Stellen sind gleich: Die Zahlen sind gleich gross.',
    'dec.compare.step.result': 'Also: {rel}.',
    'dec.compare.step.larger': 'Also: {rel}. Grösser ist {x}.',
    'dec.compare.step.order': 'Vergleiche Stelle für Stelle von links und ordne: {chain}.',
    'dec.compare.step.extreme':
      '{dir, select, largest {Am grössten ist {x}.} other {Am kleinsten ist {x}.}}',
    'dec.compare.hint.pad': 'Schreibe alle Zahlen mit {places} Dezimalstellen. Fülle mit 0 auf.',
    'dec.compare.hint.left':
      'Vergleiche dann Stelle für Stelle von links: zuerst die ganze Zahl, dann die Zehntel, dann die Hundertstel.',
    'dec.compare.feedback.longer-is-larger':
      'Mehr Ziffern machen eine Dezimalzahl nicht grösser. Schreibe gleich viele Dezimalstellen: {eq}. Vergleiche dann von links.',
  },
  'fr-CH': {
    'dec.place.amount':
      '{unit, select, thousands {{n, plural, one {# millier} other {# milliers}}} hundreds {{n, plural, one {# centaine} other {# centaines}}} tens {{n, plural, one {# dizaine} other {# dizaines}}} ones {{n, plural, one {# unité} other {# unités}}} tenths {{n, plural, one {# dixième} other {# dixièmes}}} hundredths {{n, plural, one {# centième} other {# centièmes}}} other {{n, plural, one {# millième} other {# millièmes}}}}',
    'dec.place.and': '{a} et {b}',
    'dec.place.or': '{a} ou {b}',
    'dec.place.prompt.table': `Quel nombre est écrit dans le tableau de numération${NNBSP}?`,
    'dec.place.prompt.words': `Écris en nombre décimal${NBSP}: {parts}.`,
    'dec.place.prompt.digit': `Quelle est la valeur du chiffre {digit} dans {x}${NNBSP}?`,
    'dec.place.prompt.compose': `Écris en un seul nombre${NBSP}: {sum}.`,
    'dec.place.prompt.count': `Combien de {unit, select, tenths {dixièmes} hundredths {centièmes} other {millièmes}} y a-t-il dans {x}${NNBSP}?`,
    'dec.place.prompt.missing': `Quel nombre manque${NNBSP}? {eq}`,
    'dec.place.prompt.missing.spoken': `{known} et un nombre manquant font ensemble {x}. Quel nombre manque${NNBSP}?`,
    'dec.place.step.read': `Lis le tableau de numération de gauche à droite${NBSP}: {parts}.`,
    'dec.place.step.write': `Écris chaque chiffre dans sa colonne du tableau. Là où il n’y a rien, il y a 0${NBSP}: {parts}.`,
    'dec.place.step.zero':
      'Le 0 garde une place libre. Sans lui, les chiffres glissent à une mauvaise place.',
    'dec.place.step.point':
      'Après les unités vient la virgule, puis les dixièmes, les centièmes et les millièmes.',
    'dec.place.step.number': 'Le nombre est {x}.',
    'dec.place.step.digit-place':
      'Le chiffre {digit} est dans la colonne des {unit, select, tenths {dixièmes} hundredths {centièmes} other {millièmes}}.',
    'dec.place.step.digit-value': `Il vaut {amount}${NBSP}: {eq}`,
    'dec.place.step.digit-result': 'Dans {x}, le chiffre {digit} vaut {value}.',
    'dec.place.step.count-places': `Dans le tableau de numération${NBSP}: {parts}.`,
    'dec.place.step.count-fraction': `Compte tout dans le plus petit rang${NBSP}: {eq}, cela fait {amount}.`,
    'dec.place.step.count-result': 'Dans {x}, il y a {amount}.',
    'dec.place.step.missing': 'Il manque {amount}, donc {value}.',
    'dec.place.hint.point':
      'À gauche de la virgule, il y a les unités. À droite, il y a les dixièmes, les centièmes et les millièmes.',
    'dec.place.hint.zero': 'Un rang vide entre d’autres chiffres reçoit un 0.',
    'dec.place.hint.places': 'Chaque chiffre va dans sa propre colonne.',
    'dec.place.hint.compose': `Écris chaque partie dans le tableau de numération${NBSP}: unités, dixièmes, centièmes, millièmes.`,
    'dec.place.hint.digit': 'Cherche la colonne du chiffre dans le tableau de numération.',
    'dec.place.hint.names':
      'Le premier rang après la virgule, ce sont les dixièmes, le deuxième les centièmes, le troisième les millièmes.',
    'dec.place.hint.count':
      'Compte tout le nombre en {unit, select, tenths {dixièmes} hundredths {centièmes} other {millièmes}}, pas seulement le dernier chiffre.',
    'dec.place.hint.count-fraction': `Écris le nombre sous forme de fraction${NBSP}: {eq}.`,
    'dec.place.hint.missing': `Décompose le nombre selon les rangs${NBSP}: unités, dixièmes, centièmes, millièmes.`,
    'dec.place.feedback.zero-dropped': `{wrong} est un autre nombre. Un rang vide reçoit un 0, sinon les chiffres glissent à une mauvaise place${NBSP}: {x}.`,
    'dec.place.feedback.tens-for-tenths': `Les {wrong, select, tens {dizaines} hundreds {centaines} other {milliers}} sont à gauche de la virgule. À droite de la virgule, il y a les {right, select, tenths {dixièmes} hundredths {centièmes} other {millièmes}}${NBSP}: ils sont plus petits que 1.`,
    'dec.place.feedback.digit-only-count': `Tous les chiffres comptent, pas seulement le dernier${NBSP}: dans {x}, il y a {amount}.`,
    'dec.place.feedback.digit-only-missing':
      'Le {digit} est dans la colonne des {unit, select, tenths {dixièmes} hundredths {centièmes} other {millièmes}}. Sa valeur est {value}, pas {digit}.',

    'dec.compare.relation':
      '{a} {rel, select, lt {est plus petit que} gt {est plus grand que} other {est égal à}} {b}',
    'dec.compare.word.lt': 'est plus petit que',
    'dec.compare.prompt.relation': `Compare {a} et {b}. Qu’est-ce qui est juste${NNBSP}?`,
    'dec.compare.prompt.larger': `Quel nombre est le plus grand${NBSP}: {a} ou {b}${NNBSP}?`,
    'dec.compare.prompt.extreme': `{dir, select, largest {Quel nombre est le plus grand} other {Quel nombre est le plus petit}}${NBSP}: {list}${NNBSP}?`,
    'dec.compare.padded': '{short} = {long}',
    'dec.compare.padded.spoken': '{short} égale {long}',
    'dec.compare.step.pad': `Écris tous les nombres avec le même nombre de chiffres après la virgule. Un 0 à la fin ne change rien${NBSP}: {list}.`,
    'dec.compare.step.same-places':
      'Les deux nombres ont le même nombre de chiffres après la virgule. Écris-les rang sous rang.',
    'dec.compare.step.wholes': `Compare depuis la gauche. Les parties entières sont déjà différentes${NBSP}: {rel}.`,
    'dec.compare.step.place': `Compare rang par rang depuis la gauche. Les parties entières sont égales. Les premiers chiffres différents sont les {unit, select, tenths {dixièmes} hundredths {centièmes} other {millièmes}}${NBSP}: {rel}.`,
    'dec.compare.step.all-equal': `Tous les rangs sont égaux${NBSP}: les nombres sont égaux.`,
    'dec.compare.step.result': `Donc${NBSP}: {rel}.`,
    'dec.compare.step.larger': `Donc${NBSP}: {rel}. Le plus grand est {x}.`,
    'dec.compare.step.order': `Compare rang par rang depuis la gauche et range les nombres${NBSP}: {chain}.`,
    'dec.compare.step.extreme':
      '{dir, select, largest {Le plus grand est {x}.} other {Le plus petit est {x}.}}',
    'dec.compare.hint.pad':
      'Écris tous les nombres avec {places} chiffres après la virgule. Complète avec des 0.',
    'dec.compare.hint.left': `Puis compare rang par rang depuis la gauche${NBSP}: d’abord la partie entière, puis les dixièmes, puis les centièmes.`,
    'dec.compare.feedback.longer-is-larger': `Plus de chiffres ne rendent pas un nombre décimal plus grand. Écris le même nombre de chiffres après la virgule${NBSP}: {eq}. Puis compare depuis la gauche.`,
  },
  'it-CH': {
    'dec.place.amount':
      '{unit, select, thousands {{n, plural, one {# migliaio} other {# migliaia}}} hundreds {{n, plural, one {# centinaio} other {# centinaia}}} tens {{n, plural, one {# decina} other {# decine}}} ones {{n, plural, one {# unità} other {# unità}}} tenths {{n, plural, one {# decimo} other {# decimi}}} hundredths {{n, plural, one {# centesimo} other {# centesimi}}} other {{n, plural, one {# millesimo} other {# millesimi}}}}',
    'dec.place.and': '{a} e {b}',
    'dec.place.or': '{a} o {b}',
    'dec.place.prompt.table': 'Quale numero c’è nella tabella dei valori posizionali?',
    'dec.place.prompt.words': 'Scrivi come numero decimale: {parts}.',
    'dec.place.prompt.digit': 'Che valore ha la cifra {digit} in {x}?',
    'dec.place.prompt.compose': 'Scrivi come un solo numero: {sum}.',
    'dec.place.prompt.count':
      'Quanti {unit, select, tenths {decimi} hundredths {centesimi} other {millesimi}} ci sono in {x}?',
    'dec.place.prompt.missing': 'Quale numero manca? {eq}',
    'dec.place.prompt.missing.spoken':
      '{known} e un numero che manca fanno insieme {x}. Quale numero manca?',
    'dec.place.step.read': 'Leggi la tabella da sinistra a destra: {parts}.',
    'dec.place.step.write':
      'Scrivi ogni cifra nella sua colonna della tabella. Dove non c’è niente, c’è 0: {parts}.',
    'dec.place.step.zero':
      'Lo 0 tiene libero un posto. Senza di lui le cifre scivolano in un posto sbagliato.',
    'dec.place.step.point':
      'Dopo le unità viene la virgola, poi i decimi, i centesimi e i millesimi.',
    'dec.place.step.number': 'Il numero è {x}.',
    'dec.place.step.digit-place':
      'La cifra {digit} è nella colonna dei {unit, select, tenths {decimi} hundredths {centesimi} other {millesimi}}.',
    'dec.place.step.digit-value': 'Vale {amount}: {eq}',
    'dec.place.step.digit-result': 'In {x} la cifra {digit} vale {value}.',
    'dec.place.step.count-places': 'Nella tabella: {parts}.',
    'dec.place.step.count-fraction':
      'Conta tutto nella posizione più piccola: {eq}, cioè {amount}.',
    'dec.place.step.count-result': 'In {x} ci sono {amount}.',
    'dec.place.step.missing': '{n, plural, one {Manca} other {Mancano}} {amount}, cioè {value}.',
    'dec.place.hint.point':
      'A sinistra della virgola ci sono le unità, a destra i decimi, i centesimi e i millesimi.',
    'dec.place.hint.zero': 'Una posizione vuota tra altre cifre riceve uno 0.',
    'dec.place.hint.places': 'Ogni cifra va nella sua colonna.',
    'dec.place.hint.compose':
      'Scrivi ogni parte nella tabella dei valori posizionali: unità, decimi, centesimi, millesimi.',
    'dec.place.hint.digit': 'Cerca la colonna della cifra nella tabella dei valori posizionali.',
    'dec.place.hint.names':
      'La prima posizione dopo la virgola sono i decimi, la seconda i centesimi, la terza i millesimi.',
    'dec.place.hint.count':
      'Conta tutto il numero in {unit, select, tenths {decimi} hundredths {centesimi} other {millesimi}}, non solo l’ultima cifra.',
    'dec.place.hint.count-fraction': 'Scrivi il numero come frazione: {eq}.',
    'dec.place.hint.missing':
      'Scomponi il numero per posizioni: unità, decimi, centesimi, millesimi.',
    'dec.place.feedback.zero-dropped':
      '{wrong} è un altro numero. Una posizione vuota riceve uno 0, altrimenti le cifre scivolano in un posto sbagliato: {x}.',
    'dec.place.feedback.tens-for-tenths':
      'Le {wrong, select, tens {decine} hundreds {centinaia} other {migliaia}} stanno a sinistra della virgola. A destra della virgola ci sono i {right, select, tenths {decimi} hundredths {centesimi} other {millesimi}}: sono più piccoli di 1.',
    'dec.place.feedback.digit-only-count':
      'Contano tutte le cifre, non solo l’ultima: in {x} ci sono {amount}.',
    'dec.place.feedback.digit-only-missing':
      'Il {digit} è nella colonna dei {unit, select, tenths {decimi} hundredths {centesimi} other {millesimi}}. Il suo valore è {value}, non {digit}.',

    'dec.compare.relation':
      '{a} {rel, select, lt {è minore di} gt {è maggiore di} other {è uguale a}} {b}',
    'dec.compare.word.lt': 'è minore di',
    'dec.compare.prompt.relation': 'Confronta {a} e {b}. Che cosa è giusto?',
    'dec.compare.prompt.larger': 'Quale numero è maggiore: {a} o {b}?',
    'dec.compare.prompt.extreme':
      '{dir, select, largest {Quale numero è il maggiore} other {Quale numero è il minore}}: {list}?',
    'dec.compare.padded': '{short} = {long}',
    'dec.compare.padded.spoken': '{short} uguale {long}',
    'dec.compare.step.pad':
      'Scrivi tutti i numeri con lo stesso numero di cifre dopo la virgola. Uno 0 alla fine non cambia niente: {list}.',
    'dec.compare.step.same-places':
      'I due numeri hanno lo stesso numero di cifre dopo la virgola. Scrivili posizione sotto posizione.',
    'dec.compare.step.wholes': 'Confronta da sinistra. Già le parti intere sono diverse: {rel}.',
    'dec.compare.step.place':
      'Confronta posizione per posizione da sinistra. Le parti intere sono uguali. Le prime cifre diverse sono i {unit, select, tenths {decimi} hundredths {centesimi} other {millesimi}}: {rel}.',
    'dec.compare.step.all-equal': 'Tutte le posizioni sono uguali: i numeri sono uguali.',
    'dec.compare.step.result': 'Quindi: {rel}.',
    'dec.compare.step.larger': 'Quindi: {rel}. Il maggiore è {x}.',
    'dec.compare.step.order': 'Confronta posizione per posizione da sinistra e ordina: {chain}.',
    'dec.compare.step.extreme':
      '{dir, select, largest {Il maggiore è {x}.} other {Il minore è {x}.}}',
    'dec.compare.hint.pad':
      'Scrivi tutti i numeri con {places} cifre dopo la virgola. Completa con degli 0.',
    'dec.compare.hint.left':
      'Poi confronta posizione per posizione da sinistra: prima la parte intera, poi i decimi, poi i centesimi.',
    'dec.compare.feedback.longer-is-larger':
      'Più cifre non rendono più grande un numero decimale. Scrivi lo stesso numero di cifre dopo la virgola: {eq}. Poi confronta da sinistra.',
  },
  en: {
    'dec.place.amount':
      '{unit, select, thousands {{n, plural, one {# thousand} other {# thousands}}} hundreds {{n, plural, one {# hundred} other {# hundreds}}} tens {{n, plural, one {# ten} other {# tens}}} ones {{n, plural, one {# one} other {# ones}}} tenths {{n, plural, one {# tenth} other {# tenths}}} hundredths {{n, plural, one {# hundredth} other {# hundredths}}} other {{n, plural, one {# thousandth} other {# thousandths}}}}',
    'dec.place.and': '{a} and {b}',
    'dec.place.or': '{a} or {b}',
    'dec.place.prompt.table': 'Which number is in the place-value table?',
    'dec.place.prompt.words': 'Write as a decimal: {parts}.',
    'dec.place.prompt.digit': 'What is the value of the digit {digit} in {x}?',
    'dec.place.prompt.compose': 'Write as one number: {sum}.',
    'dec.place.prompt.count':
      'How many {unit, select, tenths {tenths} hundredths {hundredths} other {thousandths}} are there in {x}?',
    'dec.place.prompt.missing': 'Which number is missing? {eq}',
    'dec.place.prompt.missing.spoken':
      '{known} and a missing number make {x} together. Which number is missing?',
    'dec.place.step.read': 'Read the table from left to right: {parts}.',
    'dec.place.step.write':
      'Write each digit in its column of the table. Where there is nothing, there is a 0: {parts}.',
    'dec.place.step.zero':
      'The 0 keeps a place free. Without it, the digits slip into the wrong place.',
    'dec.place.step.point':
      'After the ones comes the point, then the tenths, the hundredths and the thousandths.',
    'dec.place.step.number': 'The number is {x}.',
    'dec.place.step.digit-place':
      'The digit {digit} is in the {unit, select, tenths {tenths} hundredths {hundredths} other {thousandths}} column.',
    'dec.place.step.digit-value': 'It means {amount}: {eq}',
    'dec.place.step.digit-result': 'In {x}, the digit {digit} has the value {value}.',
    'dec.place.step.count-places': 'In the table: {parts}.',
    'dec.place.step.count-fraction':
      'Count everything in the smallest place: {eq}, that is {amount}.',
    'dec.place.step.count-result': '{x} is {amount}.',
    'dec.place.step.missing': 'The missing part is {amount}, that is {value}.',
    'dec.place.hint.point':
      'Left of the point are the ones, right of it the tenths, the hundredths and the thousandths.',
    'dec.place.hint.zero': 'An empty place between other digits gets a 0.',
    'dec.place.hint.places': 'Each digit goes in its own column.',
    'dec.place.hint.compose':
      'Write each part in the place-value table: ones, tenths, hundredths, thousandths.',
    'dec.place.hint.digit': 'Find the column of the digit in the place-value table.',
    'dec.place.hint.names':
      'The first place after the point is the tenths, the second the hundredths, the third the thousandths.',
    'dec.place.hint.count':
      'Count the whole number in {unit, select, tenths {tenths} hundredths {hundredths} other {thousandths}}, not only the last digit.',
    'dec.place.hint.count-fraction': 'Write the number as a fraction: {eq}.',
    'dec.place.hint.missing': 'Split the number by places: ones, tenths, hundredths, thousandths.',
    'dec.place.feedback.zero-dropped':
      '{wrong} is a different number. An empty place gets a 0, or the digits slip into the wrong place: {x}.',
    'dec.place.feedback.tens-for-tenths':
      '{wrong, select, tens {Tens} hundreds {Hundreds} other {Thousands}} are left of the point. Right of the point are the {right, select, tenths {tenths} hundredths {hundredths} other {thousandths}}: they are less than 1.',
    'dec.place.feedback.digit-only-count':
      'All the digits count, not only the last one: {x} is {amount}.',
    'dec.place.feedback.digit-only-missing':
      'The {digit} is in the {unit, select, tenths {tenths} hundredths {hundredths} other {thousandths}} column. Its value is {value}, not {digit}.',

    'dec.compare.relation':
      '{a} {rel, select, lt {is less than} gt {is greater than} other {is equal to}} {b}',
    'dec.compare.word.lt': 'is less than',
    'dec.compare.prompt.relation': 'Compare {a} and {b}. Which is true?',
    'dec.compare.prompt.larger': 'Which number is larger: {a} or {b}?',
    'dec.compare.prompt.extreme':
      '{dir, select, largest {Which number is the largest} other {Which number is the smallest}}: {list}?',
    'dec.compare.padded': '{short} = {long}',
    'dec.compare.padded.spoken': '{short} equals {long}',
    'dec.compare.step.pad':
      'Write all the numbers with the same number of decimal places. A 0 at the end changes nothing: {list}.',
    'dec.compare.step.same-places':
      'Both numbers have the same number of decimal places. Write them place under place.',
    'dec.compare.step.wholes':
      'Compare from the left. The whole parts are already different: {rel}.',
    'dec.compare.step.place':
      'Compare place by place from the left. The whole parts are equal. The first digits that differ are the {unit, select, tenths {tenths} hundredths {hundredths} other {thousandths}}: {rel}.',
    'dec.compare.step.all-equal': 'All places are equal: the numbers are equal.',
    'dec.compare.step.result': 'So: {rel}.',
    'dec.compare.step.larger': 'So: {rel}. The larger one is {x}.',
    'dec.compare.step.order':
      'Compare place by place from the left and put the numbers in order: {chain}.',
    'dec.compare.step.extreme':
      '{dir, select, largest {The largest is {x}.} other {The smallest is {x}.}}',
    'dec.compare.hint.pad': 'Write all the numbers with {places} decimal places. Fill up with 0.',
    'dec.compare.hint.left':
      'Then compare place by place from the left: first the whole part, then the tenths, then the hundredths.',
    'dec.compare.feedback.longer-is-larger':
      'More digits do not make a decimal larger. Write the same number of decimal places: {eq}. Then compare from the left.',
  },
  rm: {
    'dec.place.amount':
      '{unit, select, thousands {{n, plural, one {# miller} other {# millers}}} hundreds {{n, plural, one {# tschientaner} other {# tschientaners}}} tens {{n, plural, one {# diescher} other {# dieschers}}} ones {{n, plural, one {# unitad} other {# unitads}}} tenths {{n, plural, one {# dieschavel} other {# dieschavels}}} hundredths {{n, plural, one {# tschientavel} other {# tschientavels}}} other {{n, plural, one {# millavel} other {# millavels}}}}',
    'dec.place.and': '{a} e {b}',
    'dec.place.or': '{a} u {b}',
    'dec.place.prompt.table': 'Tge dumber stat en la tabella da posiziuns?',
    'dec.place.prompt.words': 'Scriva sco dumber decimal: {parts}.',
    'dec.place.prompt.digit': 'Tge valur ha la cifra {digit} en {x}?',
    'dec.place.prompt.compose': 'Scriva sco in sulet dumber: {sum}.',
    'dec.place.prompt.count':
      'Quants {unit, select, tenths {dieschavels} hundredths {tschientavels} other {millavels}} èn {x}?',
    'dec.place.prompt.missing': 'Tge dumber manca? {eq}',
    'dec.place.prompt.missing.spoken':
      '{known} ed in dumber che manca fan ensemen {x}. Tge dumber manca?',
    'dec.place.step.read': 'Legia la tabella da sanestra a dretga: {parts}.',
    'dec.place.step.write':
      'Scriva mintga cifra en sia colonna da la tabella. Nua che na stat nagut, stat 0: {parts}.',
    'dec.place.step.zero':
      'Il 0 tegna liber in plaz. Senza el sbrischan las cifras en in fauss plaz.',
    'dec.place.step.point':
      'Suenter las unitads vegn il punct, lura ils dieschavels, ils tschientavels ed ils millavels.',
    'dec.place.step.number': 'Il dumber è {x}.',
    'dec.place.step.digit-place':
      'La cifra {digit} stat en la colonna dals {unit, select, tenths {dieschavels} hundredths {tschientavels} other {millavels}}.',
    'dec.place.step.digit-value': 'Ella vala {amount}: {eq}',
    'dec.place.step.digit-result': 'En {x} ha la cifra {digit} la valur {value}.',
    'dec.place.step.count-places': 'En la tabella: {parts}.',
    'dec.place.step.count-fraction':
      'Dumbra tut en la pli pitschna posiziun: {eq}, quai èn {amount}.',
    'dec.place.step.count-result': '{x} èn {amount}.',
    'dec.place.step.missing': 'I manca {amount}, pia {value}.',
    'dec.place.hint.point':
      'A sanestra dal punct stattan las unitads, a dretga ils dieschavels, ils tschientavels ed ils millavels.',
    'dec.place.hint.zero': 'Ina posiziun vida tranter autras cifras survegn in 0.',
    'dec.place.hint.places': 'Mintga cifra va en sia atgna colonna.',
    'dec.place.hint.compose':
      'Scriva mintga part en la tabella da posiziuns: unitads, dieschavels, tschientavels, millavels.',
    'dec.place.hint.digit': 'Tschertga la colonna da la cifra en la tabella da posiziuns.',
    'dec.place.hint.names':
      'L’emprima posiziun suenter il punct èn ils dieschavels, la segunda ils tschientavels, la terza ils millavels.',
    'dec.place.hint.count':
      'Dumbra l’entir dumber en {unit, select, tenths {dieschavels} hundredths {tschientavels} other {millavels}}, betg mo l’ultima cifra.',
    'dec.place.hint.count-fraction': 'Scriva il dumber sco fracziun: {eq}.',
    'dec.place.hint.missing':
      'Decumpona il dumber tenor posiziuns: unitads, dieschavels, tschientavels, millavels.',
    'dec.place.feedback.zero-dropped':
      '{wrong} è in auter dumber. Ina posiziun vida survegn in 0, uschiglio sbrischan las cifras en in fauss plaz: {x}.',
    'dec.place.feedback.tens-for-tenths':
      'Ils {wrong, select, tens {dieschers} hundreds {tschientaners} other {millers}} stattan a sanestra dal punct. A dretga dal punct stattan ils {right, select, tenths {dieschavels} hundredths {tschientavels} other {millavels}}: els èn pli pitschens che 1.',
    'dec.place.feedback.digit-only-count':
      'Tut las cifras quintan, betg mo l’ultima: {x} èn {amount}.',
    'dec.place.feedback.digit-only-missing':
      'Il {digit} stat en la colonna dals {unit, select, tenths {dieschavels} hundredths {tschientavels} other {millavels}}. Sia valur è {value}, betg {digit}.',

    'dec.compare.relation':
      '{a} {rel, select, lt {è pli pitschen che} gt {è pli grond che} other {è tuttina grond sco}} {b}',
    'dec.compare.word.lt': 'è pli pitschen che',
    'dec.compare.prompt.relation': 'Cumpareglia {a} e {b}. Tge è endretg?',
    'dec.compare.prompt.larger': 'Tge dumber è pli grond: {a} u {b}?',
    'dec.compare.prompt.extreme':
      '{dir, select, largest {Tge dumber è il pli grond} other {Tge dumber è il pli pitschen}}: {list}?',
    'dec.compare.padded': '{short} = {long}',
    'dec.compare.padded.spoken': '{short} egual {long}',
    'dec.compare.step.pad':
      'Scriva tut ils dumbers cun tuttina bleras cifras suenter il punct. In 0 a la fin na mida nagut: {list}.',
    'dec.compare.step.same-places':
      'Omadus dumbers han tuttina bleras cifras suenter il punct. Scriva els posiziun sut posiziun.',
    'dec.compare.step.wholes':
      'Cumpareglia da sanestra. Gia las parts entiras èn differentas: {rel}.',
    'dec.compare.step.place':
      'Cumpareglia posiziun per posiziun da sanestra. Las parts entiras èn tuttina. Las emprimas cifras differentas èn ils {unit, select, tenths {dieschavels} hundredths {tschientavels} other {millavels}}: {rel}.',
    'dec.compare.step.all-equal': 'Tut las posiziuns èn tuttina: ils dumbers èn tuttina gronds.',
    'dec.compare.step.result': 'Pia: {rel}.',
    'dec.compare.step.larger': 'Pia: {rel}. Pli grond è {x}.',
    'dec.compare.step.order':
      'Cumpareglia posiziun per posiziun da sanestra ed ordinescha: {chain}.',
    'dec.compare.step.extreme':
      '{dir, select, largest {Il pli grond è {x}.} other {Il pli pitschen è {x}.}}',
    'dec.compare.hint.pad':
      'Scriva tut ils dumbers cun {places} cifras suenter il punct. Emplenescha cun 0.',
    'dec.compare.hint.left':
      'Cumpareglia lura posiziun per posiziun da sanestra: l’emprim la part entira, lura ils dieschavels, lura ils tschientavels.',
    'dec.compare.feedback.longer-is-larger':
      'Dapli cifras na fan betg in dumber decimal pli grond. Scriva tuttina bleras cifras suenter il punct: {eq}. Cumpareglia lura da sanestra.',
  },
}
