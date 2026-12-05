/**
 * Messages of the skill term.write (theory.md sections 5, 6, 7 and 8 E, F).
 * Phrases are authored per locale: word order differs between languages
 * (section 7). Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

const deFold = '{k, plural, =2 {das Doppelte} =3 {das Dreifache} other {das #-Fache}}'
const frFold = '{k, plural, =2 {le double de {x}} =3 {le triple de {x}} other {# fois {x}}}'
const itFold = '{k, plural, =2 {il doppio di {x}} =3 {il triplo di {x}} other {# volte {x}}}'
const enFold = '{k, plural, =2 {twice {x}} other {# times {x}}}'
const rmFold = '{k, plural, =2 {il dubel da {x}} other {# giadas {x}}}'
const frQ = (s: string) => `«${NBSP}${s}${NBSP}»`

export const writeMessages: Messages = {
  'de-CH': {
    'term.write.phrase.more': '{d} mehr als {x}',
    'term.write.phrase.less': '{d} weniger als {x}',
    'term.write.phrase.subtract': '{d} subtrahiert von {x}',
    'term.write.phrase.times': `${deFold} von {x}`,
    'term.write.phrase.div': '{x} geteilt durch {k}',
    'term.write.phrase.sum': 'die Summe von {x} und {d}',
    'term.write.phrase.diff': 'die Differenz von {x} und {d}',
    'term.write.phrase.product': 'das Produkt von {k} und {x}',
    'term.write.phrase.k-sum': `${deFold} der Summe von {x} und {d}`,
    'term.write.phrase.k-diff': `${deFold} der Differenz von {x} und {d}`,
    'term.write.phrase.sum-div': 'die Summe von {x} und {d}, geteilt durch {k}',
    'term.write.phrase.less-times': `{d} weniger als ${deFold} von {x}`,
    'term.write.phrase.times-plus': `{d} mehr als ${deFold} von {x}`,
    'term.write.prompt.words': 'Schreibe als Term: «{phrase}»',
    'term.write.prompt.price.ride':
      'An der Chilbi kostet der Eintritt {base} Fr. und jede Fahrt {rate} Fr. Schreibe einen Term für die Kosten in Franken bei {n} Fahrten.',
    'term.write.prompt.price.phone':
      'Ein Handyabo kostet {base} Fr. im Monat und dazu {rate} Fr. für jedes GB Daten. Schreibe einen Term für die Kosten in Franken für einen Monat mit {n} GB.',
    'term.write.prompt.price.club':
      'Ein Sportverein verlangt im Jahr {base} Fr. Grundbeitrag und {rate} Fr. für jede Trainingsgruppe. Schreibe einen Term für den Beitrag in Franken bei {n} Trainingsgruppen.',
    'term.write.seq.figures':
      '{ctx, select, sticks {Ein Muster aus Hölzchen} tiles {Ein Muster aus Plättchen} other {Ein Muster aus Punkten}} wächst: Figur 1 hat {a}, Figur 2 hat {b} und Figur 3 hat {c} {ctx, select, sticks {Hölzchen} tiles {Plättchen} other {Punkte}}.',
    'term.write.prompt.seq': '{figures} Schreibe einen Term für die Anzahl in Figur {n}.',
    'term.write.prompt.seq-count':
      '{figures} Wie viele {ctx, select, sticks {Hölzchen} tiles {Plättchen} other {Punkte}} hat Figur {figure}?',
    'term.write.prompt.choose-seq': '{figures} Welcher Term gibt die Anzahl in Figur {n}?',
    'term.write.prompt.choose-words': 'Welcher Term passt zu «{phrase}»?',
    'term.write.prompt.figure':
      'Ein Rechteck hat die Seiten {a} und {b}. Schreibe einen Term für {what, select, perimeter {den Umfang} other {den Flächeninhalt}}.',
    'term.write.step.try': 'Sag es zuerst mit {trial} statt {x}: «{phrase}» ist {calc}.',
    'term.write.step.brackets': 'Was zuerst gerechnet wird, kommt in Klammern: {part}.',
    'term.write.step.letter': 'Schreibe dieselbe Rechnung mit {x}: {term}',
    'term.write.step.option':
      '{option} gibt {eq}. {same, select, yes {Das passt.} other {Das passt nicht.}}',
    'term.write.step.choose': 'Also passt {option}.',
    'term.write.step.table':
      'Figur 1 hat {a}, Figur 2 hat {b}, Figur 3 hat {c}. Von Figur zu Figur kommen {d} dazu.',
    'term.write.step.back':
      'Rechne von Figur 1 einen Schritt zurück: {eq}. So kommst du auf den Term {term}.',
    'term.write.step.check': 'Probe mit Figur 3: {eq}. Der Term {term} stimmt.',
    'term.write.step.sides': 'Der Umfang ist die Summe der vier Seiten: {sum}',
    'term.write.step.collect':
      'Die Klammern darfst du weglassen, weil nur ein Plus davor steht. Fasse dann gleichartige Summanden zusammen.',
    'term.write.step.area':
      'Flächeninhalt ist Länge mal Breite. Die Seite {side} ist eine Summe, also kommt sie ganz in Klammern: {term}.',
    'term.write.step.parts': 'Du kannst auch die zwei Teilrechtecke addieren: {eq}',
    'term.write.step.price-try':
      '{ctx, select, ride {Bei 10 Fahrten} phone {Mit 10 GB} other {Bei 10 Trainingsgruppen}} rechnest du {calc}.',
    'term.write.step.price-letter': 'Statt 10 steht {n}: {term}',
    'term.write.hint.try': 'Sag es zuerst mit {trial} statt {x}.',
    'term.write.hint.try-value': '«{phrase}» ist {calc}. Schreibe dieselbe Rechnung mit {x}.',
    'term.write.hint.price-try':
      '{ctx, select, ride {Was kosten Eintritt und 10 Fahrten?} phone {Was kostet ein Monat mit 10 GB?} other {Was kostet der Beitrag bei 10 Trainingsgruppen?}}',
    'term.write.hint.price-value':
      'Mit 10 rechnest du {calc}. Schreibe dieselbe Rechnung mit {n} statt 10.',
    'term.write.hint.check': 'Prüfe jeden Term mit Figur 3: Setze {eq} ein.',
    'term.write.hint.check-value': 'Figur 3 hat {count}. Welcher Term gibt für {eq} genau {count}?',
    'term.write.hint.step': 'Wie viele kommen von Figur zu Figur dazu?',
    'term.write.hint.back':
      'Es kommen jedes Mal {d} dazu. Rechne von Figur 1 einen Schritt zurück: {eq}.',
    'term.write.hint.perimeter': 'Der Umfang ist die Summe aller vier Seiten.',
    'term.write.hint.perimeter-sum': 'Schreibe alle vier Seiten auf: {sum}. Fasse dann zusammen.',
    'term.write.hint.area': 'Flächeninhalt eines Rechtecks: Länge mal Breite.',
    'term.write.hint.area-brackets': 'Die Seite {side} ist eine Summe. Sie kommt ganz in Klammern.',
    'term.write.feedback.order-reversed':
      'Teste mit {trial}: «{phrase}» ist {right}. Dein Term gibt {wrong}. Die Reihenfolge der Wörter ist nicht immer die Reihenfolge der Rechnung.',
    'term.write.feedback.brackets-missing':
      'Teste mit {trial}: «{phrase}» ist {right}. Dein Term gibt {wrong}. Was zuerst gerechnet wird, kommt in Klammern.',
    'term.write.feedback.start-as-constant':
      'Prüfe mit Figur 1: {eq}, aber Figur 1 hat {first}. Die feste Zahl im Term gehört zu Figur 0, einen Schritt vor Figur 1.',
    'term.write.feedback.step-as-addend':
      'Bei {term} kommt von Figur zu Figur nur 1 dazu, nicht {d}. Kommen jedes Mal {d} dazu, rechnest du {d}-mal die Figurennummer.',
    'term.write.feedback.brackets-missing-area':
      'Die ganze Seite {side} wird mit {k} multipliziert: {eq}.',
  },
  'fr-CH': {
    'term.write.phrase.more': '{d} de plus que {x}',
    'term.write.phrase.less': '{d} de moins que {x}',
    'term.write.phrase.subtract': '{d} soustrait de {x}',
    'term.write.phrase.times': frFold,
    'term.write.phrase.div': '{x} divisé par {k}',
    'term.write.phrase.sum': 'la somme de {x} et de {d}',
    'term.write.phrase.diff': 'la différence entre {x} et {d}',
    'term.write.phrase.product': 'le produit de {k} et de {x}',
    'term.write.phrase.k-sum':
      '{k, plural, =2 {le double de la somme} =3 {le triple de la somme} other {# fois la somme}} de {x} et de {d}',
    'term.write.phrase.k-diff':
      '{k, plural, =2 {le double de la différence} =3 {le triple de la différence} other {# fois la différence}} entre {x} et {d}',
    'term.write.phrase.sum-div': 'la somme de {x} et de {d}, divisée par {k}',
    'term.write.phrase.less-times': `{d} de moins que ${frFold}`,
    'term.write.phrase.times-plus': `{d} de plus que ${frFold}`,
    'term.write.prompt.words': `Écris sous forme d’expression${NBSP}: ${frQ('{phrase}')}`,
    'term.write.prompt.price.ride':
      'À la fête foraine, l’entrée coûte {base} fr. et chaque tour de manège {rate} fr. Écris une expression pour le prix en francs de {n} tours.',
    'term.write.prompt.price.phone':
      'Un abonnement de téléphone mobile coûte {base} fr. par mois, plus {rate} fr. pour chaque Go de données. Écris une expression pour le prix en francs d’un mois avec {n} Go.',
    'term.write.prompt.price.club':
      'Un club de sport demande par année une cotisation de base de {base} fr. et {rate} fr. pour chaque groupe d’entraînement. Écris une expression pour la cotisation en francs avec {n} groupes.',
    'term.write.seq.figures': `{ctx, select, sticks {Un motif d’allumettes} tiles {Un motif de carreaux} other {Un motif de points}} grandit${NBSP}: la figure 1 a {a} {ctx, select, sticks {allumettes} tiles {carreaux} other {points}}, la figure 2 en a {b} et la figure 3 en a {c}.`,
    'term.write.prompt.seq': '{figures} Écris une expression pour le nombre dans la figure {n}.',
    'term.write.prompt.seq-count': `{figures} Combien {ctx, select, sticks {d’allumettes} tiles {de carreaux} other {de points}} la figure {figure} a-t-elle${NNBSP}?`,
    'term.write.prompt.choose-seq': `{figures} Quelle expression donne le nombre dans la figure {n}${NNBSP}?`,
    'term.write.prompt.choose-words': `Quelle expression correspond à ${frQ('{phrase}')}${NNBSP}?`,
    'term.write.prompt.figure':
      'Un rectangle a les côtés {a} et {b}. Écris une expression pour {what, select, perimeter {son périmètre} other {son aire}}.',
    'term.write.step.try': `Dis-le d’abord avec {trial} à la place de {x}${NBSP}: ${frQ('{phrase}')}, c’est {calc}.`,
    'term.write.step.brackets': `Ce qui se calcule en premier se met entre parenthèses${NBSP}: {part}.`,
    'term.write.step.letter': `Écris le même calcul avec {x}${NBSP}: {term}`,
    'term.write.step.option':
      '{option} donne {eq}. {same, select, yes {Cela convient.} other {Cela ne convient pas.}}',
    'term.write.step.choose': 'C’est donc {option} qui convient.',
    'term.write.step.table':
      'La figure 1 a {a}, la figure 2 {b}, la figure 3 {c}. D’une figure à l’autre, il y en a {d} de plus.',
    'term.write.step.back': `Reviens d’un pas avant la figure 1${NBSP}: {eq}. Tu obtiens ainsi l’expression {term}.`,
    'term.write.step.check': `Vérifie avec la figure 3${NBSP}: {eq}. L’expression {term} est juste.`,
    'term.write.step.sides': `Le périmètre est la somme des quatre côtés${NBSP}: {sum}`,
    'term.write.step.collect':
      'Tu peux enlever les parenthèses, car il n’y a qu’un plus devant. Réduis ensuite les termes semblables.',
    'term.write.step.area': `L’aire, c’est longueur fois largeur. Le côté {side} est une somme, il se met donc tout entier entre parenthèses${NBSP}: {term}.`,
    'term.write.step.parts': `Tu peux aussi additionner les deux rectangles partiels${NBSP}: {eq}`,
    'term.write.step.price-try':
      '{ctx, select, ride {Pour 10 tours} phone {Avec 10 Go} other {Avec 10 groupes}}, tu calcules {calc}.',
    'term.write.step.price-letter': `À la place de 10, il y a {n}${NBSP}: {term}`,
    'term.write.hint.try': 'Dis-le d’abord avec {trial} à la place de {x}.',
    'term.write.hint.try-value': `${frQ('{phrase}')}, c’est {calc}. Écris le même calcul avec {x}.`,
    'term.write.hint.price-try': `{ctx, select, ride {Combien coûtent l’entrée et 10 tours${NNBSP}?} phone {Combien coûte un mois avec 10 Go${NNBSP}?} other {Combien coûte la cotisation avec 10 groupes${NNBSP}?}}`,
    'term.write.hint.price-value':
      'Avec 10, tu calcules {calc}. Écris le même calcul avec {n} à la place de 10.',
    'term.write.hint.check': `Vérifie chaque expression avec la figure 3${NBSP}: pose {eq}.`,
    'term.write.hint.check-value': `La figure 3 en a {count}. Quelle expression donne exactement {count} pour {eq}${NNBSP}?`,
    'term.write.hint.step': `Combien en ajoute-t-on d’une figure à l’autre${NNBSP}?`,
    'term.write.hint.back': `Il y en a {d} de plus à chaque fois. Reviens d’un pas avant la figure 1${NBSP}: {eq}.`,
    'term.write.hint.perimeter': 'Le périmètre est la somme des quatre côtés.',
    'term.write.hint.perimeter-sum': `Écris les quatre côtés${NBSP}: {sum}. Réduis ensuite.`,
    'term.write.hint.area': `Aire d’un rectangle${NBSP}: longueur fois largeur.`,
    'term.write.hint.area-brackets':
      'Le côté {side} est une somme. Il se met tout entier entre parenthèses.',
    'term.write.feedback.order-reversed': `Vérifie avec {trial}${NBSP}: ${frQ('{phrase}')}, c’est {right}. Ton expression donne {wrong}. L’ordre des mots n’est pas toujours l’ordre du calcul.`,
    'term.write.feedback.brackets-missing': `Vérifie avec {trial}${NBSP}: ${frQ('{phrase}')}, c’est {right}. Ton expression donne {wrong}. Ce qui se calcule en premier se met entre parenthèses.`,
    'term.write.feedback.start-as-constant': `Vérifie avec la figure 1${NBSP}: {eq}, mais la figure 1 en a {first}. Le nombre fixe de l’expression appartient à la figure 0, un pas avant la figure 1.`,
    'term.write.feedback.step-as-addend':
      'Avec {term}, on n’ajoute que 1 d’une figure à l’autre, pas {d}. S’il y en a {d} de plus à chaque fois, tu calcules {d} fois le numéro de la figure.',
    'term.write.feedback.brackets-missing-area': `Tout le côté {side} est multiplié par {k}${NBSP}: {eq}.`,
  },
  'it-CH': {
    'term.write.phrase.more': '{x} aumentato di {d}',
    'term.write.phrase.less': '{x} diminuito di {d}',
    'term.write.phrase.subtract': '{d} sottratto da {x}',
    'term.write.phrase.times': itFold,
    'term.write.phrase.div': '{x} diviso {k}',
    'term.write.phrase.sum': 'la somma di {x} e {d}',
    'term.write.phrase.diff': 'la differenza tra {x} e {d}',
    'term.write.phrase.product': 'il prodotto di {k} e {x}',
    'term.write.phrase.k-sum':
      '{k, plural, =2 {il doppio della somma} =3 {il triplo della somma} other {# volte la somma}} di {x} e {d}',
    'term.write.phrase.k-diff':
      '{k, plural, =2 {il doppio della differenza} =3 {il triplo della differenza} other {# volte la differenza}} tra {x} e {d}',
    'term.write.phrase.sum-div': 'la somma di {x} e {d}, divisa per {k}',
    'term.write.phrase.less-times': `${itFold} diminuito di {d}`,
    'term.write.phrase.times-plus': `${itFold} aumentato di {d}`,
    'term.write.prompt.words': 'Scrivi come espressione: «{phrase}»',
    'term.write.prompt.price.ride':
      'Alla fiera il biglietto d’entrata costa {base} fr. e ogni giro {rate} fr. Scrivi un’espressione per il costo in franchi di {n} giri.',
    'term.write.prompt.price.phone':
      'Un abbonamento per il cellulare costa {base} fr. al mese, più {rate} fr. per ogni GB di dati. Scrivi un’espressione per il costo in franchi di un mese con {n} GB.',
    'term.write.prompt.price.club':
      'Una società sportiva chiede ogni anno una quota base di {base} fr. e {rate} fr. per ogni gruppo di allenamento. Scrivi un’espressione per la quota in franchi con {n} gruppi.',
    'term.write.seq.figures':
      '{ctx, select, sticks {Uno schema di fiammiferi} tiles {Uno schema di piastrelle} other {Uno schema di punti}} cresce: la figura 1 ha {a} {ctx, select, sticks {fiammiferi} tiles {piastrelle} other {punti}}, la figura 2 ne ha {b} e la figura 3 ne ha {c}.',
    'term.write.prompt.seq': '{figures} Scrivi un’espressione per il numero nella figura {n}.',
    'term.write.prompt.seq-count':
      '{figures} {ctx, select, sticks {Quanti fiammiferi} tiles {Quante piastrelle} other {Quanti punti}} ha la figura {figure}?',
    'term.write.prompt.choose-seq': '{figures} Quale espressione dà il numero nella figura {n}?',
    'term.write.prompt.choose-words': 'Quale espressione corrisponde a «{phrase}»?',
    'term.write.prompt.figure':
      'Un rettangolo ha i lati {a} e {b}. Scrivi un’espressione per {what, select, perimeter {il perimetro} other {l’area}}.',
    'term.write.step.try': 'Dillo prima con {trial} al posto di {x}: «{phrase}» è {calc}.',
    'term.write.step.brackets': 'Ciò che si calcola per primo va tra parentesi: {part}.',
    'term.write.step.letter': 'Scrivi lo stesso calcolo con {x}: {term}',
    'term.write.step.option':
      '{option} dà {eq}. {same, select, yes {Va bene.} other {Non va bene.}}',
    'term.write.step.choose': 'Quindi va bene {option}.',
    'term.write.step.table':
      'La figura 1 ha {a}, la figura 2 {b}, la figura 3 {c}. Da una figura all’altra se ne aggiungono {d}.',
    'term.write.step.back':
      'Torna indietro di un passo dalla figura 1: {eq}. Così ottieni l’espressione {term}.',
    'term.write.step.check': 'Verifica con la figura 3: {eq}. L’espressione {term} è giusta.',
    'term.write.step.sides': 'Il perimetro è la somma dei quattro lati: {sum}',
    'term.write.step.collect':
      'Puoi togliere le parentesi, perché davanti c’è solo un più. Poi riduci i termini simili.',
    'term.write.step.area':
      'L’area è lunghezza per larghezza. Il lato {side} è una somma, quindi va tutto tra parentesi: {term}.',
    'term.write.step.parts': 'Puoi anche addizionare i due rettangoli parziali: {eq}',
    'term.write.step.price-try':
      '{ctx, select, ride {Con 10 giri} phone {Con 10 GB} other {Con 10 gruppi}} calcoli {calc}.',
    'term.write.step.price-letter': 'Al posto di 10 c’è {n}: {term}',
    'term.write.hint.try': 'Dillo prima con {trial} al posto di {x}.',
    'term.write.hint.try-value': '«{phrase}» è {calc}. Scrivi lo stesso calcolo con {x}.',
    'term.write.hint.price-try':
      '{ctx, select, ride {Quanto costano l’entrata e 10 giri?} phone {Quanto costa un mese con 10 GB?} other {Quanto costa la quota con 10 gruppi?}}',
    'term.write.hint.price-value':
      'Con 10 calcoli {calc}. Scrivi lo stesso calcolo con {n} al posto di 10.',
    'term.write.hint.check': 'Verifica ogni espressione con la figura 3: poni {eq}.',
    'term.write.hint.check-value':
      'La figura 3 ne ha {count}. Quale espressione dà esattamente {count} per {eq}?',
    'term.write.hint.step': 'Quanti se ne aggiungono da una figura all’altra?',
    'term.write.hint.back':
      'Ogni volta se ne aggiungono {d}. Torna indietro di un passo dalla figura 1: {eq}.',
    'term.write.hint.perimeter': 'Il perimetro è la somma dei quattro lati.',
    'term.write.hint.perimeter-sum': 'Scrivi i quattro lati: {sum}. Poi riduci.',
    'term.write.hint.area': 'Area di un rettangolo: lunghezza per larghezza.',
    'term.write.hint.area-brackets': 'Il lato {side} è una somma. Va tutto tra parentesi.',
    'term.write.feedback.order-reversed':
      'Prova con {trial}: «{phrase}» è {right}. La tua espressione dà {wrong}. L’ordine delle parole non è sempre l’ordine del calcolo.',
    'term.write.feedback.brackets-missing':
      'Prova con {trial}: «{phrase}» è {right}. La tua espressione dà {wrong}. Ciò che si calcola per primo va tra parentesi.',
    'term.write.feedback.start-as-constant':
      'Verifica con la figura 1: {eq}, ma la figura 1 ne ha {first}. Il numero fisso dell’espressione appartiene alla figura 0, un passo prima della figura 1.',
    'term.write.feedback.step-as-addend':
      'Con {term} da una figura all’altra si aggiunge solo 1, non {d}. Se ogni volta se ne aggiungono {d}, calcoli {d} volte il numero della figura.',
    'term.write.feedback.brackets-missing-area':
      'Tutto il lato {side} va moltiplicato per {k}: {eq}.',
  },
  en: {
    'term.write.phrase.more': '{d} more than {x}',
    'term.write.phrase.less': '{d} less than {x}',
    'term.write.phrase.subtract': '{d} subtracted from {x}',
    'term.write.phrase.times': enFold,
    'term.write.phrase.div': '{x} divided by {k}',
    'term.write.phrase.sum': 'the sum of {x} and {d}',
    'term.write.phrase.diff': 'the difference of {x} and {d}',
    'term.write.phrase.product': 'the product of {k} and {x}',
    'term.write.phrase.k-sum':
      '{k, plural, =2 {twice the sum} other {# times the sum}} of {x} and {d}',
    'term.write.phrase.k-diff':
      '{k, plural, =2 {twice the difference} other {# times the difference}} of {x} and {d}',
    'term.write.phrase.sum-div': 'the sum of {x} and {d}, divided by {k}',
    'term.write.phrase.less-times': `{d} less than ${enFold}`,
    'term.write.phrase.times-plus': `{d} more than ${enFold}`,
    'term.write.prompt.words': 'Write as a term: “{phrase}”',
    'term.write.prompt.price.ride':
      'At the fair, entry costs CHF {base} and each ride CHF {rate}. Write a term for the cost in francs of {n} rides.',
    'term.write.prompt.price.phone':
      'A mobile plan costs CHF {base} a month plus CHF {rate} for each GB of data. Write a term for the cost in francs of a month with {n} GB.',
    'term.write.prompt.price.club':
      'A sports club charges a base fee of CHF {base} a year and CHF {rate} for each training group. Write a term for the fee in francs with {n} groups.',
    'term.write.seq.figures':
      '{ctx, select, sticks {A pattern of matchsticks} tiles {A pattern of tiles} other {A pattern of dots}} grows: figure 1 has {a} {ctx, select, sticks {matchsticks} tiles {tiles} other {dots}}, figure 2 has {b} and figure 3 has {c}.',
    'term.write.prompt.seq': '{figures} Write a term for the number in figure {n}.',
    'term.write.prompt.seq-count':
      '{figures} How many {ctx, select, sticks {matchsticks} tiles {tiles} other {dots}} does figure {figure} have?',
    'term.write.prompt.choose-seq': '{figures} Which term gives the number in figure {n}?',
    'term.write.prompt.choose-words': 'Which term fits “{phrase}”?',
    'term.write.prompt.figure':
      'A rectangle has the sides {a} and {b}. Write a term for its {what, select, perimeter {perimeter} other {area}}.',
    'term.write.step.try': 'Say it with {trial} instead of {x} first: “{phrase}” is {calc}.',
    'term.write.step.brackets': 'What is worked out first goes in brackets: {part}.',
    'term.write.step.letter': 'Write the same calculation with {x}: {term}',
    'term.write.step.option':
      '{option} gives {eq}. {same, select, yes {That fits.} other {That does not fit.}}',
    'term.write.step.choose': 'So {option} fits.',
    'term.write.step.table':
      'Figure 1 has {a}, figure 2 has {b}, figure 3 has {c}. From one figure to the next, {d} are added.',
    'term.write.step.back': 'Go back one step from figure 1: {eq}. This gives the term {term}.',
    'term.write.step.check': 'Check with figure 3: {eq}. The term {term} is right.',
    'term.write.step.sides': 'The perimeter is the sum of the four sides: {sum}',
    'term.write.step.collect':
      'You may drop the brackets, since only a plus stands in front of them. Then collect like terms.',
    'term.write.step.area':
      'Area is length times width. The side {side} is a sum, so all of it goes in brackets: {term}.',
    'term.write.step.parts': 'You can also add the two part rectangles: {eq}',
    'term.write.step.price-try':
      '{ctx, select, ride {For 10 rides} phone {With 10 GB} other {With 10 groups}} you work out {calc}.',
    'term.write.step.price-letter': 'Instead of 10 there is {n}: {term}',
    'term.write.hint.try': 'Say it with {trial} instead of {x} first.',
    'term.write.hint.try-value': '“{phrase}” is {calc}. Write the same calculation with {x}.',
    'term.write.hint.price-try':
      '{ctx, select, ride {What do entry and 10 rides cost?} phone {What does a month with 10 GB cost?} other {What is the fee with 10 groups?}}',
    'term.write.hint.price-value':
      'With 10 you work out {calc}. Write the same calculation with {n} instead of 10.',
    'term.write.hint.check': 'Check each term with figure 3: put in {eq}.',
    'term.write.hint.check-value':
      'Figure 3 has {count}. Which term gives exactly {count} for {eq}?',
    'term.write.hint.step': 'How many are added from one figure to the next?',
    'term.write.hint.back': '{d} are added each time. Go back one step from figure 1: {eq}.',
    'term.write.hint.perimeter': 'The perimeter is the sum of all four sides.',
    'term.write.hint.perimeter-sum': 'Write down all four sides: {sum}. Then collect.',
    'term.write.hint.area': 'Area of a rectangle: length times width.',
    'term.write.hint.area-brackets': 'The side {side} is a sum. All of it goes in brackets.',
    'term.write.feedback.order-reversed':
      'Test with {trial}: “{phrase}” is {right}. Your term gives {wrong}. The order of the words is not always the order of the calculation.',
    'term.write.feedback.brackets-missing':
      'Test with {trial}: “{phrase}” is {right}. Your term gives {wrong}. What is worked out first goes in brackets.',
    'term.write.feedback.start-as-constant':
      'Check with figure 1: {eq}, but figure 1 has {first}. The fixed number in the term belongs to figure 0, one step before figure 1.',
    'term.write.feedback.step-as-addend':
      'With {term}, only 1 is added from one figure to the next, not {d}. If {d} are added each time, you work out {d} times the figure number.',
    'term.write.feedback.brackets-missing-area':
      'The whole side {side} is multiplied by {k}: {eq}.',
  },
  rm: {
    'term.write.phrase.more': '{d} dapli che {x}',
    'term.write.phrase.less': '{d} pli pauc che {x}',
    'term.write.phrase.subtract': '{d} subtrahà da {x}',
    'term.write.phrase.times': rmFold,
    'term.write.phrase.div': '{x} dividì tras {k}',
    'term.write.phrase.sum': 'la summa da {x} e {d}',
    'term.write.phrase.diff': 'la differenza da {x} e {d}',
    'term.write.phrase.product': 'il product da {k} e {x}',
    'term.write.phrase.k-sum':
      '{k, plural, =2 {il dubel da la summa} other {# giadas la summa}} da {x} e {d}',
    'term.write.phrase.k-diff':
      '{k, plural, =2 {il dubel da la differenza} other {# giadas la differenza}} da {x} e {d}',
    'term.write.phrase.sum-div': 'la summa da {x} e {d}, dividida tras {k}',
    'term.write.phrase.less-times': `{d} pli pauc che ${rmFold}`,
    'term.write.phrase.times-plus': `{d} dapli che ${rmFold}`,
    'term.write.prompt.words': 'Scriva sco term: «{phrase}»',
    'term.write.prompt.price.ride':
      'A la fiera custa l’entrada {base} fr. e mintga cursa {rate} fr. Scriva in term per ils custs en francs per {n} cursas.',
    'term.write.prompt.price.phone':
      'In abunament da telefonin custa {base} fr. il mais e plus {rate} fr. per mintga GB datas. Scriva in term per ils custs en francs d’in mais cun {n} GB.',
    'term.write.prompt.price.club':
      'Ina societad da sport pretenda mintga onn ina contribuziun da basa da {base} fr. e {rate} fr. per mintga gruppa da trenament. Scriva in term per la contribuziun en francs cun {n} gruppas.',
    'term.write.seq.figures':
      '{ctx, select, sticks {In muster da zulpers} tiles {In muster da plattinas} other {In muster da puncts}} crescha: la figura 1 ha {a} {ctx, select, sticks {zulpers} tiles {plattinas} other {puncts}}, la figura 2 {b} e la figura 3 {c}.',
    'term.write.prompt.seq': '{figures} Scriva in term per il dumber en la figura {n}.',
    'term.write.prompt.seq-count':
      '{figures} Quants {ctx, select, sticks {zulpers} tiles {plattinas} other {puncts}} ha la figura {figure}?',
    'term.write.prompt.choose-seq': '{figures} Tge term dat il dumber en la figura {n}?',
    'term.write.prompt.choose-words': 'Tge term correspunda a «{phrase}»?',
    'term.write.prompt.figure':
      'In rectangel ha las varts {a} e {b}. Scriva in term per {what, select, perimeter {la circumferenza} other {la surfatscha}}.',
    'term.write.step.try': 'Di quai l’emprim cun {trial} empè da {x}: «{phrase}» è {calc}.',
    'term.write.step.brackets': 'Quai che vegn quintà l’emprim, vegn en parantesas: {part}.',
    'term.write.step.letter': 'Scriva il medem quint cun {x}: {term}',
    'term.write.step.option':
      '{option} dat {eq}. {same, select, yes {Quai va.} other {Quai na va betg.}}',
    'term.write.step.choose': 'Pia va {option}.',
    'term.write.step.table':
      'La figura 1 ha {a}, la figura 2 {b}, la figura 3 {c}. Da figura a figura vegnan {d} vitiers.',
    'term.write.step.back':
      'Va in pass enavos da la figura 1: {eq}. Uschia survegns ti il term {term}.',
    'term.write.step.check': 'Emprova cun la figura 3: {eq}. Il term {term} è correct.',
    'term.write.step.sides': 'La circumferenza è la summa da las quatter varts: {sum}',
    'term.write.step.collect':
      'Las parantesas pos ti laschar davent, perquai che be in plus stat avant. Lura resuma ils terms sumegliants.',
    'term.write.step.area':
      'La surfatscha è lunghezza giada ladezza. La vart {side} è ina summa, pia vegn ella entira en parantesas: {term}.',
    'term.write.step.parts': 'Ti pos er addir ils dus rectangels parzials: {eq}',
    'term.write.step.price-try':
      '{ctx, select, ride {Per 10 cursas} phone {Cun 10 GB} other {Cun 10 gruppas}} quintas ti {calc}.',
    'term.write.step.price-letter': 'Empè da 10 stat {n}: {term}',
    'term.write.hint.try': 'Di quai l’emprim cun {trial} empè da {x}.',
    'term.write.hint.try-value': '«{phrase}» è {calc}. Scriva il medem quint cun {x}.',
    'term.write.hint.price-try':
      '{ctx, select, ride {Quant custan l’entrada e 10 cursas?} phone {Quant custa in mais cun 10 GB?} other {Quant custa la contribuziun cun 10 gruppas?}}',
    'term.write.hint.price-value':
      'Cun 10 quintas ti {calc}. Scriva il medem quint cun {n} empè da 10.',
    'term.write.hint.check': 'Emprova mintga term cun la figura 3: metta {eq}.',
    'term.write.hint.check-value':
      'La figura 3 ha {count}. Tge term dat exactamain {count} per {eq}?',
    'term.write.hint.step': 'Quants vegnan vitiers da figura a figura?',
    'term.write.hint.back':
      'Mintga giada vegnan {d} vitiers. Va in pass enavos da la figura 1: {eq}.',
    'term.write.hint.perimeter': 'La circumferenza è la summa da tut las quatter varts.',
    'term.write.hint.perimeter-sum': 'Scriva tut las quatter varts: {sum}. Lura resuma.',
    'term.write.hint.area': 'Surfatscha d’in rectangel: lunghezza giada ladezza.',
    'term.write.hint.area-brackets': 'La vart {side} è ina summa. Ella vegn entira en parantesas.',
    'term.write.feedback.order-reversed':
      'Emprova cun {trial}: «{phrase}» è {right}. Tes term dat {wrong}. L’urden dals pleds n’è betg adina l’urden dal quint.',
    'term.write.feedback.brackets-missing':
      'Emprova cun {trial}: «{phrase}» è {right}. Tes term dat {wrong}. Quai che vegn quintà l’emprim, vegn en parantesas.',
    'term.write.feedback.start-as-constant':
      'Emprova cun la figura 1: {eq}, ma la figura 1 ha {first}. Il dumber fix dal term tutga tar la figura 0, in pass avant la figura 1.',
    'term.write.feedback.step-as-addend':
      'Cun {term} vegn be 1 vitiers da figura a figura, betg {d}. Sche mintga giada vegnan {d} vitiers, quintas ti {d} giadas il numer da la figura.',
    'term.write.feedback.brackets-missing-area':
      'L’entira vart {side} vegn multiplitgada cun {k}: {eq}.',
  },
}
