/**
 * Messages of fn.concept in all five locales (CLAUDE.md: never ß; French NNBSP before ? ! ; and
 * NBSP before :). fr-CH says "fonction réciproque" for f⁻¹ and "inverse" for 1/f; rm awaits native review.
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'fn.concept.rel.geq': 'grösser oder gleich',
    'fn.concept.rel.gt': 'grösser als',
    'fn.concept.rel.leq': 'kleiner oder gleich',
    'fn.concept.rel.neq': 'ungleich',
    'fn.concept.both': '{a} und {b}',
    'fn.concept.pt': '({x} | {y})',
    'fn.concept.all-real': 'alle reellen Zahlen',
    'fn.unit.francs': 'Fr.',
    'fn.notation.prompt.value': 'Gegeben ist {rule}. Berechne {expr}.',
    'fn.notation.prompt.term': 'Gegeben ist {rule}. Bestimme den Term von {expr}.',
    'fn.notation.prompt.solve': 'Gegeben ist {rule}. Für welches x gilt {eq}?',
    'fn.notation.prompt.solve-larger':
      'Gegeben ist {rule}. Die Gleichung {eq} hat zwei Lösungen. Gib die grössere an.',
    'fn.notation.step.insert': 'Setze {a} für jedes x ein, mit Klammern: {eq}',
    'fn.notation.step.square':
      'Zuerst die Potenz: {eq}. Das Quadrat einer negativen Zahl ist positiv.',
    'fn.notation.step.den': 'Rechne den Nenner aus: {eq}',
    'fn.notation.step.rad': 'Rechne unter der Wurzel: {eq}',
    'fn.notation.step.result': 'Also ist {eq}.',
    'fn.notation.step.add': 'Zusammen: {eq} = {result}',
    'fn.notation.step.insert-term':
      'Die Eingabe ist {arg}. Ersetze jedes x durch diesen Term in Klammern: {eq}',
    'fn.notation.step.expand': 'Löse die Klammern auf und fasse zusammen: {eq}',
    'fn.notation.step.solve-eq': 'Setze den Term gleich: {eq}',
    'fn.notation.step.solve-lin': 'Löse die Gleichung: {eq1}, also {eq2}.',
    'fn.notation.step.check': 'Probe: {eq}',
    'fn.notation.step.solve-square': 'Löse die Gleichung: {eq}. Also ist x = {pos} oder x = {neg}.',
    'fn.notation.step.larger': 'Die grössere Lösung ist {eq}.',
    'fn.notation.hint.sum': 'Berechne {a} und {b} einzeln, dann addiere.',
    'fn.notation.hint.brackets': 'Ersetze jedes x durch {a}.',
    'fn.notation.hint.den': 'Rechne zuerst den Nenner aus: {den}.',
    'fn.notation.hint.rad': 'Rechne zuerst unter der Wurzel: {rad}.',
    'fn.notation.hint.neg-square': 'Achte auf die Klammern: {eq}.',
    'fn.notation.hint.order': 'Rechne Potenzen zuerst, dann Punkt vor Strich.',
    'fn.notation.hint.machine': 'Die Funktion bekommt {arg} als Eingabe, nicht x.',
    'fn.notation.hint.term-insert': 'Beginne so: {eq}',
    'fn.notation.hint.solve': 'Gesucht ist das x, das den Wert {c} ergibt.',
    'fn.notation.hint.solve-eq': 'Löse die Gleichung {eq}.',
    'fn.notation.hint.solve-square': 'Bringe die Zahl auf die andere Seite: {eq}.',
    'fn.notation.feedback.neg-square':
      'Achte auf die Klammern: {right}. Ohne Klammern rechnest du {wrong}.',
    'fn.notation.feedback.neg-square-term': 'Setze −x in Klammern ein: (−x)² = x², nicht −x².',
    'fn.notation.feedback.shift-outside':
      'Du hast {c} zum Funktionswert gerechnet. Bei {expr} ist {arg} die Eingabe: Ersetze jedes x durch ({arg}).',
    'fn.notation.feedback.scale-outside':
      'Du hast den Funktionswert mit {k} multipliziert. Bei {expr} ist {arg} die Eingabe: Ersetze jedes x durch ({arg}).',
    'fn.notation.lesson.machine':
      'Eine Funktion ist wie eine Maschine: Was du hineingibst, ersetzt jedes x. Bei {rule} gibst du −3 hinein, mit Klammern: {eq} = 15.',
    'fn.notation.lesson.term':
      'Die Eingabe darf auch ein Term sein. Gib a + 1 hinein, wieder in Klammern: {eq}.',
    'fn.notation.lesson.practice': 'Jetzt du: Berechne den Funktionswert.',
    'fn.domain.prompt.excluded': 'Für welches x ist {rule} nicht definiert?',
    'fn.domain.prompt.min': 'Welches ist die kleinste Zahl in der Definitionsmenge von {rule}?',
    'fn.domain.prompt.max': 'Welches ist die grösste Zahl in der Definitionsmenge von {rule}?',
    'fn.domain.prompt.choice': 'Welches ist die Definitionsmenge von {rule}?',
    'fn.domain.prompt.range-min': 'Welches ist der kleinste Funktionswert von {rule}?',
    'fn.domain.prompt.range-max': 'Welches ist der grösste Funktionswert von {rule}?',
    'fn.domain.prompt.range-choice': 'Welche Werte nimmt {rule} an? Wähle die Wertemenge.',
    'fn.domain.step.so': 'Also: {r}.',
    'fn.domain.step.divide': 'Aus {r1} folgt, geteilt durch {m}: {r2}.',
    'fn.domain.step.den-zero': 'Der Nenner darf nicht 0 sein: {r}.',
    'fn.domain.step.excluded': 'Für x = {v} ist f nicht definiert. Alle anderen x sind erlaubt.',
    'fn.domain.step.radicand': 'Unter der Wurzel darf keine negative Zahl stehen: {r}.',
    'fn.domain.step.smallest': 'Die kleinste Zahl in der Definitionsmenge ist {v}.',
    'fn.domain.step.largest': 'Die grösste Zahl in der Definitionsmenge ist {v}.',
    'fn.domain.step.two': 'Der Nenner darf nicht 0 sein. {eq} gilt für x = {a} und für x = {b}.',
    'fn.domain.step.domain': 'Die Definitionsmenge: {r}.',
    'fn.domain.step.strict':
      'Die Wurzel steht im Nenner. Bei x = {b} wäre sie 0, also ist auch x = {b} verboten.',
    'fn.domain.step.range-up':
      '{part} ist nie negativ und wird 0 bei x = {h}. Dort ist der Wert am kleinsten.',
    'fn.domain.step.range-down':
      '{part} ist nie negativ und wird 0 bei x = {h}. Mit dem Minus davor ist der Wert dort am grössten.',
    'fn.domain.step.range-root':
      '{part} ist nie negativ und wird 0 bei x = {h}. Dort ist der Wert am kleinsten.',
    'fn.domain.step.smallest-value': 'Der kleinste Funktionswert ist {eq}.',
    'fn.domain.step.largest-value': 'Der grösste Funktionswert ist {eq}.',
    'fn.domain.step.rc-square':
      'x² ist nie negativ und wird 0 bei x = 0. Also sind alle Werte mindestens {k}, und {k} kommt vor.',
    'fn.domain.step.rc-sqrt':
      '√x ist nie negativ und wird 0 bei x = 0. Also sind alle Werte mindestens {k}, und {k} kommt vor.',
    'fn.domain.step.rc-recip':
      '1/x kann jede Zahl ausser 0 sein. Also nimmt f jeden Wert an, nur {k} nicht.',
    'fn.domain.step.range': 'Die Wertemenge: {r}.',
    'fn.domain.hint.den': 'Durch 0 darf man nicht teilen.',
    'fn.domain.hint.solve': 'Löse {eq}.',
    'fn.domain.hint.rad': 'Aus einer negativen Zahl gibt es keine Wurzel.',
    'fn.domain.hint.solve-rel': 'Löse {r}.',
    'fn.domain.hint.dangers':
      'Suche die Gefahren: ein Nenner, der 0 wird, und eine Wurzel aus einer negativen Zahl.',
    'fn.domain.hint.two': 'Für welche x gilt {eq}? Es sind zwei.',
    'fn.domain.hint.strict': 'Die Wurzel steht im Nenner. Darf sie 0 sein?',
    'fn.domain.hint.mixed': 'Prüfe die Wurzel und den Nenner einzeln, dann beides zusammen.',
    'fn.domain.hint.square': 'Ein Quadrat ist nie negativ.',
    'fn.domain.hint.root': 'Eine Wurzel ist nie negativ.',
    'fn.domain.hint.recip': 'Kann 1/x gleich 0 sein?',
    'fn.domain.hint.vertex': 'Für welches x wird {part} gleich 0? Setze dieses x ein.',
    'fn.domain.hint.add': 'Was ändert sich, wenn du noch {k} addierst?',
    'fn.domain.feedback.sign-flipped':
      'Achte auf das Vorzeichen. Lies die Zahl nicht ab, sondern löse {eq}.',
    'fn.domain.feedback.coefficient-ignored': 'Du musst noch durch {m} teilen: {eq}, also x = {v}.',
    'fn.domain.feedback.strict-weak-range':
      'Der Wert {k} kommt vor, nämlich bei x = 0. Darum gehört {k} zur Wertemenge.',
    'fn.domain.feedback.strict-weak-den':
      'Bei x = {b} ist die Wurzel 0, und sie steht im Nenner. Darum ist x = {b} nicht erlaubt.',
    'fn.domain.feedback.strict-weak-root':
      'Die Wurzel aus 0 ist erlaubt. Bei x = {b} ist f definiert, also gehört {b} dazu.',
    'fn.domain.feedback.vertex-x':
      '{h} ist die x-Koordinate des tiefsten oder höchsten Punkts. Gesucht ist der Funktionswert dort: {eq}.',
    'fn.domain.lesson.dangers':
      'Die Definitionsmenge enthält alle x, für die die Regel Sinn ergibt. Gefahr 1: Durch 0 darf man nicht teilen. Bei {frac} gilt darum {r}.',
    'fn.domain.lesson.root':
      'Gefahr 2: Aus einer negativen Zahl gibt es keine Wurzel. Bei {root} muss {r1} sein, also {r2}.',
    'fn.domain.lesson.practice': 'Jetzt du: Welches x ist verboten?',
    'fn.inverse.option.none': 'auf keiner Menge',
    'fn.inverse.prompt.formula': 'Bestimme die Umkehrfunktion von {rule}.',
    'fn.inverse.prompt.restricted': 'Bestimme die Umkehrfunktion von {rule} für {r}.',
    'fn.inverse.prompt.value': 'Gegeben ist {rule}. Berechne {expr}.',
    'fn.inverse.prompt.table': 'Die Tabelle zeigt Werte der linearen Funktion f. Bestimme {expr}.',
    'fn.inverse.prompt.invertible':
      'Auf ganz ℝ ist {rule} nicht umkehrbar. Auf welcher Menge ist f umkehrbar?',
    'fn.inverse.prompt.point':
      'Der Punkt {p} liegt auf dem Graphen von f. Welcher Punkt liegt sicher auf dem Graphen von {finv}?',
    'fn.inverse.step.y': 'Schreibe {eq}.',
    'fn.inverse.step.solve': 'Löse nach x auf: {eq1}, also {eq2}.',
    'fn.inverse.step.solve1': 'Löse nach x auf: {eq}.',
    'fn.inverse.step.solve-root': 'Quadriere beide Seiten: {eq1}, also {eq2}.',
    'fn.inverse.step.solve-square':
      'Löse nach x auf: {eq1}. Weil x ≥ 0 ist, gilt die positive Wurzel: {eq2}.',
    'fn.inverse.step.swap-check': 'Vertausche die Namen x und y: {eq}. Probe: {eq1} und {eq2}.',
    'fn.inverse.step.swap-domain':
      'Vertausche die Namen x und y: {eq}. Definitionsmenge und Wertemenge tauschen die Rollen: Das gilt für {r}.',
    'fn.inverse.step.ask': '{expr} fragt: Welches x ergibt {c}?',
    'fn.inverse.step.solve-eq': 'Löse {eq}: x = {x0}. Probe: {check}.',
    'fn.inverse.step.table': 'Suche {c} in der Zeile f(x). Darüber steht x = {x0}, denn {check}.',
    'fn.inverse.step.invertible':
      'Der Graph ist eine Parabel mit dem Scheitel bei x = {h}. Links und rechts davon gibt es x mit dem gleichen Wert, zum Beispiel {eq}.',
    'fn.inverse.step.half':
      'Ab dem Scheitel gehört zu jedem Wert genau ein x. Also ist f umkehrbar für {r}.',
    'fn.inverse.step.point': 'Die Umkehrfunktion macht f rückgängig: Aus {eq1} folgt {eq2}.',
    'fn.inverse.step.mirror':
      'Am Graphen: Die Spiegelung an der Geraden {eq} vertauscht die Koordinaten. Aus {a} wird {b}.',
    'fn.inverse.hint.y': 'Schreibe {eq} und löse nach x auf.',
    'fn.inverse.hint.reverse':
      'Mache die Rechenschritte von f rückgängig, und zwar in umgekehrter Reihenfolge. Am Schluss vertauschst du x und y.',
    'fn.inverse.hint.which': '{expr} fragt: Welches x ergibt {c}?',
    'fn.inverse.hint.solve': 'Löse die Gleichung {eq}.',
    'fn.inverse.hint.table': 'Suche {c} in der Zeile f(x).',
    'fn.inverse.hint.one': 'Umkehrbar heisst: Jeder Wert gehört zu genau einem x.',
    'fn.inverse.hint.symmetric': 'Vergleiche {a} und {b}.',
    'fn.inverse.hint.undo': 'Die Umkehrfunktion macht f rückgängig.',
    'fn.inverse.hint.mirror': 'Die Spiegelung an der Geraden {eq} vertauscht die Koordinaten.',
    'fn.inverse.feedback.reciprocal':
      'Das ist {recip}, der Kehrwert. Die −1 bei der Umkehrfunktion heisst «rückgängig machen», nicht «Kehrwert».',
    'fn.inverse.feedback.reciprocal-point':
      'Das sind die Kehrwerte. Die Umkehrfunktion vertauscht die Koordinaten, sie bildet keine Kehrwerte.',
    'fn.inverse.feedback.order':
      'Du hast die Rechenschritte umgekehrt, aber nicht ihre Reihenfolge. Was f zuletzt macht, macht die Umkehrfunktion zuerst. Prüfe mit einer Zahl.',
    'fn.inverse.feedback.value':
      'Du hast {wrong} berechnet. {expr} fragt umgekehrt: Welches x ergibt {c}?',
    'fn.inverse.lesson.backwards':
      '{rule} rechnet «mal 3, dann minus 6». Die Umkehrfunktion läuft rückwärts: zuerst plus 6, dann durch 3. Also {inv}.',
    'fn.inverse.lesson.check':
      'Probe mit einer Zahl: {eq1} und {eq2}. Achtung: {recip} ist der Kehrwert, nicht die Umkehrfunktion.',
    'fn.inverse.lesson.equation':
      'Bei f(x) = 2x + 1 fragt {q}: Welches x ergibt 7? Löse {eq}: x = 3. Machst du das mit y statt 7, bekommst du die ganze Umkehrfunktion: {inv}.',
    'fn.inverse.lesson.mirror':
      'Am Graphen ist die Umkehrfunktion das Spiegelbild an der Geraden {line}. Aus dem Punkt {a} wird {b}.',
    'fn.inverse.lesson.practice': 'Jetzt du: Bestimme die Umkehrfunktion.',
    'fn.compose.prompt.value': 'Gegeben sind {f} und {g}. Berechne {expr}.',
    'fn.compose.prompt.value-one': 'Gegeben ist {f}. Berechne {expr}.',
    'fn.compose.prompt.term': 'Gegeben sind {f} und {g}. Bestimme den Term von {expr}.',
    'fn.compose.prompt.decompose':
      'Die Funktion {h} ist eine Verkettung {fg}. Welches ist die innere Funktion g?',
    'fn.compose.step.inner-value':
      'Von innen nach aussen. Zuerst die innere Funktion {rule}: {eq}.',
    'fn.compose.step.outer-value': 'Dann die äussere Funktion {rule}: {detail}, also {eq}.',
    'fn.compose.step.value-result': 'Ergebnis: {eq}.',
    'fn.compose.step.insert': 'Ersetze in {outer} jedes x durch den inneren Term {inner}: {eq}',
    'fn.compose.step.collect': 'Vereinfacht: {eq}',
    'fn.compose.step.last-pow':
      'Was wird zuletzt gerechnet? Die {n}. Potenz. Das ist die äussere Funktion: {eq}.',
    'fn.compose.step.last-sqrt':
      'Was wird zuletzt gerechnet? Die Wurzel. Das ist die äussere Funktion: {eq}.',
    'fn.compose.step.inner': 'Was in ihr drin steht, ist die innere Funktion: {eq}.',
    'fn.compose.step.decompose-check': 'Probe: {eq}.',
    'fn.compose.hint.inside': 'Von innen nach aussen: Berechne zuerst {inner}.',
    'fn.compose.hint.then': 'Setze das Ergebnis in {outer} ein.',
    'fn.compose.hint.term':
      'Ersetze in {outer} jedes x durch den ganzen Term {inner}, in Klammern.',
    'fn.compose.hint.binomial': 'Quadriere die ganze Klammer {sq} mit der binomischen Formel.',
    'fn.compose.hint.start': 'Beginne so: {eq}',
    'fn.compose.hint.last': 'Was rechnest du bei {h} ganz zuletzt?',
    'fn.compose.hint.inner':
      'Die innere Funktion wird zuerst gerechnet. Sie steht in der äusseren drin.',
    'fn.compose.feedback.order-swapped':
      'Du hast zuerst {first} angewendet. Bei {expr} kommt zuerst {inner} dran: von innen nach aussen.',
    'fn.compose.feedback.product':
      'Du hast die beiden Funktionen multipliziert. Verketten heisst einsetzen: Das Ergebnis der inneren Funktion kommt in die äussere.',
    'fn.compose.feedback.square-termwise':
      'Quadriere die ganze Klammer, nicht jeden Summanden einzeln: {eq}.',
    'fn.compose.feedback.outer-chosen':
      'Das ist die äussere Funktion: Sie wird zuletzt gerechnet. Die innere Funktion steht in ihr drin.',
    'fn.compose.lesson.chain':
      'Gegeben sind {f} und {g}. Bei f(g(3)) rechnest du von innen nach aussen: zuerst g, dann f. {eq1} = {v1}. Umgekehrt ergibt {eq2} = {v2}. Die Reihenfolge zählt.',
    'fn.compose.lesson.term':
      'Mit Termen: Ersetze in f jedes x durch den ganzen Term x². So wird {eq}.',
    'fn.compose.lesson.practice': 'Jetzt du: Rechne von innen nach aussen.',
    'fn.concept.summary.h-function': 'Funktionen und Funktionswerte',
    'fn.concept.summary.function':
      'Eine Funktion f ordnet jedem x der Definitionsmenge genau einen Wert f(x) zu. Für f(a) ersetzt du jedes x durch a, in Klammern. Die Eingabe darf auch ein Term sein, zum Beispiel f(a + 1).',
    'fn.concept.summary.brackets': 'Negative Zahlen und Terme kommen in Klammern:',
    'fn.concept.summary.h-domain': 'Definitionsmenge und Wertemenge',
    'fn.concept.summary.domain':
      'Die Definitionsmenge enthält alle x, für die die Regel Sinn ergibt: kein Nenner 0, keine Wurzel aus einer negativen Zahl. Setze den Nenner gleich 0 und schliesse diese x aus; setze den Radikanden ≥ 0 und löse.',
    'fn.concept.summary.range':
      'Die Wertemenge enthält alle Funktionswerte. Ein Quadrat und eine Wurzel sind nie negativ:',
    'fn.concept.summary.h-inverse': 'Die Umkehrfunktion',
    'fn.concept.summary.inverse':
      'Die Umkehrfunktion f⁻¹ macht f rückgängig. So findest du sie: y = f(x) schreiben, nach x auflösen, x und y vertauschen. f⁻¹ ist nicht der Kehrwert 1/f.',
    'fn.concept.summary.mirror':
      'Der Graph von f⁻¹ ist das Spiegelbild des Graphen von f an der Geraden y = x.',
    'fn.concept.summary.h-compose': 'Funktionen verketten',
    'fn.concept.summary.compose':
      'f ∘ g heisst «f nach g»: zuerst g, dann f. Von innen nach aussen rechnen. Meistens ist f(g(x)) nicht gleich g(f(x)).',
    'fn.concept.summary.word.domain': 'Definitionsmenge',
    'fn.concept.summary.word.domain.meaning': 'Alle x, die man einsetzen darf.',
    'fn.concept.summary.word.range': 'Wertemenge',
    'fn.concept.summary.word.range.meaning': 'Alle Werte, die f annimmt.',
    'fn.concept.summary.word.inverse': 'Umkehrfunktion',
    'fn.concept.summary.word.inverse.meaning': 'Die Funktion, die f rückgängig macht.',
    'fn.concept.summary.word.compose': 'Verkettung',
    'fn.concept.summary.word.compose.meaning': 'Zwei Funktionen nacheinander ausführen.',
    'fn.concept.summary.word.inner-outer': 'innere und äussere Funktion',
    'fn.concept.summary.word.inner-outer.meaning':
      'Bei f(g(x)) ist g die innere Funktion (zuerst), f die äussere (zuletzt).',
    'fn.use.currency.who': 'Ferien in Italien',
    'fn.use.currency.said':
      'Zum Beispiel bei einem Kurs von 0.95 Euro pro Franken: {f} rechnet Franken in Euro um. Zurück geht es mit der Umkehrfunktion {inv}. Der echte Kurs ändert sich jeden Tag.',
    'fn.use.currency.francs': 'Franken',
    'fn.use.currency.euros': 'Euro',
    'fn.use.fahrenheit.who': 'Ein amerikanisches Backrezept',
    'fn.use.fahrenheit.said':
      'Das Rezept sagt 350 °F. Aus Celsius wird Fahrenheit mit {f}. Die Umkehrfunktion {inv} gibt die Temperatur für den Ofen: etwa 177 °C.',
    'fn.use.fahrenheit.oven': 'Temperatur in °F',
    'fn.use.fahrenheit.celsius': 'Temperatur in °C',
    'fn.use.vat-discount.who': 'Eine Kauffrau EFZ im Detailhandel',
    'fn.use.vat-discount.said':
      'Ein Preis bekommt 8.1 % Mehrwertsteuer: {f}. Danach gibt es 10 % Rabatt: {g}. Der Endpreis ist die Verkettung g(f(x)). Hier spielt die Reihenfolge keine Rolle, weil beide Funktionen nur multiplizieren.',
    'fn.use.vat-discount.net': 'Preis ohne MWST in Fr.',
    'fn.use.vat-discount.with-vat': 'mit MWST',
    'fn.use.vat-discount.final': 'mit MWST und Rabatt',
    'fn.use.calibration.who': 'Ein Laborant EFZ',
    'fn.use.calibration.said':
      'Ein Messgerät zeigt ein Signal s, das von der Konzentration c abhängt, zum Beispiel {f}. Gemessen wird s, gesucht ist c: Dafür braucht es die Umkehrfunktion {inv}.',
    'fn.use.calibration.signal': 'Signal s',
    'fn.use.calibration.concentration': 'Konzentration c',
    'fn.use.programs.who': 'Ein Informatikstudium',
    'fn.use.programs.said':
      'Programme bestehen aus Funktionen, die nacheinander laufen: {fg}. Ein Decoder ist die Umkehrfunktion eines Encoders. Diese Ideen kommen später in der Analysis wieder: Die Kettenregel braucht die innere und die äussere Funktion.',
  },
  'fr-CH': {
    'fn.concept.rel.geq': 'supérieur ou égal à',
    'fn.concept.rel.gt': 'supérieur à',
    'fn.concept.rel.leq': 'inférieur ou égal à',
    'fn.concept.rel.neq': 'différent de',
    'fn.concept.both': '{a} et {b}',
    'fn.concept.pt': '({x} ; {y})',
    'fn.concept.all-real': 'tous les nombres réels',
    'fn.unit.francs': 'Fr.',
    'fn.notation.prompt.value': 'Soit {rule}. Calcule {expr}.',
    'fn.notation.prompt.term': 'Soit {rule}. Détermine l’expression de {expr}.',
    'fn.notation.prompt.solve': 'Soit {rule}. Pour quel x a-t-on {eq} ?',
    'fn.notation.prompt.solve-larger':
      'Soit {rule}. L’équation {eq} a deux solutions. Donne la plus grande.',
    'fn.notation.step.insert': 'Remplace chaque x par {a}, avec des parenthèses : {eq}',
    'fn.notation.step.square':
      'D’abord la puissance : {eq}. Le carré d’un nombre négatif est positif.',
    'fn.notation.step.den': 'Calcule le dénominateur : {eq}',
    'fn.notation.step.rad': 'Calcule sous la racine : {eq}',
    'fn.notation.step.result': 'Donc {eq}.',
    'fn.notation.step.add': 'Ensemble : {eq} = {result}',
    'fn.notation.step.insert-term':
      'L’entrée est {arg}. Remplace chaque x par cette expression entre parenthèses : {eq}',
    'fn.notation.step.expand': 'Développe et réduis : {eq}',
    'fn.notation.step.solve-eq': 'Pose l’égalité : {eq}',
    'fn.notation.step.solve-lin': 'Résous l’équation : {eq1}, donc {eq2}.',
    'fn.notation.step.check': 'Vérification : {eq}',
    'fn.notation.step.solve-square': 'Résous l’équation : {eq}. Donc x = {pos} ou x = {neg}.',
    'fn.notation.step.larger': 'La plus grande solution est {eq}.',
    'fn.notation.hint.sum': 'Calcule {a} et {b} séparément, puis additionne.',
    'fn.notation.hint.brackets': 'Remplace chaque x par {a}.',
    'fn.notation.hint.den': 'Calcule d’abord le dénominateur : {den}.',
    'fn.notation.hint.rad': 'Calcule d’abord sous la racine : {rad}.',
    'fn.notation.hint.neg-square': 'Attention aux parenthèses : {eq}.',
    'fn.notation.hint.order': 'D’abord les puissances, puis la multiplication avant l’addition.',
    'fn.notation.hint.machine': 'La fonction reçoit {arg} comme entrée, pas x.',
    'fn.notation.hint.term-insert': 'Commence ainsi : {eq}',
    'fn.notation.hint.solve': 'On cherche le x qui donne la valeur {c}.',
    'fn.notation.hint.solve-eq': 'Résous l’équation {eq}.',
    'fn.notation.hint.solve-square': 'Fais passer le nombre de l’autre côté : {eq}.',
    'fn.notation.feedback.neg-square':
      'Attention aux parenthèses : {right}. Sans parenthèses, tu calcules {wrong}.',
    'fn.notation.feedback.neg-square-term': 'Mets −x entre parenthèses : (−x)² = x², pas −x².',
    'fn.notation.feedback.shift-outside':
      'Tu as ajouté {c} à la valeur de la fonction. Dans {expr}, l’entrée est {arg} : remplace chaque x par ({arg}).',
    'fn.notation.feedback.scale-outside':
      'Tu as multiplié la valeur de la fonction par {k}. Dans {expr}, l’entrée est {arg} : remplace chaque x par ({arg}).',
    'fn.notation.lesson.machine':
      'Une fonction est comme une machine : ce que tu y mets remplace chaque x. Pour {rule}, tu mets −3, avec des parenthèses : {eq} = 15.',
    'fn.notation.lesson.term':
      'L’entrée peut aussi être une expression. Mets a + 1, de nouveau entre parenthèses : {eq}.',
    'fn.notation.lesson.practice': 'À toi : calcule la valeur de la fonction.',
    'fn.domain.prompt.excluded': 'Pour quel x la fonction {rule} n’est-elle pas définie ?',
    'fn.domain.prompt.min': 'Quel est le plus petit nombre de l’ensemble de définition de {rule} ?',
    'fn.domain.prompt.max': 'Quel est le plus grand nombre de l’ensemble de définition de {rule} ?',
    'fn.domain.prompt.choice': 'Quel est l’ensemble de définition de {rule} ?',
    'fn.domain.prompt.range-min': 'Quelle est la plus petite valeur de {rule} ?',
    'fn.domain.prompt.range-max': 'Quelle est la plus grande valeur de {rule} ?',
    'fn.domain.prompt.range-choice':
      'Quelles valeurs la fonction {rule} prend-elle ? Choisis l’ensemble image.',
    'fn.domain.step.so': 'Donc : {r}.',
    'fn.domain.step.divide': 'De {r1}, on tire en divisant par {m} : {r2}.',
    'fn.domain.step.den-zero': 'Le dénominateur ne doit pas valoir 0 : {r}.',
    'fn.domain.step.excluded': 'Pour x = {v}, f n’est pas définie. Tous les autres x sont permis.',
    'fn.domain.step.radicand': 'Sous la racine, il ne doit pas y avoir de nombre négatif : {r}.',
    'fn.domain.step.smallest': 'Le plus petit nombre de l’ensemble de définition est {v}.',
    'fn.domain.step.largest': 'Le plus grand nombre de l’ensemble de définition est {v}.',
    'fn.domain.step.two':
      'Le dénominateur ne doit pas valoir 0. {eq} est vrai pour x = {a} et pour x = {b}.',
    'fn.domain.step.domain': 'L’ensemble de définition : {r}.',
    'fn.domain.step.strict':
      'La racine est au dénominateur. En x = {b}, elle vaudrait 0, donc x = {b} est aussi interdit.',
    'fn.domain.step.range-up':
      '{part} n’est jamais négatif et vaut 0 en x = {h}. C’est là que la valeur est la plus petite.',
    'fn.domain.step.range-down':
      '{part} n’est jamais négatif et vaut 0 en x = {h}. Avec le moins devant, c’est là que la valeur est la plus grande.',
    'fn.domain.step.range-root':
      '{part} n’est jamais négatif et vaut 0 en x = {h}. C’est là que la valeur est la plus petite.',
    'fn.domain.step.smallest-value': 'La plus petite valeur de la fonction est {eq}.',
    'fn.domain.step.largest-value': 'La plus grande valeur de la fonction est {eq}.',
    'fn.domain.step.rc-square':
      'x² n’est jamais négatif et vaut 0 en x = 0. Donc toutes les valeurs valent au moins {k}, et {k} est atteint.',
    'fn.domain.step.rc-sqrt':
      '√x n’est jamais négatif et vaut 0 en x = 0. Donc toutes les valeurs valent au moins {k}, et {k} est atteint.',
    'fn.domain.step.rc-recip':
      '1/x peut valoir n’importe quel nombre sauf 0. Donc f prend toutes les valeurs, sauf {k}.',
    'fn.domain.step.range': 'L’ensemble image : {r}.',
    'fn.domain.hint.den': 'On ne peut pas diviser par 0.',
    'fn.domain.hint.solve': 'Résous {eq}.',
    'fn.domain.hint.rad': 'Un nombre négatif n’a pas de racine carrée.',
    'fn.domain.hint.solve-rel': 'Résous {r}.',
    'fn.domain.hint.dangers':
      'Cherche les dangers : un dénominateur qui devient 0 et la racine d’un nombre négatif.',
    'fn.domain.hint.two': 'Pour quels x a-t-on {eq} ? Il y en a deux.',
    'fn.domain.hint.strict': 'La racine est au dénominateur. Peut-elle valoir 0 ?',
    'fn.domain.hint.mixed':
      'Vérifie la racine et le dénominateur séparément, puis les deux ensemble.',
    'fn.domain.hint.square': 'Un carré n’est jamais négatif.',
    'fn.domain.hint.root': 'Une racine n’est jamais négative.',
    'fn.domain.hint.recip': '1/x peut-il valoir 0 ?',
    'fn.domain.hint.vertex': 'Pour quel x {part} vaut-il 0 ? Remplace x par cette valeur.',
    'fn.domain.hint.add': 'Qu’est-ce qui change si tu ajoutes encore {k} ?',
    'fn.domain.feedback.sign-flipped':
      'Attention au signe. Ne lis pas simplement le nombre, résous {eq}.',
    'fn.domain.feedback.coefficient-ignored':
      'Tu dois encore diviser par {m} : {eq}, donc x = {v}.',
    'fn.domain.feedback.strict-weak-range':
      'La valeur {k} est atteinte, en x = 0. Donc {k} fait partie de l’ensemble image.',
    'fn.domain.feedback.strict-weak-den':
      'En x = {b}, la racine vaut 0, et elle est au dénominateur. Donc x = {b} n’est pas permis.',
    'fn.domain.feedback.strict-weak-root':
      'La racine de 0 est permise. En x = {b}, f est définie, donc {b} en fait partie.',
    'fn.domain.feedback.vertex-x':
      '{h} est l’abscisse du point le plus bas ou le plus haut. On cherche la valeur de la fonction en ce point : {eq}.',
    'fn.domain.lesson.dangers':
      'L’ensemble de définition contient tous les x pour lesquels la règle a un sens. Danger 1 : on ne peut pas diviser par 0. Pour {frac}, on a donc {r}.',
    'fn.domain.lesson.root':
      'Danger 2 : un nombre négatif n’a pas de racine. Pour {root}, il faut {r1}, donc {r2}.',
    'fn.domain.lesson.practice': 'À toi : quel x est interdit ?',
    'fn.inverse.option.none': 'sur aucun ensemble',
    'fn.inverse.prompt.formula': 'Détermine la fonction réciproque de {rule}.',
    'fn.inverse.prompt.restricted': 'Détermine la fonction réciproque de {rule} pour {r}.',
    'fn.inverse.prompt.value': 'Soit {rule}. Calcule {expr}.',
    'fn.inverse.prompt.table':
      'Le tableau donne des valeurs de la fonction affine f. Détermine {expr}.',
    'fn.inverse.prompt.invertible':
      'Sur tout ℝ, {rule} n’est pas inversible. Sur quel ensemble f est-elle inversible ?',
    'fn.inverse.prompt.point':
      'Le point {p} est sur le graphique de f. Quel point est à coup sûr sur le graphique de {finv} ?',
    'fn.inverse.step.y': 'Écris {eq}.',
    'fn.inverse.step.solve': 'Isole x : {eq1}, donc {eq2}.',
    'fn.inverse.step.solve1': 'Isole x : {eq}.',
    'fn.inverse.step.solve-root': 'Élève les deux côtés au carré : {eq1}, donc {eq2}.',
    'fn.inverse.step.solve-square':
      'Isole x : {eq1}. Comme x ≥ 0, on prend la racine positive : {eq2}.',
    'fn.inverse.step.swap-check': 'Échange les noms x et y : {eq}. Vérification : {eq1} et {eq2}.',
    'fn.inverse.step.swap-domain':
      'Échange les noms x et y : {eq}. L’ensemble de définition et l’ensemble image échangent leurs rôles : c’est valable pour {r}.',
    'fn.inverse.step.ask': '{expr} demande : quel x donne {c} ?',
    'fn.inverse.step.solve-eq': 'Résous {eq} : x = {x0}. Vérification : {check}.',
    'fn.inverse.step.table':
      'Cherche {c} dans la ligne f(x). Au-dessus, il y a x = {x0}, car {check}.',
    'fn.inverse.step.invertible':
      'Le graphique est une parabole de sommet en x = {h}. À gauche et à droite du sommet, il y a des x avec la même valeur, par exemple {eq}.',
    'fn.inverse.step.half':
      'À partir du sommet, chaque valeur correspond à exactement un x. Donc f est inversible pour {r}.',
    'fn.inverse.step.point': 'La fonction réciproque annule f : de {eq1}, on tire {eq2}.',
    'fn.inverse.step.mirror':
      'Sur le graphique : la symétrie d’axe {eq} échange les coordonnées. {a} devient {b}.',
    'fn.inverse.hint.y': 'Écris {eq} et isole x.',
    'fn.inverse.hint.reverse':
      'Annule les étapes de calcul de f, dans l’ordre inverse. À la fin, échange x et y.',
    'fn.inverse.hint.which': '{expr} demande : quel x donne {c} ?',
    'fn.inverse.hint.solve': 'Résous l’équation {eq}.',
    'fn.inverse.hint.table': 'Cherche {c} dans la ligne f(x).',
    'fn.inverse.hint.one': 'Inversible veut dire : chaque valeur correspond à exactement un x.',
    'fn.inverse.hint.symmetric': 'Compare {a} et {b}.',
    'fn.inverse.hint.undo': 'La fonction réciproque annule f.',
    'fn.inverse.hint.mirror': 'La symétrie d’axe {eq} échange les coordonnées.',
    'fn.inverse.feedback.reciprocal':
      'C’est {recip}, l’inverse. Le −1 de la fonction réciproque veut dire « annuler », pas « inverse ».',
    'fn.inverse.feedback.reciprocal-point':
      'Ce sont les inverses. La fonction réciproque échange les coordonnées, elle ne prend pas les inverses.',
    'fn.inverse.feedback.order':
      'Tu as annulé les étapes, mais pas dans l’ordre inverse. Ce que f fait en dernier, la fonction réciproque le fait en premier. Vérifie avec un nombre.',
    'fn.inverse.feedback.value':
      'Tu as calculé {wrong}. {expr} pose la question à l’envers : quel x donne {c} ?',
    'fn.inverse.lesson.backwards':
      '{rule} calcule « fois 3, puis moins 6 ». La fonction réciproque fait le chemin à l’envers : d’abord plus 6, puis divisé par 3. Donc {inv}.',
    'fn.inverse.lesson.check':
      'Vérifie avec un nombre : {eq1} et {eq2}. Attention : {recip} est l’inverse, pas la fonction réciproque.',
    'fn.inverse.lesson.equation':
      'Pour f(x) = 2x + 1, {q} demande : quel x donne 7 ? Résous {eq} : x = 3. Fais la même chose avec y au lieu de 7, et tu obtiens toute la fonction réciproque : {inv}.',
    'fn.inverse.lesson.mirror':
      'Sur le graphique, la fonction réciproque est l’image miroir par rapport à la droite {line}. Le point {a} devient {b}.',
    'fn.inverse.lesson.practice': 'À toi : détermine la fonction réciproque.',
    'fn.compose.prompt.value': 'Soit {f} et {g}. Calcule {expr}.',
    'fn.compose.prompt.value-one': 'Soit {f}. Calcule {expr}.',
    'fn.compose.prompt.term': 'Soit {f} et {g}. Détermine l’expression de {expr}.',
    'fn.compose.prompt.decompose':
      'La fonction {h} est une composée {fg}. Quelle est la fonction intérieure g ?',
    'fn.compose.step.inner-value':
      'De l’intérieur vers l’extérieur. D’abord la fonction intérieure {rule} : {eq}.',
    'fn.compose.step.outer-value': 'Puis la fonction extérieure {rule} : {detail}, donc {eq}.',
    'fn.compose.step.value-result': 'Résultat : {eq}.',
    'fn.compose.step.insert':
      'Dans {outer}, remplace chaque x par l’expression intérieure {inner} : {eq}',
    'fn.compose.step.collect': 'Simplifié : {eq}',
    'fn.compose.step.last-pow':
      'Que calcule-t-on en dernier ? La puissance {n}. C’est la fonction extérieure : {eq}.',
    'fn.compose.step.last-sqrt':
      'Que calcule-t-on en dernier ? La racine. C’est la fonction extérieure : {eq}.',
    'fn.compose.step.inner': 'Ce qui est à l’intérieur est la fonction intérieure : {eq}.',
    'fn.compose.step.decompose-check': 'Vérification : {eq}.',
    'fn.compose.hint.inside': 'De l’intérieur vers l’extérieur : calcule d’abord {inner}.',
    'fn.compose.hint.then': 'Mets le résultat dans {outer}.',
    'fn.compose.hint.term':
      'Dans {outer}, remplace chaque x par toute l’expression {inner}, entre parenthèses.',
    'fn.compose.hint.binomial':
      'Élève toute la parenthèse {sq} au carré avec l’identité remarquable.',
    'fn.compose.hint.start': 'Commence ainsi : {eq}',
    'fn.compose.hint.last': 'Que calcules-tu en tout dernier dans {h} ?',
    'fn.compose.hint.inner':
      'La fonction intérieure se calcule en premier. Elle se trouve dans la fonction extérieure.',
    'fn.compose.feedback.order-swapped':
      'Tu as d’abord appliqué {first}. Dans {expr}, c’est {inner} qui vient d’abord : de l’intérieur vers l’extérieur.',
    'fn.compose.feedback.product':
      'Tu as multiplié les deux fonctions. Composer veut dire remplacer : le résultat de la fonction intérieure entre dans la fonction extérieure.',
    'fn.compose.feedback.square-termwise':
      'Élève toute la parenthèse au carré, pas chaque terme séparément : {eq}.',
    'fn.compose.feedback.outer-chosen':
      'C’est la fonction extérieure : elle se calcule en dernier. La fonction intérieure se trouve en elle.',
    'fn.compose.lesson.chain':
      'Soit {f} et {g}. Pour f(g(3)), tu calcules de l’intérieur vers l’extérieur : d’abord g, puis f. {eq1} = {v1}. Dans l’autre sens, {eq2} = {v2}. L’ordre compte.',
    'fn.compose.lesson.term':
      'Avec des expressions : dans f, remplace chaque x par toute l’expression x². On obtient {eq}.',
    'fn.compose.lesson.practice': 'À toi : calcule de l’intérieur vers l’extérieur.',
    'fn.concept.summary.h-function': 'Les fonctions et leurs valeurs',
    'fn.concept.summary.function':
      'Une fonction f associe à chaque x de l’ensemble de définition exactement une valeur f(x). Pour f(a), remplace chaque x par a, entre parenthèses. L’entrée peut aussi être une expression, par exemple f(a + 1).',
    'fn.concept.summary.brackets':
      'Les nombres négatifs et les expressions vont entre parenthèses :',
    'fn.concept.summary.h-domain': 'Ensemble de définition et ensemble image',
    'fn.concept.summary.domain':
      'L’ensemble de définition contient tous les x pour lesquels la règle a un sens : pas de dénominateur 0, pas de racine d’un nombre négatif. Pose le dénominateur égal à 0 et exclus ces x ; pose le radicande ≥ 0 et résous.',
    'fn.concept.summary.range':
      'L’ensemble image contient toutes les valeurs de la fonction. Un carré et une racine ne sont jamais négatifs :',
    'fn.concept.summary.h-inverse': 'La fonction réciproque',
    'fn.concept.summary.inverse':
      'La fonction réciproque f⁻¹ annule f. Pour la trouver : écrire y = f(x), isoler x, échanger x et y. f⁻¹ n’est pas l’inverse 1/f.',
    'fn.concept.summary.mirror':
      'Le graphique de f⁻¹ est l’image miroir du graphique de f par rapport à la droite y = x.',
    'fn.concept.summary.h-compose': 'Composer des fonctions',
    'fn.concept.summary.compose':
      'f ∘ g se lit « f rond g » : d’abord g, puis f. On calcule de l’intérieur vers l’extérieur. En général, f(g(x)) n’est pas égal à g(f(x)).',
    'fn.concept.summary.word.domain': 'ensemble de définition',
    'fn.concept.summary.word.domain.meaning': 'Tous les x qu’on a le droit d’utiliser.',
    'fn.concept.summary.word.range': 'ensemble image',
    'fn.concept.summary.word.range.meaning': 'Toutes les valeurs que f prend.',
    'fn.concept.summary.word.inverse': 'fonction réciproque',
    'fn.concept.summary.word.inverse.meaning': 'La fonction qui annule f.',
    'fn.concept.summary.word.compose': 'composition',
    'fn.concept.summary.word.compose.meaning': 'Appliquer deux fonctions l’une après l’autre.',
    'fn.concept.summary.word.inner-outer': 'fonction intérieure et extérieure',
    'fn.concept.summary.word.inner-outer.meaning':
      'Dans f(g(x)), g est la fonction intérieure (en premier), f la fonction extérieure (en dernier).',
    'fn.use.currency.who': 'En vacances en Italie',
    'fn.use.currency.said':
      'Par exemple, avec un cours de 0,95 euro par franc : {f} convertit les francs en euros. Le retour se fait avec la fonction réciproque {inv}. Le vrai cours change chaque jour.',
    'fn.use.currency.francs': 'Francs',
    'fn.use.currency.euros': 'Euros',
    'fn.use.fahrenheit.who': 'Une recette de pâtisserie américaine',
    'fn.use.fahrenheit.said':
      'La recette indique 350 °F. On passe des degrés Celsius aux degrés Fahrenheit avec {f}. La fonction réciproque {inv} donne la température du four : environ 177 °C.',
    'fn.use.fahrenheit.oven': 'Température en °F',
    'fn.use.fahrenheit.celsius': 'Température en °C',
    'fn.use.vat-discount.who': 'Une employée de commerce CFC dans le commerce de détail',
    'fn.use.vat-discount.said':
      'Un prix reçoit 8,1 % de TVA : {f}. Ensuite, il y a 10 % de rabais : {g}. Le prix final est la composée g(f(x)). Ici, l’ordre ne joue aucun rôle, car les deux fonctions ne font que multiplier.',
    'fn.use.vat-discount.net': 'Prix hors TVA en Fr.',
    'fn.use.vat-discount.with-vat': 'avec TVA',
    'fn.use.vat-discount.final': 'avec TVA et rabais',
    'fn.use.calibration.who': 'Un laborantin CFC',
    'fn.use.calibration.said':
      'Un appareil de mesure affiche un signal s qui dépend de la concentration c, par exemple {f}. On mesure s et on cherche c : pour cela, il faut la fonction réciproque {inv}.',
    'fn.use.calibration.signal': 'Signal s',
    'fn.use.calibration.concentration': 'Concentration c',
    'fn.use.programs.who': 'Des études d’informatique',
    'fn.use.programs.said':
      'Les programmes sont faits de fonctions qui s’exécutent l’une après l’autre : {fg}. Un décodeur est la fonction réciproque d’un encodeur. Ces idées reviennent plus tard en analyse : la dérivée d’une fonction composée utilise la fonction intérieure et la fonction extérieure.',
  },
  'it-CH': {
    'fn.concept.rel.geq': 'maggiore o uguale a',
    'fn.concept.rel.gt': 'maggiore di',
    'fn.concept.rel.leq': 'minore o uguale a',
    'fn.concept.rel.neq': 'diverso da',
    'fn.concept.both': '{a} e {b}',
    'fn.concept.pt': '({x}; {y})',
    'fn.concept.all-real': 'tutti i numeri reali',
    'fn.unit.francs': 'Fr.',
    'fn.notation.prompt.value': 'Sia {rule}. Calcola {expr}.',
    'fn.notation.prompt.term': 'Sia {rule}. Determina l’espressione di {expr}.',
    'fn.notation.prompt.solve': 'Sia {rule}. Per quale x vale {eq}?',
    'fn.notation.prompt.solve-larger':
      'Sia {rule}. L’equazione {eq} ha due soluzioni. Indica la maggiore.',
    'fn.notation.step.insert': 'Sostituisci ogni x con {a}, tra parentesi: {eq}',
    'fn.notation.step.square':
      'Prima la potenza: {eq}. Il quadrato di un numero negativo è positivo.',
    'fn.notation.step.den': 'Calcola il denominatore: {eq}',
    'fn.notation.step.rad': 'Calcola sotto la radice: {eq}',
    'fn.notation.step.result': 'Quindi {eq}.',
    'fn.notation.step.add': 'Insieme: {eq} = {result}',
    'fn.notation.step.insert-term':
      'L’argomento è {arg}. Sostituisci ogni x con questa espressione tra parentesi: {eq}',
    'fn.notation.step.expand': 'Sciogli le parentesi e riduci: {eq}',
    'fn.notation.step.solve-eq': 'Poni l’espressione uguale al valore: {eq}',
    'fn.notation.step.solve-lin': 'Risolvi l’equazione: {eq1}, quindi {eq2}.',
    'fn.notation.step.check': 'Verifica: {eq}',
    'fn.notation.step.solve-square':
      'Risolvi l’equazione: {eq}. Quindi x = {pos} oppure x = {neg}.',
    'fn.notation.step.larger': 'La soluzione maggiore è {eq}.',
    'fn.notation.hint.sum': 'Calcola {a} e {b} separatamente, poi somma.',
    'fn.notation.hint.brackets': 'Sostituisci ogni x con {a}.',
    'fn.notation.hint.den': 'Calcola prima il denominatore: {den}.',
    'fn.notation.hint.rad': 'Calcola prima sotto la radice: {rad}.',
    'fn.notation.hint.neg-square': 'Attenzione alle parentesi: {eq}.',
    'fn.notation.hint.order': 'Prima le potenze, poi le moltiplicazioni prima delle addizioni.',
    'fn.notation.hint.machine': 'La funzione riceve {arg} come argomento, non x.',
    'fn.notation.hint.term-insert': 'Inizia così: {eq}',
    'fn.notation.hint.solve': 'Si cerca la x che dà il valore {c}.',
    'fn.notation.hint.solve-eq': 'Risolvi l’equazione {eq}.',
    'fn.notation.hint.solve-square': 'Porta il numero dall’altra parte: {eq}.',
    'fn.notation.feedback.neg-square':
      'Attenzione alle parentesi: {right}. Senza parentesi calcoli {wrong}.',
    'fn.notation.feedback.neg-square-term': 'Inserisci −x tra parentesi: (−x)² = x², non −x².',
    'fn.notation.feedback.shift-outside':
      'Hai aggiunto {c} al valore della funzione. In {expr} l’argomento è {arg}: sostituisci ogni x con ({arg}).',
    'fn.notation.feedback.scale-outside':
      'Hai moltiplicato il valore della funzione per {k}. In {expr} l’argomento è {arg}: sostituisci ogni x con ({arg}).',
    'fn.notation.lesson.machine':
      'Una funzione è come una macchina: ciò che ci metti dentro sostituisce ogni x. Per {rule} metti dentro −3, tra parentesi: {eq} = 15.',
    'fn.notation.lesson.term':
      'Anche l’argomento può essere un’espressione. Metti dentro a + 1, di nuovo tra parentesi: {eq}.',
    'fn.notation.lesson.practice': 'Ora tocca a te: calcola il valore della funzione.',
    'fn.domain.prompt.excluded': 'Per quale x {rule} non è definita?',
    'fn.domain.prompt.min': 'Qual è il numero più piccolo del dominio di {rule}?',
    'fn.domain.prompt.max': 'Qual è il numero più grande del dominio di {rule}?',
    'fn.domain.prompt.choice': 'Qual è il dominio di {rule}?',
    'fn.domain.prompt.range-min': 'Qual è il valore più piccolo di {rule}?',
    'fn.domain.prompt.range-max': 'Qual è il valore più grande di {rule}?',
    'fn.domain.prompt.range-choice': 'Quali valori assume {rule}? Scegli l’insieme immagine.',
    'fn.domain.step.so': 'Quindi: {r}.',
    'fn.domain.step.divide': 'Da {r1} segue, dividendo per {m}: {r2}.',
    'fn.domain.step.den-zero': 'Il denominatore non può essere 0: {r}.',
    'fn.domain.step.excluded': 'Per x = {v} f non è definita. Tutte le altre x sono ammesse.',
    'fn.domain.step.radicand': 'Sotto la radice non può esserci un numero negativo: {r}.',
    'fn.domain.step.smallest': 'Il numero più piccolo del dominio è {v}.',
    'fn.domain.step.largest': 'Il numero più grande del dominio è {v}.',
    'fn.domain.step.two': 'Il denominatore non può essere 0. {eq} vale per x = {a} e per x = {b}.',
    'fn.domain.step.domain': 'Il dominio: {r}.',
    'fn.domain.step.strict':
      'La radice sta al denominatore. Per x = {b} sarebbe 0, quindi anche x = {b} è escluso.',
    'fn.domain.step.range-up':
      '{part} non è mai negativo e vale 0 per x = {h}. Lì il valore è il più piccolo.',
    'fn.domain.step.range-down':
      '{part} non è mai negativo e vale 0 per x = {h}. Con il meno davanti, lì il valore è il più grande.',
    'fn.domain.step.range-root':
      '{part} non è mai negativo e vale 0 per x = {h}. Lì il valore è il più piccolo.',
    'fn.domain.step.smallest-value': 'Il valore più piccolo della funzione è {eq}.',
    'fn.domain.step.largest-value': 'Il valore più grande della funzione è {eq}.',
    'fn.domain.step.rc-square':
      'x² non è mai negativo e vale 0 per x = 0. Quindi tutti i valori sono almeno {k}, e {k} viene assunto.',
    'fn.domain.step.rc-sqrt':
      '√x non è mai negativo e vale 0 per x = 0. Quindi tutti i valori sono almeno {k}, e {k} viene assunto.',
    'fn.domain.step.rc-recip':
      '1/x può essere qualsiasi numero tranne 0. Quindi f assume ogni valore, tranne {k}.',
    'fn.domain.step.range': 'L’insieme immagine: {r}.',
    'fn.domain.hint.den': 'Non si può dividere per 0.',
    'fn.domain.hint.solve': 'Risolvi {eq}.',
    'fn.domain.hint.rad': 'Un numero negativo non ha radice quadrata.',
    'fn.domain.hint.solve-rel': 'Risolvi {r}.',
    'fn.domain.hint.dangers':
      'Cerca i pericoli: un denominatore che diventa 0 e la radice di un numero negativo.',
    'fn.domain.hint.two': 'Per quali x vale {eq}? Sono due.',
    'fn.domain.hint.strict': 'La radice sta al denominatore. Può essere 0?',
    'fn.domain.hint.mixed':
      'Controlla la radice e il denominatore separatamente, poi entrambi insieme.',
    'fn.domain.hint.square': 'Un quadrato non è mai negativo.',
    'fn.domain.hint.root': 'Una radice non è mai negativa.',
    'fn.domain.hint.recip': '1/x può essere uguale a 0?',
    'fn.domain.hint.vertex': 'Per quale x {part} è uguale a 0? Inserisci questa x.',
    'fn.domain.hint.add': 'Che cosa cambia se aggiungi ancora {k}?',
    'fn.domain.feedback.sign-flipped':
      'Attenzione al segno. Non leggere semplicemente il numero, ma risolvi {eq}.',
    'fn.domain.feedback.coefficient-ignored': 'Devi ancora dividere per {m}: {eq}, quindi x = {v}.',
    'fn.domain.feedback.strict-weak-range':
      'Il valore {k} viene assunto, cioè per x = 0. Per questo {k} appartiene all’insieme immagine.',
    'fn.domain.feedback.strict-weak-den':
      'Per x = {b} la radice è 0, e sta al denominatore. Per questo x = {b} non è ammesso.',
    'fn.domain.feedback.strict-weak-root':
      'La radice di 0 è ammessa. Per x = {b} f è definita, quindi {b} appartiene al dominio.',
    'fn.domain.feedback.vertex-x':
      '{h} è la coordinata x del punto più basso o più alto. Si cerca il valore della funzione in quel punto: {eq}.',
    'fn.domain.lesson.dangers':
      'Il dominio contiene tutte le x per cui la regola ha senso. Pericolo 1: non si può dividere per 0. Per {frac} vale quindi {r}.',
    'fn.domain.lesson.root':
      'Pericolo 2: un numero negativo non ha radice. Per {root} deve valere {r1}, quindi {r2}.',
    'fn.domain.lesson.practice': 'Ora tocca a te: quale x è vietata?',
    'fn.inverse.option.none': 'su nessun insieme',
    'fn.inverse.prompt.formula': 'Determina la funzione inversa di {rule}.',
    'fn.inverse.prompt.restricted': 'Determina la funzione inversa di {rule} per {r}.',
    'fn.inverse.prompt.value': 'Sia {rule}. Calcola {expr}.',
    'fn.inverse.prompt.table':
      'La tabella mostra valori della funzione lineare f. Determina {expr}.',
    'fn.inverse.prompt.invertible':
      'Su tutto ℝ, {rule} non è invertibile. Su quale insieme f è invertibile?',
    'fn.inverse.prompt.point':
      'Il punto {p} sta sul grafico di f. Quale punto sta sicuramente sul grafico di {finv}?',
    'fn.inverse.step.y': 'Scrivi {eq}.',
    'fn.inverse.step.solve': 'Risolvi rispetto a x: {eq1}, quindi {eq2}.',
    'fn.inverse.step.solve1': 'Risolvi rispetto a x: {eq}.',
    'fn.inverse.step.solve-root': 'Eleva al quadrato entrambi i membri: {eq1}, quindi {eq2}.',
    'fn.inverse.step.solve-square':
      'Risolvi rispetto a x: {eq1}. Poiché x ≥ 0, vale la radice positiva: {eq2}.',
    'fn.inverse.step.swap-check': 'Scambia i nomi x e y: {eq}. Verifica: {eq1} e {eq2}.',
    'fn.inverse.step.swap-domain':
      'Scambia i nomi x e y: {eq}. Dominio e insieme immagine si scambiano i ruoli: questo vale per {r}.',
    'fn.inverse.step.ask': '{expr} chiede: quale x dà {c}?',
    'fn.inverse.step.solve-eq': 'Risolvi {eq}: x = {x0}. Verifica: {check}.',
    'fn.inverse.step.table': 'Cerca {c} nella riga f(x). Sopra c’è x = {x0}, perché {check}.',
    'fn.inverse.step.invertible':
      'Il grafico è una parabola con il vertice in x = {h}. A sinistra e a destra del vertice ci sono x con lo stesso valore, per esempio {eq}.',
    'fn.inverse.step.half':
      'Dal vertice in poi, a ogni valore corrisponde esattamente una x. Quindi f è invertibile per {r}.',
    'fn.inverse.step.point': 'La funzione inversa annulla f: da {eq1} segue {eq2}.',
    'fn.inverse.step.mirror':
      'Sul grafico: la simmetria rispetto alla retta {eq} scambia le coordinate. {a} diventa {b}.',
    'fn.inverse.hint.y': 'Scrivi {eq} e risolvi rispetto a x.',
    'fn.inverse.hint.reverse':
      'Annulla i passi di calcolo di f, in ordine inverso. Alla fine scambia x e y.',
    'fn.inverse.hint.which': '{expr} chiede: quale x dà {c}?',
    'fn.inverse.hint.solve': 'Risolvi l’equazione {eq}.',
    'fn.inverse.hint.table': 'Cerca {c} nella riga f(x).',
    'fn.inverse.hint.one': 'Invertibile significa: a ogni valore corrisponde esattamente una x.',
    'fn.inverse.hint.symmetric': 'Confronta {a} e {b}.',
    'fn.inverse.hint.undo': 'La funzione inversa annulla f.',
    'fn.inverse.hint.mirror': 'La simmetria rispetto alla retta {eq} scambia le coordinate.',
    'fn.inverse.feedback.reciprocal':
      'Questo è {recip}, il reciproco. Il −1 della funzione inversa significa «annullare», non «reciproco».',
    'fn.inverse.feedback.reciprocal-point':
      'Questi sono i reciproci. La funzione inversa scambia le coordinate, non calcola i reciproci.',
    'fn.inverse.feedback.order':
      'Hai invertito i passi di calcolo, ma non il loro ordine. Ciò che f fa per ultimo, la funzione inversa lo fa per primo. Verifica con un numero.',
    'fn.inverse.feedback.value':
      'Hai calcolato {wrong}. {expr} chiede al contrario: quale x dà {c}?',
    'fn.inverse.lesson.backwards':
      '{rule} calcola «per 3, poi meno 6». La funzione inversa va all’indietro: prima più 6, poi diviso 3. Quindi {inv}.',
    'fn.inverse.lesson.check':
      'Verifica con un numero: {eq1} e {eq2}. Attenzione: {recip} è il reciproco, non la funzione inversa.',
    'fn.inverse.lesson.equation':
      'Per f(x) = 2x + 1, {q} chiede: quale x dà 7? Risolvi {eq}: x = 3. Se fai lo stesso con y al posto di 7, ottieni tutta la funzione inversa: {inv}.',
    'fn.inverse.lesson.mirror':
      'Sul grafico la funzione inversa è l’immagine speculare rispetto alla retta {line}. Il punto {a} diventa {b}.',
    'fn.inverse.lesson.practice': 'Ora tocca a te: determina la funzione inversa.',
    'fn.compose.prompt.value': 'Siano {f} e {g}. Calcola {expr}.',
    'fn.compose.prompt.value-one': 'Sia {f}. Calcola {expr}.',
    'fn.compose.prompt.term': 'Siano {f} e {g}. Determina l’espressione di {expr}.',
    'fn.compose.prompt.decompose':
      'La funzione {h} è una composizione {fg}. Qual è la funzione interna g?',
    'fn.compose.step.inner-value':
      'Dall’interno verso l’esterno. Prima la funzione interna {rule}: {eq}.',
    'fn.compose.step.outer-value': 'Poi la funzione esterna {rule}: {detail}, quindi {eq}.',
    'fn.compose.step.value-result': 'Risultato: {eq}.',
    'fn.compose.step.insert':
      'In {outer} sostituisci ogni x con l’espressione interna {inner}: {eq}',
    'fn.compose.step.collect': 'Semplificato: {eq}',
    'fn.compose.step.last-pow':
      'Che cosa si calcola per ultimo? La potenza {n}. È la funzione esterna: {eq}.',
    'fn.compose.step.last-sqrt':
      'Che cosa si calcola per ultimo? La radice. È la funzione esterna: {eq}.',
    'fn.compose.step.inner': 'Ciò che sta al suo interno è la funzione interna: {eq}.',
    'fn.compose.step.decompose-check': 'Verifica: {eq}.',
    'fn.compose.hint.inside': 'Dall’interno verso l’esterno: calcola prima {inner}.',
    'fn.compose.hint.then': 'Inserisci il risultato in {outer}.',
    'fn.compose.hint.term':
      'In {outer} sostituisci ogni x con tutta l’espressione {inner}, tra parentesi.',
    'fn.compose.hint.binomial':
      'Eleva al quadrato tutta la parentesi {sq} con la formula del quadrato di un binomio.',
    'fn.compose.hint.start': 'Inizia così: {eq}',
    'fn.compose.hint.last': 'Che cosa calcoli per ultimo in {h}?',
    'fn.compose.hint.inner': 'La funzione interna si calcola per prima. Sta dentro quella esterna.',
    'fn.compose.feedback.order-swapped':
      'Hai applicato prima {first}. In {expr} viene prima {inner}: dall’interno verso l’esterno.',
    'fn.compose.feedback.product':
      'Hai moltiplicato le due funzioni. Comporre significa inserire: il risultato della funzione interna entra in quella esterna.',
    'fn.compose.feedback.square-termwise':
      'Eleva al quadrato tutta la parentesi, non ogni addendo separatamente: {eq}.',
    'fn.compose.feedback.outer-chosen':
      'Questa è la funzione esterna: si calcola per ultima. La funzione interna sta al suo interno.',
    'fn.compose.lesson.chain':
      'Siano {f} e {g}. Per f(g(3)) calcoli dall’interno verso l’esterno: prima g, poi f. {eq1} = {v1}. Al contrario, {eq2} = {v2}. L’ordine conta.',
    'fn.compose.lesson.term':
      'Con le espressioni: in f sostituisci ogni x con tutta l’espressione x². Si ottiene {eq}.',
    'fn.compose.lesson.practice': 'Ora tocca a te: calcola dall’interno verso l’esterno.',
    'fn.concept.summary.h-function': 'Funzioni e valori di una funzione',
    'fn.concept.summary.function':
      'Una funzione f associa a ogni x del dominio esattamente un valore f(x). Per f(a) sostituisci ogni x con a, tra parentesi. Anche l’argomento può essere un’espressione, per esempio f(a + 1).',
    'fn.concept.summary.brackets': 'I numeri negativi e le espressioni vanno tra parentesi:',
    'fn.concept.summary.h-domain': 'Dominio e insieme immagine',
    'fn.concept.summary.domain':
      'Il dominio contiene tutte le x per cui la regola ha senso: nessun denominatore 0, nessuna radice di un numero negativo. Poni il denominatore uguale a 0 ed escludi queste x; poni il radicando ≥ 0 e risolvi.',
    'fn.concept.summary.range':
      'L’insieme immagine contiene tutti i valori della funzione. Un quadrato e una radice non sono mai negativi:',
    'fn.concept.summary.h-inverse': 'La funzione inversa',
    'fn.concept.summary.inverse':
      'La funzione inversa f⁻¹ annulla f. Ecco come trovarla: scrivere y = f(x), risolvere rispetto a x, scambiare x e y. f⁻¹ non è il reciproco 1/f.',
    'fn.concept.summary.mirror':
      'Il grafico di f⁻¹ è l’immagine speculare del grafico di f rispetto alla retta y = x.',
    'fn.concept.summary.h-compose': 'Comporre funzioni',
    'fn.concept.summary.compose':
      'f ∘ g si legge «f composto g»: prima g, poi f. Si calcola dall’interno verso l’esterno. Di solito f(g(x)) non è uguale a g(f(x)).',
    'fn.concept.summary.word.domain': 'dominio',
    'fn.concept.summary.word.domain.meaning': 'Tutte le x che si possono inserire.',
    'fn.concept.summary.word.range': 'insieme immagine',
    'fn.concept.summary.word.range.meaning': 'Tutti i valori che f assume.',
    'fn.concept.summary.word.inverse': 'funzione inversa',
    'fn.concept.summary.word.inverse.meaning': 'La funzione che annulla f.',
    'fn.concept.summary.word.compose': 'composizione',
    'fn.concept.summary.word.compose.meaning': 'Eseguire due funzioni una dopo l’altra.',
    'fn.concept.summary.word.inner-outer': 'funzione interna ed esterna',
    'fn.concept.summary.word.inner-outer.meaning':
      'In f(g(x)) g è la funzione interna (per prima), f quella esterna (per ultima).',
    'fn.use.currency.who': 'In vacanza in Italia',
    'fn.use.currency.said':
      'Per esempio, con un cambio di 0,95 euro per franco: {f} converte i franchi in euro. Per tornare indietro serve la funzione inversa {inv}. Il cambio reale varia ogni giorno.',
    'fn.use.currency.francs': 'Franchi',
    'fn.use.currency.euros': 'Euro',
    'fn.use.fahrenheit.who': 'Una ricetta di dolci americana',
    'fn.use.fahrenheit.said':
      'La ricetta dice 350 °F. Da Celsius si passa a Fahrenheit con {f}. La funzione inversa {inv} dà la temperatura per il forno: circa 177 °C.',
    'fn.use.fahrenheit.oven': 'Temperatura in °F',
    'fn.use.fahrenheit.celsius': 'Temperatura in °C',
    'fn.use.vat-discount.who': 'Un’impiegata di commercio AFC nel commercio al dettaglio',
    'fn.use.vat-discount.said':
      'Un prezzo riceve l’8,1 % di IVA: {f}. Poi c’è il 10 % di sconto: {g}. Il prezzo finale è la composizione g(f(x)). Qui l’ordine non conta, perché entrambe le funzioni moltiplicano soltanto.',
    'fn.use.vat-discount.net': 'Prezzo senza IVA in Fr.',
    'fn.use.vat-discount.with-vat': 'con IVA',
    'fn.use.vat-discount.final': 'con IVA e sconto',
    'fn.use.calibration.who': 'Un laboratorista AFC',
    'fn.use.calibration.said':
      'Uno strumento di misura mostra un segnale s che dipende dalla concentrazione c, per esempio {f}. Si misura s, si cerca c: per questo serve la funzione inversa {inv}.',
    'fn.use.calibration.signal': 'Segnale s',
    'fn.use.calibration.concentration': 'Concentrazione c',
    'fn.use.programs.who': 'Uno studio di informatica',
    'fn.use.programs.said':
      'I programmi sono fatti di funzioni che vengono eseguite una dopo l’altra: {fg}. Un decoder è la funzione inversa di un encoder. Queste idee tornano più avanti in analisi: la regola della catena usa la funzione interna e quella esterna.',
  },
  en: {
    'fn.concept.rel.geq': 'greater than or equal to',
    'fn.concept.rel.gt': 'greater than',
    'fn.concept.rel.leq': 'less than or equal to',
    'fn.concept.rel.neq': 'not equal to',
    'fn.concept.both': '{a} and {b}',
    'fn.concept.pt': '({x}, {y})',
    'fn.concept.all-real': 'all real numbers',
    'fn.unit.francs': 'CHF',
    'fn.notation.prompt.value': 'Let {rule}. Work out {expr}.',
    'fn.notation.prompt.term': 'Let {rule}. Find the term of {expr}.',
    'fn.notation.prompt.solve': 'Let {rule}. For which x is {eq}?',
    'fn.notation.prompt.solve-larger':
      'Let {rule}. The equation {eq} has two solutions. Give the larger one.',
    'fn.notation.step.insert': 'Put {a} in for every x, with brackets: {eq}',
    'fn.notation.step.square':
      'The power first: {eq}. The square of a negative number is positive.',
    'fn.notation.step.den': 'Work out the denominator: {eq}',
    'fn.notation.step.rad': 'Work out what is under the root: {eq}',
    'fn.notation.step.result': 'So {eq}.',
    'fn.notation.step.add': 'Together: {eq} = {result}',
    'fn.notation.step.insert-term':
      'The input is {arg}. Replace every x by this term in brackets: {eq}',
    'fn.notation.step.expand': 'Expand the brackets and collect: {eq}',
    'fn.notation.step.solve-eq': 'Set the term equal: {eq}',
    'fn.notation.step.solve-lin': 'Solve the equation: {eq1}, so {eq2}.',
    'fn.notation.step.check': 'Check: {eq}',
    'fn.notation.step.solve-square': 'Solve the equation: {eq}. So x = {pos} or x = {neg}.',
    'fn.notation.step.larger': 'The larger solution is {eq}.',
    'fn.notation.hint.sum': 'Work out {a} and {b} one at a time, then add.',
    'fn.notation.hint.brackets': 'Replace every x by {a}.',
    'fn.notation.hint.den': 'Work out the denominator first: {den}.',
    'fn.notation.hint.rad': 'Work out what is under the root first: {rad}.',
    'fn.notation.hint.neg-square': 'Mind the brackets: {eq}.',
    'fn.notation.hint.order': 'Powers first, then multiplication before addition.',
    'fn.notation.hint.machine': 'The function gets {arg} as its input, not x.',
    'fn.notation.hint.term-insert': 'Start like this: {eq}',
    'fn.notation.hint.solve': 'You are looking for the x that gives the value {c}.',
    'fn.notation.hint.solve-eq': 'Solve the equation {eq}.',
    'fn.notation.hint.solve-square': 'Move the number to the other side: {eq}.',
    'fn.notation.feedback.neg-square':
      'Mind the brackets: {right}. Without brackets you get {wrong}.',
    'fn.notation.feedback.neg-square-term': 'Put −x in with brackets: (−x)² = x², not −x².',
    'fn.notation.feedback.shift-outside':
      'You added {c} to the value of the function. In {expr} the input is {arg}: replace every x by ({arg}).',
    'fn.notation.feedback.scale-outside':
      'You multiplied the value of the function by {k}. In {expr} the input is {arg}: replace every x by ({arg}).',
    'fn.notation.lesson.machine':
      'A function is like a machine: whatever you put in replaces every x. For {rule}, put in −3 with brackets: {eq} = 15.',
    'fn.notation.lesson.term':
      'The input may also be a term. Put in a + 1, again in brackets: {eq}.',
    'fn.notation.lesson.practice': 'Your turn: work out the value of the function.',
    'fn.domain.prompt.excluded': 'For which x is {rule} not defined?',
    'fn.domain.prompt.min': 'What is the smallest number in the domain of {rule}?',
    'fn.domain.prompt.max': 'What is the largest number in the domain of {rule}?',
    'fn.domain.prompt.choice': 'What is the domain of {rule}?',
    'fn.domain.prompt.range-min': 'What is the smallest value of {rule}?',
    'fn.domain.prompt.range-max': 'What is the largest value of {rule}?',
    'fn.domain.prompt.range-choice': 'Which values does {rule} take? Choose the range.',
    'fn.domain.step.so': 'So: {r}.',
    'fn.domain.step.divide': 'From {r1}, dividing by {m}: {r2}.',
    'fn.domain.step.den-zero': 'The denominator must not be 0: {r}.',
    'fn.domain.step.excluded': 'For x = {v}, f is not defined. Every other x is allowed.',
    'fn.domain.step.radicand': 'There must be no negative number under the root: {r}.',
    'fn.domain.step.smallest': 'The smallest number in the domain is {v}.',
    'fn.domain.step.largest': 'The largest number in the domain is {v}.',
    'fn.domain.step.two': 'The denominator must not be 0. {eq} holds for x = {a} and for x = {b}.',
    'fn.domain.step.domain': 'The domain: {r}.',
    'fn.domain.step.strict':
      'The root is in the denominator. At x = {b} it would be 0, so x = {b} is not allowed either.',
    'fn.domain.step.range-up':
      '{part} is never negative and is 0 at x = {h}. That is where the value is smallest.',
    'fn.domain.step.range-down':
      '{part} is never negative and is 0 at x = {h}. With the minus in front, that is where the value is largest.',
    'fn.domain.step.range-root':
      '{part} is never negative and is 0 at x = {h}. That is where the value is smallest.',
    'fn.domain.step.smallest-value': 'The smallest value is {eq}.',
    'fn.domain.step.largest-value': 'The largest value is {eq}.',
    'fn.domain.step.rc-square':
      'x² is never negative and is 0 at x = 0. So every value is at least {k}, and {k} itself occurs.',
    'fn.domain.step.rc-sqrt':
      '√x is never negative and is 0 at x = 0. So every value is at least {k}, and {k} itself occurs.',
    'fn.domain.step.rc-recip': '1/x can be any number except 0. So f takes every value except {k}.',
    'fn.domain.step.range': 'The range: {r}.',
    'fn.domain.hint.den': 'You cannot divide by 0.',
    'fn.domain.hint.solve': 'Solve {eq}.',
    'fn.domain.hint.rad': 'A negative number has no square root.',
    'fn.domain.hint.solve-rel': 'Solve {r}.',
    'fn.domain.hint.dangers':
      'Look for the dangers: a denominator that becomes 0, and the root of a negative number.',
    'fn.domain.hint.two': 'For which x is {eq}? There are two.',
    'fn.domain.hint.strict': 'The root is in the denominator. May it be 0?',
    'fn.domain.hint.mixed': 'Check the root and the denominator one at a time, then both together.',
    'fn.domain.hint.square': 'A square is never negative.',
    'fn.domain.hint.root': 'A square root is never negative.',
    'fn.domain.hint.recip': 'Can 1/x be 0?',
    'fn.domain.hint.vertex': 'For which x is {part} equal to 0? Put that x in.',
    'fn.domain.hint.add': 'What changes when you add {k}?',
    'fn.domain.feedback.sign-flipped':
      'Mind the sign. Do not just read off the number: solve {eq}.',
    'fn.domain.feedback.coefficient-ignored': 'You still have to divide by {m}: {eq}, so x = {v}.',
    'fn.domain.feedback.strict-weak-range':
      'The value {k} does occur, at x = 0. So {k} belongs to the range.',
    'fn.domain.feedback.strict-weak-den':
      'At x = {b} the root is 0, and it is in the denominator. So x = {b} is not allowed.',
    'fn.domain.feedback.strict-weak-root':
      'The root of 0 is allowed. At x = {b}, f is defined, so {b} belongs to the domain.',
    'fn.domain.feedback.vertex-x':
      '{h} is the x-coordinate of the lowest or highest point. You want the value there: {eq}.',
    'fn.domain.lesson.dangers':
      'The domain holds every x for which the rule makes sense. Danger 1: you cannot divide by 0. So for {frac}, {r}.',
    'fn.domain.lesson.root':
      'Danger 2: a negative number has no square root. For {root} you need {r1}, so {r2}.',
    'fn.domain.lesson.practice': 'Your turn: which x is not allowed?',
    'fn.inverse.option.none': 'on no set',
    'fn.inverse.prompt.formula': 'Find the inverse function of {rule}.',
    'fn.inverse.prompt.restricted': 'Find the inverse function of {rule} for {r}.',
    'fn.inverse.prompt.value': 'Let {rule}. Work out {expr}.',
    'fn.inverse.prompt.table': 'The table shows values of the linear function f. Find {expr}.',
    'fn.inverse.prompt.invertible':
      'On all of ℝ, {rule} is not invertible. On which set is f invertible?',
    'fn.inverse.prompt.point':
      'The point {p} lies on the graph of f. Which point is sure to lie on the graph of {finv}?',
    'fn.inverse.step.y': 'Write {eq}.',
    'fn.inverse.step.solve': 'Solve for x: {eq1}, so {eq2}.',
    'fn.inverse.step.solve1': 'Solve for x: {eq}.',
    'fn.inverse.step.solve-root': 'Square both sides: {eq1}, so {eq2}.',
    'fn.inverse.step.solve-square':
      'Solve for x: {eq1}. Since x ≥ 0, take the positive root: {eq2}.',
    'fn.inverse.step.swap-check': 'Swap the names x and y: {eq}. Check: {eq1} and {eq2}.',
    'fn.inverse.step.swap-domain':
      'Swap the names x and y: {eq}. Domain and range swap roles: this holds for {r}.',
    'fn.inverse.step.ask': '{expr} asks: which x gives {c}?',
    'fn.inverse.step.solve-eq': 'Solve {eq}: x = {x0}. Check: {check}.',
    'fn.inverse.step.table': 'Look for {c} in the row f(x). Above it is x = {x0}, since {check}.',
    'fn.inverse.step.invertible':
      'The graph is a parabola with its vertex at x = {h}. On the left and on the right of it there are x with the same value, for example {eq}.',
    'fn.inverse.step.half':
      'From the vertex on, each value belongs to exactly one x. So f is invertible for {r}.',
    'fn.inverse.step.point': 'The inverse function undoes f: from {eq1} it follows that {eq2}.',
    'fn.inverse.step.mirror':
      'On the graph: reflecting in the line {eq} swaps the coordinates. {a} becomes {b}.',
    'fn.inverse.hint.y': 'Write {eq} and solve for x.',
    'fn.inverse.hint.reverse': 'Undo the steps of f, in reverse order. At the end, swap x and y.',
    'fn.inverse.hint.which': '{expr} asks: which x gives {c}?',
    'fn.inverse.hint.solve': 'Solve the equation {eq}.',
    'fn.inverse.hint.table': 'Look for {c} in the row f(x).',
    'fn.inverse.hint.one': 'Invertible means: each value belongs to exactly one x.',
    'fn.inverse.hint.symmetric': 'Compare {a} and {b}.',
    'fn.inverse.hint.undo': 'The inverse function undoes f.',
    'fn.inverse.hint.mirror': 'Reflecting in the line {eq} swaps the coordinates.',
    'fn.inverse.feedback.reciprocal':
      'That is {recip}, the reciprocal. The −1 of the inverse function means “undo”, not “reciprocal”.',
    'fn.inverse.feedback.reciprocal-point':
      'Those are the reciprocals. The inverse function swaps the coordinates; it does not take reciprocals.',
    'fn.inverse.feedback.order':
      'You undid the steps, but not in reverse order. What f does last, the inverse function does first. Check with a number.',
    'fn.inverse.feedback.value':
      'You worked out {wrong}. {expr} asks the other way round: which x gives {c}?',
    'fn.inverse.lesson.backwards':
      '{rule} works “times 3, then minus 6”. The inverse function runs backwards: first plus 6, then divided by 3. So {inv}.',
    'fn.inverse.lesson.check':
      'Check with a number: {eq1} and {eq2}. Careful: {recip} is the reciprocal, not the inverse function.',
    'fn.inverse.lesson.equation':
      'For f(x) = 2x + 1, {q} asks: which x gives 7? Solve {eq}: x = 3. Do the same with y instead of 7 and you get the whole inverse function: {inv}.',
    'fn.inverse.lesson.mirror':
      'On the graph, the inverse function is the mirror image in the line {line}. The point {a} becomes {b}.',
    'fn.inverse.lesson.practice': 'Your turn: find the inverse function.',
    'fn.compose.prompt.value': 'Let {f} and {g}. Work out {expr}.',
    'fn.compose.prompt.value-one': 'Let {f}. Work out {expr}.',
    'fn.compose.prompt.term': 'Let {f} and {g}. Find the term of {expr}.',
    'fn.compose.prompt.decompose':
      'The function {h} is a composition {fg}. Which is the inner function g?',
    'fn.compose.step.inner-value': 'From the inside out. First the inner function {rule}: {eq}.',
    'fn.compose.step.outer-value': 'Then the outer function {rule}: {detail}, so {eq}.',
    'fn.compose.step.value-result': 'Result: {eq}.',
    'fn.compose.step.insert': 'In {outer}, replace every x by the inner term {inner}: {eq}',
    'fn.compose.step.collect': 'Simplified: {eq}',
    'fn.compose.step.last-pow':
      'What is worked out last? The power {n}. That is the outer function: {eq}.',
    'fn.compose.step.last-sqrt':
      'What is worked out last? The square root. That is the outer function: {eq}.',
    'fn.compose.step.inner': 'What is inside it is the inner function: {eq}.',
    'fn.compose.step.decompose-check': 'Check: {eq}.',
    'fn.compose.hint.inside': 'From the inside out: work out {inner} first.',
    'fn.compose.hint.then': 'Put the result into {outer}.',
    'fn.compose.hint.term': 'In {outer}, replace every x by the whole term {inner}, in brackets.',
    'fn.compose.hint.binomial': 'Square the whole bracket {sq} with the binomial formula.',
    'fn.compose.hint.start': 'Start like this: {eq}',
    'fn.compose.hint.last': 'What do you work out last in {h}?',
    'fn.compose.hint.inner':
      'The inner function is worked out first. It sits inside the outer one.',
    'fn.compose.feedback.order-swapped':
      'You used {first} first. In {expr}, {inner} comes first: from the inside out.',
    'fn.compose.feedback.product':
      'You multiplied the two functions. Composing means putting in: the result of the inner function goes into the outer one.',
    'fn.compose.feedback.square-termwise':
      'Square the whole bracket, not each part on its own: {eq}.',
    'fn.compose.feedback.outer-chosen':
      'That is the outer function: it is worked out last. The inner function sits inside it.',
    'fn.compose.lesson.chain':
      'Let {f} and {g}. For f(g(3)) you work from the inside out: first g, then f. {eq1} = {v1}. The other way round, {eq2} = {v2}. The order matters.',
    'fn.compose.lesson.term':
      'With terms: in f, replace every x by the whole term x². That gives {eq}.',
    'fn.compose.lesson.practice': 'Your turn: work from the inside out.',
    'fn.concept.summary.h-function': 'Functions and their values',
    'fn.concept.summary.function':
      'A function f assigns exactly one value f(x) to every x of its domain. For f(a), replace every x by a, in brackets. The input may also be a term, for example f(a + 1).',
    'fn.concept.summary.brackets': 'Negative numbers and terms go in brackets:',
    'fn.concept.summary.h-domain': 'Domain and range',
    'fn.concept.summary.domain':
      'The domain holds every x for which the rule makes sense: no denominator 0, no root of a negative number. Set the denominator equal to 0 and leave out those x; set the radicand ≥ 0 and solve.',
    'fn.concept.summary.range':
      'The range holds all values of the function. A square and a square root are never negative:',
    'fn.concept.summary.h-inverse': 'The inverse function',
    'fn.concept.summary.inverse':
      'The inverse function f⁻¹ undoes f. To find it: write y = f(x), solve for x, swap x and y. f⁻¹ is not the reciprocal 1/f.',
    'fn.concept.summary.mirror':
      'The graph of f⁻¹ is the mirror image of the graph of f in the line y = x.',
    'fn.concept.summary.h-compose': 'Composing functions',
    'fn.concept.summary.compose':
      'f ∘ g reads “f after g”: first g, then f. Work from the inside out. Usually f(g(x)) is not the same as g(f(x)).',
    'fn.concept.summary.word.domain': 'domain',
    'fn.concept.summary.word.domain.meaning': 'All x you may put in.',
    'fn.concept.summary.word.range': 'range',
    'fn.concept.summary.word.range.meaning': 'All values that f takes.',
    'fn.concept.summary.word.inverse': 'inverse function',
    'fn.concept.summary.word.inverse.meaning': 'The function that undoes f.',
    'fn.concept.summary.word.compose': 'composition',
    'fn.concept.summary.word.compose.meaning': 'Doing two functions one after the other.',
    'fn.concept.summary.word.inner-outer': 'inner and outer function',
    'fn.concept.summary.word.inner-outer.meaning':
      'In f(g(x)), g is the inner function (first) and f the outer one (last).',
    'fn.use.currency.who': 'On holiday in Italy',
    'fn.use.currency.said':
      'Say the rate is 0.95 euros per franc: {f} turns francs into euros. The way back is the inverse function {inv}. The real rate changes every day.',
    'fn.use.currency.francs': 'Francs',
    'fn.use.currency.euros': 'Euros',
    'fn.use.fahrenheit.who': 'An American baking recipe',
    'fn.use.fahrenheit.said':
      'The recipe says 350 °F. Celsius becomes Fahrenheit with {f}. The inverse function {inv} gives the oven temperature: about 177 °C.',
    'fn.use.fahrenheit.oven': 'Temperature in °F',
    'fn.use.fahrenheit.celsius': 'Temperature in °C',
    'fn.use.vat-discount.who': 'A retail apprentice',
    'fn.use.vat-discount.said':
      'A price gets 8.1 % VAT: {f}. Then there is a 10 % discount: {g}. The final price is the composition g(f(x)). Here the order does not matter, because both functions only multiply.',
    'fn.use.vat-discount.net': 'Price without VAT in CHF',
    'fn.use.vat-discount.with-vat': 'with VAT',
    'fn.use.vat-discount.final': 'with VAT and discount',
    'fn.use.calibration.who': 'A lab technician in training',
    'fn.use.calibration.said':
      'A measuring device shows a signal s that depends on the concentration c, for example {f}. You measure s and want c: that takes the inverse function {inv}.',
    'fn.use.calibration.signal': 'Signal s',
    'fn.use.calibration.concentration': 'Concentration c',
    'fn.use.programs.who': 'A computer science degree',
    'fn.use.programs.said':
      'Programs are built from functions that run one after the other: {fg}. A decoder is the inverse of an encoder. These ideas come back in calculus: the chain rule needs the inner and the outer function.',
  },
  rm: {
    'fn.concept.rel.geq': 'pli grond u egual a',
    'fn.concept.rel.gt': 'pli grond che',
    'fn.concept.rel.leq': 'pli pitschen u egual a',
    'fn.concept.rel.neq': 'betg egual a',
    'fn.concept.both': '{a} e {b}',
    'fn.concept.pt': '({x} | {y})',
    'fn.concept.all-real': 'tut ils dumbers reals',
    'fn.unit.francs': 'Fr.',
    'fn.notation.prompt.value': 'Nus avain {rule}. Quinta {expr}.',
    'fn.notation.prompt.term': 'Nus avain {rule}. Chatta il term da {expr}.',
    'fn.notation.prompt.solve': 'Nus avain {rule}. Per tge x vala {eq}?',
    'fn.notation.prompt.solve-larger':
      'Nus avain {rule}. L’equaziun {eq} ha duas soluziuns. Inditgescha la pli gronda.',
    'fn.notation.step.insert': 'Mett {a} per mintga x, cun parentesas: {eq}',
    'fn.notation.step.square':
      'L’emprim la potenza: {eq}. Il quadrat d’in dumber negativ è positiv.',
    'fn.notation.step.den': 'Quinta il numnader: {eq}',
    'fn.notation.step.rad': 'Quinta sut la ragisch: {eq}',
    'fn.notation.step.result': 'Pia è {eq}.',
    'fn.notation.step.add': 'Ensemen: {eq} = {result}',
    'fn.notation.step.insert-term':
      'L’entrada è {arg}. Remplazza mintga x tras quest term en parentesas: {eq}',
    'fn.notation.step.expand': 'Avra las parentesas e simplifitgescha: {eq}',
    'fn.notation.step.solve-eq': 'Mett il term egual: {eq}',
    'fn.notation.step.solve-lin': 'Schlia l’equaziun: {eq1}, pia {eq2}.',
    'fn.notation.step.check': 'Cuntrolla: {eq}',
    'fn.notation.step.solve-square': 'Schlia l’equaziun: {eq}. Pia è x = {pos} u x = {neg}.',
    'fn.notation.step.larger': 'La soluziun pli gronda è {eq}.',
    'fn.notation.hint.sum': 'Quinta {a} e {b} separadamain, lura adda.',
    'fn.notation.hint.brackets': 'Remplazza mintga x tras {a}.',
    'fn.notation.hint.den': 'Quinta l’emprim il numnader: {den}.',
    'fn.notation.hint.rad': 'Quinta l’emprim sut la ragisch: {rad}.',
    'fn.notation.hint.neg-square': 'Fa attenziun a las parentesas: {eq}.',
    'fn.notation.hint.order': 'L’emprim las potenzas, lura multiplitgar avant che addar.',
    'fn.notation.hint.machine': 'La funcziun survegn {arg} sco entrada, betg x.',
    'fn.notation.hint.term-insert': 'Cumenza uschia: {eq}',
    'fn.notation.hint.solve': 'Ti tschertgas l’x che dat la valur {c}.',
    'fn.notation.hint.solve-eq': 'Schlia l’equaziun {eq}.',
    'fn.notation.hint.solve-square': 'Porta il dumber sin l’autra vart: {eq}.',
    'fn.notation.feedback.neg-square':
      'Fa attenziun a las parentesas: {right}. Senza parentesas quintas ti {wrong}.',
    'fn.notation.feedback.neg-square-term': 'Mett −x en parentesas: (−x)² = x², betg −x².',
    'fn.notation.feedback.shift-outside':
      'Ti has quintà {c} tar la valur da la funcziun. Tar {expr} è {arg} l’entrada: Remplazza mintga x tras ({arg}).',
    'fn.notation.feedback.scale-outside':
      'Ti has multiplitgà la valur da la funcziun cun {k}. Tar {expr} è {arg} l’entrada: Remplazza mintga x tras ({arg}).',
    'fn.notation.lesson.machine':
      'Ina funcziun è sco ina maschina: Quai che ti das en remplazza mintga x. Tar {rule} das ti en −3, cun parentesas: {eq} = 15.',
    'fn.notation.lesson.term':
      'L’entrada po er esser in term. Da en a + 1, puspè en parentesas: {eq}.',
    'fn.notation.lesson.practice': 'Ussa ti: Quinta la valur da la funcziun.',
    'fn.domain.prompt.excluded': 'Per tge x n’è {rule} betg definida?',
    'fn.domain.prompt.min': 'Tge è il pli pitschen dumber en la quantitad da definiziun da {rule}?',
    'fn.domain.prompt.max': 'Tge è il pli grond dumber en la quantitad da definiziun da {rule}?',
    'fn.domain.prompt.choice': 'Tge è la quantitad da definiziun da {rule}?',
    'fn.domain.prompt.range-min': 'Tge è la pli pitschna valur da {rule}?',
    'fn.domain.prompt.range-max': 'Tge è la pli gronda valur da {rule}?',
    'fn.domain.prompt.range-choice': 'Tge valurs prenda {rule}? Tscherna la quantitad da valurs.',
    'fn.domain.step.so': 'Pia: {r}.',
    'fn.domain.step.divide': 'Da {r1} resulta, partì tras {m}: {r2}.',
    'fn.domain.step.den-zero': 'Il numnader na dastga betg esser 0: {r}.',
    'fn.domain.step.excluded': 'Per x = {v} n’è f betg definida. Tut ils auters x èn permess.',
    'fn.domain.step.radicand': 'Sut la ragisch na dastga betg star in dumber negativ: {r}.',
    'fn.domain.step.smallest': 'Il pli pitschen dumber en la quantitad da definiziun è {v}.',
    'fn.domain.step.largest': 'Il pli grond dumber en la quantitad da definiziun è {v}.',
    'fn.domain.step.two':
      'Il numnader na dastga betg esser 0. {eq} vala per x = {a} e per x = {b}.',
    'fn.domain.step.domain': 'La quantitad da definiziun: {r}.',
    'fn.domain.step.strict':
      'La ragisch stat en il numnader. Tar x = {b} fiss ella 0, pia è er x = {b} scumandà.',
    'fn.domain.step.range-up':
      '{part} n’è mai negativ e daventa 0 tar x = {h}. Là è la valur la pli pitschna.',
    'fn.domain.step.range-down':
      '{part} n’è mai negativ e daventa 0 tar x = {h}. Cun il minus davant è la valur là la pli gronda.',
    'fn.domain.step.range-root':
      '{part} n’è mai negativ e daventa 0 tar x = {h}. Là è la valur la pli pitschna.',
    'fn.domain.step.smallest-value': 'La pli pitschna valur da la funcziun è {eq}.',
    'fn.domain.step.largest-value': 'La pli gronda valur da la funcziun è {eq}.',
    'fn.domain.step.rc-square':
      'x² n’è mai negativ e daventa 0 tar x = 0. Pia èn tut las valurs almain {k}, e {k} vegn avant.',
    'fn.domain.step.rc-sqrt':
      '√x n’è mai negativ e daventa 0 tar x = 0. Pia èn tut las valurs almain {k}, e {k} vegn avant.',
    'fn.domain.step.rc-recip':
      '1/x po esser mintga dumber auter che 0. Pia prenda f mintga valur, mo betg {k}.',
    'fn.domain.step.range': 'La quantitad da valurs: {r}.',
    'fn.domain.hint.den': 'Tras 0 na dastga ins betg parter.',
    'fn.domain.hint.solve': 'Schlia {eq}.',
    'fn.domain.hint.rad': 'D’in dumber negativ na datti nagina ragisch.',
    'fn.domain.hint.solve-rel': 'Schlia {r}.',
    'fn.domain.hint.dangers':
      'Tschertga ils privels: in numnader che daventa 0 ed ina ragisch d’in dumber negativ.',
    'fn.domain.hint.two': 'Per tge x vala {eq}? I èn dus.',
    'fn.domain.hint.strict': 'La ragisch stat en il numnader. Dastga ella esser 0?',
    'fn.domain.hint.mixed':
      'Examinescha la ragisch ed il numnader separadamain, lura omadus ensemen.',
    'fn.domain.hint.square': 'In quadrat n’è mai negativ.',
    'fn.domain.hint.root': 'Ina ragisch n’è mai negativa.',
    'fn.domain.hint.recip': 'Po 1/x esser 0?',
    'fn.domain.hint.vertex': 'Per tge x daventa {part} 0? Mett en quest x.',
    'fn.domain.hint.add': 'Tge sa mida, sche ti addas anc {k}?',
    'fn.domain.feedback.sign-flipped':
      'Fa attenziun al segn. Na legia betg simplamain il dumber, mabain schlia {eq}.',
    'fn.domain.feedback.coefficient-ignored': 'Ti stos anc parter tras {m}: {eq}, pia x = {v}.',
    'fn.domain.feedback.strict-weak-range':
      'La valur {k} vegn avant, numnadamain tar x = 0. Perquai tutga {k} tar la quantitad da valurs.',
    'fn.domain.feedback.strict-weak-den':
      'Tar x = {b} è la ragisch 0, ed ella stat en il numnader. Perquai n’è x = {b} betg permess.',
    'fn.domain.feedback.strict-weak-root':
      'La ragisch da 0 è permessa. Tar x = {b} è f definida, pia tutga {b} tar la quantitad da definiziun.',
    'fn.domain.feedback.vertex-x':
      '{h} è la coordinata x dal punct il pli bass u il pli aut. Tschertgada è la valur da la funcziun là: {eq}.',
    'fn.domain.lesson.dangers':
      'La quantitad da definiziun cuntegna tut ils x, per ils quals la regla ha senn. Privel 1: Tras 0 na dastga ins betg parter. Tar {frac} vala pia {r}.',
    'fn.domain.lesson.root':
      'Privel 2: D’in dumber negativ na datti nagina ragisch. Tar {root} sto valair {r1}, pia {r2}.',
    'fn.domain.lesson.practice': 'Ussa ti: Tge x è scumandà?',
    'fn.inverse.option.none': 'sin nagina quantitad',
    'fn.inverse.prompt.formula': 'Chatta la funcziun inversa da {rule}.',
    'fn.inverse.prompt.restricted': 'Chatta la funcziun inversa da {rule} per {r}.',
    'fn.inverse.prompt.value': 'Nus avain {rule}. Quinta {expr}.',
    'fn.inverse.prompt.table': 'La tabella mussa valurs da la funcziun lineara f. Chatta {expr}.',
    'fn.inverse.prompt.invertible':
      'Sin tut ℝ n’è {rule} betg invertibla. Sin tge quantitad è f invertibla?',
    'fn.inverse.prompt.point':
      'Il punct {p} è sin il grafic da f. Tge punct è segir sin il grafic da {finv}?',
    'fn.inverse.step.y': 'Scriva {eq}.',
    'fn.inverse.step.solve': 'Schlia tenor x: {eq1}, pia {eq2}.',
    'fn.inverse.step.solve1': 'Schlia tenor x: {eq}.',
    'fn.inverse.step.solve-root': 'Quadrescha omaduas varts: {eq1}, pia {eq2}.',
    'fn.inverse.step.solve-square':
      'Schlia tenor x: {eq1}. Perquai che x ≥ 0, vala la ragisch positiva: {eq2}.',
    'fn.inverse.step.swap-check': 'Mida ils nums x e y: {eq}. Cuntrolla: {eq1} e {eq2}.',
    'fn.inverse.step.swap-domain':
      'Mida ils nums x e y: {eq}. La quantitad da definiziun e la quantitad da valurs midan las rollas: Quai vala per {r}.',
    'fn.inverse.step.ask': '{expr} dumonda: Tge x dat {c}?',
    'fn.inverse.step.solve-eq': 'Schlia {eq}: x = {x0}. Cuntrolla: {check}.',
    'fn.inverse.step.table':
      'Tschertga {c} en la lingia f(x). Survart stat x = {x0}, perquai che {check}.',
    'fn.inverse.step.invertible':
      'Il grafic è ina parabla cun il vertex tar x = {h}. A sanestra ed a dretga dal vertex datti x cun la medema valur, per exempel {eq}.',
    'fn.inverse.step.half':
      'A partir dal vertex tutga tar mintga valur exactamain in x. Pia è f invertibla per {r}.',
    'fn.inverse.step.point': 'La funcziun inversa annullescha f: Da {eq1} resulta {eq2}.',
    'fn.inverse.step.mirror':
      'Sin il grafic: Il spievlar vi da la lingia {eq} mida las coordinatas. {a} daventa {b}.',
    'fn.inverse.hint.y': 'Scriva {eq} e schlia tenor x.',
    'fn.inverse.hint.reverse':
      'Annullescha ils pass da quint da f, en la successiun cuntraria. La fin midas ti x e y.',
    'fn.inverse.hint.which': '{expr} dumonda: Tge x dat {c}?',
    'fn.inverse.hint.solve': 'Schlia l’equaziun {eq}.',
    'fn.inverse.hint.table': 'Tschertga {c} en la lingia f(x).',
    'fn.inverse.hint.one': 'Invertibel vul dir: Mintga valur tutga tar exactamain in x.',
    'fn.inverse.hint.symmetric': 'Cumpareglia {a} e {b}.',
    'fn.inverse.hint.undo': 'La funcziun inversa annullescha f.',
    'fn.inverse.hint.mirror': 'Il spievlar vi da la lingia {eq} mida las coordinatas.',
    'fn.inverse.feedback.reciprocal':
      'Quai è {recip}, la valur reciproca. Il −1 tar la funcziun inversa vul dir «annullar», betg «valur reciproca».',
    'fn.inverse.feedback.reciprocal-point':
      'Quai èn las valurs reciprocas. La funcziun inversa mida las coordinatas, ella na fa betg valurs reciprocas.',
    'fn.inverse.feedback.order':
      'Ti has annullà ils pass da quint, ma betg lur successiun. Quai che f fa l’ultim, fa la funcziun inversa l’emprim. Cuntrolla cun in dumber.',
    'fn.inverse.feedback.value':
      'Ti has quintà {wrong}. {expr} dumonda il cuntrari: Tge x dat {c}?',
    'fn.inverse.lesson.backwards':
      '{rule} quinta «giada 3, lura minus 6». La funcziun inversa va enavos: l’emprim plus 6, lura partì tras 3. Pia {inv}.',
    'fn.inverse.lesson.check':
      'Cuntrolla cun in dumber: {eq1} e {eq2}. Attenziun: {recip} è la valur reciproca, betg la funcziun inversa.',
    'fn.inverse.lesson.equation':
      'Tar f(x) = 2x + 1 dumonda {q}: Tge x dat 7? Schlia {eq}: x = 3. Sche ti fas quai cun y empè da 7, survegns ti l’entira funcziun inversa: {inv}.',
    'fn.inverse.lesson.mirror':
      'Sin il grafic è la funcziun inversa il maletg spievlà vi da la lingia {line}. Ord il punct {a} daventa {b}.',
    'fn.inverse.lesson.practice': 'Ussa ti: Chatta la funcziun inversa.',
    'fn.compose.prompt.value': 'Nus avain {f} e {g}. Quinta {expr}.',
    'fn.compose.prompt.value-one': 'Nus avain {f}. Quinta {expr}.',
    'fn.compose.prompt.term': 'Nus avain {f} e {g}. Chatta il term da {expr}.',
    'fn.compose.prompt.decompose':
      'La funcziun {h} è ina concatenaziun {fg}. Tge è la funcziun interna g?',
    'fn.compose.step.inner-value':
      'Da l’intern a l’extern. L’emprim la funcziun interna {rule}: {eq}.',
    'fn.compose.step.outer-value': 'Lura la funcziun externa {rule}: {detail}, pia {eq}.',
    'fn.compose.step.value-result': 'Resultat: {eq}.',
    'fn.compose.step.insert': 'Remplazza en {outer} mintga x tras il term intern {inner}: {eq}',
    'fn.compose.step.collect': 'Simplifitgà: {eq}',
    'fn.compose.step.last-pow':
      'Tge vegn quintà l’ultim? La potenza {n}. Quai è la funcziun externa: {eq}.',
    'fn.compose.step.last-sqrt':
      'Tge vegn quintà l’ultim? La ragisch. Quai è la funcziun externa: {eq}.',
    'fn.compose.step.inner': 'Quai che stat en ella è la funcziun interna: {eq}.',
    'fn.compose.step.decompose-check': 'Cuntrolla: {eq}.',
    'fn.compose.hint.inside': 'Da l’intern a l’extern: Quinta l’emprim {inner}.',
    'fn.compose.hint.then': 'Mett il resultat en {outer}.',
    'fn.compose.hint.term':
      'Remplazza en {outer} mintga x tras l’entir term {inner}, en parentesas.',
    'fn.compose.hint.binomial': 'Quadrescha l’entira parentesa {sq} cun la furmla binomica.',
    'fn.compose.hint.start': 'Cumenza uschia: {eq}',
    'fn.compose.hint.last': 'Tge quintas ti tar {h} sco ultim?',
    'fn.compose.hint.inner':
      'La funcziun interna vegn quintada l’emprim. Ella stat en la funcziun externa.',
    'fn.compose.feedback.order-swapped':
      'Ti has l’emprim applitgà {first}. Tar {expr} vegn l’emprim {inner}: da l’intern a l’extern.',
    'fn.compose.feedback.product':
      'Ti has multiplitgà las duas funcziuns. Concatenar vul dir metter en: Il resultat da la funcziun interna va en la funcziun externa.',
    'fn.compose.feedback.square-termwise':
      'Quadrescha l’entira parentesa, betg mintga summand separadamain: {eq}.',
    'fn.compose.feedback.outer-chosen':
      'Quai è la funcziun externa: Ella vegn quintada l’ultim. La funcziun interna stat en ella.',
    'fn.compose.lesson.chain':
      'Nus avain {f} e {g}. Tar f(g(3)) quintas ti da l’intern a l’extern: l’emprim g, lura f. {eq1} = {v1}. Il cuntrari dat {eq2} = {v2}. La successiun quinta.',
    'fn.compose.lesson.term':
      'Cun terms: Remplazza en f mintga x tras l’entir term x². Uschia daventa {eq}.',
    'fn.compose.lesson.practice': 'Ussa ti: Quinta da l’intern a l’extern.',
    'fn.concept.summary.h-function': 'Funcziuns e valurs da funcziun',
    'fn.concept.summary.function':
      'Ina funcziun f attribuescha a mintga x da la quantitad da definiziun exactamain ina valur f(x). Per f(a) remplazzas ti mintga x tras a, en parentesas. L’entrada po er esser in term, per exempel f(a + 1).',
    'fn.concept.summary.brackets': 'Dumbers negativs e terms van en parentesas:',
    'fn.concept.summary.h-domain': 'Quantitad da definiziun e quantitad da valurs',
    'fn.concept.summary.domain':
      'La quantitad da definiziun cuntegna tut ils x, per ils quals la regla ha senn: nagin numnader 0, nagina ragisch d’in dumber negativ. Mett il numnader egual a 0 ed excluda quests x; mett il radicand ≥ 0 e schlia.',
    'fn.concept.summary.range':
      'La quantitad da valurs cuntegna tut las valurs da la funcziun. In quadrat ed ina ragisch n’èn mai negativs:',
    'fn.concept.summary.h-inverse': 'La funcziun inversa',
    'fn.concept.summary.inverse':
      'La funcziun inversa f⁻¹ annullescha f. Uschia la chattas ti: scriver y = f(x), schliar tenor x, midar x e y. f⁻¹ n’è betg la valur reciproca 1/f.',
    'fn.concept.summary.mirror':
      'Il grafic da f⁻¹ è il maletg spievlà dal grafic da f vi da la lingia y = x.',
    'fn.concept.summary.h-compose': 'Concatenar funcziuns',
    'fn.concept.summary.compose':
      'f ∘ g vul dir «f suenter g»: l’emprim g, lura f. Quinta da l’intern a l’extern. Per il solit n’è f(g(x)) betg egual a g(f(x)).',
    'fn.concept.summary.word.domain': 'quantitad da definiziun',
    'fn.concept.summary.word.domain.meaning': 'Tut ils x che ins dastga metter en.',
    'fn.concept.summary.word.range': 'quantitad da valurs',
    'fn.concept.summary.word.range.meaning': 'Tut las valurs che f prenda.',
    'fn.concept.summary.word.inverse': 'funcziun inversa',
    'fn.concept.summary.word.inverse.meaning': 'La funcziun che annullescha f.',
    'fn.concept.summary.word.compose': 'concatenaziun',
    'fn.concept.summary.word.compose.meaning': 'Far duas funcziuns ina suenter l’autra.',
    'fn.concept.summary.word.inner-outer': 'funcziun interna ed externa',
    'fn.concept.summary.word.inner-outer.meaning':
      'Tar f(g(x)) è g la funcziun interna (l’emprim), f l’externa (l’ultim).',
    'fn.use.currency.who': 'Vacanzas en l’Italia',
    'fn.use.currency.said':
      'Per exempel cun in curs da 0.95 euros per franc: {f} quinta francs en euros. Enavos vai cun la funcziun inversa {inv}. Il curs vaira sa mida mintga di.',
    'fn.use.currency.francs': 'Francs',
    'fn.use.currency.euros': 'Euros',
    'fn.use.fahrenheit.who': 'In recept american per far tortas',
    'fn.use.fahrenheit.said':
      'Il recept di 350 °F. Da Celsius vegn Fahrenheit cun {f}. La funcziun inversa {inv} dat la temperatura per il furn: circa 177 °C.',
    'fn.use.fahrenheit.oven': 'Temperatura en °F',
    'fn.use.fahrenheit.celsius': 'Temperatura en °C',
    'fn.use.vat-discount.who': 'Ina commerzianta AFC en il commerzi en detail',
    'fn.use.vat-discount.said':
      'In pretsch survegn 8.1 % taglia sin la plivalur: {f}. Lura datti 10 % rabat: {g}. Il pretsch final è la concatenaziun g(f(x)). Qua na giouga la successiun nagina rolla, perquai che omaduas funcziuns multiplitgeschan mo.',
    'fn.use.vat-discount.net': 'Pretsch senza TPV en Fr.',
    'fn.use.vat-discount.with-vat': 'cun TPV',
    'fn.use.vat-discount.final': 'cun TPV e rabat',
    'fn.use.calibration.who': 'In laborant AFC',
    'fn.use.calibration.said':
      'In apparat da mesira mussa in signal s che dependa da la concentraziun c, per exempel {f}. Mesirà vegn s, tschertgà è c: Per quai dovri la funcziun inversa {inv}.',
    'fn.use.calibration.signal': 'Signal s',
    'fn.use.calibration.concentration': 'Concentraziun c',
    'fn.use.programs.who': 'In studi d’informatica',
    'fn.use.programs.said':
      'Programs consistan da funcziuns che curran ina suenter l’autra: {fg}. In decoder è la funcziun inversa d’in encoder. Questas ideas returnan pli tard en l’analisa: La regla da la chadaina dovra la funcziun interna e l’externa.',
  },
}
