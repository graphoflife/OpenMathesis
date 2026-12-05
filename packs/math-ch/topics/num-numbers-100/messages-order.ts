/**
 * Messages of num.order100 and num.compare100 (vocabulary: theory.md section 9).
 * Prompts, steps and hints learned to 20 are reused from num.numbers-20.
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'num.order100.prompt.ten': 'Welcher Nachbarzehner fehlt? {chain}',
    'num.order100.prompt.ten.spoken':
      '{side, select, below {Welcher volle Zehner kommt direkt vor {n}?} other {Welcher volle Zehner kommt direkt nach {n}?}}',
    'num.order100.prompt.chart':
      '{dir, select, up {Welche Zahl steht über {c}?} down {Welche Zahl steht unter {c}?} left {Welche Zahl steht links neben {c}?} other {Welche Zahl steht rechts neben {c}?}}',
    'num.order100.step.full-ten': 'Nach {n} ist der Zehner voll. Ein neuer Zehner beginnt: {eq}',
    'num.order100.step.open-ten':
      'Vor {n} kommt eine Zahl mit {t, plural, one {# Zehner} other {# Zehnern}} und 9 Einern: {eq}',
    'num.order100.step.ten-digits': '{n} hat {t} Zehner und {u} Einer.',
    'num.order100.step.ten-chain': '{n} liegt zwischen den vollen Zehnern {lo} und {hi}: {chain}',
    'num.order100.step.chart-rule':
      '{dir, select, up {Eine Zeile nach oben heisst: 10 weniger.} down {Eine Zeile nach unten heisst: 10 mehr.} left {Ein Feld nach links heisst: 1 weniger.} other {Ein Feld nach rechts heisst: 1 mehr.}}',
    'num.order100.step.chart-result':
      '{eq}. {dir, select, up {Über} down {Unter} left {Links neben} other {Rechts neben}} {c} steht {x}.',
    'num.order100.step.tick-value': 'Von {a} bis {b} sind es {k} Sprünge. Ein Sprung ist also {v}.',
    'num.order100.step.tick-jumps':
      'Beginne bei {label} und mach {jumps, plural, one {# Sprung} other {# Sprünge}} von {v}: {stops}.',
    'num.order100.hint.full-ten': 'Nach {n} ist der Zehner voll. Wie heisst der nächste Zehner?',
    'num.order100.hint.open-ten': 'Vor {n} kommt eine Zahl mit 9 Einern.',
    'num.order100.hint.ten': 'Volle Zehner sind 10, 20, 30 … Zwischen welchen liegt {n}?',
    'num.order100.hint.ten-digit': '{n} hat {t} Zehner. Volle Zehner enden mit 0.',
    'num.order100.hint.chart-rows':
      'Eine Zeile nach unten ist 10 mehr, eine Zeile nach oben 10 weniger.',
    'num.order100.hint.chart-fields':
      'Ein Feld nach rechts ist 1 mehr, ein Feld nach links 1 weniger.',
    'num.order100.hint.chart-same':
      '{kind, select, column {In einer Spalte haben alle Zahlen die gleichen Einer.} other {In einer Zeile haben fast alle Zahlen die gleichen Zehner.}}',
    'num.order100.hint.tick': 'Finde zuerst heraus, wie viel ein Sprung von Strich zu Strich ist.',
    'num.order100.hint.tick-count': 'Von {a} bis {b} sind es {k} Sprünge. Wie viel ist ein Sprung?',
    'num.order100.feedback.ten-not-changed':
      '{dir, select, up {Du kommst über einen vollen Zehner. Dann wird auch die Zehnerziffer um 1 grösser.} other {Du gehst zurück über einen vollen Zehner. Dann wird auch die Zehnerziffer um 1 kleiner.}}',
    'num.order100.feedback.ten-and-one':
      '{kind, select, rows {Über und unter einer Zahl steht die Zahl mit 10 weniger oder 10 mehr. Ein Feld daneben ist nur 1.} fields {Links und rechts daneben steht die Zahl mit 1 weniger oder 1 mehr. Eine Zeile höher oder tiefer sind es 10.} other {Die Reihe geht in Zehnerschritten: Die Zehner ändern sich, die Einer bleiben gleich.}}',
    'num.order100.feedback.tick':
      'Ein Sprung ist hier nicht 1, sondern {v}. Finde zuerst heraus, wie viel ein Sprung ist.',
    'num.order100.feedback.step-of-one':
      'Die Reihe geht {dir, select, up {vorwärts} other {rückwärts}} in {k, plural, =2 {Zweierschritten} =5 {Fünferschritten} other {Schritten von #}}, nicht in Einerschritten.',
    'num.order100.lesson.chart':
      'Jede Zeile hat zehn Zahlen. Eine Zeile nach unten ist 10 mehr: 34, 44, 54.',
    'num.order100.lesson.right':
      'Ein Feld nach rechts ist 1 mehr: 34, 35, 36. Unter 34 steht 44, nicht 35.',

    'num.compare100.step.tens':
      '{a} hat {ta} Zehner, {b} hat {tb} Zehner. Mehr Zehner heisst grösser.',
    'num.compare100.step.same-tens':
      'Beide Zahlen haben {t} Zehner. Dann entscheiden die Einer: {a} hat {ua} Einer, {b} hat {ub} Einer.',
    'num.compare100.step.digits':
      '{small} hat nur eine Ziffer und keinen Zehner. {big} hat {t} Zehner.',
    'num.compare100.step.one-digit':
      'Die Zahl {d} hat nur eine Ziffer. Sie ist kleiner als jede Zahl mit zwei Ziffern.',
    'num.compare100.step.tens-decide': 'Bei den Zahlen mit zwei Ziffern entscheiden die Zehner.',
    'num.compare100.hint.one-digit': 'Zähle zuerst die Ziffern. Welche Zahl hat nur eine?',
    'num.compare100.hint.digits':
      'Zähle zuerst die Ziffern. Eine Zahl mit zwei Ziffern hat mindestens einen Zehner.',
    'num.compare100.hint.same-tens': 'Die Zehner sind gleich. Welche Zahl hat mehr Einer?',
    'num.compare100.hint.tens': 'Wie viele Zehner haben {a} und {b}?',
    'num.compare100.feedback.same-digits':
      'Gleiche Ziffern, aber an anderen Stellen. {a} hat {ta} Zehner, {b} hat {tb} Zehner.',
    'num.compare100.feedback.first-digit':
      'Zähle zuerst die Ziffern. {big} hat {t} Zehner, {small} hat keinen.',
    'num.compare100.feedback.first-digit-many':
      'Zähle zuerst die Ziffern. Eine Zahl mit einer Ziffer ist kleiner als jede Zahl mit zwei Ziffern.',
    'num.compare100.feedback.ones-first':
      'Die Zehner entscheiden, nicht die Einer: {big} hat {tb} Zehner, {small} nur {ts}.',
    'num.compare100.lesson.tens': 'Welche Zahl hat mehr Zehner? 41 hat 4 Stangen, 39 nur 3.',
    'num.compare100.lesson.ones':
      'Auch mit 9 Würfeln ist 39 kleiner als 40. Also gilt {rel}. Zuerst entscheiden die Zehner.',
  },
  'fr-CH': {
    'num.order100.prompt.ten': `Quelle dizaine voisine manque${NNBSP}? {chain}`,
    'num.order100.prompt.ten.spoken': `{side, select, below {Quelle dizaine entière vient juste avant {n}${NNBSP}?} other {Quelle dizaine entière vient juste après {n}${NNBSP}?}}`,
    'num.order100.prompt.chart': `{dir, select, up {Quel nombre est au-dessus de {c}${NNBSP}?} down {Quel nombre est en dessous de {c}${NNBSP}?} left {Quel nombre est à gauche de {c}${NNBSP}?} other {Quel nombre est à droite de {c}${NNBSP}?}}`,
    'num.order100.step.full-ten': `Après {n}, la dizaine est pleine. Une nouvelle dizaine commence${NBSP}: {eq}`,
    'num.order100.step.open-ten': `Avant {n} vient un nombre avec {t, plural, one {# dizaine} other {# dizaines}} et 9 unités${NBSP}: {eq}`,
    'num.order100.step.ten-digits':
      '{n} a {t, plural, one {# dizaine} other {# dizaines}} et {u, plural, one {# unité} other {# unités}}.',
    'num.order100.step.ten-chain': `{n} est entre les dizaines entières {lo} et {hi}${NBSP}: {chain}`,
    'num.order100.step.chart-rule': `{dir, select, up {Une ligne plus haut veut dire${NBSP}: 10 de moins.} down {Une ligne plus bas veut dire${NBSP}: 10 de plus.} left {Une case à gauche veut dire${NBSP}: 1 de moins.} other {Une case à droite veut dire${NBSP}: 1 de plus.}}`,
    'num.order100.step.chart-result':
      '{eq}. {dir, select, up {Au-dessus de} down {En dessous de} left {À gauche de} other {À droite de}} {c}, il y a {x}.',
    'num.order100.step.tick-value': 'De {a} à {b}, il y a {k} sauts. Un saut vaut donc {v}.',
    'num.order100.step.tick-jumps': `Commence à {label} et fais {jumps, plural, one {# saut} other {# sauts}} de {v}${NBSP}: {stops}.`,
    'num.order100.hint.full-ten': `Après {n}, la dizaine est pleine. Quelle est la dizaine suivante${NNBSP}?`,
    'num.order100.hint.open-ten': 'Avant {n} vient un nombre avec 9 unités.',
    'num.order100.hint.ten': `Les dizaines entières sont 10, 20, 30 … Entre lesquelles se trouve {n}${NNBSP}?`,
    'num.order100.hint.ten-digit':
      '{n} a {t, plural, one {# dizaine} other {# dizaines}}. Les dizaines entières finissent par 0.',
    'num.order100.hint.chart-rows':
      'Une ligne plus bas, c’est 10 de plus, une ligne plus haut, 10 de moins.',
    'num.order100.hint.chart-fields':
      'Une case à droite, c’est 1 de plus, une case à gauche, 1 de moins.',
    'num.order100.hint.chart-same':
      '{kind, select, column {Dans une colonne, tous les nombres ont les mêmes unités.} other {Dans une ligne, presque tous les nombres ont les mêmes dizaines.}}',
    'num.order100.hint.tick': 'Cherche d’abord combien vaut un saut d’un trait à l’autre.',
    'num.order100.hint.tick-count': `De {a} à {b}, il y a {k} sauts. Combien vaut un saut${NNBSP}?`,
    'num.order100.feedback.ten-not-changed':
      '{dir, select, up {Tu passes une dizaine entière. Alors le chiffre des dizaines augmente aussi de 1.} other {Tu repasses une dizaine entière en arrière. Alors le chiffre des dizaines diminue aussi de 1.}}',
    'num.order100.feedback.ten-and-one': `{kind, select, rows {Au-dessus et en dessous d’un nombre, il y a le nombre avec 10 de moins ou 10 de plus. Une case à côté, ce n’est que 1.} fields {À gauche et à droite, il y a le nombre avec 1 de moins ou 1 de plus. Une ligne plus haut ou plus bas, c’est 10.} other {La suite avance de 10 en 10${NBSP}: les dizaines changent, les unités restent les mêmes.}}`,
    'num.order100.feedback.tick':
      'Ici, un saut ne vaut pas 1, mais {v}. Cherche d’abord combien vaut un saut.',
    'num.order100.feedback.step-of-one':
      'La suite avance de {k} en {k} {dir, select, up {vers l’avant} other {vers l’arrière}}, pas de 1 en 1.',
    'num.order100.lesson.chart': `Chaque ligne a dix nombres. Une ligne plus bas, c’est 10 de plus${NBSP}: 34, 44, 54.`,
    'num.order100.lesson.right': `Une case à droite, c’est 1 de plus${NBSP}: 34, 35, 36. Sous 34, il y a 44, pas 35.`,

    'num.compare100.step.tens':
      '{a} a {ta, plural, one {# dizaine} other {# dizaines}}, {b} a {tb, plural, one {# dizaine} other {# dizaines}}. Plus de dizaines veut dire plus grand.',
    'num.compare100.step.same-tens': `Les deux nombres ont {t, plural, one {# dizaine} other {# dizaines}}. Ce sont alors les unités qui décident${NBSP}: {a} a {ua, plural, =0 {0 unité} one {# unité} other {# unités}}, {b} a {ub, plural, =0 {0 unité} one {# unité} other {# unités}}.`,
    'num.compare100.step.digits':
      '{small} n’a qu’un chiffre et aucune dizaine. {big} a {t, plural, one {# dizaine} other {# dizaines}}.',
    'num.compare100.step.one-digit':
      '{d} n’a qu’un chiffre. Il est plus petit que tout nombre à deux chiffres.',
    'num.compare100.step.tens-decide':
      'Pour les nombres à deux chiffres, ce sont les dizaines qui décident.',
    'num.compare100.hint.one-digit': `Compte d’abord les chiffres. Quel nombre n’en a qu’un${NNBSP}?`,
    'num.compare100.hint.digits':
      'Compte d’abord les chiffres. Un nombre à deux chiffres a au moins une dizaine.',
    'num.compare100.hint.same-tens': `Les dizaines sont les mêmes. Quel nombre a plus d’unités${NNBSP}?`,
    'num.compare100.hint.tens': `Combien de dizaines ont {a} et {b}${NNBSP}?`,
    'num.compare100.feedback.same-digits':
      'Les mêmes chiffres, mais à d’autres places. {a} a {ta, plural, one {# dizaine} other {# dizaines}}, {b} a {tb, plural, one {# dizaine} other {# dizaines}}.',
    'num.compare100.feedback.first-digit':
      'Compte d’abord les chiffres. {big} a {t, plural, one {# dizaine} other {# dizaines}}, {small} n’en a aucune.',
    'num.compare100.feedback.first-digit-many':
      'Compte d’abord les chiffres. Un nombre à un chiffre est plus petit que tout nombre à deux chiffres.',
    'num.compare100.feedback.ones-first': `Ce sont les dizaines qui décident, pas les unités${NBSP}: {big} a {tb, plural, one {# dizaine} other {# dizaines}}, {small} seulement {ts}.`,
    'num.compare100.lesson.tens': `Quel nombre a le plus de dizaines${NNBSP}? 41 a 4 barres, 39 seulement 3.`,
    'num.compare100.lesson.ones':
      'Même avec 9 cubes, 39 est plus petit que 40. Donc {rel}. Les dizaines décident d’abord.',
  },
  'it-CH': {
    'num.order100.prompt.ten': 'Quale decina vicina manca? {chain}',
    'num.order100.prompt.ten.spoken':
      '{side, select, below {Quale decina intera viene subito prima di {n}?} other {Quale decina intera viene subito dopo {n}?}}',
    'num.order100.prompt.chart':
      '{dir, select, up {Quale numero sta sopra {c}?} down {Quale numero sta sotto {c}?} left {Quale numero sta a sinistra di {c}?} other {Quale numero sta a destra di {c}?}}',
    'num.order100.step.full-ten': 'Dopo {n} la decina è piena. Comincia una nuova decina: {eq}',
    'num.order100.step.open-ten':
      'Prima di {n} viene un numero con {t, plural, one {# decina} other {# decine}} e 9 unità: {eq}',
    'num.order100.step.ten-digits':
      '{n} ha {t, plural, one {# decina} other {# decine}} e {u} unità.',
    'num.order100.step.ten-chain': '{n} sta tra le decine intere {lo} e {hi}: {chain}',
    'num.order100.step.chart-rule':
      '{dir, select, up {Una riga più su vuol dire: 10 in meno.} down {Una riga più giù vuol dire: 10 in più.} left {Una casella a sinistra vuol dire: 1 in meno.} other {Una casella a destra vuol dire: 1 in più.}}',
    'num.order100.step.chart-result':
      '{eq}. {dir, select, up {Sopra} down {Sotto} left {A sinistra di} other {A destra di}} {c} c’è {x}.',
    'num.order100.step.tick-value': 'Da {a} a {b} ci sono {k} salti. Quindi un salto vale {v}.',
    'num.order100.step.tick-jumps':
      'Comincia da {label} e fai {jumps, plural, one {# salto} other {# salti}} di {v}: {stops}.',
    'num.order100.hint.full-ten': 'Dopo {n} la decina è piena. Qual è la decina successiva?',
    'num.order100.hint.open-ten': 'Prima di {n} viene un numero con 9 unità.',
    'num.order100.hint.ten': 'Le decine intere sono 10, 20, 30 … Tra quali sta {n}?',
    'num.order100.hint.ten-digit':
      '{n} ha {t, plural, one {# decina} other {# decine}}. Le decine intere finiscono con 0.',
    'num.order100.hint.chart-rows': 'Una riga più giù sono 10 in più, una riga più su 10 in meno.',
    'num.order100.hint.chart-fields':
      'Una casella a destra è 1 in più, una casella a sinistra 1 in meno.',
    'num.order100.hint.chart-same':
      '{kind, select, column {In una colonna tutti i numeri hanno le stesse unità.} other {In una riga quasi tutti i numeri hanno le stesse decine.}}',
    'num.order100.hint.tick': 'Scopri prima quanto vale un salto da una tacca all’altra.',
    'num.order100.hint.tick-count': 'Da {a} a {b} ci sono {k} salti. Quanto vale un salto?',
    'num.order100.feedback.ten-not-changed':
      '{dir, select, up {Passi una decina intera. Allora anche la cifra delle decine cresce di 1.} other {Torni indietro oltre una decina intera. Allora anche la cifra delle decine cala di 1.}}',
    'num.order100.feedback.ten-and-one':
      '{kind, select, rows {Sopra e sotto un numero c’è il numero con 10 in meno o 10 in più. Una casella accanto è solo 1.} fields {A sinistra e a destra c’è il numero con 1 in meno o 1 in più. Una riga più su o più giù sono 10.} other {La sequenza va di dieci in dieci: le decine cambiano, le unità restano uguali.}}',
    'num.order100.feedback.tick':
      'Qui un salto non vale 1, ma {v}. Scopri prima quanto vale un salto.',
    'num.order100.feedback.step-of-one':
      'La sequenza va {dir, select, up {avanti} other {indietro}} di {k} in {k}, non di uno in uno.',
    'num.order100.lesson.chart':
      'Ogni riga ha dieci numeri. Una riga più giù sono 10 in più: 34, 44, 54.',
    'num.order100.lesson.right':
      'Una casella a destra è 1 in più: 34, 35, 36. Sotto 34 c’è 44, non 35.',

    'num.compare100.step.tens':
      '{a} ha {ta, plural, one {# decina} other {# decine}}, {b} ha {tb, plural, one {# decina} other {# decine}}. Più decine vuol dire più grande.',
    'num.compare100.step.same-tens':
      'I due numeri hanno {t, plural, one {# decina} other {# decine}}. Allora decidono le unità: {a} ha {ua} unità, {b} ha {ub} unità.',
    'num.compare100.step.digits':
      '{small} ha una sola cifra e nessuna decina. {big} ha {t, plural, one {# decina} other {# decine}}.',
    'num.compare100.step.one-digit':
      '{d} ha una sola cifra. È più piccolo di ogni numero a due cifre.',
    'num.compare100.step.tens-decide': 'Tra i numeri a due cifre decidono le decine.',
    'num.compare100.hint.one-digit': 'Conta prima le cifre. Quale numero ne ha una sola?',
    'num.compare100.hint.digits':
      'Conta prima le cifre. Un numero a due cifre ha almeno una decina.',
    'num.compare100.hint.same-tens': 'Le decine sono uguali. Quale numero ha più unità?',
    'num.compare100.hint.tens': 'Quante decine hanno {a} e {b}?',
    'num.compare100.feedback.same-digits':
      'Le stesse cifre, ma in posti diversi. {a} ha {ta, plural, one {# decina} other {# decine}}, {b} ha {tb, plural, one {# decina} other {# decine}}.',
    'num.compare100.feedback.first-digit':
      'Conta prima le cifre. {big} ha {t, plural, one {# decina} other {# decine}}, {small} nessuna.',
    'num.compare100.feedback.first-digit-many':
      'Conta prima le cifre. Un numero a una cifra è più piccolo di ogni numero a due cifre.',
    'num.compare100.feedback.ones-first':
      'Decidono le decine, non le unità: {big} ha {tb, plural, one {# decina} other {# decine}}, {small} solo {ts}.',
    'num.compare100.lesson.tens': 'Quale numero ha più decine? 41 ha 4 barrette, 39 solo 3.',
    'num.compare100.lesson.ones':
      'Anche con 9 cubetti, 39 è più piccolo di 40. Quindi {rel}. Prima decidono le decine.',
  },
  en: {
    'num.order100.prompt.ten': 'Which neighbouring ten is missing? {chain}',
    'num.order100.prompt.ten.spoken':
      '{side, select, below {Which whole ten comes just before {n}?} other {Which whole ten comes just after {n}?}}',
    'num.order100.prompt.chart':
      '{dir, select, up {Which number is above {c}?} down {Which number is below {c}?} left {Which number is to the left of {c}?} other {Which number is to the right of {c}?}}',
    'num.order100.step.full-ten': 'After {n} the ten is full. A new ten begins: {eq}',
    'num.order100.step.open-ten':
      'Before {n} comes a number with {t, plural, one {# ten} other {# tens}} and 9 ones: {eq}',
    'num.order100.step.ten-digits':
      '{n} has {t, plural, one {# ten} other {# tens}} and {u, plural, one {# one} other {# ones}}.',
    'num.order100.step.ten-chain': '{n} lies between the whole tens {lo} and {hi}: {chain}',
    'num.order100.step.chart-rule':
      '{dir, select, up {One row up means: 10 less.} down {One row down means: 10 more.} left {One square to the left means: 1 less.} other {One square to the right means: 1 more.}}',
    'num.order100.step.chart-result':
      '{eq}. {dir, select, up {Above} down {Below} left {To the left of} other {To the right of}} {c} is {x}.',
    'num.order100.step.tick-value': 'From {a} to {b} there are {k} jumps. So one jump is {v}.',
    'num.order100.step.tick-jumps':
      'Start at {label} and make {jumps, plural, one {# jump} other {# jumps}} of {v}: {stops}.',
    'num.order100.hint.full-ten': 'After {n} the ten is full. What is the next ten?',
    'num.order100.hint.open-ten': 'Before {n} comes a number with 9 ones.',
    'num.order100.hint.ten': 'The whole tens are 10, 20, 30 … Which two is {n} between?',
    'num.order100.hint.ten-digit':
      '{n} has {t, plural, one {# ten} other {# tens}}. Whole tens end in 0.',
    'num.order100.hint.chart-rows': 'One row down is 10 more, one row up is 10 less.',
    'num.order100.hint.chart-fields':
      'One square to the right is 1 more, one square to the left is 1 less.',
    'num.order100.hint.chart-same':
      '{kind, select, column {In a column, all numbers have the same ones.} other {In a row, almost all numbers have the same tens.}}',
    'num.order100.hint.tick': 'First find out how much one jump from tick to tick is worth.',
    'num.order100.hint.tick-count': 'From {a} to {b} there are {k} jumps. How much is one jump?',
    'num.order100.feedback.ten-not-changed':
      '{dir, select, up {You pass a whole ten. Then the tens digit goes up by 1 as well.} other {You go back past a whole ten. Then the tens digit goes down by 1 as well.}}',
    'num.order100.feedback.ten-and-one':
      '{kind, select, rows {Above and below a number is the number with 10 less or 10 more. One square beside it is only 1.} fields {To the left and right is the number with 1 less or 1 more. One row up or down is 10.} other {The row goes in tens: the tens change, the ones stay the same.}}',
    'num.order100.feedback.tick':
      'Here one jump is not 1 but {v}. First find out how much one jump is worth.',
    'num.order100.feedback.step-of-one':
      'The row goes {dir, select, up {forwards} other {backwards}} in steps of {k}, not in ones.',
    'num.order100.lesson.chart': 'Every row has ten numbers. One row down is 10 more: 34, 44, 54.',
    'num.order100.lesson.right':
      'One square to the right is 1 more: 34, 35, 36. Below 34 is 44, not 35.',

    'num.compare100.step.tens':
      '{a} has {ta, plural, one {# ten} other {# tens}}, {b} has {tb, plural, one {# ten} other {# tens}}. More tens means larger.',
    'num.compare100.step.same-tens':
      'Both numbers have {t, plural, one {# ten} other {# tens}}. Then the ones decide: {a} has {ua, plural, one {# one} other {# ones}}, {b} has {ub, plural, one {# one} other {# ones}}.',
    'num.compare100.step.digits':
      '{small} has only one digit and no tens. {big} has {t, plural, one {# ten} other {# tens}}.',
    'num.compare100.step.one-digit':
      '{d} has only one digit. It is smaller than any number with two digits.',
    'num.compare100.step.tens-decide': 'Among the numbers with two digits, the tens decide.',
    'num.compare100.hint.one-digit': 'Count the digits first. Which number has only one?',
    'num.compare100.hint.digits':
      'Count the digits first. A number with two digits has at least one ten.',
    'num.compare100.hint.same-tens': 'The tens are the same. Which number has more ones?',
    'num.compare100.hint.tens': 'How many tens do {a} and {b} have?',
    'num.compare100.feedback.same-digits':
      'The same digits, but in other places. {a} has {ta, plural, one {# ten} other {# tens}}, {b} has {tb, plural, one {# ten} other {# tens}}.',
    'num.compare100.feedback.first-digit':
      'Count the digits first. {big} has {t, plural, one {# ten} other {# tens}}, {small} has none.',
    'num.compare100.feedback.first-digit-many':
      'Count the digits first. A number with one digit is smaller than any number with two digits.',
    'num.compare100.feedback.ones-first':
      'The tens decide, not the ones: {big} has {tb, plural, one {# ten} other {# tens}}, {small} only {ts}.',
    'num.compare100.lesson.tens': 'Which number has more tens? 41 has 4 rods, 39 only 3.',
    'num.compare100.lesson.ones':
      'Even with 9 cubes, 39 is less than 40. So {rel}. The tens decide first.',
  },
  rm: {
    'num.order100.prompt.ten': 'Tge dieschina vischina manca? {chain}',
    'num.order100.prompt.ten.spoken':
      '{side, select, below {Tge dieschina entira vegn directamain avant {n}?} other {Tge dieschina entira vegn directamain suenter {n}?}}',
    'num.order100.prompt.chart':
      '{dir, select, up {Tge dumber stat sur {c}?} down {Tge dumber stat sut {c}?} left {Tge dumber stat a sanestra da {c}?} other {Tge dumber stat a dretga da {c}?}}',
    'num.order100.step.full-ten':
      'Suenter {n} è la dieschina plaina. Ina nova dieschina cumenza: {eq}',
    'num.order100.step.open-ten':
      'Avant {n} vegn in dumber cun {t, plural, one {# dieschina} other {# dieschinas}} e 9 unitads: {eq}',
    'num.order100.step.ten-digits':
      '{n} ha {t, plural, one {# dieschina} other {# dieschinas}} e {u, plural, one {# unitad} other {# unitads}}.',
    'num.order100.step.ten-chain': '{n} è tranter las dieschinas entiras {lo} e {hi}: {chain}',
    'num.order100.step.chart-rule':
      '{dir, select, up {Ina lingia ensi vul dir: 10 damain.} down {Ina lingia engiu vul dir: 10 dapli.} left {In champ a sanestra vul dir: 1 damain.} other {In champ a dretga vul dir: 1 dapli.}}',
    'num.order100.step.chart-result':
      '{eq}. {dir, select, up {Sur} down {Sut} left {A sanestra da} other {A dretga da}} {c} stat {x}.',
    'num.order100.step.tick-value': 'Da {a} fin {b} èn quai {k} sigls. In sigl è pia {v}.',
    'num.order100.step.tick-jumps':
      'Cumenza tar {label} e fa {jumps, plural, one {# sigl} other {# sigls}} da {v}: {stops}.',
    'num.order100.hint.full-ten':
      'Suenter {n} è la dieschina plaina. Co sa numna la proxima dieschina?',
    'num.order100.hint.open-ten': 'Avant {n} vegn in dumber cun 9 unitads.',
    'num.order100.hint.ten': 'Las dieschinas entiras èn 10, 20, 30 … Tranter tgeninas è {n}?',
    'num.order100.hint.ten-digit':
      '{n} ha {t, plural, one {# dieschina} other {# dieschinas}}. Las dieschinas entiras finan cun 0.',
    'num.order100.hint.chart-rows': 'Ina lingia engiu èn 10 dapli, ina lingia ensi 10 damain.',
    'num.order100.hint.chart-fields': 'In champ a dretga è 1 dapli, in champ a sanestra 1 damain.',
    'num.order100.hint.chart-same':
      '{kind, select, column {En ina colonna han tut ils dumbers las medemas unitads.} other {En ina lingia han quasi tut ils dumbers las medemas dieschinas.}}',
    'num.order100.hint.tick': 'Tschertga l’emprim quant ch’in sigl da stritg a stritg vala.',
    'num.order100.hint.tick-count': 'Da {a} fin {b} èn quai {k} sigls. Quant vala in sigl?',
    'num.order100.feedback.ten-not-changed':
      '{dir, select, up {Ti passas ina dieschina entira. Lura crescha era la cifra da las dieschinas per 1.} other {Ti turnas enavos sur ina dieschina entira. Lura daventa era la cifra da las dieschinas 1 pli pitschna.}}',
    'num.order100.feedback.ten-and-one':
      '{kind, select, rows {Sur e sut in dumber stat il dumber cun 10 damain u 10 dapli. In champ dasperas è mo 1.} fields {A sanestra ed a dretga stat il dumber cun 1 damain u 1 dapli. Ina lingia ensi u engiu èn 10.} other {La retscha va en pass da diesch: las dieschinas sa midan, las unitads restan las medemas.}}',
    'num.order100.feedback.tick':
      'Qua na vala in sigl betg 1, mabain {v}. Tschertga l’emprim quant ch’in sigl vala.',
    'num.order100.feedback.step-of-one':
      'La retscha va {dir, select, up {vinavant} other {enavos}} en pass da {k}, betg en pass da 1.',
    'num.order100.lesson.chart':
      'Mintga lingia ha diesch dumbers. Ina lingia engiu èn 10 dapli: 34, 44, 54.',
    'num.order100.lesson.right':
      'In champ a dretga è 1 dapli: 34, 35, 36. Sut 34 stat 44, betg 35.',

    'num.compare100.step.tens':
      '{a} ha {ta, plural, one {# dieschina} other {# dieschinas}}, {b} ha {tb, plural, one {# dieschina} other {# dieschinas}}. Dapli dieschinas vul dir pli grond.',
    'num.compare100.step.same-tens':
      'Omadus dumbers han {t, plural, one {# dieschina} other {# dieschinas}}. Lura decidan las unitads: {a} ha {ua, plural, one {# unitad} other {# unitads}}, {b} ha {ub, plural, one {# unitad} other {# unitads}}.',
    'num.compare100.step.digits':
      '{small} ha mo ina cifra e nagina dieschina. {big} ha {t, plural, one {# dieschina} other {# dieschinas}}.',
    'num.compare100.step.one-digit':
      '{d} ha mo ina cifra. El è pli pitschen che mintga dumber cun duas cifras.',
    'num.compare100.step.tens-decide': 'Tar ils dumbers cun duas cifras decidan las dieschinas.',
    'num.compare100.hint.one-digit': 'Dumbra l’emprim las cifras. Tge dumber ha mo ina?',
    'num.compare100.hint.digits':
      'Dumbra l’emprim las cifras. In dumber cun duas cifras ha almain ina dieschina.',
    'num.compare100.hint.same-tens': 'Las dieschinas èn las medemas. Tge dumber ha dapli unitads?',
    'num.compare100.hint.tens': 'Quantas dieschinas han {a} e {b}?',
    'num.compare100.feedback.same-digits':
      'Las medemas cifras, ma en autras posiziuns. {a} ha {ta, plural, one {# dieschina} other {# dieschinas}}, {b} ha {tb, plural, one {# dieschina} other {# dieschinas}}.',
    'num.compare100.feedback.first-digit':
      'Dumbra l’emprim las cifras. {big} ha {t, plural, one {# dieschina} other {# dieschinas}}, {small} nagina.',
    'num.compare100.feedback.first-digit-many':
      'Dumbra l’emprim las cifras. In dumber cun ina cifra è pli pitschen che mintga dumber cun duas cifras.',
    'num.compare100.feedback.ones-first':
      'Las dieschinas decidan, betg las unitads: {big} ha {tb, plural, one {# dieschina} other {# dieschinas}}, {small} mo {ts}.',
    'num.compare100.lesson.tens': 'Tge dumber ha dapli dieschinas? 41 ha 4 stangas, 39 mo 3.',
    'num.compare100.lesson.ones':
      'Era cun 9 cubets è 39 pli pitschen che 40. Pia vala {rel}. L’emprim decidan las dieschinas.',
  },
}
