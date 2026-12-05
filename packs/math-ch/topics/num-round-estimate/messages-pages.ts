/**
 * Messages of the lessons, the summary and the "Wozu?" cards of
 * num.round-estimate (theory.md sections 8, 9 and 11). Romansh is
 * AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

const S = 'num.round-estimate.summary'
const U = 'num.round-estimate.use'

export const pageMessages: Messages = {
  'de-CH': {
    'num.round.lesson.line':
      '{n} liegt zwischen {low} und {high}. In der Mitte liegt {mid}. {n} liegt nach der Mitte, also näher bei {high}. Auf Hunderter gerundet: {approx}.',
    'num.round.lesson.middle':
      'Und genau in der Mitte? {n} ist von {low} und von {high} gleich weit weg. Für diesen Fall gilt die Regel: Die Mitte rundet man auf. {approx}.',
    'num.round.lesson.digit':
      'Runde auf Hunderter. Suche zuerst die Rundungsstelle: die Hunderterziffer {d}. Schau dann nur die Ziffer rechts davon an: {next}. Bei 0, 1, 2, 3 oder 4 rundet man ab, bei 5, 6, 7, 8 oder 9 auf. Danach stehen nur noch Nullen: {approx}.',
    'num.round.lesson.once':
      'Runde nur einmal, immer von der Zahl aus, die dasteht. {n} auf Hunderter: Rechts von der 3 steht eine 4, also {right}. Wer zuerst auf Zehner rundet ({tens}) und dann noch einmal auf Hunderter, kommt falsch auf {wrong}.',
    'num.round.large.lesson.groups':
      'Runde {n} auf Zehntausender. In der Stellenwerttafel siehst du die Zehntausenderziffer {d}. Rechts davon steht {next}, also rundet man auf. Alle Stellen danach werden 0: {approx}.',
    'num.round.large.lesson.check':
      'Am Zahlenstrahl: {n} liegt zwischen {low} und {high}, nach der Mitte {mid}. Zähle zur Kontrolle die Stellen: Das Resultat hat wieder sechs Stellen.',
    'num.estimate.lesson.check':
      'Bevor du genau rechnest, frag dich: Etwa wie viel gibt das? {approx}. Bekommst du beim genauen Rechnen {wrong}, stimmt etwas nicht: Rechne noch einmal. Richtig ist {exact}, und das liegt nahe beim Überschlag.',
    'num.estimate.lesson.zeros':
      'Bei Produkten rundest du jeden Faktor auf seine vorderste Stelle. Dann rechnest du mit dem Einmaleins und hängst die Nullen an: {approx}, denn {fact}, und dazu kommen zwei Nullen.',
    'dec.round.lesson.line':
      '{n} liegt zwischen {low} und {high}. In der Mitte liegt {mid}. {n} liegt nach der Mitte, also näher bei {high}. Auf Zehntel gerundet: {approx}.',
    'dec.round.lesson.zero':
      'Runde {n} auf Zehntel. Rechts von der 9 steht eine 6, also rundet man auf. 10 Zehntel sind 1 Ganzes, deshalb {approx}. Die 0 am Schluss bleibt stehen: Sie zeigt, dass auf Zehntel gerundet ist.',
    'dec.round.lesson.money':
      'Beim Einkaufen rundest du die Preise auf ganze Franken: {approx}. Der Einkauf kostet etwa 15 Franken, die 20-Franken-Note reicht also.',

    [`${S}.h-round`]: 'Runden',
    [`${S}.round`]:
      'Suche die Rundungsstelle. Die Ziffer rechts davon entscheidet: Bei 0 bis 4 rundet man ab, bei 5 bis 9 auf, auch genau in der Mitte. Nach der Rundungsstelle stehen nur noch Nullen.',
    [`${S}.line`]: '{n} liegt näher bei {high} als bei {low}: Man rundet auf.',
    [`${S}.once`]: 'Runde nur einmal, immer von der Zahl aus, die dasteht: {right}, nicht {wrong}.',
    [`${S}.h-large`]: 'Grosse Zahlen runden',
    [`${S}.large`]:
      'Gleich wie bei kleinen Zahlen. Lies in Dreiergruppen und zähle die Stellen: {approx} (auf Zehntausender). Das Resultat hat gleich viele Stellen wie die Zahl.',
    [`${S}.h-estimate`]: 'Überschlagen',
    [`${S}.estimate`]:
      'Runde die Zahlen so, dass du im Kopf rechnen kannst. Der Überschlag zeigt, ob ein genaues Resultat stimmen kann.',
    [`${S}.zeros`]:
      'Bei Produkten jeden Faktor auf die vorderste Stelle runden und die Nullen zählen: {mul}. Beim Teilen eine passende Zahl wählen, die sich leicht teilen lässt: {div}.',
    [`${S}.h-dec`]: 'Dezimalzahlen runden',
    [`${S}.dec`]:
      'Gleich wie bei ganzen Zahlen: Die Ziffer rechts von der Rundungsstelle entscheidet. Eine 0 am Schluss bleibt stehen, sie zeigt die Rundungsstelle.',
    [`${S}.money`]:
      'Bargeld wird auf 5 Rappen gerundet: Aus {a} Franken wird {b} Franken, aus {c} Franken wird {d} Franken.',
    [`${S}.word.round`]: 'aufrunden, abrunden',
    [`${S}.meaning.round`]:
      'Eine Zahl durch eine runde Zahl in ihrer Nähe ersetzen. Aufrunden geht zur grösseren Nachbarzahl, abrunden zur kleineren.',
    [`${S}.word.place`]: 'Rundungsstelle',
    [`${S}.meaning.place`]:
      'Die Stelle, auf die man rundet, zum Beispiel die Hunderter. Die Ziffer rechts davon entscheidet.',
    [`${S}.word.approx`]: '≈ (ungefähr gleich)',
    [`${S}.meaning.approx`]: 'Zeigt, dass gerundet wurde: {approx}.',
    [`${S}.word.estimate`]: 'Überschlag',
    [`${S}.meaning.estimate`]:
      'Eine Rechnung mit runden Zahlen. Sie zeigt, wie gross das genaue Resultat etwa ist.',
    [`${S}.word.fitting`]: 'passende Zahl',
    [`${S}.meaning.fitting`]:
      'Eine Zahl in der Nähe, mit der man leicht rechnen kann, zum Beispiel beim Teilen eine Zahl aus der Einmaleinsreihe.',

    [`${U}.shopping.who`]: 'Beim Einkaufen',
    [`${U}.shopping.said`]:
      'Brot für {p1} Franken, Käse für {p2} Franken und Früchte für {p3} Franken: Reicht die 20-Franken-Note? Auf ganze Franken gerundet: {approx}. Ja, sie reicht.',
    [`${U}.mountain.who`]: 'Auf einer Wanderung',
    [`${U}.mountain.said`]:
      'Der Säntis ist 2502 m hoch. Wer davon erzählt, sagt oft «etwa 2500 m». Auf Hunderter gerundet: {approx}. Runde Zahlen kann man sich gut merken.',
    [`${U}.cash.who`]: 'Detailhandelsfachfrau EFZ',
    [`${U}.cash.said`]:
      'Eine Kundin bezahlt {a} Franken bar. Weil es keine 1- und 2-Rappen-Münzen mehr gibt, wird der Betrag auf 5 Rappen gerundet: Sie bezahlt {b} Franken. Bei {c} Franken wären es {d} Franken.',
    [`${U}.kitchen.who`]: 'Koch EFZ',
    [`${U}.kitchen.said`]:
      'Ein Koch plant Teigwaren für ein Lager mit 48 Personen, 120 g pro Portion. Bevor er bestellt, überschlägt er: {approx} g, also etwa 6 kg.',
    [`${U}.kitchen.people`]: 'Personen',
    [`${U}.kitchen.exact`]: 'Teigwaren genau',
    [`${U}.kitchen.about`]: 'Gerundet, in kg',
  },
  'fr-CH': {
    'num.round.lesson.line': `{n} se trouve entre {low} et {high}. Au milieu, il y a {mid}. {n} est après le milieu, donc plus près de {high}. Arrondi à la centaine${NBSP}: {approx}.`,
    'num.round.lesson.middle': `Et pile au milieu${NNBSP}? {n} est aussi loin de {low} que de {high}. Pour ce cas, la règle dit${NBSP}: le milieu s’arrondit vers le haut. {approx}.`,
    'num.round.lesson.digit': `Arrondis à la centaine. Cherche d’abord le rang d’arrondi${NBSP}: le chiffre des centaines, {d}. Regarde ensuite seulement le chiffre à sa droite${NBSP}: {next}. Avec 0, 1, 2, 3 ou 4, on arrondit vers le bas, avec 5, 6, 7, 8 ou 9 vers le haut. Ensuite, il n’y a plus que des zéros${NBSP}: {approx}.`,
    'num.round.lesson.once': `N’arrondis qu’une fois, toujours à partir du nombre écrit. {n} à la centaine${NBSP}: à droite du 3, il y a un 4, donc {right}. Si l’on arrondit d’abord à la dizaine ({tens}) puis encore à la centaine, on arrive à tort à {wrong}.`,
    'num.round.large.lesson.groups': `Arrondis {n} à la dizaine de mille. Dans le tableau de numération, tu vois le chiffre des dizaines de mille${NBSP}: {d}. À sa droite, il y a {next}, donc on arrondit vers le haut. Tous les rangs suivants deviennent 0${NBSP}: {approx}.`,
    'num.round.large.lesson.check': `Sur la droite numérique${NBSP}: {n} se trouve entre {low} et {high}, après le milieu {mid}. Pour vérifier, compte les chiffres${NBSP}: le résultat a de nouveau six chiffres.`,
    'num.estimate.lesson.check': `Avant de calculer exactement, demande-toi${NBSP}: environ combien${NNBSP}? {approx}. Si ton calcul donne {wrong}, quelque chose ne va pas${NBSP}: recalcule. Le bon résultat est {exact}, et il est proche de l’estimation.`,
    'num.estimate.lesson.zeros': `Pour un produit, arrondis chaque facteur à son rang le plus élevé. Calcule ensuite avec le livret et ajoute les zéros${NBSP}: {approx}, car {fact}, plus deux zéros.`,
    'dec.round.lesson.line': `{n} se trouve entre {low} et {high}. Au milieu, il y a {mid}. {n} est après le milieu, donc plus près de {high}. Arrondi au dixième${NBSP}: {approx}.`,
    'dec.round.lesson.zero': `Arrondis {n} au dixième. À droite du 9, il y a un 6, donc on arrondit vers le haut. 10 dixièmes font 1 unité, donc {approx}. Le 0 à la fin reste${NBSP}: il montre qu’on a arrondi au dixième.`,
    'dec.round.lesson.money': `En faisant les courses, arrondis les prix au franc${NBSP}: {approx}. Les achats coûtent environ 15 francs, le billet de 20 francs suffit donc.`,

    [`${S}.h-round`]: 'Arrondir',
    [`${S}.round`]: `Cherche le rang d’arrondi. Le chiffre à sa droite décide${NBSP}: avec 0 à 4, on arrondit vers le bas, avec 5 à 9 vers le haut, même pile au milieu. Après le rang d’arrondi, il n’y a plus que des zéros.`,
    [`${S}.line`]: `{n} est plus près de {high} que de {low}${NBSP}: on arrondit vers le haut.`,
    [`${S}.once`]: `N’arrondis qu’une fois, toujours à partir du nombre écrit${NBSP}: {right}, et non {wrong}.`,
    [`${S}.h-large`]: 'Arrondir de grands nombres',
    [`${S}.large`]: `Comme pour les petits nombres. Lis par groupes de trois chiffres et compte les chiffres${NBSP}: {approx} (à la dizaine de mille). Le résultat a autant de chiffres que le nombre.`,
    [`${S}.h-estimate`]: 'Estimer un résultat',
    [`${S}.estimate`]:
      'Arrondis les nombres pour pouvoir calculer de tête. L’estimation montre si un résultat exact peut être juste.',
    [`${S}.zeros`]: `Pour un produit, arrondis chaque facteur à son rang le plus élevé et compte les zéros${NBSP}: {mul}. Pour une division, choisis un nombre adapté, facile à diviser${NBSP}: {div}.`,
    [`${S}.h-dec`]: 'Arrondir des nombres décimaux',
    [`${S}.dec`]: `Comme pour les nombres entiers${NBSP}: le chiffre à droite du rang d’arrondi décide. Un 0 à la fin reste${NBSP}: il montre le rang d’arrondi.`,
    [`${S}.money`]: `Les paiements en espèces sont arrondis à 5 centimes${NBSP}: {a} francs deviennent {b} francs, {c} francs deviennent {d} francs.`,
    [`${S}.word.round`]: 'arrondir vers le haut, vers le bas',
    [`${S}.meaning.round`]:
      'Remplacer un nombre par un nombre rond proche. Vers le haut, on va au voisin plus grand, vers le bas au voisin plus petit.',
    [`${S}.word.place`]: 'rang d’arrondi',
    [`${S}.meaning.place`]:
      'Le rang auquel on arrondit, par exemple les centaines. Le chiffre à sa droite décide.',
    [`${S}.word.approx`]: '≈ (environ égal)',
    [`${S}.meaning.approx`]: `Montre qu’on a arrondi${NBSP}: {approx}.`,
    [`${S}.word.estimate`]: 'estimation',
    [`${S}.meaning.estimate`]:
      'Un calcul avec des nombres ronds. Il montre à peu près la taille du résultat exact.',
    [`${S}.word.fitting`]: 'nombre adapté',
    [`${S}.meaning.fitting`]:
      'Un nombre proche avec lequel on calcule facilement, par exemple un nombre du livret pour diviser.',

    [`${U}.shopping.who`]: 'En faisant les courses',
    [`${U}.shopping.said`]: `Du pain à {p1} francs, du fromage à {p2} francs et des fruits à {p3} francs${NBSP}: le billet de 20 francs suffit-il${NNBSP}? Arrondi au franc${NBSP}: {approx}. Oui, il suffit.`,
    [`${U}.mountain.who`]: 'En randonnée',
    [`${U}.mountain.said`]: `Le Säntis mesure 2502 m. Quand on en parle, on dit souvent «${NNBSP}environ 2500 m${NNBSP}». Arrondi à la centaine${NBSP}: {approx}. Les nombres ronds se retiennent facilement.`,
    [`${U}.cash.who`]: 'Gestionnaire du commerce de détail CFC',
    [`${U}.cash.said`]: `Une cliente paie {a} francs en espèces. Comme il n’y a plus de pièces de 1 et de 2 centimes, le montant est arrondi à 5 centimes${NBSP}: elle paie {b} francs. Pour {c} francs, ce serait {d} francs.`,
    [`${U}.kitchen.who`]: 'Cuisinier CFC',
    [`${U}.kitchen.said`]: `Un cuisinier prévoit des pâtes pour un camp de 48 personnes, 120 g par portion. Avant de commander, il estime${NBSP}: {approx} g, donc environ 6 kg.`,
    [`${U}.kitchen.people`]: 'Personnes',
    [`${U}.kitchen.exact`]: 'Pâtes, exactement',
    [`${U}.kitchen.about`]: 'Arrondi, en kg',
  },
  'it-CH': {
    'num.round.lesson.line':
      '{n} si trova tra {low} e {high}. A metà c’è {mid}. {n} viene dopo la metà, quindi è più vicino a {high}. Arrotondato alle centinaia: {approx}.',
    'num.round.lesson.middle':
      'E proprio a metà? {n} è lontano da {low} quanto da {high}. Per questo caso vale la regola: la metà si arrotonda per eccesso. {approx}.',
    'num.round.lesson.digit':
      'Arrotonda alle centinaia. Cerca prima la posizione di arrotondamento: la cifra delle centinaia, {d}. Poi guarda solo la cifra alla sua destra: {next}. Con 0, 1, 2, 3 o 4 si arrotonda per difetto, con 5, 6, 7, 8 o 9 per eccesso. Dopo restano solo zeri: {approx}.',
    'num.round.lesson.once':
      'Arrotonda una volta sola, sempre partendo dal numero scritto. {n} alle centinaia: a destra del 3 c’è un 4, quindi {right}. Chi arrotonda prima alle decine ({tens}) e poi ancora alle centinaia arriva per sbaglio a {wrong}.',
    'num.round.large.lesson.groups':
      'Arrotonda {n} alle decine di migliaia. Nella tabella posizionale vedi la cifra delle decine di migliaia: {d}. Alla sua destra c’è {next}, quindi si arrotonda per eccesso. Tutte le posizioni dopo diventano 0: {approx}.',
    'num.round.large.lesson.check':
      'Sulla retta dei numeri: {n} si trova tra {low} e {high}, dopo la metà {mid}. Per controllare, conta le cifre: il risultato ha di nuovo sei cifre.',
    'num.estimate.lesson.check':
      'Prima di calcolare esattamente, chiediti: circa quanto fa? {approx}. Se il tuo calcolo dà {wrong}, qualcosa non va: ricalcola. Il risultato giusto è {exact}, ed è vicino alla stima.',
    'num.estimate.lesson.zeros':
      'In un prodotto arrotonda ogni fattore alla sua posizione più alta. Poi calcola con la tabellina e aggiungi gli zeri: {approx}, perché {fact}, più due zeri.',
    'dec.round.lesson.line':
      '{n} si trova tra {low} e {high}. A metà c’è {mid}. {n} viene dopo la metà, quindi è più vicino a {high}. Arrotondato ai decimi: {approx}.',
    'dec.round.lesson.zero':
      'Arrotonda {n} ai decimi. A destra del 9 c’è un 6, quindi si arrotonda per eccesso. 10 decimi fanno 1 unità, perciò {approx}. Lo 0 alla fine resta: mostra che si è arrotondato ai decimi.',
    'dec.round.lesson.money':
      'Facendo la spesa, arrotonda i prezzi al franco: {approx}. La spesa costa circa 15 franchi, quindi la banconota da 20 franchi basta.',

    [`${S}.h-round`]: 'Arrotondare',
    [`${S}.round`]:
      'Cerca la posizione di arrotondamento. Decide la cifra alla sua destra: da 0 a 4 si arrotonda per difetto, da 5 a 9 per eccesso, anche proprio a metà. Dopo la posizione di arrotondamento restano solo zeri.',
    [`${S}.line`]: '{n} è più vicino a {high} che a {low}: si arrotonda per eccesso.',
    [`${S}.once`]:
      'Arrotonda una volta sola, sempre partendo dal numero scritto: {right}, non {wrong}.',
    [`${S}.h-large`]: 'Arrotondare grandi numeri',
    [`${S}.large`]:
      'Come per i numeri piccoli. Leggi a gruppi di tre cifre e conta le cifre: {approx} (alle decine di migliaia). Il risultato ha tante cifre quante il numero.',
    [`${S}.h-estimate`]: 'Stimare il risultato',
    [`${S}.estimate`]:
      'Arrotonda i numeri in modo da poter calcolare a mente. La stima mostra se un risultato esatto può essere giusto.',
    [`${S}.zeros`]:
      'In un prodotto arrotonda ogni fattore alla posizione più alta e conta gli zeri: {mul}. In una divisione scegli un numero adatto, facile da dividere: {div}.',
    [`${S}.h-dec`]: 'Arrotondare numeri decimali',
    [`${S}.dec`]:
      'Come per i numeri interi: decide la cifra a destra della posizione di arrotondamento. Uno 0 alla fine resta: mostra la posizione di arrotondamento.',
    [`${S}.money`]:
      'I pagamenti in contanti si arrotondano a 5 centesimi: {a} franchi diventano {b} franchi, {c} franchi diventano {d} franchi.',
    [`${S}.word.round`]: 'arrotondare per eccesso, per difetto',
    [`${S}.meaning.round`]:
      'Sostituire un numero con un numero tondo vicino. Per eccesso si va al vicino più grande, per difetto al vicino più piccolo.',
    [`${S}.word.place`]: 'posizione di arrotondamento',
    [`${S}.meaning.place`]:
      'La posizione a cui si arrotonda, per esempio le centinaia. Decide la cifra alla sua destra.',
    [`${S}.word.approx`]: '≈ (circa uguale)',
    [`${S}.meaning.approx`]: 'Mostra che si è arrotondato: {approx}.',
    [`${S}.word.estimate`]: 'stima',
    [`${S}.meaning.estimate`]:
      'Un calcolo con numeri tondi. Mostra più o meno quanto è grande il risultato esatto.',
    [`${S}.word.fitting`]: 'numero adatto',
    [`${S}.meaning.fitting`]:
      'Un numero vicino con cui si calcola facilmente, per esempio un numero della tabellina per dividere.',

    [`${U}.shopping.who`]: 'Facendo la spesa',
    [`${U}.shopping.said`]:
      'Pane a {p1} franchi, formaggio a {p2} franchi e frutta a {p3} franchi: basta la banconota da 20 franchi? Arrotondato al franco: {approx}. Sì, basta.',
    [`${U}.mountain.who`]: 'Durante un’escursione',
    [`${U}.mountain.said`]:
      'Il Säntis è alto 2502 m. Quando se ne parla, si dice spesso «circa 2500 m». Arrotondato alle centinaia: {approx}. I numeri tondi si ricordano facilmente.',
    [`${U}.cash.who`]: 'Impiegata del commercio al dettaglio AFC',
    [`${U}.cash.said`]:
      'Una cliente paga {a} franchi in contanti. Siccome non ci sono più monete da 1 e da 2 centesimi, l’importo si arrotonda a 5 centesimi: paga {b} franchi. Con {c} franchi sarebbero {d} franchi.',
    [`${U}.kitchen.who`]: 'Cuoco AFC',
    [`${U}.kitchen.said`]:
      'Un cuoco prepara la pasta per un campo con 48 persone, 120 g a porzione. Prima di ordinare fa una stima: {approx} g, quindi circa 6 kg.',
    [`${U}.kitchen.people`]: 'Persone',
    [`${U}.kitchen.exact`]: 'Pasta esatta',
    [`${U}.kitchen.about`]: 'Arrotondata, in kg',
  },
  en: {
    'num.round.lesson.line':
      '{n} lies between {low} and {high}. Halfway is {mid}. {n} is past the middle, so it is nearer to {high}. Rounded to the nearest hundred: {approx}.',
    'num.round.lesson.middle':
      'And exactly in the middle? {n} is as far from {low} as from {high}. For this case the rule is: the middle rounds up. {approx}.',
    'num.round.lesson.digit':
      'Round to the nearest hundred. First find the rounding place: the hundreds digit, {d}. Then look only at the digit to its right: {next}. With 0, 1, 2, 3 or 4 you round down, with 5, 6, 7, 8 or 9 you round up. After that, only zeros follow: {approx}.',
    'num.round.lesson.once':
      'Round only once, always from the number that is written. {n} to the nearest hundred: right of the 3 is a 4, so {right}. Rounding to tens first ({tens}) and then again to hundreds wrongly gives {wrong}.',
    'num.round.large.lesson.groups':
      'Round {n} to the nearest ten thousand. In the place value table you see the ten thousands digit: {d}. To its right is {next}, so you round up. All places after it become 0: {approx}.',
    'num.round.large.lesson.check':
      'On the number line: {n} lies between {low} and {high}, past the middle {mid}. To check, count the digits: the result has six digits again.',
    'num.estimate.lesson.check':
      'Before you work it out exactly, ask: about how much? {approx}. If your calculation gives {wrong}, something is wrong: work it out again. The right result is {exact}, close to the estimate.',
    'num.estimate.lesson.zeros':
      'For a product, round each factor to its leading place. Then use the times table and add the zeros: {approx}, because {fact}, plus two zeros.',
    'dec.round.lesson.line':
      '{n} lies between {low} and {high}. Halfway is {mid}. {n} is past the middle, so it is nearer to {high}. Rounded to the nearest tenth: {approx}.',
    'dec.round.lesson.zero':
      'Round {n} to the nearest tenth. Right of the 9 is a 6, so you round up. 10 tenths make 1 whole, so {approx}. The 0 at the end stays: it shows that you rounded to tenths.',
    'dec.round.lesson.money':
      'When shopping, round the prices to whole francs: {approx}. The shopping costs about 15 francs, so the 20-franc note is enough.',

    [`${S}.h-round`]: 'Rounding',
    [`${S}.round`]:
      'Find the rounding place. The digit to its right decides: 0 to 4 rounds down, 5 to 9 rounds up, even exactly in the middle. After the rounding place, only zeros follow.',
    [`${S}.line`]: '{n} is nearer to {high} than to {low}: round up.',
    [`${S}.once`]: 'Round only once, always from the number that is written: {right}, not {wrong}.',
    [`${S}.h-large`]: 'Rounding large numbers',
    [`${S}.large`]:
      'Just as with small numbers. Read in groups of three and count the digits: {approx} (to the nearest ten thousand). The result has as many digits as the number.',
    [`${S}.h-estimate`]: 'Estimating',
    [`${S}.estimate`]:
      'Round the numbers so that you can work it out in your head. The estimate shows whether an exact result can be right.',
    [`${S}.zeros`]:
      'For a product, round each factor to its leading place and count the zeros: {mul}. For a division, choose a fitting number that is easy to divide: {div}.',
    [`${S}.h-dec`]: 'Rounding decimals',
    [`${S}.dec`]:
      'Just as with whole numbers: the digit right of the rounding place decides. A 0 at the end stays: it shows the rounding place.',
    [`${S}.money`]:
      'Cash payments are rounded to 5 centimes: {a} francs become {b} francs, {c} francs become {d} francs.',
    [`${S}.word.round`]: 'round up, round down',
    [`${S}.meaning.round`]:
      'Replace a number with a round number close to it. Rounding up goes to the larger neighbour, rounding down to the smaller one.',
    [`${S}.word.place`]: 'rounding place',
    [`${S}.meaning.place`]:
      'The place you round to, for example the hundreds. The digit to its right decides.',
    [`${S}.word.approx`]: '≈ (approximately equal)',
    [`${S}.meaning.approx`]: 'Shows that a number was rounded: {approx}.',
    [`${S}.word.estimate`]: 'estimate',
    [`${S}.meaning.estimate`]:
      'A calculation with round numbers. It shows roughly how large the exact result is.',
    [`${S}.word.fitting`]: 'fitting number',
    [`${S}.meaning.fitting`]:
      'A number close by that is easy to work with, for example a times-table number when dividing.',

    [`${U}.shopping.who`]: 'Shopping',
    [`${U}.shopping.said`]:
      'Bread for {p1} francs, cheese for {p2} francs and fruit for {p3} francs: is the 20-franc note enough? Rounded to whole francs: {approx}. Yes, it is enough.',
    [`${U}.mountain.who`]: 'On a hike',
    [`${U}.mountain.said`]:
      'The Säntis is 2502 m high. When people talk about it, they often say “about 2500 m”. Rounded to the nearest hundred: {approx}. Round numbers are easy to remember.',
    [`${U}.cash.who`]: 'Retail specialist (EFZ)',
    [`${U}.cash.said`]:
      'A customer pays {a} francs in cash. There are no 1- and 2-centime coins any more, so the amount is rounded to 5 centimes: she pays {b} francs. For {c} francs it would be {d} francs.',
    [`${U}.kitchen.who`]: 'Cook (EFZ)',
    [`${U}.kitchen.said`]:
      'A cook plans pasta for a camp with 48 people, 120 g per portion. Before ordering, he estimates: {approx} g, so about 6 kg.',
    [`${U}.kitchen.people`]: 'People',
    [`${U}.kitchen.exact`]: 'Pasta, exact',
    [`${U}.kitchen.about`]: 'Rounded, in kg',
  },
  rm: {
    'num.round.lesson.line':
      '{n} è tranter {low} e {high}. En il mez è {mid}. {n} è suenter il mez, pia pli datiers da {high}. Arrundà a tschientaners: {approx}.',
    'num.round.lesson.middle':
      'Ed exact en il mez? {n} è tuttina lunsch davent da {low} sco da {high}. Per quest cas vala la regla: il mez vegn arrundà ensi. {approx}.',
    'num.round.lesson.digit':
      'Arrunda a tschientaners. Tschertga l’emprim la posiziun d’arrundar: la cifra dals tschientaners, {d}. Guarda lura mo la cifra a dretga: {next}. Cun 0, 1, 2, 3 u 4 arrunda ins engiu, cun 5, 6, 7, 8 u 9 ensi. Suenter stattan mo pli nullas: {approx}.',
    'num.round.lesson.once':
      'Arrunda mo ina giada, adina a partir dal dumber scrit. {n} a tschientaners: a dretga dal 3 stat in 4, pia {right}. Tgi che arrunda l’emprim a dieschers ({tens}) e lura anc ina giada a tschientaners, arriva a fauss a {wrong}.',
    'num.round.large.lesson.groups':
      'Arrunda {n} a dieschmillers. En la tabella da posiziuns vesas ti la cifra dals dieschmillers: {d}. A dretga stat {next}, pia arrunda ins ensi. Tut las posiziuns suenter daventan 0: {approx}.',
    'num.round.large.lesson.check':
      'Sin la lingia da dumbers: {n} è tranter {low} e {high}, suenter il mez {mid}. Per controllar, dumbra las cifras: il resultat ha puspè sis cifras.',
    'num.estimate.lesson.check':
      'Avant che quintar exact, dumonda tai: circa quant fa quai? {approx}. Sche tes quint dat {wrong}, na va insatge betg: quinta anc ina giada. Il resultat endretg è {exact}, e quel è datiers da la stima.',
    'num.estimate.lesson.zeros':
      'Tar in product arrundas ti mintga factur a sia posiziun la pli auta. Lura quintas ti cun la tabellina ed agiunschas las nullas: {approx}, perquai che {fact}, plus duas nullas.',
    'dec.round.lesson.line':
      '{n} è tranter {low} e {high}. En il mez è {mid}. {n} è suenter il mez, pia pli datiers da {high}. Arrundà a dieschavels: {approx}.',
    'dec.round.lesson.zero':
      'Arrunda {n} a dieschavels. A dretga dal 9 stat in 6, pia arrunda ins ensi. 10 dieschavels fan 1 entir, perquai {approx}. La 0 a la fin resta: ella mussa ch’ins ha arrundà a dieschavels.',
    'dec.round.lesson.money':
      'Cun far cumpras arrundas ti ils pretschs a francs entirs: {approx}. La cumpra custa circa 15 francs, la bancnota da 20 francs basta pia.',

    [`${S}.h-round`]: 'Arrundar',
    [`${S}.round`]:
      'Tschertga la posiziun d’arrundar. La cifra a dretga decida: cun 0 fin 4 arrunda ins engiu, cun 5 fin 9 ensi, era exact en il mez. Suenter la posiziun d’arrundar stattan mo pli nullas.',
    [`${S}.line`]: '{n} è pli datiers da {high} che da {low}: ins arrunda ensi.',
    [`${S}.once`]: 'Arrunda mo ina giada, adina a partir dal dumber scrit: {right}, betg {wrong}.',
    [`${S}.h-large`]: 'Arrundar gronds dumbers',
    [`${S}.large`]:
      'Sco tar pitschens dumbers. Legia en gruppas da trais e dumbra las cifras: {approx} (a dieschmillers). Il resultat ha tantas cifras sco il dumber.',
    [`${S}.h-estimate`]: 'Stimar il resultat',
    [`${S}.estimate`]:
      'Arrunda ils dumbers uschia che ti pos quintar en il chau. La stima mussa, sch’in resultat exact po esser endretg.',
    [`${S}.zeros`]:
      'Tar in product arrunda mintga factur a la posiziun la pli auta e dumbra las nullas: {mul}. Tar ina divisiun tscherna in dumber adattà che sa lascha divider facilmain: {div}.',
    [`${S}.h-dec`]: 'Arrundar dumbers decimals',
    [`${S}.dec`]:
      'Sco tar dumbers entirs: la cifra a dretga da la posiziun d’arrundar decida. Ina 0 a la fin resta: ella mussa la posiziun d’arrundar.',
    [`${S}.money`]:
      'Pajaments en daners blut vegnan arrundads a 5 raps: {a} francs daventan {b} francs, {c} francs daventan {d} francs.',
    [`${S}.word.round`]: 'arrundar ensi, arrundar engiu',
    [`${S}.meaning.round`]:
      'Remplazzar in dumber cun in dumber rotund en la vischinanza. Ensi va al vischin pli grond, engiu al vischin pli pitschen.',
    [`${S}.word.place`]: 'posiziun d’arrundar',
    [`${S}.meaning.place`]:
      'La posiziun a la quala ins arrunda, per exempel ils tschientaners. La cifra a dretga decida.',
    [`${S}.word.approx`]: '≈ (circa egual)',
    [`${S}.meaning.approx`]: 'Mussa ch’ins ha arrundà: {approx}.',
    [`${S}.word.estimate`]: 'stima',
    [`${S}.meaning.estimate`]:
      'In quint cun dumbers rotunds. El mussa circa quant grond ch’il resultat exact è.',
    [`${S}.word.fitting`]: 'dumber adattà',
    [`${S}.meaning.fitting`]:
      'In dumber en la vischinanza, cun il qual ins po quintar facilmain, per exempel in dumber da la tabellina per divider.',

    [`${U}.shopping.who`]: 'Cun far cumpras',
    [`${U}.shopping.said`]:
      'Paun per {p1} francs, chaschiel per {p2} francs e fritgs per {p3} francs: basta la bancnota da 20 francs? Arrundà a francs entirs: {approx}. Gea, ella basta.',
    [`${U}.mountain.who`]: 'Sin ina viandada',
    [`${U}.mountain.said`]:
      'Il Säntis è 2502 m aut. Sch’ins discurra dad el, di ins savens «circa 2500 m». Arrundà a tschientaners: {approx}. Dumbers rotunds po ins sa memorisar bain.',
    [`${U}.cash.who`]: 'Specialista da commerzi en detagl EFZ',
    [`${U}.cash.said`]:
      'Ina clienta paja {a} francs en daners blut. Perquai ch’i na dat betg pli munaidas da 1 e 2 raps, vegn la summa arrundada a 5 raps: ella paja {b} francs. Cun {c} francs fissan quai {d} francs.',
    [`${U}.kitchen.who`]: 'Cuschinier EFZ',
    [`${U}.kitchen.said`]:
      'In cuschinier planisescha pasta per in campament cun 48 persunas, 120 g per portiun. Avant che empustar, fa el ina stima: {approx} g, pia circa 6 kg.',
    [`${U}.kitchen.people`]: 'Persunas',
    [`${U}.kitchen.exact`]: 'Pasta exacta',
    [`${U}.kitchen.about`]: 'Arrundà, en kg',
  },
}
