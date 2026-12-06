/**
 * Messages of vec.basics (theory.md sections 6, 8, 9 and 11). Vectors and points are passed in as
 * math with a spoken form (vec.ts); plain sentences name vectors in words ("the vector from A to
 * B"). fr-CH, it-CH and rm are translations.
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    // Shared
    'vec.basics.spoken.named': 'Vektor {name} mit den Komponenten {list}',
    'vec.basics.spoken.column': 'der Vektor mit den Komponenten {list}',
    'vec.basics.spoken.point': '{name} mit den Koordinaten {list}',
    'vec.basics.calculator-round1':
      'Rechne mit dem Taschenrechner und runde auf eine Dezimalstelle.',
    'vec.basics.exact': 'Gib das Ergebnis exakt an, wenn nötig mit einer Wurzel.',
    // vec.coords
    'vec.coords.spoken.ab': 'A B',
    'vec.coords.spoken.vector': 'Vektor {name}',
    'vec.coords.spoken.u-with-s': 'Vektor u mit den Komponenten {x}, {y} und s',
    'vec.coords.prompt.between': 'Gegeben sind die Punkte {A} und {B}. Bestimme den Vektor {AB}.',
    'vec.coords.prompt.combine': 'Gegeben sind {a} und {b}. Berechne {expr}.',
    'vec.coords.prompt.multiple': 'Gegeben ist {a}. Berechne {expr}.',
    'vec.coords.prompt.midpoint': 'Bestimme den Mittelpunkt M der Strecke zwischen {A} und {B}.',
    'vec.coords.prompt.endpoint':
      'M ist der Mittelpunkt der Strecke AB. Gegeben sind {A} und {M}. Bestimme den Punkt B.',
    'vec.coords.prompt.fourth':
      'ABCD ist ein Parallelogramm mit {p}, {q} und {r}. Bestimme die Koordinaten der Ecke {X}.',
    'vec.coords.prompt.fourth-space':
      'ABCD ist ein Parallelogramm im Raum mit {p}, {q} und {r}. Bestimme den Ortsvektor der Ecke {X}.',
    'vec.coords.prompt.collinear': 'Bestimme s so, dass {u} und {w} kollinear (parallel) sind.',
    'vec.coords.prompt.on-line': 'Liegen die Punkte {A}, {B} und {C} auf einer Geraden?',
    'vec.coords.option.yes': 'Ja, sie liegen auf einer Geraden.',
    'vec.coords.option.no': 'Nein, sie liegen nicht auf einer Geraden.',
    'vec.coords.step.end-minus-start': 'Der Vektor von A nach B ist Ende minus Anfang: B − A.',
    'vec.coords.step.check-between': 'Also ist {v}. Kontrolle: A plus der Vektor ergibt B.',
    'vec.coords.step.componentwise':
      'Rechne Komponente für Komponente: zuerst mal die Zahl, dann addieren oder subtrahieren.',
    'vec.coords.step.combine-result': 'Das Ergebnis ist {v}.',
    'vec.coords.step.midpoint': 'Addiere die Koordinaten von A und B und halbiere:',
    'vec.coords.step.midpoint-check': 'Der Mittelpunkt ist {M}. Er liegt genau zwischen A und B.',
    'vec.coords.step.endpoint-am': 'Der Vektor von A nach M:',
    'vec.coords.step.endpoint-b':
      'Von M nach B ist es gleich weit wie von A nach M. Hänge den Vektor noch einmal an M an:',
    'vec.coords.step.endpoint-result': 'Also ist {B}.',
    'vec.coords.step.fourth-equal':
      'Im Parallelogramm sind gegenüberliegende Seiten gleiche Vektoren. Von {N} nach {X} geht es also wie bei {side}.',
    'vec.coords.step.fourth-side': 'Berechne diesen Vektor: Ende minus Anfang.',
    'vec.coords.step.fourth-add': 'Hänge ihn an {N} an. Das gibt {X}:',
    'vec.coords.step.fourth-result': 'Die fehlende Ecke ist {X}.',
    'vec.coords.step.fourth-result-space':
      'Die fehlende Ecke ist {X}. Ihr Ortsvektor hat diese Koordinaten.',
    'vec.coords.step.fourth-check':
      'Kontrolle: Die beiden Diagonalen haben den gleichen Mittelpunkt.',
    'vec.coords.step.parallel':
      'Kollinear heisst: Ein Vektor ist ein Vielfaches des anderen, also w = k · u mit derselben Zahl k in jeder Komponente.',
    'vec.coords.step.factor': 'Aus den bekannten Komponenten folgt k = {k}:',
    'vec.coords.step.solve-s': 'Die dritte Komponente muss auch passen:',
    'vec.coords.step.two-vectors': 'Berechne die Vektoren von A nach B und von A nach C:',
    'vec.coords.step.try-factor':
      'Liegen die Punkte auf einer Geraden, ist der zweite Vektor ein Vielfaches des ersten. Eine Komponente gibt den Faktor {r}.',
    'vec.coords.step.on-line-yes':
      'Der Faktor {r} passt in jeder Komponente. Also liegen A, B und C auf einer Geraden.',
    'vec.coords.step.on-line-no':
      'Der Faktor {r} passt nicht in jeder Komponente. Also liegen A, B und C nicht auf einer Geraden.',
    'vec.coords.hint.between.1': 'Ende minus Anfang: B − A.',
    'vec.coords.hint.between.2':
      'Rechne für jede Koordinate: Koordinate von B minus Koordinate von A.',
    'vec.coords.hint.combine.1': 'Rechne Komponente für Komponente.',
    'vec.coords.hint.combine.2':
      'Multipliziere zuerst jede Komponente mit ihrer Zahl. Achtung: Minus mal Minus gibt Plus.',
    'vec.coords.hint.midpoint.1': 'Der Mittelpunkt liegt genau in der Mitte zwischen A und B.',
    'vec.coords.hint.midpoint.2': 'Addiere die Koordinaten von A und B und halbiere sie.',
    'vec.coords.hint.endpoint.1': 'Von A nach M ist es gleich weit wie von M nach B.',
    'vec.coords.hint.endpoint.2': 'Berechne den Vektor von A nach M und hänge ihn an M an.',
    'vec.coords.hint.fourth.1':
      'Gegenüberliegende Seiten eines Parallelogramms sind gleiche Vektoren.',
    'vec.coords.hint.fourth.2':
      'Gehe die Ecken in der Reihenfolge A, B, C, D. Zum Beispiel ist der Vektor von A nach B gleich dem Vektor von D nach C.',
    'vec.coords.hint.collinear.1': 'Kollinear heisst: Ein Vektor ist ein Vielfaches des anderen.',
    'vec.coords.hint.collinear.2':
      'Bestimme den Faktor k aus den bekannten Komponenten und rechne damit s aus.',
    'vec.coords.hint.on-line.1': 'Berechne die Vektoren von A nach B und von A nach C.',
    'vec.coords.hint.on-line.2':
      'Die Punkte liegen auf einer Geraden, wenn der zweite Vektor ein Vielfaches des ersten ist.',
    'vec.coords.feedback.ab-reversed':
      'Du hast Anfang minus Ende gerechnet. Der Vektor von A nach B ist Ende minus Anfang: B − A. Kontrolle: A plus der Vektor muss B geben.',
    'vec.coords.feedback.midpoint-no-half':
      'Du hast die Koordinaten addiert, aber nicht halbiert. Der Mittelpunkt liegt zwischen A und B.',
    'vec.coords.feedback.midpoint-vector':
      'Du hast den halben Vektor von A nach B berechnet. Der Mittelpunkt ist ein Punkt: Gehe von A aus den halben Vektor weit.',
    'vec.coords.feedback.fourth-vertex-wrong-pair':
      'Du hast die Ecken in der falschen Reihenfolge kombiniert. Im Parallelogramm ABCD ist der Vektor von A nach B gleich dem Vektor von D nach C. Löse damit nach der fehlenden Ecke auf.',
    'vec.coords.feedback.minus-sign-lost':
      'Achtung beim Minus: Eine negative Komponente abziehen heisst addieren, zum Beispiel −(−2) = +2.',
    'vec.coords.feedback.scalar-one-component':
      'Die Zahl vor dem Vektor multipliziert jede Komponente, nicht nur die erste.',
    'vec.coords.feedback.collinear-additive':
      'Du hast die gleiche Differenz addiert. Kollinear heisst: In jeder Komponente derselbe Faktor k.',
    'vec.coords.lesson.steps':
      'Ein Vektor sagt, wie viele Schritte du nach rechts und nach oben gehst (im Raum auch in die Höhe). Von {A} nach {B} sind es 3 Schritte nach rechts und 4 nach oben: der Vektor {v}.',
    'vec.coords.lesson.end-minus-start':
      'Du rechnest ihn aus: Ende minus Anfang, also B − A. Kontrolle: A plus der Vektor gibt wieder B.',
    'vec.coords.lesson.combine':
      'Summen und Vielfache rechnest du Komponente für Komponente. Zwei Wege hintereinander gibt die Summe. Ein Faktor 3 macht den Pfeil dreimal so lang, ein negativer Faktor dreht ihn um.',
    'vec.coords.lesson.practice': 'Jetzt du.',
    // vec.length
    'vec.length.prompt.norm': 'Berechne die Länge des Vektors {a}.',
    'vec.length.prompt.distance': 'Berechne den Abstand der Punkte {A} und {B}.',
    'vec.length.prompt.scaled':
      'Bestimme den Vektor mit der Länge {L}, der in die gleiche Richtung zeigt wie {a}.',
    'vec.length.prompt.unit': 'Bestimme den Einheitsvektor in der Richtung von {a}.',
    'vec.length.step.pythagoras':
      'Pythagoras: Quadriere die Komponenten, addiere sie und ziehe die Wurzel.',
    'vec.length.step.pythagoras-space':
      'Pythagoras im Raum: Quadriere alle drei Komponenten, addiere sie und ziehe die Wurzel.',
    'vec.length.step.exact': 'Die Wurzel geht nicht auf. Das exakte Ergebnis ist {r}.',
    'vec.length.step.result-norm':
      'Die Länge ist {r}. Eine Länge ist nie negativ, auch wenn Komponenten negativ sind.',
    'vec.length.step.result-distance': 'Der Abstand ist {r}.',
    'vec.length.step.distance-vector': 'Der Abstand ist die Länge des Vektors von A nach B:',
    'vec.length.step.distance-length': 'Seine Länge:',
    'vec.length.step.length-first': 'Zuerst die Länge von a:',
    'vec.length.step.factor':
      'Der neue Vektor soll {L} lang sein, a ist {len} lang. Also brauchst du den Faktor {k}.',
    'vec.length.step.unit-divide':
      'Ein Einheitsvektor hat die Länge 1. Teile a durch seine Länge {len}.',
    'vec.length.step.multiply': 'Multipliziere jede Komponente mit diesem Faktor:',
    'vec.length.step.check-length':
      'Kontrolle: {v} hat die Länge {L} und zeigt in die gleiche Richtung wie a.',
    'vec.length.hint.norm.1': 'Die Länge kommt aus dem Satz des Pythagoras.',
    'vec.length.hint.norm.2': 'Quadriere die Komponenten, addiere sie und ziehe die Wurzel.',
    'vec.length.hint.distance.1': 'Der Abstand ist die Länge des Vektors von A nach B.',
    'vec.length.hint.distance.2': 'Berechne zuerst B − A, dann die Länge dieses Vektors.',
    'vec.length.hint.scaled.1': 'Berechne zuerst die Länge von a.',
    'vec.length.hint.scaled.2':
      'Wie oft passt die Länge von a in die gewünschte Länge? Mit diesem Faktor multiplizierst du a.',
    'vec.length.hint.unit.1': 'Ein Einheitsvektor hat die Länge 1.',
    'vec.length.hint.unit.2': 'Teile jede Komponente durch die Länge von a.',
    'vec.length.feedback.no-root':
      'Du hast die Quadrate addiert, aber die Wurzel vergessen. Die Länge ist die Wurzel aus dieser Summe.',
    'vec.length.feedback.sum-components':
      'Du hast die Komponenten addiert. Das ist der Weg entlang der Seiten. Der Pfeil ist die schräge Seite: Pythagoras.',
    'vec.length.feedback.points-added':
      'Du hast die Koordinaten addiert. Für den Abstand brauchst du die Differenzen: B − A.',
    'vec.length.feedback.unit-by-square':
      'Du hast durch das Quadrat der Länge geteilt. Teile durch die Länge selbst. Kontrolle: Das Ergebnis muss die gewünschte Länge haben.',
    'vec.length.feedback.root-per-component':
      'Du hast aus jedem Quadrat einzeln die Wurzel gezogen. Die Wurzel aus einer Summe ist nicht die Summe der Wurzeln: Zuerst addieren, dann die Wurzel.',
    'vec.length.lesson.explain':
      'Ein Vektor {v} ist wie ein Weg: 3 Schritte nach rechts, 4 nach oben. Wie lang ist der Pfeil? Pythagoras: die Wurzel aus 3² + 4², also 5.',
    'vec.length.lesson.space':
      'Im Raum kommt die dritte Komponente dazu. Pythagoras zweimal: Die Länge von (2, 3, 6) ist die Wurzel aus 4 + 9 + 36 = 49, also 7.',
    'vec.length.lesson.distance':
      'Der Abstand zweier Punkte ist die Länge des Vektors zwischen ihnen: zuerst B − A, dann die Länge.',
    'vec.length.lesson.practice': 'Jetzt du.',
    // vec.dot
    'vec.dot.prompt.product': 'Berechne das Skalarprodukt von {a} und {b}.',
    'vec.dot.prompt.choice': 'Gegeben sind {a} und {b}. Was ist das Skalarprodukt a · b?',
    'vec.dot.prompt.angle': 'Berechne den Winkel φ zwischen {a} und {b}.',
    'vec.dot.prompt.orthogonal': 'Sind {a} und {b} orthogonal (senkrecht zueinander)?',
    'vec.dot.prompt.param': 'Bestimme t so, dass {a} und {b} orthogonal sind.',
    'vec.dot.prompt.triangle':
      'Gegeben ist das Dreieck mit den Ecken {A}, {B} und {C}. Berechne den Winkel β bei der Ecke B.',
    'vec.dot.option.yes': 'Ja, sie sind orthogonal.',
    'vec.dot.option.no': 'Nein, sie sind nicht orthogonal.',
    'vec.dot.step.product': 'Multipliziere die Komponenten paarweise und addiere die Produkte:',
    'vec.dot.step.a-number': 'Das Skalarprodukt ist eine Zahl, kein Vektor: {p}.',
    'vec.dot.step.lengths': 'Die Längen der beiden Vektoren:',
    'vec.dot.step.cos': 'Setze in die Formel für den Kosinus ein:',
    'vec.dot.step.arccos-acute':
      'Das Skalarprodukt ist positiv, der Winkel also spitz. Mit arccos auf dem Taschenrechner:',
    'vec.dot.step.arccos-obtuse':
      'Das Skalarprodukt ist negativ, der Winkel also stumpf. Mit arccos auf dem Taschenrechner:',
    'vec.dot.step.orthogonal-yes': 'Das Skalarprodukt ist 0. Also sind die Vektoren orthogonal.',
    'vec.dot.step.orthogonal-no':
      'Das Skalarprodukt ist {p}, nicht 0. Also sind die Vektoren nicht orthogonal.',
    'vec.dot.step.param-zero': 'Orthogonal heisst: Das Skalarprodukt ist 0.',
    'vec.dot.step.param-equation': 'Schreibe das Skalarprodukt mit t hin und setze es gleich 0:',
    'vec.dot.step.param-solve': 'Löse nach t auf:',
    'vec.dot.step.param-check': 'Kontrolle mit t = {t}: Das Skalarprodukt ist 0.',
    'vec.dot.step.from-vertex':
      'Der Winkel bei B liegt zwischen den Vektoren, die beide bei B anfangen: von B nach A und von B nach C.',
    'vec.dot.hint.product.1': 'Multipliziere die Komponenten paarweise.',
    'vec.dot.hint.product.2':
      'Addiere die Produkte. Achtung bei den Vorzeichen: Minus mal Minus gibt Plus.',
    'vec.dot.hint.choice.1': 'Das Skalarprodukt ist eine Zahl, kein Vektor.',
    'vec.dot.hint.choice.2': 'Erste Komponente mal erste Komponente plus zweite mal zweite.',
    'vec.dot.hint.angle.1':
      'Der Kosinus des Winkels ist das Skalarprodukt geteilt durch das Produkt der Längen.',
    'vec.dot.hint.angle.2':
      'Berechne a · b, die beiden Längen und den Kosinus. Dann arccos auf dem Taschenrechner.',
    'vec.dot.hint.orthogonal.1': 'Orthogonal heisst: Das Skalarprodukt ist 0.',
    'vec.dot.hint.orthogonal.2': 'Berechne a · b und schaue, ob 0 herauskommt.',
    'vec.dot.hint.param.1': 'Orthogonal heisst: Das Skalarprodukt ist 0.',
    'vec.dot.hint.param.2': 'Schreibe a · b mit t hin, setze es gleich 0 und löse nach t auf.',
    'vec.dot.hint.triangle.1': 'Nimm die beiden Vektoren, die bei B anfangen.',
    'vec.dot.hint.triangle.2':
      'Berechne die Vektoren von B nach A und von B nach C, dann den Winkel zwischen ihnen mit dem Skalarprodukt.',
    'vec.dot.feedback.sign-lost':
      'Achtung bei den Vorzeichen: Ein Produkt mit einer negativen Zahl ist negativ, zum Beispiel 2 · (−1) = −2. Rechne die Produkte noch einmal mit Vorzeichen.',
    'vec.dot.feedback.vector-result':
      'Das Skalarprodukt ist eine Zahl, kein Vektor. Addiere die Produkte der Komponenten.',
    'vec.dot.feedback.angle-sin':
      'Du hast den Sinus statt den Kosinus genommen. Das Skalarprodukt geteilt durch die Längen ist cos φ: Nimm arccos.',
    'vec.dot.feedback.angle-vertex-direction':
      'Deine Vektoren fangen nicht beide bei B an. So erhältst du den Nebenwinkel 180° − β. Nimm die Vektoren von B nach A und von B nach C.',
    'vec.dot.feedback.param-sign':
      'Achtung beim Vorzeichen eines Produkts, zum Beispiel 3 · (−2) = −6. Schreibe die Gleichung noch einmal mit allen Vorzeichen.',
    'vec.dot.feedback.param-parallel':
      'Du hast die Komponenten verhältnisgleich gemacht. Das ist die Bedingung für parallel. Orthogonal heisst: Das Skalarprodukt ist 0.',
    'vec.dot.lesson.meaning':
      'Das Skalarprodukt sagt, wie stark zwei Pfeile in die gleiche Richtung zeigen. Gleiche Richtung: gross und positiv. Senkrecht: 0. Entgegengesetzt: negativ.',
    'vec.dot.lesson.compute':
      'Du rechnest es so: Komponenten paarweise multiplizieren und addieren. Für {a} und {b} gibt das 3 · 4 + 4 · 3 = 24. Das Ergebnis ist eine Zahl.',
    'vec.dot.lesson.angle':
      'Für den Winkel gilt: Kosinus des Winkels = Skalarprodukt geteilt durch das Produkt der Längen. Hier 24 : (5 · 5) = 0.96, also φ ≈ 16.3°.',
    'vec.dot.lesson.cosine-rule':
      'Warum passt die Formel zum Winkel? Die Vektoren a, b und a − b bilden ein Dreieck. Der Kosinussatz gibt |a − b|² = |a|² + |b|² − 2 · |a| · |b| · cos φ.',
    'vec.dot.lesson.expand':
      'Rechnet man |a − b|² mit den Komponenten aus, kommt |a|² + |b|² − 2 · a · b heraus. Vergleiche: a · b = |a| · |b| · cos φ.',
    'vec.dot.lesson.right-angle':
      'Bei 90° ist cos φ = 0. Darum gilt: a und b sind orthogonal genau dann, wenn a · b = 0. Den Winkel selbst brauchst du dafür nicht.',
    'vec.dot.lesson.practice': 'Jetzt du.',
    // vec.cross
    'vec.cross.prompt.area2d':
      'Berechne den Flächeninhalt des Parallelogramms, das von {a} und {b} aufgespannt wird.',
    'vec.cross.prompt.area2d-triangle':
      'Berechne den Flächeninhalt des Dreiecks mit den Ecken {A}, {B} und {C}.',
    'vec.cross.prompt.product': 'Berechne das Vektorprodukt von {a} und {b}.',
    'vec.cross.prompt.area':
      'Berechne den Flächeninhalt des Parallelogramms, das von {a} und {b} aufgespannt wird.',
    'vec.cross.prompt.triangle':
      'Berechne den Flächeninhalt des Dreiecks mit den Ecken {A}, {B} und {C}.',
    'vec.cross.prompt.normal':
      'Die Ebene geht durch {A}, {B} und {C}. Berechne den Normalenvektor als Vektorprodukt der Vektoren von A nach B und von A nach C (in dieser Reihenfolge).',
    'vec.cross.step.vectors': 'Die Vektoren von A nach B und von A nach C:',
    'vec.cross.step.det':
      'In der Ebene ist der Flächeninhalt des Parallelogramms der Betrag von a₁ · b₂ − a₂ · b₁:',
    'vec.cross.step.half': 'Das Dreieck ist die Hälfte des Parallelogramms: {p} : 2 = {A}.',
    'vec.cross.step.det-result': 'Der Flächeninhalt ist {A}.',
    'vec.cross.step.normal-plan':
      'Der Normalenvektor steht senkrecht auf beiden Vektoren in der Ebene. Das Vektorprodukt liefert so einen Vektor.',
    'vec.cross.step.pattern':
      'Jede Komponente nach dem Muster: Decke die Zeile ab und rechne über Kreuz. Achtung bei der mittleren Komponente.',
    'vec.cross.step.check':
      'Kontrolle: Das Ergebnis steht senkrecht auf beiden Vektoren, beide Skalarprodukte sind 0.',
    'vec.cross.step.length':
      'Die Länge des Vektorprodukts ist der Flächeninhalt des Parallelogramms:',
    'vec.cross.step.triangle-half': 'Das Dreieck ist die Hälfte davon: Der Flächeninhalt ist {A}.',
    'vec.cross.step.area-result': 'Der Flächeninhalt ist {A}.',
    'vec.cross.step.result': 'Also ist {v}.',
    'vec.cross.spoken.product': 'Vektor {a} kreuz Vektor {b}',
    'vec.cross.hint.area2d.1':
      'In der Ebene ist der Flächeninhalt des Parallelogramms der Betrag von a₁ · b₂ − a₂ · b₁.',
    'vec.cross.hint.area2d.2':
      'Für ein Dreieck nimmst du die Vektoren von A nach B und von A nach C und halbierst am Schluss.',
    'vec.cross.hint.product.1':
      'Erste Komponente: a₂ · b₃ − a₃ · b₂. Die anderen nach dem gleichen Muster, im Kreis weiter.',
    'vec.cross.hint.product.2':
      'Mittlere Komponente: a₃ · b₁ − a₁ · b₃. Kontrolliere: Das Ergebnis mal a und mal b gibt je 0.',
    'vec.cross.hint.area.1':
      'Die Länge des Vektorprodukts ist der Flächeninhalt des Parallelogramms.',
    'vec.cross.hint.area.2': 'Berechne a × b und dann seine Länge.',
    'vec.cross.hint.triangle.1':
      'Das Dreieck ist die Hälfte des Parallelogramms, das von den Vektoren von A nach B und von A nach C aufgespannt wird.',
    'vec.cross.hint.triangle.2': 'Berechne das Vektorprodukt, seine Länge, und halbiere.',
    'vec.cross.hint.normal.1': 'Berechne zuerst die Vektoren von A nach B und von A nach C.',
    'vec.cross.hint.normal.2':
      'Ihr Vektorprodukt steht senkrecht auf beiden. Halte die Reihenfolge ein: zuerst der Vektor nach B.',
    'vec.cross.feedback.middle-sign':
      'Achtung bei der mittleren Komponente: Sie ist a₃ · b₁ − a₁ · b₃. Mit der Kontrolle per Skalarprodukt fällt der Fehler auf.',
    'vec.cross.feedback.order-swapped':
      'Du hast die Reihenfolge vertauscht. b × a zeigt in die Gegenrichtung von a × b. Rechne in der verlangten Reihenfolge.',
    'vec.cross.feedback.componentwise':
      'Du hast Komponente mal Komponente gerechnet. Das Vektorprodukt rechnet über Kreuz. Kontrolle: Das Ergebnis muss auf beiden Vektoren senkrecht stehen.',
    'vec.cross.feedback.triangle-no-half':
      'Das ist der Flächeninhalt des Parallelogramms. Das Dreieck ist die Hälfte davon.',
    'vec.cross.feedback.area-product-of-lengths':
      'Du hast die Längen multipliziert, als wäre es ein Rechteck. Bei schrägen Seiten ist die Fläche kleiner: Nimm die Länge des Vektorprodukts.',
    'vec.cross.lesson.plane':
      'In der Ebene spannen {a} und {b} ein Parallelogramm auf. Sein Flächeninhalt ist der Betrag von a₁ · b₂ − a₂ · b₁, hier 4 · 3 − 1 · 1 = 11.',
    'vec.cross.lesson.space':
      'Im Raum gibt es das Vektorprodukt a × b. Es ist ein neuer Vektor, der auf a und auf b senkrecht steht. Seine Länge ist der Flächeninhalt des Parallelogramms.',
    'vec.cross.lesson.pattern':
      'Die Komponenten über Kreuz: a₂b₃ − a₃b₂, dann a₃b₁ − a₁b₃, dann a₁b₂ − a₂b₁. Kontrolle: Das Ergebnis mal a und mal b gibt je 0. Die Reihenfolge zählt: b × a zeigt in die Gegenrichtung.',
    'vec.cross.lesson.practice': 'Jetzt du.',
    // Summary
    'vec.basics.summary.h-coords': 'Vektoren in Koordinaten',
    'vec.basics.summary.coords':
      'Der Vektor von A nach B ist Ende minus Anfang. Rechnen geht Komponente für Komponente.',
    'vec.basics.summary.midpoint':
      'Mittelpunkt: Koordinaten addieren und halbieren. Parallelogramm ABCD: Gegenüberliegende Seiten sind gleiche Vektoren.',
    'vec.basics.summary.collinear':
      'Kollinear (parallel): Ein Vektor ist ein Vielfaches des anderen.',
    'vec.basics.summary.h-length': 'Länge und Abstand',
    'vec.basics.summary.length':
      'Die Länge eines Vektors kommt aus dem Satz des Pythagoras. Der Abstand zweier Punkte ist die Länge des Vektors zwischen ihnen.',
    'vec.basics.summary.h-dot': 'Skalarprodukt und Winkel',
    'vec.basics.summary.dot':
      'Das Skalarprodukt ist eine Zahl. Es ist 0 genau dann, wenn die Vektoren orthogonal sind; positiv bei spitzem, negativ bei stumpfem Winkel.',
    'vec.basics.summary.h-cross': 'Vektorprodukt und Fläche',
    'vec.basics.summary.cross':
      'Das Vektorprodukt (nur im Raum) steht senkrecht auf a und b. Seine Länge ist der Flächeninhalt des Parallelogramms, die Hälfte davon der des Dreiecks. In der Ebene: |a₁b₂ − a₂b₁|.',
    'vec.basics.summary.parallelogram': 'Das Parallelogramm, das von a und b aufgespannt wird.',
    'vec.basics.summary.word.vector': 'Vektor',
    'vec.basics.summary.word.vector.meaning':
      'Alle Pfeile mit gleicher Länge und Richtung. In Koordinaten eine Spalte von Zahlen.',
    'vec.basics.summary.word.position': 'Ortsvektor',
    'vec.basics.summary.word.position.meaning':
      'Der Vektor vom Ursprung O zu einem Punkt P. Seine Komponenten sind die Koordinaten von P.',
    'vec.basics.summary.word.length': 'Länge, Betrag',
    'vec.basics.summary.word.length.meaning': 'Wie lang der Pfeil ist. Geschrieben |a|.',
    'vec.basics.summary.word.unit': 'Einheitsvektor',
    'vec.basics.summary.word.unit.meaning': 'Ein Vektor der Länge 1.',
    'vec.basics.summary.word.collinear': 'kollinear',
    'vec.basics.summary.word.collinear.meaning':
      'Vektoren sind kollinear, wenn einer ein Vielfaches des anderen ist. Punkte sind kollinear, wenn sie auf einer Geraden liegen.',
    'vec.basics.summary.word.dot': 'Skalarprodukt',
    'vec.basics.summary.word.dot.meaning':
      'a · b: eine Zahl, die Komponenten paarweise multipliziert und addiert.',
    'vec.basics.summary.word.orthogonal': 'orthogonal',
    'vec.basics.summary.word.orthogonal.meaning': 'Senkrecht zueinander: Das Skalarprodukt ist 0.',
    'vec.basics.summary.word.cross': 'Vektorprodukt',
    'vec.basics.summary.word.cross.meaning':
      'a × b: ein Vektor, der auf a und b senkrecht steht. Auch Kreuzprodukt.',
    'vec.basics.summary.word.normal': 'Normalenvektor',
    'vec.basics.summary.word.normal.meaning': 'Ein Vektor, der senkrecht auf einer Ebene steht.',
    // Uses
    'vec.basics.use.map.who': 'Unterwegs mit der Karte',
    'vec.basics.use.map.said':
      'Auf der Landeskarte hat jeder Punkt Koordinaten in Metern. Liegt ein Gipfel 3 km östlich und 4 km nördlich von dir, ist er in der Luftlinie 5 km entfernt: die Länge des Vektors.',
    'vec.basics.use.game.who': 'Eine Spieleprogrammiererin',
    'vec.basics.use.game.said':
      'Eine Spielfigur schaut in Richtung (3, 4), ein Gegner steht in Richtung (4, 3). Das Skalarprodukt gibt den Winkel dazwischen, etwa 16°. Ist er klein genug, sieht die Figur den Gegner.',
    'vec.basics.use.plot.who': 'Ein Geomatiker in Ausbildung',
    'vec.basics.use.plot.said':
      'Er misst die Ecken eines dreieckigen Grundstücks in Metern ein: O(0 | 0), P(40 | 10) und Q(x | 30). Den Flächeninhalt rechnet er aus den Koordinaten: die Hälfte von |40 · 30 − 10 · x|.',
    'vec.basics.use.plot.x': 'x-Koordinate von Q in m',
    'vec.basics.use.plot.area': 'Flächeninhalt',
    'vec.basics.use.cnc.who': 'Eine Polymechanikerin in Ausbildung',
    'vec.basics.use.cnc.said':
      'Ihre CNC-Fräse fährt das Werkzeug um den Vektor (30, 40, 0) in Millimetern. Die Länge des Wegs ist 50 mm. Für schräge Bohrungen rechnet sie Winkel zwischen Richtungen aus.',
    'vec.basics.use.physics.who': 'Eine Ingenieurin',
    'vec.basics.use.physics.said':
      'Arbeit ist das Skalarprodukt von Kraft und Weg. Eine Kraft von 100 N zeigt nach unten, die Last bewegt sich 3 m zur Seite und z m nach oben. Nur der Weg nach oben zählt, und die Arbeit ist negativ. Im Studium folgen Drehmomente mit dem Vektorprodukt.',
    'vec.basics.use.physics.z': 'Weg nach oben z in m',
    'vec.basics.use.physics.work': 'Arbeit der Kraft',
  },
  'fr-CH': {
    // Shared
    'vec.basics.spoken.named': 'Vecteur {name} de composantes {list}',
    'vec.basics.spoken.column': 'le vecteur de composantes {list}',
    'vec.basics.spoken.point': '{name} de coordonnées {list}',
    'vec.basics.calculator-round1': 'Calcule avec la calculatrice et arrondis à une décimale.',
    'vec.basics.exact': 'Donne le résultat exact, avec une racine si nécessaire.',
    // vec.coords
    'vec.coords.spoken.ab': 'A B',
    'vec.coords.spoken.vector': 'Vecteur {name}',
    'vec.coords.spoken.u-with-s': 'Vecteur u de composantes {x}, {y} et s',
    'vec.coords.prompt.between': 'Les points {A} et {B} sont donnés. Détermine le vecteur {AB}.',
    'vec.coords.prompt.combine': 'On donne {a} et {b}. Calcule {expr}.',
    'vec.coords.prompt.multiple': 'On donne {a}. Calcule {expr}.',
    'vec.coords.prompt.midpoint': 'Détermine le milieu M du segment entre {A} et {B}.',
    'vec.coords.prompt.endpoint':
      'M est le milieu du segment AB. On donne {A} et {M}. Détermine le point B.',
    'vec.coords.prompt.fourth':
      'ABCD est un parallélogramme avec {p}, {q} et {r}. Détermine les coordonnées du sommet {X}.',
    'vec.coords.prompt.fourth-space':
      'ABCD est un parallélogramme dans l’espace avec {p}, {q} et {r}. Détermine le vecteur position du sommet {X}.',
    'vec.coords.prompt.collinear':
      'Détermine s pour que {u} et {w} soient colinéaires (parallèles).',
    'vec.coords.prompt.on-line': 'Les points {A}, {B} et {C} sont-ils alignés ?',
    'vec.coords.option.yes': 'Oui, ils sont alignés.',
    'vec.coords.option.no': 'Non, ils ne sont pas alignés.',
    'vec.coords.step.end-minus-start': 'Le vecteur de A à B est l’arrivée moins le départ : B − A.',
    'vec.coords.step.check-between': 'Donc {v}. Contrôle : A plus le vecteur donne B.',
    'vec.coords.step.componentwise':
      'Calcule composante par composante : d’abord fois le nombre, puis additionne ou soustrais.',
    'vec.coords.step.combine-result': 'Le résultat est {v}.',
    'vec.coords.step.midpoint': 'Additionne les coordonnées de A et B et divise par deux :',
    'vec.coords.step.midpoint-check': 'Le milieu est {M}. Il est exactement entre A et B.',
    'vec.coords.step.endpoint-am': 'Le vecteur de A à M :',
    'vec.coords.step.endpoint-b':
      'De M à B, il y a la même distance que de A à M. Ajoute encore une fois le vecteur à M :',
    'vec.coords.step.endpoint-result': 'Donc {B}.',
    'vec.coords.step.fourth-equal':
      'Dans un parallélogramme, les côtés opposés sont des vecteurs égaux. De {N} à {X}, c’est donc comme pour {side}.',
    'vec.coords.step.fourth-side': 'Calcule ce vecteur : arrivée moins départ.',
    'vec.coords.step.fourth-add': 'Ajoute-le à {N}. Cela donne {X} :',
    'vec.coords.step.fourth-result': 'Le sommet manquant est {X}.',
    'vec.coords.step.fourth-result-space':
      'Le sommet manquant est {X}. Son vecteur position a ces coordonnées.',
    'vec.coords.step.fourth-check': 'Contrôle : les deux diagonales ont le même milieu.',
    'vec.coords.step.parallel':
      'Colinéaires signifie : un vecteur est un multiple de l’autre, donc w = k · u avec le même nombre k dans chaque composante.',
    'vec.coords.step.factor': 'Des composantes connues, on tire k = {k} :',
    'vec.coords.step.solve-s': 'La troisième composante doit aussi convenir :',
    'vec.coords.step.two-vectors': 'Calcule les vecteurs de A à B et de A à C :',
    'vec.coords.step.try-factor':
      'Si les points sont alignés, le deuxième vecteur est un multiple du premier. Une composante donne le facteur {r}.',
    'vec.coords.step.on-line-yes':
      'Le facteur {r} convient pour chaque composante. Donc A, B et C sont alignés.',
    'vec.coords.step.on-line-no':
      'Le facteur {r} ne convient pas pour chaque composante. Donc A, B et C ne sont pas alignés.',
    'vec.coords.hint.between.1': 'Arrivée moins départ : B − A.',
    'vec.coords.hint.between.2':
      'Calcule pour chaque coordonnée : coordonnée de B moins coordonnée de A.',
    'vec.coords.hint.combine.1': 'Calcule composante par composante.',
    'vec.coords.hint.combine.2':
      'Multiplie d’abord chaque composante par son nombre. Attention : moins fois moins donne plus.',
    'vec.coords.hint.midpoint.1': 'Le milieu est exactement au centre entre A et B.',
    'vec.coords.hint.midpoint.2': 'Additionne les coordonnées de A et B et divise par deux.',
    'vec.coords.hint.endpoint.1': 'De A à M, il y a la même distance que de M à B.',
    'vec.coords.hint.endpoint.2': 'Calcule le vecteur de A à M et ajoute-le à M.',
    'vec.coords.hint.fourth.1': 'Les côtés opposés d’un parallélogramme sont des vecteurs égaux.',
    'vec.coords.hint.fourth.2':
      'Parcours les sommets dans l’ordre A, B, C, D. Par exemple, le vecteur de A à B est égal au vecteur de D à C.',
    'vec.coords.hint.collinear.1': 'Colinéaires signifie : un vecteur est un multiple de l’autre.',
    'vec.coords.hint.collinear.2':
      'Détermine le facteur k à partir des composantes connues et calcule s avec lui.',
    'vec.coords.hint.on-line.1': 'Calcule les vecteurs de A à B et de A à C.',
    'vec.coords.hint.on-line.2':
      'Les points sont alignés si le deuxième vecteur est un multiple du premier.',
    'vec.coords.feedback.ab-reversed':
      'Tu as calculé départ moins arrivée. Le vecteur de A à B est arrivée moins départ : B − A. Contrôle : A plus le vecteur doit donner B.',
    'vec.coords.feedback.midpoint-no-half':
      'Tu as additionné les coordonnées, mais tu n’as pas divisé par deux. Le milieu est entre A et B.',
    'vec.coords.feedback.midpoint-vector':
      'Tu as calculé la moitié du vecteur de A à B. Le milieu est un point : pars de A et avance de la moitié du vecteur.',
    'vec.coords.feedback.fourth-vertex-wrong-pair':
      'Tu as combiné les sommets dans le mauvais ordre. Dans le parallélogramme ABCD, le vecteur de A à B est égal au vecteur de D à C. Résous avec cela pour le sommet manquant.',
    'vec.coords.feedback.minus-sign-lost':
      'Attention au moins : soustraire une composante négative revient à additionner, par exemple −(−2) = +2.',
    'vec.coords.feedback.scalar-one-component':
      'Le nombre devant le vecteur multiplie chaque composante, pas seulement la première.',
    'vec.coords.feedback.collinear-additive':
      'Tu as ajouté la même différence. Colinéaires signifie : le même facteur k dans chaque composante.',
    'vec.coords.lesson.steps':
      'Un vecteur dit combien de pas tu fais vers la droite et vers le haut (dans l’espace, aussi en hauteur). De {A} à {B}, il y a 3 pas vers la droite et 4 vers le haut : le vecteur {v}.',
    'vec.coords.lesson.end-minus-start':
      'Tu le calcules ainsi : arrivée moins départ, donc B − A. Contrôle : A plus le vecteur redonne B.',
    'vec.coords.lesson.combine':
      'Tu calcules sommes et multiples composante par composante. Deux chemins à la suite donnent la somme. Un facteur 3 rend la flèche trois fois plus longue, un facteur négatif la retourne.',
    'vec.coords.lesson.practice': 'À toi.',
    // vec.length
    'vec.length.prompt.norm': 'Calcule la norme du vecteur {a}.',
    'vec.length.prompt.distance': 'Calcule la distance entre les points {A} et {B}.',
    'vec.length.prompt.scaled':
      'Détermine le vecteur de norme {L} qui pointe dans la même direction que {a}.',
    'vec.length.prompt.unit': 'Détermine le vecteur unitaire dans la direction de {a}.',
    'vec.length.step.pythagoras':
      'Pythagore : élève les composantes au carré, additionne-les et prends la racine.',
    'vec.length.step.pythagoras-space':
      'Pythagore dans l’espace : élève les trois composantes au carré, additionne-les et prends la racine.',
    'vec.length.step.exact': 'La racine ne tombe pas juste. Le résultat exact est {r}.',
    'vec.length.step.result-norm':
      'La norme est {r}. Une norme n’est jamais négative, même si des composantes le sont.',
    'vec.length.step.result-distance': 'La distance est {r}.',
    'vec.length.step.distance-vector': 'La distance est la norme du vecteur de A à B :',
    'vec.length.step.distance-length': 'Sa norme :',
    'vec.length.step.length-first': 'D’abord la norme de a :',
    'vec.length.step.factor':
      'Le nouveau vecteur doit avoir une norme de {L}, celle de a est {len}. Il te faut donc le facteur {k}.',
    'vec.length.step.unit-divide':
      'Un vecteur unitaire a une norme de 1. Divise a par sa norme {len}.',
    'vec.length.step.multiply': 'Multiplie chaque composante par ce facteur :',
    'vec.length.step.check-length':
      'Contrôle : {v} a la norme {L} et pointe dans la même direction que a.',
    'vec.length.hint.norm.1': 'La norme vient du théorème de Pythagore.',
    'vec.length.hint.norm.2': 'Élève les composantes au carré, additionne-les et prends la racine.',
    'vec.length.hint.distance.1': 'La distance est la norme du vecteur de A à B.',
    'vec.length.hint.distance.2': 'Calcule d’abord B − A, puis la norme de ce vecteur.',
    'vec.length.hint.scaled.1': 'Calcule d’abord la norme de a.',
    'vec.length.hint.scaled.2':
      'Combien de fois la norme de a tient-elle dans la norme voulue ? Multiplie a par ce facteur.',
    'vec.length.hint.unit.1': 'Un vecteur unitaire a une norme de 1.',
    'vec.length.hint.unit.2': 'Divise chaque composante par la norme de a.',
    'vec.length.feedback.no-root':
      'Tu as additionné les carrés, mais tu as oublié la racine. La norme est la racine de cette somme.',
    'vec.length.feedback.sum-components':
      'Tu as additionné les composantes. C’est le chemin le long des côtés. La flèche est le côté oblique : Pythagore.',
    'vec.length.feedback.points-added':
      'Tu as additionné les coordonnées. Pour la distance, il te faut les différences : B − A.',
    'vec.length.feedback.unit-by-square':
      'Tu as divisé par le carré de la norme. Divise par la norme elle-même. Contrôle : le résultat doit avoir la norme voulue.',
    'vec.length.feedback.root-per-component':
      'Tu as pris la racine de chaque carré séparément. La racine d’une somme n’est pas la somme des racines : additionne d’abord, puis prends la racine.',
    'vec.length.lesson.explain':
      'Un vecteur {v} est comme un chemin : 3 pas vers la droite, 4 vers le haut. Quelle est la longueur de la flèche ? Pythagore : la racine de 3² + 4², donc 5.',
    'vec.length.lesson.space':
      'Dans l’espace, la troisième composante s’ajoute. Pythagore deux fois : la norme de (2, 3, 6) est la racine de 4 + 9 + 36 = 49, donc 7.',
    'vec.length.lesson.distance':
      'La distance entre deux points est la norme du vecteur qui les relie : d’abord B − A, puis la norme.',
    'vec.length.lesson.practice': 'À toi.',
    // vec.dot
    'vec.dot.prompt.product': 'Calcule le produit scalaire de {a} et {b}.',
    'vec.dot.prompt.choice': 'On donne {a} et {b}. Quel est le produit scalaire a · b ?',
    'vec.dot.prompt.angle': 'Calcule l’angle φ entre {a} et {b}.',
    'vec.dot.prompt.orthogonal': '{a} et {b} sont-ils orthogonaux (perpendiculaires) ?',
    'vec.dot.prompt.param': 'Détermine t pour que {a} et {b} soient orthogonaux.',
    'vec.dot.prompt.triangle':
      'On donne le triangle de sommets {A}, {B} et {C}. Calcule l’angle β au sommet B.',
    'vec.dot.option.yes': 'Oui, ils sont orthogonaux.',
    'vec.dot.option.no': 'Non, ils ne sont pas orthogonaux.',
    'vec.dot.step.product': 'Multiplie les composantes deux à deux et additionne les produits :',
    'vec.dot.step.a-number': 'Le produit scalaire est un nombre, pas un vecteur : {p}.',
    'vec.dot.step.lengths': 'Les normes des deux vecteurs :',
    'vec.dot.step.cos': 'Remplace dans la formule du cosinus :',
    'vec.dot.step.arccos-acute':
      'Le produit scalaire est positif, donc l’angle est aigu. Avec arccos sur la calculatrice :',
    'vec.dot.step.arccos-obtuse':
      'Le produit scalaire est négatif, donc l’angle est obtus. Avec arccos sur la calculatrice :',
    'vec.dot.step.orthogonal-yes': 'Le produit scalaire est 0. Donc les vecteurs sont orthogonaux.',
    'vec.dot.step.orthogonal-no':
      'Le produit scalaire est {p}, pas 0. Donc les vecteurs ne sont pas orthogonaux.',
    'vec.dot.step.param-zero': 'Orthogonaux signifie : le produit scalaire est 0.',
    'vec.dot.step.param-equation': 'Écris le produit scalaire avec t et pose-le égal à 0 :',
    'vec.dot.step.param-solve': 'Résous en t :',
    'vec.dot.step.param-check': 'Contrôle avec t = {t} : le produit scalaire est 0.',
    'vec.dot.step.from-vertex':
      'L’angle en B est entre les vecteurs qui partent tous deux de B : de B à A et de B à C.',
    'vec.dot.hint.product.1': 'Multiplie les composantes deux à deux.',
    'vec.dot.hint.product.2':
      'Additionne les produits. Attention aux signes : moins fois moins donne plus.',
    'vec.dot.hint.choice.1': 'Le produit scalaire est un nombre, pas un vecteur.',
    'vec.dot.hint.choice.2':
      'Première composante fois première composante plus deuxième fois deuxième.',
    'vec.dot.hint.angle.1':
      'Le cosinus de l’angle est le produit scalaire divisé par le produit des normes.',
    'vec.dot.hint.angle.2':
      'Calcule a · b, les deux normes et le cosinus. Puis arccos sur la calculatrice.',
    'vec.dot.hint.orthogonal.1': 'Orthogonaux signifie : le produit scalaire est 0.',
    'vec.dot.hint.orthogonal.2': 'Calcule a · b et regarde si tu obtiens 0.',
    'vec.dot.hint.param.1': 'Orthogonaux signifie : le produit scalaire est 0.',
    'vec.dot.hint.param.2': 'Écris a · b avec t, pose-le égal à 0 et résous en t.',
    'vec.dot.hint.triangle.1': 'Prends les deux vecteurs qui partent de B.',
    'vec.dot.hint.triangle.2':
      'Calcule les vecteurs de B à A et de B à C, puis l’angle entre eux avec le produit scalaire.',
    'vec.dot.feedback.sign-lost':
      'Attention aux signes : un produit avec un nombre négatif est négatif, par exemple 2 · (−1) = −2. Refais les produits avec les signes.',
    'vec.dot.feedback.vector-result':
      'Le produit scalaire est un nombre, pas un vecteur. Additionne les produits des composantes.',
    'vec.dot.feedback.angle-sin':
      'Tu as pris le sinus au lieu du cosinus. Le produit scalaire divisé par les normes vaut cos φ : prends arccos.',
    'vec.dot.feedback.angle-vertex-direction':
      'Tes vecteurs ne partent pas tous deux de B. Tu obtiens ainsi l’angle supplémentaire 180° − β. Prends les vecteurs de B à A et de B à C.',
    'vec.dot.feedback.param-sign':
      'Attention au signe d’un produit, par exemple 3 · (−2) = −6. Réécris l’équation avec tous les signes.',
    'vec.dot.feedback.param-parallel':
      'Tu as rendu les composantes proportionnelles. C’est la condition pour être parallèles. Orthogonaux signifie : le produit scalaire est 0.',
    'vec.dot.lesson.meaning':
      'Le produit scalaire dit à quel point deux flèches pointent dans la même direction. Même direction : grand et positif. Perpendiculaires : 0. Opposées : négatif.',
    'vec.dot.lesson.compute':
      'Tu le calcules ainsi : multiplier les composantes deux à deux et additionner. Pour {a} et {b}, cela donne 3 · 4 + 4 · 3 = 24. Le résultat est un nombre.',
    'vec.dot.lesson.angle':
      'Pour l’angle, on a : cosinus de l’angle = produit scalaire divisé par le produit des normes. Ici 24 : (5 · 5) = 0,96, donc φ ≈ 16,3°.',
    'vec.dot.lesson.cosine-rule':
      'Pourquoi la formule convient-elle à l’angle ? Les vecteurs a, b et a − b forment un triangle. Le théorème du cosinus donne |a − b|² = |a|² + |b|² − 2 · |a| · |b| · cos φ.',
    'vec.dot.lesson.expand':
      'Si on calcule |a − b|² avec les composantes, on obtient |a|² + |b|² − 2 · a · b. Compare : a · b = |a| · |b| · cos φ.',
    'vec.dot.lesson.right-angle':
      'À 90°, cos φ = 0. C’est pourquoi : a et b sont orthogonaux si et seulement si a · b = 0. Tu n’as pas besoin de l’angle lui-même.',
    'vec.dot.lesson.practice': 'À toi.',
    // vec.cross
    'vec.cross.prompt.area2d': 'Calcule l’aire du parallélogramme engendré par {a} et {b}.',
    'vec.cross.prompt.area2d-triangle': 'Calcule l’aire du triangle de sommets {A}, {B} et {C}.',
    'vec.cross.prompt.product': 'Calcule le produit vectoriel de {a} et {b}.',
    'vec.cross.prompt.area': 'Calcule l’aire du parallélogramme engendré par {a} et {b}.',
    'vec.cross.prompt.triangle': 'Calcule l’aire du triangle de sommets {A}, {B} et {C}.',
    'vec.cross.prompt.normal':
      'Le plan passe par {A}, {B} et {C}. Calcule le vecteur normal comme produit vectoriel des vecteurs de A à B et de A à C (dans cet ordre).',
    'vec.cross.step.vectors': 'Les vecteurs de A à B et de A à C :',
    'vec.cross.step.det':
      'Dans le plan, l’aire du parallélogramme est la valeur absolue de a₁ · b₂ − a₂ · b₁ :',
    'vec.cross.step.half': 'Le triangle est la moitié du parallélogramme : {p} : 2 = {A}.',
    'vec.cross.step.det-result': 'L’aire est {A}.',
    'vec.cross.step.normal-plan':
      'Le vecteur normal est perpendiculaire aux deux vecteurs du plan. Le produit vectoriel fournit un tel vecteur.',
    'vec.cross.step.pattern':
      'Chaque composante suit le schéma : cache la ligne et calcule en croix. Attention à la composante du milieu.',
    'vec.cross.step.check':
      'Contrôle : le résultat est perpendiculaire aux deux vecteurs, les deux produits scalaires valent 0.',
    'vec.cross.step.length': 'La norme du produit vectoriel est l’aire du parallélogramme :',
    'vec.cross.step.triangle-half': 'Le triangle en est la moitié : l’aire est {A}.',
    'vec.cross.step.area-result': 'L’aire est {A}.',
    'vec.cross.step.result': 'Donc {v}.',
    'vec.cross.spoken.product': 'Vecteur {a} vectoriel vecteur {b}',
    'vec.cross.hint.area2d.1':
      'Dans le plan, l’aire du parallélogramme est la valeur absolue de a₁ · b₂ − a₂ · b₁.',
    'vec.cross.hint.area2d.2':
      'Pour un triangle, prends les vecteurs de A à B et de A à C et divise par deux à la fin.',
    'vec.cross.hint.product.1':
      'Première composante : a₂ · b₃ − a₃ · b₂. Les autres suivent le même schéma, en tournant.',
    'vec.cross.hint.product.2':
      'Composante du milieu : a₃ · b₁ − a₁ · b₃. Contrôle : le résultat fois a et fois b donne 0 à chaque fois.',
    'vec.cross.hint.area.1': 'La norme du produit vectoriel est l’aire du parallélogramme.',
    'vec.cross.hint.area.2': 'Calcule a × b, puis sa norme.',
    'vec.cross.hint.triangle.1':
      'Le triangle est la moitié du parallélogramme engendré par les vecteurs de A à B et de A à C.',
    'vec.cross.hint.triangle.2': 'Calcule le produit vectoriel, sa norme, et divise par deux.',
    'vec.cross.hint.normal.1': 'Calcule d’abord les vecteurs de A à B et de A à C.',
    'vec.cross.hint.normal.2':
      'Leur produit vectoriel est perpendiculaire aux deux. Respecte l’ordre : d’abord le vecteur vers B.',
    'vec.cross.feedback.middle-sign':
      'Attention à la composante du milieu : c’est a₃ · b₁ − a₁ · b₃. Avec le contrôle par le produit scalaire, l’erreur se voit.',
    'vec.cross.feedback.order-swapped':
      'Tu as inversé l’ordre. b × a pointe dans la direction opposée à a × b. Calcule dans l’ordre demandé.',
    'vec.cross.feedback.componentwise':
      'Tu as calculé composante fois composante. Le produit vectoriel se calcule en croix. Contrôle : le résultat doit être perpendiculaire aux deux vecteurs.',
    'vec.cross.feedback.triangle-no-half':
      'C’est l’aire du parallélogramme. Le triangle en est la moitié.',
    'vec.cross.feedback.area-product-of-lengths':
      'Tu as multiplié les normes comme pour un rectangle. Avec des côtés obliques, l’aire est plus petite : prends la norme du produit vectoriel.',
    'vec.cross.lesson.plane':
      'Dans le plan, {a} et {b} engendrent un parallélogramme. Son aire est la valeur absolue de a₁ · b₂ − a₂ · b₁, ici 4 · 3 − 1 · 1 = 11.',
    'vec.cross.lesson.space':
      'Dans l’espace, il y a le produit vectoriel a × b. C’est un nouveau vecteur, perpendiculaire à a et à b. Sa norme est l’aire du parallélogramme.',
    'vec.cross.lesson.pattern':
      'Les composantes en croix : a₂b₃ − a₃b₂, puis a₃b₁ − a₁b₃, puis a₁b₂ − a₂b₁. Contrôle : le résultat fois a et fois b donne 0 à chaque fois. L’ordre compte : b × a pointe dans la direction opposée.',
    'vec.cross.lesson.practice': 'À toi.',
    // Summary
    'vec.basics.summary.h-coords': 'Vecteurs en coordonnées',
    'vec.basics.summary.coords':
      'Le vecteur de A à B est arrivée moins départ. On calcule composante par composante.',
    'vec.basics.summary.midpoint':
      'Milieu : additionner les coordonnées et diviser par deux. Parallélogramme ABCD : les côtés opposés sont des vecteurs égaux.',
    'vec.basics.summary.collinear':
      'Colinéaires (parallèles) : un vecteur est un multiple de l’autre.',
    'vec.basics.summary.h-length': 'Norme et distance',
    'vec.basics.summary.length':
      'La norme d’un vecteur vient du théorème de Pythagore. La distance entre deux points est la norme du vecteur qui les relie.',
    'vec.basics.summary.h-dot': 'Produit scalaire et angle',
    'vec.basics.summary.dot':
      'Le produit scalaire est un nombre. Il vaut 0 exactement quand les vecteurs sont orthogonaux ; positif pour un angle aigu, négatif pour un angle obtus.',
    'vec.basics.summary.h-cross': 'Produit vectoriel et aire',
    'vec.basics.summary.cross':
      'Le produit vectoriel (seulement dans l’espace) est perpendiculaire à a et b. Sa norme est l’aire du parallélogramme, la moitié est celle du triangle. Dans le plan : |a₁b₂ − a₂b₁|.',
    'vec.basics.summary.parallelogram': 'Le parallélogramme engendré par a et b.',
    'vec.basics.summary.word.vector': 'Vecteur',
    'vec.basics.summary.word.vector.meaning':
      'Toutes les flèches de même longueur et de même direction. En coordonnées, une colonne de nombres.',
    'vec.basics.summary.word.position': 'Vecteur position',
    'vec.basics.summary.word.position.meaning':
      'Le vecteur de l’origine O à un point P. Ses composantes sont les coordonnées de P.',
    'vec.basics.summary.word.length': 'Norme',
    'vec.basics.summary.word.length.meaning': 'La longueur de la flèche. Notée |a|.',
    'vec.basics.summary.word.unit': 'Vecteur unitaire',
    'vec.basics.summary.word.unit.meaning': 'Un vecteur de norme 1.',
    'vec.basics.summary.word.collinear': 'colinéaires',
    'vec.basics.summary.word.collinear.meaning':
      'Des vecteurs sont colinéaires si l’un est un multiple de l’autre. Des points sont alignés s’ils sont sur une même droite.',
    'vec.basics.summary.word.dot': 'Produit scalaire',
    'vec.basics.summary.word.dot.meaning':
      'a · b : un nombre qui multiplie les composantes deux à deux et les additionne.',
    'vec.basics.summary.word.orthogonal': 'orthogonaux',
    'vec.basics.summary.word.orthogonal.meaning':
      'Perpendiculaires entre eux : le produit scalaire est 0.',
    'vec.basics.summary.word.cross': 'Produit vectoriel',
    'vec.basics.summary.word.cross.meaning':
      'a × b : un vecteur perpendiculaire à a et b. Aussi appelé produit vectoriel.',
    'vec.basics.summary.word.normal': 'Vecteur normal',
    'vec.basics.summary.word.normal.meaning': 'Un vecteur perpendiculaire à un plan.',
    // Uses
    'vec.basics.use.map.who': 'En route avec la carte',
    'vec.basics.use.map.said':
      'Sur la carte nationale, chaque point a des coordonnées en mètres. Si un sommet est à 3 km à l’est et 4 km au nord de toi, il est à 5 km à vol d’oiseau : la norme du vecteur.',
    'vec.basics.use.game.who': 'Une programmeuse de jeux',
    'vec.basics.use.game.said':
      'Un personnage regarde dans la direction (3, 4), un adversaire se trouve dans la direction (4, 3). Le produit scalaire donne l’angle entre les deux, environ 16°. S’il est assez petit, le personnage voit l’adversaire.',
    'vec.basics.use.plot.who': 'Un géomaticien CFC en formation',
    'vec.basics.use.plot.said':
      'Il mesure en mètres les sommets d’un terrain triangulaire : O(0 | 0), P(40 | 10) et Q(x | 30). Il calcule l’aire à partir des coordonnées : la moitié de |40 · 30 − 10 · x|.',
    'vec.basics.use.plot.x': 'Coordonnée x de Q en m',
    'vec.basics.use.plot.area': 'Aire',
    'vec.basics.use.cnc.who': 'Une polymécanicienne CFC en formation',
    'vec.basics.use.cnc.said':
      'Sa fraiseuse CNC déplace l’outil du vecteur (30, 40, 0) en millimètres. La longueur du trajet est de 50 mm. Pour les perçages obliques, elle calcule des angles entre des directions.',
    'vec.basics.use.physics.who': 'Une ingénieure',
    'vec.basics.use.physics.said':
      'Le travail est le produit scalaire de la force et du déplacement. Une force de 100 N pointe vers le bas, la charge se déplace de 3 m sur le côté et de z m vers le haut. Seul le déplacement vers le haut compte, et le travail est négatif. Aux études suivent les moments de force avec le produit vectoriel.',
    'vec.basics.use.physics.z': 'Déplacement vers le haut z en m',
    'vec.basics.use.physics.work': 'Travail de la force',
  },
  'it-CH': {
    // Shared
    'vec.basics.spoken.named': 'Vettore {name} con le componenti {list}',
    'vec.basics.spoken.column': 'il vettore con le componenti {list}',
    'vec.basics.spoken.point': '{name} con le coordinate {list}',
    'vec.basics.calculator-round1': 'Calcola con la calcolatrice e arrotonda a una cifra decimale.',
    'vec.basics.exact': 'Dai il risultato esatto, se necessario con una radice.',
    // vec.coords
    'vec.coords.spoken.ab': 'A B',
    'vec.coords.spoken.vector': 'Vettore {name}',
    'vec.coords.spoken.u-with-s': 'Vettore u con le componenti {x}, {y} e s',
    'vec.coords.prompt.between': 'Sono dati i punti {A} e {B}. Determina il vettore {AB}.',
    'vec.coords.prompt.combine': 'Sono dati {a} e {b}. Calcola {expr}.',
    'vec.coords.prompt.multiple': 'È dato {a}. Calcola {expr}.',
    'vec.coords.prompt.midpoint': 'Determina il punto medio M del segmento tra {A} e {B}.',
    'vec.coords.prompt.endpoint':
      'M è il punto medio del segmento AB. Sono dati {A} e {M}. Determina il punto B.',
    'vec.coords.prompt.fourth':
      'ABCD è un parallelogramma con {p}, {q} e {r}. Determina le coordinate del vertice {X}.',
    'vec.coords.prompt.fourth-space':
      'ABCD è un parallelogramma nello spazio con {p}, {q} e {r}. Determina il vettore posizione del vertice {X}.',
    'vec.coords.prompt.collinear':
      'Determina s in modo che {u} e {w} siano collineari (paralleli).',
    'vec.coords.prompt.on-line': 'I punti {A}, {B} e {C} sono su una retta?',
    'vec.coords.option.yes': 'Sì, sono su una retta.',
    'vec.coords.option.no': 'No, non sono su una retta.',
    'vec.coords.step.end-minus-start': 'Il vettore da A a B è fine meno inizio: B − A.',
    'vec.coords.step.check-between': 'Quindi {v}. Controllo: A più il vettore dà B.',
    'vec.coords.step.componentwise':
      'Calcola componente per componente: prima per il numero, poi somma o sottrai.',
    'vec.coords.step.combine-result': 'Il risultato è {v}.',
    'vec.coords.step.midpoint': 'Somma le coordinate di A e B e dividi per due:',
    'vec.coords.step.midpoint-check': 'Il punto medio è {M}. Si trova esattamente tra A e B.',
    'vec.coords.step.endpoint-am': 'Il vettore da A a M:',
    'vec.coords.step.endpoint-b':
      'Da M a B la distanza è la stessa che da A a M. Attacca ancora una volta il vettore a M:',
    'vec.coords.step.endpoint-result': 'Quindi {B}.',
    'vec.coords.step.fourth-equal':
      'In un parallelogramma i lati opposti sono vettori uguali. Da {N} a {X} si va quindi come per {side}.',
    'vec.coords.step.fourth-side': 'Calcola questo vettore: fine meno inizio.',
    'vec.coords.step.fourth-add': 'Attaccalo a {N}. Ottieni {X}:',
    'vec.coords.step.fourth-result': 'Il vertice mancante è {X}.',
    'vec.coords.step.fourth-result-space':
      'Il vertice mancante è {X}. Il suo vettore posizione ha queste coordinate.',
    'vec.coords.step.fourth-check': 'Controllo: le due diagonali hanno lo stesso punto medio.',
    'vec.coords.step.parallel':
      'Collineari significa: un vettore è un multiplo dell’altro, quindi w = k · u con lo stesso numero k in ogni componente.',
    'vec.coords.step.factor': 'Dalle componenti note segue k = {k}:',
    'vec.coords.step.solve-s': 'Anche la terza componente deve andare bene:',
    'vec.coords.step.two-vectors': 'Calcola i vettori da A a B e da A a C:',
    'vec.coords.step.try-factor':
      'Se i punti sono su una retta, il secondo vettore è un multiplo del primo. Una componente dà il fattore {r}.',
    'vec.coords.step.on-line-yes':
      'Il fattore {r} va bene in ogni componente. Quindi A, B e C sono su una retta.',
    'vec.coords.step.on-line-no':
      'Il fattore {r} non va bene in ogni componente. Quindi A, B e C non sono su una retta.',
    'vec.coords.hint.between.1': 'Fine meno inizio: B − A.',
    'vec.coords.hint.between.2':
      'Calcola per ogni coordinata: coordinata di B meno coordinata di A.',
    'vec.coords.hint.combine.1': 'Calcola componente per componente.',
    'vec.coords.hint.combine.2':
      'Moltiplica prima ogni componente per il suo numero. Attenzione: meno per meno dà più.',
    'vec.coords.hint.midpoint.1': 'Il punto medio si trova esattamente a metà tra A e B.',
    'vec.coords.hint.midpoint.2': 'Somma le coordinate di A e B e dividile per due.',
    'vec.coords.hint.endpoint.1': 'Da A a M la distanza è la stessa che da M a B.',
    'vec.coords.hint.endpoint.2': 'Calcola il vettore da A a M e attaccalo a M.',
    'vec.coords.hint.fourth.1': 'I lati opposti di un parallelogramma sono vettori uguali.',
    'vec.coords.hint.fourth.2':
      'Percorri i vertici nell’ordine A, B, C, D. Per esempio il vettore da A a B è uguale al vettore da D a C.',
    'vec.coords.hint.collinear.1': 'Collineari significa: un vettore è un multiplo dell’altro.',
    'vec.coords.hint.collinear.2':
      'Determina il fattore k dalle componenti note e calcola con esso s.',
    'vec.coords.hint.on-line.1': 'Calcola i vettori da A a B e da A a C.',
    'vec.coords.hint.on-line.2':
      'I punti sono su una retta se il secondo vettore è un multiplo del primo.',
    'vec.coords.feedback.ab-reversed':
      'Hai calcolato inizio meno fine. Il vettore da A a B è fine meno inizio: B − A. Controllo: A più il vettore deve dare B.',
    'vec.coords.feedback.midpoint-no-half':
      'Hai sommato le coordinate, ma non hai dimezzato. Il punto medio sta tra A e B.',
    'vec.coords.feedback.midpoint-vector':
      'Hai calcolato metà del vettore da A a B. Il punto medio è un punto: parti da A e percorri metà del vettore.',
    'vec.coords.feedback.fourth-vertex-wrong-pair':
      'Hai combinato i vertici nell’ordine sbagliato. Nel parallelogramma ABCD il vettore da A a B è uguale al vettore da D a C. Risolvi con questo rispetto al vertice mancante.',
    'vec.coords.feedback.minus-sign-lost':
      'Attenzione al meno: sottrarre una componente negativa significa sommare, per esempio −(−2) = +2.',
    'vec.coords.feedback.scalar-one-component':
      'Il numero davanti al vettore moltiplica ogni componente, non solo la prima.',
    'vec.coords.feedback.collinear-additive':
      'Hai sommato la stessa differenza. Collineari significa: in ogni componente lo stesso fattore k.',
    'vec.coords.lesson.steps':
      'Un vettore dice quanti passi fai verso destra e verso l’alto (nello spazio anche in altezza). Da {A} a {B} sono 3 passi verso destra e 4 verso l’alto: il vettore {v}.',
    'vec.coords.lesson.end-minus-start':
      'Lo calcoli così: fine meno inizio, cioè B − A. Controllo: A più il vettore dà di nuovo B.',
    'vec.coords.lesson.combine':
      'Somme e multipli si calcolano componente per componente. Due percorsi di seguito danno la somma. Un fattore 3 rende la freccia tre volte più lunga, un fattore negativo la gira.',
    'vec.coords.lesson.practice': 'Ora tocca a te.',
    // vec.length
    'vec.length.prompt.norm': 'Calcola il modulo del vettore {a}.',
    'vec.length.prompt.distance': 'Calcola la distanza tra i punti {A} e {B}.',
    'vec.length.prompt.scaled':
      'Determina il vettore di modulo {L} che punta nella stessa direzione di {a}.',
    'vec.length.prompt.unit': 'Determina il versore nella direzione di {a}.',
    'vec.length.step.pythagoras':
      'Pitagora: eleva al quadrato le componenti, sommale ed estrai la radice.',
    'vec.length.step.pythagoras-space':
      'Pitagora nello spazio: eleva al quadrato tutte e tre le componenti, sommale ed estrai la radice.',
    'vec.length.step.exact': 'La radice non è esatta. Il risultato esatto è {r}.',
    'vec.length.step.result-norm':
      'Il modulo è {r}. Un modulo non è mai negativo, anche se le componenti lo sono.',
    'vec.length.step.result-distance': 'La distanza è {r}.',
    'vec.length.step.distance-vector': 'La distanza è il modulo del vettore da A a B:',
    'vec.length.step.distance-length': 'Il suo modulo:',
    'vec.length.step.length-first': 'Prima il modulo di a:',
    'vec.length.step.factor':
      'Il nuovo vettore deve avere modulo {L}, a ha modulo {len}. Ti serve quindi il fattore {k}.',
    'vec.length.step.unit-divide': 'Un versore ha modulo 1. Dividi a per il suo modulo {len}.',
    'vec.length.step.multiply': 'Moltiplica ogni componente per questo fattore:',
    'vec.length.step.check-length':
      'Controllo: {v} ha modulo {L} e punta nella stessa direzione di a.',
    'vec.length.hint.norm.1': 'Il modulo viene dal teorema di Pitagora.',
    'vec.length.hint.norm.2': 'Eleva al quadrato le componenti, sommale ed estrai la radice.',
    'vec.length.hint.distance.1': 'La distanza è il modulo del vettore da A a B.',
    'vec.length.hint.distance.2': 'Calcola prima B − A, poi il modulo di questo vettore.',
    'vec.length.hint.scaled.1': 'Calcola prima il modulo di a.',
    'vec.length.hint.scaled.2':
      'Quante volte il modulo di a sta nel modulo desiderato? Moltiplica a per questo fattore.',
    'vec.length.hint.unit.1': 'Un versore ha modulo 1.',
    'vec.length.hint.unit.2': 'Dividi ogni componente per il modulo di a.',
    'vec.length.feedback.no-root':
      'Hai sommato i quadrati, ma hai dimenticato la radice. Il modulo è la radice di questa somma.',
    'vec.length.feedback.sum-components':
      'Hai sommato le componenti. Quello è il percorso lungo i lati. La freccia è il lato obliquo: Pitagora.',
    'vec.length.feedback.points-added':
      'Hai sommato le coordinate. Per la distanza ti servono le differenze: B − A.',
    'vec.length.feedback.unit-by-square':
      'Hai diviso per il quadrato del modulo. Dividi per il modulo stesso. Controllo: il risultato deve avere il modulo desiderato.',
    'vec.length.feedback.root-per-component':
      'Hai estratto la radice da ogni quadrato separatamente. La radice di una somma non è la somma delle radici: prima somma, poi estrai la radice.',
    'vec.length.lesson.explain':
      'Un vettore {v} è come un percorso: 3 passi verso destra, 4 verso l’alto. Quanto è lunga la freccia? Pitagora: la radice di 3² + 4², cioè 5.',
    'vec.length.lesson.space':
      'Nello spazio si aggiunge la terza componente. Pitagora due volte: il modulo di (2, 3, 6) è la radice di 4 + 9 + 36 = 49, cioè 7.',
    'vec.length.lesson.distance':
      'La distanza tra due punti è il modulo del vettore tra di essi: prima B − A, poi il modulo.',
    'vec.length.lesson.practice': 'Ora tocca a te.',
    // vec.dot
    'vec.dot.prompt.product': 'Calcola il prodotto scalare di {a} e {b}.',
    'vec.dot.prompt.choice': 'Sono dati {a} e {b}. Qual è il prodotto scalare a · b?',
    'vec.dot.prompt.angle': 'Calcola l’angolo φ tra {a} e {b}.',
    'vec.dot.prompt.orthogonal': '{a} e {b} sono ortogonali (perpendicolari tra loro)?',
    'vec.dot.prompt.param': 'Determina t in modo che {a} e {b} siano ortogonali.',
    'vec.dot.prompt.triangle':
      'È dato il triangolo con i vertici {A}, {B} e {C}. Calcola l’angolo β al vertice B.',
    'vec.dot.option.yes': 'Sì, sono ortogonali.',
    'vec.dot.option.no': 'No, non sono ortogonali.',
    'vec.dot.step.product': 'Moltiplica le componenti a due a due e somma i prodotti:',
    'vec.dot.step.a-number': 'Il prodotto scalare è un numero, non un vettore: {p}.',
    'vec.dot.step.lengths': 'I moduli dei due vettori:',
    'vec.dot.step.cos': 'Sostituisci nella formula del coseno:',
    'vec.dot.step.arccos-acute':
      'Il prodotto scalare è positivo, quindi l’angolo è acuto. Con arccos sulla calcolatrice:',
    'vec.dot.step.arccos-obtuse':
      'Il prodotto scalare è negativo, quindi l’angolo è ottuso. Con arccos sulla calcolatrice:',
    'vec.dot.step.orthogonal-yes': 'Il prodotto scalare è 0. Quindi i vettori sono ortogonali.',
    'vec.dot.step.orthogonal-no':
      'Il prodotto scalare è {p}, non 0. Quindi i vettori non sono ortogonali.',
    'vec.dot.step.param-zero': 'Ortogonali significa: il prodotto scalare è 0.',
    'vec.dot.step.param-equation': 'Scrivi il prodotto scalare con t e ponilo uguale a 0:',
    'vec.dot.step.param-solve': 'Risolvi rispetto a t:',
    'vec.dot.step.param-check': 'Controllo con t = {t}: il prodotto scalare è 0.',
    'vec.dot.step.from-vertex':
      'L’angolo in B sta tra i vettori che partono entrambi da B: da B ad A e da B a C.',
    'vec.dot.hint.product.1': 'Moltiplica le componenti a due a due.',
    'vec.dot.hint.product.2': 'Somma i prodotti. Attenzione ai segni: meno per meno dà più.',
    'vec.dot.hint.choice.1': 'Il prodotto scalare è un numero, non un vettore.',
    'vec.dot.hint.choice.2': 'Prima componente per prima componente più seconda per seconda.',
    'vec.dot.hint.angle.1':
      'Il coseno dell’angolo è il prodotto scalare diviso per il prodotto dei moduli.',
    'vec.dot.hint.angle.2':
      'Calcola a · b, i due moduli e il coseno. Poi arccos sulla calcolatrice.',
    'vec.dot.hint.orthogonal.1': 'Ortogonali significa: il prodotto scalare è 0.',
    'vec.dot.hint.orthogonal.2': 'Calcola a · b e guarda se esce 0.',
    'vec.dot.hint.param.1': 'Ortogonali significa: il prodotto scalare è 0.',
    'vec.dot.hint.param.2': 'Scrivi a · b con t, ponilo uguale a 0 e risolvi rispetto a t.',
    'vec.dot.hint.triangle.1': 'Prendi i due vettori che partono da B.',
    'vec.dot.hint.triangle.2':
      'Calcola i vettori da B ad A e da B a C, poi l’angolo tra di essi con il prodotto scalare.',
    'vec.dot.feedback.sign-lost':
      'Attenzione ai segni: un prodotto con un numero negativo è negativo, per esempio 2 · (−1) = −2. Rifai i prodotti con i segni.',
    'vec.dot.feedback.vector-result':
      'Il prodotto scalare è un numero, non un vettore. Somma i prodotti delle componenti.',
    'vec.dot.feedback.angle-sin':
      'Hai usato il seno invece del coseno. Il prodotto scalare diviso per i moduli è cos φ: usa arccos.',
    'vec.dot.feedback.angle-vertex-direction':
      'I tuoi vettori non partono entrambi da B. Così ottieni l’angolo supplementare 180° − β. Prendi i vettori da B ad A e da B a C.',
    'vec.dot.feedback.param-sign':
      'Attenzione al segno di un prodotto, per esempio 3 · (−2) = −6. Riscrivi l’equazione con tutti i segni.',
    'vec.dot.feedback.param-parallel':
      'Hai reso le componenti proporzionali. Quella è la condizione per essere paralleli. Ortogonali significa: il prodotto scalare è 0.',
    'vec.dot.lesson.meaning':
      'Il prodotto scalare dice quanto due frecce puntano nella stessa direzione. Stessa direzione: grande e positivo. Perpendicolari: 0. Opposte: negativo.',
    'vec.dot.lesson.compute':
      'Lo calcoli così: moltiplicare le componenti a due a due e sommare. Per {a} e {b} fa 3 · 4 + 4 · 3 = 24. Il risultato è un numero.',
    'vec.dot.lesson.angle':
      'Per l’angolo vale: coseno dell’angolo = prodotto scalare diviso per il prodotto dei moduli. Qui 24 : (5 · 5) = 0,96, quindi φ ≈ 16,3°.',
    'vec.dot.lesson.cosine-rule':
      'Perché la formula va bene per l’angolo? I vettori a, b e a − b formano un triangolo. Il teorema del coseno dà |a − b|² = |a|² + |b|² − 2 · |a| · |b| · cos φ.',
    'vec.dot.lesson.expand':
      'Se si calcola |a − b|² con le componenti, esce |a|² + |b|² − 2 · a · b. Confronta: a · b = |a| · |b| · cos φ.',
    'vec.dot.lesson.right-angle':
      'A 90° cos φ = 0. Perciò vale: a e b sono ortogonali se e solo se a · b = 0. Per questo non ti serve l’angolo stesso.',
    'vec.dot.lesson.practice': 'Ora tocca a te.',
    // vec.cross
    'vec.cross.prompt.area2d': 'Calcola l’area del parallelogramma generato da {a} e {b}.',
    'vec.cross.prompt.area2d-triangle':
      'Calcola l’area del triangolo con i vertici {A}, {B} e {C}.',
    'vec.cross.prompt.product': 'Calcola il prodotto vettoriale di {a} e {b}.',
    'vec.cross.prompt.area': 'Calcola l’area del parallelogramma generato da {a} e {b}.',
    'vec.cross.prompt.triangle': 'Calcola l’area del triangolo con i vertici {A}, {B} e {C}.',
    'vec.cross.prompt.normal':
      'Il piano passa per {A}, {B} e {C}. Calcola il vettore normale come prodotto vettoriale dei vettori da A a B e da A a C (in quest’ordine).',
    'vec.cross.step.vectors': 'I vettori da A a B e da A a C:',
    'vec.cross.step.det':
      'Nel piano l’area del parallelogramma è il valore assoluto di a₁ · b₂ − a₂ · b₁:',
    'vec.cross.step.half': 'Il triangolo è la metà del parallelogramma: {p} : 2 = {A}.',
    'vec.cross.step.det-result': 'L’area è {A}.',
    'vec.cross.step.normal-plan':
      'Il vettore normale è perpendicolare a entrambi i vettori del piano. Il prodotto vettoriale fornisce un vettore così.',
    'vec.cross.step.pattern':
      'Ogni componente segue lo schema: copri la riga e calcola in croce. Attenzione alla componente centrale.',
    'vec.cross.step.check':
      'Controllo: il risultato è perpendicolare a entrambi i vettori, i due prodotti scalari valgono 0.',
    'vec.cross.step.length': 'Il modulo del prodotto vettoriale è l’area del parallelogramma:',
    'vec.cross.step.triangle-half': 'Il triangolo è la metà: l’area è {A}.',
    'vec.cross.step.area-result': 'L’area è {A}.',
    'vec.cross.step.result': 'Quindi {v}.',
    'vec.cross.spoken.product': 'Vettore {a} vettoriale vettore {b}',
    'vec.cross.hint.area2d.1':
      'Nel piano l’area del parallelogramma è il valore assoluto di a₁ · b₂ − a₂ · b₁.',
    'vec.cross.hint.area2d.2':
      'Per un triangolo prendi i vettori da A a B e da A a C e dimezza alla fine.',
    'vec.cross.hint.product.1':
      'Prima componente: a₂ · b₃ − a₃ · b₂. Le altre seguono lo stesso schema, girando in cerchio.',
    'vec.cross.hint.product.2':
      'Componente centrale: a₃ · b₁ − a₁ · b₃. Controlla: il risultato per a e per b dà ogni volta 0.',
    'vec.cross.hint.area.1': 'Il modulo del prodotto vettoriale è l’area del parallelogramma.',
    'vec.cross.hint.area.2': 'Calcola a × b e poi il suo modulo.',
    'vec.cross.hint.triangle.1':
      'Il triangolo è la metà del parallelogramma generato dai vettori da A a B e da A a C.',
    'vec.cross.hint.triangle.2': 'Calcola il prodotto vettoriale, il suo modulo e dimezza.',
    'vec.cross.hint.normal.1': 'Calcola prima i vettori da A a B e da A a C.',
    'vec.cross.hint.normal.2':
      'Il loro prodotto vettoriale è perpendicolare a entrambi. Rispetta l’ordine: prima il vettore verso B.',
    'vec.cross.feedback.middle-sign':
      'Attenzione alla componente centrale: è a₃ · b₁ − a₁ · b₃. Con il controllo tramite il prodotto scalare l’errore si nota.',
    'vec.cross.feedback.order-swapped':
      'Hai scambiato l’ordine. b × a punta nella direzione opposta a a × b. Calcola nell’ordine richiesto.',
    'vec.cross.feedback.componentwise':
      'Hai calcolato componente per componente. Il prodotto vettoriale si calcola in croce. Controllo: il risultato deve essere perpendicolare a entrambi i vettori.',
    'vec.cross.feedback.triangle-no-half':
      'Questa è l’area del parallelogramma. Il triangolo ne è la metà.',
    'vec.cross.feedback.area-product-of-lengths':
      'Hai moltiplicato i moduli come per un rettangolo. Con lati obliqui l’area è più piccola: usa il modulo del prodotto vettoriale.',
    'vec.cross.lesson.plane':
      'Nel piano {a} e {b} generano un parallelogramma. La sua area è il valore assoluto di a₁ · b₂ − a₂ · b₁, qui 4 · 3 − 1 · 1 = 11.',
    'vec.cross.lesson.space':
      'Nello spazio c’è il prodotto vettoriale a × b. È un nuovo vettore, perpendicolare ad a e a b. Il suo modulo è l’area del parallelogramma.',
    'vec.cross.lesson.pattern':
      'Le componenti in croce: a₂b₃ − a₃b₂, poi a₃b₁ − a₁b₃, poi a₁b₂ − a₂b₁. Controllo: il risultato per a e per b dà ogni volta 0. L’ordine conta: b × a punta nella direzione opposta.',
    'vec.cross.lesson.practice': 'Ora tocca a te.',
    // Summary
    'vec.basics.summary.h-coords': 'Vettori in coordinate',
    'vec.basics.summary.coords':
      'Il vettore da A a B è fine meno inizio. Si calcola componente per componente.',
    'vec.basics.summary.midpoint':
      'Punto medio: sommare le coordinate e dimezzare. Parallelogramma ABCD: i lati opposti sono vettori uguali.',
    'vec.basics.summary.collinear': 'Collineari (paralleli): un vettore è un multiplo dell’altro.',
    'vec.basics.summary.h-length': 'Modulo e distanza',
    'vec.basics.summary.length':
      'Il modulo di un vettore viene dal teorema di Pitagora. La distanza tra due punti è il modulo del vettore tra di essi.',
    'vec.basics.summary.h-dot': 'Prodotto scalare e angolo',
    'vec.basics.summary.dot':
      'Il prodotto scalare è un numero. È 0 se e solo se i vettori sono ortogonali; positivo per un angolo acuto, negativo per un angolo ottuso.',
    'vec.basics.summary.h-cross': 'Prodotto vettoriale e area',
    'vec.basics.summary.cross':
      'Il prodotto vettoriale (solo nello spazio) è perpendicolare ad a e b. Il suo modulo è l’area del parallelogramma, la metà è quella del triangolo. Nel piano: |a₁b₂ − a₂b₁|.',
    'vec.basics.summary.parallelogram': 'Il parallelogramma generato da a e b.',
    'vec.basics.summary.word.vector': 'Vettore',
    'vec.basics.summary.word.vector.meaning':
      'Tutte le frecce con la stessa lunghezza e direzione. In coordinate una colonna di numeri.',
    'vec.basics.summary.word.position': 'Vettore posizione',
    'vec.basics.summary.word.position.meaning':
      'Il vettore dall’origine O a un punto P. Le sue componenti sono le coordinate di P.',
    'vec.basics.summary.word.length': 'Modulo',
    'vec.basics.summary.word.length.meaning': 'Quanto è lunga la freccia. Si scrive |a|.',
    'vec.basics.summary.word.unit': 'Versore',
    'vec.basics.summary.word.unit.meaning': 'Un vettore di modulo 1.',
    'vec.basics.summary.word.collinear': 'collineari',
    'vec.basics.summary.word.collinear.meaning':
      'Vettori sono collineari se uno è un multiplo dell’altro. Punti sono collineari se stanno su una retta.',
    'vec.basics.summary.word.dot': 'Prodotto scalare',
    'vec.basics.summary.word.dot.meaning':
      'a · b: un numero che moltiplica le componenti a due a due e le somma.',
    'vec.basics.summary.word.orthogonal': 'ortogonali',
    'vec.basics.summary.word.orthogonal.meaning':
      'Perpendicolari tra loro: il prodotto scalare è 0.',
    'vec.basics.summary.word.cross': 'Prodotto vettoriale',
    'vec.basics.summary.word.cross.meaning':
      'a × b: un vettore perpendicolare ad a e b. Detto anche prodotto vettoriale.',
    'vec.basics.summary.word.normal': 'Vettore normale',
    'vec.basics.summary.word.normal.meaning': 'Un vettore perpendicolare a un piano.',
    // Uses
    'vec.basics.use.map.who': 'In cammino con la carta',
    'vec.basics.use.map.said':
      'Sulla carta nazionale ogni punto ha coordinate in metri. Se una cima si trova 3 km a est e 4 km a nord di te, in linea d’aria dista 5 km: il modulo del vettore.',
    'vec.basics.use.game.who': 'Una programmatrice di giochi',
    'vec.basics.use.game.said':
      'Un personaggio guarda nella direzione (3, 4), un avversario si trova nella direzione (4, 3). Il prodotto scalare dà l’angolo tra le due, circa 16°. Se è abbastanza piccolo, il personaggio vede l’avversario.',
    'vec.basics.use.plot.who': 'Un geomatico AFC in formazione',
    'vec.basics.use.plot.said':
      'Rileva in metri i vertici di un terreno triangolare: O(0 | 0), P(40 | 10) e Q(x | 30). L’area la calcola dalle coordinate: la metà di |40 · 30 − 10 · x|.',
    'vec.basics.use.plot.x': 'Coordinata x di Q in m',
    'vec.basics.use.plot.area': 'Area',
    'vec.basics.use.cnc.who': 'Una polimeccanica AFC in formazione',
    'vec.basics.use.cnc.said':
      'La sua fresatrice CNC sposta l’utensile del vettore (30, 40, 0) in millimetri. La lunghezza del percorso è 50 mm. Per i fori obliqui calcola angoli tra direzioni.',
    'vec.basics.use.physics.who': 'Una ingegnera',
    'vec.basics.use.physics.said':
      'Il lavoro è il prodotto scalare di forza e spostamento. Una forza di 100 N punta verso il basso, il carico si sposta di 3 m di lato e di z m verso l’alto. Conta solo lo spostamento verso l’alto, e il lavoro è negativo. Negli studi seguono i momenti con il prodotto vettoriale.',
    'vec.basics.use.physics.z': 'Spostamento verso l’alto z in m',
    'vec.basics.use.physics.work': 'Lavoro della forza',
  },
  en: {
    // Shared
    'vec.basics.spoken.named': 'vector {name} with the components {list}',
    'vec.basics.spoken.column': 'the vector with the components {list}',
    'vec.basics.spoken.point': '{name} with the coordinates {list}',
    'vec.basics.calculator-round1': 'Use your calculator and round to one decimal place.',
    'vec.basics.exact': 'Give the exact result, with a root if needed.',
    // vec.coords
    'vec.coords.spoken.ab': 'A B',
    'vec.coords.spoken.vector': 'vector {name}',
    'vec.coords.spoken.u-with-s': 'vector u with the components {x}, {y} and s',
    'vec.coords.prompt.between': 'The points {A} and {B} are given. Find the vector {AB}.',
    'vec.coords.prompt.combine': 'Given {a} and {b}. Work out {expr}.',
    'vec.coords.prompt.multiple': 'Given {a}. Work out {expr}.',
    'vec.coords.prompt.midpoint': 'Find the midpoint M of the segment between {A} and {B}.',
    'vec.coords.prompt.endpoint':
      'M is the midpoint of the segment AB. You know {A} and {M}. Find the point B.',
    'vec.coords.prompt.fourth':
      'ABCD is a parallelogram with {p}, {q} and {r}. Find the coordinates of the vertex {X}.',
    'vec.coords.prompt.fourth-space':
      'ABCD is a parallelogram in space with {p}, {q} and {r}. Find the position vector of the vertex {X}.',
    'vec.coords.prompt.collinear': 'Find s so that {u} and {w} are collinear (parallel).',
    'vec.coords.prompt.on-line': 'Do the points {A}, {B} and {C} lie on one line?',
    'vec.coords.option.yes': 'Yes, they lie on one line.',
    'vec.coords.option.no': 'No, they do not lie on one line.',
    'vec.coords.step.end-minus-start': 'The vector from A to B is end minus start: B − A.',
    'vec.coords.step.check-between': 'So {v}. Check: A plus the vector gives B.',
    'vec.coords.step.componentwise':
      'Work component by component: first times the number, then add or subtract.',
    'vec.coords.step.combine-result': 'The result is {v}.',
    'vec.coords.step.midpoint': 'Add the coordinates of A and B and halve them:',
    'vec.coords.step.midpoint-check': 'The midpoint is {M}. It lies exactly between A and B.',
    'vec.coords.step.endpoint-am': 'The vector from A to M:',
    'vec.coords.step.endpoint-b':
      'From M to B is as far as from A to M. Add the vector to M once more:',
    'vec.coords.step.endpoint-result': 'So {B}.',
    'vec.coords.step.fourth-equal':
      'In a parallelogram, opposite sides are equal vectors. So from {N} to {X} is the same as {side}.',
    'vec.coords.step.fourth-side': 'Work out this vector: end minus start.',
    'vec.coords.step.fourth-add': 'Add it to {N}. That gives {X}:',
    'vec.coords.step.fourth-result': 'The missing vertex is {X}.',
    'vec.coords.step.fourth-result-space':
      'The missing vertex is {X}. Its position vector has these coordinates.',
    'vec.coords.step.fourth-check': 'Check: the two diagonals have the same midpoint.',
    'vec.coords.step.parallel':
      'Collinear means: one vector is a multiple of the other, so w = k · u with the same number k in every component.',
    'vec.coords.step.factor': 'The known components give k = {k}:',
    'vec.coords.step.solve-s': 'The third component must fit too:',
    'vec.coords.step.two-vectors': 'Work out the vectors from A to B and from A to C:',
    'vec.coords.step.try-factor':
      'If the points lie on one line, the second vector is a multiple of the first. One component gives the factor {r}.',
    'vec.coords.step.on-line-yes':
      'The factor {r} fits in every component. So A, B and C lie on one line.',
    'vec.coords.step.on-line-no':
      'The factor {r} does not fit in every component. So A, B and C do not lie on one line.',
    'vec.coords.hint.between.1': 'End minus start: B − A.',
    'vec.coords.hint.between.2':
      'For each coordinate: the coordinate of B minus the coordinate of A.',
    'vec.coords.hint.combine.1': 'Work component by component.',
    'vec.coords.hint.combine.2':
      'First multiply each component by its number. Careful: minus times minus is plus.',
    'vec.coords.hint.midpoint.1': 'The midpoint lies exactly halfway between A and B.',
    'vec.coords.hint.midpoint.2': 'Add the coordinates of A and B and halve them.',
    'vec.coords.hint.endpoint.1': 'From A to M is as far as from M to B.',
    'vec.coords.hint.endpoint.2': 'Work out the vector from A to M and add it to M.',
    'vec.coords.hint.fourth.1': 'Opposite sides of a parallelogram are equal vectors.',
    'vec.coords.hint.fourth.2':
      'Go round the vertices in the order A, B, C, D. For example, the vector from A to B equals the vector from D to C.',
    'vec.coords.hint.collinear.1': 'Collinear means: one vector is a multiple of the other.',
    'vec.coords.hint.collinear.2':
      'Find the factor k from the known components and use it to work out s.',
    'vec.coords.hint.on-line.1': 'Work out the vectors from A to B and from A to C.',
    'vec.coords.hint.on-line.2':
      'The points lie on one line if the second vector is a multiple of the first.',
    'vec.coords.feedback.ab-reversed':
      'You worked out start minus end. The vector from A to B is end minus start: B − A. Check: A plus the vector must give B.',
    'vec.coords.feedback.midpoint-no-half':
      'You added the coordinates but did not halve them. The midpoint lies between A and B.',
    'vec.coords.feedback.midpoint-vector':
      'You worked out half of the vector from A to B. The midpoint is a point: start at A and go half the vector.',
    'vec.coords.feedback.fourth-vertex-wrong-pair':
      'You combined the vertices in the wrong order. In the parallelogram ABCD the vector from A to B equals the vector from D to C. Solve that for the missing vertex.',
    'vec.coords.feedback.minus-sign-lost':
      'Careful with the minus: subtracting a negative component means adding, for example −(−2) = +2.',
    'vec.coords.feedback.scalar-one-component':
      'The number in front of the vector multiplies every component, not only the first.',
    'vec.coords.feedback.collinear-additive':
      'You added the same difference. Collinear means: the same factor k in every component.',
    'vec.coords.lesson.steps':
      'A vector tells you how many steps to go right and up (in space also upwards). From {A} to {B} it is 3 steps right and 4 up: the vector {v}.',
    'vec.coords.lesson.end-minus-start':
      'You work it out as end minus start, so B − A. Check: A plus the vector gives B again.',
    'vec.coords.lesson.combine':
      'Sums and multiples work component by component. Two walks one after the other give the sum. A factor 3 makes the arrow three times as long, a negative factor turns it round.',
    'vec.coords.lesson.practice': 'Your turn.',
    // vec.length
    'vec.length.prompt.norm': 'Work out the length of the vector {a}.',
    'vec.length.prompt.distance': 'Work out the distance between the points {A} and {B}.',
    'vec.length.prompt.scaled':
      'Find the vector of length {L} that points in the same direction as {a}.',
    'vec.length.prompt.unit': 'Find the unit vector in the direction of {a}.',
    'vec.length.step.pythagoras': 'Pythagoras: square the components, add them and take the root.',
    'vec.length.step.pythagoras-space':
      'Pythagoras in space: square all three components, add them and take the root.',
    'vec.length.step.exact': 'The root is not whole. The exact result is {r}.',
    'vec.length.step.result-norm':
      'The length is {r}. A length is never negative, even when components are negative.',
    'vec.length.step.result-distance': 'The distance is {r}.',
    'vec.length.step.distance-vector': 'The distance is the length of the vector from A to B:',
    'vec.length.step.distance-length': 'Its length:',
    'vec.length.step.length-first': 'First the length of a:',
    'vec.length.step.factor':
      'The new vector should be {L} long, a is {len} long. So you need the factor {k}.',
    'vec.length.step.unit-divide': 'A unit vector has length 1. Divide a by its length {len}.',
    'vec.length.step.multiply': 'Multiply each component by this factor:',
    'vec.length.step.check-length':
      'Check: {v} has length {L} and points in the same direction as a.',
    'vec.length.hint.norm.1': 'The length comes from Pythagoras’ theorem.',
    'vec.length.hint.norm.2': 'Square the components, add them and take the root.',
    'vec.length.hint.distance.1': 'The distance is the length of the vector from A to B.',
    'vec.length.hint.distance.2': 'First work out B − A, then the length of that vector.',
    'vec.length.hint.scaled.1': 'First work out the length of a.',
    'vec.length.hint.scaled.2':
      'How many times does the length of a fit into the length you want? Multiply a by that factor.',
    'vec.length.hint.unit.1': 'A unit vector has length 1.',
    'vec.length.hint.unit.2': 'Divide each component by the length of a.',
    'vec.length.feedback.no-root':
      'You added the squares but forgot the root. The length is the root of that sum.',
    'vec.length.feedback.sum-components':
      'You added the components. That is the path along the sides. The arrow is the slanted side: Pythagoras.',
    'vec.length.feedback.points-added':
      'You added the coordinates. For the distance you need the differences: B − A.',
    'vec.length.feedback.unit-by-square':
      'You divided by the square of the length. Divide by the length itself. Check: the result must have the length you want.',
    'vec.length.feedback.root-per-component':
      'You took the root of each square on its own. The root of a sum is not the sum of the roots: add first, then take the root.',
    'vec.length.lesson.explain':
      'A vector {v} is like a walk: 3 steps right, 4 up. How long is the arrow? Pythagoras: the root of 3² + 4², so 5.',
    'vec.length.lesson.space':
      'In space the third component joins in. Pythagoras twice: the length of (2, 3, 6) is the root of 4 + 9 + 36 = 49, so 7.',
    'vec.length.lesson.distance':
      'The distance between two points is the length of the vector between them: first B − A, then the length.',
    'vec.length.lesson.practice': 'Your turn.',
    // vec.dot
    'vec.dot.prompt.product': 'Work out the dot product of {a} and {b}.',
    'vec.dot.prompt.choice': 'Given {a} and {b}. What is the dot product a · b?',
    'vec.dot.prompt.angle': 'Work out the angle φ between {a} and {b}.',
    'vec.dot.prompt.orthogonal': 'Are {a} and {b} orthogonal (perpendicular to each other)?',
    'vec.dot.prompt.param': 'Find t so that {a} and {b} are orthogonal.',
    'vec.dot.prompt.triangle':
      'The triangle has the vertices {A}, {B} and {C}. Work out the angle β at the vertex B.',
    'vec.dot.option.yes': 'Yes, they are orthogonal.',
    'vec.dot.option.no': 'No, they are not orthogonal.',
    'vec.dot.step.product': 'Multiply the components in pairs and add the products:',
    'vec.dot.step.a-number': 'The dot product is a number, not a vector: {p}.',
    'vec.dot.step.lengths': 'The lengths of the two vectors:',
    'vec.dot.step.cos': 'Put the numbers into the formula for the cosine:',
    'vec.dot.step.arccos-acute':
      'The dot product is positive, so the angle is acute. With arccos on the calculator:',
    'vec.dot.step.arccos-obtuse':
      'The dot product is negative, so the angle is obtuse. With arccos on the calculator:',
    'vec.dot.step.orthogonal-yes': 'The dot product is 0. So the vectors are orthogonal.',
    'vec.dot.step.orthogonal-no':
      'The dot product is {p}, not 0. So the vectors are not orthogonal.',
    'vec.dot.step.param-zero': 'Orthogonal means: the dot product is 0.',
    'vec.dot.step.param-equation': 'Write the dot product with t and set it equal to 0:',
    'vec.dot.step.param-solve': 'Solve for t:',
    'vec.dot.step.param-check': 'Check with t = {t}: the dot product is 0.',
    'vec.dot.step.from-vertex':
      'The angle at B lies between the vectors that both start at B: from B to A and from B to C.',
    'vec.dot.hint.product.1': 'Multiply the components in pairs.',
    'vec.dot.hint.product.2':
      'Add the products. Careful with the signs: minus times minus is plus.',
    'vec.dot.hint.choice.1': 'The dot product is a number, not a vector.',
    'vec.dot.hint.choice.2': 'First component times first component plus second times second.',
    'vec.dot.hint.angle.1':
      'The cosine of the angle is the dot product divided by the product of the lengths.',
    'vec.dot.hint.angle.2':
      'Work out a · b, both lengths and the cosine. Then arccos on the calculator.',
    'vec.dot.hint.orthogonal.1': 'Orthogonal means: the dot product is 0.',
    'vec.dot.hint.orthogonal.2': 'Work out a · b and see whether it is 0.',
    'vec.dot.hint.param.1': 'Orthogonal means: the dot product is 0.',
    'vec.dot.hint.param.2': 'Write a · b with t, set it equal to 0 and solve for t.',
    'vec.dot.hint.triangle.1': 'Take the two vectors that start at B.',
    'vec.dot.hint.triangle.2':
      'Work out the vectors from B to A and from B to C, then the angle between them with the dot product.',
    'vec.dot.feedback.sign-lost':
      'Careful with the signs: a product with one negative number is negative, for example 2 · (−1) = −2. Work out the products again with their signs.',
    'vec.dot.feedback.vector-result':
      'The dot product is a number, not a vector. Add the products of the components.',
    'vec.dot.feedback.angle-sin':
      'You used the sine instead of the cosine. The dot product divided by the lengths is cos φ: use arccos.',
    'vec.dot.feedback.angle-vertex-direction':
      'Your vectors do not both start at B. That gives the supplementary angle 180° − β. Take the vectors from B to A and from B to C.',
    'vec.dot.feedback.param-sign':
      'Careful with the sign of a product, for example 3 · (−2) = −6. Write the equation again with all the signs.',
    'vec.dot.feedback.param-parallel':
      'You made the components proportional. That is the condition for parallel. Orthogonal means: the dot product is 0.',
    'vec.dot.lesson.meaning':
      'The dot product tells you how much two arrows point the same way. Same direction: large and positive. Perpendicular: 0. Opposite: negative.',
    'vec.dot.lesson.compute':
      'You work it out like this: multiply the components in pairs and add. For {a} and {b} that is 3 · 4 + 4 · 3 = 24. The result is a number.',
    'vec.dot.lesson.angle':
      'For the angle: the cosine of the angle is the dot product divided by the product of the lengths. Here 24 ÷ (5 · 5) = 0.96, so φ ≈ 16.3°.',
    'vec.dot.lesson.cosine-rule':
      'Why does the formula give the angle? The vectors a, b and a − b form a triangle. The cosine rule gives |a − b|² = |a|² + |b|² − 2 · |a| · |b| · cos φ.',
    'vec.dot.lesson.expand':
      'Working out |a − b|² with the components gives |a|² + |b|² − 2 · a · b. Compare: a · b = |a| · |b| · cos φ.',
    'vec.dot.lesson.right-angle':
      'At 90°, cos φ = 0. So a and b are orthogonal exactly when a · b = 0. You do not need the angle itself for that.',
    'vec.dot.lesson.practice': 'Your turn.',
    // vec.cross
    'vec.cross.prompt.area2d': 'Work out the area of the parallelogram spanned by {a} and {b}.',
    'vec.cross.prompt.area2d-triangle':
      'Work out the area of the triangle with the vertices {A}, {B} and {C}.',
    'vec.cross.prompt.product': 'Work out the cross product of {a} and {b}.',
    'vec.cross.prompt.area': 'Work out the area of the parallelogram spanned by {a} and {b}.',
    'vec.cross.prompt.triangle':
      'Work out the area of the triangle with the vertices {A}, {B} and {C}.',
    'vec.cross.prompt.normal':
      'The plane passes through {A}, {B} and {C}. Work out the normal vector as the cross product of the vectors from A to B and from A to C (in this order).',
    'vec.cross.step.vectors': 'The vectors from A to B and from A to C:',
    'vec.cross.step.det':
      'In the plane, the area of the parallelogram is the absolute value of a₁ · b₂ − a₂ · b₁:',
    'vec.cross.step.half': 'The triangle is half of the parallelogram: {p} ÷ 2 = {A}.',
    'vec.cross.step.det-result': 'The area is {A}.',
    'vec.cross.step.normal-plan':
      'The normal vector is perpendicular to both vectors in the plane. The cross product gives such a vector.',
    'vec.cross.step.pattern':
      'Each component by the pattern: cover the row and multiply crosswise. Careful with the middle component.',
    'vec.cross.step.check':
      'Check: the result is perpendicular to both vectors, both dot products are 0.',
    'vec.cross.step.length': 'The length of the cross product is the area of the parallelogram:',
    'vec.cross.step.triangle-half': 'The triangle is half of it: the area is {A}.',
    'vec.cross.step.area-result': 'The area is {A}.',
    'vec.cross.step.result': 'So {v}.',
    'vec.cross.spoken.product': 'vector {a} cross vector {b}',
    'vec.cross.hint.area2d.1':
      'In the plane, the area of the parallelogram is the absolute value of a₁ · b₂ − a₂ · b₁.',
    'vec.cross.hint.area2d.2':
      'For a triangle, take the vectors from A to B and from A to C and halve at the end.',
    'vec.cross.hint.product.1':
      'First component: a₂ · b₃ − a₃ · b₂. The others by the same pattern, going round.',
    'vec.cross.hint.product.2':
      'Middle component: a₃ · b₁ − a₁ · b₃. Check: the result dotted with a and with b gives 0 each time.',
    'vec.cross.hint.area.1': 'The length of the cross product is the area of the parallelogram.',
    'vec.cross.hint.area.2': 'Work out a × b and then its length.',
    'vec.cross.hint.triangle.1':
      'The triangle is half of the parallelogram spanned by the vectors from A to B and from A to C.',
    'vec.cross.hint.triangle.2': 'Work out the cross product, its length, and halve it.',
    'vec.cross.hint.normal.1': 'First work out the vectors from A to B and from A to C.',
    'vec.cross.hint.normal.2':
      'Their cross product is perpendicular to both. Keep the order: the vector to B first.',
    'vec.cross.feedback.middle-sign':
      'Careful with the middle component: it is a₃ · b₁ − a₁ · b₃. The check with the dot product shows the mistake.',
    'vec.cross.feedback.order-swapped':
      'You swapped the order. b × a points the opposite way to a × b. Work in the order asked for.',
    'vec.cross.feedback.componentwise':
      'You multiplied component by component. The cross product multiplies crosswise. Check: the result must be perpendicular to both vectors.',
    'vec.cross.feedback.triangle-no-half':
      'That is the area of the parallelogram. The triangle is half of it.',
    'vec.cross.feedback.area-product-of-lengths':
      'You multiplied the lengths as if it were a rectangle. With slanted sides the area is smaller: take the length of the cross product.',
    'vec.cross.lesson.plane':
      'In the plane, {a} and {b} span a parallelogram. Its area is the absolute value of a₁ · b₂ − a₂ · b₁, here 4 · 3 − 1 · 1 = 11.',
    'vec.cross.lesson.space':
      'In space there is the cross product a × b. It is a new vector, perpendicular to a and to b. Its length is the area of the parallelogram.',
    'vec.cross.lesson.pattern':
      'The components crosswise: a₂b₃ − a₃b₂, then a₃b₁ − a₁b₃, then a₁b₂ − a₂b₁. Check: the result dotted with a and with b gives 0. The order matters: b × a points the opposite way.',
    'vec.cross.lesson.practice': 'Your turn.',
    // Summary
    'vec.basics.summary.h-coords': 'Vectors in coordinates',
    'vec.basics.summary.coords':
      'The vector from A to B is end minus start. Calculations go component by component.',
    'vec.basics.summary.midpoint':
      'Midpoint: add the coordinates and halve. Parallelogram ABCD: opposite sides are equal vectors.',
    'vec.basics.summary.collinear': 'Collinear (parallel): one vector is a multiple of the other.',
    'vec.basics.summary.h-length': 'Length and distance',
    'vec.basics.summary.length':
      'The length of a vector comes from Pythagoras’ theorem. The distance between two points is the length of the vector between them.',
    'vec.basics.summary.h-dot': 'Dot product and angle',
    'vec.basics.summary.dot':
      'The dot product is a number. It is 0 exactly when the vectors are orthogonal; positive for an acute angle, negative for an obtuse one.',
    'vec.basics.summary.h-cross': 'Cross product and area',
    'vec.basics.summary.cross':
      'The cross product (only in space) is perpendicular to a and b. Its length is the area of the parallelogram, half of it that of the triangle. In the plane: |a₁b₂ − a₂b₁|.',
    'vec.basics.summary.parallelogram': 'The parallelogram spanned by a and b.',
    'vec.basics.summary.word.vector': 'vector',
    'vec.basics.summary.word.vector.meaning':
      'All arrows with the same length and direction. In coordinates, a column of numbers.',
    'vec.basics.summary.word.position': 'position vector',
    'vec.basics.summary.word.position.meaning':
      'The vector from the origin O to a point P. Its components are the coordinates of P.',
    'vec.basics.summary.word.length': 'length, magnitude',
    'vec.basics.summary.word.length.meaning': 'How long the arrow is. Written |a|.',
    'vec.basics.summary.word.unit': 'unit vector',
    'vec.basics.summary.word.unit.meaning': 'A vector of length 1.',
    'vec.basics.summary.word.collinear': 'collinear',
    'vec.basics.summary.word.collinear.meaning':
      'Vectors are collinear if one is a multiple of the other. Points are collinear if they lie on one line.',
    'vec.basics.summary.word.dot': 'dot product',
    'vec.basics.summary.word.dot.meaning':
      'a · b: a number; multiply the components in pairs and add.',
    'vec.basics.summary.word.orthogonal': 'orthogonal',
    'vec.basics.summary.word.orthogonal.meaning':
      'Perpendicular to each other: the dot product is 0.',
    'vec.basics.summary.word.cross': 'cross product',
    'vec.basics.summary.word.cross.meaning':
      'a × b: a vector perpendicular to a and b. Also called vector product.',
    'vec.basics.summary.word.normal': 'normal vector',
    'vec.basics.summary.word.normal.meaning': 'A vector perpendicular to a plane.',
    // Uses
    'vec.basics.use.map.who': 'Out with a map',
    'vec.basics.use.map.said':
      'On the national map every point has coordinates in metres. If a summit lies 3 km east and 4 km north of you, it is 5 km away as the crow flies: the length of the vector.',
    'vec.basics.use.game.who': 'A game programmer',
    'vec.basics.use.game.said':
      'A character looks in the direction (3, 4), an opponent stands in the direction (4, 3). The dot product gives the angle between them, about 16°. If it is small enough, the character sees the opponent.',
    'vec.basics.use.plot.who': 'A geomatics technician in training',
    'vec.basics.use.plot.said':
      'He surveys the corners of a triangular plot in metres: O(0 | 0), P(40 | 10) and Q(x | 30). He works out the area from the coordinates: half of |40 · 30 − 10 · x|.',
    'vec.basics.use.plot.x': 'x-coordinate of Q in m',
    'vec.basics.use.plot.area': 'Area',
    'vec.basics.use.cnc.who': 'A polymechanic in training',
    'vec.basics.use.cnc.said':
      'Her CNC milling machine moves the tool by the vector (30, 40, 0) in millimetres. The length of the move is 50 mm. For slanted holes she works out angles between directions.',
    'vec.basics.use.physics.who': 'An engineer',
    'vec.basics.use.physics.said':
      'Work is the dot product of force and displacement. A force of 100 N points down, the load moves 3 m sideways and z m up. Only the upward part counts, and the work is negative. At university, torques with the cross product follow.',
    'vec.basics.use.physics.z': 'Upward displacement z in m',
    'vec.basics.use.physics.work': 'Work of the force',
  },
  rm: {
    // Shared
    'vec.basics.spoken.named': 'Vectur {name} cun las cumponentas {list}',
    'vec.basics.spoken.column': 'il vectur cun las cumponentas {list}',
    'vec.basics.spoken.point': '{name} cun las coordinatas {list}',
    'vec.basics.calculator-round1':
      'Calcula cun il calculatur da maun e rundescha sin ina posiziun decimala.',
    'vec.basics.exact': 'Dai il resultat exact, sche necessari cun ina ragisch.',
    // vec.coords
    'vec.coords.spoken.ab': 'A B',
    'vec.coords.spoken.vector': 'Vectur {name}',
    'vec.coords.spoken.u-with-s': 'Vectur u cun las cumponentas {x}, {y} e s',
    'vec.coords.prompt.between': 'Dads èn ils puncts {A} e {B}. Determinescha il vectur {AB}.',
    'vec.coords.prompt.combine': 'Dads èn {a} e {b}. Calcula {expr}.',
    'vec.coords.prompt.multiple': 'Dà è {a}. Calcula {expr}.',
    'vec.coords.prompt.midpoint': 'Determinescha il center M da la lingia tranter {A} e {B}.',
    'vec.coords.prompt.endpoint':
      'M è il center da la lingia AB. Dads èn {A} e {M}. Determinescha il punct B.',
    'vec.coords.prompt.fourth':
      'ABCD è in parallelogram cun {p}, {q} e {r}. Determinescha las coordinatas da l’anguel {X}.',
    'vec.coords.prompt.fourth-space':
      'ABCD è in parallelogram en l’spazi cun {p}, {q} e {r}. Determinescha il vectur da posiziun da l’anguel {X}.',
    'vec.coords.prompt.collinear':
      'Determinescha s uschia che {u} e {w} sajan collinears (paralels).',
    'vec.coords.prompt.on-line': 'Èn ils puncts {A}, {B} e {C} sin ina lingia?',
    'vec.coords.option.yes': 'Gea, els èn sin ina lingia.',
    'vec.coords.option.no': 'Na, els n’èn betg sin ina lingia.',
    'vec.coords.step.end-minus-start': 'Il vectur da A a B è fin meins entschatta: B − A.',
    'vec.coords.step.check-between': 'Pia {v}. Controlla: A plus il vectur dat B.',
    'vec.coords.step.componentwise':
      'Calcula cumponenta per cumponenta: l’emprim ina giada il dumber, lura adiziunar u subtrahar.',
    'vec.coords.step.combine-result': 'Il resultat è {v}.',
    'vec.coords.step.midpoint': 'Adiziunescha las coordinatas da A e B e divida tras dus:',
    'vec.coords.step.midpoint-check': 'Il center è {M}. El sa chatta exactamain tranter A e B.',
    'vec.coords.step.endpoint-am': 'Il vectur da A a M:',
    'vec.coords.step.endpoint-b':
      'Da M a B è igl uschè lunsch sco da A a M. Metta anc ina giada il vectur vid M:',
    'vec.coords.step.endpoint-result': 'Pia {B}.',
    'vec.coords.step.fourth-equal':
      'En in parallelogram èn las varts opposidas vecturs egals. Da {N} a {X} va igl uschia sco tar {side}.',
    'vec.coords.step.fourth-side': 'Calcula quest vectur: fin meins entschatta.',
    'vec.coords.step.fourth-add': 'Metta el vid {N}. Quai dat {X}:',
    'vec.coords.step.fourth-result': 'L’anguel mancant è {X}.',
    'vec.coords.step.fourth-result-space':
      'L’anguel mancant è {X}. Siu vectur da posiziun ha questas coordinatas.',
    'vec.coords.step.fourth-check': 'Controlla: las duas diagonalas han il medem center.',
    'vec.coords.step.parallel':
      'Collinears vul dir: in vectur è in multipel da l’auter, pia w = k · u cun il medem dumber k en mintga cumponenta.',
    'vec.coords.step.factor': 'Da las cumponentas enconuschentas resulta k = {k}:',
    'vec.coords.step.solve-s': 'Er la terza cumponenta sto cunvegnir:',
    'vec.coords.step.two-vectors': 'Calcula ils vecturs da A a B e da A a C:',
    'vec.coords.step.try-factor':
      'Sche ils puncts èn sin ina lingia, è il segund vectur in multipel dal emprim. Ina cumponenta dat il factur {r}.',
    'vec.coords.step.on-line-yes':
      'Il factur {r} cunvegn en mintga cumponenta. Pia èn A, B e C sin ina lingia.',
    'vec.coords.step.on-line-no':
      'Il factur {r} na cunvegn betg en mintga cumponenta. Pia n’èn A, B e C betg sin ina lingia.',
    'vec.coords.hint.between.1': 'Fin meins entschatta: B − A.',
    'vec.coords.hint.between.2':
      'Calcula per mintga coordinata: coordinata da B meins coordinata da A.',
    'vec.coords.hint.combine.1': 'Calcula cumponenta per cumponenta.',
    'vec.coords.hint.combine.2':
      'Multiplitgescha l’emprim mintga cumponenta cun siu dumber. Attenziun: meins per meins dat plus.',
    'vec.coords.hint.midpoint.1': 'Il center sa chatta exactamain en la mesadad tranter A e B.',
    'vec.coords.hint.midpoint.2': 'Adiziunescha las coordinatas da A e B e divida tras dus.',
    'vec.coords.hint.endpoint.1': 'Da A a M è igl uschè lunsch sco da M a B.',
    'vec.coords.hint.endpoint.2': 'Calcula il vectur da A a M e metta el vid M.',
    'vec.coords.hint.fourth.1': 'Las varts opposidas d’in parallelogram èn vecturs egals.',
    'vec.coords.hint.fourth.2':
      'Va tras ils anguls en la successiun A, B, C, D. Per exempel è il vectur da A a B egal al vectur da D a C.',
    'vec.coords.hint.collinear.1': 'Collinears vul dir: in vectur è in multipel da l’auter.',
    'vec.coords.hint.collinear.2':
      'Determinescha il factur k or da las cumponentas enconuschentas e calcula cun el s.',
    'vec.coords.hint.on-line.1': 'Calcula ils vecturs da A a B e da A a C.',
    'vec.coords.hint.on-line.2':
      'Ils puncts èn sin ina lingia, sch’il segund vectur è in multipel dal emprim.',
    'vec.coords.feedback.ab-reversed':
      'Ti has calculà entschatta meins fin. Il vectur da A a B è fin meins entschatta: B − A. Controlla: A plus il vectur sto dar B.',
    'vec.coords.feedback.midpoint-no-half':
      'Ti has adiziunà las coordinatas, ma betg dividì tras dus. Il center è tranter A e B.',
    'vec.coords.feedback.midpoint-vector':
      'Ti has calculà la mesadad dal vectur da A a B. Il center è in punct: va da A or la mesadad dal vectur.',
    'vec.coords.feedback.fourth-vertex-wrong-pair':
      'Ti has cumbinà ils anguls en la fallada successiun. En il parallelogram ABCD è il vectur da A a B egal al vectur da D a C. Schlia cun quai suenter l’anguel mancant.',
    'vec.coords.feedback.minus-sign-lost':
      'Attenziun tar il meins: subtrahar ina cumponenta negativa vul dir adiziunar, per exempel −(−2) = +2.',
    'vec.coords.feedback.scalar-one-component':
      'Il dumber davant il vectur multiplitgescha mintga cumponenta, betg be l’emprima.',
    'vec.coords.feedback.collinear-additive':
      'Ti has adiziunà la medema differenza. Collinears vul dir: en mintga cumponenta il medem factur k.',
    'vec.coords.lesson.steps':
      'In vectur di quants pass che ti vas encunter dretg ed ensi (en l’spazi er en autezza). Da {A} a {B} èn quai 3 pass encunter dretg e 4 ensi: il vectur {v}.',
    'vec.coords.lesson.end-minus-start':
      'Ti al calculeschas uschia: fin meins entschatta, pia B − A. Controlla: A plus il vectur dat danovamain B.',
    'vec.coords.lesson.combine':
      'Summas e multipels calculeschas ti cumponenta per cumponenta. Dus vias in suenter l’auter dattan la summa. In factur 3 fa la sagitta trais giadas pli lunga, in factur negativ la scurlada enturn.',
    'vec.coords.lesson.practice': 'Ussa ti.',
    // vec.length
    'vec.length.prompt.norm': 'Calcula la lunghezza dal vectur {a}.',
    'vec.length.prompt.distance': 'Calcula la distanza dals puncts {A} e {B}.',
    'vec.length.prompt.scaled':
      'Determinescha il vectur cun la lunghezza {L} che mussa en la medema direcziun sco {a}.',
    'vec.length.prompt.unit': 'Determinescha il vectur d’unitad en la direcziun da {a}.',
    'vec.length.step.pythagoras':
      'Pitagoras: quadrescha las cumponentas, adiziunescha ellas e tira la ragisch.',
    'vec.length.step.pythagoras-space':
      'Pitagoras en l’spazi: quadrescha tut las trais cumponentas, adiziunescha ellas e tira la ragisch.',
    'vec.length.step.exact': 'La ragisch na va betg or. Il resultat exact è {r}.',
    'vec.length.step.result-norm':
      'La lunghezza è {r}. Ina lunghezza n’è mai negativa, er sche cumponentas èn negativas.',
    'vec.length.step.result-distance': 'La distanza è {r}.',
    'vec.length.step.distance-vector': 'La distanza è la lunghezza dal vectur da A a B:',
    'vec.length.step.distance-length': 'Sia lunghezza:',
    'vec.length.step.length-first': 'L’emprim la lunghezza da a:',
    'vec.length.step.factor':
      'Il nov vectur dastga esser {L} lung, a è {len} lung. Pia dovras ti il factur {k}.',
    'vec.length.step.unit-divide':
      'In vectur d’unitad ha la lunghezza 1. Divida a tras sia lunghezza {len}.',
    'vec.length.step.multiply': 'Multiplitgescha mintga cumponenta cun quest factur:',
    'vec.length.step.check-length':
      'Controlla: {v} ha la lunghezza {L} e mussa en la medema direcziun sco a.',
    'vec.length.hint.norm.1': 'La lunghezza deriva da la regla da Pitagoras.',
    'vec.length.hint.norm.2': 'Quadrescha las cumponentas, adiziunescha ellas e tira la ragisch.',
    'vec.length.hint.distance.1': 'La distanza è la lunghezza dal vectur da A a B.',
    'vec.length.hint.distance.2': 'Calcula l’emprim B − A, lura la lunghezza da quest vectur.',
    'vec.length.hint.scaled.1': 'Calcula l’emprim la lunghezza da a.',
    'vec.length.hint.scaled.2':
      'Quantas giadas entra la lunghezza da a en la lunghezza giavischada? Cun quest factur multiplitgeschas ti a.',
    'vec.length.hint.unit.1': 'In vectur d’unitad ha la lunghezza 1.',
    'vec.length.hint.unit.2': 'Divida mintga cumponenta tras la lunghezza da a.',
    'vec.length.feedback.no-root':
      'Ti has adiziunà ils quadrats, ma emblidà la ragisch. La lunghezza è la ragisch da questa summa.',
    'vec.length.feedback.sum-components':
      'Ti has adiziunà las cumponentas. Quai è la via lung las varts. La sagitta è la vart sbischa: Pitagoras.',
    'vec.length.feedback.points-added':
      'Ti has adiziunà las coordinatas. Per la distanza dovras ti las differenzas: B − A.',
    'vec.length.feedback.unit-by-square':
      'Ti has dividì tras il quadrat da la lunghezza. Divida tras la lunghezza sezza. Controlla: il resultat sto avair la lunghezza giavischada.',
    'vec.length.feedback.root-per-component':
      'Ti has tratg la ragisch da mintga quadrat sulet. La ragisch d’ina summa n’è betg la summa da las ragischs: l’emprim adiziunar, lura la ragisch.',
    'vec.length.lesson.explain':
      'In vectur {v} è sco ina via: 3 pass encunter dretg, 4 ensi. Quant lunga è la sagitta? Pitagoras: la ragisch da 3² + 4², pia 5.',
    'vec.length.lesson.space':
      'En l’spazi vegn la terza cumponenta tiers. Pitagoras duas giadas: la lunghezza da (2, 3, 6) è la ragisch da 4 + 9 + 36 = 49, pia 7.',
    'vec.length.lesson.distance':
      'La distanza da dus puncts è la lunghezza dal vectur tranter els: l’emprim B − A, lura la lunghezza.',
    'vec.length.lesson.practice': 'Ussa ti.',
    // vec.dot
    'vec.dot.prompt.product': 'Calcula il product scalar da {a} e {b}.',
    'vec.dot.prompt.choice': 'Dads èn {a} e {b}. Tge è il product scalar a · b?',
    'vec.dot.prompt.angle': 'Calcula l’angul φ tranter {a} e {b}.',
    'vec.dot.prompt.orthogonal': 'Èn {a} e {b} ortogonals (vertical in sin l’auter)?',
    'vec.dot.prompt.param': 'Determinescha t uschia che {a} e {b} sajan ortogonals.',
    'vec.dot.prompt.triangle':
      'Dà è il triangul cun ils anguls {A}, {B} e {C}. Calcula l’angul β tar l’anguel B.',
    'vec.dot.option.yes': 'Gea, els èn ortogonals.',
    'vec.dot.option.no': 'Na, els n’èn betg ortogonals.',
    'vec.dot.step.product': 'Multiplitgescha las cumponentas a pèrs ed adiziunescha ils products:',
    'vec.dot.step.a-number': 'Il product scalar è in dumber, betg in vectur: {p}.',
    'vec.dot.step.lengths': 'Las lunghezzas dals dus vecturs:',
    'vec.dot.step.cos': 'Metta en la furmula dal cosinus:',
    'vec.dot.step.arccos-acute':
      'Il product scalar è positiv, pia è l’angul pointì. Cun arccos sin il calculatur da maun:',
    'vec.dot.step.arccos-obtuse':
      'Il product scalar è negativ, pia è l’angul stumpf. Cun arccos sin il calculatur da maun:',
    'vec.dot.step.orthogonal-yes': 'Il product scalar è 0. Pia èn ils vecturs ortogonals.',
    'vec.dot.step.orthogonal-no':
      'Il product scalar è {p}, betg 0. Pia n’èn ils vecturs betg ortogonals.',
    'vec.dot.step.param-zero': 'Ortogonals vul dir: il product scalar è 0.',
    'vec.dot.step.param-equation': 'Scriva il product scalar cun t e metta el egal a 0:',
    'vec.dot.step.param-solve': 'Schlia suenter t:',
    'vec.dot.step.param-check': 'Controlla cun t = {t}: il product scalar è 0.',
    'vec.dot.step.from-vertex':
      'L’angul tar B è tranter ils vecturs che cumenzan omadus tar B: da B a A e da B a C.',
    'vec.dot.hint.product.1': 'Multiplitgescha las cumponentas a pèrs.',
    'vec.dot.hint.product.2':
      'Adiziunescha ils products. Attenziun als segns: meins per meins dat plus.',
    'vec.dot.hint.choice.1': 'Il product scalar è in dumber, betg in vectur.',
    'vec.dot.hint.choice.2': 'Emprima cumponenta per emprima cumponenta plus segunda per segunda.',
    'vec.dot.hint.angle.1':
      'Il cosinus da l’angul è il product scalar divis tras il product da las lunghezzas.',
    'vec.dot.hint.angle.2':
      'Calcula a · b, las duas lunghezzas e il cosinus. Lura arccos sin il calculatur da maun.',
    'vec.dot.hint.orthogonal.1': 'Ortogonals vul dir: il product scalar è 0.',
    'vec.dot.hint.orthogonal.2': 'Calcula a · b e guarda, sch’i resulta 0.',
    'vec.dot.hint.param.1': 'Ortogonals vul dir: il product scalar è 0.',
    'vec.dot.hint.param.2': 'Scriva a · b cun t, metta el egal a 0 e schlia suenter t.',
    'vec.dot.hint.triangle.1': 'Prenda ils dus vecturs che cumenzan tar B.',
    'vec.dot.hint.triangle.2':
      'Calcula ils vecturs da B a A e da B a C, lura l’angul tranter els cun il product scalar.',
    'vec.dot.feedback.sign-lost':
      'Attenziun als segns: in product cun in dumber negativ è negativ, per exempel 2 · (−1) = −2. Calcula ils products anc ina giada cun ils segns.',
    'vec.dot.feedback.vector-result':
      'Il product scalar è in dumber, betg in vectur. Adiziunescha ils products da las cumponentas.',
    'vec.dot.feedback.angle-sin':
      'Ti has prendì il sinus empè dal cosinus. Il product scalar divis tras las lunghezzas è cos φ: prenda arccos.',
    'vec.dot.feedback.angle-vertex-direction':
      'Tes vecturs na cumenzan betg omadus tar B. Uschia survegns ti l’angul vischin 180° − β. Prenda ils vecturs da B a A e da B a C.',
    'vec.dot.feedback.param-sign':
      'Attenziun al segn d’in product, per exempel 3 · (−2) = −6. Scriva l’equaziun anc ina giada cun tut ils segns.',
    'vec.dot.feedback.param-parallel':
      'Ti has fatg las cumponentas proporziunalas. Quai è la cundiziun per paralel. Ortogonals vul dir: il product scalar è 0.',
    'vec.dot.lesson.meaning':
      'Il product scalar di quant fermamain che duas sagittas mussan en la medema direcziun. Medema direcziun: grond e positiv. Vertical: 0. Opposidas: negativ.',
    'vec.dot.lesson.compute':
      'Ti al calculeschas uschia: multiplitgar las cumponentas a pèrs ed adiziunar. Per {a} e {b} dat quai 3 · 4 + 4 · 3 = 24. Il resultat è in dumber.',
    'vec.dot.lesson.angle':
      'Per l’angul vala: cosinus da l’angul = product scalar divis tras il product da las lunghezzas. Qua 24 : (5 · 5) = 0.96, pia φ ≈ 16.3°.',
    'vec.dot.lesson.cosine-rule':
      'Pertge cunvegn la furmula tar l’angul? Ils vecturs a, b ed a − b furmeschan in triangul. La regla dal cosinus dat |a − b|² = |a|² + |b|² − 2 · |a| · |b| · cos φ.',
    'vec.dot.lesson.expand':
      'Sch’ins calcula |a − b|² cun las cumponentas, resulta |a|² + |b|² − 2 · a · b. Cumpareglia: a · b = |a| · |b| · cos φ.',
    'vec.dot.lesson.right-angle':
      'Tar 90° è cos φ = 0. Perquai vala: a e b èn ortogonals exactamain sch’i vala a · b = 0. L’angul sez na dovras ti betg.',
    'vec.dot.lesson.practice': 'Ussa ti.',
    // vec.cross
    'vec.cross.prompt.area2d':
      'Calcula la surfatscha dal parallelogram che vegn tendì da {a} e {b}.',
    'vec.cross.prompt.area2d-triangle':
      'Calcula la surfatscha dal triangul cun ils anguls {A}, {B} e {C}.',
    'vec.cross.prompt.product': 'Calcula il product vectorial da {a} e {b}.',
    'vec.cross.prompt.area': 'Calcula la surfatscha dal parallelogram che vegn tendì da {a} e {b}.',
    'vec.cross.prompt.triangle':
      'Calcula la surfatscha dal triangul cun ils anguls {A}, {B} e {C}.',
    'vec.cross.prompt.normal':
      'Il plan va tras {A}, {B} e {C}. Calcula il vectur normal sco product vectorial dals vecturs da A a B e da A a C (en questa successiun).',
    'vec.cross.step.vectors': 'Ils vecturs da A a B e da A a C:',
    'vec.cross.step.det':
      'En il plan è la surfatscha dal parallelogram la valur absoluta da a₁ · b₂ − a₂ · b₁:',
    'vec.cross.step.half': 'Il triangul è la mesadad dal parallelogram: {p} : 2 = {A}.',
    'vec.cross.step.det-result': 'La surfatscha è {A}.',
    'vec.cross.step.normal-plan':
      'Il vectur normal stat vertical sin omadus ils vecturs en il plan. Il product vectorial furnescha in tal vectur.',
    'vec.cross.step.pattern':
      'Mintga cumponenta suonda il model: cuvra la lingia e calcula sur la crusch. Attenziun tar la cumponenta dal mez.',
    'vec.cross.step.check':
      'Controlla: il resultat stat vertical sin omadus ils vecturs, omadus products scalars èn 0.',
    'vec.cross.step.length':
      'La lunghezza dal product vectorial è la surfatscha dal parallelogram:',
    'vec.cross.step.triangle-half': 'Il triangul è la mesadad da quai: la surfatscha è {A}.',
    'vec.cross.step.area-result': 'La surfatscha è {A}.',
    'vec.cross.step.result': 'Pia {v}.',
    'vec.cross.spoken.product': 'Vectur {a} vectorial vectur {b}',
    'vec.cross.hint.area2d.1':
      'En il plan è la surfatscha dal parallelogram la valur absoluta da a₁ · b₂ − a₂ · b₁.',
    'vec.cross.hint.area2d.2':
      'Per in triangul prendas ti ils vecturs da A a B e da A a C e divides a la fin tras dus.',
    'vec.cross.hint.product.1':
      'Emprima cumponenta: a₂ · b₃ − a₃ · b₂. Las autras suondan il medem model, enturn en rudè.',
    'vec.cross.hint.product.2':
      'Cumponenta dal mez: a₃ · b₁ − a₁ · b₃. Controlla: il resultat per a e per b dat mintga giada 0.',
    'vec.cross.hint.area.1':
      'La lunghezza dal product vectorial è la surfatscha dal parallelogram.',
    'vec.cross.hint.area.2': 'Calcula a × b e lura sia lunghezza.',
    'vec.cross.hint.triangle.1':
      'Il triangul è la mesadad dal parallelogram che vegn tendì dals vecturs da A a B e da A a C.',
    'vec.cross.hint.triangle.2': 'Calcula il product vectorial, sia lunghezza, e divida tras dus.',
    'vec.cross.hint.normal.1': 'Calcula l’emprim ils vecturs da A a B e da A a C.',
    'vec.cross.hint.normal.2':
      'Lur product vectorial stat vertical sin omadus. Tegna la successiun: l’emprim il vectur a B.',
    'vec.cross.feedback.middle-sign':
      'Attenziun tar la cumponenta dal mez: ella è a₃ · b₁ − a₁ · b₃. Cun il controll cun il product scalar vegn la fallanza en egl.',
    'vec.cross.feedback.order-swapped':
      'Ti has barattà la successiun. b × a mussa en la direcziun opposita da a × b. Calcula en la successiun pretendida.',
    'vec.cross.feedback.componentwise':
      'Ti has calculà cumponenta per cumponenta. Il product vectorial vegn calculà sur la crusch. Controlla: il resultat sto star vertical sin omadus ils vecturs.',
    'vec.cross.feedback.triangle-no-half':
      'Quai è la surfatscha dal parallelogram. Il triangul è la mesadad da quai.',
    'vec.cross.feedback.area-product-of-lengths':
      'Ti has multiplitgà las lunghezzas sco per in rectangul. Tar varts sbischas è la surfatscha pli pitschna: prenda la lunghezza dal product vectorial.',
    'vec.cross.lesson.plane':
      'En il plan tendan {a} e {b} in parallelogram. Sia surfatscha è la valur absoluta da a₁ · b₂ − a₂ · b₁, qua 4 · 3 − 1 · 1 = 11.',
    'vec.cross.lesson.space':
      'En l’spazi datti il product vectorial a × b. Quai è in nov vectur che stat vertical sin a e sin b. Sia lunghezza è la surfatscha dal parallelogram.',
    'vec.cross.lesson.pattern':
      'Las cumponentas sur la crusch: a₂b₃ − a₃b₂, lura a₃b₁ − a₁b₃, lura a₁b₂ − a₂b₁. Controlla: il resultat per a e per b dat mintga giada 0. La successiun cuntan: b × a mussa en la direcziun opposita.',
    'vec.cross.lesson.practice': 'Ussa ti.',
    // Summary
    'vec.basics.summary.h-coords': 'Vecturs en coordinatas',
    'vec.basics.summary.coords':
      'Il vectur da A a B è fin meins entschatta. Calcular va cumponenta per cumponenta.',
    'vec.basics.summary.midpoint':
      'Center: adiziunar las coordinatas e divider tras dus. Parallelogram ABCD: las varts opposidas èn vecturs egals.',
    'vec.basics.summary.collinear': 'Collinears (paralels): in vectur è in multipel da l’auter.',
    'vec.basics.summary.h-length': 'Lunghezza e distanza',
    'vec.basics.summary.length':
      'La lunghezza d’in vectur deriva da la regla da Pitagoras. La distanza da dus puncts è la lunghezza dal vectur tranter els.',
    'vec.basics.summary.h-dot': 'Product scalar ed angul',
    'vec.basics.summary.dot':
      'Il product scalar è in dumber. El è 0 exactamain sch’ils vecturs èn ortogonals; positiv tar in angul pointì, negativ tar in angul stumpf.',
    'vec.basics.summary.h-cross': 'Product vectorial e surfatscha',
    'vec.basics.summary.cross':
      'Il product vectorial (be en l’spazi) stat vertical sin a e b. Sia lunghezza è la surfatscha dal parallelogram, la mesadad da quai quella dal triangul. En il plan: |a₁b₂ − a₂b₁|.',
    'vec.basics.summary.parallelogram': 'Il parallelogram che vegn tendì da a e b.',
    'vec.basics.summary.word.vector': 'Vectur',
    'vec.basics.summary.word.vector.meaning':
      'Tut las sagittas cun la medema lunghezza e direcziun. En coordinatas ina colonna da dumbers.',
    'vec.basics.summary.word.position': 'Vectur da posiziun',
    'vec.basics.summary.word.position.meaning':
      'Il vectur da l’urigin O ad in punct P. Ses cumponentas èn las coordinatas da P.',
    'vec.basics.summary.word.length': 'Lunghezza, valur absoluta',
    'vec.basics.summary.word.length.meaning': 'Quant lunga che la sagitta è. Scrit |a|.',
    'vec.basics.summary.word.unit': 'Vectur d’unitad',
    'vec.basics.summary.word.unit.meaning': 'In vectur da la lunghezza 1.',
    'vec.basics.summary.word.collinear': 'collinear',
    'vec.basics.summary.word.collinear.meaning':
      'Vecturs èn collinears, sch’in è in multipel da l’auter. Puncts èn collinears, sch’els èn sin ina lingia.',
    'vec.basics.summary.word.dot': 'Product scalar',
    'vec.basics.summary.word.dot.meaning':
      'a · b: in dumber che multiplitgescha las cumponentas a pèrs ed las adiziunescha.',
    'vec.basics.summary.word.orthogonal': 'ortogonal',
    'vec.basics.summary.word.orthogonal.meaning': 'Vertical in sin l’auter: il product scalar è 0.',
    'vec.basics.summary.word.cross': 'Product vectorial',
    'vec.basics.summary.word.cross.meaning':
      'a × b: in vectur che stat vertical sin a e b. Er product da crusch.',
    'vec.basics.summary.word.normal': 'Vectur normal',
    'vec.basics.summary.word.normal.meaning': 'In vectur che stat vertical sin in plan.',
    // Uses
    'vec.basics.use.map.who': 'En viadi cun la charta',
    'vec.basics.use.map.said':
      'Sin la charta naziunala ha mintga punct coordinatas en meters. Sch’in piz è 3 km ost e 4 km nord da tai, è el 5 km davent en lingia dretga: la lunghezza dal vectur.',
    'vec.basics.use.game.who': 'Ina programmiera da gieus',
    'vec.basics.use.game.said':
      'In personatg guarda en la direcziun (3, 4), in adversari sa chatta en la direcziun (4, 3). Il product scalar dat l’angul tranter omadus, var 16°. Sch’el è avunda pitschen, vesa il personatg l’adversari.',
    'vec.basics.use.plot.who': 'In geomatic AFC en scolaziun',
    'vec.basics.use.plot.said':
      'El mesira ils anguls d’in terren triangular en meters: O(0 | 0), P(40 | 10) e Q(x | 30). La surfatscha calcula el or da las coordinatas: la mesadad da |40 · 30 − 10 · x|.',
    'vec.basics.use.plot.x': 'Coordinata x da Q en m',
    'vec.basics.use.plot.area': 'Surfatscha',
    'vec.basics.use.cnc.who': 'Ina polimecanica AFC en scolaziun',
    'vec.basics.use.cnc.said':
      'Sia fresa CNC mida l’utensil per il vectur (30, 40, 0) en millimeters. La lunghezza da la via è 50 mm. Per foradas sbischas calcula ella anguls tranter direcziuns.',
    'vec.basics.use.physics.who': 'Ina inschigniera',
    'vec.basics.use.physics.said':
      'Lavur è il product scalar da forza e via. Ina forza da 100 N mussa engiu, la chargia sa mova 3 m da vart e z m ensi. Be la via ensi cuntan, e la lavur è negativa. En il studi suondan momants da rotaziun cun il product vectorial.',
    'vec.basics.use.physics.z': 'Via ensi z en m',
    'vec.basics.use.physics.work': 'Lavur da la forza',
  },
}
