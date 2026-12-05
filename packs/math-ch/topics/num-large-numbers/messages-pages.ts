/**
 * Messages of the lessons, the summary and the "Wozu?" cards of
 * num.large-numbers (theory.md sections 8, 9 and 11). Romansh is AI-written
 * and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

const S = 'num.large-numbers.summary'
const U = 'num.large-numbers.use'

/** French guillemets with narrow no-break spaces inside. */
const q = (s: string) => `«${NNBSP}${s}${NNBSP}»`

export const pageMessages: Messages = {
  'de-CH': {
    'num.place1e6.lesson.groups':
      'Schau dir {raw} an. Setze von rechts nach je drei Ziffern einen Apostroph: {n}. Die linke Gruppe ist {a}: {a} Tausend. Die rechte Gruppe ist {b}: dreissig. Jede Gruppe nach der ersten hat immer drei Ziffern, auch wenn sie mit einer Null beginnt.',
    'num.place1e6.lesson.heard':
      'Du hörst «{heard}». Zeichne zuerst zwei Gruppen mit je drei Feldern. In die Tausendergruppe kommt {a}, in die Einergruppe {b}, denn aus {g} wird {b}. Die Zahl ist {n}.',
    'num.place1e6.lesson.table':
      'In der Stellenwerttafel ist jede Stelle zehnmal so viel wert wie die Stelle rechts davon. In jeder Dreiergruppe gibt es Hunderter, Zehner und Einer; bei den Tausendern heissen sie Hunderttausender, Zehntausender und Tausender. Hier steht {n}.',
    'num.place1e6.lesson.million':
      '10 Hunderttausender sind 1 Million. Ebenso sind 1000 Tausender 1 Million: {eq}. Bündeln geht in jeder Stelle: 10 Hunderter sind 1 Tausender.',
    'num.order1e6.lesson.line':
      'Auf dem Zahlenstrahl von 0 bis 1 Million ist jeder Strich {tick}. {n} liegt etwas vor der Mitte.',
    'num.order1e6.lesson.zoom':
      'Zoome hinein: Von {min} bis {max} ist jeder Strich {tick}. {n} liegt {k} Striche nach {min}.',
    'num.order1e6.lesson.compare':
      'Beim Vergleichen zählst du zuerst die Ziffern: {a} hat fünf Ziffern, {b} hat sechs. Also gilt {rel}, obwohl 9 grösser ist als 1. Haben zwei Zahlen gleich viele Ziffern, vergleichst du von links, Ziffer für Ziffer.',
    'num.addsub.large.lesson.unit':
      '{a} sind {as} Hunderter, {b} sind {bs} Hunderter. Rechne wie im Zahlenraum bis 1000: {eq}. {rs} Hunderter sind {r}. Du rechnest mit kleinen Zahlen und behältst die Einheit.',
    'num.addsub.large.lesson.steps':
      'Oder rechne in Schritten. Bei {task} nimmst du zuerst die Tausender weg: {first}. Dann die Hunderter: {second}.',
    'num.place1e9.lesson.groups':
      'Nach den Tausendern kommen die Millionen, dann die Milliarden. Jede Gruppe hat wieder Hunderter, Zehner und Einer. In der Tafel steht {n}: 3 Milliarden, keine Millionen, 250 Tausend und keine Einer.',
    'num.place1e9.lesson.zeros':
      '1 Million = {mio}: zwei Dreiergruppen mit Nullen. 1 Milliarde = {mrd}: drei Dreiergruppen mit Nullen. In der Zeitung stehen oft die Abkürzungen Mio. und Mrd.: {amount} sind {v}.',
    'num.place1e9.lesson.billion':
      'Achtung: Das englische Wort «billion» heisst auf Deutsch Milliarde. Eine deutsche Billion ist 1000 Milliarden.',

    [`${S}.h-groups`]: 'Zahlen bis zur Million',
    [`${S}.groups`]:
      'Teile die Zahl von rechts in Dreiergruppen. Jede Gruppe nach der ersten hat drei Ziffern, auch mit Nullen vorne.',
    [`${S}.table`]: 'Die Tausendergruppe ist {a}, die Einergruppe {b}.',
    [`${S}.million`]: '10 Hunderttausender oder 1000 Tausender sind 1 Million: {eq}.',
    [`${S}.h-order`]: 'Ordnen und vergleichen',
    [`${S}.zoom`]: 'Hineingezoomt: Hier ist jeder Strich {tick}. Die Marke zeigt {n}.',
    [`${S}.compare`]:
      'Zähle zuerst die Ziffern: Mehr Ziffern heisst grösser. Bei gleich vielen Ziffern vergleichst du von links.',
    [`${S}.h-calc`]: 'Im Kopf rechnen',
    [`${S}.unit`]:
      'Rechne in einer Einheit: {a} sind {as} Hunderter, {b} sind {bs} Hunderter, und {eq}. Oder rechne in Schritten.',
    [`${S}.h-billion`]: 'Millionen und Milliarden',
    [`${S}.billion`]:
      'Nach den Millionen kommen die Milliarden: 1000 Millionen sind 1 Milliarde. Abgekürzt schreibt man Mio. und Mrd.: {amount} sind {v}.',
    [`${S}.word.group`]: 'Dreiergruppe',
    [`${S}.meaning.group`]:
      'Drei Ziffern, die zusammengehören. Zwischen den Gruppen steht ein Apostroph.',
    [`${S}.word.units`]: 'Million (Mio.), Milliarde (Mrd.)',
    [`${S}.meaning.units`]: '1 Million = {mio}, 1 Milliarde = {mrd}.',
    [`${S}.word.round`]: 'Nachbartausender',
    [`${S}.meaning.round`]:
      'Die vollen Tausender direkt vor und nach einer Zahl: {n} liegt zwischen {prev} und {next}.',
    [`${S}.word.false-friend`]: 'billion (englisch)',
    [`${S}.meaning.false-friend`]:
      'Heisst auf Deutsch Milliarde. Die deutsche Billion ist 1000 Milliarden.',

    [`${U}.car.who`]: 'Eine Familie, die ein Auto sucht',
    [`${U}.car.said`]:
      'Ein Occasionsauto kostet {price} Franken und ist {km} km gefahren. Ein anderes kostet {price2} Franken und ist {km2} km gefahren. Wer vergleichen will, muss grosse Zahlen sicher lesen.',
    [`${U}.service.who`]: 'Eine Automobil-Mechatronikerin EFZ',
    [`${U}.service.said`]:
      'Der nächste grosse Service ist bei {due} km fällig. Der Kilometerzähler zeigt {now} km. Sie rechnet {eq} und sagt der Kundin, wie viele Kilometer noch bleiben.',
    [`${U}.service.odometer`]: 'Kilometerstand',
    [`${U}.service.left`]: 'bis zum Service',
    [`${U}.meter.who`]: 'Ein Elektroinstallateur EFZ',
    [`${U}.meter.said`]:
      'Er ersetzt einen alten Stromzähler und schreibt den Stand auf, zum Beispiel {now} kWh. Ein Jahr vorher stand der Zähler auf {before} kWh. Mit {eq} weiss man, wie viele Kilowattstunden der Haushalt in einem Jahr gebraucht hat.',
    [`${U}.budget.who`]: 'Ein Kaufmann EFZ auf der Gemeindeverwaltung',
    [`${U}.budget.said`]:
      'Im Budget steht die Renovation des Schulhauses mit {amount} Franken. In die Tabelle gibt er die Zahl mit allen Ziffern ein: {v}. Eine Null zu wenig, und der Betrag wäre zehnmal zu klein.',
    [`${U}.budget.millions`]: 'Betrag in Millionen Franken',
    [`${U}.budget.francs`]: 'mit allen Ziffern',
    [`${U}.billion.who`]: 'Eine Journalistin',
    [`${U}.billion.said`]:
      'Sie übersetzt einen englischen Bericht. «3 billion» heisst auf Deutsch 3 Milliarden, also {v}. Wer «3 Billionen» schreibt, macht die Zahl 1000-mal zu gross.',
  },
  'fr-CH': {
    'num.place1e6.lesson.groups': `Regarde {raw}. Depuis la droite, laisse un espace tous les trois chiffres${NBSP}: {n}. La tranche de gauche est {a}${NBSP}: {a} mille. La tranche de droite est {b}${NBSP}: trente. Chaque tranche après la première a toujours trois chiffres, même si elle commence par un zéro.`,
    'num.place1e6.lesson.heard': `Tu entends ${q('{heard}')}. Dessine d’abord deux tranches de trois cases. Dans la tranche des milliers, tu écris {a}, dans celle des unités {b}, car {g} devient {b}. Le nombre est {n}.`,
    'num.place1e6.lesson.table': `Dans le tableau de numération, chaque position vaut dix fois plus que celle à sa droite. Chaque tranche a des centaines, des dizaines et des unités${NBSP}: chez les milliers, ce sont les centaines de mille, les dizaines de mille et les milliers. Ici, on lit {n}.`,
    'num.place1e6.lesson.million': `10 centaines de mille font 1 million. De même, 1000 milliers font 1 million${NBSP}: {eq}. On peut regrouper à chaque position${NBSP}: 10 centaines font 1 millier.`,
    'num.order1e6.lesson.line':
      'Sur la droite numérique de 0 à 1 million, chaque graduation vaut {tick}. {n} se trouve un peu avant le milieu.',
    'num.order1e6.lesson.zoom': `Zoome${NBSP}: de {min} à {max}, chaque graduation vaut {tick}. {n} se trouve {k} graduations après {min}.`,
    'num.order1e6.lesson.compare': `Pour comparer, compte d’abord les chiffres${NBSP}: {a} a cinq chiffres, {b} en a six. Donc {rel}, même si 9 est plus grand que 1. Si deux nombres ont autant de chiffres, compare depuis la gauche, chiffre par chiffre.`,
    'num.addsub.large.lesson.unit': `{a}, c’est {as} centaines, {b}, c’est {bs} centaines. Calcule comme jusqu’à 1000${NBSP}: {eq}. {rs} centaines, cela fait {r}. Tu calcules avec de petits nombres et tu gardes l’unité.`,
    'num.addsub.large.lesson.steps': `Ou calcule par étapes. Pour {task}, enlève d’abord les milliers${NBSP}: {first}. Puis les centaines${NBSP}: {second}.`,
    'num.place1e9.lesson.groups': `Après les milliers viennent les millions, puis les milliards. Chaque tranche a de nouveau des centaines, des dizaines et des unités. Dans le tableau, on lit {n}${NBSP}: 3 milliards, pas de millions, 250 mille et pas d’unités.`,
    'num.place1e9.lesson.zeros': `1 million = {mio}${NBSP}: deux tranches de zéros. 1 milliard = {mrd}${NBSP}: trois tranches de zéros. Dans le journal, on lit souvent des nombres comme ${q('{amount}')}${NBSP}: c’est {v}.`,
    'num.place1e9.lesson.billion': `Attention${NBSP}: le mot anglais ${q('billion')} se dit milliard en français. Le billion français vaut 1000 milliards.`,

    [`${S}.h-groups`]: 'Les nombres jusqu’au million',
    [`${S}.groups`]:
      'Partage le nombre en tranches de trois chiffres depuis la droite. Chaque tranche après la première a trois chiffres, même avec des zéros devant.',
    [`${S}.table`]: 'La tranche des milliers est {a}, celle des unités {b}.',
    [`${S}.million`]: `10 centaines de mille ou 1000 milliers font 1 million${NBSP}: {eq}.`,
    [`${S}.h-order`]: 'Ordonner et comparer',
    [`${S}.zoom`]: `Vue zoomée${NBSP}: ici, chaque graduation vaut {tick}. La marque montre {n}.`,
    [`${S}.compare`]: `Compte d’abord les chiffres${NBSP}: plus de chiffres, c’est plus grand. S’il y en a autant, compare depuis la gauche.`,
    [`${S}.h-calc`]: 'Calculer de tête',
    [`${S}.unit`]: `Calcule dans une unité${NBSP}: {a}, c’est {as} centaines, {b}, c’est {bs} centaines, et {eq}. Ou calcule par étapes.`,
    [`${S}.h-billion`]: 'Millions et milliards',
    [`${S}.billion`]: `Après les millions viennent les milliards${NBSP}: 1000 millions font 1 milliard. {amount}, c’est {v}.`,
    [`${S}.word.group`]: 'tranche de trois chiffres',
    [`${S}.meaning.group`]:
      'Trois chiffres qui vont ensemble. Entre les tranches, on laisse un espace.',
    [`${S}.word.units`]: 'million, milliard',
    [`${S}.meaning.units`]: '1 million = {mio}, 1 milliard = {mrd}.',
    [`${S}.word.round`]: 'milliers voisins',
    [`${S}.meaning.round`]: `Les milliers ronds juste avant et juste après un nombre${NBSP}: {n} est entre {prev} et {next}.`,
    [`${S}.word.false-friend`]: 'billion (anglais)',
    [`${S}.meaning.false-friend`]:
      'Se dit milliard en français. Le billion français vaut 1000 milliards.',

    [`${U}.car.who`]: 'Une famille qui cherche une voiture',
    [`${U}.car.said`]:
      'Une voiture d’occasion coûte {price} francs et a roulé {km} km. Une autre coûte {price2} francs et a roulé {km2} km. Pour comparer, il faut savoir lire les grands nombres.',
    [`${U}.service.who`]: 'Une mécatronicienne d’automobiles CFC',
    [`${U}.service.said`]:
      'Le prochain grand service est prévu à {due} km. Le compteur indique {now} km. Elle calcule {eq} et dit à la cliente combien de kilomètres il reste.',
    [`${U}.service.odometer`]: 'Kilométrage',
    [`${U}.service.left`]: 'jusqu’au service',
    [`${U}.meter.who`]: 'Un installateur-électricien CFC',
    [`${U}.meter.said`]:
      'Il remplace un ancien compteur électrique et note l’index, par exemple {now} kWh. Un an plus tôt, le compteur indiquait {before} kWh. Avec {eq}, on sait combien de kilowattheures le ménage a utilisés en un an.',
    [`${U}.budget.who`]: 'Un employé de commerce CFC à l’administration communale',
    [`${U}.budget.said`]: `Au budget, la rénovation de l’école figure avec {amount} de francs. Dans le tableau, il entre le nombre avec tous ses chiffres${NBSP}: {v}. Un zéro de moins, et le montant serait dix fois trop petit.`,
    [`${U}.budget.millions`]: 'Montant en millions de francs',
    [`${U}.budget.francs`]: 'avec tous les chiffres',
    [`${U}.billion.who`]: 'Une journaliste',
    [`${U}.billion.said`]: `Elle traduit un article anglais. ${q('3 billion')} se dit 3 milliards en français, donc {v}. Écrire ${q('3 billions')} rendrait le nombre 1000 fois trop grand.`,
  },
  'it-CH': {
    'num.place1e6.lesson.groups':
      'Guarda {raw}. Da destra, metti un apostrofo ogni tre cifre: {n}. Il gruppo a sinistra è {a}: {a} mila. Il gruppo a destra è {b}: trenta. Ogni gruppo dopo il primo ha sempre tre cifre, anche se comincia con uno zero.',
    'num.place1e6.lesson.heard':
      'Senti «{heard}». Disegna prima due gruppi di tre caselle. Nel gruppo delle migliaia va {a}, in quello delle unità {b}, perché {g} diventa {b}. Il numero è {n}.',
    'num.place1e6.lesson.table':
      'Nella tabella dei valori posizionali ogni posizione vale dieci volte quella alla sua destra. In ogni gruppo ci sono centinaia, decine e unità; nelle migliaia si chiamano centinaia di migliaia, decine di migliaia e migliaia. Qui c’è {n}.',
    'num.place1e6.lesson.million':
      '10 centinaia di migliaia fanno 1 milione. Allo stesso modo, 1000 migliaia fanno 1 milione: {eq}. Si può raggruppare in ogni posizione: 10 centinaia fanno 1 migliaio.',
    'num.order1e6.lesson.line':
      'Sulla retta dei numeri da 0 a 1 milione ogni tacca vale {tick}. {n} è un po’ prima della metà.',
    'num.order1e6.lesson.zoom':
      'Ingrandisci: da {min} a {max} ogni tacca vale {tick}. {n} è {k} tacche dopo {min}.',
    'num.order1e6.lesson.compare':
      'Per confrontare, conta prima le cifre: {a} ha cinque cifre, {b} ne ha sei. Quindi {rel}, anche se 9 è più grande di 1. Se due numeri hanno tante cifre quante, confronta da sinistra, cifra per cifra.',
    'num.addsub.large.lesson.unit':
      '{a} sono {as} centinaia, {b} sono {bs} centinaia. Calcola come fino a 1000: {eq}. {rs} centinaia fanno {r}. Calcoli con numeri piccoli e tieni l’unità.',
    'num.addsub.large.lesson.steps':
      'Oppure calcola a passi. Per {task} togli prima le migliaia: {first}. Poi le centinaia: {second}.',
    'num.place1e9.lesson.groups':
      'Dopo le migliaia vengono i milioni, poi i miliardi. Ogni gruppo ha di nuovo centinaia, decine e unità. Nella tabella c’è {n}: 3 miliardi, nessun milione, 250 mila e nessuna unità.',
    'num.place1e9.lesson.zeros':
      '1 milione = {mio}: due gruppi di zeri. 1 miliardo = {mrd}: tre gruppi di zeri. Nel giornale si leggono spesso numeri come «{amount}»: sono {v}.',
    'num.place1e9.lesson.billion':
      'Attenzione: la parola inglese «billion» in italiano si dice miliardo. Il bilione italiano vale 1000 miliardi.',

    [`${S}.h-groups`]: 'I numeri fino al milione',
    [`${S}.groups`]:
      'Dividi il numero in gruppi di tre cifre partendo da destra. Ogni gruppo dopo il primo ha tre cifre, anche con zeri davanti.',
    [`${S}.table`]: 'Il gruppo delle migliaia è {a}, quello delle unità {b}.',
    [`${S}.million`]: '10 centinaia di migliaia o 1000 migliaia fanno 1 milione: {eq}.',
    [`${S}.h-order`]: 'Ordinare e confrontare',
    [`${S}.zoom`]: 'Ingrandito: qui ogni tacca vale {tick}. Il segno mostra {n}.',
    [`${S}.compare`]:
      'Conta prima le cifre: più cifre vuol dire più grande. Se sono tante quante, confronta da sinistra.',
    [`${S}.h-calc`]: 'Calcolare a mente',
    [`${S}.unit`]:
      'Calcola in un’unità: {a} sono {as} centinaia, {b} sono {bs} centinaia, e {eq}. Oppure calcola a passi.',
    [`${S}.h-billion`]: 'Milioni e miliardi',
    [`${S}.billion`]:
      'Dopo i milioni vengono i miliardi: 1000 milioni fanno 1 miliardo. {amount} sono {v}.',
    [`${S}.word.group`]: 'gruppo di tre cifre',
    [`${S}.meaning.group`]: 'Tre cifre che stanno insieme. Tra i gruppi c’è un apostrofo.',
    [`${S}.word.units`]: 'milione, miliardo',
    [`${S}.meaning.units`]: '1 milione = {mio}, 1 miliardo = {mrd}.',
    [`${S}.word.round`]: 'migliaia vicine',
    [`${S}.meaning.round`]:
      'Le migliaia tonde subito prima e subito dopo un numero: {n} è tra {prev} e {next}.',
    [`${S}.word.false-friend`]: 'billion (inglese)',
    [`${S}.meaning.false-friend`]:
      'In italiano si dice miliardo. Il bilione italiano vale 1000 miliardi.',

    [`${U}.car.who`]: 'Una famiglia che cerca un’auto',
    [`${U}.car.said`]:
      'Un’auto d’occasione costa {price} franchi e ha percorso {km} km. Un’altra costa {price2} franchi e ha percorso {km2} km. Per confrontare bisogna saper leggere bene i numeri grandi.',
    [`${U}.service.who`]: 'Una meccatronica d’automobili AFC',
    [`${U}.service.said`]:
      'Il prossimo grande servizio è previsto a {due} km. Il contachilometri segna {now} km. Calcola {eq} e dice alla cliente quanti chilometri mancano.',
    [`${U}.service.odometer`]: 'Chilometraggio',
    [`${U}.service.left`]: 'fino al servizio',
    [`${U}.meter.who`]: 'Un installatore elettricista AFC',
    [`${U}.meter.said`]:
      'Sostituisce un vecchio contatore elettrico e annota la lettura, per esempio {now} kWh. Un anno prima il contatore segnava {before} kWh. Con {eq} si sa quanti chilowattora ha consumato l’economia domestica in un anno.',
    [`${U}.budget.who`]: 'Un impiegato di commercio AFC all’amministrazione comunale',
    [`${U}.budget.said`]:
      'Nel preventivo la ristrutturazione della scuola figura con {amount} di franchi. Nella tabella inserisce il numero con tutte le cifre: {v}. Uno zero in meno, e l’importo sarebbe dieci volte troppo piccolo.',
    [`${U}.budget.millions`]: 'Importo in milioni di franchi',
    [`${U}.budget.francs`]: 'con tutte le cifre',
    [`${U}.billion.who`]: 'Una giornalista',
    [`${U}.billion.said`]:
      'Traduce un articolo inglese. «3 billion» in italiano sono 3 miliardi, cioè {v}. Chi scrive «3 bilioni» rende il numero 1000 volte troppo grande.',
  },
  en: {
    'num.place1e6.lesson.groups':
      'Look at {raw}. From the right, leave a space after every three digits: {n}. The left group is {a}: {a} thousand. The right group is {b}: thirty. Every group after the first always has three digits, even if it starts with a zero.',
    'num.place1e6.lesson.heard':
      'You hear “{heard}”. First draw two groups of three boxes. The thousands group gets {a}, the ones group {b}, because {g} becomes {b}. The number is {n}.',
    'num.place1e6.lesson.table':
      'In the place-value table, each place is worth ten times the place to its right. Every group has hundreds, tens and ones; in the thousands they are hundred thousands, ten thousands and thousands. Here it shows {n}.',
    'num.place1e6.lesson.million':
      '10 hundred thousands make 1 million. In the same way, 1000 thousands make 1 million: {eq}. You can bundle in every place: 10 hundreds make 1 thousand.',
    'num.order1e6.lesson.line':
      'On the number line from 0 to 1 million, each tick is {tick}. {n} lies a little before the middle.',
    'num.order1e6.lesson.zoom':
      'Zoom in: from {min} to {max}, each tick is {tick}. {n} lies {k} ticks after {min}.',
    'num.order1e6.lesson.compare':
      'To compare, count the digits first: {a} has five digits, {b} has six. So {rel}, even though 9 is greater than 1. If two numbers have as many digits, compare from the left, digit by digit.',
    'num.addsub.large.lesson.unit':
      '{a} is {as} hundreds, {b} is {bs} hundreds. Work it out as up to 1000: {eq}. {rs} hundreds are {r}. You calculate with small numbers and keep the unit.',
    'num.addsub.large.lesson.steps':
      'Or work in steps. For {task}, take away the thousands first: {first}. Then the hundreds: {second}.',
    'num.place1e9.lesson.groups':
      'After the thousands come the millions, then the billions. Each group again has hundreds, tens and ones. The table shows {n}: 3 billion, no millions, 250 thousand and no ones.',
    'num.place1e9.lesson.zeros':
      '1 million = {mio}: two groups of zeros. 1 billion = {mrd}: three groups of zeros. Newspapers often write numbers like “{amount}”: that is {v}.',
    'num.place1e9.lesson.billion':
      'Careful: the English “billion” is “Milliarde” in German, “milliard” in French and “miliardo” in Italian. A German “Billion” is 1000 times more.',

    [`${S}.h-groups`]: 'Numbers up to a million',
    [`${S}.groups`]:
      'Split the number into groups of three from the right. Every group after the first has three digits, even with zeros in front.',
    [`${S}.table`]: 'The thousands group is {a}, the ones group {b}.',
    [`${S}.million`]: '10 hundred thousands or 1000 thousands make 1 million: {eq}.',
    [`${S}.h-order`]: 'Ordering and comparing',
    [`${S}.zoom`]: 'Zoomed in: here each tick is {tick}. The mark shows {n}.',
    [`${S}.compare`]:
      'Count the digits first: more digits means larger. With as many digits, compare from the left.',
    [`${S}.h-calc`]: 'Mental calculation',
    [`${S}.unit`]:
      'Work in a unit: {a} is {as} hundreds, {b} is {bs} hundreds, and {eq}. Or work in steps.',
    [`${S}.h-billion`]: 'Millions and billions',
    [`${S}.billion`]:
      'After the millions come the billions: 1000 millions make 1 billion. {amount} is {v}.',
    [`${S}.word.group`]: 'group of three',
    [`${S}.meaning.group`]: 'Three digits that belong together. A space goes between the groups.',
    [`${S}.word.units`]: 'million, billion',
    [`${S}.meaning.units`]: '1 million = {mio}, 1 billion = {mrd}.',
    [`${S}.word.round`]: 'neighbouring thousands',
    [`${S}.meaning.round`]:
      'The full thousands just before and just after a number: {n} lies between {prev} and {next}.',
    [`${S}.word.false-friend`]: 'Billion (German)',
    [`${S}.meaning.false-friend`]:
      'A false friend: the German Billion is 1000 billion. The English billion is Milliarde in German.',

    [`${U}.car.who`]: 'A family looking for a car',
    [`${U}.car.said`]:
      'A used car costs {price} francs and has driven {km} km. Another costs {price2} francs and has driven {km2} km. To compare them, you need to read large numbers safely.',
    [`${U}.service.who`]: 'A car mechatronics technician (EFZ)',
    [`${U}.service.said`]:
      'The next big service is due at {due} km. The odometer shows {now} km. She works out {eq} and tells the customer how many kilometres are left.',
    [`${U}.service.odometer`]: 'Odometer reading',
    [`${U}.service.left`]: 'until the service',
    [`${U}.meter.who`]: 'An electrician (EFZ)',
    [`${U}.meter.said`]:
      'He replaces an old electricity meter and writes down the reading, for example {now} kWh. A year earlier the meter showed {before} kWh. With {eq} you know how many kilowatt hours the household used in a year.',
    [`${U}.budget.who`]: 'A commercial employee (EFZ) at the town administration',
    [`${U}.budget.said`]:
      'The budget lists the school renovation at {amount} francs. In the spreadsheet he enters the number with all its digits: {v}. One zero too few, and the amount would be ten times too small.',
    [`${U}.budget.millions`]: 'Amount in millions of francs',
    [`${U}.budget.francs`]: 'with all its digits',
    [`${U}.billion.who`]: 'A journalist',
    [`${U}.billion.said`]:
      'She translates an English report into German. “3 billion” becomes “3 Milliarden”, that is {v}. Writing “3 Billionen” would make the number 1000 times too large.',
  },
  rm: {
    'num.place1e6.lesson.groups':
      'Guarda {raw}. Metta da dretga suenter mintga trais cifras in apostrof: {n}. La gruppa a sanestra è {a}: {a} milli. La gruppa a dretga è {b}: trenta. Mintga gruppa suenter l’emprima ha adina trais cifras, er sch’ella cumenza cun ina nulla.',
    'num.place1e6.lesson.heard':
      'Ti auds «{heard}». Dissegna l’emprim duas gruppas cun trais feglias. En la gruppa dals millers vegn {a}, en la gruppa da las unitads {b}, perquai che {g} daventa {b}. Il dumber è {n}.',
    'num.place1e6.lesson.table':
      'En la tabella da posiziuns vala mintga posiziun diesch giadas dapli che la posiziun a sia dretga. En mintga gruppa datti tschientaners, dieschers ed unitads; tar ils millers sa numnan els tschientmillers, dieschmillers e millers. Qua stat {n}.',
    'num.place1e6.lesson.million':
      '10 tschientmillers èn 1 milliun. Atgnamain èn er 1000 millers 1 milliun: {eq}. Fasschar pos ti en mintga posiziun: 10 tschientaners èn 1 miller.',
    'num.order1e6.lesson.line':
      'Sin la lingia da numers da 0 fin 1 milliun è mintga stritg {tick}. {n} è in pau avant il mez.',
    'num.order1e6.lesson.zoom':
      'Zooma: Da {min} fin {max} è mintga stritg {tick}. {n} è {k} stritgs suenter {min}.',
    'num.order1e6.lesson.compare':
      'Per cumparegliar dumbras ti l’emprim las cifras: {a} ha tschintg cifras, {b} ha sis. Pia {rel}, schebain che 9 è pli grond che 1. Han dus dumbers tantas cifras sco tantas, cumpareglias ti da sanestra, cifra per cifra.',
    'num.addsub.large.lesson.unit':
      '{a} èn {as} tschientaners, {b} èn {bs} tschientaners. Quinta sco fin 1000: {eq}. {rs} tschientaners èn {r}. Ti quintas cun pitschens dumbers e tegnas l’unitad.',
    'num.addsub.large.lesson.steps':
      'U quinta pass per pass. Tar {task} prendas ti l’emprim davent ils millers: {first}. Lura ils tschientaners: {second}.',
    'num.place1e9.lesson.groups':
      'Suenter ils millers vegnan ils milliuns, lura las milliardas. Mintga gruppa ha puspè tschientaners, dieschers ed unitads. En la tabella stat {n}: 3 milliardas, nagins milliuns, 250 milli e naginas unitads.',
    'num.place1e9.lesson.zeros':
      '1 milliun = {mio}: duas gruppas cun nullas. 1 milliarda = {mrd}: trais gruppas cun nullas. En la gasetta legias ti savens dumbers sco «{amount}»: quai èn {v}.',
    'num.place1e9.lesson.billion':
      'Attenziun: Il pled englais «billion» è per rumantsch ina milliarda. Ina billiun rumantscha è 1000 milliardas.',

    [`${S}.h-groups`]: 'Dumbers fin al milliun',
    [`${S}.groups`]:
      'Parta il dumber da dretga en gruppas da trais cifras. Mintga gruppa suenter l’emprima ha trais cifras, er cun nullas davant.',
    [`${S}.table`]: 'La gruppa dals millers è {a}, la gruppa da las unitads {b}.',
    [`${S}.million`]: '10 tschientmillers u 1000 millers èn 1 milliun: {eq}.',
    [`${S}.h-order`]: 'Ordinar e cumparegliar',
    [`${S}.zoom`]: 'Zoomà: Qua è mintga stritg {tick}. La marca mussa {n}.',
    [`${S}.compare`]:
      'Dumbra l’emprim las cifras: Dapli cifras munta pli grond. Cun tantas cifras sco tantas cumpareglias ti da sanestra.',
    [`${S}.h-calc`]: 'Quintar a chau',
    [`${S}.unit`]:
      'Quinta en ina unitad: {a} èn {as} tschientaners, {b} èn {bs} tschientaners, e {eq}. U quinta pass per pass.',
    [`${S}.h-billion`]: 'Milliuns e milliardas',
    [`${S}.billion`]:
      'Suenter ils milliuns vegnan las milliardas: 1000 milliuns èn 1 milliarda. {amount} èn {v}.',
    [`${S}.word.group`]: 'gruppa da trais cifras',
    [`${S}.meaning.group`]:
      'Trais cifras che tutgan ensemen. Tranter las gruppas stat in apostrof.',
    [`${S}.word.units`]: 'milliun, milliarda',
    [`${S}.meaning.units`]: '1 milliun = {mio}, 1 milliarda = {mrd}.',
    [`${S}.word.round`]: 'millers vischins',
    [`${S}.meaning.round`]:
      'Ils millers radunds directamain avant e suenter in dumber: {n} è tranter {prev} e {next}.',
    [`${S}.word.false-friend`]: 'billion (englais)',
    [`${S}.meaning.false-friend`]:
      'Per rumantsch ina milliarda. Ina billiun rumantscha è 1000 milliardas.',

    [`${U}.car.who`]: 'Ina famiglia che tschertga in auto',
    [`${U}.car.said`]:
      'In auto d’occasiun custa {price} francs ed è ì {km} km. In auter custa {price2} francs ed è ì {km2} km. Per cumparegliar ston ins savair leger segir gronds dumbers.',
    [`${U}.service.who`]: 'Ina mecatronicra d’autos EFZ',
    [`${U}.service.said`]:
      'Il proxim grond servetsch è previs tar {due} km. Il dumbrakilometers mussa {now} km. Ella quinta {eq} e di a la clienta, quants kilometers che restan anc.',
    [`${U}.service.odometer`]: 'Stadi dal dumbrakilometers',
    [`${U}.service.left`]: 'fin al servetsch',
    [`${U}.meter.who`]: 'In installatur electric EFZ',
    [`${U}.meter.said`]:
      'El remplazza in vegl dumbrader d’electricitad e nota il stadi, per exempel {now} kWh. In onn pli baud mussava il dumbrader {before} kWh. Cun {eq} sa ins, quants kilowattura che l’economia da chasa ha duvrà en in onn.',
    [`${U}.budget.who`]: 'In commerziant EFZ sin l’administraziun communala',
    [`${U}.budget.said`]:
      'En il preventiv stat la renovaziun da la chasa da scola cun {amount} francs. En la tabella endatescha el il dumber cun tut las cifras: {v}. Ina nulla memia pauc, e la summa fiss diesch giadas memia pitschna.',
    [`${U}.budget.millions`]: 'Summa en milliuns francs',
    [`${U}.budget.francs`]: 'cun tut las cifras',
    [`${U}.billion.who`]: 'Ina schurnalista',
    [`${U}.billion.said`]:
      'Ella translatescha in artitgel englais. «3 billion» èn per rumantsch 3 milliardas, pia {v}. Tgi che scriva «3 billiuns» fa il dumber 1000 giadas memia grond.',
  },
}
