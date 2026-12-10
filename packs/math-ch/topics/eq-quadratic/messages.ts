/**
 * Messages of the quadratic-equations topic (theory.md sections 5, 6, 8, 9
 * and 11). The set letter is L in German and Romansh, S in French, Italian
 * and English (to confirm, G3). Romansh is AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'eq.quadratic.set.letter': 'L',
    'eq.quadratic.set.read':
      '{size, select, none {L ist die leere Menge} one {L enthält nur {a}} other {L enthält {a} und {b}}}',
    'eq.quadratic.prompt.set': 'Löse die Gleichung {eq}. Welche Lösungsmenge stimmt?',
    'eq.quadratic.prompt.named':
      'Löse die Gleichung {eq}. Gib die {which, select, positive {positive} negative {negative} larger {grössere} other {kleinere}} Lösung an.',
    'eq.quadratic.step.set': 'Die Lösungsmenge ist {set}.',
    'eq.quadratic.step.named':
      'Gesucht ist die {which, select, positive {positive} negative {negative} larger {grössere} other {kleinere}} Lösung: {eq}.',
    'eq.quadratic.step.or': 'Also {a} oder {b}.',
    'eq.quadratic.step.only': 'Also {eq}, die einzige Lösung.',
    'eq.quadratic.step.check-one': 'Probe: {a}.',
    'eq.quadratic.step.check-two': 'Probe: {a} und {b}.',
    'eq.quadratic.pure.step.two':
      'Welche Zahlen ergeben quadriert {v}? Zwei: {pos} oder {neg}, denn auch {check}.',
    'eq.quadratic.pure.step.zero': 'Nur 0 ergibt quadriert 0: {eq}.',
    'eq.quadratic.pure.step.none':
      'Ein Quadrat ist nie negativ. Keine Zahl ergibt quadriert {v}: Die Gleichung hat keine Lösung.',
    'eq.quadratic.pure.hint.which': 'Welche Zahlen ergeben mit sich selbst multipliziert {v}?',
    'eq.quadratic.pure.hint.isolate':
      'Bringe zuerst {sq} allein auf eine Seite, wie bei einer linearen Gleichung.',
    'eq.quadratic.pure.hint.two':
      'Denk an die negative Zahl: Auch sie ergibt quadriert eine positive Zahl. Steht rechts eine negative Zahl, gibt es keine Lösung.',
    'eq.quadratic.pure.hint.bracket':
      'Die Klammer ist eine Zahl, deren Quadrat rechts steht. Sie kann positiv oder negativ sein.',
    'eq.quadratic.pure.feedback.negative-root-lost':
      'Auch eine negative Zahl ergibt quadriert diese Zahl: {check}. Darum gibt es zwei Lösungen.',
    'eq.quadratic.pure.feedback.halved':
      '{sq} heisst {prod}, nicht {double}. Probe: {check}, nicht {v}.',
    'eq.quadratic.pure.feedback.root-of-negative':
      'Ein Quadrat ist nie negativ: {check}. Darum hat keine Zahl das Quadrat {v}, und es gibt keine Lösung.',
    'eq.quadratic.pure.feedback.root-of-summands':
      'Die Wurzel aus einer Summe ist nicht die Summe der Wurzeln. Bringe zuerst {sq} allein auf eine Seite: {eq}.',
    'eq.quadratic.factored.step.to-zero':
      'Bringe alles auf eine Seite, sodass auf der anderen 0 steht: {eq}.',
    'eq.quadratic.factored.step.common': 'Klammere aus: {eq}.',
    'eq.quadratic.factored.step.binomial3': 'Dritte binomische Formel: {eq}.',
    'eq.quadratic.factored.step.binomial12': 'Binomische Formel: {eq}.',
    'eq.quadratic.factored.step.pair':
      'Suche zwei Zahlen mit der Summe {sum} und dem Produkt {product}: {u} und {v}. Also {eq}.',
    'eq.quadratic.factored.step.zero-rule':
      'Ein Produkt ist 0, wenn ein Faktor 0 ist: {a} oder {b}.',
    'eq.quadratic.factored.step.zero-rule-one': 'Ein Produkt ist 0, wenn ein Faktor 0 ist: {a}.',
    'eq.quadratic.factored.hint.zero-rule': 'Ein Produkt ist 0, wenn mindestens ein Faktor 0 ist.',
    'eq.quadratic.factored.hint.to-zero':
      'Die Regel vom Nullprodukt braucht eine 0 auf einer Seite. Bringe zuerst alles auf eine Seite.',
    'eq.quadratic.factored.hint.each': 'Frage jede Klammer für sich: Wann ist sie 0?',
    'eq.quadratic.factored.hint.common': 'Klammere {x} aus. Teile nie durch {x}.',
    'eq.quadratic.factored.hint.binomial3':
      'Eine Differenz von zwei Quadraten: Denk an die dritte binomische Formel.',
    'eq.quadratic.factored.hint.binomial12':
      'Das ist das Quadrat einer Klammer: Denk an die erste oder zweite binomische Formel.',
    'eq.quadratic.factored.hint.pair':
      'Suche zwei Zahlen mit der Summe {sum} und dem Produkt {product}.',
    'eq.quadratic.factored.feedback.signs-kept':
      'Frage jede Klammer: Wann ist sie 0? Aus {zero} folgt {sol}. Die Lösung hat das andere Vorzeichen als die Zahl in der Klammer.',
    'eq.quadratic.factored.feedback.zero-lost':
      'Teile nicht durch {x}, denn {x} kann 0 sein. Probe mit 0: {check}. Klammere {x} aus, dann siehst du beide Lösungen.',
    'eq.quadratic.factored.feedback.product-not-zero':
      'Die Regel gilt nur, wenn auf einer Seite 0 steht. {k} kann auf viele Arten ein Produkt sein. Multipliziere aus und bringe alles auf eine Seite: {eq}.',
    'eq.quadratic.pure.lesson.explain':
      '{eq} fragt: Welche Zahlen ergeben mit sich selbst multipliziert 49? {pos}, und auch {neg}. Auf dem Zahlenstrahl liegen 7 und −7 gleich weit von 0 entfernt. Es gibt zwei Lösungen.',
    'eq.quadratic.pure.lesson.cases':
      'Bei {none} gibt es keine Lösung: Eine Zahl mal sich selbst ist nie negativ. Bei {zero} gibt es genau eine Lösung, nämlich 0.',
    'eq.quadratic.factored.lesson.explain':
      'Ist ein Produkt 0, muss ein Faktor 0 sein: 3 · 4 ist nie 0, aber 3 · 0 schon. {eq} heisst also {a} oder {b}. Frage jede Klammer für sich: Wann bist du 0?',
    'eq.quadratic.factored.lesson.one-side':
      'Die Regel braucht eine 0 auf einer Seite. Bringe darum zuerst alles auf eine Seite und faktorisiere. Teile nie durch {x}: {x} kann 0 sein, und die Lösung 0 ginge verloren.',
    'eq.quadratic.factored.lesson.rectangle':
      'Lege {term} als Rechteck: ein grosses Quadrat, {strips} Streifen und {units} kleine Quadrate. Die Seiten werden {a} und {b}. In Zahlen: Welche zwei Zahlen ergeben addiert {strips} und multipliziert {units}?',
    'eq.quadratic.summary.heading.pure': 'Reinquadratische Gleichungen',
    'eq.quadratic.summary.pure':
      'Bringe {sq} allein auf eine Seite: {eq}. Ist d positiv, gibt es zwei Lösungen (die Wurzel und ihre Gegenzahl), ist d = 0 eine, ist d negativ keine.',
    'eq.quadratic.summary.number-line':
      '7 und −7 liegen gleich weit von 0 entfernt. Beide ergeben quadriert 49.',
    'eq.quadratic.summary.heading.factored': 'Satz vom Nullprodukt',
    'eq.quadratic.summary.zero-rule':
      'Ein Produkt ist 0, wenn mindestens ein Faktor 0 ist. Bringe darum zuerst alles auf eine Seite, sodass auf der anderen 0 steht.',
    'eq.quadratic.summary.or': 'oder',
    'eq.quadratic.summary.how':
      'So faktorisierst du: Fehlt die Zahl, klammere {x} aus. Fehlt das Glied mit {x}, hilft die dritte binomische Formel. Ist es das Quadrat einer Klammer, die erste oder zweite. Sonst suchst du zwei Zahlen mit der passenden Summe und dem passenden Produkt.',
    'eq.quadratic.summary.rectangle':
      'Das Rechteck mit den Seiten {a} und {b} hat die Fläche {term}.',
    'eq.quadratic.summary.never-divide':
      'Teile nie durch {x}: {x} kann 0 sein, und die Lösung 0 ginge verloren. Klammere {x} aus.',
    'eq.quadratic.summary.context':
      'In Sachaufgaben fällt eine negative Lösung oft weg, weil eine Länge oder eine Zeit nicht negativ ist. Die Gleichung hat sie trotzdem.',
    'eq.quadratic.summary.word.quadratic': 'quadratische Gleichung',
    'eq.quadratic.summary.word.quadratic.meaning':
      'Eine Gleichung mit dem Quadrat der Unbekannten, ohne höhere Potenz.',
    'eq.quadratic.summary.word.set': 'Lösungsmenge',
    'eq.quadratic.summary.word.set.meaning': 'Alle Lösungen zusammen, in geschweiften Klammern.',
    'eq.quadratic.summary.word.empty': 'leere Menge',
    'eq.quadratic.summary.word.empty.meaning': 'Die Lösungsmenge ohne Element: keine Lösung.',
    'eq.quadratic.summary.word.zero-rule': 'Satz vom Nullprodukt',
    'eq.quadratic.summary.word.zero-rule.meaning':
      'Ein Produkt ist genau dann 0, wenn ein Faktor 0 ist.',
    'eq.quadratic.summary.word.factor': 'faktorisieren',
    'eq.quadratic.summary.word.factor.meaning': 'Eine Summe als Produkt schreiben.',
    'eq.quadratic.summary.word.double': 'doppelte Lösung',
    'eq.quadratic.summary.word.double.meaning':
      'Beide Faktoren geben dieselbe Lösung, wie bei (x − 3)² = 0.',
    'eq.quadratic.use.tiles.who': 'Plattenlegerin EFZ oder Plattenleger EFZ',
    'eq.quadratic.use.tiles.said':
      'Ein quadratischer Raum hat eine Bodenfläche von {area} m². Wie lang ist eine Seite? Aus {eq} folgt {side} m. Die Lösung {neg} fällt weg, weil eine Länge nicht negativ ist.',
    'eq.quadratic.use.tiles.side': 'Seitenlänge in m',
    'eq.quadratic.use.tiles.area': 'Bodenfläche',
    'eq.quadratic.use.pond.who': 'Gärtnerin EFZ oder Gärtner EFZ, Garten- und Landschaftsbau',
    'eq.quadratic.use.pond.said':
      'Ein runder Teich soll etwa {area} m² gross werden. Welchen Radius steckt man ab? Mit π · r² = {area} folgt r² ≈ 4, also ein Radius von etwa 2 m.',
    'eq.quadratic.use.pond.radius': 'Radius in m',
    'eq.quadratic.use.pond.area': 'Fläche, etwa',
    'eq.quadratic.use.dive.who': 'Im Schwimmbad',
    'eq.quadratic.use.dive.said':
      'Wie lange dauert ein Sprung vom 10-m-Turm? Ohne Luftwiderstand fällt man in t Sekunden etwa 5 · t² Meter. Aus {eq} folgt t² = 2, also t ≈ {t} Sekunden.',
    'eq.quadratic.use.dive.time': 'Zeit in Sekunden',
    'eq.quadratic.use.dive.fallen': 'gefallen',
    'eq.quadratic.use.later.who': 'Weiter in der Mathematik',
    'eq.quadratic.use.later.said':
      'Quadratische Gleichungen führen zu den Nullstellen von Parabeln, zur Lösungsformel am Gymnasium und zu Bewegungen in der Physik. Die meisten echten Anwendungen brauchen die Formel oder einen Rechner; das Faktorisieren ist der Einstieg.',
  },
  'fr-CH': {
    'eq.quadratic.set.letter': 'S',
    'eq.quadratic.set.read':
      '{size, select, none {S est l’ensemble vide} one {S contient seulement {a}} other {S contient {a} et {b}}}',
    'eq.quadratic.prompt.set': `Résous l’équation {eq}. Quel ensemble des solutions est juste${NNBSP}?`,
    'eq.quadratic.prompt.named':
      'Résous l’équation {eq}. Donne la solution {which, select, positive {positive} negative {négative} larger {la plus grande} other {la plus petite}}.',
    'eq.quadratic.step.set': 'L’ensemble des solutions est {set}.',
    'eq.quadratic.step.named': `On cherche la solution {which, select, positive {positive} negative {négative} larger {la plus grande} other {la plus petite}}${NBSP}: {eq}.`,
    'eq.quadratic.step.or': 'Donc {a} ou {b}.',
    'eq.quadratic.step.only': 'Donc {eq}, la seule solution.',
    'eq.quadratic.step.check-one': `Vérification${NBSP}: {a}.`,
    'eq.quadratic.step.check-two': `Vérification${NBSP}: {a} et {b}.`,
    'eq.quadratic.pure.step.two': `Quels nombres donnent {v} au carré${NNBSP}? Deux${NBSP}: {pos} ou {neg}, car aussi {check}.`,
    'eq.quadratic.pure.step.zero': `Seul 0 donne 0 au carré${NBSP}: {eq}.`,
    'eq.quadratic.pure.step.none': `Un carré n’est jamais négatif. Aucun nombre ne donne {v} au carré${NBSP}: l’équation n’a pas de solution.`,
    'eq.quadratic.pure.hint.which': `Quels nombres multipliés par eux-mêmes donnent {v}${NNBSP}?`,
    'eq.quadratic.pure.hint.isolate':
      'Isole d’abord {sq} dans un membre, comme pour une équation du premier degré.',
    'eq.quadratic.pure.hint.two': `Pense au nombre négatif${NBSP}: lui aussi donne un carré positif. Si le membre de droite est négatif, il n’y a pas de solution.`,
    'eq.quadratic.pure.hint.bracket':
      'La parenthèse est un nombre dont le carré est à droite. Elle peut être positive ou négative.',
    'eq.quadratic.pure.feedback.negative-root-lost': `Un nombre négatif aussi donne ce carré${NBSP}: {check}. C’est pourquoi il y a deux solutions.`,
    'eq.quadratic.pure.feedback.halved': `{sq} veut dire {prod}, pas {double}. Vérification${NBSP}: {check}, et non {v}.`,
    'eq.quadratic.pure.feedback.root-of-negative': `Un carré n’est jamais négatif${NBSP}: {check}. Aucun nombre n’a donc le carré {v}, et il n’y a pas de solution.`,
    'eq.quadratic.pure.feedback.root-of-summands': `La racine d’une somme n’est pas la somme des racines. Isole d’abord {sq}${NBSP}: {eq}.`,
    'eq.quadratic.factored.step.to-zero': `Mets tout dans un membre, pour que l’autre vaille 0${NBSP}: {eq}.`,
    'eq.quadratic.factored.step.common': `Mets en évidence${NBSP}: {eq}.`,
    'eq.quadratic.factored.step.binomial3': `Troisième identité remarquable${NBSP}: {eq}.`,
    'eq.quadratic.factored.step.binomial12': `Identité remarquable${NBSP}: {eq}.`,
    'eq.quadratic.factored.step.pair': `Cherche deux nombres de somme {sum} et de produit {product}${NBSP}: {u} et {v}. Donc {eq}.`,
    'eq.quadratic.factored.step.zero-rule': `Un produit vaut 0 si un facteur vaut 0${NBSP}: {a} ou {b}.`,
    'eq.quadratic.factored.step.zero-rule-one': `Un produit vaut 0 si un facteur vaut 0${NBSP}: {a}.`,
    'eq.quadratic.factored.hint.zero-rule': 'Un produit vaut 0 si au moins un facteur vaut 0.',
    'eq.quadratic.factored.hint.to-zero':
      'La règle du produit nul demande un 0 dans un membre. Mets d’abord tout dans un membre.',
    'eq.quadratic.factored.hint.each': `Demande à chaque parenthèse${NBSP}: quand vaut-elle 0${NNBSP}?`,
    'eq.quadratic.factored.hint.common': 'Mets {x} en évidence. Ne divise jamais par {x}.',
    'eq.quadratic.factored.hint.binomial3': `Une différence de deux carrés${NBSP}: pense à la troisième identité remarquable.`,
    'eq.quadratic.factored.hint.binomial12': `C’est le carré d’une parenthèse${NBSP}: pense à la première ou à la deuxième identité remarquable.`,
    'eq.quadratic.factored.hint.pair':
      'Cherche deux nombres de somme {sum} et de produit {product}.',
    'eq.quadratic.factored.feedback.signs-kept': `Demande à chaque parenthèse${NBSP}: quand vaut-elle 0${NNBSP}? De {zero}, on tire {sol}. La solution a le signe contraire du nombre dans la parenthèse.`,
    'eq.quadratic.factored.feedback.zero-lost': `Ne divise pas par {x}, car {x} peut valoir 0. Vérification avec 0${NBSP}: {check}. Mets {x} en évidence, et tu vois les deux solutions.`,
    'eq.quadratic.factored.feedback.product-not-zero': `La règle ne vaut que si un membre vaut 0. {k} peut être un produit de beaucoup de façons. Développe et mets tout dans un membre${NBSP}: {eq}.`,
    'eq.quadratic.pure.lesson.explain': `{eq} demande${NBSP}: quels nombres multipliés par eux-mêmes donnent 49${NNBSP}? {pos}, et aussi {neg}. Sur la droite numérique, 7 et −7 sont à la même distance de 0. Il y a deux solutions.`,
    'eq.quadratic.pure.lesson.cases': `Pour {none}, il n’y a pas de solution${NBSP}: un nombre multiplié par lui-même n’est jamais négatif. Pour {zero}, il y a exactement une solution, 0.`,
    'eq.quadratic.factored.lesson.explain': `Si un produit vaut 0, un facteur doit valoir 0${NBSP}: 3 · 4 ne vaut jamais 0, mais 3 · 0 oui. {eq} veut donc dire {a} ou {b}. Demande à chaque parenthèse${NBSP}: quand vaux-tu 0${NNBSP}?`,
    'eq.quadratic.factored.lesson.one-side': `La règle demande un 0 dans un membre. Mets donc d’abord tout dans un membre et factorise. Ne divise jamais par {x}${NBSP}: {x} peut valoir 0, et la solution 0 serait perdue.`,
    'eq.quadratic.factored.lesson.rectangle': `Dispose {term} en rectangle${NBSP}: un grand carré, {strips} bandes et {units} petits carrés. Les côtés deviennent {a} et {b}. En nombres${NBSP}: quels deux nombres ont pour somme {strips} et pour produit {units}${NNBSP}?`,
    'eq.quadratic.summary.heading.pure': 'Équations du type x² = d',
    'eq.quadratic.summary.pure': `Isole {sq}${NBSP}: {eq}. Si d est positif, il y a deux solutions (la racine et son opposé), si d = 0 une seule, si d est négatif aucune.`,
    'eq.quadratic.summary.number-line':
      '7 et −7 sont à la même distance de 0. Les deux donnent 49 au carré.',
    'eq.quadratic.summary.heading.factored': 'Règle du produit nul',
    'eq.quadratic.summary.zero-rule':
      'Un produit vaut 0 si au moins un facteur vaut 0. Mets donc d’abord tout dans un membre, pour que l’autre vaille 0.',
    'eq.quadratic.summary.or': 'ou',
    'eq.quadratic.summary.how': `Pour factoriser${NBSP}: s’il manque le nombre, mets {x} en évidence. S’il manque le terme en {x}, la troisième identité remarquable aide. Si c’est le carré d’une parenthèse, la première ou la deuxième. Sinon, cherche deux nombres avec la bonne somme et le bon produit.`,
    'eq.quadratic.summary.rectangle': 'Le rectangle de côtés {a} et {b} a l’aire {term}.',
    'eq.quadratic.summary.never-divide': `Ne divise jamais par {x}${NBSP}: {x} peut valoir 0, et la solution 0 serait perdue. Mets {x} en évidence.`,
    'eq.quadratic.summary.context':
      'Dans un problème, une solution négative tombe souvent, car une longueur ou une durée n’est pas négative. L’équation l’a quand même.',
    'eq.quadratic.summary.word.quadratic': 'équation du second degré',
    'eq.quadratic.summary.word.quadratic.meaning':
      'Une équation avec le carré de l’inconnue, sans puissance plus haute.',
    'eq.quadratic.summary.word.set': 'ensemble des solutions',
    'eq.quadratic.summary.word.set.meaning': 'Toutes les solutions ensemble, entre accolades.',
    'eq.quadratic.summary.word.empty': 'ensemble vide',
    'eq.quadratic.summary.word.empty.meaning': `L’ensemble sans élément${NBSP}: pas de solution.`,
    'eq.quadratic.summary.word.zero-rule': 'règle du produit nul',
    'eq.quadratic.summary.word.zero-rule.meaning':
      'Un produit vaut 0 exactement quand un facteur vaut 0.',
    'eq.quadratic.summary.word.factor': 'factoriser',
    'eq.quadratic.summary.word.factor.meaning': 'Écrire une somme comme un produit.',
    'eq.quadratic.summary.word.double': 'solution double',
    'eq.quadratic.summary.word.double.meaning':
      'Les deux facteurs donnent la même solution, comme pour (x − 3)² = 0.',
    'eq.quadratic.use.tiles.who': 'Carreleuse CFC ou carreleur CFC',
    'eq.quadratic.use.tiles.said': `Une pièce carrée a une surface de {area} m². Quelle est la longueur d’un côté${NNBSP}? De {eq}, on tire {side} m. La solution {neg} tombe, car une longueur n’est pas négative.`,
    'eq.quadratic.use.tiles.side': 'Côté en m',
    'eq.quadratic.use.tiles.area': 'Surface',
    'eq.quadratic.use.pond.who': 'Horticultrice CFC ou horticulteur CFC, paysagisme',
    'eq.quadratic.use.pond.said': `Un étang rond doit mesurer environ {area} m². Quel rayon faut-il marquer${NNBSP}? Avec π · r² = {area}, on obtient r² ≈ 4, donc un rayon d’environ 2 m.`,
    'eq.quadratic.use.pond.radius': 'Rayon en m',
    'eq.quadratic.use.pond.area': 'Aire, environ',
    'eq.quadratic.use.dive.who': 'À la piscine',
    'eq.quadratic.use.dive.said': `Combien de temps dure un saut du plongeoir de 10 m${NNBSP}? Sans résistance de l’air, on tombe d’environ 5 · t² mètres en t secondes. De {eq}, on tire t² = 2, donc t ≈ {t} seconde.`,
    'eq.quadratic.use.dive.time': 'Temps en secondes',
    'eq.quadratic.use.dive.fallen': 'chute',
    'eq.quadratic.use.later.who': 'Pour la suite des maths',
    'eq.quadratic.use.later.said': `Les équations du second degré mènent aux zéros des paraboles, à la formule de résolution au gymnase et aux mouvements en physique. La plupart des vraies applications demandent la formule ou une calculatrice${NNBSP}; la factorisation est l’entrée en matière.`,
  },
  'it-CH': {
    'eq.quadratic.set.letter': 'S',
    'eq.quadratic.set.read':
      '{size, select, none {S è l’insieme vuoto} one {S contiene solo {a}} other {S contiene {a} e {b}}}',
    'eq.quadratic.prompt.set': 'Risolvi l’equazione {eq}. Quale insieme delle soluzioni è giusto?',
    'eq.quadratic.prompt.named':
      'Risolvi l’equazione {eq}. Indica la soluzione {which, select, positive {positiva} negative {negativa} larger {più grande} other {più piccola}}.',
    'eq.quadratic.step.set': 'L’insieme delle soluzioni è {set}.',
    'eq.quadratic.step.named':
      'Si cerca la soluzione {which, select, positive {positiva} negative {negativa} larger {più grande} other {più piccola}}: {eq}.',
    'eq.quadratic.step.or': 'Quindi {a} o {b}.',
    'eq.quadratic.step.only': 'Quindi {eq}, l’unica soluzione.',
    'eq.quadratic.step.check-one': 'Verifica: {a}.',
    'eq.quadratic.step.check-two': 'Verifica: {a} e {b}.',
    'eq.quadratic.pure.step.two':
      'Quali numeri al quadrato danno {v}? Due: {pos} o {neg}, perché anche {check}.',
    'eq.quadratic.pure.step.zero': 'Solo 0 al quadrato dà 0: {eq}.',
    'eq.quadratic.pure.step.none':
      'Un quadrato non è mai negativo. Nessun numero al quadrato dà {v}: l’equazione non ha soluzioni.',
    'eq.quadratic.pure.hint.which': 'Quali numeri moltiplicati per sé stessi danno {v}?',
    'eq.quadratic.pure.hint.isolate':
      'Isola prima {sq} in un membro, come in un’equazione di primo grado.',
    'eq.quadratic.pure.hint.two':
      'Pensa al numero negativo: anche lui al quadrato dà un numero positivo. Se a destra c’è un numero negativo, non ci sono soluzioni.',
    'eq.quadratic.pure.hint.bracket':
      'La parentesi è un numero il cui quadrato sta a destra. Può essere positiva o negativa.',
    'eq.quadratic.pure.feedback.negative-root-lost':
      'Anche un numero negativo al quadrato dà questo numero: {check}. Per questo ci sono due soluzioni.',
    'eq.quadratic.pure.feedback.halved':
      '{sq} vuol dire {prod}, non {double}. Verifica: {check}, non {v}.',
    'eq.quadratic.pure.feedback.root-of-negative':
      'Un quadrato non è mai negativo: {check}. Quindi nessun numero ha il quadrato {v}, e non ci sono soluzioni.',
    'eq.quadratic.pure.feedback.root-of-summands':
      'La radice di una somma non è la somma delle radici. Isola prima {sq}: {eq}.',
    'eq.quadratic.factored.step.to-zero':
      'Porta tutto in un membro, così che nell’altro ci sia 0: {eq}.',
    'eq.quadratic.factored.step.common': 'Raccogli: {eq}.',
    'eq.quadratic.factored.step.binomial3': 'Differenza di quadrati: {eq}.',
    'eq.quadratic.factored.step.binomial12': 'Quadrato di binomio: {eq}.',
    'eq.quadratic.factored.step.pair':
      'Cerca due numeri con somma {sum} e prodotto {product}: {u} e {v}. Quindi {eq}.',
    'eq.quadratic.factored.step.zero-rule': 'Un prodotto è 0 se un fattore è 0: {a} o {b}.',
    'eq.quadratic.factored.step.zero-rule-one': 'Un prodotto è 0 se un fattore è 0: {a}.',
    'eq.quadratic.factored.hint.zero-rule': 'Un prodotto è 0 se almeno un fattore è 0.',
    'eq.quadratic.factored.hint.to-zero':
      'La legge di annullamento del prodotto richiede uno 0 in un membro. Porta prima tutto in un membro.',
    'eq.quadratic.factored.hint.each': 'Chiedi a ogni parentesi: quando vale 0?',
    'eq.quadratic.factored.hint.common': 'Raccogli {x}. Non dividere mai per {x}.',
    'eq.quadratic.factored.hint.binomial3':
      'Una differenza di due quadrati: pensa al prodotto notevole (a + b)(a − b).',
    'eq.quadratic.factored.hint.binomial12':
      'È il quadrato di una parentesi: pensa al quadrato di un binomio.',
    'eq.quadratic.factored.hint.pair': 'Cerca due numeri con somma {sum} e prodotto {product}.',
    'eq.quadratic.factored.feedback.signs-kept':
      'Chiedi a ogni parentesi: quando vale 0? Da {zero} segue {sol}. La soluzione ha il segno opposto al numero nella parentesi.',
    'eq.quadratic.factored.feedback.zero-lost':
      'Non dividere per {x}, perché {x} può valere 0. Verifica con 0: {check}. Raccogli {x}, così vedi entrambe le soluzioni.',
    'eq.quadratic.factored.feedback.product-not-zero':
      'La legge vale solo se in un membro c’è 0. {k} può essere un prodotto in molti modi. Sviluppa e porta tutto in un membro: {eq}.',
    'eq.quadratic.pure.lesson.explain':
      '{eq} chiede: quali numeri moltiplicati per sé stessi danno 49? {pos}, e anche {neg}. Sulla retta numerica 7 e −7 sono alla stessa distanza da 0. Ci sono due soluzioni.',
    'eq.quadratic.pure.lesson.cases':
      'Per {none} non ci sono soluzioni: un numero per sé stesso non è mai negativo. Per {zero} c’è esattamente una soluzione, 0.',
    'eq.quadratic.factored.lesson.explain':
      'Se un prodotto vale 0, un fattore deve valere 0: 3 · 4 non è mai 0, ma 3 · 0 sì. {eq} vuol dire quindi {a} o {b}. Chiedi a ogni parentesi: quando vali 0?',
    'eq.quadratic.factored.lesson.one-side':
      'La legge richiede uno 0 in un membro. Porta quindi prima tutto in un membro e scomponi. Non dividere mai per {x}: {x} può valere 0, e la soluzione 0 andrebbe persa.',
    'eq.quadratic.factored.lesson.rectangle':
      'Disponi {term} come un rettangolo: un grande quadrato, {strips} strisce e {units} quadratini. I lati diventano {a} e {b}. In numeri: quali due numeri hanno somma {strips} e prodotto {units}?',
    'eq.quadratic.summary.heading.pure': 'Equazioni pure',
    'eq.quadratic.summary.pure':
      'Isola {sq}: {eq}. Se d è positivo ci sono due soluzioni (la radice e il suo opposto), se d = 0 una, se d è negativo nessuna.',
    'eq.quadratic.summary.number-line':
      '7 e −7 sono alla stessa distanza da 0. Entrambi al quadrato danno 49.',
    'eq.quadratic.summary.heading.factored': 'Legge di annullamento del prodotto',
    'eq.quadratic.summary.zero-rule':
      'Un prodotto è 0 se almeno un fattore è 0. Porta quindi prima tutto in un membro, così che nell’altro ci sia 0.',
    'eq.quadratic.summary.or': 'o',
    'eq.quadratic.summary.how':
      'Come scomporre: se manca il numero, raccogli {x}. Se manca il termine in {x}, aiuta la differenza di quadrati. Se è il quadrato di una parentesi, il quadrato di un binomio. Altrimenti cerca due numeri con la somma e il prodotto giusti.',
    'eq.quadratic.summary.rectangle': 'Il rettangolo con i lati {a} e {b} ha l’area {term}.',
    'eq.quadratic.summary.never-divide':
      'Non dividere mai per {x}: {x} può valere 0, e la soluzione 0 andrebbe persa. Raccogli {x}.',
    'eq.quadratic.summary.context':
      'Nei problemi una soluzione negativa spesso cade, perché una lunghezza o un tempo non è negativo. L’equazione però ce l’ha.',
    'eq.quadratic.summary.word.quadratic': 'equazione di secondo grado',
    'eq.quadratic.summary.word.quadratic.meaning':
      'Un’equazione con il quadrato dell’incognita, senza potenze più alte.',
    'eq.quadratic.summary.word.set': 'insieme delle soluzioni',
    'eq.quadratic.summary.word.set.meaning': 'Tutte le soluzioni insieme, tra parentesi graffe.',
    'eq.quadratic.summary.word.empty': 'insieme vuoto',
    'eq.quadratic.summary.word.empty.meaning': 'L’insieme senza elementi: nessuna soluzione.',
    'eq.quadratic.summary.word.zero-rule': 'legge di annullamento del prodotto',
    'eq.quadratic.summary.word.zero-rule.meaning':
      'Un prodotto è 0 esattamente quando un fattore è 0.',
    'eq.quadratic.summary.word.factor': 'scomporre in fattori',
    'eq.quadratic.summary.word.factor.meaning': 'Scrivere una somma come prodotto.',
    'eq.quadratic.summary.word.double': 'soluzione doppia',
    'eq.quadratic.summary.word.double.meaning':
      'I due fattori danno la stessa soluzione, come in (x − 3)² = 0.',
    'eq.quadratic.use.tiles.who': 'Piastrellista AFC',
    'eq.quadratic.use.tiles.said':
      'Una stanza quadrata ha una superficie di {area} m². Quanto è lungo un lato? Da {eq} segue {side} m. La soluzione {neg} cade, perché una lunghezza non è negativa.',
    'eq.quadratic.use.tiles.side': 'Lato in m',
    'eq.quadratic.use.tiles.area': 'Superficie',
    'eq.quadratic.use.pond.who': 'Giardiniera AFC o giardiniere AFC, paesaggismo',
    'eq.quadratic.use.pond.said':
      'Uno stagno rotondo deve misurare circa {area} m². Che raggio bisogna tracciare? Con π · r² = {area} segue r² ≈ 4, quindi un raggio di circa 2 m.',
    'eq.quadratic.use.pond.radius': 'Raggio in m',
    'eq.quadratic.use.pond.area': 'Area, circa',
    'eq.quadratic.use.dive.who': 'In piscina',
    'eq.quadratic.use.dive.said':
      'Quanto dura un tuffo dalla piattaforma di 10 m? Senza resistenza dell’aria in t secondi si cade di circa 5 · t² metri. Da {eq} segue t² = 2, quindi t ≈ {t} secondi.',
    'eq.quadratic.use.dive.time': 'Tempo in secondi',
    'eq.quadratic.use.dive.fallen': 'caduta',
    'eq.quadratic.use.later.who': 'Avanti in matematica',
    'eq.quadratic.use.later.said':
      'Le equazioni di secondo grado portano agli zeri delle parabole, alla formula risolutiva al liceo e ai moti in fisica. La maggior parte delle applicazioni reali richiede la formula o una calcolatrice; la scomposizione è l’ingresso.',
  },
  en: {
    'eq.quadratic.set.letter': 'S',
    'eq.quadratic.set.read':
      '{size, select, none {S is the empty set} one {S contains only {a}} other {S contains {a} and {b}}}',
    'eq.quadratic.prompt.set': 'Solve the equation {eq}. Which solution set is right?',
    'eq.quadratic.prompt.named':
      'Solve the equation {eq}. Give the {which, select, positive {positive} negative {negative} larger {larger} other {smaller}} solution.',
    'eq.quadratic.step.set': 'The solution set is {set}.',
    'eq.quadratic.step.named':
      'The {which, select, positive {positive} negative {negative} larger {larger} other {smaller}} solution is asked for: {eq}.',
    'eq.quadratic.step.or': 'So {a} or {b}.',
    'eq.quadratic.step.only': 'So {eq}, the only solution.',
    'eq.quadratic.step.check-one': 'Check: {a}.',
    'eq.quadratic.step.check-two': 'Check: {a} and {b}.',
    'eq.quadratic.pure.step.two':
      'Which numbers squared give {v}? Two: {pos} or {neg}, because {check} too.',
    'eq.quadratic.pure.step.zero': 'Only 0 squared gives 0: {eq}.',
    'eq.quadratic.pure.step.none':
      'A square is never negative. No number squared gives {v}: the equation has no solution.',
    'eq.quadratic.pure.hint.which': 'Which numbers multiplied by themselves give {v}?',
    'eq.quadratic.pure.hint.isolate': 'First get {sq} alone on one side, as in a linear equation.',
    'eq.quadratic.pure.hint.two':
      'Think of the negative number: it squares to a positive number too. If the right side is negative, there is no solution.',
    'eq.quadratic.pure.hint.bracket':
      'The bracket is a number whose square is on the right. It can be positive or negative.',
    'eq.quadratic.pure.feedback.negative-root-lost':
      'A negative number squares to this number too: {check}. That is why there are two solutions.',
    'eq.quadratic.pure.feedback.halved':
      '{sq} means {prod}, not {double}. Check: {check}, not {v}.',
    'eq.quadratic.pure.feedback.root-of-negative':
      'A square is never negative: {check}. So no number has the square {v}, and there is no solution.',
    'eq.quadratic.pure.feedback.root-of-summands':
      'The root of a sum is not the sum of the roots. First get {sq} alone: {eq}.',
    'eq.quadratic.factored.step.to-zero':
      'Bring everything to one side, so that the other side is 0: {eq}.',
    'eq.quadratic.factored.step.common': 'Factor out: {eq}.',
    'eq.quadratic.factored.step.binomial3': 'Difference of two squares: {eq}.',
    'eq.quadratic.factored.step.binomial12': 'Square of a bracket: {eq}.',
    'eq.quadratic.factored.step.pair':
      'Find two numbers with sum {sum} and product {product}: {u} and {v}. So {eq}.',
    'eq.quadratic.factored.step.zero-rule': 'A product is 0 if a factor is 0: {a} or {b}.',
    'eq.quadratic.factored.step.zero-rule-one': 'A product is 0 if a factor is 0: {a}.',
    'eq.quadratic.factored.hint.zero-rule': 'A product is 0 if at least one factor is 0.',
    'eq.quadratic.factored.hint.to-zero':
      'The zero-product rule needs a 0 on one side. First bring everything to one side.',
    'eq.quadratic.factored.hint.each': 'Ask each bracket on its own: when is it 0?',
    'eq.quadratic.factored.hint.common': 'Factor out {x}. Never divide by {x}.',
    'eq.quadratic.factored.hint.binomial3': 'A difference of two squares: think of (a + b)(a − b).',
    'eq.quadratic.factored.hint.binomial12':
      'This is the square of a bracket: think of the first or second binomial formula.',
    'eq.quadratic.factored.hint.pair': 'Find two numbers with sum {sum} and product {product}.',
    'eq.quadratic.factored.feedback.signs-kept':
      'Ask each bracket: when is it 0? From {zero} follows {sol}. The solution has the opposite sign of the number in the bracket.',
    'eq.quadratic.factored.feedback.zero-lost':
      'Do not divide by {x}, because {x} can be 0. Check with 0: {check}. Factor out {x}, and you see both solutions.',
    'eq.quadratic.factored.feedback.product-not-zero':
      'The rule only works when one side is 0. {k} can be a product in many ways. Expand and bring everything to one side: {eq}.',
    'eq.quadratic.pure.lesson.explain':
      '{eq} asks: which numbers multiplied by themselves give 49? {pos}, and also {neg}. On the number line, 7 and −7 are the same distance from 0. There are two solutions.',
    'eq.quadratic.pure.lesson.cases':
      'For {none} there is no solution: a number times itself is never negative. For {zero} there is exactly one solution, 0.',
    'eq.quadratic.factored.lesson.explain':
      'If a product is 0, one factor must be 0: 3 · 4 is never 0, but 3 · 0 is. So {eq} means {a} or {b}. Ask each bracket on its own: when are you 0?',
    'eq.quadratic.factored.lesson.one-side':
      'The rule needs a 0 on one side. So first bring everything to one side and factor. Never divide by {x}: {x} can be 0, and the solution 0 would be lost.',
    'eq.quadratic.factored.lesson.rectangle':
      'Lay out {term} as a rectangle: one big square, {strips} strips and {units} small squares. The sides become {a} and {b}. In numbers: which two numbers add to {strips} and multiply to {units}?',
    'eq.quadratic.summary.heading.pure': 'Pure quadratic equations',
    'eq.quadratic.summary.pure':
      'Get {sq} alone: {eq}. If d is positive there are two solutions (the root and its opposite), if d = 0 one, if d is negative none.',
    'eq.quadratic.summary.number-line': '7 and −7 are the same distance from 0. Both square to 49.',
    'eq.quadratic.summary.heading.factored': 'The zero-product rule',
    'eq.quadratic.summary.zero-rule':
      'A product is 0 if at least one factor is 0. So first bring everything to one side, so that the other side is 0.',
    'eq.quadratic.summary.or': 'or',
    'eq.quadratic.summary.how':
      'How to factor: if the number is missing, factor out {x}. If the {x} term is missing, the difference of two squares helps. If it is the square of a bracket, the first or second binomial formula. Otherwise look for two numbers with the right sum and product.',
    'eq.quadratic.summary.rectangle': 'The rectangle with sides {a} and {b} has the area {term}.',
    'eq.quadratic.summary.never-divide':
      'Never divide by {x}: {x} can be 0, and the solution 0 would be lost. Factor out {x}.',
    'eq.quadratic.summary.context':
      'In word problems a negative solution is often dropped, because a length or a time is not negative. The equation still has it.',
    'eq.quadratic.summary.word.quadratic': 'quadratic equation',
    'eq.quadratic.summary.word.quadratic.meaning':
      'An equation with the square of the unknown and no higher power.',
    'eq.quadratic.summary.word.set': 'solution set',
    'eq.quadratic.summary.word.set.meaning': 'All solutions together, in curly brackets.',
    'eq.quadratic.summary.word.empty': 'empty set',
    'eq.quadratic.summary.word.empty.meaning': 'The set with no element: no solution.',
    'eq.quadratic.summary.word.zero-rule': 'zero-product rule',
    'eq.quadratic.summary.word.zero-rule.meaning': 'A product is 0 exactly when a factor is 0.',
    'eq.quadratic.summary.word.factor': 'factor',
    'eq.quadratic.summary.word.factor.meaning': 'Write a sum as a product.',
    'eq.quadratic.summary.word.double': 'double solution',
    'eq.quadratic.summary.word.double.meaning':
      'Both factors give the same solution, as in (x − 3)² = 0.',
    'eq.quadratic.use.tiles.who': 'A tiler (EFZ)',
    'eq.quadratic.use.tiles.said':
      'A square room has a floor area of {area} m². How long is one side? From {eq}, the side is {side} m. The solution {neg} is dropped, because a length is not negative.',
    'eq.quadratic.use.tiles.side': 'Side in m',
    'eq.quadratic.use.tiles.area': 'Floor area',
    'eq.quadratic.use.pond.who': 'A landscape gardener (EFZ)',
    'eq.quadratic.use.pond.said':
      'A round pond should cover about {area} m². Which radius do you mark out? With π · r² = {area}, r² ≈ 4, so a radius of about 2 m.',
    'eq.quadratic.use.pond.radius': 'Radius in m',
    'eq.quadratic.use.pond.area': 'Area, about',
    'eq.quadratic.use.dive.who': 'At the swimming pool',
    'eq.quadratic.use.dive.said':
      'How long does a jump from the 10 m platform last? Without air resistance you fall about 5 · t² metres in t seconds. From {eq}, t² = 2, so t ≈ {t} seconds.',
    'eq.quadratic.use.dive.time': 'Time in seconds',
    'eq.quadratic.use.dive.fallen': 'fallen',
    'eq.quadratic.use.later.who': 'Further in mathematics',
    'eq.quadratic.use.later.said':
      'Quadratic equations lead to the zeros of parabolas, the quadratic formula at upper secondary school and motion in physics. Most real uses need the formula or a calculator; factoring is the way in.',
  },
  rm: {
    'eq.quadratic.set.letter': 'L',
    'eq.quadratic.set.read':
      '{size, select, none {L è la quantitad vida} one {L cuntegna mo {a}} other {L cuntegna {a} e {b}}}',
    'eq.quadratic.prompt.set': 'Schlia l’equaziun {eq}. Tge quantitad da soluziuns è correcta?',
    'eq.quadratic.prompt.named':
      'Schlia l’equaziun {eq}. Inditgescha la soluziun {which, select, positive {positiva} negative {negativa} larger {pli gronda} other {pli pitschna}}.',
    'eq.quadratic.step.set': 'La quantitad da soluziuns è {set}.',
    'eq.quadratic.step.named':
      'Tschertgada è la soluziun {which, select, positive {positiva} negative {negativa} larger {pli gronda} other {pli pitschna}}: {eq}.',
    'eq.quadratic.step.or': 'Pia {a} u {b}.',
    'eq.quadratic.step.only': 'Pia {eq}, l’unica soluziun.',
    'eq.quadratic.step.check-one': 'Prova: {a}.',
    'eq.quadratic.step.check-two': 'Prova: {a} e {b}.',
    'eq.quadratic.pure.step.two':
      'Tge dumbers dattan quadrads {v}? Dus: {pos} u {neg}, perquai ch’era {check}.',
    'eq.quadratic.pure.step.zero': 'Mo 0 dat quadrà 0: {eq}.',
    'eq.quadratic.pure.step.none':
      'In quadrat n’è mai negativ. Nagin dumber dat quadrà {v}: L’equaziun n’ha nagina soluziun.',
    'eq.quadratic.pure.hint.which': 'Tge dumbers dattan multiplitgads cun sasez {v}?',
    'eq.quadratic.pure.hint.isolate':
      'Metta l’emprim {sq} persul sin ina vart, sco tar ina equaziun lineara.',
    'eq.quadratic.pure.hint.two':
      'Pensa al dumber negativ: Era el dat quadrà in dumber positiv. Stat a dretga in dumber negativ, na datti nagina soluziun.',
    'eq.quadratic.pure.hint.bracket':
      'La parantesa è in dumber, il qual quadrat stat a dretga. Ella po esser positiva u negativa.',
    'eq.quadratic.pure.feedback.negative-root-lost':
      'Era in dumber negativ dat quadrà quest dumber: {check}. Perquai datti duas soluziuns.',
    'eq.quadratic.pure.feedback.halved':
      '{sq} munta {prod}, betg {double}. Prova: {check}, betg {v}.',
    'eq.quadratic.pure.feedback.root-of-negative':
      'In quadrat n’è mai negativ: {check}. Perquai n’ha nagin dumber il quadrat {v}, e i na dat nagina soluziun.',
    'eq.quadratic.pure.feedback.root-of-summands':
      'La ragisch d’ina summa n’è betg la summa da las ragischs. Metta l’emprim {sq} persul: {eq}.',
    'eq.quadratic.factored.step.to-zero':
      'Metta tut sin ina vart, uschia che sin l’autra stat 0: {eq}.',
    'eq.quadratic.factored.step.common': 'Metta avant parantesa: {eq}.',
    'eq.quadratic.factored.step.binomial3': 'Terza formla binomica: {eq}.',
    'eq.quadratic.factored.step.binomial12': 'Formla binomica: {eq}.',
    'eq.quadratic.factored.step.pair':
      'Tschertga dus dumbers cun la summa {sum} ed il product {product}: {u} e {v}. Pia {eq}.',
    'eq.quadratic.factored.step.zero-rule': 'In product è 0, sch’in factur è 0: {a} u {b}.',
    'eq.quadratic.factored.step.zero-rule-one': 'In product è 0, sch’in factur è 0: {a}.',
    'eq.quadratic.factored.hint.zero-rule': 'In product è 0, sch’almain in factur è 0.',
    'eq.quadratic.factored.hint.to-zero':
      'La regla dal product nulla dovra in 0 sin ina vart. Metta l’emprim tut sin ina vart.',
    'eq.quadratic.factored.hint.each': 'Dumonda mintga parantesa: Cura è ella 0?',
    'eq.quadratic.factored.hint.common': 'Metta {x} avant parantesa. Divida mai tras {x}.',
    'eq.quadratic.factored.hint.binomial3':
      'Ina differenza da dus quadrats: Pensa a la terza formla binomica.',
    'eq.quadratic.factored.hint.binomial12':
      'Quai è il quadrat d’ina parantesa: Pensa a l’emprima u a la segunda formla binomica.',
    'eq.quadratic.factored.hint.pair':
      'Tschertga dus dumbers cun la summa {sum} ed il product {product}.',
    'eq.quadratic.factored.feedback.signs-kept':
      'Dumonda mintga parantesa: Cura è ella 0? Ord {zero} resulta {sol}. La soluziun ha l’auter segn ch’il dumber en la parantesa.',
    'eq.quadratic.factored.feedback.zero-lost':
      'Na divida betg tras {x}, perquai che {x} po esser 0. Prova cun 0: {check}. Metta {x} avant parantesa, lura vesas ti omaduas soluziuns.',
    'eq.quadratic.factored.feedback.product-not-zero':
      'La regla vala mo, sche sin ina vart stat 0. {k} po esser in product en bleras manieras. Multiplitgescha ora e metta tut sin ina vart: {eq}.',
    'eq.quadratic.pure.lesson.explain':
      '{eq} dumonda: Tge dumbers dattan multiplitgads cun sasez 49? {pos}, ed era {neg}. Sin la lingia da dumbers èn 7 e −7 tuttina lunsch davent da 0. I dat duas soluziuns.',
    'eq.quadratic.pure.lesson.cases':
      'Tar {none} na datti nagina soluziun: In dumber giada sasez n’è mai negativ. Tar {zero} datti exactamain ina soluziun, numnadamain 0.',
    'eq.quadratic.factored.lesson.explain':
      'Sch’in product è 0, sto in factur esser 0: 3 · 4 n’è mai 0, ma 3 · 0 bain. {eq} munta pia {a} u {b}. Dumonda mintga parantesa: Cura es ti 0?',
    'eq.quadratic.factored.lesson.one-side':
      'La regla dovra in 0 sin ina vart. Metta perquai l’emprim tut sin ina vart e factorisescha. Divida mai tras {x}: {x} po esser 0, e la soluziun 0 giess a perder.',
    'eq.quadratic.factored.lesson.rectangle':
      'Metta {term} sco rectangul: in grond quadrat, {strips} strivlas e {units} pitschens quadrats. Las varts daventan {a} e {b}. En dumbers: Tge dus dumbers dattan addads {strips} e multiplitgads {units}?',
    'eq.quadratic.summary.heading.pure': 'Equaziuns quadraticas puras',
    'eq.quadratic.summary.pure':
      'Metta {sq} persul: {eq}. È d positiv, datti duas soluziuns (la ragisch e ses cuntrari), è d = 0 ina, è d negativ nagina.',
    'eq.quadratic.summary.number-line':
      '7 e −7 èn tuttina lunsch davent da 0. Omadus dattan quadrads 49.',
    'eq.quadratic.summary.heading.factored': 'Regla dal product nulla',
    'eq.quadratic.summary.zero-rule':
      'In product è 0, sch’almain in factur è 0. Metta perquai l’emprim tut sin ina vart, uschia che sin l’autra stat 0.',
    'eq.quadratic.summary.or': 'u',
    'eq.quadratic.summary.how':
      'Uschia factoriseschas ti: Manca il dumber, metta {x} avant parantesa. Manca il term cun {x}, gida la terza formla binomica. Èsi il quadrat d’ina parantesa, l’emprima u la segunda. Uschiglio tschertgas ti dus dumbers cun la summa ed il product adattads.',
    'eq.quadratic.summary.rectangle':
      'Il rectangul cun las varts {a} e {b} ha la surfatscha {term}.',
    'eq.quadratic.summary.never-divide':
      'Divida mai tras {x}: {x} po esser 0, e la soluziun 0 giess a perder. Metta {x} avant parantesa.',
    'eq.quadratic.summary.context':
      'En problems croda ina soluziun negativa savens davent, perquai ch’ina lunghezza u in temp n’è betg negativ. L’equaziun l’ha tuttina.',
    'eq.quadratic.summary.word.quadratic': 'equaziun quadratica',
    'eq.quadratic.summary.word.quadratic.meaning':
      'Ina equaziun cun il quadrat da l’incognita, senza potenza pli auta.',
    'eq.quadratic.summary.word.set': 'quantitad da soluziuns',
    'eq.quadratic.summary.word.set.meaning': 'Tut las soluziuns ensemen, en parantesas onduladas.',
    'eq.quadratic.summary.word.empty': 'quantitad vida',
    'eq.quadratic.summary.word.empty.meaning': 'La quantitad senza element: nagina soluziun.',
    'eq.quadratic.summary.word.zero-rule': 'regla dal product nulla',
    'eq.quadratic.summary.word.zero-rule.meaning': 'In product è 0 exactamain, sch’in factur è 0.',
    'eq.quadratic.summary.word.factor': 'factorisar',
    'eq.quadratic.summary.word.factor.meaning': 'Scriver ina summa sco product.',
    'eq.quadratic.summary.word.double': 'soluziun dubla',
    'eq.quadratic.summary.word.double.meaning':
      'Omadus facturs dattan la medema soluziun, sco tar (x − 3)² = 0.',
    'eq.quadratic.use.tiles.who': 'Plattenpositura EFZ u plattenposider EFZ',
    'eq.quadratic.use.tiles.said':
      'Ina stanza quadratica ha ina surfatscha dal funs da {area} m². Quant lunga è ina vart? Ord {eq} resulta {side} m. La soluziun {neg} croda davent, perquai ch’ina lunghezza n’è betg negativa.',
    'eq.quadratic.use.tiles.side': 'Lunghezza da la vart en m',
    'eq.quadratic.use.tiles.area': 'Surfatscha dal funs',
    'eq.quadratic.use.pond.who': 'Curtgina EFZ u curtgin EFZ, curtins e cuntrada',
    'eq.quadratic.use.pond.said':
      'In pitschen lai radund duai avair var {area} m². Tge radius stoss ins marcar? Cun π · r² = {area} resulta r² ≈ 4, pia in radius da var 2 m.',
    'eq.quadratic.use.pond.radius': 'Radius en m',
    'eq.quadratic.use.pond.area': 'Surfatscha, var',
    'eq.quadratic.use.dive.who': 'En il bogn',
    'eq.quadratic.use.dive.said':
      'Quant ditg dura in sigl da la tur da 10 m? Senza resistenza da l’aria croda ins en t secundas var 5 · t² meters. Ord {eq} resulta t² = 2, pia t ≈ {t} secundas.',
    'eq.quadratic.use.dive.time': 'Temp en secundas',
    'eq.quadratic.use.dive.fallen': 'crudà',
    'eq.quadratic.use.later.who': 'Vinavant en la matematica',
    'eq.quadratic.use.later.said':
      'Equaziuns quadraticas mainan als puncts zero da parabolas, a la formla da soluziun al gimnasi ed a moviments en la fisica. La gronda part da las applicaziuns vairas dovra la formla u in quintader; il factorisar è l’entrada.',
  },
}
