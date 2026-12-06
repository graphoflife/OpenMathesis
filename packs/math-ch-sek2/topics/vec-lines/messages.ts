/**
 * Messages of vec.lines: de-CH and en; fr-CH, it-CH and rm are translations (CLAUDE.md,
 * never ß; French NNBSP before ? ! ; and NBSP before :).
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'vec.lines.read.vector': 'Vektor {a}, {b}, {c}',
    'vec.lines.read.name': '{name} gleich',
    'vec.lines.read.point': '{name} mit den Koordinaten {a}, {b}, {c}',
    'vec.lines.read.line': '{name}: x gleich {a} plus {p} mal {v}',
    'vec.lines.step.component': '{c}-Komponente: {eq}, also {sol}.',
    'vec.lines.step.component-const':
      '{c}-Komponente: {eq}. {holds, select, true {Das stimmt für jedes t.} other {Das stimmt für kein t.}}',
    'vec.lines.step.component-direct': '{c}-Komponente: {sol}.',
    'vec.lines.step.insert-t': 'Setze t = {t} in g ein:',
    'vec.line.prompt.point-at':
      'Gegeben ist die Gerade {g}. Berechne die Koordinaten des Punktes P von g für t = {t}.',
    'vec.line.prompt.on-line': 'Gegeben ist die Gerade {g}. Liegt der Punkt {p} auf g?',
    'vec.line.option.on': 'Ja, P liegt auf g.',
    'vec.line.option.off': 'Nein, P liegt nicht auf g.',
    'vec.line.prompt.direction':
      'Die Gerade g geht durch {a} und {b}. Berechne den Richtungsvektor {ab}.',
    'vec.line.prompt.two-points':
      'Die Gerade g geht durch {a} und {b}; A ist der Stützpunkt, der Vektor von A nach B der Richtungsvektor. Berechne die Koordinaten des Punktes P von g für t = {t}.',
    'vec.line.prompt.trace':
      'Gegeben ist die Gerade {g}. Berechne die Koordinaten des Schnittpunkts S von g mit der {plane}-Ebene.',
    'vec.line.prompt.drone':
      'Eine Drohne fliegt geradlinig auf der Bahn {g} (t in Sekunden, Koordinaten in m). Nach wie vielen Sekunden ist sie im Punkt {p}?',
    'vec.line.prompt.t-at': 'Gegeben ist die Gerade {g}. Für welches t erhältst du den Punkt {p}?',
    'vec.line.step.insert': 'Setze t = {t} ein, Komponente für Komponente:',
    'vec.line.step.point': 'Der Punkt ist {p}.',
    'vec.line.step.set-equal':
      'Setze den Punkt gleich A + t · v und löse jede Komponente nach t auf.',
    'vec.line.step.on':
      '{on, select, true {Alle Komponenten passen zum selben t: P liegt auf g.} other {Kein t passt zu allen drei Komponenten: P liegt nicht auf g.}}',
    'vec.line.step.direction':
      'Der Richtungsvektor geht von A nach B: Endpunkt minus Anfangspunkt.',
    'vec.line.step.vector': 'Also {v}.',
    'vec.line.step.line-ab': 'Mit A als Stützpunkt: {g}.',
    'vec.line.step.trace-zero': 'In der {plane}-Ebene ist {c} = 0.',
    'vec.line.step.trace-solve': '{eq}, also {sol}.',
    'vec.line.step.which-t': 'Alle drei Komponenten geben t = {t}.',
    'vec.line.hint.walk': 'Starte bei A und gehe t-mal den Vektor v.',
    'vec.line.hint.insert': 'Rechne A + {t} · v, Komponente für Komponente.',
    'vec.line.hint.set-equal': 'Setze den Punkt gleich A + t · v.',
    'vec.line.hint.one-t': 'Löse eine Komponente nach t auf und prüfe die anderen mit diesem t.',
    'vec.line.hint.direction': 'Der Richtungsvektor zeigt von A nach B.',
    'vec.line.hint.end-minus-start': 'Rechne B − A: Endpunkt minus Anfangspunkt.',
    'vec.line.hint.trace': 'In der {plane}-Ebene ist die Koordinate {c} gleich 0.',
    'vec.line.hint.trace-solve': 'Löse {eq} nach t auf und setze t in g ein.',
    'vec.line.feedback.first-only':
      'Du hast t nur bei der ersten Komponente eingesetzt. Jede Komponente bekommt t · v, auch y und z.',
    'vec.line.feedback.sum':
      'Du hast A und B addiert. Der Vektor von A nach B ist B − A: Endpunkt minus Anfangspunkt.',
    'vec.line.feedback.plane-sign': 'Achte auf das Vorzeichen: Aus {eq} folgt {sol}.',
    'vec.line.lesson.walk':
      'Eine Gerade im Raum ist ein Weg: Du startest beim Stützpunkt A, der Richtungsvektor v ist ein Schritt. Mit t = 3 gehst du drei Schritte, mit negativem t rückwärts. Alle Punkte, die du so erreichst, bilden die Gerade {g}.',
    'vec.line.lesson.components':
      'Jede Komponente bekommt t · v: x = 1 + 2t, y = 2 − t, z = 4 + 2t. Für t = 3 gibt das den Punkt (7 | −1 | 10).',
    'vec.line.lesson.table':
      'Für t = 0, 1, 2, 3 liegen die Punkte in gleichen Schritten: Jeder Schritt ist {v}. Die Tabelle zeigt nur einige Punkte; die Gerade besteht aus allen t.',
    'vec.line.lesson.two-points':
      'Durch zwei Punkte A und B geht genau eine Gerade: Nimm A als Stützpunkt und den Vektor von A nach B, also B − A, als Richtungsvektor. Dann ist t = 0 der Punkt A und t = 1 der Punkt B.',
    'vec.line.lesson.practice': 'Jetzt du.',
    'vec.line.position.prompt.factor': 'Für die Vektoren {v} und {w} gilt w = k · v. Bestimme k.',
    'vec.line.position.prompt.parallel': 'Sind die Richtungsvektoren {v} und {w} parallel?',
    'vec.line.position.option.parallel': 'Ja, sie sind parallel.',
    'vec.line.position.option.not-parallel': 'Nein, sie sind nicht parallel.',
    'vec.line.position.prompt.case': 'Wie liegen die Geraden {g} und {h} zueinander?',
    'vec.line.position.option.case':
      '{case, select, intersect {Sie schneiden sich.} skew {Sie sind windschief.} parallel {Sie sind parallel.} other {Sie sind identisch.}}',
    'vec.line.position.prompt.meet':
      'Die Geraden {g} und {h} schneiden sich. Berechne die Koordinaten des Schnittpunkts S.',
    'vec.line.position.step.compare': 'Vergleiche zuerst die Richtungsvektoren.',
    'vec.line.position.step.parallel':
      'w ist ein Vielfaches von v, mit k = {k}: Die Richtungen sind parallel.',
    'vec.line.position.step.not-parallel':
      'v und w sind keine Vielfachen voneinander: Die Richtungen sind nicht parallel.',
    'vec.line.position.step.ratios':
      'Die Quotienten der Komponenten von w und v sind nicht alle gleich: {list}.',
    'vec.line.position.step.point-test':
      'Liegt der Stützpunkt B von h auf g? Setze B gleich A + t · v.',
    'vec.line.position.step.system': 'Setze g und h gleich: drei Gleichungen für t und s.',
    'vec.line.position.step.first-two':
      'Die Gleichungen I und II legen t und s nicht fest; nimm die Gleichung III dazu.',
    'vec.line.position.step.solve': 'Aus {e1} und {e2} folgt {t} und {s}.',
    'vec.line.position.step.check':
      'Probe in {e}: links {lhs}, rechts {rhs}. {fits, select, true {Das passt.} other {Das passt nicht.}}',
    'vec.line.position.step.case':
      '{case, select, intersect {Also schneiden sich die Geraden.} skew {Kein Schnittpunkt und keine parallelen Richtungen: Die Geraden sind windschief.} parallel {B liegt nicht auf g: Die Geraden sind echt parallel.} other {B liegt auf g: Die Geraden sind identisch.}}',
    'vec.line.position.step.point': 'Der Schnittpunkt ist {p}.',
    'vec.line.position.hint.multiple':
      'Parallel heisst: Ein Vektor ist ein Vielfaches des anderen.',
    'vec.line.position.hint.ratios':
      'Teile jede Komponente von w durch die passende von v: Kommt immer dasselbe heraus?',
    'vec.line.position.hint.compare': 'Vergleiche zuerst die Richtungsvektoren.',
    'vec.line.position.hint.method':
      'Parallel: Prüfe, ob B auf g liegt. Nicht parallel: Setze g und h gleich, löse zwei Gleichungen und prüfe die dritte.',
    'vec.line.position.hint.system': 'Setze g und h gleich: drei Gleichungen mit t und s.',
    'vec.line.position.hint.solve-check':
      'Löse zwei Gleichungen nach t und s auf, prüfe die dritte und setze t in g ein.',
    'vec.line.position.hint.third':
      'Die Gleichungen I und II legen t und s hier nicht fest: Nimm die Gleichung III dazu.',
    'vec.line.position.feedback.parallel-for-skew':
      'Die Geraden schneiden sich nicht, aber ihre Richtungen sind nicht parallel. Solche Geraden heissen windschief; das gibt es nur im Raum.',
    'vec.line.position.feedback.parallel-as-identical':
      'Die Richtungen sind parallel, das stimmt. Prüfe noch, ob B auf g liegt: Er liegt nicht darauf, also sind die Geraden echt parallel.',
    'vec.line.position.feedback.wrong-parameter':
      'Pass auf: t gehört zu g, s gehört zu h. Setze t = {t} in g ein (oder s = {s} in h).',
    'vec.line.position.lesson.cases':
      'Zwei Geraden im Raum können sich schneiden, parallel sein, identisch sein oder windschief: Sie schneiden sich nicht und sind trotzdem nicht parallel, wie eine Kante am Boden und eine Kante an der Decke eines Würfels.',
    'vec.line.position.lesson.method':
      'Vergleiche zuerst die Richtungsvektoren. Sind sie parallel, entscheidet ein Punkt: identisch oder parallel. Sonst setze g und h gleich: drei Gleichungen, zwei Unbekannte. Zwei Gleichungen bestimmen t und s, die dritte prüft. Passt sie, schneiden sich die Geraden; sonst sind sie windschief.',
    'vec.line.position.lesson.practice': 'Jetzt du.',
    'vec.plane.read.left': 'a x plus b y plus c z gleich {d}',
    'vec.plane.read.cross': 'n gleich AB kreuz AC',
    'vec.plane.prompt.d':
      'Die Ebene E hat den Normalenvektor {n} und geht durch {p}. Bestimme d in {e}.',
    'vec.plane.prompt.in': 'Liegt der Punkt {p} in der Ebene {e}?',
    'vec.plane.option.in': 'Ja, P liegt in E.',
    'vec.plane.option.out': 'Nein, P liegt nicht in E.',
    'vec.plane.prompt.intercept': 'Gegeben ist die Ebene {e}. Wo schneidet sie die {axis}-Achse?',
    'vec.plane.prompt.left':
      'Eine Ebene E schneidet die Koordinatenachsen in {p}, {q} und {r}. Ihre Gleichung hat die Form {form}. Gib die linke Seite an.',
    'vec.plane.prompt.normal':
      'Die Ebene E geht durch {a}, {b} und {c}. Berechne den Normalenvektor {n}.',
    'vec.plane.prompt.d3':
      'Die Ebene E geht durch {a}, {b} und {c}. Mit {n} hat sie die Gleichung n₁x + n₂y + n₃z = d. Bestimme d.',
    'vec.plane.prompt.roof':
      'Eine Dachfläche liegt in der Ebene durch {a}, {b} und {c} (Koordinaten in m). Mit {n} hat die Ebene die Gleichung n₁x + n₂y + n₃z = d. Bestimme d.',
    'vec.plane.step.d': 'P liegt in E, also ist d = n · P:',
    'vec.plane.step.equation': 'Die Ebene ist {e}.',
    'vec.plane.step.insert': 'Setze P in die linke Seite ein:',
    'vec.plane.step.in':
      '{in, select, true {Der Wert ist {value}, also gleich d: P liegt in E.} other {Der Wert ist {value}, nicht {d}: P liegt nicht in E.}}',
    'vec.plane.step.axis': 'Auf der {axis}-Achse ist {o1} = 0 und {o2} = 0.',
    'vec.plane.step.intercept': 'Es bleibt {eq}, also {sol}.',
    'vec.plane.step.left-insert':
      'Setze die drei Achsenpunkte in ax + by + cz = d ein; jeder gibt einen Koeffizienten.',
    'vec.plane.step.coefficient': '{eq}, also {sol}.',
    'vec.plane.step.spans': 'Zwei Vektoren in der Ebene: {ab} und {ac}.',
    'vec.plane.step.cross': 'Das Vektorprodukt steht senkrecht auf beiden:',
    'vec.plane.step.normal': 'Also {n}.',
    'vec.plane.step.d-from-a': 'A liegt in E, also ist d = n · A:',
    'vec.plane.step.check-bc': 'Probe: B gibt {b}, C gibt {c}, beide gleich d.',
    'vec.plane.hint.point-fits': 'Jeder Punkt der Ebene erfüllt die Gleichung, also auch P.',
    'vec.plane.hint.dot': 'Rechne d = n · P: drei Produkte, dann addieren.',
    'vec.plane.hint.insert': 'Setze die Koordinaten von P in die linke Seite ein.',
    'vec.plane.hint.compare': 'Vergleiche den Wert mit {d}.',
    'vec.plane.hint.axis': 'Auf der {axis}-Achse sind die beiden anderen Koordinaten 0.',
    'vec.plane.hint.divide': 'Rechne {d} : {a}.',
    'vec.plane.hint.left': 'Ein Achsenpunkt wie (p | 0 | 0) erfüllt a · p = d.',
    'vec.plane.hint.left-insert': 'Teile d = {d} durch jeden Achsenabschnitt: Das gibt a, b und c.',
    'vec.plane.hint.spans': 'Bilde die Vektoren von A nach B und von A nach C.',
    'vec.plane.hint.cross':
      'Rechne das Vektorprodukt mit dem Schema; die mittlere Komponente hat das umgekehrte Vorzeichenmuster.',
    'vec.plane.hint.normal-first': 'Berechne zuerst den Normalenvektor n = AB × AC.',
    'vec.plane.hint.d-from-a': 'Setze dann A ein: d = n · A.',
    'vec.plane.feedback.wrong-sign':
      'd ist n · P für einen Punkt P der Ebene, ohne Vorzeichenwechsel: Der Punkt erfüllt die Gleichung so, wie sie dasteht.',
    'vec.plane.feedback.forgot-component':
      'Das Skalarprodukt hat drei Produkte: Auch die z-Komponenten gehören dazu.',
    'vec.plane.feedback.middle-sign':
      'Achte auf die mittlere Komponente des Vektorprodukts: Sie ist u₃w₁ − u₁w₃, das Vorzeichenmuster ist + − +.',
    'vec.plane.feedback.coefficient':
      'Koeffizient und Achsenabschnitt sind nicht dasselbe: Auf der x-Achse gilt a · x = d, also x = d : a.',
    'vec.plane.lesson.normal':
      'Eine Ebene ist flach, weil jeder Schritt in ihr senkrecht zum Normalenvektor n steht. Deshalb gibt n · X für jeden Punkt X der Ebene dieselbe Zahl d. Beispiel: {e}, mit n = (2 | −1 | 2). Ein Punkt liegt in E, wenn er beim Einsetzen d ergibt.',
    'vec.plane.lesson.three-points':
      'Durch drei Punkte, die nicht auf einer Geraden liegen, geht genau eine Ebene. Die Vektoren AB und AC liegen in ihr; ihr Vektorprodukt AB × AC steht senkrecht auf beiden und ist ein Normalenvektor. Dann gibt A die Zahl d.',
    'vec.plane.lesson.practice': 'Jetzt du.',
    'vec.plane.intersect.prompt.t':
      'Die Gerade {g} schneidet die Ebene {e}. Bestimme den Parameter t des Schnittpunkts.',
    'vec.plane.intersect.prompt.point':
      'Berechne die Koordinaten des Schnittpunkts S der Geraden {g} mit der Ebene {e}.',
    'vec.plane.intersect.prompt.light':
      'Ein Lichtstrahl verläuft entlang {g} und trifft eine Glasscheibe in der Ebene {e}. Berechne die Koordinaten des Auftreffpunkts S.',
    'vec.plane.intersect.prompt.distance':
      'Berechne den Abstand des Punktes {p} von der Ebene {e}.',
    'vec.plane.intersect.prompt.distance-rounded':
      'Berechne den Abstand des Punktes {p} von der Ebene {e}. Runde auf zwei Dezimalen.',
    'vec.plane.intersect.prompt.angle':
      'Berechne den Winkel zwischen der Geraden {g} und der Ebene {e} in Grad. Runde auf zwei Dezimalen.',
    'vec.plane.intersect.step.insert': 'Setze die Komponenten von g in die Ebenengleichung ein:',
    'vec.plane.intersect.step.collect': 'Fasse zusammen und löse nach t auf:',
    'vec.plane.intersect.step.point': 'Der Schnittpunkt ist {p}.',
    'vec.plane.intersect.step.hesse': 'Der Abstand mit der Hesseschen Normalform:',
    'vec.plane.intersect.step.norm': 'Die Länge des Normalenvektors:',
    'vec.plane.intersect.step.numerator': 'Setze P in ax + by + cz − d ein und nimm den Betrag:',
    'vec.plane.intersect.step.distance': 'Der Abstand ist {value} : {norm} = {result}.',
    'vec.plane.intersect.step.distance-rounded': 'Der Abstand ist {value} : {norm} ≈ {result}.',
    'vec.plane.intersect.step.sin': 'Für den Winkel φ zwischen Gerade und Ebene gilt:',
    'vec.plane.intersect.step.dot': 'Das Skalarprodukt, mit Betrag:',
    'vec.plane.intersect.step.norms': 'Die Längen:',
    'vec.plane.intersect.step.arcsin': 'Einsetzen und mit arcsin auflösen:',
    'vec.plane.intersect.step.angle': 'Der Winkel ist etwa {phi}°.',
    'vec.plane.intersect.hint.insert':
      'Setze die Komponenten von g für x, y und z in die Ebenengleichung ein.',
    'vec.plane.intersect.hint.solve': 'Du erhältst eine Gleichung in t: n · A + t · (n · v) = d.',
    'vec.plane.intersect.hint.hesse': 'Abstand = |ax₀ + by₀ + cz₀ − d| geteilt durch |n|.',
    'vec.plane.intersect.hint.norm': 'Die Länge des Normalenvektors ist |n| = √(a² + b² + c²).',
    'vec.plane.intersect.hint.sin': 'Für Gerade und Ebene gilt sin φ = |n · v| : (|n| · |v|).',
    'vec.plane.intersect.hint.arcsin': 'Rechne φ mit arcsin, der Taschenrechner im Grad-Modus.',
    'vec.plane.intersect.feedback.t-sign':
      'Achte auf das Vorzeichen: Aus n · A + t · (n · v) = d folgt t = (d − n · A) : (n · v), hier t = {t}.',
    'vec.plane.intersect.feedback.no-norm':
      'Du musst noch durch |n| teilen: Der Betrag allein ist |n|-mal zu gross.',
    'vec.plane.intersect.feedback.norm-squared':
      '|n| ist eine Länge: Teile durch √(a² + b² + c²), nicht durch a² + b² + c².',
    'vec.plane.intersect.feedback.d-forgotten': 'Ziehe d ab: Der Zähler ist |ax₀ + by₀ + cz₀ − d|.',
    'vec.plane.intersect.feedback.angle-to-normal':
      'Das ist der Winkel zum Normalenvektor. Der Winkel zur Ebene ist 90° minus dieser Winkel: Nimm sin statt cos.',
    'vec.plane.intersect.lesson.insert':
      'Eine Gerade trifft eine Ebene dort, wo ihre Punkte die Ebenengleichung erfüllen. Setze x, y und z der Geraden ein: Du erhältst eine einzige Gleichung in t. Ihre Lösung gibt den Schnittpunkt.',
    'vec.plane.intersect.lesson.distance':
      'Den Abstand eines Punktes P von der Ebene ax + by + cz = d gibt die Hessesche Normalform: Setze P in ax + by + cz − d ein, nimm den Betrag und teile durch die Länge |n| des Normalenvektors.',
    'vec.plane.intersect.lesson.practice': 'Jetzt du.',
    'vec.lines.summary.h-line': 'Geraden in Parameterform',
    'vec.lines.summary.line':
      'Stützpunkt A und Richtungsvektor v: Jedes t gibt einen Punkt der Geraden. Durch A und B: v = B − A.',
    'vec.lines.summary.h-position': 'Lage zweier Geraden',
    'vec.lines.summary.position':
      'Richtungen parallel: ein Punkt entscheidet, identisch oder parallel. Sonst g und h gleichsetzen: Zwei Gleichungen bestimmen t und s, die dritte prüft. Passt sie, schneiden sich die Geraden, sonst sind sie windschief.',
    'vec.lines.summary.h-plane': 'Ebenen in Koordinatenform',
    'vec.lines.summary.plane':
      'Der Normalenvektor n = (a | b | c) steht senkrecht auf der Ebene. Aus drei Punkten: n = AB × AC, dann d = n · A.',
    'vec.lines.summary.h-intersect': 'Schnittpunkt, Abstand, Winkel',
    'vec.lines.summary.distance':
      'Abstand Punkt–Ebene mit der Hesseschen Normalform; der Winkel Gerade–Ebene mit sin, nicht cos.',
    'vec.lines.summary.word.line': 'Gerade',
    'vec.lines.summary.word.line.meaning': 'Alle Punkte A + t · v, für jedes t.',
    'vec.lines.summary.word.support': 'Stützpunkt',
    'vec.lines.summary.word.support.meaning': 'Der Punkt A der Geraden für t = 0.',
    'vec.lines.summary.word.direction': 'Richtungsvektor',
    'vec.lines.summary.word.direction.meaning': 'Der Vektor v, ein Schritt entlang der Geraden.',
    'vec.lines.summary.word.skew': 'windschief',
    'vec.lines.summary.word.skew.meaning':
      'Zwei Geraden ohne Schnittpunkt, die nicht parallel sind.',
    'vec.lines.summary.word.plane': 'Ebene',
    'vec.lines.summary.word.plane.meaning': 'Alle Punkte mit ax + by + cz = d (Koordinatenform).',
    'vec.lines.summary.word.normal': 'Normalenvektor',
    'vec.lines.summary.word.normal.meaning': '(a | b | c), senkrecht auf der Ebene.',
    'vec.lines.summary.word.intercept': 'Achsenabschnitt',
    'vec.lines.summary.word.intercept.meaning':
      'Wo die Ebene eine Achse schneidet, etwa x = d : a.',
    'vec.lines.summary.word.hesse': 'Hessesche Normalform',
    'vec.lines.summary.word.hesse.meaning':
      'Die Ebenengleichung geteilt durch |n|; sie gibt Abstände.',
    'vec.lines.use.drone.who': 'Eine Hobby-Pilotin mit Drohne',
    'vec.lines.use.drone':
      'Meine Drohne startet im Punkt (0 | 0 | 2) und fliegt geradeaus Richtung (40 | 30 | 14), Koordinaten in m. Ihre Bahn ist die Gerade (0 | 0 | 2) + t · (40 | 30 | 12). Ob sie über das Hausdach kommt, sagt der Schnittpunkt dieser Geraden mit der Dachebene.',
    'vec.lines.use.drone.time': 'Parameter t',
    'vec.lines.use.drone.x': 'x-Koordinate',
    'vec.lines.use.drone.y': 'y-Koordinate',
    'vec.lines.use.drone.z': 'Höhe z',
    'vec.lines.use.geomatics.who': 'Eine Geomatikerin in Ausbildung',
    'vec.lines.use.geomatics':
      'Auf der Baustelle setze ich Punkte ab, wo eine Laserlinie auf eine geplante Fläche trifft. Rechnerisch ist das der Schnittpunkt einer Geraden mit einer Ebene.',
    'vec.lines.use.roof.who': 'Ein Zeichner Fachrichtung Architektur',
    'vec.lines.use.roof':
      'Eine Dachfläche ist durch drei Punkte gegeben. Mit dem Vektorprodukt bekomme ich ihren Normalenvektor und damit die Neigung und die Winkel zu Kanten und Firsten.',
    'vec.lines.use.graphics.who': 'Eine Informatikstudentin',
    'vec.lines.use.graphics':
      'In 3D-Grafik und Spielen trifft ein Strahl eine Fläche: Der Computer rechnet Millionen Mal t = (d − n · A) : (n · v). Das ist genau der Schnittpunkt Gerade–Ebene.',
  },
  'fr-CH': {
    'vec.lines.read.vector': 'vecteur {a}, {b}, {c}',
    'vec.lines.read.name': '{name} égale',
    'vec.lines.read.point': '{name} de coordonnées {a}, {b}, {c}',
    'vec.lines.read.line': '{name} : x égale {a} plus {p} fois {v}',
    'vec.lines.step.component': 'Composante {c} : {eq}, donc {sol}.',
    'vec.lines.step.component-const':
      'Composante {c} : {eq}. {holds, select, true {C’est vrai pour tout t.} other {C’est faux pour tout t.}}',
    'vec.lines.step.component-direct': 'Composante {c} : {sol}.',
    'vec.lines.step.insert-t': 'Remplace t par {t} dans g :',
    'vec.line.prompt.point-at':
      'On donne la droite {g}. Calcule les coordonnées du point P de g pour t = {t}.',
    'vec.line.prompt.on-line': 'On donne la droite {g}. Le point {p} est-il sur g ?',
    'vec.line.option.on': 'Oui, P est sur g.',
    'vec.line.option.off': 'Non, P n’est pas sur g.',
    'vec.line.prompt.direction':
      'La droite g passe par {a} et {b}. Calcule le vecteur directeur {ab}.',
    'vec.line.prompt.two-points':
      'La droite g passe par {a} et {b} ; A est le point d’appui, le vecteur de A à B est le vecteur directeur. Calcule les coordonnées du point P de g pour t = {t}.',
    'vec.line.prompt.trace':
      'On donne la droite {g}. Calcule les coordonnées du point d’intersection S de g avec le plan {plane}.',
    'vec.line.prompt.drone':
      'Un drone vole en ligne droite sur la trajectoire {g} (t en secondes, coordonnées en m). Après combien de secondes est-il au point {p} ?',
    'vec.line.prompt.t-at': 'On donne la droite {g}. Pour quel t obtiens-tu le point {p} ?',
    'vec.line.step.insert': 'Remplace t par {t}, composante par composante :',
    'vec.line.step.point': 'Le point est {p}.',
    'vec.line.step.set-equal': 'Égale le point à A + t · v et résous chaque composante en t.',
    'vec.line.step.on':
      '{on, select, true {Toutes les composantes donnent le même t : P est sur g.} other {Aucun t ne convient aux trois composantes : P n’est pas sur g.}}',
    'vec.line.step.direction':
      'Le vecteur directeur va de A à B : point d’arrivée moins point de départ.',
    'vec.line.step.vector': 'Donc {v}.',
    'vec.line.step.line-ab': 'Avec A comme point d’appui : {g}.',
    'vec.line.step.trace-zero': 'Dans le plan {plane}, {c} = 0.',
    'vec.line.step.trace-solve': '{eq}, donc {sol}.',
    'vec.line.step.which-t': 'Les trois composantes donnent t = {t}.',
    'vec.line.hint.walk': 'Pars de A et avance t fois le vecteur v.',
    'vec.line.hint.insert': 'Calcule A + {t} · v, composante par composante.',
    'vec.line.hint.set-equal': 'Égale le point à A + t · v.',
    'vec.line.hint.one-t': 'Résous une composante en t et vérifie les autres avec ce t.',
    'vec.line.hint.direction': 'Le vecteur directeur va de A vers B.',
    'vec.line.hint.end-minus-start': 'Calcule B − A : point d’arrivée moins point de départ.',
    'vec.line.hint.trace': 'Dans le plan {plane}, la coordonnée {c} vaut 0.',
    'vec.line.hint.trace-solve': 'Résous {eq} en t et remplace t dans g.',
    'vec.line.feedback.first-only':
      'Tu n’as remplacé t que dans la première composante. Chaque composante reçoit t · v, y et z aussi.',
    'vec.line.feedback.sum':
      'Tu as additionné A et B. Le vecteur de A à B est B − A : point d’arrivée moins point de départ.',
    'vec.line.feedback.plane-sign': 'Attention au signe : de {eq} découle {sol}.',
    'vec.line.lesson.walk':
      'Une droite dans l’espace est un chemin : tu pars du point d’appui A, le vecteur directeur v est un pas. Avec t = 3, tu fais trois pas ; avec un t négatif, tu recules. Tous les points ainsi atteints forment la droite {g}.',
    'vec.line.lesson.components':
      'Chaque composante reçoit t · v : x = 1 + 2t, y = 2 − t, z = 4 + 2t. Pour t = 3, cela donne le point (7 | −1 | 10).',
    'vec.line.lesson.table':
      'Pour t = 0, 1, 2, 3, les points sont espacés régulièrement : chaque pas est {v}. Le tableau ne montre que quelques points ; la droite est formée de tous les t.',
    'vec.line.lesson.two-points':
      'Par deux points A et B passe exactement une droite : prends A comme point d’appui et le vecteur de A à B, soit B − A, comme vecteur directeur. Alors t = 0 donne le point A et t = 1 le point B.',
    'vec.line.lesson.practice': 'À toi.',
    'vec.line.position.prompt.factor': 'Pour les vecteurs {v} et {w}, on a w = k · v. Détermine k.',
    'vec.line.position.prompt.parallel': 'Les vecteurs directeurs {v} et {w} sont-ils parallèles ?',
    'vec.line.position.option.parallel': 'Oui, ils sont parallèles.',
    'vec.line.position.option.not-parallel': 'Non, ils ne sont pas parallèles.',
    'vec.line.position.prompt.case': 'Quelle est la position relative des droites {g} et {h} ?',
    'vec.line.position.option.case':
      '{case, select, intersect {Elles se coupent.} skew {Elles sont gauches.} parallel {Elles sont parallèles.} other {Elles sont confondues.}}',
    'vec.line.position.prompt.meet':
      'Les droites {g} et {h} se coupent. Calcule les coordonnées du point d’intersection S.',
    'vec.line.position.step.compare': 'Compare d’abord les vecteurs directeurs.',
    'vec.line.position.step.parallel':
      'w est un multiple de v, avec k = {k} : les directions sont parallèles.',
    'vec.line.position.step.not-parallel':
      'v et w ne sont pas multiples l’un de l’autre : les directions ne sont pas parallèles.',
    'vec.line.position.step.ratios':
      'Les quotients des composantes de w et de v ne sont pas tous égaux : {list}.',
    'vec.line.position.step.point-test':
      'Le point d’appui B de h est-il sur g ? Égale B à A + t · v.',
    'vec.line.position.step.system': 'Égale g et h : trois équations en t et s.',
    'vec.line.position.step.first-two':
      'Les équations I et II ne déterminent pas t et s ; ajoute l’équation III.',
    'vec.line.position.step.solve': 'De {e1} et {e2} découlent {t} et {s}.',
    'vec.line.position.step.check':
      'Vérification dans {e} : à gauche {lhs}, à droite {rhs}. {fits, select, true {Cela convient.} other {Cela ne convient pas.}}',
    'vec.line.position.step.case':
      '{case, select, intersect {Donc les droites se coupent.} skew {Pas de point d’intersection et pas de directions parallèles : les droites sont gauches (non coplanaires).} parallel {B n’est pas sur g : les droites sont strictement parallèles.} other {B est sur g : les droites sont confondues.}}',
    'vec.line.position.step.point': 'Le point d’intersection est {p}.',
    'vec.line.position.hint.multiple':
      'Parallèle signifie : un vecteur est un multiple de l’autre.',
    'vec.line.position.hint.ratios':
      'Divise chaque composante de w par la composante correspondante de v : obtiens-tu toujours le même résultat ?',
    'vec.line.position.hint.compare': 'Compare d’abord les vecteurs directeurs.',
    'vec.line.position.hint.method':
      'Parallèles : vérifie si B est sur g. Non parallèles : égale g et h, résous deux équations et vérifie la troisième.',
    'vec.line.position.hint.system': 'Égale g et h : trois équations en t et s.',
    'vec.line.position.hint.solve-check':
      'Résous deux équations en t et s, vérifie la troisième et remplace t dans g.',
    'vec.line.position.hint.third':
      'Les équations I et II ne déterminent pas ici t et s : ajoute l’équation III.',
    'vec.line.position.feedback.parallel-for-skew':
      'Les droites ne se coupent pas, mais leurs directions ne sont pas parallèles. De telles droites sont dites gauches ; cela n’existe que dans l’espace.',
    'vec.line.position.feedback.parallel-as-identical':
      'Les directions sont parallèles, c’est juste. Vérifie encore si B est sur g : il n’y est pas, donc les droites sont strictement parallèles.',
    'vec.line.position.feedback.wrong-parameter':
      'Attention : t appartient à g, s appartient à h. Remplace t par {t} dans g (ou s par {s} dans h).',
    'vec.line.position.lesson.cases':
      'Deux droites dans l’espace peuvent se couper, être parallèles, être confondues ou gauches : elles ne se coupent pas et ne sont pourtant pas parallèles, comme une arête du bas et une arête du haut d’un cube.',
    'vec.line.position.lesson.method':
      'Compare d’abord les vecteurs directeurs. S’ils sont parallèles, un point décide : confondues ou parallèles. Sinon, égale g et h : trois équations, deux inconnues. Deux équations déterminent t et s, la troisième vérifie. Si elle convient, les droites se coupent ; sinon, elles sont gauches.',
    'vec.line.position.lesson.practice': 'À toi.',
    'vec.plane.read.left': 'a x plus b y plus c z égale {d}',
    'vec.plane.read.cross': 'n égale AB produit vectoriel AC',
    'vec.plane.prompt.d':
      'Le plan E a pour vecteur normal {n} et passe par {p}. Détermine d dans {e}.',
    'vec.plane.prompt.in': 'Le point {p} est-il dans le plan {e} ?',
    'vec.plane.option.in': 'Oui, P est dans E.',
    'vec.plane.option.out': 'Non, P n’est pas dans E.',
    'vec.plane.prompt.intercept': 'On donne le plan {e}. Où coupe-t-il l’axe {axis} ?',
    'vec.plane.prompt.left':
      'Un plan E coupe les axes de coordonnées en {p}, {q} et {r}. Son équation a la forme {form}. Donne le membre de gauche.',
    'vec.plane.prompt.normal':
      'Le plan E passe par {a}, {b} et {c}. Calcule le vecteur normal {n}.',
    'vec.plane.prompt.d3':
      'Le plan E passe par {a}, {b} et {c}. Avec {n}, son équation est n₁x + n₂y + n₃z = d. Détermine d.',
    'vec.plane.prompt.roof':
      'Un pan de toit est dans le plan passant par {a}, {b} et {c} (coordonnées en m). Avec {n}, le plan a pour équation n₁x + n₂y + n₃z = d. Détermine d.',
    'vec.plane.step.d': 'P est dans E, donc d = n · P :',
    'vec.plane.step.equation': 'Le plan est {e}.',
    'vec.plane.step.insert': 'Remplace P dans le membre de gauche :',
    'vec.plane.step.in':
      '{in, select, true {La valeur est {value}, donc égale à d : P est dans E.} other {La valeur est {value}, pas {d} : P n’est pas dans E.}}',
    'vec.plane.step.axis': 'Sur l’axe {axis}, {o1} = 0 et {o2} = 0.',
    'vec.plane.step.intercept': 'Il reste {eq}, donc {sol}.',
    'vec.plane.step.left-insert':
      'Remplace les trois points des axes dans ax + by + cz = d ; chacun donne un coefficient.',
    'vec.plane.step.coefficient': '{eq}, donc {sol}.',
    'vec.plane.step.spans': 'Deux vecteurs du plan : {ab} et {ac}.',
    'vec.plane.step.cross': 'Le produit vectoriel est perpendiculaire aux deux :',
    'vec.plane.step.normal': 'Donc {n}.',
    'vec.plane.step.d-from-a': 'A est dans E, donc d = n · A :',
    'vec.plane.step.check-bc': 'Vérification : B donne {b}, C donne {c}, tous deux égaux à d.',
    'vec.plane.hint.point-fits': 'Chaque point du plan vérifie l’équation, donc P aussi.',
    'vec.plane.hint.dot': 'Calcule d = n · P : trois produits, puis additionne.',
    'vec.plane.hint.insert': 'Remplace les coordonnées de P dans le membre de gauche.',
    'vec.plane.hint.compare': 'Compare la valeur avec {d}.',
    'vec.plane.hint.axis': 'Sur l’axe {axis}, les deux autres coordonnées valent 0.',
    'vec.plane.hint.divide': 'Calcule {d} : {a}.',
    'vec.plane.hint.left': 'Un point d’axe comme (p | 0 | 0) vérifie a · p = d.',
    'vec.plane.hint.left-insert':
      'Divise d = {d} par chaque intersection avec un axe : cela donne a, b et c.',
    'vec.plane.hint.spans': 'Forme les vecteurs de A à B et de A à C.',
    'vec.plane.hint.cross':
      'Calcule le produit vectoriel avec le schéma ; la composante du milieu a le motif de signes inversé.',
    'vec.plane.hint.normal-first': 'Calcule d’abord le vecteur normal n = AB × AC.',
    'vec.plane.hint.d-from-a': 'Remplace ensuite A : d = n · A.',
    'vec.plane.feedback.wrong-sign':
      'd vaut n · P pour un point P du plan, sans changement de signe : le point vérifie l’équation telle qu’elle est écrite.',
    'vec.plane.feedback.forgot-component':
      'Le produit scalaire a trois produits : les composantes z en font partie aussi.',
    'vec.plane.feedback.middle-sign':
      'Attention à la composante du milieu du produit vectoriel : c’est u₃w₁ − u₁w₃, le motif de signes est + − +.',
    'vec.plane.feedback.coefficient':
      'Le coefficient et l’intersection avec un axe ne sont pas la même chose : sur l’axe x, a · x = d, donc x = d : a.',
    'vec.plane.lesson.normal':
      'Un plan est plat parce que chaque pas dans le plan est perpendiculaire au vecteur normal n. Voilà pourquoi n · X donne le même nombre d pour chaque point X du plan. Exemple : {e}, avec n = (2 | −1 | 2). Un point est dans E si, une fois remplacé, il donne d.',
    'vec.plane.lesson.three-points':
      'Par trois points non alignés passe exactement un plan. Les vecteurs AB et AC sont dans ce plan ; leur produit vectoriel AB × AC est perpendiculaire aux deux et c’est un vecteur normal. Ensuite, A donne le nombre d.',
    'vec.plane.lesson.practice': 'À toi.',
    'vec.plane.intersect.prompt.t':
      'La droite {g} coupe le plan {e}. Détermine le paramètre t du point d’intersection.',
    'vec.plane.intersect.prompt.point':
      'Calcule les coordonnées du point d’intersection S de la droite {g} avec le plan {e}.',
    'vec.plane.intersect.prompt.light':
      'Un rayon de lumière suit {g} et frappe une vitre située dans le plan {e}. Calcule les coordonnées du point d’impact S.',
    'vec.plane.intersect.prompt.distance': 'Calcule la distance du point {p} au plan {e}.',
    'vec.plane.intersect.prompt.distance-rounded':
      'Calcule la distance du point {p} au plan {e}. Arrondis à deux décimales.',
    'vec.plane.intersect.prompt.angle':
      'Calcule l’angle entre la droite {g} et le plan {e} en degrés. Arrondis à deux décimales.',
    'vec.plane.intersect.step.insert': 'Remplace les composantes de g dans l’équation du plan :',
    'vec.plane.intersect.step.collect': 'Regroupe et résous en t :',
    'vec.plane.intersect.step.point': 'Le point d’intersection est {p}.',
    'vec.plane.intersect.step.hesse': 'La distance avec la forme normale de Hesse :',
    'vec.plane.intersect.step.norm': 'La longueur du vecteur normal :',
    'vec.plane.intersect.step.numerator':
      'Remplace P dans ax + by + cz − d et prends la valeur absolue :',
    'vec.plane.intersect.step.distance': 'La distance est {value} : {norm} = {result}.',
    'vec.plane.intersect.step.distance-rounded': 'La distance est {value} : {norm} ≈ {result}.',
    'vec.plane.intersect.step.sin': 'Pour l’angle φ entre la droite et le plan, on a :',
    'vec.plane.intersect.step.dot': 'Le produit scalaire, en valeur absolue :',
    'vec.plane.intersect.step.norms': 'Les longueurs :',
    'vec.plane.intersect.step.arcsin': 'Remplace et résous avec arcsin :',
    'vec.plane.intersect.step.angle': 'L’angle vaut environ {phi}°.',
    'vec.plane.intersect.hint.insert':
      'Remplace x, y et z dans l’équation du plan par les composantes de g.',
    'vec.plane.intersect.hint.solve': 'Tu obtiens une équation en t : n · A + t · (n · v) = d.',
    'vec.plane.intersect.hint.hesse': 'Distance = |ax₀ + by₀ + cz₀ − d| divisé par |n|.',
    'vec.plane.intersect.hint.norm': 'La longueur du vecteur normal est |n| = √(a² + b² + c²).',
    'vec.plane.intersect.hint.sin': 'Pour une droite et un plan, sin φ = |n · v| : (|n| · |v|).',
    'vec.plane.intersect.hint.arcsin': 'Calcule φ avec arcsin, la calculatrice en mode degrés.',
    'vec.plane.intersect.feedback.t-sign':
      'Attention au signe : de n · A + t · (n · v) = d découle t = (d − n · A) : (n · v), ici t = {t}.',
    'vec.plane.intersect.feedback.no-norm':
      'Tu dois encore diviser par |n| : la valeur absolue seule est |n| fois trop grande.',
    'vec.plane.intersect.feedback.norm-squared':
      '|n| est une longueur : divise par √(a² + b² + c²), pas par a² + b² + c².',
    'vec.plane.intersect.feedback.d-forgotten':
      'Soustrais d : le numérateur est |ax₀ + by₀ + cz₀ − d|.',
    'vec.plane.intersect.feedback.angle-to-normal':
      'C’est l’angle avec le vecteur normal. L’angle avec le plan vaut 90° moins cet angle : prends sin au lieu de cos.',
    'vec.plane.intersect.lesson.insert':
      'Une droite rencontre un plan là où ses points vérifient l’équation du plan. Remplace x, y et z de la droite : tu obtiens une seule équation en t. Sa solution donne le point d’intersection.',
    'vec.plane.intersect.lesson.distance':
      'La distance d’un point P au plan ax + by + cz = d est donnée par la forme normale de Hesse : remplace P dans ax + by + cz − d, prends la valeur absolue et divise par la longueur |n| du vecteur normal.',
    'vec.plane.intersect.lesson.practice': 'À toi.',
    'vec.lines.summary.h-line': 'Droites en forme paramétrique',
    'vec.lines.summary.line':
      'Point d’appui A et vecteur directeur v : chaque t donne un point de la droite. Par A et B : v = B − A.',
    'vec.lines.summary.h-position': 'Position relative de deux droites',
    'vec.lines.summary.position':
      'Directions parallèles : un point décide, confondues ou parallèles. Sinon, égale g et h : deux équations déterminent t et s, la troisième vérifie. Si elle convient, les droites se coupent, sinon elles sont gauches.',
    'vec.lines.summary.h-plane': 'Plans en équation cartésienne',
    'vec.lines.summary.plane':
      'Le vecteur normal n = (a | b | c) est perpendiculaire au plan. À partir de trois points : n = AB × AC, puis d = n · A.',
    'vec.lines.summary.h-intersect': 'Point d’intersection, distance, angle',
    'vec.lines.summary.distance':
      'Distance point–plan avec la forme normale de Hesse ; angle droite–plan avec sin, pas cos.',
    'vec.lines.summary.word.line': 'Droite',
    'vec.lines.summary.word.line.meaning': 'Tous les points A + t · v, pour chaque t.',
    'vec.lines.summary.word.support': 'Point d’appui',
    'vec.lines.summary.word.support.meaning': 'Le point A de la droite pour t = 0.',
    'vec.lines.summary.word.direction': 'Vecteur directeur',
    'vec.lines.summary.word.direction.meaning': 'Le vecteur v, un pas le long de la droite.',
    'vec.lines.summary.word.skew': 'Droites gauches',
    'vec.lines.summary.word.skew.meaning':
      'Deux droites sans point d’intersection et non parallèles.',
    'vec.lines.summary.word.plane': 'Plan',
    'vec.lines.summary.word.plane.meaning':
      'Tous les points tels que ax + by + cz = d (équation cartésienne).',
    'vec.lines.summary.word.normal': 'Vecteur normal',
    'vec.lines.summary.word.normal.meaning': '(a | b | c), perpendiculaire au plan.',
    'vec.lines.summary.word.intercept': 'Intersection avec un axe',
    'vec.lines.summary.word.intercept.meaning':
      'L’endroit où le plan coupe un axe, par exemple x = d : a.',
    'vec.lines.summary.word.hesse': 'Forme normale de Hesse',
    'vec.lines.summary.word.hesse.meaning':
      'L’équation du plan divisée par |n| ; elle donne les distances.',
    'vec.lines.use.drone.who': 'Une pilote amatrice avec un drone',
    'vec.lines.use.drone':
      'Mon drone décolle du point (0 | 0 | 2) et vole droit dans la direction (40 | 30 | 14), coordonnées en m. Sa trajectoire est la droite (0 | 0 | 2) + t · (40 | 30 | 12). Le point d’intersection de cette droite avec le plan du toit dit s’il passe au-dessus de la maison.',
    'vec.lines.use.drone.time': 'Paramètre t',
    'vec.lines.use.drone.x': 'Coordonnée x',
    'vec.lines.use.drone.y': 'Coordonnée y',
    'vec.lines.use.drone.z': 'Hauteur z',
    'vec.lines.use.geomatics.who': 'Une géomaticienne CFC en formation',
    'vec.lines.use.geomatics':
      'Sur le chantier, je piquette des points là où une ligne laser rencontre une surface prévue. En calcul, c’est le point d’intersection d’une droite et d’un plan.',
    'vec.lines.use.roof.who': 'Un dessinateur en bâtiment CFC',
    'vec.lines.use.roof':
      'Un pan de toit est donné par trois points. Avec le produit vectoriel, j’obtiens son vecteur normal, donc l’inclinaison et les angles avec les arêtes et les faîtes.',
    'vec.lines.use.graphics.who': 'Une étudiante en informatique',
    'vec.lines.use.graphics':
      'En graphisme 3D et dans les jeux, un rayon frappe une surface : l’ordinateur calcule des millions de fois t = (d − n · A) : (n · v). C’est exactement le point d’intersection droite–plan.',
  },
  'it-CH': {
    'vec.lines.read.vector': 'vettore {a}, {b}, {c}',
    'vec.lines.read.name': '{name} uguale',
    'vec.lines.read.point': '{name} con coordinate {a}, {b}, {c}',
    'vec.lines.read.line': '{name}: x uguale {a} più {p} per {v}',
    'vec.lines.step.component': 'Componente {c}: {eq}, quindi {sol}.',
    'vec.lines.step.component-const':
      'Componente {c}: {eq}. {holds, select, true {Vale per ogni t.} other {Non vale per nessun t.}}',
    'vec.lines.step.component-direct': 'Componente {c}: {sol}.',
    'vec.lines.step.insert-t': 'Sostituisci t = {t} in g:',
    'vec.line.prompt.point-at':
      'È data la retta {g}. Calcola le coordinate del punto P di g per t = {t}.',
    'vec.line.prompt.on-line': 'È data la retta {g}. Il punto {p} sta su g?',
    'vec.line.option.on': 'Sì, P sta su g.',
    'vec.line.option.off': 'No, P non sta su g.',
    'vec.line.prompt.direction':
      'La retta g passa per {a} e {b}. Calcola il vettore direzione {ab}.',
    'vec.line.prompt.two-points':
      'La retta g passa per {a} e {b}; A è il punto d’appoggio, il vettore da A a B è il vettore direzione. Calcola le coordinate del punto P di g per t = {t}.',
    'vec.line.prompt.trace':
      'È data la retta {g}. Calcola le coordinate del punto d’intersezione S di g con il piano {plane}.',
    'vec.line.prompt.drone':
      'Un drone vola in linea retta sulla traiettoria {g} (t in secondi, coordinate in m). Dopo quanti secondi si trova nel punto {p}?',
    'vec.line.prompt.t-at': 'È data la retta {g}. Per quale t ottieni il punto {p}?',
    'vec.line.step.insert': 'Sostituisci t = {t}, componente per componente:',
    'vec.line.step.point': 'Il punto è {p}.',
    'vec.line.step.set-equal':
      'Uguaglia il punto ad A + t · v e risolvi ogni componente rispetto a t.',
    'vec.line.step.on':
      '{on, select, true {Tutte le componenti danno lo stesso t: P sta su g.} other {Nessun t va bene per tutte e tre le componenti: P non sta su g.}}',
    'vec.line.step.direction':
      'Il vettore direzione va da A a B: punto finale meno punto iniziale.',
    'vec.line.step.vector': 'Quindi {v}.',
    'vec.line.step.line-ab': 'Con A come punto d’appoggio: {g}.',
    'vec.line.step.trace-zero': 'Nel piano {plane} vale {c} = 0.',
    'vec.line.step.trace-solve': '{eq}, quindi {sol}.',
    'vec.line.step.which-t': 'Tutte e tre le componenti danno t = {t}.',
    'vec.line.hint.walk': 'Parti da A e avanza t volte il vettore v.',
    'vec.line.hint.insert': 'Calcola A + {t} · v, componente per componente.',
    'vec.line.hint.set-equal': 'Uguaglia il punto ad A + t · v.',
    'vec.line.hint.one-t': 'Risolvi una componente rispetto a t e controlla le altre con questo t.',
    'vec.line.hint.direction': 'Il vettore direzione va da A verso B.',
    'vec.line.hint.end-minus-start': 'Calcola B − A: punto finale meno punto iniziale.',
    'vec.line.hint.trace': 'Nel piano {plane} la coordinata {c} è uguale a 0.',
    'vec.line.hint.trace-solve': 'Risolvi {eq} rispetto a t e sostituisci t in g.',
    'vec.line.feedback.first-only':
      'Hai sostituito t solo nella prima componente. Ogni componente riceve t · v, anche y e z.',
    'vec.line.feedback.sum':
      'Hai sommato A e B. Il vettore da A a B è B − A: punto finale meno punto iniziale.',
    'vec.line.feedback.plane-sign': 'Attenzione al segno: da {eq} segue {sol}.',
    'vec.line.lesson.walk':
      'Una retta nello spazio è un percorso: parti dal punto d’appoggio A, il vettore direzione v è un passo. Con t = 3 fai tre passi, con t negativo vai indietro. Tutti i punti raggiunti così formano la retta {g}.',
    'vec.line.lesson.components':
      'Ogni componente riceve t · v: x = 1 + 2t, y = 2 − t, z = 4 + 2t. Per t = 3 si ottiene il punto (7 | −1 | 10).',
    'vec.line.lesson.table':
      'Per t = 0, 1, 2, 3 i punti sono a passi uguali: ogni passo è {v}. La tabella mostra solo alcuni punti; la retta è formata da tutti i t.',
    'vec.line.lesson.two-points':
      'Per due punti A e B passa esattamente una retta: prendi A come punto d’appoggio e il vettore da A a B, cioè B − A, come vettore direzione. Allora t = 0 dà il punto A e t = 1 il punto B.',
    'vec.line.lesson.practice': 'Ora tocca a te.',
    'vec.line.position.prompt.factor': 'Per i vettori {v} e {w} vale w = k · v. Determina k.',
    'vec.line.position.prompt.parallel': 'I vettori direzione {v} e {w} sono paralleli?',
    'vec.line.position.option.parallel': 'Sì, sono paralleli.',
    'vec.line.position.option.not-parallel': 'No, non sono paralleli.',
    'vec.line.position.prompt.case': 'Qual è la posizione reciproca delle rette {g} e {h}?',
    'vec.line.position.option.case':
      '{case, select, intersect {Si intersecano.} skew {Sono sghembe.} parallel {Sono parallele.} other {Sono coincidenti.}}',
    'vec.line.position.prompt.meet':
      'Le rette {g} e {h} si intersecano. Calcola le coordinate del punto d’intersezione S.',
    'vec.line.position.step.compare': 'Confronta prima i vettori direzione.',
    'vec.line.position.step.parallel':
      'w è un multiplo di v, con k = {k}: le direzioni sono parallele.',
    'vec.line.position.step.not-parallel':
      'v e w non sono multipli l’uno dell’altro: le direzioni non sono parallele.',
    'vec.line.position.step.ratios':
      'I quozienti delle componenti di w e v non sono tutti uguali: {list}.',
    'vec.line.position.step.point-test':
      'Il punto d’appoggio B di h sta su g? Uguaglia B ad A + t · v.',
    'vec.line.position.step.system': 'Uguaglia g e h: tre equazioni in t e s.',
    'vec.line.position.step.first-two':
      'Le equazioni I e II non determinano t e s; aggiungi l’equazione III.',
    'vec.line.position.step.solve': 'Da {e1} e {e2} segue {t} e {s}.',
    'vec.line.position.step.check':
      'Verifica in {e}: a sinistra {lhs}, a destra {rhs}. {fits, select, true {Torna.} other {Non torna.}}',
    'vec.line.position.step.case':
      '{case, select, intersect {Quindi le rette si intersecano.} skew {Nessun punto d’intersezione e nessuna direzione parallela: le rette sono sghembe.} parallel {B non sta su g: le rette sono parallele distinte.} other {B sta su g: le rette sono coincidenti.}}',
    'vec.line.position.step.point': 'Il punto d’intersezione è {p}.',
    'vec.line.position.hint.multiple': 'Parallelo significa: un vettore è un multiplo dell’altro.',
    'vec.line.position.hint.ratios':
      'Dividi ogni componente di w per quella corrispondente di v: viene sempre lo stesso risultato?',
    'vec.line.position.hint.compare': 'Confronta prima i vettori direzione.',
    'vec.line.position.hint.method':
      'Parallele: controlla se B sta su g. Non parallele: uguaglia g e h, risolvi due equazioni e controlla la terza.',
    'vec.line.position.hint.system': 'Uguaglia g e h: tre equazioni con t e s.',
    'vec.line.position.hint.solve-check':
      'Risolvi due equazioni rispetto a t e s, controlla la terza e sostituisci t in g.',
    'vec.line.position.hint.third':
      'Le equazioni I e II qui non determinano t e s: aggiungi l’equazione III.',
    'vec.line.position.feedback.parallel-for-skew':
      'Le rette non si intersecano, ma le loro direzioni non sono parallele. Tali rette si dicono sghembe; esistono solo nello spazio.',
    'vec.line.position.feedback.parallel-as-identical':
      'Le direzioni sono parallele, è giusto. Controlla ancora se B sta su g: non ci sta, quindi le rette sono parallele distinte.',
    'vec.line.position.feedback.wrong-parameter':
      'Attenzione: t appartiene a g, s appartiene a h. Sostituisci t = {t} in g (oppure s = {s} in h).',
    'vec.line.position.lesson.cases':
      'Due rette nello spazio possono intersecarsi, essere parallele, coincidere o essere sghembe: non si intersecano e tuttavia non sono parallele, come uno spigolo sul pavimento e uno sul soffitto di un cubo.',
    'vec.line.position.lesson.method':
      'Confronta prima i vettori direzione. Se sono paralleli, decide un punto: coincidenti o parallele. Altrimenti uguaglia g e h: tre equazioni, due incognite. Due equazioni determinano t e s, la terza controlla. Se torna, le rette si intersecano; altrimenti sono sghembe.',
    'vec.line.position.lesson.practice': 'Ora tocca a te.',
    'vec.plane.read.left': 'a x più b y più c z uguale {d}',
    'vec.plane.read.cross': 'n uguale AB vettoriale AC',
    'vec.plane.prompt.d':
      'Il piano E ha il vettore normale {n} e passa per {p}. Determina d in {e}.',
    'vec.plane.prompt.in': 'Il punto {p} sta nel piano {e}?',
    'vec.plane.option.in': 'Sì, P sta in E.',
    'vec.plane.option.out': 'No, P non sta in E.',
    'vec.plane.prompt.intercept': 'È dato il piano {e}. Dove interseca l’asse {axis}?',
    'vec.plane.prompt.left':
      'Un piano E interseca gli assi coordinati in {p}, {q} e {r}. La sua equazione ha la forma {form}. Indica il membro di sinistra.',
    'vec.plane.prompt.normal':
      'Il piano E passa per {a}, {b} e {c}. Calcola il vettore normale {n}.',
    'vec.plane.prompt.d3':
      'Il piano E passa per {a}, {b} e {c}. Con {n} ha l’equazione n₁x + n₂y + n₃z = d. Determina d.',
    'vec.plane.prompt.roof':
      'Una falda del tetto giace nel piano per {a}, {b} e {c} (coordinate in m). Con {n} il piano ha l’equazione n₁x + n₂y + n₃z = d. Determina d.',
    'vec.plane.step.d': 'P sta in E, quindi d = n · P:',
    'vec.plane.step.equation': 'Il piano è {e}.',
    'vec.plane.step.insert': 'Sostituisci P nel membro di sinistra:',
    'vec.plane.step.in':
      '{in, select, true {Il valore è {value}, quindi uguale a d: P sta in E.} other {Il valore è {value}, non {d}: P non sta in E.}}',
    'vec.plane.step.axis': 'Sull’asse {axis} vale {o1} = 0 e {o2} = 0.',
    'vec.plane.step.intercept': 'Resta {eq}, quindi {sol}.',
    'vec.plane.step.left-insert':
      'Sostituisci i tre punti sugli assi in ax + by + cz = d; ognuno dà un coefficiente.',
    'vec.plane.step.coefficient': '{eq}, quindi {sol}.',
    'vec.plane.step.spans': 'Due vettori nel piano: {ab} e {ac}.',
    'vec.plane.step.cross': 'Il prodotto vettoriale è perpendicolare a entrambi:',
    'vec.plane.step.normal': 'Quindi {n}.',
    'vec.plane.step.d-from-a': 'A sta in E, quindi d = n · A:',
    'vec.plane.step.check-bc': 'Verifica: B dà {b}, C dà {c}, entrambi uguali a d.',
    'vec.plane.hint.point-fits': 'Ogni punto del piano soddisfa l’equazione, quindi anche P.',
    'vec.plane.hint.dot': 'Calcola d = n · P: tre prodotti, poi somma.',
    'vec.plane.hint.insert': 'Sostituisci le coordinate di P nel membro di sinistra.',
    'vec.plane.hint.compare': 'Confronta il valore con {d}.',
    'vec.plane.hint.axis': 'Sull’asse {axis} le altre due coordinate sono 0.',
    'vec.plane.hint.divide': 'Calcola {d} : {a}.',
    'vec.plane.hint.left': 'Un punto sull’asse come (p | 0 | 0) soddisfa a · p = d.',
    'vec.plane.hint.left-insert': 'Dividi d = {d} per ogni intercetta: ottieni a, b e c.',
    'vec.plane.hint.spans': 'Forma i vettori da A a B e da A a C.',
    'vec.plane.hint.cross':
      'Calcola il prodotto vettoriale con lo schema; la componente centrale ha lo schema dei segni invertito.',
    'vec.plane.hint.normal-first': 'Calcola prima il vettore normale n = AB × AC.',
    'vec.plane.hint.d-from-a': 'Poi sostituisci A: d = n · A.',
    'vec.plane.feedback.wrong-sign':
      'd è n · P per un punto P del piano, senza cambio di segno: il punto soddisfa l’equazione così com’è scritta.',
    'vec.plane.feedback.forgot-component':
      'Il prodotto scalare ha tre prodotti: anche le componenti z ne fanno parte.',
    'vec.plane.feedback.middle-sign':
      'Attenzione alla componente centrale del prodotto vettoriale: è u₃w₁ − u₁w₃, lo schema dei segni è + − +.',
    'vec.plane.feedback.coefficient':
      'Coefficiente e intercetta non sono la stessa cosa: sull’asse x vale a · x = d, quindi x = d : a.',
    'vec.plane.lesson.normal':
      'Un piano è piatto perché ogni passo al suo interno è perpendicolare al vettore normale n. Per questo n · X dà lo stesso numero d per ogni punto X del piano. Esempio: {e}, con n = (2 | −1 | 2). Un punto sta in E se, sostituito, dà d.',
    'vec.plane.lesson.three-points':
      'Per tre punti non allineati passa esattamente un piano. I vettori AB e AC giacciono nel piano; il loro prodotto vettoriale AB × AC è perpendicolare a entrambi ed è un vettore normale. Poi A dà il numero d.',
    'vec.plane.lesson.practice': 'Ora tocca a te.',
    'vec.plane.intersect.prompt.t':
      'La retta {g} interseca il piano {e}. Determina il parametro t del punto d’intersezione.',
    'vec.plane.intersect.prompt.point':
      'Calcola le coordinate del punto d’intersezione S della retta {g} con il piano {e}.',
    'vec.plane.intersect.prompt.light':
      'Un raggio di luce segue {g} e colpisce un vetro nel piano {e}. Calcola le coordinate del punto d’impatto S.',
    'vec.plane.intersect.prompt.distance': 'Calcola la distanza del punto {p} dal piano {e}.',
    'vec.plane.intersect.prompt.distance-rounded':
      'Calcola la distanza del punto {p} dal piano {e}. Arrotonda a due decimali.',
    'vec.plane.intersect.prompt.angle':
      'Calcola l’angolo tra la retta {g} e il piano {e} in gradi. Arrotonda a due decimali.',
    'vec.plane.intersect.step.insert': 'Sostituisci le componenti di g nell’equazione del piano:',
    'vec.plane.intersect.step.collect': 'Raccogli e risolvi rispetto a t:',
    'vec.plane.intersect.step.point': 'Il punto d’intersezione è {p}.',
    'vec.plane.intersect.step.hesse': 'La distanza con la forma normale di Hesse:',
    'vec.plane.intersect.step.norm': 'La lunghezza del vettore normale:',
    'vec.plane.intersect.step.numerator':
      'Sostituisci P in ax + by + cz − d e prendi il valore assoluto:',
    'vec.plane.intersect.step.distance': 'La distanza è {value} : {norm} = {result}.',
    'vec.plane.intersect.step.distance-rounded': 'La distanza è {value} : {norm} ≈ {result}.',
    'vec.plane.intersect.step.sin': 'Per l’angolo φ tra retta e piano vale:',
    'vec.plane.intersect.step.dot': 'Il prodotto scalare, in valore assoluto:',
    'vec.plane.intersect.step.norms': 'Le lunghezze:',
    'vec.plane.intersect.step.arcsin': 'Sostituisci e risolvi con arcsin:',
    'vec.plane.intersect.step.angle': 'L’angolo è circa {phi}°.',
    'vec.plane.intersect.hint.insert':
      'Sostituisci x, y e z nell’equazione del piano con le componenti di g.',
    'vec.plane.intersect.hint.solve': 'Ottieni un’equazione in t: n · A + t · (n · v) = d.',
    'vec.plane.intersect.hint.hesse': 'Distanza = |ax₀ + by₀ + cz₀ − d| diviso |n|.',
    'vec.plane.intersect.hint.norm': 'La lunghezza del vettore normale è |n| = √(a² + b² + c²).',
    'vec.plane.intersect.hint.sin': 'Per retta e piano vale sin φ = |n · v| : (|n| · |v|).',
    'vec.plane.intersect.hint.arcsin': 'Calcola φ con arcsin, la calcolatrice in modalità gradi.',
    'vec.plane.intersect.feedback.t-sign':
      'Attenzione al segno: da n · A + t · (n · v) = d segue t = (d − n · A) : (n · v), qui t = {t}.',
    'vec.plane.intersect.feedback.no-norm':
      'Devi ancora dividere per |n|: il valore assoluto da solo è |n| volte troppo grande.',
    'vec.plane.intersect.feedback.norm-squared':
      '|n| è una lunghezza: dividi per √(a² + b² + c²), non per a² + b² + c².',
    'vec.plane.intersect.feedback.d-forgotten': 'Sottrai d: il numeratore è |ax₀ + by₀ + cz₀ − d|.',
    'vec.plane.intersect.feedback.angle-to-normal':
      'Questo è l’angolo con il vettore normale. L’angolo con il piano è 90° meno questo angolo: usa sin invece di cos.',
    'vec.plane.intersect.lesson.insert':
      'Una retta incontra un piano dove i suoi punti soddisfano l’equazione del piano. Sostituisci x, y e z della retta: ottieni una sola equazione in t. La sua soluzione dà il punto d’intersezione.',
    'vec.plane.intersect.lesson.distance':
      'La distanza di un punto P dal piano ax + by + cz = d è data dalla forma normale di Hesse: sostituisci P in ax + by + cz − d, prendi il valore assoluto e dividi per la lunghezza |n| del vettore normale.',
    'vec.plane.intersect.lesson.practice': 'Ora tocca a te.',
    'vec.lines.summary.h-line': 'Rette in forma parametrica',
    'vec.lines.summary.line':
      'Punto d’appoggio A e vettore direzione v: ogni t dà un punto della retta. Per A e B: v = B − A.',
    'vec.lines.summary.h-position': 'Posizione reciproca di due rette',
    'vec.lines.summary.position':
      'Direzioni parallele: decide un punto, coincidenti o parallele. Altrimenti uguaglia g e h: due equazioni determinano t e s, la terza controlla. Se torna, le rette si intersecano, altrimenti sono sghembe.',
    'vec.lines.summary.h-plane': 'Piani in equazione cartesiana',
    'vec.lines.summary.plane':
      'Il vettore normale n = (a | b | c) è perpendicolare al piano. Da tre punti: n = AB × AC, poi d = n · A.',
    'vec.lines.summary.h-intersect': 'Punto d’intersezione, distanza, angolo',
    'vec.lines.summary.distance':
      'Distanza punto–piano con la forma normale di Hesse; angolo retta–piano con sin, non cos.',
    'vec.lines.summary.word.line': 'Retta',
    'vec.lines.summary.word.line.meaning': 'Tutti i punti A + t · v, per ogni t.',
    'vec.lines.summary.word.support': 'Punto d’appoggio',
    'vec.lines.summary.word.support.meaning': 'Il punto A della retta per t = 0.',
    'vec.lines.summary.word.direction': 'Vettore direzione',
    'vec.lines.summary.word.direction.meaning': 'Il vettore v, un passo lungo la retta.',
    'vec.lines.summary.word.skew': 'Rette sghembe',
    'vec.lines.summary.word.skew.meaning':
      'Due rette senza punto d’intersezione che non sono parallele.',
    'vec.lines.summary.word.plane': 'Piano',
    'vec.lines.summary.word.plane.meaning':
      'Tutti i punti con ax + by + cz = d (equazione cartesiana).',
    'vec.lines.summary.word.normal': 'Vettore normale',
    'vec.lines.summary.word.normal.meaning': '(a | b | c), perpendicolare al piano.',
    'vec.lines.summary.word.intercept': 'Intercetta',
    'vec.lines.summary.word.intercept.meaning':
      'Dove il piano interseca un asse, ad esempio x = d : a.',
    'vec.lines.summary.word.hesse': 'Forma normale di Hesse',
    'vec.lines.summary.word.hesse.meaning': 'L’equazione del piano divisa per |n|; dà le distanze.',
    'vec.lines.use.drone.who': 'Una pilota amatoriale con un drone',
    'vec.lines.use.drone':
      'Il mio drone parte dal punto (0 | 0 | 2) e vola dritto in direzione (40 | 30 | 14), coordinate in m. La sua traiettoria è la retta (0 | 0 | 2) + t · (40 | 30 | 12). Se passa sopra il tetto della casa lo dice il punto d’intersezione di questa retta con il piano del tetto.',
    'vec.lines.use.drone.time': 'Parametro t',
    'vec.lines.use.drone.x': 'Coordinata x',
    'vec.lines.use.drone.y': 'Coordinata y',
    'vec.lines.use.drone.z': 'Altezza z',
    'vec.lines.use.geomatics.who': 'Una geomatica AFC in formazione',
    'vec.lines.use.geomatics':
      'In cantiere picchetto i punti dove una linea laser incontra una superficie prevista. Dal punto di vista del calcolo è il punto d’intersezione di una retta con un piano.',
    'vec.lines.use.roof.who': 'Un disegnatore edile AFC',
    'vec.lines.use.roof':
      'Una falda del tetto è data da tre punti. Con il prodotto vettoriale ottengo il suo vettore normale e quindi l’inclinazione e gli angoli con spigoli e colmi.',
    'vec.lines.use.graphics.who': 'Una studentessa di informatica',
    'vec.lines.use.graphics':
      'Nella grafica 3D e nei giochi un raggio colpisce una superficie: il computer calcola milioni di volte t = (d − n · A) : (n · v). È proprio il punto d’intersezione retta–piano.',
  },
  en: {
    'vec.lines.read.vector': 'vector {a}, {b}, {c}',
    'vec.lines.read.name': '{name} equals',
    'vec.lines.read.point': '{name} with coordinates {a}, {b}, {c}',
    'vec.lines.read.line': '{name}: x equals {a} plus {p} times {v}',
    'vec.lines.step.component': '{c} component: {eq}, so {sol}.',
    'vec.lines.step.component-const':
      '{c} component: {eq}. {holds, select, true {This holds for every t.} other {This holds for no t.}}',
    'vec.lines.step.component-direct': '{c} component: {sol}.',
    'vec.lines.step.insert-t': 'Put t = {t} into g:',
    'vec.line.prompt.point-at':
      'The line {g} is given. Find the coordinates of the point P of g for t = {t}.',
    'vec.line.prompt.on-line': 'The line {g} is given. Does the point {p} lie on g?',
    'vec.line.option.on': 'Yes, P lies on g.',
    'vec.line.option.off': 'No, P does not lie on g.',
    'vec.line.prompt.direction':
      'The line g passes through {a} and {b}. Find the direction vector {ab}.',
    'vec.line.prompt.two-points':
      'The line g passes through {a} and {b}; A is the support point and the vector from A to B the direction vector. Find the coordinates of the point P of g for t = {t}.',
    'vec.line.prompt.trace':
      'The line {g} is given. Find the coordinates of the point S where g meets the {plane} plane.',
    'vec.line.prompt.drone':
      'A drone flies in a straight line along {g} (t in seconds, coordinates in m). After how many seconds is it at the point {p}?',
    'vec.line.prompt.t-at': 'The line {g} is given. For which t do you get the point {p}?',
    'vec.line.step.insert': 'Put in t = {t}, component by component:',
    'vec.line.step.point': 'The point is {p}.',
    'vec.line.step.set-equal': 'Set the point equal to A + t · v and solve each component for t.',
    'vec.line.step.on':
      '{on, select, true {All components give the same t: P lies on g.} other {No t fits all three components: P does not lie on g.}}',
    'vec.line.step.direction':
      'The direction vector goes from A to B: end point minus start point.',
    'vec.line.step.vector': 'So {v}.',
    'vec.line.step.line-ab': 'With A as the support point: {g}.',
    'vec.line.step.trace-zero': 'In the {plane} plane, {c} = 0.',
    'vec.line.step.trace-solve': '{eq}, so {sol}.',
    'vec.line.step.which-t': 'All three components give t = {t}.',
    'vec.line.hint.walk': 'Start at A and walk the vector v t times.',
    'vec.line.hint.insert': 'Work out A + {t} · v, component by component.',
    'vec.line.hint.set-equal': 'Set the point equal to A + t · v.',
    'vec.line.hint.one-t': 'Solve one component for t and check the others with this t.',
    'vec.line.hint.direction': 'The direction vector points from A to B.',
    'vec.line.hint.end-minus-start': 'Work out B − A: end point minus start point.',
    'vec.line.hint.trace': 'In the {plane} plane the coordinate {c} is 0.',
    'vec.line.hint.trace-solve': 'Solve {eq} for t and put t into g.',
    'vec.line.feedback.first-only':
      'You used t in the first component only. Every component gets t · v, y and z too.',
    'vec.line.feedback.sum':
      'You added A and B. The vector from A to B is B − A: end point minus start point.',
    'vec.line.feedback.plane-sign': 'Watch the sign: {eq} gives {sol}.',
    'vec.line.lesson.walk':
      'A line in space is a walk: you start at the support point A, and the direction vector v is one step. With t = 3 you take three steps, with a negative t you walk backwards. All the points you can reach form the line {g}.',
    'vec.line.lesson.components':
      'Every component gets t · v: x = 1 + 2t, y = 2 − t, z = 4 + 2t. For t = 3 this gives the point (7 | −1 | 10).',
    'vec.line.lesson.table':
      'For t = 0, 1, 2, 3 the points follow each other in equal steps: each step is {v}. The table shows only some points; the line is made of all t.',
    'vec.line.lesson.two-points':
      'Exactly one line passes through two points A and B: take A as the support point and the vector from A to B, that is B − A, as the direction vector. Then t = 0 is the point A and t = 1 is the point B.',
    'vec.line.lesson.practice': 'Your turn.',
    'vec.line.position.prompt.factor': 'The vectors {v} and {w} satisfy w = k · v. Find k.',
    'vec.line.position.prompt.parallel': 'Are the direction vectors {v} and {w} parallel?',
    'vec.line.position.option.parallel': 'Yes, they are parallel.',
    'vec.line.position.option.not-parallel': 'No, they are not parallel.',
    'vec.line.position.prompt.case': 'How do the lines {g} and {h} lie to each other?',
    'vec.line.position.option.case':
      '{case, select, intersect {They intersect.} skew {They are skew.} parallel {They are parallel.} other {They are identical.}}',
    'vec.line.position.prompt.meet':
      'The lines {g} and {h} intersect. Find the coordinates of the intersection point S.',
    'vec.line.position.step.compare': 'First compare the direction vectors.',
    'vec.line.position.step.parallel':
      'w is a multiple of v, with k = {k}: the directions are parallel.',
    'vec.line.position.step.not-parallel':
      'v and w are not multiples of each other: the directions are not parallel.',
    'vec.line.position.step.ratios':
      'The ratios of the components of w and v are not all equal: {list}.',
    'vec.line.position.step.point-test':
      'Does the support point B of h lie on g? Set B equal to A + t · v.',
    'vec.line.position.step.system': 'Set g and h equal: three equations for t and s.',
    'vec.line.position.step.first-two':
      'Equations I and II do not fix t and s; take equation III as well.',
    'vec.line.position.step.solve': 'From {e1} and {e2}: {t} and {s}.',
    'vec.line.position.step.check':
      'Check in {e}: left {lhs}, right {rhs}. {fits, select, true {It fits.} other {It does not fit.}}',
    'vec.line.position.step.case':
      '{case, select, intersect {So the lines intersect.} skew {No intersection and no parallel directions: the lines are skew.} parallel {B is not on g: the lines are strictly parallel.} other {B is on g: the lines are identical.}}',
    'vec.line.position.step.point': 'The intersection point is {p}.',
    'vec.line.position.hint.multiple': 'Parallel means: one vector is a multiple of the other.',
    'vec.line.position.hint.ratios':
      'Divide each component of w by the matching one of v: do you always get the same number?',
    'vec.line.position.hint.compare': 'First compare the direction vectors.',
    'vec.line.position.hint.method':
      'Parallel: check whether B lies on g. Not parallel: set g and h equal, solve two equations and check the third.',
    'vec.line.position.hint.system': 'Set g and h equal: three equations with t and s.',
    'vec.line.position.hint.solve-check':
      'Solve two equations for t and s, check the third and put t into g.',
    'vec.line.position.hint.third':
      'Equations I and II do not fix t and s here: take equation III as well.',
    'vec.line.position.feedback.parallel-for-skew':
      'The lines do not meet, but their directions are not parallel. Such lines are called skew; they exist only in space.',
    'vec.line.position.feedback.parallel-as-identical':
      'The directions are parallel, that is right. Now check whether B lies on g: it does not, so the lines are strictly parallel.',
    'vec.line.position.feedback.wrong-parameter':
      'Careful: t belongs to g and s belongs to h. Put t = {t} into g (or s = {s} into h).',
    'vec.line.position.lesson.cases':
      'Two lines in space can intersect, be parallel, be identical or be skew: they do not meet and still are not parallel, like an edge on the floor and an edge on the ceiling of a cube.',
    'vec.line.position.lesson.method':
      'First compare the direction vectors. If they are parallel, one point decides: identical or parallel. Otherwise set g and h equal: three equations, two unknowns. Two equations give t and s, the third checks. If it fits, the lines intersect; otherwise they are skew.',
    'vec.line.position.lesson.practice': 'Your turn.',
    'vec.plane.read.left': 'a x plus b y plus c z equals {d}',
    'vec.plane.read.cross': 'n equals AB cross AC',
    'vec.plane.prompt.d':
      'The plane E has the normal vector {n} and passes through {p}. Find d in {e}.',
    'vec.plane.prompt.in': 'Does the point {p} lie in the plane {e}?',
    'vec.plane.option.in': 'Yes, P lies in E.',
    'vec.plane.option.out': 'No, P does not lie in E.',
    'vec.plane.prompt.intercept': 'The plane {e} is given. Where does it meet the {axis}-axis?',
    'vec.plane.prompt.left':
      'A plane E meets the coordinate axes at {p}, {q} and {r}. Its equation has the form {form}. Give the left side.',
    'vec.plane.prompt.normal':
      'The plane E passes through {a}, {b} and {c}. Find the normal vector {n}.',
    'vec.plane.prompt.d3':
      'The plane E passes through {a}, {b} and {c}. With {n} its equation is n₁x + n₂y + n₃z = d. Find d.',
    'vec.plane.prompt.roof':
      'A roof surface lies in the plane through {a}, {b} and {c} (coordinates in m). With {n} the plane has the equation n₁x + n₂y + n₃z = d. Find d.',
    'vec.plane.step.d': 'P lies in E, so d = n · P:',
    'vec.plane.step.equation': 'The plane is {e}.',
    'vec.plane.step.insert': 'Put P into the left side:',
    'vec.plane.step.in':
      '{in, select, true {The value is {value}, equal to d: P lies in E.} other {The value is {value}, not {d}: P does not lie in E.}}',
    'vec.plane.step.axis': 'On the {axis}-axis, {o1} = 0 and {o2} = 0.',
    'vec.plane.step.intercept': 'What is left is {eq}, so {sol}.',
    'vec.plane.step.left-insert':
      'Put the three axis points into ax + by + cz = d; each one gives a coefficient.',
    'vec.plane.step.coefficient': '{eq}, so {sol}.',
    'vec.plane.step.spans': 'Two vectors in the plane: {ab} and {ac}.',
    'vec.plane.step.cross': 'The cross product is perpendicular to both:',
    'vec.plane.step.normal': 'So {n}.',
    'vec.plane.step.d-from-a': 'A lies in E, so d = n · A:',
    'vec.plane.step.check-bc': 'Check: B gives {b}, C gives {c}, both equal to d.',
    'vec.plane.hint.point-fits': 'Every point of the plane satisfies the equation, so P does too.',
    'vec.plane.hint.dot': 'Work out d = n · P: three products, then add.',
    'vec.plane.hint.insert': 'Put the coordinates of P into the left side.',
    'vec.plane.hint.compare': 'Compare the value with {d}.',
    'vec.plane.hint.axis': 'On the {axis}-axis the other two coordinates are 0.',
    'vec.plane.hint.divide': 'Work out {d} : {a}.',
    'vec.plane.hint.left': 'An axis point such as (p | 0 | 0) satisfies a · p = d.',
    'vec.plane.hint.left-insert': 'Divide d = {d} by each intercept: this gives a, b and c.',
    'vec.plane.hint.spans': 'Form the vectors from A to B and from A to C.',
    'vec.plane.hint.cross':
      'Work out the cross product with the scheme; the middle component has the opposite sign pattern.',
    'vec.plane.hint.normal-first': 'First find the normal vector n = AB × AC.',
    'vec.plane.hint.d-from-a': 'Then put in A: d = n · A.',
    'vec.plane.feedback.wrong-sign':
      'd is n · P for a point P of the plane, without changing the sign: the point satisfies the equation as it stands.',
    'vec.plane.feedback.forgot-component':
      'The dot product has three products: the z components belong to it too.',
    'vec.plane.feedback.middle-sign':
      'Watch the middle component of the cross product: it is u₃w₁ − u₁w₃, the sign pattern is + − +.',
    'vec.plane.feedback.coefficient':
      'A coefficient and an intercept are not the same: on the x-axis a · x = d, so x = d : a.',
    'vec.plane.lesson.normal':
      'A plane is flat because every step inside it is perpendicular to the normal vector n. So n · X gives the same number d for every point X of the plane. Example: {e}, with n = (2 | −1 | 2). A point lies in E when putting it in gives d.',
    'vec.plane.lesson.three-points':
      'Exactly one plane passes through three points that are not on one line. The vectors AB and AC lie in it; their cross product AB × AC is perpendicular to both, so it is a normal vector. Then A gives the number d.',
    'vec.plane.lesson.practice': 'Your turn.',
    'vec.plane.intersect.prompt.t':
      'The line {g} meets the plane {e}. Find the parameter t of the intersection point.',
    'vec.plane.intersect.prompt.point':
      'Find the coordinates of the point S where the line {g} meets the plane {e}.',
    'vec.plane.intersect.prompt.light':
      'A ray of light runs along {g} and hits a window pane in the plane {e}. Find the coordinates of the point S where it hits.',
    'vec.plane.intersect.prompt.distance': 'Find the distance of the point {p} from the plane {e}.',
    'vec.plane.intersect.prompt.distance-rounded':
      'Find the distance of the point {p} from the plane {e}. Round to two decimal places.',
    'vec.plane.intersect.prompt.angle':
      'Find the angle between the line {g} and the plane {e} in degrees. Round to two decimal places.',
    'vec.plane.intersect.step.insert': 'Put the components of g into the equation of the plane:',
    'vec.plane.intersect.step.collect': 'Collect and solve for t:',
    'vec.plane.intersect.step.point': 'The intersection point is {p}.',
    'vec.plane.intersect.step.hesse': 'The distance with the Hesse normal form:',
    'vec.plane.intersect.step.norm': 'The length of the normal vector:',
    'vec.plane.intersect.step.numerator':
      'Put P into ax + by + cz − d and take the absolute value:',
    'vec.plane.intersect.step.distance': 'The distance is {value} : {norm} = {result}.',
    'vec.plane.intersect.step.distance-rounded': 'The distance is {value} : {norm} ≈ {result}.',
    'vec.plane.intersect.step.sin': 'For the angle φ between a line and a plane:',
    'vec.plane.intersect.step.dot': 'The dot product, as an absolute value:',
    'vec.plane.intersect.step.norms': 'The lengths:',
    'vec.plane.intersect.step.arcsin': 'Put in and solve with arcsin:',
    'vec.plane.intersect.step.angle': 'The angle is about {phi}°.',
    'vec.plane.intersect.hint.insert':
      'Put the components of g for x, y and z into the equation of the plane.',
    'vec.plane.intersect.hint.solve': 'You get one equation in t: n · A + t · (n · v) = d.',
    'vec.plane.intersect.hint.hesse': 'Distance = |ax₀ + by₀ + cz₀ − d| divided by |n|.',
    'vec.plane.intersect.hint.norm': 'The length of the normal vector is |n| = √(a² + b² + c²).',
    'vec.plane.intersect.hint.sin': 'For a line and a plane, sin φ = |n · v| : (|n| · |v|).',
    'vec.plane.intersect.hint.arcsin': 'Find φ with arcsin, the calculator set to degrees.',
    'vec.plane.intersect.feedback.t-sign':
      'Watch the sign: n · A + t · (n · v) = d gives t = (d − n · A) : (n · v), here t = {t}.',
    'vec.plane.intersect.feedback.no-norm':
      'You still need to divide by |n|: the absolute value alone is |n| times too big.',
    'vec.plane.intersect.feedback.norm-squared':
      '|n| is a length: divide by √(a² + b² + c²), not by a² + b² + c².',
    'vec.plane.intersect.feedback.d-forgotten':
      'Subtract d: the numerator is |ax₀ + by₀ + cz₀ − d|.',
    'vec.plane.intersect.feedback.angle-to-normal':
      'That is the angle to the normal vector. The angle to the plane is 90° minus that angle: use sin instead of cos.',
    'vec.plane.intersect.lesson.insert':
      "A line meets a plane where its points satisfy the equation of the plane. Put in the line's x, y and z: you get a single equation in t. Its solution gives the intersection point.",
    'vec.plane.intersect.lesson.distance':
      'The distance of a point P from the plane ax + by + cz = d comes from the Hesse normal form: put P into ax + by + cz − d, take the absolute value and divide by the length |n| of the normal vector.',
    'vec.plane.intersect.lesson.practice': 'Your turn.',
    'vec.lines.summary.h-line': 'Lines in parametric form',
    'vec.lines.summary.line':
      'Support point A and direction vector v: each t gives one point of the line. Through A and B: v = B − A.',
    'vec.lines.summary.h-position': 'How two lines lie',
    'vec.lines.summary.position':
      'Parallel directions: one point decides, identical or parallel. Otherwise set g and h equal: two equations give t and s, the third checks. If it fits, the lines intersect; otherwise they are skew.',
    'vec.lines.summary.h-plane': 'Planes in coordinate form',
    'vec.lines.summary.plane':
      'The normal vector n = (a | b | c) is perpendicular to the plane. From three points: n = AB × AC, then d = n · A.',
    'vec.lines.summary.h-intersect': 'Intersection, distance, angle',
    'vec.lines.summary.distance':
      'Distance point–plane with the Hesse normal form; the angle between a line and a plane with sin, not cos.',
    'vec.lines.summary.word.line': 'line',
    'vec.lines.summary.word.line.meaning': 'All points A + t · v, for every t.',
    'vec.lines.summary.word.support': 'support point',
    'vec.lines.summary.word.support.meaning': 'The point A of the line, for t = 0.',
    'vec.lines.summary.word.direction': 'direction vector',
    'vec.lines.summary.word.direction.meaning': 'The vector v, one step along the line.',
    'vec.lines.summary.word.skew': 'skew',
    'vec.lines.summary.word.skew.meaning': 'Two lines that do not meet and are not parallel.',
    'vec.lines.summary.word.plane': 'plane',
    'vec.lines.summary.word.plane.meaning': 'All points with ax + by + cz = d (coordinate form).',
    'vec.lines.summary.word.normal': 'normal vector',
    'vec.lines.summary.word.normal.meaning': '(a | b | c), perpendicular to the plane.',
    'vec.lines.summary.word.intercept': 'intercept',
    'vec.lines.summary.word.intercept.meaning': 'Where the plane meets an axis, such as x = d : a.',
    'vec.lines.summary.word.hesse': 'Hesse normal form',
    'vec.lines.summary.word.hesse.meaning':
      'The plane equation divided by |n|; it gives distances.',
    'vec.lines.use.drone.who': 'A hobby pilot with a drone',
    'vec.lines.use.drone':
      'My drone starts at the point (0 | 0 | 2) and flies straight towards (40 | 30 | 14), coordinates in m. Its path is the line (0 | 0 | 2) + t · (40 | 30 | 12). Whether it clears the roof of the house is decided by where this line meets the roof plane.',
    'vec.lines.use.drone.time': 'parameter t',
    'vec.lines.use.drone.x': 'x coordinate',
    'vec.lines.use.drone.y': 'y coordinate',
    'vec.lines.use.drone.z': 'height z',
    'vec.lines.use.geomatics.who': 'A geomatics technician in training',
    'vec.lines.use.geomatics':
      'On the building site I stake out points where a laser line meets a planned surface. In the calculation this is where a line meets a plane.',
    'vec.lines.use.roof.who': 'An architectural draughtsman',
    'vec.lines.use.roof':
      'A roof surface is given by three points. The cross product gives me its normal vector, and with it the pitch and the angles to edges and ridges.',
    'vec.lines.use.graphics.who': 'A computer science student',
    'vec.lines.use.graphics':
      'In 3D graphics and games a ray hits a surface: the computer works out t = (d − n · A) : (n · v) millions of times. That is exactly where a line meets a plane.',
  },
  rm: {
    'vec.lines.read.vector': 'vectur {a}, {b}, {c}',
    'vec.lines.read.name': '{name} egual',
    'vec.lines.read.point': '{name} cun las coordinatas {a}, {b}, {c}',
    'vec.lines.read.line': '{name}: x egual {a} plus {p} giu {v}',
    'vec.lines.step.component': 'Cumponenta {c}: {eq}, pia {sol}.',
    'vec.lines.step.component-const':
      'Cumponenta {c}: {eq}. {holds, select, true {Quai vala per mintga t.} other {Quai na vala per nagin t.}}',
    'vec.lines.step.component-direct': 'Cumponenta {c}: {sol}.',
    'vec.lines.step.insert-t': 'Remplazza t cun {t} en g:',
    'vec.line.prompt.point-at':
      'Dada è la lingia {g}. Calcula las coordinatas dal punct P da g per t = {t}.',
    'vec.line.prompt.on-line': 'Dada è la lingia {g}. Dat il punct {p} sin g?',
    'vec.line.option.on': 'Gea, P è sin g.',
    'vec.line.option.off': 'Na, P n’è betg sin g.',
    'vec.line.prompt.direction':
      'La lingia g va tras {a} e {b}. Calcula il vectur da direcziun {ab}.',
    'vec.line.prompt.two-points':
      'La lingia g va tras {a} e {b}; A è il punct da partenza, il vectur da A a B è il vectur da direcziun. Calcula las coordinatas dal punct P da g per t = {t}.',
    'vec.line.prompt.trace':
      'Dada è la lingia {g}. Calcula las coordinatas dal punct da cruschada S da g cun il plan {plane}.',
    'vec.line.prompt.drone':
      'In drone sgola directamain sin la runa {g} (t en secundas, coordinatas en m). Suenter quantas secundas è el en il punct {p}?',
    'vec.line.prompt.t-at': 'Dada è la lingia {g}. Per tge t survegnas ti il punct {p}?',
    'vec.line.step.insert': 'Remplazza t cun {t}, cumponenta per cumponenta:',
    'vec.line.step.point': 'Il punct è {p}.',
    'vec.line.step.set-equal':
      'Metta il punct egual a A + t · v e schlia mintga cumponenta tenor t.',
    'vec.line.step.on':
      '{on, select, true {Tut las cumponentas dattan il medem t: P è sin g.} other {Nagin t na va bain per tut las trais cumponentas: P n’è betg sin g.}}',
    'vec.line.step.direction':
      'Il vectur da direcziun va da A a B: punct final main punct da partenza.',
    'vec.line.step.vector': 'Pia {v}.',
    'vec.line.step.line-ab': 'Cun A sco punct da partenza: {g}.',
    'vec.line.step.trace-zero': 'Ellas plan {plane} è {c} = 0.',
    'vec.line.step.trace-solve': '{eq}, pia {sol}.',
    'vec.line.step.which-t': 'Tut las trais cumponentas dattan t = {t}.',
    'vec.line.hint.walk': 'Parta da A e va t giadas il vectur v.',
    'vec.line.hint.insert': 'Calcula A + {t} · v, cumponenta per cumponenta.',
    'vec.line.hint.set-equal': 'Metta il punct egual a A + t · v.',
    'vec.line.hint.one-t': 'Schlia ina cumponenta tenor t e controlla las autras cun quest t.',
    'vec.line.hint.direction': 'Il vectur da direcziun mussa da A a B.',
    'vec.line.hint.end-minus-start': 'Calcula B − A: punct final main punct da partenza.',
    'vec.line.hint.trace': 'Ellas plan {plane} è la coordinata {c} egual a 0.',
    'vec.line.hint.trace-solve': 'Schlia {eq} tenor t e remplazza t en g.',
    'vec.line.feedback.first-only':
      'Ti has remplazzà t mo en l’emprima cumponenta. Mintga cumponenta survegn t · v, era y e z.',
    'vec.line.feedback.sum':
      'Ti has addì A e B. Il vectur da A a B è B − A: punct final main punct da partenza.',
    'vec.line.feedback.plane-sign': 'Ta fa attenziun al segn: or da {eq} suonda {sol}.',
    'vec.line.lesson.walk':
      'Ina lingia en l’spazi è ina via: ti parta dal punct da partenza A, il vectur da direcziun v è in pass. Cun t = 3 fas ti trais passa, cun t negativ va ti anavos. Tut ils puncts che ti arrivas uschia furman la lingia {g}.',
    'vec.line.lesson.components':
      'Mintga cumponenta survegn t · v: x = 1 + 2t, y = 2 − t, z = 4 + 2t. Per t = 3 dat quai il punct (7 | −1 | 10).',
    'vec.line.lesson.table':
      'Per t = 0, 1, 2, 3 èn ils puncts en passa medems: mintga pass è {v}. La tabella mussa mo intgins puncts; la lingia consista or da tut ils t.',
    'vec.line.lesson.two-points':
      'Tras dus puncts A e B va exactamain ina lingia: prenda A sco punct da partenza e il vectur da A a B, pia B − A, sco vectur da direcziun. Lura è t = 0 il punct A e t = 1 il punct B.',
    'vec.line.lesson.practice': 'Ussa ti.',
    'vec.line.position.prompt.factor': 'Per ils vecturs {v} e {w} vala w = k · v. Determinescha k.',
    'vec.line.position.prompt.parallel': 'Èn ils vecturs da direcziun {v} e {w} paralels?',
    'vec.line.position.option.parallel': 'Gea, els èn paralels.',
    'vec.line.position.option.not-parallel': 'Na, els n’èn betg paralels.',
    'vec.line.position.prompt.case': 'Co èn las lingias {g} e {h} ina envers l’autra?',
    'vec.line.position.option.case':
      '{case, select, intersect {Ellas as cruschan.} skew {Ellas èn storta.} parallel {Ellas èn paralelas.} other {Ellas èn identicas.}}',
    'vec.line.position.prompt.meet':
      'Las lingias {g} e {h} as cruschan. Calcula las coordinatas dal punct da cruschada S.',
    'vec.line.position.step.compare': 'Cumpareglia l’emprim ils vecturs da direcziun.',
    'vec.line.position.step.parallel':
      'w è in multipel da v, cun k = {k}: las direcziuns èn paralelas.',
    'vec.line.position.step.not-parallel':
      'v e w n’èn betg multipels in da l’auter: las direcziuns n’èn betg paralelas.',
    'vec.line.position.step.ratios':
      'Ils quozients da las cumponentas da w e v n’èn betg tuts ils medems: {list}.',
    'vec.line.position.step.point-test':
      'Dat il punct da partenza B da h sin g? Metta B egual a A + t · v.',
    'vec.line.position.step.system': 'Metta g e h egual: trais equaziuns per t e s.',
    'vec.line.position.step.first-two':
      'Las equaziuns I e II na fixeschan betg t e s; prenda anc l’equaziun III.',
    'vec.line.position.step.solve': 'Or da {e1} e {e2} suonda {t} e {s}.',
    'vec.line.position.step.check':
      'Prova en {e}: a sanestra {lhs}, a dretga {rhs}. {fits, select, true {Quai va bain.} other {Quai na va betg bain.}}',
    'vec.line.position.step.case':
      '{case, select, intersect {Pia as cruschan las lingias.} skew {Nagin punct da cruschada e naginas direcziuns paralelas: las lingias èn storta.} parallel {B n’è betg sin g: las lingias èn paralelas, ma betg identicas.} other {B è sin g: las lingias èn identicas.}}',
    'vec.line.position.step.point': 'Il punct da cruschada è {p}.',
    'vec.line.position.hint.multiple': 'Paralel vul dir: in vectur è in multipel da l’auter.',
    'vec.line.position.hint.ratios':
      'Divida mintga cumponenta da w tras la cumponenta correspundenta da v: vegn adina fora il medem?',
    'vec.line.position.hint.compare': 'Cumpareglia l’emprim ils vecturs da direcziun.',
    'vec.line.position.hint.method':
      'Paralels: controlla, sche B è sin g. Betg paralels: metta g e h egual, schlia duas equaziuns e controlla la terza.',
    'vec.line.position.hint.system': 'Metta g e h egual: trais equaziuns cun t e s.',
    'vec.line.position.hint.solve-check':
      'Schlia duas equaziuns tenor t e s, controlla la terza e remplazza t en g.',
    'vec.line.position.hint.third':
      'Las equaziuns I e II na fixeschan qua betg t e s: prenda anc l’equaziun III.',
    'vec.line.position.feedback.parallel-for-skew':
      'Las lingias na as cruschan betg, ma lur direcziuns n’èn betg paralelas. Talas lingias vegnan numnadas storta; quai dat mo en l’spazi.',
    'vec.line.position.feedback.parallel-as-identical':
      'Las direcziuns èn paralelas, quai è correct. Controlla anc, sche B è sin g: el n’è betg sin g, pia èn las lingias paralelas, ma betg identicas.',
    'vec.line.position.feedback.wrong-parameter':
      'Ta fa attenziun: t tutga tar g, s tutga tar h. Remplazza t = {t} en g (u s = {s} en h).',
    'vec.line.position.lesson.cases':
      'Duas lingias en l’spazi pon as cruschar, esser paralelas, esser identicas u esser storta: ellas na as cruschan betg e n’èn tuttina betg paralelas, sco ina chanta sin il fund ed ina chanta sin il tschiel d’in cub.',
    'vec.line.position.lesson.method':
      'Cumpareglia l’emprim ils vecturs da direcziun. Sche els èn paralels, decida in punct: identicas u paralelas. Auter metta g e h egual: trais equaziuns, duas nunenconuschentas. Duas equaziuns determineschan t e s, la terza controlla. Sch’ella va bain, as cruschan las lingias; auter èn ellas storta.',
    'vec.line.position.lesson.practice': 'Ussa ti.',
    'vec.plane.read.left': 'a x plus b y plus c z egual {d}',
    'vec.plane.read.cross': 'n egual AB product vectorial AC',
    'vec.plane.prompt.d':
      'Il plan E ha il vectur normal {n} e va tras {p}. Determinescha d en {e}.',
    'vec.plane.prompt.in': 'Dat il punct {p} en il plan {e}?',
    'vec.plane.option.in': 'Gea, P è en E.',
    'vec.plane.option.out': 'Na, P n’è betg en E.',
    'vec.plane.prompt.intercept': 'Dat è il plan {e}. Nua tagl’el l’axa {axis}?',
    'vec.plane.prompt.left':
      'In plan E taglia las axas da coordinatas en {p}, {q} e {r}. Sia equaziun ha la furma {form}. Dai la broma sanestra.',
    'vec.plane.prompt.normal': 'Il plan E va tras {a}, {b} e {c}. Calcula il vectur normal {n}.',
    'vec.plane.prompt.d3':
      'Il plan E va tras {a}, {b} e {c}. Cun {n} ha el l’equaziun n₁x + n₂y + n₃z = d. Determinescha d.',
    'vec.plane.prompt.roof':
      'Ina surfatscha dal tet è en il plan tras {a}, {b} e {c} (coordinatas en m). Cun {n} ha il plan l’equaziun n₁x + n₂y + n₃z = d. Determinescha d.',
    'vec.plane.step.d': 'P è en E, pia d = n · P:',
    'vec.plane.step.equation': 'Il plan è {e}.',
    'vec.plane.step.insert': 'Remplazza P en la broma sanestra:',
    'vec.plane.step.in':
      '{in, select, true {La valur è {value}, pia egala a d: P è en E.} other {La valur è {value}, betg {d}: P n’è betg en E.}}',
    'vec.plane.step.axis': 'Sin l’axa {axis} è {o1} = 0 e {o2} = 0.',
    'vec.plane.step.intercept': 'Resta {eq}, pia {sol}.',
    'vec.plane.step.left-insert':
      'Remplazza ils trais puncts sin las axas en ax + by + cz = d; mintgin dat in coefficient.',
    'vec.plane.step.coefficient': '{eq}, pia {sol}.',
    'vec.plane.step.spans': 'Dus vecturs en il plan: {ab} e {ac}.',
    'vec.plane.step.cross': 'Il product vectorial stat vertical sin omadus:',
    'vec.plane.step.normal': 'Pia {n}.',
    'vec.plane.step.d-from-a': 'A è en E, pia d = n · A:',
    'vec.plane.step.check-bc': 'Prova: B dat {b}, C dat {c}, omadus egals a d.',
    'vec.plane.hint.point-fits': 'Mintga punct dal plan ademplescha l’equaziun, pia era P.',
    'vec.plane.hint.dot': 'Calcula d = n · P: trais products, lura addescha.',
    'vec.plane.hint.insert': 'Remplazza las coordinatas da P en la broma sanestra.',
    'vec.plane.hint.compare': 'Cumpareglia la valur cun {d}.',
    'vec.plane.hint.axis': 'Sin l’axa {axis} èn las autras duas coordinatas 0.',
    'vec.plane.hint.divide': 'Calcula {d} : {a}.',
    'vec.plane.hint.left': 'In punct sin l’axa sco (p | 0 | 0) ademplescha a · p = d.',
    'vec.plane.hint.left-insert': 'Divida d = {d} tras mintga tagl d’axa: quai dat a, b e c.',
    'vec.plane.hint.spans': 'Furma ils vecturs da A a B e da A a C.',
    'vec.plane.hint.cross':
      'Calcula il product vectorial cun il scheme; la cumponenta dal mez ha il model dals segns envers.',
    'vec.plane.hint.normal-first': 'Calcula l’emprim il vectur normal n = AB × AC.',
    'vec.plane.hint.d-from-a': 'Lura remplazza A: d = n · A.',
    'vec.plane.feedback.wrong-sign':
      'd è n · P per in punct P dal plan, senza midar il segn: il punct ademplescha l’equaziun uschia sco ch’ella stat.',
    'vec.plane.feedback.forgot-component':
      'Il product scalar ha trais products: era las cumponentas z tutgan tar.',
    'vec.plane.feedback.middle-sign':
      'Ta fa attenziun a la cumponenta dal mez dal product vectorial: ella è u₃w₁ − u₁w₃, il model dals segns è + − +.',
    'vec.plane.feedback.coefficient':
      'Coefficient e tagl d’axa n’èn betg il medem: sin l’axa x vala a · x = d, pia x = d : a.',
    'vec.plane.lesson.normal':
      'In plan è plat, perquai che mintga pass en il plan stat vertical sin il vectur normal n. Perquai dat n · X per mintga punct X dal plan il medem dumber d. Exempel: {e}, cun n = (2 | −1 | 2). In punct è en E, sche el dat d, cura ch’el vegn remplazzà.',
    'vec.plane.lesson.three-points':
      'Tras trais puncts che n’èn betg sin ina lingia va exactamain in plan. Ils vecturs AB e AC èn en quel; lur product vectorial AB × AC stat vertical sin omadus ed è in vectur normal. Lura dat A il dumber d.',
    'vec.plane.lesson.practice': 'Ussa ti.',
    'vec.plane.intersect.prompt.t':
      'La lingia {g} taglia il plan {e}. Determinescha il parameter t dal punct da cruschada.',
    'vec.plane.intersect.prompt.point':
      'Calcula las coordinatas dal punct da cruschada S da la lingia {g} cun il plan {e}.',
    'vec.plane.intersect.prompt.light':
      'In rai da glisch va lung {g} e tutga ina vaider en il plan {e}. Calcula las coordinatas dal punct d’impact S.',
    'vec.plane.intersect.prompt.distance': 'Calcula la distanza dal punct {p} dal plan {e}.',
    'vec.plane.intersect.prompt.distance-rounded':
      'Calcula la distanza dal punct {p} dal plan {e}. Arrundescha sin duas decimalas.',
    'vec.plane.intersect.prompt.angle':
      'Calcula l’angul tranter la lingia {g} e il plan {e} en grads. Arrundescha sin duas decimalas.',
    'vec.plane.intersect.step.insert': 'Remplazza las cumponentas da g en l’equaziun dal plan:',
    'vec.plane.intersect.step.collect': 'Fa la summa e schlia tenor t:',
    'vec.plane.intersect.step.point': 'Il punct da cruschada è {p}.',
    'vec.plane.intersect.step.hesse': 'La distanza cun la furma normala da Hesse:',
    'vec.plane.intersect.step.norm': 'La lunghezza dal vectur normal:',
    'vec.plane.intersect.step.numerator':
      'Remplazza P en ax + by + cz − d e prenda la valur absoluta:',
    'vec.plane.intersect.step.distance': 'La distanza è {value} : {norm} = {result}.',
    'vec.plane.intersect.step.distance-rounded': 'La distanza è {value} : {norm} ≈ {result}.',
    'vec.plane.intersect.step.sin': 'Per l’angul φ tranter lingia e plan vala:',
    'vec.plane.intersect.step.dot': 'Il product scalar, cun valur absoluta:',
    'vec.plane.intersect.step.norms': 'Las lunghezzas:',
    'vec.plane.intersect.step.arcsin': 'Remplazza e schlia cun arcsin:',
    'vec.plane.intersect.step.angle': 'L’angul è var {phi}°.',
    'vec.plane.intersect.hint.insert':
      'Remplazza x, y e z en l’equaziun dal plan cun las cumponentas da g.',
    'vec.plane.intersect.hint.solve': 'Ti survegnas ina equaziun en t: n · A + t · (n · v) = d.',
    'vec.plane.intersect.hint.hesse': 'Distanza = |ax₀ + by₀ + cz₀ − d| divida tras |n|.',
    'vec.plane.intersect.hint.norm': 'La lunghezza dal vectur normal è |n| = √(a² + b² + c²).',
    'vec.plane.intersect.hint.sin': 'Per lingia e plan vala sin φ = |n · v| : (|n| · |v|).',
    'vec.plane.intersect.hint.arcsin': 'Calcula φ cun arcsin, la calculatura en il modus grads.',
    'vec.plane.intersect.feedback.t-sign':
      'Ta fa attenziun al segn: or da n · A + t · (n · v) = d suonda t = (d − n · A) : (n · v), qua t = {t}.',
    'vec.plane.intersect.feedback.no-norm':
      'Ti stos anc dividar tras |n|: la valur absoluta persula è |n| giadas memia gronda.',
    'vec.plane.intersect.feedback.norm-squared':
      '|n| è ina lunghezza: divida tras √(a² + b² + c²), betg tras a² + b² + c².',
    'vec.plane.intersect.feedback.d-forgotten':
      'Subtrahescha d: il numerader è |ax₀ + by₀ + cz₀ − d|.',
    'vec.plane.intersect.feedback.angle-to-normal':
      'Quai è l’angul cun il vectur normal. L’angul cun il plan è 90° main quest angul: prenda sin enstagl da cos.',
    'vec.plane.intersect.lesson.insert':
      'Ina lingia tutga in plan là, nua che ses puncts ademplan l’equaziun dal plan. Remplazza x, y e z da la lingia: ti survegnas mo ina equaziun en t. Sia soluziun dat il punct da cruschada.',
    'vec.plane.intersect.lesson.distance':
      'La distanza d’in punct P dal plan ax + by + cz = d dat la furma normala da Hesse: remplazza P en ax + by + cz − d, prenda la valur absoluta e divida tras la lunghezza |n| dal vectur normal.',
    'vec.plane.intersect.lesson.practice': 'Ussa ti.',
    'vec.lines.summary.h-line': 'Lingias en furma parametrica',
    'vec.lines.summary.line':
      'Punct da partenza A e vectur da direcziun v: mintga t dat in punct da la lingia. Tras A e B: v = B − A.',
    'vec.lines.summary.h-position': 'Posiziun da duas lingias',
    'vec.lines.summary.position':
      'Direcziuns paralelas: in punct decida, identicas u paralelas. Auter metta g e h egual: duas equaziuns determineschan t e s, la terza controlla. Sch’ella va bain, as cruschan las lingias, auter èn ellas storta.',
    'vec.lines.summary.h-plane': 'Plans en equaziun cartesiana',
    'vec.lines.summary.plane':
      'Il vectur normal n = (a | b | c) stat vertical sin il plan. Or da trais puncts: n = AB × AC, lura d = n · A.',
    'vec.lines.summary.h-intersect': 'Punct da cruschada, distanza, angul',
    'vec.lines.summary.distance':
      'Distanza punct–plan cun la furma normala da Hesse; angul lingia–plan cun sin, betg cos.',
    'vec.lines.summary.word.line': 'Lingia',
    'vec.lines.summary.word.line.meaning': 'Tut ils puncts A + t · v, per mintga t.',
    'vec.lines.summary.word.support': 'Punct da partenza',
    'vec.lines.summary.word.support.meaning': 'Il punct A da la lingia per t = 0.',
    'vec.lines.summary.word.direction': 'Vectur da direcziun',
    'vec.lines.summary.word.direction.meaning': 'Il vectur v, in pass lung la lingia.',
    'vec.lines.summary.word.skew': 'Lingias storta',
    'vec.lines.summary.word.skew.meaning':
      'Duas lingias senza punct da cruschada che n’èn betg paralelas.',
    'vec.lines.summary.word.plane': 'Plan',
    'vec.lines.summary.word.plane.meaning':
      'Tut ils puncts cun ax + by + cz = d (equaziun cartesiana).',
    'vec.lines.summary.word.normal': 'Vectur normal',
    'vec.lines.summary.word.normal.meaning': '(a | b | c), vertical sin il plan.',
    'vec.lines.summary.word.intercept': 'Tagl d’axa',
    'vec.lines.summary.word.intercept.meaning':
      'Nua che il plan taglia ina axa, per exempel x = d : a.',
    'vec.lines.summary.word.hesse': 'Furma normala da Hesse',
    'vec.lines.summary.word.hesse.meaning':
      'L’equaziun dal plan divida tras |n|; ella dat las distanzas.',
    'vec.lines.use.drone.who': 'Ina pilota da hobi cun in drone',
    'vec.lines.use.drone':
      'Mes drone parta dal punct (0 | 0 | 2) e sgola directamain en direcziun (40 | 30 | 14), coordinatas en m. Sia runa è la lingia (0 | 0 | 2) + t · (40 | 30 | 12). Sch’el vegn sur il tet da la chasa, di il punct da cruschada da questa lingia cun il plan dal tet.',
    'vec.lines.use.drone.time': 'Parameter t',
    'vec.lines.use.drone.x': 'Coordinata x',
    'vec.lines.use.drone.y': 'Coordinata y',
    'vec.lines.use.drone.z': 'Autezza z',
    'vec.lines.use.geomatics.who': 'Ina geomatica AFC en scolaziun',
    'vec.lines.use.geomatics':
      'Sin il santier marchesch jau puncts, nua che ina lingia laser tutga ina surfatscha planisada. En il calcul è quai il punct da cruschada d’ina lingia cun in plan.',
    'vec.lines.use.roof.who': 'In dissegnader da construcziun AFC',
    'vec.lines.use.roof':
      'Ina surfatscha dal tet è dada tras trais puncts. Cun il product vectorial survegn jau ses vectur normal e cun quai l’enclinaziun ed ils anguls envers chantas e crests.',
    'vec.lines.use.graphics.who': 'Ina studenta d’informatica',
    'vec.lines.use.graphics':
      'En la grafica 3D e en ils gieus tutga in rai ina surfatscha: il computer calcula millions da giadas t = (d − n · A) : (n · v). Quai è exact il punct da cruschada lingia–plan.',
  },
}
