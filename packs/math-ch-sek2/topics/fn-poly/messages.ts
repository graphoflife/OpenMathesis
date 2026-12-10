/**
 * Messages of fn.poly (theory.md sections 6, 8, 9 and 11). de-CH and en are written; fr-CH, it-CH
 * and rm are translated (French NNBSP before ? ! ; and inside « », NBSP before :). Romansh is
 * AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'fn.power.prompt.value': 'Gegeben ist {f}. Berechne {at}.',
    'fn.power.prompt.point': 'Welcher Punkt liegt auf dem Graphen von {f}?',
    'fn.power.prompt.symmetry-words':
      'Der Graph von f ist {parity, select, even {achsensymmetrisch zur y-Achse} other {punktsymmetrisch zum Ursprung}}. Es gilt f({a}) = {fa}. Bestimme {at}.',
    'fn.power.prompt.symmetry-power':
      'Es ist {f} mit einer Zahl k ≠ 0. Es gilt f({a}) = {fa}. Bestimme {at}.',
    'fn.power.prompt.limit':
      'Gegeben ist {f}. Wie verhält sich f(x) für {toward, select, plus {x → +∞} minus {x → −∞} zero {x → 0} zero-right {x → 0 mit x > 0} other {x → 0 mit x < 0}}?',
    'fn.power.option.limit': '{to, select, plus {f(x) → +∞} minus {f(x) → −∞} other {f(x) → 0}}',
    'fn.power.prompt.match': '{text} Welcher Term passt?',
    'fn.power.describe.shape':
      '{cls, select, even-pos {Der Graph ist achsensymmetrisch zur y-Achse und geht durch den Ursprung.} odd-pos {Der Graph ist punktsymmetrisch zum Ursprung und geht durch den Ursprung.} even-neg {Der Graph ist achsensymmetrisch zur y-Achse, und f ist bei x = 0 nicht definiert.} other {Der Graph ist punktsymmetrisch zum Ursprung, und f ist bei x = 0 nicht definiert.}}',
    'fn.power.describe.limits':
      '{cls, select, even-pos {Für x → +∞ und für x → −∞ gilt f(x) → +∞.} odd-pos {Für x → −∞ gilt f(x) → −∞, für x → +∞ gilt f(x) → +∞.} even-neg {Für alle x ≠ 0 ist f(x) > 0, und für x → ±∞ gilt f(x) → 0.} other {Für x < 0 ist f(x) < 0, für x > 0 ist f(x) > 0, und für x → ±∞ gilt f(x) → 0.}}',
    'fn.power.step.insert': 'Setze x = {a} in {f} ein.',
    'fn.power.step.negative':
      'Ein negativer Exponent heisst «1 durch die Potenz». Er macht den Wert nicht negativ.',
    'fn.power.step.sign':
      '{parity, select, even {Die Hochzahl ist gerade: Das Minus fällt weg, das Ergebnis ist positiv.} other {Die Hochzahl ist ungerade: Das Minus bleibt, das Ergebnis ist negativ.}}',
    'fn.power.step.value': 'Der Wert ist {value}.',
    'fn.power.step.check':
      'Setze die x-Koordinate jedes Punkts in den Term ein und vergleiche mit der y-Koordinate.',
    'fn.power.step.on-graph': 'Nur {p} passt:',
    'fn.power.step.parity':
      'Die Hochzahl {n} ist {parity, select, even {gerade: f ist achsensymmetrisch zur y-Achse.} other {ungerade: f ist punktsymmetrisch zum Ursprung.}} Der Faktor k ändert daran nichts.',
    'fn.power.step.mirror':
      '{parity, select, even {Achsensymmetrie heisst f(−x) = f(x): Bei −x ist der Wert gleich.} other {Punktsymmetrie heisst f(−x) = −f(x): Bei −x hat der Wert das andere Vorzeichen.}}',
    'fn.power.step.symmetry-result': 'Also gilt {eq}.',
    'fn.power.step.limit-pos':
      '{pow} hat eine positive Hochzahl: Für grosse |x| werden die Werte riesig. {parity, select, even {Die Hochzahl ist gerade, die Werte sind nie negativ.} other {Die Hochzahl ist ungerade, die Werte haben das Vorzeichen von x.}}',
    'fn.power.step.limit-neg':
      '{pow} ist 1 durch {den}. {toward, select, plus {Wird x gross, wird der Nenner gross und der Bruch geht gegen 0.} minus {Wird x stark negativ, wird der Betrag des Nenners gross und der Bruch geht gegen 0.} other {Nahe bei 0 ist der Nenner winzig, der Betrag des Bruchs wird riesig.}}',
    'fn.power.step.limit-parity':
      '{parity, select, even {Die Hochzahl von {den} ist gerade: Der Nenner ist positiv, auch für x < 0.} other {Die Hochzahl von {den} ist ungerade: Der Nenner hat das Vorzeichen von x.}}',
    'fn.power.step.limit-k':
      '{sign, select, pos {Der Faktor {k} ist positiv und ändert die Richtung nicht.} other {Der Faktor {k} ist negativ: Er kehrt das Vorzeichen um, aus +∞ wird −∞ und umgekehrt.}}',
    'fn.poly.entries': 'In die Felder: {entries}.',
    'fn.poly.point': '({x} | {y})',
    'fn.power.step.limit-result':
      'Also gilt f(x) → {to, select, plus {+∞} minus {−∞} other {0}} für {toward, select, plus {x → +∞} minus {x → −∞} zero {x → 0} zero-right {x → 0 mit x > 0} other {x → 0 mit x < 0}}.',
    'fn.power.step.match-parity':
      '{cls, select, even-pos {Die Beschreibung passt zu einer geraden Hochzahl: f(−x) = f(x).} even-neg {Die Beschreibung passt zu einer geraden Hochzahl: f(−x) = f(x).} other {Die Beschreibung passt zu einer ungeraden Hochzahl: f(−x) = −f(x).}}',
    'fn.power.step.match-sign':
      '{cls, select, even-pos {f ist bei 0 definiert und wächst für grosse |x|: Die Hochzahl ist positiv.} odd-pos {f ist bei 0 definiert und wächst für grosse |x|: Die Hochzahl ist positiv.} other {f ist bei 0 nicht definiert und geht für grosse |x| gegen 0: Die Hochzahl ist negativ.}}',
    'fn.power.step.match-result': 'Das passt zu {f}.',
    'fn.power.hint.negative': 'Ein negativer Exponent heisst «1 durch»: x⁻ⁿ = 1 : xⁿ.',
    'fn.power.hint.fraction':
      'Rechne zuerst die Potenz mit dem positiven Exponenten. Dann nimm 1 durch das Ergebnis.',
    'fn.power.hint.insert': 'Setze die Zahl mit Klammern ein, auch das Minus.',
    'fn.power.hint.sign':
      'Eine gerade Hochzahl lässt das Minus verschwinden, eine ungerade lässt es stehen.',
    'fn.power.hint.check': 'Setze die x-Koordinate in den Term ein. Kommt die y-Koordinate heraus?',
    'fn.power.hint.parity': 'Ist der Graph achsensymmetrisch oder punktsymmetrisch?',
    'fn.power.hint.mirror': 'Gerade Hochzahl: f(−x) = f(x). Ungerade Hochzahl: f(−x) = −f(x).',
    'fn.power.hint.limit':
      'Ist die Hochzahl positiv, werden die Werte für grosse |x| riesig. Ist sie negativ, werden sie winzig.',
    'fn.power.hint.try': 'Probiere eine Zahl aus, etwa x = 10, x = −10 oder x = 0,1.',
    'fn.power.hint.match-parity':
      'Achsensymmetrisch: gerade Hochzahl. Punktsymmetrisch: ungerade Hochzahl.',
    'fn.power.hint.match-sign': 'Bei 0 nicht definiert: Die Hochzahl ist negativ.',
    'fn.power.feedback.negative-exponent-negative':
      'Ein negativer Exponent macht den Wert nicht negativ. Er bedeutet «1 durch»: 2⁻³ = 1 : 2³ = 1/8.',
    'fn.power.feedback.odd-even-sign':
      'Achtung beim Minus: (−2)⁴ = (−2) · (−2) · (−2) · (−2) = 16. Bei einer geraden Hochzahl fällt das Minus weg.',
    'fn.power.feedback.symmetry-wrong':
      'Du hast die Symmetrien vertauscht. Gerade Hochzahl: achsensymmetrisch, f(−x) = f(x). Ungerade Hochzahl: punktsymmetrisch, f(−x) = −f(x).',
    'fn.power.lesson.explain':
      'Hier siehst du {sq} und {cube}. Beide gehen durch (0 | 0) und (1 | 1). Bei x = −1 liegt die Parabel bei 1, die andere Kurve bei −1.',
    'fn.power.lesson.sign':
      'Der Grund: {rule}. Ist n gerade, ist (−1)ⁿ = 1: Der Graph ist achsensymmetrisch zur y-Achse. Ist n ungerade, ist (−1)ⁿ = −1: Der Graph ist punktsymmetrisch zum Ursprung.',
    'fn.power.lesson.negative':
      'Negative Hochzahlen: {rule}, zum Beispiel {value}. Bei x = 0 ist das nicht definiert. Die beiden Achsen sind Asymptoten.',
    'fn.power.lesson.practice': 'Jetzt du.',
    'fn.transform.prompt.point':
      'Aus dem Graphen von {f} wird der Graph von {g}. Der Punkt {p} liegt auf dem Graphen von f. Wohin kommt er?',
    'fn.transform.prompt.read':
      'Der Graph von {g} entsteht aus dem Graphen von {f}. Wohin kommt der Punkt {p}?',
    'fn.transform.prompt.find':
      'Es ist {f} und {g}. Der Punkt {p} von f geht dabei auf {image}. Bestimme {unknown}.',
    'fn.transform.step.params': 'Lies ab: a = {a}, b = {b}, c = {c}, d = {d}.',
    'fn.transform.step.params-known': 'Gegeben sind a = {a} und b = {b}.',
    'fn.transform.step.read': '{g} hat die Form a · f(x − c) + d mit {f}.',
    'fn.transform.step.x': 'x-Koordinate: zuerst durch b teilen, dann c addieren:',
    'fn.transform.step.y': 'y-Koordinate: zuerst mit a multiplizieren, dann d addieren:',
    'fn.transform.step.image': 'Der Bildpunkt ist {p}.',
    'fn.transform.step.find-c': 'Für die x-Koordinate gilt x′ = x : b + c:',
    'fn.transform.step.find-d': 'Für die y-Koordinate gilt y′ = a · y + d:',
    'fn.transform.step.solved': 'Also {eq}, das heisst {value}.',
    'fn.transform.hint.inside':
      'Was in der Klammer steht, wirkt auf x, und zwar umgekehrt: x − 3 schiebt nach rechts.',
    'fn.transform.hint.rule': 'Ein Punkt (x | y) geht auf (x : b + c | a · y + d).',
    'fn.transform.hint.read':
      'Für welches x ist die Klammer 0? Welche Zahl steht davor, welche dahinter?',
    'fn.transform.hint.solve': 'Setze die Zahlen in die Regel ein und löse nach {unknown} auf.',
    'fn.transform.feedback.shift-sign':
      'Achtung bei der Richtung: f(x − 3) schiebt nach rechts, denn x − 3 = 0 bei x = 3. Steht in der Klammer ein Minus, ist c positiv.',
    'fn.transform.feedback.b-multiplied':
      'Der Faktor b in der Klammer wirkt umgekehrt: f(2x) erreicht den gleichen Wert schon beim halben x. Teile die x-Koordinate durch b.',
    'fn.transform.feedback.order-ad':
      'Zuerst strecken, dann verschieben: y′ = a · y + d, nicht a · (y + d).',
    'fn.transform.feedback.inner-shift-unscaled':
      'In b(x − c) steht c in der Klammer: Teile zuerst x durch b, addiere dann c. Nicht x + c : b.',
    'fn.transform.lesson.explain':
      'Wie verändert {g} den Graphen von f? Verfolge einen Punkt (x | y) von f: Er geht auf (x : b + c | a · y + d). Der Graph besteht aus solchen Punkten.',
    'fn.transform.lesson.inside':
      'Bei {shifted} ist die Klammer 0 für {zero}, also bei x = 3: Der Graph geht um 3 nach rechts, nicht nach links.',
    'fn.transform.lesson.order':
      'Bei {g} mit f(x) = x³ ist a = ½, b = 2, c = −1 und d = −3. Der Punkt (2 | 8): x zuerst durch 2, dann −1; y zuerst mal ½, dann −3. Er geht auf (0 | 1).',
    'fn.transform.lesson.practice': 'Jetzt du.',
    'fn.poly.zeros.prompt.all':
      'Gegeben ist {p}. Bestimme alle Nullstellen. Gib sie der Grösse nach an, die kleinste zuerst.',
    'fn.poly.zeros.prompt.named':
      'Gegeben ist {p}. Bestimme die {which, select, smallest {kleinste} other {grösste}} Nullstelle.',
    'fn.poly.zeros.prompt.count': 'Gegeben ist {p}. Wie viele Nullstellen hat p?',
    'fn.poly.zeros.prompt.distinct': 'Gegeben ist {p}. Wie viele verschiedene Nullstellen hat p?',
    'fn.poly.zeros.prompt.sign-changes':
      'Gegeben ist {p}. An wie vielen Nullstellen wechselt p das Vorzeichen?',
    'fn.poly.zeros.prompt.sign-at': 'Gegeben ist {p}. Wechselt p bei {at} das Vorzeichen?',
    'fn.poly.zeros.option.yes-no':
      '{v, select, yes {Ja, der Graph schneidet dort die x-Achse.} other {Nein, der Graph berührt dort die x-Achse nur.}}',
    'fn.poly.zeros.prompt.max':
      'Gegeben ist {p}. Wie viele Nullstellen kann ein Polynom mit dem Grad von p höchstens haben?',
    'fn.poly.zeros.prompt.min':
      'Gegeben ist {p}. Wie viele Nullstellen muss ein Polynom mit dem Grad von p mindestens haben?',
    'fn.poly.zeros.prompt.end':
      'Gegeben ist {p}. Sind die Werte p(x) für {toward, select, plus {sehr grosse positive x} other {sehr grosse negative x}} positiv oder negativ?',
    'fn.poly.zeros.option.sign': '{s, select, pos {positiv} other {negativ}}',
    'fn.poly.zeros.step.zero': 'Nullstellen: Setze p(x) = 0, also {eq}.',
    'fn.poly.zeros.step.product': 'Ein Produkt ist 0, wenn ein Faktor 0 ist.',
    'fn.poly.zeros.step.factor':
      '{eq} gibt {sol}{mult, select, single {.} double {, eine doppelte Nullstelle.} other {, eine dreifache Nullstelle.}}',
    'fn.poly.zeros.step.factor-x':
      'Der Faktor {f} gibt {sol}{mult, select, single {.} double {, eine doppelte Nullstelle.} other {, eine dreifache Nullstelle.}}',
    'fn.poly.zeros.step.common': 'Klammere x aus: {eq}.',
    'fn.poly.zeros.step.x-zero':
      'Der Faktor x gibt die Nullstelle x = 0. Teile nicht durch x, sonst geht sie verloren.',
    'fn.poly.zeros.step.quad':
      'Die Klammer: {eq} hat {kind, select, none {keine Lösung.} one {nur die Lösung x = {a}.} other {die Lösungen x = {a} und x = {b}.}}',
    'fn.poly.zeros.step.substitute': 'Setze u = x². Dann wird die Gleichung quadratisch: {eq}.',
    'fn.poly.zeros.step.u': 'Ihre Lösungen sind {a} und {b}.',
    'fn.poly.zeros.step.back':
      'Zurück zu x: {eq} {sign, select, pos {gibt x = {root} und x = −{root}.} zero {gibt nur x = 0.} other {hat keine Lösung.}}',
    'fn.poly.zeros.step.list': 'Die Nullstellen sind {items} und {last}.',
    'fn.poly.zeros.step.named':
      'Die {which, select, smallest {kleinste} other {grösste}} Nullstelle ist {eq}.',
    'fn.poly.zeros.step.count': 'Anzahl Nullstellen: {count}.',
    'fn.poly.zeros.step.distinct':
      'Verschiedene Nullstellen: {count}. Eine mehrfache Nullstelle zählt nur einmal.',
    'fn.poly.zeros.step.sign-rule':
      'Bei einer Nullstelle mit ungerader Vielfachheit wechselt das Vorzeichen, bei gerader Vielfachheit nicht.',
    'fn.poly.zeros.step.sign-changes':
      'Nullstellen mit ungerader Vielfachheit: {count}. So oft wechselt p das Vorzeichen.',
    'fn.poly.zeros.step.sign-at':
      'Die Nullstelle {at} ist {mult, select, single {einfach} double {doppelt} other {dreifach}}: {change, select, yes {p wechselt dort das Vorzeichen.} other {p wechselt dort das Vorzeichen nicht, der Graph berührt die x-Achse.}}',
    'fn.poly.zeros.step.degree': 'Die höchste Potenz ist {pow}: p hat den Grad {n}.',
    'fn.poly.zeros.step.max': 'Ein Polynom vom Grad {n} hat höchstens {n} Nullstellen.',
    'fn.poly.zeros.step.min':
      '{parity, select, odd {Der Grad ist ungerade: Die Enden des Graphen gehen in entgegengesetzte Richtungen, er muss die x-Achse schneiden. Also mindestens 1 Nullstelle.} other {Der Grad ist gerade: Beide Enden gehen in die gleiche Richtung, der Graph kann ganz über oder unter der x-Achse liegen. Also mindestens 0 Nullstellen.}}',
    'fn.poly.zeros.step.lead':
      'Für sehr grosse |x| bestimmt der höchste Term {lead} das Vorzeichen.',
    'fn.poly.zeros.step.end':
      '{where, select, plus {Für grosse positive x ist die Potenz positiv.} minus-even {Für grosse negative x ist die Potenz positiv, denn die Hochzahl ist gerade.} other {Für grosse negative x ist die Potenz negativ, denn die Hochzahl ist ungerade.}} Mit dem Faktor davor sind die Werte {sign, select, pos {positiv} other {negativ}}.',
    'fn.poly.zeros.hint.bracket': 'Für welches x wird eine Klammer 0?',
    'fn.poly.zeros.hint.product':
      'Ein Produkt ist 0, wenn ein Faktor 0 ist. Jede Klammer gibt eine Nullstelle.',
    'fn.poly.zeros.hint.common': 'Alle Terme enthalten x: Klammere x aus.',
    'fn.poly.zeros.hint.keep-zero': 'Teile nicht durch x: Der Faktor x gibt die Nullstelle 0.',
    'fn.poly.zeros.hint.substitute': 'Setze u = x². Dann hast du eine quadratische Gleichung in u.',
    'fn.poly.zeros.hint.back': 'Zurück zu x: x² = u gibt x = √u und x = −√u, wenn u positiv ist.',
    'fn.poly.zeros.hint.multiplicity': 'Wie oft kommt jede Klammer vor? Das ist die Vielfachheit.',
    'fn.poly.zeros.hint.sign':
      'Ungerade Vielfachheit: Das Vorzeichen wechselt. Gerade Vielfachheit: kein Wechsel.',
    'fn.poly.zeros.hint.lead': 'Für sehr grosse |x| zählt nur der höchste Term.',
    'fn.poly.zeros.hint.end': 'Bei gerader Hochzahl ist die Potenz auch für negative x positiv.',
    'fn.poly.zeros.hint.degree': 'Der Grad ist die höchste Hochzahl von x.',
    'fn.poly.zeros.hint.ends':
      'Ein Polynom vom Grad n hat höchstens n Nullstellen. Bei ungeradem Grad gehen die Enden in entgegengesetzte Richtungen.',
    'fn.poly.zeros.feedback.divide-by-x':
      'Du hast durch x geteilt und dabei die Nullstelle 0 verloren. Klammere x aus: x · (…) = 0 gibt auch x = 0.',
    'fn.poly.zeros.feedback.factor-sign':
      'Achtung beim Vorzeichen: x − 3 = 0 bei x = 3, x + 2 = 0 bei x = −2. Die Nullstelle hat das andere Vorzeichen als die Zahl in der Klammer.',
    'fn.poly.zeros.feedback.biquad-no-back':
      '{u} ist eine Lösung für u = x². Gehe zurück zu x: x² = {u} gibt zwei Werte für x.',
    'fn.poly.zeros.feedback.biquad-one-root':
      'Jedes positive u gibt zwei Nullstellen: x = √u und x = −√u.',
    'fn.poly.zeros.feedback.multiplicity-count':
      'Du hast die Klammern gezählt. Eine doppelte Nullstelle ist nur eine Nullstelle: (x − 1)² gibt nur x = 1.',
    'fn.poly.zeros.feedback.double-sign-change':
      'Bei einer doppelten Nullstelle steht ein Quadrat, und ein Quadrat ist nie negativ. Der Graph berührt die x-Achse nur, das Vorzeichen bleibt.',
    'fn.poly.zeros.feedback.end-sign':
      'Achtung beim Minus: Bei einer geraden Hochzahl ist die Potenz auch für negative x positiv.',
    'fn.poly.zeros.lesson.explain':
      'Ein Produkt ist 0, wenn ein Faktor 0 ist. Bei {p} gibt jede Klammer eine Nullstelle: x = 3, x = −2 und x = 5. Achte auf das Vorzeichen: x + 2 = 0 bei x = −2.',
    'fn.poly.zeros.lesson.common':
      'Ohne Klammern faktorisierst du zuerst. Alle Terme enthalten x: {eq}. Also x = 0, x = 2 und x = −2. Teile nie durch x, sonst verlierst du die Nullstelle 0.',
    'fn.poly.zeros.lesson.multiplicity':
      'Bei {p} kommt die Klammer (x − 1) zweimal vor: x = 1 ist eine doppelte Nullstelle. Dort berührt der Graph die x-Achse nur, ohne Vorzeichenwechsel. Bei x = −2 schneidet er sie.',
    'fn.poly.zeros.lesson.substitute':
      'Bei {eq} kommen nur x⁴ und x² vor. Setze u = x²: {u}. Das ist eine quadratische Gleichung mit den Lösungen u = 1 und u = 4.',
    'fn.poly.zeros.lesson.back':
      'Zurück zu x: {one} gibt x = 1 und x = −1, {four} gibt x = 2 und x = −2. Also vier Nullstellen. Ein negatives u gäbe keine.',
    'fn.poly.zeros.lesson.practice': 'Jetzt du.',
    'fn.poly.division.prompt.value': 'Gegeben ist {p}. Ist {a} eine Nullstelle? Berechne {at}.',
    'fn.poly.division.prompt.quotient':
      'Gegeben ist {p}. Dividiere p(x) durch {divisor}. Das Ergebnis ist {q}. Bestimme b und c.',
    'fn.poly.division.prompt.guess': 'Gegeben ist {p}. Welche dieser Zahlen ist eine Nullstelle?',
    'fn.poly.division.prompt.all':
      'Gegeben ist {p}. Bestimme alle drei Nullstellen. Gib sie der Grösse nach an, die kleinste zuerst.',
    'fn.poly.division.prompt.remainder':
      'Gegeben ist {p}. Welcher Rest r bleibt bei der Division von p(x) durch {divisor}?',
    'fn.poly.division.step.insert': 'Setze x = {a} ein:',
    'fn.poly.division.step.test':
      '{zero, select, yes {p({a}) = 0: {a} ist eine Nullstelle.} other {p({a}) = {v} ist nicht 0: {a} ist keine Nullstelle.}}',
    'fn.poly.division.step.long': 'Polynomdivision: {p} geteilt durch {divisor}.',
    'fn.poly.division.step.round':
      '{lead} geteilt durch x gibt {q}. {q} mal {divisor} gibt {prod}. Abziehen: Es bleibt {rest}.',
    'fn.poly.division.step.quotient': 'Das Ergebnis ist {eq}.',
    'fn.poly.division.step.divisors': 'Ganzzahlige Nullstellen sind Teiler des Absolutglieds {a0}.',
    'fn.poly.division.step.try':
      '{zero, select, yes {x = {a}: p({a}) = 0, das ist eine Nullstelle.} other {x = {a}: p({a}) ist nicht 0.}}',
    'fn.poly.division.step.found': 'Probiere die Teiler aus: x = {a} ist eine Nullstelle.',
    'fn.poly.division.step.quad': 'Was übrig bleibt, ist quadratisch: {eq}. Das gibt {a} und {b}.',
    'fn.poly.division.step.all': 'Die Nullstellen sind {a}, {b} und {c}.',
    'fn.poly.division.step.zero-coefficient':
      'Eine Potenz fehlt: Schreibe ihren Koeffizienten 0 mit. Die Koeffizienten sind {list}.',
    'fn.poly.division.step.horner':
      'Hornerschema mit a = {a}: Die erste Zahl übernehmen, mal a rechnen, zur nächsten Zahl addieren, und so weiter.',
    'fn.poly.division.step.remainder-rule':
      'Der Rest bei der Division durch {divisor} ist der Wert p({a}).',
    'fn.poly.division.step.remainder': 'Die letzte Zahl ist der Rest: r = {r}.',
    'fn.poly.division.hint.insert': 'Setze die Zahl für x ein, eine negative Zahl in Klammern.',
    'fn.poly.division.hint.zero': 'Ist das Ergebnis 0, ist die Zahl eine Nullstelle.',
    'fn.poly.division.hint.long':
      'Teile immer den höchsten Term durch x, multipliziere zurück und ziehe ab.',
    'fn.poly.division.hint.sign': 'Bei x − a rechnest du mit a, hier mit {a}.',
    'fn.poly.division.hint.missing': 'Fehlt eine Potenz, schreibe sie mit dem Koeffizienten 0 hin.',
    'fn.poly.division.hint.divisors':
      'Ganzzahlige Nullstellen teilen das Absolutglied, die Zahl ohne x.',
    'fn.poly.division.hint.try': 'Setze die Zahlen ein, bis p(x) = 0 herauskommt.',
    'fn.poly.division.hint.chain':
      'Finde eine Nullstelle a, dividiere durch (x − a) und löse die quadratische Gleichung, die übrig bleibt.',
    'fn.poly.division.hint.remainder': 'Der Rest bei der Division durch (x − a) ist p(a).',
    'fn.poly.division.feedback.zero-sign':
      'Achtung beim Vorzeichen: Es ist {eq} bei x = {a}. Rechne also mit {a}.',
    'fn.poly.division.feedback.missing-power':
      'Eine fehlende Potenz zählt mit: Schreibe ihren Koeffizienten 0 ins Schema, zum Beispiel 1, 0, −7, 6 für x³ − 7x + 6.',
    'fn.poly.division.feedback.divisors-of-lead':
      'Ganzzahlige Nullstellen teilen das Absolutglied, die Zahl ohne x. Der Koeffizient vor der höchsten Potenz hilft hier nicht.',
    'fn.poly.division.feedback.factor-sign':
      'Achtung beim Vorzeichen: x − 3 = 0 bei x = 3. Jede Klammer (x − a) gibt die Nullstelle a.',
    'fn.poly.division.lesson.explain':
      'Ist a eine Nullstelle, dann ist (x − a) ein Faktor von p. Bei {p} ist {test}. Also kannst du p durch (x − 1) dividieren, ähnlich wie bei der schriftlichen Division.',
    'fn.poly.division.lesson.horner':
      'Kürzer geht es mit dem Hornerschema. Schreibe die Koeffizienten 1, −6, 11, −6 auf. Übernimm die 1, rechne mal 1 und addiere zur nächsten Zahl: 1, −5, 6, 0. Die letzte Zahl ist der Rest, die anderen geben {eq}.',
    'fn.poly.division.lesson.practice': 'Jetzt du.',
    'fn.poly.summary.h-power': 'Potenzfunktionen',
    'fn.poly.summary.power':
      'f(x) = xⁿ mit einer ganzen Zahl n. Alle Graphen gehen durch (1 | 1). Ein negativer Exponent heisst «1 durch»:',
    'fn.poly.summary.symmetry':
      'Gerade Hochzahl: achsensymmetrisch zur y-Achse, f(−x) = f(x). Ungerade Hochzahl: punktsymmetrisch zum Ursprung, f(−x) = −f(x). Ist n negativ, ist f bei 0 nicht definiert, und f(x) → 0 für x → ±∞.',
    'fn.poly.summary.picture': 'y = x² (achsensymmetrisch) und y = x³ (punktsymmetrisch).',
    'fn.poly.summary.h-transform': 'Graphen verschieben, strecken, spiegeln',
    'fn.poly.summary.transform':
      'Verfolge einen Punkt: x zuerst durch b, dann plus c; y zuerst mal a, dann plus d. x − c schiebt nach rechts. Ein negatives a spiegelt an der x-Achse, ein negatives b an der y-Achse.',
    'fn.poly.summary.h-zeros': 'Nullstellen von Polynomen',
    'fn.poly.summary.zeros':
      'Faktorisiere und nutze: Ein Produkt ist 0, wenn ein Faktor 0 ist. Klammere x aus, teile nie durch x.',
    'fn.poly.summary.biquad':
      'Biquadratisch (nur x⁴ und x²): Setze u = x², löse nach u und gehe zurück: Jedes positive u gibt zwei Nullstellen. Eine doppelte Nullstelle: Der Graph berührt die x-Achse, ohne Vorzeichenwechsel. Grad n: höchstens n Nullstellen.',
    'fn.poly.summary.h-division': 'Polynomdivision',
    'fn.poly.summary.division':
      'Rate eine Nullstelle a unter den Teilern des Absolutglieds, dividiere durch (x − a), lange oder mit dem Hornerschema, und löse den Rest:',
    'fn.poly.summary.word.power': 'Potenzfunktion',
    'fn.poly.summary.word.power.meaning': 'f(x) = xⁿ mit einer ganzen Zahl n.',
    'fn.poly.summary.word.even-odd': 'gerade / ungerade Funktion',
    'fn.poly.summary.word.even-odd.meaning':
      'Gerade: f(−x) = f(x), achsensymmetrisch. Ungerade: f(−x) = −f(x), punktsymmetrisch.',
    'fn.poly.summary.word.polynomial': 'Polynom',
    'fn.poly.summary.word.polynomial.meaning': 'Eine Summe von Potenzen von x mit Zahlen davor.',
    'fn.poly.summary.word.degree': 'Grad',
    'fn.poly.summary.word.degree.meaning': 'Die höchste Hochzahl von x im Polynom.',
    'fn.poly.summary.word.zero': 'Nullstelle',
    'fn.poly.summary.word.zero.meaning': 'Ein x mit p(x) = 0.',
    'fn.poly.summary.word.multiplicity': 'Vielfachheit',
    'fn.poly.summary.word.multiplicity.meaning': 'Wie oft der Faktor (x − a) vorkommt.',
    'fn.poly.summary.word.biquadratic': 'biquadratische Gleichung',
    'fn.poly.summary.word.biquadratic.meaning': 'Eine Gleichung mit nur x⁴, x² und einer Zahl.',
    'fn.poly.summary.word.division': 'Polynomdivision, Hornerschema',
    'fn.poly.summary.word.division.meaning':
      'Ein Polynom durch (x − a) teilen, lang oder mit dem kurzen Schema.',
    'fn.poly.use.box.who': 'Beim Basteln',
    'fn.poly.use.box.said':
      'Aus einem Karton von 30 cm × 20 cm schneidest du an jeder Ecke ein Quadrat mit der Seite x weg und faltest eine offene Schachtel. Ihr Volumen ist x · (30 − 2x) · (20 − 2x), ein Polynom vom Grad 3. Für x = 4 cm sind es 4 · 22 · 12 = 1056 cm³.',
    'fn.poly.use.box.side': 'Seite x in cm',
    'fn.poly.use.box.volume': 'Volumen',
    'fn.poly.use.beam.who': 'Zimmerin EFZ oder Zimmermann EFZ',
    'fn.poly.use.beam.said':
      'Wie stark sich ein Balken unter einer Last in der Mitte durchbiegt, wächst mit der dritten Potenz der Spannweite. Doppelt so weit gespannt heisst also 2³ = 8-mal so viel Durchbiegung. Darum braucht eine grössere Spannweite einen deutlich stärkeren Balken.',
    'fn.poly.use.beam.factor': 'Spannweite, Vielfaches der ursprünglichen',
    'fn.poly.use.beam.deflection': 'Durchbiegung, Vielfaches der ursprünglichen',
    'fn.poly.use.light.who': 'In der Physik',
    'fn.poly.use.light.said':
      'Die Helligkeit einer Lampe nimmt mit dem Abstand r ab wie 1/r², eine Potenzfunktion mit negativer Hochzahl. Im doppelten Abstand bleibt ein Viertel, im dreifachen ein Neuntel.',
    'fn.poly.use.light.distance': 'Abstand r in m',
    'fn.poly.use.light.intensity': 'Helligkeit, verglichen mit 1 m Abstand',
    'fn.poly.use.later.who': 'Weiter in der Mathematik',
    'fn.poly.use.later.said':
      'Das Verschieben und Strecken brauchst du bei den Graphen von Sinus und Kosinus wieder. Nullstellen und Polynomdivision sind der erste Schritt der Kurvendiskussion, und die Ableitung von xⁿ ist der Start der Differentialrechnung.',
  },
  'fr-CH': {
    'fn.power.prompt.value': 'Voici {f}. Calcule {at}.',
    'fn.power.prompt.point': `Quel point se trouve sur le graphe de {f}${NNBSP}?`,
    'fn.power.prompt.symmetry-words':
      'Le graphe de f est {parity, select, even {symétrique par rapport à l’axe des ordonnées} other {symétrique par rapport à l’origine}}. On a f({a}) = {fa}. Détermine {at}.',
    'fn.power.prompt.symmetry-power':
      'On a {f} avec un nombre k ≠ 0. On a f({a}) = {fa}. Détermine {at}.',
    'fn.power.prompt.limit': `Voici {f}. Comment f(x) se comporte-t-elle pour {toward, select, plus {x → +∞} minus {x → −∞} zero {x → 0} zero-right {x → 0 avec x > 0} other {x → 0 avec x < 0}}${NNBSP}?`,
    'fn.power.option.limit': '{to, select, plus {f(x) → +∞} minus {f(x) → −∞} other {f(x) → 0}}',
    'fn.power.prompt.match': `{text} Quel terme convient${NNBSP}?`,
    'fn.power.describe.shape':
      '{cls, select, even-pos {Le graphe est symétrique par rapport à l’axe des ordonnées et passe par l’origine.} odd-pos {Le graphe est symétrique par rapport à l’origine et passe par l’origine.} even-neg {Le graphe est symétrique par rapport à l’axe des ordonnées, et f n’est pas définie en x = 0.} other {Le graphe est symétrique par rapport à l’origine, et f n’est pas définie en x = 0.}}',
    'fn.power.describe.limits':
      '{cls, select, even-pos {Pour x → +∞ et pour x → −∞, on a f(x) → +∞.} odd-pos {Pour x → −∞, on a f(x) → −∞, pour x → +∞, on a f(x) → +∞.} even-neg {Pour tout x ≠ 0, f(x) > 0, et pour x → ±∞, on a f(x) → 0.} other {Pour x < 0, f(x) < 0, pour x > 0, f(x) > 0, et pour x → ±∞, on a f(x) → 0.}}',
    'fn.power.step.insert': 'Remplace x par {a} dans {f}.',
    'fn.power.step.negative': `Un exposant négatif signifie «${NNBSP}1 divisé par la puissance${NNBSP}». Il ne rend pas la valeur négative.`,
    'fn.power.step.sign': `{parity, select, even {L’exposant est pair${NBSP}: le signe moins disparaît, le résultat est positif.} other {L’exposant est impair${NBSP}: le signe moins reste, le résultat est négatif.}}`,
    'fn.power.step.value': 'La valeur est {value}.',
    'fn.power.step.check':
      'Remplace x par l’abscisse de chaque point dans le terme et compare avec l’ordonnée.',
    'fn.power.step.on-graph': `Seul {p} convient${NBSP}:`,
    'fn.power.step.parity': `L’exposant {n} est {parity, select, even {pair${NBSP}: f est symétrique par rapport à l’axe des ordonnées.} other {impair${NBSP}: f est symétrique par rapport à l’origine.}} Le facteur k n’y change rien.`,
    'fn.power.step.mirror': `{parity, select, even {Symétrie par rapport à l’axe des ordonnées signifie f(−x) = f(x)${NBSP}: en −x, la valeur est la même.} other {Symétrie par rapport à l’origine signifie f(−x) = −f(x)${NBSP}: en −x, la valeur a l’autre signe.}}`,
    'fn.power.step.symmetry-result': 'Donc {eq}.',
    'fn.power.step.limit-pos': `{pow} a un exposant positif${NBSP}: pour de grands |x|, les valeurs deviennent énormes. {parity, select, even {L’exposant est pair, les valeurs ne sont jamais négatives.} other {L’exposant est impair, les valeurs ont le signe de x.}}`,
    'fn.power.step.limit-neg':
      '{pow} vaut 1 divisé par {den}. {toward, select, plus {Si x devient grand, le dénominateur devient grand et la fraction tend vers 0.} minus {Si x devient très négatif, la valeur absolue du dénominateur devient grande et la fraction tend vers 0.} other {Près de 0, le dénominateur est minuscule, la valeur absolue de la fraction devient énorme.}}',
    'fn.power.step.limit-parity': `{parity, select, even {L’exposant de {den} est pair${NBSP}: le dénominateur est positif, même pour x < 0.} other {L’exposant de {den} est impair${NBSP}: le dénominateur a le signe de x.}}`,
    'fn.power.step.limit-k': `{sign, select, pos {Le facteur {k} est positif et ne change pas le sens.} other {Le facteur {k} est négatif${NBSP}: il inverse le signe, +∞ devient −∞ et inversement.}}`,
    'fn.poly.entries': `Dans les champs${NBSP}: {entries}.`,
    'fn.poly.point': '({x} | {y})',
    'fn.power.step.limit-result':
      'Donc f(x) → {to, select, plus {+∞} minus {−∞} other {0}} pour {toward, select, plus {x → +∞} minus {x → −∞} zero {x → 0} zero-right {x → 0 avec x > 0} other {x → 0 avec x < 0}}.',
    'fn.power.step.match-parity': `{cls, select, even-pos {La description correspond à un exposant pair${NBSP}: f(−x) = f(x).} even-neg {La description correspond à un exposant pair${NBSP}: f(−x) = f(x).} other {La description correspond à un exposant impair${NBSP}: f(−x) = −f(x).}}`,
    'fn.power.step.match-sign': `{cls, select, even-pos {f est définie en 0 et croît pour de grands |x|${NBSP}: l’exposant est positif.} odd-pos {f est définie en 0 et croît pour de grands |x|${NBSP}: l’exposant est positif.} other {f n’est pas définie en 0 et tend vers 0 pour de grands |x|${NBSP}: l’exposant est négatif.}}`,
    'fn.power.step.match-result': 'Cela correspond à {f}.',
    'fn.power.hint.negative': `Un exposant négatif signifie «${NNBSP}1 divisé par${NNBSP}»${NBSP}: x⁻ⁿ = 1 : xⁿ.`,
    'fn.power.hint.fraction':
      'Calcule d’abord la puissance avec l’exposant positif. Puis prends 1 divisé par le résultat.',
    'fn.power.hint.insert': 'Remplace par le nombre entre parenthèses, signe moins compris.',
    'fn.power.hint.sign':
      'Un exposant pair fait disparaître le signe moins, un exposant impair le laisse.',
    'fn.power.hint.check': `Remplace x par l’abscisse dans le terme. Obtiens-tu l’ordonnée${NNBSP}?`,
    'fn.power.hint.parity': `Le graphe est-il symétrique par rapport à l’axe des ordonnées ou par rapport à l’origine${NNBSP}?`,
    'fn.power.hint.mirror': `Exposant pair${NBSP}: f(−x) = f(x). Exposant impair${NBSP}: f(−x) = −f(x).`,
    'fn.power.hint.limit':
      'Si l’exposant est positif, les valeurs deviennent énormes pour de grands |x|. S’il est négatif, elles deviennent minuscules.',
    'fn.power.hint.try': 'Essaie un nombre, par exemple x = 10, x = −10 ou x = 0,1.',
    'fn.power.hint.match-parity': `Symétrique par rapport à l’axe des ordonnées${NBSP}: exposant pair. Symétrique par rapport à l’origine${NBSP}: exposant impair.`,
    'fn.power.hint.match-sign': `Non définie en 0${NBSP}: l’exposant est négatif.`,
    'fn.power.feedback.negative-exponent-negative': `Un exposant négatif ne rend pas la valeur négative. Il signifie «${NNBSP}1 divisé par${NNBSP}»${NBSP}: 2⁻³ = 1 : 2³ = 1/8.`,
    'fn.power.feedback.odd-even-sign': `Attention au signe moins${NBSP}: (−2)⁴ = (−2) · (−2) · (−2) · (−2) = 16. Avec un exposant pair, le signe moins disparaît.`,
    'fn.power.feedback.symmetry-wrong': `Tu as échangé les symétries. Exposant pair${NBSP}: symétrique par rapport à l’axe des ordonnées, f(−x) = f(x). Exposant impair${NBSP}: symétrique par rapport à l’origine, f(−x) = −f(x).`,
    'fn.power.lesson.explain':
      'Ici, tu vois {sq} et {cube}. Les deux passent par (0 | 0) et (1 | 1). En x = −1, la parabole est en 1, l’autre courbe en −1.',
    'fn.power.lesson.sign': `La raison${NBSP}: {rule}. Si n est pair, (−1)ⁿ = 1${NBSP}: le graphe est symétrique par rapport à l’axe des ordonnées. Si n est impair, (−1)ⁿ = −1${NBSP}: le graphe est symétrique par rapport à l’origine.`,
    'fn.power.lesson.negative': `Exposants négatifs${NBSP}: {rule}, par exemple {value}. En x = 0, ce n’est pas défini. Les deux axes sont des asymptotes.`,
    'fn.power.lesson.practice': 'À toi.',
    'fn.transform.prompt.point': `Le graphe de {g} est obtenu à partir du graphe de {f}. Le point {p} se trouve sur le graphe de f. Où va-t-il${NNBSP}?`,
    'fn.transform.prompt.read': `Le graphe de {g} est obtenu à partir du graphe de {f}. Où va le point {p}${NNBSP}?`,
    'fn.transform.prompt.find':
      'On a {f} et {g}. Le point {p} de f va alors en {image}. Détermine {unknown}.',
    'fn.transform.step.params': `Lis${NBSP}: a = {a}, b = {b}, c = {c}, d = {d}.`,
    'fn.transform.step.params-known': 'On donne a = {a} et b = {b}.',
    'fn.transform.step.read': '{g} a la forme a · f(x − c) + d avec {f}.',
    'fn.transform.step.x': `Abscisse${NBSP}: d’abord diviser par b, puis ajouter c${NBSP}:`,
    'fn.transform.step.y': `Ordonnée${NBSP}: d’abord multiplier par a, puis ajouter d${NBSP}:`,
    'fn.transform.step.image': 'Le point image est {p}.',
    'fn.transform.step.find-c': `Pour l’abscisse, on a x′ = x : b + c${NBSP}:`,
    'fn.transform.step.find-d': `Pour l’ordonnée, on a y′ = a · y + d${NBSP}:`,
    'fn.transform.step.solved': 'Donc {eq}, c’est-à-dire {value}.',
    'fn.transform.hint.inside': `Ce qui est dans la parenthèse agit sur x, et à l’envers${NBSP}: x − 3 décale vers la droite.`,
    'fn.transform.hint.rule': 'Un point (x | y) va en (x : b + c | a · y + d).',
    'fn.transform.hint.read': `Pour quel x la parenthèse vaut-elle 0${NNBSP}? Quel nombre est devant, quel nombre est derrière${NNBSP}?`,
    'fn.transform.hint.solve':
      'Remplace par les nombres dans la règle et résous par rapport à {unknown}.',
    'fn.transform.feedback.shift-sign': `Attention au sens${NBSP}: f(x − 3) décale vers la droite, car x − 3 = 0 en x = 3. Si la parenthèse contient un signe moins, c est positif.`,
    'fn.transform.feedback.b-multiplied': `Le facteur b dans la parenthèse agit à l’envers${NBSP}: f(2x) atteint la même valeur déjà pour la moitié de x. Divise l’abscisse par b.`,
    'fn.transform.feedback.order-ad': `D’abord étirer, puis décaler${NBSP}: y′ = a · y + d, et non a · (y + d).`,
    'fn.transform.feedback.inner-shift-unscaled': `Dans b(x − c), c est dans la parenthèse${NBSP}: divise d’abord x par b, puis ajoute c. Pas x + c : b.`,
    'fn.transform.lesson.explain': `Comment {g} modifie-t-elle le graphe de f${NNBSP}? Suis un point (x | y) de f${NBSP}: il va en (x : b + c | a · y + d). Le graphe est formé de tels points.`,
    'fn.transform.lesson.inside': `Pour {shifted}, la parenthèse vaut 0 pour {zero}, donc en x = 3${NBSP}: le graphe est décalé de 3 vers la droite, pas vers la gauche.`,
    'fn.transform.lesson.order': `Pour {g} avec f(x) = x³, on a a = ½, b = 2, c = −1 et d = −3. Le point (2 | 8)${NBSP}: x d’abord divisé par 2, puis −1${NBSP}; y d’abord multiplié par ½, puis −3. Il va en (0 | 1).`,
    'fn.transform.lesson.practice': 'À toi.',
    'fn.poly.zeros.prompt.all':
      'Voici {p}. Détermine tous les zéros. Donne-les par ordre croissant, le plus petit d’abord.',
    'fn.poly.zeros.prompt.named':
      'Voici {p}. Détermine le zéro {which, select, smallest {le plus petit} other {le plus grand}}.',
    'fn.poly.zeros.prompt.count': `Voici {p}. Combien de zéros p a-t-il${NNBSP}?`,
    'fn.poly.zeros.prompt.distinct': `Voici {p}. Combien de zéros différents p a-t-il${NNBSP}?`,
    'fn.poly.zeros.prompt.sign-changes': `Voici {p}. En combien de zéros p change-t-il de signe${NNBSP}?`,
    'fn.poly.zeros.prompt.sign-at': `Voici {p}. p change-t-il de signe en {at}${NNBSP}?`,
    'fn.poly.zeros.option.yes-no':
      '{v, select, yes {Oui, le graphe coupe l’axe x à cet endroit.} other {Non, le graphe ne fait que toucher l’axe x à cet endroit.}}',
    'fn.poly.zeros.prompt.max': `Voici {p}. Combien de zéros un polynôme du degré de p peut-il avoir au maximum${NNBSP}?`,
    'fn.poly.zeros.prompt.min': `Voici {p}. Combien de zéros un polynôme du degré de p doit-il avoir au minimum${NNBSP}?`,
    'fn.poly.zeros.prompt.end': `Voici {p}. Les valeurs p(x) sont-elles positives ou négatives pour {toward, select, plus {de très grands x positifs} other {de très grands x négatifs}}${NNBSP}?`,
    'fn.poly.zeros.option.sign': '{s, select, pos {positives} other {négatives}}',
    'fn.poly.zeros.step.zero': `Zéros${NBSP}: pose p(x) = 0, donc {eq}.`,
    'fn.poly.zeros.step.product': 'Un produit est nul lorsqu’un facteur est nul.',
    'fn.poly.zeros.step.factor':
      '{eq} donne {sol}{mult, select, single {.} double {, un zéro double.} other {, un zéro triple.}}',
    'fn.poly.zeros.step.factor-x':
      'Le facteur {f} donne {sol}{mult, select, single {.} double {, un zéro double.} other {, un zéro triple.}}',
    'fn.poly.zeros.step.common': `Mets x en évidence${NBSP}: {eq}.`,
    'fn.poly.zeros.step.x-zero':
      'Le facteur x donne le zéro x = 0. Ne divise pas par x, sinon il se perd.',
    'fn.poly.zeros.step.quad': `La parenthèse${NBSP}: {eq} {kind, select, none {n’a pas de solution.} one {a seulement la solution x = {a}.} other {a les solutions x = {a} et x = {b}.}}`,
    'fn.poly.zeros.step.substitute': `Pose u = x². L’équation devient du second degré${NBSP}: {eq}.`,
    'fn.poly.zeros.step.u': 'Ses solutions sont {a} et {b}.',
    'fn.poly.zeros.step.back': `Retour à x${NBSP}: {eq} {sign, select, pos {donne x = {root} et x = −{root}.} zero {donne seulement x = 0.} other {n’a pas de solution.}}`,
    'fn.poly.zeros.step.list': 'Les zéros sont {items} et {last}.',
    'fn.poly.zeros.step.named':
      'Le zéro {which, select, smallest {le plus petit} other {le plus grand}} est {eq}.',
    'fn.poly.zeros.step.count': `Nombre de zéros${NBSP}: {count}.`,
    'fn.poly.zeros.step.distinct': `Zéros différents${NBSP}: {count}. Un zéro multiple ne compte qu’une fois.`,
    'fn.poly.zeros.step.sign-rule': `En un zéro de multiplicité impaire, le signe change${NBSP}; en un zéro de multiplicité paire, il ne change pas.`,
    'fn.poly.zeros.step.sign-changes': `Zéros de multiplicité impaire${NBSP}: {count}. C’est le nombre de fois que p change de signe.`,
    'fn.poly.zeros.step.sign-at': `Le zéro {at} est {mult, select, single {simple} double {double} other {triple}}${NBSP}: {change, select, yes {p change de signe à cet endroit.} other {p ne change pas de signe à cet endroit, le graphe touche l’axe x.}}`,
    'fn.poly.zeros.step.degree': `La plus haute puissance est {pow}${NBSP}: p est de degré {n}.`,
    'fn.poly.zeros.step.max': 'Un polynôme de degré {n} a au plus {n} zéros.',
    'fn.poly.zeros.step.min': `{parity, select, odd {Le degré est impair${NBSP}: les extrémités du graphe vont dans des directions opposées, il doit couper l’axe x. Donc au moins 1 zéro.} other {Le degré est pair${NBSP}: les deux extrémités vont dans la même direction, le graphe peut se trouver entièrement au-dessus ou au-dessous de l’axe x. Donc au moins 0 zéro.}}`,
    'fn.poly.zeros.step.lead':
      'Pour de très grands |x|, le terme de plus haut degré {lead} détermine le signe.',
    'fn.poly.zeros.step.end':
      '{where, select, plus {Pour de grands x positifs, la puissance est positive.} minus-even {Pour de grands x négatifs, la puissance est positive, car l’exposant est pair.} other {Pour de grands x négatifs, la puissance est négative, car l’exposant est impair.}} Avec le facteur devant, les valeurs sont {sign, select, pos {positives} other {négatives}}.',
    'fn.poly.zeros.hint.bracket': `Pour quel x une parenthèse est-elle nulle${NNBSP}?`,
    'fn.poly.zeros.hint.product':
      'Un produit est nul lorsqu’un facteur est nul. Chaque parenthèse donne un zéro.',
    'fn.poly.zeros.hint.common': `Tous les termes contiennent x${NBSP}: mets x en évidence.`,
    'fn.poly.zeros.hint.keep-zero': `Ne divise pas par x${NBSP}: le facteur x donne le zéro 0.`,
    'fn.poly.zeros.hint.substitute':
      'Pose u = x². Tu obtiens alors une équation du second degré en u.',
    'fn.poly.zeros.hint.back': `Retour à x${NBSP}: x² = u donne x = √u et x = −√u si u est positif.`,
    'fn.poly.zeros.hint.multiplicity': `Combien de fois chaque parenthèse apparaît-elle${NNBSP}? C’est la multiplicité.`,
    'fn.poly.zeros.hint.sign': `Multiplicité impaire${NBSP}: le signe change. Multiplicité paire${NBSP}: pas de changement.`,
    'fn.poly.zeros.hint.lead': 'Pour de très grands |x|, seul le terme de plus haut degré compte.',
    'fn.poly.zeros.hint.end':
      'Avec un exposant pair, la puissance est positive aussi pour x négatif.',
    'fn.poly.zeros.hint.degree': 'Le degré est le plus grand exposant de x.',
    'fn.poly.zeros.hint.ends':
      'Un polynôme de degré n a au plus n zéros. Si le degré est impair, les extrémités vont dans des directions opposées.',
    'fn.poly.zeros.feedback.divide-by-x': `Tu as divisé par x et perdu ainsi le zéro 0. Mets x en évidence${NBSP}: x · (…) = 0 donne aussi x = 0.`,
    'fn.poly.zeros.feedback.factor-sign': `Attention au signe${NBSP}: x − 3 = 0 en x = 3, x + 2 = 0 en x = −2. Le zéro a l’autre signe que le nombre dans la parenthèse.`,
    'fn.poly.zeros.feedback.biquad-no-back': `{u} est une solution pour u = x². Reviens à x${NBSP}: x² = {u} donne deux valeurs pour x.`,
    'fn.poly.zeros.feedback.biquad-one-root': `Chaque u positif donne deux zéros${NBSP}: x = √u et x = −√u.`,
    'fn.poly.zeros.feedback.multiplicity-count': `Tu as compté les parenthèses. Un zéro double n’est qu’un seul zéro${NBSP}: (x − 1)² donne seulement x = 1.`,
    'fn.poly.zeros.feedback.double-sign-change':
      'Pour un zéro double, il y a un carré, et un carré n’est jamais négatif. Le graphe ne fait que toucher l’axe x, le signe reste le même.',
    'fn.poly.zeros.feedback.end-sign': `Attention au signe moins${NBSP}: avec un exposant pair, la puissance est positive aussi pour x négatif.`,
    'fn.poly.zeros.lesson.explain': `Un produit est nul lorsqu’un facteur est nul. Pour {p}, chaque parenthèse donne un zéro${NBSP}: x = 3, x = −2 et x = 5. Fais attention au signe${NBSP}: x + 2 = 0 en x = −2.`,
    'fn.poly.zeros.lesson.common': `Sans parenthèses, tu factorises d’abord. Tous les termes contiennent x${NBSP}: {eq}. Donc x = 0, x = 2 et x = −2. Ne divise jamais par x, sinon tu perds le zéro 0.`,
    'fn.poly.zeros.lesson.multiplicity': `Pour {p}, la parenthèse (x − 1) apparaît deux fois${NBSP}: x = 1 est un zéro double. À cet endroit, le graphe ne fait que toucher l’axe x, sans changement de signe. En x = −2, il le coupe.`,
    'fn.poly.zeros.lesson.substitute': `Dans {eq}, il n’y a que x⁴ et x². Pose u = x²${NBSP}: {u}. C’est une équation du second degré avec les solutions u = 1 et u = 4.`,
    'fn.poly.zeros.lesson.back': `Retour à x${NBSP}: {one} donne x = 1 et x = −1, {four} donne x = 2 et x = −2. Donc quatre zéros. Un u négatif n’en donnerait aucun.`,
    'fn.poly.zeros.lesson.practice': 'À toi.',
    'fn.poly.division.prompt.value': `Voici {p}. {a} est-il un zéro${NNBSP}? Calcule {at}.`,
    'fn.poly.division.prompt.quotient':
      'Voici {p}. Divise p(x) par {divisor}. Le résultat est {q}. Détermine b et c.',
    'fn.poly.division.prompt.guess': `Voici {p}. Lequel de ces nombres est un zéro${NNBSP}?`,
    'fn.poly.division.prompt.all':
      'Voici {p}. Détermine les trois zéros. Donne-les par ordre croissant, le plus petit d’abord.',
    'fn.poly.division.prompt.remainder': `Voici {p}. Quel reste r obtient-on en divisant p(x) par {divisor}${NNBSP}?`,
    'fn.poly.division.step.insert': `Remplace x par {a}${NBSP}:`,
    'fn.poly.division.step.test': `{zero, select, yes {p({a}) = 0${NBSP}: {a} est un zéro.} other {p({a}) = {v} n’est pas 0${NBSP}: {a} n’est pas un zéro.}}`,
    'fn.poly.division.step.long': `Division de polynômes${NBSP}: {p} divisé par {divisor}.`,
    'fn.poly.division.step.round': `{lead} divisé par x donne {q}. {q} fois {divisor} donne {prod}. Soustraction${NBSP}: il reste {rest}.`,
    'fn.poly.division.step.quotient': 'Le résultat est {eq}.',
    'fn.poly.division.step.divisors':
      'Les zéros entiers sont des diviseurs du terme constant {a0}.',
    'fn.poly.division.step.try': `{zero, select, yes {x = {a}${NBSP}: p({a}) = 0, c’est un zéro.} other {x = {a}${NBSP}: p({a}) n’est pas 0.}}`,
    'fn.poly.division.step.found': `Essaie les diviseurs${NBSP}: x = {a} est un zéro.`,
    'fn.poly.division.step.quad': `Ce qui reste est du second degré${NBSP}: {eq}. Cela donne {a} et {b}.`,
    'fn.poly.division.step.all': 'Les zéros sont {a}, {b} et {c}.',
    'fn.poly.division.step.zero-coefficient': `Une puissance manque${NBSP}: écris son coefficient 0. Les coefficients sont {list}.`,
    'fn.poly.division.step.horner': `Schéma de Horner avec a = {a}${NBSP}: reprendre le premier nombre, multiplier par a, ajouter au nombre suivant, et ainsi de suite.`,
    'fn.poly.division.step.remainder-rule':
      'Le reste de la division par {divisor} est la valeur p({a}).',
    'fn.poly.division.step.remainder': `Le dernier nombre est le reste${NBSP}: r = {r}.`,
    'fn.poly.division.hint.insert':
      'Remplace x par le nombre, un nombre négatif entre parenthèses.',
    'fn.poly.division.hint.zero': 'Si le résultat est 0, le nombre est un zéro.',
    'fn.poly.division.hint.long':
      'Divise toujours le terme de plus haut degré par x, multiplie en retour et soustrais.',
    'fn.poly.division.hint.sign': 'Avec x − a, tu calcules avec a, ici avec {a}.',
    'fn.poly.division.hint.missing': 'Si une puissance manque, écris-la avec le coefficient 0.',
    'fn.poly.division.hint.divisors':
      'Les zéros entiers divisent le terme constant, le nombre sans x.',
    'fn.poly.division.hint.try': 'Remplace par des nombres jusqu’à obtenir p(x) = 0.',
    'fn.poly.division.hint.chain':
      'Trouve un zéro a, divise par (x − a) et résous l’équation du second degré qui reste.',
    'fn.poly.division.hint.remainder': 'Le reste de la division par (x − a) est p(a).',
    'fn.poly.division.feedback.zero-sign': `Attention au signe${NBSP}: {eq} en x = {a}. Calcule donc avec {a}.`,
    'fn.poly.division.feedback.missing-power': `Une puissance manquante compte${NBSP}: écris son coefficient 0 dans le schéma, par exemple 1, 0, −7, 6 pour x³ − 7x + 6.`,
    'fn.poly.division.feedback.divisors-of-lead':
      'Les zéros entiers divisent le terme constant, le nombre sans x. Le coefficient de la plus haute puissance n’aide pas ici.',
    'fn.poly.division.feedback.factor-sign': `Attention au signe${NBSP}: x − 3 = 0 en x = 3. Chaque parenthèse (x − a) donne le zéro a.`,
    'fn.poly.division.lesson.explain':
      'Si a est un zéro, alors (x − a) est un facteur de p. Pour {p}, on a {test}. Tu peux donc diviser p par (x − 1), comme pour la division écrite.',
    'fn.poly.division.lesson.horner': `C’est plus court avec le schéma de Horner. Écris les coefficients 1, −6, 11, −6. Reprends le 1, multiplie par 1 et ajoute au nombre suivant${NBSP}: 1, −5, 6, 0. Le dernier nombre est le reste, les autres donnent {eq}.`,
    'fn.poly.division.lesson.practice': 'À toi.',
    'fn.poly.summary.h-power': 'Fonctions puissance',
    'fn.poly.summary.power': `f(x) = xⁿ avec un nombre entier n. Tous les graphes passent par (1 | 1). Un exposant négatif signifie «${NNBSP}1 divisé par${NNBSP}»${NBSP}:`,
    'fn.poly.summary.symmetry': `Exposant pair${NBSP}: symétrique par rapport à l’axe des ordonnées, f(−x) = f(x). Exposant impair${NBSP}: symétrique par rapport à l’origine, f(−x) = −f(x). Si n est négatif, f n’est pas définie en 0, et f(x) → 0 pour x → ±∞.`,
    'fn.poly.summary.picture':
      'y = x² (symétrique par rapport à l’axe des ordonnées) et y = x³ (symétrique par rapport à l’origine).',
    'fn.poly.summary.h-transform': 'Décaler, étirer, réfléchir des graphes',
    'fn.poly.summary.transform': `Suis un point${NBSP}: x d’abord divisé par b, puis plus c${NBSP}; y d’abord multiplié par a, puis plus d. x − c décale vers la droite. Un a négatif réfléchit par rapport à l’axe x, un b négatif par rapport à l’axe y.`,
    'fn.poly.summary.h-zeros': 'Zéros de polynômes',
    'fn.poly.summary.zeros': `Factorise et utilise${NBSP}: un produit est nul lorsqu’un facteur est nul. Mets x en évidence, ne divise jamais par x.`,
    'fn.poly.summary.biquad': `Équation bicarrée (seulement x⁴ et x²)${NBSP}: pose u = x², résous par rapport à u et reviens à x${NBSP}: chaque u positif donne deux zéros. Un zéro double${NBSP}: le graphe touche l’axe x, sans changement de signe. Degré n${NBSP}: au plus n zéros.`,
    'fn.poly.summary.h-division': 'Division de polynômes',
    'fn.poly.summary.division': `Devine un zéro a parmi les diviseurs du terme constant, divise par (x − a), en écrivant la division ou avec le schéma de Horner, et résous ce qui reste${NBSP}:`,
    'fn.poly.summary.word.power': 'Fonction puissance',
    'fn.poly.summary.word.power.meaning': 'f(x) = xⁿ avec un nombre entier n.',
    'fn.poly.summary.word.even-odd': 'Fonction paire / impaire',
    'fn.poly.summary.word.even-odd.meaning': `Paire${NBSP}: f(−x) = f(x), symétrique par rapport à l’axe des ordonnées. Impaire${NBSP}: f(−x) = −f(x), symétrique par rapport à l’origine.`,
    'fn.poly.summary.word.polynomial': 'Polynôme',
    'fn.poly.summary.word.polynomial.meaning':
      'Une somme de puissances de x avec des nombres devant.',
    'fn.poly.summary.word.degree': 'Degré',
    'fn.poly.summary.word.degree.meaning': 'Le plus grand exposant de x dans le polynôme.',
    'fn.poly.summary.word.zero': 'Zéro',
    'fn.poly.summary.word.zero.meaning': 'Un x tel que p(x) = 0.',
    'fn.poly.summary.word.multiplicity': 'Multiplicité',
    'fn.poly.summary.word.multiplicity.meaning':
      'Le nombre de fois que le facteur (x − a) apparaît.',
    'fn.poly.summary.word.biquadratic': 'Équation bicarrée',
    'fn.poly.summary.word.biquadratic.meaning': 'Une équation avec seulement x⁴, x² et un nombre.',
    'fn.poly.summary.word.division': 'Division de polynômes, schéma de Horner',
    'fn.poly.summary.word.division.meaning':
      'Diviser un polynôme par (x − a), en écrivant la division ou avec le schéma court.',
    'fn.poly.use.box.who': 'En bricolage',
    'fn.poly.use.box.said':
      'Dans un carton de 30 cm × 20 cm, tu découpes à chaque coin un carré de côté x et tu plies une boîte ouverte. Son volume est x · (30 − 2x) · (20 − 2x), un polynôme de degré 3. Pour x = 4 cm, cela fait 4 · 22 · 12 = 1056 cm³.',
    'fn.poly.use.box.side': 'Côté x en cm',
    'fn.poly.use.box.volume': 'Volume',
    'fn.poly.use.beam.who': 'Charpentière CFC ou charpentier CFC',
    'fn.poly.use.beam.said':
      'La flexion d’une poutre sous une charge au milieu croît avec la puissance trois de la portée. Une portée deux fois plus grande donne donc une flexion 2³ = 8 fois plus grande. C’est pourquoi une plus grande portée exige une poutre nettement plus forte.',
    'fn.poly.use.beam.factor': 'Portée, multiple de la portée initiale',
    'fn.poly.use.beam.deflection': 'Flexion, multiple de la flexion initiale',
    'fn.poly.use.light.who': 'En physique',
    'fn.poly.use.light.said':
      'La luminosité d’une lampe diminue avec la distance r comme 1/r², une fonction puissance à exposant négatif. À une distance double, il en reste un quart, à une distance triple un neuvième.',
    'fn.poly.use.light.distance': 'Distance r en m',
    'fn.poly.use.light.intensity': 'Luminosité, comparée à 1 m de distance',
    'fn.poly.use.later.who': 'Plus loin en mathématiques',
    'fn.poly.use.later.said':
      'Tu auras de nouveau besoin du décalage et de l’étirement pour les graphes du sinus et du cosinus. Les zéros et la division de polynômes sont la première étape de l’étude de fonction, et la dérivée de xⁿ est le début du calcul différentiel.',
  },
  'it-CH': {
    'fn.power.prompt.value': 'È data {f}. Calcola {at}.',
    'fn.power.prompt.point': 'Quale punto si trova sul grafico di {f}?',
    'fn.power.prompt.symmetry-words':
      'Il grafico di f è {parity, select, even {simmetrico rispetto all’asse y} other {simmetrico rispetto all’origine}}. Vale f({a}) = {fa}. Determina {at}.',
    'fn.power.prompt.symmetry-power':
      'È data {f} con un numero k ≠ 0. Vale f({a}) = {fa}. Determina {at}.',
    'fn.power.prompt.limit':
      'È data {f}. Come si comporta f(x) per {toward, select, plus {x → +∞} minus {x → −∞} zero {x → 0} zero-right {x → 0 con x > 0} other {x → 0 con x < 0}}?',
    'fn.power.option.limit': '{to, select, plus {f(x) → +∞} minus {f(x) → −∞} other {f(x) → 0}}',
    'fn.power.prompt.match': '{text} Quale termine è adatto?',
    'fn.power.describe.shape':
      '{cls, select, even-pos {Il grafico è simmetrico rispetto all’asse y e passa per l’origine.} odd-pos {Il grafico è simmetrico rispetto all’origine e passa per l’origine.} even-neg {Il grafico è simmetrico rispetto all’asse y, e f non è definita in x = 0.} other {Il grafico è simmetrico rispetto all’origine, e f non è definita in x = 0.}}',
    'fn.power.describe.limits':
      '{cls, select, even-pos {Per x → +∞ e per x → −∞ vale f(x) → +∞.} odd-pos {Per x → −∞ vale f(x) → −∞, per x → +∞ vale f(x) → +∞.} even-neg {Per ogni x ≠ 0 è f(x) > 0, e per x → ±∞ vale f(x) → 0.} other {Per x < 0 è f(x) < 0, per x > 0 è f(x) > 0, e per x → ±∞ vale f(x) → 0.}}',
    'fn.power.step.insert': 'Sostituisci x = {a} in {f}.',
    'fn.power.step.negative':
      'Un esponente negativo significa «1 diviso la potenza». Non rende negativo il valore.',
    'fn.power.step.sign':
      '{parity, select, even {L’esponente è pari: il meno scompare, il risultato è positivo.} other {L’esponente è dispari: il meno resta, il risultato è negativo.}}',
    'fn.power.step.value': 'Il valore è {value}.',
    'fn.power.step.check':
      'Sostituisci l’ascissa di ogni punto nel termine e confronta con l’ordinata.',
    'fn.power.step.on-graph': 'Solo {p} è adatto:',
    'fn.power.step.parity':
      'L’esponente {n} è {parity, select, even {pari: f è simmetrica rispetto all’asse y.} other {dispari: f è simmetrica rispetto all’origine.}} Il fattore k non cambia nulla.',
    'fn.power.step.mirror':
      '{parity, select, even {Simmetria rispetto all’asse y significa f(−x) = f(x): in −x il valore è uguale.} other {Simmetria rispetto all’origine significa f(−x) = −f(x): in −x il valore ha il segno opposto.}}',
    'fn.power.step.symmetry-result': 'Quindi vale {eq}.',
    'fn.power.step.limit-pos':
      '{pow} ha un esponente positivo: per |x| grandi i valori diventano enormi. {parity, select, even {L’esponente è pari, i valori non sono mai negativi.} other {L’esponente è dispari, i valori hanno il segno di x.}}',
    'fn.power.step.limit-neg':
      '{pow} è 1 diviso {den}. {toward, select, plus {Se x diventa grande, il denominatore diventa grande e la frazione tende a 0.} minus {Se x diventa molto negativo, il valore assoluto del denominatore diventa grande e la frazione tende a 0.} other {Vicino a 0 il denominatore è minuscolo, il valore assoluto della frazione diventa enorme.}}',
    'fn.power.step.limit-parity':
      '{parity, select, even {L’esponente di {den} è pari: il denominatore è positivo, anche per x < 0.} other {L’esponente di {den} è dispari: il denominatore ha il segno di x.}}',
    'fn.power.step.limit-k':
      '{sign, select, pos {Il fattore {k} è positivo e non cambia la direzione.} other {Il fattore {k} è negativo: inverte il segno, da +∞ diventa −∞ e viceversa.}}',
    'fn.poly.entries': 'Nei campi: {entries}.',
    'fn.poly.point': '({x} | {y})',
    'fn.power.step.limit-result':
      'Quindi f(x) → {to, select, plus {+∞} minus {−∞} other {0}} per {toward, select, plus {x → +∞} minus {x → −∞} zero {x → 0} zero-right {x → 0 con x > 0} other {x → 0 con x < 0}}.',
    'fn.power.step.match-parity':
      '{cls, select, even-pos {La descrizione è adatta a un esponente pari: f(−x) = f(x).} even-neg {La descrizione è adatta a un esponente pari: f(−x) = f(x).} other {La descrizione è adatta a un esponente dispari: f(−x) = −f(x).}}',
    'fn.power.step.match-sign':
      '{cls, select, even-pos {f è definita in 0 e cresce per |x| grandi: l’esponente è positivo.} odd-pos {f è definita in 0 e cresce per |x| grandi: l’esponente è positivo.} other {f non è definita in 0 e tende a 0 per |x| grandi: l’esponente è negativo.}}',
    'fn.power.step.match-result': 'Questo è adatto a {f}.',
    'fn.power.hint.negative': 'Un esponente negativo significa «1 diviso»: x⁻ⁿ = 1 : xⁿ.',
    'fn.power.hint.fraction':
      'Calcola prima la potenza con l’esponente positivo. Poi prendi 1 diviso il risultato.',
    'fn.power.hint.insert': 'Sostituisci il numero tra parentesi, anche il meno.',
    'fn.power.hint.sign':
      'Un esponente pari fa scomparire il meno, un esponente dispari lo lascia.',
    'fn.power.hint.check': 'Sostituisci l’ascissa nel termine. Esce l’ordinata?',
    'fn.power.hint.parity': 'Il grafico è simmetrico rispetto all’asse y o rispetto all’origine?',
    'fn.power.hint.mirror': 'Esponente pari: f(−x) = f(x). Esponente dispari: f(−x) = −f(x).',
    'fn.power.hint.limit':
      'Se l’esponente è positivo, per |x| grandi i valori diventano enormi. Se è negativo, diventano minuscoli.',
    'fn.power.hint.try': 'Prova un numero, per esempio x = 10, x = −10 o x = 0,1.',
    'fn.power.hint.match-parity':
      'Simmetrico rispetto all’asse y: esponente pari. Simmetrico rispetto all’origine: esponente dispari.',
    'fn.power.hint.match-sign': 'Non definita in 0: l’esponente è negativo.',
    'fn.power.feedback.negative-exponent-negative':
      'Un esponente negativo non rende negativo il valore. Significa «1 diviso»: 2⁻³ = 1 : 2³ = 1/8.',
    'fn.power.feedback.odd-even-sign':
      'Attenzione al meno: (−2)⁴ = (−2) · (−2) · (−2) · (−2) = 16. Con un esponente pari il meno scompare.',
    'fn.power.feedback.symmetry-wrong':
      'Hai scambiato le simmetrie. Esponente pari: simmetrico rispetto all’asse y, f(−x) = f(x). Esponente dispari: simmetrico rispetto all’origine, f(−x) = −f(x).',
    'fn.power.lesson.explain':
      'Qui vedi {sq} e {cube}. Entrambe passano per (0 | 0) e (1 | 1). In x = −1 la parabola è in 1, l’altra curva in −1.',
    'fn.power.lesson.sign':
      'Il motivo: {rule}. Se n è pari, (−1)ⁿ = 1: il grafico è simmetrico rispetto all’asse y. Se n è dispari, (−1)ⁿ = −1: il grafico è simmetrico rispetto all’origine.',
    'fn.power.lesson.negative':
      'Esponenti negativi: {rule}, per esempio {value}. In x = 0 non è definita. I due assi sono asintoti.',
    'fn.power.lesson.practice': 'Ora tocca a te.',
    'fn.transform.prompt.point':
      'Dal grafico di {f} si ottiene il grafico di {g}. Il punto {p} si trova sul grafico di f. Dove va a finire?',
    'fn.transform.prompt.read':
      'Il grafico di {g} si ottiene dal grafico di {f}. Dove va a finire il punto {p}?',
    'fn.transform.prompt.find':
      'Sono date {f} e {g}. Il punto {p} di f va così in {image}. Determina {unknown}.',
    'fn.transform.step.params': 'Leggi: a = {a}, b = {b}, c = {c}, d = {d}.',
    'fn.transform.step.params-known': 'Sono dati a = {a} e b = {b}.',
    'fn.transform.step.read': '{g} ha la forma a · f(x − c) + d con {f}.',
    'fn.transform.step.x': 'Ascissa: prima dividere per b, poi aggiungere c:',
    'fn.transform.step.y': 'Ordinata: prima moltiplicare per a, poi aggiungere d:',
    'fn.transform.step.image': 'Il punto immagine è {p}.',
    'fn.transform.step.find-c': 'Per l’ascissa vale x′ = x : b + c:',
    'fn.transform.step.find-d': 'Per l’ordinata vale y′ = a · y + d:',
    'fn.transform.step.solved': 'Quindi {eq}, cioè {value}.',
    'fn.transform.hint.inside':
      'Ciò che sta tra parentesi agisce su x, e al contrario: x − 3 sposta a destra.',
    'fn.transform.hint.rule': 'Un punto (x | y) va in (x : b + c | a · y + d).',
    'fn.transform.hint.read':
      'Per quale x la parentesi vale 0? Quale numero sta davanti, quale dietro?',
    'fn.transform.hint.solve': 'Sostituisci i numeri nella regola e risolvi rispetto a {unknown}.',
    'fn.transform.feedback.shift-sign':
      'Attenzione alla direzione: f(x − 3) sposta a destra, perché x − 3 = 0 in x = 3. Se tra parentesi c’è un meno, c è positivo.',
    'fn.transform.feedback.b-multiplied':
      'Il fattore b tra parentesi agisce al contrario: f(2x) raggiunge lo stesso valore già a metà di x. Dividi l’ascissa per b.',
    'fn.transform.feedback.order-ad':
      'Prima dilatare, poi spostare: y′ = a · y + d, non a · (y + d).',
    'fn.transform.feedback.inner-shift-unscaled':
      'In b(x − c) la c è tra parentesi: dividi prima x per b, poi aggiungi c. Non x + c : b.',
    'fn.transform.lesson.explain':
      'Come cambia {g} il grafico di f? Segui un punto (x | y) di f: va in (x : b + c | a · y + d). Il grafico è fatto di tali punti.',
    'fn.transform.lesson.inside':
      'In {shifted} la parentesi vale 0 per {zero}, cioè in x = 3: il grafico si sposta di 3 verso destra, non verso sinistra.',
    'fn.transform.lesson.order':
      'In {g} con f(x) = x³ si ha a = ½, b = 2, c = −1 e d = −3. Il punto (2 | 8): x prima diviso per 2, poi −1; y prima per ½, poi −3. Va in (0 | 1).',
    'fn.transform.lesson.practice': 'Ora tocca a te.',
    'fn.poly.zeros.prompt.all':
      'È dato {p}. Determina tutti gli zeri. Indicali in ordine di grandezza, il più piccolo per primo.',
    'fn.poly.zeros.prompt.named':
      'È dato {p}. Determina lo zero {which, select, smallest {più piccolo} other {più grande}}.',
    'fn.poly.zeros.prompt.count': 'È dato {p}. Quanti zeri ha p?',
    'fn.poly.zeros.prompt.distinct': 'È dato {p}. Quanti zeri diversi ha p?',
    'fn.poly.zeros.prompt.sign-changes': 'È dato {p}. In quanti zeri p cambia segno?',
    'fn.poly.zeros.prompt.sign-at': 'È dato {p}. p cambia segno in {at}?',
    'fn.poly.zeros.option.yes-no':
      '{v, select, yes {Sì, il grafico taglia lì l’asse x.} other {No, il grafico lì tocca soltanto l’asse x.}}',
    'fn.poly.zeros.prompt.max':
      'È dato {p}. Quanti zeri può avere al massimo un polinomio del grado di p?',
    'fn.poly.zeros.prompt.min':
      'È dato {p}. Quanti zeri deve avere al minimo un polinomio del grado di p?',
    'fn.poly.zeros.prompt.end':
      'È dato {p}. I valori p(x) per {toward, select, plus {x positivi molto grandi} other {x negativi molto grandi}} sono positivi o negativi?',
    'fn.poly.zeros.option.sign': '{s, select, pos {positivi} other {negativi}}',
    'fn.poly.zeros.step.zero': 'Zeri: poni p(x) = 0, quindi {eq}.',
    'fn.poly.zeros.step.product': 'Un prodotto è 0 se un fattore è 0.',
    'fn.poly.zeros.step.factor':
      '{eq} dà {sol}{mult, select, single {.} double {, uno zero doppio.} other {, uno zero triplo.}}',
    'fn.poly.zeros.step.factor-x':
      'Il fattore {f} dà {sol}{mult, select, single {.} double {, uno zero doppio.} other {, uno zero triplo.}}',
    'fn.poly.zeros.step.common': 'Raccogli x: {eq}.',
    'fn.poly.zeros.step.x-zero':
      'Il fattore x dà lo zero x = 0. Non dividere per x, altrimenti si perde.',
    'fn.poly.zeros.step.quad':
      'La parentesi: {eq} {kind, select, none {non ha soluzioni.} one {ha solo la soluzione x = {a}.} other {ha le soluzioni x = {a} e x = {b}.}}',
    'fn.poly.zeros.step.substitute': 'Poni u = x². L’equazione diventa quadratica: {eq}.',
    'fn.poly.zeros.step.u': 'Le sue soluzioni sono {a} e {b}.',
    'fn.poly.zeros.step.back':
      'Di nuovo a x: {eq} {sign, select, pos {dà x = {root} e x = −{root}.} zero {dà solo x = 0.} other {non ha soluzioni.}}',
    'fn.poly.zeros.step.list': 'Gli zeri sono {items} e {last}.',
    'fn.poly.zeros.step.named':
      'Lo zero {which, select, smallest {più piccolo} other {più grande}} è {eq}.',
    'fn.poly.zeros.step.count': 'Numero di zeri: {count}.',
    'fn.poly.zeros.step.distinct': 'Zeri diversi: {count}. Uno zero multiplo conta una volta sola.',
    'fn.poly.zeros.step.sign-rule':
      'In uno zero di molteplicità dispari il segno cambia, in uno zero di molteplicità pari no.',
    'fn.poly.zeros.step.sign-changes':
      'Zeri di molteplicità dispari: {count}. Tante volte p cambia segno.',
    'fn.poly.zeros.step.sign-at':
      'Lo zero {at} è {mult, select, single {semplice} double {doppio} other {triplo}}: {change, select, yes {lì p cambia segno.} other {lì p non cambia segno, il grafico tocca l’asse x.}}',
    'fn.poly.zeros.step.degree': 'La potenza più alta è {pow}: p ha grado {n}.',
    'fn.poly.zeros.step.max': 'Un polinomio di grado {n} ha al massimo {n} zeri.',
    'fn.poly.zeros.step.min':
      '{parity, select, odd {Il grado è dispari: le estremità del grafico vanno in direzioni opposte, deve tagliare l’asse x. Quindi almeno 1 zero.} other {Il grado è pari: entrambe le estremità vanno nella stessa direzione, il grafico può stare tutto sopra o sotto l’asse x. Quindi almeno 0 zeri.}}',
    'fn.poly.zeros.step.lead':
      'Per |x| molto grandi il termine di grado più alto {lead} determina il segno.',
    'fn.poly.zeros.step.end':
      '{where, select, plus {Per x positivi grandi la potenza è positiva.} minus-even {Per x negativi grandi la potenza è positiva, perché l’esponente è pari.} other {Per x negativi grandi la potenza è negativa, perché l’esponente è dispari.}} Con il fattore davanti i valori sono {sign, select, pos {positivi} other {negativi}}.',
    'fn.poly.zeros.hint.bracket': 'Per quale x una parentesi vale 0?',
    'fn.poly.zeros.hint.product': 'Un prodotto è 0 se un fattore è 0. Ogni parentesi dà uno zero.',
    'fn.poly.zeros.hint.common': 'Tutti i termini contengono x: raccogli x.',
    'fn.poly.zeros.hint.keep-zero': 'Non dividere per x: il fattore x dà lo zero 0.',
    'fn.poly.zeros.hint.substitute': 'Poni u = x². Così hai un’equazione quadratica in u.',
    'fn.poly.zeros.hint.back': 'Di nuovo a x: x² = u dà x = √u e x = −√u, se u è positivo.',
    'fn.poly.zeros.hint.multiplicity':
      'Quante volte compare ogni parentesi? Questa è la molteplicità.',
    'fn.poly.zeros.hint.sign':
      'Molteplicità dispari: il segno cambia. Molteplicità pari: nessun cambio.',
    'fn.poly.zeros.hint.lead': 'Per |x| molto grandi conta solo il termine di grado più alto.',
    'fn.poly.zeros.hint.end': 'Con un esponente pari la potenza è positiva anche per x negativi.',
    'fn.poly.zeros.hint.degree': 'Il grado è l’esponente più alto di x.',
    'fn.poly.zeros.hint.ends':
      'Un polinomio di grado n ha al massimo n zeri. Se il grado è dispari, le estremità vanno in direzioni opposte.',
    'fn.poly.zeros.feedback.divide-by-x':
      'Hai diviso per x e così hai perso lo zero 0. Raccogli x: x · (…) = 0 dà anche x = 0.',
    'fn.poly.zeros.feedback.factor-sign':
      'Attenzione al segno: x − 3 = 0 in x = 3, x + 2 = 0 in x = −2. Lo zero ha il segno opposto al numero tra parentesi.',
    'fn.poly.zeros.feedback.biquad-no-back':
      '{u} è una soluzione per u = x². Torna a x: x² = {u} dà due valori per x.',
    'fn.poly.zeros.feedback.biquad-one-root': 'Ogni u positivo dà due zeri: x = √u e x = −√u.',
    'fn.poly.zeros.feedback.multiplicity-count':
      'Hai contato le parentesi. Uno zero doppio è un solo zero: (x − 1)² dà solo x = 1.',
    'fn.poly.zeros.feedback.double-sign-change':
      'In uno zero doppio c’è un quadrato, e un quadrato non è mai negativo. Il grafico tocca soltanto l’asse x, il segno resta.',
    'fn.poly.zeros.feedback.end-sign':
      'Attenzione al meno: con un esponente pari la potenza è positiva anche per x negativi.',
    'fn.poly.zeros.lesson.explain':
      'Un prodotto è 0 se un fattore è 0. In {p} ogni parentesi dà uno zero: x = 3, x = −2 e x = 5. Fai attenzione al segno: x + 2 = 0 in x = −2.',
    'fn.poly.zeros.lesson.common':
      'Senza parentesi scomponi prima in fattori. Tutti i termini contengono x: {eq}. Quindi x = 0, x = 2 e x = −2. Non dividere mai per x, altrimenti perdi lo zero 0.',
    'fn.poly.zeros.lesson.multiplicity':
      'In {p} la parentesi (x − 1) compare due volte: x = 1 è uno zero doppio. Lì il grafico tocca soltanto l’asse x, senza cambio di segno. In x = −2 lo taglia.',
    'fn.poly.zeros.lesson.substitute':
      'In {eq} compaiono solo x⁴ e x². Poni u = x²: {u}. È un’equazione quadratica con le soluzioni u = 1 e u = 4.',
    'fn.poly.zeros.lesson.back':
      'Di nuovo a x: {one} dà x = 1 e x = −1, {four} dà x = 2 e x = −2. Quindi quattro zeri. Un u negativo non ne darebbe.',
    'fn.poly.zeros.lesson.practice': 'Ora tocca a te.',
    'fn.poly.division.prompt.value': 'È dato {p}. {a} è uno zero? Calcola {at}.',
    'fn.poly.division.prompt.quotient':
      'È dato {p}. Dividi p(x) per {divisor}. Il risultato è {q}. Determina b e c.',
    'fn.poly.division.prompt.guess': 'È dato {p}. Quale di questi numeri è uno zero?',
    'fn.poly.division.prompt.all':
      'È dato {p}. Determina tutti e tre gli zeri. Indicali in ordine di grandezza, il più piccolo per primo.',
    'fn.poly.division.prompt.remainder':
      'È dato {p}. Quale resto r rimane dividendo p(x) per {divisor}?',
    'fn.poly.division.step.insert': 'Sostituisci x = {a}:',
    'fn.poly.division.step.test':
      '{zero, select, yes {p({a}) = 0: {a} è uno zero.} other {p({a}) = {v} non è 0: {a} non è uno zero.}}',
    'fn.poly.division.step.long': 'Divisione tra polinomi: {p} diviso {divisor}.',
    'fn.poly.division.step.round':
      '{lead} diviso x dà {q}. {q} per {divisor} dà {prod}. Sottrai: resta {rest}.',
    'fn.poly.division.step.quotient': 'Il risultato è {eq}.',
    'fn.poly.division.step.divisors': 'Gli zeri interi sono divisori del termine noto {a0}.',
    'fn.poly.division.step.try':
      '{zero, select, yes {x = {a}: p({a}) = 0, è uno zero.} other {x = {a}: p({a}) non è 0.}}',
    'fn.poly.division.step.found': 'Prova i divisori: x = {a} è uno zero.',
    'fn.poly.division.step.quad': 'Ciò che resta è quadratico: {eq}. Questo dà {a} e {b}.',
    'fn.poly.division.step.all': 'Gli zeri sono {a}, {b} e {c}.',
    'fn.poly.division.step.zero-coefficient':
      'Manca una potenza: scrivi il suo coefficiente 0. I coefficienti sono {list}.',
    'fn.poly.division.step.horner':
      'Schema di Horner con a = {a}: riporta il primo numero, moltiplica per a, somma al numero successivo, e così via.',
    'fn.poly.division.step.remainder-rule':
      'Il resto della divisione per {divisor} è il valore p({a}).',
    'fn.poly.division.step.remainder': 'L’ultimo numero è il resto: r = {r}.',
    'fn.poly.division.hint.insert':
      'Sostituisci x con il numero, un numero negativo tra parentesi.',
    'fn.poly.division.hint.zero': 'Se il risultato è 0, il numero è uno zero.',
    'fn.poly.division.hint.long':
      'Dividi sempre il termine di grado più alto per x, moltiplica e sottrai.',
    'fn.poly.division.hint.sign': 'Con x − a calcoli con a, qui con {a}.',
    'fn.poly.division.hint.missing': 'Se manca una potenza, scrivila con il coefficiente 0.',
    'fn.poly.division.hint.divisors':
      'Gli zeri interi dividono il termine noto, il numero senza x.',
    'fn.poly.division.hint.try': 'Sostituisci i numeri finché esce p(x) = 0.',
    'fn.poly.division.hint.chain':
      'Trova uno zero a, dividi per (x − a) e risolvi l’equazione quadratica che resta.',
    'fn.poly.division.hint.remainder': 'Il resto della divisione per (x − a) è p(a).',
    'fn.poly.division.feedback.zero-sign':
      'Attenzione al segno: {eq} in x = {a}. Calcola quindi con {a}.',
    'fn.poly.division.feedback.missing-power':
      'Una potenza mancante conta: scrivi il suo coefficiente 0 nello schema, per esempio 1, 0, −7, 6 per x³ − 7x + 6.',
    'fn.poly.division.feedback.divisors-of-lead':
      'Gli zeri interi dividono il termine noto, il numero senza x. Il coefficiente della potenza più alta qui non aiuta.',
    'fn.poly.division.feedback.factor-sign':
      'Attenzione al segno: x − 3 = 0 in x = 3. Ogni parentesi (x − a) dà lo zero a.',
    'fn.poly.division.lesson.explain':
      'Se a è uno zero, allora (x − a) è un fattore di p. In {p} è {test}. Quindi puoi dividere p per (x − 1), in modo simile alla divisione in colonna.',
    'fn.poly.division.lesson.horner':
      'Più breve con lo schema di Horner. Scrivi i coefficienti 1, −6, 11, −6. Riporta l’1, moltiplica per 1 e somma al numero successivo: 1, −5, 6, 0. L’ultimo numero è il resto, gli altri danno {eq}.',
    'fn.poly.division.lesson.practice': 'Ora tocca a te.',
    'fn.poly.summary.h-power': 'Funzioni potenza',
    'fn.poly.summary.power':
      'f(x) = xⁿ con un numero intero n. Tutti i grafici passano per (1 | 1). Un esponente negativo significa «1 diviso»:',
    'fn.poly.summary.symmetry':
      'Esponente pari: simmetrico rispetto all’asse y, f(−x) = f(x). Esponente dispari: simmetrico rispetto all’origine, f(−x) = −f(x). Se n è negativo, f non è definita in 0, e f(x) → 0 per x → ±∞.',
    'fn.poly.summary.picture':
      'y = x² (simmetrica rispetto all’asse y) e y = x³ (simmetrica rispetto all’origine).',
    'fn.poly.summary.h-transform': 'Spostare, dilatare, riflettere i grafici',
    'fn.poly.summary.transform':
      'Segui un punto: x prima diviso per b, poi più c; y prima per a, poi più d. x − c sposta a destra. Un a negativo riflette rispetto all’asse x, un b negativo rispetto all’asse y.',
    'fn.poly.summary.h-zeros': 'Zeri dei polinomi',
    'fn.poly.summary.zeros':
      'Scomponi in fattori e usa: un prodotto è 0 se un fattore è 0. Raccogli x, non dividere mai per x.',
    'fn.poly.summary.biquad':
      'Biquadratica (solo x⁴ e x²): poni u = x², risolvi rispetto a u e torna a x: ogni u positivo dà due zeri. Uno zero doppio: il grafico tocca l’asse x, senza cambio di segno. Grado n: al massimo n zeri.',
    'fn.poly.summary.h-division': 'Divisione tra polinomi',
    'fn.poly.summary.division':
      'Indovina uno zero a tra i divisori del termine noto, dividi per (x − a), in colonna o con lo schema di Horner, e risolvi il resto:',
    'fn.poly.summary.word.power': 'Funzione potenza',
    'fn.poly.summary.word.power.meaning': 'f(x) = xⁿ con un numero intero n.',
    'fn.poly.summary.word.even-odd': 'Funzione pari / dispari',
    'fn.poly.summary.word.even-odd.meaning':
      'Pari: f(−x) = f(x), simmetrica rispetto all’asse y. Dispari: f(−x) = −f(x), simmetrica rispetto all’origine.',
    'fn.poly.summary.word.polynomial': 'Polinomio',
    'fn.poly.summary.word.polynomial.meaning': 'Una somma di potenze di x con dei numeri davanti.',
    'fn.poly.summary.word.degree': 'Grado',
    'fn.poly.summary.word.degree.meaning': 'L’esponente più alto di x nel polinomio.',
    'fn.poly.summary.word.zero': 'Zero',
    'fn.poly.summary.word.zero.meaning': 'Un x con p(x) = 0.',
    'fn.poly.summary.word.multiplicity': 'Molteplicità',
    'fn.poly.summary.word.multiplicity.meaning': 'Quante volte compare il fattore (x − a).',
    'fn.poly.summary.word.biquadratic': 'Equazione biquadratica',
    'fn.poly.summary.word.biquadratic.meaning': 'Un’equazione con solo x⁴, x² e un numero.',
    'fn.poly.summary.word.division': 'Divisione tra polinomi, schema di Horner',
    'fn.poly.summary.word.division.meaning':
      'Dividere un polinomio per (x − a), in colonna o con lo schema breve.',
    'fn.poly.use.box.who': 'Nel fai da te',
    'fn.poly.use.box.said':
      'Da un cartone di 30 cm × 20 cm ritagli a ogni angolo un quadrato di lato x e pieghi una scatola aperta. Il suo volume è x · (30 − 2x) · (20 − 2x), un polinomio di grado 3. Per x = 4 cm sono 4 · 22 · 12 = 1056 cm³.',
    'fn.poly.use.box.side': 'Lato x in cm',
    'fn.poly.use.box.volume': 'Volume',
    'fn.poly.use.beam.who': 'Carpentiera AFC o carpentiere AFC',
    'fn.poly.use.beam.said':
      'Di quanto una trave si inflette sotto un carico al centro cresce con la terza potenza della luce. Una luce doppia significa quindi 2³ = 8 volte l’inflessione. Per questo una luce più grande richiede una trave molto più robusta.',
    'fn.poly.use.beam.factor': 'Luce, multiplo di quella iniziale',
    'fn.poly.use.beam.deflection': 'Inflessione, multiplo di quella iniziale',
    'fn.poly.use.light.who': 'In fisica',
    'fn.poly.use.light.said':
      'La luminosità di una lampada diminuisce con la distanza r come 1/r², una funzione potenza con esponente negativo. A distanza doppia ne resta un quarto, a distanza tripla un nono.',
    'fn.poly.use.light.distance': 'Distanza r in m',
    'fn.poly.use.light.intensity': 'Luminosità, rispetto a 1 m di distanza',
    'fn.poly.use.later.who': 'Più avanti in matematica',
    'fn.poly.use.later.said':
      'Lo spostamento e la dilatazione ti serviranno di nuovo per i grafici di seno e coseno. Gli zeri e la divisione tra polinomi sono il primo passo dello studio di funzione, e la derivata di xⁿ è l’inizio del calcolo differenziale.',
  },
  en: {
    'fn.power.prompt.value': 'Given {f}. Work out {at}.',
    'fn.power.prompt.point': 'Which point lies on the graph of {f}?',
    'fn.power.prompt.symmetry-words':
      'The graph of f is {parity, select, even {symmetric about the y-axis} other {point symmetric about the origin}}. We know f({a}) = {fa}. Find {at}.',
    'fn.power.prompt.symmetry-power':
      'Let {f} with a number k ≠ 0. We know f({a}) = {fa}. Find {at}.',
    'fn.power.prompt.limit':
      'Given {f}. What does f(x) do as {toward, select, plus {x → +∞} minus {x → −∞} zero {x → 0} zero-right {x → 0 with x > 0} other {x → 0 with x < 0}}?',
    'fn.power.option.limit': '{to, select, plus {f(x) → +∞} minus {f(x) → −∞} other {f(x) → 0}}',
    'fn.power.prompt.match': '{text} Which term fits?',
    'fn.power.describe.shape':
      '{cls, select, even-pos {The graph is symmetric about the y-axis and passes through the origin.} odd-pos {The graph is point symmetric about the origin and passes through the origin.} even-neg {The graph is symmetric about the y-axis, and f is not defined at x = 0.} other {The graph is point symmetric about the origin, and f is not defined at x = 0.}}',
    'fn.power.describe.limits':
      '{cls, select, even-pos {f(x) → +∞ both as x → +∞ and as x → −∞.} odd-pos {f(x) → −∞ as x → −∞, and f(x) → +∞ as x → +∞.} even-neg {f(x) > 0 for every x ≠ 0, and f(x) → 0 as x → ±∞.} other {f(x) < 0 for x < 0, f(x) > 0 for x > 0, and f(x) → 0 as x → ±∞.}}',
    'fn.power.step.insert': 'Put x = {a} into {f}.',
    'fn.power.step.negative':
      'A negative exponent means "1 over the power". It does not make the value negative.',
    'fn.power.step.sign':
      '{parity, select, even {The exponent is even: the minus sign disappears, the result is positive.} other {The exponent is odd: the minus sign stays, the result is negative.}}',
    'fn.power.step.value': 'The value is {value}.',
    'fn.power.step.check':
      'Put the x-coordinate of each point into the term and compare with the y-coordinate.',
    'fn.power.step.on-graph': 'Only {p} fits:',
    'fn.power.step.parity':
      'The exponent {n} is {parity, select, even {even: f is symmetric about the y-axis.} other {odd: f is point symmetric about the origin.}} The factor k does not change that.',
    'fn.power.step.mirror':
      '{parity, select, even {Symmetry about the y-axis means f(−x) = f(x): the value at −x is the same.} other {Point symmetry means f(−x) = −f(x): the value at −x has the opposite sign.}}',
    'fn.power.step.symmetry-result': 'So {eq}.',
    'fn.power.step.limit-pos':
      '{pow} has a positive exponent: for large |x| the values become huge. {parity, select, even {The exponent is even, the values are never negative.} other {The exponent is odd, the values have the sign of x.}}',
    'fn.power.step.limit-neg':
      '{pow} is 1 over {den}. {toward, select, plus {As x grows, the denominator grows and the fraction tends to 0.} minus {As x becomes very negative, the size of the denominator grows and the fraction tends to 0.} other {Near 0 the denominator is tiny, so the size of the fraction becomes huge.}}',
    'fn.power.step.limit-parity':
      '{parity, select, even {The exponent of {den} is even: the denominator is positive, even for x < 0.} other {The exponent of {den} is odd: the denominator has the sign of x.}}',
    'fn.power.step.limit-k':
      '{sign, select, pos {The factor {k} is positive and does not change the direction.} other {The factor {k} is negative: it flips the sign, +∞ becomes −∞ and the other way round.}}',
    'fn.poly.entries': 'In the boxes: {entries}.',
    'fn.poly.point': '({x} | {y})',
    'fn.power.step.limit-result':
      'So f(x) → {to, select, plus {+∞} minus {−∞} other {0}} as {toward, select, plus {x → +∞} minus {x → −∞} zero {x → 0} zero-right {x → 0 with x > 0} other {x → 0 with x < 0}}.',
    'fn.power.step.match-parity':
      '{cls, select, even-pos {The description fits an even exponent: f(−x) = f(x).} even-neg {The description fits an even exponent: f(−x) = f(x).} other {The description fits an odd exponent: f(−x) = −f(x).}}',
    'fn.power.step.match-sign':
      '{cls, select, even-pos {f is defined at 0 and grows for large |x|: the exponent is positive.} odd-pos {f is defined at 0 and grows for large |x|: the exponent is positive.} other {f is not defined at 0 and tends to 0 for large |x|: the exponent is negative.}}',
    'fn.power.step.match-result': 'That fits {f}.',
    'fn.power.hint.negative': 'A negative exponent means "1 over": x⁻ⁿ = 1 : xⁿ.',
    'fn.power.hint.fraction':
      'First work out the power with the positive exponent. Then take 1 over the result.',
    'fn.power.hint.insert': 'Put the number in with brackets, minus sign included.',
    'fn.power.hint.sign': 'An even exponent makes the minus sign disappear, an odd one keeps it.',
    'fn.power.hint.check': 'Put the x-coordinate into the term. Do you get the y-coordinate?',
    'fn.power.hint.parity': 'Is the graph symmetric about the y-axis or about the origin?',
    'fn.power.hint.mirror': 'Even exponent: f(−x) = f(x). Odd exponent: f(−x) = −f(x).',
    'fn.power.hint.limit':
      'With a positive exponent the values become huge for large |x|. With a negative exponent they become tiny.',
    'fn.power.hint.try': 'Try a number, such as x = 10, x = −10 or x = 0.1.',
    'fn.power.hint.match-parity':
      'Symmetric about the y-axis: even exponent. Point symmetric: odd exponent.',
    'fn.power.hint.match-sign': 'Not defined at 0: the exponent is negative.',
    'fn.power.feedback.negative-exponent-negative':
      'A negative exponent does not make the value negative. It means "1 over": 2⁻³ = 1 : 2³ = 1/8.',
    'fn.power.feedback.odd-even-sign':
      'Careful with the minus sign: (−2)⁴ = (−2) · (−2) · (−2) · (−2) = 16. With an even exponent the minus sign disappears.',
    'fn.power.feedback.symmetry-wrong':
      'You mixed up the two symmetries. Even exponent: symmetric about the y-axis, f(−x) = f(x). Odd exponent: point symmetric, f(−x) = −f(x).',
    'fn.power.lesson.explain':
      'Here you see {sq} and {cube}. Both pass through (0 | 0) and (1 | 1). At x = −1 the parabola is at 1, the other curve at −1.',
    'fn.power.lesson.sign':
      'The reason: {rule}. If n is even, (−1)ⁿ = 1: the graph is symmetric about the y-axis. If n is odd, (−1)ⁿ = −1: the graph is point symmetric about the origin.',
    'fn.power.lesson.negative':
      'Negative exponents: {rule}, for example {value}. This is not defined at x = 0. Both axes are asymptotes.',
    'fn.power.lesson.practice': 'Your turn.',
    'fn.transform.prompt.point':
      'The graph of {f} becomes the graph of {g}. The point {p} lies on the graph of f. Where does it go?',
    'fn.transform.prompt.read':
      'The graph of {g} comes from the graph of {f}. Where does the point {p} go?',
    'fn.transform.prompt.find':
      'Let {f} and {g}. The point {p} of f goes to {image}. Find {unknown}.',
    'fn.transform.step.params': 'Read off: a = {a}, b = {b}, c = {c}, d = {d}.',
    'fn.transform.step.params-known': 'Given: a = {a} and b = {b}.',
    'fn.transform.step.read': '{g} has the form a · f(x − c) + d with {f}.',
    'fn.transform.step.x': 'x-coordinate: first divide by b, then add c:',
    'fn.transform.step.y': 'y-coordinate: first multiply by a, then add d:',
    'fn.transform.step.image': 'The image point is {p}.',
    'fn.transform.step.find-c': 'For the x-coordinate, x′ = x : b + c:',
    'fn.transform.step.find-d': 'For the y-coordinate, y′ = a · y + d:',
    'fn.transform.step.solved': 'So {eq}, that is {value}.',
    'fn.transform.hint.inside':
      'What is inside the bracket acts on x, the other way round: x − 3 shifts to the right.',
    'fn.transform.hint.rule': 'A point (x | y) goes to (x : b + c | a · y + d).',
    'fn.transform.hint.read':
      'For which x is the bracket 0? Which number is in front, which one after?',
    'fn.transform.hint.solve': 'Put the numbers into the rule and solve for {unknown}.',
    'fn.transform.feedback.shift-sign':
      'Careful with the direction: f(x − 3) shifts to the right, because x − 3 = 0 at x = 3. A minus sign in the bracket means c is positive.',
    'fn.transform.feedback.b-multiplied':
      'The factor b inside the bracket acts the other way round: f(2x) reaches the same value at half the x. Divide the x-coordinate by b.',
    'fn.transform.feedback.order-ad': 'Stretch first, then shift: y′ = a · y + d, not a · (y + d).',
    'fn.transform.feedback.inner-shift-unscaled':
      'In b(x − c), c is inside the bracket: first divide x by b, then add c. Not x + c : b.',
    'fn.transform.lesson.explain':
      'How does {g} change the graph of f? Follow one point (x | y) of f: it goes to (x : b + c | a · y + d). The graph is made of such points.',
    'fn.transform.lesson.inside':
      'In {shifted} the bracket is 0 for {zero}, that is at x = 3: the graph moves 3 to the right, not to the left.',
    'fn.transform.lesson.order':
      'In {g} with f(x) = x³, a = ½, b = 2, c = −1 and d = −3. The point (2 | 8): x first divided by 2, then −1; y first times ½, then −3. It goes to (0 | 1).',
    'fn.transform.lesson.practice': 'Your turn.',
    'fn.poly.zeros.prompt.all':
      'Given {p}. Find all zeros. Enter them in order of size, the smallest first.',
    'fn.poly.zeros.prompt.named':
      'Given {p}. Find the {which, select, smallest {smallest} other {largest}} zero.',
    'fn.poly.zeros.prompt.count': 'Given {p}. How many zeros does p have?',
    'fn.poly.zeros.prompt.distinct': 'Given {p}. How many different zeros does p have?',
    'fn.poly.zeros.prompt.sign-changes': 'Given {p}. At how many zeros does p change sign?',
    'fn.poly.zeros.prompt.sign-at': 'Given {p}. Does p change sign at {at}?',
    'fn.poly.zeros.option.yes-no':
      '{v, select, yes {Yes, the graph crosses the x-axis there.} other {No, the graph only touches the x-axis there.}}',
    'fn.poly.zeros.prompt.max':
      'Given {p}. At most how many zeros can a polynomial of the same degree as p have?',
    'fn.poly.zeros.prompt.min':
      'Given {p}. At least how many zeros must a polynomial of the same degree as p have?',
    'fn.poly.zeros.prompt.end':
      'Given {p}. Are the values p(x) positive or negative for {toward, select, plus {very large positive x} other {very large negative x}}?',
    'fn.poly.zeros.option.sign': '{s, select, pos {positive} other {negative}}',
    'fn.poly.zeros.step.zero': 'Zeros: set p(x) = 0, that is {eq}.',
    'fn.poly.zeros.step.product': 'A product is 0 if one of its factors is 0.',
    'fn.poly.zeros.step.factor':
      '{eq} gives {sol}{mult, select, single {.} double {, a double zero.} other {, a triple zero.}}',
    'fn.poly.zeros.step.factor-x':
      'The factor {f} gives {sol}{mult, select, single {.} double {, a double zero.} other {, a triple zero.}}',
    'fn.poly.zeros.step.common': 'Factor out x: {eq}.',
    'fn.poly.zeros.step.x-zero':
      'The factor x gives the zero x = 0. Do not divide by x, or it gets lost.',
    'fn.poly.zeros.step.quad':
      'The bracket: {eq} has {kind, select, none {no solution.} one {only the solution x = {a}.} other {the solutions x = {a} and x = {b}.}}',
    'fn.poly.zeros.step.substitute': 'Set u = x². Then the equation is quadratic: {eq}.',
    'fn.poly.zeros.step.u': 'Its solutions are {a} and {b}.',
    'fn.poly.zeros.step.back':
      'Back to x: {eq} {sign, select, pos {gives x = {root} and x = −{root}.} zero {gives only x = 0.} other {has no solution.}}',
    'fn.poly.zeros.step.list': 'The zeros are {items} and {last}.',
    'fn.poly.zeros.step.named':
      'The {which, select, smallest {smallest} other {largest}} zero is {eq}.',
    'fn.poly.zeros.step.count': 'Number of zeros: {count}.',
    'fn.poly.zeros.step.distinct': 'Different zeros: {count}. A multiple zero counts only once.',
    'fn.poly.zeros.step.sign-rule':
      'At a zero of odd multiplicity the sign changes, at a zero of even multiplicity it does not.',
    'fn.poly.zeros.step.sign-changes':
      'Zeros of odd multiplicity: {count}. That is how often p changes sign.',
    'fn.poly.zeros.step.sign-at':
      'The zero {at} is {mult, select, single {simple} double {double} other {triple}}: {change, select, yes {p changes sign there.} other {p does not change sign there, the graph touches the x-axis.}}',
    'fn.poly.zeros.step.degree': 'The highest power is {pow}: p has degree {n}.',
    'fn.poly.zeros.step.max': 'A polynomial of degree {n} has at most {n} zeros.',
    'fn.poly.zeros.step.min':
      '{parity, select, odd {The degree is odd: the ends of the graph go in opposite directions, so it must cross the x-axis. At least 1 zero.} other {The degree is even: both ends go the same way, so the graph can lie entirely above or below the x-axis. At least 0 zeros.}}',
    'fn.poly.zeros.step.lead': 'For very large |x| the highest term {lead} decides the sign.',
    'fn.poly.zeros.step.end':
      '{where, select, plus {For large positive x the power is positive.} minus-even {For large negative x the power is positive, because the exponent is even.} other {For large negative x the power is negative, because the exponent is odd.}} With the factor in front, the values are {sign, select, pos {positive} other {negative}}.',
    'fn.poly.zeros.hint.bracket': 'For which x is a bracket 0?',
    'fn.poly.zeros.hint.product':
      'A product is 0 if one of its factors is 0. Each bracket gives a zero.',
    'fn.poly.zeros.hint.common': 'Every term contains x: factor out x.',
    'fn.poly.zeros.hint.keep-zero': 'Do not divide by x: the factor x gives the zero 0.',
    'fn.poly.zeros.hint.substitute': 'Set u = x². Then you have a quadratic equation in u.',
    'fn.poly.zeros.hint.back': 'Back to x: x² = u gives x = √u and x = −√u if u is positive.',
    'fn.poly.zeros.hint.multiplicity':
      'How often does each bracket appear? That is the multiplicity.',
    'fn.poly.zeros.hint.sign': 'Odd multiplicity: the sign changes. Even multiplicity: no change.',
    'fn.poly.zeros.hint.lead': 'For very large |x| only the highest term counts.',
    'fn.poly.zeros.hint.end': 'With an even exponent the power is positive for negative x too.',
    'fn.poly.zeros.hint.degree': 'The degree is the highest exponent of x.',
    'fn.poly.zeros.hint.ends':
      'A polynomial of degree n has at most n zeros. With an odd degree the ends go in opposite directions.',
    'fn.poly.zeros.feedback.divide-by-x':
      'You divided by x and lost the zero 0. Factor out x instead: x · (…) = 0 also gives x = 0.',
    'fn.poly.zeros.feedback.factor-sign':
      'Careful with the sign: x − 3 = 0 at x = 3, x + 2 = 0 at x = −2. The zero has the opposite sign of the number in the bracket.',
    'fn.poly.zeros.feedback.biquad-no-back':
      '{u} is a solution for u = x². Go back to x: x² = {u} gives two values of x.',
    'fn.poly.zeros.feedback.biquad-one-root':
      'Each positive u gives two zeros: x = √u and x = −√u.',
    'fn.poly.zeros.feedback.multiplicity-count':
      'You counted the brackets. A double zero is only one zero: (x − 1)² gives only x = 1.',
    'fn.poly.zeros.feedback.double-sign-change':
      'At a double zero there is a square, and a square is never negative. The graph only touches the x-axis, the sign stays.',
    'fn.poly.zeros.feedback.end-sign':
      'Careful with the minus sign: with an even exponent the power is positive for negative x too.',
    'fn.poly.zeros.lesson.explain':
      'A product is 0 if one of its factors is 0. In {p} each bracket gives a zero: x = 3, x = −2 and x = 5. Watch the sign: x + 2 = 0 at x = −2.',
    'fn.poly.zeros.lesson.common':
      'Without brackets, factor first. Every term contains x: {eq}. So x = 0, x = 2 and x = −2. Never divide by x, or you lose the zero 0.',
    'fn.poly.zeros.lesson.multiplicity':
      'In {p} the bracket (x − 1) appears twice: x = 1 is a double zero. There the graph only touches the x-axis, without a change of sign. At x = −2 it crosses.',
    'fn.poly.zeros.lesson.substitute':
      'In {eq} only x⁴ and x² appear. Set u = x²: {u}. That is a quadratic equation with the solutions u = 1 and u = 4.',
    'fn.poly.zeros.lesson.back':
      'Back to x: {one} gives x = 1 and x = −1, {four} gives x = 2 and x = −2. So there are four zeros. A negative u would give none.',
    'fn.poly.zeros.lesson.practice': 'Your turn.',
    'fn.poly.division.prompt.value': 'Given {p}. Is {a} a zero? Work out {at}.',
    'fn.poly.division.prompt.quotient':
      'Given {p}. Divide p(x) by {divisor}. The result is {q}. Find b and c.',
    'fn.poly.division.prompt.guess': 'Given {p}. Which of these numbers is a zero?',
    'fn.poly.division.prompt.all':
      'Given {p}. Find all three zeros. Enter them in order of size, the smallest first.',
    'fn.poly.division.prompt.remainder':
      'Given {p}. What remainder r is left when p(x) is divided by {divisor}?',
    'fn.poly.division.step.insert': 'Put in x = {a}:',
    'fn.poly.division.step.test':
      '{zero, select, yes {p({a}) = 0: {a} is a zero.} other {p({a}) = {v} is not 0: {a} is not a zero.}}',
    'fn.poly.division.step.long': 'Polynomial division: {p} divided by {divisor}.',
    'fn.poly.division.step.round':
      '{lead} divided by x gives {q}. {q} times {divisor} gives {prod}. Subtract: {rest} is left.',
    'fn.poly.division.step.quotient': 'The result is {eq}.',
    'fn.poly.division.step.divisors': 'Integer zeros are divisors of the constant term {a0}.',
    'fn.poly.division.step.try':
      '{zero, select, yes {x = {a}: p({a}) = 0, a zero.} other {x = {a}: p({a}) is not 0.}}',
    'fn.poly.division.step.found': 'Try the divisors: x = {a} is a zero.',
    'fn.poly.division.step.quad': 'What is left is quadratic: {eq}. It gives {a} and {b}.',
    'fn.poly.division.step.all': 'The zeros are {a}, {b} and {c}.',
    'fn.poly.division.step.zero-coefficient':
      'A power is missing: write its coefficient 0. The coefficients are {list}.',
    'fn.poly.division.step.horner':
      'Horner scheme with a = {a}: bring down the first number, multiply by a, add to the next number, and so on.',
    'fn.poly.division.step.remainder-rule':
      'The remainder of the division by {divisor} is the value p({a}).',
    'fn.poly.division.step.remainder': 'The last number is the remainder: r = {r}.',
    'fn.poly.division.hint.insert': 'Put the number in for x, a negative number in brackets.',
    'fn.poly.division.hint.zero': 'If the result is 0, the number is a zero.',
    'fn.poly.division.hint.long':
      'Always divide the highest term by x, multiply back and subtract.',
    'fn.poly.division.hint.sign': 'With x − a you work with a, here with {a}.',
    'fn.poly.division.hint.missing': 'If a power is missing, write it with the coefficient 0.',
    'fn.poly.division.hint.divisors':
      'Integer zeros divide the constant term, the number without x.',
    'fn.poly.division.hint.try': 'Put the numbers in until you get p(x) = 0.',
    'fn.poly.division.hint.chain':
      'Find a zero a, divide by (x − a) and solve the quadratic equation that is left.',
    'fn.poly.division.hint.remainder': 'The remainder of the division by (x − a) is p(a).',
    'fn.poly.division.feedback.zero-sign':
      'Careful with the sign: {eq} at x = {a}. So work with {a}.',
    'fn.poly.division.feedback.missing-power':
      'A missing power still counts: write its coefficient 0 in the scheme, for example 1, 0, −7, 6 for x³ − 7x + 6.',
    'fn.poly.division.feedback.divisors-of-lead':
      'Integer zeros divide the constant term, the number without x. The coefficient of the highest power does not help here.',
    'fn.poly.division.feedback.factor-sign':
      'Careful with the sign: x − 3 = 0 at x = 3. Each bracket (x − a) gives the zero a.',
    'fn.poly.division.lesson.explain':
      'If a is a zero, then (x − a) is a factor of p. For {p}, {test}. So you can divide p by (x − 1), much like long division with numbers.',
    'fn.poly.division.lesson.horner':
      'The Horner scheme is shorter. Write down the coefficients 1, −6, 11, −6. Bring down the 1, multiply by 1 and add to the next number: 1, −5, 6, 0. The last number is the remainder, the others give {eq}.',
    'fn.poly.division.lesson.practice': 'Your turn.',
    'fn.poly.summary.h-power': 'Power functions',
    'fn.poly.summary.power':
      'f(x) = xⁿ with an integer n. Every graph passes through (1 | 1). A negative exponent means "1 over":',
    'fn.poly.summary.symmetry':
      'Even exponent: symmetric about the y-axis, f(−x) = f(x). Odd exponent: point symmetric about the origin, f(−x) = −f(x). If n is negative, f is not defined at 0, and f(x) → 0 as x → ±∞.',
    'fn.poly.summary.picture': 'y = x² (symmetric about the y-axis) and y = x³ (point symmetric).',
    'fn.poly.summary.h-transform': 'Shifting, stretching, reflecting graphs',
    'fn.poly.summary.transform':
      'Follow one point: x first divided by b, then plus c; y first times a, then plus d. x − c shifts to the right. A negative a reflects in the x-axis, a negative b in the y-axis.',
    'fn.poly.summary.h-zeros': 'Zeros of polynomials',
    'fn.poly.summary.zeros':
      'Factor and use: a product is 0 if one of its factors is 0. Factor out x, never divide by x.',
    'fn.poly.summary.biquad':
      'Biquadratic (only x⁴ and x²): set u = x², solve for u and go back: each positive u gives two zeros. At a double zero the graph touches the x-axis without a change of sign. Degree n: at most n zeros.',
    'fn.poly.summary.h-division': 'Polynomial division',
    'fn.poly.summary.division':
      'Guess a zero a among the divisors of the constant term, divide by (x − a), by long division or with the Horner scheme, and solve what is left:',
    'fn.poly.summary.word.power': 'power function',
    'fn.poly.summary.word.power.meaning': 'f(x) = xⁿ with an integer n.',
    'fn.poly.summary.word.even-odd': 'even / odd function',
    'fn.poly.summary.word.even-odd.meaning':
      'Even: f(−x) = f(x), symmetric about the y-axis. Odd: f(−x) = −f(x), point symmetric.',
    'fn.poly.summary.word.polynomial': 'polynomial',
    'fn.poly.summary.word.polynomial.meaning': 'A sum of powers of x with numbers in front.',
    'fn.poly.summary.word.degree': 'degree',
    'fn.poly.summary.word.degree.meaning': 'The highest exponent of x in the polynomial.',
    'fn.poly.summary.word.zero': 'zero (root)',
    'fn.poly.summary.word.zero.meaning': 'An x with p(x) = 0.',
    'fn.poly.summary.word.multiplicity': 'multiplicity',
    'fn.poly.summary.word.multiplicity.meaning': 'How often the factor (x − a) appears.',
    'fn.poly.summary.word.biquadratic': 'biquadratic equation',
    'fn.poly.summary.word.biquadratic.meaning': 'An equation with only x⁴, x² and a number.',
    'fn.poly.summary.word.division': 'polynomial division, Horner scheme',
    'fn.poly.summary.word.division.meaning':
      'Dividing a polynomial by (x − a), the long way or with the short scheme.',
    'fn.poly.use.box.who': 'Making things',
    'fn.poly.use.box.said':
      'From a piece of cardboard 30 cm × 20 cm you cut a square of side x from each corner and fold an open box. Its volume is x · (30 − 2x) · (20 − 2x), a polynomial of degree 3. For x = 4 cm it is 4 · 22 · 12 = 1056 cm³.',
    'fn.poly.use.box.side': 'Side x in cm',
    'fn.poly.use.box.volume': 'Volume',
    'fn.poly.use.beam.who': 'Carpenter in training',
    'fn.poly.use.beam.said':
      'How far a beam bends under a load in the middle grows with the cube of its span. Twice the span means 2³ = 8 times the bending. That is why a longer span needs a much stronger beam.',
    'fn.poly.use.beam.factor': 'Span, as a multiple of the original',
    'fn.poly.use.beam.deflection': 'Bending, as a multiple of the original',
    'fn.poly.use.light.who': 'In physics',
    'fn.poly.use.light.said':
      'The brightness of a lamp falls off with the distance r like 1/r², a power function with a negative exponent. At twice the distance a quarter is left, at three times a ninth.',
    'fn.poly.use.light.distance': 'Distance r in m',
    'fn.poly.use.light.intensity': 'Brightness compared with 1 m away',
    'fn.poly.use.later.who': 'Further in mathematics',
    'fn.poly.use.later.said':
      'You will use shifting and stretching again for the graphs of sine and cosine. Zeros and polynomial division are the first step of curve sketching, and the derivative of xⁿ is where calculus starts.',
  },
  rm: {
    'fn.power.prompt.value': 'Considerescha {f}. Quinta {at}.',
    'fn.power.prompt.point': 'Tge punct sa chatta sin il graf da {f}?',
    'fn.power.prompt.symmetry-words':
      'Il graf da f è {parity, select, even {simetric a l’axa y} other {simetric a l’origin}}. Igl è f({a}) = {fa}. Determinescha {at}.',
    'fn.power.prompt.symmetry-power':
      'Considerescha {f} cun in dumber k ≠ 0. Igl è f({a}) = {fa}. Determinescha {at}.',
    'fn.power.prompt.limit':
      'Considerescha {f}. Co sa cumporta f(x) per {toward, select, plus {x → +∞} minus {x → −∞} zero {x → 0} zero-right {x → 0 cun x > 0} other {x → 0 cun x < 0}}?',
    'fn.power.option.limit': '{to, select, plus {f(x) → +∞} minus {f(x) → −∞} other {f(x) → 0}}',
    'fn.power.prompt.match': '{text} Tge term è adattà?',
    'fn.power.describe.shape':
      '{cls, select, even-pos {Il graf è simetric a l’axa y e va tras l’origin.} odd-pos {Il graf è simetric a l’origin e va tras l’origin.} even-neg {Il graf è simetric a l’axa y, e f n’è betg definida tar x = 0.} other {Il graf è simetric a l’origin, e f n’è betg definida tar x = 0.}}',
    'fn.power.describe.limits':
      '{cls, select, even-pos {Per x → +∞ e per x → −∞ vala f(x) → +∞.} odd-pos {Per x → −∞ vala f(x) → −∞, per x → +∞ vala f(x) → +∞.} even-neg {Per tut ils x ≠ 0 è f(x) > 0, e per x → ±∞ vala f(x) → 0.} other {Per x < 0 è f(x) < 0, per x > 0 è f(x) > 0, e per x → ±∞ vala f(x) → 0.}}',
    'fn.power.step.insert': 'Metta x = {a} en {f}.',
    'fn.power.step.negative':
      'In exponent negativ vul dir «1 tras la potenza». El na fa betg negativa la valur.',
    'fn.power.step.sign':
      '{parity, select, even {L’exponent è pèr: Il minus croda davent, il resultat è positiv.} other {L’exponent è impèr: Il minus resta, il resultat è negativ.}}',
    'fn.power.step.value': 'La valur è {value}.',
    'fn.power.step.check':
      'Metta la coordinata x da mintga punct en il term e cumpareglia cun la coordinata y.',
    'fn.power.step.on-graph': 'Be {p} è adattà:',
    'fn.power.step.parity':
      'L’exponent {n} è {parity, select, even {pèr: f è simetrica a l’axa y.} other {impèr: f è simetrica a l’origin.}} Il factur k na mida nagut a quai.',
    'fn.power.step.mirror':
      '{parity, select, even {Simetria a l’axa y vul dir f(−x) = f(x): Tar −x è la valur la medema.} other {Simetria a l’origin vul dir f(−x) = −f(x): Tar −x ha la valur l’auter segn.}}',
    'fn.power.step.symmetry-result': 'Pia vala {eq}.',
    'fn.power.step.limit-pos':
      '{pow} ha in exponent positiv: Per gronds |x| daventan las valurs gigantas. {parity, select, even {L’exponent è pèr, las valurs n’èn mai negativas.} other {L’exponent è impèr, las valurs han il segn da x.}}',
    'fn.power.step.limit-neg':
      '{pow} è 1 tras {den}. {toward, select, plus {Sche x daventa grond, daventa il denominatur grond e la fracziun va encunter 0.} minus {Sche x daventa fitg negativ, daventa la valur absoluta dal denominatur gronda e la fracziun va encunter 0.} other {Datiers da 0 è il denominatur minuscul, la valur absoluta da la fracziun daventa gigianta.}}',
    'fn.power.step.limit-parity':
      '{parity, select, even {L’exponent da {den} è pèr: Il denominatur è positiv, era per x < 0.} other {L’exponent da {den} è impèr: Il denominatur ha il segn da x.}}',
    'fn.power.step.limit-k':
      '{sign, select, pos {Il factur {k} è positiv e na mida betg la direcziun.} other {Il factur {k} è negativ: El enversescha il segn, da +∞ daventa −∞ e viceversa.}}',
    'fn.poly.entries': 'En ils champs: {entries}.',
    'fn.poly.point': '({x} | {y})',
    'fn.power.step.limit-result':
      'Pia f(x) → {to, select, plus {+∞} minus {−∞} other {0}} per {toward, select, plus {x → +∞} minus {x → −∞} zero {x → 0} zero-right {x → 0 cun x > 0} other {x → 0 cun x < 0}}.',
    'fn.power.step.match-parity':
      '{cls, select, even-pos {La descripziun è adattada ad in exponent pèr: f(−x) = f(x).} even-neg {La descripziun è adattada ad in exponent pèr: f(−x) = f(x).} other {La descripziun è adattada ad in exponent impèr: f(−x) = −f(x).}}',
    'fn.power.step.match-sign':
      '{cls, select, even-pos {f è definida tar 0 e crescha per gronds |x|: L’exponent è positiv.} odd-pos {f è definida tar 0 e crescha per gronds |x|: L’exponent è positiv.} other {f n’è betg definida tar 0 e va encunter 0 per gronds |x|: L’exponent è negativ.}}',
    'fn.power.step.match-result': 'Quai è adattà a {f}.',
    'fn.power.hint.negative': 'In exponent negativ vul dir «1 tras»: x⁻ⁿ = 1 : xⁿ.',
    'fn.power.hint.fraction':
      'Quinta l’emprim la potenza cun l’exponent positiv. Lura prenda 1 tras il resultat.',
    'fn.power.hint.insert': 'Metta il dumber en parantesas, era il minus.',
    'fn.power.hint.sign': 'In exponent pèr fa sparair il minus, in exponent impèr al lascha star.',
    'fn.power.hint.check': 'Metta la coordinata x en il term. Resulta la coordinata y?',
    'fn.power.hint.parity': 'È il graf simetric a l’axa y u a l’origin?',
    'fn.power.hint.mirror': 'Exponent pèr: f(−x) = f(x). Exponent impèr: f(−x) = −f(x).',
    'fn.power.hint.limit':
      'Sche l’exponent è positiv, daventan las valurs per gronds |x| gigantas. Sch’el è negativ, daventan ellas minusculas.',
    'fn.power.hint.try': 'Emprova in dumber, per exempel x = 10, x = −10 u x = 0.1.',
    'fn.power.hint.match-parity':
      'Simetric a l’axa y: exponent pèr. Simetric a l’origin: exponent impèr.',
    'fn.power.hint.match-sign': 'Betg definida tar 0: L’exponent è negativ.',
    'fn.power.feedback.negative-exponent-negative':
      'In exponent negativ na fa betg negativa la valur. El vul dir «1 tras»: 2⁻³ = 1 : 2³ = 1/8.',
    'fn.power.feedback.odd-even-sign':
      'Fa attenziun al minus: (−2)⁴ = (−2) · (−2) · (−2) · (−2) = 16. Tar in exponent pèr croda il minus davent.',
    'fn.power.feedback.symmetry-wrong':
      'Ti has barattà las simetrias. Exponent pèr: simetric a l’axa y, f(−x) = f(x). Exponent impèr: simetric a l’origin, f(−x) = −f(x).',
    'fn.power.lesson.explain':
      'Qua vesas ti {sq} e {cube}. Omadus van tras (0 | 0) e (1 | 1). Tar x = −1 è la parabola tar 1, l’autra curva tar −1.',
    'fn.power.lesson.sign':
      'La raschun: {rule}. Sch’n è pèr, è (−1)ⁿ = 1: Il graf è simetric a l’axa y. Sch’n è impèr, è (−1)ⁿ = −1: Il graf è simetric a l’origin.',
    'fn.power.lesson.negative':
      'Exponents negativs: {rule}, per exempel {value}. Tar x = 0 n’è quai betg definì. Las duas axas èn asimptotas.',
    'fn.power.lesson.practice': 'Ussa ti.',
    'fn.transform.prompt.point':
      'Il graf da {g} resulta dal graf da {f}. Il punct {p} sa chatta sin il graf da f. Nua va el?',
    'fn.transform.prompt.read': 'Il graf da {g} resulta dal graf da {f}. Nua va il punct {p}?',
    'fn.transform.prompt.find':
      'Considerescha {f} e {g}. Il punct {p} da f va uschia sin {image}. Determinescha {unknown}.',
    'fn.transform.step.params': 'Leja: a = {a}, b = {b}, c = {c}, d = {d}.',
    'fn.transform.step.params-known': 'Dads èn a = {a} e b = {b}.',
    'fn.transform.step.read': '{g} ha la furma a · f(x − c) + d cun {f}.',
    'fn.transform.step.x': 'Coordinata x: l’emprim dividair tras b, lura adiziunar c:',
    'fn.transform.step.y': 'Coordinata y: l’emprim multiplitgar cun a, lura adiziunar d:',
    'fn.transform.step.image': 'Il punct dal maletg è {p}.',
    'fn.transform.step.find-c': 'Per la coordinata x vala x′ = x : b + c:',
    'fn.transform.step.find-d': 'Per la coordinata y vala y′ = a · y + d:',
    'fn.transform.step.solved': 'Pia {eq}, quai vul dir {value}.',
    'fn.transform.hint.inside':
      'Quai che stat en la parantesa ha effect sin x, ma enviers: x − 3 spusta a dretga.',
    'fn.transform.hint.rule': 'In punct (x | y) va sin (x : b + c | a · y + d).',
    'fn.transform.hint.read':
      'Per tge x è la parantesa 0? Tge dumber stat davant, tge dumber davos?',
    'fn.transform.hint.solve': 'Metta ils dumbers en la regla e schlia tenor {unknown}.',
    'fn.transform.feedback.shift-sign':
      'Fa attenziun a la direcziun: f(x − 3) spusta a dretga, perquai che x − 3 = 0 tar x = 3. Sche en la parantesa stat in minus, è c positiv.',
    'fn.transform.feedback.b-multiplied':
      'Il factur b en la parantesa ha in effect enviers: f(2x) cuntanscha la medema valur gia tar la mesadad da x. Divida la coordinata x tras b.',
    'fn.transform.feedback.order-ad':
      'L’emprim stender, lura spustar: y′ = a · y + d, betg a · (y + d).',
    'fn.transform.feedback.inner-shift-unscaled':
      'En b(x − c) stat c en la parantesa: Divida l’emprim x tras b, lura adiziunescha c. Betg x + c : b.',
    'fn.transform.lesson.explain':
      'Co midada {g} il graf da f? Suondescha in punct (x | y) da f: El va sin (x : b + c | a · y + d). Il graf consista da tals puncts.',
    'fn.transform.lesson.inside':
      'Tar {shifted} è la parantesa 0 per {zero}, pia tar x = 3: Il graf va per 3 a dretga, betg a sanestra.',
    'fn.transform.lesson.order':
      'Tar {g} cun f(x) = x³ è a = ½, b = 2, c = −1 e d = −3. Il punct (2 | 8): x l’emprim tras 2, lura −1; y l’emprim giadas ½, lura −3. El va sin (0 | 1).',
    'fn.transform.lesson.practice': 'Ussa ti.',
    'fn.poly.zeros.prompt.all':
      'Considerescha {p}. Determinescha tut ils puncts zero. Inditgescha els tenor la grondezza, il pli pitschen l’emprim.',
    'fn.poly.zeros.prompt.named':
      'Considerescha {p}. Determinescha il punct zero {which, select, smallest {pli pitschen} other {pli grond}}.',
    'fn.poly.zeros.prompt.count': 'Considerescha {p}. Quants puncts zero ha p?',
    'fn.poly.zeros.prompt.distinct': 'Considerescha {p}. Quants puncts zero differents ha p?',
    'fn.poly.zeros.prompt.sign-changes':
      'Considerescha {p}. Tar quants puncts zero mida p il segn?',
    'fn.poly.zeros.prompt.sign-at': 'Considerescha {p}. Mida p il segn tar {at}?',
    'fn.poly.zeros.option.yes-no':
      '{v, select, yes {Gea, il graf taglia là l’axa x.} other {Na, il graf tutga là be l’axa x.}}',
    'fn.poly.zeros.prompt.max':
      'Considerescha {p}. Quants puncts zero po avair al pli in polinom cun il grad da p?',
    'fn.poly.zeros.prompt.min':
      'Considerescha {p}. Quants puncts zero sto avair al main in polinom cun il grad da p?',
    'fn.poly.zeros.prompt.end':
      'Considerescha {p}. Èn las valurs p(x) per {toward, select, plus {x fitg gronds e positivs} other {x fitg gronds e negativs}} positivas u negativas?',
    'fn.poly.zeros.option.sign': '{s, select, pos {positivas} other {negativas}}',
    'fn.poly.zeros.step.zero': 'Puncts zero: Metta p(x) = 0, pia {eq}.',
    'fn.poly.zeros.step.product': 'In product è 0, sch’in factur è 0.',
    'fn.poly.zeros.step.factor':
      '{eq} dat {sol}{mult, select, single {.} double {, in punct zero dubel.} other {, in punct zero trubel.}}',
    'fn.poly.zeros.step.factor-x':
      'Il factur {f} dat {sol}{mult, select, single {.} double {, in punct zero dubel.} other {, in punct zero trubel.}}',
    'fn.poly.zeros.step.common': 'Metta x ordaifer la parantesa: {eq}.',
    'fn.poly.zeros.step.x-zero':
      'Il factur x dat il punct zero x = 0. Na dividescha betg tras x, auter va el a perder.',
    'fn.poly.zeros.step.quad':
      'La parantesa: {eq} {kind, select, none {n’ha nagina schliaziun.} one {ha be la schliaziun x = {a}.} other {ha las schliaziuns x = {a} e x = {b}.}}',
    'fn.poly.zeros.step.substitute': 'Metta u = x². Lura daventa l’equaziun quadratica: {eq}.',
    'fn.poly.zeros.step.u': 'Las schliaziuns èn {a} e {b}.',
    'fn.poly.zeros.step.back':
      'Enavos tar x: {eq} {sign, select, pos {dat x = {root} e x = −{root}.} zero {dat be x = 0.} other {n’ha nagina schliaziun.}}',
    'fn.poly.zeros.step.list': 'Ils puncts zero èn {items} e {last}.',
    'fn.poly.zeros.step.named':
      'Il punct zero {which, select, smallest {pli pitschen} other {pli grond}} è {eq}.',
    'fn.poly.zeros.step.count': 'Dumber da puncts zero: {count}.',
    'fn.poly.zeros.step.distinct':
      'Puncts zero differents: {count}. In punct zero multipel vala be ina giada.',
    'fn.poly.zeros.step.sign-rule':
      'Tar in punct zero cun multiplicitad impèra mida il segn, tar ina multiplicitad pèra na mida el betg.',
    'fn.poly.zeros.step.sign-changes':
      'Puncts zero cun multiplicitad impèra: {count}. Uschè savens mida p il segn.',
    'fn.poly.zeros.step.sign-at':
      'Il punct zero {at} è {mult, select, single {simpel} double {dubel} other {trubel}}: {change, select, yes {Là mida p il segn.} other {Là na mida p betg il segn, il graf tutga l’axa x.}}',
    'fn.poly.zeros.step.degree': 'La pli auta potenza è {pow}: p ha il grad {n}.',
    'fn.poly.zeros.step.max': 'In polinom dal grad {n} ha al pli {n} puncts zero.',
    'fn.poly.zeros.step.min':
      '{parity, select, odd {Il grad è impèr: Las finas dal graf van en direcziuns opposadas, el stuess tagliar l’axa x. Pia almain 1 punct zero.} other {Il grad è pèr: Omadus las finas van en la medema direcziun, il graf po esser tuttafatg sur u sut l’axa x. Pia almain 0 puncts zero.}}',
    'fn.poly.zeros.step.lead':
      'Per |x| fitg gronds determinescha il term da la pli auta potenza {lead} il segn.',
    'fn.poly.zeros.step.end':
      '{where, select, plus {Per x gronds e positivs è la potenza positiva.} minus-even {Per x gronds e negativs è la potenza positiva, perquai che l’exponent è pèr.} other {Per x gronds e negativs è la potenza negativa, perquai che l’exponent è impèr.}} Cun il factur davant èn las valurs {sign, select, pos {positivas} other {negativas}}.',
    'fn.poly.zeros.hint.bracket': 'Per tge x è ina parantesa 0?',
    'fn.poly.zeros.hint.product':
      'In product è 0, sch’in factur è 0. Mintga parantesa dat in punct zero.',
    'fn.poly.zeros.hint.common': 'Tut ils terms cuntegnan x: Metta x ordaifer la parantesa.',
    'fn.poly.zeros.hint.keep-zero': 'Na dividescha betg tras x: Il factur x dat il punct zero 0.',
    'fn.poly.zeros.hint.substitute': 'Metta u = x². Lura has ti ina equaziun quadratica en u.',
    'fn.poly.zeros.hint.back': 'Enavos tar x: x² = u dat x = √u e x = −√u, sche u è positiv.',
    'fn.poly.zeros.hint.multiplicity':
      'Quant savens cumpara mintga parantesa? Quai è la multiplicitad.',
    'fn.poly.zeros.hint.sign':
      'Multiplicitad impèra: Il segn mida. Multiplicitad pèra: nagina midada.',
    'fn.poly.zeros.hint.lead': 'Per |x| fitg gronds vala be il term da la pli auta potenza.',
    'fn.poly.zeros.hint.end': 'Tar in exponent pèr è la potenza positiva era per x negativs.',
    'fn.poly.zeros.hint.degree': 'Il grad è il pli grond exponent da x.',
    'fn.poly.zeros.hint.ends':
      'In polinom dal grad n ha al pli n puncts zero. Tar in grad impèr van las finas en direcziuns opposadas.',
    'fn.poly.zeros.feedback.divide-by-x':
      'Ti has dividì tras x e uschia pers il punct zero 0. Metta x ordaifer la parantesa: x · (…) = 0 dat era x = 0.',
    'fn.poly.zeros.feedback.factor-sign':
      'Fa attenziun al segn: x − 3 = 0 tar x = 3, x + 2 = 0 tar x = −2. Il punct zero ha l’auter segn che il dumber en la parantesa.',
    'fn.poly.zeros.feedback.biquad-no-back':
      '{u} è ina schliaziun per u = x². Va enavos tar x: x² = {u} dat dus valurs per x.',
    'fn.poly.zeros.feedback.biquad-one-root':
      'Mintga u positiv dat dus puncts zero: x = √u e x = −√u.',
    'fn.poly.zeros.feedback.multiplicity-count':
      'Ti has quintà las parantesas. In punct zero dubel è be in punct zero: (x − 1)² dat be x = 1.',
    'fn.poly.zeros.feedback.double-sign-change':
      'Tar in punct zero dubel stat in quadrat, ed in quadrat n’è mai negativ. Il graf tutga be l’axa x, il segn resta.',
    'fn.poly.zeros.feedback.end-sign':
      'Fa attenziun al minus: Tar in exponent pèr è la potenza positiva era per x negativs.',
    'fn.poly.zeros.lesson.explain':
      'In product è 0, sch’in factur è 0. Tar {p} dat mintga parantesa in punct zero: x = 3, x = −2 e x = 5. Fa attenziun al segn: x + 2 = 0 tar x = −2.',
    'fn.poly.zeros.lesson.common':
      'Senza parantesas factoriseschas ti l’emprim. Tut ils terms cuntegnan x: {eq}. Pia x = 0, x = 2 e x = −2. Na dividescha mai tras x, auter pers ti il punct zero 0.',
    'fn.poly.zeros.lesson.multiplicity':
      'Tar {p} cumpara la parantesa (x − 1) duas giadas: x = 1 è in punct zero dubel. Là tutga il graf be l’axa x, senza midada dal segn. Tar x = −2 la taglia el.',
    'fn.poly.zeros.lesson.substitute':
      'Tar {eq} cumparan be x⁴ e x². Metta u = x²: {u}. Quai è ina equaziun quadratica cun las schliaziuns u = 1 e u = 4.',
    'fn.poly.zeros.lesson.back':
      'Enavos tar x: {one} dat x = 1 e x = −1, {four} dat x = 2 e x = −2. Pia quatter puncts zero. In u negativ na dess nagins.',
    'fn.poly.zeros.lesson.practice': 'Ussa ti.',
    'fn.poly.division.prompt.value': 'Considerescha {p}. È {a} in punct zero? Quinta {at}.',
    'fn.poly.division.prompt.quotient':
      'Considerescha {p}. Dividescha p(x) tras {divisor}. Il resultat è {q}. Determinescha b e c.',
    'fn.poly.division.prompt.guess': 'Considerescha {p}. Tge dumber da quests è in punct zero?',
    'fn.poly.division.prompt.all':
      'Considerescha {p}. Determinescha tut ils trais puncts zero. Inditgescha els tenor la grondezza, il pli pitschen l’emprim.',
    'fn.poly.division.prompt.remainder':
      'Considerescha {p}. Tge rest r resta tar la divisiun da p(x) tras {divisor}?',
    'fn.poly.division.step.insert': 'Metta x = {a}:',
    'fn.poly.division.step.test':
      '{zero, select, yes {p({a}) = 0: {a} è in punct zero.} other {p({a}) = {v} n’è betg 0: {a} n’è nagin punct zero.}}',
    'fn.poly.division.step.long': 'Divisiun da polinoms: {p} dividì tras {divisor}.',
    'fn.poly.division.step.round':
      '{lead} dividì tras x dat {q}. {q} giadas {divisor} dat {prod}. Subtraziun: Resta {rest}.',
    'fn.poly.division.step.quotient': 'Il resultat è {eq}.',
    'fn.poly.division.step.divisors': 'Puncts zero entirs èn divisurs dal term absolut {a0}.',
    'fn.poly.division.step.try':
      '{zero, select, yes {x = {a}: p({a}) = 0, quai è in punct zero.} other {x = {a}: p({a}) n’è betg 0.}}',
    'fn.poly.division.step.found': 'Emprova ils divisurs: x = {a} è in punct zero.',
    'fn.poly.division.step.quad': 'Quai che resta è quadratic: {eq}. Quai dat {a} e {b}.',
    'fn.poly.division.step.all': 'Ils puncts zero èn {a}, {b} e {c}.',
    'fn.poly.division.step.zero-coefficient':
      'Ina potenza manca: Scriva sia coefficient 0 era. Ils coefficients èn {list}.',
    'fn.poly.division.step.horner':
      'Schema da Horner cun a = {a}: Prenda sur l’emprim dumber, multiplitgescha cun a, adiziunescha al proxim dumber, e uschia vinavant.',
    'fn.poly.division.step.remainder-rule':
      'Il rest tar la divisiun tras {divisor} è la valur p({a}).',
    'fn.poly.division.step.remainder': 'L’ultim dumber è il rest: r = {r}.',
    'fn.poly.division.hint.insert': 'Metta il dumber per x, in dumber negativ en parantesas.',
    'fn.poly.division.hint.zero': 'Sch’il resultat è 0, è il dumber in punct zero.',
    'fn.poly.division.hint.long':
      'Dividescha adina il term da la pli auta potenza tras x, multiplitgescha enavos e subtrahescha.',
    'fn.poly.division.hint.sign': 'Tar x − a quintas ti cun a, qua cun {a}.',
    'fn.poly.division.hint.missing': 'Sche ina potenza manca, scriva ella cun il coefficient 0.',
    'fn.poly.division.hint.divisors':
      'Puncts zero entirs dividan il term absolut, il dumber senza x.',
    'fn.poly.division.hint.try': 'Metta ils dumbers, fin ch’i resulta p(x) = 0.',
    'fn.poly.division.hint.chain':
      'Chatta in punct zero a, dividescha tras (x − a) e schlia l’equaziun quadratica che resta.',
    'fn.poly.division.hint.remainder': 'Il rest tar la divisiun tras (x − a) è p(a).',
    'fn.poly.division.feedback.zero-sign':
      'Fa attenziun al segn: Igl è {eq} tar x = {a}. Quinta pia cun {a}.',
    'fn.poly.division.feedback.missing-power':
      'Ina potenza che manca vala era: Scriva ses coefficient 0 en il schema, per exempel 1, 0, −7, 6 per x³ − 7x + 6.',
    'fn.poly.division.feedback.divisors-of-lead':
      'Puncts zero entirs dividan il term absolut, il dumber senza x. Il coefficient da la pli auta potenza n’aida qua betg.',
    'fn.poly.division.feedback.factor-sign':
      'Fa attenziun al segn: x − 3 = 0 tar x = 3. Mintga parantesa (x − a) dat il punct zero a.',
    'fn.poly.division.lesson.explain':
      'Sche a è in punct zero, lura è (x − a) in factur da p. Tar {p} è {test}. Pia pos ti dividair p tras (x − 1), sumegliant a la divisiun scritta.',
    'fn.poly.division.lesson.horner':
      'Pli curt va quai cun il schema da Horner. Scriva ils coefficients 1, −6, 11, −6. Prenda sur l’1, multiplitgescha cun 1 ed adiziunescha al proxim dumber: 1, −5, 6, 0. L’ultim dumber è il rest, ils auters dattan {eq}.',
    'fn.poly.division.lesson.practice': 'Ussa ti.',
    'fn.poly.summary.h-power': 'Funcziuns da potenza',
    'fn.poly.summary.power':
      'f(x) = xⁿ cun in dumber entir n. Tut ils grafs van tras (1 | 1). In exponent negativ vul dir «1 tras»:',
    'fn.poly.summary.symmetry':
      'Exponent pèr: simetric a l’axa y, f(−x) = f(x). Exponent impèr: simetric a l’origin, f(−x) = −f(x). Sch’n è negativ, n’è f betg definida tar 0, e f(x) → 0 per x → ±∞.',
    'fn.poly.summary.picture': 'y = x² (simetrica a l’axa y) e y = x³ (simetrica a l’origin).',
    'fn.poly.summary.h-transform': 'Spustar, stender e spievlar grafs',
    'fn.poly.summary.transform':
      'Suondescha in punct: x l’emprim tras b, lura plus c; y l’emprim giadas a, lura plus d. x − c spusta a dretga. In a negativ spievla a l’axa x, in b negativ a l’axa y.',
    'fn.poly.summary.h-zeros': 'Puncts zero da polinoms',
    'fn.poly.summary.zeros':
      'Factorisescha ed utilisescha: In product è 0, sch’in factur è 0. Metta x ordaifer la parantesa, na dividescha mai tras x.',
    'fn.poly.summary.biquad':
      'Biquadratic (be x⁴ e x²): Metta u = x², schlia tenor u e va enavos: Mintga u positiv dat dus puncts zero. In punct zero dubel: Il graf tutga l’axa x, senza midada dal segn. Grad n: al pli n puncts zero.',
    'fn.poly.summary.h-division': 'Divisiun da polinoms',
    'fn.poly.summary.division':
      'Tschertga in punct zero a tranter ils divisurs dal term absolut, dividescha tras (x − a), scrit u cun il schema da Horner, e schlia il rest:',
    'fn.poly.summary.word.power': 'Funcziun da potenza',
    'fn.poly.summary.word.power.meaning': 'f(x) = xⁿ cun in dumber entir n.',
    'fn.poly.summary.word.even-odd': 'Funcziun pèra / impèra',
    'fn.poly.summary.word.even-odd.meaning':
      'Pèra: f(−x) = f(x), simetrica a l’axa y. Impèra: f(−x) = −f(x), simetrica a l’origin.',
    'fn.poly.summary.word.polynomial': 'Polinom',
    'fn.poly.summary.word.polynomial.meaning': 'Ina summa da potenzas da x cun dumbers davant.',
    'fn.poly.summary.word.degree': 'Grad',
    'fn.poly.summary.word.degree.meaning': 'Il pli grond exponent da x en il polinom.',
    'fn.poly.summary.word.zero': 'Punct zero',
    'fn.poly.summary.word.zero.meaning': 'In x cun p(x) = 0.',
    'fn.poly.summary.word.multiplicity': 'Multiplicitad',
    'fn.poly.summary.word.multiplicity.meaning': 'Quant savens che il factur (x − a) cumpara.',
    'fn.poly.summary.word.biquadratic': 'Equaziun biquadratica',
    'fn.poly.summary.word.biquadratic.meaning': 'Ina equaziun cun be x⁴, x² ed in dumber.',
    'fn.poly.summary.word.division': 'Divisiun da polinoms, schema da Horner',
    'fn.poly.summary.word.division.meaning':
      'Dividair in polinom tras (x − a), scrit u cun il schema curt.',
    'fn.poly.use.box.who': 'Cun bastlar',
    'fn.poly.use.box.said':
      'Or d’in carton da 30 cm × 20 cm taglias ti vi da mintga chantun in quadrat cun la vart x e plegas ina scatla averta. Ses volumen è x · (30 − 2x) · (20 − 2x), in polinom dal grad 3. Per x = 4 cm èn quai 4 · 22 · 12 = 1056 cm³.',
    'fn.poly.use.box.side': 'Vart x en cm',
    'fn.poly.use.box.volume': 'Volumen',
    'fn.poly.use.beam.who': 'Carpentiera AFQ u carpentier AFQ',
    'fn.poly.use.beam.said':
      'Quant ch’ina travetta sa plega sut ina grevezza en il mez crescha cun la terza potenza da la largezza. Ina largezza dubla vul dir pia 2³ = 8 giadas uschè bler plegament. Perquai dovra ina largezza pli gronda ina travetta decisivamain pli stabila.',
    'fn.poly.use.beam.factor': 'Largezza, multipel da l’uriginala',
    'fn.poly.use.beam.deflection': 'Plegament, multipel da l’uriginal',
    'fn.poly.use.light.who': 'En la fisica',
    'fn.poly.use.light.said':
      'La clerezza d’ina glisch sa reducescha cun la distanza r sco 1/r², ina funcziun da potenza cun exponent negativ. Tar la dubla distanza resta in quart, tar la tripla distanza in nonavel.',
    'fn.poly.use.light.distance': 'Distanza r en m',
    'fn.poly.use.light.intensity': 'Clerezza, cumpareglià cun 1 m distanza',
    'fn.poly.use.later.who': 'Pli tard en la matematica',
    'fn.poly.use.later.said':
      'Il spustar ed il stender dovras ti puspè tar ils grafs da sinus e cosinus. Puncts zero e divisiun da polinoms èn l’emprim pass da la discussiun da curvas, e la derivada da xⁿ è l’entschatta dal calculaziun differenziala.',
  },
}
