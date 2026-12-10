/** Messages of dec.mul.basic. Romansh is AI-written and unreviewed (gate G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const mulMessages: Messages = {
  'de-CH': {
    'dec.mul.prompt.point': 'Es gilt {whole}. Wo steht der Punkt? Wähle das Ergebnis von {expr}.',
    'dec.mul.prompt.size': 'Ist {expr} mehr oder weniger als {a}? Überlege, ohne genau zu rechnen.',
    'dec.mul.option':
      '{size, select, more {mehr als {a}} less {weniger als {a}} other {genau {a}}}',
    'dec.mul.step.square':
      'Das Quadrat ist 1 Ganzes aus 100 kleinen Quadraten. Nimm {a} der einen Seite und {b} der anderen: Das Rechteck hat {eq} kleine Quadrate, {k} von 100.',
    'dec.mul.step.tenths': 'Zehntel mal Zehntel gibt Hundertstel: {amount} sind {x}.',
    'dec.mul.step.whole': 'Rechne ohne Punkt: {eq}.',
    'dec.mul.step.places':
      'Zähle die Dezimalstellen der Faktoren: {count}. Das Produkt hat {s, plural, one {# Dezimalstelle} other {# Dezimalstellen}}: {shown}.',
    'dec.mul.step.fits': 'Das passt zum Überschlag {rough}.',
    'dec.mul.step.compare-one':
      '{b} ist {rel, select, less {kleiner} other {grösser}} als 1, und {a} mal 1 ist {a}.',
    'dec.mul.step.size':
      'Mal eine Zahl {rel, select, less {kleiner als 1 gibt weniger} other {grösser als 1 gibt mehr}}: {expr} ist {rel, select, less {weniger} other {mehr}} als {a}.',
    'dec.mul.step.exact': 'Genau gerechnet: {eq}.',
    'dec.mul.hint.square':
      'Denk an ein Quadrat aus 10 mal 10 kleinen Quadraten: Zehntel mal Zehntel gibt Hundertstel.',
    'dec.mul.hint.places':
      'Das Produkt hat so viele Dezimalstellen wie beide Faktoren zusammen. Zähle sie, bevor du eine 0 am Ende streichst.',
    'dec.mul.hint.whole': 'Rechne zuerst ohne Punkt, wie mit ganzen Zahlen.',
    'dec.mul.hint.estimate': 'Überschlage: Wie gross ist das Produkt ungefähr?',
    'dec.mul.hint.one': 'Vergleiche {b} mit 1.',
    'dec.mul.hint.size':
      'Mal eine Zahl kleiner als 1 gibt weniger, mal eine Zahl grösser als 1 gibt mehr.',
    'dec.mul.feedback.places-as-addition':
      'Beim Multiplizieren zählst du die Dezimalstellen beider Faktoren zusammen: {count}. Zehntel mal Zehntel gibt Hundertstel.',
    'dec.mul.feedback.separate-parts':
      'Du hast nur Ganze mal Ganze und Dezimalstellen mal Dezimalstellen gerechnet. Im Rechteck hat {expr} aber vier Teile. Überschlage: {est}.',
    'dec.mul.feedback.trailing-zero-dropped':
      'Zähle zuerst die Dezimalstellen, streiche erst dann die 0 am Ende: {shown}.',
    'dec.mul.feedback.makes-bigger':
      'Mal macht nicht immer grösser. {b} ist kleiner als 1, also ist das Produkt kleiner als {a}.',
  },
  'fr-CH': {
    'dec.mul.prompt.point': `On sait que {whole}. Où va la virgule${NNBSP}? Choisis le résultat de {expr}.`,
    'dec.mul.prompt.size': `Le résultat de {expr} est-il plus grand ou plus petit que {a}${NNBSP}? Réfléchis sans calculer exactement.`,
    'dec.mul.option':
      '{size, select, more {plus grand que {a}} less {plus petit que {a}} other {égal à {a}}}',
    'dec.mul.step.square': `Le carré vaut 1 et contient 100 petits carrés. Prends {a} d’un côté et {b} de l’autre${NBSP}: le rectangle contient {eq} petits carrés, {k} sur 100.`,
    'dec.mul.step.tenths': `Dixièmes fois dixièmes donnent des centièmes${NBSP}: {amount}, c’est {x}.`,
    'dec.mul.step.whole': `Calcule sans la virgule${NBSP}: {eq}.`,
    'dec.mul.step.places': `Compte les chiffres après la virgule des facteurs${NBSP}: {count}. Le produit a {s, plural, one {# chiffre} other {# chiffres}} après la virgule${NBSP}: {shown}.`,
    'dec.mul.step.fits': 'Cela correspond à l’estimation {rough}.',
    'dec.mul.step.compare-one':
      '{b} est {rel, select, less {plus petit} other {plus grand}} que 1, et {a} fois 1 égale {a}.',
    'dec.mul.step.size': `Fois un nombre {rel, select, less {plus petit que 1 donne moins} other {plus grand que 1 donne plus}}${NBSP}: {expr} est {rel, select, less {plus petit} other {plus grand}} que {a}.`,
    'dec.mul.step.exact': `Calcul exact${NBSP}: {eq}.`,
    'dec.mul.hint.square': `Pense à un carré de 10 sur 10 petits carrés${NBSP}: dixièmes fois dixièmes donnent des centièmes.`,
    'dec.mul.hint.places':
      'Le produit a autant de chiffres après la virgule que les deux facteurs ensemble. Compte-les avant de barrer un 0 à la fin.',
    'dec.mul.hint.whole': 'Calcule d’abord sans la virgule, comme avec des nombres entiers.',
    'dec.mul.hint.estimate': `Estime${NBSP}: environ combien vaut le produit${NNBSP}?`,
    'dec.mul.hint.one': 'Compare {b} avec 1.',
    'dec.mul.hint.size':
      'Fois un nombre plus petit que 1 donne moins, fois un nombre plus grand que 1 donne plus.',
    'dec.mul.feedback.places-as-addition': `En multipliant, tu additionnes les chiffres après la virgule des deux facteurs${NBSP}: {count}. Dixièmes fois dixièmes donnent des centièmes.`,
    'dec.mul.feedback.separate-parts': `Tu as seulement calculé entiers fois entiers et décimales fois décimales. Dans le rectangle, {expr} a pourtant quatre parties. Estime${NBSP}: {est}.`,
    'dec.mul.feedback.trailing-zero-dropped': `Compte d’abord les chiffres après la virgule, puis barre le 0 à la fin${NBSP}: {shown}.`,
    'dec.mul.feedback.makes-bigger':
      'Multiplier n’agrandit pas toujours. {b} est plus petit que 1, donc le produit est plus petit que {a}.',
  },
  'it-CH': {
    'dec.mul.prompt.point':
      'Sappiamo che {whole}. Dove va la virgola? Scegli il risultato di {expr}.',
    'dec.mul.prompt.size':
      'Il risultato di {expr} è maggiore o minore di {a}? Rifletti senza calcolare esattamente.',
    'dec.mul.option':
      '{size, select, more {maggiore di {a}} less {minore di {a}} other {uguale a {a}}}',
    'dec.mul.step.square':
      'Il quadrato vale 1 ed è fatto di 100 quadratini. Prendi {a} di un lato e {b} dell’altro: il rettangolo contiene {eq} quadratini, {k} su 100.',
    'dec.mul.step.tenths': 'Decimi per decimi danno centesimi: {amount} sono {x}.',
    'dec.mul.step.whole': 'Calcola senza la virgola: {eq}.',
    'dec.mul.step.places':
      'Conta le cifre decimali dei fattori: {count}. Il prodotto ha {s, plural, one {# cifra decimale} other {# cifre decimali}}: {shown}.',
    'dec.mul.step.fits': 'Corrisponde alla stima {rough}.',
    'dec.mul.step.compare-one':
      '{b} è {rel, select, less {minore} other {maggiore}} di 1, e {a} per 1 fa {a}.',
    'dec.mul.step.size':
      'Per un numero {rel, select, less {minore di 1 dà meno} other {maggiore di 1 dà di più}}: {expr} è {rel, select, less {minore} other {maggiore}} di {a}.',
    'dec.mul.step.exact': 'Calcolo esatto: {eq}.',
    'dec.mul.hint.square':
      'Pensa a un quadrato di 10 per 10 quadratini: decimi per decimi danno centesimi.',
    'dec.mul.hint.places':
      'Il prodotto ha tante cifre decimali quante i due fattori insieme. Contale prima di cancellare uno 0 alla fine.',
    'dec.mul.hint.whole': 'Calcola prima senza la virgola, come con i numeri interi.',
    'dec.mul.hint.estimate': 'Fai una stima: quanto vale circa il prodotto?',
    'dec.mul.hint.one': 'Confronta {b} con 1.',
    'dec.mul.hint.size':
      'Per un numero minore di 1 dà meno, per un numero maggiore di 1 dà di più.',
    'dec.mul.feedback.places-as-addition':
      'Moltiplicando sommi le cifre decimali dei due fattori: {count}. Decimi per decimi danno centesimi.',
    'dec.mul.feedback.separate-parts':
      'Hai calcolato solo interi per interi e decimali per decimali. Nel rettangolo, però, {expr} ha quattro parti. Fai una stima: {est}.',
    'dec.mul.feedback.trailing-zero-dropped':
      'Conta prima le cifre decimali, poi cancella lo 0 alla fine: {shown}.',
    'dec.mul.feedback.makes-bigger':
      'Moltiplicare non rende sempre più grande. {b} è minore di 1, quindi il prodotto è minore di {a}.',
  },
  en: {
    'dec.mul.prompt.point':
      'You know that {whole}. Where does the point go? Choose the result of {expr}.',
    'dec.mul.prompt.size':
      'Is {expr} more or less than {a}? Think it through without working it out exactly.',
    'dec.mul.option':
      '{size, select, more {more than {a}} less {less than {a}} other {exactly {a}}}',
    'dec.mul.step.square':
      'The square is 1 whole made of 100 small squares. Take {a} of one side and {b} of the other: the rectangle holds {eq} small squares, {k} of 100.',
    'dec.mul.step.tenths': 'Tenths times tenths give hundredths: {amount} is {x}.',
    'dec.mul.step.whole': 'Multiply without the point: {eq}.',
    'dec.mul.step.places':
      'Count the decimal places of the factors: {count}. The product has {s, plural, one {# decimal place} other {# decimal places}}: {shown}.',
    'dec.mul.step.fits': 'That fits the estimate {rough}.',
    'dec.mul.step.compare-one':
      '{b} is {rel, select, less {less} other {more}} than 1, and {a} times 1 is {a}.',
    'dec.mul.step.size':
      'Times a number {rel, select, less {less than 1 gives less} other {more than 1 gives more}}: {expr} is {rel, select, less {less} other {more}} than {a}.',
    'dec.mul.step.exact': 'Worked out exactly: {eq}.',
    'dec.mul.hint.square':
      'Think of a square of 10 by 10 small squares: tenths times tenths give hundredths.',
    'dec.mul.hint.places':
      'The product has as many decimal places as both factors together. Count them before you drop a 0 at the end.',
    'dec.mul.hint.whole': 'Multiply without the point first, as with whole numbers.',
    'dec.mul.hint.estimate': 'Estimate: about how big is the product?',
    'dec.mul.hint.one': 'Compare {b} with 1.',
    'dec.mul.hint.size':
      'Times a number less than 1 gives less, times a number more than 1 gives more.',
    'dec.mul.feedback.places-as-addition':
      'When you multiply, you add up the decimal places of both factors: {count}. Tenths times tenths give hundredths.',
    'dec.mul.feedback.separate-parts':
      'You only multiplied wholes by wholes and decimals by decimals. In the rectangle, {expr} has four parts. Estimate: {est}.',
    'dec.mul.feedback.trailing-zero-dropped':
      'Count the decimal places first, then drop the 0 at the end: {shown}.',
    'dec.mul.feedback.makes-bigger':
      'Multiplying does not always make bigger. {b} is less than 1, so the product is less than {a}.',
  },
  rm: {
    'dec.mul.prompt.point':
      'Ti sas che {whole}. Nua stat il punct? Tscherna il resultat da {expr}.',
    'dec.mul.prompt.size':
      'È {expr} dapli u pli pauc che {a}? Ponderescha senza quintar exactamain.',
    'dec.mul.option':
      '{size, select, more {dapli che {a}} less {pli pauc che {a}} other {exactamain {a}}}',
    'dec.mul.step.square':
      'Il quadrat è 1 entir fatg da 100 pitschens quadrats. Prenda {a} d’ina vart e {b} da l’autra: il rectangul ha {eq} pitschens quadrats, {k} da 100.',
    'dec.mul.step.tenths': 'Dieschavels giadas dieschavels dat tschientavels: {amount} èn {x}.',
    'dec.mul.step.whole': 'Quinta senza punct: {eq}.',
    'dec.mul.step.places':
      'Dumbra las plazzas decimalas dals facturs: {count}. Il product ha {s, plural, one {# plazza decimala} other {# plazzas decimalas}}: {shown}.',
    'dec.mul.step.fits': 'Quai correspunda a la stima {rough}.',
    'dec.mul.step.compare-one':
      '{b} è {rel, select, less {pli pitschen} other {pli grond}} che 1, e {a} giadas 1 è {a}.',
    'dec.mul.step.size':
      'Giadas in dumber {rel, select, less {pli pitschen che 1 dat pli pauc} other {pli grond che 1 dat dapli}}: {expr} è {rel, select, less {pli pauc} other {dapli}} che {a}.',
    'dec.mul.step.exact': 'Quintà exactamain: {eq}.',
    'dec.mul.hint.square':
      'Pensa ad in quadrat da 10 giadas 10 pitschens quadrats: dieschavels giadas dieschavels dat tschientavels.',
    'dec.mul.hint.places':
      'Il product ha uschè bleras plazzas decimalas sco omadus facturs ensemen. Dumbra ellas avant che stritgar in 0 a la fin.',
    'dec.mul.hint.whole': 'Quinta l’emprim senza punct, sco cun dumbers entirs.',
    'dec.mul.hint.estimate': 'Stima: quant grond è il product var?',
    'dec.mul.hint.one': 'Cumpareglia {b} cun 1.',
    'dec.mul.hint.size':
      'Giadas in dumber pli pitschen che 1 dat pli pauc, giadas in dumber pli grond che 1 dat dapli.',
    'dec.mul.feedback.places-as-addition':
      'Cun multiplitgar dumbras ti ensemen las plazzas decimalas dad omadus facturs: {count}. Dieschavels giadas dieschavels dat tschientavels.',
    'dec.mul.feedback.separate-parts':
      'Ti has mo quintà entirs giadas entirs e decimalas giadas decimalas. En il rectangul ha {expr} dentant quatter parts. Stima: {est}.',
    'dec.mul.feedback.trailing-zero-dropped':
      'Dumbra l’emprim las plazzas decimalas e stritga pir lura il 0 a la fin: {shown}.',
    'dec.mul.feedback.makes-bigger':
      'Multiplitgar na fa betg adina pli grond. {b} è pli pitschen che 1, pia è il product pli pitschen che {a}.',
  },
}
