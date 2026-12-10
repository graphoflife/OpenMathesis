/**
 * Messages of the lessons, the summary and the "Wozu?" cards of
 * num.multiples-divisors (theory.md sections 8, 9 and 11). Romansh is
 * AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

const S = 'num.multiples-divisors.summary'
const U = 'num.multiples-divisors.use'

/** French spacing: a narrow no-break space before ? ! ; and a no-break space before :. */
const french = (m: Readonly<Record<string, string>>): Record<string, string> =>
  Object.fromEntries(
    Object.entries(m).map(([k, v]) => [
      k,
      v.replace(/ ([?!;])/g, `${NNBSP}$1`).replace(/ :/g, `${NBSP}:`),
    ]),
  )

export const pageMessages: Messages = {
  'de-CH': {
    'num.multiples.lesson.row':
      'Die Vielfachen von 6 sind die Zahlen der Sechserreihe: {row} und so weiter. Die Reihe hört bei 60 nicht auf: {more} … Auf der Hundertertafel bilden sie ein Muster.',
    'num.multiples.lesson.test':
      'Ist 84 ein Vielfaches von 6? Teile: {q}, ohne Rest. Also ja: {eq}. Bei 86 bliebe ein Rest, also ist 86 kein Vielfaches von 6.',
    'num.divisors.lesson.dots':
      '24 Punkte, in 4 Reihen zu 6 gelegt: {eq}. Darum sind 4 und 6 Teiler von 24. Sie bilden ein Teilerpaar.',
    'num.divisors.lesson.pairs':
      'Suche alle Paare von 1 an: {pairs}. Mit 5 geht es nicht auf, und mit 6 wärst du wieder beim Paar von 4: Die Paare treffen sich, du bist fertig. Die Teiler von 24 sind {list}.',
    'num.divisibility.lesson.ends':
      'Jeder Zehner lässt sich durch 2, durch 5 und durch 10 teilen. Darum entscheidet nur die letzte Ziffer. {n} endet auf 8, eine gerade Ziffer: {n} ist durch 2 teilbar, aber nicht durch 5 und nicht durch 10.',
    'num.divisibility.lesson.sum':
      'Bei 3 und 9 hilft die letzte Ziffer nicht. Zerlege: {split}. Jeder Hunderter ist {h}, jeder Zehner {z}. Die Teile mit 99 und 9 lassen sich durch 3 und durch 9 teilen. Übrig bleibt die Quersumme: {sum}. 12 ist durch 3 teilbar, aber nicht durch 9. Also ist 372 durch 3 teilbar, aber nicht durch 9.',
    'num.primes.lesson.two':
      '7 Punkte kannst du nur in eine einzige Reihe legen: 7 hat nur die Teiler 1 und 7. Eine solche Zahl heisst Primzahl. 8 ist keine Primzahl: {eq}. Auch 1 ist keine Primzahl, denn 1 hat nur einen Teiler.',
    'num.primes.lesson.sieve':
      'Das Sieb auf der Hundertertafel: Streiche die 1 und alle Vielfachen von 2, 3, 5 und 7, aber nicht diese vier Zahlen selbst. Übrig bleiben die 25 Primzahlen bis 100. Vorsicht bei Zahlen wie 91: {eq}.',
    'num.prime-factors.lesson.tree':
      'Zerlege 60 in zwei Faktoren, die du kennst: {first}. Zerlege weiter: {a} und {b}. Alle Enden sind Primzahlen, also bist du fertig: {eq}.',
    'num.prime-factors.lesson.same':
      'Beginnst du mit {first}, kommst du zu den gleichen Primzahlen. Jede Zahl hat genau eine Primfaktorzerlegung. Gleiche Primfaktoren schreibst du als Potenz: {eq}.',
    'num.lcm.lesson.frogs':
      'Ein Frosch springt immer 6 weit, ein anderer immer 8 weit. Beide starten bei 0. Der erste landet auf 6, 12, 18, 24, der zweite auf 8, 16, 24. Bei 24 landen beide zum ersten Mal auf dem gleichen Punkt: Das kgV von 6 und 8 ist 24.',
    'num.lcm.lesson.frogs.spoken':
      'Ein Frosch springt immer 6 weit, ein anderer immer 8 weit. Beide starten bei 0. Der erste landet auf 6, 12, 18, 24, der zweite auf 8, 16, 24. Bei 24 landen beide zum ersten Mal auf dem gleichen Punkt: Das kleinste gemeinsame Vielfache von 6 und 8 ist 24.',
    'num.lcm.lesson.shortcut':
      'Schneller geht es so: Gehe die Reihe der grösseren Zahl entlang und frage jedes Mal, ob die kleinere Zahl aufgeht. Bei 6 und 8: 8 nein, 16 nein, 24 ja.',

    [`${S}.h-basics`]: 'Was Vielfache und Teiler sind',
    [`${S}.basics`]:
      'Geht eine Division ohne Rest auf, ist der Divisor ein Teiler: 4 und 6 sind Teiler von 24, und 24 ist ein Vielfaches von 4 und von 6. Teiler kommen in Paaren. Die Teiler von 24 sind {list}.',
    [`${S}.h-rules`]: 'Teilbarkeitsregeln',
    [`${S}.rules`]:
      'Letzte Ziffer: durch 2, wenn sie gerade ist; durch 5, wenn sie 0 oder 5 ist; durch 10, wenn sie 0 ist. Letzte zwei Ziffern: durch 4, 25, 50 und 100. Quersumme: durch 3 und durch 9. Durch 6: durch 2 und durch 3.',
    [`${S}.h-primes`]: 'Primzahlen',
    [`${S}.primes`]:
      'Eine Primzahl hat genau zwei Teiler: 1 und sich selbst. 1 ist keine Primzahl, 2 ist die einzige gerade Primzahl. Für Zahlen bis 100 genügt es, 2, 3, 5 und 7 zu prüfen.',
    [`${S}.sieve`]: 'Die 25 Primzahlen bis 100.',
    [`${S}.h-common`]: 'ggT und kgV',
    [`${S}.h-common.spoken`]: 'Grösster gemeinsamer Teiler und kleinstes gemeinsames Vielfaches',
    [`${S}.common`]:
      'Der ggT ist die grösste Zahl, die beide Zahlen teilt: ggT(12, 18) = 6. Das kgV ist die kleinste Zahl, die in beiden Reihen vorkommt: kgV(4, 6) = 12. Grössenprobe: Der ggT ist höchstens die kleinere Zahl, das kgV mindestens die grössere.',
    [`${S}.common.spoken`]:
      'Der grösste gemeinsame Teiler ist die grösste Zahl, die beide Zahlen teilt: Für 12 und 18 ist es 6. Das kleinste gemeinsame Vielfache ist die kleinste Zahl, die in beiden Reihen vorkommt: Für 4 und 6 ist es 12. Grössenprobe: Der grösste gemeinsame Teiler ist höchstens die kleinere Zahl, das kleinste gemeinsame Vielfache mindestens die grössere.',
    [`${S}.h-factors`]: 'Primfaktorzerlegung',
    [`${S}.tree`]: 'Ein Faktorbaum von 60. Die Enden sind die Primfaktoren: {eq}.',
    [`${S}.factors`]:
      'Aus {fa} und {fb}: Für den ggT nimmst du die gemeinsamen Primfaktoren mit dem kleineren Exponenten, {g}. Für das kgV nimmst du alle Primfaktoren mit dem grösseren Exponenten, {l}.',
    [`${S}.factors.spoken`]:
      'Aus {fa} und {fb}: Für den grössten gemeinsamen Teiler nimmst du die gemeinsamen Primfaktoren mit dem kleineren Exponenten, {g}. Für das kleinste gemeinsame Vielfache nimmst du alle Primfaktoren mit dem grösseren Exponenten, {l}.',
    [`${S}.word.multiple`]: 'Vielfaches',
    [`${S}.meaning.multiple`]: 'Eine Zahl aus der Reihe: 18 ist ein Vielfaches von 6.',
    [`${S}.word.divisor`]: 'Teiler',
    [`${S}.meaning.divisor`]:
      'Eine Zahl, durch die man ohne Rest teilen kann: 6 ist ein Teiler von 18.',
    [`${S}.word.digit-sum`]: 'Quersumme',
    [`${S}.meaning.digit-sum`]: 'Die Summe aller Ziffern: Die Quersumme von 372 ist 12.',
    [`${S}.word.prime`]: 'Primzahl',
    [`${S}.meaning.prime`]: 'Eine Zahl mit genau zwei Teilern, 1 und sich selbst.',
    [`${S}.word.coprime`]: 'teilerfremd',
    [`${S}.meaning.coprime`]:
      'Zwei Zahlen ohne gemeinsamen Teiler ausser 1, zum Beispiel 8 und 15.',

    [`${U}.timetable.who`]: 'Eine Pendlerin am Bahnhof',
    [`${U}.timetable.said`]:
      'Um 7 Uhr fahren ein Zug und ein Bus ab. Der Zug fährt alle 30 Minuten, der Bus alle 20 Minuten. Wann fahren beide wieder gleichzeitig? Nach 60 Minuten, dem kleinsten gemeinsamen Vielfachen von 30 und 20: um 8 Uhr.',
    [`${U}.baking.who`]: 'Eine Familie beim Guetzlibacken',
    [`${U}.baking.said`]:
      '24 Mailänderli und 36 Brunsli sollen in gleiche Säckchen, ohne dass etwas übrig bleibt. Am meisten Säckchen gibt es mit dem grössten gemeinsamen Teiler von 24 und 36: 12 Säckchen. In jedes kommen 2 Mailänderli ({a}) und 3 Brunsli ({b}).',
    [`${U}.tiles.who`]: 'Ein Plattenleger EFZ',
    [`${U}.tiles.said`]:
      'Eine Wand ist 120 cm breit und 90 cm hoch. Er will gleiche quadratische Platten, so gross wie möglich, ohne zu schneiden. Die Seitenlänge ist der grösste gemeinsame Teiler von 120 und 90: 30 cm. Er braucht {count} Platten. Die Fugen sind hier nicht mitgerechnet.',
    [`${U}.gears.who`]: 'Eine Polymechanikerin EFZ',
    [`${U}.gears.said`]:
      'Zwei Zahnräder greifen ineinander, eines mit 12 Zähnen, eines mit 18. Nach wie vielen Zähnen treffen dieselben zwei Zähne wieder aufeinander? Nach dem kleinsten gemeinsamen Vielfachen, also nach 36 Zähnen. Dann hat sich das kleine Rad dreimal gedreht ({small}) und das grosse zweimal ({big}).',
    [`${U}.secure.who`]: 'Ein Informatiker EFZ',
    [`${U}.secure.said`]:
      'Sichere Verbindungen, etwa beim Online-Banking, nutzen Primzahlen. Zwei Primzahlen zu multiplizieren ist leicht: {eq}. Aus dem Produkt die zwei Primzahlen zurückzufinden ist sehr schwer, wenn sie Hunderte von Ziffern haben. Darauf beruht die Sicherheit.',
  },

  'fr-CH': french({
    'num.multiples.lesson.row':
      'Les multiples de 6 sont les nombres de la suite de 6 : {row}, et ainsi de suite. La suite ne s’arrête pas à 60 : {more}… Sur le tableau des nombres jusqu’à 100, ils forment un motif.',
    'num.multiples.lesson.test':
      '84 est-il un multiple de 6 ? Divise : {q}, sans reste. Donc oui : {eq}. Avec 86, il resterait quelque chose, donc 86 n’est pas un multiple de 6.',
    'num.divisors.lesson.dots':
      '24 points, posés en 4 rangées de 6 : {eq}. Donc 4 et 6 sont des diviseurs de 24. Ils forment une paire de diviseurs.',
    'num.divisors.lesson.pairs':
      'Cherche toutes les paires à partir de 1 : {pairs}. Avec 5, ça ne tombe pas juste, et avec 6 tu retrouverais la paire de 4 : les paires se rejoignent, tu as fini. Les diviseurs de 24 sont {list}.',
    'num.divisibility.lesson.ends':
      'Chaque dizaine se divise par 2, par 5 et par 10. C’est pourquoi seul le dernier chiffre compte. {n} se termine par 8, un chiffre pair : {n} est divisible par 2, mais ni par 5 ni par 10.',
    'num.divisibility.lesson.sum':
      'Pour 3 et 9, le dernier chiffre ne suffit pas. Décompose : {split}. Chaque centaine vaut {h}, chaque dizaine {z}. Les parties avec 99 et 9 se divisent par 3 et par 9. Il reste la somme des chiffres : {sum}. 12 est divisible par 3, mais pas par 9. Donc 372 est divisible par 3, mais pas par 9.',
    'num.primes.lesson.two':
      'On ne peut poser 7 points qu’en une seule rangée : 7 n’a que les diviseurs 1 et 7. Un tel nombre s’appelle un nombre premier. 8 n’est pas premier : {eq}. 1 n’est pas premier non plus, car il n’a qu’un seul diviseur.',
    'num.primes.lesson.sieve':
      'Le crible sur le tableau des nombres jusqu’à 100 : barre 1 et tous les multiples de 2, 3, 5 et 7, mais pas ces quatre nombres eux-mêmes. Il reste les 25 nombres premiers jusqu’à 100. Attention aux nombres comme 91 : {eq}.',
    'num.prime-factors.lesson.tree':
      'Décompose 60 en deux facteurs que tu connais : {first}. Continue : {a} et {b}. Tous les bouts sont des nombres premiers, tu as donc fini : {eq}.',
    'num.prime-factors.lesson.same':
      'Si tu commences par {first}, tu arrives aux mêmes nombres premiers. Chaque nombre a une seule décomposition en facteurs premiers. Les facteurs premiers répétés s’écrivent en puissance : {eq}.',
    'num.lcm.lesson.frogs':
      'Une grenouille saute toujours de 6, une autre toujours de 8. Les deux partent de 0. La première atterrit sur 6, 12, 18, 24, la seconde sur 8, 16, 24. À 24, elles atterrissent pour la première fois au même endroit : le PPMC de 6 et de 8 est 24.',
    'num.lcm.lesson.frogs.spoken':
      'Une grenouille saute toujours de 6, une autre toujours de 8. Les deux partent de 0. La première atterrit sur 6, 12, 18, 24, la seconde sur 8, 16, 24. À 24, elles atterrissent pour la première fois au même endroit : le plus petit multiple commun de 6 et de 8 est 24.',
    'num.lcm.lesson.shortcut':
      'Plus rapide : avance dans la suite du plus grand nombre et demande-toi à chaque fois si le plus petit nombre y entre exactement. Pour 6 et 8 : 8 non, 16 non, 24 oui.',

    [`${S}.h-basics`]: 'Ce que sont les multiples et les diviseurs',
    [`${S}.basics`]:
      'Si une division tombe juste, le diviseur est un diviseur du nombre : 4 et 6 sont des diviseurs de 24, et 24 est un multiple de 4 et de 6. Les diviseurs vont par paires. Les diviseurs de 24 sont {list}.',
    [`${S}.h-rules`]: 'Critères de divisibilité',
    [`${S}.rules`]:
      'Dernier chiffre : par 2 s’il est pair ; par 5 s’il vaut 0 ou 5 ; par 10 s’il vaut 0. Deux derniers chiffres : par 4, 25, 50 et 100. Somme des chiffres : par 3 et par 9. Par 6 : par 2 et par 3.',
    [`${S}.h-primes`]: 'Nombres premiers',
    [`${S}.primes`]:
      'Un nombre premier a exactement deux diviseurs : 1 et lui-même. 1 n’est pas premier, 2 est le seul nombre premier pair. Pour les nombres jusqu’à 100, il suffit de tester 2, 3, 5 et 7.',
    [`${S}.sieve`]: 'Les 25 nombres premiers jusqu’à 100.',
    [`${S}.h-common`]: 'PGDC et PPMC',
    [`${S}.h-common.spoken`]: 'Plus grand diviseur commun et plus petit multiple commun',
    [`${S}.common`]:
      'Le PGDC est le plus grand nombre qui divise les deux nombres : PGDC(12, 18) = 6. Le PPMC est le plus petit nombre qui se trouve dans les deux suites : PPMC(4, 6) = 12. Contrôle : le PGDC vaut au plus le plus petit nombre, le PPMC au moins le plus grand.',
    [`${S}.common.spoken`]:
      'Le plus grand diviseur commun est le plus grand nombre qui divise les deux nombres : pour 12 et 18, c’est 6. Le plus petit multiple commun est le plus petit nombre qui se trouve dans les deux suites : pour 4 et 6, c’est 12. Contrôle : le plus grand diviseur commun vaut au plus le plus petit nombre, le plus petit multiple commun au moins le plus grand.',
    [`${S}.h-factors`]: 'Décomposition en facteurs premiers',
    [`${S}.tree`]: 'Un arbre de facteurs de 60. Les bouts sont les facteurs premiers : {eq}.',
    [`${S}.factors`]:
      'À partir de {fa} et {fb} : pour le PGDC, prends les facteurs premiers communs avec le plus petit exposant, {g}. Pour le PPMC, prends tous les facteurs premiers avec le plus grand exposant, {l}.',
    [`${S}.factors.spoken`]:
      'À partir de {fa} et {fb} : pour le plus grand diviseur commun, prends les facteurs premiers communs avec le plus petit exposant, {g}. Pour le plus petit multiple commun, prends tous les facteurs premiers avec le plus grand exposant, {l}.',
    [`${S}.word.multiple`]: 'multiple',
    [`${S}.meaning.multiple`]: 'Un nombre de la suite : 18 est un multiple de 6.',
    [`${S}.word.divisor`]: 'diviseur',
    [`${S}.meaning.divisor`]:
      'Un nombre par lequel on peut diviser sans reste : 6 est un diviseur de 18.',
    [`${S}.word.digit-sum`]: 'somme des chiffres',
    [`${S}.meaning.digit-sum`]:
      'L’addition de tous les chiffres : la somme des chiffres de 372 est 12.',
    [`${S}.word.prime`]: 'nombre premier',
    [`${S}.meaning.prime`]: 'Un nombre qui a exactement deux diviseurs, 1 et lui-même.',
    [`${S}.word.coprime`]: 'premiers entre eux',
    [`${S}.meaning.coprime`]: 'Deux nombres sans diviseur commun autre que 1, par exemple 8 et 15.',

    [`${U}.timetable.who`]: 'Une pendulaire à la gare',
    [`${U}.timetable.said`]:
      'À 7 heures, un train et un bus partent. Le train part toutes les 30 minutes, le bus toutes les 20 minutes. Quand partent-ils de nouveau ensemble ? Après 60 minutes, le plus petit multiple commun de 30 et de 20 : à 8 heures.',
    [`${U}.baking.who`]: 'Une famille qui prépare des biscuits',
    [`${U}.baking.said`]:
      '24 milanais et 36 brunslis doivent aller dans des sachets identiques, sans reste. Le plus de sachets possible, c’est le plus grand diviseur commun de 24 et de 36 : 12 sachets. Chacun reçoit 2 milanais ({a}) et 3 brunslis ({b}).',
    [`${U}.tiles.who`]: 'Un carreleur CFC',
    [`${U}.tiles.said`]:
      'Un mur mesure 120 cm de large et 90 cm de haut. Il veut des carreaux carrés identiques, aussi grands que possible, sans couper. Le côté est le plus grand diviseur commun de 120 et de 90 : 30 cm. Il lui faut {count} carreaux. Les joints ne sont pas comptés ici.',
    [`${U}.gears.who`]: 'Une polymécanicienne CFC',
    [`${U}.gears.said`]:
      'Deux roues dentées s’engrènent, l’une a 12 dents, l’autre 18. Après combien de dents les deux mêmes dents se retrouvent-elles ? Après le plus petit multiple commun, soit 36 dents. La petite roue a alors fait trois tours ({small}) et la grande deux tours ({big}).',
    [`${U}.secure.who`]: 'Un informaticien CFC',
    [`${U}.secure.said`]:
      'Les connexions sécurisées, par exemple pour l’e-banking, utilisent des nombres premiers. Multiplier deux nombres premiers est facile : {eq}. Retrouver les deux nombres premiers à partir du produit est très difficile quand ils ont des centaines de chiffres. La sécurité repose là-dessus.',
  }),

  'it-CH': {
    'num.multiples.lesson.row':
      'I multipli di 6 sono i numeri della tabellina del 6: {row} e così via. La successione non si ferma a 60: {more}… Sulla tabella del cento formano un disegno.',
    'num.multiples.lesson.test':
      '84 è un multiplo di 6? Dividi: {q}, senza resto. Quindi sì: {eq}. Con 86 resterebbe qualcosa, quindi 86 non è un multiplo di 6.',
    'num.divisors.lesson.dots':
      '24 punti, messi in 4 file da 6: {eq}. Per questo 4 e 6 sono divisori di 24. Formano una coppia di divisori.',
    'num.divisors.lesson.pairs':
      'Cerca tutte le coppie a partire da 1: {pairs}. Con 5 non va, e con 6 ritroveresti la coppia del 4: le coppie si incontrano, hai finito. I divisori di 24 sono {list}.',
    'num.divisibility.lesson.ends':
      'Ogni decina si può dividere per 2, per 5 e per 10. Per questo conta solo l’ultima cifra. {n} finisce con 8, una cifra pari: {n} è divisibile per 2, ma non per 5 e non per 10.',
    'num.divisibility.lesson.sum':
      'Per 3 e 9 l’ultima cifra non basta. Scomponi: {split}. Ogni centinaio è {h}, ogni decina {z}. Le parti con 99 e 9 si possono dividere per 3 e per 9. Resta la somma delle cifre: {sum}. 12 è divisibile per 3, ma non per 9. Quindi 372 è divisibile per 3, ma non per 9.',
    'num.primes.lesson.two':
      '7 punti si possono mettere solo in una fila: 7 ha solo i divisori 1 e 7. Un numero così si chiama numero primo. 8 non è un numero primo: {eq}. Anche 1 non è un numero primo, perché ha un solo divisore.',
    'num.primes.lesson.sieve':
      'Il crivello sulla tabella del cento: cancella 1 e tutti i multipli di 2, 3, 5 e 7, ma non questi quattro numeri. Restano i 25 numeri primi fino a 100. Attenzione ai numeri come 91: {eq}.',
    'num.prime-factors.lesson.tree':
      'Scomponi 60 in due fattori che conosci: {first}. Continua: {a} e {b}. Tutte le estremità sono numeri primi, quindi hai finito: {eq}.',
    'num.prime-factors.lesson.same':
      'Se cominci con {first}, arrivi agli stessi numeri primi. Ogni numero ha una sola scomposizione in fattori primi. I fattori primi ripetuti si scrivono come potenza: {eq}.',
    'num.lcm.lesson.frogs':
      'Una rana salta sempre di 6, un’altra sempre di 8. Partono tutte e due da 0. La prima atterra su 6, 12, 18, 24, la seconda su 8, 16, 24. A 24 atterrano per la prima volta nello stesso punto: il mcm di 6 e 8 è 24.',
    'num.lcm.lesson.frogs.spoken':
      'Una rana salta sempre di 6, un’altra sempre di 8. Partono tutte e due da 0. La prima atterra su 6, 12, 18, 24, la seconda su 8, 16, 24. A 24 atterrano per la prima volta nello stesso punto: il minimo comune multiplo di 6 e 8 è 24.',
    'num.lcm.lesson.shortcut':
      'Più in fretta: vai avanti nella successione del numero più grande e chiediti ogni volta se il numero più piccolo ci sta senza resto. Per 6 e 8: 8 no, 16 no, 24 sì.',

    [`${S}.h-basics`]: 'Che cosa sono multipli e divisori',
    [`${S}.basics`]:
      'Se una divisione non ha resto, il divisore è un divisore del numero: 4 e 6 sono divisori di 24, e 24 è un multiplo di 4 e di 6. I divisori vanno a coppie. I divisori di 24 sono {list}.',
    [`${S}.h-rules`]: 'Criteri di divisibilità',
    [`${S}.rules`]:
      'Ultima cifra: per 2 se è pari; per 5 se è 0 o 5; per 10 se è 0. Ultime due cifre: per 4, 25, 50 e 100. Somma delle cifre: per 3 e per 9. Per 6: per 2 e per 3.',
    [`${S}.h-primes`]: 'Numeri primi',
    [`${S}.primes`]:
      'Un numero primo ha esattamente due divisori: 1 e sé stesso. 1 non è un numero primo, 2 è l’unico numero primo pari. Per i numeri fino a 100 basta provare 2, 3, 5 e 7.',
    [`${S}.sieve`]: 'I 25 numeri primi fino a 100.',
    [`${S}.h-common`]: 'MCD e mcm',
    [`${S}.h-common.spoken`]: 'Massimo comune divisore e minimo comune multiplo',
    [`${S}.common`]:
      'Il MCD è il numero più grande che divide i due numeri: MCD(12, 18) = 6. Il mcm è il numero più piccolo che si trova in tutte e due le successioni: mcm(4, 6) = 12. Controllo: il MCD è al massimo il numero più piccolo, il mcm almeno il più grande.',
    [`${S}.common.spoken`]:
      'Il massimo comune divisore è il numero più grande che divide i due numeri: per 12 e 18 è 6. Il minimo comune multiplo è il numero più piccolo che si trova in tutte e due le successioni: per 4 e 6 è 12. Controllo: il massimo comune divisore è al massimo il numero più piccolo, il minimo comune multiplo almeno il più grande.',
    [`${S}.h-factors`]: 'Scomposizione in fattori primi',
    [`${S}.tree`]: 'Un albero dei fattori di 60. Le estremità sono i fattori primi: {eq}.',
    [`${S}.factors`]:
      'Da {fa} e {fb}: per il MCD prendi i fattori primi comuni con l’esponente più piccolo, {g}. Per il mcm prendi tutti i fattori primi con l’esponente più grande, {l}.',
    [`${S}.factors.spoken`]:
      'Da {fa} e {fb}: per il massimo comune divisore prendi i fattori primi comuni con l’esponente più piccolo, {g}. Per il minimo comune multiplo prendi tutti i fattori primi con l’esponente più grande, {l}.',
    [`${S}.word.multiple`]: 'multiplo',
    [`${S}.meaning.multiple`]: 'Un numero della successione: 18 è un multiplo di 6.',
    [`${S}.word.divisor`]: 'divisore',
    [`${S}.meaning.divisor`]:
      'Un numero per cui si può dividere senza resto: 6 è un divisore di 18.',
    [`${S}.word.digit-sum`]: 'somma delle cifre',
    [`${S}.meaning.digit-sum`]: 'La somma di tutte le cifre: la somma delle cifre di 372 è 12.',
    [`${S}.word.prime`]: 'numero primo',
    [`${S}.meaning.prime`]: 'Un numero con esattamente due divisori, 1 e sé stesso.',
    [`${S}.word.coprime`]: 'primi tra loro',
    [`${S}.meaning.coprime`]: 'Due numeri senza divisori comuni oltre a 1, per esempio 8 e 15.',

    [`${U}.timetable.who`]: 'Una pendolare alla stazione',
    [`${U}.timetable.said`]:
      'Alle 7 partono un treno e un bus. Il treno parte ogni 30 minuti, il bus ogni 20 minuti. Quando partono di nuovo insieme? Dopo 60 minuti, il minimo comune multiplo di 30 e 20: alle 8.',
    [`${U}.baking.who`]: 'Una famiglia che prepara i biscotti',
    [`${U}.baking.said`]:
      '24 mailänderli e 36 brunsli vanno messi in sacchetti uguali, senza avanzi. Il numero più grande di sacchetti è il massimo comune divisore di 24 e 36: 12 sacchetti. In ognuno vanno 2 mailänderli ({a}) e 3 brunsli ({b}).',
    [`${U}.tiles.who`]: 'Un piastrellista AFC',
    [`${U}.tiles.said`]:
      'Una parete è larga 120 cm e alta 90 cm. Vuole piastrelle quadrate uguali, più grandi possibile, senza tagliarle. Il lato è il massimo comune divisore di 120 e 90: 30 cm. Gli servono {count} piastrelle. Le fughe qui non sono contate.',
    [`${U}.gears.who`]: 'Una polimeccanica AFC',
    [`${U}.gears.said`]:
      'Due ruote dentate ingranano, una con 12 denti, l’altra con 18. Dopo quanti denti si ritrovano gli stessi due denti? Dopo il minimo comune multiplo, cioè 36 denti. Allora la ruota piccola ha fatto tre giri ({small}) e quella grande due ({big}).',
    [`${U}.secure.who`]: 'Un informatico AFC',
    [`${U}.secure.said`]:
      'Le connessioni sicure, per esempio per l’e-banking, usano i numeri primi. Moltiplicare due numeri primi è facile: {eq}. Ritrovare i due numeri primi partendo dal prodotto è molto difficile quando hanno centinaia di cifre. La sicurezza si basa su questo.',
  },

  en: {
    'num.multiples.lesson.row':
      'The multiples of 6 are the numbers in the 6 times table: {row} and so on. The row does not stop at 60: {more} … On the hundred chart they make a pattern.',
    'num.multiples.lesson.test':
      'Is 84 a multiple of 6? Divide: {q}, with no remainder. So yes: {eq}. With 86 there would be a remainder, so 86 is not a multiple of 6.',
    'num.divisors.lesson.dots':
      '24 dots laid out in 4 rows of 6: {eq}. So 4 and 6 are divisors of 24. They form a divisor pair.',
    'num.divisors.lesson.pairs':
      'Find all pairs from 1 upwards: {pairs}. 5 does not work, and 6 would bring you back to the pair of 4: the pairs meet, so you are done. The divisors of 24 are {list}.',
    'num.divisibility.lesson.ends':
      'Every ten can be divided by 2, by 5 and by 10. That is why only the last digit matters. {n} ends in 8, an even digit: {n} is divisible by 2, but not by 5 and not by 10.',
    'num.divisibility.lesson.sum':
      'For 3 and 9 the last digit does not help. Split the number: {split}. Each hundred is {h}, each ten is {z}. The parts with 99 and 9 can be divided by 3 and by 9. What is left is the digit sum: {sum}. 12 is divisible by 3, but not by 9. So 372 is divisible by 3, but not by 9.',
    'num.primes.lesson.two':
      'You can lay 7 dots in one single row only: 7 has only the divisors 1 and 7. Such a number is called a prime number. 8 is not a prime number: {eq}. 1 is not a prime number either, because it has only one divisor.',
    'num.primes.lesson.sieve':
      'The sieve on the hundred chart: cross out 1 and all multiples of 2, 3, 5 and 7, but not these four numbers themselves. What is left are the 25 prime numbers up to 100. Watch out for numbers like 91: {eq}.',
    'num.prime-factors.lesson.tree':
      'Split 60 into two factors you know: {first}. Keep splitting: {a} and {b}. All the ends are prime numbers, so you are done: {eq}.',
    'num.prime-factors.lesson.same':
      'If you start with {first}, you reach the same prime numbers. Every number has exactly one prime factorisation. Repeated prime factors are written as a power: {eq}.',
    'num.lcm.lesson.frogs':
      'One frog always jumps 6, another always jumps 8. Both start at 0. The first lands on 6, 12, 18, 24, the second on 8, 16, 24. At 24 they land on the same spot for the first time: the least common multiple of 6 and 8 is 24.',
    'num.lcm.lesson.frogs.spoken':
      'One frog always jumps 6, another always jumps 8. Both start at 0. The first lands on 6, 12, 18, 24, the second on 8, 16, 24. At 24 they land on the same spot for the first time: the least common multiple of 6 and 8 is 24.',
    'num.lcm.lesson.shortcut':
      'A faster way: go along the row of the larger number and ask each time whether the smaller number goes into it. For 6 and 8: 8 no, 16 no, 24 yes.',

    [`${S}.h-basics`]: 'What multiples and divisors are',
    [`${S}.basics`]:
      'If a division leaves no remainder, the number you divide by is a divisor: 4 and 6 are divisors of 24, and 24 is a multiple of 4 and of 6. Divisors come in pairs. The divisors of 24 are {list}.',
    [`${S}.h-rules`]: 'Divisibility rules',
    [`${S}.rules`]:
      'Last digit: by 2 if it is even; by 5 if it is 0 or 5; by 10 if it is 0. Last two digits: by 4, 25, 50 and 100. Digit sum: by 3 and by 9. By 6: by 2 and by 3.',
    [`${S}.h-primes`]: 'Prime numbers',
    [`${S}.primes`]:
      'A prime number has exactly two divisors: 1 and itself. 1 is not a prime number, 2 is the only even one. For numbers up to 100 it is enough to test 2, 3, 5 and 7.',
    [`${S}.sieve`]: 'The 25 prime numbers up to 100.',
    [`${S}.h-common`]: 'Greatest common divisor and least common multiple',
    [`${S}.h-common.spoken`]: 'Greatest common divisor and least common multiple',
    [`${S}.common`]:
      'The greatest common divisor is the largest number that divides both numbers: for 12 and 18 it is 6. The least common multiple is the smallest number that is in both rows: for 4 and 6 it is 12. Size check: the greatest common divisor is at most the smaller number, the least common multiple at least the larger one.',
    [`${S}.common.spoken`]:
      'The greatest common divisor is the largest number that divides both numbers: for 12 and 18 it is 6. The least common multiple is the smallest number that is in both rows: for 4 and 6 it is 12. Size check: the greatest common divisor is at most the smaller number, the least common multiple at least the larger one.',
    [`${S}.h-factors`]: 'Prime factorisation',
    [`${S}.tree`]: 'A factor tree of 60. The ends are the prime factors: {eq}.',
    [`${S}.factors`]:
      'From {fa} and {fb}: for the greatest common divisor, take the shared prime factors with the smaller exponent, {g}. For the least common multiple, take all prime factors with the larger exponent, {l}.',
    [`${S}.factors.spoken`]:
      'From {fa} and {fb}: for the greatest common divisor, take the shared prime factors with the smaller exponent, {g}. For the least common multiple, take all prime factors with the larger exponent, {l}.',
    [`${S}.word.multiple`]: 'multiple',
    [`${S}.meaning.multiple`]: 'A number in the row: 18 is a multiple of 6.',
    [`${S}.word.divisor`]: 'divisor',
    [`${S}.meaning.divisor`]: 'A number you can divide by with no remainder: 6 is a divisor of 18.',
    [`${S}.word.digit-sum`]: 'digit sum',
    [`${S}.meaning.digit-sum`]: 'The sum of all the digits: the digit sum of 372 is 12.',
    [`${S}.word.prime`]: 'prime number',
    [`${S}.meaning.prime`]: 'A number with exactly two divisors, 1 and itself.',
    [`${S}.word.coprime`]: 'coprime',
    [`${S}.meaning.coprime`]:
      'Two numbers with no common divisor other than 1, for example 8 and 15.',

    [`${U}.timetable.who`]: 'A commuter at the station',
    [`${U}.timetable.said`]:
      'At 7 o’clock a train and a bus leave. The train leaves every 30 minutes, the bus every 20 minutes. When do they leave together again? After 60 minutes, the least common multiple of 30 and 20: at 8 o’clock.',
    [`${U}.baking.who`]: 'A family baking biscuits',
    [`${U}.baking.said`]:
      '24 Mailänderli and 36 Brunsli are to go into equal bags with nothing left over. The most bags you can fill is the greatest common divisor of 24 and 36: 12 bags. Each bag gets 2 Mailänderli ({a}) and 3 Brunsli ({b}).',
    [`${U}.tiles.who`]: 'A tiler (Plattenleger EFZ)',
    [`${U}.tiles.said`]:
      'A wall is 120 cm wide and 90 cm high. He wants equal square tiles, as large as possible, without cutting. The side length is the greatest common divisor of 120 and 90: 30 cm. He needs {count} tiles. The joints are not counted here.',
    [`${U}.gears.who`]: 'A production mechanic (Polymechanikerin EFZ)',
    [`${U}.gears.said`]:
      'Two gears mesh, one with 12 teeth and one with 18. After how many teeth do the same two teeth meet again? After the least common multiple, 36 teeth. By then the small gear has turned three times ({small}) and the large one twice ({big}).',
    [`${U}.secure.who`]: 'An IT specialist (Informatiker EFZ)',
    [`${U}.secure.said`]:
      'Secure connections, for example for online banking, use prime numbers. Multiplying two primes is easy: {eq}. Finding the two primes again from the product is very hard when they have hundreds of digits. The security rests on that.',
  },

  rm: {
    'num.multiples.lesson.row':
      'Ils multipels da 6 èn ils dumbers da la retscha da 6: {row} e uschia vinavant. La retscha na chala betg tar 60: {more} … Sin la tabla da tschient furman els in muster.',
    'num.multiples.lesson.test':
      'È 84 in multipel da 6? Dividescha: {q}, senza rest. Pia gea: {eq}. Cun 86 restass insatge, pia n’è 86 betg in multipel da 6.',
    'num.divisors.lesson.dots':
      '24 puncts, mess en 4 lingias da 6: {eq}. Perquai èn 4 e 6 divisurs da 24. Els furman in pèr da divisurs.',
    'num.divisors.lesson.pairs':
      'Tschertga tut ils pèrs a partir da 1: {pairs}. Cun 5 na va quai betg, e cun 6 turnassas ti tar il pèr da 4: Ils pèrs s’entaupan, ti es a fin. Ils divisurs da 24 èn {list}.',
    'num.divisibility.lesson.ends':
      'Mintga diesch sa lascha divider tras 2, tras 5 e tras 10. Perquai decida mo l’ultima cifra. {n} finescha cun 8, ina cifra pèra: {n} è divisibel tras 2, ma betg tras 5 e betg tras 10.',
    'num.divisibility.lesson.sum':
      'Tar 3 e 9 na gida l’ultima cifra betg. Decumpona: {split}. Mintga tschientina è {h}, mintga diesch {z}. Las parts cun 99 e 9 sa laschan divider tras 3 e tras 9. I resta la summa da las cifras: {sum}. 12 è divisibel tras 3, ma betg tras 9. Pia è 372 divisibel tras 3, ma betg tras 9.',
    'num.primes.lesson.two':
      '7 puncts pos ti metter mo en ina suletta lingia: 7 ha mo ils divisurs 1 e 7. In tal dumber sa numna dumber primar. 8 n’è betg in dumber primar: {eq}. Er 1 n’è betg in dumber primar, perquai ch’el ha mo in divisur.',
    'num.primes.lesson.sieve':
      'Il crivel sin la tabla da tschient: Stritga 1 e tut ils multipels da 2, 3, 5 e 7, ma betg quests quatter dumbers sezs. I restan ils 25 dumbers primars fin 100. Attenziun tar dumbers sco 91: {eq}.',
    'num.prime-factors.lesson.tree':
      'Decumpona 60 en dus facturs che ti enconuschas: {first}. Decumpona vinavant: {a} e {b}. Tut las fins èn dumbers primars, pia es ti a fin: {eq}.',
    'num.prime-factors.lesson.same':
      'Sche ti cumenzas cun {first}, arrivas ti tar ils medems dumbers primars. Mintga dumber ha exactamain ina decumposiziun en facturs primars. Facturs primars repetids scrivas ti sco potenza: {eq}.',
    'num.lcm.lesson.frogs':
      'Ina rana siglia adina 6 lunsch, in’autra adina 8. Omaduas partan da 0. L’emprima arriva sin 6, 12, 18, 24, la segunda sin 8, 16, 24. Tar 24 arrivan omaduas per l’emprima giada sin il medem punct: il pli pitschen multipel cuminaivel da 6 e 8 è 24.',
    'num.lcm.lesson.frogs.spoken':
      'Ina rana siglia adina 6 lunsch, in’autra adina 8. Omaduas partan da 0. L’emprima arriva sin 6, 12, 18, 24, la segunda sin 8, 16, 24. Tar 24 arrivan omaduas per l’emprima giada sin il medem punct: il pli pitschen multipel cuminaivel da 6 e 8 è 24.',
    'num.lcm.lesson.shortcut':
      'Pli svelt va quai uschia: Va lung la retscha dal dumber pli grond e dumonda mintga giada, sch’il dumber pli pitschen va si. Tar 6 e 8: 8 na, 16 na, 24 gea.',

    [`${S}.h-basics`]: 'Tge ch’èn multipels e divisurs',
    [`${S}.basics`]:
      'Sch’ina divisiun va si senza rest, è il divisur in divisur dal dumber: 4 e 6 èn divisurs da 24, e 24 è in multipel da 4 e da 6. Divisurs vegnan en pèrs. Ils divisurs da 24 èn {list}.',
    [`${S}.h-rules`]: 'Reglas da divisibilitad',
    [`${S}.rules`]:
      'Ultima cifra: tras 2, sch’ella è pèra; tras 5, sch’ella è 0 u 5; tras 10, sch’ella è 0. Ultimas duas cifras: tras 4, 25, 50 e 100. Summa da las cifras: tras 3 e tras 9. Tras 6: tras 2 e tras 3.',
    [`${S}.h-primes`]: 'Dumbers primars',
    [`${S}.primes`]:
      'In dumber primar ha exactamain dus divisurs: 1 e sasez. 1 n’è betg in dumber primar, 2 è l’unic dumber primar pèr. Per dumbers fin 100 basta da controllar 2, 3, 5 e 7.',
    [`${S}.sieve`]: 'Ils 25 dumbers primars fin 100.',
    [`${S}.h-common`]: 'Il pli grond divisur e il pli pitschen multipel cuminaivel',
    [`${S}.h-common.spoken`]: 'Il pli grond divisur e il pli pitschen multipel cuminaivel',
    [`${S}.common`]:
      'Il pli grond divisur cuminaivel è il pli grond dumber che dividia omadus dumbers: per 12 e 18 è quai 6. Il pli pitschen multipel cuminaivel è il pli pitschen dumber che è en omaduas retschas: per 4 e 6 è quai 12. Prova da grondezza: il pli grond divisur cuminaivel è maximalmain il dumber pli pitschen, il pli pitschen multipel cuminaivel almain il pli grond.',
    [`${S}.common.spoken`]:
      'Il pli grond divisur cuminaivel è il pli grond dumber che dividia omadus dumbers: per 12 e 18 è quai 6. Il pli pitschen multipel cuminaivel è il pli pitschen dumber che è en omaduas retschas: per 4 e 6 è quai 12. Prova da grondezza: il pli grond divisur cuminaivel è maximalmain il dumber pli pitschen, il pli pitschen multipel cuminaivel almain il pli grond.',
    [`${S}.h-factors`]: 'Decumposiziun en facturs primars',
    [`${S}.tree`]: 'Ina planta da facturs da 60. Las fins èn ils facturs primars: {eq}.',
    [`${S}.factors`]:
      'Ord {fa} e {fb}: Per il pli grond divisur cuminaivel prendas ti ils facturs primars cuminaivels cun il pli pitschen exponent, {g}. Per il pli pitschen multipel cuminaivel prendas ti tut ils facturs primars cun il pli grond exponent, {l}.',
    [`${S}.factors.spoken`]:
      'Ord {fa} e {fb}: Per il pli grond divisur cuminaivel prendas ti ils facturs primars cuminaivels cun il pli pitschen exponent, {g}. Per il pli pitschen multipel cuminaivel prendas ti tut ils facturs primars cun il pli grond exponent, {l}.',
    [`${S}.word.multiple`]: 'multipel',
    [`${S}.meaning.multiple`]: 'In dumber da la retscha: 18 è in multipel da 6.',
    [`${S}.word.divisor`]: 'divisur',
    [`${S}.meaning.divisor`]:
      'In dumber tras il qual ins po divider senza rest: 6 è in divisur da 18.',
    [`${S}.word.digit-sum`]: 'summa da las cifras',
    [`${S}.meaning.digit-sum`]: 'La summa da tut las cifras: la summa da las cifras da 372 è 12.',
    [`${S}.word.prime`]: 'dumber primar',
    [`${S}.meaning.prime`]: 'In dumber cun exactamain dus divisurs, 1 e sasez.',
    [`${S}.word.coprime`]: 'primars tranter els',
    [`${S}.meaning.coprime`]: 'Dus dumbers senza divisur cuminaivel ultra 1, per exempel 8 e 15.',

    [`${U}.timetable.who`]: 'Ina pendularia a la staziun',
    [`${U}.timetable.said`]:
      'A las 7 partan in tren ed in bus. Il tren parta mintga 30 minutas, il bus mintga 20 minutas. Cura partan els puspè ensemen? Suenter 60 minutas, il pli pitschen multipel cuminaivel da 30 e 20: a las 8.',
    [`${U}.baking.who`]: 'Ina famiglia che fa biscutins',
    [`${U}.baking.said`]:
      '24 mailänderli e 36 brunsli duain vegnir en satgets egals, senza ch’i resta insatge. Il pli bler satgets dat il pli grond divisur cuminaivel da 24 e 36: 12 satgets. En mintgin vegnan 2 mailänderli ({a}) e 3 brunsli ({b}).',
    [`${U}.tiles.who`]: 'In plattist EFZ',
    [`${U}.tiles.said`]:
      'Ina paraid è 120 cm lada e 90 cm auta. El vul plattas quadratas egalas, uschè grondas sco pussaivel, senza tagliar. La lunghezza dal lateral è il pli grond divisur cuminaivel da 120 e 90: 30 cm. El dovra {count} plattas. Las fugas n’èn betg quintadas qua.',
    [`${U}.gears.who`]: 'Ina polimecanicra EFZ',
    [`${U}.gears.said`]:
      'Duas rodas dentadas sa tschiffan, ina cun 12 dents, l’autra cun 18. Suenter quants dents s’entaupan puspè ils medems dus dents? Suenter il pli pitschen multipel cuminaivel, pia suenter 36 dents. Lura è la roda pitschna sa vieuta trais giadas ({small}) e la gronda duas giadas ({big}).',
    [`${U}.secure.who`]: 'In informaticher EFZ',
    [`${U}.secure.said`]:
      'Colliaziuns segiras, per exempel per l’e-banking, dovran dumbers primars. Multiplitgar dus dumbers primars è simpel: {eq}. Chattar puspè ils dus dumbers primars ord il product è fitg grev, sch’els han tschientaners da cifras. Sin quai sa basa la segirezza.',
  },
}
