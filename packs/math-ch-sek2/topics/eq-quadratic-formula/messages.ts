/**
 * Messages of eq.quadratic-formula (theory.md sections 6, 8, 9 and 11). The set letter is L in German and
 * Romansh, S in English, French and Italian. French uses NNBSP before ? ! ; and NBSP before :. Romansh is
 * AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'eq.quad.set.letter': 'L',
    'eq.quad.set.read':
      '{size, select, none {L ist die leere Menge} one {L enthält nur {a}} other {L enthält {a} und {b}}}',
    'eq.quad.step.set': 'Die Lösungsmenge ist {set}.',
    'eq.quad.step.named':
      'Gesucht ist die {which, select, larger {grössere} other {kleinere}} Lösung: {eq}.',
    'eq.quad.step.named-rounded':
      'Gesucht ist die {which, select, larger {grössere} other {kleinere}} Lösung: {x} ≈ {v}.',
    'eq.quad.formula.spoken':
      'x gleich minus b plus oder minus Wurzel aus b Quadrat minus 4 a c, alles geteilt durch 2 a',
    'eq.quad.formula.prompt.set': 'Löse die Gleichung {eq}. Welche Lösungsmenge stimmt?',
    'eq.quad.formula.prompt.named':
      'Löse die Gleichung {eq}. Gib die {which, select, larger {grössere} other {kleinere}} Lösung an.',
    'eq.quad.formula.prompt.exact':
      'Löse die Gleichung {eq}. Gib die {which, select, larger {grössere} other {kleinere}} Lösung exakt an, mit Wurzel.',
    'eq.quad.formula.prompt.rounded':
      'Löse die Gleichung {eq}. Gib die {which, select, larger {grössere} other {kleinere}} Lösung auf zwei Dezimalstellen gerundet an.',
    'eq.quad.formula.step.to-zero': 'Bringe alles auf eine Seite, sodass rechts 0 steht: {eq}.',
    'eq.quad.formula.step.clear': 'Multipliziere mit {k}, damit keine Brüche mehr stehen: {eq}.',
    'eq.quad.formula.step.clear-decimal':
      'Multipliziere mit {k}, damit keine Dezimalzahlen mehr stehen: {eq}.',
    'eq.quad.formula.step.negate': 'Multipliziere mit −1, damit a positiv ist: {eq}.',
    'eq.quad.formula.step.divide': 'Teile durch {k}, das macht die Zahlen kleiner: {eq}.',
    'eq.quad.formula.step.abc':
      'Lies die Koeffizienten mit Vorzeichen ab: a = {a}, b = {b}, c = {c}.',
    'eq.quad.formula.step.d': 'Die Diskriminante ist D = {value}.',
    'eq.quad.formula.step.insert':
      '{count, select, two {D ist positiv, also gibt es zwei Lösungen.} other {D ist 0, also gibt es eine Lösung.}} Setze in die Lösungsformel ein.',
    'eq.quad.formula.step.two': 'Die zwei Lösungen: {a} und {b}.',
    'eq.quad.formula.step.roots': 'Die zwei Lösungen: {a} und {b}.',
    'eq.quad.formula.step.rounded': 'Gerundet: {x} ≈ {a} und {x} ≈ {b}.',
    'eq.quad.formula.hint.abc':
      'Schreibe a, b und c mit ihren Vorzeichen auf: a = {a}, b = {b}, c = {c}.',
    'eq.quad.formula.hint.to-zero':
      'Die Lösungsformel gilt nur, wenn rechts 0 steht. Bringe zuerst alles auf eine Seite.',
    'eq.quad.formula.hint.clear':
      'Multipliziere zuerst die ganze Gleichung, damit nur ganze Zahlen stehen.',
    'eq.quad.formula.hint.common':
      'Alle Koeffizienten haben einen gemeinsamen Teiler. Teile zuerst durch ihn.',
    'eq.quad.formula.hint.negative': 'Multipliziere zuerst mit −1, dann ist a positiv.',
    'eq.quad.formula.hint.formula': 'Setze in die Lösungsformel ein: {formula}.',
    'eq.quad.formula.hint.d': 'Mit a = {a}, b = {b} und c = {c} ist die Diskriminante D = {d}.',
    'eq.quad.formula.feedback.sign-of-b-kept':
      'In der Formel steht −b. Hier ist b = {b}, also {mb}. Sonst haben beide Lösungen das falsche Vorzeichen.',
    'eq.quad.formula.feedback.b-squared-negative':
      'Setze b mit Klammer ein: {sq}. Ein Quadrat ist nie negativ. Du hast mit D = {wrong} gerechnet.',
    'eq.quad.formula.feedback.minus-4ac-sign':
      'Achte auf das Vorzeichen von c: {prod}. Du hast mit D = {wrong} gerechnet.',
    'eq.quad.formula.feedback.half-divided':
      'Der Bruchstrich gilt für den ganzen Zähler. Rechne zuerst −b plus oder minus √D, dann teile alles durch {den}.',
    'eq.quad.formula.feedback.denominator-a': 'Im Nenner steht 2a, hier also {den}, nicht {a}.',
    'eq.quad.formula.feedback.right-side-not-moved':
      'Die Formel gilt nur für … = 0. Bringe zuerst {k} auf die linke Seite: {eq}. Dann liest du c ab.',
    'eq.quad.formula.feedback.only-plus':
      '± heisst: einmal plus und einmal minus. Darum gibt es zwei Lösungen, links und rechts der Mitte.',
    'eq.quad.discriminant.prompt.compute': 'Berechne die Diskriminante von {eq}.',
    'eq.quad.discriminant.prompt.count': 'Wie viele Lösungen hat die Gleichung {eq}?',
    'eq.quad.discriminant.option':
      '{count, select, none {keine Lösung} one {genau eine Lösung} other {zwei Lösungen}}',
    'eq.quad.discriminant.prompt.param-c':
      'Für welche Zahl {c} hat die Gleichung {eq} genau eine Lösung?',
    'eq.quad.discriminant.prompt.param-b':
      'Für welche positive Zahl {b} hat die Gleichung {eq} genau eine Lösung?',
    'eq.quad.discriminant.prompt.range':
      'Für welche Zahlen {c} hat die Gleichung {eq} {want, select, two {zwei Lösungen} other {keine Lösung}}?',
    'eq.quad.discriminant.step.count':
      '{count, select, none {D = {d} ist negativ: keine Lösung, denn kein Quadrat ist negativ.} one {D = 0: genau eine Lösung, die doppelte Lösung.} other {D = {d} ist positiv: zwei Lösungen.}}',
    'eq.quad.discriminant.step.one-means-zero':
      'Genau eine Lösung heisst: Die Diskriminante ist 0.',
    'eq.quad.discriminant.step.d-param': 'Setze a, b und c in D = b² − 4ac ein: {eq}.',
    'eq.quad.discriminant.step.solve-param': 'Also {eq}, und {result}.',
    'eq.quad.discriminant.step.solve-b': 'Also {eq}. Die positive Lösung ist {result}.',
    'eq.quad.discriminant.step.range-d':
      '{want, select, two {Zwei Lösungen heisst D > 0} other {Keine Lösung heisst D < 0}}, hier mit D = {d}.',
    'eq.quad.discriminant.step.range':
      '{want, select, two {Aus 4c < {b2} folgt c < {v}.} other {Aus 4c > {b2} folgt c > {v}.}}',
    'eq.quad.discriminant.hint.d': 'Berechne D = b² − 4ac. Setze negative Zahlen in Klammern.',
    'eq.quad.discriminant.hint.one':
      'Wann gibt es genau eine Lösung? Wenn die Diskriminante 0 ist.',
    'eq.quad.discriminant.hint.param':
      'Schreibe D = b² − 4ac mit der Unbekannten {which} auf und löse die Gleichung D = 0 nach {which} auf.',
    'eq.quad.discriminant.hint.range-solve':
      'Schreibe D mit c auf: D = {d}. Löse dann die Ungleichung nach c auf.',
    'eq.quad.discriminant.hint.range':
      '{want, select, two {Zwei Lösungen gibt es, wenn D > 0 ist.} other {Keine Lösung gibt es, wenn D < 0 ist.}}',
    'eq.quad.discriminant.feedback.zero-means-none':
      'D = 0 heisst nicht «keine Lösung». Die Wurzel aus 0 ist 0, und ± 0 gibt dieselbe Zahl: genau eine Lösung.',
    'eq.quad.discriminant.feedback.forgot-4a':
      'Nicht b² allein entscheidet, sondern D = b² − 4ac. Schreibe D = 0 als Gleichung für {which} und löse sie.',
    'eq.quad.word.prompt.consecutive':
      'Das Produkt von zwei aufeinanderfolgenden natürlichen Zahlen ist {product}. Wie heisst die {ask, select, derived {grössere} other {kleinere}} Zahl?',
    'eq.quad.word.prompt.square':
      'Das Quadrat einer positiven Zahl ist um {more} grösser als das {k}-Fache der Zahl. Wie heisst die Zahl?',
    'eq.quad.word.prompt.rectangle':
      'Ein Rechteck ist {d} m länger als breit und hat eine Fläche von {area} m². Wie {ask, select, derived {lang} other {breit}} ist es?',
    'eq.quad.word.prompt.frame':
      'Um einen rechteckigen Rasen von {l} m mal {w} m wird ein Kiesweg gelegt, überall gleich breit. Der Weg hat eine Fläche von {area} m². {ask, select, derived {Wie lang ist der Rasen mit dem Weg zusammen?} other {Wie breit ist der Weg?}}',
    'eq.quad.word.prompt.throw':
      'Ein Ball wird aus {h} m Höhe mit {v} m/s senkrecht nach oben geworfen. Nach t Sekunden ist er etwa {eq} Meter hoch. Nach wie vielen Sekunden landet er am Boden? Runde auf zwei Dezimalstellen.',
    'eq.quad.word.prompt.tickets':
      'Ein Schulkonzert: Bei einem Preis von x Franken kommen etwa {total} − {k}x Personen. Der Verein möchte {revenue} Franken einnehmen. {ask, select, lower {Welcher tiefere Preis passt?} higher {Welcher höhere Preis passt?} other {Wie viele Personen kommen beim höheren Preis?}}',
    'eq.quad.word.step.unknown':
      '{form, select, consecutive {{x} ist die kleinere Zahl, {x} + 1 die grössere.} square {{x} ist die gesuchte Zahl.} rectangle {{x} ist die Breite in m, {x} + {d} die Länge in m.} frame {{x} ist die Breite des Wegs in m.} throw {{x} ist die Zeit in Sekunden, am Boden ist die Höhe 0.} other {{x} ist der Preis in Franken.}}',
    'eq.quad.word.step.equation': 'Die Gleichung: {eq}.',
    'eq.quad.word.step.normal': 'Normalform: {eq}.',
    'eq.quad.word.step.normal-negate': 'Normalform, mit −1 multipliziert: {eq}.',
    'eq.quad.word.step.drop':
      'Die Lösung {neg} passt nicht: {form, select, consecutive {Gesucht sind natürliche Zahlen.} square {Die Zahl ist positiv.} throw {Eine Zeit nach dem Wurf ist nicht negativ.} other {Eine Länge ist nicht negativ.}}',
    'eq.quad.word.step.both':
      'Beide Preise passen. {ask, select, lower {Gefragt ist der tiefere.} other {Gefragt ist der höhere.}}',
    'eq.quad.word.step.answer':
      'Mit {x}: {form, select, consecutive {{ask, select, derived {Die grössere Zahl ist {v}.} other {Die kleinere Zahl ist {v}.}}} square {Die Zahl ist {v}.} rectangle {{ask, select, derived {Das Rechteck ist {v} m lang.} other {Das Rechteck ist {v} m breit.}}} frame {{ask, select, derived {Rasen und Weg sind zusammen {v} m lang.} other {Der Weg ist {v} m breit.}}} throw {Der Ball landet nach etwa {v} s.} other {{ask, select, derived {Es kommen {v} Personen.} other {Der Preis ist {v} Franken.}}}}',
    'eq.quad.word.hint.setup':
      '{form, select, consecutive {Nenne die kleinere Zahl x. Wie heisst dann die grössere?} square {Nenne die Zahl x und schreibe den Satz als Gleichung.} rectangle {Nenne die Breite x. Wie lang ist dann das Rechteck?} frame {Nenne die Breite des Wegs x. Rasen und Weg zusammen sind ein grösseres Rechteck.} throw {Am Boden ist die Höhe 0. Setze die Formel gleich 0.} other {Einnahmen = Preis mal Anzahl Personen. Nenne den Preis x.}}',
    'eq.quad.word.hint.equation': 'Die Gleichung in Normalform: {eq}. Löse sie mit der Formel.',
    'eq.quad.word.feedback.negative-kept':
      '{form, select, consecutive {Gesucht sind natürliche Zahlen, eine negative Lösung passt nicht.} square {Die Zahl ist positiv, die negative Lösung passt nicht.} throw {Die negative Zeit liegt vor dem Wurf. Sie passt nicht zur Frage.} other {Eine Länge kann nicht negativ sein. Behalte die positive Lösung.}} Die Gleichung hat zwei Lösungen, die Antwort nur eine.',
    'eq.quad.word.feedback.other-quantity':
      'Du hast {x} angegeben. Lies die Frage noch einmal: Gefragt ist {form, select, consecutive {die grössere Zahl} rectangle {die Länge} frame {die ganze Länge mit dem Weg} other {die Anzahl Personen}}.',
    'eq.quad.formula.lesson.square':
      'Lege {term} als Fläche: ein Quadrat und zwei Streifen von 3. Zum grossen Quadrat fehlt die Ecke 3 · 3 = 9. Damit lösen wir {eq}.',
    'eq.quad.formula.lesson.square-solve':
      'Ergänze 9 auf beiden Seiten: {added}, also {sq}. Das kennst du: {a} oder {b}. Also {s1} oder {s2}.',
    'eq.quad.formula.lesson.formula':
      'Dieselbe Rechnung mit Buchstaben gibt die Lösungsformel {formula}. Sie gilt für jede Gleichung in der Normalform. D = b² − 4ac heisst Diskriminante.',
    'eq.quad.formula.lesson.midpoint':
      'Bei {eq} liegen die zwei Lösungen gleich weit von der Mitte −b/(2a) = 1 entfernt. Der Abstand ist √D/(2a) = 8/2 = 4. So bekommst du 1 − 4 = −3 und 1 + 4 = 5.',
    'eq.quad.formula.lesson.cases':
      'Ist D = 0, ist der Abstand 0: Es gibt nur eine Lösung. Ist D negativ, gibt es keine Wurzel und keinen Abstand: keine Lösung.',
    'eq.quad.discriminant.lesson.explain':
      'Unter der Wurzel der Lösungsformel steht D = b² − 4ac. Ist D positiv, gibt es zwei Lösungen. Ist D = 0, gibt es genau eine. Ist D negativ, gibt es keine, denn kein Quadrat ist negativ.',
    'eq.quad.discriminant.lesson.param':
      'Steht in der Gleichung ein Buchstabe, zum Beispiel c, schreibe D mit c auf. Für genau eine Lösung löst du D = 0 nach c auf.',
    'eq.quad.word.lesson.explain':
      'So gehst du vor: Nenne die Unbekannte mit Einheit. Stelle die Gleichung auf und bringe sie auf die Normalform. Löse sie mit der Formel. Prüfe dann jede Lösung: Eine Länge oder eine Zeit ist nie negativ. Antworte mit einem Satz und der Einheit.',
    'eq.quadratic-formula.summary.h-formula': 'Die Lösungsformel',
    'eq.quadratic-formula.summary.normal':
      'Bringe die Gleichung zuerst auf die Normalform, mit 0 auf der rechten Seite. a darf nicht 0 sein.',
    'eq.quadratic-formula.summary.formula':
      'Die Lösungsformel gilt für jede quadratische Gleichung in der Normalform.',
    'eq.quadratic-formula.summary.steps':
      'Schritte: Normalform. a, b und c mit Vorzeichen. D = b² − 4ac, negative Zahlen in Klammern. Vorzeichen von D. Beide Lösungen, mit dem ganzen Zähler über 2a. Probe.',
    'eq.quadratic-formula.summary.midpoint':
      'Die Lösungen liegen gleich weit links und rechts von der Mitte −b/(2a).',
    'eq.quadratic-formula.summary.h-discriminant': 'Wie viele Lösungen?',
    'eq.quadratic-formula.summary.cases':
      'Die Diskriminante D = b² − 4ac entscheidet: D positiv zwei Lösungen, D = 0 eine, D negativ keine.',
    'eq.quadratic-formula.summary.param':
      'Für genau eine Lösung setzt du D = 0 und löst nach dem Parameter auf.',
    'eq.quadratic-formula.summary.h-word': 'Textaufgaben',
    'eq.quadratic-formula.summary.word':
      'Unbekannte mit Einheit nennen, Gleichung aufstellen, lösen. Die Gleichung hat oft zwei Lösungen, die Antwort nur eine: Eine Länge oder eine Zeit ist nicht negativ.',
    'eq.quadratic-formula.summary.word.formula': 'Lösungsformel',
    'eq.quadratic-formula.summary.word.formula.meaning':
      'Die Formel für die Lösungen von ax² + bx + c = 0, auch Mitternachtsformel genannt.',
    'eq.quadratic-formula.summary.word.discriminant': 'Diskriminante',
    'eq.quadratic-formula.summary.word.discriminant.meaning':
      'D = b² − 4ac, die Zahl unter der Wurzel. Ihr Vorzeichen sagt, wie viele Lösungen es gibt.',
    'eq.quadratic-formula.summary.word.normal': 'Normalform',
    'eq.quadratic-formula.summary.word.normal.meaning':
      'Die Gleichung in der Form ax² + bx + c = 0.',
    'eq.quadratic-formula.summary.word.square': 'quadratische Ergänzung',
    'eq.quadratic-formula.summary.word.square.meaning':
      'Eine Zahl auf beiden Seiten addieren, damit links das Quadrat einer Klammer steht.',
    'eq.quadratic-formula.summary.word.double': 'doppelte Lösung',
    'eq.quadratic-formula.summary.word.double.meaning': 'Die eine Lösung bei D = 0.',
    'eq.quadratic-formula.summary.word.check': 'Probe',
    'eq.quadratic-formula.summary.word.check.meaning':
      'Die Lösung in die ursprüngliche Gleichung einsetzen und nachrechnen.',
    'eq.quadratic-formula.use.path.who':
      'Gärtnerin EFZ oder Gärtner EFZ, Garten- und Landschaftsbau',
    'eq.quadratic-formula.use.path.said':
      'Um einen Rasen von 8 m mal 5 m kommt ein Kiesweg, überall gleich breit. Es hat Kies für 30 m². Wie breit wird der Weg? Aus (8 + 2x)(5 + 2x) − 40 = 30 folgt {eq}, also x = 1 m.',
    'eq.quadratic-formula.use.path.width': 'Breite des Wegs in m',
    'eq.quadratic-formula.use.path.gravel': 'Fläche des Wegs',
    'eq.quadratic-formula.use.shot-put.who': 'Im Sportunterricht',
    'eq.quadratic-formula.use.shot-put.said':
      'Eine Kugel verlässt die Hand in 2 m Höhe, mit 8 m/s nach oben. Wann landet sie? Aus {eq} folgt mit der Formel t ≈ {t} Sekunden. Die negative Lösung fällt weg.',
    'eq.quadratic-formula.use.shot-put.time': 'Zeit in Sekunden',
    'eq.quadratic-formula.use.shot-put.height': 'Höhe, etwa',
    'eq.quadratic-formula.use.later.who': 'Weiter in der Mathematik',
    'eq.quadratic-formula.use.later.said':
      'Die Lösungsformel brauchst du immer wieder: für die Nullstellen von Parabeln, für quadratische Ungleichungen, für Hoch- und Tiefpunkte von Kurven und für Gleichungen mit Logarithmen, die quadratisch werden. Auch in der Physik bei Bewegungen.',
  },
  'fr-CH': {
    'eq.quad.set.letter': 'S',
    'eq.quad.set.read':
      '{size, select, none {S est l’ensemble vide} one {S contient seulement {a}} other {S contient {a} et {b}}}',
    'eq.quad.step.set': 'L’ensemble des solutions est {set}.',
    'eq.quad.step.named': `On cherche la {which, select, larger {plus grande} other {plus petite}} solution${NBSP}: {eq}.`,
    'eq.quad.step.named-rounded': `On cherche la {which, select, larger {plus grande} other {plus petite}} solution${NBSP}: {x} ≈ {v}.`,
    'eq.quad.formula.spoken':
      'x égale moins b plus ou moins racine de b au carré moins 4 a c, le tout divisé par 2 a',
    'eq.quad.formula.prompt.set': `Résous l’équation {eq}. Quel ensemble des solutions est juste${NNBSP}?`,
    'eq.quad.formula.prompt.named':
      'Résous l’équation {eq}. Donne la {which, select, larger {plus grande} other {plus petite}} solution.',
    'eq.quad.formula.prompt.exact':
      'Résous l’équation {eq}. Donne la {which, select, larger {plus grande} other {plus petite}} solution sous forme exacte, avec une racine.',
    'eq.quad.formula.prompt.rounded':
      'Résous l’équation {eq}. Donne la {which, select, larger {plus grande} other {plus petite}} solution arrondie à deux chiffres après la virgule.',
    'eq.quad.formula.step.to-zero': `Mets tout dans un membre, pour que le membre de droite vaille 0${NBSP}: {eq}.`,
    'eq.quad.formula.step.clear': `Multiplie par {k} pour éliminer les fractions${NBSP}: {eq}.`,
    'eq.quad.formula.step.clear-decimal': `Multiplie par {k} pour éliminer les nombres décimaux${NBSP}: {eq}.`,
    'eq.quad.formula.step.negate': `Multiplie par −1 pour que a soit positif${NBSP}: {eq}.`,
    'eq.quad.formula.step.divide': `Divise par {k}, cela rend les nombres plus petits${NBSP}: {eq}.`,
    'eq.quad.formula.step.abc': `Lis les coefficients avec leur signe${NBSP}: a = {a}, b = {b}, c = {c}.`,
    'eq.quad.formula.step.d': 'Le discriminant vaut D = {value}.',
    'eq.quad.formula.step.insert':
      '{count, select, two {D est positif, il y a donc deux solutions.} other {D vaut 0, il y a donc une solution.}} Remplace dans la formule de résolution.',
    'eq.quad.formula.step.two': `Les deux solutions${NBSP}: {a} et {b}.`,
    'eq.quad.formula.step.roots': `Les deux solutions${NBSP}: {a} et {b}.`,
    'eq.quad.formula.step.rounded': `Arrondi${NBSP}: {x} ≈ {a} et {x} ≈ {b}.`,
    'eq.quad.formula.hint.abc': `Écris a, b et c avec leur signe${NBSP}: a = {a}, b = {b}, c = {c}.`,
    'eq.quad.formula.hint.to-zero':
      'La formule de résolution ne vaut que si le membre de droite vaut 0. Mets d’abord tout dans un membre.',
    'eq.quad.formula.hint.clear':
      'Multiplie d’abord toute l’équation pour n’avoir plus que des nombres entiers.',
    'eq.quad.formula.hint.common':
      'Tous les coefficients ont un diviseur commun. Divise d’abord par ce diviseur.',
    'eq.quad.formula.hint.negative': 'Multiplie d’abord par −1, alors a est positif.',
    'eq.quad.formula.hint.formula': `Remplace dans la formule de résolution${NBSP}: {formula}.`,
    'eq.quad.formula.hint.d': 'Avec a = {a}, b = {b} et c = {c}, le discriminant vaut D = {d}.',
    'eq.quad.formula.feedback.sign-of-b-kept':
      'La formule commence par −b. Ici b = {b}, donc {mb}. Sinon les deux solutions ont le mauvais signe.',
    'eq.quad.formula.feedback.b-squared-negative': `Remplace b avec des parenthèses${NBSP}: {sq}. Un carré n’est jamais négatif. Tu as calculé avec D = {wrong}.`,
    'eq.quad.formula.feedback.minus-4ac-sign': `Fais attention au signe de c${NBSP}: {prod}. Tu as calculé avec D = {wrong}.`,
    'eq.quad.formula.feedback.half-divided':
      'La barre de fraction vaut pour tout le numérateur. Calcule d’abord −b plus ou moins √D, puis divise le tout par {den}.',
    'eq.quad.formula.feedback.denominator-a':
      'Au dénominateur, il y a 2a, donc ici {den}, pas {a}.',
    'eq.quad.formula.feedback.right-side-not-moved': `La formule ne vaut que pour … = 0. Fais d’abord passer {k} à gauche${NBSP}: {eq}. Ensuite, lis c.`,
    'eq.quad.formula.feedback.only-plus': `± veut dire${NBSP}: une fois plus et une fois moins. C’est pourquoi il y a deux solutions, à gauche et à droite du milieu.`,
    'eq.quad.discriminant.prompt.compute': 'Calcule le discriminant de {eq}.',
    'eq.quad.discriminant.prompt.count': `Combien de solutions l’équation {eq} a-t-elle${NNBSP}?`,
    'eq.quad.discriminant.option':
      '{count, select, none {aucune solution} one {exactement une solution} other {deux solutions}}',
    'eq.quad.discriminant.prompt.param-c': `Pour quel nombre {c} l’équation {eq} a-t-elle exactement une solution${NNBSP}?`,
    'eq.quad.discriminant.prompt.param-b': `Pour quel nombre positif {b} l’équation {eq} a-t-elle exactement une solution${NNBSP}?`,
    'eq.quad.discriminant.prompt.range': `Pour quels nombres {c} l’équation {eq} {want, select, two {a-t-elle deux solutions} other {n’a-t-elle aucune solution}}${NNBSP}?`,
    'eq.quad.discriminant.step.count': `{count, select, none {D = {d} est négatif${NBSP}: aucune solution, car aucun carré n’est négatif.} one {D = 0${NBSP}: exactement une solution, la solution double.} other {D = {d} est positif${NBSP}: deux solutions.}}`,
    'eq.quad.discriminant.step.one-means-zero': `Exactement une solution veut dire${NBSP}: le discriminant vaut 0.`,
    'eq.quad.discriminant.step.d-param': `Remplace a, b et c dans D = b² − 4ac${NBSP}: {eq}.`,
    'eq.quad.discriminant.step.solve-param': 'Donc {eq}, et {result}.',
    'eq.quad.discriminant.step.solve-b': 'Donc {eq}. La solution positive est {result}.',
    'eq.quad.discriminant.step.range-d':
      '{want, select, two {Deux solutions veut dire D > 0} other {Aucune solution veut dire D < 0}}, ici avec D = {d}.',
    'eq.quad.discriminant.step.range':
      '{want, select, two {De 4c < {b2}, on tire c < {v}.} other {De 4c > {b2}, on tire c > {v}.}}',
    'eq.quad.discriminant.hint.d':
      'Calcule D = b² − 4ac. Mets les nombres négatifs entre parenthèses.',
    'eq.quad.discriminant.hint.one': `Quand y a-t-il exactement une solution${NNBSP}? Quand le discriminant vaut 0.`,
    'eq.quad.discriminant.hint.param':
      'Écris D = b² − 4ac avec l’inconnue {which} et résous l’équation D = 0 par rapport à {which}.',
    'eq.quad.discriminant.hint.range-solve': `Écris D avec c${NBSP}: D = {d}. Résous ensuite l’inéquation par rapport à c.`,
    'eq.quad.discriminant.hint.range':
      '{want, select, two {Il y a deux solutions quand D > 0.} other {Il n’y a aucune solution quand D < 0.}}',
    'eq.quad.discriminant.feedback.zero-means-none': `D = 0 ne veut pas dire «${NNBSP}aucune solution${NNBSP}». La racine de 0 est 0, et ± 0 donne le même nombre${NBSP}: exactement une solution.`,
    'eq.quad.discriminant.feedback.forgot-4a':
      'Ce n’est pas b² seul qui décide, mais D = b² − 4ac. Écris D = 0 comme équation pour {which} et résous-la.',
    'eq.quad.word.prompt.consecutive': `Le produit de deux nombres naturels consécutifs vaut {product}. Quel est le {ask, select, derived {plus grand} other {plus petit}} des deux nombres${NNBSP}?`,
    'eq.quad.word.prompt.square': `Le carré d’un nombre positif vaut {k} fois ce nombre plus {more}. Quel est ce nombre${NNBSP}?`,
    'eq.quad.word.prompt.rectangle': `Un rectangle est {d} m plus long que large et a une aire de {area} m². Quelle est sa {ask, select, derived {longueur} other {largeur}}${NNBSP}?`,
    'eq.quad.word.prompt.frame': `Autour d’une pelouse rectangulaire de {l} m sur {w} m, on pose un chemin de gravier, partout de même largeur. Le chemin a une aire de {area} m². {ask, select, derived {Quelle est la longueur de la pelouse avec le chemin${NNBSP}?} other {Quelle est la largeur du chemin${NNBSP}?}}`,
    'eq.quad.word.prompt.throw': `On lance une balle verticalement vers le haut depuis une hauteur de {h} m, à {v} m/s. Après t secondes, elle est à environ {eq} mètres de haut. Après combien de secondes touche-t-elle le sol${NNBSP}? Arrondis à deux chiffres après la virgule.`,
    'eq.quad.word.prompt.tickets': `Un concert de l’école${NBSP}: à un prix de x francs, environ {total} − {k}x personnes viennent. L’association veut encaisser {revenue} francs. {ask, select, lower {Quel prix plus bas convient${NNBSP}?} higher {Quel prix plus élevé convient${NNBSP}?} other {Combien de personnes viennent au prix le plus élevé${NNBSP}?}}`,
    'eq.quad.word.step.unknown':
      '{form, select, consecutive {{x} est le plus petit nombre, {x} + 1 le plus grand.} square {{x} est le nombre cherché.} rectangle {{x} est la largeur en m, {x} + {d} la longueur en m.} frame {{x} est la largeur du chemin en m.} throw {{x} est le temps en secondes, au sol la hauteur vaut 0.} other {{x} est le prix en francs.}}',
    'eq.quad.word.step.equation': `L’équation${NBSP}: {eq}.`,
    'eq.quad.word.step.normal': `Forme générale${NBSP}: {eq}.`,
    'eq.quad.word.step.normal-negate': `Forme générale, multipliée par −1${NBSP}: {eq}.`,
    'eq.quad.word.step.drop': `La solution {neg} ne convient pas${NBSP}: {form, select, consecutive {on cherche des nombres naturels.} square {le nombre est positif.} throw {un temps après le lancer n’est pas négatif.} other {une longueur n’est pas négative.}}`,
    'eq.quad.word.step.both':
      'Les deux prix conviennent. {ask, select, lower {On demande le plus bas.} other {On demande le plus élevé.}}',
    'eq.quad.word.step.answer': `Avec {x}${NBSP}: {form, select, consecutive {{ask, select, derived {le plus grand nombre est {v}.} other {le plus petit nombre est {v}.}}} square {le nombre est {v}.} rectangle {{ask, select, derived {le rectangle mesure {v} m de long.} other {le rectangle mesure {v} m de large.}}} frame {{ask, select, derived {pelouse et chemin mesurent ensemble {v} m de long.} other {le chemin mesure {v} m de large.}}} throw {la balle touche le sol après environ {v} s.} other {{ask, select, derived {{v} personnes viennent.} other {le prix est de {v} francs.}}}}`,
    'eq.quad.word.hint.setup': `{form, select, consecutive {Appelle x le plus petit nombre. Comment s’écrit alors le plus grand${NNBSP}?} square {Appelle x le nombre et écris la phrase sous forme d’équation.} rectangle {Appelle x la largeur. Quelle est alors la longueur du rectangle${NNBSP}?} frame {Appelle x la largeur du chemin. Pelouse et chemin forment ensemble un plus grand rectangle.} throw {Au sol, la hauteur vaut 0. Pose la formule égale à 0.} other {Recette = prix fois nombre de personnes. Appelle x le prix.}}`,
    'eq.quad.word.hint.equation': `L’équation sous forme générale${NBSP}: {eq}. Résous-la avec la formule.`,
    'eq.quad.word.feedback.negative-kept':
      '{form, select, consecutive {On cherche des nombres naturels, une solution négative ne convient pas.} square {Le nombre est positif, la solution négative ne convient pas.} throw {Le temps négatif est avant le lancer. Il ne répond pas à la question.} other {Une longueur ne peut pas être négative. Garde la solution positive.}} L’équation a deux solutions, la réponse une seule.',
    'eq.quad.word.feedback.other-quantity': `Tu as donné {x}. Relis la question${NBSP}: on demande {form, select, consecutive {le plus grand nombre} rectangle {la longueur} frame {toute la longueur avec le chemin} other {le nombre de personnes}}.`,
    'eq.quad.formula.lesson.square': `Dispose {term} comme une aire${NBSP}: un carré et deux bandes de 3. Pour avoir le grand carré, il manque le coin 3 · 3 = 9. Ainsi, nous résolvons {eq}.`,
    'eq.quad.formula.lesson.square-solve': `Ajoute 9 des deux côtés${NBSP}: {added}, donc {sq}. Tu connais cela${NBSP}: {a} ou {b}. Donc {s1} ou {s2}.`,
    'eq.quad.formula.lesson.formula':
      'Le même calcul avec des lettres donne la formule de résolution {formula}. Elle vaut pour toute équation sous forme générale. D = b² − 4ac s’appelle le discriminant.',
    'eq.quad.formula.lesson.midpoint':
      'Pour {eq}, les deux solutions sont à la même distance du milieu −b/(2a) = 1. La distance vaut √D/(2a) = 8/2 = 4. Tu obtiens ainsi 1 − 4 = −3 et 1 + 4 = 5.',
    'eq.quad.formula.lesson.cases': `Si D = 0, la distance vaut 0${NBSP}: il n’y a qu’une solution. Si D est négatif, il n’y a ni racine ni distance${NBSP}: aucune solution.`,
    'eq.quad.discriminant.lesson.explain':
      'Sous la racine de la formule de résolution, il y a D = b² − 4ac. Si D est positif, il y a deux solutions. Si D = 0, il y en a exactement une. Si D est négatif, il n’y en a aucune, car aucun carré n’est négatif.',
    'eq.quad.discriminant.lesson.param':
      'Si l’équation contient une lettre, par exemple c, écris D avec c. Pour exactement une solution, résous D = 0 par rapport à c.',
    'eq.quad.word.lesson.explain': `Voici comment faire${NBSP}: nomme l’inconnue avec son unité. Pose l’équation et mets-la sous forme générale. Résous-la avec la formule. Vérifie ensuite chaque solution${NBSP}: une longueur ou un temps n’est jamais négatif. Réponds par une phrase avec l’unité.`,
    'eq.quadratic-formula.summary.h-formula': 'La formule de résolution',
    'eq.quadratic-formula.summary.normal':
      'Mets d’abord l’équation sous forme générale, avec 0 à droite. a ne doit pas valoir 0.',
    'eq.quadratic-formula.summary.formula':
      'La formule de résolution vaut pour toute équation du second degré sous forme générale.',
    'eq.quadratic-formula.summary.steps': `Étapes${NBSP}: forme générale. a, b et c avec leur signe. D = b² − 4ac, nombres négatifs entre parenthèses. Signe de D. Les deux solutions, avec tout le numérateur sur 2a. Vérification.`,
    'eq.quadratic-formula.summary.midpoint':
      'Les solutions sont à la même distance à gauche et à droite du milieu −b/(2a).',
    'eq.quadratic-formula.summary.h-discriminant': `Combien de solutions${NNBSP}?`,
    'eq.quadratic-formula.summary.cases': `Le discriminant D = b² − 4ac décide${NBSP}: D positif deux solutions, D = 0 une, D négatif aucune.`,
    'eq.quadratic-formula.summary.param':
      'Pour exactement une solution, pose D = 0 et résous par rapport au paramètre.',
    'eq.quadratic-formula.summary.h-word': 'Problèmes',
    'eq.quadratic-formula.summary.word': `Nommer l’inconnue avec son unité, poser l’équation, la résoudre. L’équation a souvent deux solutions, la réponse une seule${NBSP}: une longueur ou un temps n’est pas négatif.`,
    'eq.quadratic-formula.summary.word.formula': 'formule de résolution',
    'eq.quadratic-formula.summary.word.formula.meaning':
      'La formule qui donne les solutions de ax² + bx + c = 0.',
    'eq.quadratic-formula.summary.word.discriminant': 'discriminant',
    'eq.quadratic-formula.summary.word.discriminant.meaning':
      'D = b² − 4ac, le nombre sous la racine. Son signe dit combien il y a de solutions.',
    'eq.quadratic-formula.summary.word.normal': 'forme générale',
    'eq.quadratic-formula.summary.word.normal.meaning':
      'L’équation sous la forme ax² + bx + c = 0.',
    'eq.quadratic-formula.summary.word.square': 'compléter le carré',
    'eq.quadratic-formula.summary.word.square.meaning':
      'Ajouter un nombre des deux côtés pour qu’il y ait à gauche le carré d’une parenthèse.',
    'eq.quadratic-formula.summary.word.double': 'solution double',
    'eq.quadratic-formula.summary.word.double.meaning': 'L’unique solution quand D = 0.',
    'eq.quadratic-formula.summary.word.check': 'vérification',
    'eq.quadratic-formula.summary.word.check.meaning':
      'Remplacer la solution dans l’équation de départ et recalculer.',
    'eq.quadratic-formula.use.path.who': 'Horticultrice CFC ou horticulteur CFC, paysagisme',
    'eq.quadratic-formula.use.path.said': `Autour d’une pelouse de 8 m sur 5 m, on pose un chemin de gravier, partout de même largeur. Il y a du gravier pour 30 m². Quelle sera la largeur du chemin${NNBSP}? De (8 + 2x)(5 + 2x) − 40 = 30, on tire {eq}, donc x = 1 m.`,
    'eq.quadratic-formula.use.path.width': 'Largeur du chemin en m',
    'eq.quadratic-formula.use.path.gravel': 'Aire du chemin',
    'eq.quadratic-formula.use.shot-put.who': 'En éducation physique',
    'eq.quadratic-formula.use.shot-put.said': `Un boulet quitte la main à 2 m de haut, à 8 m/s vers le haut. Quand touche-t-il le sol${NNBSP}? De {eq}, la formule donne t ≈ {t} secondes. La solution négative est écartée.`,
    'eq.quadratic-formula.use.shot-put.time': 'Temps en secondes',
    'eq.quadratic-formula.use.shot-put.height': 'Hauteur, environ',
    'eq.quadratic-formula.use.later.who': 'Pour la suite des maths',
    'eq.quadratic-formula.use.later.said': `Tu auras besoin de la formule de résolution encore et encore${NBSP}: pour les zéros des paraboles, pour les inéquations du second degré, pour les points les plus hauts et les plus bas des courbes et pour les équations avec logarithmes qui deviennent du second degré. Aussi en physique pour les mouvements.`,
  },
  'it-CH': {
    'eq.quad.set.letter': 'S',
    'eq.quad.set.read':
      '{size, select, none {S è l’insieme vuoto} one {S contiene solo {a}} other {S contiene {a} e {b}}}',
    'eq.quad.step.set': 'L’insieme delle soluzioni è {set}.',
    'eq.quad.step.named':
      'Si cerca la soluzione {which, select, larger {più grande} other {più piccola}}: {eq}.',
    'eq.quad.step.named-rounded':
      'Si cerca la soluzione {which, select, larger {più grande} other {più piccola}}: {x} ≈ {v}.',
    'eq.quad.formula.spoken':
      'x uguale meno b più o meno radice di b al quadrato meno 4 a c, tutto diviso 2 a',
    'eq.quad.formula.prompt.set':
      'Risolvi l’equazione {eq}. Quale insieme delle soluzioni è giusto?',
    'eq.quad.formula.prompt.named':
      'Risolvi l’equazione {eq}. Indica la soluzione {which, select, larger {più grande} other {più piccola}}.',
    'eq.quad.formula.prompt.exact':
      'Risolvi l’equazione {eq}. Indica la soluzione {which, select, larger {più grande} other {più piccola}} in forma esatta, con la radice.',
    'eq.quad.formula.prompt.rounded':
      'Risolvi l’equazione {eq}. Indica la soluzione {which, select, larger {più grande} other {più piccola}} arrotondata a due cifre dopo la virgola.',
    'eq.quad.formula.step.to-zero': 'Porta tutto in un membro, così che a destra ci sia 0: {eq}.',
    'eq.quad.formula.step.clear': 'Moltiplica per {k}, così non ci sono più frazioni: {eq}.',
    'eq.quad.formula.step.clear-decimal':
      'Moltiplica per {k}, così non ci sono più numeri decimali: {eq}.',
    'eq.quad.formula.step.negate': 'Moltiplica per −1, così a è positivo: {eq}.',
    'eq.quad.formula.step.divide': 'Dividi per {k}, così i numeri diventano più piccoli: {eq}.',
    'eq.quad.formula.step.abc': 'Leggi i coefficienti con il segno: a = {a}, b = {b}, c = {c}.',
    'eq.quad.formula.step.d': 'Il discriminante è D = {value}.',
    'eq.quad.formula.step.insert':
      '{count, select, two {D è positivo, quindi ci sono due soluzioni.} other {D è 0, quindi c’è una soluzione.}} Sostituisci nella formula risolutiva.',
    'eq.quad.formula.step.two': 'Le due soluzioni: {a} e {b}.',
    'eq.quad.formula.step.roots': 'Le due soluzioni: {a} e {b}.',
    'eq.quad.formula.step.rounded': 'Arrotondato: {x} ≈ {a} e {x} ≈ {b}.',
    'eq.quad.formula.hint.abc': 'Scrivi a, b e c con il loro segno: a = {a}, b = {b}, c = {c}.',
    'eq.quad.formula.hint.to-zero':
      'La formula risolutiva vale solo se a destra c’è 0. Porta prima tutto in un membro.',
    'eq.quad.formula.hint.clear':
      'Moltiplica prima tutta l’equazione, così restano solo numeri interi.',
    'eq.quad.formula.hint.common':
      'Tutti i coefficienti hanno un divisore comune. Dividi prima per questo divisore.',
    'eq.quad.formula.hint.negative': 'Moltiplica prima per −1, così a è positivo.',
    'eq.quad.formula.hint.formula': 'Sostituisci nella formula risolutiva: {formula}.',
    'eq.quad.formula.hint.d': 'Con a = {a}, b = {b} e c = {c} il discriminante è D = {d}.',
    'eq.quad.formula.feedback.sign-of-b-kept':
      'Nella formula c’è −b. Qui b = {b}, quindi {mb}. Altrimenti entrambe le soluzioni hanno il segno sbagliato.',
    'eq.quad.formula.feedback.b-squared-negative':
      'Sostituisci b tra parentesi: {sq}. Un quadrato non è mai negativo. Hai calcolato con D = {wrong}.',
    'eq.quad.formula.feedback.minus-4ac-sign':
      'Fai attenzione al segno di c: {prod}. Hai calcolato con D = {wrong}.',
    'eq.quad.formula.feedback.half-divided':
      'La linea di frazione vale per tutto il numeratore. Calcola prima −b più o meno √D, poi dividi tutto per {den}.',
    'eq.quad.formula.feedback.denominator-a': 'Al denominatore c’è 2a, qui quindi {den}, non {a}.',
    'eq.quad.formula.feedback.right-side-not-moved':
      'La formula vale solo per … = 0. Porta prima {k} a sinistra: {eq}. Poi leggi c.',
    'eq.quad.formula.feedback.only-plus':
      '± vuol dire: una volta più e una volta meno. Per questo ci sono due soluzioni, a sinistra e a destra del punto medio.',
    'eq.quad.discriminant.prompt.compute': 'Calcola il discriminante di {eq}.',
    'eq.quad.discriminant.prompt.count': 'Quante soluzioni ha l’equazione {eq}?',
    'eq.quad.discriminant.option':
      '{count, select, none {nessuna soluzione} one {esattamente una soluzione} other {due soluzioni}}',
    'eq.quad.discriminant.prompt.param-c':
      'Per quale numero {c} l’equazione {eq} ha esattamente una soluzione?',
    'eq.quad.discriminant.prompt.param-b':
      'Per quale numero positivo {b} l’equazione {eq} ha esattamente una soluzione?',
    'eq.quad.discriminant.prompt.range':
      'Per quali numeri {c} l’equazione {eq} {want, select, two {ha due soluzioni} other {non ha soluzioni}}?',
    'eq.quad.discriminant.step.count':
      '{count, select, none {D = {d} è negativo: nessuna soluzione, perché nessun quadrato è negativo.} one {D = 0: esattamente una soluzione, la soluzione doppia.} other {D = {d} è positivo: due soluzioni.}}',
    'eq.quad.discriminant.step.one-means-zero':
      'Esattamente una soluzione vuol dire: il discriminante è 0.',
    'eq.quad.discriminant.step.d-param': 'Sostituisci a, b e c in D = b² − 4ac: {eq}.',
    'eq.quad.discriminant.step.solve-param': 'Quindi {eq}, e {result}.',
    'eq.quad.discriminant.step.solve-b': 'Quindi {eq}. La soluzione positiva è {result}.',
    'eq.quad.discriminant.step.range-d':
      '{want, select, two {Due soluzioni vuol dire D > 0} other {Nessuna soluzione vuol dire D < 0}}, qui con D = {d}.',
    'eq.quad.discriminant.step.range':
      '{want, select, two {Da 4c < {b2} segue c < {v}.} other {Da 4c > {b2} segue c > {v}.}}',
    'eq.quad.discriminant.hint.d': 'Calcola D = b² − 4ac. Metti i numeri negativi tra parentesi.',
    'eq.quad.discriminant.hint.one':
      'Quando c’è esattamente una soluzione? Quando il discriminante è 0.',
    'eq.quad.discriminant.hint.param':
      'Scrivi D = b² − 4ac con l’incognita {which} e risolvi l’equazione D = 0 rispetto a {which}.',
    'eq.quad.discriminant.hint.range-solve':
      'Scrivi D con c: D = {d}. Poi risolvi la disequazione rispetto a c.',
    'eq.quad.discriminant.hint.range':
      '{want, select, two {Ci sono due soluzioni quando D > 0.} other {Non ci sono soluzioni quando D < 0.}}',
    'eq.quad.discriminant.feedback.zero-means-none':
      'D = 0 non vuol dire «nessuna soluzione». La radice di 0 è 0, e ± 0 dà lo stesso numero: esattamente una soluzione.',
    'eq.quad.discriminant.feedback.forgot-4a':
      'Non decide b² da solo, ma D = b² − 4ac. Scrivi D = 0 come equazione per {which} e risolvila.',
    'eq.quad.word.prompt.consecutive':
      'Il prodotto di due numeri naturali consecutivi è {product}. Qual è il numero {ask, select, derived {più grande} other {più piccolo}}?',
    'eq.quad.word.prompt.square':
      'Il quadrato di un numero positivo è uguale a {k} volte il numero più {more}. Qual è il numero?',
    'eq.quad.word.prompt.rectangle':
      'Un rettangolo è lungo {d} m in più di quanto è largo e ha un’area di {area} m². Quanto è {ask, select, derived {lungo} other {largo}}?',
    'eq.quad.word.prompt.frame':
      'Attorno a un prato rettangolare di {l} m per {w} m si posa un sentiero di ghiaia, largo ovunque uguale. Il sentiero ha un’area di {area} m². {ask, select, derived {Quanto sono lunghi prato e sentiero insieme?} other {Quanto è largo il sentiero?}}',
    'eq.quad.word.prompt.throw':
      'Una palla viene lanciata verticalmente verso l’alto da {h} m di altezza a {v} m/s. Dopo t secondi è alta circa {eq} metri. Dopo quanti secondi tocca terra? Arrotonda a due cifre dopo la virgola.',
    'eq.quad.word.prompt.tickets':
      'Un concerto della scuola: a un prezzo di x franchi vengono circa {total} − {k}x persone. L’associazione vuole incassare {revenue} franchi. {ask, select, lower {Quale prezzo più basso va bene?} higher {Quale prezzo più alto va bene?} other {Quante persone vengono con il prezzo più alto?}}',
    'eq.quad.word.step.unknown':
      '{form, select, consecutive {{x} è il numero più piccolo, {x} + 1 il più grande.} square {{x} è il numero cercato.} rectangle {{x} è la larghezza in m, {x} + {d} la lunghezza in m.} frame {{x} è la larghezza del sentiero in m.} throw {{x} è il tempo in secondi, a terra l’altezza è 0.} other {{x} è il prezzo in franchi.}}',
    'eq.quad.word.step.equation': 'L’equazione: {eq}.',
    'eq.quad.word.step.normal': 'Forma normale: {eq}.',
    'eq.quad.word.step.normal-negate': 'Forma normale, moltiplicata per −1: {eq}.',
    'eq.quad.word.step.drop':
      'La soluzione {neg} non va bene: {form, select, consecutive {si cercano numeri naturali.} square {il numero è positivo.} throw {un tempo dopo il lancio non è negativo.} other {una lunghezza non è negativa.}}',
    'eq.quad.word.step.both':
      'Entrambi i prezzi vanno bene. {ask, select, lower {Si chiede quello più basso.} other {Si chiede quello più alto.}}',
    'eq.quad.word.step.answer':
      'Con {x}: {form, select, consecutive {{ask, select, derived {il numero più grande è {v}.} other {il numero più piccolo è {v}.}}} square {il numero è {v}.} rectangle {{ask, select, derived {il rettangolo è lungo {v} m.} other {il rettangolo è largo {v} m.}}} frame {{ask, select, derived {prato e sentiero insieme sono lunghi {v} m.} other {il sentiero è largo {v} m.}}} throw {la palla tocca terra dopo circa {v} s.} other {{ask, select, derived {vengono {v} persone.} other {il prezzo è di {v} franchi.}}}}',
    'eq.quad.word.hint.setup':
      '{form, select, consecutive {Chiama x il numero più piccolo. Come si scrive allora il più grande?} square {Chiama x il numero e scrivi la frase come equazione.} rectangle {Chiama x la larghezza. Quanto è lungo allora il rettangolo?} frame {Chiama x la larghezza del sentiero. Prato e sentiero insieme formano un rettangolo più grande.} throw {A terra l’altezza è 0. Poni la formula uguale a 0.} other {Incasso = prezzo per numero di persone. Chiama x il prezzo.}}',
    'eq.quad.word.hint.equation': 'L’equazione in forma normale: {eq}. Risolvila con la formula.',
    'eq.quad.word.feedback.negative-kept':
      '{form, select, consecutive {Si cercano numeri naturali, una soluzione negativa non va bene.} square {Il numero è positivo, la soluzione negativa non va bene.} throw {Il tempo negativo è prima del lancio. Non risponde alla domanda.} other {Una lunghezza non può essere negativa. Tieni la soluzione positiva.}} L’equazione ha due soluzioni, la risposta una sola.',
    'eq.quad.word.feedback.other-quantity':
      'Hai indicato {x}. Rileggi la domanda: si chiede {form, select, consecutive {il numero più grande} rectangle {la lunghezza} frame {tutta la lunghezza con il sentiero} other {il numero di persone}}.',
    'eq.quad.formula.lesson.square':
      'Disponi {term} come area: un quadrato e due strisce di 3. Al quadrato grande manca l’angolo 3 · 3 = 9. Così risolviamo {eq}.',
    'eq.quad.formula.lesson.square-solve':
      'Aggiungi 9 da entrambe le parti: {added}, quindi {sq}. Questo lo conosci: {a} o {b}. Quindi {s1} o {s2}.',
    'eq.quad.formula.lesson.formula':
      'Lo stesso calcolo con le lettere dà la formula risolutiva {formula}. Vale per ogni equazione in forma normale. D = b² − 4ac si chiama discriminante.',
    'eq.quad.formula.lesson.midpoint':
      'Per {eq} le due soluzioni sono alla stessa distanza dal punto medio −b/(2a) = 1. La distanza è √D/(2a) = 8/2 = 4. Così ottieni 1 − 4 = −3 e 1 + 4 = 5.',
    'eq.quad.formula.lesson.cases':
      'Se D = 0, la distanza è 0: c’è una sola soluzione. Se D è negativo, non ci sono né radice né distanza: nessuna soluzione.',
    'eq.quad.discriminant.lesson.explain':
      'Sotto la radice della formula risolutiva c’è D = b² − 4ac. Se D è positivo, ci sono due soluzioni. Se D = 0, ce n’è esattamente una. Se D è negativo, non ce ne sono, perché nessun quadrato è negativo.',
    'eq.quad.discriminant.lesson.param':
      'Se nell’equazione c’è una lettera, per esempio c, scrivi D con c. Per esattamente una soluzione risolvi D = 0 rispetto a c.',
    'eq.quad.word.lesson.explain':
      'Ecco come fare: dai un nome all’incognita, con l’unità. Imposta l’equazione e portala in forma normale. Risolvila con la formula. Poi verifica ogni soluzione: una lunghezza o un tempo non è mai negativo. Rispondi con una frase e l’unità.',
    'eq.quadratic-formula.summary.h-formula': 'La formula risolutiva',
    'eq.quadratic-formula.summary.normal':
      'Porta prima l’equazione in forma normale, con 0 a destra. a non può essere 0.',
    'eq.quadratic-formula.summary.formula':
      'La formula risolutiva vale per ogni equazione di secondo grado in forma normale.',
    'eq.quadratic-formula.summary.steps':
      'Passi: forma normale. a, b e c con il segno. D = b² − 4ac, numeri negativi tra parentesi. Segno di D. Entrambe le soluzioni, con tutto il numeratore su 2a. Verifica.',
    'eq.quadratic-formula.summary.midpoint':
      'Le soluzioni sono alla stessa distanza a sinistra e a destra del punto medio −b/(2a).',
    'eq.quadratic-formula.summary.h-discriminant': 'Quante soluzioni?',
    'eq.quadratic-formula.summary.cases':
      'Il discriminante D = b² − 4ac decide: D positivo due soluzioni, D = 0 una, D negativo nessuna.',
    'eq.quadratic-formula.summary.param':
      'Per esattamente una soluzione poni D = 0 e risolvi rispetto al parametro.',
    'eq.quadratic-formula.summary.h-word': 'Problemi',
    'eq.quadratic-formula.summary.word':
      'Dare un nome all’incognita con l’unità, impostare l’equazione, risolverla. L’equazione ha spesso due soluzioni, la risposta una sola: una lunghezza o un tempo non è negativo.',
    'eq.quadratic-formula.summary.word.formula': 'formula risolutiva',
    'eq.quadratic-formula.summary.word.formula.meaning':
      'La formula per le soluzioni di ax² + bx + c = 0.',
    'eq.quadratic-formula.summary.word.discriminant': 'discriminante',
    'eq.quadratic-formula.summary.word.discriminant.meaning':
      'D = b² − 4ac, il numero sotto la radice. Il suo segno dice quante soluzioni ci sono.',
    'eq.quadratic-formula.summary.word.normal': 'forma normale',
    'eq.quadratic-formula.summary.word.normal.meaning': 'L’equazione nella forma ax² + bx + c = 0.',
    'eq.quadratic-formula.summary.word.square': 'completamento del quadrato',
    'eq.quadratic-formula.summary.word.square.meaning':
      'Aggiungere un numero da entrambe le parti, così che a sinistra ci sia il quadrato di una parentesi.',
    'eq.quadratic-formula.summary.word.double': 'soluzione doppia',
    'eq.quadratic-formula.summary.word.double.meaning': 'L’unica soluzione quando D = 0.',
    'eq.quadratic-formula.summary.word.check': 'verifica',
    'eq.quadratic-formula.summary.word.check.meaning':
      'Sostituire la soluzione nell’equazione di partenza e ricalcolare.',
    'eq.quadratic-formula.use.path.who': 'Giardiniera AFC o giardiniere AFC, paesaggismo',
    'eq.quadratic-formula.use.path.said':
      'Attorno a un prato di 8 m per 5 m si posa un sentiero di ghiaia, largo ovunque uguale. C’è ghiaia per 30 m². Quanto sarà largo il sentiero? Da (8 + 2x)(5 + 2x) − 40 = 30 segue {eq}, quindi x = 1 m.',
    'eq.quadratic-formula.use.path.width': 'Larghezza del sentiero in m',
    'eq.quadratic-formula.use.path.gravel': 'Area del sentiero',
    'eq.quadratic-formula.use.shot-put.who': 'A educazione fisica',
    'eq.quadratic-formula.use.shot-put.said':
      'Il peso lascia la mano a 2 m di altezza, a 8 m/s verso l’alto. Quando tocca terra? Da {eq} con la formula segue t ≈ {t} secondi. La soluzione negativa si scarta.',
    'eq.quadratic-formula.use.shot-put.time': 'Tempo in secondi',
    'eq.quadratic-formula.use.shot-put.height': 'Altezza, circa',
    'eq.quadratic-formula.use.later.who': 'Avanti in matematica',
    'eq.quadratic-formula.use.later.said':
      'La formula risolutiva ti serve sempre di nuovo: per gli zeri delle parabole, per le disequazioni di secondo grado, per i punti più alti e più bassi delle curve e per le equazioni con logaritmi che diventano di secondo grado. Anche in fisica per i moti.',
  },
  en: {
    'eq.quad.set.letter': 'S',
    'eq.quad.set.read':
      '{size, select, none {S is the empty set} one {S contains only {a}} other {S contains {a} and {b}}}',
    'eq.quad.step.set': 'The solution set is {set}.',
    'eq.quad.step.named':
      'The {which, select, larger {larger} other {smaller}} solution is asked for: {eq}.',
    'eq.quad.step.named-rounded':
      'The {which, select, larger {larger} other {smaller}} solution is asked for: {x} ≈ {v}.',
    'eq.quad.formula.spoken':
      'x equals minus b plus or minus the root of b squared minus 4 a c, all over 2 a',
    'eq.quad.formula.prompt.set': 'Solve the equation {eq}. Which solution set is right?',
    'eq.quad.formula.prompt.named':
      'Solve the equation {eq}. Give the {which, select, larger {larger} other {smaller}} solution.',
    'eq.quad.formula.prompt.exact':
      'Solve the equation {eq}. Give the {which, select, larger {larger} other {smaller}} solution exactly, with a root.',
    'eq.quad.formula.prompt.rounded':
      'Solve the equation {eq}. Give the {which, select, larger {larger} other {smaller}} solution rounded to two decimal places.',
    'eq.quad.formula.step.to-zero': 'Bring everything to one side so that 0 is on the right: {eq}.',
    'eq.quad.formula.step.clear': 'Multiply by {k} to get rid of the fractions: {eq}.',
    'eq.quad.formula.step.clear-decimal': 'Multiply by {k} to get rid of the decimals: {eq}.',
    'eq.quad.formula.step.negate': 'Multiply by −1 so that a is positive: {eq}.',
    'eq.quad.formula.step.divide': 'Divide by {k}, which makes the numbers smaller: {eq}.',
    'eq.quad.formula.step.abc':
      'Read off the coefficients with their signs: a = {a}, b = {b}, c = {c}.',
    'eq.quad.formula.step.d': 'The discriminant is D = {value}.',
    'eq.quad.formula.step.insert':
      '{count, select, two {D is positive, so there are two solutions.} other {D is 0, so there is one solution.}} Put the numbers into the formula.',
    'eq.quad.formula.step.two': 'The two solutions: {a} and {b}.',
    'eq.quad.formula.step.roots': 'The two solutions: {a} and {b}.',
    'eq.quad.formula.step.rounded': 'Rounded: {x} ≈ {a} and {x} ≈ {b}.',
    'eq.quad.formula.hint.abc':
      'Write down a, b and c with their signs: a = {a}, b = {b}, c = {c}.',
    'eq.quad.formula.hint.to-zero':
      'The formula only works when 0 is on the right. First bring everything to one side.',
    'eq.quad.formula.hint.clear':
      'First multiply the whole equation so that only whole numbers are left.',
    'eq.quad.formula.hint.common': 'All the coefficients have a common factor. Divide by it first.',
    'eq.quad.formula.hint.negative': 'First multiply by −1, then a is positive.',
    'eq.quad.formula.hint.formula': 'Put the numbers into the formula: {formula}.',
    'eq.quad.formula.hint.d': 'With a = {a}, b = {b} and c = {c} the discriminant is D = {d}.',
    'eq.quad.formula.feedback.sign-of-b-kept':
      'The formula starts with −b. Here b = {b}, so {mb}. Otherwise both solutions get the wrong sign.',
    'eq.quad.formula.feedback.b-squared-negative':
      'Put b in brackets: {sq}. A square is never negative. You worked with D = {wrong}.',
    'eq.quad.formula.feedback.minus-4ac-sign':
      'Watch the sign of c: {prod}. You worked with D = {wrong}.',
    'eq.quad.formula.feedback.half-divided':
      'The fraction bar covers the whole numerator. First work out −b plus or minus √D, then divide all of it by {den}.',
    'eq.quad.formula.feedback.denominator-a': 'The denominator is 2a, here {den}, not {a}.',
    'eq.quad.formula.feedback.right-side-not-moved':
      'The formula only works for … = 0. First bring {k} to the left: {eq}. Then read off c.',
    'eq.quad.formula.feedback.only-plus':
      '± means once plus and once minus. That gives two solutions, one on each side of the midpoint.',
    'eq.quad.discriminant.prompt.compute': 'Work out the discriminant of {eq}.',
    'eq.quad.discriminant.prompt.count': 'How many solutions does the equation {eq} have?',
    'eq.quad.discriminant.option':
      '{count, select, none {no solution} one {exactly one solution} other {two solutions}}',
    'eq.quad.discriminant.prompt.param-c':
      'For which number {c} does the equation {eq} have exactly one solution?',
    'eq.quad.discriminant.prompt.param-b':
      'For which positive number {b} does the equation {eq} have exactly one solution?',
    'eq.quad.discriminant.prompt.range':
      'For which numbers {c} does the equation {eq} have {want, select, two {two solutions} other {no solution}}?',
    'eq.quad.discriminant.step.count':
      '{count, select, none {D = {d} is negative: no solution, because no square is negative.} one {D = 0: exactly one solution, the double solution.} other {D = {d} is positive: two solutions.}}',
    'eq.quad.discriminant.step.one-means-zero':
      'Exactly one solution means: the discriminant is 0.',
    'eq.quad.discriminant.step.d-param': 'Put a, b and c into D = b² − 4ac: {eq}.',
    'eq.quad.discriminant.step.solve-param': 'So {eq}, and {result}.',
    'eq.quad.discriminant.step.solve-b': 'So {eq}. The positive solution is {result}.',
    'eq.quad.discriminant.step.range-d':
      '{want, select, two {Two solutions means D > 0} other {No solution means D < 0}}, here with D = {d}.',
    'eq.quad.discriminant.step.range':
      '{want, select, two {From 4c < {b2} it follows that c < {v}.} other {From 4c > {b2} it follows that c > {v}.}}',
    'eq.quad.discriminant.hint.d': 'Work out D = b² − 4ac. Put negative numbers in brackets.',
    'eq.quad.discriminant.hint.one':
      'When is there exactly one solution? When the discriminant is 0.',
    'eq.quad.discriminant.hint.param':
      'Write D = b² − 4ac with the unknown {which} and solve the equation D = 0 for {which}.',
    'eq.quad.discriminant.hint.range-solve':
      'Write D with c: D = {d}. Then solve the inequality for c.',
    'eq.quad.discriminant.hint.range':
      '{want, select, two {There are two solutions when D > 0.} other {There is no solution when D < 0.}}',
    'eq.quad.discriminant.feedback.zero-means-none':
      'D = 0 does not mean “no solution”. The root of 0 is 0, and ± 0 gives the same number: exactly one solution.',
    'eq.quad.discriminant.feedback.forgot-4a':
      'It is not b² alone that decides but D = b² − 4ac. Write D = 0 as an equation for {which} and solve it.',
    'eq.quad.word.prompt.consecutive':
      'The product of two consecutive natural numbers is {product}. What is the {ask, select, derived {larger} other {smaller}} number?',
    'eq.quad.word.prompt.square':
      'The square of a positive number is {more} more than {k} times the number. What is the number?',
    'eq.quad.word.prompt.rectangle':
      'A rectangle is {d} m longer than it is wide and has an area of {area} m². How {ask, select, derived {long} other {wide}} is it?',
    'eq.quad.word.prompt.frame':
      'A gravel path of the same width all round is laid around a rectangular lawn of {l} m by {w} m. The path has an area of {area} m². {ask, select, derived {How long are the lawn and the path together?} other {How wide is the path?}}',
    'eq.quad.word.prompt.throw':
      'A ball is thrown straight up from a height of {h} m at {v} m/s. After t seconds it is about {eq} metres high. After how many seconds does it land on the ground? Round to two decimal places.',
    'eq.quad.word.prompt.tickets':
      'A school concert: at a price of x francs about {total} − {k}x people come. The club wants to take in {revenue} francs. {ask, select, lower {Which lower price works?} higher {Which higher price works?} other {How many people come at the higher price?}}',
    'eq.quad.word.step.unknown':
      '{form, select, consecutive {{x} is the smaller number, {x} + 1 the larger one.} square {{x} is the number we want.} rectangle {{x} is the width in m, {x} + {d} the length in m.} frame {{x} is the width of the path in m.} throw {{x} is the time in seconds; on the ground the height is 0.} other {{x} is the price in francs.}}',
    'eq.quad.word.step.equation': 'The equation: {eq}.',
    'eq.quad.word.step.normal': 'Normal form: {eq}.',
    'eq.quad.word.step.normal-negate': 'Normal form, multiplied by −1: {eq}.',
    'eq.quad.word.step.drop':
      'The solution {neg} does not fit: {form, select, consecutive {we want natural numbers.} square {the number is positive.} throw {a time after the throw is not negative.} other {a length is not negative.}}',
    'eq.quad.word.step.both':
      'Both prices work. {ask, select, lower {The lower one is asked for.} other {The higher one is asked for.}}',
    'eq.quad.word.step.answer':
      'With {x}: {form, select, consecutive {{ask, select, derived {the larger number is {v}.} other {the smaller number is {v}.}}} square {the number is {v}.} rectangle {{ask, select, derived {the rectangle is {v} m long.} other {the rectangle is {v} m wide.}}} frame {{ask, select, derived {lawn and path are {v} m long together.} other {the path is {v} m wide.}}} throw {the ball lands after about {v} s.} other {{ask, select, derived {{v} people come.} other {the price is {v} francs.}}}}',
    'eq.quad.word.hint.setup':
      '{form, select, consecutive {Call the smaller number x. What is the larger one then?} square {Call the number x and write the sentence as an equation.} rectangle {Call the width x. How long is the rectangle then?} frame {Call the width of the path x. Lawn and path together make a bigger rectangle.} throw {On the ground the height is 0. Set the formula equal to 0.} other {Revenue = price times number of people. Call the price x.}}',
    'eq.quad.word.hint.equation': 'The equation in normal form: {eq}. Solve it with the formula.',
    'eq.quad.word.feedback.negative-kept':
      '{form, select, consecutive {We want natural numbers, so a negative solution does not fit.} square {The number is positive, so the negative solution does not fit.} throw {The negative time is before the throw. It does not answer the question.} other {A length cannot be negative. Keep the positive solution.}} The equation has two solutions, the answer only one.',
    'eq.quad.word.feedback.other-quantity':
      'You gave {x}. Read the question again: it asks for {form, select, consecutive {the larger number} rectangle {the length} frame {the whole length with the path} other {the number of people}}.',
    'eq.quad.formula.lesson.square':
      'Lay out {term} as an area: a square and two strips of 3. The corner 3 · 3 = 9 is missing from the big square. This helps us solve {eq}.',
    'eq.quad.formula.lesson.square-solve':
      'Add 9 on both sides: {added}, so {sq}. You know this one: {a} or {b}. So {s1} or {s2}.',
    'eq.quad.formula.lesson.formula':
      'The same steps with letters give the quadratic formula {formula}. It works for every equation in normal form. D = b² − 4ac is called the discriminant.',
    'eq.quad.formula.lesson.midpoint':
      'For {eq} the two solutions are the same distance from the midpoint −b/(2a) = 1. The distance is √D/(2a) = 8/2 = 4. That gives 1 − 4 = −3 and 1 + 4 = 5.',
    'eq.quad.formula.lesson.cases':
      'If D = 0, the distance is 0: there is only one solution. If D is negative, there is no root and no distance: no solution.',
    'eq.quad.discriminant.lesson.explain':
      'Under the root of the formula is D = b² − 4ac. If D is positive, there are two solutions. If D = 0, there is exactly one. If D is negative, there is none, because no square is negative.',
    'eq.quad.discriminant.lesson.param':
      'If the equation has a letter in it, for example c, write D with c. For exactly one solution, solve D = 0 for c.',
    'eq.quad.word.lesson.explain':
      'Here is how: name the unknown with its unit. Set up the equation and bring it to normal form. Solve it with the formula. Then check each solution: a length or a time is never negative. Answer in a sentence with the unit.',
    'eq.quadratic-formula.summary.h-formula': 'The quadratic formula',
    'eq.quadratic-formula.summary.normal':
      'First bring the equation to normal form, with 0 on the right. a must not be 0.',
    'eq.quadratic-formula.summary.formula':
      'The formula works for every quadratic equation in normal form.',
    'eq.quadratic-formula.summary.steps':
      'Steps: normal form. a, b and c with their signs. D = b² − 4ac, negative numbers in brackets. Sign of D. Both solutions, with the whole numerator over 2a. Check.',
    'eq.quadratic-formula.summary.midpoint':
      'The solutions lie the same distance left and right of the midpoint −b/(2a).',
    'eq.quadratic-formula.summary.h-discriminant': 'How many solutions?',
    'eq.quadratic-formula.summary.cases':
      'The discriminant D = b² − 4ac decides: D positive two solutions, D = 0 one, D negative none.',
    'eq.quadratic-formula.summary.param':
      'For exactly one solution, set D = 0 and solve for the parameter.',
    'eq.quadratic-formula.summary.h-word': 'Word problems',
    'eq.quadratic-formula.summary.word':
      'Name the unknown with its unit, set up the equation, solve it. The equation often has two solutions, the answer only one: a length or a time is not negative.',
    'eq.quadratic-formula.summary.word.formula': 'quadratic formula',
    'eq.quadratic-formula.summary.word.formula.meaning':
      'The formula for the solutions of ax² + bx + c = 0.',
    'eq.quadratic-formula.summary.word.discriminant': 'discriminant',
    'eq.quadratic-formula.summary.word.discriminant.meaning':
      'D = b² − 4ac, the number under the root. Its sign tells how many solutions there are.',
    'eq.quadratic-formula.summary.word.normal': 'normal form',
    'eq.quadratic-formula.summary.word.normal.meaning': 'The equation written as ax² + bx + c = 0.',
    'eq.quadratic-formula.summary.word.square': 'completing the square',
    'eq.quadratic-formula.summary.word.square.meaning':
      'Adding a number on both sides so that the left side is the square of a bracket.',
    'eq.quadratic-formula.summary.word.double': 'double solution',
    'eq.quadratic-formula.summary.word.double.meaning': 'The single solution when D = 0.',
    'eq.quadratic-formula.summary.word.check': 'check',
    'eq.quadratic-formula.summary.word.check.meaning':
      'Put the solution into the original equation and work it out.',
    'eq.quadratic-formula.use.path.who': 'A gardener, landscaping',
    'eq.quadratic-formula.use.path.said':
      'A gravel path of the same width all round goes around a lawn of 8 m by 5 m. There is gravel for 30 m². How wide will the path be? From (8 + 2x)(5 + 2x) − 40 = 30 we get {eq}, so x = 1 m.',
    'eq.quadratic-formula.use.path.width': 'Width of the path in m',
    'eq.quadratic-formula.use.path.gravel': 'Area of the path',
    'eq.quadratic-formula.use.shot-put.who': 'In PE lessons',
    'eq.quadratic-formula.use.shot-put.said':
      'A shot leaves the hand at a height of 2 m, moving up at 8 m/s. When does it land? From {eq} the formula gives t ≈ {t} seconds. The negative solution is dropped.',
    'eq.quadratic-formula.use.shot-put.time': 'Time in seconds',
    'eq.quadratic-formula.use.shot-put.height': 'Height, about',
    'eq.quadratic-formula.use.later.who': 'Further in mathematics',
    'eq.quadratic-formula.use.later.said':
      'You will need the formula again and again: for the zeros of parabolas, for quadratic inequalities, for the highest and lowest points of curves and for logarithmic equations that turn quadratic. Also in physics for motion.',
  },
  rm: {
    'eq.quad.set.letter': 'L',
    'eq.quad.set.read':
      '{size, select, none {L è la quantitad vida} one {L cuntegna mo {a}} other {L cuntegna {a} e {b}}}',
    'eq.quad.step.set': 'La quantitad da soluziuns è {set}.',
    'eq.quad.step.named':
      'Tschertgada è la soluziun {which, select, larger {pli gronda} other {pli pitschna}}: {eq}.',
    'eq.quad.step.named-rounded':
      'Tschertgada è la soluziun {which, select, larger {pli gronda} other {pli pitschna}}: {x} ≈ {v}.',
    'eq.quad.formula.spoken':
      'x è minus b plus u minus la ragisch da b quadrat minus 4 a c, tut dividì tras 2 a',
    'eq.quad.formula.prompt.set': 'Schlia l’equaziun {eq}. Tge quantitad da soluziuns è correcta?',
    'eq.quad.formula.prompt.named':
      'Schlia l’equaziun {eq}. Inditgescha la soluziun {which, select, larger {pli gronda} other {pli pitschna}}.',
    'eq.quad.formula.prompt.exact':
      'Schlia l’equaziun {eq}. Inditgescha la soluziun {which, select, larger {pli gronda} other {pli pitschna}} exactamain, cun ragisch.',
    'eq.quad.formula.prompt.rounded':
      'Schlia l’equaziun {eq}. Inditgescha la soluziun {which, select, larger {pli gronda} other {pli pitschna}} arrundada sin duas cifras decimalas.',
    'eq.quad.formula.step.to-zero': 'Metta tut sin ina vart, uschia che a dretga stat 0: {eq}.',
    'eq.quad.formula.step.clear':
      'Multiplitgescha cun {k}, uschia che i na stattan naginas fracziuns pli: {eq}.',
    'eq.quad.formula.step.clear-decimal':
      'Multiplitgescha cun {k}, uschia che i na stattan nagins dumbers decimals pli: {eq}.',
    'eq.quad.formula.step.negate': 'Multiplitgescha cun −1, uschia ch’a è positiv: {eq}.',
    'eq.quad.formula.step.divide': 'Divida tras {k}, quai fa ils dumbers pli pitschens: {eq}.',
    'eq.quad.formula.step.abc': 'Legia ils coefficients cun lur segn: a = {a}, b = {b}, c = {c}.',
    'eq.quad.formula.step.d': 'La discriminanta è D = {value}.',
    'eq.quad.formula.step.insert':
      '{count, select, two {D è positiv, pia datti duas soluziuns.} other {D è 0, pia datti ina soluziun.}} Remplazza en la formla da soluziun.',
    'eq.quad.formula.step.two': 'Las duas soluziuns: {a} e {b}.',
    'eq.quad.formula.step.roots': 'Las duas soluziuns: {a} e {b}.',
    'eq.quad.formula.step.rounded': 'Arrundà: {x} ≈ {a} e {x} ≈ {b}.',
    'eq.quad.formula.hint.abc': 'Scriva a, b e c cun lur segn: a = {a}, b = {b}, c = {c}.',
    'eq.quad.formula.hint.to-zero':
      'La formla da soluziun vala mo, sche a dretga stat 0. Metta l’emprim tut sin ina vart.',
    'eq.quad.formula.hint.clear':
      'Multiplitgescha l’emprim l’entira equaziun, uschia che i stattan mo dumbers entirs.',
    'eq.quad.formula.hint.common':
      'Tut ils coefficients han in divisur cuminaivel. Divida l’emprim tras quel.',
    'eq.quad.formula.hint.negative': 'Multiplitgescha l’emprim cun −1, lura è a positiv.',
    'eq.quad.formula.hint.formula': 'Remplazza en la formla da soluziun: {formula}.',
    'eq.quad.formula.hint.d': 'Cun a = {a}, b = {b} e c = {c} è la discriminanta D = {d}.',
    'eq.quad.formula.feedback.sign-of-b-kept':
      'En la formla stat −b. Qua è b = {b}, pia {mb}. Uschiglio han omaduas soluziuns il fauss segn.',
    'eq.quad.formula.feedback.b-squared-negative':
      'Remplazza b cun parantesa: {sq}. In quadrat n’è mai negativ. Ti has quintà cun D = {wrong}.',
    'eq.quad.formula.feedback.minus-4ac-sign':
      'Fa attenziun al segn da c: {prod}. Ti has quintà cun D = {wrong}.',
    'eq.quad.formula.feedback.half-divided':
      'La lingia da fracziun vala per l’entir dumbrader. Quinta l’emprim −b plus u minus √D, lura divida tut tras {den}.',
    'eq.quad.formula.feedback.denominator-a': 'En il numnader stat 2a, qua pia {den}, betg {a}.',
    'eq.quad.formula.feedback.right-side-not-moved':
      'La formla vala mo per … = 0. Metta l’emprim {k} sin la vart sanestra: {eq}. Lura legias ti c.',
    'eq.quad.formula.feedback.only-plus':
      '± munta: ina giada plus ed ina giada minus. Perquai datti duas soluziuns, a sanestra ed a dretga dal mez.',
    'eq.quad.discriminant.prompt.compute': 'Quinta la discriminanta da {eq}.',
    'eq.quad.discriminant.prompt.count': 'Quantas soluziuns ha l’equaziun {eq}?',
    'eq.quad.discriminant.option':
      '{count, select, none {nagina soluziun} one {exactamain ina soluziun} other {duas soluziuns}}',
    'eq.quad.discriminant.prompt.param-c':
      'Per tge dumber {c} ha l’equaziun {eq} exactamain ina soluziun?',
    'eq.quad.discriminant.prompt.param-b':
      'Per tge dumber positiv {b} ha l’equaziun {eq} exactamain ina soluziun?',
    'eq.quad.discriminant.prompt.range':
      'Per tge dumbers {c} ha l’equaziun {eq} {want, select, two {duas soluziuns} other {nagina soluziun}}?',
    'eq.quad.discriminant.step.count':
      '{count, select, none {D = {d} è negativ: nagina soluziun, perquai ch’in quadrat n’è mai negativ.} one {D = 0: exactamain ina soluziun, la soluziun dubla.} other {D = {d} è positiv: duas soluziuns.}}',
    'eq.quad.discriminant.step.one-means-zero':
      'Exactamain ina soluziun munta: La discriminanta è 0.',
    'eq.quad.discriminant.step.d-param': 'Remplazza a, b e c en D = b² − 4ac: {eq}.',
    'eq.quad.discriminant.step.solve-param': 'Pia {eq}, e {result}.',
    'eq.quad.discriminant.step.solve-b': 'Pia {eq}. La soluziun positiva è {result}.',
    'eq.quad.discriminant.step.range-d':
      '{want, select, two {Duas soluziuns munta D > 0} other {Nagina soluziun munta D < 0}}, qua cun D = {d}.',
    'eq.quad.discriminant.step.range':
      '{want, select, two {Ord 4c < {b2} resulta c < {v}.} other {Ord 4c > {b2} resulta c > {v}.}}',
    'eq.quad.discriminant.hint.d': 'Quinta D = b² − 4ac. Metta dumbers negativs en parantesas.',
    'eq.quad.discriminant.hint.one':
      'Cura datti exactamain ina soluziun? Sche la discriminanta è 0.',
    'eq.quad.discriminant.hint.param':
      'Scriva D = b² − 4ac cun l’incognita {which} e schlia l’equaziun D = 0 tenor {which}.',
    'eq.quad.discriminant.hint.range-solve':
      'Scriva D cun c: D = {d}. Schlia lura l’inequaziun tenor c.',
    'eq.quad.discriminant.hint.range':
      '{want, select, two {I dat duas soluziuns, sche D > 0.} other {I na dat nagina soluziun, sche D < 0.}}',
    'eq.quad.discriminant.feedback.zero-means-none':
      'D = 0 na munta betg «nagina soluziun». La ragisch da 0 è 0, e ± 0 dat il medem dumber: exactamain ina soluziun.',
    'eq.quad.discriminant.feedback.forgot-4a':
      'Betg b² persul decida, mabain D = b² − 4ac. Scriva D = 0 sco equaziun per {which} e schlia ella.',
    'eq.quad.word.prompt.consecutive':
      'Il product da dus dumbers natirals consecutivs è {product}. Co sa numna il dumber {ask, select, derived {pli grond} other {pli pitschen}}?',
    'eq.quad.word.prompt.square':
      'Il quadrat d’in dumber positiv è {more} pli grond che {k} giadas il dumber. Co sa numna il dumber?',
    'eq.quad.word.prompt.rectangle':
      'In rectangul è {d} m pli lung che lad ed ha ina surfatscha da {area} m². Quant {ask, select, derived {lung} other {lad}} è el?',
    'eq.quad.word.prompt.frame':
      'Enturn in tschispet rectangular da {l} m sin {w} m vegn fatga ina senda da gera, dapertut tuttina lada. La senda ha ina surfatscha da {area} m². {ask, select, derived {Quant lungs èn tschispet e senda ensemen?} other {Quant lada è la senda?}}',
    'eq.quad.word.prompt.throw':
      'Ina balla vegn bittada vertical ensi d’in’autezza da {h} m cun {v} m/s. Suenter t secundas è ella var {eq} meters ota. Suenter quantas secundas croda ella per terra? Arrunda sin duas cifras decimalas.',
    'eq.quad.word.prompt.tickets':
      'In concert da scola: Cun in pretsch da x francs vegnan var {total} − {k}x persunas. L’uniun vul incassar {revenue} francs. {ask, select, lower {Tge pretsch pli bass va?} higher {Tge pretsch pli aut va?} other {Quantas persunas vegnan cun il pretsch pli aut?}}',
    'eq.quad.word.step.unknown':
      '{form, select, consecutive {{x} è il dumber pli pitschen, {x} + 1 il pli grond.} square {{x} è il dumber tschertgà.} rectangle {{x} è la ladezza en m, {x} + {d} la lunghezza en m.} frame {{x} è la ladezza da la senda en m.} throw {{x} è il temp en secundas, per terra è l’autezza 0.} other {{x} è il pretsch en francs.}}',
    'eq.quad.word.step.equation': 'L’equaziun: {eq}.',
    'eq.quad.word.step.normal': 'Furma normala: {eq}.',
    'eq.quad.word.step.normal-negate': 'Furma normala, multiplitgada cun −1: {eq}.',
    'eq.quad.word.step.drop':
      'La soluziun {neg} na va betg: {form, select, consecutive {Tschertgads èn dumbers natirals.} square {Il dumber è positiv.} throw {In temp suenter il bittar n’è betg negativ.} other {Ina lunghezza n’è betg negativa.}}',
    'eq.quad.word.step.both':
      'Omadus pretschs van. {ask, select, lower {Dumandà è il pli bass.} other {Dumandà è il pli aut.}}',
    'eq.quad.word.step.answer':
      'Cun {x}: {form, select, consecutive {{ask, select, derived {Il dumber pli grond è {v}.} other {Il dumber pli pitschen è {v}.}}} square {Il dumber è {v}.} rectangle {{ask, select, derived {Il rectangul è {v} m lung.} other {Il rectangul è {v} m lad.}}} frame {{ask, select, derived {Tschispet e senda èn ensemen {v} m lungs.} other {La senda è {v} m lada.}}} throw {La balla croda per terra suenter var {v} s.} other {{ask, select, derived {I vegnan {v} persunas.} other {Il pretsch è {v} francs.}}}}',
    'eq.quad.word.hint.setup':
      '{form, select, consecutive {Numna il dumber pli pitschen x. Co sa numna lura il pli grond?} square {Numna il dumber x e scriva la frasa sco equaziun.} rectangle {Numna la ladezza x. Quant lung è lura il rectangul?} frame {Numna la ladezza da la senda x. Tschispet e senda ensemen èn in rectangul pli grond.} throw {Per terra è l’autezza 0. Metta la formla egual 0.} other {Entradas = pretsch giada dumber da persunas. Numna il pretsch x.}}',
    'eq.quad.word.hint.equation': 'L’equaziun en furma normala: {eq}. Schlia ella cun la formla.',
    'eq.quad.word.feedback.negative-kept':
      '{form, select, consecutive {Tschertgads èn dumbers natirals, ina soluziun negativa na va betg.} square {Il dumber è positiv, la soluziun negativa na va betg.} throw {Il temp negativ è avant il bittar. El na respunda betg a la dumonda.} other {Ina lunghezza na po betg esser negativa. Tegna la soluziun positiva.}} L’equaziun ha duas soluziuns, la resposta mo ina.',
    'eq.quad.word.feedback.other-quantity':
      'Ti has inditgà {x}. Legia anc ina giada la dumonda: Dumandà è {form, select, consecutive {il dumber pli grond} rectangle {la lunghezza} frame {l’entira lunghezza cun la senda} other {il dumber da persunas}}.',
    'eq.quad.formula.lesson.square':
      'Metta {term} sco surfatscha: in quadrat e duas strivlas da 3. Al grond quadrat manca il chantun 3 · 3 = 9. Cun quai schliain nus {eq}.',
    'eq.quad.formula.lesson.square-solve':
      'Agiunta 9 sin omaduas varts: {added}, pia {sq}. Quai enconuschas ti: {a} u {b}. Pia {s1} u {s2}.',
    'eq.quad.formula.lesson.formula':
      'Il medem quint cun bustabs dat la formla da soluziun {formula}. Ella vala per mintga equaziun en la furma normala. D = b² − 4ac sa numna discriminanta.',
    'eq.quad.formula.lesson.midpoint':
      'Tar {eq} èn las duas soluziuns tuttina lunsch davent dal mez −b/(2a) = 1. La distanza è √D/(2a) = 8/2 = 4. Uschia survegns ti 1 − 4 = −3 ed 1 + 4 = 5.',
    'eq.quad.formula.lesson.cases':
      'È D = 0, è la distanza 0: I dat mo ina soluziun. È D negativ, na datti nagina ragisch e nagina distanza: nagina soluziun.',
    'eq.quad.discriminant.lesson.explain':
      'Sut la ragisch da la formla da soluziun stat D = b² − 4ac. È D positiv, datti duas soluziuns. È D = 0, datti exactamain ina. È D negativ, na datti nagina, perquai ch’in quadrat n’è mai negativ.',
    'eq.quad.discriminant.lesson.param':
      'Stat en l’equaziun in bustab, per exempel c, scriva D cun c. Per exactamain ina soluziun schlias ti D = 0 tenor c.',
    'eq.quad.word.lesson.explain':
      'Uschia procedas ti: Numna l’incognita cun unitad. Scriva l’equaziun e la metta en la furma normala. Schlia ella cun la formla. Controllescha lura mintga soluziun: Ina lunghezza u in temp n’è mai negativ. Respunda cun ina frasa e l’unitad.',
    'eq.quadratic-formula.summary.h-formula': 'La formla da soluziun',
    'eq.quadratic-formula.summary.normal':
      'Metta l’emprim l’equaziun en la furma normala, cun 0 a dretga. a na dastga betg esser 0.',
    'eq.quadratic-formula.summary.formula':
      'La formla da soluziun vala per mintga equaziun quadratica en la furma normala.',
    'eq.quadratic-formula.summary.steps':
      'Pass: furma normala. a, b e c cun segn. D = b² − 4ac, dumbers negativs en parantesas. Segn da D. Omaduas soluziuns, cun l’entir dumbrader sur 2a. Prova.',
    'eq.quadratic-formula.summary.midpoint':
      'Las soluziuns èn tuttina lunsch a sanestra ed a dretga dal mez −b/(2a).',
    'eq.quadratic-formula.summary.h-discriminant': 'Quantas soluziuns?',
    'eq.quadratic-formula.summary.cases':
      'La discriminanta D = b² − 4ac decida: D positiv duas soluziuns, D = 0 ina, D negativ nagina.',
    'eq.quadratic-formula.summary.param':
      'Per exactamain ina soluziun metta D = 0 e schlia tenor il parameter.',
    'eq.quadratic-formula.summary.h-word': 'Problems cun text',
    'eq.quadratic-formula.summary.word':
      'Numnar l’incognita cun unitad, scriver l’equaziun, schliar. L’equaziun ha savens duas soluziuns, la resposta mo ina: Ina lunghezza u in temp n’è betg negativ.',
    'eq.quadratic-formula.summary.word.formula': 'formla da soluziun',
    'eq.quadratic-formula.summary.word.formula.meaning':
      'La formla per las soluziuns da ax² + bx + c = 0.',
    'eq.quadratic-formula.summary.word.discriminant': 'discriminanta',
    'eq.quadratic-formula.summary.word.discriminant.meaning':
      'D = b² − 4ac, il dumber sut la ragisch. Ses segn di, quantas soluziuns ch’i dat.',
    'eq.quadratic-formula.summary.word.normal': 'furma normala',
    'eq.quadratic-formula.summary.word.normal.meaning': 'L’equaziun en la furma ax² + bx + c = 0.',
    'eq.quadratic-formula.summary.word.square': 'cumplettar il quadrat',
    'eq.quadratic-formula.summary.word.square.meaning':
      'Agiuntar in dumber sin omaduas varts, uschia che a sanestra stat il quadrat d’ina parantesa.',
    'eq.quadratic-formula.summary.word.double': 'soluziun dubla',
    'eq.quadratic-formula.summary.word.double.meaning': 'L’unica soluziun tar D = 0.',
    'eq.quadratic-formula.summary.word.check': 'prova',
    'eq.quadratic-formula.summary.word.check.meaning':
      'Remplazzar la soluziun en l’equaziun originala e quintar.',
    'eq.quadratic-formula.use.path.who': 'Curtgina EFZ u curtgin EFZ, curtins e cuntrada',
    'eq.quadratic-formula.use.path.said':
      'Enturn in tschispet da 8 m sin 5 m vegn ina senda da gera, dapertut tuttina lada. I dat gera per 30 m². Quant lada vegn la senda? Ord (8 + 2x)(5 + 2x) − 40 = 30 resulta {eq}, pia x = 1 m.',
    'eq.quadratic-formula.use.path.width': 'Ladezza da la senda en m',
    'eq.quadratic-formula.use.path.gravel': 'Surfatscha da la senda',
    'eq.quadratic-formula.use.shot-put.who': 'En l’instrucziun da sport',
    'eq.quadratic-formula.use.shot-put.said':
      'Ina culla banduna il maun en in’autezza da 2 m, cun 8 m/s ensi. Cura croda ella per terra? Ord {eq} resulta cun la formla t ≈ {t} secundas. La soluziun negativa croda davent.',
    'eq.quadratic-formula.use.shot-put.time': 'Temp en secundas',
    'eq.quadratic-formula.use.shot-put.height': 'Autezza, var',
    'eq.quadratic-formula.use.later.who': 'Vinavant en la matematica',
    'eq.quadratic-formula.use.later.said':
      'La formla da soluziun dovras ti adina puspè: per ils puncts zero da parabolas, per inequaziuns quadraticas, per ils puncts auts e bass da curvas e per equaziuns cun logaritmus che daventan quadraticas. Era en la fisica tar moviments.',
  },
}
