/**
 * Messages of calc.curves (theory.md sections 6, 8, 9 and 11). All five locales are written (CLAUDE.md, never ß; French NNBSP before ? ! ; and NBSP before :).
 * Romansh is AI-written and goes to the native review (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'calc.curves.sp.fn':
      '{order, select, d1 {{name} Strich von {at}} d2 {{name} zwei Strich von {at}} other {{name} von {at}}}',

    'calc.curve.monotony.prompt.sign':
      'Gegeben sind {f} und {fp}. Steigt oder fällt der Graph von f an der Stelle {at}?',
    'calc.curve.monotony.option.sign':
      '{s, select, up {Er steigt.} down {Er fällt.} other {Die Tangente ist waagrecht.}}',
    'calc.curve.monotony.prompt.stationary':
      'Gegeben ist {f}. {which, select, only {Bestimme die stationäre Stelle von f.} smaller {f hat zwei stationäre Stellen. Gib die kleinere an.} other {f hat zwei stationäre Stellen. Gib die grössere an.}}',
    'calc.curve.monotony.prompt.interval':
      'Gegeben ist {f}. Wo {ask, select, down {fällt} other {steigt}} der Graph von f?',
    'calc.curve.monotony.option.interval':
      '{kind, select, between {für {lo} < x < {hi}} outside {für x < {lo} und für x > {hi}} below {für x < {lo}} other {für x > {lo}}}',
    'calc.curve.monotony.option.interval.spoken':
      '{kind, select, between {für x zwischen {lo} und {hi}} outside {für x kleiner als {lo} und für x grösser als {hi}} below {für x kleiner als {lo}} other {für x grösser als {lo}}}',
    'calc.curve.monotony.prompt.length':
      'Gegeben ist {f}. Der Graph {dir, select, down {fällt} other {steigt}} nur zwischen zwei Stellen. {ask, select, length {Wie lang ist dieses Intervall?} other {Bei welchem x endet dieses Intervall rechts?}}',
    'calc.curve.monotony.prompt.param':
      'Gegeben ist {f} mit einer Zahl k. Für welche k ist f {dir, select, up {überall steigend} other {überall fallend}}? Gib die {dir, select, up {kleinste} other {grösste}} solche Zahl k an.',
    'calc.curve.monotony.step.insert': 'Setze {at} in die Ableitung ein:',
    'calc.curve.monotony.step.sign':
      '{s, select, up {{val} ist positiv: Der Graph steigt dort.} down {{val} ist negativ: Der Graph fällt dort.} other {{val}: Dort ist die Tangente waagrecht, eine stationäre Stelle.}}',
    'calc.curve.monotony.step.derive': 'Die Ableitung:',
    'calc.curve.monotony.step.solve': 'Setze {eq} und löse:',
    'calc.curve.monotony.step.roots2': 'Die stationären Stellen sind {p} und {q}.',
    'calc.curve.monotony.step.roots1': 'Die stationäre Stelle ist {p}.',
    'calc.curve.monotony.step.test':
      'Zwischen den stationären Stellen wechselt die Ableitung das Vorzeichen nicht. Teste mit je einem Wert in jedem Bereich:',
    'calc.curve.monotony.step.conclude':
      'Wo die Ableitung negativ ist, fällt f, wo sie positiv ist, steigt f. Also {ask, select, down {fällt} other {steigt}} f {where}.',
    'calc.curve.monotony.step.between':
      'Zwischen {p} und {q} {dir, select, down {fällt} other {steigt}} f, links und rechts davon {dir, select, down {steigt} other {fällt}} f.',
    'calc.curve.monotony.step.length': 'Die Länge des Intervalls:',
    'calc.curve.monotony.step.param-idea':
      '{dir, select, up {f steigt überall, wenn {fp} nie negativ ist.} other {f fällt überall, wenn {fp} nie positiv ist.}} Die Parabel der Ableitung darf die x-Achse also höchstens berühren.',
    'calc.curve.monotony.step.param-disc':
      'Dann hat die quadratische Gleichung höchstens eine Lösung: Die Diskriminante ist nicht positiv.',
    'calc.curve.monotony.step.param-solve': 'Aufgelöst nach k:',
    'calc.curve.monotony.hint.sign':
      'Ob der Graph steigt, sagt das Vorzeichen von {fp}, nicht das von {f}.',
    'calc.curve.monotony.hint.insert':
      'Setze {at} in {fp} ein. Positiv heisst steigend, negativ fallend.',
    'calc.curve.monotony.hint.flat':
      'An einer stationären Stelle ist die Tangente waagrecht: {eq}.',
    'calc.curve.monotony.hint.derive':
      'Leite f ab und löse die Gleichung. Bei einer quadratischen Gleichung helfen Ausklammern oder die Lösungsformel.',
    'calc.curve.monotony.hint.stationary-first':
      'Bestimme zuerst die stationären Stellen mit {eq}.',
    'calc.curve.monotony.hint.test':
      'Zwischen zwei stationären Stellen wechselt {fp} das Vorzeichen nicht. Teste mit einem Wert in jedem Bereich.',
    'calc.curve.monotony.hint.param':
      '{fp} ist eine Parabel. {dir, select, up {Wann ist sie nie negativ?} other {Wann ist sie nie positiv?}}',
    'calc.curve.monotony.hint.disc':
      'Eine Parabel, die die x-Achse höchstens berührt, hat eine Diskriminante kleiner oder gleich 0.',
    'calc.curve.monotony.feedback.f-sign':
      'Du hast auf das Vorzeichen von f geschaut. f negativ heisst nur: Der Graph liegt unter der x-Achse. Ob er steigt oder fällt, sagt {fp}.',
    'calc.curve.monotony.feedback.sign-flipped':
      'Steigen und Fallen sind vertauscht. Teste mit einem Wert: {val}.',
    'calc.curve.monotony.feedback.zeros-of-f':
      'Das ist eine Nullstelle von f. Stationäre Stellen sind die Lösungen von {eq}: Dort ist die Tangente waagrecht.',
    'calc.curve.monotony.lesson.walk':
      'Geh auf dem Graphen von links nach rechts. Geht es bergauf, ist die Ableitung positiv: f steigt. Geht es bergab, ist sie negativ: f fällt.',
    'calc.curve.monotony.lesson.stationary':
      'Wo die Ableitung 0 ist, ist die Tangente für einen Moment waagrecht. Das ist eine stationäre Stelle. Nur dort kann der Graph von Steigen zu Fallen wechseln.',
    'calc.curve.monotony.lesson.chart':
      'So gehst du vor: Ableitung bestimmen, gleich 0 setzen, dann zwischen den Lösungen je einen Wert testen. Das Vorzeichen gilt für den ganzen Bereich.',

    'calc.curve.extrema.point':
      '{kind, select, max {Hochpunkt H({x} | {y})} other {Tiefpunkt T({x} | {y})}}',
    'calc.curve.extrema.point-plain': '({x} | {y})',
    'calc.curve.extrema.tex.or': 'oder',
    'calc.curve.extrema.prompt.classify':
      'Gegeben sind {f}, {fp} und {fpp}. Bei {at} ist die Tangente waagrecht. Was liegt dort vor?',
    'calc.curve.extrema.option.verdict':
      '{v, select, max {Ein Hochpunkt} min {Ein Tiefpunkt} other {Mit der zweiten Ableitung nicht entscheidbar}}',
    'calc.curve.extrema.prompt.x':
      'Gegeben ist {f}. {ask, select, any {f hat genau eine Extremstelle. Wo liegt sie?} max {An welcher Stelle hat der Graph einen Hochpunkt?} other {An welcher Stelle hat der Graph einen Tiefpunkt?}}',
    'calc.curve.extrema.prompt.point':
      'Gegeben ist {f}. Bestimme den {ask, select, max {Hochpunkt} other {Tiefpunkt}} des Graphen.',
    'calc.curve.extrema.prompt.flat':
      'Gegeben ist {f}. Bei {at} ist die Tangente waagrecht. Was liegt dort vor?',
    'calc.curve.extrema.option.flat':
      '{v, select, max {Ein Hochpunkt} min {Ein Tiefpunkt} other {Kein Extremum, ein Terrassenpunkt}}',
    'calc.curve.extrema.prompt.global':
      'Gegeben ist {f}, aber nur für {lo} ≤ x ≤ {hi}. Wo nimmt f {ask, select, max {den grössten} other {den kleinsten}} Wert an? Gib den Punkt an.',
    'calc.curve.extrema.prompt.global.spoken':
      'Gegeben ist {f}, aber nur für x von {lo} bis {hi}. Wo nimmt f {ask, select, max {den grössten} other {den kleinsten}} Wert an? Gib den Punkt an.',
    'calc.curve.extrema.prompt.param':
      'Die Funktion {f} hat bei {at} einen {kind, select, max {Hochpunkt} other {Tiefpunkt}}. Bestimme k.',
    'calc.curve.extrema.step.derive': 'Die Ableitung:',
    'calc.curve.extrema.step.solve': 'Setze {eq} und löse:',
    'calc.curve.extrema.step.f2': 'Setze {at} in die zweite Ableitung ein:',
    'calc.curve.extrema.step.verdict':
      '{v, select, max {{val} ist negativ: Rechtskurve, also ein Hochpunkt.} min {{val} ist positiv: Linkskurve, also ein Tiefpunkt.} other {{val}: Der Test mit der zweiten Ableitung sagt nichts. Dann entscheidet, ob die erste Ableitung das Vorzeichen wechselt.}}',
    'calc.curve.extrema.step.y': 'Den y-Wert liefert f, nicht die Ableitung:',
    'calc.curve.extrema.step.both-zero':
      'Es gilt {fp} und {fpp}: Der Test mit der zweiten Ableitung sagt nichts.',
    'calc.curve.extrema.step.sides':
      'Schau das Vorzeichen der Ableitung links und rechts davon an:',
    'calc.curve.extrema.step.change':
      '{v, select, max {Die Ableitung wechselt von plus zu minus: ein Hochpunkt.} min {Die Ableitung wechselt von minus zu plus: ein Tiefpunkt.} other {Die Ableitung wechselt das Vorzeichen nicht: kein Extremum, sondern ein Terrassenpunkt.}}',
    'calc.curve.extrema.step.candidates':
      'Der grösste und der kleinste Wert liegen an einer stationären Stelle oder am Rand. Vergleiche die Werte bei {lo}, an den stationären Stellen und bei {hi}.',
    'calc.curve.extrema.step.values': 'Die Funktionswerte:',
    'calc.curve.extrema.step.best':
      '{edge, select, edge {Der {ask, select, max {grösste} other {kleinste}} Wert liegt am Rand des Intervalls.} other {Der {ask, select, max {grösste} other {kleinste}} Wert liegt an einer stationären Stelle.}}',
    'calc.curve.extrema.step.param-insert': 'An der Extremstelle {at} ist die Ableitung 0:',
    'calc.curve.extrema.step.param-check':
      'Kontrolle mit der zweiten Ableitung: {v, select, min {positiv, also ein Tiefpunkt.} other {negativ, also ein Hochpunkt.}}',
    'calc.curve.extrema.step.param-quad':
      '{v, select, min {Die Parabel ist nach oben geöffnet, also ist es ein Tiefpunkt.} other {Die Parabel ist nach unten geöffnet, also ist es ein Hochpunkt.}}',
    'calc.curve.extrema.hint.f2': 'Setze {at} in {fpp} ein.',
    'calc.curve.extrema.hint.bend':
      'Negativ heisst Rechtskurve, wie eine Kappe: Hochpunkt. Positiv heisst Linkskurve, wie eine Schale: Tiefpunkt.',
    'calc.curve.extrema.hint.solve': 'Leite ab und löse {eq}.',
    'calc.curve.extrema.hint.decide':
      'Entscheide mit {fpp} oder mit dem Vorzeichenwechsel, welche Stelle der Hochpunkt und welche der Tiefpunkt ist.',
    'calc.curve.extrema.hint.flat':
      'Prüfe zuerst {fpp} an dieser Stelle. Ist sie 0, hilft sie nicht weiter.',
    'calc.curve.extrema.hint.sides':
      'Setze in {fp} einen Wert links und einen rechts der Stelle ein. Wechselt das Vorzeichen?',
    'calc.curve.extrema.hint.global': 'Auf einem Intervall zählen auch die Ränder.',
    'calc.curve.extrema.hint.compare':
      'Berechne f an den stationären Stellen und an beiden Rändern. Vergleiche die Werte.',
    'calc.curve.extrema.hint.param': 'An der Extremstelle gilt {eq}. Setze {at} ein.',
    'calc.curve.extrema.hint.param-solve': 'Es bleibt eine Gleichung für k. Löse sie.',
    'calc.curve.extrema.feedback.max-min-swapped':
      'Hochpunkt und Tiefpunkt sind vertauscht. Ist die zweite Ableitung negativ, ist der Graph eine Rechtskurve: Hochpunkt. Ist sie positiv, eine Linkskurve: Tiefpunkt.',
    'calc.curve.extrema.feedback.y-from-f-prime':
      'Die y-Koordinate ist die Höhe des Graphen, also ein Wert von f: {y}. Die Ableitung ist dort immer 0.',
    'calc.curve.extrema.feedback.coordinates-swapped':
      'Die Koordinaten sind vertauscht. Ein Punkt heisst (x | y): zuerst die Stelle, dann der Funktionswert.',
    'calc.curve.extrema.feedback.stationary-is-extremum':
      'Eine waagrechte Tangente allein reicht nicht. Hier wechselt {fp} das Vorzeichen nicht: Der Graph geht in die gleiche Richtung weiter. Das ist ein Terrassenpunkt.',
    'calc.curve.extrema.feedback.local-is-global':
      'Das ist nur ein lokales Extremum. Vergleiche auch die Werte an den Rändern {lo} und {hi}.',
    'calc.curve.extrema.lesson.candidates':
      'An einem Hochpunkt oder Tiefpunkt ist die Tangente waagrecht: Die Ableitung ist 0. Die Lösungen von f′(x) = 0 sind aber nur Kandidaten.',
    'calc.curve.extrema.lesson.bend':
      'Die zweite Ableitung zeigt, wie sich der Graph biegt. Ist sie negativ, ist er eine Rechtskurve wie eine Kappe: Hochpunkt. Ist sie positiv, eine Linkskurve wie eine Schale: Tiefpunkt.',
    'calc.curve.extrema.lesson.y':
      'Für den Punkt brauchst du noch die Höhe: Setze die Stelle in f ein, nicht in die Ableitung.',
    'calc.curve.extrema.lesson.top':
      'Vor einem Gipfel geht es bergauf, danach bergab. Die Ableitung wechselt also von plus zu minus: ein Hochpunkt. Von minus zu plus: ein Tiefpunkt.',
    'calc.curve.extrema.lesson.change':
      'Dieser Test hilft auch, wenn die zweite Ableitung 0 ist. Wechselt die Ableitung das Vorzeichen nicht, ist es kein Extremum, sondern ein Terrassenpunkt.',
    'calc.curve.extrema.lesson.local':
      'Hochpunkt heisst: höher als die Punkte in der Nähe. Auf einem Intervall kann ein Randpunkt noch höher liegen. Vergleiche darum auch die Ränder.',

    'calc.curve.inflection.point': 'W({x} | {y})',
    'calc.curve.inflection.prompt.count':
      'Gegeben sind {f} und {fpp}. Wie viele Wendepunkte hat der Graph von f?',
    'calc.curve.inflection.option.count': '{n, plural, =0 {Keinen} =1 {Einen} other {Zwei}}',
    'calc.curve.inflection.prompt.x':
      'Gegeben ist {f}. An welcher Stelle hat der Graph einen Wendepunkt?',
    'calc.curve.inflection.prompt.point':
      'Gegeben ist {f}. {many, select, two {Der Graph hat zwei Wendepunkte. Bestimme den mit positiver x-Koordinate.} other {Bestimme den Wendepunkt W des Graphen.}}',
    'calc.curve.inflection.prompt.slope':
      'Gegeben ist {f}. Welche Steigung m hat die Tangente im Wendepunkt?',
    'calc.curve.inflection.prompt.saddle':
      'Gegeben ist {f}. Es gilt {fpp}. Was liegt bei {at} vor?',
    'calc.curve.inflection.option.saddle':
      '{v, select, saddle {Ein Terrassenpunkt: Wendepunkt mit waagrechter Tangente} plain {Ein Wendepunkt mit schräger Tangente} other {Kein Wendepunkt}}',
    'calc.curve.inflection.step.derive': 'Die erste Ableitung:',
    'calc.curve.inflection.step.derive2': 'Die zweite Ableitung:',
    'calc.curve.inflection.step.zeros2': '{eq} hat die Lösungen {p} und {q}.',
    'calc.curve.inflection.step.zeros1': '{eq} hat die Lösung {p}.',
    'calc.curve.inflection.step.change':
      'Prüfe, ob die zweite Ableitung dort das Vorzeichen wechselt:',
    'calc.curve.inflection.step.count':
      '{kind, select, const {{fpp} ist eine Zahl und nie 0: Der Graph ist überall gleich gekrümmt.} line {{fpp} ist linear: Sie hat genau eine Nullstelle und wechselt dort das Vorzeichen.} two {{fpp} hat zwei Nullstellen, an beiden wechselt das Vorzeichen.} touch {{fpp} ist nur an einer Stelle 0, wechselt dort aber das Vorzeichen nicht.} other {{fpp} ist nie 0.}}',
    'calc.curve.inflection.step.count-result':
      '{n, plural, =0 {Der Graph hat keinen Wendepunkt.} =1 {Der Graph hat einen Wendepunkt.} other {Der Graph hat zwei Wendepunkte.}}',
    'calc.curve.inflection.step.y': 'Den y-Wert liefert f:',
    'calc.curve.inflection.step.slope':
      'Die Steigung der Tangente ist der Wert der ersten Ableitung bei {at}:',
    'calc.curve.inflection.step.f1-at': 'Die erste Ableitung an dieser Stelle:',
    'calc.curve.inflection.step.saddle':
      '{v, select, saddle {Die zweite Ableitung wechselt das Vorzeichen, und die Tangente ist waagrecht: ein Terrassenpunkt.} plain {Die zweite Ableitung wechselt das Vorzeichen, die Tangente ist nicht waagrecht: ein Wendepunkt mit schräger Tangente.} other {Die zweite Ableitung wechselt das Vorzeichen nicht: kein Wendepunkt.}}',
    'calc.curve.inflection.hint.change':
      'Ein Wendepunkt braucht einen Vorzeichenwechsel von {fpp}, nicht nur eine Nullstelle.',
    'calc.curve.inflection.hint.count': 'Wie viele Nullstellen mit Vorzeichenwechsel hat {fpp}?',
    'calc.curve.inflection.hint.zero': 'Leite zweimal ab und löse {eq}.',
    'calc.curve.inflection.hint.twice':
      'Bei einer Funktion dritten Grades ist die zweite Ableitung linear. Den y-Wert eines Punkts rechnest du mit f aus.',
    'calc.curve.inflection.hint.slope': 'Die Steigung der Tangente ist {fp} an der Wendestelle.',
    'calc.curve.inflection.hint.saddle': 'Bei einem Terrassenpunkt ist zusätzlich {fp} gleich 0.',
    'calc.curve.inflection.feedback.f-prime-zero':
      'Das ist eine stationäre Stelle: Dort ist die Tangente waagrecht. Beim Wendepunkt ändert sich die Krümmung. Löse {eq}.',
    'calc.curve.inflection.feedback.y-from-f-double-prime':
      'Die zweite Ableitung ist dort 0, aber die Höhe des Punkts ist ein Wert von f: {y}.',
    'calc.curve.inflection.feedback.zero-enough':
      'Eine Nullstelle von {fpp} allein genügt nicht. Hier wechselt die zweite Ableitung das Vorzeichen nicht, der Graph bleibt gleich gekrümmt. Das ist kein Wendepunkt.',
    'calc.curve.inflection.lesson.left-right':
      'Fährst du auf dem Graphen von links nach rechts, lenkst du zuerst nach rechts: eine Rechtskurve (man sagt auch konkav). Nach dem Wendepunkt W lenkst du nach links: eine Linkskurve (konvex).',
    'calc.curve.inflection.lesson.change':
      'In einer Linkskurve ist die zweite Ableitung positiv, in einer Rechtskurve negativ. Am Wendepunkt wechselt sie das Vorzeichen. Also: zweite Ableitung gleich 0 setzen und den Vorzeichenwechsel prüfen.',
    'calc.curve.inflection.lesson.x4':
      'Vorsicht: Ist die zweite Ableitung 0, aber ohne Vorzeichenwechsel, gibt es keinen Wendepunkt. Ein Beispiel ist x⁴.',

    'calc.optimize.unit.pieces': 'Stück',
    'calc.optimize.tex.or': 'oder',
    'calc.optimize.prompt.given.box':
      'Aus einem quadratischen Karton mit {a} cm Seitenlänge wird eine offene Schachtel gefaltet. Ihr Volumen in cm³ ist {f} für 0 < x < {half}, und es gilt {fp}. {ask, select, x {Für welches x ist das Volumen am grössten?} other {Wie gross ist das grösste Volumen?}}',
    'calc.optimize.prompt.given.fence':
      'Ein Gehege an einer Mauer hat die Fläche {f} in m², für 0 < x < {half}. Es gilt {fp}. {ask, select, x {Für welches x ist die Fläche am grössten?} other {Wie gross ist die grösste Fläche?}}',
    'calc.optimize.prompt.given.profit':
      'Stellt ein Betrieb x Stück her, macht er den Gewinn {f} in Franken. Es gilt {fp}. {ask, select, x {Bei welcher Stückzahl ist der Gewinn am grössten?} other {Wie gross ist der grösste Gewinn?}}',
    'calc.optimize.prompt.fence':
      'Mit {L} m Zaun wird an einer langen Mauer ein rechteckiges Gehege abgegrenzt. Die Mauer bildet eine Seite, der Zaun die anderen drei. {ask, select, x {Wie lang müssen die beiden Seiten quer zur Mauer sein, damit die Fläche am grössten ist?} y {Wie lang wird die Seite entlang der Mauer, wenn die Fläche am grössten ist?} other {Wie gross ist die grösste mögliche Fläche?}}',
    'calc.optimize.prompt.rect':
      'Ein rechteckiges Beet soll einen Umfang von {P} m haben. {ask, select, side {Wie lang muss eine Seite sein, damit die Fläche am grössten ist?} other {Wie gross ist die grösste mögliche Fläche?}}',
    'calc.optimize.prompt.box':
      'Aus einem quadratischen Karton mit {a} cm Seitenlänge soll eine offene Schachtel entstehen. Dazu schneidest du an jeder Ecke ein Quadrat mit der Seite x aus und faltest die Ränder hoch. {ask, select, x {Wie gross muss x sein, damit das Volumen am grössten ist?} base {Wie lang ist die Grundseite der Schachtel mit dem grössten Volumen?} other {Wie gross ist das grösste mögliche Volumen?}}',
    'calc.optimize.prompt.can':
      'Eine geschlossene Dose in Form eines Zylinders soll {V} cm³ fassen. Dafür soll möglichst wenig Blech nötig sein. {ask, select, r {Wie gross ist dann der Radius?} h {Wie hoch ist dann die Dose?} other {Wie gross ist dann die Oberfläche?}}',
    'calc.optimize.details.can':
      'Du darfst den Taschenrechner benutzen. {ask, select, area {Runde auf eine Dezimale.} other {Runde auf zwei Dezimalen.}}',
    'calc.optimize.prompt.profit':
      'Ein Betrieb kann x Stück eines Produkts zum Preis {p} Franken pro Stück verkaufen. Die Kosten sind {K} Franken. {ask, select, x {Bei welcher Stückzahl ist der Gewinn am grössten?} price {Welcher Preis pro Stück gehört zum grössten Gewinn?} other {Wie gross ist der grösste Gewinn?}}',
    'calc.optimize.step.given-zero': 'Am Maximum ist die Tangente waagrecht: {fp}.',
    'calc.optimize.step.box-roots': 'Die Lösungen:',
    'calc.optimize.step.linear-root': 'Aufgelöst nach x:',
    'calc.optimize.step.given-max':
      '{ctx, select, box {An den Rändern ist das Volumen 0, dazwischen positiv. Also ist die Lösung im Innern das Maximum.} other {Die zweite Ableitung ist negativ: Es ist ein Maximum.}}',
    'calc.optimize.step.value': 'Der grösste Wert:',
    'calc.optimize.result.given.box': '{ask, select, x {x = {x} cm} other {V = {v} cm³}}',
    'calc.optimize.result.given.fence': '{ask, select, x {x = {x} m} other {A = {v} m²}}',
    'calc.optimize.result.given.profit': '{ask, select, x {{x} Stück} other {{v} Fr.}}',
    'calc.optimize.step.fence-target':
      'Gesucht ist die grösste Fläche A = x · y. Dabei ist x die Seite quer zur Mauer und y die Seite entlang der Mauer.',
    'calc.optimize.step.fence-condition':
      'Nebenbedingung: Der Zaun von {L} m bildet zweimal die Seite x und einmal die Seite y.',
    'calc.optimize.step.function':
      'Eingesetzt gibt das eine Funktion mit nur einer Variablen, mit ihrem Definitionsbereich:',
    'calc.optimize.step.derive': 'Ableiten, gleich 0 setzen und prüfen:',
    'calc.optimize.step.other': 'Die andere Seite und die Fläche:',
    'calc.optimize.result.fence': '{ask, select, x {x = {x} m} y {y = {y} m} other {A = {A} m²}}',
    'calc.optimize.step.rect-target':
      'Gesucht ist die grösste Fläche A = x · y eines Rechtecks mit den Seiten x und y.',
    'calc.optimize.step.rect-condition': 'Nebenbedingung: Der Umfang ist {P} m.',
    'calc.optimize.step.square':
      'Auch die andere Seite ist {s} m: Das beste Rechteck ist ein Quadrat.',
    'calc.optimize.result.rect': '{ask, select, side {{s} m} other {A = {A} m²}}',
    'calc.optimize.step.box-sides':
      'Die Grundfläche ist ein Quadrat mit der Seite {a} − 2x, denn an jeder Kante fallen zwei Ecken weg. Die Höhe ist x.',
    'calc.optimize.result.box': '{ask, select, x {x = {x} cm} base {{b} cm} other {V = {V} cm³}}',
    'calc.optimize.step.can-target':
      'Gesucht ist die kleinste Oberfläche A: zwei Kreise und der Mantel. Aus dem festen Volumen folgt h:',
    'calc.optimize.step.can-r': 'Der Radius, mit dem Taschenrechner:',
    'calc.optimize.step.can-h': 'Höhe und Oberfläche:',
    'calc.optimize.result.can': '{ask, select, r {r ≈ {r} cm} h {h ≈ {h} cm} other {A ≈ {A} cm²}}',
    'calc.optimize.step.revenue': 'Der Erlös ist Stückzahl mal Preis:',
    'calc.optimize.step.profit-function': 'Der Gewinn ist Erlös minus Kosten:',
    'calc.optimize.step.profit-values': 'Preis und Gewinn bei dieser Stückzahl:',
    'calc.optimize.result.profit':
      '{ask, select, x {{x} Stück} price {{p} Fr. pro Stück} other {{G} Fr.}}',
    'calc.optimize.hint.zero': 'Setze die Ableitung gleich 0 und löse nach x auf.',
    'calc.optimize.hint.question':
      '{ask, select, x {Gefragt ist die Stelle x.} other {Gefragt ist der grösste Wert: Setze x in die Funktion ein.}}',
    'calc.optimize.hint.fence': 'Der Zaun bildet nur drei Seiten: 2x + y ist die Zaunlänge.',
    'calc.optimize.hint.rect': 'Der Umfang ist 2x + 2y. Drücke y durch x aus.',
    'calc.optimize.hint.box':
      'Die Grundseite ist die Kartonseite minus zweimal x, die Höhe ist x. Das Volumen ist Grundfläche mal Höhe.',
    'calc.optimize.hint.can': 'Oberfläche: zwei Kreise und der Mantel, A = 2πr² + 2πrh.',
    'calc.optimize.hint.can-h':
      'Drücke h mit dem Volumen V = πr²h durch r aus. Dann leite nach r ab.',
    'calc.optimize.hint.profit': 'Gewinn = Erlös − Kosten, und Erlös = Stückzahl · Preis.',
    'calc.optimize.hint.recipe':
      'Schreib die Zielgrösse auf, bring sie mit der Nebenbedingung auf eine Variable, leite ab und setze gleich 0.',
    'calc.optimize.feedback.second-variable':
      'Lies die Frage noch einmal: Gefragt ist eine andere Grösse. Setze dein x ein und rechne sie aus.',
    'calc.optimize.feedback.constraint-slip':
      'Die Grundseite ist {a} − 2x, nicht {a} − x: An jeder Kante schneidest du an beiden Enden ein Quadrat weg.',
    'calc.optimize.feedback.perimeter-sides':
      '{kind, select, fence {Der Zaun bildet drei Seiten: zweimal x und einmal y, also ist 2x + y die Zaunlänge.} other {Der Umfang hat vier Seiten: 2x + 2y. Die Hälfte davon ist x + y.}}',
    'calc.optimize.feedback.surface-missing-lid':
      'Eine geschlossene Dose hat zwei Kreise, Boden und Deckel, dazu den Mantel: A = 2πr² + 2πrh.',
    'calc.optimize.lesson.recipe':
      'So gehst du vor: Schreib auf, was gross oder klein werden soll (Zielgrösse). Mit der Nebenbedingung wird daraus eine Funktion mit einer Variablen. Gib den Definitionsbereich an. Dann ist es eine Kurvendiskussion: Wo liegt der Hochpunkt oder der Tiefpunkt?',
    'calc.optimize.lesson.question':
      'Am Schluss: Beantworte die Frage. Oft ist nicht x gefragt, sondern das Volumen, die Fläche oder die andere Seite. Prüfe auch die Ränder des Definitionsbereichs.',

    'calc.curves.summary.h-monotony': 'Steigen und Fallen',
    'calc.curves.summary.monotony':
      'Ist die Ableitung positiv, steigt f. Ist sie negativ, fällt f. Wo sie 0 ist, ist die Tangente waagrecht: eine stationäre Stelle.',
    'calc.curves.summary.tex.flat': 'waagrecht',
    'calc.curves.summary.picture':
      'f(x) = x³ − 6x² + 9x + 1 mit Hochpunkt H, Wendepunkt W und Tiefpunkt T.',
    'calc.curves.summary.h-extrema': 'Hochpunkte und Tiefpunkte',
    'calc.curves.summary.extrema':
      'Kandidaten sind die Lösungen von f′(x) = 0. Ist die zweite Ableitung dort negativ, ist es ein Hochpunkt (Rechtskurve), ist sie positiv, ein Tiefpunkt (Linkskurve). Den y-Wert liefert f.',
    'calc.curves.summary.sign-change':
      'Ist die zweite Ableitung 0, entscheidet der Vorzeichenwechsel von f′: von plus zu minus ein Hochpunkt, von minus zu plus ein Tiefpunkt, ohne Wechsel ein Terrassenpunkt.',
    'calc.curves.summary.global':
      'Ein Hochpunkt ist nur lokal der höchste Punkt. Auf einem Intervall vergleichst du auch die Werte an den Rändern.',
    'calc.curves.summary.h-inflection': 'Wendepunkte',
    'calc.curves.summary.inflection':
      'Am Wendepunkt wechselt der Graph von einer Linkskurve (konvex) zu einer Rechtskurve (konkav) oder umgekehrt. Die zweite Ableitung ist dort 0 und wechselt das Vorzeichen. Ist auch f′ = 0, ist es ein Terrassenpunkt.',
    'calc.curves.summary.tex.and-change': 'mit Vorzeichenwechsel',
    'calc.curves.summary.h-optimize': 'Extremalaufgaben',
    'calc.curves.summary.recipe':
      'Zielgrösse aufschreiben, mit der Nebenbedingung auf eine Variable bringen, Definitionsbereich angeben, ableiten und gleich 0 setzen, Maximum oder Minimum prüfen (auch die Ränder), dann die Frage beantworten.',
    'calc.curves.summary.word.stationary': 'stationäre Stelle',
    'calc.curves.summary.word.stationary.meaning':
      'Eine Stelle mit f′(x) = 0: Die Tangente ist waagrecht.',
    'calc.curves.summary.word.extremum': 'Extremum',
    'calc.curves.summary.word.extremum.meaning':
      'Ein Hochpunkt oder ein Tiefpunkt: höher oder tiefer als die Punkte in der Nähe.',
    'calc.curves.summary.word.inflection': 'Wendepunkt',
    'calc.curves.summary.word.inflection.meaning':
      'Hier wechselt der Graph zwischen Linkskurve und Rechtskurve.',
    'calc.curves.summary.word.saddle': 'Terrassenpunkt, Sattelpunkt',
    'calc.curves.summary.word.saddle.meaning': 'Ein Wendepunkt mit waagrechter Tangente.',
    'calc.curves.summary.word.curve': 'Linkskurve, Rechtskurve',
    'calc.curves.summary.word.curve.meaning':
      'Der Graph biegt sich nach links (f″ > 0, konvex) oder nach rechts (f″ < 0, konkav).',
    'calc.curves.summary.word.constraint': 'Zielfunktion, Nebenbedingung',
    'calc.curves.summary.word.constraint.meaning':
      'Die Grösse, die am grössten oder kleinsten werden soll, und die Bedingung, die dabei gilt.',

    'calc.curves.use.box.who': 'Beim Basteln und Verpacken',
    'calc.curves.use.box.said':
      'Aus einem Karton von 24 cm mal 24 cm wird eine offene Schachtel: An jeder Ecke ein Quadrat ausschneiden und die Ränder hochfalten. Schneidest du 4 cm aus, passt am meisten hinein: 1024 cm³.',
    'calc.curves.use.box.cut': 'Ausgeschnittenes Quadrat in cm',
    'calc.curves.use.box.volume': 'Volumen',
    'calc.curves.use.garden.who': 'Im Garten',
    'calc.curves.use.garden.said':
      'Für Hühner wird mit 40 m Zaun ein Auslauf an einer Scheunenwand abgegrenzt. Am grössten wird er mit 10 m quer zur Wand und 20 m entlang der Wand: 200 m².',
    'calc.curves.use.garden.side': 'Seite quer zur Wand in m',
    'calc.curves.use.garden.area': 'Fläche',
    'calc.curves.use.can.who': 'Ein Polymechaniker EFZ',
    'calc.curves.use.can.said':
      'Eine Dose oder ein Tank soll ein festes Volumen fassen und dabei möglichst wenig Blech brauchen. Für einen geschlossenen Zylinder ist das der Fall, wenn die Höhe gleich dem Durchmesser ist, für 1 Liter mit einem Radius von etwa 5.4 cm.',
    'calc.curves.use.price.who': 'Eine Kauffrau EFZ im Detailhandel',
    'calc.curves.use.price.said':
      'Ist ein Produkt teurer, wird weniger davon verkauft. Aus Preis, Absatz und Kosten entsteht eine Gewinnfunktion. Wo ihre Ableitung 0 ist, liegt der Preis mit dem grössten Gewinn.',
    'calc.curves.use.later.who': 'Weiter in Technik, Wirtschaft und Naturwissenschaften',
    'calc.curves.use.later.said':
      'Kosten so klein wie möglich, Ertrag so gross wie möglich, eine Energie im Minimum: Viele Fragen im Studium sind Extremalaufgaben. Das Vorgehen ist immer dasselbe: ableiten, gleich 0 setzen, prüfen.',
  },
  'fr-CH': {
    'calc.curves.sp.fn':
      '{order, select, d1 {{name} prime de {at}} d2 {{name} seconde de {at}} other {{name} de {at}}}',

    'calc.curve.monotony.prompt.sign':
      'On donne {f} et {fp}. Le graphe de f monte-t-il ou descend-il en {at} ?',
    'calc.curve.monotony.option.sign':
      '{s, select, up {Il monte.} down {Il descend.} other {La tangente est horizontale.}}',
    'calc.curve.monotony.prompt.stationary':
      'On donne {f}. {which, select, only {Détermine le point stationnaire de f.} smaller {f a deux points stationnaires. Donne le plus petit.} other {f a deux points stationnaires. Donne le plus grand.}}',
    'calc.curve.monotony.prompt.interval':
      'On donne {f}. Où le graphe de f {ask, select, down {descend-il} other {monte-t-il}} ?',
    'calc.curve.monotony.option.interval':
      '{kind, select, between {pour {lo} < x < {hi}} outside {pour x < {lo} et pour x > {hi}} below {pour x < {lo}} other {pour x > {lo}}}',
    'calc.curve.monotony.option.interval.spoken':
      '{kind, select, between {pour x entre {lo} et {hi}} outside {pour x plus petit que {lo} et pour x plus grand que {hi}} below {pour x plus petit que {lo}} other {pour x plus grand que {lo}}}',
    'calc.curve.monotony.prompt.length':
      'On donne {f}. Le graphe {dir, select, down {descend} other {monte}} seulement entre deux abscisses. {ask, select, length {Quelle est la longueur de cet intervalle ?} other {En quel x cet intervalle se termine-t-il à droite ?}}',
    'calc.curve.monotony.prompt.param':
      'On donne {f} avec un nombre k. Pour quels k la fonction f est-elle {dir, select, up {croissante partout} other {décroissante partout}} ? Donne le {dir, select, up {plus petit} other {plus grand}} nombre k de ce genre.',
    'calc.curve.monotony.step.insert': 'Remplace {at} dans la dérivée :',
    'calc.curve.monotony.step.sign':
      '{s, select, up {{val} est positif : le graphe monte à cet endroit.} down {{val} est négatif : le graphe descend à cet endroit.} other {{val} : la tangente est horizontale à cet endroit, c’est un point stationnaire.}}',
    'calc.curve.monotony.step.derive': 'La dérivée :',
    'calc.curve.monotony.step.solve': 'Pose {eq} et résous :',
    'calc.curve.monotony.step.roots2': 'Les points stationnaires sont {p} et {q}.',
    'calc.curve.monotony.step.roots1': 'Le point stationnaire est {p}.',
    'calc.curve.monotony.step.test':
      'Entre les points stationnaires, la dérivée ne change pas de signe. Teste avec une valeur dans chaque zone :',
    'calc.curve.monotony.step.conclude':
      'Là où la dérivée est négative, f décroît ; là où elle est positive, f croît. Donc f {ask, select, down {décroît} other {croît}} {where}.',
    'calc.curve.monotony.step.between':
      'Entre {p} et {q}, f {dir, select, down {décroît} other {croît}} ; à gauche et à droite, f {dir, select, down {croît} other {décroît}}.',
    'calc.curve.monotony.step.length': 'La longueur de l’intervalle :',
    'calc.curve.monotony.step.param-idea':
      '{dir, select, up {f croît partout si {fp} n’est jamais négatif.} other {f décroît partout si {fp} n’est jamais positif.}} La parabole de la dérivée peut donc au plus toucher l’axe des x.',
    'calc.curve.monotony.step.param-disc':
      'Alors l’équation du second degré a au plus une solution : le discriminant n’est pas positif.',
    'calc.curve.monotony.step.param-solve': 'Résolu en k :',
    'calc.curve.monotony.hint.sign':
      'C’est le signe de {fp}, pas celui de {f}, qui dit si le graphe monte.',
    'calc.curve.monotony.hint.insert':
      'Remplace {at} dans {fp}. Positif signifie croissant, négatif décroissant.',
    'calc.curve.monotony.hint.flat':
      'En un point stationnaire, la tangente est horizontale : {eq}.',
    'calc.curve.monotony.hint.derive':
      'Dérive f et résous l’équation. Pour une équation du second degré, la mise en évidence ou la formule de résolution aident.',
    'calc.curve.monotony.hint.stationary-first':
      'Détermine d’abord les points stationnaires avec {eq}.',
    'calc.curve.monotony.hint.test':
      'Entre deux points stationnaires, {fp} ne change pas de signe. Teste avec une valeur dans chaque zone.',
    'calc.curve.monotony.hint.param':
      '{fp} est une parabole. {dir, select, up {Quand n’est-elle jamais négative ?} other {Quand n’est-elle jamais positive ?}}',
    'calc.curve.monotony.hint.disc':
      'Une parabole qui touche l’axe des x au plus a un discriminant plus petit ou égal à 0.',
    'calc.curve.monotony.feedback.f-sign':
      'Tu as regardé le signe de f. f négatif signifie seulement que le graphe est sous l’axe des x. C’est {fp} qui dit s’il monte ou descend.',
    'calc.curve.monotony.feedback.sign-flipped':
      'Croissant et décroissant sont échangés. Teste avec une valeur : {val}.',
    'calc.curve.monotony.feedback.zeros-of-f':
      'C’est un zéro de f. Les points stationnaires sont les solutions de {eq} : la tangente y est horizontale.',
    'calc.curve.monotony.lesson.walk':
      'Parcours le graphe de gauche à droite. Si ça monte, la dérivée est positive : f croît. Si ça descend, elle est négative : f décroît.',
    'calc.curve.monotony.lesson.stationary':
      'Là où la dérivée vaut 0, la tangente est horizontale un instant. C’est un point stationnaire. Le graphe ne peut passer de la montée à la descente que là.',
    'calc.curve.monotony.lesson.chart':
      'Voici comment faire : déterminer la dérivée, la poser égale à 0, puis tester une valeur entre les solutions. Le signe vaut pour toute la zone.',

    'calc.curve.extrema.point':
      '{kind, select, max {maximum local H({x} | {y})} other {minimum local T({x} | {y})}}',
    'calc.curve.extrema.point-plain': '({x} | {y})',
    'calc.curve.extrema.tex.or': 'ou',
    'calc.curve.extrema.prompt.classify':
      'On donne {f}, {fp} et {fpp}. En {at}, la tangente est horizontale. De quoi s’agit-il ?',
    'calc.curve.extrema.option.verdict':
      '{v, select, max {Un maximum local} min {Un minimum local} other {Impossible de décider avec la dérivée seconde}}',
    'calc.curve.extrema.prompt.x':
      'On donne {f}. {ask, select, any {f a exactement un extremum. Où se trouve-t-il ?} max {En quelle abscisse le graphe a-t-il un maximum local ?} other {En quelle abscisse le graphe a-t-il un minimum local ?}}',
    'calc.curve.extrema.prompt.point':
      'On donne {f}. Détermine le {ask, select, max {maximum local} other {minimum local}} du graphe.',
    'calc.curve.extrema.prompt.flat':
      'On donne {f}. En {at}, la tangente est horizontale. De quoi s’agit-il ?',
    'calc.curve.extrema.option.flat':
      '{v, select, max {Un maximum local} min {Un minimum local} other {Pas d’extremum, un point selle}}',
    'calc.curve.extrema.prompt.global':
      'On donne {f}, mais seulement pour {lo} ≤ x ≤ {hi}. Où f prend-elle {ask, select, max {sa plus grande} other {sa plus petite}} valeur ? Donne le point.',
    'calc.curve.extrema.prompt.global.spoken':
      'On donne {f}, mais seulement pour x de {lo} à {hi}. Où f prend-elle {ask, select, max {sa plus grande} other {sa plus petite}} valeur ? Donne le point.',
    'calc.curve.extrema.prompt.param':
      'La fonction {f} a un {kind, select, max {maximum local} other {minimum local}} en {at}. Détermine k.',
    'calc.curve.extrema.step.derive': 'La dérivée :',
    'calc.curve.extrema.step.solve': 'Pose {eq} et résous :',
    'calc.curve.extrema.step.f2': 'Remplace {at} dans la dérivée seconde :',
    'calc.curve.extrema.step.verdict':
      '{v, select, max {{val} est négatif : courbe concave, donc un maximum local.} min {{val} est positif : courbe convexe, donc un minimum local.} other {{val} : le test avec la dérivée seconde ne dit rien. Il faut alors regarder si la dérivée première change de signe.}}',
    'calc.curve.extrema.step.y': 'La valeur y vient de f, pas de la dérivée :',
    'calc.curve.extrema.step.both-zero':
      'On a {fp} et {fpp} : le test avec la dérivée seconde ne dit rien.',
    'calc.curve.extrema.step.sides': 'Regarde le signe de la dérivée à gauche et à droite :',
    'calc.curve.extrema.step.change':
      '{v, select, max {La dérivée passe de plus à moins : un maximum local.} min {La dérivée passe de moins à plus : un minimum local.} other {La dérivée ne change pas de signe : pas d’extremum, mais un point selle.}}',
    'calc.curve.extrema.step.candidates':
      'La plus grande et la plus petite valeur se trouvent en un point stationnaire ou au bord. Compare les valeurs en {lo}, aux points stationnaires et en {hi}.',
    'calc.curve.extrema.step.values': 'Les valeurs de la fonction :',
    'calc.curve.extrema.step.best':
      '{edge, select, edge {La {ask, select, max {plus grande} other {plus petite}} valeur se trouve au bord de l’intervalle.} other {La {ask, select, max {plus grande} other {plus petite}} valeur se trouve en un point stationnaire.}}',
    'calc.curve.extrema.step.param-insert': 'En l’extremum {at}, la dérivée vaut 0 :',
    'calc.curve.extrema.step.param-check':
      'Contrôle avec la dérivée seconde : {v, select, min {positive, donc un minimum local.} other {négative, donc un maximum local.}}',
    'calc.curve.extrema.step.param-quad':
      '{v, select, min {La parabole est ouverte vers le haut, c’est donc un minimum local.} other {La parabole est ouverte vers le bas, c’est donc un maximum local.}}',
    'calc.curve.extrema.hint.f2': 'Remplace {at} dans {fpp}.',
    'calc.curve.extrema.hint.bend':
      'Négatif signifie courbe concave, comme un chapeau : maximum local. Positif signifie courbe convexe, comme un bol : minimum local.',
    'calc.curve.extrema.hint.solve': 'Dérive et résous {eq}.',
    'calc.curve.extrema.hint.decide':
      'Décide avec {fpp} ou avec le changement de signe quel point est le maximum local et lequel le minimum local.',
    'calc.curve.extrema.hint.flat':
      'Vérifie d’abord {fpp} en ce point. Si elle vaut 0, elle n’aide pas.',
    'calc.curve.extrema.hint.sides':
      'Remplace dans {fp} une valeur à gauche et une à droite du point. Le signe change-t-il ?',
    'calc.curve.extrema.hint.global': 'Sur un intervalle, les bords comptent aussi.',
    'calc.curve.extrema.hint.compare':
      'Calcule f aux points stationnaires et aux deux bords. Compare les valeurs.',
    'calc.curve.extrema.hint.param': 'En l’extremum, on a {eq}. Remplace {at}.',
    'calc.curve.extrema.hint.param-solve': 'Il reste une équation en k. Résous-la.',
    'calc.curve.extrema.feedback.max-min-swapped':
      'Maximum local et minimum local sont échangés. Si la dérivée seconde est négative, le graphe est concave : maximum local. Si elle est positive, il est convexe : minimum local.',
    'calc.curve.extrema.feedback.y-from-f-prime':
      'La coordonnée y est la hauteur du graphe, donc une valeur de f : {y}. La dérivée y vaut toujours 0.',
    'calc.curve.extrema.feedback.coordinates-swapped':
      'Les coordonnées sont échangées. Un point s’écrit (x | y) : d’abord l’abscisse, puis la valeur de la fonction.',
    'calc.curve.extrema.feedback.stationary-is-extremum':
      'Une tangente horizontale ne suffit pas. Ici, {fp} ne change pas de signe : le graphe continue dans la même direction. C’est un point selle.',
    'calc.curve.extrema.feedback.local-is-global':
      'Ce n’est qu’un extremum local. Compare aussi les valeurs aux bords {lo} et {hi}.',
    'calc.curve.extrema.lesson.candidates':
      'En un maximum local ou un minimum local, la tangente est horizontale : la dérivée vaut 0. Mais les solutions de f′(x) = 0 ne sont que des candidats.',
    'calc.curve.extrema.lesson.bend':
      'La dérivée seconde montre comment le graphe se courbe. Si elle est négative, il est concave comme un chapeau : maximum local. Si elle est positive, il est convexe comme un bol : minimum local.',
    'calc.curve.extrema.lesson.y':
      'Pour le point, il te faut encore la hauteur : remplace l’abscisse dans f, pas dans la dérivée.',
    'calc.curve.extrema.lesson.top':
      'Avant un sommet, ça monte ; après, ça descend. La dérivée passe donc de plus à moins : un maximum local. De moins à plus : un minimum local.',
    'calc.curve.extrema.lesson.change':
      'Ce test aide aussi quand la dérivée seconde vaut 0. Si la dérivée ne change pas de signe, ce n’est pas un extremum, mais un point selle.',
    'calc.curve.extrema.lesson.local':
      'Maximum local signifie : plus haut que les points voisins. Sur un intervalle, un point du bord peut être encore plus haut. Compare donc aussi les bords.',

    'calc.curve.inflection.point': 'W({x} | {y})',
    'calc.curve.inflection.prompt.count':
      'On donne {f} et {fpp}. Combien de points d’inflexion le graphe de f a-t-il ?',
    'calc.curve.inflection.option.count': '{n, plural, =0 {Aucun} =1 {Un} other {Deux}}',
    'calc.curve.inflection.prompt.x':
      'On donne {f}. En quelle abscisse le graphe a-t-il un point d’inflexion ?',
    'calc.curve.inflection.prompt.point':
      'On donne {f}. {many, select, two {Le graphe a deux points d’inflexion. Détermine celui dont l’abscisse est positive.} other {Détermine le point d’inflexion W du graphe.}}',
    'calc.curve.inflection.prompt.slope':
      'On donne {f}. Quelle est la pente m de la tangente au point d’inflexion ?',
    'calc.curve.inflection.prompt.saddle': 'On donne {f}. On a {fpp}. De quoi s’agit-il en {at} ?',
    'calc.curve.inflection.option.saddle':
      '{v, select, saddle {Un point selle : point d’inflexion à tangente horizontale} plain {Un point d’inflexion à tangente oblique} other {Pas de point d’inflexion}}',
    'calc.curve.inflection.step.derive': 'La dérivée première :',
    'calc.curve.inflection.step.derive2': 'La dérivée seconde :',
    'calc.curve.inflection.step.zeros2': '{eq} a les solutions {p} et {q}.',
    'calc.curve.inflection.step.zeros1': '{eq} a la solution {p}.',
    'calc.curve.inflection.step.change':
      'Vérifie si la dérivée seconde change de signe en ce point :',
    'calc.curve.inflection.step.count':
      '{kind, select, const {{fpp} est un nombre et jamais 0 : le graphe est courbé partout de la même façon.} line {{fpp} est linéaire : elle a exactement un zéro et y change de signe.} two {{fpp} a deux zéros, et le signe change aux deux.} touch {{fpp} vaut 0 en un seul point, mais n’y change pas de signe.} other {{fpp} n’est jamais 0.}}',
    'calc.curve.inflection.step.count-result':
      '{n, plural, =0 {Le graphe n’a pas de point d’inflexion.} =1 {Le graphe a un point d’inflexion.} other {Le graphe a deux points d’inflexion.}}',
    'calc.curve.inflection.step.y': 'La valeur y vient de f :',
    'calc.curve.inflection.step.slope':
      'La pente de la tangente est la valeur de la dérivée première en {at} :',
    'calc.curve.inflection.step.f1-at': 'La dérivée première en ce point :',
    'calc.curve.inflection.step.saddle':
      '{v, select, saddle {La dérivée seconde change de signe et la tangente est horizontale : un point selle.} plain {La dérivée seconde change de signe, la tangente n’est pas horizontale : un point d’inflexion à tangente oblique.} other {La dérivée seconde ne change pas de signe : pas de point d’inflexion.}}',
    'calc.curve.inflection.hint.change':
      'Un point d’inflexion demande un changement de signe de {fpp}, pas seulement un zéro.',
    'calc.curve.inflection.hint.count':
      'Combien de zéros avec changement de signe {fpp} a-t-elle ?',
    'calc.curve.inflection.hint.zero': 'Dérive deux fois et résous {eq}.',
    'calc.curve.inflection.hint.twice':
      'Pour une fonction du troisième degré, la dérivée seconde est linéaire. Tu calcules la valeur y d’un point avec f.',
    'calc.curve.inflection.hint.slope':
      'La pente de la tangente est {fp} en l’abscisse du point d’inflexion.',
    'calc.curve.inflection.hint.saddle': 'Pour un point selle, on a en plus {fp} égal à 0.',
    'calc.curve.inflection.feedback.f-prime-zero':
      'C’est un point stationnaire : la tangente y est horizontale. Au point d’inflexion, c’est la courbure qui change. Résous {eq}.',
    'calc.curve.inflection.feedback.y-from-f-double-prime':
      'La dérivée seconde y vaut 0, mais la hauteur du point est une valeur de f : {y}.',
    'calc.curve.inflection.feedback.zero-enough':
      'Un zéro de {fpp} ne suffit pas. Ici, la dérivée seconde ne change pas de signe, le graphe reste courbé de la même façon. Ce n’est pas un point d’inflexion.',
    'calc.curve.inflection.lesson.left-right':
      'Si tu suis le graphe de gauche à droite, tu tournes d’abord à droite : une courbe concave (virage à droite). Après le point d’inflexion W, tu tournes à gauche : une courbe convexe (virage à gauche).',
    'calc.curve.inflection.lesson.change':
      'Dans une courbe convexe, la dérivée seconde est positive ; dans une courbe concave, elle est négative. Au point d’inflexion, elle change de signe. Donc : poser la dérivée seconde égale à 0 et vérifier le changement de signe.',
    'calc.curve.inflection.lesson.x4':
      'Attention : si la dérivée seconde vaut 0 sans changer de signe, il n’y a pas de point d’inflexion. Un exemple est x⁴.',

    'calc.optimize.unit.pieces': 'pièces',
    'calc.optimize.tex.or': 'ou',
    'calc.optimize.prompt.given.box':
      'Avec un carton carré de {a} cm de côté, on plie une boîte ouverte. Son volume en cm³ est {f} pour 0 < x < {half}, et on a {fp}. {ask, select, x {Pour quel x le volume est-il le plus grand ?} other {Quel est le plus grand volume ?}}',
    'calc.optimize.prompt.given.fence':
      'Un enclos contre un mur a l’aire {f} en m², pour 0 < x < {half}. On a {fp}. {ask, select, x {Pour quel x l’aire est-elle la plus grande ?} other {Quelle est la plus grande aire ?}}',
    'calc.optimize.prompt.given.profit':
      'Si une entreprise fabrique x pièces, son bénéfice est {f} en francs. On a {fp}. {ask, select, x {Pour quel nombre de pièces le bénéfice est-il le plus grand ?} other {Quel est le plus grand bénéfice ?}}',
    'calc.optimize.prompt.fence':
      'Avec {L} m de clôture, on délimite un enclos rectangulaire contre un long mur. Le mur forme un côté, la clôture les trois autres. {ask, select, x {Quelle doit être la longueur des deux côtés perpendiculaires au mur pour que l’aire soit la plus grande ?} y {Quelle est la longueur du côté le long du mur quand l’aire est la plus grande ?} other {Quelle est la plus grande aire possible ?}}',
    'calc.optimize.prompt.rect':
      'Une plate-bande rectangulaire doit avoir un périmètre de {P} m. {ask, select, side {Quelle doit être la longueur d’un côté pour que l’aire soit la plus grande ?} other {Quelle est la plus grande aire possible ?}}',
    'calc.optimize.prompt.box':
      'Avec un carton carré de {a} cm de côté, on veut faire une boîte ouverte. Pour cela, tu découpes à chaque coin un carré de côté x et tu replies les bords. {ask, select, x {Quelle doit être la valeur de x pour que le volume soit le plus grand ?} base {Quelle est la longueur du côté de la base de la boîte de plus grand volume ?} other {Quel est le plus grand volume possible ?}}',
    'calc.optimize.prompt.can':
      'Une boîte de conserve fermée en forme de cylindre doit contenir {V} cm³. Il faut utiliser le moins de tôle possible. {ask, select, r {Quel est alors le rayon ?} h {Quelle est alors la hauteur de la boîte ?} other {Quelle est alors la surface ?}}',
    'calc.optimize.details.can':
      'Tu peux utiliser la calculatrice. {ask, select, area {Arrondis à une décimale.} other {Arrondis à deux décimales.}}',
    'calc.optimize.prompt.profit':
      'Une entreprise peut vendre x pièces d’un produit au prix de {p} francs la pièce. Les coûts sont de {K} francs. {ask, select, x {Pour quel nombre de pièces le bénéfice est-il le plus grand ?} price {Quel prix par pièce correspond au plus grand bénéfice ?} other {Quel est le plus grand bénéfice ?}}',
    'calc.optimize.step.given-zero': 'Au maximum, la tangente est horizontale : {fp}.',
    'calc.optimize.step.box-roots': 'Les solutions :',
    'calc.optimize.step.linear-root': 'Résolu en x :',
    'calc.optimize.step.given-max':
      '{ctx, select, box {Aux bords, le volume vaut 0, entre les deux il est positif. La solution à l’intérieur est donc le maximum.} other {La dérivée seconde est négative : c’est un maximum.}}',
    'calc.optimize.step.value': 'La plus grande valeur :',
    'calc.optimize.result.given.box': '{ask, select, x {x = {x} cm} other {V = {v} cm³}}',
    'calc.optimize.result.given.fence': '{ask, select, x {x = {x} m} other {A = {v} m²}}',
    'calc.optimize.result.given.profit': '{ask, select, x {{x} pièces} other {{v} fr.}}',
    'calc.optimize.step.fence-target':
      'On cherche la plus grande aire A = x · y. Ici, x est le côté perpendiculaire au mur et y le côté le long du mur.',
    'calc.optimize.step.fence-condition':
      'Condition secondaire : la clôture de {L} m forme deux fois le côté x et une fois le côté y.',
    'calc.optimize.step.function':
      'En remplaçant, on obtient une fonction d’une seule variable, avec son domaine de définition :',
    'calc.optimize.step.derive': 'Dériver, poser égal à 0 et vérifier :',
    'calc.optimize.step.other': 'L’autre côté et l’aire :',
    'calc.optimize.result.fence': '{ask, select, x {x = {x} m} y {y = {y} m} other {A = {A} m²}}',
    'calc.optimize.step.rect-target':
      'On cherche la plus grande aire A = x · y d’un rectangle de côtés x et y.',
    'calc.optimize.step.rect-condition': 'Condition secondaire : le périmètre est {P} m.',
    'calc.optimize.step.square':
      'L’autre côté vaut aussi {s} m : le meilleur rectangle est un carré.',
    'calc.optimize.result.rect': '{ask, select, side {{s} m} other {A = {A} m²}}',
    'calc.optimize.step.box-sides':
      'La base est un carré de côté {a} − 2x, car à chaque bord, deux coins sont retirés. La hauteur est x.',
    'calc.optimize.result.box': '{ask, select, x {x = {x} cm} base {{b} cm} other {V = {V} cm³}}',
    'calc.optimize.step.can-target':
      'On cherche la plus petite surface A : deux disques et la surface latérale. Du volume fixé, on tire h :',
    'calc.optimize.step.can-r': 'Le rayon, avec la calculatrice :',
    'calc.optimize.step.can-h': 'Hauteur et surface :',
    'calc.optimize.result.can': '{ask, select, r {r ≈ {r} cm} h {h ≈ {h} cm} other {A ≈ {A} cm²}}',
    'calc.optimize.step.revenue': 'La recette est le nombre de pièces fois le prix :',
    'calc.optimize.step.profit-function': 'Le bénéfice est la recette moins les coûts :',
    'calc.optimize.step.profit-values': 'Prix et bénéfice pour ce nombre de pièces :',
    'calc.optimize.result.profit':
      '{ask, select, x {{x} pièces} price {{p} fr. la pièce} other {{G} fr.}}',
    'calc.optimize.hint.zero': 'Pose la dérivée égale à 0 et résous en x.',
    'calc.optimize.hint.question':
      '{ask, select, x {On demande l’abscisse x.} other {On demande la plus grande valeur : remplace x dans la fonction.}}',
    'calc.optimize.hint.fence':
      'La clôture ne forme que trois côtés : 2x + y est la longueur de la clôture.',
    'calc.optimize.hint.rect': 'Le périmètre est 2x + 2y. Exprime y en fonction de x.',
    'calc.optimize.hint.box':
      'Le côté de la base est le côté du carton moins deux fois x, la hauteur est x. Le volume est l’aire de la base fois la hauteur.',
    'calc.optimize.hint.can': 'Surface : deux disques et la surface latérale, A = 2πr² + 2πrh.',
    'calc.optimize.hint.can-h':
      'Exprime h en fonction de r avec le volume V = πr²h. Puis dérive par rapport à r.',
    'calc.optimize.hint.profit':
      'Bénéfice = recette − coûts, et recette = nombre de pièces · prix.',
    'calc.optimize.hint.recipe':
      'Écris la grandeur à optimiser, ramène-la à une variable avec la condition secondaire, dérive et pose égal à 0.',
    'calc.optimize.feedback.second-variable':
      'Relis la question : on demande une autre grandeur. Remplace ton x et calcule-la.',
    'calc.optimize.feedback.constraint-slip':
      'Le côté de la base est {a} − 2x, pas {a} − x : à chaque bord, tu découpes un carré aux deux extrémités.',
    'calc.optimize.feedback.perimeter-sides':
      '{kind, select, fence {La clôture forme trois côtés : deux fois x et une fois y, donc 2x + y est la longueur de la clôture.} other {Le périmètre a quatre côtés : 2x + 2y. La moitié vaut x + y.}}',
    'calc.optimize.feedback.surface-missing-lid':
      'Une boîte fermée a deux disques, le fond et le couvercle, plus la surface latérale : A = 2πr² + 2πrh.',
    'calc.optimize.lesson.recipe':
      'Voici comment faire : écris ce qui doit devenir grand ou petit (grandeur à optimiser). Avec la condition secondaire, tu en fais une fonction d’une variable. Indique le domaine de définition. Ensuite, c’est une étude de fonction : où est le maximum local ou le minimum local ?',
    'calc.optimize.lesson.question':
      'À la fin : réponds à la question. Souvent, on ne demande pas x, mais le volume, l’aire ou l’autre côté. Vérifie aussi les bords du domaine de définition.',

    'calc.curves.summary.h-monotony': 'Croissance et décroissance',
    'calc.curves.summary.monotony':
      'Si la dérivée est positive, f croît. Si elle est négative, f décroît. Là où elle vaut 0, la tangente est horizontale : un point stationnaire.',
    'calc.curves.summary.tex.flat': 'horizontale',
    'calc.curves.summary.picture':
      'f(x) = x³ − 6x² + 9x + 1 avec maximum local H, point d’inflexion W et minimum local T.',
    'calc.curves.summary.h-extrema': 'Maximums et minimums locaux',
    'calc.curves.summary.extrema':
      'Les candidats sont les solutions de f′(x) = 0. Si la dérivée seconde y est négative, c’est un maximum local (courbe concave) ; si elle est positive, un minimum local (courbe convexe). La valeur y vient de f.',
    'calc.curves.summary.sign-change':
      'Si la dérivée seconde vaut 0, c’est le changement de signe de f′ qui décide : de plus à moins un maximum local, de moins à plus un minimum local, sans changement un point selle.',
    'calc.curves.summary.global':
      'Un maximum local n’est le plus haut point que localement. Sur un intervalle, compare aussi les valeurs aux bords.',
    'calc.curves.summary.h-inflection': 'Points d’inflexion',
    'calc.curves.summary.inflection':
      'Au point d’inflexion, le graphe passe d’une courbe convexe à une courbe concave, ou l’inverse. La dérivée seconde y vaut 0 et change de signe. Si f′ = 0 aussi, c’est un point selle.',
    'calc.curves.summary.tex.and-change': 'avec changement de signe',
    'calc.curves.summary.h-optimize': 'Problèmes d’optimisation',
    'calc.curves.summary.recipe':
      'Écrire la grandeur à optimiser, la ramener à une variable avec la condition secondaire, indiquer le domaine de définition, dériver et poser égal à 0, vérifier maximum ou minimum (aussi les bords), puis répondre à la question.',
    'calc.curves.summary.word.stationary': 'point stationnaire',
    'calc.curves.summary.word.stationary.meaning':
      'Un point où f′(x) = 0 : la tangente est horizontale.',
    'calc.curves.summary.word.extremum': 'extremum',
    'calc.curves.summary.word.extremum.meaning':
      'Un maximum local ou un minimum local : plus haut ou plus bas que les points voisins.',
    'calc.curves.summary.word.inflection': 'point d’inflexion',
    'calc.curves.summary.word.inflection.meaning':
      'Ici, le graphe passe de courbe convexe à courbe concave, ou l’inverse.',
    'calc.curves.summary.word.saddle': 'point selle (point d’inflexion à tangente horizontale)',
    'calc.curves.summary.word.saddle.meaning': 'Un point d’inflexion à tangente horizontale.',
    'calc.curves.summary.word.curve': 'courbe convexe, courbe concave',
    'calc.curves.summary.word.curve.meaning':
      'Le graphe se courbe vers la gauche (f″ > 0, convexe) ou vers la droite (f″ < 0, concave).',
    'calc.curves.summary.word.constraint': 'fonction objectif, condition secondaire',
    'calc.curves.summary.word.constraint.meaning':
      'La grandeur qui doit devenir la plus grande ou la plus petite, et la condition qui s’applique.',

    'calc.curves.use.box.who': 'Bricolage et emballage',
    'calc.curves.use.box.said':
      'Avec un carton de 24 cm sur 24 cm, on fait une boîte ouverte : on découpe un carré à chaque coin et on replie les bords. Si tu découpes 4 cm, c’est là qu’il rentre le plus : 1024 cm³.',
    'calc.curves.use.box.cut': 'Carré découpé en cm',
    'calc.curves.use.box.volume': 'Volume',
    'calc.curves.use.garden.who': 'Au jardin',
    'calc.curves.use.garden.said':
      'Pour des poules, on délimite un parcours contre le mur d’une grange avec 40 m de clôture. Il est le plus grand avec 10 m perpendiculairement au mur et 20 m le long du mur : 200 m².',
    'calc.curves.use.garden.side': 'Côté perpendiculaire au mur en m',
    'calc.curves.use.garden.area': 'Aire',
    'calc.curves.use.can.who': 'Un polymécanicien CFC',
    'calc.curves.use.can.said':
      'Une boîte ou un réservoir doit contenir un volume fixé en utilisant le moins de tôle possible. Pour un cylindre fermé, c’est le cas quand la hauteur est égale au diamètre, pour 1 litre avec un rayon d’environ 5,4 cm.',
    'calc.curves.use.price.who': 'Une employée de commerce CFC dans le commerce de détail',
    'calc.curves.use.price.said':
      'Plus un produit est cher, moins on en vend. Avec le prix, les ventes et les coûts, on obtient une fonction de bénéfice. Là où sa dérivée vaut 0 se trouve le prix au plus grand bénéfice.',
    'calc.curves.use.later.who': 'Plus tard en technique, économie et sciences naturelles',
    'calc.curves.use.later.said':
      'Des coûts aussi petits que possible, un rendement aussi grand que possible, une énergie minimale : beaucoup de questions aux études sont des problèmes d’optimisation. La démarche est toujours la même : dériver, poser égal à 0, vérifier.',
  },
  'it-CH': {
    'calc.curves.sp.fn':
      '{order, select, d1 {{name} primo di {at}} d2 {{name} secondo di {at}} other {{name} di {at}}}',

    'calc.curve.monotony.prompt.sign':
      'Sono dati {f} e {fp}. Il grafico di f sale o scende in {at}?',
    'calc.curve.monotony.option.sign':
      '{s, select, up {Sale.} down {Scende.} other {La tangente è orizzontale.}}',
    'calc.curve.monotony.prompt.stationary':
      'È data {f}. {which, select, only {Determina il punto stazionario di f.} smaller {f ha due punti stazionari. Indica il minore.} other {f ha due punti stazionari. Indica il maggiore.}}',
    'calc.curve.monotony.prompt.interval':
      'È data {f}. Dove {ask, select, down {scende} other {sale}} il grafico di f?',
    'calc.curve.monotony.option.interval':
      '{kind, select, between {per {lo} < x < {hi}} outside {per x < {lo} e per x > {hi}} below {per x < {lo}} other {per x > {lo}}}',
    'calc.curve.monotony.option.interval.spoken':
      '{kind, select, between {per x tra {lo} e {hi}} outside {per x minore di {lo} e per x maggiore di {hi}} below {per x minore di {lo}} other {per x maggiore di {lo}}}',
    'calc.curve.monotony.prompt.length':
      'È data {f}. Il grafico {dir, select, down {scende} other {sale}} solo tra due valori di x. {ask, select, length {Quanto è lungo questo intervallo?} other {Per quale x questo intervallo finisce a destra?}}',
    'calc.curve.monotony.prompt.param':
      'È data {f} con un numero k. Per quali k la funzione f è {dir, select, up {sempre crescente} other {sempre decrescente}}? Indica il {dir, select, up {più piccolo} other {più grande}} numero k di questo tipo.',
    'calc.curve.monotony.step.insert': 'Sostituisci {at} nella derivata:',
    'calc.curve.monotony.step.sign':
      '{s, select, up {{val} è positivo: lì il grafico sale.} down {{val} è negativo: lì il grafico scende.} other {{val}: lì la tangente è orizzontale, è un punto stazionario.}}',
    'calc.curve.monotony.step.derive': 'La derivata:',
    'calc.curve.monotony.step.solve': 'Poni {eq} e risolvi:',
    'calc.curve.monotony.step.roots2': 'I punti stazionari sono {p} e {q}.',
    'calc.curve.monotony.step.roots1': 'Il punto stazionario è {p}.',
    'calc.curve.monotony.step.test':
      'Tra i punti stazionari la derivata non cambia segno. Prova con un valore in ogni zona:',
    'calc.curve.monotony.step.conclude':
      'Dove la derivata è negativa, f scende; dove è positiva, f sale. Quindi f {ask, select, down {scende} other {sale}} {where}.',
    'calc.curve.monotony.step.between':
      'Tra {p} e {q} f {dir, select, down {scende} other {sale}}; a sinistra e a destra f {dir, select, down {sale} other {scende}}.',
    'calc.curve.monotony.step.length': 'La lunghezza dell’intervallo:',
    'calc.curve.monotony.step.param-idea':
      '{dir, select, up {f sale ovunque se {fp} non è mai negativa.} other {f scende ovunque se {fp} non è mai positiva.}} La parabola della derivata può quindi al massimo toccare l’asse x.',
    'calc.curve.monotony.step.param-disc':
      'Allora l’equazione di secondo grado ha al massimo una soluzione: il discriminante non è positivo.',
    'calc.curve.monotony.step.param-solve': 'Risolto rispetto a k:',
    'calc.curve.monotony.hint.sign':
      'Se il grafico sale lo dice il segno di {fp}, non quello di {f}.',
    'calc.curve.monotony.hint.insert':
      'Sostituisci {at} in {fp}. Positivo significa crescente, negativo decrescente.',
    'calc.curve.monotony.hint.flat': 'In un punto stazionario la tangente è orizzontale: {eq}.',
    'calc.curve.monotony.hint.derive':
      'Derivi f e risolvi l’equazione. Per un’equazione di secondo grado aiutano il raccoglimento o la formula risolutiva.',
    'calc.curve.monotony.hint.stationary-first': 'Determina prima i punti stazionari con {eq}.',
    'calc.curve.monotony.hint.test':
      'Tra due punti stazionari {fp} non cambia segno. Prova con un valore in ogni zona.',
    'calc.curve.monotony.hint.param':
      '{fp} è una parabola. {dir, select, up {Quando non è mai negativa?} other {Quando non è mai positiva?}}',
    'calc.curve.monotony.hint.disc':
      'Una parabola che al massimo tocca l’asse x ha un discriminante minore o uguale a 0.',
    'calc.curve.monotony.feedback.f-sign':
      'Hai guardato il segno di f. f negativa significa solo che il grafico sta sotto l’asse x. Se sale o scende lo dice {fp}.',
    'calc.curve.monotony.feedback.sign-flipped':
      'Salita e discesa sono scambiate. Prova con un valore: {val}.',
    'calc.curve.monotony.feedback.zeros-of-f':
      'Questo è uno zero di f. I punti stazionari sono le soluzioni di {eq}: lì la tangente è orizzontale.',
    'calc.curve.monotony.lesson.walk':
      'Percorri il grafico da sinistra a destra. Se sale, la derivata è positiva: f sale. Se scende, è negativa: f scende.',
    'calc.curve.monotony.lesson.stationary':
      'Dove la derivata è 0, la tangente è orizzontale per un momento. È un punto stazionario. Solo lì il grafico può passare dalla salita alla discesa.',
    'calc.curve.monotony.lesson.chart':
      'Ecco come procedere: determinare la derivata, porla uguale a 0, poi provare un valore tra le soluzioni. Il segno vale per tutta la zona.',

    'calc.curve.extrema.point':
      '{kind, select, max {massimo relativo H({x} | {y})} other {minimo relativo T({x} | {y})}}',
    'calc.curve.extrema.point-plain': '({x} | {y})',
    'calc.curve.extrema.tex.or': 'oppure',
    'calc.curve.extrema.prompt.classify':
      'Sono date {f}, {fp} e {fpp}. In {at} la tangente è orizzontale. Di che cosa si tratta?',
    'calc.curve.extrema.option.verdict':
      '{v, select, max {Un massimo relativo} min {Un minimo relativo} other {Non si può decidere con la derivata seconda}}',
    'calc.curve.extrema.prompt.x':
      'È data {f}. {ask, select, any {f ha esattamente un estremo. Dove si trova?} max {In quale x il grafico ha un massimo relativo?} other {In quale x il grafico ha un minimo relativo?}}',
    'calc.curve.extrema.prompt.point':
      'È data {f}. Determina il {ask, select, max {massimo relativo} other {minimo relativo}} del grafico.',
    'calc.curve.extrema.prompt.flat':
      'È data {f}. In {at} la tangente è orizzontale. Di che cosa si tratta?',
    'calc.curve.extrema.option.flat':
      '{v, select, max {Un massimo relativo} min {Un minimo relativo} other {Nessun estremo, un flesso a tangente orizzontale}}',
    'calc.curve.extrema.prompt.global':
      'È data {f}, ma solo per {lo} ≤ x ≤ {hi}. Dove f assume {ask, select, max {il valore massimo} other {il valore minimo}}? Indica il punto.',
    'calc.curve.extrema.prompt.global.spoken':
      'È data {f}, ma solo per x da {lo} a {hi}. Dove f assume {ask, select, max {il valore massimo} other {il valore minimo}}? Indica il punto.',
    'calc.curve.extrema.prompt.param':
      'La funzione {f} ha un {kind, select, max {massimo relativo} other {minimo relativo}} in {at}. Determina k.',
    'calc.curve.extrema.step.derive': 'La derivata:',
    'calc.curve.extrema.step.solve': 'Poni {eq} e risolvi:',
    'calc.curve.extrema.step.f2': 'Sostituisci {at} nella derivata seconda:',
    'calc.curve.extrema.step.verdict':
      '{v, select, max {{val} è negativo: concavità verso il basso (curva concava), quindi un massimo relativo.} min {{val} è positivo: concavità verso l’alto (curva convessa), quindi un minimo relativo.} other {{val}: il test con la derivata seconda non dice nulla. Allora decide se la derivata prima cambia segno.}}',
    'calc.curve.extrema.step.y': 'Il valore y lo dà f, non la derivata:',
    'calc.curve.extrema.step.both-zero':
      'Vale {fp} e {fpp}: il test con la derivata seconda non dice nulla.',
    'calc.curve.extrema.step.sides': 'Guarda il segno della derivata a sinistra e a destra:',
    'calc.curve.extrema.step.change':
      '{v, select, max {La derivata passa da più a meno: un massimo relativo.} min {La derivata passa da meno a più: un minimo relativo.} other {La derivata non cambia segno: nessun estremo, ma un flesso a tangente orizzontale.}}',
    'calc.curve.extrema.step.candidates':
      'Il valore massimo e il valore minimo si trovano in un punto stazionario o agli estremi dell’intervallo. Confronta i valori in {lo}, nei punti stazionari e in {hi}.',
    'calc.curve.extrema.step.values': 'I valori della funzione:',
    'calc.curve.extrema.step.best':
      '{edge, select, edge {Il valore {ask, select, max {massimo} other {minimo}} si trova a un estremo dell’intervallo.} other {Il valore {ask, select, max {massimo} other {minimo}} si trova in un punto stazionario.}}',
    'calc.curve.extrema.step.param-insert': 'Nell’estremo {at} la derivata è 0:',
    'calc.curve.extrema.step.param-check':
      'Controllo con la derivata seconda: {v, select, min {positiva, quindi un minimo relativo.} other {negativa, quindi un massimo relativo.}}',
    'calc.curve.extrema.step.param-quad':
      '{v, select, min {La parabola è aperta verso l’alto, quindi è un minimo relativo.} other {La parabola è aperta verso il basso, quindi è un massimo relativo.}}',
    'calc.curve.extrema.hint.f2': 'Sostituisci {at} in {fpp}.',
    'calc.curve.extrema.hint.bend':
      'Negativo significa curva concava, come un cappello: massimo relativo. Positivo significa curva convessa, come una ciotola: minimo relativo.',
    'calc.curve.extrema.hint.solve': 'Derivi e risolvi {eq}.',
    'calc.curve.extrema.hint.decide':
      'Decidi con {fpp} o con il cambio di segno quale punto è il massimo relativo e quale il minimo relativo.',
    'calc.curve.extrema.hint.flat': 'Controlla prima {fpp} in questo punto. Se è 0, non aiuta.',
    'calc.curve.extrema.hint.sides':
      'Sostituisci in {fp} un valore a sinistra e uno a destra del punto. Il segno cambia?',
    'calc.curve.extrema.hint.global': 'In un intervallo contano anche gli estremi.',
    'calc.curve.extrema.hint.compare':
      'Calcola f nei punti stazionari e ai due estremi. Confronta i valori.',
    'calc.curve.extrema.hint.param': 'Nell’estremo vale {eq}. Sostituisci {at}.',
    'calc.curve.extrema.hint.param-solve': 'Resta un’equazione in k. Risolvila.',
    'calc.curve.extrema.feedback.max-min-swapped':
      'Massimo relativo e minimo relativo sono scambiati. Se la derivata seconda è negativa, il grafico è una curva concava: massimo relativo. Se è positiva, è una curva convessa: minimo relativo.',
    'calc.curve.extrema.feedback.y-from-f-prime':
      'La coordinata y è l’altezza del grafico, quindi un valore di f: {y}. La derivata lì è sempre 0.',
    'calc.curve.extrema.feedback.coordinates-swapped':
      'Le coordinate sono scambiate. Un punto si scrive (x | y): prima l’ascissa, poi il valore della funzione.',
    'calc.curve.extrema.feedback.stationary-is-extremum':
      'Una tangente orizzontale da sola non basta. Qui {fp} non cambia segno: il grafico continua nella stessa direzione. È un flesso a tangente orizzontale.',
    'calc.curve.extrema.feedback.local-is-global':
      'Questo è solo un estremo relativo. Confronta anche i valori agli estremi {lo} e {hi}.',
    'calc.curve.extrema.lesson.candidates':
      'In un massimo relativo o in un minimo relativo la tangente è orizzontale: la derivata è 0. Ma le soluzioni di f′(x) = 0 sono solo candidati.',
    'calc.curve.extrema.lesson.bend':
      'La derivata seconda mostra come si piega il grafico. Se è negativa, è una curva concava come un cappello: massimo relativo. Se è positiva, è una curva convessa come una ciotola: minimo relativo.',
    'calc.curve.extrema.lesson.y':
      'Per il punto ti serve ancora l’altezza: sostituisci l’ascissa in f, non nella derivata.',
    'calc.curve.extrema.lesson.top':
      'Prima di una cima si sale, dopo si scende. La derivata passa quindi da più a meno: un massimo relativo. Da meno a più: un minimo relativo.',
    'calc.curve.extrema.lesson.change':
      'Questo test aiuta anche quando la derivata seconda è 0. Se la derivata non cambia segno, non è un estremo, ma un flesso a tangente orizzontale.',
    'calc.curve.extrema.lesson.local':
      'Massimo relativo significa: più alto dei punti vicini. In un intervallo un punto dell’estremo può essere ancora più alto. Confronta quindi anche gli estremi.',

    'calc.curve.inflection.point': 'W({x} | {y})',
    'calc.curve.inflection.prompt.count':
      'Sono date {f} e {fpp}. Quanti punti di flesso ha il grafico di f?',
    'calc.curve.inflection.option.count': '{n, plural, =0 {Nessuno} =1 {Uno} other {Due}}',
    'calc.curve.inflection.prompt.x': 'È data {f}. In quale x il grafico ha un punto di flesso?',
    'calc.curve.inflection.prompt.point':
      'È data {f}. {many, select, two {Il grafico ha due punti di flesso. Determina quello con ascissa positiva.} other {Determina il punto di flesso W del grafico.}}',
    'calc.curve.inflection.prompt.slope':
      'È data {f}. Quale pendenza m ha la tangente nel punto di flesso?',
    'calc.curve.inflection.prompt.saddle': 'È data {f}. Vale {fpp}. Di che cosa si tratta in {at}?',
    'calc.curve.inflection.option.saddle':
      '{v, select, saddle {Un flesso a tangente orizzontale} plain {Un flesso a tangente obliqua} other {Nessun punto di flesso}}',
    'calc.curve.inflection.step.derive': 'La derivata prima:',
    'calc.curve.inflection.step.derive2': 'La derivata seconda:',
    'calc.curve.inflection.step.zeros2': '{eq} ha le soluzioni {p} e {q}.',
    'calc.curve.inflection.step.zeros1': '{eq} ha la soluzione {p}.',
    'calc.curve.inflection.step.change': 'Controlla se la derivata seconda lì cambia segno:',
    'calc.curve.inflection.step.count':
      '{kind, select, const {{fpp} è un numero e mai 0: il grafico ha ovunque la stessa curvatura.} line {{fpp} è lineare: ha esattamente uno zero e lì cambia segno.} two {{fpp} ha due zeri, e in entrambi il segno cambia.} touch {{fpp} è 0 solo in un punto, ma lì non cambia segno.} other {{fpp} non è mai 0.}}',
    'calc.curve.inflection.step.count-result':
      '{n, plural, =0 {Il grafico non ha nessun punto di flesso.} =1 {Il grafico ha un punto di flesso.} other {Il grafico ha due punti di flesso.}}',
    'calc.curve.inflection.step.y': 'Il valore y lo dà f:',
    'calc.curve.inflection.step.slope':
      'La pendenza della tangente è il valore della derivata prima in {at}:',
    'calc.curve.inflection.step.f1-at': 'La derivata prima in questo punto:',
    'calc.curve.inflection.step.saddle':
      '{v, select, saddle {La derivata seconda cambia segno e la tangente è orizzontale: un flesso a tangente orizzontale.} plain {La derivata seconda cambia segno, la tangente non è orizzontale: un flesso a tangente obliqua.} other {La derivata seconda non cambia segno: nessun punto di flesso.}}',
    'calc.curve.inflection.hint.change':
      'Un punto di flesso richiede un cambio di segno di {fpp}, non solo uno zero.',
    'calc.curve.inflection.hint.count': 'Quanti zeri con cambio di segno ha {fpp}?',
    'calc.curve.inflection.hint.zero': 'Deriva due volte e risolvi {eq}.',
    'calc.curve.inflection.hint.twice':
      'In una funzione di terzo grado la derivata seconda è lineare. Il valore y di un punto lo calcoli con f.',
    'calc.curve.inflection.hint.slope':
      'La pendenza della tangente è {fp} nell’ascissa del flesso.',
    'calc.curve.inflection.hint.saddle':
      'In un flesso a tangente orizzontale vale inoltre {fp} uguale a 0.',
    'calc.curve.inflection.feedback.f-prime-zero':
      'Questo è un punto stazionario: lì la tangente è orizzontale. Nel punto di flesso cambia la curvatura. Risolvi {eq}.',
    'calc.curve.inflection.feedback.y-from-f-double-prime':
      'La derivata seconda lì è 0, ma l’altezza del punto è un valore di f: {y}.',
    'calc.curve.inflection.feedback.zero-enough':
      'Uno zero di {fpp} da solo non basta. Qui la derivata seconda non cambia segno, il grafico mantiene la stessa curvatura. Non è un punto di flesso.',
    'calc.curve.inflection.lesson.left-right':
      'Se percorri il grafico da sinistra a destra, prima giri a destra: una curva concava (concavità verso il basso). Dopo il punto di flesso W giri a sinistra: una curva convessa (concavità verso l’alto).',
    'calc.curve.inflection.lesson.change':
      'In una curva convessa la derivata seconda è positiva, in una curva concava è negativa. Nel punto di flesso cambia segno. Quindi: porre la derivata seconda uguale a 0 e controllare il cambio di segno.',
    'calc.curve.inflection.lesson.x4':
      'Attenzione: se la derivata seconda è 0 ma non cambia segno, non c’è nessun punto di flesso. Un esempio è x⁴.',

    'calc.optimize.unit.pieces': 'pezzi',
    'calc.optimize.tex.or': 'oppure',
    'calc.optimize.prompt.given.box':
      'Da un cartone quadrato di {a} cm di lato si piega una scatola aperta. Il suo volume in cm³ è {f} per 0 < x < {half}, e vale {fp}. {ask, select, x {Per quale x il volume è massimo?} other {Qual è il volume massimo?}}',
    'calc.optimize.prompt.given.fence':
      'Un recinto contro un muro ha l’area {f} in m², per 0 < x < {half}. Vale {fp}. {ask, select, x {Per quale x l’area è massima?} other {Qual è l’area massima?}}',
    'calc.optimize.prompt.given.profit':
      'Se un’azienda produce x pezzi, ottiene l’utile {f} in franchi. Vale {fp}. {ask, select, x {Con quale numero di pezzi l’utile è massimo?} other {Qual è l’utile massimo?}}',
    'calc.optimize.prompt.fence':
      'Con {L} m di rete si delimita un recinto rettangolare contro un lungo muro. Il muro forma un lato, la rete gli altri tre. {ask, select, x {Quanto devono essere lunghi i due lati perpendicolari al muro perché l’area sia massima?} y {Quanto è lungo il lato lungo il muro quando l’area è massima?} other {Qual è l’area massima possibile?}}',
    'calc.optimize.prompt.rect':
      'Un’aiuola rettangolare deve avere un perimetro di {P} m. {ask, select, side {Quanto deve essere lungo un lato perché l’area sia massima?} other {Qual è l’area massima possibile?}}',
    'calc.optimize.prompt.box':
      'Da un cartone quadrato di {a} cm di lato deve nascere una scatola aperta. Per farlo ritagli a ogni angolo un quadrato di lato x e pieghi i bordi verso l’alto. {ask, select, x {Quanto deve essere x perché il volume sia massimo?} base {Quanto è lungo il lato della base della scatola con il volume massimo?} other {Qual è il volume massimo possibile?}}',
    'calc.optimize.prompt.can':
      'Una scatola di latta chiusa a forma di cilindro deve contenere {V} cm³. Deve servire il meno lamiera possibile. {ask, select, r {Quanto è allora il raggio?} h {Quanto è allora alta la scatola?} other {Quanto è allora la superficie?}}',
    'calc.optimize.details.can':
      'Puoi usare la calcolatrice. {ask, select, area {Arrotonda a una cifra decimale.} other {Arrotonda a due cifre decimali.}}',
    'calc.optimize.prompt.profit':
      'Un’azienda può vendere x pezzi di un prodotto al prezzo di {p} franchi al pezzo. I costi sono {K} franchi. {ask, select, x {Con quale numero di pezzi l’utile è massimo?} price {Quale prezzo al pezzo corrisponde all’utile massimo?} other {Qual è l’utile massimo?}}',
    'calc.optimize.step.given-zero': 'Nel massimo la tangente è orizzontale: {fp}.',
    'calc.optimize.step.box-roots': 'Le soluzioni:',
    'calc.optimize.step.linear-root': 'Risolto rispetto a x:',
    'calc.optimize.step.given-max':
      '{ctx, select, box {Agli estremi il volume è 0, in mezzo è positivo. Quindi la soluzione all’interno è il massimo.} other {La derivata seconda è negativa: è un massimo.}}',
    'calc.optimize.step.value': 'Il valore massimo:',
    'calc.optimize.result.given.box': '{ask, select, x {x = {x} cm} other {V = {v} cm³}}',
    'calc.optimize.result.given.fence': '{ask, select, x {x = {x} m} other {A = {v} m²}}',
    'calc.optimize.result.given.profit': '{ask, select, x {{x} pezzi} other {{v} fr.}}',
    'calc.optimize.step.fence-target':
      'Si cerca l’area massima A = x · y. Qui x è il lato perpendicolare al muro e y il lato lungo il muro.',
    'calc.optimize.step.fence-condition':
      'Condizione secondaria: la rete di {L} m forma due volte il lato x e una volta il lato y.',
    'calc.optimize.step.function':
      'Sostituendo si ottiene una funzione con una sola variabile, con il suo dominio:',
    'calc.optimize.step.derive': 'Derivare, porre uguale a 0 e controllare:',
    'calc.optimize.step.other': 'L’altro lato e l’area:',
    'calc.optimize.result.fence': '{ask, select, x {x = {x} m} y {y = {y} m} other {A = {A} m²}}',
    'calc.optimize.step.rect-target':
      'Si cerca l’area massima A = x · y di un rettangolo di lati x e y.',
    'calc.optimize.step.rect-condition': 'Condizione secondaria: il perimetro è {P} m.',
    'calc.optimize.step.square':
      'Anche l’altro lato è {s} m: il rettangolo migliore è un quadrato.',
    'calc.optimize.result.rect': '{ask, select, side {{s} m} other {A = {A} m²}}',
    'calc.optimize.step.box-sides':
      'La base è un quadrato di lato {a} − 2x, perché a ogni bordo si perdono due angoli. L’altezza è x.',
    'calc.optimize.result.box': '{ask, select, x {x = {x} cm} base {{b} cm} other {V = {V} cm³}}',
    'calc.optimize.step.can-target':
      'Si cerca la superficie minima A: due cerchi e la superficie laterale. Dal volume fissato segue h:',
    'calc.optimize.step.can-r': 'Il raggio, con la calcolatrice:',
    'calc.optimize.step.can-h': 'Altezza e superficie:',
    'calc.optimize.result.can': '{ask, select, r {r ≈ {r} cm} h {h ≈ {h} cm} other {A ≈ {A} cm²}}',
    'calc.optimize.step.revenue': 'Il ricavo è il numero di pezzi per il prezzo:',
    'calc.optimize.step.profit-function': 'L’utile è il ricavo meno i costi:',
    'calc.optimize.step.profit-values': 'Prezzo e utile con questo numero di pezzi:',
    'calc.optimize.result.profit':
      '{ask, select, x {{x} pezzi} price {{p} fr. al pezzo} other {{G} fr.}}',
    'calc.optimize.hint.zero': 'Poni la derivata uguale a 0 e risolvi rispetto a x.',
    'calc.optimize.hint.question':
      '{ask, select, x {Si chiede il valore x.} other {Si chiede il valore massimo: sostituisci x nella funzione.}}',
    'calc.optimize.hint.fence': 'La rete forma solo tre lati: 2x + y è la lunghezza della rete.',
    'calc.optimize.hint.rect': 'Il perimetro è 2x + 2y. Esprimi y in funzione di x.',
    'calc.optimize.hint.box':
      'Il lato della base è il lato del cartone meno due volte x, l’altezza è x. Il volume è area di base per altezza.',
    'calc.optimize.hint.can': 'Superficie: due cerchi e la superficie laterale, A = 2πr² + 2πrh.',
    'calc.optimize.hint.can-h':
      'Esprimi h in funzione di r con il volume V = πr²h. Poi deriva rispetto a r.',
    'calc.optimize.hint.profit': 'Utile = ricavo − costi, e ricavo = numero di pezzi · prezzo.',
    'calc.optimize.hint.recipe':
      'Scrivi la grandezza da ottimizzare, riducila a una variabile con la condizione secondaria, deriva e poni uguale a 0.',
    'calc.optimize.feedback.second-variable':
      'Rileggi la domanda: si chiede un’altra grandezza. Sostituisci il tuo x e calcolala.',
    'calc.optimize.feedback.constraint-slip':
      'Il lato della base è {a} − 2x, non {a} − x: a ogni bordo ritagli un quadrato a entrambe le estremità.',
    'calc.optimize.feedback.perimeter-sides':
      '{kind, select, fence {La rete forma tre lati: due volte x e una volta y, quindi 2x + y è la lunghezza della rete.} other {Il perimetro ha quattro lati: 2x + 2y. La metà è x + y.}}',
    'calc.optimize.feedback.surface-missing-lid':
      'Una scatola chiusa ha due cerchi, fondo e coperchio, e inoltre la superficie laterale: A = 2πr² + 2πrh.',
    'calc.optimize.lesson.recipe':
      'Ecco come procedere: scrivi che cosa deve diventare grande o piccolo (grandezza da ottimizzare). Con la condizione secondaria diventa una funzione con una variabile. Indica il dominio. Poi è uno studio di funzione: dove si trova il massimo relativo o il minimo relativo?',
    'calc.optimize.lesson.question':
      'Alla fine: rispondi alla domanda. Spesso non si chiede x, ma il volume, l’area o l’altro lato. Controlla anche gli estremi del dominio.',

    'calc.curves.summary.h-monotony': 'Crescita e decrescita',
    'calc.curves.summary.monotony':
      'Se la derivata è positiva, f sale. Se è negativa, f scende. Dove è 0, la tangente è orizzontale: un punto stazionario.',
    'calc.curves.summary.tex.flat': 'orizzontale',
    'calc.curves.summary.picture':
      'f(x) = x³ − 6x² + 9x + 1 con massimo relativo H, punto di flesso W e minimo relativo T.',
    'calc.curves.summary.h-extrema': 'Massimi e minimi relativi',
    'calc.curves.summary.extrema':
      'I candidati sono le soluzioni di f′(x) = 0. Se lì la derivata seconda è negativa, è un massimo relativo (curva concava); se è positiva, un minimo relativo (curva convessa). Il valore y lo dà f.',
    'calc.curves.summary.sign-change':
      'Se la derivata seconda è 0, decide il cambio di segno di f′: da più a meno un massimo relativo, da meno a più un minimo relativo, senza cambio un flesso a tangente orizzontale.',
    'calc.curves.summary.global':
      'Un massimo relativo è il punto più alto solo localmente. In un intervallo confronta anche i valori agli estremi.',
    'calc.curves.summary.h-inflection': 'Punti di flesso',
    'calc.curves.summary.inflection':
      'Nel punto di flesso il grafico passa da una curva convessa a una curva concava o viceversa. La derivata seconda lì è 0 e cambia segno. Se anche f′ = 0, è un flesso a tangente orizzontale.',
    'calc.curves.summary.tex.and-change': 'con cambio di segno',
    'calc.curves.summary.h-optimize': 'Problemi di ottimizzazione',
    'calc.curves.summary.recipe':
      'Scrivere la grandezza da ottimizzare, ridurla a una variabile con la condizione secondaria, indicare il dominio, derivare e porre uguale a 0, controllare massimo o minimo (anche gli estremi), poi rispondere alla domanda.',
    'calc.curves.summary.word.stationary': 'punto stazionario',
    'calc.curves.summary.word.stationary.meaning':
      'Un punto con f′(x) = 0: la tangente è orizzontale.',
    'calc.curves.summary.word.extremum': 'estremo',
    'calc.curves.summary.word.extremum.meaning':
      'Un massimo relativo o un minimo relativo: più alto o più basso dei punti vicini.',
    'calc.curves.summary.word.inflection': 'punto di flesso',
    'calc.curves.summary.word.inflection.meaning':
      'Qui il grafico passa da curva convessa a curva concava o viceversa.',
    'calc.curves.summary.word.saddle': 'flesso a tangente orizzontale',
    'calc.curves.summary.word.saddle.meaning': 'Un punto di flesso con tangente orizzontale.',
    'calc.curves.summary.word.curve': 'curva convessa, curva concava',
    'calc.curves.summary.word.curve.meaning':
      'Il grafico si piega verso l’alto (f″ > 0, concavità verso l’alto, convessa) o verso il basso (f″ < 0, concavità verso il basso, concava).',
    'calc.curves.summary.word.constraint': 'funzione obiettivo, condizione secondaria',
    'calc.curves.summary.word.constraint.meaning':
      'La grandezza che deve diventare la più grande o la più piccola, e la condizione che vale.',

    'calc.curves.use.box.who': 'Nel bricolage e negli imballaggi',
    'calc.curves.use.box.said':
      'Da un cartone di 24 cm per 24 cm si fa una scatola aperta: si ritaglia un quadrato a ogni angolo e si piegano i bordi verso l’alto. Se ritagli 4 cm, è lì che ci sta di più: 1024 cm³.',
    'calc.curves.use.box.cut': 'Quadrato ritagliato in cm',
    'calc.curves.use.box.volume': 'Volume',
    'calc.curves.use.garden.who': 'In giardino',
    'calc.curves.use.garden.said':
      'Per le galline si delimita un’area contro la parete di un fienile con 40 m di rete. È la più grande con 10 m perpendicolari alla parete e 20 m lungo la parete: 200 m².',
    'calc.curves.use.garden.side': 'Lato perpendicolare alla parete in m',
    'calc.curves.use.garden.area': 'Area',
    'calc.curves.use.can.who': 'Un polimeccanico AFC',
    'calc.curves.use.can.said':
      'Una scatola o un serbatoio deve contenere un volume fissato usando il meno lamiera possibile. Per un cilindro chiuso succede quando l’altezza è uguale al diametro, per 1 litro con un raggio di circa 5,4 cm.',
    'calc.curves.use.price.who': 'Un’impiegata di commercio AFC nel commercio al dettaglio',
    'calc.curves.use.price.said':
      'Se un prodotto costa di più, se ne vende meno. Da prezzo, vendite e costi nasce una funzione utile. Dove la sua derivata è 0 si trova il prezzo con l’utile massimo.',
    'calc.curves.use.later.who': 'Più avanti in tecnica, economia e scienze naturali',
    'calc.curves.use.later.said':
      'Costi il più bassi possibile, ricavo il più alto possibile, un’energia minima: molte domande negli studi sono problemi di ottimizzazione. Il procedimento è sempre lo stesso: derivare, porre uguale a 0, controllare.',
  },
  en: {
    'calc.curves.sp.fn':
      '{order, select, d1 {{name} prime of {at}} d2 {{name} double prime of {at}} other {{name} of {at}}}',

    'calc.curve.monotony.prompt.sign':
      'You are given {f} and {fp}. Is the graph of f rising or falling at {at}?',
    'calc.curve.monotony.option.sign':
      '{s, select, up {It is rising.} down {It is falling.} other {The tangent is horizontal.}}',
    'calc.curve.monotony.prompt.stationary':
      'You are given {f}. {which, select, only {Find the stationary point of f.} smaller {f has two stationary points. Give the smaller one.} other {f has two stationary points. Give the larger one.}}',
    'calc.curve.monotony.prompt.interval':
      'You are given {f}. Where is the graph of f {ask, select, down {falling} other {rising}}?',
    'calc.curve.monotony.option.interval':
      '{kind, select, between {for {lo} < x < {hi}} outside {for x < {lo} and for x > {hi}} below {for x < {lo}} other {for x > {lo}}}',
    'calc.curve.monotony.option.interval.spoken':
      '{kind, select, between {for x between {lo} and {hi}} outside {for x less than {lo} and for x greater than {hi}} below {for x less than {lo}} other {for x greater than {lo}}}',
    'calc.curve.monotony.prompt.length':
      'You are given {f}. The graph is {dir, select, down {falling} other {rising}} only between two points. {ask, select, length {How long is this interval?} other {At which x does this interval end on the right?}}',
    'calc.curve.monotony.prompt.param':
      'You are given {f} with a number k. For which k is f {dir, select, up {rising everywhere} other {falling everywhere}}? Give the {dir, select, up {smallest} other {largest}} such number k.',
    'calc.curve.monotony.step.insert': 'Put {at} into the derivative:',
    'calc.curve.monotony.step.sign':
      '{s, select, up {{val} is positive: the graph is rising there.} down {{val} is negative: the graph is falling there.} other {{val}: the tangent is horizontal there, a stationary point.}}',
    'calc.curve.monotony.step.derive': 'The derivative:',
    'calc.curve.monotony.step.solve': 'Set {eq} and solve:',
    'calc.curve.monotony.step.roots2': 'The stationary points are {p} and {q}.',
    'calc.curve.monotony.step.roots1': 'The stationary point is {p}.',
    'calc.curve.monotony.step.test':
      'Between the stationary points, the derivative keeps its sign. Test one value in each part:',
    'calc.curve.monotony.step.conclude':
      'Where the derivative is negative, f falls; where it is positive, f rises. So f is {ask, select, down {falling} other {rising}} {where}.',
    'calc.curve.monotony.step.between':
      'Between {p} and {q}, f is {dir, select, down {falling} other {rising}}; to the left and right of them, f is {dir, select, down {rising} other {falling}}.',
    'calc.curve.monotony.step.length': 'The length of the interval:',
    'calc.curve.monotony.step.param-idea':
      '{dir, select, up {f rises everywhere if {fp} is never negative.} other {f falls everywhere if {fp} is never positive.}} So the parabola of the derivative may at most touch the x-axis.',
    'calc.curve.monotony.step.param-disc':
      'Then the quadratic equation has at most one solution: the discriminant is not positive.',
    'calc.curve.monotony.step.param-solve': 'Solved for k:',
    'calc.curve.monotony.hint.sign':
      'Whether the graph rises is told by the sign of {fp}, not by the sign of {f}.',
    'calc.curve.monotony.hint.insert':
      'Put {at} into {fp}. Positive means rising, negative means falling.',
    'calc.curve.monotony.hint.flat': 'At a stationary point the tangent is horizontal: {eq}.',
    'calc.curve.monotony.hint.derive':
      'Differentiate f and solve the equation. For a quadratic equation, factor out or use the formula.',
    'calc.curve.monotony.hint.stationary-first': 'First find the stationary points with {eq}.',
    'calc.curve.monotony.hint.test':
      'Between two stationary points, {fp} keeps its sign. Test one value in each part.',
    'calc.curve.monotony.hint.param':
      '{fp} is a parabola. {dir, select, up {When is it never negative?} other {When is it never positive?}}',
    'calc.curve.monotony.hint.disc':
      'A parabola that at most touches the x-axis has a discriminant less than or equal to 0.',
    'calc.curve.monotony.feedback.f-sign':
      'You looked at the sign of f. f negative only means the graph lies below the x-axis. Whether it rises or falls is told by {fp}.',
    'calc.curve.monotony.feedback.sign-flipped':
      'Rising and falling are swapped. Test with a value: {val}.',
    'calc.curve.monotony.feedback.zeros-of-f':
      'That is a zero of f. Stationary points are the solutions of {eq}: there the tangent is horizontal.',
    'calc.curve.monotony.lesson.walk':
      'Walk along the graph from left to right. Uphill, the derivative is positive: f rises. Downhill, it is negative: f falls.',
    'calc.curve.monotony.lesson.stationary':
      'Where the derivative is 0, the tangent is horizontal for a moment. That is a stationary point. Only there can the graph switch from rising to falling.',
    'calc.curve.monotony.lesson.chart':
      'How to do it: find the derivative, set it to 0, then test one value between the solutions. Its sign holds for the whole part.',

    'calc.curve.extrema.point':
      '{kind, select, max {maximum H({x} | {y})} other {minimum T({x} | {y})}}',
    'calc.curve.extrema.point-plain': '({x} | {y})',
    'calc.curve.extrema.tex.or': 'or',
    'calc.curve.extrema.prompt.classify':
      'You are given {f}, {fp} and {fpp}. At {at} the tangent is horizontal. What is there?',
    'calc.curve.extrema.option.verdict':
      '{v, select, max {A maximum} min {A minimum} other {The second derivative cannot decide}}',
    'calc.curve.extrema.prompt.x':
      'You are given {f}. {ask, select, any {f has exactly one extremum. Where is it?} max {At which x does the graph have its maximum?} other {At which x does the graph have its minimum?}}',
    'calc.curve.extrema.prompt.point':
      'You are given {f}. Find the {ask, select, max {maximum} other {minimum}} of the graph as a point.',
    'calc.curve.extrema.prompt.flat':
      'You are given {f}. At {at} the tangent is horizontal. What is there?',
    'calc.curve.extrema.option.flat':
      '{v, select, max {A maximum} min {A minimum} other {No extremum, a saddle point}}',
    'calc.curve.extrema.prompt.global':
      'You are given {f}, but only for {lo} ≤ x ≤ {hi}. Where does f take its {ask, select, max {largest} other {smallest}} value? Give the point.',
    'calc.curve.extrema.prompt.global.spoken':
      'You are given {f}, but only for x from {lo} to {hi}. Where does f take its {ask, select, max {largest} other {smallest}} value? Give the point.',
    'calc.curve.extrema.prompt.param':
      'The function {f} has a {kind, select, max {maximum} other {minimum}} at {at}. Find k.',
    'calc.curve.extrema.step.derive': 'The derivative:',
    'calc.curve.extrema.step.solve': 'Set {eq} and solve:',
    'calc.curve.extrema.step.f2': 'Put {at} into the second derivative:',
    'calc.curve.extrema.step.verdict':
      '{v, select, max {{val} is negative: the curve bends right, so it is a maximum.} min {{val} is positive: the curve bends left, so it is a minimum.} other {{val}: the test with the second derivative says nothing. Then it depends on whether the first derivative changes sign.}}',
    'calc.curve.extrema.step.y': 'The y-value comes from f, not from the derivative:',
    'calc.curve.extrema.step.both-zero':
      'Here {fp} and {fpp}: the test with the second derivative says nothing.',
    'calc.curve.extrema.step.sides': 'Look at the sign of the derivative to the left and right:',
    'calc.curve.extrema.step.change':
      '{v, select, max {The derivative changes from plus to minus: a maximum.} min {The derivative changes from minus to plus: a minimum.} other {The derivative does not change sign: no extremum, but a saddle point.}}',
    'calc.curve.extrema.step.candidates':
      'The largest and the smallest value lie at a stationary point or at an end. Compare the values at {lo}, at the stationary points and at {hi}.',
    'calc.curve.extrema.step.values': 'The values of f:',
    'calc.curve.extrema.step.best':
      '{edge, select, edge {The {ask, select, max {largest} other {smallest}} value is at an end of the interval.} other {The {ask, select, max {largest} other {smallest}} value is at a stationary point.}}',
    'calc.curve.extrema.step.param-insert': 'At the extremum {at} the derivative is 0:',
    'calc.curve.extrema.step.param-check':
      'Check with the second derivative: {v, select, min {positive, so a minimum.} other {negative, so a maximum.}}',
    'calc.curve.extrema.step.param-quad':
      '{v, select, min {The parabola opens upwards, so it is a minimum.} other {The parabola opens downwards, so it is a maximum.}}',
    'calc.curve.extrema.hint.f2': 'Put {at} into {fpp}.',
    'calc.curve.extrema.hint.bend':
      'Negative means the curve bends right, like a cap: a maximum. Positive means it bends left, like a bowl: a minimum.',
    'calc.curve.extrema.hint.solve': 'Differentiate and solve {eq}.',
    'calc.curve.extrema.hint.decide':
      'Use {fpp} or the change of sign to decide which point is the maximum and which the minimum.',
    'calc.curve.extrema.hint.flat':
      'First check {fpp} at this point. If it is 0, it does not help.',
    'calc.curve.extrema.hint.sides':
      'Put a value to the left and one to the right of the point into {fp}. Does the sign change?',
    'calc.curve.extrema.hint.global': 'On an interval, the ends count too.',
    'calc.curve.extrema.hint.compare':
      'Work out f at the stationary points and at both ends. Compare the values.',
    'calc.curve.extrema.hint.param': 'At the extremum, {eq}. Put in {at}.',
    'calc.curve.extrema.hint.param-solve': 'An equation for k is left. Solve it.',
    'calc.curve.extrema.feedback.max-min-swapped':
      'Maximum and minimum are swapped. If the second derivative is negative, the curve bends right: a maximum. If it is positive, it bends left: a minimum.',
    'calc.curve.extrema.feedback.y-from-f-prime':
      'The y-coordinate is the height of the graph, so a value of f: {y}. The derivative is always 0 there.',
    'calc.curve.extrema.feedback.coordinates-swapped':
      'The coordinates are swapped. A point is written (x | y): first the position, then the value of the function.',
    'calc.curve.extrema.feedback.stationary-is-extremum':
      'A horizontal tangent alone is not enough. Here {fp} does not change sign: the graph goes on in the same direction. That is a saddle point.',
    'calc.curve.extrema.feedback.local-is-global':
      'That is only a local extremum. Also compare the values at the ends {lo} and {hi}.',
    'calc.curve.extrema.lesson.candidates':
      'At a maximum or minimum the tangent is horizontal: the derivative is 0. But the solutions of f′(x) = 0 are only candidates.',
    'calc.curve.extrema.lesson.bend':
      'The second derivative shows how the graph bends. If it is negative, the curve bends right like a cap: a maximum. If it is positive, it bends left like a bowl: a minimum.',
    'calc.curve.extrema.lesson.y':
      'For the point you also need the height: put the position into f, not into the derivative.',
    'calc.curve.extrema.lesson.top':
      'Before a summit the road goes uphill, after it downhill. So the derivative changes from plus to minus: a maximum. From minus to plus: a minimum.',
    'calc.curve.extrema.lesson.change':
      'This test also works when the second derivative is 0. If the derivative does not change sign, there is no extremum but a saddle point.',
    'calc.curve.extrema.lesson.local':
      'A maximum is higher than the points nearby. On an interval, an end point can be even higher. So compare the ends too.',

    'calc.curve.inflection.point': 'W({x} | {y})',
    'calc.curve.inflection.prompt.count':
      'You are given {f} and {fpp}. How many points of inflection does the graph of f have?',
    'calc.curve.inflection.option.count': '{n, plural, =0 {None} =1 {One} other {Two}}',
    'calc.curve.inflection.prompt.x':
      'You are given {f}. At which x does the graph have a point of inflection?',
    'calc.curve.inflection.prompt.point':
      'You are given {f}. {many, select, two {The graph has two points of inflection. Find the one with a positive x-coordinate.} other {Find the point of inflection W of the graph.}}',
    'calc.curve.inflection.prompt.slope':
      'You are given {f}. What is the slope m of the tangent at the point of inflection?',
    'calc.curve.inflection.prompt.saddle': 'You are given {f}. Here {fpp}. What is there at {at}?',
    'calc.curve.inflection.option.saddle':
      '{v, select, saddle {A saddle point: an inflection with a horizontal tangent} plain {A point of inflection with a sloping tangent} other {No point of inflection}}',
    'calc.curve.inflection.step.derive': 'The first derivative:',
    'calc.curve.inflection.step.derive2': 'The second derivative:',
    'calc.curve.inflection.step.zeros2': '{eq} has the solutions {p} and {q}.',
    'calc.curve.inflection.step.zeros1': '{eq} has the solution {p}.',
    'calc.curve.inflection.step.change': 'Check that the second derivative changes sign there:',
    'calc.curve.inflection.step.count':
      '{kind, select, const {{fpp} is a number and never 0: the graph bends the same way everywhere.} line {{fpp} is linear: it has exactly one zero and changes sign there.} two {{fpp} has two zeros and changes sign at both.} touch {{fpp} is 0 at only one point, but it does not change sign there.} other {{fpp} is never 0.}}',
    'calc.curve.inflection.step.count-result':
      '{n, plural, =0 {The graph has no point of inflection.} =1 {The graph has one point of inflection.} other {The graph has two points of inflection.}}',
    'calc.curve.inflection.step.y': 'The y-value comes from f:',
    'calc.curve.inflection.step.slope':
      'The slope of the tangent is the value of the first derivative at {at}:',
    'calc.curve.inflection.step.f1-at': 'The first derivative at this point:',
    'calc.curve.inflection.step.saddle':
      '{v, select, saddle {The second derivative changes sign and the tangent is horizontal: a saddle point.} plain {The second derivative changes sign and the tangent is not horizontal: a point of inflection with a sloping tangent.} other {The second derivative does not change sign: no point of inflection.}}',
    'calc.curve.inflection.hint.change':
      'A point of inflection needs {fpp} to change sign, not just a zero.',
    'calc.curve.inflection.hint.count': 'How many zeros with a change of sign does {fpp} have?',
    'calc.curve.inflection.hint.zero': 'Differentiate twice and solve {eq}.',
    'calc.curve.inflection.hint.twice':
      'For a cubic function, the second derivative is linear. The y-value of a point comes from f.',
    'calc.curve.inflection.hint.slope': 'The slope of the tangent is {fp} at the inflection.',
    'calc.curve.inflection.hint.saddle': 'At a saddle point, {fp} is 0 as well.',
    'calc.curve.inflection.feedback.f-prime-zero':
      'That is a stationary point: the tangent is horizontal there. At a point of inflection, the bending changes. Solve {eq}.',
    'calc.curve.inflection.feedback.y-from-f-double-prime':
      'The second derivative is 0 there, but the height of the point is a value of f: {y}.',
    'calc.curve.inflection.feedback.zero-enough':
      'A zero of {fpp} alone is not enough. Here the second derivative does not change sign; the graph keeps bending the same way. That is not a point of inflection.',
    'calc.curve.inflection.lesson.left-right':
      'Drive along the graph from left to right. First you steer right: the curve bends right (concave). After the point of inflection W you steer left: it bends left (convex).',
    'calc.curve.inflection.lesson.change':
      'Where the curve bends left, the second derivative is positive; where it bends right, negative. At a point of inflection it changes sign. So set the second derivative to 0 and check the change of sign.',
    'calc.curve.inflection.lesson.x4':
      'Careful: if the second derivative is 0 but does not change sign, there is no point of inflection. An example is x⁴.',

    'calc.optimize.unit.pieces': 'pieces',
    'calc.optimize.tex.or': 'or',
    'calc.optimize.prompt.given.box':
      'An open box is folded from a square sheet of card with sides of {a} cm. Its volume in cm³ is {f} for 0 < x < {half}, and {fp}. {ask, select, x {For which x is the volume largest?} other {What is the largest volume?}}',
    'calc.optimize.prompt.given.fence':
      'An enclosure along a wall has the area {f} in m², for 0 < x < {half}. Here {fp}. {ask, select, x {For which x is the area largest?} other {What is the largest area?}}',
    'calc.optimize.prompt.given.profit':
      'If a company makes x pieces, its profit is {f} in francs. Here {fp}. {ask, select, x {For how many pieces is the profit largest?} other {What is the largest profit?}}',
    'calc.optimize.prompt.fence':
      'With {L} m of fence, a rectangular enclosure is built along a long wall. The wall forms one side, the fence the other three. {ask, select, x {How long must the two sides across the wall be for the largest area?} y {How long is the side along the wall when the area is largest?} other {What is the largest possible area?}}',
    'calc.optimize.prompt.rect':
      'A rectangular flower bed is to have a perimeter of {P} m. {ask, select, side {How long must one side be for the largest area?} other {What is the largest possible area?}}',
    'calc.optimize.prompt.box':
      'An open box is to be made from a square sheet of card with sides of {a} cm. You cut a square with side x from each corner and fold up the edges. {ask, select, x {How large must x be for the largest volume?} base {How long is the side of the base of the box with the largest volume?} other {What is the largest possible volume?}}',
    'calc.optimize.prompt.can':
      'A closed can shaped like a cylinder is to hold {V} cm³. It should need as little sheet metal as possible. {ask, select, r {What is its radius then?} h {How tall is the can then?} other {What is its surface area then?}}',
    'calc.optimize.details.can':
      'You may use a calculator. {ask, select, area {Round to one decimal place.} other {Round to two decimal places.}}',
    'calc.optimize.prompt.profit':
      'A company can sell x pieces of a product at the price {p} francs each. The costs are {K} francs. {ask, select, x {For how many pieces is the profit largest?} price {Which price per piece gives the largest profit?} other {What is the largest profit?}}',
    'calc.optimize.step.given-zero': 'At the maximum the tangent is horizontal: {fp}.',
    'calc.optimize.step.box-roots': 'The solutions:',
    'calc.optimize.step.linear-root': 'Solved for x:',
    'calc.optimize.step.given-max':
      '{ctx, select, box {At the ends the volume is 0, in between it is positive. So the solution inside is the maximum.} other {The second derivative is negative: it is a maximum.}}',
    'calc.optimize.step.value': 'The largest value:',
    'calc.optimize.result.given.box': '{ask, select, x {x = {x} cm} other {V = {v} cm³}}',
    'calc.optimize.result.given.fence': '{ask, select, x {x = {x} m} other {A = {v} m²}}',
    'calc.optimize.result.given.profit': '{ask, select, x {{x} pieces} other {{v} francs}}',
    'calc.optimize.step.fence-target':
      'We want the largest area A = x · y. Here x is the side across the wall and y the side along the wall.',
    'calc.optimize.step.fence-condition':
      'Constraint: the {L} m of fence make the side x twice and the side y once.',
    'calc.optimize.step.function':
      'Putting this in gives a function of one variable, with its domain:',
    'calc.optimize.step.derive': 'Differentiate, set to 0 and check:',
    'calc.optimize.step.other': 'The other side and the area:',
    'calc.optimize.result.fence': '{ask, select, x {x = {x} m} y {y = {y} m} other {A = {A} m²}}',
    'calc.optimize.step.rect-target':
      'We want the largest area A = x · y of a rectangle with sides x and y.',
    'calc.optimize.step.rect-condition': 'Constraint: the perimeter is {P} m.',
    'calc.optimize.step.square': 'The other side is {s} m too: the best rectangle is a square.',
    'calc.optimize.result.rect': '{ask, select, side {{s} m} other {A = {A} m²}}',
    'calc.optimize.step.box-sides':
      'The base is a square with side {a} − 2x, because two corners come off each edge. The height is x.',
    'calc.optimize.result.box': '{ask, select, x {x = {x} cm} base {{b} cm} other {V = {V} cm³}}',
    'calc.optimize.step.can-target':
      'We want the smallest surface area A: two circles and the side. The fixed volume gives h:',
    'calc.optimize.step.can-r': 'The radius, with the calculator:',
    'calc.optimize.step.can-h': 'Height and surface area:',
    'calc.optimize.result.can': '{ask, select, r {r ≈ {r} cm} h {h ≈ {h} cm} other {A ≈ {A} cm²}}',
    'calc.optimize.step.revenue': 'The revenue is the number of pieces times the price:',
    'calc.optimize.step.profit-function': 'The profit is revenue minus costs:',
    'calc.optimize.step.profit-values': 'Price and profit for this number of pieces:',
    'calc.optimize.result.profit':
      '{ask, select, x {{x} pieces} price {{p} francs per piece} other {{G} francs}}',
    'calc.optimize.hint.zero': 'Set the derivative to 0 and solve for x.',
    'calc.optimize.hint.question':
      '{ask, select, x {The question asks for x.} other {The question asks for the largest value: put x into the function.}}',
    'calc.optimize.hint.fence': 'The fence makes only three sides: 2x + y is the length of fence.',
    'calc.optimize.hint.rect': 'The perimeter is 2x + 2y. Write y in terms of x.',
    'calc.optimize.hint.box':
      'The side of the base is the side of the sheet minus two times x; the height is x. Volume is base times height.',
    'calc.optimize.hint.can': 'Surface area: two circles and the side, A = 2πr² + 2πrh.',
    'calc.optimize.hint.can-h':
      'Use the volume V = πr²h to write h in terms of r. Then differentiate with respect to r.',
    'calc.optimize.hint.profit':
      'Profit = revenue − costs, and revenue = number of pieces · price.',
    'calc.optimize.hint.recipe':
      'Write down the quantity to optimise, reduce it to one variable with the constraint, differentiate and set to 0.',
    'calc.optimize.feedback.second-variable':
      'Read the question again: it asks for a different quantity. Put your x in and work it out.',
    'calc.optimize.feedback.constraint-slip':
      'The side of the base is {a} − 2x, not {a} − x: on each edge you cut a square from both ends.',
    'calc.optimize.feedback.perimeter-sides':
      '{kind, select, fence {The fence makes three sides: x twice and y once, so 2x + y is the length of fence.} other {The perimeter has four sides: 2x + 2y. Half of it is x + y.}}',
    'calc.optimize.feedback.surface-missing-lid':
      'A closed can has two circles, bottom and lid, plus the side: A = 2πr² + 2πrh.',
    'calc.optimize.lesson.recipe':
      'How to do it: write down what should be as large or as small as possible. The constraint turns it into a function of one variable. State the domain. Then it is a curve analysis: where is the maximum or minimum?',
    'calc.optimize.lesson.question':
      'At the end, answer the question. Often it does not ask for x but for the volume, the area or the other side. Check the ends of the domain too.',

    'calc.curves.summary.h-monotony': 'Rising and falling',
    'calc.curves.summary.monotony':
      'If the derivative is positive, f rises. If it is negative, f falls. Where it is 0, the tangent is horizontal: a stationary point.',
    'calc.curves.summary.tex.flat': 'horizontal',
    'calc.curves.summary.picture':
      'f(x) = x³ − 6x² + 9x + 1 with maximum H, point of inflection W and minimum T.',
    'calc.curves.summary.h-extrema': 'Maxima and minima',
    'calc.curves.summary.extrema':
      'The candidates are the solutions of f′(x) = 0. If the second derivative is negative there, it is a maximum (bending right); if it is positive, a minimum (bending left). The y-value comes from f.',
    'calc.curves.summary.sign-change':
      'If the second derivative is 0, the change of sign of f′ decides: plus to minus is a maximum, minus to plus a minimum, no change a saddle point.',
    'calc.curves.summary.global':
      'A maximum is the highest point only locally. On an interval, also compare the values at the ends.',
    'calc.curves.summary.h-inflection': 'Points of inflection',
    'calc.curves.summary.inflection':
      'At a point of inflection the graph switches from bending left (convex) to bending right (concave) or the other way. The second derivative is 0 there and changes sign. If f′ = 0 as well, it is a saddle point.',
    'calc.curves.summary.tex.and-change': 'with a change of sign',
    'calc.curves.summary.h-optimize': 'Optimisation problems',
    'calc.curves.summary.recipe':
      'Write down the quantity to optimise, reduce it to one variable with the constraint, state the domain, differentiate and set to 0, check for maximum or minimum (and the ends), then answer the question.',
    'calc.curves.summary.word.stationary': 'stationary point',
    'calc.curves.summary.word.stationary.meaning':
      'A point with f′(x) = 0: the tangent is horizontal.',
    'calc.curves.summary.word.extremum': 'extremum',
    'calc.curves.summary.word.extremum.meaning':
      'A maximum or a minimum: higher or lower than the points nearby.',
    'calc.curves.summary.word.inflection': 'point of inflection',
    'calc.curves.summary.word.inflection.meaning':
      'Here the graph switches between bending left and bending right.',
    'calc.curves.summary.word.saddle': 'saddle point',
    'calc.curves.summary.word.saddle.meaning': 'A point of inflection with a horizontal tangent.',
    'calc.curves.summary.word.curve': 'bending left, bending right',
    'calc.curves.summary.word.curve.meaning':
      'The graph bends to the left (f″ > 0, convex) or to the right (f″ < 0, concave).',
    'calc.curves.summary.word.constraint': 'objective, constraint',
    'calc.curves.summary.word.constraint.meaning':
      'The quantity that should be as large or as small as possible, and the condition that holds.',

    'calc.curves.use.box.who': 'Crafts and packaging',
    'calc.curves.use.box.said':
      'An open box is made from a 24 cm by 24 cm sheet of card: cut a square from each corner and fold up the edges. Cutting 4 cm gives the most room: 1024 cm³.',
    'calc.curves.use.box.cut': 'Square cut out, in cm',
    'calc.curves.use.box.volume': 'Volume',
    'calc.curves.use.garden.who': 'In the garden',
    'calc.curves.use.garden.said':
      'A chicken run is fenced off along a barn wall with 40 m of fence. It is largest with 10 m across the wall and 20 m along it: 200 m².',
    'calc.curves.use.garden.side': 'Side across the wall, in m',
    'calc.curves.use.garden.area': 'Area',
    'calc.curves.use.can.who': 'A production mechanic in training',
    'calc.curves.use.can.said':
      'A can or a tank should hold a fixed volume and need as little sheet metal as possible. For a closed cylinder that happens when the height equals the diameter; for 1 litre, with a radius of about 5.4 cm.',
    'calc.curves.use.price.who': 'A commercial employee in retail',
    'calc.curves.use.price.said':
      'If a product costs more, fewer are sold. Price, sales and costs give a profit function. Where its derivative is 0 lies the price with the largest profit.',
    'calc.curves.use.later.who': 'Further on in engineering, economics and science',
    'calc.curves.use.later.said':
      'Costs as small as possible, yield as large as possible, an energy at its minimum: many questions at university are optimisation problems. The method is always the same: differentiate, set to 0, check.',
  },
  rm: {
    'calc.curves.sp.fn':
      '{order, select, d1 {{name} strich da {at}} d2 {{name} dus strichs da {at}} other {{name} da {at}}}',

    'calc.curve.monotony.prompt.sign':
      'Dads èn {f} e {fp}. Crescha u sa sbassa il grafic da f tar {at}?',
    'calc.curve.monotony.option.sign':
      '{s, select, up {El crescha.} down {El sa sbassa.} other {La tangenta è orizontala.}}',
    'calc.curve.monotony.prompt.stationary':
      'Dà è {f}. {which, select, only {Determinescha il punct stazionar da f.} smaller {f ha dus puncts stazionars. Inditgescha il pli pitschen.} other {f ha dus puncts stazionars. Inditgescha il pli grond.}}',
    'calc.curve.monotony.prompt.interval':
      'Dà è {f}. Nua {ask, select, down {sa sbassa} other {crescha}} il grafic da f?',
    'calc.curve.monotony.option.interval':
      '{kind, select, between {per {lo} < x < {hi}} outside {per x < {lo} e per x > {hi}} below {per x < {lo}} other {per x > {lo}}}',
    'calc.curve.monotony.option.interval.spoken':
      '{kind, select, between {per x tranter {lo} e {hi}} outside {per x pli pitschen che {lo} e per x pli grond che {hi}} below {per x pli pitschen che {lo}} other {per x pli grond che {lo}}}',
    'calc.curve.monotony.prompt.length':
      'Dà è {f}. Il grafic {dir, select, down {sa sbassa} other {crescha}} mo tranter duas valurs x. {ask, select, length {Quant lung è quest interval?} other {Tar tge x finescha quest interval a dretga?}}',
    'calc.curve.monotony.prompt.param':
      'Dà è {f} cun in dumber k. Per tge k è f {dir, select, up {creschenta dapertut} other {sbassanta dapertut}}? Inditgescha il {dir, select, up {pli pitschen} other {pli grond}} dumber k da questa sort.',
    'calc.curve.monotony.step.insert': 'Metta {at} en la derivaziun:',
    'calc.curve.monotony.step.sign':
      '{s, select, up {{val} è positiv: Là crescha il grafic.} down {{val} è negativ: Là sa sbassa il grafic.} other {{val}: Là è la tangenta orizontala, quai è in punct stazionar.}}',
    'calc.curve.monotony.step.derive': 'La derivaziun:',
    'calc.curve.monotony.step.solve': 'Metta {eq} e schlia:',
    'calc.curve.monotony.step.roots2': 'Ils puncts stazionars èn {p} e {q}.',
    'calc.curve.monotony.step.roots1': 'Il punct stazionar è {p}.',
    'calc.curve.monotony.step.test':
      'Tranter ils puncts stazionars na change la derivaziun betg il segn. Prova cun ina valur en mintga zona:',
    'calc.curve.monotony.step.conclude':
      'Nua che la derivaziun è negativa, sa sbassa f, nua ch’ella è positiva, crescha f. Pia {ask, select, down {sa sbassa} other {crescha}} f {where}.',
    'calc.curve.monotony.step.between':
      'Tranter {p} e {q} {dir, select, down {sa sbassa} other {crescha}} f, a sanestra e a dretga {dir, select, down {crescha} other {sa sbassa}} f.',
    'calc.curve.monotony.step.length': 'La lunghezza da l’interval:',
    'calc.curve.monotony.step.param-idea':
      '{dir, select, up {f crescha dapertut, sch’{fp} n’è mai negativa.} other {f sa sbassa dapertut, sch’{fp} n’è mai positiva.}} La parabola da la derivaziun dastga pia il pli tgunsch tutgar l’axa x.',
    'calc.curve.monotony.step.param-disc':
      'Lura ha l’equaziun quadratica il pli tgunsch ina soluziun: Il discriminant n’è betg positiv.',
    'calc.curve.monotony.step.param-solve': 'Schlia tenor k:',
    'calc.curve.monotony.hint.sign': 'Il segn da {fp}, betg quel da {f}, di sch’il grafic crescha.',
    'calc.curve.monotony.hint.insert':
      'Metta {at} en {fp}. Positiv munta creschent, negativ sbassant.',
    'calc.curve.monotony.hint.flat': 'En in punct stazionar è la tangenta orizontala: {eq}.',
    'calc.curve.monotony.hint.derive':
      'Deriva f e schlia l’equaziun. Tar ina equaziun quadratica gidan metter avant parantesa u la formla da soluziun.',
    'calc.curve.monotony.hint.stationary-first':
      'Determinescha l’emprim ils puncts stazionars cun {eq}.',
    'calc.curve.monotony.hint.test':
      'Tranter dus puncts stazionars na change {fp} betg il segn. Prova cun ina valur en mintga zona.',
    'calc.curve.monotony.hint.param':
      '{fp} è ina parabola. {dir, select, up {Cura n’è ella mai negativa?} other {Cura n’è ella mai positiva?}}',
    'calc.curve.monotony.hint.disc':
      'Ina parabola che tutga l’axa x il pli tgunsch ha in discriminant pli pitschen u egual a 0.',
    'calc.curve.monotony.feedback.f-sign':
      'Ti has guardà il segn da f. f negativ munta mo: Il grafic sa chatta sut l’axa x. Sch’el crescha u sa sbassa, di {fp}.',
    'calc.curve.monotony.feedback.sign-flipped':
      'Crescher e sa sbassar èn barattads. Prova cun ina valur: {val}.',
    'calc.curve.monotony.feedback.zeros-of-f':
      'Quai è in punct nul da f. Puncts stazionars èn las soluziuns da {eq}: Là è la tangenta orizontala.',
    'calc.curve.monotony.lesson.walk':
      'Va sin il grafic da sanestra a dretga. Sch’i va ensi, è la derivaziun positiva: f crescha. Sch’i va engiu, è ella negativa: f sa sbassa.',
    'calc.curve.monotony.lesson.stationary':
      'Nua che la derivaziun è 0, è la tangenta per in mument orizontala. Quai è in punct stazionar. Mo là po il grafic midar da crescher a sa sbassar.',
    'calc.curve.monotony.lesson.chart':
      'Uschia procedas ti: Determinar la derivaziun, metter ella egala a 0, lura emprovar ina valur tranter las soluziuns. Il segn vala per l’entira zona.',

    'calc.curve.extrema.point':
      '{kind, select, max {maximum local H({x} | {y})} other {minimum local T({x} | {y})}}',
    'calc.curve.extrema.point-plain': '({x} | {y})',
    'calc.curve.extrema.tex.or': 'u',
    'calc.curve.extrema.prompt.classify':
      'Dads èn {f}, {fp} e {fpp}. Tar {at} è la tangenta orizontala. Tge sa chatta là?',
    'calc.curve.extrema.option.verdict':
      '{v, select, max {In maximum local} min {In minimum local} other {Cun la segunda derivaziun na dastga betg decider}}',
    'calc.curve.extrema.prompt.x':
      'Dà è {f}. {ask, select, any {f ha exactamain in extrem. Nua sa chatta el?} max {Tar tge x ha il grafic in maximum local?} other {Tar tge x ha il grafic in minimum local?}}',
    'calc.curve.extrema.prompt.point':
      'Dà è {f}. Determinescha il {ask, select, max {maximum local} other {minimum local}} dal grafic.',
    'calc.curve.extrema.prompt.flat':
      'Dà è {f}. Tar {at} è la tangenta orizontala. Tge sa chatta là?',
    'calc.curve.extrema.option.flat':
      '{v, select, max {In maximum local} min {In minimum local} other {Nagin extrem, in punct da sella}}',
    'calc.curve.extrema.prompt.global':
      'Dà è {f}, ma mo per {lo} ≤ x ≤ {hi}. Nua prenda f {ask, select, max {la pli gronda} other {la pli pitschna}} valur? Inditgescha il punct.',
    'calc.curve.extrema.prompt.global.spoken':
      'Dà è {f}, ma mo per x da {lo} fin {hi}. Nua prenda f {ask, select, max {la pli gronda} other {la pli pitschna}} valur? Inditgescha il punct.',
    'calc.curve.extrema.prompt.param':
      'La funcziun {f} ha tar {at} in {kind, select, max {maximum local} other {minimum local}}. Determinescha k.',
    'calc.curve.extrema.step.derive': 'La derivaziun:',
    'calc.curve.extrema.step.solve': 'Metta {eq} e schlia:',
    'calc.curve.extrema.step.f2': 'Metta {at} en la segunda derivaziun:',
    'calc.curve.extrema.step.verdict':
      '{v, select, max {{val} è negativ: curva a dretga (concava), pia in maximum local.} min {{val} è positiv: curva a sanestra (convexa), pia in minimum local.} other {{val}: Il test cun la segunda derivaziun na di nagut. Lura decida, sche l’emprima derivaziun change il segn.}}',
    'calc.curve.extrema.step.y': 'La valur y dat f, betg la derivaziun:',
    'calc.curve.extrema.step.both-zero':
      'I vala {fp} e {fpp}: Il test cun la segunda derivaziun na di nagut.',
    'calc.curve.extrema.step.sides': 'Guarda il segn da la derivaziun a sanestra e a dretga:',
    'calc.curve.extrema.step.change':
      '{v, select, max {La derivaziun mida da plus a minus: in maximum local.} min {La derivaziun mida da minus a plus: in minimum local.} other {La derivaziun na change betg il segn: nagin extrem, mabain in punct da sella.}}',
    'calc.curve.extrema.step.candidates':
      'La pli gronda e la pli pitschna valur sa chattan tar in punct stazionar u tar la ravugl. Cumpareglia las valurs tar {lo}, tar ils puncts stazionars e tar {hi}.',
    'calc.curve.extrema.step.values': 'Las valurs da la funcziun:',
    'calc.curve.extrema.step.best':
      '{edge, select, edge {La {ask, select, max {pli gronda} other {pli pitschna}} valur sa chatta tar la ravugl da l’interval.} other {La {ask, select, max {pli gronda} other {pli pitschna}} valur sa chatta tar in punct stazionar.}}',
    'calc.curve.extrema.step.param-insert': 'Tar l’extrem {at} è la derivaziun 0:',
    'calc.curve.extrema.step.param-check':
      'Controlla cun la segunda derivaziun: {v, select, min {positiva, pia in minimum local.} other {negativa, pia in maximum local.}}',
    'calc.curve.extrema.step.param-quad':
      '{v, select, min {La parabola è averta ensi, pia è quai in minimum local.} other {La parabola è averta engiu, pia è quai in maximum local.}}',
    'calc.curve.extrema.hint.f2': 'Metta {at} en {fpp}.',
    'calc.curve.extrema.hint.bend':
      'Negativ munta curva a dretga, sco ina chapitscha: maximum local. Positiv munta curva a sanestra, sco ina tazza: minimum local.',
    'calc.curve.extrema.hint.solve': 'Deriva e schlia {eq}.',
    'calc.curve.extrema.hint.decide':
      'Decida cun {fpp} u cun il change dal segn, tge punct che è il maximum local e tge il minimum local.',
    'calc.curve.extrema.hint.flat':
      'Controlla l’emprim {fpp} tar quest punct. Sch’ella è 0, na gida ella betg.',
    'calc.curve.extrema.hint.sides':
      'Metta en {fp} ina valur a sanestra ed ina a dretga dal punct. Change il segn?',
    'calc.curve.extrema.hint.global': 'Sin in interval vegnan era las ravuglas en consideraziun.',
    'calc.curve.extrema.hint.compare':
      'Quinta f tar ils puncts stazionars e tar omadus ravuglas. Cumpareglia las valurs.',
    'calc.curve.extrema.hint.param': 'Tar l’extrem vala {eq}. Metta {at}.',
    'calc.curve.extrema.hint.param-solve': 'Resta ina equaziun per k. Schlia ella.',
    'calc.curve.extrema.feedback.max-min-swapped':
      'Maximum local e minimum local èn barattads. Sch’la segunda derivaziun è negativa, è il grafic ina curva a dretga: maximum local. Sch’ella è positiva, ina curva a sanestra: minimum local.',
    'calc.curve.extrema.feedback.y-from-f-prime':
      'La coordinata y è l’autezza dal grafic, pia ina valur da f: {y}. La derivaziun è là adina 0.',
    'calc.curve.extrema.feedback.coordinates-swapped':
      'Las coordinatas èn barattadas. In punct vegn scrit (x | y): l’emprim il lieu, lura la valur da la funcziun.',
    'calc.curve.extrema.feedback.stationary-is-extremum':
      'Ina tangenta orizontala na basta betg. Qua na change {fp} betg il segn: Il grafic va vinavant en la medema direcziun. Quai è in punct da sella.',
    'calc.curve.extrema.feedback.local-is-global':
      'Quai è mo in extrem local. Cumpareglia era las valurs tar las ravuglas {lo} e {hi}.',
    'calc.curve.extrema.lesson.candidates':
      'Tar in maximum local u minimum local è la tangenta orizontala: La derivaziun è 0. Las soluziuns da f′(x) = 0 ènentant mo candidats.',
    'calc.curve.extrema.lesson.bend':
      'La segunda derivaziun mussa, co che il grafic sa torscha. Sch’ella è negativa, è el ina curva a dretga sco ina chapitscha: maximum local. Sch’ella è positiva, ina curva a sanestra sco ina tazza: minimum local.',
    'calc.curve.extrema.lesson.y':
      'Per il punct dovras ti anc l’autezza: Metta il lieu en f, betg en la derivaziun.',
    'calc.curve.extrema.lesson.top':
      'Avant in piz va i ensi, suenter engiu. La derivaziun mida pia da plus a minus: in maximum local. Da minus a plus: in minimum local.',
    'calc.curve.extrema.lesson.change':
      'Quest test gida era, sche la segunda derivaziun è 0. Sche la derivaziun na change betg il segn, n’è quai nagin extrem, mabain in punct da sella.',
    'calc.curve.extrema.lesson.local':
      'Maximum local munta: pli aut che ils puncts en vegnanza. Sin in interval po in punct da la ravugl esser anc pli aut. Cumpareglia pia era las ravuglas.',

    'calc.curve.inflection.point': 'W({x} | {y})',
    'calc.curve.inflection.prompt.count':
      'Dads èn {f} e {fpp}. Quants puncts da volta ha il grafic da f?',
    'calc.curve.inflection.option.count': '{n, plural, =0 {Nagin} =1 {In} other {Dus}}',
    'calc.curve.inflection.prompt.x': 'Dà è {f}. Tar tge x ha il grafic in punct da volta?',
    'calc.curve.inflection.prompt.point':
      'Dà è {f}. {many, select, two {Il grafic ha dus puncts da volta. Determinescha quel cun la coordinata x positiva.} other {Determinescha il punct da volta W dal grafic.}}',
    'calc.curve.inflection.prompt.slope':
      'Dà è {f}. Tge pendenza m ha la tangenta tar il punct da volta?',
    'calc.curve.inflection.prompt.saddle': 'Dà è {f}. I vala {fpp}. Tge sa chatta tar {at}?',
    'calc.curve.inflection.option.saddle':
      '{v, select, saddle {In punct da sella: punct da volta cun tangenta orizontala} plain {In punct da volta cun tangenta oblica} other {Nagin punct da volta}}',
    'calc.curve.inflection.step.derive': 'L’emprima derivaziun:',
    'calc.curve.inflection.step.derive2': 'La segunda derivaziun:',
    'calc.curve.inflection.step.zeros2': '{eq} ha las soluziuns {p} e {q}.',
    'calc.curve.inflection.step.zeros1': '{eq} ha la soluziun {p}.',
    'calc.curve.inflection.step.change': 'Controlla, sche la segunda derivaziun change là il segn:',
    'calc.curve.inflection.step.count':
      '{kind, select, const {{fpp} è in dumber e mai 0: Il grafic è dapertut tort medemamain.} line {{fpp} è linear: Ella ha exactamain in punct nul e change là il segn.} two {{fpp} ha dus puncts nuls, e tar omadus change il segn.} touch {{fpp} è mo en in lieu 0, ma na change là betg il segn.} other {{fpp} n’è mai 0.}}',
    'calc.curve.inflection.step.count-result':
      '{n, plural, =0 {Il grafic n’ha nagin punct da volta.} =1 {Il grafic ha in punct da volta.} other {Il grafic ha dus puncts da volta.}}',
    'calc.curve.inflection.step.y': 'La valur y dat f:',
    'calc.curve.inflection.step.slope':
      'La pendenza da la tangenta è la valur da l’emprima derivaziun tar {at}:',
    'calc.curve.inflection.step.f1-at': 'L’emprima derivaziun tar quest lieu:',
    'calc.curve.inflection.step.saddle':
      '{v, select, saddle {La segunda derivaziun change il segn, e la tangenta è orizontala: in punct da sella.} plain {La segunda derivaziun change il segn, la tangenta n’è betg orizontala: in punct da volta cun tangenta oblica.} other {La segunda derivaziun na change betg il segn: nagin punct da volta.}}',
    'calc.curve.inflection.hint.change':
      'In punct da volta dovra in change dal segn da {fpp}, betg mo in punct nul.',
    'calc.curve.inflection.hint.count': 'Quants puncts nuls cun change dal segn ha {fpp}?',
    'calc.curve.inflection.hint.zero': 'Deriva dus giadas e schlia {eq}.',
    'calc.curve.inflection.hint.twice':
      'Tar ina funcziun da terz grad è la segunda derivaziun linear. La valur y d’in punct quintas ti cun f.',
    'calc.curve.inflection.hint.slope':
      'La pendenza da la tangenta è {fp} tar il lieu dal punct da volta.',
    'calc.curve.inflection.hint.saddle': 'Tar in punct da sella è supplementarmain {fp} egal a 0.',
    'calc.curve.inflection.feedback.f-prime-zero':
      'Quai è in punct stazionar: Là è la tangenta orizontala. Tar il punct da volta sa mida la curvadira. Schlia {eq}.',
    'calc.curve.inflection.feedback.y-from-f-double-prime':
      'La segunda derivaziun è là 0, ma l’autezza dal punct è ina valur da f: {y}.',
    'calc.curve.inflection.feedback.zero-enough':
      'In punct nul da {fpp} persul na basta betg. Qua na change la segunda derivaziun betg il segn, il grafic resta tort medemamain. Quai n’è nagin punct da volta.',
    'calc.curve.inflection.lesson.left-right':
      'Sche ti vas sin il grafic da sanestra a dretga, giras ti l’emprim a dretga: ina curva a dretga (ins di era concava). Suenter il punct da volta W giras ti a sanestra: ina curva a sanestra (convexa).',
    'calc.curve.inflection.lesson.change':
      'En ina curva a sanestra è la segunda derivaziun positiva, en ina curva a dretga negativa. Tar il punct da volta change ella il segn. Pia: metter la segunda derivaziun egala a 0 e controllar il change dal segn.',
    'calc.curve.inflection.lesson.x4':
      'Attenziun: Sche la segunda derivaziun è 0, ma senza change dal segn, n’exista nagin punct da volta. In exempel è x⁴.',

    'calc.optimize.unit.pieces': 'toc',
    'calc.optimize.tex.or': 'u',
    'calc.optimize.prompt.given.box':
      'Or d’in carton quadrat da {a} cm lunghezza da vart vegn faldada ina scatla averta. Ses volumen en cm³ è {f} per 0 < x < {half}, e i vala {fp}. {ask, select, x {Per tge x è il volumen il pli grond?} other {Quant grond è il pli grond volumen?}}',
    'calc.optimize.prompt.given.fence':
      'In clostra tar ina mir ha la surfatscha {f} en m², per 0 < x < {half}. I vala {fp}. {ask, select, x {Per tge x è la surfatscha la pli gronda?} other {Quant gronda è la pli gronda surfatscha?}}',
    'calc.optimize.prompt.given.profit':
      'Sche in’interpresa fa x toc, ha ella il gudogn {f} en francs. I vala {fp}. {ask, select, x {Tar tge dumber da toc è il gudogn il pli grond?} other {Quant grond è il pli grond gudogn?}}',
    'calc.optimize.prompt.fence':
      'Cun {L} m ladretg vegn ina clostra rectangulara tar ina lunga mir cunfinada. La mir furma ina vart, il ladretg las autras trais. {ask, select, x {Quant lungas ston las duas varts transversalas a la mir esser, che la surfatscha saja la pli gronda?} y {Quant lunga daventa la vart lung la mir, cura che la surfatscha è la pli gronda?} other {Quant gronda è la pli gronda surfatscha pussaivla?}}',
    'calc.optimize.prompt.rect':
      'In plantim rectangular duai avair in perimeter da {P} m. {ask, select, side {Quant lunga sto ina vart esser, che la surfatscha saja la pli gronda?} other {Quant gronda è la pli gronda surfatscha pussaivla?}}',
    'calc.optimize.prompt.box':
      'Or d’in carton quadrat da {a} cm lunghezza da vart duai vegnir fatga ina scatla averta. Per quai taglias ti or tar mintga chantun in quadrat cun la vart x e faldas ensi ils rands. {ask, select, x {Quant grond sto x esser, che il volumen saja il pli grond?} base {Quant lunga è la vart da basa da la scatla cun il pli grond volumen?} other {Quant grond è il pli grond volumen pussaivel?}}',
    'calc.optimize.prompt.can':
      'Ina dosa serrada en furma d’in cilinder duai cuntegnair {V} cm³. Uschia duai vegnir duvrada il main pussaivel tola. {ask, select, r {Quant grond è lura il radius?} h {Quant auta è lura la dosa?} other {Quant gronda è lura la surfatscha?}}',
    'calc.optimize.details.can':
      'Ti dastgas duvrar la calculatura. {ask, select, area {Arrunda sin ina decimala.} other {Arrunda sin duas decimalas.}}',
    'calc.optimize.prompt.profit':
      'Ina interpresa po vender x toc d’in product al pretsch da {p} francs il toc. Ils cuosts èn {K} francs. {ask, select, x {Tar tge dumber da toc è il gudogn il pli grond?} price {Tge pretsch il toc tutga tar il pli grond gudogn?} other {Quant grond è il pli grond gudogn?}}',
    'calc.optimize.step.given-zero': 'Tar il maximum è la tangenta orizontala: {fp}.',
    'calc.optimize.step.box-roots': 'Las soluziuns:',
    'calc.optimize.step.linear-root': 'Schlia tenor x:',
    'calc.optimize.step.given-max':
      '{ctx, select, box {Tar las ravuglas è il volumen 0, danter positiv. Pia è la soluziun endadens il maximum.} other {La segunda derivaziun è negativa: Quai è in maximum.}}',
    'calc.optimize.step.value': 'La pli gronda valur:',
    'calc.optimize.result.given.box': '{ask, select, x {x = {x} cm} other {V = {v} cm³}}',
    'calc.optimize.result.given.fence': '{ask, select, x {x = {x} m} other {A = {v} m²}}',
    'calc.optimize.result.given.profit': '{ask, select, x {{x} toc} other {{v} fr.}}',
    'calc.optimize.step.fence-target':
      'Tschertgada è la pli gronda surfatscha A = x · y. Qua è x la vart transversala a la mir ed y la vart lung la mir.',
    'calc.optimize.step.fence-condition':
      'Cundiziun secundara: Il ladretg da {L} m furma duas giadas la vart x ed ina giada la vart y.',
    'calc.optimize.step.function':
      'Messa en dat quai ina funcziun cun mo ina variabla, cun ses sectur da definiziun:',
    'calc.optimize.step.derive': 'Derivar, metter egal a 0 e controllar:',
    'calc.optimize.step.other': 'L’autra vart e la surfatscha:',
    'calc.optimize.result.fence': '{ask, select, x {x = {x} m} y {y = {y} m} other {A = {A} m²}}',
    'calc.optimize.step.rect-target':
      'Tschertgada è la pli gronda surfatscha A = x · y d’in rectangul cun las varts x ed y.',
    'calc.optimize.step.rect-condition': 'Cundiziun secundara: Il perimeter è {P} m.',
    'calc.optimize.step.square': 'Era l’autra vart è {s} m: Il meglier rectangul è in quadrat.',
    'calc.optimize.result.rect': '{ask, select, side {{s} m} other {A = {A} m²}}',
    'calc.optimize.step.box-sides':
      'La surfatscha da basa è in quadrat cun la vart {a} − 2x, perquai che tar mintga chant van a perder dus chantuns. L’autezza è x.',
    'calc.optimize.result.box': '{ask, select, x {x = {x} cm} base {{b} cm} other {V = {V} cm³}}',
    'calc.optimize.step.can-target':
      'Tschertgada è la pli pitschna surfatscha A: dus tschertgels ed il mantè. Dal volumen fix resulta h:',
    'calc.optimize.step.can-r': 'Il radius, cun la calculatura:',
    'calc.optimize.step.can-h': 'Autezza e surfatscha:',
    'calc.optimize.result.can': '{ask, select, r {r ≈ {r} cm} h {h ≈ {h} cm} other {A ≈ {A} cm²}}',
    'calc.optimize.step.revenue': 'L’entrada è dumber da toc giadas pretsch:',
    'calc.optimize.step.profit-function': 'Il gudogn è l’entrada main ils cuosts:',
    'calc.optimize.step.profit-values': 'Pretsch e gudogn tar quest dumber da toc:',
    'calc.optimize.result.profit':
      '{ask, select, x {{x} toc} price {{p} fr. il toc} other {{G} fr.}}',
    'calc.optimize.hint.zero': 'Metta la derivaziun egala a 0 e schlia tenor x.',
    'calc.optimize.hint.question':
      '{ask, select, x {Dumandà è il lieu x.} other {Dumandada è la pli gronda valur: Metta x en la funcziun.}}',
    'calc.optimize.hint.fence':
      'Il ladretg furma mo trais varts: 2x + y è la lunghezza dal ladretg.',
    'calc.optimize.hint.rect': 'Il perimeter è 2x + 2y. Exprimescha y tras x.',
    'calc.optimize.hint.box':
      'La vart da basa è la vart dal carton main duas giadas x, l’autezza è x. Il volumen è surfatscha da basa giadas autezza.',
    'calc.optimize.hint.can': 'Surfatscha: dus tschertgels ed il mantè, A = 2πr² + 2πrh.',
    'calc.optimize.hint.can-h':
      'Exprimescha h tras r cun il volumen V = πr²h. Lura deriva tenor r.',
    'calc.optimize.hint.profit': 'Gudogn = entrada − cuosts, ed entrada = dumber da toc · pretsch.',
    'calc.optimize.hint.recipe':
      'Scriva la grondezza da scopo, maina ella cun la cundiziun secundara sin ina variabla, deriva e metta egal a 0.',
    'calc.optimize.feedback.second-variable':
      'Lai la dumonda anc ina giada: Dumandada è in’autra grondezza. Metta tes x e quinta ella.',
    'calc.optimize.feedback.constraint-slip':
      'La vart da basa è {a} − 2x, betg {a} − x: Tar mintga chant tagliais ti or in quadrat da tuttas duas varts.',
    'calc.optimize.feedback.perimeter-sides':
      '{kind, select, fence {Il ladretg furma trais varts: duas giadas x ed ina giada y, pia è 2x + y la lunghezza dal ladretg.} other {Il perimeter ha quatter varts: 2x + 2y. La mesadad è x + y.}}',
    'calc.optimize.feedback.surface-missing-lid':
      'Ina dosa serrada ha dus tschertgels, fund e tgapitsch, ultra da quai il mantè: A = 2πr² + 2πrh.',
    'calc.optimize.lesson.recipe':
      'Uschia procedas ti: Scriva, tge che duai daventar grond u pitschen (grondezza da scopo). Cun la cundiziun secundara daventa quai ina funcziun cun ina variabla. Inditgescha il sectur da definiziun. Lura è quai ina discussiun da curva: Nua è il maximum local u il minimum local?',
    'calc.optimize.lesson.question':
      'A la fin: Respunda a la dumonda. Savens n’è betg dumandà x, mabain il volumen, la surfatscha u l’autra vart. Controlla era las ravuglas dal sectur da definiziun.',

    'calc.curves.summary.h-monotony': 'Crescher e sa sbassar',
    'calc.curves.summary.monotony':
      'Sche la derivaziun è positiva, crescha f. Sch’ella è negativa, sa sbassa f. Nua ch’ella è 0, è la tangenta orizontala: in punct stazionar.',
    'calc.curves.summary.tex.flat': 'orizontala',
    'calc.curves.summary.picture':
      'f(x) = x³ − 6x² + 9x + 1 cun maximum local H, punct da volta W e minimum local T.',
    'calc.curves.summary.h-extrema': 'Maximums e minimums locals',
    'calc.curves.summary.extrema':
      'Candidats èn las soluziuns da f′(x) = 0. Sche la segunda derivaziun è là negativa, è quai in maximum local (curva a dretga), sch’ella è positiva, in minimum local (curva a sanestra). La valur y dat f.',
    'calc.curves.summary.sign-change':
      'Sche la segunda derivaziun è 0, decida il change dal segn da f′: da plus a minus in maximum local, da minus a plus in minimum local, senza change in punct da sella.',
    'calc.curves.summary.global':
      'In maximum local è mo localmain il pli aut punct. Sin in interval cumpareglias ti era las valurs tar las ravuglas.',
    'calc.curves.summary.h-inflection': 'Puncts da volta',
    'calc.curves.summary.inflection':
      'Tar il punct da volta mida il grafic d’ina curva a sanestra (convexa) ad ina curva a dretga (concava) u l’invers. La segunda derivaziun è là 0 e change il segn. Sch’era f′ = 0, è quai in punct da sella.',
    'calc.curves.summary.tex.and-change': 'cun change dal segn',
    'calc.curves.summary.h-optimize': 'Problems d’optimaziun',
    'calc.curves.summary.recipe':
      'Scriver la grondezza da scopo, manar ella cun la cundiziun secundara sin ina variabla, inditgar il sectur da definiziun, derivar e metter egal a 0, controllar maximum u minimum (era las ravuglas), lura respunder a la dumonda.',
    'calc.curves.summary.word.stationary': 'punct stazionar',
    'calc.curves.summary.word.stationary.meaning':
      'In lieu cun f′(x) = 0: La tangenta è orizontala.',
    'calc.curves.summary.word.extremum': 'extrem',
    'calc.curves.summary.word.extremum.meaning':
      'In maximum local u in minimum local: pli aut u pli bass che ils puncts en vegnanza.',
    'calc.curves.summary.word.inflection': 'punct da volta',
    'calc.curves.summary.word.inflection.meaning':
      'Qua mida il grafic tranter curva a sanestra e curva a dretga.',
    'calc.curves.summary.word.saddle': 'punct da sella',
    'calc.curves.summary.word.saddle.meaning': 'In punct da volta cun tangenta orizontala.',
    'calc.curves.summary.word.curve': 'curva a sanestra, curva a dretga',
    'calc.curves.summary.word.curve.meaning':
      'Il grafic sa torscha a sanestra (f″ > 0, convex) u a dretga (f″ < 0, concav).',
    'calc.curves.summary.word.constraint': 'funcziun da scopo, cundiziun secundara',
    'calc.curves.summary.word.constraint.meaning':
      'La grondezza che duai daventar la pli gronda u la pli pitschna, e la cundiziun che vala.',

    'calc.curves.use.box.who': 'Tar il bricolar e l’imballar',
    'calc.curves.use.box.said':
      'Or d’in carton da 24 cm sin 24 cm vegn ina scatla averta: Tagliar or in quadrat tar mintga chantun e faldar ensi ils rands. Sche ti tagliais or 4 cm, entra il pli bler: 1024 cm³.',
    'calc.curves.use.box.cut': 'Quadrat taglià or en cm',
    'calc.curves.use.box.volume': 'Volumen',
    'calc.curves.use.garden.who': 'En curtin',
    'calc.curves.use.garden.said':
      'Per giaglinas vegn cunfinada cun 40 m ladretg ina cuorsa tar la paraid d’ina tegia. Il pli grond daventa ella cun 10 m transversal a la paraid e 20 m lung la paraid: 200 m².',
    'calc.curves.use.garden.side': 'Vart transversala a la paraid en m',
    'calc.curves.use.garden.area': 'Surfatscha',
    'calc.curves.use.can.who': 'In polimecanicher EFZ',
    'calc.curves.use.can.said':
      'Ina dosa u in tanc duai cuntegnair in volumen fix e duvrar uschè pauca tola sco pussaivel. Tar in cilinder serrà è quai il cas, cura che l’autezza è egala al diameter, per 1 liter cun in radius da var 5.4 cm.',
    'calc.curves.use.price.who': 'Ina commerziala EFZ en il commerzi al detagl',
    'calc.curves.use.price.said':
      'Sch’in product è pli char, vegn vendì main da quel. Or da pretsch, vendita e cuosts resulta ina funcziun da gudogn. Nua che sia derivaziun è 0, sa chatta il pretsch cun il pli grond gudogn.',
    'calc.curves.use.later.who': 'Pli tard en tecnica, economia e scienzas natiralas',
    'calc.curves.use.later.said':
      'Cuosts uschè pitschens sco pussaivel, retgav uschè grond sco pussaivel, ina energia en il minimum: Bleras dumondas en il studi èn problems d’optimaziun. La procedura è adina la medema: derivar, metter egal a 0, controllar.',
  },
}
