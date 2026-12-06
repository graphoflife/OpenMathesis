/**
 * Messages of alg.powers-logs (vocabulary: theory.md section 9). German says
 * "Hochzahl" for the exponent and "Numerus" for the argument of a logarithm,
 * as in Swiss Gymnasium books. Romansh is AI-written and goes to the native
 * review (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'alg.powers-logs.sp.approx': 'ungefähr',
    'alg.powers-logs.sp.box': 'Kästchen',
    'alg.powers-logs.sp.fraction': '{a} durch {b}',
    'alg.powers-logs.sp.log': 'Logarithmus zur Basis {b} von {a}',
    'alg.powers-logs.sp.log10': 'Zehnerlogarithmus von {a}',
    'alg.powers-logs.sp.one-over': '1 durch {a}',
    'alg.powers-logs.sp.over-uv': 'u durch v',
    'alg.powers-logs.sp.power': '{b} hoch {e}',
    'alg.powers-logs.sp.root':
      '{n, select, r2 {Quadratwurzel} r3 {dritte Wurzel} r4 {vierte Wurzel} r5 {fünfte Wurzel} r6 {sechste Wurzel} other {Wurzel}} aus {a}',

    'alg.pow.rational.prompt.value': 'Berechne ohne Taschenrechner: {expr}',
    'alg.pow.rational.prompt.exponent': 'Welche Hochzahl gehört ins Kästchen? {eq}',
    'alg.pow.rational.prompt.one-power':
      'Schreibe als eine Potenz von x. Welche Hochzahl gehört ins Kästchen? {eq}',
    'alg.pow.rational.prompt.partial':
      'Ziehe die Wurzel teilweise. Welche Zahl gehört ins Kästchen? {eq}',
    'alg.pow.rational.sp.root-rule': 'n-te Wurzel aus x hoch a gleich x hoch a durch n',
    'alg.pow.rational.step.negative':
      'Negative Hochzahl: Rechne mit der positiven Hochzahl und nimm am Schluss den Kehrwert. {eq}',
    'alg.pow.rational.step.meaning':
      'Der Nenner {n} sagt, welche Wurzel du ziehst, der Zähler {m} ist die Hochzahl: {eq}',
    'alg.pow.rational.step.meaning-root': 'Der Nenner {n} sagt, welche Wurzel du ziehst: {eq}',
    'alg.pow.rational.step.root': '{eq}, denn {check}.',
    'alg.pow.rational.step.then': 'Dann: {eq}',
    'alg.pow.rational.step.reciprocal': 'Jetzt der Kehrwert: {eq}',
    'alg.pow.rational.step.same-base': 'Schreibe beide Zahlen als Potenz von {p}: {eq1} und {eq2}.',
    'alg.pow.rational.step.compare':
      'Potenz einer Potenz: {n} mal die gesuchte Hochzahl muss {m} ergeben. {eq}',
    'alg.pow.rational.step.as-powers': 'Schreibe jede Wurzel als Potenz: {list}',
    'alg.pow.rational.step.add':
      'Gleiche Basis, mal: Die Hochzahlen werden addiert. Mache die Brüche gleichnamig: {eq}',
    'alg.pow.rational.step.subtract':
      'Gleiche Basis, geteilt: Die Hochzahlen werden subtrahiert. Mache die Brüche gleichnamig: {eq}',
    'alg.pow.rational.step.nest':
      'Wurzel aus einer Potenz: Die Hochzahlen werden multipliziert. {eq}',
    'alg.pow.rational.step.square-factor': 'In {r} steckt die Quadratzahl {sq}: {eq}',
    'alg.pow.rational.step.collect':
      'Gleiche Wurzeln fasst du zusammen wie gleiche Variablen: {eq}',
    'alg.pow.rational.step.add-first':
      'Unter der Wurzel steht eine Summe. Rechne sie zuerst aus: {eq}',
    'alg.pow.rational.hint.denominator':
      'Der Nenner der Hochzahl sagt, welche Wurzel du ziehst. Ziehe zuerst die Wurzel, dann rechne die Potenz.',
    'alg.pow.rational.hint.negative':
      'Negative Hochzahl: Rechne zuerst mit der positiven Hochzahl und nimm am Schluss den Kehrwert.',
    'alg.pow.rational.hint.which': 'Welche Zahl hoch {n} ergibt {b}?',
    'alg.pow.rational.hint.same-base': 'Schreibe {b} und {v} als Potenzen derselben Basis.',
    'alg.pow.rational.hint.as-power': 'Schreibe jede Wurzel als Potenz: {rule}',
    'alg.pow.rational.hint.mul': 'Mal: Hochzahlen addieren. Mache die Brüche zuerst gleichnamig.',
    'alg.pow.rational.hint.div':
      'Geteilt: Hochzahlen subtrahieren. Mache die Brüche zuerst gleichnamig.',
    'alg.pow.rational.hint.nest': 'Wurzel aus einer Wurzel: Die Hochzahlen werden multipliziert.',
    'alg.pow.rational.hint.square': 'Suche die grösste Quadratzahl, die in {r} als Faktor steckt.',
    'alg.pow.rational.hint.pull':
      'Aus der Quadratzahl ziehst du die Wurzel, der Rest bleibt unter der Wurzel.',
    'alg.pow.rational.hint.sum': 'Unter der Wurzel steht eine Summe. Rechne sie zuerst aus.',
    'alg.pow.rational.hint.no-law':
      'Für Summen gibt es kein Wurzelgesetz: Die Wurzel aus 9 + 16 ist 5, nicht 3 + 4.',
    'alg.pow.rational.feedback.exp-as-factor':
      'Eine Hochzahl ist kein Faktor: Rechne nicht {prod}. Der Nenner sagt, welche Wurzel du ziehst: {eq}',
    'alg.pow.rational.feedback.root-index-swapped':
      'Wurzel und Hochzahl sind vertauscht. Der Nenner {n} ist die Wurzel, der Zähler {m} die Hochzahl: {eq}',
    'alg.pow.rational.feedback.negative-sign':
      'Das Minus in der Hochzahl macht das Ergebnis nicht negativ. Es bedeutet Kehrwert, wie bei {eq}.',
    'alg.pow.rational.feedback.root-of-sum':
      'Die Wurzel einer Summe ist nicht die Summe der Wurzeln. Rechne zuerst unter der Wurzel: {eq}.',
    'alg.pow.rational.feedback.exp-fraction-add':
      'Brüche addierst du nicht, indem du Zähler und Nenner addierst. Mache sie gleichnamig: {eq}',
    'alg.pow.rational.feedback.exp-multiplied':
      'Gleiche Basis, mal: Die Hochzahlen werden addiert, nicht multipliziert. {eq}',
    'alg.pow.rational.lesson.square':
      'Die Potenzgesetze sollen auch für Brüche als Hochzahl gelten. Dann ist {eq}. Also ist 9 hoch ein Halb die Zahl, deren Quadrat 9 ist: {res}',
    'alg.pow.rational.lesson.rule':
      'Der Nenner ist die Wurzel, der Zähler die Hochzahl. Ziehe zuerst die Wurzel, dann bleiben die Zahlen klein: {eq}',

    'alg.log.def.prompt.value': 'Berechne ohne Taschenrechner: {expr}',
    'alg.log.def.prompt.to-log': 'Welche Gleichung sagt dasselbe wie {eq}?',
    'alg.log.def.prompt.to-exp': 'Welche Gleichung sagt dasselbe wie {eq}?',
    'alg.log.def.prompt.unknown': 'Bestimme x: {eq}',
    'alg.log.def.step.question':
      '{b} hoch wie viel ergibt {a}? Der Logarithmus ist diese Hochzahl.',
    'alg.log.def.step.count':
      'Zähle die Potenzen: {list}. Das {k, plural, one {ist # Faktor} other {sind # Faktoren}}.',
    'alg.log.def.step.zero': 'Jede Basis hoch 0 ergibt 1: {eq}',
    'alg.log.def.step.reciprocal': 'Ein Kehrwert heisst negative Hochzahl: {eq}',
    'alg.log.def.step.power': 'Also {eq}.',
    'alg.log.def.step.common-base': 'Schreibe beide als Potenz von {c}: {eq1} und {eq2}.',
    'alg.log.def.step.solve': 'Aus {eq} folgt {lin}, also {x}.',
    'alg.log.def.step.roles':
      'In der Potenz ist {b} die Basis, {k} die Hochzahl und {a} das Ergebnis. Der Logarithmus fragt nach der Hochzahl.',
    'alg.log.def.step.translate': '{eq1} heisst dasselbe wie {eq2}.',
    'alg.log.def.step.means': '{eq1} heisst {eq2}.',
    'alg.log.def.step.find-base': 'Welche Zahl hoch {k} ergibt {a}? {eq}',
    'alg.log.def.step.then': 'Rechne: {eq}',
    'alg.log.def.hint.question': 'Frage: {b} hoch wie viel ergibt {a}?',
    'alg.log.def.hint.count':
      'Multipliziere {b} so lange mit sich selbst, bis die Zahl erreicht ist. Zähle die Faktoren.',
    'alg.log.def.hint.zero': 'Welche Hochzahl ergibt bei jeder Basis 1?',
    'alg.log.def.hint.negative':
      'Eine Zahl unter 1 braucht eine negative Hochzahl: Ein Kehrwert heisst Minus in der Hochzahl.',
    'alg.log.def.hint.common-base': 'Schreibe die Basis und die Zahl als Potenzen von {c}.',
    'alg.log.def.hint.roles':
      'Suche in der Gleichung die Basis, die Hochzahl und das Ergebnis der Potenz.',
    'alg.log.def.hint.exponent':
      'Ein Logarithmus ist immer eine Hochzahl: Der Logarithmus zur Basis b von a ist k heisst b hoch k gleich a.',
    'alg.log.def.hint.means':
      'Schreibe die Gleichung als Potenz: Die Basis des Logarithmus wird die Basis der Potenz.',
    'alg.log.def.feedback.quotient':
      '{expr} ist keine Division. Frage: {b} hoch wie viel ergibt {a}?',
    'alg.log.def.feedback.quotient-unknown':
      'Ein Logarithmus ist keine Division. Schreibe die Gleichung als Potenz.',
    'alg.log.def.feedback.base-arg-swapped':
      'Basis und Zahl sind vertauscht. Frage: {b} hoch wie viel ergibt {a}, nicht umgekehrt.',
    'alg.log.def.feedback.base-arg-swapped-choice':
      'Hier sind Basis und Ergebnis vertauscht. Die Basis der Potenz bleibt die Basis des Logarithmus.',
    'alg.log.def.feedback.sign-lost':
      '{eq}, nicht {a}. Für eine Zahl unter 1 ist die Hochzahl negativ.',
    'alg.log.def.feedback.sign-lost-unknown':
      'Achte auf das Vorzeichen: Eine negative Hochzahl ergibt eine Zahl unter 1.',
    'alg.log.def.feedback.log-one':
      'Jede Basis hoch 0 ergibt 1: {eq}. Darum ist der Logarithmus von 1 immer 0.',
    'alg.log.def.feedback.log-base':
      'Die Basis hoch 1 ergibt die Basis selbst: {eq}. Darum ist das Ergebnis 1.',
    'alg.log.def.feedback.form-swapped':
      'Hier sind Basis und Hochzahl vertauscht. Die Basis bleibt die Basis, und der Logarithmus ist die Hochzahl.',
    'alg.log.def.lesson.question':
      '{log} fragt: 2 hoch wie viel ergibt 8? Zähle: {count}. Das sind drei Faktoren 2, also {eq}. Ein Logarithmus ist immer eine Hochzahl.',
    'alg.log.def.lesson.special':
      'Zwei Werte gelten für jede Basis: {one}, weil b hoch 0 gleich 1 ist, und {base}, weil b hoch 1 gleich b ist. Von 0 und von negativen Zahlen gibt es keinen Logarithmus.',
    'alg.log.def.lesson.table':
      'Schreibe die Potenzen von 2 in eine Reihe: {row}. Der Logarithmus zur Basis 2 ist die Hochzahl in dieser Reihe: {eq}.',
    'alg.log.def.lesson.down':
      'Die Reihe geht auch nach unten weiter, jedes Mal durch 2: {row}. Darum ist {eq}.',

    'alg.log.laws.prompt.value': 'Berechne ohne Taschenrechner: {expr}',
    'alg.log.laws.prompt.box': 'Welche Zahl gehört ins Kästchen? {eq}',
    'alg.log.laws.prompt.change':
      'Berechne {expr} mit dem Taschenrechner. Runde auf 2 Dezimalstellen.',
    'alg.log.laws.prompt.which':
      'Welche Gleichung ist ein Logarithmengesetz? Es gilt für alle positiven Zahlen u und v und jede Zahl r.',
    'alg.log.laws.step.law-product': 'Logarithmus eines Produkts: Summe der Logarithmen. {eq}',
    'alg.log.laws.step.law-quotient':
      'Logarithmus eines Quotienten: Differenz der Logarithmen. {eq}',
    'alg.log.laws.step.law-power':
      'Logarithmus einer Potenz: Die Hochzahl kommt als Faktor nach vorn. {eq}',
    'alg.log.laws.step.known': '{eq}, denn {why}.',
    'alg.log.laws.step.both': '{eq1} und {eq2}.',
    'alg.log.laws.step.then': 'Dann: {eq}',
    'alg.log.laws.step.back-product':
      'Eine Summe von Logarithmen ist der Logarithmus des Produkts: {eq}',
    'alg.log.laws.step.back-quotient':
      'Eine Differenz von Logarithmen ist der Logarithmus des Quotienten: {eq}',
    'alg.log.laws.step.change-rule': 'Basiswechsel: {eq}',
    'alg.log.laws.step.calculate': 'Mit dem Taschenrechner: {eq}',
    'alg.log.laws.step.check': 'Probe: {eq}, das ist ungefähr {a}.',
    'alg.log.laws.step.which-true':
      '{law, select, product {Das Produktgesetz} quotient {Das Quotientengesetz} other {Das Potenzgesetz}} stimmt: {eq}',
    'alg.log.laws.step.which-check': 'Probe mit Zahlen: {right}. Die falsche Version gibt {wrong}.',
    'alg.log.laws.step.which-sum': 'Für eine Summe im Logarithmus gibt es kein Gesetz.',
    'alg.log.laws.hint.powers': 'Schreibe die Zahlen als Potenzen von {c}.',
    'alg.log.laws.hint.law':
      '{law, select, product {Produktgesetz} quotient {Quotientengesetz} other {Potenzgesetz}}: {eq}',
    'alg.log.laws.hint.combine':
      'Fasse zu einem einzigen Logarithmus zusammen. {law, select, product {Produktgesetz} other {Quotientengesetz}}: {eq}',
    'alg.log.laws.hint.split':
      'Zerlege mit den Gesetzen: Ein Produkt wird zur Summe, ein Quotient zur Differenz, eine Hochzahl zum Faktor.',
    'alg.log.laws.hint.known': 'Den Logarithmus einer Potenz der Basis kennst du: {eq}',
    'alg.log.laws.hint.change': 'Der Taschenrechner kennt ln und log. Basiswechsel: {eq}',
    'alg.log.laws.hint.round': 'Runde erst am Schluss auf 2 Dezimalstellen.',
    'alg.log.laws.hint.test':
      'Teste jede Gleichung mit Zahlen, zum Beispiel mit der Basis 2, u = 4 und v = 8.',
    'alg.log.laws.hint.no-sum':
      'Ein Produkt wird zur Summe, ein Quotient zur Differenz, eine Hochzahl zum Faktor. Für Summen gibt es kein Gesetz.',
    'alg.log.laws.feedback.product-multiplied':
      'Der Logarithmus eines Produkts ist die Summe der Logarithmen, nicht ihr Produkt: {eq}',
    'alg.log.laws.feedback.quotient-divided':
      'Der Logarithmus eines Quotienten ist die Differenz der Logarithmen, nicht ihr Quotient: {eq}',
    'alg.log.laws.feedback.power-outside':
      'Die Hochzahl kommt als Faktor vor den Logarithmus: {eq}',
    'alg.log.laws.feedback.base-change-inverted':
      'Der Bruch ist umgekehrt: Der Logarithmus der Zahl gehört in den Zähler. Probe: {eq}, weit weg von {a}.',
    'alg.log.laws.feedback.which-sum':
      'Für eine Summe im Logarithmus gibt es kein Gesetz: {right}, aber {wrong}.',
    'alg.log.laws.feedback.which-product':
      'Ein Produkt im Logarithmus wird zur Summe, nicht zum Produkt: {right}, aber {wrong}.',
    'alg.log.laws.feedback.which-quotient':
      'Ein Quotient im Logarithmus wird zur Differenz, nicht zum Quotienten: {right}, aber {wrong}.',
    'alg.log.laws.feedback.which-power':
      'Die Hochzahl kommt als Faktor vor den Logarithmus, nicht an den Logarithmus: {right}, aber {wrong}.',
    'alg.log.laws.lesson.table':
      'Bei den Zweierpotenzen werden beim Multiplizieren die Hochzahlen addiert: {eq}. Der Logarithmus liest die Hochzahlen ab: {log}.',
    'alg.log.laws.lesson.laws':
      'Daraus folgen drei Gesetze für positive u und v: {p}, {q} und {r}.',
    'alg.log.laws.lesson.careful':
      'Für Summen gibt es kein Gesetz: {eq} ist ungefähr 3.04, aber {wrong}.',

    'alg.powers-logs.summary.h-roots': 'Rationale Exponenten und Wurzeln',
    'alg.powers-logs.summary.rational':
      'Der Nenner der Hochzahl ist die Wurzel, der Zähler die Hochzahl. Ein Minus heisst Kehrwert. Die Basis ist positiv.',
    'alg.powers-logs.summary.roots':
      'Alle Potenzgesetze gelten auch für Brüche als Hochzahl, also auch für Wurzeln. Teilweise Wurzelziehen: eine Quadratzahl herausziehen.',
    'alg.powers-logs.summary.no-sum': 'Für Summen gibt es kein Wurzelgesetz.',
    'alg.powers-logs.summary.h-log': 'Der Logarithmus',
    'alg.powers-logs.summary.definition':
      'Der Logarithmus zur Basis b von a ist die Hochzahl, mit der man b potenzieren muss, um a zu erhalten (b > 0, b ≠ 1, a > 0).',
    'alg.powers-logs.summary.special':
      'Diese Werte gelten für jede Basis. Von 0 und von negativen Zahlen gibt es keinen Logarithmus.',
    'alg.powers-logs.summary.notation':
      'log ohne Basis ist der Zehnerlogarithmus (Basis 10), ln der natürliche Logarithmus (Basis e, ungefähr 2.718). Beide sind Tasten auf dem Taschenrechner.',
    'alg.powers-logs.summary.h-laws': 'Logarithmengesetze',
    'alg.powers-logs.summary.laws':
      'Ein Produkt wird zur Summe, ein Quotient zur Differenz, eine Hochzahl zum Faktor. Für Summen gibt es kein Gesetz.',
    'alg.powers-logs.summary.change':
      'Basiswechsel: So rechnet der Taschenrechner jeden Logarithmus mit ln oder log. Runde erst am Schluss.',
    'alg.powers-logs.summary.word.radicand': 'Radikand',
    'alg.powers-logs.summary.word.radicand.meaning': 'Die Zahl unter der Wurzel.',
    'alg.powers-logs.summary.word.numerus': 'Numerus',
    'alg.powers-logs.summary.word.numerus.meaning': 'Die Zahl, von der man den Logarithmus nimmt.',
    'alg.powers-logs.summary.word.lg': 'Zehnerlogarithmus',
    'alg.powers-logs.summary.word.lg.meaning':
      'Der Logarithmus zur Basis 10, geschrieben log oder lg.',
    'alg.powers-logs.summary.word.change': 'Basiswechsel',
    'alg.powers-logs.summary.word.change.meaning':
      'Einen Logarithmus mit einer anderen Basis ausrechnen: log zur Basis b von a ist ln a durch ln b.',

    'alg.powers-logs.use.ph.who': 'Im Schwimmbad und in der Chemie',
    'alg.powers-logs.use.ph.said':
      'Der pH-Wert misst, wie sauer Wasser ist: {ph}, wobei c die Konzentration der H⁺-Ionen in mol pro Liter ist. Badewasser hat etwa pH 7.2, also c = {c} mol/l. Ein pH-Schritt nach unten heisst zehnmal mehr H⁺-Ionen.',
    'alg.powers-logs.use.ph.formula': 'pH gleich minus Zehnerlogarithmus von c',
    'alg.powers-logs.use.paper.who': 'Eine Drucktechnologin EFZ',
    'alg.powers-logs.use.paper.said':
      'Ein A4-Blatt misst 210 mal 297 mm: {ratio}, fast genau {root}. Faltest du es in der Mitte, entsteht A5 mit dem gleichen Seitenverhältnis. Das klappt nur mit dem Verhältnis Wurzel 2. A0 hat eine Fläche von 1 m², jedes Format halbiert sie.',
    'alg.powers-logs.use.paper.slider': 'Format A',
    'alg.powers-logs.use.paper.line': 'Fläche',
    'alg.powers-logs.use.piano.who': 'Ein Musikinstrumentenbauer EFZ beim Klavierstimmen',
    'alg.powers-logs.use.piano.said':
      'Von einem Halbton zum nächsten wird die Frequenz mit {step} multipliziert. Zwölf Halbtöne ergeben eine Oktave: {octave}. Vom Kammerton a mit 440 Hz drei Halbtöne hinauf: {c} Hz, das ist das c.',
    'alg.powers-logs.use.sound.who': 'Eine Audioakustikerin EFZ',
    'alg.powers-logs.use.sound.said':
      'Der Schallpegel in Dezibel ist {l}: I ist die Schallintensität, I₀ die Hörschwelle. Plus 10 dB heisst zehnmal so viel Intensität. Darum ist ein Konzert mit 100 dB nicht nur etwas lauter als ein Bahnhof mit 80 dB, sondern hundertmal so intensiv.',
    'alg.powers-logs.use.sound.formula': 'L gleich 10 mal Zehnerlogarithmus von I durch I null',
  },
  'fr-CH': {
    'alg.powers-logs.sp.approx': 'environ',
    'alg.powers-logs.sp.box': 'case',
    'alg.powers-logs.sp.fraction': '{a} sur {b}',
    'alg.powers-logs.sp.log': 'logarithme en base {b} de {a}',
    'alg.powers-logs.sp.log10': 'logarithme décimal de {a}',
    'alg.powers-logs.sp.one-over': '1 sur {a}',
    'alg.powers-logs.sp.over-uv': 'u sur v',
    'alg.powers-logs.sp.power': '{b} puissance {e}',
    'alg.powers-logs.sp.root':
      '{n, select, r2 {racine carrée} r3 {racine cubique} r4 {racine quatrième} r5 {racine cinquième} r6 {racine sixième} other {racine}} de {a}',

    'alg.pow.rational.prompt.value': `Calcule sans calculatrice${NBSP}: {expr}`,
    'alg.pow.rational.prompt.exponent': `Quel exposant va dans la case${NNBSP}? {eq}`,
    'alg.pow.rational.prompt.one-power': `Écris sous la forme d’une seule puissance de x. Quel exposant va dans la case${NNBSP}? {eq}`,
    'alg.pow.rational.prompt.partial': `Extrais la racine en partie. Quel nombre va dans la case${NNBSP}? {eq}`,
    'alg.pow.rational.sp.root-rule': 'racine n-ième de x puissance a égale x puissance a sur n',
    'alg.pow.rational.step.negative': `Exposant négatif${NBSP}: calcule avec l’exposant positif et prends l’inverse à la fin. {eq}`,
    'alg.pow.rational.step.meaning': `Le dénominateur {n} dit quelle racine tu prends, le numérateur {m} est l’exposant${NBSP}: {eq}`,
    'alg.pow.rational.step.meaning-root': `Le dénominateur {n} dit quelle racine tu prends${NBSP}: {eq}`,
    'alg.pow.rational.step.root': '{eq}, car {check}.',
    'alg.pow.rational.step.then': `Ensuite${NBSP}: {eq}`,
    'alg.pow.rational.step.reciprocal': `Maintenant l’inverse${NBSP}: {eq}`,
    'alg.pow.rational.step.same-base': `Écris les deux nombres comme puissances de {p}${NBSP}: {eq1} et {eq2}.`,
    'alg.pow.rational.step.compare': `Puissance d’une puissance${NBSP}: {n} fois l’exposant cherché doit donner {m}. {eq}`,
    'alg.pow.rational.step.as-powers': `Écris chaque racine comme une puissance${NBSP}: {list}`,
    'alg.pow.rational.step.add': `Même base, multiplication${NBSP}: on additionne les exposants. Mets les fractions au même dénominateur${NBSP}: {eq}`,
    'alg.pow.rational.step.subtract': `Même base, division${NBSP}: on soustrait les exposants. Mets les fractions au même dénominateur${NBSP}: {eq}`,
    'alg.pow.rational.step.nest': `Racine d’une puissance${NBSP}: on multiplie les exposants. {eq}`,
    'alg.pow.rational.step.square-factor': `{r} contient le carré {sq}${NBSP}: {eq}`,
    'alg.pow.rational.step.collect': `Regroupe les racines égales comme des variables égales${NBSP}: {eq}`,
    'alg.pow.rational.step.add-first': `Sous la racine, il y a une somme. Calcule-la d’abord${NBSP}: {eq}`,
    'alg.pow.rational.hint.denominator':
      'Le dénominateur de l’exposant dit quelle racine tu prends. Prends d’abord la racine, puis calcule la puissance.',
    'alg.pow.rational.hint.negative': `Exposant négatif${NBSP}: calcule d’abord avec l’exposant positif et prends l’inverse à la fin.`,
    'alg.pow.rational.hint.which': `Quel nombre puissance {n} donne {b}${NNBSP}?`,
    'alg.pow.rational.hint.same-base': 'Écris {b} et {v} comme puissances de la même base.',
    'alg.pow.rational.hint.as-power': `Écris chaque racine comme une puissance${NBSP}: {rule}`,
    'alg.pow.rational.hint.mul': `Multiplication${NBSP}: additionner les exposants. Mets d’abord les fractions au même dénominateur.`,
    'alg.pow.rational.hint.div': `Division${NBSP}: soustraire les exposants. Mets d’abord les fractions au même dénominateur.`,
    'alg.pow.rational.hint.nest': `Racine d’une racine${NBSP}: on multiplie les exposants.`,
    'alg.pow.rational.hint.square': 'Cherche le plus grand carré qui est un facteur de {r}.',
    'alg.pow.rational.hint.pull': 'Tu prends la racine du carré, le reste reste sous la racine.',
    'alg.pow.rational.hint.sum': 'Sous la racine, il y a une somme. Calcule-la d’abord.',
    'alg.pow.rational.hint.no-law': `Il n’y a pas de règle des racines pour les sommes${NBSP}: la racine de 9 + 16 est 5, pas 3 + 4.`,
    'alg.pow.rational.feedback.exp-as-factor': `Un exposant n’est pas un facteur${NBSP}: ne calcule pas {prod}. Le dénominateur dit quelle racine tu prends${NBSP}: {eq}`,
    'alg.pow.rational.feedback.root-index-swapped': `Racine et exposant sont inversés. Le dénominateur {n} est la racine, le numérateur {m} l’exposant${NBSP}: {eq}`,
    'alg.pow.rational.feedback.negative-sign':
      'Le moins dans l’exposant ne rend pas le résultat négatif. Il veut dire inverse, comme pour {eq}.',
    'alg.pow.rational.feedback.root-of-sum': `La racine d’une somme n’est pas la somme des racines. Calcule d’abord sous la racine${NBSP}: {eq}.`,
    'alg.pow.rational.feedback.exp-fraction-add': `On n’additionne pas des fractions en additionnant numérateurs et dénominateurs. Mets-les au même dénominateur${NBSP}: {eq}`,
    'alg.pow.rational.feedback.exp-multiplied': `Même base, multiplication${NBSP}: on additionne les exposants, on ne les multiplie pas. {eq}`,
    'alg.pow.rational.lesson.square': `Les règles des puissances doivent aussi valoir avec des fractions comme exposants. Alors {eq}. Donc 9 puissance un demi est le nombre dont le carré vaut 9${NBSP}: {res}`,
    'alg.pow.rational.lesson.rule': `Le dénominateur est la racine, le numérateur l’exposant. Prends d’abord la racine, ainsi les nombres restent petits${NBSP}: {eq}`,

    'alg.log.def.prompt.value': `Calcule sans calculatrice${NBSP}: {expr}`,
    'alg.log.def.prompt.to-log': `Quelle équation dit la même chose que {eq}${NNBSP}?`,
    'alg.log.def.prompt.to-exp': `Quelle équation dit la même chose que {eq}${NNBSP}?`,
    'alg.log.def.prompt.unknown': `Détermine x${NBSP}: {eq}`,
    'alg.log.def.step.question': `{b} puissance combien donne {a}${NNBSP}? Le logarithme est cet exposant.`,
    'alg.log.def.step.count': `Compte les puissances${NBSP}: {list}. {k, plural, one {C’est # facteur} other {Ce sont # facteurs}}.`,
    'alg.log.def.step.zero': `Toute base puissance 0 donne 1${NBSP}: {eq}`,
    'alg.log.def.step.reciprocal': `Un inverse veut dire un exposant négatif${NBSP}: {eq}`,
    'alg.log.def.step.power': 'Donc {eq}.',
    'alg.log.def.step.common-base': `Écris les deux comme puissances de {c}${NBSP}: {eq1} et {eq2}.`,
    'alg.log.def.step.solve': 'De {eq} on tire {lin}, donc {x}.',
    'alg.log.def.step.roles':
      'Dans la puissance, {b} est la base, {k} l’exposant et {a} le résultat. Le logarithme demande l’exposant.',
    'alg.log.def.step.translate': '{eq1} dit la même chose que {eq2}.',
    'alg.log.def.step.means': '{eq1} veut dire {eq2}.',
    'alg.log.def.step.find-base': `Quel nombre puissance {k} donne {a}${NNBSP}? {eq}`,
    'alg.log.def.step.then': `Calcule${NBSP}: {eq}`,
    'alg.log.def.hint.question': `Demande-toi${NBSP}: {b} puissance combien donne {a}${NNBSP}?`,
    'alg.log.def.hint.count':
      'Multiplie {b} par lui-même jusqu’à atteindre le nombre. Compte les facteurs.',
    'alg.log.def.hint.zero': `Quel exposant donne 1 pour toute base${NNBSP}?`,
    'alg.log.def.hint.negative': `Un nombre inférieur à 1 demande un exposant négatif${NBSP}: un inverse veut dire un moins dans l’exposant.`,
    'alg.log.def.hint.common-base': 'Écris la base et le nombre comme puissances de {c}.',
    'alg.log.def.hint.roles':
      'Cherche dans l’équation la base, l’exposant et le résultat de la puissance.',
    'alg.log.def.hint.exponent': `Un logarithme est toujours un exposant${NBSP}: le logarithme en base b de a vaut k veut dire b puissance k égale a.`,
    'alg.log.def.hint.means': `Écris l’équation comme une puissance${NBSP}: la base du logarithme devient la base de la puissance.`,
    'alg.log.def.feedback.quotient': `{expr} n’est pas une division. Demande-toi${NBSP}: {b} puissance combien donne {a}${NNBSP}?`,
    'alg.log.def.feedback.quotient-unknown':
      'Un logarithme n’est pas une division. Écris l’équation comme une puissance.',
    'alg.log.def.feedback.base-arg-swapped': `La base et le nombre sont inversés. Demande-toi${NBSP}: {b} puissance combien donne {a}, pas l’inverse.`,
    'alg.log.def.feedback.base-arg-swapped-choice':
      'Ici, la base et le résultat sont inversés. La base de la puissance reste la base du logarithme.',
    'alg.log.def.feedback.sign-lost':
      '{eq}, pas {a}. Pour un nombre inférieur à 1, l’exposant est négatif.',
    'alg.log.def.feedback.sign-lost-unknown': `Attention au signe${NBSP}: un exposant négatif donne un nombre inférieur à 1.`,
    'alg.log.def.feedback.log-one': `Toute base puissance 0 donne 1${NBSP}: {eq}. C’est pourquoi le logarithme de 1 vaut toujours 0.`,
    'alg.log.def.feedback.log-base': `La base puissance 1 donne la base elle-même${NBSP}: {eq}. C’est pourquoi le résultat est 1.`,
    'alg.log.def.feedback.form-swapped':
      'Ici, la base et l’exposant sont inversés. La base reste la base, et le logarithme est l’exposant.',
    'alg.log.def.lesson.question': `{log} demande${NBSP}: 2 puissance combien donne 8${NNBSP}? Compte${NBSP}: {count}. Ce sont trois facteurs 2, donc {eq}. Un logarithme est toujours un exposant.`,
    'alg.log.def.lesson.special': `Deux valeurs valent pour toute base${NBSP}: {one}, car b puissance 0 vaut 1, et {base}, car b puissance 1 vaut b. Il n’y a pas de logarithme de 0 ni des nombres négatifs.`,
    'alg.log.def.lesson.table': `Écris les puissances de 2 sur une ligne${NBSP}: {row}. Le logarithme en base 2 est l’exposant dans cette ligne${NBSP}: {eq}.`,
    'alg.log.def.lesson.down': `La ligne continue aussi vers le bas, en divisant chaque fois par 2${NBSP}: {row}. C’est pourquoi {eq}.`,

    'alg.log.laws.prompt.value': `Calcule sans calculatrice${NBSP}: {expr}`,
    'alg.log.laws.prompt.box': `Quel nombre va dans la case${NNBSP}? {eq}`,
    'alg.log.laws.prompt.change': 'Calcule {expr} avec la calculatrice. Arrondis à 2 décimales.',
    'alg.log.laws.prompt.which': `Quelle équation est une règle des logarithmes${NNBSP}? Elle vaut pour tous les nombres positifs u et v et pour tout nombre r.`,
    'alg.log.laws.step.law-product': `Logarithme d’un produit${NBSP}: somme des logarithmes. {eq}`,
    'alg.log.laws.step.law-quotient': `Logarithme d’un quotient${NBSP}: différence des logarithmes. {eq}`,
    'alg.log.laws.step.law-power': `Logarithme d’une puissance${NBSP}: l’exposant passe devant comme facteur. {eq}`,
    'alg.log.laws.step.known': '{eq}, car {why}.',
    'alg.log.laws.step.both': '{eq1} et {eq2}.',
    'alg.log.laws.step.then': `Ensuite${NBSP}: {eq}`,
    'alg.log.laws.step.back-product': `Une somme de logarithmes est le logarithme du produit${NBSP}: {eq}`,
    'alg.log.laws.step.back-quotient': `Une différence de logarithmes est le logarithme du quotient${NBSP}: {eq}`,
    'alg.log.laws.step.change-rule': `Changement de base${NBSP}: {eq}`,
    'alg.log.laws.step.calculate': `Avec la calculatrice${NBSP}: {eq}`,
    'alg.log.laws.step.check': `Vérification${NBSP}: {eq}, c’est environ {a}.`,
    'alg.log.laws.step.which-true': `{law, select, product {La règle du produit} quotient {La règle du quotient} other {La règle de la puissance}} est juste${NBSP}: {eq}`,
    'alg.log.laws.step.which-check': `Vérification avec des nombres${NBSP}: {right}. La fausse version donne {wrong}.`,
    'alg.log.laws.step.which-sum': 'Il n’y a pas de règle pour une somme dans un logarithme.',
    'alg.log.laws.hint.powers': 'Écris les nombres comme puissances de {c}.',
    'alg.log.laws.hint.law': `{law, select, product {Règle du produit} quotient {Règle du quotient} other {Règle de la puissance}}${NBSP}: {eq}`,
    'alg.log.laws.hint.combine': `Regroupe en un seul logarithme. {law, select, product {Règle du produit} other {Règle du quotient}}${NBSP}: {eq}`,
    'alg.log.laws.hint.split': `Décompose avec les règles${NBSP}: un produit devient une somme, un quotient une différence, un exposant un facteur.`,
    'alg.log.laws.hint.known': `Tu connais le logarithme d’une puissance de la base${NBSP}: {eq}`,
    'alg.log.laws.hint.change': `La calculatrice connaît ln et log. Changement de base${NBSP}: {eq}`,
    'alg.log.laws.hint.round': 'N’arrondis à 2 décimales qu’à la fin.',
    'alg.log.laws.hint.test':
      'Teste chaque équation avec des nombres, par exemple avec la base 2, u = 4 et v = 8.',
    'alg.log.laws.hint.no-sum':
      'Un produit devient une somme, un quotient une différence, un exposant un facteur. Il n’y a pas de règle pour les sommes.',
    'alg.log.laws.feedback.product-multiplied': `Le logarithme d’un produit est la somme des logarithmes, pas leur produit${NBSP}: {eq}`,
    'alg.log.laws.feedback.quotient-divided': `Le logarithme d’un quotient est la différence des logarithmes, pas leur quotient${NBSP}: {eq}`,
    'alg.log.laws.feedback.power-outside': `L’exposant passe devant le logarithme comme facteur${NBSP}: {eq}`,
    'alg.log.laws.feedback.base-change-inverted': `La fraction est à l’envers${NBSP}: le logarithme du nombre va au numérateur. Vérification${NBSP}: {eq}, loin de {a}.`,
    'alg.log.laws.feedback.which-sum': `Il n’y a pas de règle pour une somme dans un logarithme${NBSP}: {right}, mais {wrong}.`,
    'alg.log.laws.feedback.which-product': `Un produit dans un logarithme devient une somme, pas un produit${NBSP}: {right}, mais {wrong}.`,
    'alg.log.laws.feedback.which-quotient': `Un quotient dans un logarithme devient une différence, pas un quotient${NBSP}: {right}, mais {wrong}.`,
    'alg.log.laws.feedback.which-power': `L’exposant passe devant le logarithme comme facteur, il ne va pas sur le logarithme${NBSP}: {right}, mais {wrong}.`,
    'alg.log.laws.lesson.table': `Avec les puissances de 2, multiplier revient à additionner les exposants${NBSP}: {eq}. Le logarithme lit les exposants${NBSP}: {log}.`,
    'alg.log.laws.lesson.laws': `On en tire trois règles pour u et v positifs${NBSP}: {p}, {q} et {r}.`,
    'alg.log.laws.lesson.careful': `Il n’y a pas de règle pour les sommes${NBSP}: {eq} vaut environ 3,04, mais {wrong}.`,

    'alg.powers-logs.summary.h-roots': 'Exposants rationnels et racines',
    'alg.powers-logs.summary.rational':
      'Le dénominateur de l’exposant est la racine, le numérateur l’exposant. Un moins veut dire inverse. La base est positive.',
    'alg.powers-logs.summary.roots': `Toutes les règles des puissances valent aussi avec des fractions comme exposants, donc aussi pour les racines. Extraire la racine en partie${NBSP}: sortir un carré.`,
    'alg.powers-logs.summary.no-sum': 'Il n’y a pas de règle des racines pour les sommes.',
    'alg.powers-logs.summary.h-log': 'Le logarithme',
    'alg.powers-logs.summary.definition':
      'Le logarithme en base b de a est l’exposant auquel il faut élever b pour obtenir a (b > 0, b ≠ 1, a > 0).',
    'alg.powers-logs.summary.special':
      'Ces valeurs valent pour toute base. Il n’y a pas de logarithme de 0 ni des nombres négatifs.',
    'alg.powers-logs.summary.notation':
      'log sans base est le logarithme décimal (base 10), ln le logarithme naturel (base e, environ 2,718). Les deux sont des touches de la calculatrice.',
    'alg.powers-logs.summary.h-laws': 'Règles des logarithmes',
    'alg.powers-logs.summary.laws':
      'Un produit devient une somme, un quotient une différence, un exposant un facteur. Il n’y a pas de règle pour les sommes.',
    'alg.powers-logs.summary.change': `Changement de base${NBSP}: c’est ainsi que la calculatrice calcule tout logarithme avec ln ou log. N’arrondis qu’à la fin.`,
    'alg.powers-logs.summary.word.radicand': 'Radicande',
    'alg.powers-logs.summary.word.radicand.meaning': 'Le nombre sous la racine.',
    'alg.powers-logs.summary.word.numerus': 'Argument',
    'alg.powers-logs.summary.word.numerus.meaning': 'Le nombre dont on prend le logarithme.',
    'alg.powers-logs.summary.word.lg': 'Logarithme décimal',
    'alg.powers-logs.summary.word.lg.meaning': 'Le logarithme en base 10, noté log ou lg.',
    'alg.powers-logs.summary.word.change': 'Changement de base',
    'alg.powers-logs.summary.word.change.meaning': `Calculer un logarithme dans une autre base${NBSP}: le logarithme en base b de a est ln a sur ln b.`,

    'alg.powers-logs.use.ph.who': 'À la piscine et en chimie',
    'alg.powers-logs.use.ph.said': `Le pH mesure l’acidité de l’eau${NBSP}: {ph}, où c est la concentration des ions H⁺ en mol par litre. L’eau de piscine a un pH d’environ 7,2, donc c = {c} mol/l. Un pas de pH vers le bas veut dire dix fois plus d’ions H⁺.`,
    'alg.powers-logs.use.ph.formula': 'pH égale moins logarithme décimal de c',
    'alg.powers-logs.use.paper.who': 'Une technologue en impression CFC',
    'alg.powers-logs.use.paper.said': `Une feuille A4 mesure 210 sur 297 mm${NBSP}: {ratio}, presque exactement {root}. Si tu la plies en deux, tu obtiens un A5 avec les mêmes proportions. Cela ne marche qu’avec le rapport racine de 2. Le A0 a une aire de 1 m², chaque format la divise par deux.`,
    'alg.powers-logs.use.paper.slider': 'Format A',
    'alg.powers-logs.use.paper.line': 'Aire',
    'alg.powers-logs.use.piano.who': 'Un facteur d’instruments de musique CFC qui accorde un piano',
    'alg.powers-logs.use.piano.said': `D’un demi-ton au suivant, la fréquence est multipliée par {step}. Douze demi-tons font une octave${NBSP}: {octave}. Trois demi-tons au-dessus du la à 440 Hz${NBSP}: {c} Hz, c’est le do.`,
    'alg.powers-logs.use.sound.who': 'Une audioprothésiste CFC',
    'alg.powers-logs.use.sound.said': `Le niveau sonore en décibels est {l}${NBSP}: I est l’intensité sonore, I₀ le seuil d’audition. Plus 10 dB veut dire dix fois plus d’intensité. Un concert à 100 dB n’est donc pas juste un peu plus fort qu’une gare à 80 dB, il est cent fois plus intense.`,
    'alg.powers-logs.use.sound.formula': 'L égale 10 fois logarithme décimal de I sur I zéro',
  },
  'it-CH': {
    'alg.powers-logs.sp.approx': 'circa',
    'alg.powers-logs.sp.box': 'casella',
    'alg.powers-logs.sp.fraction': '{a} fratto {b}',
    'alg.powers-logs.sp.log': 'logaritmo in base {b} di {a}',
    'alg.powers-logs.sp.log10': 'logaritmo decimale di {a}',
    'alg.powers-logs.sp.one-over': '1 fratto {a}',
    'alg.powers-logs.sp.over-uv': 'u fratto v',
    'alg.powers-logs.sp.power': '{b} elevato a {e}',
    'alg.powers-logs.sp.root':
      '{n, select, r2 {radice quadrata} r3 {radice cubica} r4 {radice quarta} r5 {radice quinta} r6 {radice sesta} other {radice}} di {a}',

    'alg.pow.rational.prompt.value': 'Calcola senza calcolatrice: {expr}',
    'alg.pow.rational.prompt.exponent': 'Quale esponente va nella casella? {eq}',
    'alg.pow.rational.prompt.one-power':
      'Scrivi come una sola potenza di x. Quale esponente va nella casella? {eq}',
    'alg.pow.rational.prompt.partial':
      'Estrai in parte la radice. Quale numero va nella casella? {eq}',
    'alg.pow.rational.sp.root-rule':
      'radice n-esima di x elevato a a uguale x elevato a a fratto n',
    'alg.pow.rational.step.negative':
      'Esponente negativo: calcola con l’esponente positivo e alla fine prendi il reciproco. {eq}',
    'alg.pow.rational.step.meaning':
      'Il denominatore {n} dice quale radice estrai, il numeratore {m} è l’esponente: {eq}',
    'alg.pow.rational.step.meaning-root': 'Il denominatore {n} dice quale radice estrai: {eq}',
    'alg.pow.rational.step.root': '{eq}, perché {check}.',
    'alg.pow.rational.step.then': 'Poi: {eq}',
    'alg.pow.rational.step.reciprocal': 'Ora il reciproco: {eq}',
    'alg.pow.rational.step.same-base': 'Scrivi i due numeri come potenze di {p}: {eq1} e {eq2}.',
    'alg.pow.rational.step.compare':
      'Potenza di una potenza: {n} per l’esponente cercato deve dare {m}. {eq}',
    'alg.pow.rational.step.as-powers': 'Scrivi ogni radice come potenza: {list}',
    'alg.pow.rational.step.add':
      'Stessa base, moltiplicazione: si sommano gli esponenti. Riduci le frazioni allo stesso denominatore: {eq}',
    'alg.pow.rational.step.subtract':
      'Stessa base, divisione: si sottraggono gli esponenti. Riduci le frazioni allo stesso denominatore: {eq}',
    'alg.pow.rational.step.nest': 'Radice di una potenza: si moltiplicano gli esponenti. {eq}',
    'alg.pow.rational.step.square-factor': 'In {r} c’è il quadrato {sq}: {eq}',
    'alg.pow.rational.step.collect': 'Raggruppa le radici uguali come variabili uguali: {eq}',
    'alg.pow.rational.step.add-first': 'Sotto la radice c’è una somma. Calcolala prima: {eq}',
    'alg.pow.rational.hint.denominator':
      'Il denominatore dell’esponente dice quale radice estrai. Estrai prima la radice, poi calcola la potenza.',
    'alg.pow.rational.hint.negative':
      'Esponente negativo: calcola prima con l’esponente positivo e alla fine prendi il reciproco.',
    'alg.pow.rational.hint.which': 'Quale numero elevato a {n} dà {b}?',
    'alg.pow.rational.hint.same-base': 'Scrivi {b} e {v} come potenze della stessa base.',
    'alg.pow.rational.hint.as-power': 'Scrivi ogni radice come potenza: {rule}',
    'alg.pow.rational.hint.mul':
      'Moltiplicazione: sommare gli esponenti. Riduci prima le frazioni allo stesso denominatore.',
    'alg.pow.rational.hint.div':
      'Divisione: sottrarre gli esponenti. Riduci prima le frazioni allo stesso denominatore.',
    'alg.pow.rational.hint.nest': 'Radice di una radice: si moltiplicano gli esponenti.',
    'alg.pow.rational.hint.square': 'Cerca il quadrato più grande che è un fattore di {r}.',
    'alg.pow.rational.hint.pull': 'Dal quadrato estrai la radice, il resto rimane sotto la radice.',
    'alg.pow.rational.hint.sum': 'Sotto la radice c’è una somma. Calcolala prima.',
    'alg.pow.rational.hint.no-law':
      'Per le somme non c’è nessuna regola delle radici: la radice di 9 + 16 è 5, non 3 + 4.',
    'alg.pow.rational.feedback.exp-as-factor':
      'Un esponente non è un fattore: non calcolare {prod}. Il denominatore dice quale radice estrai: {eq}',
    'alg.pow.rational.feedback.root-index-swapped':
      'Radice ed esponente sono scambiati. Il denominatore {n} è la radice, il numeratore {m} l’esponente: {eq}',
    'alg.pow.rational.feedback.negative-sign':
      'Il meno nell’esponente non rende negativo il risultato. Vuol dire reciproco, come in {eq}.',
    'alg.pow.rational.feedback.root-of-sum':
      'La radice di una somma non è la somma delle radici. Calcola prima sotto la radice: {eq}.',
    'alg.pow.rational.feedback.exp-fraction-add':
      'Le frazioni non si sommano sommando numeratori e denominatori. Riducile allo stesso denominatore: {eq}',
    'alg.pow.rational.feedback.exp-multiplied':
      'Stessa base, moltiplicazione: gli esponenti si sommano, non si moltiplicano. {eq}',
    'alg.pow.rational.lesson.square':
      'Le regole delle potenze devono valere anche con frazioni come esponenti. Allora {eq}. Quindi 9 elevato a un mezzo è il numero il cui quadrato è 9: {res}',
    'alg.pow.rational.lesson.rule':
      'Il denominatore è la radice, il numeratore l’esponente. Estrai prima la radice, così i numeri restano piccoli: {eq}',

    'alg.log.def.prompt.value': 'Calcola senza calcolatrice: {expr}',
    'alg.log.def.prompt.to-log': 'Quale equazione dice la stessa cosa di {eq}?',
    'alg.log.def.prompt.to-exp': 'Quale equazione dice la stessa cosa di {eq}?',
    'alg.log.def.prompt.unknown': 'Determina x: {eq}',
    'alg.log.def.step.question': '{b} elevato a quanto dà {a}? Il logaritmo è questo esponente.',
    'alg.log.def.step.count':
      'Conta le potenze: {list}. {k, plural, one {È # fattore} other {Sono # fattori}}.',
    'alg.log.def.step.zero': 'Ogni base elevata a 0 dà 1: {eq}',
    'alg.log.def.step.reciprocal': 'Un reciproco vuol dire un esponente negativo: {eq}',
    'alg.log.def.step.power': 'Quindi {eq}.',
    'alg.log.def.step.common-base': 'Scrivi entrambi come potenze di {c}: {eq1} e {eq2}.',
    'alg.log.def.step.solve': 'Da {eq} segue {lin}, quindi {x}.',
    'alg.log.def.step.roles':
      'Nella potenza {b} è la base, {k} l’esponente e {a} il risultato. Il logaritmo chiede l’esponente.',
    'alg.log.def.step.translate': '{eq1} dice la stessa cosa di {eq2}.',
    'alg.log.def.step.means': '{eq1} vuol dire {eq2}.',
    'alg.log.def.step.find-base': 'Quale numero elevato a {k} dà {a}? {eq}',
    'alg.log.def.step.then': 'Calcola: {eq}',
    'alg.log.def.hint.question': 'Chiediti: {b} elevato a quanto dà {a}?',
    'alg.log.def.hint.count':
      'Moltiplica {b} per sé stesso finché arrivi al numero. Conta i fattori.',
    'alg.log.def.hint.zero': 'Quale esponente dà 1 con ogni base?',
    'alg.log.def.hint.negative':
      'Un numero minore di 1 richiede un esponente negativo: un reciproco vuol dire un meno nell’esponente.',
    'alg.log.def.hint.common-base': 'Scrivi la base e il numero come potenze di {c}.',
    'alg.log.def.hint.roles':
      'Cerca nell’equazione la base, l’esponente e il risultato della potenza.',
    'alg.log.def.hint.exponent':
      'Un logaritmo è sempre un esponente: il logaritmo in base b di a è k vuol dire b elevato a k uguale a.',
    'alg.log.def.hint.means':
      'Scrivi l’equazione come potenza: la base del logaritmo diventa la base della potenza.',
    'alg.log.def.feedback.quotient':
      '{expr} non è una divisione. Chiediti: {b} elevato a quanto dà {a}?',
    'alg.log.def.feedback.quotient-unknown':
      'Un logaritmo non è una divisione. Scrivi l’equazione come potenza.',
    'alg.log.def.feedback.base-arg-swapped':
      'Base e numero sono scambiati. Chiediti: {b} elevato a quanto dà {a}, non il contrario.',
    'alg.log.def.feedback.base-arg-swapped-choice':
      'Qui base e risultato sono scambiati. La base della potenza resta la base del logaritmo.',
    'alg.log.def.feedback.sign-lost':
      '{eq}, non {a}. Per un numero minore di 1 l’esponente è negativo.',
    'alg.log.def.feedback.sign-lost-unknown':
      'Attenzione al segno: un esponente negativo dà un numero minore di 1.',
    'alg.log.def.feedback.log-one':
      'Ogni base elevata a 0 dà 1: {eq}. Perciò il logaritmo di 1 è sempre 0.',
    'alg.log.def.feedback.log-base':
      'La base elevata a 1 dà la base stessa: {eq}. Perciò il risultato è 1.',
    'alg.log.def.feedback.form-swapped':
      'Qui base ed esponente sono scambiati. La base resta la base, e il logaritmo è l’esponente.',
    'alg.log.def.lesson.question':
      '{log} chiede: 2 elevato a quanto dà 8? Conta: {count}. Sono tre fattori 2, quindi {eq}. Un logaritmo è sempre un esponente.',
    'alg.log.def.lesson.special':
      'Due valori valgono per ogni base: {one}, perché b elevato a 0 è 1, e {base}, perché b elevato a 1 è b. Non esiste il logaritmo di 0 né dei numeri negativi.',
    'alg.log.def.lesson.table':
      'Scrivi le potenze di 2 in fila: {row}. Il logaritmo in base 2 è l’esponente in questa fila: {eq}.',
    'alg.log.def.lesson.down':
      'La fila continua anche verso il basso, dividendo ogni volta per 2: {row}. Perciò {eq}.',

    'alg.log.laws.prompt.value': 'Calcola senza calcolatrice: {expr}',
    'alg.log.laws.prompt.box': 'Quale numero va nella casella? {eq}',
    'alg.log.laws.prompt.change':
      'Calcola {expr} con la calcolatrice. Arrotonda a 2 cifre decimali.',
    'alg.log.laws.prompt.which':
      'Quale equazione è una regola dei logaritmi? Vale per tutti i numeri positivi u e v e per ogni numero r.',
    'alg.log.laws.step.law-product': 'Logaritmo di un prodotto: somma dei logaritmi. {eq}',
    'alg.log.laws.step.law-quotient': 'Logaritmo di un quoziente: differenza dei logaritmi. {eq}',
    'alg.log.laws.step.law-power':
      'Logaritmo di una potenza: l’esponente va davanti come fattore. {eq}',
    'alg.log.laws.step.known': '{eq}, perché {why}.',
    'alg.log.laws.step.both': '{eq1} e {eq2}.',
    'alg.log.laws.step.then': 'Poi: {eq}',
    'alg.log.laws.step.back-product': 'Una somma di logaritmi è il logaritmo del prodotto: {eq}',
    'alg.log.laws.step.back-quotient':
      'Una differenza di logaritmi è il logaritmo del quoziente: {eq}',
    'alg.log.laws.step.change-rule': 'Cambiamento di base: {eq}',
    'alg.log.laws.step.calculate': 'Con la calcolatrice: {eq}',
    'alg.log.laws.step.check': 'Verifica: {eq}, cioè circa {a}.',
    'alg.log.laws.step.which-true':
      '{law, select, product {La regola del prodotto} quotient {La regola del quoziente} other {La regola della potenza}} è giusta: {eq}',
    'alg.log.laws.step.which-check':
      'Verifica con dei numeri: {right}. La versione sbagliata dà {wrong}.',
    'alg.log.laws.step.which-sum': 'Per una somma in un logaritmo non c’è nessuna regola.',
    'alg.log.laws.hint.powers': 'Scrivi i numeri come potenze di {c}.',
    'alg.log.laws.hint.law':
      '{law, select, product {Regola del prodotto} quotient {Regola del quoziente} other {Regola della potenza}}: {eq}',
    'alg.log.laws.hint.combine':
      'Riunisci in un solo logaritmo. {law, select, product {Regola del prodotto} other {Regola del quoziente}}: {eq}',
    'alg.log.laws.hint.split':
      'Scomponi con le regole: un prodotto diventa una somma, un quoziente una differenza, un esponente un fattore.',
    'alg.log.laws.hint.known': 'Il logaritmo di una potenza della base lo conosci: {eq}',
    'alg.log.laws.hint.change': 'La calcolatrice ha ln e log. Cambiamento di base: {eq}',
    'alg.log.laws.hint.round': 'Arrotonda a 2 cifre decimali solo alla fine.',
    'alg.log.laws.hint.test':
      'Verifica ogni equazione con dei numeri, per esempio con la base 2, u = 4 e v = 8.',
    'alg.log.laws.hint.no-sum':
      'Un prodotto diventa una somma, un quoziente una differenza, un esponente un fattore. Per le somme non c’è nessuna regola.',
    'alg.log.laws.feedback.product-multiplied':
      'Il logaritmo di un prodotto è la somma dei logaritmi, non il loro prodotto: {eq}',
    'alg.log.laws.feedback.quotient-divided':
      'Il logaritmo di un quoziente è la differenza dei logaritmi, non il loro quoziente: {eq}',
    'alg.log.laws.feedback.power-outside': 'L’esponente va davanti al logaritmo come fattore: {eq}',
    'alg.log.laws.feedback.base-change-inverted':
      'La frazione è capovolta: il logaritmo del numero va al numeratore. Verifica: {eq}, lontano da {a}.',
    'alg.log.laws.feedback.which-sum':
      'Per una somma in un logaritmo non c’è nessuna regola: {right}, ma {wrong}.',
    'alg.log.laws.feedback.which-product':
      'Un prodotto in un logaritmo diventa una somma, non un prodotto: {right}, ma {wrong}.',
    'alg.log.laws.feedback.which-quotient':
      'Un quoziente in un logaritmo diventa una differenza, non un quoziente: {right}, ma {wrong}.',
    'alg.log.laws.feedback.which-power':
      'L’esponente va davanti al logaritmo come fattore, non sul logaritmo: {right}, ma {wrong}.',
    'alg.log.laws.lesson.table':
      'Con le potenze di 2, moltiplicando si sommano gli esponenti: {eq}. Il logaritmo legge gli esponenti: {log}.',
    'alg.log.laws.lesson.laws': 'Ne seguono tre regole per u e v positivi: {p}, {q} e {r}.',
    'alg.log.laws.lesson.careful':
      'Per le somme non c’è nessuna regola: {eq} è circa 3,04, ma {wrong}.',

    'alg.powers-logs.summary.h-roots': 'Esponenti razionali e radici',
    'alg.powers-logs.summary.rational':
      'Il denominatore dell’esponente è la radice, il numeratore l’esponente. Un meno vuol dire reciproco. La base è positiva.',
    'alg.powers-logs.summary.roots':
      'Tutte le regole delle potenze valgono anche con frazioni come esponenti, quindi anche per le radici. Estrarre in parte la radice: portare fuori un quadrato.',
    'alg.powers-logs.summary.no-sum': 'Per le somme non c’è nessuna regola delle radici.',
    'alg.powers-logs.summary.h-log': 'Il logaritmo',
    'alg.powers-logs.summary.definition':
      'Il logaritmo in base b di a è l’esponente a cui bisogna elevare b per ottenere a (b > 0, b ≠ 1, a > 0).',
    'alg.powers-logs.summary.special':
      'Questi valori valgono per ogni base. Non esiste il logaritmo di 0 né dei numeri negativi.',
    'alg.powers-logs.summary.notation':
      'log senza base è il logaritmo decimale (base 10), ln il logaritmo naturale (base e, circa 2,718). Entrambi sono tasti della calcolatrice.',
    'alg.powers-logs.summary.h-laws': 'Regole dei logaritmi',
    'alg.powers-logs.summary.laws':
      'Un prodotto diventa una somma, un quoziente una differenza, un esponente un fattore. Per le somme non c’è nessuna regola.',
    'alg.powers-logs.summary.change':
      'Cambiamento di base: così la calcolatrice calcola ogni logaritmo con ln o log. Arrotonda solo alla fine.',
    'alg.powers-logs.summary.word.radicand': 'Radicando',
    'alg.powers-logs.summary.word.radicand.meaning': 'Il numero sotto la radice.',
    'alg.powers-logs.summary.word.numerus': 'Argomento',
    'alg.powers-logs.summary.word.numerus.meaning': 'Il numero di cui si prende il logaritmo.',
    'alg.powers-logs.summary.word.lg': 'Logaritmo decimale',
    'alg.powers-logs.summary.word.lg.meaning': 'Il logaritmo in base 10, scritto log o lg.',
    'alg.powers-logs.summary.word.change': 'Cambiamento di base',
    'alg.powers-logs.summary.word.change.meaning':
      'Calcolare un logaritmo con un’altra base: il logaritmo in base b di a è ln a fratto ln b.',

    'alg.powers-logs.use.ph.who': 'In piscina e in chimica',
    'alg.powers-logs.use.ph.said':
      'Il pH misura quanto è acida l’acqua: {ph}, dove c è la concentrazione degli ioni H⁺ in mol per litro. L’acqua della piscina ha circa pH 7,2, quindi c = {c} mol/l. Un passo di pH verso il basso vuol dire dieci volte più ioni H⁺.',
    'alg.powers-logs.use.ph.formula': 'pH uguale meno logaritmo decimale di c',
    'alg.powers-logs.use.paper.who': 'Una tecnologa di stampa AFC',
    'alg.powers-logs.use.paper.said':
      'Un foglio A4 misura 210 per 297 mm: {ratio}, quasi esattamente {root}. Se lo pieghi a metà, ottieni un A5 con lo stesso rapporto tra i lati. Funziona solo con il rapporto radice di 2. L’A0 ha un’area di 1 m², ogni formato la dimezza.',
    'alg.powers-logs.use.paper.slider': 'Formato A',
    'alg.powers-logs.use.paper.line': 'Area',
    'alg.powers-logs.use.piano.who':
      'Un costruttore di strumenti musicali AFC che accorda un pianoforte',
    'alg.powers-logs.use.piano.said':
      'Da un semitono al successivo, la frequenza viene moltiplicata per {step}. Dodici semitoni fanno un’ottava: {octave}. Tre semitoni sopra il la del diapason a 440 Hz: {c} Hz, è il do.',
    'alg.powers-logs.use.sound.who': 'Un’audioprotesista AFC',
    'alg.powers-logs.use.sound.said':
      'Il livello sonoro in decibel è {l}: I è l’intensità sonora, I₀ la soglia uditiva. Più 10 dB vuol dire dieci volte l’intensità. Perciò un concerto a 100 dB non è solo un po’ più forte di una stazione a 80 dB, ma cento volte più intenso.',
    'alg.powers-logs.use.sound.formula': 'L uguale 10 per logaritmo decimale di I fratto I zero',
  },
  en: {
    'alg.powers-logs.sp.approx': 'approximately',
    'alg.powers-logs.sp.box': 'box',
    'alg.powers-logs.sp.fraction': '{a} over {b}',
    'alg.powers-logs.sp.log': 'log base {b} of {a}',
    'alg.powers-logs.sp.log10': 'log of {a}',
    'alg.powers-logs.sp.one-over': '1 over {a}',
    'alg.powers-logs.sp.over-uv': 'u over v',
    'alg.powers-logs.sp.power': '{b} to the power of {e}',
    'alg.powers-logs.sp.root':
      '{n, select, r2 {the square root} r3 {the cube root} r4 {the fourth root} r5 {the fifth root} r6 {the sixth root} other {the root}} of {a}',

    'alg.pow.rational.prompt.value': 'Work out without a calculator: {expr}',
    'alg.pow.rational.prompt.exponent': 'Which exponent goes in the box? {eq}',
    'alg.pow.rational.prompt.one-power':
      'Write as one power of x. Which exponent goes in the box? {eq}',
    'alg.pow.rational.prompt.partial': 'Simplify the roots. Which number goes in the box? {eq}',
    'alg.pow.rational.sp.root-rule':
      'the n-th root of x to the a equals x to the power of a over n',
    'alg.pow.rational.step.negative':
      'Negative exponent: work with the positive exponent and take the reciprocal at the end. {eq}',
    'alg.pow.rational.step.meaning':
      'The denominator {n} tells you which root to take, the numerator {m} is the power: {eq}',
    'alg.pow.rational.step.meaning-root': 'The denominator {n} tells you which root to take: {eq}',
    'alg.pow.rational.step.root': '{eq}, because {check}.',
    'alg.pow.rational.step.then': 'Then: {eq}',
    'alg.pow.rational.step.reciprocal': 'Now take the reciprocal: {eq}',
    'alg.pow.rational.step.same-base': 'Write both numbers as powers of {p}: {eq1} and {eq2}.',
    'alg.pow.rational.step.compare':
      'Power of a power: {n} times the missing exponent must give {m}. {eq}',
    'alg.pow.rational.step.as-powers': 'Write each root as a power: {list}',
    'alg.pow.rational.step.add':
      'Same base, multiplied: add the exponents. Bring the fractions to a common denominator: {eq}',
    'alg.pow.rational.step.subtract':
      'Same base, divided: subtract the exponents. Bring the fractions to a common denominator: {eq}',
    'alg.pow.rational.step.nest': 'Root of a power: multiply the exponents. {eq}',
    'alg.pow.rational.step.square-factor': '{r} contains the square number {sq}: {eq}',
    'alg.pow.rational.step.collect': 'Collect equal roots like equal variables: {eq}',
    'alg.pow.rational.step.add-first': 'There is a sum under the root. Work it out first: {eq}',
    'alg.pow.rational.hint.denominator':
      'The denominator of the exponent tells you which root to take. Take the root first, then the power.',
    'alg.pow.rational.hint.negative':
      'Negative exponent: work with the positive exponent first and take the reciprocal at the end.',
    'alg.pow.rational.hint.which': 'Which number to the power of {n} gives {b}?',
    'alg.pow.rational.hint.same-base': 'Write {b} and {v} as powers of the same base.',
    'alg.pow.rational.hint.as-power': 'Write each root as a power: {rule}',
    'alg.pow.rational.hint.mul':
      'Multiplied: add the exponents. Bring the fractions to a common denominator first.',
    'alg.pow.rational.hint.div':
      'Divided: subtract the exponents. Bring the fractions to a common denominator first.',
    'alg.pow.rational.hint.nest': 'Root of a root: multiply the exponents.',
    'alg.pow.rational.hint.square': 'Look for the largest square number that is a factor of {r}.',
    'alg.pow.rational.hint.pull':
      'Take the root of the square number; the rest stays under the root.',
    'alg.pow.rational.hint.sum': 'There is a sum under the root. Work it out first.',
    'alg.pow.rational.hint.no-law':
      'There is no root law for sums: the square root of 9 + 16 is 5, not 3 + 4.',
    'alg.pow.rational.feedback.exp-as-factor':
      'An exponent is not a factor: do not work out {prod}. The denominator tells you which root to take: {eq}',
    'alg.pow.rational.feedback.root-index-swapped':
      'Root and power are swapped. The denominator {n} is the root, the numerator {m} the power: {eq}',
    'alg.pow.rational.feedback.negative-sign':
      'The minus in the exponent does not make the result negative. It means reciprocal, as in {eq}.',
    'alg.pow.rational.feedback.root-of-sum':
      'The root of a sum is not the sum of the roots. Work out the sum under the root first: {eq}.',
    'alg.pow.rational.feedback.exp-fraction-add':
      'You do not add fractions by adding numerators and denominators. Use a common denominator: {eq}',
    'alg.pow.rational.feedback.exp-multiplied':
      'Same base, multiplied: the exponents are added, not multiplied. {eq}',
    'alg.pow.rational.lesson.square':
      'The laws of powers should still work with fractions as exponents. Then {eq}. So 9 to the power of one half is the number whose square is 9: {res}',
    'alg.pow.rational.lesson.rule':
      'The denominator is the root, the numerator the power. Take the root first, so the numbers stay small: {eq}',

    'alg.log.def.prompt.value': 'Work out without a calculator: {expr}',
    'alg.log.def.prompt.to-log': 'Which equation says the same as {eq}?',
    'alg.log.def.prompt.to-exp': 'Which equation says the same as {eq}?',
    'alg.log.def.prompt.unknown': 'Find x: {eq}',
    'alg.log.def.step.question':
      '{b} to the power of what gives {a}? The logarithm is that exponent.',
    'alg.log.def.step.count':
      'Count the powers: {list}. That is {k, plural, one {# factor} other {# factors}}.',
    'alg.log.def.step.zero': 'Any base to the power of 0 gives 1: {eq}',
    'alg.log.def.step.reciprocal': 'A reciprocal means a negative exponent: {eq}',
    'alg.log.def.step.power': 'So {eq}.',
    'alg.log.def.step.common-base': 'Write both as powers of {c}: {eq1} and {eq2}.',
    'alg.log.def.step.solve': 'From {eq} follows {lin}, so {x}.',
    'alg.log.def.step.roles':
      'In the power, {b} is the base, {k} the exponent and {a} the result. The logarithm asks for the exponent.',
    'alg.log.def.step.translate': '{eq1} says the same as {eq2}.',
    'alg.log.def.step.means': '{eq1} means {eq2}.',
    'alg.log.def.step.find-base': 'Which number to the power of {k} gives {a}? {eq}',
    'alg.log.def.step.then': 'Work it out: {eq}',
    'alg.log.def.hint.question': 'Ask: {b} to the power of what gives {a}?',
    'alg.log.def.hint.count':
      'Multiply {b} by itself until you reach the number. Count the factors.',
    'alg.log.def.hint.zero': 'Which exponent gives 1 for every base?',
    'alg.log.def.hint.negative':
      'A number below 1 needs a negative exponent: a reciprocal means a minus in the exponent.',
    'alg.log.def.hint.common-base': 'Write the base and the number as powers of {c}.',
    'alg.log.def.hint.roles': 'Find the base, the exponent and the result of the power.',
    'alg.log.def.hint.exponent':
      'A logarithm is always an exponent: log base b of a equals k means b to the power of k equals a.',
    'alg.log.def.hint.means':
      'Write the equation as a power: the base of the logarithm becomes the base of the power.',
    'alg.log.def.feedback.quotient':
      '{expr} is not a division. Ask: {b} to the power of what gives {a}?',
    'alg.log.def.feedback.quotient-unknown':
      'A logarithm is not a division. Write the equation as a power.',
    'alg.log.def.feedback.base-arg-swapped':
      'Base and number are swapped. Ask: {b} to the power of what gives {a}, not the other way round.',
    'alg.log.def.feedback.base-arg-swapped-choice':
      'Here base and result are swapped. The base of the power stays the base of the logarithm.',
    'alg.log.def.feedback.sign-lost':
      '{eq}, not {a}. For a number below 1 the exponent is negative.',
    'alg.log.def.feedback.sign-lost-unknown':
      'Watch the sign: a negative exponent gives a number below 1.',
    'alg.log.def.feedback.log-one':
      'Any base to the power of 0 gives 1: {eq}. So the logarithm of 1 is always 0.',
    'alg.log.def.feedback.log-base':
      'The base to the power of 1 is the base itself: {eq}. So the result is 1.',
    'alg.log.def.feedback.form-swapped':
      'Here base and exponent are swapped. The base stays the base, and the logarithm is the exponent.',
    'alg.log.def.lesson.question':
      '{log} asks: 2 to the power of what gives 8? Count: {count}. That is three factors 2, so {eq}. A logarithm is always an exponent.',
    'alg.log.def.lesson.special':
      'Two values hold for every base: {one}, because b to the power of 0 is 1, and {base}, because b to the power of 1 is b. There is no logarithm of 0 or of a negative number.',
    'alg.log.def.lesson.table':
      'Write the powers of 2 in a row: {row}. The logarithm base 2 is the exponent in this row: {eq}.',
    'alg.log.def.lesson.down':
      'The row goes on downwards, dividing by 2 each time: {row}. So {eq}.',

    'alg.log.laws.prompt.value': 'Work out without a calculator: {expr}',
    'alg.log.laws.prompt.box': 'Which number goes in the box? {eq}',
    'alg.log.laws.prompt.change': 'Work out {expr} with the calculator. Round to 2 decimal places.',
    'alg.log.laws.prompt.which':
      'Which equation is a law of logarithms? It holds for all positive numbers u and v and every number r.',
    'alg.log.laws.step.law-product': 'Log of a product: the sum of the logs. {eq}',
    'alg.log.laws.step.law-quotient': 'Log of a quotient: the difference of the logs. {eq}',
    'alg.log.laws.step.law-power':
      'Log of a power: the exponent moves to the front as a factor. {eq}',
    'alg.log.laws.step.known': '{eq}, because {why}.',
    'alg.log.laws.step.both': '{eq1} and {eq2}.',
    'alg.log.laws.step.then': 'Then: {eq}',
    'alg.log.laws.step.back-product': 'A sum of logs is the log of the product: {eq}',
    'alg.log.laws.step.back-quotient': 'A difference of logs is the log of the quotient: {eq}',
    'alg.log.laws.step.change-rule': 'Change of base: {eq}',
    'alg.log.laws.step.calculate': 'With the calculator: {eq}',
    'alg.log.laws.step.check': 'Check: {eq}, which is about {a}.',
    'alg.log.laws.step.which-true':
      '{law, select, product {The product law} quotient {The quotient law} other {The power law}} is true: {eq}',
    'alg.log.laws.step.which-check':
      'Check with numbers: {right}. The wrong version gives {wrong}.',
    'alg.log.laws.step.which-sum': 'There is no law for a sum inside a logarithm.',
    'alg.log.laws.hint.powers': 'Write the numbers as powers of {c}.',
    'alg.log.laws.hint.law':
      '{law, select, product {Product law} quotient {Quotient law} other {Power law}}: {eq}',
    'alg.log.laws.hint.combine':
      'Combine into a single logarithm. {law, select, product {Product law} other {Quotient law}}: {eq}',
    'alg.log.laws.hint.split':
      'Split with the laws: a product becomes a sum, a quotient a difference, an exponent a factor.',
    'alg.log.laws.hint.known': 'You know the log of a power of the base: {eq}',
    'alg.log.laws.hint.change': 'The calculator has ln and log. Change of base: {eq}',
    'alg.log.laws.hint.round': 'Round to 2 decimal places only at the end.',
    'alg.log.laws.hint.test':
      'Test each equation with numbers, for example base 2, u = 4 and v = 8.',
    'alg.log.laws.hint.no-sum':
      'A product becomes a sum, a quotient a difference, an exponent a factor. There is no law for sums.',
    'alg.log.laws.feedback.product-multiplied':
      'The log of a product is the sum of the logs, not their product: {eq}',
    'alg.log.laws.feedback.quotient-divided':
      'The log of a quotient is the difference of the logs, not their quotient: {eq}',
    'alg.log.laws.feedback.power-outside':
      'The exponent moves to the front of the logarithm as a factor: {eq}',
    'alg.log.laws.feedback.base-change-inverted':
      'The fraction is upside down: the log of the number goes on top. Check: {eq}, far from {a}.',
    'alg.log.laws.feedback.which-sum':
      'There is no law for a sum inside a logarithm: {right}, but {wrong}.',
    'alg.log.laws.feedback.which-product':
      'A product inside a logarithm becomes a sum, not a product: {right}, but {wrong}.',
    'alg.log.laws.feedback.which-quotient':
      'A quotient inside a logarithm becomes a difference, not a quotient: {right}, but {wrong}.',
    'alg.log.laws.feedback.which-power':
      'The exponent moves to the front as a factor, it does not go on the logarithm: {right}, but {wrong}.',
    'alg.log.laws.lesson.table':
      'With powers of 2, multiplying adds the exponents: {eq}. The logarithm reads off the exponents: {log}.',
    'alg.log.laws.lesson.laws': 'This gives three laws for positive u and v: {p}, {q} and {r}.',
    'alg.log.laws.lesson.careful': 'There is no law for sums: {eq} is about 3.04, but {wrong}.',

    'alg.powers-logs.summary.h-roots': 'Rational exponents and roots',
    'alg.powers-logs.summary.rational':
      'The denominator of the exponent is the root, the numerator the power. A minus means reciprocal. The base is positive.',
    'alg.powers-logs.summary.roots':
      'All laws of powers also hold for fractions as exponents, and so for roots. Simplifying a root: take out a square number.',
    'alg.powers-logs.summary.no-sum': 'There is no root law for sums.',
    'alg.powers-logs.summary.h-log': 'The logarithm',
    'alg.powers-logs.summary.definition':
      'The logarithm base b of a is the exponent you raise b to in order to get a (b > 0, b ≠ 1, a > 0).',
    'alg.powers-logs.summary.special':
      'These values hold for every base. There is no logarithm of 0 or of a negative number.',
    'alg.powers-logs.summary.notation':
      'log without a base is the common logarithm (base 10), ln the natural logarithm (base e, about 2.718). Both are keys on the calculator.',
    'alg.powers-logs.summary.h-laws': 'Laws of logarithms',
    'alg.powers-logs.summary.laws':
      'A product becomes a sum, a quotient a difference, an exponent a factor. There is no law for sums.',
    'alg.powers-logs.summary.change':
      'Change of base: this is how the calculator works out any logarithm with ln or log. Round only at the end.',
    'alg.powers-logs.summary.word.radicand': 'Radicand',
    'alg.powers-logs.summary.word.radicand.meaning': 'The number under the root.',
    'alg.powers-logs.summary.word.numerus': 'Argument',
    'alg.powers-logs.summary.word.numerus.meaning': 'The number you take the logarithm of.',
    'alg.powers-logs.summary.word.lg': 'Common logarithm',
    'alg.powers-logs.summary.word.lg.meaning': 'The logarithm base 10, written log or lg.',
    'alg.powers-logs.summary.word.change': 'Change of base',
    'alg.powers-logs.summary.word.change.meaning':
      'Working out a logarithm with another base: log base b of a is ln a over ln b.',

    'alg.powers-logs.use.ph.who': 'At the swimming pool and in chemistry',
    'alg.powers-logs.use.ph.said':
      'The pH value measures how acidic water is: {ph}, where c is the concentration of H⁺ ions in mol per litre. Pool water has about pH 7.2, so c = {c} mol/l. One pH step down means ten times more H⁺ ions.',
    'alg.powers-logs.use.ph.formula': 'pH equals minus log of c',
    'alg.powers-logs.use.paper.who': 'A print technologist in training',
    'alg.powers-logs.use.paper.said':
      'An A4 sheet measures 210 by 297 mm: {ratio}, almost exactly {root}. Fold it in half and you get A5 with the same side ratio. That only works with the ratio root 2. A0 has an area of 1 m², and each size halves it.',
    'alg.powers-logs.use.paper.slider': 'Size A',
    'alg.powers-logs.use.paper.line': 'Area',
    'alg.powers-logs.use.piano.who': 'A musical instrument maker tuning a piano',
    'alg.powers-logs.use.piano.said':
      'From one semitone to the next, the frequency is multiplied by {step}. Twelve semitones make an octave: {octave}. Three semitones up from the concert pitch A at 440 Hz: {c} Hz, which is C.',
    'alg.powers-logs.use.sound.who': 'A hearing aid acoustician',
    'alg.powers-logs.use.sound.said':
      'The sound level in decibels is {l}: I is the sound intensity, I₀ the threshold of hearing. Plus 10 dB means ten times the intensity. So a concert at 100 dB is not just a bit louder than a station at 80 dB, it is a hundred times as intense.',
    'alg.powers-logs.use.sound.formula': 'L equals 10 times log of I over I nought',
  },
  rm: {
    'alg.powers-logs.sp.approx': 'var',
    'alg.powers-logs.sp.box': 'chaschetta',
    'alg.powers-logs.sp.fraction': '{a} tras {b}',
    'alg.powers-logs.sp.log': 'logaritmus a basa {b} da {a}',
    'alg.powers-logs.sp.log10': 'logaritmus decimal da {a}',
    'alg.powers-logs.sp.one-over': '1 tras {a}',
    'alg.powers-logs.sp.over-uv': 'u tras v',
    'alg.powers-logs.sp.power': '{b} a la potenza {e}',
    'alg.powers-logs.sp.root':
      '{n, select, r2 {ragisch quadrata} r3 {ragisch cubica} r4 {quarta ragisch} r5 {tschintgavla ragisch} r6 {sisavla ragisch} other {ragisch}} da {a}',

    'alg.pow.rational.prompt.value': 'Quinta senza calculatur: {expr}',
    'alg.pow.rational.prompt.exponent': 'Tge exponent tutga en la chaschetta? {eq}',
    'alg.pow.rational.prompt.one-power':
      'Scriva sco ina suletta potenza da x. Tge exponent tutga en la chaschetta? {eq}',
    'alg.pow.rational.prompt.partial':
      'Prenda la ragisch per part. Tge dumber tutga en la chaschetta? {eq}',
    'alg.pow.rational.sp.root-rule': 'n-avla ragisch da x a la potenza a è x a la potenza a tras n',
    'alg.pow.rational.step.negative':
      'Exponent negativ: Quinta cun l’exponent positiv e prenda a la fin la valur inversa. {eq}',
    'alg.pow.rational.step.meaning':
      'Il numnader {n} di tge ragisch che ti prendas, il dumbrader {m} è l’exponent: {eq}',
    'alg.pow.rational.step.meaning-root': 'Il numnader {n} di tge ragisch che ti prendas: {eq}',
    'alg.pow.rational.step.root': '{eq}, perquai che {check}.',
    'alg.pow.rational.step.then': 'Lura: {eq}',
    'alg.pow.rational.step.reciprocal': 'Ussa la valur inversa: {eq}',
    'alg.pow.rational.step.same-base': 'Scriva omadus dumbers sco potenza da {p}: {eq1} e {eq2}.',
    'alg.pow.rational.step.compare':
      'Potenza d’ina potenza: {n} giada l’exponent tschertgà sto dar {m}. {eq}',
    'alg.pow.rational.step.as-powers': 'Scriva mintga ragisch sco potenza: {list}',
    'alg.pow.rational.step.add':
      'Medema basa, giada: Ils exponents vegnan addads. Fa ils numnaders eguals: {eq}',
    'alg.pow.rational.step.subtract':
      'Medema basa, partì: Ils exponents vegnan subtrads. Fa ils numnaders eguals: {eq}',
    'alg.pow.rational.step.nest': 'Ragisch d’ina potenza: Ils exponents vegnan multiplitgads. {eq}',
    'alg.pow.rational.step.square-factor': 'En {r} è il dumber quadrat {sq}: {eq}',
    'alg.pow.rational.step.collect': 'Ragischs egualas cumbineschas ti sco variablas egualas: {eq}',
    'alg.pow.rational.step.add-first':
      'Sut la ragisch stat ina summa. Quinta l’emprim quella: {eq}',
    'alg.pow.rational.hint.denominator':
      'Il numnader da l’exponent di tge ragisch che ti prendas. Prenda l’emprim la ragisch, lura quinta la potenza.',
    'alg.pow.rational.hint.negative':
      'Exponent negativ: Quinta l’emprim cun l’exponent positiv e prenda a la fin la valur inversa.',
    'alg.pow.rational.hint.which': 'Tge dumber a la potenza {n} dat {b}?',
    'alg.pow.rational.hint.same-base': 'Scriva {b} e {v} sco potenzas da la medema basa.',
    'alg.pow.rational.hint.as-power': 'Scriva mintga ragisch sco potenza: {rule}',
    'alg.pow.rational.hint.mul': 'Giada: addar ils exponents. Fa l’emprim ils numnaders eguals.',
    'alg.pow.rational.hint.div': 'Partì: subtrair ils exponents. Fa l’emprim ils numnaders eguals.',
    'alg.pow.rational.hint.nest': 'Ragisch d’ina ragisch: Ils exponents vegnan multiplitgads.',
    'alg.pow.rational.hint.square': 'Tschertga il pli grond dumber quadrat che è in factur da {r}.',
    'alg.pow.rational.hint.pull':
      'Dal dumber quadrat prendas ti la ragisch, il rest resta sut la ragisch.',
    'alg.pow.rational.hint.sum': 'Sut la ragisch stat ina summa. Quinta l’emprim quella.',
    'alg.pow.rational.hint.no-law':
      'Per summas na datti nagina lescha da las ragischs: La ragisch da 9 + 16 è 5, betg 3 + 4.',
    'alg.pow.rational.feedback.exp-as-factor':
      'In exponent n’è betg in factur: Na quinta betg {prod}. Il numnader di tge ragisch che ti prendas: {eq}',
    'alg.pow.rational.feedback.root-index-swapped':
      'Ragisch ed exponent èn barattads. Il numnader {n} è la ragisch, il dumbrader {m} l’exponent: {eq}',
    'alg.pow.rational.feedback.negative-sign':
      'Il minus en l’exponent na fa betg il resultat negativ. El vul dir valur inversa, sco tar {eq}.',
    'alg.pow.rational.feedback.root-of-sum':
      'La ragisch d’ina summa n’è betg la summa da las ragischs. Quinta l’emprim sut la ragisch: {eq}.',
    'alg.pow.rational.feedback.exp-fraction-add':
      'Fracziuns na addas ti betg cun addar dumbraders e numnaders. Fa ils numnaders eguals: {eq}',
    'alg.pow.rational.feedback.exp-multiplied':
      'Medema basa, giada: Ils exponents vegnan addads, betg multiplitgads. {eq}',
    'alg.pow.rational.lesson.square':
      'Las leschas da las potenzas duain valair er per fracziuns sco exponent. Lura è {eq}. Pia è 9 a la potenza in mez il dumber che ha il quadrat 9: {res}',
    'alg.pow.rational.lesson.rule':
      'Il numnader è la ragisch, il dumbrader l’exponent. Prenda l’emprim la ragisch, lura restan ils dumbers pitschens: {eq}',

    'alg.log.def.prompt.value': 'Quinta senza calculatur: {expr}',
    'alg.log.def.prompt.to-log': 'Tge equaziun di il medem sco {eq}?',
    'alg.log.def.prompt.to-exp': 'Tge equaziun di il medem sco {eq}?',
    'alg.log.def.prompt.unknown': 'Determinescha x: {eq}',
    'alg.log.def.step.question': '{b} a la potenza quant dat {a}? Il logaritmus è quest exponent.',
    'alg.log.def.step.count':
      'Dumbra las potenzas: {list}. Quai {k, plural, one {è # factur} other {èn # facturs}}.',
    'alg.log.def.step.zero': 'Mintga basa a la potenza 0 dat 1: {eq}',
    'alg.log.def.step.reciprocal': 'Ina valur inversa vul dir in exponent negativ: {eq}',
    'alg.log.def.step.power': 'Pia {eq}.',
    'alg.log.def.step.common-base': 'Scriva omadus sco potenza da {c}: {eq1} e {eq2}.',
    'alg.log.def.step.solve': 'Da {eq} resulta {lin}, pia {x}.',
    'alg.log.def.step.roles':
      'En la potenza è {b} la basa, {k} l’exponent e {a} il resultat. Il logaritmus dumonda l’exponent.',
    'alg.log.def.step.translate': '{eq1} di il medem sco {eq2}.',
    'alg.log.def.step.means': '{eq1} vul dir {eq2}.',
    'alg.log.def.step.find-base': 'Tge dumber a la potenza {k} dat {a}? {eq}',
    'alg.log.def.step.then': 'Quinta: {eq}',
    'alg.log.def.hint.question': 'Dumonda: {b} a la potenza quant dat {a}?',
    'alg.log.def.hint.count':
      'Multiplitgescha {b} cun sasez fin che ti cuntanschas il dumber. Dumbra ils facturs.',
    'alg.log.def.hint.zero': 'Tge exponent dat 1 tar mintga basa?',
    'alg.log.def.hint.negative':
      'In dumber sut 1 basegna in exponent negativ: Ina valur inversa vul dir in minus en l’exponent.',
    'alg.log.def.hint.common-base': 'Scriva la basa ed il dumber sco potenzas da {c}.',
    'alg.log.def.hint.roles':
      'Tschertga en l’equaziun la basa, l’exponent ed il resultat da la potenza.',
    'alg.log.def.hint.exponent':
      'In logaritmus è adina in exponent: Il logaritmus a basa b da a è k vul dir b a la potenza k è a.',
    'alg.log.def.hint.means':
      'Scriva l’equaziun sco potenza: La basa dal logaritmus daventa la basa da la potenza.',
    'alg.log.def.feedback.quotient':
      '{expr} n’è betg ina divisiun. Dumonda: {b} a la potenza quant dat {a}?',
    'alg.log.def.feedback.quotient-unknown':
      'In logaritmus n’è betg ina divisiun. Scriva l’equaziun sco potenza.',
    'alg.log.def.feedback.base-arg-swapped':
      'Basa e dumber èn barattads. Dumonda: {b} a la potenza quant dat {a}, betg il cuntrari.',
    'alg.log.def.feedback.base-arg-swapped-choice':
      'Qua èn basa e resultat barattads. La basa da la potenza resta la basa dal logaritmus.',
    'alg.log.def.feedback.sign-lost': '{eq}, betg {a}. Per in dumber sut 1 è l’exponent negativ.',
    'alg.log.def.feedback.sign-lost-unknown':
      'Fa attenziun al segn: In exponent negativ dat in dumber sut 1.',
    'alg.log.def.feedback.log-one':
      'Mintga basa a la potenza 0 dat 1: {eq}. Perquai è il logaritmus da 1 adina 0.',
    'alg.log.def.feedback.log-base':
      'La basa a la potenza 1 dat la basa sezza: {eq}. Perquai è il resultat 1.',
    'alg.log.def.feedback.form-swapped':
      'Qua èn basa ed exponent barattads. La basa resta la basa, ed il logaritmus è l’exponent.',
    'alg.log.def.lesson.question':
      '{log} dumonda: 2 a la potenza quant dat 8? Dumbra: {count}. Quai èn trais facturs 2, pia {eq}. In logaritmus è adina in exponent.',
    'alg.log.def.lesson.special':
      'Duas valurs valan per mintga basa: {one}, perquai che b a la potenza 0 è 1, e {base}, perquai che b a la potenza 1 è b. Da 0 e da dumbers negativs na datti nagin logaritmus.',
    'alg.log.def.lesson.table':
      'Scriva las potenzas da 2 en ina retscha: {row}. Il logaritmus a basa 2 è l’exponent en questa retscha: {eq}.',
    'alg.log.def.lesson.down':
      'La retscha cuntinuescha er engiu, mintga giada tras 2: {row}. Perquai è {eq}.',

    'alg.log.laws.prompt.value': 'Quinta senza calculatur: {expr}',
    'alg.log.laws.prompt.box': 'Tge dumber tutga en la chaschetta? {eq}',
    'alg.log.laws.prompt.change':
      'Quinta {expr} cun il calculatur. Arrunda sin 2 posiziuns suenter il punct.',
    'alg.log.laws.prompt.which':
      'Tge equaziun è ina lescha dals logaritmus? Ella vala per tut ils dumbers positivs u e v e per mintga dumber r.',
    'alg.log.laws.step.law-product': 'Logaritmus d’in product: summa dals logaritmus. {eq}',
    'alg.log.laws.step.law-quotient': 'Logaritmus d’in quozient: differenza dals logaritmus. {eq}',
    'alg.log.laws.step.law-power':
      'Logaritmus d’ina potenza: L’exponent vegn sco factur davant. {eq}',
    'alg.log.laws.step.known': '{eq}, perquai che {why}.',
    'alg.log.laws.step.both': '{eq1} e {eq2}.',
    'alg.log.laws.step.then': 'Lura: {eq}',
    'alg.log.laws.step.back-product': 'Ina summa da logaritmus è il logaritmus dal product: {eq}',
    'alg.log.laws.step.back-quotient':
      'Ina differenza da logaritmus è il logaritmus dal quozient: {eq}',
    'alg.log.laws.step.change-rule': 'Midada da la basa: {eq}',
    'alg.log.laws.step.calculate': 'Cun il calculatur: {eq}',
    'alg.log.laws.step.check': 'Controlla: {eq}, quai è var {a}.',
    'alg.log.laws.step.which-true':
      '{law, select, product {La lescha dal product} quotient {La lescha dal quozient} other {La lescha da la potenza}} è endretg: {eq}',
    'alg.log.laws.step.which-check':
      'Controlla cun dumbers: {right}. La versiun fallada dat {wrong}.',
    'alg.log.laws.step.which-sum': 'Per ina summa en il logaritmus na datti nagina lescha.',
    'alg.log.laws.hint.powers': 'Scriva ils dumbers sco potenzas da {c}.',
    'alg.log.laws.hint.law':
      '{law, select, product {Lescha dal product} quotient {Lescha dal quozient} other {Lescha da la potenza}}: {eq}',
    'alg.log.laws.hint.combine':
      'Cumbinescha en in sulet logaritmus. {law, select, product {Lescha dal product} other {Lescha dal quozient}}: {eq}',
    'alg.log.laws.hint.split':
      'Decumpona cun las leschas: In product daventa ina summa, in quozient ina differenza, in exponent in factur.',
    'alg.log.laws.hint.known': 'Il logaritmus d’ina potenza da la basa enconuschas ti: {eq}',
    'alg.log.laws.hint.change': 'Il calculatur enconuscha ln e log. Midada da la basa: {eq}',
    'alg.log.laws.hint.round': 'Arrunda pir a la fin sin 2 posiziuns suenter il punct.',
    'alg.log.laws.hint.test':
      'Testescha mintga equaziun cun dumbers, per exempel cun la basa 2, u = 4 e v = 8.',
    'alg.log.laws.hint.no-sum':
      'In product daventa ina summa, in quozient ina differenza, in exponent in factur. Per summas na datti nagina lescha.',
    'alg.log.laws.feedback.product-multiplied':
      'Il logaritmus d’in product è la summa dals logaritmus, betg lur product: {eq}',
    'alg.log.laws.feedback.quotient-divided':
      'Il logaritmus d’in quozient è la differenza dals logaritmus, betg lur quozient: {eq}',
    'alg.log.laws.feedback.power-outside': 'L’exponent vegn sco factur davant il logaritmus: {eq}',
    'alg.log.laws.feedback.base-change-inverted':
      'La fracziun è a l’envers: Il logaritmus dal dumber tutga en il dumbrader. Controlla: {eq}, lunsch davent da {a}.',
    'alg.log.laws.feedback.which-sum':
      'Per ina summa en il logaritmus na datti nagina lescha: {right}, ma {wrong}.',
    'alg.log.laws.feedback.which-product':
      'In product en il logaritmus daventa ina summa, betg in product: {right}, ma {wrong}.',
    'alg.log.laws.feedback.which-quotient':
      'In quozient en il logaritmus daventa ina differenza, betg in quozient: {right}, ma {wrong}.',
    'alg.log.laws.feedback.which-power':
      'L’exponent vegn sco factur davant il logaritmus, betg sin il logaritmus: {right}, ma {wrong}.',
    'alg.log.laws.lesson.table':
      'Tar las potenzas da 2 vegnan ils exponents addads cun multiplitgar: {eq}. Il logaritmus legia ils exponents: {log}.',
    'alg.log.laws.lesson.laws':
      'Da quai resultan trais leschas per u e v positivs: {p}, {q} e {r}.',
    'alg.log.laws.lesson.careful':
      'Per summas na datti nagina lescha: {eq} è var 3.04, ma {wrong}.',

    'alg.powers-logs.summary.h-roots': 'Exponents raziunals e ragischs',
    'alg.powers-logs.summary.rational':
      'Il numnader da l’exponent è la ragisch, il dumbrader l’exponent. In minus vul dir valur inversa. La basa è positiva.',
    'alg.powers-logs.summary.roots':
      'Tut las leschas da las potenzas valan er per fracziuns sco exponent, pia er per ragischs. Prender la ragisch per part: trair ora in dumber quadrat.',
    'alg.powers-logs.summary.no-sum': 'Per summas na datti nagina lescha da las ragischs.',
    'alg.powers-logs.summary.h-log': 'Il logaritmus',
    'alg.powers-logs.summary.definition':
      'Il logaritmus a basa b da a è l’exponent cun il qual ins sto potenziar b per survegnir a (b > 0, b ≠ 1, a > 0).',
    'alg.powers-logs.summary.special':
      'Questas valurs valan per mintga basa. Da 0 e da dumbers negativs na datti nagin logaritmus.',
    'alg.powers-logs.summary.notation':
      'log senza basa è il logaritmus decimal (basa 10), ln il logaritmus natiral (basa e, var 2.718). Omadus èn tastas sin il calculatur.',
    'alg.powers-logs.summary.h-laws': 'Leschas dals logaritmus',
    'alg.powers-logs.summary.laws':
      'In product daventa ina summa, in quozient ina differenza, in exponent in factur. Per summas na datti nagina lescha.',
    'alg.powers-logs.summary.change':
      'Midada da la basa: Uschia quinta il calculatur mintga logaritmus cun ln u log. Arrunda pir a la fin.',
    'alg.powers-logs.summary.word.radicand': 'Radicand',
    'alg.powers-logs.summary.word.radicand.meaning': 'Il dumber sut la ragisch.',
    'alg.powers-logs.summary.word.numerus': 'Numerus',
    'alg.powers-logs.summary.word.numerus.meaning': 'Il dumber dal qual ins prenda il logaritmus.',
    'alg.powers-logs.summary.word.lg': 'Logaritmus decimal',
    'alg.powers-logs.summary.word.lg.meaning': 'Il logaritmus a basa 10, scrit log u lg.',
    'alg.powers-logs.summary.word.change': 'Midada da la basa',
    'alg.powers-logs.summary.word.change.meaning':
      'Quintar in logaritmus cun in’autra basa: log a basa b da a è ln a tras ln b.',

    'alg.powers-logs.use.ph.who': 'En la piscina ed en la chemia',
    'alg.powers-logs.use.ph.said':
      'La valur pH mesira quant acida che l’aua è: {ph}, nua che c è la concentraziun dals ions H⁺ en mol per liter. L’aua da la piscina ha var pH 7.2, pia c = {c} mol/l. In pass pH engiu vul dir diesch giadas dapli ions H⁺.',
    'alg.powers-logs.use.ph.formula': 'pH è minus logaritmus decimal da c',
    'alg.powers-logs.use.paper.who': 'Ina tecnologa da stampa AFC',
    'alg.powers-logs.use.paper.said':
      'In fegl A4 mesira 210 giada 297 mm: {ratio}, quasi exact {root}. Sche ti al plegas per mez, dat quai A5 cun la medema proporziun da las varts. Quai funcziuna mo cun la proporziun ragisch da 2. A0 ha ina surfatscha da 1 m², mintga format la parta per mez.',
    'alg.powers-logs.use.paper.slider': 'Format A',
    'alg.powers-logs.use.paper.line': 'Surfatscha',
    'alg.powers-logs.use.piano.who':
      'In constructur d’instruments da musica AFC che accorda in clavazin',
    'alg.powers-logs.use.piano.said':
      'Dad in mez tun al proxim vegn la frequenza multiplitgada cun {step}. Dudesch mez tuns dattan in’octava: {octave}. Trais mez tuns ensi dal tun da referenza a cun 440 Hz: {c} Hz, quai è il c.',
    'alg.powers-logs.use.sound.who': 'Ina acustica d’apparats auditivs AFC',
    'alg.powers-logs.use.sound.said':
      'Il nivel dal tun en decibel è {l}: I è l’intensitad dal tun, I₀ il limit d’udida. Plus 10 dB vul dir diesch giadas tanta intensitad. Perquai n’è in concert cun 100 dB betg mo in pau pli ferm ch’ina staziun cun 80 dB, mabain tschient giadas uschè intensiv.',
    'alg.powers-logs.use.sound.formula': 'L è 10 giada logaritmus decimal da I tras I nulla',
  },
}
