/**
 * Messages of fn.quadratic (theory.md sections 6, 8, 9 and 11). French NNBSP
 * before ? ! ; and NBSP before :. The set letter is L in German and Romansh,
 * S in French, Italian and English. Romansh is AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'fn.quad.vertex.prompt.point': 'Gegeben ist {f}. Bestimme den Scheitelpunkt S.',
    'fn.quad.vertex.prompt.shape': 'Gegeben ist {f}. Wie sieht die Parabel aus?',
    'fn.quad.vertex.option.shape':
      '{dir, select, up {nach oben geöffnet} other {nach unten geöffnet}}, {width, select, narrow {schmaler} other {breiter}} als die Normalparabel',
    'fn.quad.vertex.prompt.extreme':
      'Gegeben ist {f}. Hat f einen kleinsten oder einen grössten Wert? Welchen?',
    'fn.quad.vertex.option.extreme':
      '{kind, select, min {kleinster Wert} other {grösster Wert}} {value}',
    'fn.quad.vertex.prompt.axis':
      'Die Tabelle zeigt Werte einer quadratischen Funktion f. Wo liegt die Symmetrieachse der Parabel?',
    'fn.quad.vertex.step.bracket':
      'Die Klammer ist 0, wenn {bracket}, also bei {at}. Dort hat f den Wert {v}.',
    'fn.quad.vertex.step.point': 'Der Scheitelpunkt ist S({u} | {v}).',
    'fn.quad.vertex.step.opens':
      '{sign, select, pos {a = {a} ist positiv: Die Parabel ist nach oben geöffnet, S ist der tiefste Punkt.} other {a = {a} ist negativ: Die Parabel ist nach unten geöffnet, S ist der höchste Punkt.}}',
    'fn.quad.vertex.step.width':
      '{width, select, narrow {Der Betrag von a ist {a}, also grösser als 1: Die Parabel ist schmaler als die Normalparabel.} other {Der Betrag von a ist {a}, also kleiner als 1: Die Parabel ist breiter als die Normalparabel.}}',
    'fn.quad.vertex.step.u': 'Die x-Koordinate des Scheitelpunkts:',
    'fn.quad.vertex.step.v': 'Setze u in f ein, das gibt die y-Koordinate:',
    'fn.quad.vertex.step.extreme':
      '{kind, select, min {Der kleinste Wert von f ist {v}.} other {Der grösste Wert von f ist {v}.}}',
    'fn.quad.vertex.step.zeros': 'Aus der Nullstellenform: Die Nullstellen sind {a} und {b}.',
    'fn.quad.vertex.step.midpoint':
      'Der Scheitelpunkt liegt genau in der Mitte zwischen den Nullstellen:',
    'fn.quad.vertex.step.pair': 'Gleiche Werte liegen symmetrisch: f({p}) = f({q}) = {y}.',
    'fn.quad.vertex.step.axis': 'Die Symmetrieachse liegt in der Mitte:',
    'fn.quad.vertex.step.axis-result': 'Die Symmetrieachse ist die Gerade {eq}.',
    'fn.quad.vertex.hint.bracket': 'Für welches x ist die Klammer 0?',
    'fn.quad.vertex.hint.value':
      'Setze die x-Koordinate in f ein. Das gibt die y-Koordinate des Scheitelpunkts.',
    'fn.quad.vertex.hint.formula': 'Die x-Koordinate des Scheitelpunkts ist u = −b : (2a).',
    'fn.quad.vertex.hint.midpoint':
      'Der Scheitelpunkt liegt genau zwischen den beiden Nullstellen.',
    'fn.quad.vertex.hint.table': 'Suche zwei x-Werte mit dem gleichen Funktionswert.',
    'fn.quad.vertex.hint.middle':
      'Die Symmetrieachse liegt genau in der Mitte zwischen diesen beiden x-Werten.',
    'fn.quad.vertex.hint.sign':
      'Ist a positiv oder negativ? Das entscheidet, ob die Parabel nach oben oder nach unten geöffnet ist.',
    'fn.quad.vertex.hint.width': 'Ist der Betrag von a grösser oder kleiner als 1?',
    'fn.quad.vertex.feedback.sign-of-u':
      'Achtung beim Vorzeichen: Die Klammer ist 0, wenn {bracket}, also bei {at}. Die Zahl in der Klammer hat das andere Vorzeichen.',
    'fn.quad.vertex.feedback.minus-b-forgotten':
      'Du hast b : (2a) gerechnet. Die Formel hat ein Minus: u = −b : (2a).',
    'fn.quad.vertex.feedback.a-ignored':
      'Du hast durch 2 geteilt statt durch 2a. Hier ist a = {a}: Teile −b durch 2 · a.',
    'fn.quad.vertex.feedback.y-is-c':
      'c ist der Wert bei {at}, der y-Achsenabschnitt. Die Höhe des Scheitelpunkts ist f(u): Setze u in f ein.',
    'fn.quad.vertex.feedback.completion-not-times-a':
      'Bei der quadratischen Ergänzung steht die Ergänzung in der Klammer mit a = {a} davor. Ziehe sie darum a-mal ab. Kontrolle: Multipliziere die Scheitelpunktform aus.',
    'fn.quad.vertex.lesson.shift':
      '{eq} ist die Normalparabel {std}, verschoben. Wo ist die Klammer 0? Bei {zero}, also bei x = 3. Dort liegt der tiefste Punkt, und der Wert ist −4. Also S(3 | −4).',
    'fn.quad.vertex.lesson.sign':
      'Achtung beim Vorzeichen: Bei {eq} ist die Klammer 0, wenn {zero}, also bei x = −3. Die Parabel ist nach links verschoben: S(−3 | 2).',
    'fn.quad.vertex.lesson.a':
      'Die Zahl {a} vor der Klammer: Ist sie positiv, ist die Parabel nach oben geöffnet, ist sie negativ, nach unten. Ist ihr Betrag grösser als 1, wird die Parabel schmaler, ist er kleiner als 1, breiter.',
    'fn.quad.vertex.lesson.symmetry':
      'Eine Parabel ist symmetrisch. Bei {f} sind f(0) und f(6) beide 5. Die Symmetrieachse liegt in der Mitte: {axis}. Dort ist der Scheitelpunkt: f(3) = −4.',
    'fn.quad.vertex.lesson.complete':
      'Quadratische Ergänzung: Mache aus {part} ein Quadrat. Es ist {square}, also 9 zu viel. Darum gilt {result}. Ein Quadrat ist nie negativ, also ist −4 der kleinste Wert.',
    'fn.quad.vertex.lesson.formula': 'Kurz: {u}. Danach setzt du u in f ein und erhältst v.',
    'fn.quad.vertex.lesson.practice': 'Jetzt du.',
    'fn.quad.zeros.set.letter': 'L',
    'fn.quad.zeros.set.read':
      '{size, select, none {L ist die leere Menge} one {L enthält nur {a}} other {L enthält {a} und {b}}}',
    'fn.quad.zeros.prompt.named':
      'Gegeben ist {f}. Bestimme die {which, select, larger {grössere} other {kleinere}} Nullstelle.',
    'fn.quad.zeros.prompt.set': 'Gegeben ist {f}. Welche Menge enthält genau die Nullstellen?',
    'fn.quad.zeros.prompt.count': 'Gegeben ist {f}. Wie viele Nullstellen hat f?',
    'fn.quad.zeros.option.count':
      '{count, select, none {keine Nullstelle} one {genau eine Nullstelle} other {zwei Nullstellen}}',
    'fn.quad.zeros.prompt.exact':
      'Gegeben ist {f}. Bestimme die {which, select, larger {grössere} other {kleinere}} Nullstelle exakt, mit Wurzel.',
    'fn.quad.zeros.prompt.rounded':
      'Gegeben ist {f}. Bestimme die {which, select, larger {grössere} other {kleinere}} Nullstelle, auf zwei Dezimalen gerundet.',
    'fn.quad.zeros.step.zero': 'Nullstellen: Setze f(x) = 0, also {eq}.',
    'fn.quad.zeros.step.count-vertex':
      'Der Scheitelpunkt S({u} | {v}) liegt {side, select, above {oberhalb der x-Achse} below {unterhalb der x-Achse} other {auf der x-Achse}}, die Parabel ist nach {dir, select, up {oben} other {unten}} geöffnet.',
    'fn.quad.zeros.step.d': 'Die Diskriminante:',
    'fn.quad.zeros.step.count-d':
      '{sign, select, pos {D ist positiv.} neg {D ist negativ.} other {D ist 0.}}',
    'fn.quad.zeros.step.count':
      '{count, select, none {Also hat f keine Nullstelle.} one {Also hat f genau eine Nullstelle.} other {Also hat f zwei Nullstellen.}}',
    'fn.quad.zeros.step.product': 'Ein Produkt ist 0, wenn ein Faktor 0 ist.',
    'fn.quad.zeros.step.factor': '{eq} gibt {sol}.',
    'fn.quad.zeros.step.move-v': 'Bringe v auf die andere Seite: {eq}.',
    'fn.quad.zeros.step.divide-a': 'Teile durch a: {eq}.',
    'fn.quad.zeros.step.root': 'Plus oder minus die Wurzel: {pos} oder {neg}.',
    'fn.quad.zeros.step.two': 'Die Nullstellen sind {a} und {b}.',
    'fn.quad.zeros.step.formula': 'Die Lösungsformel:',
    'fn.quad.zeros.step.formula-root': 'Die Lösungsformel, die Wurzel {root} bleibt stehen:',
    'fn.quad.zeros.step.rounded':
      'Die {which, select, larger {grössere} other {kleinere}} Nullstelle ist {exact}, gerundet {value}.',
    'fn.quad.zeros.step.set': 'Die Menge der Nullstellen ist {set}.',
    'fn.quad.zeros.step.named':
      'Die {which, select, larger {grössere} other {kleinere}} Nullstelle ist {eq}.',
    'fn.quad.zeros.hint.bracket': 'Für welches x wird eine Klammer 0?',
    'fn.quad.zeros.hint.product':
      'Ein Produkt ist 0, wenn ein Faktor 0 ist. Jede Klammer gibt eine Nullstelle.',
    'fn.quad.zeros.hint.zero': 'Setze f(x) = 0 und löse nach der Klammer auf.',
    'fn.quad.zeros.hint.isolate':
      'Bringe v auf die andere Seite und teile durch a. Dann: plus oder minus die Wurzel.',
    'fn.quad.zeros.hint.formula': 'Setze f(x) = 0 und nimm die Lösungsformel.',
    'fn.quad.zeros.hint.d': 'Rechne zuerst die Diskriminante D = b² − 4ac.',
    'fn.quad.zeros.hint.count-vertex':
      'Wo liegt der Scheitelpunkt, und wohin ist die Parabel geöffnet?',
    'fn.quad.zeros.hint.count-d': 'Oder rechne D = b² − 4ac: Das Vorzeichen von D entscheidet.',
    'fn.quad.zeros.feedback.signs-kept':
      'Du hast die Zahlen aus den Klammern abgeschrieben. Frage bei jeder Klammer: Wann ist sie 0? Bei x − 3 ist das x = 3, bei x + 3 ist es x = −3.',
    'fn.quad.zeros.feedback.y-intercept':
      'Das ist {c}, der Wert bei {at}: Dort schneidet die Parabel die y-Achse. Bei einer Nullstelle ist dagegen y = 0.',
    'fn.quad.zeros.feedback.vertex-root-sign':
      'Bringe v zuerst auf die andere Seite: {eq}. Erst dann siehst du, ob die Zahl unter der Wurzel positiv ist.',
    'fn.quad.zeros.feedback.sign-of-u':
      'Achtung beim Vorzeichen in der Klammer: Sie ist 0, wenn {bracket}. Die Nullstellen liegen symmetrisch um diesen Wert.',
    'fn.quad.zeros.feedback.sign-of-b-kept':
      'In der Formel steht −b. Schreibe −b als eigenen Schritt auf: Ist b negativ, ist −b positiv.',
    'fn.quad.zeros.feedback.denominator-a':
      'Unter dem Bruchstrich steht 2a, nicht a. Du hast doppelt so grosse Werte erhalten.',
    'fn.quad.zeros.feedback.half-divided':
      'Der Bruchstrich gilt für den ganzen Zähler: Teile −b und die Wurzel durch 2a.',
    'fn.quad.zeros.lesson.explain':
      'Aus der Nullstellenform liest du die Nullstellen ab. Bei {f} ist eine Klammer 0 für {a} oder {b}. Das sind die Nullstellen.',
    'fn.quad.zeros.lesson.vertex':
      'Aus der Scheitelpunktform: Bei {f} setzt du f(x) = 0 und bringst −4 auf die andere Seite: {sq}. Plus oder minus die Wurzel gibt {a} oder {b}.',
    'fn.quad.zeros.lesson.count':
      'Wie viele Nullstellen? Liegt der Scheitelpunkt unterhalb der x-Achse und die Parabel ist nach oben geöffnet, gibt es zwei. Liegt er auf der x-Achse, eine. Sonst keine.',
    'fn.quad.zeros.lesson.practice': 'Jetzt du.',
    'fn.quad.forms.prompt.to-normal': 'Schreibe {f} in der Normalform.',
    'fn.quad.forms.prompt.to-vertex':
      'Schreibe {f} in der Scheitelpunktform {form}. Gib a, u und v an.',
    'fn.quad.forms.prompt.to-factored': 'Schreibe {f} in der Nullstellenform.',
    'fn.quad.forms.prompt.from-vertex':
      'Eine Parabel hat den Scheitelpunkt S({su} | {sv}) und geht durch P({px} | {py}). Bestimme f(x) in der Normalform.',
    'fn.quad.forms.prompt.from-zeros':
      'Eine Parabel hat die Nullstellen {z1} und {z2} und schneidet die y-Achse bei {c}. Bestimme f(x) in der Normalform.',
    'fn.quad.forms.prompt.which':
      'Du willst {shows, select, intercept {den y-Achsenabschnitt} vertex {den Scheitelpunkt} other {die Nullstellen}} direkt ablesen. Welche Form von f hilft dir dabei?',
    'fn.quad.forms.prompt.fence':
      'Eine Weide liegt an einer Mauer. Die anderen drei Seiten bilden {size} m Zaun. Bei der Breite x hat die Weide die Fläche {eq}. {want, select, place {Bei welcher Breite x ist die Fläche am grössten?} other {Wie gross ist die Fläche höchstens?}}',
    'fn.quad.forms.prompt.price':
      'Ein Modell: Zum Preis p in Franken werden {size} − {k} · p Stück verkauft. Der Umsatz ist {eq}. {want, select, place {Bei welchem Preis ist der Umsatz am grössten?} other {Wie gross ist der Umsatz höchstens?}}',
    'fn.quad.forms.step.result': 'Also {eq}.',
    'fn.quad.forms.step.binomial': 'Binomische Formel: {eq}.',
    'fn.quad.forms.step.times-a': 'Multipliziere die ganze Klammer mit a: {eq}.',
    'fn.quad.forms.step.add-v': 'Addiere {v} zur Zahl ohne x.',
    'fn.quad.forms.step.brackets': 'Multipliziere die Klammern aus: {eq}.',
    'fn.quad.forms.step.times-a-all': 'Multipliziere jeden Summanden mit {a}.',
    'fn.quad.forms.step.u': 'Die x-Koordinate des Scheitelpunkts:',
    'fn.quad.forms.step.v': 'Die y-Koordinate:',
    'fn.quad.forms.step.vertex-form': 'a bleibt gleich: {eq}, also a = {a}, u = {u} und v = {v}.',
    'fn.quad.forms.step.entries': 'In die Felder: {a} a {u} u {v} v.',
    'fn.quad.forms.step.zeros': 'Löse f(x) = 0. Die Nullstellen sind {a} und {b}.',
    'fn.quad.forms.step.check-zero': 'Kontrolle: {eq}.',
    'fn.quad.forms.step.factored': 'a = {a} bleibt vorne: {eq}.',
    'fn.quad.forms.step.ansatz-vertex': 'Ansatz mit dem Scheitelpunkt: {eq}.',
    'fn.quad.forms.step.insert-point': 'Setze den Punkt P ein: {eq}. Das gibt {a}.',
    'fn.quad.forms.step.ansatz-zeros': 'Ansatz mit den Nullstellen: {eq}.',
    'fn.quad.forms.step.insert-zero':
      'Setze x = 0 ein, dort ist f(0) der y-Achsenabschnitt: {eq}. Das gibt {a}.',
    'fn.quad.forms.step.expand': 'Mit a eingesetzt: {eq}. Multipliziere aus.',
    'fn.quad.forms.step.which':
      '{shows, select, intercept {Den y-Achsenabschnitt zeigt die Normalform: Er ist c = f(0).} vertex {Den Scheitelpunkt zeigt die Scheitelpunktform a(x − u)² + v.} other {Die Nullstellen zeigt die Nullstellenform a(x − x₁)(x − x₂).}}',
    'fn.quad.forms.step.which-read':
      '{shows, select, intercept {Hier ist der y-Achsenabschnitt {c}.} vertex {Hier ist der Scheitelpunkt S({u} | {v}).} other {Hier sind die Nullstellen {z1} und {z2}.}}',
    'fn.quad.forms.step.context-zeros': 'Die Funktion ist 0 bei {a} und bei {b}.',
    'fn.quad.forms.step.context-middle': 'Der Scheitelpunkt liegt in der Mitte:',
    'fn.quad.forms.step.fence-max': 'Die grösste Fläche ist {eq} m², bei der Breite {place} m.',
    'fn.quad.forms.step.price-max':
      'Der grösste Umsatz ist {eq} Franken, beim Preis {place} Franken.',
    'fn.quad.forms.hint.binomial':
      'Rechne zuerst das Quadrat der Klammer mit der binomischen Formel aus.',
    'fn.quad.forms.hint.times-a': 'Multipliziere dann jeden Summanden mit a.',
    'fn.quad.forms.hint.brackets': 'Multipliziere zuerst die beiden Klammern aus: jeder mit jedem.',
    'fn.quad.forms.hint.vertex': 'Bestimme zuerst den Scheitelpunkt: u = −b : (2a), dann v = f(u).',
    'fn.quad.forms.hint.same-a': 'Die Zahl a ist in allen drei Formen gleich.',
    'fn.quad.forms.hint.zeros': 'Bestimme zuerst die Nullstellen.',
    'fn.quad.forms.hint.ansatz-vertex':
      'Beginne mit f(x) = a(x − u)² + v und setze den Scheitelpunkt ein.',
    'fn.quad.forms.hint.ansatz-zeros':
      'Beginne mit f(x) = a(x − x₁)(x − x₂) und setze die Nullstellen ein.',
    'fn.quad.forms.hint.find-a': 'Setze den zweiten Punkt ein. Das gibt eine Gleichung für a.',
    'fn.quad.forms.hint.which': 'Jede Form zeigt etwas anderes direkt.',
    'fn.quad.forms.hint.which-detail':
      'Normalform: y-Achsenabschnitt. Scheitelpunktform: Scheitelpunkt. Nullstellenform: Nullstellen.',
    'fn.quad.forms.hint.context':
      'Die Funktion ist eine nach unten geöffnete Parabel. Das Maximum liegt im Scheitelpunkt.',
    'fn.quad.forms.hint.context-middle':
      'Wo ist die Funktion 0? Der Scheitelpunkt liegt in der Mitte dazwischen.',
    'fn.quad.forms.feedback.a-not-distributed':
      'Du hast nur x² mit {a} multipliziert. Rechne zuerst das Quadrat aus und multipliziere dann die ganze Klammer mit a.',
    'fn.quad.forms.feedback.middle-term-lost':
      'Das Quadrat einer Differenz hat drei Summanden: {eq}. Teste mit x = 1.',
    'fn.quad.forms.feedback.factored-a-dropped':
      'Die Nullstellen stimmen, aber a = {a} fehlt. Ohne a ist es eine andere Funktion. Teste mit x = 0.',
    'fn.quad.forms.feedback.vertex-sign':
      'Achtung beim Vorzeichen: Die Klammer muss beim Scheitelpunkt 0 sein, also bei x = {u}.',
    'fn.quad.forms.feedback.completion-not-times-a':
      'Die Ergänzung steht in der Klammer mit a = {a} davor. Ziehe sie a-mal ab. Kontrolle: Multipliziere die Scheitelpunktform aus.',
    'fn.quad.forms.feedback.y-is-c':
      'v ist nicht c. c ist f(0); v ist f(u), die Höhe des Scheitelpunkts.',
    'fn.quad.forms.feedback.signs-kept':
      'Achtung beim Vorzeichen: Die Klammer x − 3 ist 0 bei x = 3. Zur Nullstelle 3 gehört also die Klammer (x − 3).',
    'fn.quad.forms.lesson.explain':
      'Eine Funktion, drei Formen: Die Normalform {normal} zeigt den y-Achsenabschnitt 5. Die Scheitelpunktform {vertex} zeigt S(3 | −4). Die Nullstellenform {factored} zeigt die Nullstellen 1 und 5.',
    'fn.quad.forms.lesson.keep-a':
      'Die Zahl a ist in allen drei Formen gleich. Vergiss sie nicht: {right} ist nicht dasselbe wie {wrong}.',
    'fn.quad.forms.lesson.practice': 'Jetzt du.',
    'fn.quadratic.summary.h-forms': 'Drei Formen einer quadratischen Funktion',
    'fn.quadratic.summary.forms':
      'Normalform, Scheitelpunktform und Nullstellenform. Die Zahl a ist in allen drei Formen gleich. Die Nullstellenform gibt es nur, wenn die Parabel die x-Achse trifft.',
    'fn.quadratic.summary.a':
      'a > 0: nach oben geöffnet, der Scheitelpunkt ist der tiefste Punkt. a < 0: nach unten geöffnet, höchster Punkt. Ist der Betrag von a grösser als 1, ist die Parabel schmaler als die Normalparabel, sonst breiter.',
    'fn.quadratic.summary.shift':
      'y = (x − 3)² − 4 ist die Normalparabel, um 3 nach rechts und um 4 nach unten verschoben.',
    'fn.quadratic.summary.h-vertex': 'Der Scheitelpunkt',
    'fn.quadratic.summary.vertex':
      'Aus der Scheitelpunktform liest du S(u | v) ab: u ist die Zahl, für die die Klammer 0 ist. Aus der Normalform rechnest du:',
    'fn.quadratic.summary.h-zeros': 'Die Nullstellen',
    'fn.quadratic.summary.zeros':
      'Setze f(x) = 0. Haben a und v verschiedene Vorzeichen, gibt es zwei Nullstellen, ist v = 0, eine, sonst keine. Die Nullstellen liegen symmetrisch um u.',
    'fn.quadratic.summary.h-which': 'Welche Form wofür?',
    'fn.quadratic.summary.which':
      'y-Achsenabschnitt: Normalform. Scheitelpunkt, grösster oder kleinster Wert: Scheitelpunktform. Nullstellen: Nullstellenform.',
    'fn.quadratic.summary.word.parabola': 'Parabel',
    'fn.quadratic.summary.word.parabola.meaning':
      'Der Graph einer quadratischen Funktion. y = x² ist die Normalparabel.',
    'fn.quadratic.summary.word.vertex': 'Scheitelpunkt',
    'fn.quadratic.summary.word.vertex.meaning': 'Der tiefste oder höchste Punkt der Parabel.',
    'fn.quadratic.summary.word.axis': 'Symmetrieachse',
    'fn.quadratic.summary.word.axis.meaning': 'Die senkrechte Gerade durch den Scheitelpunkt.',
    'fn.quadratic.summary.word.zero': 'Nullstelle',
    'fn.quadratic.summary.word.zero.meaning':
      'Ein x mit f(x) = 0: Dort trifft die Parabel die x-Achse.',
    'fn.quadratic.summary.word.normal': 'Normalform',
    'fn.quadratic.summary.word.normal.meaning': 'f(x) = ax² + bx + c.',
    'fn.quadratic.summary.word.vertex-form': 'Scheitelpunktform',
    'fn.quadratic.summary.word.vertex-form.meaning':
      'f(x) = a(x − u)² + v, mit dem Scheitelpunkt S(u | v).',
    'fn.quadratic.summary.word.factored': 'Nullstellenform',
    'fn.quadratic.summary.word.factored.meaning':
      'f(x) = a(x − x₁)(x − x₂), mit den Nullstellen x₁ und x₂.',
    'fn.quadratic.use.pasture.who': 'Landwirtin EFZ oder Landwirt EFZ',
    'fn.quadratic.use.pasture.said':
      'Mit 100 m Elektrozaun entlang einer geraden Mauer soll eine rechteckige Weide entstehen. Bei der Breite x ist die Fläche x · (100 − 2x). Der Scheitelpunkt zeigt: 25 m breit und 50 m lang gibt die grösste Weide, 1250 m².',
    'fn.quadratic.use.pasture.width': 'Breite x in m',
    'fn.quadratic.use.pasture.area': 'Fläche der Weide',
    'fn.quadratic.use.price.who': 'Detailhandelsfachfrau EFZ oder Detailhandelsfachmann EFZ',
    'fn.quadratic.use.price.said':
      'Ein einfaches Modell, nur als Beispiel: Zum Preis p in Franken werden etwa 400 − 20p Stück verkauft. Der Umsatz p · (400 − 20p) ist eine Parabel. Ist der Preis zu tief oder zu hoch, sinkt der Umsatz; am grössten ist er im Scheitelpunkt.',
    'fn.quadratic.use.price.price': 'Preis p in Franken',
    'fn.quadratic.use.price.revenue': 'Umsatz',
    'fn.quadratic.use.fountain.who': 'Am Brunnen',
    'fn.quadratic.use.fountain.said':
      'Ein Wasserstrahl steigt auf und fällt wieder. Ohne Luftwiderstand ist seine Höhe nach t Sekunden ungefähr 20t − 5t² Meter, eine nach unten geöffnete Parabel. Der Scheitelpunkt ist der höchste Punkt: nach 2 Sekunden, 20 m hoch.',
    'fn.quadratic.use.fountain.time': 'Zeit in Sekunden',
    'fn.quadratic.use.fountain.height': 'Höhe',
    'fn.quadratic.use.later.who': 'Weiter in der Mathematik',
    'fn.quadratic.use.later.said':
      'Der Scheitelpunkt ist das erste Extremum, das du kennenlernst. In der Kurvendiskussion findest du Extrema mit der Ableitung. Quadratische Ungleichungen liest du an der Parabel ab, und in der Physik beschreibt eine Parabel die Bewegung mit konstanter Beschleunigung.',
  },
  'fr-CH': {
    'fn.quad.vertex.prompt.point': 'Voici {f}. Détermine le sommet S.',
    'fn.quad.vertex.prompt.shape': `Voici {f}. À quoi ressemble la parabole${NNBSP}?`,
    'fn.quad.vertex.option.shape':
      '{dir, select, up {ouverte vers le haut} other {ouverte vers le bas}}, {width, select, narrow {plus étroite} other {plus large}} que la parabole de base',
    'fn.quad.vertex.prompt.extreme': `Voici {f}. f a-t-elle une plus petite ou une plus grande valeur${NNBSP}? Laquelle${NNBSP}?`,
    'fn.quad.vertex.option.extreme':
      '{kind, select, min {plus petite valeur} other {plus grande valeur}} {value}',
    'fn.quad.vertex.prompt.axis': `Le tableau montre des valeurs d’une fonction du second degré f. Où se trouve l’axe de symétrie de la parabole${NNBSP}?`,
    'fn.quad.vertex.step.bracket':
      'La parenthèse vaut 0 si {bracket}, donc en {at}. Là, f vaut {v}.',
    'fn.quad.vertex.step.point': 'Le sommet est S({u} | {v}).',
    'fn.quad.vertex.step.opens': `{sign, select, pos {a = {a} est positif${NBSP}: la parabole est ouverte vers le haut, S est le point le plus bas.} other {a = {a} est négatif${NBSP}: la parabole est ouverte vers le bas, S est le point le plus haut.}}`,
    'fn.quad.vertex.step.width': `{width, select, narrow {La valeur absolue de a est {a}, donc plus grande que 1${NBSP}: la parabole est plus étroite que la parabole de base.} other {La valeur absolue de a est {a}, donc plus petite que 1${NBSP}: la parabole est plus large que la parabole de base.}}`,
    'fn.quad.vertex.step.u': `L’abscisse du sommet${NBSP}:`,
    'fn.quad.vertex.step.v': `Remplace x par u dans f, cela donne l’ordonnée${NBSP}:`,
    'fn.quad.vertex.step.extreme':
      '{kind, select, min {La plus petite valeur de f est {v}.} other {La plus grande valeur de f est {v}.}}',
    'fn.quad.vertex.step.zeros': `D’après la forme factorisée${NBSP}: les zéros sont {a} et {b}.`,
    'fn.quad.vertex.step.midpoint': `Le sommet se trouve exactement au milieu des zéros${NBSP}:`,
    'fn.quad.vertex.step.pair': `Des valeurs égales sont symétriques${NBSP}: f({p}) = f({q}) = {y}.`,
    'fn.quad.vertex.step.axis': `L’axe de symétrie se trouve au milieu${NBSP}:`,
    'fn.quad.vertex.step.axis-result': 'L’axe de symétrie est la droite {eq}.',
    'fn.quad.vertex.hint.bracket': `Pour quel x la parenthèse vaut-elle 0${NNBSP}?`,
    'fn.quad.vertex.hint.value':
      'Remplace x par l’abscisse dans f. Cela donne l’ordonnée du sommet.',
    'fn.quad.vertex.hint.formula': 'L’abscisse du sommet est u = −b : (2a).',
    'fn.quad.vertex.hint.midpoint': 'Le sommet se trouve exactement au milieu des deux zéros.',
    'fn.quad.vertex.hint.table': 'Cherche deux valeurs de x avec la même image.',
    'fn.quad.vertex.hint.middle':
      'L’axe de symétrie se trouve exactement au milieu de ces deux valeurs de x.',
    'fn.quad.vertex.hint.sign': `a est-il positif ou négatif${NNBSP}? Cela décide si la parabole est ouverte vers le haut ou vers le bas.`,
    'fn.quad.vertex.hint.width': `La valeur absolue de a est-elle plus grande ou plus petite que 1${NNBSP}?`,
    'fn.quad.vertex.feedback.sign-of-u': `Attention au signe${NBSP}: la parenthèse vaut 0 si {bracket}, donc en {at}. Le nombre dans la parenthèse a le signe contraire.`,
    'fn.quad.vertex.feedback.minus-b-forgotten': `Tu as calculé b : (2a). La formule a un moins${NBSP}: u = −b : (2a).`,
    'fn.quad.vertex.feedback.a-ignored': `Tu as divisé par 2 au lieu de 2a. Ici a = {a}${NBSP}: divise −b par 2 · a.`,
    'fn.quad.vertex.feedback.y-is-c': `c est la valeur en {at}, l’ordonnée à l’origine. La hauteur du sommet est f(u)${NBSP}: remplace x par u dans f.`,
    'fn.quad.vertex.feedback.completion-not-times-a': `En complétant le carré, le terme ajouté est dans la parenthèse précédée de a = {a}. Soustrais-le donc a fois. Vérification${NBSP}: développe la forme canonique.`,
    'fn.quad.vertex.lesson.shift': `{eq} est la parabole de base {std}, déplacée. Où la parenthèse vaut-elle 0${NNBSP}? Si {zero}, donc en x = 3. C’est là que se trouve le point le plus bas, et la valeur y est −4. Donc S(3 | −4).`,
    'fn.quad.vertex.lesson.sign': `Attention au signe${NBSP}: dans {eq}, la parenthèse vaut 0 si {zero}, donc en x = −3. La parabole est déplacée vers la gauche${NBSP}: S(−3 | 2).`,
    'fn.quad.vertex.lesson.a': `Le nombre {a} devant la parenthèse${NBSP}: s’il est positif, la parabole est ouverte vers le haut, s’il est négatif, vers le bas. Si sa valeur absolue est plus grande que 1, la parabole devient plus étroite, si elle est plus petite que 1, plus large.`,
    'fn.quad.vertex.lesson.symmetry': `Une parabole est symétrique. Pour {f}, f(0) et f(6) valent tous deux 5. L’axe de symétrie est au milieu${NBSP}: {axis}. Le sommet s’y trouve${NBSP}: f(3) = −4.`,
    'fn.quad.vertex.lesson.complete': `Compléter le carré${NBSP}: fais de {part} un carré. On a {square}, donc 9 de trop. D’où {result}. Un carré n’est jamais négatif, donc −4 est la plus petite valeur.`,
    'fn.quad.vertex.lesson.formula': `En bref${NBSP}: {u}. Ensuite, remplace x par u dans f et tu obtiens v.`,
    'fn.quad.vertex.lesson.practice': 'À toi.',
    'fn.quad.zeros.set.letter': 'S',
    'fn.quad.zeros.set.read':
      '{size, select, none {S est l’ensemble vide} one {S contient seulement {a}} other {S contient {a} et {b}}}',
    'fn.quad.zeros.prompt.named':
      'Voici {f}. Détermine le {which, select, larger {plus grand} other {plus petit}} zéro.',
    'fn.quad.zeros.prompt.set': `Voici {f}. Quel ensemble contient exactement les zéros${NNBSP}?`,
    'fn.quad.zeros.prompt.count': `Voici {f}. Combien de zéros f a-t-elle${NNBSP}?`,
    'fn.quad.zeros.option.count':
      '{count, select, none {aucun zéro} one {exactement un zéro} other {deux zéros}}',
    'fn.quad.zeros.prompt.exact':
      'Voici {f}. Détermine le {which, select, larger {plus grand} other {plus petit}} zéro de façon exacte, avec une racine.',
    'fn.quad.zeros.prompt.rounded':
      'Voici {f}. Détermine le {which, select, larger {plus grand} other {plus petit}} zéro, arrondi à deux décimales.',
    'fn.quad.zeros.step.zero': `Zéros${NBSP}: pose f(x) = 0, donc {eq}.`,
    'fn.quad.zeros.step.count-vertex':
      'Le sommet S({u} | {v}) se trouve {side, select, above {au-dessus de l’axe des x} below {au-dessous de l’axe des x} other {sur l’axe des x}}, la parabole est ouverte vers le {dir, select, up {haut} other {bas}}.',
    'fn.quad.zeros.step.d': `Le discriminant${NBSP}:`,
    'fn.quad.zeros.step.count-d':
      '{sign, select, pos {D est positif.} neg {D est négatif.} other {D vaut 0.}}',
    'fn.quad.zeros.step.count':
      '{count, select, none {Donc f n’a aucun zéro.} one {Donc f a exactement un zéro.} other {Donc f a deux zéros.}}',
    'fn.quad.zeros.step.product': 'Un produit vaut 0 si un facteur vaut 0.',
    'fn.quad.zeros.step.factor': '{eq} donne {sol}.',
    'fn.quad.zeros.step.move-v': `Fais passer v de l’autre côté${NBSP}: {eq}.`,
    'fn.quad.zeros.step.divide-a': `Divise par a${NBSP}: {eq}.`,
    'fn.quad.zeros.step.root': `Plus ou moins la racine${NBSP}: {pos} ou {neg}.`,
    'fn.quad.zeros.step.two': 'Les zéros sont {a} et {b}.',
    'fn.quad.zeros.step.formula': `La formule de résolution${NBSP}:`,
    'fn.quad.zeros.step.formula-root': `La formule de résolution, la racine {root} reste telle quelle${NBSP}:`,
    'fn.quad.zeros.step.rounded':
      'Le {which, select, larger {plus grand} other {plus petit}} zéro est {exact}, arrondi {value}.',
    'fn.quad.zeros.step.set': 'L’ensemble des zéros est {set}.',
    'fn.quad.zeros.step.named':
      'Le {which, select, larger {plus grand} other {plus petit}} zéro est {eq}.',
    'fn.quad.zeros.hint.bracket': `Pour quel x une parenthèse vaut-elle 0${NNBSP}?`,
    'fn.quad.zeros.hint.product':
      'Un produit vaut 0 si un facteur vaut 0. Chaque parenthèse donne un zéro.',
    'fn.quad.zeros.hint.zero': 'Pose f(x) = 0 et isole la parenthèse.',
    'fn.quad.zeros.hint.isolate': `Fais passer v de l’autre côté et divise par a. Ensuite${NBSP}: plus ou moins la racine.`,
    'fn.quad.zeros.hint.formula': 'Pose f(x) = 0 et utilise la formule de résolution.',
    'fn.quad.zeros.hint.d': 'Calcule d’abord le discriminant D = b² − 4ac.',
    'fn.quad.zeros.hint.count-vertex': `Où se trouve le sommet, et de quel côté la parabole est-elle ouverte${NNBSP}?`,
    'fn.quad.zeros.hint.count-d': `Ou calcule D = b² − 4ac${NBSP}: le signe de D décide.`,
    'fn.quad.zeros.feedback.signs-kept': `Tu as recopié les nombres des parenthèses. Demande à chaque parenthèse${NBSP}: quand vaut-elle 0${NNBSP}? Pour x − 3, c’est x = 3, pour x + 3, c’est x = −3.`,
    'fn.quad.zeros.feedback.y-intercept': `C’est {c}, la valeur en {at}${NBSP}: là, la parabole coupe l’axe des y. En un zéro, par contre, y = 0.`,
    'fn.quad.zeros.feedback.vertex-root-sign': `Fais d’abord passer v de l’autre côté${NBSP}: {eq}. Alors seulement tu vois si le nombre sous la racine est positif.`,
    'fn.quad.zeros.feedback.sign-of-u': `Attention au signe dans la parenthèse${NBSP}: elle vaut 0 si {bracket}. Les zéros sont symétriques autour de cette valeur.`,
    'fn.quad.zeros.feedback.sign-of-b-kept': `La formule contient −b. Écris −b comme une étape à part${NBSP}: si b est négatif, −b est positif.`,
    'fn.quad.zeros.feedback.denominator-a':
      'Sous la barre de fraction, il y a 2a, pas a. Tes valeurs sont deux fois trop grandes.',
    'fn.quad.zeros.feedback.half-divided': `La barre de fraction vaut pour tout le numérateur${NBSP}: divise −b et la racine par 2a.`,
    'fn.quad.zeros.lesson.explain':
      'Dans la forme factorisée, tu lis les zéros directement. Dans {f}, une parenthèse vaut 0 pour {a} ou {b}. Ce sont les zéros.',
    'fn.quad.zeros.lesson.vertex': `Depuis la forme canonique${NBSP}: pour {f}, pose f(x) = 0 et fais passer −4 de l’autre côté${NBSP}: {sq}. Plus ou moins la racine donne {a} ou {b}.`,
    'fn.quad.zeros.lesson.count': `Combien de zéros${NNBSP}? Si le sommet est au-dessous de l’axe des x et la parabole ouverte vers le haut, il y en a deux. S’il est sur l’axe des x, un seul. Sinon, aucun.`,
    'fn.quad.zeros.lesson.practice': 'À toi.',
    'fn.quad.forms.prompt.to-normal': 'Écris {f} sous forme développée.',
    'fn.quad.forms.prompt.to-vertex': 'Écris {f} sous forme canonique {form}. Donne a, u et v.',
    'fn.quad.forms.prompt.to-factored': 'Écris {f} sous forme factorisée.',
    'fn.quad.forms.prompt.from-vertex':
      'Une parabole a le sommet S({su} | {sv}) et passe par P({px} | {py}). Détermine f(x) sous forme développée.',
    'fn.quad.forms.prompt.from-zeros':
      'Une parabole a les zéros {z1} et {z2} et coupe l’axe des y en {c}. Détermine f(x) sous forme développée.',
    'fn.quad.forms.prompt.which': `Tu veux lire directement {shows, select, intercept {l’ordonnée à l’origine} vertex {le sommet} other {les zéros}}. Quelle forme de f t’aide${NNBSP}?`,
    'fn.quad.forms.prompt.fence': `Un pâturage longe un mur. Les trois autres côtés forment {size} m de clôture. Pour la largeur x, le pâturage a l’aire {eq}. {want, select, place {Pour quelle largeur x l’aire est-elle la plus grande${NNBSP}?} other {Quelle est l’aire la plus grande possible${NNBSP}?}}`,
    'fn.quad.forms.prompt.price': `Un modèle${NBSP}: au prix de p francs, on vend {size} − {k} · p pièces. Le chiffre d’affaires est {eq}. {want, select, place {À quel prix le chiffre d’affaires est-il le plus grand${NNBSP}?} other {Quel est le chiffre d’affaires le plus grand possible${NNBSP}?}}`,
    'fn.quad.forms.step.result': 'Donc {eq}.',
    'fn.quad.forms.step.binomial': `Identité remarquable${NBSP}: {eq}.`,
    'fn.quad.forms.step.times-a': `Multiplie toute la parenthèse par a${NBSP}: {eq}.`,
    'fn.quad.forms.step.add-v': 'Ajoute {v} au nombre sans x.',
    'fn.quad.forms.step.brackets': `Développe les parenthèses${NBSP}: {eq}.`,
    'fn.quad.forms.step.times-a-all': 'Multiplie chaque terme par {a}.',
    'fn.quad.forms.step.u': `L’abscisse du sommet${NBSP}:`,
    'fn.quad.forms.step.v': `L’ordonnée${NBSP}:`,
    'fn.quad.forms.step.vertex-form': `a reste le même${NBSP}: {eq}, donc a = {a}, u = {u} et v = {v}.`,
    'fn.quad.forms.step.entries': `Dans les cases${NBSP}: {a} a {u} u {v} v.`,
    'fn.quad.forms.step.zeros': 'Résous f(x) = 0. Les zéros sont {a} et {b}.',
    'fn.quad.forms.step.check-zero': `Vérification${NBSP}: {eq}.`,
    'fn.quad.forms.step.factored': `a = {a} reste devant${NBSP}: {eq}.`,
    'fn.quad.forms.step.ansatz-vertex': `On part du sommet${NBSP}: {eq}.`,
    'fn.quad.forms.step.insert-point': `Remplace par le point P${NBSP}: {eq}. Cela donne {a}.`,
    'fn.quad.forms.step.ansatz-zeros': `On part des zéros${NBSP}: {eq}.`,
    'fn.quad.forms.step.insert-zero': `Remplace x par 0, f(0) est alors l’ordonnée à l’origine${NBSP}: {eq}. Cela donne {a}.`,
    'fn.quad.forms.step.expand': `Avec a remplacé${NBSP}: {eq}. Développe.`,
    'fn.quad.forms.step.which': `{shows, select, intercept {La forme développée montre l’ordonnée à l’origine${NBSP}: c’est c = f(0).} vertex {La forme canonique a(x − u)² + v montre le sommet.} other {La forme factorisée a(x − x₁)(x − x₂) montre les zéros.}}`,
    'fn.quad.forms.step.which-read':
      '{shows, select, intercept {Ici, l’ordonnée à l’origine est {c}.} vertex {Ici, le sommet est S({u} | {v}).} other {Ici, les zéros sont {z1} et {z2}.}}',
    'fn.quad.forms.step.context-zeros': 'La fonction vaut 0 en {a} et en {b}.',
    'fn.quad.forms.step.context-middle': `Le sommet se trouve au milieu${NBSP}:`,
    'fn.quad.forms.step.fence-max': 'La plus grande aire est {eq} m², pour la largeur {place} m.',
    'fn.quad.forms.step.price-max':
      'Le plus grand chiffre d’affaires est {eq} francs, au prix de {place} francs.',
    'fn.quad.forms.hint.binomial':
      'Calcule d’abord le carré de la parenthèse avec l’identité remarquable.',
    'fn.quad.forms.hint.times-a': 'Multiplie ensuite chaque terme par a.',
    'fn.quad.forms.hint.brackets': `Développe d’abord les deux parenthèses${NBSP}: chaque terme avec chaque terme.`,
    'fn.quad.forms.hint.vertex': `Détermine d’abord le sommet${NBSP}: u = −b : (2a), puis v = f(u).`,
    'fn.quad.forms.hint.same-a': 'Le nombre a est le même dans les trois formes.',
    'fn.quad.forms.hint.zeros': 'Détermine d’abord les zéros.',
    'fn.quad.forms.hint.ansatz-vertex':
      'Commence par f(x) = a(x − u)² + v et remplace par le sommet.',
    'fn.quad.forms.hint.ansatz-zeros':
      'Commence par f(x) = a(x − x₁)(x − x₂) et remplace par les zéros.',
    'fn.quad.forms.hint.find-a': 'Remplace par le deuxième point. Cela donne une équation pour a.',
    'fn.quad.forms.hint.which': 'Chaque forme montre directement autre chose.',
    'fn.quad.forms.hint.which-detail': `Forme développée${NBSP}: ordonnée à l’origine. Forme canonique${NBSP}: sommet. Forme factorisée${NBSP}: zéros.`,
    'fn.quad.forms.hint.context':
      'La fonction est une parabole ouverte vers le bas. Le maximum se trouve au sommet.',
    'fn.quad.forms.hint.context-middle': `Où la fonction vaut-elle 0${NNBSP}? Le sommet se trouve au milieu.`,
    'fn.quad.forms.feedback.a-not-distributed':
      'Tu as multiplié seulement x² par {a}. Calcule d’abord le carré, puis multiplie toute la parenthèse par a.',
    'fn.quad.forms.feedback.middle-term-lost': `Le carré d’une différence a trois termes${NBSP}: {eq}. Teste avec x = 1.`,
    'fn.quad.forms.feedback.factored-a-dropped':
      'Les zéros sont justes, mais a = {a} manque. Sans a, c’est une autre fonction. Teste avec x = 0.',
    'fn.quad.forms.feedback.vertex-sign': `Attention au signe${NBSP}: la parenthèse doit valoir 0 au sommet, donc en x = {u}.`,
    'fn.quad.forms.feedback.completion-not-times-a': `Le terme ajouté est dans la parenthèse précédée de a = {a}. Soustrais-le a fois. Vérification${NBSP}: développe la forme canonique.`,
    'fn.quad.forms.feedback.y-is-c': `v n’est pas c. c est f(0)${NNBSP}; v est f(u), la hauteur du sommet.`,
    'fn.quad.forms.feedback.signs-kept': `Attention au signe${NBSP}: la parenthèse x − 3 vaut 0 en x = 3. Au zéro 3 correspond donc la parenthèse (x − 3).`,
    'fn.quad.forms.lesson.explain': `Une fonction, trois formes${NBSP}: la forme développée {normal} montre l’ordonnée à l’origine 5. La forme canonique {vertex} montre S(3 | −4). La forme factorisée {factored} montre les zéros 1 et 5.`,
    'fn.quad.forms.lesson.keep-a': `Le nombre a est le même dans les trois formes. Ne l’oublie pas${NBSP}: {right} n’est pas la même chose que {wrong}.`,
    'fn.quad.forms.lesson.practice': 'À toi.',
    'fn.quadratic.summary.h-forms': 'Trois formes d’une fonction du second degré',
    'fn.quadratic.summary.forms':
      'Forme développée, forme canonique et forme factorisée. Le nombre a est le même dans les trois formes. La forme factorisée n’existe que si la parabole touche l’axe des x.',
    'fn.quadratic.summary.a': `a > 0${NBSP}: ouverte vers le haut, le sommet est le point le plus bas. a < 0${NBSP}: ouverte vers le bas, point le plus haut. Si la valeur absolue de a est plus grande que 1, la parabole est plus étroite que la parabole de base, sinon plus large.`,
    'fn.quadratic.summary.shift':
      'y = (x − 3)² − 4 est la parabole de base, déplacée de 3 vers la droite et de 4 vers le bas.',
    'fn.quadratic.summary.h-vertex': 'Le sommet',
    'fn.quadratic.summary.vertex': `Dans la forme canonique, tu lis S(u | v)${NBSP}: u est le nombre pour lequel la parenthèse vaut 0. Depuis la forme développée, tu calcules${NBSP}:`,
    'fn.quadratic.summary.h-zeros': 'Les zéros',
    'fn.quadratic.summary.zeros':
      'Pose f(x) = 0. Si a et v ont des signes différents, il y a deux zéros, si v = 0, un seul, sinon aucun. Les zéros sont symétriques autour de u.',
    'fn.quadratic.summary.h-which': `Quelle forme pour quoi${NNBSP}?`,
    'fn.quadratic.summary.which': `Ordonnée à l’origine${NBSP}: forme développée. Sommet, plus grande ou plus petite valeur${NBSP}: forme canonique. Zéros${NBSP}: forme factorisée.`,
    'fn.quadratic.summary.word.parabola': 'parabole',
    'fn.quadratic.summary.word.parabola.meaning':
      'Le graphe d’une fonction du second degré. y = x² est la parabole de base.',
    'fn.quadratic.summary.word.vertex': 'sommet',
    'fn.quadratic.summary.word.vertex.meaning':
      'Le point le plus bas ou le plus haut de la parabole.',
    'fn.quadratic.summary.word.axis': 'axe de symétrie',
    'fn.quadratic.summary.word.axis.meaning': 'La droite verticale qui passe par le sommet.',
    'fn.quadratic.summary.word.zero': 'zéro',
    'fn.quadratic.summary.word.zero.meaning': `Un x avec f(x) = 0${NBSP}: là, la parabole touche l’axe des x.`,
    'fn.quadratic.summary.word.normal': 'forme développée',
    'fn.quadratic.summary.word.normal.meaning': 'f(x) = ax² + bx + c.',
    'fn.quadratic.summary.word.vertex-form': 'forme canonique',
    'fn.quadratic.summary.word.vertex-form.meaning':
      'f(x) = a(x − u)² + v, avec le sommet S(u | v).',
    'fn.quadratic.summary.word.factored': 'forme factorisée',
    'fn.quadratic.summary.word.factored.meaning':
      'f(x) = a(x − x₁)(x − x₂), avec les zéros x₁ et x₂.',
    'fn.quadratic.use.pasture.who': 'Agricultrice CFC ou agriculteur CFC',
    'fn.quadratic.use.pasture.said': `Avec 100 m de clôture électrique le long d’un mur droit, on veut faire un pâturage rectangulaire. Pour la largeur x, l’aire est x · (100 − 2x). Le sommet le montre${NBSP}: 25 m de large et 50 m de long donnent le plus grand pâturage, 1250 m².`,
    'fn.quadratic.use.pasture.width': 'Largeur x en m',
    'fn.quadratic.use.pasture.area': 'Aire du pâturage',
    'fn.quadratic.use.price.who': 'Gestionnaire du commerce de détail CFC',
    'fn.quadratic.use.price.said': `Un modèle simple, juste comme exemple${NBSP}: au prix de p francs, on vend environ 400 − 20p pièces. Le chiffre d’affaires p · (400 − 20p) est une parabole. Si le prix est trop bas ou trop haut, le chiffre d’affaires baisse${NNBSP}; il est le plus grand au sommet.`,
    'fn.quadratic.use.price.price': 'Prix p en francs',
    'fn.quadratic.use.price.revenue': 'Chiffre d’affaires',
    'fn.quadratic.use.fountain.who': 'À la fontaine',
    'fn.quadratic.use.fountain.said': `Un jet d’eau monte puis retombe. Sans résistance de l’air, sa hauteur après t secondes est d’environ 20t − 5t² mètres, une parabole ouverte vers le bas. Le sommet est le point le plus haut${NBSP}: après 2 secondes, à 20 m de haut.`,
    'fn.quadratic.use.fountain.time': 'Temps en secondes',
    'fn.quadratic.use.fountain.height': 'Hauteur',
    'fn.quadratic.use.later.who': 'Plus loin en mathématiques',
    'fn.quadratic.use.later.said':
      'Le sommet est le premier extremum que tu rencontres. Dans l’étude de fonctions, tu trouves les extremums avec la dérivée. Tu lis les inéquations du second degré sur la parabole, et en physique, une parabole décrit le mouvement à accélération constante.',
  },
  'it-CH': {
    'fn.quad.vertex.prompt.point': 'È data {f}. Determina il vertice S.',
    'fn.quad.vertex.prompt.shape': 'È data {f}. Com’è fatta la parabola?',
    'fn.quad.vertex.option.shape':
      '{dir, select, up {aperta verso l’alto} other {aperta verso il basso}}, {width, select, narrow {più stretta} other {più larga}} della parabola di base',
    'fn.quad.vertex.prompt.extreme':
      'È data {f}. f ha un valore minimo o un valore massimo? Quale?',
    'fn.quad.vertex.option.extreme':
      '{kind, select, min {valore minimo} other {valore massimo}} {value}',
    'fn.quad.vertex.prompt.axis':
      'La tabella mostra valori di una funzione quadratica f. Dove si trova l’asse di simmetria della parabola?',
    'fn.quad.vertex.step.bracket':
      'La parentesi vale 0 se {bracket}, quindi in {at}. Lì f vale {v}.',
    'fn.quad.vertex.step.point': 'Il vertice è S({u} | {v}).',
    'fn.quad.vertex.step.opens':
      '{sign, select, pos {a = {a} è positivo: la parabola è aperta verso l’alto, S è il punto più basso.} other {a = {a} è negativo: la parabola è aperta verso il basso, S è il punto più alto.}}',
    'fn.quad.vertex.step.width':
      '{width, select, narrow {Il valore assoluto di a è {a}, quindi maggiore di 1: la parabola è più stretta della parabola di base.} other {Il valore assoluto di a è {a}, quindi minore di 1: la parabola è più larga della parabola di base.}}',
    'fn.quad.vertex.step.u': 'L’ascissa del vertice:',
    'fn.quad.vertex.step.v': 'Sostituisci u in f, così ottieni l’ordinata:',
    'fn.quad.vertex.step.extreme':
      '{kind, select, min {Il valore minimo di f è {v}.} other {Il valore massimo di f è {v}.}}',
    'fn.quad.vertex.step.zeros': 'Dalla forma fattorizzata: gli zeri sono {a} e {b}.',
    'fn.quad.vertex.step.midpoint': 'Il vertice si trova esattamente a metà tra gli zeri:',
    'fn.quad.vertex.step.pair': 'Valori uguali sono simmetrici: f({p}) = f({q}) = {y}.',
    'fn.quad.vertex.step.axis': 'L’asse di simmetria si trova a metà:',
    'fn.quad.vertex.step.axis-result': 'L’asse di simmetria è la retta {eq}.',
    'fn.quad.vertex.hint.bracket': 'Per quale x la parentesi vale 0?',
    'fn.quad.vertex.hint.value': 'Sostituisci l’ascissa in f. Così ottieni l’ordinata del vertice.',
    'fn.quad.vertex.hint.formula': 'L’ascissa del vertice è u = −b : (2a).',
    'fn.quad.vertex.hint.midpoint': 'Il vertice si trova esattamente a metà tra i due zeri.',
    'fn.quad.vertex.hint.table': 'Cerca due valori di x con lo stesso valore della funzione.',
    'fn.quad.vertex.hint.middle':
      'L’asse di simmetria si trova esattamente a metà tra questi due valori di x.',
    'fn.quad.vertex.hint.sign':
      'a è positivo o negativo? Questo decide se la parabola è aperta verso l’alto o verso il basso.',
    'fn.quad.vertex.hint.width': 'Il valore assoluto di a è maggiore o minore di 1?',
    'fn.quad.vertex.feedback.sign-of-u':
      'Attenzione al segno: la parentesi vale 0 se {bracket}, quindi in {at}. Il numero nella parentesi ha il segno opposto.',
    'fn.quad.vertex.feedback.minus-b-forgotten':
      'Hai calcolato b : (2a). La formula ha un meno: u = −b : (2a).',
    'fn.quad.vertex.feedback.a-ignored':
      'Hai diviso per 2 invece che per 2a. Qui a = {a}: dividi −b per 2 · a.',
    'fn.quad.vertex.feedback.y-is-c':
      'c è il valore in {at}, l’intercetta con l’asse y. L’altezza del vertice è f(u): sostituisci u in f.',
    'fn.quad.vertex.feedback.completion-not-times-a':
      'Nel completamento del quadrato, il termine aggiunto sta nella parentesi preceduta da a = {a}. Sottrailo quindi a volte. Verifica: sviluppa la forma canonica.',
    'fn.quad.vertex.lesson.shift':
      '{eq} è la parabola di base {std}, spostata. Dove vale 0 la parentesi? Se {zero}, quindi in x = 3. Lì si trova il punto più basso, e il valore è −4. Quindi S(3 | −4).',
    'fn.quad.vertex.lesson.sign':
      'Attenzione al segno: in {eq} la parentesi vale 0 se {zero}, quindi in x = −3. La parabola è spostata verso sinistra: S(−3 | 2).',
    'fn.quad.vertex.lesson.a':
      'Il numero {a} davanti alla parentesi: se è positivo, la parabola è aperta verso l’alto, se è negativo, verso il basso. Se il suo valore assoluto è maggiore di 1, la parabola diventa più stretta, se è minore di 1, più larga.',
    'fn.quad.vertex.lesson.symmetry':
      'Una parabola è simmetrica. Per {f}, f(0) e f(6) valgono entrambi 5. L’asse di simmetria sta a metà: {axis}. Lì si trova il vertice: f(3) = −4.',
    'fn.quad.vertex.lesson.complete':
      'Completamento del quadrato: trasforma {part} in un quadrato. Si ha {square}, quindi 9 di troppo. Perciò vale {result}. Un quadrato non è mai negativo, quindi −4 è il valore minimo.',
    'fn.quad.vertex.lesson.formula': 'In breve: {u}. Poi sostituisci u in f e ottieni v.',
    'fn.quad.vertex.lesson.practice': 'Ora tocca a te.',
    'fn.quad.zeros.set.letter': 'S',
    'fn.quad.zeros.set.read':
      '{size, select, none {S è l’insieme vuoto} one {S contiene solo {a}} other {S contiene {a} e {b}}}',
    'fn.quad.zeros.prompt.named':
      'È data {f}. Determina lo zero {which, select, larger {maggiore} other {minore}}.',
    'fn.quad.zeros.prompt.set': 'È data {f}. Quale insieme contiene esattamente gli zeri?',
    'fn.quad.zeros.prompt.count': 'È data {f}. Quanti zeri ha f?',
    'fn.quad.zeros.option.count':
      '{count, select, none {nessuno zero} one {esattamente uno zero} other {due zeri}}',
    'fn.quad.zeros.prompt.exact':
      'È data {f}. Determina lo zero {which, select, larger {maggiore} other {minore}} in modo esatto, con una radice.',
    'fn.quad.zeros.prompt.rounded':
      'È data {f}. Determina lo zero {which, select, larger {maggiore} other {minore}}, arrotondato a due decimali.',
    'fn.quad.zeros.step.zero': 'Zeri: poni f(x) = 0, quindi {eq}.',
    'fn.quad.zeros.step.count-vertex':
      'Il vertice S({u} | {v}) si trova {side, select, above {sopra l’asse x} below {sotto l’asse x} other {sull’asse x}}, la parabola è aperta verso {dir, select, up {l’alto} other {il basso}}.',
    'fn.quad.zeros.step.d': 'Il discriminante:',
    'fn.quad.zeros.step.count-d':
      '{sign, select, pos {D è positivo.} neg {D è negativo.} other {D vale 0.}}',
    'fn.quad.zeros.step.count':
      '{count, select, none {Quindi f non ha zeri.} one {Quindi f ha esattamente uno zero.} other {Quindi f ha due zeri.}}',
    'fn.quad.zeros.step.product': 'Un prodotto vale 0 se un fattore vale 0.',
    'fn.quad.zeros.step.factor': '{eq} dà {sol}.',
    'fn.quad.zeros.step.move-v': 'Porta v dall’altra parte: {eq}.',
    'fn.quad.zeros.step.divide-a': 'Dividi per a: {eq}.',
    'fn.quad.zeros.step.root': 'Più o meno la radice: {pos} o {neg}.',
    'fn.quad.zeros.step.two': 'Gli zeri sono {a} e {b}.',
    'fn.quad.zeros.step.formula': 'La formula risolutiva:',
    'fn.quad.zeros.step.formula-root': 'La formula risolutiva, la radice {root} resta com’è:',
    'fn.quad.zeros.step.rounded':
      'Lo zero {which, select, larger {maggiore} other {minore}} è {exact}, arrotondato {value}.',
    'fn.quad.zeros.step.set': 'L’insieme degli zeri è {set}.',
    'fn.quad.zeros.step.named': 'Lo zero {which, select, larger {maggiore} other {minore}} è {eq}.',
    'fn.quad.zeros.hint.bracket': 'Per quale x una parentesi vale 0?',
    'fn.quad.zeros.hint.product':
      'Un prodotto vale 0 se un fattore vale 0. Ogni parentesi dà uno zero.',
    'fn.quad.zeros.hint.zero': 'Poni f(x) = 0 e isola la parentesi.',
    'fn.quad.zeros.hint.isolate':
      'Porta v dall’altra parte e dividi per a. Poi: più o meno la radice.',
    'fn.quad.zeros.hint.formula': 'Poni f(x) = 0 e usa la formula risolutiva.',
    'fn.quad.zeros.hint.d': 'Calcola prima il discriminante D = b² − 4ac.',
    'fn.quad.zeros.hint.count-vertex':
      'Dove si trova il vertice, e verso dove è aperta la parabola?',
    'fn.quad.zeros.hint.count-d': 'Oppure calcola D = b² − 4ac: decide il segno di D.',
    'fn.quad.zeros.feedback.signs-kept':
      'Hai ricopiato i numeri dalle parentesi. Chiediti per ogni parentesi: quando vale 0? Per x − 3 è x = 3, per x + 3 è x = −3.',
    'fn.quad.zeros.feedback.y-intercept':
      'Questo è {c}, il valore in {at}: lì la parabola taglia l’asse y. In uno zero invece y = 0.',
    'fn.quad.zeros.feedback.vertex-root-sign':
      'Porta prima v dall’altra parte: {eq}. Solo allora vedi se il numero sotto la radice è positivo.',
    'fn.quad.zeros.feedback.sign-of-u':
      'Attenzione al segno nella parentesi: vale 0 se {bracket}. Gli zeri sono simmetrici rispetto a questo valore.',
    'fn.quad.zeros.feedback.sign-of-b-kept':
      'Nella formula c’è −b. Scrivi −b come passo a sé: se b è negativo, −b è positivo.',
    'fn.quad.zeros.feedback.denominator-a':
      'Sotto la linea di frazione c’è 2a, non a. Hai ottenuto valori due volte troppo grandi.',
    'fn.quad.zeros.feedback.half-divided':
      'La linea di frazione vale per tutto il numeratore: dividi −b e la radice per 2a.',
    'fn.quad.zeros.lesson.explain':
      'Dalla forma fattorizzata leggi direttamente gli zeri. In {f} una parentesi vale 0 per {a} o {b}. Questi sono gli zeri.',
    'fn.quad.zeros.lesson.vertex':
      'Dalla forma canonica: per {f} poni f(x) = 0 e porti −4 dall’altra parte: {sq}. Più o meno la radice dà {a} o {b}.',
    'fn.quad.zeros.lesson.count':
      'Quanti zeri? Se il vertice sta sotto l’asse x e la parabola è aperta verso l’alto, ce ne sono due. Se sta sull’asse x, uno. Altrimenti nessuno.',
    'fn.quad.zeros.lesson.practice': 'Ora tocca a te.',
    'fn.quad.forms.prompt.to-normal': 'Scrivi {f} in forma generale.',
    'fn.quad.forms.prompt.to-vertex': 'Scrivi {f} in forma canonica {form}. Indica a, u e v.',
    'fn.quad.forms.prompt.to-factored': 'Scrivi {f} in forma fattorizzata.',
    'fn.quad.forms.prompt.from-vertex':
      'Una parabola ha il vertice S({su} | {sv}) e passa per P({px} | {py}). Determina f(x) in forma generale.',
    'fn.quad.forms.prompt.from-zeros':
      'Una parabola ha gli zeri {z1} e {z2} e taglia l’asse y in {c}. Determina f(x) in forma generale.',
    'fn.quad.forms.prompt.which':
      'Vuoi leggere direttamente {shows, select, intercept {l’intercetta con l’asse y} vertex {il vertice} other {gli zeri}}. Quale forma di f ti aiuta?',
    'fn.quad.forms.prompt.fence':
      'Un pascolo confina con un muro. Gli altri tre lati formano {size} m di recinto. Con la larghezza x il pascolo ha l’area {eq}. {want, select, place {Per quale larghezza x l’area è massima?} other {Quanto è grande al massimo l’area?}}',
    'fn.quad.forms.prompt.price':
      'Un modello: al prezzo di p franchi si vendono {size} − {k} · p pezzi. Il fatturato è {eq}. {want, select, place {A quale prezzo il fatturato è massimo?} other {Quanto è grande al massimo il fatturato?}}',
    'fn.quad.forms.step.result': 'Quindi {eq}.',
    'fn.quad.forms.step.binomial': 'Prodotto notevole: {eq}.',
    'fn.quad.forms.step.times-a': 'Moltiplica tutta la parentesi per a: {eq}.',
    'fn.quad.forms.step.add-v': 'Aggiungi {v} al numero senza x.',
    'fn.quad.forms.step.brackets': 'Sviluppa le parentesi: {eq}.',
    'fn.quad.forms.step.times-a-all': 'Moltiplica ogni termine per {a}.',
    'fn.quad.forms.step.u': 'L’ascissa del vertice:',
    'fn.quad.forms.step.v': 'L’ordinata:',
    'fn.quad.forms.step.vertex-form': 'a resta uguale: {eq}, quindi a = {a}, u = {u} e v = {v}.',
    'fn.quad.forms.step.entries': 'Nelle caselle: {a} a {u} u {v} v.',
    'fn.quad.forms.step.zeros': 'Risolvi f(x) = 0. Gli zeri sono {a} e {b}.',
    'fn.quad.forms.step.check-zero': 'Verifica: {eq}.',
    'fn.quad.forms.step.factored': 'a = {a} resta davanti: {eq}.',
    'fn.quad.forms.step.ansatz-vertex': 'Si parte dal vertice: {eq}.',
    'fn.quad.forms.step.insert-point': 'Sostituisci il punto P: {eq}. Questo dà {a}.',
    'fn.quad.forms.step.ansatz-zeros': 'Si parte dagli zeri: {eq}.',
    'fn.quad.forms.step.insert-zero':
      'Sostituisci x = 0, lì f(0) è l’intercetta con l’asse y: {eq}. Questo dà {a}.',
    'fn.quad.forms.step.expand': 'Con a sostituito: {eq}. Sviluppa.',
    'fn.quad.forms.step.which':
      '{shows, select, intercept {L’intercetta con l’asse y la mostra la forma generale: è c = f(0).} vertex {Il vertice lo mostra la forma canonica a(x − u)² + v.} other {Gli zeri li mostra la forma fattorizzata a(x − x₁)(x − x₂).}}',
    'fn.quad.forms.step.which-read':
      '{shows, select, intercept {Qui l’intercetta con l’asse y è {c}.} vertex {Qui il vertice è S({u} | {v}).} other {Qui gli zeri sono {z1} e {z2}.}}',
    'fn.quad.forms.step.context-zeros': 'La funzione vale 0 in {a} e in {b}.',
    'fn.quad.forms.step.context-middle': 'Il vertice si trova a metà:',
    'fn.quad.forms.step.fence-max': 'L’area massima è {eq} m², con la larghezza {place} m.',
    'fn.quad.forms.step.price-max':
      'Il fatturato massimo è {eq} franchi, al prezzo di {place} franchi.',
    'fn.quad.forms.hint.binomial':
      'Calcola prima il quadrato della parentesi con il prodotto notevole.',
    'fn.quad.forms.hint.times-a': 'Poi moltiplica ogni termine per a.',
    'fn.quad.forms.hint.brackets':
      'Sviluppa prima le due parentesi: ogni termine con ogni termine.',
    'fn.quad.forms.hint.vertex': 'Determina prima il vertice: u = −b : (2a), poi v = f(u).',
    'fn.quad.forms.hint.same-a': 'Il numero a è uguale in tutte e tre le forme.',
    'fn.quad.forms.hint.zeros': 'Determina prima gli zeri.',
    'fn.quad.forms.hint.ansatz-vertex':
      'Comincia con f(x) = a(x − u)² + v e sostituisci il vertice.',
    'fn.quad.forms.hint.ansatz-zeros':
      'Comincia con f(x) = a(x − x₁)(x − x₂) e sostituisci gli zeri.',
    'fn.quad.forms.hint.find-a': 'Sostituisci il secondo punto. Questo dà un’equazione per a.',
    'fn.quad.forms.hint.which': 'Ogni forma mostra direttamente qualcosa di diverso.',
    'fn.quad.forms.hint.which-detail':
      'Forma generale: intercetta con l’asse y. Forma canonica: vertice. Forma fattorizzata: zeri.',
    'fn.quad.forms.hint.context':
      'La funzione è una parabola aperta verso il basso. Il massimo si trova nel vertice.',
    'fn.quad.forms.hint.context-middle':
      'Dove vale 0 la funzione? Il vertice si trova a metà tra questi valori.',
    'fn.quad.forms.feedback.a-not-distributed':
      'Hai moltiplicato solo x² per {a}. Calcola prima il quadrato, poi moltiplica tutta la parentesi per a.',
    'fn.quad.forms.feedback.middle-term-lost':
      'Il quadrato di una differenza ha tre termini: {eq}. Prova con x = 1.',
    'fn.quad.forms.feedback.factored-a-dropped':
      'Gli zeri sono giusti, ma manca a = {a}. Senza a è un’altra funzione. Prova con x = 0.',
    'fn.quad.forms.feedback.vertex-sign':
      'Attenzione al segno: la parentesi deve valere 0 nel vertice, quindi in x = {u}.',
    'fn.quad.forms.feedback.completion-not-times-a':
      'Il termine aggiunto sta nella parentesi preceduta da a = {a}. Sottrailo a volte. Verifica: sviluppa la forma canonica.',
    'fn.quad.forms.feedback.y-is-c': 'v non è c. c è f(0); v è f(u), l’altezza del vertice.',
    'fn.quad.forms.feedback.signs-kept':
      'Attenzione al segno: la parentesi x − 3 vale 0 in x = 3. Allo zero 3 corrisponde quindi la parentesi (x − 3).',
    'fn.quad.forms.lesson.explain':
      'Una funzione, tre forme: la forma generale {normal} mostra l’intercetta con l’asse y 5. La forma canonica {vertex} mostra S(3 | −4). La forma fattorizzata {factored} mostra gli zeri 1 e 5.',
    'fn.quad.forms.lesson.keep-a':
      'Il numero a è uguale in tutte e tre le forme. Non dimenticarlo: {right} non è lo stesso di {wrong}.',
    'fn.quad.forms.lesson.practice': 'Ora tocca a te.',
    'fn.quadratic.summary.h-forms': 'Tre forme di una funzione quadratica',
    'fn.quadratic.summary.forms':
      'Forma generale, forma canonica e forma fattorizzata. Il numero a è uguale in tutte e tre le forme. La forma fattorizzata esiste solo se la parabola tocca l’asse x.',
    'fn.quadratic.summary.a':
      'a > 0: aperta verso l’alto, il vertice è il punto più basso. a < 0: aperta verso il basso, punto più alto. Se il valore assoluto di a è maggiore di 1, la parabola è più stretta della parabola di base, altrimenti più larga.',
    'fn.quadratic.summary.shift':
      'y = (x − 3)² − 4 è la parabola di base, spostata di 3 verso destra e di 4 verso il basso.',
    'fn.quadratic.summary.h-vertex': 'Il vertice',
    'fn.quadratic.summary.vertex':
      'Dalla forma canonica leggi S(u | v): u è il numero per cui la parentesi vale 0. Dalla forma generale calcoli:',
    'fn.quadratic.summary.h-zeros': 'Gli zeri',
    'fn.quadratic.summary.zeros':
      'Poni f(x) = 0. Se a e v hanno segni diversi, ci sono due zeri, se v = 0, uno, altrimenti nessuno. Gli zeri sono simmetrici rispetto a u.',
    'fn.quadratic.summary.h-which': 'Quale forma per cosa?',
    'fn.quadratic.summary.which':
      'Intercetta con l’asse y: forma generale. Vertice, valore massimo o minimo: forma canonica. Zeri: forma fattorizzata.',
    'fn.quadratic.summary.word.parabola': 'parabola',
    'fn.quadratic.summary.word.parabola.meaning':
      'Il grafico di una funzione quadratica. y = x² è la parabola di base.',
    'fn.quadratic.summary.word.vertex': 'vertice',
    'fn.quadratic.summary.word.vertex.meaning': 'Il punto più basso o più alto della parabola.',
    'fn.quadratic.summary.word.axis': 'asse di simmetria',
    'fn.quadratic.summary.word.axis.meaning': 'La retta verticale che passa per il vertice.',
    'fn.quadratic.summary.word.zero': 'zero',
    'fn.quadratic.summary.word.zero.meaning': 'Un x con f(x) = 0: lì la parabola tocca l’asse x.',
    'fn.quadratic.summary.word.normal': 'forma generale',
    'fn.quadratic.summary.word.normal.meaning': 'f(x) = ax² + bx + c.',
    'fn.quadratic.summary.word.vertex-form': 'forma canonica',
    'fn.quadratic.summary.word.vertex-form.meaning':
      'f(x) = a(x − u)² + v, con il vertice S(u | v).',
    'fn.quadratic.summary.word.factored': 'forma fattorizzata',
    'fn.quadratic.summary.word.factored.meaning': 'f(x) = a(x − x₁)(x − x₂), con gli zeri x₁ e x₂.',
    'fn.quadratic.use.pasture.who': 'Agricoltrice AFC o agricoltore AFC',
    'fn.quadratic.use.pasture.said':
      'Con 100 m di recinto elettrico lungo un muro diritto si vuole fare un pascolo rettangolare. Con la larghezza x l’area è x · (100 − 2x). Il vertice mostra: largo 25 m e lungo 50 m dà il pascolo più grande, 1250 m².',
    'fn.quadratic.use.pasture.width': 'Larghezza x in m',
    'fn.quadratic.use.pasture.area': 'Area del pascolo',
    'fn.quadratic.use.price.who':
      'Impiegata del commercio al dettaglio AFC o impiegato del commercio al dettaglio AFC',
    'fn.quadratic.use.price.said':
      'Un modello semplice, solo come esempio: al prezzo di p franchi si vendono circa 400 − 20p pezzi. Il fatturato p · (400 − 20p) è una parabola. Se il prezzo è troppo basso o troppo alto, il fatturato cala; è massimo nel vertice.',
    'fn.quadratic.use.price.price': 'Prezzo p in franchi',
    'fn.quadratic.use.price.revenue': 'Fatturato',
    'fn.quadratic.use.fountain.who': 'Alla fontana',
    'fn.quadratic.use.fountain.said':
      'Un getto d’acqua sale e poi ricade. Senza resistenza dell’aria, la sua altezza dopo t secondi è circa 20t − 5t² metri, una parabola aperta verso il basso. Il vertice è il punto più alto: dopo 2 secondi, a 20 m di altezza.',
    'fn.quadratic.use.fountain.time': 'Tempo in secondi',
    'fn.quadratic.use.fountain.height': 'Altezza',
    'fn.quadratic.use.later.who': 'Più avanti in matematica',
    'fn.quadratic.use.later.said':
      'Il vertice è il primo estremo che incontri. Nello studio di funzione trovi gli estremi con la derivata. Le disequazioni di secondo grado le leggi sulla parabola, e in fisica una parabola descrive il moto con accelerazione costante.',
  },
  en: {
    'fn.quad.vertex.prompt.point': 'Here is {f}. Find the vertex S.',
    'fn.quad.vertex.prompt.shape': 'Here is {f}. What does the parabola look like?',
    'fn.quad.vertex.option.shape':
      '{dir, select, up {opens upwards} other {opens downwards}}, {width, select, narrow {narrower} other {wider}} than the standard parabola',
    'fn.quad.vertex.prompt.extreme':
      'Here is {f}. Does f have a smallest or a largest value? Which one?',
    'fn.quad.vertex.option.extreme':
      '{kind, select, min {smallest value} other {largest value}} {value}',
    'fn.quad.vertex.prompt.axis':
      'The table shows values of a quadratic function f. Where is the axis of symmetry of the parabola?',
    'fn.quad.vertex.step.bracket':
      'The bracket is 0 when {bracket}, so at {at}. There f has the value {v}.',
    'fn.quad.vertex.step.point': 'The vertex is S({u} | {v}).',
    'fn.quad.vertex.step.opens':
      '{sign, select, pos {a = {a} is positive: the parabola opens upwards, S is the lowest point.} other {a = {a} is negative: the parabola opens downwards, S is the highest point.}}',
    'fn.quad.vertex.step.width':
      '{width, select, narrow {The absolute value of a is {a}, greater than 1: the parabola is narrower than the standard parabola.} other {The absolute value of a is {a}, less than 1: the parabola is wider than the standard parabola.}}',
    'fn.quad.vertex.step.u': 'The x-coordinate of the vertex:',
    'fn.quad.vertex.step.v': 'Put u into f to get the y-coordinate:',
    'fn.quad.vertex.step.extreme':
      '{kind, select, min {The smallest value of f is {v}.} other {The largest value of f is {v}.}}',
    'fn.quad.vertex.step.zeros': 'From the factored form: the zeros are {a} and {b}.',
    'fn.quad.vertex.step.midpoint': 'The vertex lies exactly halfway between the zeros:',
    'fn.quad.vertex.step.pair': 'Equal values lie symmetrically: f({p}) = f({q}) = {y}.',
    'fn.quad.vertex.step.axis': 'The axis of symmetry lies in the middle:',
    'fn.quad.vertex.step.axis-result': 'The axis of symmetry is the line {eq}.',
    'fn.quad.vertex.hint.bracket': 'For which x is the bracket 0?',
    'fn.quad.vertex.hint.value':
      'Put the x-coordinate into f. That gives the y-coordinate of the vertex.',
    'fn.quad.vertex.hint.formula': 'The x-coordinate of the vertex is u = −b ÷ (2a).',
    'fn.quad.vertex.hint.midpoint': 'The vertex lies exactly halfway between the two zeros.',
    'fn.quad.vertex.hint.table': 'Look for two x-values with the same function value.',
    'fn.quad.vertex.hint.middle':
      'The axis of symmetry lies exactly halfway between these two x-values.',
    'fn.quad.vertex.hint.sign':
      'Is a positive or negative? That decides whether the parabola opens upwards or downwards.',
    'fn.quad.vertex.hint.width': 'Is the absolute value of a greater or less than 1?',
    'fn.quad.vertex.feedback.sign-of-u':
      'Watch the sign: the bracket is 0 when {bracket}, so at {at}. The number in the bracket has the opposite sign.',
    'fn.quad.vertex.feedback.minus-b-forgotten':
      'You worked out b ÷ (2a). The formula has a minus: u = −b ÷ (2a).',
    'fn.quad.vertex.feedback.a-ignored':
      'You divided by 2 instead of 2a. Here a = {a}: divide −b by 2 · a.',
    'fn.quad.vertex.feedback.y-is-c':
      'c is the value at {at}, the y-intercept. The height of the vertex is f(u): put u into f.',
    'fn.quad.vertex.feedback.completion-not-times-a':
      'When you complete the square, the added number sits in the bracket with a = {a} in front. So take it away a times. Check: expand the vertex form.',
    'fn.quad.vertex.lesson.shift':
      '{eq} is the standard parabola {std}, moved. Where is the bracket 0? At {zero}, so at x = 3. That is where the lowest point is, and the value there is −4. So S(3 | −4).',
    'fn.quad.vertex.lesson.sign':
      'Watch the sign: in {eq} the bracket is 0 when {zero}, so at x = −3. The parabola is moved to the left: S(−3 | 2).',
    'fn.quad.vertex.lesson.a':
      'The number {a} in front of the bracket: if it is positive, the parabola opens upwards; if negative, downwards. If its absolute value is greater than 1, the parabola gets narrower; if less than 1, wider.',
    'fn.quad.vertex.lesson.symmetry':
      'A parabola is symmetric. For {f}, f(0) and f(6) are both 5. The axis of symmetry is in the middle: {axis}. The vertex is there: f(3) = −4.',
    'fn.quad.vertex.lesson.complete':
      'Completing the square: make a square out of {part}. We have {square}, which is 9 too much. So {result}. A square is never negative, so −4 is the smallest value.',
    'fn.quad.vertex.lesson.formula': 'In short: {u}. Then put u into f and you get v.',
    'fn.quad.vertex.lesson.practice': 'Your turn.',
    'fn.quad.zeros.set.letter': 'S',
    'fn.quad.zeros.set.read':
      '{size, select, none {S is the empty set} one {S contains only {a}} other {S contains {a} and {b}}}',
    'fn.quad.zeros.prompt.named':
      'Here is {f}. Find the {which, select, larger {larger} other {smaller}} zero.',
    'fn.quad.zeros.prompt.set': 'Here is {f}. Which set contains exactly the zeros?',
    'fn.quad.zeros.prompt.count': 'Here is {f}. How many zeros does f have?',
    'fn.quad.zeros.option.count':
      '{count, select, none {no zero} one {exactly one zero} other {two zeros}}',
    'fn.quad.zeros.prompt.exact':
      'Here is {f}. Find the {which, select, larger {larger} other {smaller}} zero exactly, with a root.',
    'fn.quad.zeros.prompt.rounded':
      'Here is {f}. Find the {which, select, larger {larger} other {smaller}} zero, rounded to two decimal places.',
    'fn.quad.zeros.step.zero': 'Zeros: set f(x) = 0, so {eq}.',
    'fn.quad.zeros.step.count-vertex':
      'The vertex S({u} | {v}) lies {side, select, above {above the x-axis} below {below the x-axis} other {on the x-axis}}, and the parabola opens {dir, select, up {upwards} other {downwards}}.',
    'fn.quad.zeros.step.d': 'The discriminant:',
    'fn.quad.zeros.step.count-d':
      '{sign, select, pos {D is positive.} neg {D is negative.} other {D is 0.}}',
    'fn.quad.zeros.step.count':
      '{count, select, none {So f has no zero.} one {So f has exactly one zero.} other {So f has two zeros.}}',
    'fn.quad.zeros.step.product': 'A product is 0 when one of its factors is 0.',
    'fn.quad.zeros.step.factor': '{eq} gives {sol}.',
    'fn.quad.zeros.step.move-v': 'Move v to the other side: {eq}.',
    'fn.quad.zeros.step.divide-a': 'Divide by a: {eq}.',
    'fn.quad.zeros.step.root': 'Plus or minus the root: {pos} or {neg}.',
    'fn.quad.zeros.step.two': 'The zeros are {a} and {b}.',
    'fn.quad.zeros.step.formula': 'The quadratic formula:',
    'fn.quad.zeros.step.formula-root': 'The quadratic formula; the root {root} stays as it is:',
    'fn.quad.zeros.step.rounded':
      'The {which, select, larger {larger} other {smaller}} zero is {exact}, rounded {value}.',
    'fn.quad.zeros.step.set': 'The set of zeros is {set}.',
    'fn.quad.zeros.step.named':
      'The {which, select, larger {larger} other {smaller}} zero is {eq}.',
    'fn.quad.zeros.hint.bracket': 'For which x does a bracket become 0?',
    'fn.quad.zeros.hint.product':
      'A product is 0 when one of its factors is 0. Each bracket gives a zero.',
    'fn.quad.zeros.hint.zero': 'Set f(x) = 0 and solve for the bracket.',
    'fn.quad.zeros.hint.isolate':
      'Move v to the other side and divide by a. Then: plus or minus the root.',
    'fn.quad.zeros.hint.formula': 'Set f(x) = 0 and use the quadratic formula.',
    'fn.quad.zeros.hint.d': 'First work out the discriminant D = b² − 4ac.',
    'fn.quad.zeros.hint.count-vertex': 'Where is the vertex, and which way does the parabola open?',
    'fn.quad.zeros.hint.count-d': 'Or work out D = b² − 4ac: the sign of D decides.',
    'fn.quad.zeros.feedback.signs-kept':
      'You copied the numbers from the brackets. Ask for each bracket: when is it 0? For x − 3 that is x = 3, for x + 3 it is x = −3.',
    'fn.quad.zeros.feedback.y-intercept':
      'That is {c}, the value at {at}: there the parabola crosses the y-axis. At a zero, y = 0 instead.',
    'fn.quad.zeros.feedback.vertex-root-sign':
      'First move v to the other side: {eq}. Only then can you see whether the number under the root is positive.',
    'fn.quad.zeros.feedback.sign-of-u':
      'Watch the sign in the bracket: it is 0 when {bracket}. The zeros lie symmetrically around that value.',
    'fn.quad.zeros.feedback.sign-of-b-kept':
      'The formula has −b. Write −b down as a step of its own: if b is negative, −b is positive.',
    'fn.quad.zeros.feedback.denominator-a':
      'Below the fraction bar is 2a, not a. Your values came out twice as big.',
    'fn.quad.zeros.feedback.half-divided':
      'The fraction bar covers the whole numerator: divide both −b and the root by 2a.',
    'fn.quad.zeros.lesson.explain':
      'You read the zeros off the factored form. In {f} a bracket is 0 for {a} or {b}. These are the zeros.',
    'fn.quad.zeros.lesson.vertex':
      'From the vertex form: for {f} set f(x) = 0 and move −4 to the other side: {sq}. Plus or minus the root gives {a} or {b}.',
    'fn.quad.zeros.lesson.count':
      'How many zeros? If the vertex lies below the x-axis and the parabola opens upwards, there are two. If it lies on the x-axis, one. Otherwise none.',
    'fn.quad.zeros.lesson.practice': 'Your turn.',
    'fn.quad.forms.prompt.to-normal': 'Write {f} in standard form.',
    'fn.quad.forms.prompt.to-vertex': 'Write {f} in vertex form {form}. Give a, u and v.',
    'fn.quad.forms.prompt.to-factored': 'Write {f} in factored form.',
    'fn.quad.forms.prompt.from-vertex':
      'A parabola has its vertex at S({su} | {sv}) and passes through P({px} | {py}). Find f(x) in standard form.',
    'fn.quad.forms.prompt.from-zeros':
      'A parabola has the zeros {z1} and {z2} and crosses the y-axis at {c}. Find f(x) in standard form.',
    'fn.quad.forms.prompt.which':
      'You want to read off {shows, select, intercept {the y-intercept} vertex {the vertex} other {the zeros}} directly. Which form of f helps?',
    'fn.quad.forms.prompt.fence':
      'A pasture lies along a wall. The other three sides are {size} m of fence. With width x the pasture has the area {eq}. {want, select, place {For which width x is the area largest?} other {What is the largest possible area?}}',
    'fn.quad.forms.prompt.price':
      'A model: at a price of p francs, {size} − {k} · p items are sold. The revenue is {eq}. {want, select, place {At which price is the revenue largest?} other {What is the largest possible revenue?}}',
    'fn.quad.forms.step.result': 'So {eq}.',
    'fn.quad.forms.step.binomial': 'Binomial formula: {eq}.',
    'fn.quad.forms.step.times-a': 'Multiply the whole bracket by a: {eq}.',
    'fn.quad.forms.step.add-v': 'Add {v} to the number without x.',
    'fn.quad.forms.step.brackets': 'Multiply out the brackets: {eq}.',
    'fn.quad.forms.step.times-a-all': 'Multiply every term by {a}.',
    'fn.quad.forms.step.u': 'The x-coordinate of the vertex:',
    'fn.quad.forms.step.v': 'The y-coordinate:',
    'fn.quad.forms.step.vertex-form': 'a stays the same: {eq}, so a = {a}, u = {u} and v = {v}.',
    'fn.quad.forms.step.entries': 'In the boxes: {a} a {u} u {v} v.',
    'fn.quad.forms.step.zeros': 'Solve f(x) = 0. The zeros are {a} and {b}.',
    'fn.quad.forms.step.check-zero': 'Check: {eq}.',
    'fn.quad.forms.step.factored': 'a = {a} stays in front: {eq}.',
    'fn.quad.forms.step.ansatz-vertex': 'Start from the vertex: {eq}.',
    'fn.quad.forms.step.insert-point': 'Put in the point P: {eq}. That gives {a}.',
    'fn.quad.forms.step.ansatz-zeros': 'Start from the zeros: {eq}.',
    'fn.quad.forms.step.insert-zero':
      'Put in x = 0, where f(0) is the y-intercept: {eq}. That gives {a}.',
    'fn.quad.forms.step.expand': 'With a filled in: {eq}. Multiply out.',
    'fn.quad.forms.step.which':
      '{shows, select, intercept {The standard form shows the y-intercept: it is c = f(0).} vertex {The vertex form a(x − u)² + v shows the vertex.} other {The factored form a(x − x₁)(x − x₂) shows the zeros.}}',
    'fn.quad.forms.step.which-read':
      '{shows, select, intercept {Here the y-intercept is {c}.} vertex {Here the vertex is S({u} | {v}).} other {Here the zeros are {z1} and {z2}.}}',
    'fn.quad.forms.step.context-zeros': 'The function is 0 at {a} and at {b}.',
    'fn.quad.forms.step.context-middle': 'The vertex lies in the middle:',
    'fn.quad.forms.step.fence-max': 'The largest area is {eq} m², at a width of {place} m.',
    'fn.quad.forms.step.price-max':
      'The largest revenue is {eq} francs, at a price of {place} francs.',
    'fn.quad.forms.hint.binomial':
      'First work out the square of the bracket with the binomial formula.',
    'fn.quad.forms.hint.times-a': 'Then multiply every term by a.',
    'fn.quad.forms.hint.brackets': 'First multiply out the two brackets: each term with each term.',
    'fn.quad.forms.hint.vertex': 'First find the vertex: u = −b ÷ (2a), then v = f(u).',
    'fn.quad.forms.hint.same-a': 'The number a is the same in all three forms.',
    'fn.quad.forms.hint.zeros': 'First find the zeros.',
    'fn.quad.forms.hint.ansatz-vertex': 'Start with f(x) = a(x − u)² + v and put in the vertex.',
    'fn.quad.forms.hint.ansatz-zeros': 'Start with f(x) = a(x − x₁)(x − x₂) and put in the zeros.',
    'fn.quad.forms.hint.find-a': 'Put in the second point. That gives an equation for a.',
    'fn.quad.forms.hint.which': 'Each form shows something different directly.',
    'fn.quad.forms.hint.which-detail':
      'Standard form: y-intercept. Vertex form: vertex. Factored form: zeros.',
    'fn.quad.forms.hint.context':
      'The function is a parabola that opens downwards. The maximum is at the vertex.',
    'fn.quad.forms.hint.context-middle':
      'Where is the function 0? The vertex lies halfway between.',
    'fn.quad.forms.feedback.a-not-distributed':
      'You multiplied only x² by {a}. First work out the square, then multiply the whole bracket by a.',
    'fn.quad.forms.feedback.middle-term-lost':
      'The square of a difference has three terms: {eq}. Test with x = 1.',
    'fn.quad.forms.feedback.factored-a-dropped':
      'The zeros are right, but a = {a} is missing. Without a it is a different function. Test with x = 0.',
    'fn.quad.forms.feedback.vertex-sign':
      'Watch the sign: the bracket must be 0 at the vertex, so at x = {u}.',
    'fn.quad.forms.feedback.completion-not-times-a':
      'The added number sits in the bracket with a = {a} in front. Take it away a times. Check: expand the vertex form.',
    'fn.quad.forms.feedback.y-is-c': 'v is not c. c is f(0); v is f(u), the height of the vertex.',
    'fn.quad.forms.feedback.signs-kept':
      'Watch the sign: the bracket x − 3 is 0 at x = 3. So the zero 3 belongs to the bracket (x − 3).',
    'fn.quad.forms.lesson.explain':
      'One function, three forms: the standard form {normal} shows the y-intercept 5. The vertex form {vertex} shows S(3 | −4). The factored form {factored} shows the zeros 1 and 5.',
    'fn.quad.forms.lesson.keep-a':
      'The number a is the same in all three forms. Do not forget it: {right} is not the same as {wrong}.',
    'fn.quad.forms.lesson.practice': 'Your turn.',
    'fn.quadratic.summary.h-forms': 'Three forms of a quadratic function',
    'fn.quadratic.summary.forms':
      'Standard form, vertex form and factored form. The number a is the same in all three. The factored form exists only when the parabola meets the x-axis.',
    'fn.quadratic.summary.a':
      'a > 0: opens upwards, the vertex is the lowest point. a < 0: opens downwards, highest point. If the absolute value of a is greater than 1, the parabola is narrower than the standard parabola, otherwise wider.',
    'fn.quadratic.summary.shift':
      'y = (x − 3)² − 4 is the standard parabola moved 3 to the right and 4 down.',
    'fn.quadratic.summary.h-vertex': 'The vertex',
    'fn.quadratic.summary.vertex':
      'From the vertex form you read off S(u | v): u is the number that makes the bracket 0. From the standard form you work out:',
    'fn.quadratic.summary.h-zeros': 'The zeros',
    'fn.quadratic.summary.zeros':
      'Set f(x) = 0. If a and v have opposite signs, there are two zeros; if v = 0, one; otherwise none. The zeros lie symmetrically around u.',
    'fn.quadratic.summary.h-which': 'Which form for what?',
    'fn.quadratic.summary.which':
      'y-intercept: standard form. Vertex, largest or smallest value: vertex form. Zeros: factored form.',
    'fn.quadratic.summary.word.parabola': 'parabola',
    'fn.quadratic.summary.word.parabola.meaning':
      'The graph of a quadratic function. y = x² is the standard parabola.',
    'fn.quadratic.summary.word.vertex': 'vertex',
    'fn.quadratic.summary.word.vertex.meaning': 'The lowest or highest point of the parabola.',
    'fn.quadratic.summary.word.axis': 'axis of symmetry',
    'fn.quadratic.summary.word.axis.meaning': 'The vertical line through the vertex.',
    'fn.quadratic.summary.word.zero': 'zero',
    'fn.quadratic.summary.word.zero.meaning':
      'An x with f(x) = 0: there the parabola meets the x-axis.',
    'fn.quadratic.summary.word.normal': 'standard form',
    'fn.quadratic.summary.word.normal.meaning': 'f(x) = ax² + bx + c.',
    'fn.quadratic.summary.word.vertex-form': 'vertex form',
    'fn.quadratic.summary.word.vertex-form.meaning':
      'f(x) = a(x − u)² + v, with the vertex S(u | v).',
    'fn.quadratic.summary.word.factored': 'factored form',
    'fn.quadratic.summary.word.factored.meaning':
      'f(x) = a(x − x₁)(x − x₂), with the zeros x₁ and x₂.',
    'fn.quadratic.use.pasture.who': 'Farmer (EFZ)',
    'fn.quadratic.use.pasture.said':
      'With 100 m of electric fence along a straight wall, a rectangular pasture is to be made. With width x the area is x · (100 − 2x). The vertex shows: 25 m wide and 50 m long gives the largest pasture, 1250 m².',
    'fn.quadratic.use.pasture.width': 'Width x in m',
    'fn.quadratic.use.pasture.area': 'Area of the pasture',
    'fn.quadratic.use.price.who': 'Retail specialist (EFZ)',
    'fn.quadratic.use.price.said':
      'A simple model, just as an example: at a price of p francs about 400 − 20p items are sold. The revenue p · (400 − 20p) is a parabola. If the price is too low or too high, the revenue drops; it is largest at the vertex.',
    'fn.quadratic.use.price.price': 'Price p in francs',
    'fn.quadratic.use.price.revenue': 'Revenue',
    'fn.quadratic.use.fountain.who': 'At the fountain',
    'fn.quadratic.use.fountain.said':
      'A jet of water rises and falls again. Without air resistance its height after t seconds is about 20t − 5t² metres, a parabola that opens downwards. The vertex is the highest point: after 2 seconds, 20 m high.',
    'fn.quadratic.use.fountain.time': 'Time in seconds',
    'fn.quadratic.use.fountain.height': 'Height',
    'fn.quadratic.use.later.who': 'Further on in mathematics',
    'fn.quadratic.use.later.said':
      'The vertex is the first extremum you meet. In curve sketching you find extrema with the derivative. You read quadratic inequalities off the parabola, and in physics a parabola describes motion with constant acceleration.',
  },
  rm: {
    'fn.quad.vertex.prompt.point': 'Considerescha {f}. Determinescha il vertex S.',
    'fn.quad.vertex.prompt.shape': 'Considerescha {f}. Co vesa la parabola ora?',
    'fn.quad.vertex.option.shape':
      '{dir, select, up {averta ensi} other {averta engiu}}, {width, select, narrow {pli stretga} other {pli lada}} che la parabola normala',
    'fn.quad.vertex.prompt.extreme':
      'Considerescha {f}. Ha f ina pli pitschna u ina pli gronda valur? Tgenina?',
    'fn.quad.vertex.option.extreme':
      '{kind, select, min {pli pitschna valur} other {pli gronda valur}} {value}',
    'fn.quad.vertex.prompt.axis':
      'La tabella mussa valurs dad ina funcziun quadratica f. Nua è l’axa da simetria da la parabola?',
    'fn.quad.vertex.step.bracket':
      'La parantesa è 0, sche {bracket}, pia tar {at}. Là ha f la valur {v}.',
    'fn.quad.vertex.step.point': 'Il vertex è S({u} | {v}).',
    'fn.quad.vertex.step.opens':
      '{sign, select, pos {a = {a} è positiv: La parabola è averta ensi, S è il punct il pli bass.} other {a = {a} è negativ: La parabola è averta engiu, S è il punct il pli aut.}}',
    'fn.quad.vertex.step.width':
      '{width, select, narrow {La valur absoluta da a è {a}, pia pli gronda che 1: La parabola è pli stretga che la parabola normala.} other {La valur absoluta da a è {a}, pia pli pitschna che 1: La parabola è pli lada che la parabola normala.}}',
    'fn.quad.vertex.step.u': 'La coordinata x dal vertex:',
    'fn.quad.vertex.step.v': 'Metta u en f, quai dat la coordinata y:',
    'fn.quad.vertex.step.extreme':
      '{kind, select, min {La pli pitschna valur da f è {v}.} other {La pli gronda valur da f è {v}.}}',
    'fn.quad.vertex.step.zeros': 'Ord la furma da puncts zero: Ils puncts zero èn {a} e {b}.',
    'fn.quad.vertex.step.midpoint': 'Il vertex è exactamain en il mez tranter ils puncts zero:',
    'fn.quad.vertex.step.pair': 'Valurs eguals èn simetricas: f({p}) = f({q}) = {y}.',
    'fn.quad.vertex.step.axis': 'L’axa da simetria è en il mez:',
    'fn.quad.vertex.step.axis-result': 'L’axa da simetria è la lingia {eq}.',
    'fn.quad.vertex.hint.bracket': 'Per tge x è la parantesa 0?',
    'fn.quad.vertex.hint.value': 'Metta la coordinata x en f. Quai dat la coordinata y dal vertex.',
    'fn.quad.vertex.hint.formula': 'La coordinata x dal vertex è u = −b : (2a).',
    'fn.quad.vertex.hint.midpoint': 'Il vertex è exactamain en il mez tranter ils dus puncts zero.',
    'fn.quad.vertex.hint.table': 'Tschertga duas valurs x cun la medema valur da funcziun.',
    'fn.quad.vertex.hint.middle':
      'L’axa da simetria è exactamain en il mez tranter questas duas valurs x.',
    'fn.quad.vertex.hint.sign':
      'È a positiv u negativ? Quai decida, sche la parabola è averta ensi u engiu.',
    'fn.quad.vertex.hint.width': 'È la valur absoluta da a pli gronda u pli pitschna che 1?',
    'fn.quad.vertex.feedback.sign-of-u':
      'Fa attenziun al segn: La parantesa è 0, sche {bracket}, pia tar {at}. Il dumber en la parantesa ha l’auter segn.',
    'fn.quad.vertex.feedback.minus-b-forgotten':
      'Ti has quintà b : (2a). La formla ha in minus: u = −b : (2a).',
    'fn.quad.vertex.feedback.a-ignored':
      'Ti has dividì tras 2 empè da 2a. Qua è a = {a}: Divida −b tras 2 · a.',
    'fn.quad.vertex.feedback.y-is-c':
      'c è la valur tar {at}, l’intersecziun cun l’axa y. L’autezza dal vertex è f(u): Metta u en f.',
    'fn.quad.vertex.feedback.completion-not-times-a':
      'Tar la cumplettaziun quadratica stat il cumplettament en la parantesa cun a = {a} davant. Perquai stos ti al subtrahar a giadas. Prova: Multiplitgescha ora la furma da vertex.',
    'fn.quad.vertex.lesson.shift':
      '{eq} è la parabola normala {std}, spustada. Nua è la parantesa 0? Tar {zero}, pia tar x = 3. Là è il punct il pli bass, e la valur è −4. Pia S(3 | −4).',
    'fn.quad.vertex.lesson.sign':
      'Fa attenziun al segn: Tar {eq} è la parantesa 0, sche {zero}, pia tar x = −3. La parabola è spustada a sanestra: S(−3 | 2).',
    'fn.quad.vertex.lesson.a':
      'Il dumber {a} davant la parantesa: Sch’el è positiv, è la parabola averta ensi, sch’el è negativ, engiu. Sche sia valur absoluta è pli gronda che 1, daventa la parabola pli stretga, sch’ella è pli pitschna che 1, pli lada.',
    'fn.quad.vertex.lesson.symmetry':
      'Ina parabola è simetrica. Tar {f} èn f(0) ed f(6) omadus 5. L’axa da simetria è en il mez: {axis}. Là è il vertex: f(3) = −4.',
    'fn.quad.vertex.lesson.complete':
      'Cumplettaziun quadratica: Fa da {part} in quadrat. Quai è {square}, pia 9 memia bler. Perquai vala {result}. In quadrat n’è mai negativ, pia è −4 la pli pitschna valur.',
    'fn.quad.vertex.lesson.formula': 'Curt: {u}. Lura mettas ti u en f e survegns v.',
    'fn.quad.vertex.lesson.practice': 'Ussa ti.',
    'fn.quad.zeros.set.letter': 'L',
    'fn.quad.zeros.set.read':
      '{size, select, none {L è la quantitad vida} one {L cuntegna mo {a}} other {L cuntegna {a} e {b}}}',
    'fn.quad.zeros.prompt.named':
      'Considerescha {f}. Determinescha il punct zero {which, select, larger {pli grond} other {pli pitschen}}.',
    'fn.quad.zeros.prompt.set':
      'Considerescha {f}. Tge quantitad cuntegna exactamain ils puncts zero?',
    'fn.quad.zeros.prompt.count': 'Considerescha {f}. Quants puncts zero ha f?',
    'fn.quad.zeros.option.count':
      '{count, select, none {nagin punct zero} one {exactamain in punct zero} other {dus puncts zero}}',
    'fn.quad.zeros.prompt.exact':
      'Considerescha {f}. Determinescha il punct zero {which, select, larger {pli grond} other {pli pitschen}} exactamain, cun ragisch.',
    'fn.quad.zeros.prompt.rounded':
      'Considerescha {f}. Determinescha il punct zero {which, select, larger {pli grond} other {pli pitschen}}, arundà sin duas decimalas.',
    'fn.quad.zeros.step.zero': 'Puncts zero: Metta f(x) = 0, pia {eq}.',
    'fn.quad.zeros.step.count-vertex':
      'Il vertex S({u} | {v}) è {side, select, above {sur l’axa x} below {sut l’axa x} other {sin l’axa x}}, la parabola è averta {dir, select, up {ensi} other {engiu}}.',
    'fn.quad.zeros.step.d': 'La discriminanta:',
    'fn.quad.zeros.step.count-d':
      '{sign, select, pos {D è positiv.} neg {D è negativ.} other {D è 0.}}',
    'fn.quad.zeros.step.count':
      '{count, select, none {Pia n’ha f nagin punct zero.} one {Pia ha f exactamain in punct zero.} other {Pia ha f dus puncts zero.}}',
    'fn.quad.zeros.step.product': 'In product è 0, sch’in factur è 0.',
    'fn.quad.zeros.step.factor': '{eq} dat {sol}.',
    'fn.quad.zeros.step.move-v': 'Metta v sin l’autra vart: {eq}.',
    'fn.quad.zeros.step.divide-a': 'Divida tras a: {eq}.',
    'fn.quad.zeros.step.root': 'Plus u minus la ragisch: {pos} u {neg}.',
    'fn.quad.zeros.step.two': 'Ils puncts zero èn {a} e {b}.',
    'fn.quad.zeros.step.formula': 'La formla da soluziun:',
    'fn.quad.zeros.step.formula-root': 'La formla da soluziun, la ragisch {root} resta:',
    'fn.quad.zeros.step.rounded':
      'Il punct zero {which, select, larger {pli grond} other {pli pitschen}} è {exact}, arundà {value}.',
    'fn.quad.zeros.step.set': 'La quantitad dals puncts zero è {set}.',
    'fn.quad.zeros.step.named':
      'Il punct zero {which, select, larger {pli grond} other {pli pitschen}} è {eq}.',
    'fn.quad.zeros.hint.bracket': 'Per tge x daventa ina parantesa 0?',
    'fn.quad.zeros.hint.product':
      'In product è 0, sch’in factur è 0. Mintga parantesa dat in punct zero.',
    'fn.quad.zeros.hint.zero': 'Metta f(x) = 0 e schliai suenter la parantesa.',
    'fn.quad.zeros.hint.isolate':
      'Metta v sin l’autra vart e divida tras a. Lura: plus u minus la ragisch.',
    'fn.quad.zeros.hint.formula': 'Metta f(x) = 0 e prenda la formla da soluziun.',
    'fn.quad.zeros.hint.d': 'Quinta l’emprim la discriminanta D = b² − 4ac.',
    'fn.quad.zeros.hint.count-vertex': 'Nua è il vertex, e nua è la parabola averta?',
    'fn.quad.zeros.hint.count-d': 'U quinta D = b² − 4ac: Il segn da D decida.',
    'fn.quad.zeros.feedback.signs-kept':
      'Ti has copià ils dumbers ord las parantesas. Dumonda mintga parantesa: Cura è ella 0? Tar x − 3 è quai x = 3, tar x + 3 è quai x = −3.',
    'fn.quad.zeros.feedback.y-intercept':
      'Quai è {c}, la valur tar {at}: Là taglia la parabola l’axa y. Tar in punct zero è percunter y = 0.',
    'fn.quad.zeros.feedback.vertex-root-sign':
      'Metta l’emprim v sin l’autra vart: {eq}. Pir lura vesas ti, sch’il dumber sut la ragisch è positiv.',
    'fn.quad.zeros.feedback.sign-of-u':
      'Fa attenziun al segn en la parantesa: Ella è 0, sche {bracket}. Ils puncts zero èn simetrics enturn questa valur.',
    'fn.quad.zeros.feedback.sign-of-b-kept':
      'En la formla stat −b. Scriva −b sco agen pass: Sche b è negativ, è −b positiv.',
    'fn.quad.zeros.feedback.denominator-a':
      'Sut la lingia da fracziun stat 2a, betg a. Ti has survegnì valurs dubel uschè grondas.',
    'fn.quad.zeros.feedback.half-divided':
      'La lingia da fracziun vala per l’entir numeratur: Divida −b e la ragisch tras 2a.',
    'fn.quad.zeros.lesson.explain':
      'Ord la furma da puncts zero legias ti ils puncts zero. Tar {f} è ina parantesa 0 per {a} u {b}. Quai èn ils puncts zero.',
    'fn.quad.zeros.lesson.vertex':
      'Ord la furma da vertex: Tar {f} mettas ti f(x) = 0 e mettas −4 sin l’autra vart: {sq}. Plus u minus la ragisch dat {a} u {b}.',
    'fn.quad.zeros.lesson.count':
      'Quants puncts zero? Sch’il vertex è sut l’axa x e la parabola è averta ensi, datti dus. Sch’el è sin l’axa x, in. Uschiglio nagin.',
    'fn.quad.zeros.lesson.practice': 'Ussa ti.',
    'fn.quad.forms.prompt.to-normal': 'Scriva {f} en la furma normala.',
    'fn.quad.forms.prompt.to-vertex':
      'Scriva {f} en la furma da vertex {form}. Inditgescha a, u e v.',
    'fn.quad.forms.prompt.to-factored': 'Scriva {f} en la furma da puncts zero.',
    'fn.quad.forms.prompt.from-vertex':
      'Ina parabola ha il vertex S({su} | {sv}) e va tras P({px} | {py}). Determinescha f(x) en la furma normala.',
    'fn.quad.forms.prompt.from-zeros':
      'Ina parabola ha ils puncts zero {z1} e {z2} e taglia l’axa y tar {c}. Determinescha f(x) en la furma normala.',
    'fn.quad.forms.prompt.which':
      'Ti vuls leger directamain {shows, select, intercept {l’intersecziun cun l’axa y} vertex {il vertex} other {ils puncts zero}}. Tge furma da f ta gida?',
    'fn.quad.forms.prompt.fence':
      'Ina pastgira è sper in mir. Las autras trais varts furman {size} m saiv. Cun la ladezza x ha la pastgira la surfatscha {eq}. {want, select, place {Tar tge ladezza x è la surfatscha la pli gronda?} other {Quant gronda è la surfatscha al maximum?}}',
    'fn.quad.forms.prompt.price':
      'In model: Per il pretsch p en francs vegnan vendids {size} − {k} · p tocs. La svieuta è {eq}. {want, select, place {Tar tge pretsch è la svieuta la pli gronda?} other {Quant gronda è la svieuta al maximum?}}',
    'fn.quad.forms.step.result': 'Pia {eq}.',
    'fn.quad.forms.step.binomial': 'Formla binomica: {eq}.',
    'fn.quad.forms.step.times-a': 'Multiplitgescha l’entira parantesa cun a: {eq}.',
    'fn.quad.forms.step.add-v': 'Addescha {v} al dumber senza x.',
    'fn.quad.forms.step.brackets': 'Multiplitgescha ora las parantesas: {eq}.',
    'fn.quad.forms.step.times-a-all': 'Multiplitgescha mintga summand cun {a}.',
    'fn.quad.forms.step.u': 'La coordinata x dal vertex:',
    'fn.quad.forms.step.v': 'La coordinata y:',
    'fn.quad.forms.step.vertex-form': 'a resta il medem: {eq}, pia a = {a}, u = {u} e v = {v}.',
    'fn.quad.forms.step.entries': 'En ils champs: {a} a {u} u {v} v.',
    'fn.quad.forms.step.zeros': 'Schlia f(x) = 0. Ils puncts zero èn {a} e {b}.',
    'fn.quad.forms.step.check-zero': 'Prova: {eq}.',
    'fn.quad.forms.step.factored': 'a = {a} resta davant: {eq}.',
    'fn.quad.forms.step.ansatz-vertex': 'Cumenza cun il vertex: {eq}.',
    'fn.quad.forms.step.insert-point': 'Metta en il punct P: {eq}. Quai dat {a}.',
    'fn.quad.forms.step.ansatz-zeros': 'Cumenza cun ils puncts zero: {eq}.',
    'fn.quad.forms.step.insert-zero':
      'Metta x = 0, là è f(0) l’intersecziun cun l’axa y: {eq}. Quai dat {a}.',
    'fn.quad.forms.step.expand': 'Cun a: {eq}. Multiplitgescha ora.',
    'fn.quad.forms.step.which':
      '{shows, select, intercept {L’intersecziun cun l’axa y mussa la furma normala: Ella è c = f(0).} vertex {Il vertex mussa la furma da vertex a(x − u)² + v.} other {Ils puncts zero mussa la furma da puncts zero a(x − x₁)(x − x₂).}}',
    'fn.quad.forms.step.which-read':
      '{shows, select, intercept {Qua è l’intersecziun cun l’axa y {c}.} vertex {Qua è il vertex S({u} | {v}).} other {Qua èn ils puncts zero {z1} e {z2}.}}',
    'fn.quad.forms.step.context-zeros': 'La funcziun è 0 tar {a} e tar {b}.',
    'fn.quad.forms.step.context-middle': 'Il vertex è en il mez:',
    'fn.quad.forms.step.fence-max': 'La pli gronda surfatscha è {eq} m², tar la ladezza {place} m.',
    'fn.quad.forms.step.price-max':
      'La pli gronda svieuta è {eq} francs, tar il pretsch {place} francs.',
    'fn.quad.forms.hint.binomial':
      'Quinta l’emprim il quadrat da la parantesa cun la formla binomica.',
    'fn.quad.forms.hint.times-a': 'Multiplitgescha lura mintga summand cun a.',
    'fn.quad.forms.hint.brackets':
      'Multiplitgescha l’emprim ora las duas parantesas: mintgin cun mintgin.',
    'fn.quad.forms.hint.vertex': 'Determinescha l’emprim il vertex: u = −b : (2a), lura v = f(u).',
    'fn.quad.forms.hint.same-a': 'Il dumber a è il medem en tut las trais furmas.',
    'fn.quad.forms.hint.zeros': 'Determinescha l’emprim ils puncts zero.',
    'fn.quad.forms.hint.ansatz-vertex': 'Cumenza cun f(x) = a(x − u)² + v e metta en il vertex.',
    'fn.quad.forms.hint.ansatz-zeros':
      'Cumenza cun f(x) = a(x − x₁)(x − x₂) e metta en ils puncts zero.',
    'fn.quad.forms.hint.find-a': 'Metta en il segund punct. Quai dat ina equaziun per a.',
    'fn.quad.forms.hint.which': 'Mintga furma mussa directamain insatge auter.',
    'fn.quad.forms.hint.which-detail':
      'Furma normala: intersecziun cun l’axa y. Furma da vertex: vertex. Furma da puncts zero: puncts zero.',
    'fn.quad.forms.hint.context':
      'La funcziun è ina parabola averta engiu. Il maximum è en il vertex.',
    'fn.quad.forms.hint.context-middle':
      'Nua è la funcziun 0? Il vertex è en il mez tranter quels puncts.',
    'fn.quad.forms.feedback.a-not-distributed':
      'Ti has multiplitgà mo x² cun {a}. Quinta l’emprim il quadrat e multiplitgescha lura l’entira parantesa cun a.',
    'fn.quad.forms.feedback.middle-term-lost':
      'Il quadrat dad ina differenza ha trais summands: {eq}. Prova cun x = 1.',
    'fn.quad.forms.feedback.factored-a-dropped':
      'Ils puncts zero èn corrects, ma a = {a} manca. Senza a èsi in’autra funcziun. Prova cun x = 0.',
    'fn.quad.forms.feedback.vertex-sign':
      'Fa attenziun al segn: La parantesa sto esser 0 tar il vertex, pia tar x = {u}.',
    'fn.quad.forms.feedback.completion-not-times-a':
      'Il cumplettament stat en la parantesa cun a = {a} davant. Subtrahescha el a giadas. Prova: Multiplitgescha ora la furma da vertex.',
    'fn.quad.forms.feedback.y-is-c': 'v n’è betg c. c è f(0); v è f(u), l’autezza dal vertex.',
    'fn.quad.forms.feedback.signs-kept':
      'Fa attenziun al segn: La parantesa x − 3 è 0 tar x = 3. Al punct zero 3 tutga pia la parantesa (x − 3).',
    'fn.quad.forms.lesson.explain':
      'Ina funcziun, trais furmas: La furma normala {normal} mussa l’intersecziun cun l’axa y 5. La furma da vertex {vertex} mussa S(3 | −4). La furma da puncts zero {factored} mussa ils puncts zero 1 e 5.',
    'fn.quad.forms.lesson.keep-a':
      'Il dumber a è il medem en tut las trais furmas. Na l’emblida betg: {right} n’è betg il medem sco {wrong}.',
    'fn.quad.forms.lesson.practice': 'Ussa ti.',
    'fn.quadratic.summary.h-forms': 'Trais furmas dad ina funcziun quadratica',
    'fn.quadratic.summary.forms':
      'Furma normala, furma da vertex e furma da puncts zero. Il dumber a è il medem en tut las trais furmas. La furma da puncts zero datti mo, sche la parabola tutga l’axa x.',
    'fn.quadratic.summary.a':
      'a > 0: averta ensi, il vertex è il punct il pli bass. a < 0: averta engiu, il punct il pli aut. Sche la valur absoluta da a è pli gronda che 1, è la parabola pli stretga che la parabola normala, uschiglio pli lada.',
    'fn.quadratic.summary.shift':
      'y = (x − 3)² − 4 è la parabola normala, spustada per 3 a dretga e per 4 engiu.',
    'fn.quadratic.summary.h-vertex': 'Il vertex',
    'fn.quadratic.summary.vertex':
      'Ord la furma da vertex legias ti S(u | v): u è il dumber, per il qual la parantesa è 0. Ord la furma normala quintas ti:',
    'fn.quadratic.summary.h-zeros': 'Ils puncts zero',
    'fn.quadratic.summary.zeros':
      'Metta f(x) = 0. Han a e v segns differents, datti dus puncts zero, è v = 0, in, uschiglio nagin. Ils puncts zero èn simetrics enturn u.',
    'fn.quadratic.summary.h-which': 'Tge furma per tge?',
    'fn.quadratic.summary.which':
      'Intersecziun cun l’axa y: furma normala. Vertex, pli gronda u pli pitschna valur: furma da vertex. Puncts zero: furma da puncts zero.',
    'fn.quadratic.summary.word.parabola': 'parabola',
    'fn.quadratic.summary.word.parabola.meaning':
      'Il grafic dad ina funcziun quadratica. y = x² è la parabola normala.',
    'fn.quadratic.summary.word.vertex': 'vertex',
    'fn.quadratic.summary.word.vertex.meaning': 'Il punct il pli bass u il pli aut da la parabola.',
    'fn.quadratic.summary.word.axis': 'axa da simetria',
    'fn.quadratic.summary.word.axis.meaning': 'La lingia verticala tras il vertex.',
    'fn.quadratic.summary.word.zero': 'punct zero',
    'fn.quadratic.summary.word.zero.meaning': 'In x cun f(x) = 0: Là tutga la parabola l’axa x.',
    'fn.quadratic.summary.word.normal': 'furma normala',
    'fn.quadratic.summary.word.normal.meaning': 'f(x) = ax² + bx + c.',
    'fn.quadratic.summary.word.vertex-form': 'furma da vertex',
    'fn.quadratic.summary.word.vertex-form.meaning':
      'f(x) = a(x − u)² + v, cun il vertex S(u | v).',
    'fn.quadratic.summary.word.factored': 'furma da puncts zero',
    'fn.quadratic.summary.word.factored.meaning':
      'f(x) = a(x − x₁)(x − x₂), cun ils puncts zero x₁ e x₂.',
    'fn.quadratic.use.pasture.who': 'Puraua EFZ u pur EFZ',
    'fn.quadratic.use.pasture.said':
      'Cun 100 m saiv electric lung in mir dretg duai nascher ina pastgira rectangulara. Cun la ladezza x è la surfatscha x · (100 − 2x). Il vertex mussa: 25 m lad e 50 m lung dat la pli gronda pastgira, 1250 m².',
    'fn.quadratic.use.pasture.width': 'Ladezza x en m',
    'fn.quadratic.use.pasture.area': 'Surfatscha da la pastgira',
    'fn.quadratic.use.price.who': 'Spezialista da commerzi en detail EFZ',
    'fn.quadratic.use.price.said':
      'In model simpel, mo sco exempel: Per il pretsch p en francs vegnan vendids var 400 − 20p tocs. La svieuta p · (400 − 20p) è ina parabola. Sch’il pretsch è memia bass u memia aut, sa reducescha la svieuta; la pli gronda è ella en il vertex.',
    'fn.quadratic.use.price.price': 'Pretsch p en francs',
    'fn.quadratic.use.price.revenue': 'Svieuta',
    'fn.quadratic.use.fountain.who': 'Tar la funtauna',
    'fn.quadratic.use.fountain.said':
      'In rai d’aua sa auza e croda puspè. Senza resistenza da l’aria è si’autezza suenter t secundas var 20t − 5t² meters, ina parabola averta engiu. Il vertex è il punct il pli aut: suenter 2 secundas, 20 m aut.',
    'fn.quadratic.use.fountain.time': 'Temp en secundas',
    'fn.quadratic.use.fountain.height': 'Autezza',
    'fn.quadratic.use.later.who': 'Vinavant en la matematica',
    'fn.quadratic.use.later.said':
      'Il vertex è l’emprim extrem che ti emprendas d’enconuscher. En l’analisa da curvas chattas ti extrems cun la derivada. Inequaziuns quadraticas legias ti giu da la parabola, ed en la fisica descriva ina parabola il moviment cun acceleraziun constanta.',
  },
}
