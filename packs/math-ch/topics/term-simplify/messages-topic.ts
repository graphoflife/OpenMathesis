/**
 * Messages of the lessons for term.write, term.evaluate, term.mul and the
 * second term.collect lesson, the topic summary and the "Wozu?" cards.
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

const frQ = (s: string) => `«${NBSP}${s}${NBSP}»`

export const topicMessages: Messages = {
  'de-CH': {
    'term.write.lesson.number-first':
      'Ein Term beschreibt eine Rechnung, die für jede Zahl gilt. Sag die Rechnung zuerst mit 10: «5 weniger als 10» ist {eq}. Dann schreibst du dieselbe Rechnung mit {x}: {term}. Prüfe am Schluss: Gibt dein Term für {check} wieder 5?',
    'term.write.lesson.structure':
      'Quadrate aus Hölzchen in einer Reihe brauchen 4, 7, 10, … Hölzchen. Das erste Quadrat braucht 4, jedes weitere 3: {a}. Oder: 1 Hölzchen am Anfang und 3 für jedes Quadrat: {b}. Beide Terme zählen dieselben Hölzchen, also sind sie gleichwertig.',
    'term.evaluate.lesson.brackets':
      'Setze die Zahl immer in Klammern ein und rechne dann. {term} für {v1}: {eq1}. Für {v2}: {eq2}. Die Klammer hält das Minus bei der Zahl.',
    'term.collect.lesson.test':
      'Ist {left} dasselbe wie {right}? Teste mit {values}: {eq1}, aber {eq2}. Die Werte sind verschieden, also sind die Terme nicht gleichwertig.',
    'term.collect.lesson.test-own':
      'Mit demselben Test prüfst du dein eigenes Ergebnis, zum Beispiel {eq}. Für {value}: {eq1} und {eq2}. Gleiche Werte beweisen nichts, aber verschiedene Werte zeigen sicher einen Fehler. Nimm Zahlen wie 3 oder 5, nicht 0, 1 oder 2.',
    'term.mul.lesson.rectangle':
      '{prod} ist die Fläche eines Rechtecks. Es besteht aus {nums} kleinen Rechtecken mit der Fläche {ab}. Zahlen mal Zahlen, Variablen mal Variablen: {eq}.',
    'term.mul.lesson.power':
      'Gleiche Variablen ergeben eine Potenz: {sq}. Ein Rechteck mit den Seiten {long} und {short} besteht aus zwei Quadraten: {eq}.',
    'term.simplify.summary.heading.write': 'Terme aufstellen',
    'term.simplify.summary.write':
      'Sag die Rechnung zuerst mit einer Zahl, dann mit der Variablen. Was zuerst gerechnet wird, kommt in Klammern: «5 weniger als {x}», «das Doppelte der Summe von {x} und 3», «3 mehr als das Doppelte von {x}».',
    'term.simplify.summary.sequence':
      'Figurenfolge 4, 7, 10, …: Jede Figur hat 3 Hölzchen mehr. Figur {n} hat {term} Hölzchen. Anders gezählt: {other}. Beide Terme sind gleichwertig.',
    'term.simplify.summary.heading.evaluate': 'Den Wert eines Terms berechnen',
    'term.simplify.summary.evaluate':
      'Setze die Zahl in Klammern ein, dann rechne. {term} für {value}:',
    'term.simplify.summary.heading.collect': 'Zusammenfassen',
    'term.simplify.summary.collect':
      'Fasse nur gleichartige Summanden zusammen: gleiche Variablen mit gleichen Hochzahlen. Jeder Summand nimmt sein Vorzeichen mit. Eine Variable und eine Zahl bleiben getrennt.',
    'term.simplify.summary.test':
      'Prüfe mit einer Zahl, zum Beispiel mit {values}: Der Term vorher und nachher muss denselben Wert geben. Nimm nicht 0, 1 oder 2.',
    'term.simplify.summary.heading.mul': 'Produkte',
    'term.simplify.summary.mul':
      'Zahlen mal Zahlen, Variablen mal Variablen. Gleiche Variablen ergeben eine Potenz. Das Vorzeichen bestimmst du zuerst.',
    'term.simplify.summary.rectangle':
      'Das Rechteck {a} mal {b} besteht aus 12 kleinen Rechtecken, also {term}.',
    'term.simplify.summary.word.term': 'Term',
    'term.simplify.summary.word.term.meaning':
      'Eine Rechnung mit Zahlen, Variablen, Rechenzeichen und Klammern.',
    'term.simplify.summary.word.variable': 'Variable',
    'term.simplify.summary.word.variable.meaning': 'Ein Buchstabe, der für eine Zahl steht.',
    'term.simplify.summary.word.value': 'Termwert',
    'term.simplify.summary.word.value.meaning':
      'Die Zahl, die herauskommt, wenn du für jede Variable eine Zahl einsetzt.',
    'term.simplify.summary.word.like': 'gleichartige Summanden',
    'term.simplify.summary.word.like.meaning':
      'Summanden mit derselben Variablen und derselben Hochzahl. Nur sie kannst du zusammenfassen.',
    'term.simplify.summary.word.equivalent': 'gleichwertig',
    'term.simplify.summary.word.equivalent.meaning':
      'Zwei Terme sind gleichwertig, wenn sie für jede Zahl denselben Wert haben.',
    'term.simplify.summary.word.coefficient': 'Koeffizient',
    'term.simplify.summary.word.coefficient.meaning':
      'Die Zahl vor der Variablen. Steht keine Zahl da, ist es 1.',
    'term.simplify.use.club.who': 'Im Sportverein',
    'term.simplify.use.club.said':
      'Der Kassier rechnet die Jahresbeiträge mit einer Tabellenkalkulation. In jeder Zeile steht derselbe Term: {term} Franken für {g} Trainingsgruppen.',
    'term.simplify.use.club.groups': 'Trainingsgruppen',
    'term.simplify.use.club.fee': 'Jahresbeitrag',
    'term.simplify.use.tables.who': 'Ein Restaurationsfachmann EFZ',
    'term.simplify.use.tables.said':
      'Für eine Gruppe stellt er quadratische Tische in eine Reihe. {n} Tische bieten {term} Plätze: an jedem Tisch 2, dazu je einer an den Enden. Für {guests} Gäste braucht er {tables} Tische.',
    'term.simplify.use.tables.count': 'Tische',
    'term.simplify.use.tables.seats': 'Plätze',
    'term.simplify.use.tiles.who': 'Eine Plattenlegerin EFZ',
    'term.simplify.use.tiles.said':
      'Um einen quadratischen Boden aus {n} mal {n} Platten legt sie einen Rand aus gleich grossen Platten. Dafür braucht sie {term} Platten, bei {side} mal {side} also {border}.',
    'term.simplify.use.tiles.side': 'Platten pro Seite',
    'term.simplify.use.tiles.inner': 'Platten im Boden',
    'term.simplify.use.tiles.border': 'Randplatten',
    'term.simplify.use.plan.who': 'Eine Informatikerin EFZ, Applikationsentwicklung',
    'term.simplify.use.plan.said':
      'In einer App zeigt sie den Preis eines Handyabos an. Ihr Code rechnet mit einem Term, zum Beispiel {term} Franken für {g} GB Daten im Monat. Ändert sich ein Preis, ändert sie nur eine Zahl im Term.',
    'term.simplify.use.plan.data': 'GB Daten',
    'term.simplify.use.plan.price': 'Preis pro Monat',
    'term.simplify.use.later.who': 'Weiter in der Mathematik',
    'term.simplify.use.later.said':
      'Produkte von Termen brauchst du beim Ausmultiplizieren von Klammern, bei den binomischen Formeln, bei den Potenzgesetzen und in Formeln für Flächen und Volumen. Das Volumen eines Würfels mit der Kante {a} ist {cube}.',
  },
  'fr-CH': {
    'term.write.lesson.number-first': `Une expression décrit un calcul valable pour chaque nombre. Dis d’abord le calcul avec 10${NBSP}: ${frQ('5 de moins que 10')}, c’est {eq}. Écris ensuite le même calcul avec {x}${NBSP}: {term}. Vérifie à la fin${NBSP}: ton expression donne-t-elle de nouveau 5 pour {check}${NNBSP}?`,
    'term.write.lesson.structure': `Des carrés d’allumettes en rangée demandent 4, 7, 10, … allumettes. Le premier carré en demande 4, chaque carré suivant 3${NBSP}: {a}. Ou bien${NBSP}: 1 allumette au départ et 3 pour chaque carré${NBSP}: {b}. Les deux expressions comptent les mêmes allumettes, elles sont donc équivalentes.`,
    'term.evaluate.lesson.brackets': `Remplace toujours la lettre par le nombre entre parenthèses, puis calcule. {term} pour {v1}${NBSP}: {eq1}. Pour {v2}${NBSP}: {eq2}. La parenthèse garde le moins avec le nombre.`,
    'term.collect.lesson.test': `{left} est-il égal à {right}${NNBSP}? Vérifie avec {values}${NBSP}: {eq1}, mais {eq2}. Les valeurs sont différentes, donc les expressions ne sont pas équivalentes.`,
    'term.collect.lesson.test-own': `Avec le même test, tu vérifies ton propre résultat, par exemple {eq}. Pour {value}${NBSP}: {eq1} et {eq2}. Des valeurs égales ne prouvent rien, mais des valeurs différentes montrent à coup sûr une erreur. Prends des nombres comme 3 ou 5, pas 0, 1 ou 2.`,
    'term.mul.lesson.rectangle': `{prod} est l’aire d’un rectangle. Il se compose de {nums} petits rectangles d’aire {ab}. Les nombres entre eux, les lettres entre elles${NBSP}: {eq}.`,
    'term.mul.lesson.power': `Des lettres égales donnent une puissance${NBSP}: {sq}. Un rectangle de côtés {long} et {short} se compose de deux carrés${NBSP}: {eq}.`,
    'term.simplify.summary.heading.write': 'Écrire une expression',
    'term.simplify.summary.write': `Dis d’abord le calcul avec un nombre, puis avec la lettre. Ce qui se calcule en premier se met entre parenthèses${NBSP}: ${frQ('5 de moins que {x}')}, ${frQ('le double de la somme de {x} et de 3')}, ${frQ('3 de plus que le double de {x}')}.`,
    'term.simplify.summary.sequence': `Suite de figures 4, 7, 10, …${NBSP}: chaque figure a 3 allumettes de plus. La figure {n} en a {term}. Comptées autrement${NBSP}: {other}. Les deux expressions sont équivalentes.`,
    'term.simplify.summary.heading.evaluate': 'Calculer la valeur d’une expression',
    'term.simplify.summary.evaluate': `Remplace la lettre par le nombre entre parenthèses, puis calcule. {term} pour {value}${NBSP}:`,
    'term.simplify.summary.heading.collect': 'Réduire',
    'term.simplify.summary.collect': `Ne réduis que les termes semblables${NBSP}: mêmes lettres avec les mêmes exposants. Chaque terme garde son signe. Une lettre et un nombre restent séparés.`,
    'term.simplify.summary.test': `Vérifie avec un nombre, par exemple avec {values}${NBSP}: l’expression avant et après doit donner la même valeur. Ne prends pas 0, 1 ou 2.`,
    'term.simplify.summary.heading.mul': 'Produits',
    'term.simplify.summary.mul':
      'Les nombres entre eux, les lettres entre elles. Des lettres égales donnent une puissance. Le signe se détermine en premier.',
    'term.simplify.summary.rectangle':
      'Le rectangle {a} sur {b} se compose de 12 petits rectangles, donc {term}.',
    'term.simplify.summary.word.term': 'expression (littérale)',
    'term.simplify.summary.word.term.meaning':
      'Un calcul avec des nombres, des lettres, des signes d’opération et des parenthèses.',
    'term.simplify.summary.word.variable': 'variable',
    'term.simplify.summary.word.variable.meaning': 'Une lettre qui représente un nombre.',
    'term.simplify.summary.word.value': 'valeur',
    'term.simplify.summary.word.value.meaning':
      'Le nombre obtenu quand tu remplaces chaque lettre par un nombre.',
    'term.simplify.summary.word.like': 'termes semblables',
    'term.simplify.summary.word.like.meaning':
      'Des termes avec la même lettre et le même exposant. Eux seuls peuvent être réduits.',
    'term.simplify.summary.word.equivalent': 'équivalent',
    'term.simplify.summary.word.equivalent.meaning':
      'Deux expressions sont équivalentes si elles ont la même valeur pour chaque nombre.',
    'term.simplify.summary.word.coefficient': 'coefficient',
    'term.simplify.summary.word.coefficient.meaning':
      'Le nombre devant la lettre. S’il n’y en a pas, c’est 1.',
    'term.simplify.use.club.who': 'Au club de sport',
    'term.simplify.use.club.said': `Le caissier calcule les cotisations annuelles avec un tableur. Chaque ligne contient la même expression${NBSP}: {term} francs pour {g} groupes d’entraînement.`,
    'term.simplify.use.club.groups': 'Groupes d’entraînement',
    'term.simplify.use.club.fee': 'Cotisation annuelle',
    'term.simplify.use.tables.who': 'Un spécialiste en restauration CFC',
    'term.simplify.use.tables.said': `Pour un groupe, il place des tables carrées en rangée. {n} tables offrent {term} places${NBSP}: 2 à chaque table, plus une à chaque bout. Pour {guests} personnes, il lui faut {tables} tables.`,
    'term.simplify.use.tables.count': 'Tables',
    'term.simplify.use.tables.seats': 'Places',
    'term.simplify.use.tiles.who': 'Une carreleuse CFC',
    'term.simplify.use.tiles.said':
      'Autour d’un sol carré de {n} sur {n} carreaux, elle pose une bordure de carreaux de même taille. Il lui faut {term} carreaux, donc {border} pour {side} sur {side}.',
    'term.simplify.use.tiles.side': 'Carreaux par côté',
    'term.simplify.use.tiles.inner': 'Carreaux du sol',
    'term.simplify.use.tiles.border': 'Carreaux de bordure',
    'term.simplify.use.plan.who': 'Une informaticienne CFC, développement d’applications',
    'term.simplify.use.plan.said':
      'Dans une application, elle affiche le prix d’un abonnement de téléphone mobile. Son code calcule avec une expression, par exemple {term} francs pour {g} Go de données par mois. Si un prix change, elle ne change qu’un nombre dans l’expression.',
    'term.simplify.use.plan.data': 'Go de données',
    'term.simplify.use.plan.price': 'Prix par mois',
    'term.simplify.use.later.who': 'Pour la suite des maths',
    'term.simplify.use.later.said':
      'Les produits d’expressions servent à développer des parenthèses, pour les identités remarquables, les règles des puissances et les formules d’aires et de volumes. Le volume d’un cube d’arête {a} est {cube}.',
  },
  'it-CH': {
    'term.write.lesson.number-first':
      'Un’espressione descrive un calcolo valido per ogni numero. Di’ prima il calcolo con 10: «10 diminuito di 5» è {eq}. Poi scrivi lo stesso calcolo con {x}: {term}. Alla fine verifica: la tua espressione dà di nuovo 5 per {check}?',
    'term.write.lesson.structure':
      'Quadrati di fiammiferi in fila richiedono 4, 7, 10, … fiammiferi. Il primo quadrato ne richiede 4, ogni quadrato successivo 3: {a}. Oppure: 1 fiammifero all’inizio e 3 per ogni quadrato: {b}. Le due espressioni contano gli stessi fiammiferi, quindi sono equivalenti.',
    'term.evaluate.lesson.brackets':
      'Sostituisci sempre la lettera con il numero tra parentesi, poi calcola. {term} per {v1}: {eq1}. Per {v2}: {eq2}. La parentesi tiene il meno insieme al numero.',
    'term.collect.lesson.test':
      '{left} è uguale a {right}? Prova con {values}: {eq1}, ma {eq2}. I valori sono diversi, quindi le espressioni non sono equivalenti.',
    'term.collect.lesson.test-own':
      'Con la stessa prova verifichi il tuo risultato, per esempio {eq}. Per {value}: {eq1} e {eq2}. Valori uguali non dimostrano nulla, ma valori diversi mostrano di sicuro un errore. Usa numeri come 3 o 5, non 0, 1 o 2.',
    'term.mul.lesson.rectangle':
      '{prod} è l’area di un rettangolo. È composto da {nums} rettangoli piccoli di area {ab}. I numeri con i numeri, le lettere con le lettere: {eq}.',
    'term.mul.lesson.power':
      'Lettere uguali danno una potenza: {sq}. Un rettangolo di lati {long} e {short} è composto da due quadrati: {eq}.',
    'term.simplify.summary.heading.write': 'Scrivere un’espressione',
    'term.simplify.summary.write':
      'Di’ prima il calcolo con un numero, poi con la lettera. Ciò che si calcola per primo va tra parentesi: «{x} diminuito di 5», «il doppio della somma di {x} e 3», «il doppio di {x} aumentato di 3».',
    'term.simplify.summary.sequence':
      'Successione di figure 4, 7, 10, …: ogni figura ha 3 fiammiferi in più. La figura {n} ne ha {term}. Contati in un altro modo: {other}. Le due espressioni sono equivalenti.',
    'term.simplify.summary.heading.evaluate': 'Calcolare il valore di un’espressione',
    'term.simplify.summary.evaluate':
      'Sostituisci la lettera con il numero tra parentesi, poi calcola. {term} per {value}:',
    'term.simplify.summary.heading.collect': 'Ridurre',
    'term.simplify.summary.collect':
      'Riduci solo i termini simili: stesse lettere con gli stessi esponenti. Ogni termine porta con sé il suo segno. Una lettera e un numero restano separati.',
    'term.simplify.summary.test':
      'Verifica con un numero, per esempio con {values}: l’espressione prima e dopo deve dare lo stesso valore. Non usare 0, 1 o 2.',
    'term.simplify.summary.heading.mul': 'Prodotti',
    'term.simplify.summary.mul':
      'I numeri con i numeri, le lettere con le lettere. Lettere uguali danno una potenza. Il segno si stabilisce per primo.',
    'term.simplify.summary.rectangle':
      'Il rettangolo {a} per {b} è composto da 12 rettangoli piccoli, quindi {term}.',
    'term.simplify.summary.word.term': 'espressione (letterale)',
    'term.simplify.summary.word.term.meaning':
      'Un calcolo con numeri, lettere, segni di operazione e parentesi.',
    'term.simplify.summary.word.variable': 'variabile',
    'term.simplify.summary.word.variable.meaning': 'Una lettera che sta per un numero.',
    'term.simplify.summary.word.value': 'valore (numerico)',
    'term.simplify.summary.word.value.meaning':
      'Il numero che ottieni quando sostituisci ogni lettera con un numero.',
    'term.simplify.summary.word.like': 'termini simili',
    'term.simplify.summary.word.like.meaning':
      'Termini con la stessa lettera e lo stesso esponente. Solo questi si possono ridurre.',
    'term.simplify.summary.word.equivalent': 'equivalente',
    'term.simplify.summary.word.equivalent.meaning':
      'Due espressioni sono equivalenti se hanno lo stesso valore per ogni numero.',
    'term.simplify.summary.word.coefficient': 'coefficiente',
    'term.simplify.summary.word.coefficient.meaning':
      'Il numero davanti alla lettera. Se non c’è un numero, è 1.',
    'term.simplify.use.club.who': 'Nella società sportiva',
    'term.simplify.use.club.said':
      'Il cassiere calcola le quote annuali con un foglio di calcolo. Ogni riga contiene la stessa espressione: {term} franchi per {g} gruppi di allenamento.',
    'term.simplify.use.club.groups': 'Gruppi di allenamento',
    'term.simplify.use.club.fee': 'Quota annuale',
    'term.simplify.use.tables.who': 'Un impiegato di ristorazione AFC',
    'term.simplify.use.tables.said':
      'Per un gruppo mette tavoli quadrati in fila. {n} tavoli offrono {term} posti: 2 a ogni tavolo, più uno a ogni estremità. Per {guests} ospiti gli servono {tables} tavoli.',
    'term.simplify.use.tables.count': 'Tavoli',
    'term.simplify.use.tables.seats': 'Posti',
    'term.simplify.use.tiles.who': 'Una piastrellista AFC',
    'term.simplify.use.tiles.said':
      'Attorno a un pavimento quadrato di {n} per {n} piastrelle posa un bordo di piastrelle uguali. Le servono {term} piastrelle, quindi {border} per {side} per {side}.',
    'term.simplify.use.tiles.side': 'Piastrelle per lato',
    'term.simplify.use.tiles.inner': 'Piastrelle del pavimento',
    'term.simplify.use.tiles.border': 'Piastrelle del bordo',
    'term.simplify.use.plan.who': 'Un’informatica AFC, sviluppo di applicazioni',
    'term.simplify.use.plan.said':
      'In un’app mostra il prezzo di un abbonamento per il cellulare. Il suo codice calcola con un’espressione, per esempio {term} franchi per {g} GB di dati al mese. Se un prezzo cambia, lei cambia solo un numero nell’espressione.',
    'term.simplify.use.plan.data': 'GB di dati',
    'term.simplify.use.plan.price': 'Prezzo al mese',
    'term.simplify.use.later.who': 'Avanti in matematica',
    'term.simplify.use.later.said':
      'I prodotti di espressioni servono per sviluppare le parentesi, per i prodotti notevoli, per le regole delle potenze e nelle formule di aree e volumi. Il volume di un cubo di spigolo {a} è {cube}.',
  },
  en: {
    'term.write.lesson.number-first':
      'A term describes a calculation that works for every number. First say the calculation with 10: “5 less than 10” is {eq}. Then write the same calculation with {x}: {term}. Check at the end: does your term give 5 again for {check}?',
    'term.write.lesson.structure':
      'Squares of matchsticks in a row need 4, 7, 10, … matchsticks. The first square needs 4, each further square 3: {a}. Or: 1 matchstick at the start and 3 for each square: {b}. Both terms count the same matchsticks, so they are equivalent.',
    'term.evaluate.lesson.brackets':
      'Always put the number in brackets in place of the letter, then work it out. {term} for {v1}: {eq1}. For {v2}: {eq2}. The brackets keep the minus with the number.',
    'term.collect.lesson.test':
      'Is {left} the same as {right}? Test with {values}: {eq1}, but {eq2}. The values differ, so the terms are not equivalent.',
    'term.collect.lesson.test-own':
      'The same test checks your own result, for example {eq}. For {value}: {eq1} and {eq2}. Equal values prove nothing, but different values always show a mistake. Take numbers like 3 or 5, not 0, 1 or 2.',
    'term.mul.lesson.rectangle':
      '{prod} is the area of a rectangle. It is made of {nums} small rectangles of area {ab}. Numbers with numbers, letters with letters: {eq}.',
    'term.mul.lesson.power':
      'Equal letters make a power: {sq}. A rectangle with the sides {long} and {short} is made of two squares: {eq}.',
    'term.simplify.summary.heading.write': 'Writing terms',
    'term.simplify.summary.write':
      'Say the calculation with a number first, then with the letter. What is worked out first goes in brackets: “5 less than {x}”, “twice the sum of {x} and 3”, “3 more than twice {x}”.',
    'term.simplify.summary.sequence':
      'Figure sequence 4, 7, 10, …: each figure has 3 matchsticks more. Figure {n} has {term}. Counted another way: {other}. The two terms are equivalent.',
    'term.simplify.summary.heading.evaluate': 'The value of a term',
    'term.simplify.summary.evaluate':
      'Put the number in brackets in place of the letter, then work it out. {term} for {value}:',
    'term.simplify.summary.heading.collect': 'Collecting like terms',
    'term.simplify.summary.collect':
      'Only collect like terms: the same letters with the same powers. Each term keeps the sign in front of it. A letter and a number stay apart.',
    'term.simplify.summary.test':
      'Check with a number, for example with {values}: the term before and after must give the same value. Do not use 0, 1 or 2.',
    'term.simplify.summary.heading.mul': 'Products',
    'term.simplify.summary.mul':
      'Numbers with numbers, letters with letters. Equal letters make a power. Work out the sign first.',
    'term.simplify.summary.rectangle':
      'The rectangle {a} by {b} is made of 12 small rectangles, so {term}.',
    'term.simplify.summary.word.term': 'term (expression)',
    'term.simplify.summary.word.term.meaning':
      'A calculation with numbers, letters, operation signs and brackets.',
    'term.simplify.summary.word.variable': 'variable',
    'term.simplify.summary.word.variable.meaning': 'A letter that stands for a number.',
    'term.simplify.summary.word.value': 'value of a term',
    'term.simplify.summary.word.value.meaning':
      'The number you get when you put a number in for each letter.',
    'term.simplify.summary.word.like': 'like terms',
    'term.simplify.summary.word.like.meaning':
      'Terms with the same letter and the same power. Only these can be collected.',
    'term.simplify.summary.word.equivalent': 'equivalent',
    'term.simplify.summary.word.equivalent.meaning':
      'Two terms are equivalent if they have the same value for every number.',
    'term.simplify.summary.word.coefficient': 'coefficient',
    'term.simplify.summary.word.coefficient.meaning':
      'The number in front of the letter. If there is none, it is 1.',
    'term.simplify.use.club.who': 'At the sports club',
    'term.simplify.use.club.said':
      'The treasurer works out the yearly fees in a spreadsheet. Every row holds the same term: {term} francs for {g} training groups.',
    'term.simplify.use.club.groups': 'Training groups',
    'term.simplify.use.club.fee': 'Yearly fee',
    'term.simplify.use.tables.who': 'A restaurant specialist (EFZ)',
    'term.simplify.use.tables.said':
      'For a group he puts square tables together in a row. {n} tables seat {term} people: 2 at each table, plus one at each end. For {guests} guests he needs {tables} tables.',
    'term.simplify.use.tables.count': 'Tables',
    'term.simplify.use.tables.seats': 'Seats',
    'term.simplify.use.tiles.who': 'A tiler (EFZ)',
    'term.simplify.use.tiles.said':
      'Around a square floor of {n} by {n} tiles she lays a border of tiles of the same size. She needs {term} tiles, so {border} for {side} by {side}.',
    'term.simplify.use.tiles.side': 'Tiles per side',
    'term.simplify.use.tiles.inner': 'Floor tiles',
    'term.simplify.use.tiles.border': 'Border tiles',
    'term.simplify.use.plan.who': 'An IT specialist in application development (EFZ)',
    'term.simplify.use.plan.said':
      'In an app she shows the price of a mobile plan. Her code works with a term, for example {term} francs for {g} GB of data a month. When a price changes, she changes only one number in the term.',
    'term.simplify.use.plan.data': 'GB of data',
    'term.simplify.use.plan.price': 'Price per month',
    'term.simplify.use.later.who': 'Further in mathematics',
    'term.simplify.use.later.said':
      'Products of terms are needed to expand brackets, for the binomial formulas, for the power laws and in formulas for areas and volumes. The volume of a cube with edge {a} is {cube}.',
  },
  rm: {
    'term.write.lesson.number-first':
      'In term descriva in quint che vala per mintga dumber. Di l’emprim il quint cun 10: «5 pli pauc che 10» è {eq}. Lura scrivas ti il medem quint cun {x}: {term}. Emprova la fin: Dat tes term puspè 5 per {check}?',
    'term.write.lesson.structure':
      'Quadrats da zulpers en ina retscha dovran 4, 7, 10, … zulpers. L’emprim quadrat dovra 4, mintga ulteriur quadrat 3: {a}. U: 1 zulper al cumenzament e 3 per mintga quadrat: {b}. Omadus terms dumbran ils medems zulpers, pia èn els equivalents.',
    'term.evaluate.lesson.brackets':
      'Metta adina il dumber en parantesas empè da la letra, lura quinta. {term} per {v1}: {eq1}. Per {v2}: {eq2}. La parantesa tegna il minus tar il dumber.',
    'term.collect.lesson.test':
      'È {left} il medem sco {right}? Emprova cun {values}: {eq1}, ma {eq2}. Las valurs èn differentas, pia na èn ils terms betg equivalents.',
    'term.collect.lesson.test-own':
      'Cun il medem test emprovas ti tes agen resultat, per exempel {eq}. Per {value}: {eq1} e {eq2}. Valurs medemas na cumprovan nagut, ma valurs differentas mussan segir in sbagl. Prenda dumbers sco 3 u 5, betg 0, 1 u 2.',
    'term.mul.lesson.rectangle':
      '{prod} è la surfatscha d’in rectangel. El consista da {nums} pitschens rectangels cun la surfatscha {ab}. Dumbers giada dumbers, variablas giada variablas: {eq}.',
    'term.mul.lesson.power':
      'Medemas variablas dattan ina potenza: {sq}. In rectangel cun las varts {long} e {short} consista da dus quadrats: {eq}.',
    'term.simplify.summary.heading.write': 'Scriver terms',
    'term.simplify.summary.write':
      'Di l’emprim il quint cun in dumber, lura cun la variabla. Quai che vegn quintà l’emprim, vegn en parantesas: «5 pli pauc che {x}», «il dubel da la summa da {x} e 3», «3 dapli che il dubel da {x}».',
    'term.simplify.summary.sequence':
      'Successiun da figuras 4, 7, 10, …: Mintga figura ha 3 zulpers dapli. La figura {n} ha {term}. Dumbrà autramain: {other}. Omadus terms èn equivalents.',
    'term.simplify.summary.heading.evaluate': 'Quintar la valur d’in term',
    'term.simplify.summary.evaluate':
      'Metta il dumber en parantesas empè da la variabla, lura quinta. {term} per {value}:',
    'term.simplify.summary.heading.collect': 'Resumar',
    'term.simplify.summary.collect':
      'Resuma mo summands sumegliants: medemas variablas cun ils medems exponents. Mintga summand prenda cun ses segn. Ina variabla ed in dumber restan separads.',
    'term.simplify.summary.test':
      'Emprova cun in dumber, per exempel cun {values}: Il term avant e suenter sto dar la medema valur. Na prenda betg 0, 1 u 2.',
    'term.simplify.summary.heading.mul': 'Products',
    'term.simplify.summary.mul':
      'Dumbers giada dumbers, variablas giada variablas. Medemas variablas dattan ina potenza. Il segn fixeschas ti l’emprim.',
    'term.simplify.summary.rectangle':
      'Il rectangel {a} giada {b} consista da 12 pitschens rectangels, pia {term}.',
    'term.simplify.summary.word.term': 'term',
    'term.simplify.summary.word.term.meaning':
      'In quint cun dumbers, variablas, segns da calcul e parantesas.',
    'term.simplify.summary.word.variable': 'variabla',
    'term.simplify.summary.word.variable.meaning': 'Ina letra che stat per in dumber.',
    'term.simplify.summary.word.value': 'valur dal term',
    'term.simplify.summary.word.value.meaning':
      'Il dumber che resulta, sche ti remplazzas mintga variabla cun in dumber.',
    'term.simplify.summary.word.like': 'summands sumegliants',
    'term.simplify.summary.word.like.meaning':
      'Summands cun la medema variabla ed il medem exponent. Mo quels pos ti resumar.',
    'term.simplify.summary.word.equivalent': 'equivalent',
    'term.simplify.summary.word.equivalent.meaning':
      'Dus terms èn equivalents, sch’els han la medema valur per mintga dumber.',
    'term.simplify.summary.word.coefficient': 'coefficient',
    'term.simplify.summary.word.coefficient.meaning':
      'Il dumber avant la variabla. Sch’i na stat nagin dumber, è el 1.',
    'term.simplify.use.club.who': 'En la societad da sport',
    'term.simplify.use.club.said':
      'Il cassier quinta las contribuziuns annualas cun ina tabella. En mintga lingia stat il medem term: {term} francs per {g} gruppas da trenament.',
    'term.simplify.use.club.groups': 'Gruppas da trenament',
    'term.simplify.use.club.fee': 'Contribuziun annuala',
    'term.simplify.use.tables.who': 'In specialist da restauraziun EFZ',
    'term.simplify.use.tables.said':
      'Per ina gruppa metta el maisas quadratas en ina retscha. {n} maisas dattan {term} plazzas: 2 a mintga maisa e plus ina a mintga fin. Per {guests} giasts dovra el {tables} maisas.',
    'term.simplify.use.tables.count': 'Maisas',
    'term.simplify.use.tables.seats': 'Plazzas',
    'term.simplify.use.tiles.who': 'Ina plattenadra EFZ',
    'term.simplify.use.tiles.said':
      'Enturn in fundament quadratic da {n} giada {n} plattas metta ella in rom da plattas da la medema grondezza. Ella dovra {term} plattas, pia {border} per {side} giada {side}.',
    'term.simplify.use.tiles.side': 'Plattas per vart',
    'term.simplify.use.tiles.inner': 'Plattas dal fundament',
    'term.simplify.use.tiles.border': 'Plattas dal rom',
    'term.simplify.use.plan.who': 'Ina informaticra EFZ, svilup d’applicaziuns',
    'term.simplify.use.plan.said':
      'En ina app mussa ella il pretsch d’in abunament da telefonin. Ses code quinta cun in term, per exempel {term} francs per {g} GB datas il mais. Sch’in pretsch sa mida, mida ella mo in dumber en il term.',
    'term.simplify.use.plan.data': 'GB datas',
    'term.simplify.use.plan.price': 'Pretsch per mais',
    'term.simplify.use.later.who': 'Vinavant en la matematica',
    'term.simplify.use.later.said':
      'Products da terms dovras ti per multiplitgar ora parantesas, per las formlas binomicas, per las leschas da las potenzas ed en formlas per surfatschas e volumens. Il volumen d’in cubus cun l’ur {a} è {cube}.',
  },
}
