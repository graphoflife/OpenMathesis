/**
 * Lessons, summary and use cards of pow.basics (the lesson of pow.eval.shorthand
 * is in messages.ts). Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messagesPages: Messages = {
  'de-CH': {
    'pow.eval.lesson.owner':
      'Die Hochzahl gehört zu dem, was direkt vor ihr steht. In {neg} gehört sie nur zur 3: zuerst {sq}, dann das Minus davor. Soll das Minus mitgerechnet werden, braucht es eine Klammer: {bracket}.',
    'pow.eval.lesson.signs':
      'Ist die Zahl in der Klammer negativ, wechselt das Vorzeichen bei jedem neuen Faktor: {list}. Auf dem Zahlenstrahl springen die Werte von einer Seite der 0 auf die andere. Gerade Hochzahl: positiv. Ungerade Hochzahl: negativ.',
    'pow.ten.lesson.zeros':
      'Eine Zehnerpotenz ist ein Produkt aus lauter Faktoren 10: {f}. Jeder Faktor 10 gibt eine Null mehr. Also ist {p} eine 1 mit {n} Nullen: {x}.',
    'pow.ten.lesson.table':
      'Bei einer Dezimalzahl hilft die Stellenwerttafel. Mal {p} rückt jede Ziffer um {n} Stellen nach links. Der Punkt bleibt, wo er ist, und leere Stellen bis zu den Einern werden zu Nullen: {eq}, nicht {wrong}.',
    'pow.sci.lesson.short':
      '{x} hat so viele Nullen, dass man sich leicht verzählt. Kürzer: Setze den Punkt nach der ersten Ziffer und zähle, um wie viele Stellen er springt: {eq}. Lässt du ihn {n} Stellen zurückspringen, sind die Nullen wieder da.',
    'pow.sci.lesson.rule':
      'Das ist die wissenschaftliche Schreibweise: vorne eine Zahl von 1 bis unter 10, dann mal eine Zehnerpotenz. {good} ist in wissenschaftlicher Schreibweise. {bad} hat den gleichen Wert, aber nicht diese Form.',
    'pow.sci.lesson.ladder':
      'Denke an eine Leiter: Jede Sprosse ist zehnmal so gross wie die darunter. {a} liegt noch unter der Sprosse {r}, {b} schon darüber. Vergleiche also zuerst die Hochzahlen. Die Zahl vorne entscheidet nur bei gleicher Hochzahl.',

    'pow.basics.summary.h-powers': 'Was eine Potenz ist',
    'pow.basics.summary.power':
      'Gleiche Faktoren schreibst du kurz als Potenz. Die Hochzahl zählt die Faktoren.',
    'pow.basics.summary.square':
      '{eq}, nicht {wrong}: 4 Reihen zu 4 Punkten bilden ein Quadrat. Darum sagt man «4 im Quadrat».',
    'pow.basics.summary.signs':
      'Die Hochzahl gehört nur zu dem, was direkt vor ihr steht. Gehört ein Minus dazu, steht es in der Klammer. Eine gerade Anzahl negativer Faktoren gibt ein positives Ergebnis, eine ungerade ein negatives.',
    'pow.basics.summary.order': 'Potenz vor Punkt vor Strich: Berechne zuerst die Potenzen.',
    'pow.basics.summary.zero-one':
      'Die Hochzahl 1 heisst: ein einziger Faktor. Die Hochzahl 0 gibt 1: Gehst du die Treppe hinunter, teilst du bei jedem Schritt durch 7, und {div}.',
    'pow.basics.summary.h-ten': 'Zehnerpotenzen und wissenschaftliche Schreibweise',
    'pow.basics.summary.table':
      '{big}: eine 1 mit 6 Nullen. Mal {pn} rückt jede Ziffer um {v} Stellen nach links, der Punkt bleibt, wo er ist: {eq}.',
    'pow.basics.summary.sci':
      'Wissenschaftliche Schreibweise: vorne eine Zahl von 1 bis unter 10, dann mal eine Zehnerpotenz. Setze den Punkt nach der ersten Ziffer, die nicht 0 ist, und zähle, um wie viele Stellen er springt.',
    'pow.basics.summary.compare':
      'Vergleichen: zuerst die Hochzahlen. Die Zahl vorne entscheidet nur bei gleicher Hochzahl.',
    'pow.basics.word.power': 'Potenz',
    'pow.basics.word.power.meaning':
      'Kurze Schreibweise für ein Produkt gleicher Faktoren: {prod}.',
    'pow.basics.word.exponent': 'Hochzahl (Exponent)',
    'pow.basics.word.exponent.meaning':
      'Die kleine, hochgestellte Zahl. Sie zählt die gleichen Faktoren: In {p} ist es die 3.',
    'pow.basics.word.square': 'Quadratzahl',
    'pow.basics.word.square.meaning': 'Eine Zahl mal sich selbst: {list}',
    'pow.basics.word.ten': 'Zehnerpotenz',
    'pow.basics.word.ten.meaning': 'Eine Potenz von 10: {eq}',
    'pow.basics.word.sci': 'wissenschaftliche Schreibweise',
    'pow.basics.word.sci.meaning':
      'Eine Zahl von 1 bis unter 10 mal eine Zehnerpotenz, zum Beispiel {e}.',

    'pow.basics.use.tiles.who': 'Plattenlegerin EFZ',
    'pow.basics.use.tiles.said':
      'Sie legt quadratische Platten von {c} cm in eine quadratische Dusche mit {s} m Seitenlänge. Der Boden misst {floor} m², eine Platte {tile} m². Sie braucht also {q} Platten.',
    'pow.basics.use.tiles.slider': 'Platten pro Seite',
    'pow.basics.use.tiles.line-count': 'Platten',
    'pow.basics.use.tiles.line-side': 'Seitenlänge einer Platte',
    'pow.basics.use.pin.who': 'Informatikerin EFZ',
    'pow.basics.use.pin.said':
      'Sie zeigt einem Kunden, warum ein PIN-Code mit vier Ziffern schwach ist: Es gibt nur {pins} Möglichkeiten. Ein Passwort aus acht kleinen Buchstaben hat {pw} Möglichkeiten, etwa {sci}.',
    'pow.basics.use.pin.slider': 'Anzahl Zeichen',
    'pow.basics.use.pin.line-digits': 'nur Ziffern',
    'pow.basics.use.pin.line-letters': 'nur kleine Buchstaben',
    'pow.basics.use.swiss.who': 'Beim Zeitunglesen',
    'pow.basics.use.swiss.said':
      'Die Schweiz ist {area} km² gross, in wissenschaftlicher Schreibweise etwa {a} km². Sie hat rund 9 Millionen Einwohnerinnen und Einwohner: {p}.',
    'pow.basics.use.sun.who': 'Astrophysikerin',
    'pow.basics.use.sun.said':
      'Die Erde ist etwa {d} km von der Sonne entfernt. Licht legt etwa {c} km pro Sekunde zurück. Das Licht der Sonne braucht also {q} Sekunden bis zu uns, gut 8 Minuten.',
  },
  'fr-CH': {
    'pow.eval.lesson.owner': `L’exposant porte sur ce qui se trouve juste devant lui. Dans {neg}, il ne porte que sur le 3${NBSP}: d’abord {sq}, puis le signe moins devant. Si le signe moins doit aussi être élevé à la puissance, il faut une parenthèse${NBSP}: {bracket}.`,
    'pow.eval.lesson.signs': `Si le nombre entre parenthèses est négatif, le signe change à chaque nouveau facteur${NBSP}: {list}. Sur la droite numérique, les valeurs sautent d’un côté de 0 à l’autre. Exposant pair${NBSP}: positif. Exposant impair${NBSP}: négatif.`,
    'pow.ten.lesson.zeros': `Une puissance de dix est un produit de facteurs 10${NBSP}: {f}. Chaque facteur 10 ajoute un zéro. Donc {p} est un 1 suivi de {n} zéros${NBSP}: {x}.`,
    'pow.ten.lesson.table': `Avec un nombre décimal, le tableau de numération aide. Fois {p} fait avancer chaque chiffre de {n} rangs vers la gauche. La virgule reste à sa place et les rangs vides jusqu’aux unités deviennent des zéros${NBSP}: {eq}, pas {wrong}.`,
    'pow.sci.lesson.short': `{x} a tant de zéros qu’on se trompe facilement en les comptant. Plus court${NBSP}: place la virgule après le premier chiffre et compte de combien de rangs elle saute${NBSP}: {eq}. Si elle revient de {n} rangs en arrière, les zéros réapparaissent.`,
    'pow.sci.lesson.rule': `C’est la notation scientifique${NBSP}: devant, un nombre de 1 à moins de 10, puis fois une puissance de dix. {good} est en notation scientifique. {bad} a la même valeur, mais pas cette forme.`,
    'pow.sci.lesson.ladder': `Pense à une échelle${NBSP}: chaque échelon est dix fois plus grand que celui du dessous. {a} est encore sous l’échelon {r}, {b} est déjà au-dessus. Compare donc d’abord les exposants. Le nombre devant ne décide que si les exposants sont égaux.`,

    'pow.basics.summary.h-powers': 'Ce qu’est une puissance',
    'pow.basics.summary.power':
      'Des facteurs égaux s’écrivent en bref comme une puissance. L’exposant compte les facteurs.',
    'pow.basics.summary.square': `{eq}, pas {wrong}${NBSP}: 4 rangées de 4 points forment un carré. C’est pourquoi on dit «${NNBSP}4 au carré${NNBSP}».`,
    'pow.basics.summary.signs':
      'L’exposant ne porte que sur ce qui se trouve juste devant lui. Si un signe moins en fait partie, il est dans la parenthèse. Un nombre pair de facteurs négatifs donne un résultat positif, un nombre impair un résultat négatif.',
    'pow.basics.summary.order': `Les puissances passent avant la multiplication et la division, qui passent avant l’addition et la soustraction${NBSP}: calcule d’abord les puissances.`,
    'pow.basics.summary.zero-one': `L’exposant 1 veut dire${NBSP}: un seul facteur. L’exposant 0 donne 1${NBSP}: en descendant l’escalier, tu divises par 7 à chaque marche, et {div}.`,
    'pow.basics.summary.h-ten': 'Puissances de dix et notation scientifique',
    'pow.basics.summary.table': `{big}${NBSP}: un 1 suivi de 6 zéros. Fois {pn} fait avancer chaque chiffre de {v} rangs vers la gauche, la virgule reste à sa place${NBSP}: {eq}.`,
    'pow.basics.summary.sci': `Notation scientifique${NBSP}: devant, un nombre de 1 à moins de 10, puis fois une puissance de dix. Place la virgule après le premier chiffre qui n’est pas 0 et compte de combien de rangs elle saute.`,
    'pow.basics.summary.compare': `Pour comparer${NBSP}: d’abord les exposants. Le nombre devant ne décide que si les exposants sont égaux.`,
    'pow.basics.word.power': 'puissance',
    'pow.basics.word.power.meaning': `Écriture courte d’un produit de facteurs égaux${NBSP}: {prod}.`,
    'pow.basics.word.exponent': 'exposant',
    'pow.basics.word.exponent.meaning': `Le petit nombre écrit en haut. Il compte les facteurs égaux${NBSP}: dans {p}, c’est le 3.`,
    'pow.basics.word.square': 'carré parfait',
    'pow.basics.word.square.meaning': `Un nombre multiplié par lui-même${NBSP}: {list}`,
    'pow.basics.word.ten': 'puissance de dix',
    'pow.basics.word.ten.meaning': `Une puissance de 10${NBSP}: {eq}`,
    'pow.basics.word.sci': 'notation scientifique',
    'pow.basics.word.sci.meaning':
      'Un nombre de 1 à moins de 10 fois une puissance de dix, par exemple {e}.',

    'pow.basics.use.tiles.who': 'Carreleuse CFC',
    'pow.basics.use.tiles.said':
      'Elle pose des carreaux carrés de {c} cm dans une douche carrée de {s} m de côté. Le sol mesure {floor} m², un carreau {tile} m². Il lui faut donc {q} carreaux.',
    'pow.basics.use.tiles.slider': 'Carreaux par côté',
    'pow.basics.use.tiles.line-count': 'Carreaux',
    'pow.basics.use.tiles.line-side': 'Côté d’un carreau',
    'pow.basics.use.pin.who': 'Informaticienne CFC',
    'pow.basics.use.pin.said': `Elle montre à un client pourquoi un code PIN à quatre chiffres est faible${NBSP}: il n’y a que {pins} possibilités. Un mot de passe de huit lettres minuscules a {pw} possibilités, environ {sci}.`,
    'pow.basics.use.pin.slider': 'Nombre de caractères',
    'pow.basics.use.pin.line-digits': 'seulement des chiffres',
    'pow.basics.use.pin.line-letters': 'seulement des lettres minuscules',
    'pow.basics.use.swiss.who': 'En lisant le journal',
    'pow.basics.use.swiss.said': `La Suisse a une superficie de {area} km², en notation scientifique environ {a} km². Elle compte environ 9 millions d’habitantes et d’habitants${NBSP}: {p}.`,
    'pow.basics.use.sun.who': 'Astrophysicienne',
    'pow.basics.use.sun.said':
      'La Terre est à environ {d} km du Soleil. La lumière parcourt environ {c} km par seconde. La lumière du Soleil met donc {q} secondes pour nous parvenir, un peu plus de 8 minutes.',
  },
  'it-CH': {
    'pow.eval.lesson.owner':
      'L’esponente appartiene a ciò che sta subito prima di lui. In {neg} appartiene solo al 3: prima {sq}, poi il meno davanti. Se anche il meno deve essere elevato, serve una parentesi: {bracket}.',
    'pow.eval.lesson.signs':
      'Se il numero tra parentesi è negativo, il segno cambia a ogni nuovo fattore: {list}. Sulla retta numerica i valori saltano da una parte all’altra dello 0. Esponente pari: positivo. Esponente dispari: negativo.',
    'pow.ten.lesson.zeros':
      'Una potenza di dieci è un prodotto di soli fattori 10: {f}. Ogni fattore 10 aggiunge uno zero. Quindi {p} è un 1 seguito da {n} zeri: {x}.',
    'pow.ten.lesson.table':
      'Con un numero decimale aiuta la tabella delle posizioni. Per {p} sposta ogni cifra di {n} posizioni verso sinistra. La virgola resta dov’è e le posizioni vuote fino alle unità diventano zeri: {eq}, non {wrong}.',
    'pow.sci.lesson.short':
      '{x} ha così tanti zeri che è facile sbagliarsi a contarli. Più breve: metti la virgola dopo la prima cifra e conta di quante posizioni salta: {eq}. Se la fai tornare indietro di {n} posizioni, gli zeri ricompaiono.',
    'pow.sci.lesson.rule':
      'Questa è la notazione scientifica: davanti un numero da 1 a meno di 10, poi per una potenza di dieci. {good} è in notazione scientifica. {bad} ha lo stesso valore, ma non questa forma.',
    'pow.sci.lesson.ladder':
      'Pensa a una scala: ogni gradino è dieci volte più grande di quello sotto. {a} è ancora sotto il gradino {r}, {b} è già sopra. Confronta quindi prima gli esponenti. Il numero davanti decide solo se gli esponenti sono uguali.',

    'pow.basics.summary.h-powers': 'Che cos’è una potenza',
    'pow.basics.summary.power':
      'Fattori uguali si scrivono in breve come potenza. L’esponente conta i fattori.',
    'pow.basics.summary.square':
      '{eq}, non {wrong}: 4 file di 4 punti formano un quadrato. Per questo si dice «4 al quadrato».',
    'pow.basics.summary.signs':
      'L’esponente appartiene solo a ciò che sta subito prima di lui. Se ne fa parte un meno, sta nella parentesi. Un numero pari di fattori negativi dà un risultato positivo, un numero dispari uno negativo.',
    'pow.basics.summary.order':
      'Prima le potenze, poi moltiplicazioni e divisioni, poi addizioni e sottrazioni: calcola prima le potenze.',
    'pow.basics.summary.zero-one':
      'L’esponente 1 vuol dire: un solo fattore. L’esponente 0 dà 1: scendendo la scala dividi per 7 a ogni gradino, e {div}.',
    'pow.basics.summary.h-ten': 'Potenze di dieci e notazione scientifica',
    'pow.basics.summary.table':
      '{big}: un 1 seguito da 6 zeri. Per {pn} sposta ogni cifra di {v} posizioni verso sinistra, la virgola resta dov’è: {eq}.',
    'pow.basics.summary.sci':
      'Notazione scientifica: davanti un numero da 1 a meno di 10, poi per una potenza di dieci. Metti la virgola dopo la prima cifra diversa da 0 e conta di quante posizioni salta.',
    'pow.basics.summary.compare':
      'Per confrontare: prima gli esponenti. Il numero davanti decide solo se gli esponenti sono uguali.',
    'pow.basics.word.power': 'potenza',
    'pow.basics.word.power.meaning': 'Scrittura breve di un prodotto di fattori uguali: {prod}.',
    'pow.basics.word.exponent': 'esponente',
    'pow.basics.word.exponent.meaning':
      'Il piccolo numero scritto in alto. Conta i fattori uguali: in {p} è il 3.',
    'pow.basics.word.square': 'quadrato perfetto',
    'pow.basics.word.square.meaning': 'Un numero moltiplicato per sé stesso: {list}',
    'pow.basics.word.ten': 'potenza di dieci',
    'pow.basics.word.ten.meaning': 'Una potenza di 10: {eq}',
    'pow.basics.word.sci': 'notazione scientifica',
    'pow.basics.word.sci.meaning':
      'Un numero da 1 a meno di 10 per una potenza di dieci, per esempio {e}.',

    'pow.basics.use.tiles.who': 'Piastrellista AFC',
    'pow.basics.use.tiles.said':
      'Posa piastrelle quadrate di {c} cm in una doccia quadrata di {s} m di lato. Il pavimento misura {floor} m², una piastrella {tile} m². Le servono quindi {q} piastrelle.',
    'pow.basics.use.tiles.slider': 'Piastrelle per lato',
    'pow.basics.use.tiles.line-count': 'Piastrelle',
    'pow.basics.use.tiles.line-side': 'Lato di una piastrella',
    'pow.basics.use.pin.who': 'Informatica AFC',
    'pow.basics.use.pin.said':
      'Mostra a un cliente perché un codice PIN di quattro cifre è debole: ci sono solo {pins} possibilità. Una password di otto lettere minuscole ha {pw} possibilità, circa {sci}.',
    'pow.basics.use.pin.slider': 'Numero di caratteri',
    'pow.basics.use.pin.line-digits': 'solo cifre',
    'pow.basics.use.pin.line-letters': 'solo lettere minuscole',
    'pow.basics.use.swiss.who': 'Leggendo il giornale',
    'pow.basics.use.swiss.said':
      'La Svizzera ha una superficie di {area} km², in notazione scientifica circa {a} km². Conta circa 9 milioni di abitanti: {p}.',
    'pow.basics.use.sun.who': 'Astrofisica',
    'pow.basics.use.sun.said':
      'La Terra dista circa {d} km dal Sole. La luce percorre circa {c} km al secondo. La luce del Sole impiega quindi {q} secondi per arrivare fino a noi, poco più di 8 minuti.',
  },
  en: {
    'pow.eval.lesson.owner':
      'The exponent belongs to what stands directly before it. In {neg} it belongs only to the 3: first {sq}, then the minus in front. If the minus should be raised to the power too, it needs a bracket: {bracket}.',
    'pow.eval.lesson.signs':
      'If the number in the bracket is negative, the sign changes with every new factor: {list}. On the number line the values jump from one side of 0 to the other. Even exponent: positive. Odd exponent: negative.',
    'pow.ten.lesson.zeros':
      'A power of ten is a product of factors 10: {f}. Each factor 10 gives one more zero. So {p} is a 1 with {n} zeros: {x}.',
    'pow.ten.lesson.table':
      'With a decimal number, the place-value table helps. Times {p} moves every digit {n} places to the left. The point stays where it is, and the empty places up to the ones become zeros: {eq}, not {wrong}.',
    'pow.sci.lesson.short':
      '{x} has so many zeros that they are easy to miscount. Shorter: put the point after the first digit and count how many places it jumps: {eq}. Let it jump {n} places back and the zeros return.',
    'pow.sci.lesson.rule':
      'This is scientific notation: in front a number from 1 to below 10, then times a power of ten. {good} is in scientific notation. {bad} has the same value, but not this form.',
    'pow.sci.lesson.ladder':
      'Think of a ladder: each rung is ten times the one below. {a} is still below the rung {r}, {b} is already above it. So compare the exponents first. The number in front only decides when the exponents are equal.',

    'pow.basics.summary.h-powers': 'What a power is',
    'pow.basics.summary.power':
      'Equal factors are written short as a power. The exponent counts the factors.',
    'pow.basics.summary.square':
      '{eq}, not {wrong}: 4 rows of 4 dots make a square. That is why we say “4 squared”.',
    'pow.basics.summary.signs':
      'The exponent belongs only to what stands directly before it. If a minus belongs to it, it is inside the bracket. An even number of negative factors gives a positive result, an odd number a negative one.',
    'pow.basics.summary.order':
      'Powers before multiplication and division, and those before addition and subtraction: work out the powers first.',
    'pow.basics.summary.zero-one':
      'The exponent 1 means: a single factor. The exponent 0 gives 1: going down the stairs, you divide by 7 at each step, and {div}.',
    'pow.basics.summary.h-ten': 'Powers of ten and scientific notation',
    'pow.basics.summary.table':
      '{big}: a 1 with 6 zeros. Times {pn} moves every digit {v} places to the left; the point stays where it is: {eq}.',
    'pow.basics.summary.sci':
      'Scientific notation: in front a number from 1 to below 10, then times a power of ten. Put the point after the first digit that is not 0 and count how many places it jumps.',
    'pow.basics.summary.compare':
      'Comparing: exponents first. The number in front only decides when the exponents are equal.',
    'pow.basics.word.power': 'power',
    'pow.basics.word.power.meaning': 'A short way to write a product of equal factors: {prod}.',
    'pow.basics.word.exponent': 'exponent',
    'pow.basics.word.exponent.meaning':
      'The small raised number. It counts the equal factors: in {p} it is the 3.',
    'pow.basics.word.square': 'square number',
    'pow.basics.word.square.meaning': 'A number times itself: {list}',
    'pow.basics.word.ten': 'power of ten',
    'pow.basics.word.ten.meaning': 'A power of 10: {eq}',
    'pow.basics.word.sci': 'scientific notation',
    'pow.basics.word.sci.meaning':
      'A number from 1 to below 10 times a power of ten, for example {e}.',

    'pow.basics.use.tiles.who': 'A tiler (EFZ)',
    'pow.basics.use.tiles.said':
      'She lays square tiles of {c} cm in a square shower {s} m wide. The floor measures {floor} m², one tile {tile} m². So she needs {q} tiles.',
    'pow.basics.use.tiles.slider': 'Tiles per side',
    'pow.basics.use.tiles.line-count': 'Tiles',
    'pow.basics.use.tiles.line-side': 'Side of one tile',
    'pow.basics.use.pin.who': 'An IT specialist (EFZ)',
    'pow.basics.use.pin.said':
      'She shows a customer why a four-digit PIN is weak: there are only {pins} possibilities. A password of eight lowercase letters has {pw} possibilities, about {sci}.',
    'pow.basics.use.pin.slider': 'Number of characters',
    'pow.basics.use.pin.line-digits': 'digits only',
    'pow.basics.use.pin.line-letters': 'lowercase letters only',
    'pow.basics.use.swiss.who': 'Reading the news',
    'pow.basics.use.swiss.said':
      'Switzerland has an area of {area} km², in scientific notation about {a} km². About 9 million people live there: {p}.',
    'pow.basics.use.sun.who': 'An astrophysicist',
    'pow.basics.use.sun.said':
      'The Earth is about {d} km from the Sun. Light travels about {c} km per second. So sunlight takes {q} seconds to reach us, a little over 8 minutes.',
  },
  rm: {
    'pow.eval.lesson.owner':
      'L’exponent tutga tar quai che stat directamain avant el. En {neg} tutga el mo tar il 3: l’emprim {sq}, lura il minus davant. Sch’il minus duai er vegnir elevà a la potenza, basegna quai ina parantesa: {bracket}.',
    'pow.eval.lesson.signs':
      'Sch’il dumber en la parantesa è negativ, mida il segn cun mintga nov factur: {list}. Sin la lingia da dumbers sigleschan las valurs d’ina vart dal 0 a l’autra. Exponent pèr: positiv. Exponent dispèr: negativ.',
    'pow.ten.lesson.zeros':
      'Ina potenza da diesch è in product da facturs 10: {f}. Mintga factur 10 dat ina nulla dapli. Pia è {p} in 1 cun {n} nullas: {x}.',
    'pow.ten.lesson.table':
      'Tar in dumber decimal gida la tabella da las posiziuns. Giada {p} mova mintga cifra {n} posiziuns a sanestra. Il punct resta nua ch’el è, e las posiziuns vidas fin a las unitads daventan nullas: {eq}, betg {wrong}.',
    'pow.sci.lesson.short':
      '{x} ha uschè bleras nullas ch’ins sa fala svelt cun dumbrar. Pli curt: metta il punct suenter l’emprima cifra e dumbra quantas posiziuns ch’el siglia: {eq}. Sch’el siglia {n} posiziuns enavos, èn las nullas puspè qua.',
    'pow.sci.lesson.rule':
      'Quai è la notaziun scientifica: davant in dumber da 1 fin sut 10, lura giada ina potenza da diesch. {good} è en notaziun scientifica. {bad} ha la medema valur, ma betg questa furma.',
    'pow.sci.lesson.ladder':
      'Pensa ad ina stgala: mintga stgalim è diesch giadas uschè grond sco quel sut el. {a} è anc sut il stgalim {r}, {b} è gia sur el. Cumpareglia pia l’emprim ils exponents. Il dumber davant decida mo, sch’ils exponents èn eguals.',

    'pow.basics.summary.h-powers': 'Tge ch’ina potenza è',
    'pow.basics.summary.power':
      'Facturs egals scrivas ti curt sco potenza. L’exponent dumbra ils facturs.',
    'pow.basics.summary.square':
      '{eq}, betg {wrong}: 4 lingias da 4 puncts furman in quadrat. Perquai di ins «4 al quadrat».',
    'pow.basics.summary.signs':
      'L’exponent tutga mo tar quai che stat directamain avant el. Sch’in minus tutga tar quai, stat el en la parantesa. In dumber pèr da facturs negativs dat in resultat positiv, in dumber dispèr in negativ.',
    'pow.basics.summary.order': 'Potenza avant punct avant stritg: quinta l’emprim las potenzas.',
    'pow.basics.summary.zero-one':
      'L’exponent 1 vul dir: in sulet factur. L’exponent 0 dat 1: sche ti vas giu da la stgala, partas ti a mintga pass tras 7, e {div}.',
    'pow.basics.summary.h-ten': 'Potenzas da diesch e notaziun scientifica',
    'pow.basics.summary.table':
      '{big}: in 1 cun 6 nullas. Giada {pn} mova mintga cifra {v} posiziuns a sanestra, il punct resta nua ch’el è: {eq}.',
    'pow.basics.summary.sci':
      'Notaziun scientifica: davant in dumber da 1 fin sut 10, lura giada ina potenza da diesch. Metta il punct suenter l’emprima cifra che n’è betg 0 e dumbra quantas posiziuns ch’el siglia.',
    'pow.basics.summary.compare':
      'Cumparegliar: l’emprim ils exponents. Il dumber davant decida mo, sch’ils exponents èn eguals.',
    'pow.basics.word.power': 'potenza',
    'pow.basics.word.power.meaning': 'Scrittira curta d’in product da facturs egals: {prod}.',
    'pow.basics.word.exponent': 'exponent',
    'pow.basics.word.exponent.meaning':
      'Il pitschen dumber scrit ensi. El dumbra ils facturs egals: en {p} è quai il 3.',
    'pow.basics.word.square': 'dumber quadrat',
    'pow.basics.word.square.meaning': 'In dumber giada sasez: {list}',
    'pow.basics.word.ten': 'potenza da diesch',
    'pow.basics.word.ten.meaning': 'Ina potenza da 10: {eq}',
    'pow.basics.word.sci': 'notaziun scientifica',
    'pow.basics.word.sci.meaning':
      'In dumber da 1 fin sut 10 giada ina potenza da diesch, per exempel {e}.',

    'pow.basics.use.tiles.who': 'Posadra da plattas EFZ',
    'pow.basics.use.tiles.said':
      'Ella metta plattas quadraticas da {c} cm en ina duscha quadratica cun {s} m lunghezza da vart. Il fund mesira {floor} m², ina platta {tile} m². Ella dovra pia {q} plattas.',
    'pow.basics.use.tiles.slider': 'Plattas per vart',
    'pow.basics.use.tiles.line-count': 'Plattas',
    'pow.basics.use.tiles.line-side': 'Vart d’ina platta',
    'pow.basics.use.pin.who': 'Informaticra EFZ',
    'pow.basics.use.pin.said':
      'Ella mussa ad in client pertge ch’in code PIN da quatter cifras è flaivel: i dat mo {pins} pussaivladads. In pled-clav dad otg bustabs pitschens ha {pw} pussaivladads, var {sci}.',
    'pow.basics.use.pin.slider': 'Dumber da segns',
    'pow.basics.use.pin.line-digits': 'mo cifras',
    'pow.basics.use.pin.line-letters': 'mo bustabs pitschens',
    'pow.basics.use.swiss.who': 'Cun leger la gasetta',
    'pow.basics.use.swiss.said':
      'La Svizra ha ina surfatscha da {area} km², en notaziun scientifica var {a} km². Ella ha var 9 milliuns abitantas ed abitants: {p}.',
    'pow.basics.use.sun.who': 'Astrofisicra',
    'pow.basics.use.sun.said':
      'La Terra è var {d} km davent dal Sulegl. La glisch fa var {c} km per secunda. La glisch dal Sulegl dovra pia {q} secundas fin tar nus, in pau dapli che 8 minutas.',
  },
}
