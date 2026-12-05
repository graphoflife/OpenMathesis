/**
 * Messages of eq.word (theory.md sections 5, 6, 7 and 9). Romansh is
 * AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const wordMessages: Messages = {
  'de-CH': {
    'eq.word.prompt': '{situation} {question}',
    'eq.word.prompt.choose': '{situation} {unknown}. Welche Gleichung passt zum Text?',
    'eq.word.riddle.mul-add':
      'Ich denke mir eine Zahl. Ich multipliziere sie mit {a} und addiere {b}. Ich erhalte {c}.',
    'eq.word.riddle.mul-sub':
      'Ich denke mir eine Zahl. Ich multipliziere sie mit {a} und subtrahiere {b}. Ich erhalte {c}.',
    'eq.word.riddle.add-mul':
      'Ich denke mir eine Zahl. Ich addiere {b} und multipliziere das Ergebnis mit {a}. Ich erhalte {c}.',
    'eq.word.riddle.ask': 'Welche Zahl denke ich mir?',
    'eq.word.riddle.x': '{x}: die gedachte Zahl',
    'eq.word.riddle.answer': 'Die gedachte Zahl ist {n}.',
    'eq.word.fixed.camp':
      'Die Klasse von {name} fährt ins Lager. Das Lagerhaus kostet pauschal {f} Franken, das Essen {r} Franken pro Person. Insgesamt kostet das Lager {total} Franken.',
    'eq.word.fixed.camp.ask': 'Wie viele Personen fahren mit?',
    'eq.word.fixed.camp.x': '{x}: Anzahl Personen',
    'eq.word.fixed.camp.answer': '{n} Personen fahren ins Lager.',
    'eq.word.fixed.fair':
      '{name} geht an die Chilbi. Der Eintritt kostet {f} Franken, jede Fahrt {r} Franken. {name} gibt insgesamt {total} Franken aus.',
    'eq.word.fixed.fair.ask': 'Wie viele Fahrten macht {name}?',
    'eq.word.fixed.fair.x': '{x}: Anzahl Fahrten',
    'eq.word.fixed.fair.answer': '{name} macht {n} Fahrten.',
    'eq.word.fixed.taxi':
      'Ein Taxi verlangt eine Grundgebühr von {f} Franken und {r} Franken pro Kilometer. {name} bezahlt für eine Fahrt {total} Franken.',
    'eq.word.fixed.taxi.ask': 'Wie viele Kilometer lang war die Fahrt?',
    'eq.word.fixed.taxi.x': '{x}: Länge der Fahrt in Kilometern',
    'eq.word.fixed.taxi.answer': 'Die Fahrt war {n} Kilometer lang.',
    'eq.word.shares.more':
      '{big} und {small} teilen sich einen Gewinn von {total} Franken. {big} erhält {d} Franken mehr als {small}.',
    'eq.word.shares.times':
      '{big} und {small} teilen sich einen Gewinn von {total} Franken. {big} erhält {d}-mal so viel wie {small}.',
    'eq.word.shares.ask': 'Wie viele Franken erhält {name}?',
    'eq.word.shares.x': '{x}: Betrag von {name} in Franken',
    'eq.word.shares.terms': 'Betrag von {name}: {term}',
    'eq.word.shares.answer': '{name} erhält {n} Franken.',
    'eq.word.consecutive':
      'Die Summe von drei aufeinanderfolgenden natürlichen Zahlen ist {total}.',
    'eq.word.consecutive.ask':
      'Wie heisst die {which, select, small {kleinste} other {grösste}} der drei Zahlen?',
    'eq.word.consecutive.x': '{x}: die kleinste der drei Zahlen',
    'eq.word.consecutive.terms': 'die drei Zahlen sind {a}, {b} und {c}',
    'eq.word.consecutive.answer':
      'Die {which, select, small {kleinste} other {grösste}} Zahl ist {n}.',
    'eq.word.rectangle.bed':
      'Ein rechteckiges Gartenbeet ist {d} m länger als breit. Sein Umfang beträgt {perimeter} m.',
    'eq.word.rectangle.frame':
      'Ein rechteckiger Bilderrahmen ist {d} cm länger als breit. Sein Umfang beträgt {perimeter} cm.',
    'eq.word.rectangle.bed.ask': 'Wie {which, select, width {breit} other {lang}} ist das Beet?',
    'eq.word.rectangle.frame.ask':
      'Wie {which, select, width {breit} other {lang}} ist der Rahmen?',
    'eq.word.rectangle.x': '{x}: Breite in {u}',
    'eq.word.rectangle.terms': 'Länge: {term}',
    'eq.word.rectangle.answer':
      'Die {which, select, width {Breite} other {Länge}} beträgt {n} {u}.',
    'eq.word.triangle':
      'In einem Dreieck ist der zweite Winkel {k}-mal so gross wie der erste. Der dritte Winkel ist {e} Grad {dir, select, more {grösser} other {kleiner}} als der erste.',
    'eq.word.triangle.ask':
      'Wie gross ist der {which, select, first {erste} second {zweite} other {dritte}} Winkel?',
    'eq.word.triangle.x': '{x}: der erste Winkel in Grad',
    'eq.word.triangle.terms': 'die Winkel {a}, {b} und {c}, zusammen 180 Grad',
    'eq.word.triangle.answer':
      'Der {which, select, first {erste} second {zweite} other {dritte}} Winkel misst {n} Grad.',
    'eq.word.offers':
      'Ein Hallenbad hat zwei Tarife. Tarif A: {f} Franken Jahresbeitrag und {r1} Franken pro Eintritt. Tarif B: {r2} Franken pro Eintritt, ohne Jahresbeitrag.',
    'eq.word.offers.ask':
      '{which, select, x {Bei wie vielen Eintritten kosten beide Tarife gleich viel?} other {Bei einer bestimmten Anzahl Eintritte kosten beide Tarife gleich viel. Wie viele Franken sind das?}}',
    'eq.word.offers.x': '{x}: Anzahl Eintritte',
    'eq.word.offers.terms': 'Kosten mit Tarif A: {ta}, Kosten mit Tarif B: {tb}',
    'eq.word.offers.answer':
      '{which, select, x {Bei {n} Eintritten kosten beide Tarife gleich viel.} other {Dann kostet jeder Tarif {n} Franken.}}',
    'eq.word.savings':
      '{p1} hat {a} Franken gespart und legt jede Woche {r1} Franken dazu. {p2} hat {b} Franken und gibt jede Woche {r2} Franken aus.',
    'eq.word.savings.ask':
      '{which, select, x {Nach wie vielen Wochen haben beide gleich viel Geld?} other {Nach einigen Wochen haben beide gleich viel Geld. Wie viele Franken hat dann jede Person?}}',
    'eq.word.savings.x': '{x}: Anzahl Wochen',
    'eq.word.savings.terms': 'Geld von {p1}: {ta}, Geld von {p2}: {tb}',
    'eq.word.savings.answer':
      '{which, select, x {Nach {n} Wochen haben beide gleich viel Geld.} other {Dann hat jede Person {n} Franken.}}',
    'eq.word.unit.francs': 'Fr.',
    'eq.word.unit.people': 'Personen',
    'eq.word.unit.rides': 'Fahrten',
    'eq.word.unit.visits': 'Eintritte',
    'eq.word.unit.weeks': 'Wochen',
    'eq.word.unit.m': 'm',
    'eq.word.unit.m.spoken': 'Meter',
    'eq.word.unit.cm': 'cm',
    'eq.word.unit.cm.spoken': 'Zentimeter',
    'eq.word.step.unknown': 'Lege fest, wofür die Variable steht. {unknown}',
    'eq.word.step.terms': 'Schreibe die anderen Grössen mit {x}: {terms}.',
    'eq.word.step.equation': 'Stelle die Gleichung auf: {eq}.',
    'eq.word.step.choose':
      'Die anderen Gleichungen passen nicht: In einer fehlt der feste Betrag, in der anderen sind der feste Betrag und der Preis pro Stück vertauscht.',
    'eq.word.step.solve': 'Löse die Gleichung: {sol}.',
    'eq.word.step.compute': 'Gefragt ist nicht {x} selbst. Berechne die gesuchte Grösse: {calc}.',
    'eq.word.step.check': 'Prüfe mit den Zahlen aus dem Text: {calc}.',
    'eq.word.step.check-both':
      'Prüfe mit den Zahlen aus dem Text: {left} und {right}. Beide sind gleich.',
    'eq.word.step.answer': 'Antworte mit einem Satz: {answer}',
    'eq.word.hint.unknown': 'Lege zuerst fest, wofür {x} steht, mit Einheit.',
    'eq.word.hint.riddle':
      'Schreibe den Text Schritt für Schritt als Term mit {x}. Der Term ist gleich dem Ergebnis.',
    'eq.word.hint.fixed':
      'Der feste Betrag kommt einmal dazu, der Preis pro Stück so oft, wie {x} angibt.',
    'eq.word.hint.shares':
      'Nenne den kleineren Betrag {x} und schreibe den anderen mit {x}. Zusammen ergeben sie den ganzen Gewinn.',
    'eq.word.hint.consecutive':
      'Ist {x} die kleinste Zahl, so heissen die beiden nächsten {next} und {after}.',
    'eq.word.hint.rectangle':
      'Ein Rechteck hat zwei Breiten und zwei Längen: Der Umfang ist zweimal die Breite plus zweimal die Länge.',
    'eq.word.hint.triangle': 'Die drei Winkel eines Dreiecks ergeben zusammen 180 Grad.',
    'eq.word.hint.offers':
      'Schreibe die Kosten beider Tarife für {x} Eintritte auf und setze sie gleich.',
    'eq.word.hint.savings':
      'Schreibe das Geld beider Personen nach {x} Wochen auf und setze es gleich.',
    'eq.word.feedback.answered-x':
      '{wrong} ist der Wert von {x}. Gefragt ist aber {term}: Setze {wrong} für {x} ein.',
    'eq.word.feedback.part-left-out':
      'In deiner Gleichung fehlt eine Zahl aus dem Text, zum Beispiel der feste Betrag. Markiere jede Zahl im Text und prüfe, ob sie vorkommt. Ein Ergebnis, das nicht zum Text passt, zeigt, dass etwas fehlt.',
    'eq.word.feedback.half-perimeter':
      'Ein Rechteck hat zwei Breiten und zwei Längen. Der Umfang ist zweimal die Breite plus zweimal die Länge.',
    'eq.word.feedback.rate-fixed-swapped':
      'Der Preis pro Stück wird mit der Anzahl multipliziert: {term}. Die {f} Franken kommen nur einmal dazu.',
    'eq.word.feedback.last-step-only':
      'Du hast nur den letzten Rechenschritt rückgängig gemacht. Schreibe den ganzen Text als Gleichung mit {x} auf und löse sie.',
    'eq.word.feedback.undo-wrong-order':
      'Die Gleichung ist {eq}. Mache die Rechenschritte in umgekehrter Reihenfolge rückgängig: Was zuletzt gerechnet wurde, machst du zuerst rückgängig.',
  },
  'fr-CH': {
    'eq.word.prompt': '{situation} {question}',
    'eq.word.prompt.choose': `{situation} {unknown}. Quelle équation correspond au texte${NNBSP}?`,
    'eq.word.riddle.mul-add':
      'Je pense à un nombre. Je le multiplie par {a} et j’ajoute {b}. J’obtiens {c}.',
    'eq.word.riddle.mul-sub':
      'Je pense à un nombre. Je le multiplie par {a} et je soustrais {b}. J’obtiens {c}.',
    'eq.word.riddle.add-mul':
      'Je pense à un nombre. J’ajoute {b} et je multiplie le résultat par {a}. J’obtiens {c}.',
    'eq.word.riddle.ask': `À quel nombre est-ce que je pense${NNBSP}?`,
    'eq.word.riddle.x': `{x}${NBSP}: le nombre pensé`,
    'eq.word.riddle.answer': 'Le nombre pensé est {n}.',
    'eq.word.fixed.camp':
      '{name} part en camp avec sa classe. La maison coûte un forfait de {f} francs, les repas {r} francs par personne. Au total, le camp coûte {total} francs.',
    'eq.word.fixed.camp.ask': `Combien de personnes partent en camp${NNBSP}?`,
    'eq.word.fixed.camp.x': `{x}${NBSP}: nombre de personnes`,
    'eq.word.fixed.camp.answer': '{n} personnes partent en camp.',
    'eq.word.fixed.fair':
      '{name} va à la fête foraine. L’entrée coûte {f} francs, chaque tour de manège {r} francs. {name} dépense en tout {total} francs.',
    'eq.word.fixed.fair.ask': `Combien de tours de manège fait {name}${NNBSP}?`,
    'eq.word.fixed.fair.x': `{x}${NBSP}: nombre de tours`,
    'eq.word.fixed.fair.answer': '{name} fait {n} tours de manège.',
    'eq.word.fixed.taxi':
      'Un taxi demande une prise en charge de {f} francs et {r} francs par kilomètre. {name} paie {total} francs pour une course.',
    'eq.word.fixed.taxi.ask': `Quelle était la longueur de la course, en kilomètres${NNBSP}?`,
    'eq.word.fixed.taxi.x': `{x}${NBSP}: longueur de la course en kilomètres`,
    'eq.word.fixed.taxi.answer': 'La course était longue de {n} kilomètres.',
    'eq.word.shares.more':
      '{big} et {small} se partagent un gain de {total} francs. {big} reçoit {d} francs de plus que {small}.',
    'eq.word.shares.times':
      '{big} et {small} se partagent un gain de {total} francs. {big} reçoit {d} fois autant que {small}.',
    'eq.word.shares.ask': `Combien de francs reçoit {name}${NNBSP}?`,
    'eq.word.shares.x': `{x}${NBSP}: montant reçu par {name}, en francs`,
    'eq.word.shares.terms': `montant reçu par {name}${NBSP}: {term}`,
    'eq.word.shares.answer': '{name} reçoit {n} francs.',
    'eq.word.consecutive': 'La somme de trois nombres naturels consécutifs vaut {total}.',
    'eq.word.consecutive.ask': `Quel est le plus {which, select, small {petit} other {grand}} des trois nombres${NNBSP}?`,
    'eq.word.consecutive.x': `{x}${NBSP}: le plus petit des trois nombres`,
    'eq.word.consecutive.terms': 'les trois nombres sont {a}, {b} et {c}',
    'eq.word.consecutive.answer':
      'Le plus {which, select, small {petit} other {grand}} nombre est {n}.',
    'eq.word.rectangle.bed':
      'La longueur d’une plate-bande rectangulaire dépasse sa largeur de {d} m. Son périmètre mesure {perimeter} m.',
    'eq.word.rectangle.frame':
      'La longueur d’un cadre rectangulaire dépasse sa largeur de {d} cm. Son périmètre mesure {perimeter} cm.',
    'eq.word.rectangle.bed.ask': `Quelle est la {which, select, width {largeur} other {longueur}} de la plate-bande${NNBSP}?`,
    'eq.word.rectangle.frame.ask': `Quelle est la {which, select, width {largeur} other {longueur}} du cadre${NNBSP}?`,
    'eq.word.rectangle.x': `{x}${NBSP}: largeur en {u}`,
    'eq.word.rectangle.terms': `longueur${NBSP}: {term}`,
    'eq.word.rectangle.answer':
      'La {which, select, width {largeur} other {longueur}} mesure {n} {u}.',
    'eq.word.triangle':
      'Dans un triangle, le deuxième angle mesure {k} fois le premier. Le troisième angle mesure {e} degrés de {dir, select, more {plus} other {moins}} que le premier.',
    'eq.word.triangle.ask': `Combien mesure le {which, select, first {premier} second {deuxième} other {troisième}} angle${NNBSP}?`,
    'eq.word.triangle.x': `{x}${NBSP}: le premier angle en degrés`,
    'eq.word.triangle.terms': 'les angles {a}, {b} et {c}, en tout 180 degrés',
    'eq.word.triangle.answer':
      'Le {which, select, first {premier} second {deuxième} other {troisième}} angle mesure {n} degrés.',
    'eq.word.offers': `Une piscine couverte propose deux tarifs. Tarif A${NBSP}: {f} francs de cotisation annuelle et {r1} francs par entrée. Tarif B${NBSP}: {r2} francs par entrée, sans cotisation.`,
    'eq.word.offers.ask': `{which, select, x {Pour combien d’entrées les deux tarifs coûtent-ils la même chose${NNBSP}?} other {Pour un certain nombre d’entrées, les deux tarifs coûtent la même chose. Combien de francs cela fait-il${NNBSP}?}}`,
    'eq.word.offers.x': `{x}${NBSP}: nombre d’entrées`,
    'eq.word.offers.terms': `coût avec le tarif A${NBSP}: {ta}, coût avec le tarif B${NBSP}: {tb}`,
    'eq.word.offers.answer':
      '{which, select, x {Pour {n} entrées, les deux tarifs coûtent la même chose.} other {Chaque tarif coûte alors {n} francs.}}',
    'eq.word.savings':
      '{p1} a économisé {a} francs et ajoute {r1} francs chaque semaine. {p2} a {b} francs et dépense {r2} francs chaque semaine.',
    'eq.word.savings.ask': `{which, select, x {Après combien de semaines les deux personnes ont-elles la même somme${NNBSP}?} other {Après quelques semaines, les deux personnes ont la même somme. Combien de francs chaque personne a-t-elle alors${NNBSP}?}}`,
    'eq.word.savings.x': `{x}${NBSP}: nombre de semaines`,
    'eq.word.savings.terms': `{p1} a {ta}, {p2} a {tb}`,
    'eq.word.savings.answer':
      '{which, select, x {Après {n} semaines, les deux personnes ont la même somme.} other {Chaque personne a alors {n} francs.}}',
    'eq.word.unit.francs': 'fr.',
    'eq.word.unit.people': 'personnes',
    'eq.word.unit.rides': 'tours',
    'eq.word.unit.visits': 'entrées',
    'eq.word.unit.weeks': 'semaines',
    'eq.word.unit.m': 'm',
    'eq.word.unit.m.spoken': 'mètres',
    'eq.word.unit.cm': 'cm',
    'eq.word.unit.cm.spoken': 'centimètres',
    'eq.word.step.unknown': 'Fixe ce que représente la variable. {unknown}',
    'eq.word.step.terms': `Écris les autres grandeurs avec {x}${NBSP}: {terms}.`,
    'eq.word.step.equation': `Pose l’équation${NBSP}: {eq}.`,
    'eq.word.step.choose': `Les autres équations ne conviennent pas${NBSP}: dans l’une, le montant fixe manque${NNBSP}; dans l’autre, le montant fixe et le prix à l’unité sont échangés.`,
    'eq.word.step.solve': `Résous l’équation${NBSP}: {sol}.`,
    'eq.word.step.compute': `On ne demande pas {x} lui-même. Calcule la grandeur cherchée${NBSP}: {calc}.`,
    'eq.word.step.check': `Vérifie avec les nombres du texte${NBSP}: {calc}.`,
    'eq.word.step.check-both': `Vérifie avec les nombres du texte${NBSP}: {left} et {right}. Les deux sont égaux.`,
    'eq.word.step.answer': `Réponds par une phrase${NBSP}: {answer}`,
    'eq.word.hint.unknown': 'Fixe d’abord ce que représente {x}, avec l’unité.',
    'eq.word.hint.riddle':
      'Écris le texte pas à pas comme une expression avec {x}. L’expression est égale au résultat.',
    'eq.word.hint.fixed':
      'Le montant fixe compte une seule fois, le prix à l’unité autant de fois que l’indique {x}.',
    'eq.word.hint.shares':
      'Appelle {x} le plus petit montant et écris l’autre avec {x}. Ensemble, ils donnent tout le gain.',
    'eq.word.hint.consecutive':
      'Si {x} est le plus petit nombre, les deux suivants sont {next} et {after}.',
    'eq.word.hint.rectangle': `Un rectangle a deux largeurs et deux longueurs${NBSP}: le périmètre vaut deux fois la largeur plus deux fois la longueur.`,
    'eq.word.hint.triangle': 'Les trois angles d’un triangle font ensemble 180 degrés.',
    'eq.word.hint.offers': 'Écris le coût des deux tarifs pour {x} entrées et pose-les égaux.',
    'eq.word.hint.savings':
      'Écris l’argent des deux personnes après {x} semaines et pose-les égaux.',
    'eq.word.feedback.answered-x': `{wrong} est la valeur de {x}. Mais on demande {term}${NBSP}: remplace {x} par {wrong}.`,
    'eq.word.feedback.part-left-out':
      'Il manque dans ton équation un nombre du texte, par exemple le montant fixe. Souligne chaque nombre du texte et vérifie qu’il apparaît. Un résultat qui ne va pas avec le texte montre qu’il manque quelque chose.',
    'eq.word.feedback.half-perimeter':
      'Un rectangle a deux largeurs et deux longueurs. Le périmètre vaut deux fois la largeur plus deux fois la longueur.',
    'eq.word.feedback.rate-fixed-swapped': `Le prix à l’unité est multiplié par le nombre${NBSP}: {term}. Les {f} francs ne comptent qu’une fois.`,
    'eq.word.feedback.last-step-only':
      'Tu n’as annulé que la dernière opération. Écris tout le texte comme une équation avec {x} et résous-la.',
    'eq.word.feedback.undo-wrong-order': `L’équation est {eq}. Annule les opérations dans l’ordre inverse${NBSP}: ce qui a été calculé en dernier, tu l’annules en premier.`,
  },
  'it-CH': {
    'eq.word.prompt': '{situation} {question}',
    'eq.word.prompt.choose': '{situation} {unknown}. Quale equazione corrisponde al testo?',
    'eq.word.riddle.mul-add': 'Penso un numero. Lo moltiplico per {a} e aggiungo {b}. Ottengo {c}.',
    'eq.word.riddle.mul-sub':
      'Penso un numero. Lo moltiplico per {a} e sottraggo {b}. Ottengo {c}.',
    'eq.word.riddle.add-mul':
      'Penso un numero. Aggiungo {b} e moltiplico il risultato per {a}. Ottengo {c}.',
    'eq.word.riddle.ask': 'Quale numero ho pensato?',
    'eq.word.riddle.x': '{x}: il numero pensato',
    'eq.word.riddle.answer': 'Il numero pensato è {n}.',
    'eq.word.fixed.camp':
      'La classe di {name} va in colonia. La casa costa un forfait di {f} franchi, i pasti {r} franchi a persona. In totale la colonia costa {total} franchi.',
    'eq.word.fixed.camp.ask': 'Quante persone vanno in colonia?',
    'eq.word.fixed.camp.x': '{x}: numero di persone',
    'eq.word.fixed.camp.answer': '{n} persone vanno in colonia.',
    'eq.word.fixed.fair':
      '{name} va alla fiera. L’entrata costa {f} franchi, ogni giro di giostra {r} franchi. {name} spende in tutto {total} franchi.',
    'eq.word.fixed.fair.ask': 'Quanti giri di giostra fa {name}?',
    'eq.word.fixed.fair.x': '{x}: numero di giri',
    'eq.word.fixed.fair.answer': '{name} fa {n} giri di giostra.',
    'eq.word.fixed.taxi':
      'Un taxi chiede una tariffa di base di {f} franchi e {r} franchi al chilometro. {name} paga {total} franchi per una corsa.',
    'eq.word.fixed.taxi.ask': 'Quanti chilometri era lunga la corsa?',
    'eq.word.fixed.taxi.x': '{x}: lunghezza della corsa in chilometri',
    'eq.word.fixed.taxi.answer': 'La corsa era lunga {n} chilometri.',
    'eq.word.shares.more':
      '{big} e {small} si dividono una vincita di {total} franchi. {big} riceve {d} franchi più di {small}.',
    'eq.word.shares.times':
      '{big} e {small} si dividono una vincita di {total} franchi. {big} riceve {d} volte tanto quanto {small}.',
    'eq.word.shares.ask': 'Quanti franchi riceve {name}?',
    'eq.word.shares.x': '{x}: importo di {name} in franchi',
    'eq.word.shares.terms': 'importo di {name}: {term}',
    'eq.word.shares.answer': '{name} riceve {n} franchi.',
    'eq.word.consecutive': 'La somma di tre numeri naturali consecutivi è {total}.',
    'eq.word.consecutive.ask':
      'Qual è il {which, select, small {più piccolo} other {più grande}} dei tre numeri?',
    'eq.word.consecutive.x': '{x}: il più piccolo dei tre numeri',
    'eq.word.consecutive.terms': 'i tre numeri sono {a}, {b} e {c}',
    'eq.word.consecutive.answer':
      'Il numero {which, select, small {più piccolo} other {più grande}} è {n}.',
    'eq.word.rectangle.bed':
      'La lunghezza di un’aiuola rettangolare supera di {d} m la larghezza. Il suo perimetro misura {perimeter} m.',
    'eq.word.rectangle.frame':
      'La lunghezza di una cornice rettangolare supera di {d} cm la larghezza. Il suo perimetro misura {perimeter} cm.',
    'eq.word.rectangle.bed.ask': 'Quanto è {which, select, width {larga} other {lunga}} l’aiuola?',
    'eq.word.rectangle.frame.ask':
      'Quanto è {which, select, width {larga} other {lunga}} la cornice?',
    'eq.word.rectangle.x': '{x}: larghezza in {u}',
    'eq.word.rectangle.terms': 'lunghezza: {term}',
    'eq.word.rectangle.answer':
      'La {which, select, width {larghezza} other {lunghezza}} misura {n} {u}.',
    'eq.word.triangle':
      'In un triangolo il secondo angolo è {k} volte il primo. Il terzo angolo misura {e} gradi {dir, select, more {in più} other {in meno}} del primo.',
    'eq.word.triangle.ask':
      'Quanto misura il {which, select, first {primo} second {secondo} other {terzo}} angolo?',
    'eq.word.triangle.x': '{x}: il primo angolo in gradi',
    'eq.word.triangle.terms': 'gli angoli {a}, {b} e {c}, in tutto 180 gradi',
    'eq.word.triangle.answer':
      'Il {which, select, first {primo} second {secondo} other {terzo}} angolo misura {n} gradi.',
    'eq.word.offers':
      'Una piscina coperta ha due tariffe. Tariffa A: {f} franchi di quota annuale e {r1} franchi per entrata. Tariffa B: {r2} franchi per entrata, senza quota annuale.',
    'eq.word.offers.ask':
      '{which, select, x {Con quante entrate le due tariffe costano lo stesso?} other {Con un certo numero di entrate le due tariffe costano lo stesso. Quanti franchi sono?}}',
    'eq.word.offers.x': '{x}: numero di entrate',
    'eq.word.offers.terms': 'costo con la tariffa A: {ta}, costo con la tariffa B: {tb}',
    'eq.word.offers.answer':
      '{which, select, x {Con {n} entrate le due tariffe costano lo stesso.} other {Allora ogni tariffa costa {n} franchi.}}',
    'eq.word.savings':
      '{p1} ha risparmiato {a} franchi e ogni settimana ne aggiunge {r1}. {p2} ha {b} franchi e ogni settimana ne spende {r2}.',
    'eq.word.savings.ask':
      '{which, select, x {Dopo quante settimane hanno la stessa somma?} other {Dopo alcune settimane hanno la stessa somma. Quanti franchi ha allora ciascuna persona?}}',
    'eq.word.savings.x': '{x}: numero di settimane',
    'eq.word.savings.terms': 'soldi di {p1}: {ta}, soldi di {p2}: {tb}',
    'eq.word.savings.answer':
      '{which, select, x {Dopo {n} settimane hanno la stessa somma.} other {Allora ciascuna persona ha {n} franchi.}}',
    'eq.word.unit.francs': 'fr.',
    'eq.word.unit.people': 'persone',
    'eq.word.unit.rides': 'giri',
    'eq.word.unit.visits': 'entrate',
    'eq.word.unit.weeks': 'settimane',
    'eq.word.unit.m': 'm',
    'eq.word.unit.m.spoken': 'metri',
    'eq.word.unit.cm': 'cm',
    'eq.word.unit.cm.spoken': 'centimetri',
    'eq.word.step.unknown': 'Stabilisci che cosa rappresenta la variabile. {unknown}',
    'eq.word.step.terms': 'Scrivi le altre grandezze con {x}: {terms}.',
    'eq.word.step.equation': 'Imposta l’equazione: {eq}.',
    'eq.word.step.choose':
      'Le altre equazioni non vanno bene: in una manca l’importo fisso, nell’altra l’importo fisso e il prezzo per unità sono scambiati.',
    'eq.word.step.solve': 'Risolvi l’equazione: {sol}.',
    'eq.word.step.compute': 'Non si chiede {x} stesso. Calcola la grandezza cercata: {calc}.',
    'eq.word.step.check': 'Verifica con i numeri del testo: {calc}.',
    'eq.word.step.check-both': 'Verifica con i numeri del testo: {left} e {right}. Sono uguali.',
    'eq.word.step.answer': 'Rispondi con una frase: {answer}',
    'eq.word.hint.unknown': 'Stabilisci prima che cosa rappresenta {x}, con l’unità.',
    'eq.word.hint.riddle':
      'Scrivi il testo passo per passo come espressione con {x}. L’espressione è uguale al risultato.',
    'eq.word.hint.fixed':
      'L’importo fisso si aggiunge una volta sola, il prezzo per unità tante volte quante indica {x}.',
    'eq.word.hint.shares':
      'Chiama {x} l’importo più piccolo e scrivi l’altro con {x}. Insieme danno tutta la vincita.',
    'eq.word.hint.consecutive':
      'Se {x} è il numero più piccolo, i due successivi sono {next} e {after}.',
    'eq.word.hint.rectangle':
      'Un rettangolo ha due larghezze e due lunghezze: il perimetro è due volte la larghezza più due volte la lunghezza.',
    'eq.word.hint.triangle': 'I tre angoli di un triangolo insieme fanno 180 gradi.',
    'eq.word.hint.offers': 'Scrivi il costo delle due tariffe per {x} entrate e ponili uguali.',
    'eq.word.hint.savings': 'Scrivi i soldi delle due persone dopo {x} settimane e ponili uguali.',
    'eq.word.feedback.answered-x':
      '{wrong} è il valore di {x}. Ma si chiede {term}: sostituisci {wrong} a {x}.',
    'eq.word.feedback.part-left-out':
      'Nella tua equazione manca un numero del testo, per esempio l’importo fisso. Sottolinea ogni numero del testo e verifica che compaia. Un risultato che non va con il testo mostra che manca qualcosa.',
    'eq.word.feedback.half-perimeter':
      'Un rettangolo ha due larghezze e due lunghezze. Il perimetro è due volte la larghezza più due volte la lunghezza.',
    'eq.word.feedback.rate-fixed-swapped':
      'Il prezzo per unità si moltiplica per il numero: {term}. L’importo fisso di {f} franchi si aggiunge una volta sola.',
    'eq.word.feedback.last-step-only':
      'Hai annullato solo l’ultima operazione. Scrivi tutto il testo come equazione con {x} e risolvila.',
    'eq.word.feedback.undo-wrong-order':
      'L’equazione è {eq}. Annulla le operazioni in ordine inverso: ciò che è stato calcolato per ultimo lo annulli per primo.',
  },
  en: {
    'eq.word.prompt': '{situation} {question}',
    'eq.word.prompt.choose': '{situation} {unknown}. Which equation matches the text?',
    'eq.word.riddle.mul-add': 'I think of a number. I multiply it by {a} and add {b}. I get {c}.',
    'eq.word.riddle.mul-sub':
      'I think of a number. I multiply it by {a} and subtract {b}. I get {c}.',
    'eq.word.riddle.add-mul':
      'I think of a number. I add {b} and multiply the result by {a}. I get {c}.',
    'eq.word.riddle.ask': 'Which number am I thinking of?',
    'eq.word.riddle.x': '{x}: the number I think of',
    'eq.word.riddle.answer': 'The number is {n}.',
    'eq.word.fixed.camp':
      '{name}’s class goes to camp. The house costs a flat {f} francs, the food {r} francs per person. In total the camp costs {total} francs.',
    'eq.word.fixed.camp.ask': 'How many people go to camp?',
    'eq.word.fixed.camp.x': '{x}: number of people',
    'eq.word.fixed.camp.answer': '{n} people go to camp.',
    'eq.word.fixed.fair':
      '{name} goes to the fair. Entry costs {f} francs, each ride {r} francs. {name} spends {total} francs in total.',
    'eq.word.fixed.fair.ask': 'How many rides does {name} take?',
    'eq.word.fixed.fair.x': '{x}: number of rides',
    'eq.word.fixed.fair.answer': '{name} takes {n} rides.',
    'eq.word.fixed.taxi':
      'A taxi charges a basic fee of {f} francs and {r} francs per kilometre. {name} pays {total} francs for a ride.',
    'eq.word.fixed.taxi.ask': 'How many kilometres long was the ride?',
    'eq.word.fixed.taxi.x': '{x}: length of the ride in kilometres',
    'eq.word.fixed.taxi.answer': 'The ride was {n} kilometres long.',
    'eq.word.shares.more':
      '{big} and {small} share a prize of {total} francs. {big} gets {d} francs more than {small}.',
    'eq.word.shares.times':
      '{big} and {small} share a prize of {total} francs. {big} gets {d} times as much as {small}.',
    'eq.word.shares.ask': 'How many francs does {name} get?',
    'eq.word.shares.x': '{x}: {name}’s share in francs',
    'eq.word.shares.terms': '{name}’s share: {term}',
    'eq.word.shares.answer': '{name} gets {n} francs.',
    'eq.word.consecutive': 'The sum of three consecutive natural numbers is {total}.',
    'eq.word.consecutive.ask':
      'What is the {which, select, small {smallest} other {largest}} of the three numbers?',
    'eq.word.consecutive.x': '{x}: the smallest of the three numbers',
    'eq.word.consecutive.terms': 'the three numbers are {a}, {b} and {c}',
    'eq.word.consecutive.answer':
      'The {which, select, small {smallest} other {largest}} number is {n}.',
    'eq.word.rectangle.bed':
      'A rectangular garden bed is {d} m longer than it is wide. Its perimeter is {perimeter} m.',
    'eq.word.rectangle.frame':
      'A rectangular picture frame is {d} cm longer than it is wide. Its perimeter is {perimeter} cm.',
    'eq.word.rectangle.bed.ask': 'How {which, select, width {wide} other {long}} is the bed?',
    'eq.word.rectangle.frame.ask': 'How {which, select, width {wide} other {long}} is the frame?',
    'eq.word.rectangle.x': '{x}: width in {u}',
    'eq.word.rectangle.terms': 'length: {term}',
    'eq.word.rectangle.answer': 'The {which, select, width {width} other {length}} is {n} {u}.',
    'eq.word.triangle':
      'In a triangle the second angle is {k} times as large as the first. The third angle is {e} degrees {dir, select, more {larger} other {smaller}} than the first.',
    'eq.word.triangle.ask':
      'How large is the {which, select, first {first} second {second} other {third}} angle?',
    'eq.word.triangle.x': '{x}: the first angle in degrees',
    'eq.word.triangle.terms': 'the angles {a}, {b} and {c}, together 180 degrees',
    'eq.word.triangle.answer':
      'The {which, select, first {first} second {second} other {third}} angle is {n} degrees.',
    'eq.word.offers':
      'An indoor pool has two rates. Rate A: a yearly fee of {f} francs and {r1} francs per visit. Rate B: {r2} francs per visit, no yearly fee.',
    'eq.word.offers.ask':
      '{which, select, x {For how many visits do both rates cost the same?} other {For a certain number of visits both rates cost the same. How many francs is that?}}',
    'eq.word.offers.x': '{x}: number of visits',
    'eq.word.offers.terms': 'cost with rate A: {ta}, cost with rate B: {tb}',
    'eq.word.offers.answer':
      '{which, select, x {For {n} visits both rates cost the same.} other {Then each rate costs {n} francs.}}',
    'eq.word.savings':
      '{p1} has saved {a} francs and adds {r1} francs every week. {p2} has {b} francs and spends {r2} francs every week.',
    'eq.word.savings.ask':
      '{which, select, x {After how many weeks do both have the same amount?} other {After some weeks both have the same amount. How many francs does each have then?}}',
    'eq.word.savings.x': '{x}: number of weeks',
    'eq.word.savings.terms': '{p1}’s money: {ta}, {p2}’s money: {tb}',
    'eq.word.savings.answer':
      '{which, select, x {After {n} weeks both have the same amount.} other {Then each has {n} francs.}}',
    'eq.word.unit.francs': 'Fr.',
    'eq.word.unit.people': 'people',
    'eq.word.unit.rides': 'rides',
    'eq.word.unit.visits': 'visits',
    'eq.word.unit.weeks': 'weeks',
    'eq.word.unit.m': 'm',
    'eq.word.unit.m.spoken': 'metres',
    'eq.word.unit.cm': 'cm',
    'eq.word.unit.cm.spoken': 'centimetres',
    'eq.word.step.unknown': 'Decide what the variable stands for. {unknown}',
    'eq.word.step.terms': 'Write the other quantities with {x}: {terms}.',
    'eq.word.step.equation': 'Set up the equation: {eq}.',
    'eq.word.step.choose':
      'The other equations do not fit: one leaves out the fixed amount, the other swaps the fixed amount and the price per unit.',
    'eq.word.step.solve': 'Solve the equation: {sol}.',
    'eq.word.step.compute':
      'The question does not ask for {x} itself. Work out the asked quantity: {calc}.',
    'eq.word.step.check': 'Check with the numbers from the text: {calc}.',
    'eq.word.step.check-both':
      'Check with the numbers from the text: {left} and {right}. Both are equal.',
    'eq.word.step.answer': 'Answer in a sentence: {answer}',
    'eq.word.hint.unknown': 'First decide what {x} stands for, with its unit.',
    'eq.word.hint.riddle':
      'Write the text step by step as an expression in {x}. The expression equals the result.',
    'eq.word.hint.fixed':
      'The fixed amount counts once, the price per unit as many times as {x} says.',
    'eq.word.hint.shares':
      'Call the smaller share {x} and write the other with {x}. Together they make the whole prize.',
    'eq.word.hint.consecutive':
      'If {x} is the smallest number, the next two are {next} and {after}.',
    'eq.word.hint.rectangle':
      'A rectangle has two widths and two lengths: the perimeter is twice the width plus twice the length.',
    'eq.word.hint.triangle': 'The three angles of a triangle add up to 180 degrees.',
    'eq.word.hint.offers': 'Write the cost of both rates for {x} visits and set them equal.',
    'eq.word.hint.savings': 'Write the money of both people after {x} weeks and set the two equal.',
    'eq.word.feedback.answered-x':
      '{wrong} is the value of {x}. But the question asks for {term}: put {wrong} in for {x}.',
    'eq.word.feedback.part-left-out':
      'Your equation leaves out a number from the text, for example the fixed amount. Mark every number in the text and check that it appears. A result that does not fit the text shows that something is missing.',
    'eq.word.feedback.half-perimeter':
      'A rectangle has two widths and two lengths. The perimeter is twice the width plus twice the length.',
    'eq.word.feedback.rate-fixed-swapped':
      'The price per unit is multiplied by the number: {term}. The {f} francs count only once.',
    'eq.word.feedback.last-step-only':
      'You only undid the last step. Write the whole text as an equation in {x} and solve it.',
    'eq.word.feedback.undo-wrong-order':
      'The equation is {eq}. Undo the steps in reverse order: what was done last is undone first.',
  },
  rm: {
    'eq.word.prompt': '{situation} {question}',
    'eq.word.prompt.choose': '{situation} {unknown}. Tge equaziun correspunda al text?',
    'eq.word.riddle.mul-add':
      'Jau m’imaginesch in dumber. Jau al multiplitgesch cun {a} ed agiunsch {b}. Jau survegn {c}.',
    'eq.word.riddle.mul-sub':
      'Jau m’imaginesch in dumber. Jau al multiplitgesch cun {a} e subtrahesch {b}. Jau survegn {c}.',
    'eq.word.riddle.add-mul':
      'Jau m’imaginesch in dumber. Jau agiunsch {b} e multiplitgesch il resultat cun {a}. Jau survegn {c}.',
    'eq.word.riddle.ask': 'Tge dumber m’imaginesch jau?',
    'eq.word.riddle.x': '{x}: il dumber imaginà',
    'eq.word.riddle.answer': 'Il dumber imaginà è {n}.',
    'eq.word.fixed.camp':
      'La classa da {name} va en champ. La chasa custa paušal {f} francs, il mangiar {r} francs per persuna. En tut custa il champ {total} francs.',
    'eq.word.fixed.camp.ask': 'Quantas persunas van en champ?',
    'eq.word.fixed.camp.x': '{x}: dumber da persunas',
    'eq.word.fixed.camp.answer': '{n} persunas van en champ.',
    'eq.word.fixed.fair':
      '{name} va a la perdanonza. L’entrada custa {f} francs, mintga giada sin la rodella {r} francs. {name} dat or en tut {total} francs.',
    'eq.word.fixed.fair.ask': 'Quantas giadas va {name} sin la rodella?',
    'eq.word.fixed.fair.x': '{x}: dumber da giadas',
    'eq.word.fixed.fair.answer': '{name} va {n} giadas sin la rodella.',
    'eq.word.fixed.taxi':
      'In taxi pretenda ina taxa da basa da {f} francs e {r} francs per kilometer. {name} paja {total} francs per in viadi.',
    'eq.word.fixed.taxi.ask': 'Quants kilometers lung è stà il viadi?',
    'eq.word.fixed.taxi.x': '{x}: lunghezza dal viadi en kilometers',
    'eq.word.fixed.taxi.answer': 'Il viadi è stà {n} kilometers lung.',
    'eq.word.shares.more':
      '{big} e {small} partan in gudogn da {total} francs. {big} survegn {d} francs dapli che {small}.',
    'eq.word.shares.times':
      '{big} e {small} partan in gudogn da {total} francs. {big} survegn {d} giadas uschè bler sco {small}.',
    'eq.word.shares.ask': 'Quants francs survegn {name}?',
    'eq.word.shares.x': '{x}: import da {name} en francs',
    'eq.word.shares.terms': 'import da {name}: {term}',
    'eq.word.shares.answer': '{name} survegn {n} francs.',
    'eq.word.consecutive': 'La summa da trais dumbers natirals consecutivs è {total}.',
    'eq.word.consecutive.ask':
      'Co sa numna il {which, select, small {pli pitschen} other {pli grond}} dals trais dumbers?',
    'eq.word.consecutive.x': '{x}: il pli pitschen dals trais dumbers',
    'eq.word.consecutive.terms': 'ils trais dumbers èn {a}, {b} e {c}',
    'eq.word.consecutive.answer':
      'Il dumber {which, select, small {pli pitschen} other {pli grond}} è {n}.',
    'eq.word.rectangle.bed':
      'In bischen rectangular è {d} m pli lung che lad. Sia circumferenza munta {perimeter} m.',
    'eq.word.rectangle.frame':
      'Ina rama rectangulara è {d} cm pli lunga che lada. Sia circumferenza munta {perimeter} cm.',
    'eq.word.rectangle.bed.ask': 'Quant {which, select, width {lad} other {lung}} è il bischen?',
    'eq.word.rectangle.frame.ask': 'Quant {which, select, width {lada} other {lunga}} è la rama?',
    'eq.word.rectangle.x': '{x}: ladezza en {u}',
    'eq.word.rectangle.terms': 'lunghezza: {term}',
    'eq.word.rectangle.answer':
      'La {which, select, width {ladezza} other {lunghezza}} munta {n} {u}.',
    'eq.word.triangle':
      'En in triangul è il segund angul {k} giadas uschè grond sco l’emprim. Il terz angul è {e} grads {dir, select, more {pli grond} other {pli pitschen}} che l’emprim.',
    'eq.word.triangle.ask':
      'Quant grond è il {which, select, first {emprim} second {segund} other {terz}} angul?',
    'eq.word.triangle.x': '{x}: l’emprim angul en grads',
    'eq.word.triangle.terms': 'ils anguls {a}, {b} e {c}, ensemen 180 grads',
    'eq.word.triangle.answer':
      'Il {which, select, first {emprim} second {segund} other {terz}} angul munta {n} grads.',
    'eq.word.offers':
      'In bogn cuvert ha dus tariffs. Tariff A: {f} francs contribuziun annuala e {r1} francs per entrada. Tariff B: {r2} francs per entrada, senza contribuziun annuala.',
    'eq.word.offers.ask':
      '{which, select, x {Tar quantas entradas custan omadus tariffs tuttina bler?} other {Tar in tschert dumber d’entradas custan omadus tariffs tuttina bler. Quants francs èn quai?}}',
    'eq.word.offers.x': '{x}: dumber d’entradas',
    'eq.word.offers.terms': 'custs cun il tariff A: {ta}, custs cun il tariff B: {tb}',
    'eq.word.offers.answer':
      '{which, select, x {Tar {n} entradas custan omadus tariffs tuttina bler.} other {Lura custa mintga tariff {n} francs.}}',
    'eq.word.savings':
      '{p1} ha spargnà {a} francs e metta mintga emna {r1} francs tiers. {p2} ha {b} francs e dat or mintga emna {r2} francs.',
    'eq.word.savings.ask':
      '{which, select, x {Suenter quantas emnas han omadus tuttina bler daners?} other {Suenter intginas emnas han omadus tuttina bler daners. Quants francs ha lura mintga persuna?}}',
    'eq.word.savings.x': '{x}: dumber d’emnas',
    'eq.word.savings.terms': 'daners da {p1}: {ta}, daners da {p2}: {tb}',
    'eq.word.savings.answer':
      '{which, select, x {Suenter {n} emnas han omadus tuttina bler daners.} other {Lura ha mintga persuna {n} francs.}}',
    'eq.word.unit.francs': 'fr.',
    'eq.word.unit.people': 'persunas',
    'eq.word.unit.rides': 'giadas',
    'eq.word.unit.visits': 'entradas',
    'eq.word.unit.weeks': 'emnas',
    'eq.word.unit.m': 'm',
    'eq.word.unit.m.spoken': 'meters',
    'eq.word.unit.cm': 'cm',
    'eq.word.unit.cm.spoken': 'centimeters',
    'eq.word.step.unknown': 'Fixescha per tge che la variabla stat. {unknown}',
    'eq.word.step.terms': 'Scriva las autras grondezzas cun {x}: {terms}.',
    'eq.word.step.equation': 'Fa l’equaziun: {eq}.',
    'eq.word.step.choose':
      'Las autras equaziuns na correspundan betg: En ina manca l’import fix, en l’autra èn l’import fix ed il pretsch per toc scumbiads.',
    'eq.word.step.solve': 'Schliai l’equaziun: {sol}.',
    'eq.word.step.compute': 'Dumandà n’è betg {x} sez. Quinta la grondezza tschertgada: {calc}.',
    'eq.word.step.check': 'Controllescha cun ils dumbers dal text: {calc}.',
    'eq.word.step.check-both':
      'Controllescha cun ils dumbers dal text: {left} e {right}. Omadus èn tuttina.',
    'eq.word.step.answer': 'Respunda cun ina frasa: {answer}',
    'eq.word.hint.unknown': 'Fixescha l’emprim per tge che {x} stat, cun unitad.',
    'eq.word.hint.riddle':
      'Scriva il text pass per pass sco term cun {x}. Il term è tuttina sco il resultat.',
    'eq.word.hint.fixed':
      'L’import fix vegn tiers ina giada, il pretsch per toc uschè savens sco che {x} di.',
    'eq.word.hint.shares':
      'Numna l’import pli pitschen {x} e scriva l’auter cun {x}. Ensemen dattan els l’entir gudogn.',
    'eq.word.hint.consecutive':
      'Sch’{x} è il dumber il pli pitschen, sa numnan ils dus proxims {next} ed {after}.',
    'eq.word.hint.rectangle':
      'In rectangul ha duas ladezzas e duas lunghezzas: La circumferenza è duas giadas la ladezza plus duas giadas la lunghezza.',
    'eq.word.hint.triangle': 'Ils trais anguls d’in triangul fan ensemen 180 grads.',
    'eq.word.hint.offers':
      'Scriva ils custs dad omadus tariffs per {x} entradas e metta els tuttina.',
    'eq.word.hint.savings':
      'Scriva ils daners da omaduas persunas suenter {x} emnas e metta els tuttina.',
    'eq.word.feedback.answered-x':
      '{wrong} è la valur da {x}. Dumandà è dentant {term}: Metta {wrong} per {x}.',
    'eq.word.feedback.part-left-out':
      'En tia equaziun manca in dumber dal text, per exempel l’import fix. Marchescha mintga dumber en il text e controllescha sch’el cumpara. In resultat che na correspunda betg al text mussa che insatge manca.',
    'eq.word.feedback.half-perimeter':
      'In rectangul ha duas ladezzas e duas lunghezzas. La circumferenza è duas giadas la ladezza plus duas giadas la lunghezza.',
    'eq.word.feedback.rate-fixed-swapped':
      'Il pretsch per toc vegn multiplitgà cun il dumber: {term}. Ils {f} francs vegnan tiers mo ina giada.',
    'eq.word.feedback.last-step-only':
      'Ti has annullà mo l’ultim pass da quint. Scriva l’entir text sco equaziun cun {x} e schliai ella.',
    'eq.word.feedback.undo-wrong-order':
      'L’equaziun è {eq}. Annullescha ils pass da quint en la successiun inversa: Quai ch’è vegnì quintà sco ultim, annulleschas ti sco emprim.',
  },
}
