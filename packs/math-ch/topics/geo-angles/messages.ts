/**
 * Messages of geo.angles in de-CH, fr-CH, it-CH, en and rm (theory.md sections 5–9; vocabulary:
 * section 9).
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'geo.angles.deg': '{n}°',
    'geo.angles.deg.spoken': '{n} Grad',
    'geo.angles.unit.degree': '°',
    'geo.angles.word.plus': 'plus',
    'geo.angles.word.minus': 'minus',
    'geo.angles.word.equals': 'gleich',

    'geo.angle.types.kind':
      '{kind, select, acute {spitzer Winkel} right {rechter Winkel} obtuse {stumpfer Winkel} straight {gestreckter Winkel} reflex {überstumpfer Winkel} other {Vollwinkel}}',
    'geo.angle.types.prompt.kind': 'Was für ein Winkel ist das?',
    'geo.angle.types.prompt.number': 'Ein Winkel misst {size}. Was für ein Winkel ist das?',
    'geo.angle.types.prompt.larger': 'Welcher Winkel ist grösser?',
    'geo.angle.types.option.larger': '{x} ist grösser',
    'geo.angle.types.option.same': 'Beide sind gleich gross',
    'geo.angle.types.prompt.count': 'Wie viele stumpfe Winkel hat das Viereck?',
    'geo.angle.types.prompt.acute': 'Welcher Winkel im Viereck ist spitz?',
    'geo.angle.types.step.compare':
      'Vergleiche mit einem rechten Winkel, zum Beispiel mit der Ecke des Geodreiecks.',
    'geo.angle.types.step.turned':
      'Der Winkel ist gedreht, und die Schenkel sind verschieden lang. Beides spielt keine Rolle: Lege das Geodreieck mit einer Kante an einen Schenkel.',
    'geo.angle.types.step.borders':
      'Die Grenzen sind 90° (rechter Winkel), 180° (gestreckter Winkel) und 360° (Vollwinkel).',
    'geo.angle.types.step.verdict':
      '{kind, select, acute {Der Winkel misst {size}. Das ist weniger als 90°: ein spitzer Winkel.} right {Der Winkel misst genau 90°: ein rechter Winkel.} obtuse {Der Winkel misst {size}. Das liegt zwischen 90° und 180°: ein stumpfer Winkel.} straight {Der Winkel misst genau 180°: ein gestreckter Winkel. Seine Schenkel bilden eine Gerade.} reflex {Der Winkel misst {size}. Das liegt zwischen 180° und 360°: ein überstumpfer Winkel.} other {Der Winkel misst 360°: eine ganze Drehung, ein Vollwinkel.}}',
    'geo.angle.types.step.arms':
      'Die Länge der Schenkel spielt keine Rolle. Es zählt nur, wie weit der Winkel geöffnet ist.',
    'geo.angle.types.step.sizes': 'α misst {a}, β misst {b}.',
    'geo.angle.types.step.larger': '{x} ist weiter geöffnet, also grösser.',
    'geo.angle.types.step.corner':
      'Winkel {x}: {kind, select, acute {kleiner als ein rechter Winkel, also spitz.} other {grösser als ein rechter Winkel, also stumpf.}}',
    'geo.angle.types.step.count':
      'Das Viereck hat {n, plural, one {# stumpfen Winkel} other {# stumpfe Winkel}}.',
    'geo.angle.types.step.acute': 'Nur der Winkel {x} ist spitz.',
    'geo.angle.types.hint.corner':
      'Die Ecke eines Blattes ist ein rechter Winkel. Vergleiche damit.',
    'geo.angle.types.hint.three':
      'Ist der Winkel kleiner als ein rechter Winkel, genau gleich gross oder grösser?',
    'geo.angle.types.hint.borders': 'Vergleiche mit 90°, 180° und 360°.',
    'geo.angle.types.hint.where':
      'Liegt {size} unter 90°, zwischen 90° und 180° oder zwischen 180° und 360°?',
    'geo.angle.types.hint.arms': 'Die Länge der Schenkel spielt keine Rolle.',
    'geo.angle.types.hint.extend':
      'Stell dir vor, du verlängerst die kurzen Schenkel. Welcher Winkel ist weiter offen?',
    'geo.angle.types.hint.each':
      'Prüfe jede Ecke: Ein stumpfer Winkel ist weiter offen als ein rechter Winkel, ein spitzer weniger weit.',
    'geo.angle.types.feedback.upright':
      'Der Winkel ist nur gedreht. Lege das Geodreieck an: Er misst genau 90°.',
    'geo.angle.types.feedback.reflex':
      '{size} ist mehr als 180°, also mehr als eine Gerade. Stumpfe Winkel liegen zwischen 90° und 180°.',
    'geo.angle.types.feedback.arms':
      'Die Schenkel sind nur verschieden lang gezeichnet. Für die Grösse zählt, wie weit der Winkel offen ist.',
    'geo.angle.types.lesson.turn':
      'Ein Winkel zeigt, wie weit man sich dreht. Er hat einen Scheitelpunkt und zwei Schenkel. Eine ganze Drehung sind 360°, eine Vierteldrehung 90°: ein rechter Winkel. Die Länge der Schenkel spielt keine Rolle.',
    'geo.angle.types.lesson.kinds':
      'Winkel benennt man mit griechischen Buchstaben: α (Alpha), β (Beta), γ (Gamma). α ist kleiner als ein rechter Winkel: spitz. β ist ein rechter Winkel. γ ist grösser als ein rechter Winkel, aber kleiner als eine Gerade: stumpf.',
    'geo.angle.types.lesson.more':
      'Bilden die Schenkel eine Gerade, ist der Winkel gestreckt: 180°. Zwischen 180° und 360° heisst er überstumpf. Eine ganze Drehung ist ein Vollwinkel: 360°.',

    'geo.angle.measure.time': '{h}.{mm} Uhr',
    'geo.angle.measure.time.spoken': '{h} Uhr {mm}',
    'geo.angle.measure.prompt.grid': 'Wie gross ist der Winkel?',
    'geo.angle.measure.prompt.hands': 'Wie gross ist der Winkel zwischen den beiden Zeigern?',
    'geo.angle.measure.details.smaller':
      'Gemeint ist der kleinere der beiden Winkel zwischen den Zeigern.',
    'geo.angle.measure.prompt.turn':
      'Der Minutenzeiger läuft von {from} bis {to}. Um wie viel Grad dreht er sich?',
    'geo.angle.measure.prompt.estimate': 'Ungefähr wie gross ist der Winkel?',
    'geo.angle.measure.prompt.split':
      '{total, plural, =90 {Der ganze Winkel ist ein rechter Winkel.} other {Die beiden äusseren Schenkel bilden eine Gerade.}} Wie gross ist der Winkel mit dem Fragezeichen?',
    'geo.angle.measure.step.grid':
      'Ein Häuschen hat einen rechten Winkel: 90°. Die Diagonale halbiert ihn: 45°.',
    'geo.angle.measure.step.halves':
      '{k, plural, one {Der Winkel ist ein halber rechter Winkel: {size}.} other {Der Winkel besteht aus # halben rechten Winkeln: # · 45° = {size}.}}',
    'geo.angle.measure.step.halves.spoken':
      '{k, plural, one {Der Winkel ist ein halber rechter Winkel: {size}.} other {Der Winkel besteht aus # halben rechten Winkeln: # mal 45 Grad gleich {size}.}}',
    'geo.angle.measure.step.hour-gap':
      'Die 12 Stundenzahlen teilen den Kreis in 12 gleiche Teile: 360° : 12 = 30°.',
    'geo.angle.measure.step.hour-gap.spoken':
      'Die 12 Stundenzahlen teilen den Kreis in 12 gleiche Teile: 360 Grad durch 12 gleich 30 Grad.',
    'geo.angle.measure.step.gaps':
      'Zwischen den Zeigern liegen {g, plural, one {# Abstand} other {# Abstände}}: {g} · 30° = {size}.',
    'geo.angle.measure.step.gaps.spoken':
      'Zwischen den Zeigern liegen {g, plural, one {# Abstand} other {# Abstände}}: {g} mal 30 Grad gleich {size}.',
    'geo.angle.measure.step.minute':
      'In 60 Minuten dreht sich der Minutenzeiger einmal ganz herum: 360° : 60 = 6° pro Minute.',
    'geo.angle.measure.step.minute.spoken':
      'In 60 Minuten dreht sich der Minutenzeiger einmal ganz herum: 360 Grad durch 60 gleich 6 Grad pro Minute.',
    'geo.angle.measure.step.minutes': '{k} Minuten: {k} · 6° = {size}.',
    'geo.angle.measure.step.minutes.spoken': '{k} Minuten: {k} mal 6 Grad gleich {size}.',
    'geo.angle.measure.step.estimate':
      '{kind, select, acute {Der Winkel ist spitz: kleiner als 90°.} right {Der Winkel ist ein rechter Winkel.} other {Der Winkel ist stumpf: grösser als 90° und kleiner als 180°.}}',
    'geo.angle.measure.step.closest': 'Vergleiche mit 45°, 90° und 135°. Am besten passt {size}.',
    'geo.angle.measure.step.total':
      '{total, plural, =90 {Zusammen ergeben die Teile einen rechten Winkel: 90°.} other {Zusammen ergeben die Teile eine Gerade: 180°.}}',
    'geo.angle.measure.step.rest': 'Der gesuchte Teil ist der Rest: {eq}.',
    'geo.angle.measure.step.minute-hand':
      'Der Minutenzeiger steht {m} Minuten nach der 12: {m} · 6° = {size}.',
    'geo.angle.measure.step.minute-hand.spoken':
      'Der Minutenzeiger steht {m} Minuten nach der 12: {m} mal 6 Grad gleich {size}.',
    'geo.angle.measure.step.hour-hand':
      'Der Stundenzeiger wandert in jeder Minute ein halbes Grad weiter. Er steht bei {eq}.',
    'geo.angle.measure.step.between': 'Abstand der beiden Zeiger: {eq}.',
    'geo.angle.measure.step.other-side':
      'Das ist mehr als 180°. Der kleinere Winkel auf der anderen Seite: {eq}.',
    'geo.angle.measure.hint.square': 'Jedes Häuschen hat vier rechte Winkel.',
    'geo.angle.measure.hint.diagonal':
      'Eine Diagonale im Häuschen teilt den rechten Winkel in zwei Hälften: je 45°.',
    'geo.angle.measure.hint.hour-gap': 'Von einer Stundenzahl zur nächsten sind es 30°.',
    'geo.angle.measure.hint.count-gaps':
      'Zähle die Abstände zwischen den Zeigern und rechne mal 30°.',
    'geo.angle.measure.hint.round': 'Eine ganze Runde sind 360°. Sie dauert 60 Minuten.',
    'geo.angle.measure.hint.estimate': 'Ist der Winkel spitz oder stumpf?',
    'geo.angle.measure.hint.half':
      'Ein halber rechter Winkel misst 45°, ein rechter 90°, anderthalb rechte 135°.',
    'geo.angle.measure.hint.subtract': 'Rechne {total} minus die bekannten Teile.',
    'geo.angle.measure.hint.hour-moves':
      'Der Stundenzeiger bleibt nicht auf der vollen Stunde stehen. In 60 Minuten wandert er 30° weiter.',
    'geo.angle.measure.hint.half-degree':
      'Rechne für beide Zeiger aus, wie viele Grad sie von der 12 entfernt sind.',
    'geo.angle.measure.feedback.minute-marks':
      'Zwischen zwei Minutenstrichen liegen 6°, nicht 1°. Von einer Stundenzahl zur nächsten sind es 30°.',
    'geo.angle.measure.feedback.wrong-scale':
      '{kind, select, acute {Der Winkel ist spitz, also kleiner als 90°.} other {Der Winkel ist stumpf, also grösser als 90°.}} Schätze zuerst: spitz oder stumpf?',
    'geo.angle.measure.feedback.hour-fixed':
      'Der Stundenzeiger steht nicht genau auf der Stunde. Er ist schon ein Stück weitergewandert.',
    'geo.angle.measure.lesson.clock':
      'Um 3 Uhr bilden die Zeiger einen rechten Winkel: 90°. Die 12 Stundenzahlen teilen die ganze Drehung von 360° in 12 Teile zu 30°. Zwischen zwei Minutenstrichen liegen 6°.',
    'geo.angle.measure.lesson.grid':
      'Auf Karopapier siehst du rechte Winkel. Die Diagonale eines Häuschens halbiert den rechten Winkel: 45°.',
    'geo.angle.measure.lesson.estimate':
      'Schätze immer zuerst: Ist der Winkel spitz oder stumpf? Liegt er nahe bei 45°, 90° oder 135°? Dann prüfst du dein Ergebnis mit der Schätzung.',

    'geo.angle.lines.prompt.asked': 'Wie gross ist der Winkel mit dem Fragezeichen?',
    'geo.angle.lines.prompt.point':
      'Um einen Punkt liegen vier Winkel. Drei sind angeschrieben. Wie gross ist der vierte Winkel?',
    'geo.angle.lines.prompt.parallel':
      'Die Geraden g und h sind parallel. Wie gross ist der Winkel mit dem Fragezeichen?',
    'geo.angle.lines.step.straight':
      'Die beiden Winkel liegen nebeneinander an einer Geraden. Nebenwinkel ergeben zusammen 180°.',
    'geo.angle.lines.step.result': 'Der gesuchte Winkel: {eq}.',
    'geo.angle.lines.step.vertical':
      'Die beiden Winkel liegen sich am Schnittpunkt gegenüber. Scheitelwinkel sind gleich gross.',
    'geo.angle.lines.step.same': 'Der gesuchte Winkel misst also auch {size}.',
    'geo.angle.lines.step.full': 'Rund um einen Punkt ergeben die Winkel zusammen 360°.',
    'geo.angle.lines.step.relation':
      '{rel, select, corresponding {Die beiden Winkel liegen bei g und bei h an der gleichen Stelle: Stufenwinkel (F-Figur). Stufenwinkel an Parallelen sind gleich gross.} alternate {Die beiden Winkel liegen zwischen den Parallelen auf verschiedenen Seiten der Schrägen: Wechselwinkel (Z-Figur). Wechselwinkel an Parallelen sind gleich gross.} other {Die beiden Winkel liegen zwischen den Parallelen auf der gleichen Seite der Schrägen: Nachbarwinkel (C-Figur). Sie ergeben zusammen 180°.}}',
    'geo.angle.lines.step.copy':
      'Schiebe den Winkel bei g entlang der Schrägen nach h. Der Stufenwinkel bei h misst auch {size}.',
    'geo.angle.lines.step.then-vertical':
      'Der gesuchte Winkel ist sein Scheitelwinkel. Er misst also auch {size}.',
    'geo.angle.lines.step.then-adjacent': 'Der gesuchte Winkel ist sein Nebenwinkel: {eq}.',
    'geo.angle.lines.hint.straight': 'Zwei Winkel an einer Geraden ergeben zusammen 180°.',
    'geo.angle.lines.hint.subtract': 'Rechne 180° minus {a}.',
    'geo.angle.lines.hint.cross':
      'Zwei Geraden schneiden sich. Welche Winkel liegen nebeneinander, welche liegen sich gegenüber?',
    'geo.angle.lines.hint.vertical': 'Gegenüberliegende Winkel sind gleich gross.',
    'geo.angle.lines.hint.full': 'Eine ganze Drehung um den Punkt sind 360°.',
    'geo.angle.lines.hint.add-three':
      'Zähle die drei bekannten Winkel zusammen. Rechne dann 360° minus diese Summe.',
    'geo.angle.lines.hint.slide':
      'Schiebe die Gerade g in Gedanken entlang der Schrägen auf h. Jeder Winkel landet auf seinem Stufenwinkel.',
    'geo.angle.lines.hint.shape':
      '{rel, select, corresponding {Suche die F-Figur.} alternate {Suche die Z-Figur.} other {Suche die C-Figur: Diese Winkel ergeben zusammen 180°.}}',
    'geo.angle.lines.hint.copy-first':
      'Übertrage zuerst den gegebenen Winkel an die gleiche Stelle bei h. Dann hilft ein Nebenwinkel oder ein Scheitelwinkel.',
    'geo.angle.lines.feedback.equal':
      'Diese beiden Winkel sind nicht gleich gross. Zusammen ergeben sie 180°: Rechne 180° minus {a}.',
    'geo.angle.lines.feedback.complement':
      'Eine Gerade ist ein gestreckter Winkel: 180°, nicht 90°.',
    'geo.angle.lines.feedback.point':
      'Rund um einen Punkt ist eine ganze Drehung: 360°, nicht 180°.',
    'geo.angle.lines.feedback.alternate':
      '{equal, select, yes {Diese beiden Winkel sind gleich gross. Sie ergeben nicht zusammen 180°.} other {Diese beiden Winkel sind nicht gleich gross. Sie ergeben zusammen 180°.}}',
    'geo.angle.lines.lesson.straight':
      'Zwei Winkel nebeneinander an einer Geraden heissen Nebenwinkel. Zusammen ergeben sie 180°: 65° + 115° = 180°. Rund um einen Punkt ergeben die Winkel 360°.',
    'geo.angle.lines.lesson.cross':
      'Schneiden sich zwei Geraden, entstehen vier Winkel. Gegenüberliegende Winkel heissen Scheitelwinkel und sind gleich gross. Nebeneinander liegende ergeben 180°.',
    'geo.angle.lines.lesson.parallel':
      'Eine Gerade schneidet zwei Parallelen g und h. Die Winkel an der gleichen Stelle heissen Stufenwinkel (F-Figur), die Winkel über Kreuz zwischen den Parallelen Wechselwinkel (Z-Figur). Beide Paare sind gleich gross.',

    'geo.angle.triangle.prompt.asked': 'Wie gross ist der Winkel mit dem Fragezeichen?',
    'geo.angle.triangle.prompt.isosceles':
      'Das Dreieck ist gleichschenklig: Die Seiten AC und BC sind gleich lang. Wie gross ist der Winkel mit dem Fragezeichen?',
    'geo.angle.triangle.prompt.equilateral':
      'Das Dreieck ist gleichseitig: Alle drei Seiten sind gleich lang. Wie gross ist jeder seiner Winkel?',
    'geo.angle.triangle.prompt.exterior':
      'Die Seite AB ist über B hinaus verlängert. Wie gross ist der Winkel mit dem Fragezeichen?',
    'geo.angle.triangle.prompt.exists': 'Gibt es ein Dreieck mit den Winkeln {a} und {b}?',
    'geo.angle.triangle.yes': 'Ja',
    'geo.angle.triangle.no': 'Nein',
    'geo.angle.triangle.step.sum': 'Im Dreieck ergeben die drei Winkel zusammen 180°.',
    'geo.angle.triangle.step.result': 'Der gesuchte Winkel: {eq}.',
    'geo.angle.triangle.step.base-equal':
      'Im gleichschenkligen Dreieck sind die beiden Basiswinkel bei A und B gleich gross.',
    'geo.angle.triangle.step.both-base': 'Für die beiden Basiswinkel zusammen bleiben {eq}.',
    'geo.angle.triangle.step.half': 'Jeder Basiswinkel ist die Hälfte: {total} : 2 = {size}.',
    'geo.angle.triangle.step.half.spoken':
      'Jeder Basiswinkel ist die Hälfte: {total} durch 2 gleich {size}.',
    'geo.angle.triangle.step.equilateral': 'Alle drei Winkel sind gleich gross: 180° : 3 = 60°.',
    'geo.angle.triangle.step.equilateral.spoken':
      'Alle drei Winkel sind gleich gross: 180 Grad durch 3 gleich 60 Grad.',
    'geo.angle.triangle.step.neighbour':
      'Der Winkel bei B ist der Nebenwinkel des Aussenwinkels: {eq}.',
    'geo.angle.triangle.step.two': 'Die beiden Winkel zusammen: {eq}.',
    'geo.angle.triangle.step.exists-yes':
      'Das ist weniger als 180°. Für den dritten Winkel bleiben {eq}. Ja, dieses Dreieck gibt es.',
    'geo.angle.triangle.step.exists-no':
      '{sum} ist schon mehr als 180°. Für den dritten Winkel bleibt nichts übrig. Nein, so ein Dreieck gibt es nicht.',
    'geo.angle.triangle.hint.subtract': 'Rechne 180° minus die beiden bekannten Winkel.',
    'geo.angle.triangle.hint.neighbour':
      'Der Winkel bei B und der Aussenwinkel liegen an einer Geraden. Zusammen sind sie 180°.',
    'geo.angle.triangle.hint.equal-sides':
      'Sind zwei Seiten gleich lang, sind auch die Winkel an der dritten Seite gleich gross.',
    'geo.angle.triangle.hint.room':
      'Zähle die beiden Winkel zusammen. Bleibt bis 180° noch etwas übrig?',
    'geo.angle.triangle.feedback.sum-360':
      'Im Dreieck ergeben die Winkel 180°, nicht 360°. Reisst du die drei Ecken ab, bilden sie zusammen eine Gerade.',
    'geo.angle.triangle.feedback.apex-base':
      'Die beiden gleichen Winkel liegen an der Seite AB, bei A und bei B. Der Winkel bei C ist der Winkel an der Spitze.',
    'geo.angle.triangle.lesson.tear':
      'Schneide ein Dreieck aus Papier aus und male seine drei Winkel α, β und γ an. Reisse dann die drei Ecken ab.',
    'geo.angle.triangle.lesson.line':
      'Lege die drei Ecken mit den Spitzen aneinander. Sie bilden zusammen eine Gerade. Darum gilt in jedem Dreieck: α + β + γ = 180°.',
    'geo.angle.triangle.lesson.parallel':
      'Zeichne durch C die Parallele zu AB. Bei C findest du α und β wieder: als Wechselwinkel. Zusammen mit γ bilden sie eine Gerade. Also ist α + β + γ = 180°.',
    'geo.angle.triangle.lesson.isosceles':
      'Im gleichschenkligen Dreieck sind die beiden Winkel an der Basis gleich gross. Kennst du den Winkel an der Spitze, rechnest du 180° minus diesen Winkel und teilst durch 2.',

    'geo.angle.polygon.name':
      '{n, plural, =3 {Dreieck} =4 {Viereck} =5 {Fünfeck} =6 {Sechseck} =7 {Siebeneck} =8 {Achteck} =9 {Neuneck} =10 {Zehneck} =12 {Zwölfeck} other {#-Eck}}',
    'geo.angle.polygon.prompt.missing': 'Wie gross ist der Winkel mit dem Fragezeichen?',
    'geo.angle.polygon.prompt.sum': 'Wie gross ist die Winkelsumme in einem {shape}?',
    'geo.angle.polygon.prompt.regular':
      'Das {shape} ist regelmässig: Alle Seiten und alle Winkel sind gleich gross. Wie gross ist ein Winkel?',
    'geo.angle.polygon.prompt.corners':
      'Ein Vieleck hat die Winkelsumme {sum}. Wie viele Ecken hat es?',
    'geo.angle.polygon.unit.corners': 'Ecken',
    'geo.angle.polygon.step.triangles':
      'Die Diagonalen von einer Ecke aus zerlegen das {shape} in {k} Dreiecke: ({n} − 2) · 180° = {sum}.',
    'geo.angle.polygon.step.triangles.spoken':
      'Die Diagonalen von einer Ecke aus zerlegen das {shape} in {k} Dreiecke: {n} minus 2 mal 180 Grad gleich {sum}.',
    'geo.angle.polygon.step.result': 'Der gesuchte Winkel: {eq}.',
    'geo.angle.polygon.step.diagonals':
      'Jedes Dreieck hat die Winkelsumme 180°. Zusammen bilden die Winkel der Dreiecke die Winkel des Vielecks.',
    'geo.angle.polygon.step.share': 'Alle {n} Winkel sind gleich gross: {sum} : {n} = {size}.',
    'geo.angle.polygon.step.share.spoken':
      'Alle {n} Winkel sind gleich gross: {sum} durch {n} gleich {size}.',
    'geo.angle.polygon.step.count-triangles':
      'Jedes Dreieck bringt 180°: {sum} : 180° = {k}. Das sind {k} Dreiecke.',
    'geo.angle.polygon.step.count-triangles.spoken':
      'Jedes Dreieck bringt 180 Grad: {sum} durch 180 Grad gleich {k}. Das sind {k} Dreiecke.',
    'geo.angle.polygon.step.plus-two':
      'Ein Vieleck hat 2 Ecken mehr, als es Dreiecke hat: {k} + 2 = {n} Ecken.',
    'geo.angle.polygon.step.plus-two.spoken':
      'Ein Vieleck hat 2 Ecken mehr, als es Dreiecke hat: {k} plus 2 gleich {n} Ecken.',
    'geo.angle.polygon.hint.split': 'Zerlege die Figur von einer Ecke aus in Dreiecke.',
    'geo.angle.polygon.hint.sum-first': 'Berechne zuerst die Winkelsumme im {shape}.',
    'geo.angle.polygon.hint.count':
      'Zähle die Ecken. Ein Vieleck zerfällt in 2 Dreiecke weniger, als es Ecken hat.',
    'geo.angle.polygon.hint.equal':
      'Im regelmässigen Vieleck sind alle Winkel gleich gross. Teile die Winkelsumme durch die Anzahl Ecken.',
    'geo.angle.polygon.hint.per-triangle':
      'Wie viele Dreiecke zu je 180° ergeben diese Winkelsumme?',
    'geo.angle.polygon.hint.two-more': 'Ein Vieleck hat 2 Ecken mehr, als es Dreiecke hat.',
    'geo.angle.polygon.feedback.sum-180':
      '180° ist die Winkelsumme im Dreieck. Ein Vieleck mit mehr Ecken zerfällt in mehrere Dreiecke.',
    'geo.angle.polygon.feedback.n-times':
      'Von einer Ecke aus entstehen nicht so viele Dreiecke, wie es Ecken hat, sondern 2 weniger. Zeichne die Diagonalen und zähle.',
    'geo.angle.polygon.feedback.exterior':
      'Das ist der Winkel, um den man sich an jeder Ecke weiterdreht. Die Winkel im Vieleck sind hier stumpf: Schau auf das Bild.',
    'geo.angle.polygon.lesson.split':
      'Zeichne in einem Fünfeck von einer Ecke aus die Diagonalen. Es zerfällt in 3 Dreiecke. Jedes hat die Winkelsumme 180°. Also hat das Fünfeck die Winkelsumme 3 · 180° = 540°.',
    'geo.angle.polygon.lesson.regular':
      'Ein Vieleck mit n Ecken zerfällt in n − 2 Dreiecke. Seine Winkelsumme ist (n − 2) · 180°. Im regelmässigen Vieleck sind alle Winkel gleich: Teile die Summe durch n. Im regelmässigen Sechseck: 720° : 6 = 120°.',

    'geo.angles.summary.h-kinds': 'Winkelarten',
    'geo.angles.summary.kinds':
      'α ist spitz (unter 90°), β ist recht (90°), γ ist stumpf (zwischen 90° und 180°). Ein gestreckter Winkel misst 180°, ein überstumpfer liegt zwischen 180° und 360°, ein Vollwinkel misst 360°.',
    'geo.angles.summary.h-measure': 'Winkel messen',
    'geo.angles.summary.measure':
      'Eine ganze Drehung sind 360°. Auf der Uhr liegen zwischen zwei Stundenzahlen 30°, zwischen zwei Minutenstrichen 6°. Schätze immer zuerst: spitz oder stumpf?',
    'geo.angles.summary.h-lines': 'Winkel an Geraden',
    'geo.angles.summary.lines':
      'Nebenwinkel ergeben zusammen 180°. Scheitelwinkel sind gleich gross. Rund um einen Punkt ergeben die Winkel 360°.',
    'geo.angles.summary.parallel':
      'An Parallelen sind Stufenwinkel (F) und Wechselwinkel (Z) gleich gross: α. Nachbarwinkel (C) ergeben zusammen 180°: α + β = 180°.',
    'geo.angles.summary.h-triangle': 'Winkelsumme im Dreieck',
    'geo.angles.summary.triangle':
      'In jedem Dreieck ergeben die drei Winkel zusammen 180°. Im gleichschenkligen Dreieck sind die Basiswinkel gleich gross, im gleichseitigen messen alle Winkel 60°.',
    'geo.angles.summary.proof':
      'Die Parallele durch C zeigt es: α und β kommen als Wechselwinkel wieder und bilden mit γ eine Gerade.',
    'geo.angles.summary.h-polygon': 'Winkelsumme im Vieleck',
    'geo.angles.summary.polygon':
      'Ein Vieleck mit n Ecken zerfällt von einer Ecke aus in n − 2 Dreiecke. Viereck: 360°, Fünfeck: 540°, Sechseck: 720°. Im regelmässigen Vieleck teilst du die Summe durch n.',
    'geo.angles.summary.word.vertex': 'Scheitelpunkt, Schenkel',
    'geo.angles.summary.meaning.vertex':
      'Der Punkt, an dem der Winkel liegt, und die beiden Strahlen, die ihn bilden.',
    'geo.angles.summary.word.adjacent': 'Nebenwinkel',
    'geo.angles.summary.meaning.adjacent':
      'Zwei Winkel nebeneinander an einer Geraden. Zusammen 180°.',
    'geo.angles.summary.word.vertical': 'Scheitelwinkel',
    'geo.angles.summary.meaning.vertical':
      'Zwei Winkel, die sich am Schnittpunkt zweier Geraden gegenüberliegen. Gleich gross.',
    'geo.angles.summary.word.corresponding': 'Stufenwinkel',
    'geo.angles.summary.meaning.corresponding':
      'Winkel an der gleichen Stelle bei zwei Parallelen (F-Figur). Gleich gross.',
    'geo.angles.summary.word.alternate': 'Wechselwinkel',
    'geo.angles.summary.meaning.alternate':
      'Winkel über Kreuz zwischen zwei Parallelen (Z-Figur). Gleich gross.',
    'geo.angles.summary.word.regular': 'regelmässiges Vieleck',
    'geo.angles.summary.meaning.regular': 'Alle Seiten und alle Winkel sind gleich gross.',

    'geo.angles.use.clock.who': 'Eine Schülerin am Bahnhof',
    'geo.angles.use.clock.said':
      'Sie schaut auf die Bahnhofsuhr. Um 3 Uhr und um 9 Uhr bilden die Zeiger einen rechten Winkel: 3 Abstände zu je 30° sind 90°.',
    'geo.angles.use.frame.who': 'Eine Schreinerin EFZ',
    'geo.angles.use.frame.said':
      'Sie baut Bilderrahmen. Beim Rechteck treffen sich zwei Leisten im rechten Winkel, jede wird auf 45° geschnitten. Bei einem sechseckigen Kästchen misst jede Ecke 120°.',
    'geo.angles.use.frame.corners': 'Ecken',
    'geo.angles.use.frame.sum': 'Winkelsumme',
    'geo.angles.use.frame.each': 'Winkel an jeder Ecke (regelmässig)',
    'geo.angles.use.roof.who': 'Ein Zimmermann EFZ',
    'geo.angles.use.roof.said':
      'Er baut ein Satteldach. Beide Dachseiten sind 35° geneigt. Der Winkel am First ergibt sich aus der Winkelsumme im Dreieck: 180° − 35° − 35° = 110°.',
    'geo.angles.use.survey.who': 'Eine Geomatikerin EFZ',
    'geo.angles.use.survey.said':
      'Sie misst die Winkel eines Grundstücks mit einem Tachymeter. In der Vermessung zählt man eine ganze Drehung als 400 Gon statt 360°. Die vier Winkel eines viereckigen Grundstücks ergeben zusammen 400 Gon, also 360°.',
  },
  'fr-CH': {
    'geo.angles.deg': '{n}°',
    'geo.angles.deg.spoken': '{n, plural, one {# degré} other {# degrés}}',
    'geo.angles.unit.degree': '°',
    'geo.angles.word.plus': 'plus',
    'geo.angles.word.minus': 'moins',
    'geo.angles.word.equals': 'égale',

    'geo.angle.types.kind':
      '{kind, select, acute {angle aigu} right {angle droit} obtuse {angle obtus} straight {angle plat} reflex {angle rentrant} other {angle plein}}',
    'geo.angle.types.prompt.kind': 'Quelle sorte d’angle est-ce ?',
    'geo.angle.types.prompt.number': 'Un angle mesure {size}. Quelle sorte d’angle est-ce ?',
    'geo.angle.types.prompt.larger': 'Quel angle est le plus grand ?',
    'geo.angle.types.option.larger': '{x} est plus grand',
    'geo.angle.types.option.same': 'Les deux sont égaux',
    'geo.angle.types.prompt.count': 'Combien d’angles obtus le quadrilatère a-t-il ?',
    'geo.angle.types.prompt.acute': 'Quel angle du quadrilatère est aigu ?',
    'geo.angle.types.step.compare':
      'Compare avec un angle droit, par exemple avec le coin de l’équerre.',
    'geo.angle.types.step.turned':
      'L’angle est tourné, et ses côtés n’ont pas la même longueur. Cela ne joue aucun rôle : pose un bord de l’équerre sur un côté.',
    'geo.angle.types.step.borders':
      'Les limites sont 90° (angle droit), 180° (angle plat) et 360° (angle plein).',
    'geo.angle.types.step.verdict':
      '{kind, select, acute {L’angle mesure {size}. C’est moins que 90° : un angle aigu.} right {L’angle mesure exactement 90° : un angle droit.} obtuse {L’angle mesure {size}. C’est entre 90° et 180° : un angle obtus.} straight {L’angle mesure exactement 180° : un angle plat. Ses côtés forment une droite.} reflex {L’angle mesure {size}. C’est entre 180° et 360° : un angle rentrant.} other {L’angle mesure 360° : un tour complet, un angle plein.}}',
    'geo.angle.types.step.arms':
      'La longueur des côtés ne joue aucun rôle. Seule compte l’ouverture de l’angle.',
    'geo.angle.types.step.sizes': 'α mesure {a}, β mesure {b}.',
    'geo.angle.types.step.larger': '{x} est plus ouvert, donc plus grand.',
    'geo.angle.types.step.corner':
      'Angle {x} : {kind, select, acute {plus petit qu’un angle droit, donc aigu.} other {plus grand qu’un angle droit, donc obtus.}}',
    'geo.angle.types.step.count':
      'Le quadrilatère a {n, plural, one {# angle obtus} other {# angles obtus}}.',
    'geo.angle.types.step.acute': 'Seul l’angle {x} est aigu.',
    'geo.angle.types.hint.corner': 'Le coin d’une feuille est un angle droit. Compare avec lui.',
    'geo.angle.types.hint.three':
      'L’angle est-il plus petit qu’un angle droit, exactement égal ou plus grand ?',
    'geo.angle.types.hint.borders': 'Compare avec 90°, 180° et 360°.',
    'geo.angle.types.hint.where':
      '{size} est-il sous 90°, entre 90° et 180° ou entre 180° et 360° ?',
    'geo.angle.types.hint.arms': 'La longueur des côtés ne joue aucun rôle.',
    'geo.angle.types.hint.extend':
      'Imagine que tu prolonges les côtés courts. Quel angle est le plus ouvert ?',
    'geo.angle.types.hint.each':
      'Vérifie chaque sommet : un angle obtus est plus ouvert qu’un angle droit, un angle aigu moins.',
    'geo.angle.types.feedback.upright':
      'L’angle est seulement tourné. Pose l’équerre : il mesure exactement 90°.',
    'geo.angle.types.feedback.reflex':
      '{size}, c’est plus que 180°, donc plus qu’une droite. Les angles obtus sont entre 90° et 180°.',
    'geo.angle.types.feedback.arms':
      'Les côtés sont seulement dessinés plus ou moins longs. Pour la taille, seule compte l’ouverture de l’angle.',
    'geo.angle.types.lesson.turn':
      'Un angle montre de combien on tourne. Il a un sommet et deux côtés. Un tour complet fait 360°, un quart de tour 90° : un angle droit. La longueur des côtés ne joue aucun rôle.',
    'geo.angle.types.lesson.kinds':
      'On nomme les angles avec des lettres grecques : α (alpha), β (bêta), γ (gamma). α est plus petit qu’un angle droit : aigu. β est un angle droit. γ est plus grand qu’un angle droit, mais plus petit qu’une droite : obtus.',
    'geo.angle.types.lesson.more':
      'Si les côtés forment une droite, l’angle est plat : 180°. Entre 180° et 360°, il est rentrant. Un tour complet est un angle plein : 360°.',

    'geo.angle.measure.time': '{h} h {mm}',
    'geo.angle.measure.time.spoken': '{h} heures {mm}',
    'geo.angle.measure.prompt.grid': 'Combien mesure l’angle ?',
    'geo.angle.measure.prompt.hands': 'Combien mesure l’angle entre les deux aiguilles ?',
    'geo.angle.measure.details.smaller':
      'On cherche le plus petit des deux angles entre les aiguilles.',
    'geo.angle.measure.prompt.turn':
      'L’aiguille des minutes va de {from} à {to}. De combien de degrés tourne-t-elle ?',
    'geo.angle.measure.prompt.estimate': 'Environ combien mesure l’angle ?',
    'geo.angle.measure.prompt.split':
      '{total, plural, =90 {L’angle entier est un angle droit.} other {Les deux côtés extérieurs forment une droite.}} Combien mesure l’angle avec le point d’interrogation ?',
    'geo.angle.measure.step.grid':
      'Un carreau a un angle droit : 90°. La diagonale le partage en deux : 45°.',
    'geo.angle.measure.step.halves':
      '{k, plural, one {L’angle est un demi-angle droit : {size}.} other {L’angle est formé de # demi-angles droits : # · 45° = {size}.}}',
    'geo.angle.measure.step.halves.spoken':
      '{k, plural, one {L’angle est un demi-angle droit : {size}.} other {L’angle est formé de # demi-angles droits : # fois 45 degrés égale {size}.}}',
    'geo.angle.measure.step.hour-gap':
      'Les 12 heures partagent le cercle en 12 parts égales : 360° : 12 = 30°.',
    'geo.angle.measure.step.hour-gap.spoken':
      'Les 12 heures partagent le cercle en 12 parts égales : 360 degrés divisé par 12 égale 30 degrés.',
    'geo.angle.measure.step.gaps':
      'Entre les aiguilles, il y a {g, plural, one {# intervalle} other {# intervalles}} : {g} · 30° = {size}.',
    'geo.angle.measure.step.gaps.spoken':
      'Entre les aiguilles, il y a {g, plural, one {# intervalle} other {# intervalles}} : {g} fois 30 degrés égale {size}.',
    'geo.angle.measure.step.minute':
      'En 60 minutes, l’aiguille des minutes fait un tour complet : 360° : 60 = 6° par minute.',
    'geo.angle.measure.step.minute.spoken':
      'En 60 minutes, l’aiguille des minutes fait un tour complet : 360 degrés divisé par 60 égale 6 degrés par minute.',
    'geo.angle.measure.step.minutes': '{k} minutes : {k} · 6° = {size}.',
    'geo.angle.measure.step.minutes.spoken': '{k} minutes : {k} fois 6 degrés égale {size}.',
    'geo.angle.measure.step.estimate':
      '{kind, select, acute {L’angle est aigu : plus petit que 90°.} right {L’angle est un angle droit.} other {L’angle est obtus : plus grand que 90° et plus petit que 180°.}}',
    'geo.angle.measure.step.closest': 'Compare avec 45°, 90° et 135°. {size} convient le mieux.',
    'geo.angle.measure.step.total':
      '{total, plural, =90 {Ensemble, les parties forment un angle droit : 90°.} other {Ensemble, les parties forment une droite : 180°.}}',
    'geo.angle.measure.step.rest': 'La partie cherchée est le reste : {eq}.',
    'geo.angle.measure.step.minute-hand':
      'L’aiguille des minutes est {m} minutes après le 12 : {m} · 6° = {size}.',
    'geo.angle.measure.step.minute-hand.spoken':
      'L’aiguille des minutes est {m} minutes après le 12 : {m} fois 6 degrés égale {size}.',
    'geo.angle.measure.step.hour-hand':
      'L’aiguille des heures avance d’un demi-degré par minute. Elle est à {eq}.',
    'geo.angle.measure.step.between': 'Écart entre les deux aiguilles : {eq}.',
    'geo.angle.measure.step.other-side':
      'C’est plus que 180°. Le plus petit angle, de l’autre côté : {eq}.',
    'geo.angle.measure.hint.square': 'Chaque carreau a quatre angles droits.',
    'geo.angle.measure.hint.diagonal':
      'Une diagonale du carreau partage l’angle droit en deux moitiés : 45° chacune.',
    'geo.angle.measure.hint.hour-gap': 'D’une heure à la suivante, il y a 30°.',
    'geo.angle.measure.hint.count-gaps':
      'Compte les intervalles entre les aiguilles et multiplie par 30°.',
    'geo.angle.measure.hint.round': 'Un tour complet fait 360°. Il dure 60 minutes.',
    'geo.angle.measure.hint.estimate': 'L’angle est-il aigu ou obtus ?',
    'geo.angle.measure.hint.half':
      'Un demi-angle droit mesure 45°, un angle droit 90°, un angle droit et demi 135°.',
    'geo.angle.measure.hint.subtract': 'Calcule {total} moins les parties connues.',
    'geo.angle.measure.hint.hour-moves':
      'L’aiguille des heures ne reste pas sur l’heure pleine. En 60 minutes, elle avance de 30°.',
    'geo.angle.measure.hint.half-degree':
      'Pour chaque aiguille, calcule à combien de degrés elle est du 12.',
    'geo.angle.measure.feedback.minute-marks':
      'Entre deux traits des minutes, il y a 6°, pas 1°. D’une heure à la suivante, il y a 30°.',
    'geo.angle.measure.feedback.wrong-scale':
      '{kind, select, acute {L’angle est aigu, donc plus petit que 90°.} other {L’angle est obtus, donc plus grand que 90°.}} Estime d’abord : aigu ou obtus ?',
    'geo.angle.measure.feedback.hour-fixed':
      'L’aiguille des heures n’est pas exactement sur l’heure. Elle a déjà un peu avancé.',
    'geo.angle.measure.lesson.clock':
      'À 3 heures, les aiguilles forment un angle droit : 90°. Les 12 heures partagent le tour complet de 360° en 12 parts de 30°. Entre deux traits des minutes, il y a 6°.',
    'geo.angle.measure.lesson.grid':
      'Sur le papier quadrillé, tu vois des angles droits. La diagonale d’un carreau partage l’angle droit en deux : 45°.',
    'geo.angle.measure.lesson.estimate':
      'Estime toujours d’abord : l’angle est-il aigu ou obtus ? Est-il proche de 45°, 90° ou 135° ? Ensuite, tu compares ton résultat avec l’estimation.',

    'geo.angle.lines.prompt.asked': 'Combien mesure l’angle avec le point d’interrogation ?',
    'geo.angle.lines.prompt.point':
      'Autour d’un point, il y a quatre angles. Trois sont indiqués. Combien mesure le quatrième ?',
    'geo.angle.lines.prompt.parallel':
      'Les droites g et h sont parallèles. Combien mesure l’angle avec le point d’interrogation ?',
    'geo.angle.lines.step.straight':
      'Les deux angles sont côte à côte sur une droite. Ensemble, des angles adjacents supplémentaires font 180°.',
    'geo.angle.lines.step.result': 'L’angle cherché : {eq}.',
    'geo.angle.lines.step.vertical':
      'Les deux angles sont face à face au point d’intersection. Des angles opposés par le sommet sont égaux.',
    'geo.angle.lines.step.same': 'L’angle cherché mesure donc aussi {size}.',
    'geo.angle.lines.step.full': 'Autour d’un point, les angles font ensemble 360°.',
    'geo.angle.lines.step.relation':
      '{rel, select, corresponding {Les deux angles sont à la même place en g et en h : angles correspondants (figure F). Sur des parallèles, les angles correspondants sont égaux.} alternate {Les deux angles sont entre les parallèles, de part et d’autre de la sécante : angles alternes-internes (figure Z). Sur des parallèles, ils sont égaux.} other {Les deux angles sont entre les parallèles, du même côté de la sécante (figure C). Ensemble, ils font 180°.}}',
    'geo.angle.lines.step.copy':
      'Fais glisser l’angle en g le long de la sécante jusqu’à h. L’angle correspondant en h mesure aussi {size}.',
    'geo.angle.lines.step.then-vertical':
      'L’angle cherché lui est opposé par le sommet. Il mesure donc aussi {size}.',
    'geo.angle.lines.step.then-adjacent': 'L’angle cherché est son angle adjacent : {eq}.',
    'geo.angle.lines.hint.straight': 'Deux angles sur une droite font ensemble 180°.',
    'geo.angle.lines.hint.subtract': 'Calcule 180° moins {a}.',
    'geo.angle.lines.hint.cross':
      'Deux droites se coupent. Quels angles sont côte à côte, lesquels sont face à face ?',
    'geo.angle.lines.hint.vertical': 'Des angles face à face sont égaux.',
    'geo.angle.lines.hint.full': 'Un tour complet autour du point fait 360°.',
    'geo.angle.lines.hint.add-three':
      'Additionne les trois angles connus. Calcule ensuite 360° moins cette somme.',
    'geo.angle.lines.hint.slide':
      'Fais glisser la droite g dans ta tête le long de la sécante jusqu’à h. Chaque angle arrive sur son angle correspondant.',
    'geo.angle.lines.hint.shape':
      '{rel, select, corresponding {Cherche la figure F.} alternate {Cherche la figure Z.} other {Cherche la figure C : ces angles font ensemble 180°.}}',
    'geo.angle.lines.hint.copy-first':
      'Reporte d’abord l’angle donné à la même place en h. Ensuite, un angle adjacent ou un angle opposé par le sommet t’aide.',
    'geo.angle.lines.feedback.equal':
      'Ces deux angles ne sont pas égaux. Ensemble, ils font 180° : calcule 180° moins {a}.',
    'geo.angle.lines.feedback.complement': 'Une droite est un angle plat : 180°, pas 90°.',
    'geo.angle.lines.feedback.point': 'Autour d’un point, il y a un tour complet : 360°, pas 180°.',
    'geo.angle.lines.feedback.alternate':
      '{equal, select, yes {Ces deux angles sont égaux. Ensemble, ils ne font pas 180°.} other {Ces deux angles ne sont pas égaux. Ensemble, ils font 180°.}}',
    'geo.angle.lines.lesson.straight':
      'Deux angles côte à côte sur une droite sont des angles adjacents supplémentaires. Ensemble, ils font 180° : 65° + 115° = 180°. Autour d’un point, les angles font 360°.',
    'geo.angle.lines.lesson.cross':
      'Quand deux droites se coupent, il y a quatre angles. Les angles face à face sont opposés par le sommet et sont égaux. Deux angles côte à côte font 180°.',
    'geo.angle.lines.lesson.parallel':
      'Une droite coupe deux parallèles g et h. Les angles à la même place sont des angles correspondants (figure F), les angles en croix entre les parallèles des angles alternes-internes (figure Z). Les deux paires sont égales.',

    'geo.angle.triangle.prompt.asked': 'Combien mesure l’angle avec le point d’interrogation ?',
    'geo.angle.triangle.prompt.isosceles':
      'Le triangle est isocèle : les côtés AC et BC ont la même longueur. Combien mesure l’angle avec le point d’interrogation ?',
    'geo.angle.triangle.prompt.equilateral':
      'Le triangle est équilatéral : ses trois côtés ont la même longueur. Combien mesure chacun de ses angles ?',
    'geo.angle.triangle.prompt.exterior':
      'Le côté AB est prolongé au-delà de B. Combien mesure l’angle avec le point d’interrogation ?',
    'geo.angle.triangle.prompt.exists': 'Existe-t-il un triangle avec les angles {a} et {b} ?',
    'geo.angle.triangle.yes': 'Oui',
    'geo.angle.triangle.no': 'Non',
    'geo.angle.triangle.step.sum': 'Dans un triangle, les trois angles font ensemble 180°.',
    'geo.angle.triangle.step.result': 'L’angle cherché : {eq}.',
    'geo.angle.triangle.step.base-equal':
      'Dans un triangle isocèle, les deux angles à la base, en A et en B, sont égaux.',
    'geo.angle.triangle.step.both-base': 'Pour les deux angles à la base ensemble, il reste {eq}.',
    'geo.angle.triangle.step.half': 'Chaque angle à la base est la moitié : {total} : 2 = {size}.',
    'geo.angle.triangle.step.half.spoken':
      'Chaque angle à la base est la moitié : {total} divisé par 2 égale {size}.',
    'geo.angle.triangle.step.equilateral': 'Les trois angles sont égaux : 180° : 3 = 60°.',
    'geo.angle.triangle.step.equilateral.spoken':
      'Les trois angles sont égaux : 180 degrés divisé par 3 égale 60 degrés.',
    'geo.angle.triangle.step.neighbour':
      'L’angle en B est l’angle adjacent de l’angle extérieur : {eq}.',
    'geo.angle.triangle.step.two': 'Les deux angles ensemble : {eq}.',
    'geo.angle.triangle.step.exists-yes':
      'C’est moins que 180°. Pour le troisième angle, il reste {eq}. Oui, ce triangle existe.',
    'geo.angle.triangle.step.exists-no':
      '{sum}, c’est déjà plus que 180°. Il ne reste rien pour le troisième angle. Non, un tel triangle n’existe pas.',
    'geo.angle.triangle.hint.subtract': 'Calcule 180° moins les deux angles connus.',
    'geo.angle.triangle.hint.neighbour':
      'L’angle en B et l’angle extérieur sont sur une droite. Ensemble, ils font 180°.',
    'geo.angle.triangle.hint.equal-sides':
      'Si deux côtés ont la même longueur, les angles sur le troisième côté sont aussi égaux.',
    'geo.angle.triangle.hint.room':
      'Additionne les deux angles. Reste-t-il encore quelque chose jusqu’à 180° ?',
    'geo.angle.triangle.feedback.sum-360':
      'Dans un triangle, les angles font 180°, pas 360°. Si tu déchires les trois coins, ils forment ensemble une droite.',
    'geo.angle.triangle.feedback.apex-base':
      'Les deux angles égaux sont sur le côté AB, en A et en B. L’angle en C est l’angle au sommet.',
    'geo.angle.triangle.lesson.tear':
      'Découpe un triangle dans du papier et colorie ses trois angles α, β et γ. Déchire ensuite les trois coins.',
    'geo.angle.triangle.lesson.line':
      'Pose les trois coins pointe contre pointe. Ensemble, ils forment une droite. C’est pourquoi, dans tout triangle : α + β + γ = 180°.',
    'geo.angle.triangle.lesson.parallel':
      'Trace par C la parallèle à AB. En C, tu retrouves α et β : ce sont des angles alternes-internes. Avec γ, ils forment une droite. Donc α + β + γ = 180°.',
    'geo.angle.triangle.lesson.isosceles':
      'Dans un triangle isocèle, les deux angles à la base sont égaux. Si tu connais l’angle au sommet, tu calcules 180° moins cet angle et tu divises par 2.',

    'geo.angle.polygon.name':
      '{n, plural, =3 {triangle} =4 {quadrilatère} =5 {pentagone} =6 {hexagone} =7 {heptagone} =8 {octogone} =9 {ennéagone} =10 {décagone} =12 {dodécagone} other {polygone à # côtés}}',
    'geo.angle.polygon.prompt.missing': 'Combien mesure l’angle avec le point d’interrogation ?',
    'geo.angle.polygon.prompt.sum': 'Quelle est la somme des angles d’un {shape} ?',
    'geo.angle.polygon.prompt.regular':
      'Le {shape} est régulier : tous ses côtés et tous ses angles sont égaux. Combien mesure un angle ?',
    'geo.angle.polygon.prompt.corners':
      'Un polygone a une somme des angles de {sum}. Combien de sommets a-t-il ?',
    'geo.angle.polygon.unit.corners': 'sommets',
    'geo.angle.polygon.step.triangles':
      'Les diagonales issues d’un sommet découpent le {shape} en {k} triangles : ({n} − 2) · 180° = {sum}.',
    'geo.angle.polygon.step.triangles.spoken':
      'Les diagonales issues d’un sommet découpent le {shape} en {k} triangles : {n} moins 2 fois 180 degrés égale {sum}.',
    'geo.angle.polygon.step.result': 'L’angle cherché : {eq}.',
    'geo.angle.polygon.step.diagonals':
      'Chaque triangle a une somme des angles de 180°. Ensemble, les angles des triangles forment les angles du polygone.',
    'geo.angle.polygon.step.share': 'Les {n} angles sont égaux : {sum} : {n} = {size}.',
    'geo.angle.polygon.step.share.spoken':
      'Les {n} angles sont égaux : {sum} divisé par {n} égale {size}.',
    'geo.angle.polygon.step.count-triangles':
      'Chaque triangle apporte 180° : {sum} : 180° = {k}. Cela fait {k} triangles.',
    'geo.angle.polygon.step.count-triangles.spoken':
      'Chaque triangle apporte 180 degrés : {sum} divisé par 180 degrés égale {k}. Cela fait {k} triangles.',
    'geo.angle.polygon.step.plus-two':
      'Un polygone a 2 sommets de plus que de triangles : {k} + 2 = {n} sommets.',
    'geo.angle.polygon.step.plus-two.spoken':
      'Un polygone a 2 sommets de plus que de triangles : {k} plus 2 égale {n} sommets.',
    'geo.angle.polygon.hint.split': 'Découpe la figure en triangles à partir d’un sommet.',
    'geo.angle.polygon.hint.sum-first': 'Calcule d’abord la somme des angles du {shape}.',
    'geo.angle.polygon.hint.count':
      'Compte les sommets. Un polygone se découpe en 2 triangles de moins qu’il n’a de sommets.',
    'geo.angle.polygon.hint.equal':
      'Dans un polygone régulier, tous les angles sont égaux. Divise la somme des angles par le nombre de sommets.',
    'geo.angle.polygon.hint.per-triangle':
      'Combien de triangles de 180° chacun donnent cette somme des angles ?',
    'geo.angle.polygon.hint.two-more': 'Un polygone a 2 sommets de plus que de triangles.',
    'geo.angle.polygon.feedback.sum-180':
      '180° est la somme des angles du triangle. Un polygone avec plus de sommets se découpe en plusieurs triangles.',
    'geo.angle.polygon.feedback.n-times':
      'À partir d’un sommet, il n’y a pas autant de triangles que de sommets, mais 2 de moins. Trace les diagonales et compte.',
    'geo.angle.polygon.feedback.exterior':
      'C’est l’angle dont on tourne à chaque sommet. Les angles du polygone sont ici obtus : regarde l’image.',
    'geo.angle.polygon.lesson.split':
      'Dans un pentagone, trace les diagonales à partir d’un sommet. Il se découpe en 3 triangles. Chacun a une somme des angles de 180°. Le pentagone a donc une somme des angles de 3 · 180° = 540°.',
    'geo.angle.polygon.lesson.regular':
      'Un polygone à n sommets se découpe en n − 2 triangles. Sa somme des angles est (n − 2) · 180°. Dans un polygone régulier, tous les angles sont égaux : divise la somme par n. Dans l’hexagone régulier : 720° : 6 = 120°.',

    'geo.angles.summary.h-kinds': 'Sortes d’angles',
    'geo.angles.summary.kinds':
      'α est aigu (moins de 90°), β est droit (90°), γ est obtus (entre 90° et 180°). Un angle plat mesure 180°, un angle rentrant est entre 180° et 360°, un angle plein mesure 360°.',
    'geo.angles.summary.h-measure': 'Mesurer les angles',
    'geo.angles.summary.measure':
      'Un tour complet fait 360°. Sur l’horloge, il y a 30° entre deux heures et 6° entre deux traits des minutes. Estime toujours d’abord : aigu ou obtus ?',
    'geo.angles.summary.h-lines': 'Angles et droites',
    'geo.angles.summary.lines':
      'Des angles adjacents supplémentaires font ensemble 180°. Des angles opposés par le sommet sont égaux. Autour d’un point, les angles font 360°.',
    'geo.angles.summary.parallel':
      'Sur des parallèles, les angles correspondants (F) et alternes-internes (Z) sont égaux : α. Les angles de la figure C font ensemble 180° : α + β = 180°.',
    'geo.angles.summary.h-triangle': 'Somme des angles du triangle',
    'geo.angles.summary.triangle':
      'Dans tout triangle, les trois angles font ensemble 180°. Dans un triangle isocèle, les angles à la base sont égaux ; dans un triangle équilatéral, tous les angles mesurent 60°.',
    'geo.angles.summary.proof':
      'La parallèle par C le montre : α et β reviennent comme angles alternes-internes et forment une droite avec γ.',
    'geo.angles.summary.h-polygon': 'Somme des angles d’un polygone',
    'geo.angles.summary.polygon':
      'À partir d’un sommet, un polygone à n sommets se découpe en n − 2 triangles. Quadrilatère : 360°, pentagone : 540°, hexagone : 720°. Dans un polygone régulier, tu divises la somme par n.',
    'geo.angles.summary.word.vertex': 'sommet, côtés',
    'geo.angles.summary.meaning.vertex':
      'Le point où se trouve l’angle, et les deux demi-droites qui le forment.',
    'geo.angles.summary.word.adjacent': 'angles adjacents supplémentaires',
    'geo.angles.summary.meaning.adjacent': 'Deux angles côte à côte sur une droite. Ensemble 180°.',
    'geo.angles.summary.word.vertical': 'angles opposés par le sommet',
    'geo.angles.summary.meaning.vertical':
      'Deux angles face à face au point d’intersection de deux droites. Égaux.',
    'geo.angles.summary.word.corresponding': 'angles correspondants',
    'geo.angles.summary.meaning.corresponding':
      'Angles à la même place sur deux parallèles (figure F). Égaux.',
    'geo.angles.summary.word.alternate': 'angles alternes-internes',
    'geo.angles.summary.meaning.alternate':
      'Angles en croix entre deux parallèles (figure Z). Égaux.',
    'geo.angles.summary.word.regular': 'polygone régulier',
    'geo.angles.summary.meaning.regular': 'Tous les côtés et tous les angles sont égaux.',

    'geo.angles.use.clock.who': 'Une élève à la gare',
    'geo.angles.use.clock.said':
      'Elle regarde l’horloge de la gare. À 3 heures et à 9 heures, les aiguilles forment un angle droit : 3 intervalles de 30° font 90°.',
    'geo.angles.use.frame.who': 'Une menuisière CFC',
    'geo.angles.use.frame.said':
      'Elle fabrique des cadres. Dans un rectangle, deux baguettes se rejoignent à angle droit, chacune est coupée à 45°. Pour une boîte hexagonale, chaque coin mesure 120°.',
    'geo.angles.use.frame.corners': 'Sommets',
    'geo.angles.use.frame.sum': 'Somme des angles',
    'geo.angles.use.frame.each': 'Angle à chaque sommet (régulier)',
    'geo.angles.use.roof.who': 'Un charpentier CFC',
    'geo.angles.use.roof.said':
      'Il construit un toit à deux pans. Les deux pans sont inclinés de 35°. L’angle au faîte se déduit de la somme des angles du triangle : 180° − 35° − 35° = 110°.',
    'geo.angles.use.survey.who': 'Une géomaticienne CFC',
    'geo.angles.use.survey.said':
      'Elle mesure les angles d’un terrain avec un tachéomètre. En mensuration, un tour complet compte 400 gon au lieu de 360°. Les quatre angles d’un terrain à quatre côtés font ensemble 400 gon, donc 360°.',
  },
  'it-CH': {
    'geo.angles.deg': '{n}°',
    'geo.angles.deg.spoken': '{n, plural, one {# grado} other {# gradi}}',
    'geo.angles.unit.degree': '°',
    'geo.angles.word.plus': 'più',
    'geo.angles.word.minus': 'meno',
    'geo.angles.word.equals': 'uguale',

    'geo.angle.types.kind':
      '{kind, select, acute {angolo acuto} right {angolo retto} obtuse {angolo ottuso} straight {angolo piatto} reflex {angolo concavo} other {angolo giro}}',
    'geo.angle.types.prompt.kind': 'Che tipo di angolo è?',
    'geo.angle.types.prompt.number': 'Un angolo misura {size}. Che tipo di angolo è?',
    'geo.angle.types.prompt.larger': 'Quale angolo è più grande?',
    'geo.angle.types.option.larger': '{x} è più grande',
    'geo.angle.types.option.same': 'Sono grandi uguali',
    'geo.angle.types.prompt.count': 'Quanti angoli ottusi ha il quadrilatero?',
    'geo.angle.types.prompt.acute': 'Quale angolo del quadrilatero è acuto?',
    'geo.angle.types.step.compare':
      'Confronta con un angolo retto, per esempio con l’angolo della squadra.',
    'geo.angle.types.step.turned':
      'L’angolo è ruotato e i lati hanno lunghezze diverse. Non ha importanza: appoggia un bordo della squadra su un lato.',
    'geo.angle.types.step.borders':
      'I limiti sono 90° (angolo retto), 180° (angolo piatto) e 360° (angolo giro).',
    'geo.angle.types.step.verdict':
      '{kind, select, acute {L’angolo misura {size}. È meno di 90°: un angolo acuto.} right {L’angolo misura esattamente 90°: un angolo retto.} obtuse {L’angolo misura {size}. È tra 90° e 180°: un angolo ottuso.} straight {L’angolo misura esattamente 180°: un angolo piatto. I suoi lati formano una retta.} reflex {L’angolo misura {size}. È tra 180° e 360°: un angolo concavo.} other {L’angolo misura 360°: un giro intero, un angolo giro.}}',
    'geo.angle.types.step.arms':
      'La lunghezza dei lati non ha importanza. Conta solo quanto è aperto l’angolo.',
    'geo.angle.types.step.sizes': 'α misura {a}, β misura {b}.',
    'geo.angle.types.step.larger': '{x} è più aperto, quindi più grande.',
    'geo.angle.types.step.corner':
      'Angolo {x}: {kind, select, acute {più piccolo di un angolo retto, quindi acuto.} other {più grande di un angolo retto, quindi ottuso.}}',
    'geo.angle.types.step.count':
      'Il quadrilatero ha {n, plural, one {# angolo ottuso} other {# angoli ottusi}}.',
    'geo.angle.types.step.acute': 'Solo l’angolo {x} è acuto.',
    'geo.angle.types.hint.corner': 'L’angolo di un foglio è un angolo retto. Confronta con quello.',
    'geo.angle.types.hint.three':
      'L’angolo è più piccolo di un angolo retto, esattamente uguale o più grande?',
    'geo.angle.types.hint.borders': 'Confronta con 90°, 180° e 360°.',
    'geo.angle.types.hint.where': '{size} è sotto 90°, tra 90° e 180° o tra 180° e 360°?',
    'geo.angle.types.hint.arms': 'La lunghezza dei lati non ha importanza.',
    'geo.angle.types.hint.extend': 'Immagina di allungare i lati corti. Quale angolo è più aperto?',
    'geo.angle.types.hint.each':
      'Controlla ogni vertice: un angolo ottuso è più aperto di un angolo retto, uno acuto meno.',
    'geo.angle.types.feedback.upright':
      'L’angolo è solo ruotato. Appoggia la squadra: misura esattamente 90°.',
    'geo.angle.types.feedback.reflex':
      '{size} è più di 180°, quindi più di una retta. Gli angoli ottusi sono tra 90° e 180°.',
    'geo.angle.types.feedback.arms':
      'I lati sono solo disegnati con lunghezze diverse. Per la grandezza conta quanto è aperto l’angolo.',
    'geo.angle.types.lesson.turn':
      'Un angolo mostra di quanto si gira. Ha un vertice e due lati. Un giro intero è 360°, un quarto di giro 90°: un angolo retto. La lunghezza dei lati non ha importanza.',
    'geo.angle.types.lesson.kinds':
      'Gli angoli si indicano con lettere greche: α (alfa), β (beta), γ (gamma). α è più piccolo di un angolo retto: acuto. β è un angolo retto. γ è più grande di un angolo retto, ma più piccolo di una retta: ottuso.',
    'geo.angle.types.lesson.more':
      'Se i lati formano una retta, l’angolo è piatto: 180°. Tra 180° e 360° si chiama concavo. Un giro intero è un angolo giro: 360°.',

    'geo.angle.measure.time': '{h}.{mm}',
    'geo.angle.measure.time.spoken': '{h} e {mm}',
    'geo.angle.measure.prompt.grid': 'Quanto misura l’angolo?',
    'geo.angle.measure.prompt.hands': 'Quanto misura l’angolo tra le due lancette?',
    'geo.angle.measure.details.smaller':
      'Si intende il più piccolo dei due angoli tra le lancette.',
    'geo.angle.measure.prompt.turn':
      'La lancetta dei minuti va dalle {from} alle {to}. Di quanti gradi gira?',
    'geo.angle.measure.prompt.estimate': 'Quanto misura circa l’angolo?',
    'geo.angle.measure.prompt.split':
      '{total, plural, =90 {L’angolo intero è un angolo retto.} other {I due lati esterni formano una retta.}} Quanto misura l’angolo con il punto interrogativo?',
    'geo.angle.measure.step.grid':
      'Un quadretto ha un angolo retto: 90°. La diagonale lo divide a metà: 45°.',
    'geo.angle.measure.step.halves':
      '{k, plural, one {L’angolo è mezzo angolo retto: {size}.} other {L’angolo è fatto di # mezzi angoli retti: # · 45° = {size}.}}',
    'geo.angle.measure.step.halves.spoken':
      '{k, plural, one {L’angolo è mezzo angolo retto: {size}.} other {L’angolo è fatto di # mezzi angoli retti: # per 45 gradi uguale {size}.}}',
    'geo.angle.measure.step.hour-gap':
      'Le 12 ore dividono il cerchio in 12 parti uguali: 360° : 12 = 30°.',
    'geo.angle.measure.step.hour-gap.spoken':
      'Le 12 ore dividono il cerchio in 12 parti uguali: 360 gradi diviso 12 uguale 30 gradi.',
    'geo.angle.measure.step.gaps':
      'Tra le lancette ci sono {g, plural, one {# spazio} other {# spazi}}: {g} · 30° = {size}.',
    'geo.angle.measure.step.gaps.spoken':
      'Tra le lancette ci sono {g, plural, one {# spazio} other {# spazi}}: {g} per 30 gradi uguale {size}.',
    'geo.angle.measure.step.minute':
      'In 60 minuti la lancetta dei minuti fa un giro intero: 360° : 60 = 6° al minuto.',
    'geo.angle.measure.step.minute.spoken':
      'In 60 minuti la lancetta dei minuti fa un giro intero: 360 gradi diviso 60 uguale 6 gradi al minuto.',
    'geo.angle.measure.step.minutes': '{k} minuti: {k} · 6° = {size}.',
    'geo.angle.measure.step.minutes.spoken': '{k} minuti: {k} per 6 gradi uguale {size}.',
    'geo.angle.measure.step.estimate':
      '{kind, select, acute {L’angolo è acuto: più piccolo di 90°.} right {L’angolo è un angolo retto.} other {L’angolo è ottuso: più grande di 90° e più piccolo di 180°.}}',
    'geo.angle.measure.step.closest': 'Confronta con 45°, 90° e 135°. Va meglio {size}.',
    'geo.angle.measure.step.total':
      '{total, plural, =90 {Insieme le parti formano un angolo retto: 90°.} other {Insieme le parti formano una retta: 180°.}}',
    'geo.angle.measure.step.rest': 'La parte cercata è il resto: {eq}.',
    'geo.angle.measure.step.minute-hand':
      'La lancetta dei minuti è {m} minuti dopo il 12: {m} · 6° = {size}.',
    'geo.angle.measure.step.minute-hand.spoken':
      'La lancetta dei minuti è {m} minuti dopo il 12: {m} per 6 gradi uguale {size}.',
    'geo.angle.measure.step.hour-hand':
      'La lancetta delle ore avanza di mezzo grado ogni minuto. Sta a {eq}.',
    'geo.angle.measure.step.between': 'Distanza tra le due lancette: {eq}.',
    'geo.angle.measure.step.other-side':
      'È più di 180°. L’angolo più piccolo dall’altra parte: {eq}.',
    'geo.angle.measure.hint.square': 'Ogni quadretto ha quattro angoli retti.',
    'geo.angle.measure.hint.diagonal':
      'Una diagonale nel quadretto divide l’angolo retto in due metà: 45° ciascuna.',
    'geo.angle.measure.hint.hour-gap': 'Da un’ora alla successiva ci sono 30°.',
    'geo.angle.measure.hint.count-gaps': 'Conta gli spazi tra le lancette e moltiplica per 30°.',
    'geo.angle.measure.hint.round': 'Un giro intero è 360°. Dura 60 minuti.',
    'geo.angle.measure.hint.estimate': 'L’angolo è acuto o ottuso?',
    'geo.angle.measure.hint.half':
      'Mezzo angolo retto misura 45°, un angolo retto 90°, un angolo retto e mezzo 135°.',
    'geo.angle.measure.hint.subtract': 'Calcola {total} meno le parti note.',
    'geo.angle.measure.hint.hour-moves':
      'La lancetta delle ore non resta ferma sull’ora intera. In 60 minuti avanza di 30°.',
    'geo.angle.measure.hint.half-degree':
      'Per entrambe le lancette calcola a quanti gradi sono dal 12.',
    'geo.angle.measure.feedback.minute-marks':
      'Tra due tacche dei minuti ci sono 6°, non 1°. Da un’ora alla successiva ci sono 30°.',
    'geo.angle.measure.feedback.wrong-scale':
      '{kind, select, acute {L’angolo è acuto, quindi più piccolo di 90°.} other {L’angolo è ottuso, quindi più grande di 90°.}} Stima prima: acuto o ottuso?',
    'geo.angle.measure.feedback.hour-fixed':
      'La lancetta delle ore non è esattamente sull’ora. È già avanzata un po’.',
    'geo.angle.measure.lesson.clock':
      'Alle 3 le lancette formano un angolo retto: 90°. Le 12 ore dividono il giro intero di 360° in 12 parti da 30°. Tra due tacche dei minuti ci sono 6°.',
    'geo.angle.measure.lesson.grid':
      'Sulla carta a quadretti vedi angoli retti. La diagonale di un quadretto divide l’angolo retto a metà: 45°.',
    'geo.angle.measure.lesson.estimate':
      'Stima sempre prima: l’angolo è acuto o ottuso? È vicino a 45°, 90° o 135°? Poi controlli il risultato con la stima.',

    'geo.angle.lines.prompt.asked': 'Quanto misura l’angolo con il punto interrogativo?',
    'geo.angle.lines.prompt.point':
      'Intorno a un punto ci sono quattro angoli. Tre sono indicati. Quanto misura il quarto angolo?',
    'geo.angle.lines.prompt.parallel':
      'Le rette g e h sono parallele. Quanto misura l’angolo con il punto interrogativo?',
    'geo.angle.lines.step.straight':
      'I due angoli stanno uno accanto all’altro su una retta. Angoli adiacenti supplementari insieme fanno 180°.',
    'geo.angle.lines.step.result': 'L’angolo cercato: {eq}.',
    'geo.angle.lines.step.vertical':
      'I due angoli stanno uno di fronte all’altro nel punto d’intersezione. Angoli opposti al vertice sono uguali.',
    'geo.angle.lines.step.same': 'L’angolo cercato misura quindi anche lui {size}.',
    'geo.angle.lines.step.full': 'Intorno a un punto gli angoli insieme fanno 360°.',
    'geo.angle.lines.step.relation':
      '{rel, select, corresponding {I due angoli stanno nella stessa posizione in g e in h: angoli corrispondenti (figura F). Con le parallele, gli angoli corrispondenti sono uguali.} alternate {I due angoli stanno tra le parallele, da parti opposte della trasversale: angoli alterni interni (figura Z). Con le parallele sono uguali.} other {I due angoli stanno tra le parallele, dalla stessa parte della trasversale (figura C). Insieme fanno 180°.}}',
    'geo.angle.lines.step.copy':
      'Fai scorrere l’angolo in g lungo la trasversale fino a h. Anche l’angolo corrispondente in h misura {size}.',
    'geo.angle.lines.step.then-vertical':
      'L’angolo cercato è il suo opposto al vertice. Misura quindi anche lui {size}.',
    'geo.angle.lines.step.then-adjacent': 'L’angolo cercato è il suo adiacente: {eq}.',
    'geo.angle.lines.hint.straight': 'Due angoli su una retta insieme fanno 180°.',
    'geo.angle.lines.hint.subtract': 'Calcola 180° meno {a}.',
    'geo.angle.lines.hint.cross':
      'Due rette si intersecano. Quali angoli stanno uno accanto all’altro, quali uno di fronte all’altro?',
    'geo.angle.lines.hint.vertical': 'Angoli uno di fronte all’altro sono uguali.',
    'geo.angle.lines.hint.full': 'Un giro intero intorno al punto è 360°.',
    'geo.angle.lines.hint.add-three':
      'Somma i tre angoli noti. Poi calcola 360° meno questa somma.',
    'geo.angle.lines.hint.slide':
      'Fai scorrere a mente la retta g lungo la trasversale fino a h. Ogni angolo finisce sul suo angolo corrispondente.',
    'geo.angle.lines.hint.shape':
      '{rel, select, corresponding {Cerca la figura F.} alternate {Cerca la figura Z.} other {Cerca la figura C: questi angoli insieme fanno 180°.}}',
    'geo.angle.lines.hint.copy-first':
      'Riporta prima l’angolo dato nella stessa posizione in h. Poi ti aiuta un angolo adiacente o un angolo opposto al vertice.',
    'geo.angle.lines.feedback.equal':
      'Questi due angoli non sono uguali. Insieme fanno 180°: calcola 180° meno {a}.',
    'geo.angle.lines.feedback.complement': 'Una retta è un angolo piatto: 180°, non 90°.',
    'geo.angle.lines.feedback.point': 'Intorno a un punto c’è un giro intero: 360°, non 180°.',
    'geo.angle.lines.feedback.alternate':
      '{equal, select, yes {Questi due angoli sono uguali. Insieme non fanno 180°.} other {Questi due angoli non sono uguali. Insieme fanno 180°.}}',
    'geo.angle.lines.lesson.straight':
      'Due angoli uno accanto all’altro su una retta si chiamano angoli adiacenti supplementari. Insieme fanno 180°: 65° + 115° = 180°. Intorno a un punto gli angoli fanno 360°.',
    'geo.angle.lines.lesson.cross':
      'Se due rette si intersecano, si formano quattro angoli. Gli angoli uno di fronte all’altro si chiamano opposti al vertice e sono uguali. Due angoli vicini fanno 180°.',
    'geo.angle.lines.lesson.parallel':
      'Una retta interseca due parallele g e h. Gli angoli nella stessa posizione si chiamano angoli corrispondenti (figura F), gli angoli incrociati tra le parallele angoli alterni interni (figura Z). Le due coppie sono uguali.',

    'geo.angle.triangle.prompt.asked': 'Quanto misura l’angolo con il punto interrogativo?',
    'geo.angle.triangle.prompt.isosceles':
      'Il triangolo è isoscele: i lati AC e BC sono lunghi uguali. Quanto misura l’angolo con il punto interrogativo?',
    'geo.angle.triangle.prompt.equilateral':
      'Il triangolo è equilatero: tutti e tre i lati sono lunghi uguali. Quanto misura ciascuno dei suoi angoli?',
    'geo.angle.triangle.prompt.exterior':
      'Il lato AB è prolungato oltre B. Quanto misura l’angolo con il punto interrogativo?',
    'geo.angle.triangle.prompt.exists': 'Esiste un triangolo con gli angoli {a} e {b}?',
    'geo.angle.triangle.yes': 'Sì',
    'geo.angle.triangle.no': 'No',
    'geo.angle.triangle.step.sum': 'Nel triangolo i tre angoli insieme fanno 180°.',
    'geo.angle.triangle.step.result': 'L’angolo cercato: {eq}.',
    'geo.angle.triangle.step.base-equal':
      'Nel triangolo isoscele i due angoli alla base, in A e in B, sono uguali.',
    'geo.angle.triangle.step.both-base': 'Per i due angoli alla base insieme restano {eq}.',
    'geo.angle.triangle.step.half': 'Ogni angolo alla base è la metà: {total} : 2 = {size}.',
    'geo.angle.triangle.step.half.spoken':
      'Ogni angolo alla base è la metà: {total} diviso 2 uguale {size}.',
    'geo.angle.triangle.step.equilateral': 'Tutti e tre gli angoli sono uguali: 180° : 3 = 60°.',
    'geo.angle.triangle.step.equilateral.spoken':
      'Tutti e tre gli angoli sono uguali: 180 gradi diviso 3 uguale 60 gradi.',
    'geo.angle.triangle.step.neighbour': 'L’angolo in B è l’adiacente dell’angolo esterno: {eq}.',
    'geo.angle.triangle.step.two': 'I due angoli insieme: {eq}.',
    'geo.angle.triangle.step.exists-yes':
      'È meno di 180°. Per il terzo angolo restano {eq}. Sì, questo triangolo esiste.',
    'geo.angle.triangle.step.exists-no':
      '{sum} è già più di 180°. Per il terzo angolo non resta niente. No, un triangolo così non esiste.',
    'geo.angle.triangle.hint.subtract': 'Calcola 180° meno i due angoli noti.',
    'geo.angle.triangle.hint.neighbour':
      'L’angolo in B e l’angolo esterno stanno su una retta. Insieme fanno 180°.',
    'geo.angle.triangle.hint.equal-sides':
      'Se due lati sono lunghi uguali, anche gli angoli sul terzo lato sono uguali.',
    'geo.angle.triangle.hint.room': 'Somma i due angoli. Resta ancora qualcosa fino a 180°?',
    'geo.angle.triangle.feedback.sum-360':
      'Nel triangolo gli angoli fanno 180°, non 360°. Se strappi i tre angoli, insieme formano una retta.',
    'geo.angle.triangle.feedback.apex-base':
      'I due angoli uguali stanno sul lato AB, in A e in B. L’angolo in C è l’angolo al vertice.',
    'geo.angle.triangle.lesson.tear':
      'Ritaglia un triangolo di carta e colora i suoi tre angoli α, β e γ. Poi strappa i tre angoli.',
    'geo.angle.triangle.lesson.line':
      'Metti i tre angoli con le punte uno accanto all’altro. Insieme formano una retta. Per questo in ogni triangolo vale: α + β + γ = 180°.',
    'geo.angle.triangle.lesson.parallel':
      'Traccia per C la parallela ad AB. In C ritrovi α e β: come angoli alterni interni. Insieme a γ formano una retta. Quindi α + β + γ = 180°.',
    'geo.angle.triangle.lesson.isosceles':
      'Nel triangolo isoscele i due angoli alla base sono uguali. Se conosci l’angolo al vertice, calcoli 180° meno questo angolo e dividi per 2.',

    'geo.angle.polygon.name':
      '{n, plural, =3 {triangolo} =4 {quadrilatero} =5 {pentagono} =6 {esagono} =7 {ettagono} =8 {ottagono} =9 {ennagono} =10 {decagono} =12 {dodecagono} other {poligono con # lati}}',
    'geo.angle.polygon.prompt.missing': 'Quanto misura l’angolo con il punto interrogativo?',
    'geo.angle.polygon.prompt.sum': 'Quanto vale la somma degli angoli in un {shape}?',
    'geo.angle.polygon.prompt.regular':
      'Il {shape} è regolare: tutti i lati e tutti gli angoli sono uguali. Quanto misura un angolo?',
    'geo.angle.polygon.prompt.corners':
      'Un poligono ha la somma degli angoli {sum}. Quanti vertici ha?',
    'geo.angle.polygon.unit.corners': 'vertici',
    'geo.angle.polygon.step.triangles':
      'Le diagonali da un vertice dividono il {shape} in {k} triangoli: ({n} − 2) · 180° = {sum}.',
    'geo.angle.polygon.step.triangles.spoken':
      'Le diagonali da un vertice dividono il {shape} in {k} triangoli: {n} meno 2 per 180 gradi uguale {sum}.',
    'geo.angle.polygon.step.result': 'L’angolo cercato: {eq}.',
    'geo.angle.polygon.step.diagonals':
      'Ogni triangolo ha la somma degli angoli 180°. Insieme gli angoli dei triangoli formano gli angoli del poligono.',
    'geo.angle.polygon.step.share': 'Tutti i {n} angoli sono uguali: {sum} : {n} = {size}.',
    'geo.angle.polygon.step.share.spoken':
      'Tutti i {n} angoli sono uguali: {sum} diviso {n} uguale {size}.',
    'geo.angle.polygon.step.count-triangles':
      'Ogni triangolo porta 180°: {sum} : 180° = {k}. Sono {k} triangoli.',
    'geo.angle.polygon.step.count-triangles.spoken':
      'Ogni triangolo porta 180 gradi: {sum} diviso 180 gradi uguale {k}. Sono {k} triangoli.',
    'geo.angle.polygon.step.plus-two':
      'Un poligono ha 2 vertici in più dei suoi triangoli: {k} + 2 = {n} vertici.',
    'geo.angle.polygon.step.plus-two.spoken':
      'Un poligono ha 2 vertici in più dei suoi triangoli: {k} più 2 uguale {n} vertici.',
    'geo.angle.polygon.hint.split': 'Dividi la figura in triangoli partendo da un vertice.',
    'geo.angle.polygon.hint.sum-first': 'Calcola prima la somma degli angoli nel {shape}.',
    'geo.angle.polygon.hint.count':
      'Conta i vertici. Un poligono si divide in 2 triangoli in meno dei suoi vertici.',
    'geo.angle.polygon.hint.equal':
      'Nel poligono regolare tutti gli angoli sono uguali. Dividi la somma degli angoli per il numero di vertici.',
    'geo.angle.polygon.hint.per-triangle':
      'Quanti triangoli da 180° ciascuno danno questa somma degli angoli?',
    'geo.angle.polygon.hint.two-more': 'Un poligono ha 2 vertici in più dei suoi triangoli.',
    'geo.angle.polygon.feedback.sum-180':
      '180° è la somma degli angoli del triangolo. Un poligono con più vertici si divide in più triangoli.',
    'geo.angle.polygon.feedback.n-times':
      'Da un vertice non nascono tanti triangoli quanti sono i vertici, ma 2 in meno. Traccia le diagonali e conta.',
    'geo.angle.polygon.feedback.exterior':
      'Questo è l’angolo di cui si gira a ogni vertice. Gli angoli del poligono qui sono ottusi: guarda il disegno.',
    'geo.angle.polygon.lesson.split':
      'In un pentagono traccia le diagonali da un vertice. Si divide in 3 triangoli. Ognuno ha la somma degli angoli 180°. Quindi il pentagono ha la somma degli angoli 3 · 180° = 540°.',
    'geo.angle.polygon.lesson.regular':
      'Un poligono con n vertici si divide in n − 2 triangoli. La sua somma degli angoli è (n − 2) · 180°. Nel poligono regolare tutti gli angoli sono uguali: dividi la somma per n. Nell’esagono regolare: 720° : 6 = 120°.',

    'geo.angles.summary.h-kinds': 'Tipi di angoli',
    'geo.angles.summary.kinds':
      'α è acuto (meno di 90°), β è retto (90°), γ è ottuso (tra 90° e 180°). Un angolo piatto misura 180°, un angolo concavo sta tra 180° e 360°, un angolo giro misura 360°.',
    'geo.angles.summary.h-measure': 'Misurare gli angoli',
    'geo.angles.summary.measure':
      'Un giro intero è 360°. Sull’orologio tra due ore ci sono 30°, tra due tacche dei minuti 6°. Stima sempre prima: acuto o ottuso?',
    'geo.angles.summary.h-lines': 'Angoli e rette',
    'geo.angles.summary.lines':
      'Gli angoli adiacenti supplementari insieme fanno 180°. Gli angoli opposti al vertice sono uguali. Intorno a un punto gli angoli fanno 360°.',
    'geo.angles.summary.parallel':
      'Con le parallele, gli angoli corrispondenti (F) e alterni interni (Z) sono uguali: α. Gli angoli della figura C insieme fanno 180°: α + β = 180°.',
    'geo.angles.summary.h-triangle': 'Somma degli angoli nel triangolo',
    'geo.angles.summary.triangle':
      'In ogni triangolo i tre angoli insieme fanno 180°. Nel triangolo isoscele gli angoli alla base sono uguali, in quello equilatero tutti gli angoli misurano 60°.',
    'geo.angles.summary.proof':
      'La parallela per C lo mostra: α e β ritornano come angoli alterni interni e con γ formano una retta.',
    'geo.angles.summary.h-polygon': 'Somma degli angoli nel poligono',
    'geo.angles.summary.polygon':
      'Partendo da un vertice, un poligono con n vertici si divide in n − 2 triangoli. Quadrilatero: 360°, pentagono: 540°, esagono: 720°. Nel poligono regolare dividi la somma per n.',
    'geo.angles.summary.word.vertex': 'vertice, lati',
    'geo.angles.summary.meaning.vertex':
      'Il punto in cui si trova l’angolo e le due semirette che lo formano.',
    'geo.angles.summary.word.adjacent': 'angoli adiacenti supplementari',
    'geo.angles.summary.meaning.adjacent':
      'Due angoli uno accanto all’altro su una retta. Insieme 180°.',
    'geo.angles.summary.word.vertical': 'angoli opposti al vertice',
    'geo.angles.summary.meaning.vertical':
      'Due angoli uno di fronte all’altro nel punto d’intersezione di due rette. Uguali.',
    'geo.angles.summary.word.corresponding': 'angoli corrispondenti',
    'geo.angles.summary.meaning.corresponding':
      'Angoli nella stessa posizione su due parallele (figura F). Uguali.',
    'geo.angles.summary.word.alternate': 'angoli alterni interni',
    'geo.angles.summary.meaning.alternate':
      'Angoli incrociati tra due parallele (figura Z). Uguali.',
    'geo.angles.summary.word.regular': 'poligono regolare',
    'geo.angles.summary.meaning.regular': 'Tutti i lati e tutti gli angoli sono uguali.',

    'geo.angles.use.clock.who': 'Un’allieva alla stazione',
    'geo.angles.use.clock.said':
      'Guarda l’orologio della stazione. Alle 3 e alle 9 le lancette formano un angolo retto: 3 spazi da 30° fanno 90°.',
    'geo.angles.use.frame.who': 'Una falegname AFC',
    'geo.angles.use.frame.said':
      'Costruisce cornici. Nel rettangolo due listelli si incontrano ad angolo retto, ognuno è tagliato a 45°. In una scatola esagonale ogni angolo misura 120°.',
    'geo.angles.use.frame.corners': 'Vertici',
    'geo.angles.use.frame.sum': 'Somma degli angoli',
    'geo.angles.use.frame.each': 'Angolo a ogni vertice (regolare)',
    'geo.angles.use.roof.who': 'Un carpentiere AFC',
    'geo.angles.use.roof.said':
      'Costruisce un tetto a due falde. Le due falde sono inclinate di 35°. L’angolo al colmo viene dalla somma degli angoli nel triangolo: 180° − 35° − 35° = 110°.',
    'geo.angles.use.survey.who': 'Una geomatica AFC',
    'geo.angles.use.survey.said':
      'Misura gli angoli di un terreno con un tacheometro. Nella misurazione un giro intero vale 400 gon invece di 360°. I quattro angoli di un terreno a quattro lati insieme fanno 400 gon, cioè 360°.',
  },
  en: {
    'geo.angles.deg': '{n}°',
    'geo.angles.deg.spoken': '{n} degrees',
    'geo.angles.unit.degree': '°',
    'geo.angles.word.plus': 'plus',
    'geo.angles.word.minus': 'minus',
    'geo.angles.word.equals': 'equals',

    'geo.angle.types.kind':
      '{kind, select, acute {acute angle} right {right angle} obtuse {obtuse angle} straight {straight angle} reflex {reflex angle} other {full angle}}',
    'geo.angle.types.prompt.kind': 'What kind of angle is this?',
    'geo.angle.types.prompt.number': 'An angle measures {size}. What kind of angle is it?',
    'geo.angle.types.prompt.larger': 'Which angle is larger?',
    'geo.angle.types.option.larger': '{x} is larger',
    'geo.angle.types.option.same': 'Both are the same size',
    'geo.angle.types.prompt.count': 'How many obtuse angles does the quadrilateral have?',
    'geo.angle.types.prompt.acute': 'Which angle of the quadrilateral is acute?',
    'geo.angle.types.step.compare':
      'Compare with a right angle, for example the corner of your set square.',
    'geo.angle.types.step.turned':
      'The angle is turned, and its arms have different lengths. Neither matters: put one edge of your set square along one arm.',
    'geo.angle.types.step.borders':
      'The borders are 90° (right angle), 180° (straight angle) and 360° (full angle).',
    'geo.angle.types.step.verdict':
      '{kind, select, acute {The angle measures {size}. That is less than 90°: an acute angle.} right {The angle measures exactly 90°: a right angle.} obtuse {The angle measures {size}. That is between 90° and 180°: an obtuse angle.} straight {The angle measures exactly 180°: a straight angle. Its arms form a straight line.} reflex {The angle measures {size}. That is between 180° and 360°: a reflex angle.} other {The angle measures 360°: a whole turn, a full angle.}}',
    'geo.angle.types.step.arms':
      'The length of the arms does not matter. Only how wide the angle opens counts.',
    'geo.angle.types.step.sizes': 'α measures {a}, β measures {b}.',
    'geo.angle.types.step.larger': '{x} opens wider, so it is larger.',
    'geo.angle.types.step.corner':
      'Angle {x}: {kind, select, acute {smaller than a right angle, so acute.} other {larger than a right angle, so obtuse.}}',
    'geo.angle.types.step.count':
      'The quadrilateral has {n, plural, one {# obtuse angle} other {# obtuse angles}}.',
    'geo.angle.types.step.acute': 'Only angle {x} is acute.',
    'geo.angle.types.hint.corner':
      'The corner of a sheet of paper is a right angle. Compare with it.',
    'geo.angle.types.hint.three':
      'Is the angle smaller than a right angle, exactly the same, or larger?',
    'geo.angle.types.hint.borders': 'Compare with 90°, 180° and 360°.',
    'geo.angle.types.hint.where':
      'Is {size} below 90°, between 90° and 180°, or between 180° and 360°?',
    'geo.angle.types.hint.arms': 'The length of the arms does not matter.',
    'geo.angle.types.hint.extend':
      'Imagine making the short arms longer. Which angle is open wider?',
    'geo.angle.types.hint.each':
      'Check each corner: an obtuse angle is open wider than a right angle, an acute one less wide.',
    'geo.angle.types.feedback.upright':
      'The angle is only turned. Put your set square on it: it measures exactly 90°.',
    'geo.angle.types.feedback.reflex':
      '{size} is more than 180°, more than a straight line. Obtuse angles lie between 90° and 180°.',
    'geo.angle.types.feedback.arms':
      'The arms are only drawn with different lengths. For the size, what counts is how wide the angle opens.',
    'geo.angle.types.lesson.turn':
      'An angle shows how far you turn. It has a vertex and two arms. A whole turn is 360°, a quarter turn 90°: a right angle. The length of the arms does not matter.',
    'geo.angle.types.lesson.kinds':
      'Angles are named with Greek letters: α (alpha), β (beta), γ (gamma). α is smaller than a right angle: acute. β is a right angle. γ is larger than a right angle but smaller than a straight line: obtuse.',
    'geo.angle.types.lesson.more':
      'When the arms form a straight line, the angle is a straight angle: 180°. Between 180° and 360° it is a reflex angle. A whole turn is a full angle: 360°.',

    'geo.angle.measure.time': '{h}:{mm}',
    'geo.angle.measure.time.spoken': '{h} {mm}',
    'geo.angle.measure.prompt.grid': 'How large is the angle?',
    'geo.angle.measure.prompt.hands': 'How large is the angle between the two hands?',
    'geo.angle.measure.details.smaller': 'We mean the smaller of the two angles between the hands.',
    'geo.angle.measure.prompt.turn':
      'The minute hand moves from {from} to {to}. Through how many degrees does it turn?',
    'geo.angle.measure.prompt.estimate': 'About how large is the angle?',
    'geo.angle.measure.prompt.split':
      '{total, plural, =90 {The whole angle is a right angle.} other {The two outer arms form a straight line.}} How large is the angle with the question mark?',
    'geo.angle.measure.step.grid':
      'A square of the grid has a right angle: 90°. Its diagonal cuts it in half: 45°.',
    'geo.angle.measure.step.halves':
      '{k, plural, one {The angle is half a right angle: {size}.} other {The angle is made of # half right angles: # × 45° = {size}.}}',
    'geo.angle.measure.step.halves.spoken':
      '{k, plural, one {The angle is half a right angle: {size}.} other {The angle is made of # half right angles: # times 45 degrees equals {size}.}}',
    'geo.angle.measure.step.hour-gap':
      'The 12 hour numbers split the circle into 12 equal parts: 360° ÷ 12 = 30°.',
    'geo.angle.measure.step.hour-gap.spoken':
      'The 12 hour numbers split the circle into 12 equal parts: 360 degrees divided by 12 equals 30 degrees.',
    'geo.angle.measure.step.gaps':
      'There {g, plural, one {is # gap} other {are # gaps}} between the hands: {g} × 30° = {size}.',
    'geo.angle.measure.step.gaps.spoken':
      'There {g, plural, one {is # gap} other {are # gaps}} between the hands: {g} times 30 degrees equals {size}.',
    'geo.angle.measure.step.minute':
      'In 60 minutes the minute hand turns once all the way round: 360° ÷ 60 = 6° per minute.',
    'geo.angle.measure.step.minute.spoken':
      'In 60 minutes the minute hand turns once all the way round: 360 degrees divided by 60 equals 6 degrees per minute.',
    'geo.angle.measure.step.minutes': '{k} minutes: {k} × 6° = {size}.',
    'geo.angle.measure.step.minutes.spoken': '{k} minutes: {k} times 6 degrees equals {size}.',
    'geo.angle.measure.step.estimate':
      '{kind, select, acute {The angle is acute: less than 90°.} right {The angle is a right angle.} other {The angle is obtuse: more than 90° and less than 180°.}}',
    'geo.angle.measure.step.closest': 'Compare with 45°, 90° and 135°. The best fit is {size}.',
    'geo.angle.measure.step.total':
      '{total, plural, =90 {Together the parts make a right angle: 90°.} other {Together the parts make a straight line: 180°.}}',
    'geo.angle.measure.step.rest': 'The part you need is what is left: {eq}.',
    'geo.angle.measure.step.minute-hand':
      'The minute hand is {m} minutes past the 12: {m} × 6° = {size}.',
    'geo.angle.measure.step.minute-hand.spoken':
      'The minute hand is {m} minutes past the 12: {m} times 6 degrees equals {size}.',
    'geo.angle.measure.step.hour-hand':
      'The hour hand moves on by half a degree every minute. It is at {eq}.',
    'geo.angle.measure.step.between': 'Distance between the hands: {eq}.',
    'geo.angle.measure.step.other-side':
      'That is more than 180°. The smaller angle on the other side: {eq}.',
    'geo.angle.measure.hint.square': 'Each square of the grid has four right angles.',
    'geo.angle.measure.hint.diagonal':
      'A diagonal of a square cuts its right angle into two halves: 45° each.',
    'geo.angle.measure.hint.hour-gap': 'From one hour number to the next is 30°.',
    'geo.angle.measure.hint.count-gaps': 'Count the gaps between the hands and multiply by 30°.',
    'geo.angle.measure.hint.round': 'A whole round is 360°. It takes 60 minutes.',
    'geo.angle.measure.hint.estimate': 'Is the angle acute or obtuse?',
    'geo.angle.measure.hint.half':
      'Half a right angle is 45°, a right angle 90°, one and a half right angles 135°.',
    'geo.angle.measure.hint.subtract': 'Work out {total} minus the parts you know.',
    'geo.angle.measure.hint.hour-moves':
      'The hour hand does not stay on the hour. In 60 minutes it moves on by 30°.',
    'geo.angle.measure.hint.half-degree':
      'For both hands, work out how many degrees they are past the 12.',
    'geo.angle.measure.feedback.minute-marks':
      'Between two minute marks there are 6°, not 1°. From one hour number to the next is 30°.',
    'geo.angle.measure.feedback.wrong-scale':
      '{kind, select, acute {The angle is acute, so less than 90°.} other {The angle is obtuse, so more than 90°.}} Estimate first: acute or obtuse?',
    'geo.angle.measure.feedback.hour-fixed':
      'The hour hand is not exactly on the hour. It has already moved on a little.',
    'geo.angle.measure.lesson.clock':
      'At 3 o’clock the hands make a right angle: 90°. The 12 hour numbers split the whole turn of 360° into 12 parts of 30°. Between two minute marks there are 6°.',
    'geo.angle.measure.lesson.grid':
      'On squared paper you can see right angles. The diagonal of a square cuts the right angle in half: 45°.',
    'geo.angle.measure.lesson.estimate':
      'Always estimate first: is the angle acute or obtuse? Is it close to 45°, 90° or 135°? Then check your result against the estimate.',

    'geo.angle.lines.prompt.asked': 'How large is the angle with the question mark?',
    'geo.angle.lines.prompt.point':
      'Four angles lie round a point. Three are labelled. How large is the fourth angle?',
    'geo.angle.lines.prompt.parallel':
      'The lines g and h are parallel. How large is the angle with the question mark?',
    'geo.angle.lines.step.straight':
      'The two angles lie side by side on a straight line. Angles on a straight line add up to 180°.',
    'geo.angle.lines.step.result': 'The angle you need: {eq}.',
    'geo.angle.lines.step.vertical':
      'The two angles are opposite each other at the crossing. Vertically opposite angles are equal.',
    'geo.angle.lines.step.same': 'So the angle you need also measures {size}.',
    'geo.angle.lines.step.full': 'Angles round a point add up to 360°.',
    'geo.angle.lines.step.relation':
      '{rel, select, corresponding {The two angles are in the same position at g and at h: corresponding angles (F shape). Corresponding angles at parallels are equal.} alternate {The two angles lie between the parallels on different sides of the slanted line: alternate angles (Z shape). Alternate angles at parallels are equal.} other {The two angles lie between the parallels on the same side of the slanted line: co-interior angles (C shape). They add up to 180°.}}',
    'geo.angle.lines.step.copy':
      'Slide the angle at g along the slanted line up to h. The corresponding angle at h also measures {size}.',
    'geo.angle.lines.step.then-vertical':
      'The angle you need is vertically opposite to it. So it also measures {size}.',
    'geo.angle.lines.step.then-adjacent':
      'The angle you need lies next to it on a straight line: {eq}.',
    'geo.angle.lines.hint.straight': 'Two angles on a straight line add up to 180°.',
    'geo.angle.lines.hint.subtract': 'Work out 180° minus {a}.',
    'geo.angle.lines.hint.cross':
      'Two lines cross. Which angles lie side by side, and which are opposite each other?',
    'geo.angle.lines.hint.vertical': 'Opposite angles are equal.',
    'geo.angle.lines.hint.full': 'A whole turn round the point is 360°.',
    'geo.angle.lines.hint.add-three':
      'Add up the three angles you know. Then work out 360° minus that sum.',
    'geo.angle.lines.hint.slide':
      'Imagine sliding line g along the slanted line onto h. Each angle lands on its corresponding angle.',
    'geo.angle.lines.hint.shape':
      '{rel, select, corresponding {Look for the F shape.} alternate {Look for the Z shape.} other {Look for the C shape: these angles add up to 180°.}}',
    'geo.angle.lines.hint.copy-first':
      'First copy the given angle to the same position at h. Then an angle on a straight line or a vertically opposite angle helps.',
    'geo.angle.lines.feedback.equal':
      'These two angles are not equal. Together they make 180°: work out 180° minus {a}.',
    'geo.angle.lines.feedback.complement': 'A straight line is a straight angle: 180°, not 90°.',
    'geo.angle.lines.feedback.point': 'Round a point is a whole turn: 360°, not 180°.',
    'geo.angle.lines.feedback.alternate':
      '{equal, select, yes {These two angles are equal. They do not add up to 180°.} other {These two angles are not equal. They add up to 180°.}}',
    'geo.angle.lines.lesson.straight':
      'Two angles side by side on a straight line add up to 180°: 65° + 115° = 180°. Angles round a point add up to 360°.',
    'geo.angle.lines.lesson.cross':
      'When two lines cross, they make four angles. Opposite angles are called vertically opposite angles and are equal. Angles side by side add up to 180°.',
    'geo.angle.lines.lesson.parallel':
      'A line crosses two parallels g and h. Angles in the same position are corresponding angles (F shape); angles crosswise between the parallels are alternate angles (Z shape). Both pairs are equal.',

    'geo.angle.triangle.prompt.asked': 'How large is the angle with the question mark?',
    'geo.angle.triangle.prompt.isosceles':
      'The triangle is isosceles: the sides AC and BC are equally long. How large is the angle with the question mark?',
    'geo.angle.triangle.prompt.equilateral':
      'The triangle is equilateral: all three sides are equally long. How large is each of its angles?',
    'geo.angle.triangle.prompt.exterior':
      'The side AB is extended beyond B. How large is the angle with the question mark?',
    'geo.angle.triangle.prompt.exists': 'Is there a triangle with the angles {a} and {b}?',
    'geo.angle.triangle.yes': 'Yes',
    'geo.angle.triangle.no': 'No',
    'geo.angle.triangle.step.sum': 'In a triangle the three angles add up to 180°.',
    'geo.angle.triangle.step.result': 'The angle you need: {eq}.',
    'geo.angle.triangle.step.base-equal':
      'In an isosceles triangle the two base angles at A and B are equal.',
    'geo.angle.triangle.step.both-base': 'For the two base angles together there is {eq}.',
    'geo.angle.triangle.step.half': 'Each base angle is half of that: {total} ÷ 2 = {size}.',
    'geo.angle.triangle.step.half.spoken':
      'Each base angle is half of that: {total} divided by 2 equals {size}.',
    'geo.angle.triangle.step.equilateral': 'All three angles are equal: 180° ÷ 3 = 60°.',
    'geo.angle.triangle.step.equilateral.spoken':
      'All three angles are equal: 180 degrees divided by 3 equals 60 degrees.',
    'geo.angle.triangle.step.neighbour':
      'The angle at B and the exterior angle lie on a straight line: {eq}.',
    'geo.angle.triangle.step.two': 'The two angles together: {eq}.',
    'geo.angle.triangle.step.exists-yes':
      'That is less than 180°. For the third angle there is {eq}. Yes, this triangle exists.',
    'geo.angle.triangle.step.exists-no':
      '{sum} is already more than 180°. Nothing is left for the third angle. No, there is no such triangle.',
    'geo.angle.triangle.hint.subtract': 'Work out 180° minus the two angles you know.',
    'geo.angle.triangle.hint.neighbour':
      'The angle at B and the exterior angle lie on a straight line. Together they make 180°.',
    'geo.angle.triangle.hint.equal-sides':
      'If two sides are equally long, the angles at the third side are equal too.',
    'geo.angle.triangle.hint.room': 'Add the two angles. Is anything left before you reach 180°?',
    'geo.angle.triangle.feedback.sum-360':
      'In a triangle the angles add up to 180°, not 360°. If you tear off the three corners, together they form a straight line.',
    'geo.angle.triangle.feedback.apex-base':
      'The two equal angles are at the side AB, at A and at B. The angle at C is the angle at the top.',
    'geo.angle.triangle.lesson.tear':
      'Cut a triangle out of paper and colour its three angles α, β and γ. Then tear off the three corners.',
    'geo.angle.triangle.lesson.line':
      'Put the three corners together with their tips touching. Together they form a straight line. So in every triangle α + β + γ = 180°.',
    'geo.angle.triangle.lesson.parallel':
      'Draw the parallel to AB through C. At C you find α and β again, as alternate angles. Together with γ they form a straight line. So α + β + γ = 180°.',
    'geo.angle.triangle.lesson.isosceles':
      'In an isosceles triangle the two base angles are equal. If you know the angle at the top, work out 180° minus that angle and divide by 2.',

    'geo.angle.polygon.name':
      '{n, plural, =3 {triangle} =4 {quadrilateral} =5 {pentagon} =6 {hexagon} =7 {heptagon} =8 {octagon} =9 {nonagon} =10 {decagon} =12 {dodecagon} other {#-gon}}',
    'geo.angle.polygon.prompt.missing': 'How large is the angle with the question mark?',
    'geo.angle.polygon.prompt.sum': 'What is the angle sum of a {shape}?',
    'geo.angle.polygon.prompt.regular':
      'The {shape} is regular: all its sides and all its angles are equal. How large is one angle?',
    'geo.angle.polygon.prompt.corners':
      'A polygon has the angle sum {sum}. How many corners does it have?',
    'geo.angle.polygon.unit.corners': 'corners',
    'geo.angle.polygon.step.triangles':
      'The diagonals from one corner split the {shape} into {k} triangles: ({n} − 2) × 180° = {sum}.',
    'geo.angle.polygon.step.triangles.spoken':
      'The diagonals from one corner split the {shape} into {k} triangles: {n} minus 2, times 180 degrees, equals {sum}.',
    'geo.angle.polygon.step.result': 'The angle you need: {eq}.',
    'geo.angle.polygon.step.diagonals':
      'Each triangle has the angle sum 180°. Together the angles of the triangles make up the angles of the polygon.',
    'geo.angle.polygon.step.share': 'All {n} angles are equal: {sum} ÷ {n} = {size}.',
    'geo.angle.polygon.step.share.spoken':
      'All {n} angles are equal: {sum} divided by {n} equals {size}.',
    'geo.angle.polygon.step.count-triangles':
      'Each triangle gives 180°: {sum} ÷ 180° = {k}. That is {k} triangles.',
    'geo.angle.polygon.step.count-triangles.spoken':
      'Each triangle gives 180 degrees: {sum} divided by 180 degrees equals {k}. That is {k} triangles.',
    'geo.angle.polygon.step.plus-two':
      'A polygon has 2 more corners than triangles: {k} + 2 = {n} corners.',
    'geo.angle.polygon.step.plus-two.spoken':
      'A polygon has 2 more corners than triangles: {k} plus 2 equals {n} corners.',
    'geo.angle.polygon.hint.split': 'Split the shape into triangles from one corner.',
    'geo.angle.polygon.hint.sum-first': 'First work out the angle sum of the {shape}.',
    'geo.angle.polygon.hint.count':
      'Count the corners. A polygon splits into 2 fewer triangles than it has corners.',
    'geo.angle.polygon.hint.equal':
      'In a regular polygon all angles are equal. Divide the angle sum by the number of corners.',
    'geo.angle.polygon.hint.per-triangle': 'How many triangles of 180° each make this angle sum?',
    'geo.angle.polygon.hint.two-more': 'A polygon has 2 more corners than triangles.',
    'geo.angle.polygon.feedback.sum-180':
      '180° is the angle sum of a triangle. A polygon with more corners splits into several triangles.',
    'geo.angle.polygon.feedback.n-times':
      'From one corner you do not get as many triangles as there are corners, but 2 fewer. Draw the diagonals and count.',
    'geo.angle.polygon.feedback.exterior':
      'That is the angle you turn through at each corner. The angles inside this polygon are obtuse: look at the picture.',
    'geo.angle.polygon.lesson.split':
      'In a pentagon, draw the diagonals from one corner. It splits into 3 triangles. Each has the angle sum 180°. So the pentagon has the angle sum 3 × 180° = 540°.',
    'geo.angle.polygon.lesson.regular':
      'A polygon with n corners splits into n − 2 triangles. Its angle sum is (n − 2) × 180°. In a regular polygon all angles are equal: divide the sum by n. In a regular hexagon: 720° ÷ 6 = 120°.',

    'geo.angles.summary.h-kinds': 'Kinds of angles',
    'geo.angles.summary.kinds':
      'α is acute (below 90°), β is a right angle (90°), γ is obtuse (between 90° and 180°). A straight angle measures 180°, a reflex angle lies between 180° and 360°, a full angle measures 360°.',
    'geo.angles.summary.h-measure': 'Measuring angles',
    'geo.angles.summary.measure':
      'A whole turn is 360°. On a clock there are 30° between two hour numbers and 6° between two minute marks. Always estimate first: acute or obtuse?',
    'geo.angles.summary.h-lines': 'Angles on lines',
    'geo.angles.summary.lines':
      'Angles on a straight line add up to 180°. Vertically opposite angles are equal. Angles round a point add up to 360°.',
    'geo.angles.summary.parallel':
      'At parallels, corresponding angles (F) and alternate angles (Z) are equal: α. Co-interior angles (C) add up to 180°: α + β = 180°.',
    'geo.angles.summary.h-triangle': 'Angle sum of a triangle',
    'geo.angles.summary.triangle':
      'In every triangle the three angles add up to 180°. In an isosceles triangle the base angles are equal; in an equilateral triangle every angle is 60°.',
    'geo.angles.summary.proof':
      'The parallel through C shows why: α and β come back as alternate angles and form a straight line with γ.',
    'geo.angles.summary.h-polygon': 'Angle sum of a polygon',
    'geo.angles.summary.polygon':
      'A polygon with n corners splits from one corner into n − 2 triangles. Quadrilateral: 360°, pentagon: 540°, hexagon: 720°. In a regular polygon, divide the sum by n.',
    'geo.angles.summary.word.vertex': 'vertex, arms',
    'geo.angles.summary.meaning.vertex':
      'The point where the angle sits, and the two rays that form it.',
    'geo.angles.summary.word.adjacent': 'angles on a straight line',
    'geo.angles.summary.meaning.adjacent':
      'Two angles side by side on a straight line. Together 180°.',
    'geo.angles.summary.word.vertical': 'vertically opposite angles',
    'geo.angles.summary.meaning.vertical':
      'Two angles opposite each other where two lines cross. Equal.',
    'geo.angles.summary.word.corresponding': 'corresponding angles',
    'geo.angles.summary.meaning.corresponding':
      'Angles in the same position at two parallels (F shape). Equal.',
    'geo.angles.summary.word.alternate': 'alternate angles',
    'geo.angles.summary.meaning.alternate':
      'Angles crosswise between two parallels (Z shape). Equal.',
    'geo.angles.summary.word.regular': 'regular polygon',
    'geo.angles.summary.meaning.regular': 'All sides and all angles are equal.',

    'geo.angles.use.clock.who': 'A student at the railway station',
    'geo.angles.use.clock.said':
      'She looks at the station clock. At 3 o’clock and at 9 o’clock the hands make a right angle: 3 gaps of 30° each make 90°.',
    'geo.angles.use.frame.who': 'A cabinetmaker (Schreinerin EFZ)',
    'geo.angles.use.frame.said':
      'She makes picture frames. In a rectangle two strips meet at a right angle, so each is cut at 45°. In a hexagonal box each corner measures 120°.',
    'geo.angles.use.frame.corners': 'Corners',
    'geo.angles.use.frame.sum': 'Angle sum',
    'geo.angles.use.frame.each': 'Angle at each corner (regular)',
    'geo.angles.use.roof.who': 'A carpenter (Zimmermann EFZ)',
    'geo.angles.use.roof.said':
      'He builds a gable roof. Both sides of the roof slope at 35°. The angle at the ridge follows from the angle sum of the triangle: 180° − 35° − 35° = 110°.',
    'geo.angles.use.survey.who': 'A surveyor (Geomatikerin EFZ)',
    'geo.angles.use.survey.said':
      'She measures the angles of a plot of land with a total station. In surveying, a whole turn counts as 400 gon instead of 360°. The four angles of a four-sided plot add up to 400 gon, which is 360°.',
  },
  rm: {
    'geo.angles.deg': '{n}°',
    'geo.angles.deg.spoken': '{n, plural, one {# grad} other {# grads}}',
    'geo.angles.unit.degree': '°',
    'geo.angles.word.plus': 'plus',
    'geo.angles.word.minus': 'minus',
    'geo.angles.word.equals': 'egual',

    'geo.angle.types.kind':
      '{kind, select, acute {angel acut} right {angel dretg} obtuse {angel obtus} straight {angel stendì} reflex {angel surobtus} other {angel cumplet}}',
    'geo.angle.types.prompt.kind': 'Tge angel è quai?',
    'geo.angle.types.prompt.number': 'In angel mesira {size}. Tge angel è quai?',
    'geo.angle.types.prompt.larger': 'Tge angel è pli grond?',
    'geo.angle.types.option.larger': '{x} è pli grond',
    'geo.angle.types.option.same': 'Omadus èn tuttina gronds',
    'geo.angle.types.prompt.count': 'Quants angels obtus ha il quadrangel?',
    'geo.angle.types.prompt.acute': 'Tge angel en il quadrangel è acut?',
    'geo.angle.types.step.compare':
      'Cumpareglia cun in angel dretg, per exempel cun il cantun dal Geodreieck.',
    'geo.angle.types.step.turned':
      'L’angel è volvì, e las chommas èn different lungas. Omadus na fan nagina rolla: metta il Geodreieck cun in ur vi d’ina chomma.',
    'geo.angle.types.step.borders':
      'Ils cunfins èn 90° (angel dretg), 180° (angel stendì) e 360° (angel cumplet).',
    'geo.angle.types.step.verdict':
      '{kind, select, acute {L’angel mesira {size}. Quai è main che 90°: in angel acut.} right {L’angel mesira exact 90°: in angel dretg.} obtuse {L’angel mesira {size}. Quai è tranter 90° e 180°: in angel obtus.} straight {L’angel mesira exact 180°: in angel stendì. Sias chommas furman ina lingia dretga.} reflex {L’angel mesira {size}. Quai è tranter 180° e 360°: in angel surobtus.} other {L’angel mesira 360°: ina rotaziun entira, in angel cumplet.}}',
    'geo.angle.types.step.arms':
      'La lunghezza da las chommas na fa nagina rolla. I dumbra mo, quant avert che l’angel è.',
    'geo.angle.types.step.sizes': 'α mesira {a}, β mesira {b}.',
    'geo.angle.types.step.larger': '{x} è pli avert, pia pli grond.',
    'geo.angle.types.step.corner':
      'Angel {x}: {kind, select, acute {pli pitschen ch’in angel dretg, pia acut.} other {pli grond ch’in angel dretg, pia obtus.}}',
    'geo.angle.types.step.count':
      'Il quadrangel ha {n, plural, one {# angel obtus} other {# angels obtus}}.',
    'geo.angle.types.step.acute': 'Mo l’angel {x} è acut.',
    'geo.angle.types.hint.corner': 'Il cantun d’in fegl è in angel dretg. Cumpareglia cun quel.',
    'geo.angle.types.hint.three':
      'È l’angel pli pitschen ch’in angel dretg, exact tuttina grond u pli grond?',
    'geo.angle.types.hint.borders': 'Cumpareglia cun 90°, 180° e 360°.',
    'geo.angle.types.hint.where': 'È {size} sut 90°, tranter 90° e 180° u tranter 180° e 360°?',
    'geo.angle.types.hint.arms': 'La lunghezza da las chommas na fa nagina rolla.',
    'geo.angle.types.hint.extend':
      'Imaginescha che ti prolungheschas las chommas curtas. Tge angel è pli avert?',
    'geo.angle.types.hint.each':
      'Controllescha mintga piz: in angel obtus è pli avert ch’in angel dretg, in angel acut main.',
    'geo.angle.types.feedback.upright':
      'L’angel è mo volvì. Metta il Geodreieck vi da quel: el mesira exact 90°.',
    'geo.angle.types.feedback.reflex':
      '{size} è dapli che 180°, pia dapli ch’ina lingia dretga. Angels obtus èn tranter 90° e 180°.',
    'geo.angle.types.feedback.arms':
      'Las chommas èn mo dissegnadas different lungas. Per la grondezza dumbra, quant avert che l’angel è.',
    'geo.angle.types.lesson.turn':
      'In angel mussa, quant lunsch ch’ins sa volva. El ha in piz e duas chommas. Ina rotaziun entira èn 360°, in quart da rotaziun 90°: in angel dretg. La lunghezza da las chommas na fa nagina rolla.',
    'geo.angle.types.lesson.kinds':
      'Angels numna ins cun bustabs grecs: α (alfa), β (beta), γ (gamma). α è pli pitschen ch’in angel dretg: acut. β è in angel dretg. γ è pli grond ch’in angel dretg, ma pli pitschen ch’ina lingia dretga: obtus.',
    'geo.angle.types.lesson.more':
      'Sche las chommas furman ina lingia dretga, è l’angel stendì: 180°. Tranter 180° e 360° sa numna el surobtus. Ina rotaziun entira è in angel cumplet: 360°.',

    'geo.angle.measure.time': '{h}.{mm}',
    'geo.angle.measure.time.spoken': '{h} e {mm}',
    'geo.angle.measure.prompt.grid': 'Quant grond è l’angel?',
    'geo.angle.measure.prompt.hands': 'Quant grond è l’angel tranter ils dus mussaders?',
    'geo.angle.measure.details.smaller':
      'I sa tracta dal pli pitschen dals dus angels tranter ils mussaders.',
    'geo.angle.measure.prompt.turn':
      'Il mussader da minutas va da las {from} fin las {to}. Per quants grads sa volva el?',
    'geo.angle.measure.prompt.estimate': 'Quant grond è l’angel circa?',
    'geo.angle.measure.prompt.split':
      '{total, plural, =90 {L’angel entir è in angel dretg.} other {Las duas chommas exteriuras furman ina lingia dretga.}} Quant grond è l’angel cun il segn da dumonda?',
    'geo.angle.measure.step.grid':
      'In quadrat ha in angel dretg: 90°. La diagonala al parta en duas mesadads: 45°.',
    'geo.angle.measure.step.halves':
      '{k, plural, one {L’angel è in mez angel dretg: {size}.} other {L’angel consista da # mez angels dretgs: # · 45° = {size}.}}',
    'geo.angle.measure.step.halves.spoken':
      '{k, plural, one {L’angel è in mez angel dretg: {size}.} other {L’angel consista da # mez angels dretgs: # giada 45 grads egual {size}.}}',
    'geo.angle.measure.step.hour-gap':
      'Las 12 uras partan il rudi en 12 parts eguals: 360° : 12 = 30°.',
    'geo.angle.measure.step.hour-gap.spoken':
      'Las 12 uras partan il rudi en 12 parts eguals: 360 grads dividì tras 12 egual 30 grads.',
    'geo.angle.measure.step.gaps':
      'Tranter ils mussaders èn {g, plural, one {# interval} other {# intervals}}: {g} · 30° = {size}.',
    'geo.angle.measure.step.gaps.spoken':
      'Tranter ils mussaders èn {g, plural, one {# interval} other {# intervals}}: {g} giada 30 grads egual {size}.',
    'geo.angle.measure.step.minute':
      'En 60 minutas sa volva il mussader da minutas ina giada enturn: 360° : 60 = 6° per minuta.',
    'geo.angle.measure.step.minute.spoken':
      'En 60 minutas sa volva il mussader da minutas ina giada enturn: 360 grads dividì tras 60 egual 6 grads per minuta.',
    'geo.angle.measure.step.minutes': '{k} minutas: {k} · 6° = {size}.',
    'geo.angle.measure.step.minutes.spoken': '{k} minutas: {k} giada 6 grads egual {size}.',
    'geo.angle.measure.step.estimate':
      '{kind, select, acute {L’angel è acut: pli pitschen che 90°.} right {L’angel è in angel dretg.} other {L’angel è obtus: pli grond che 90° e pli pitschen che 180°.}}',
    'geo.angle.measure.step.closest': 'Cumpareglia cun 45°, 90° e 135°. Il meglier va {size}.',
    'geo.angle.measure.step.total':
      '{total, plural, =90 {Ensemen dattan las parts in angel dretg: 90°.} other {Ensemen dattan las parts ina lingia dretga: 180°.}}',
    'geo.angle.measure.step.rest': 'La part tschertgada è il rest: {eq}.',
    'geo.angle.measure.step.minute-hand':
      'Il mussader da minutas stat {m} minutas suenter il 12: {m} · 6° = {size}.',
    'geo.angle.measure.step.minute-hand.spoken':
      'Il mussader da minutas stat {m} minutas suenter il 12: {m} giada 6 grads egual {size}.',
    'geo.angle.measure.step.hour-hand':
      'Il mussader da las uras va mintga minuta in mez grad vinavant. El stat tar {eq}.',
    'geo.angle.measure.step.between': 'Distanza tranter ils dus mussaders: {eq}.',
    'geo.angle.measure.step.other-side':
      'Quai è dapli che 180°. L’angel pli pitschen da l’autra vart: {eq}.',
    'geo.angle.measure.hint.square': 'Mintga quadrat ha quatter angels dretgs.',
    'geo.angle.measure.hint.diagonal':
      'Ina diagonala en il quadrat parta l’angel dretg en duas mesadads: mintgina 45°.',
    'geo.angle.measure.hint.hour-gap': 'D’ina ura a la proxima èn quai 30°.',
    'geo.angle.measure.hint.count-gaps':
      'Dumbra ils intervals tranter ils mussaders e quinta giada 30°.',
    'geo.angle.measure.hint.round': 'Ina rotaziun entira èn 360°. Ella dura 60 minutas.',
    'geo.angle.measure.hint.estimate': 'È l’angel acut u obtus?',
    'geo.angle.measure.hint.half':
      'In mez angel dretg mesira 45°, in angel dretg 90°, in angel dretg e mez 135°.',
    'geo.angle.measure.hint.subtract': 'Quinta {total} minus las parts enconuschentas.',
    'geo.angle.measure.hint.hour-moves':
      'Il mussader da las uras na resta betg sin l’ura entira. En 60 minutas va el 30° vinavant.',
    'geo.angle.measure.hint.half-degree':
      'Quinta per omadus mussaders, quants grads ch’els èn davent dal 12.',
    'geo.angle.measure.feedback.minute-marks':
      'Tranter dus strichs da minutas èn 6°, betg 1°. D’ina ura a la proxima èn quai 30°.',
    'geo.angle.measure.feedback.wrong-scale':
      '{kind, select, acute {L’angel è acut, pia pli pitschen che 90°.} other {L’angel è obtus, pia pli grond che 90°.}} Stima l’emprim: acut u obtus?',
    'geo.angle.measure.feedback.hour-fixed':
      'Il mussader da las uras na stat betg exact sin l’ura. El è gia ì in toc vinavant.',
    'geo.angle.measure.lesson.clock':
      'A las 3 furman ils mussaders in angel dretg: 90°. Las 12 uras partan la rotaziun entira da 360° en 12 parts da 30°. Tranter dus strichs da minutas èn 6°.',
    'geo.angle.measure.lesson.grid':
      'Sin il palpiri quadriglià vesas ti angels dretgs. La diagonala d’in quadrat parta l’angel dretg en duas mesadads: 45°.',
    'geo.angle.measure.lesson.estimate':
      'Stima adina l’emprim: È l’angel acut u obtus? È el datiers da 45°, 90° u 135°? Lura controlleschas ti tes resultat cun la stima.',

    'geo.angle.lines.prompt.asked': 'Quant grond è l’angel cun il segn da dumonda?',
    'geo.angle.lines.prompt.point':
      'Enturn in punct èn quatter angels. Trais èn inditgads. Quant grond è il quart angel?',
    'geo.angle.lines.prompt.parallel':
      'Las lingias dretgas g e h èn parallelas. Quant grond è l’angel cun il segn da dumonda?',
    'geo.angle.lines.step.straight':
      'Ils dus angels èn in sper l’auter vi d’ina lingia dretga. Angels vischins dattan ensemen 180°.',
    'geo.angle.lines.step.result': 'L’angel tschertgà: {eq}.',
    'geo.angle.lines.step.vertical':
      'Ils dus angels èn in visavi l’auter al punct d’intersecziun. Angels opposts èn tuttina gronds.',
    'geo.angle.lines.step.same': 'L’angel tschertgà mesira pia er {size}.',
    'geo.angle.lines.step.full': 'Enturn in punct dattan ils angels ensemen 360°.',
    'geo.angle.lines.step.relation':
      '{rel, select, corresponding {Ils dus angels èn tar g e tar h al medem lieu: angels correspundents (figura F). Vi da parallelas èn angels correspundents tuttina gronds.} alternate {Ils dus angels èn tranter las parallelas sin differentas varts da la sbiega: angels alternants (figura Z). Vi da parallelas èn angels alternants tuttina gronds.} other {Ils dus angels èn tranter las parallelas sin la medema vart da la sbiega (figura C). Els dattan ensemen 180°.}}',
    'geo.angle.lines.step.copy':
      'Stuscha l’angel tar g lung la sbiega fin tar h. L’angel correspundent tar h mesira er {size}.',
    'geo.angle.lines.step.then-vertical':
      'L’angel tschertgà è ses angel oppost. El mesira pia er {size}.',
    'geo.angle.lines.step.then-adjacent': 'L’angel tschertgà è ses angel vischin: {eq}.',
    'geo.angle.lines.hint.straight': 'Dus angels vi d’ina lingia dretga dattan ensemen 180°.',
    'geo.angle.lines.hint.subtract': 'Quinta 180° minus {a}.',
    'geo.angle.lines.hint.cross':
      'Duas lingias dretgas s’intersecan. Tge angels èn in sper l’auter, tge angels in visavi l’auter?',
    'geo.angle.lines.hint.vertical': 'Angels visavi èn tuttina gronds.',
    'geo.angle.lines.hint.full': 'Ina rotaziun entira enturn il punct èn 360°.',
    'geo.angle.lines.hint.add-three':
      'Suma ils trais angels enconuschents. Quinta lura 360° minus questa summa.',
    'geo.angle.lines.hint.slide':
      'Stuscha en il chau la lingia dretga g lung la sbiega sin h. Mintga angel arriva sin ses angel correspundent.',
    'geo.angle.lines.hint.shape':
      '{rel, select, corresponding {Tschertga la figura F.} alternate {Tschertga la figura Z.} other {Tschertga la figura C: quests angels dattan ensemen 180°.}}',
    'geo.angle.lines.hint.copy-first':
      'Transferescha l’emprim l’angel dà al medem lieu tar h. Lura gida in angel vischin u in angel oppost.',
    'geo.angle.lines.feedback.equal':
      'Quests dus angels n’èn betg tuttina gronds. Ensemen dattan els 180°: quinta 180° minus {a}.',
    'geo.angle.lines.feedback.complement': 'Ina lingia dretga è in angel stendì: 180°, betg 90°.',
    'geo.angle.lines.feedback.point': 'Enturn in punct è ina rotaziun entira: 360°, betg 180°.',
    'geo.angle.lines.feedback.alternate':
      '{equal, select, yes {Quests dus angels èn tuttina gronds. Els na dattan betg ensemen 180°.} other {Quests dus angels n’èn betg tuttina gronds. Els dattan ensemen 180°.}}',
    'geo.angle.lines.lesson.straight':
      'Dus angels in sper l’auter vi d’ina lingia dretga sa numnan angels vischins. Ensemen dattan els 180°: 65° + 115° = 180°. Enturn in punct dattan ils angels 360°.',
    'geo.angle.lines.lesson.cross':
      'Sche duas lingias dretgas s’intersecan, resultan quatter angels. Angels visavi sa numnan angels opposts ed èn tuttina gronds. Angels in sper l’auter dattan 180°.',
    'geo.angle.lines.lesson.parallel':
      'Ina lingia dretga intersecta duas parallelas g e h. Ils angels al medem lieu sa numnan angels correspundents (figura F), ils angels en crusch tranter las parallelas angels alternants (figura Z). Omadus pèrs èn tuttina gronds.',

    'geo.angle.triangle.prompt.asked': 'Quant grond è l’angel cun il segn da dumonda?',
    'geo.angle.triangle.prompt.isosceles':
      'Il triangel è isoscel: las varts AC e BC èn tuttina lungas. Quant grond è l’angel cun il segn da dumonda?',
    'geo.angle.triangle.prompt.equilateral':
      'Il triangel è equilateral: tut las trais varts èn tuttina lungas. Quant grond è mintga angel?',
    'geo.angle.triangle.prompt.exterior':
      'La vart AB è prolungada sur B ora. Quant grond è l’angel cun il segn da dumonda?',
    'geo.angle.triangle.prompt.exists': 'Datti in triangel cun ils angels {a} e {b}?',
    'geo.angle.triangle.yes': 'Gea',
    'geo.angle.triangle.no': 'Na',
    'geo.angle.triangle.step.sum': 'En il triangel dattan ils trais angels ensemen 180°.',
    'geo.angle.triangle.step.result': 'L’angel tschertgà: {eq}.',
    'geo.angle.triangle.step.base-equal':
      'En il triangel isoscel èn ils dus angels da basa tar A e B tuttina gronds.',
    'geo.angle.triangle.step.both-base': 'Per ils dus angels da basa ensemen restan {eq}.',
    'geo.angle.triangle.step.half': 'Mintga angel da basa è la mesadad: {total} : 2 = {size}.',
    'geo.angle.triangle.step.half.spoken':
      'Mintga angel da basa è la mesadad: {total} dividì tras 2 egual {size}.',
    'geo.angle.triangle.step.equilateral':
      'Tut ils trais angels èn tuttina gronds: 180° : 3 = 60°.',
    'geo.angle.triangle.step.equilateral.spoken':
      'Tut ils trais angels èn tuttina gronds: 180 grads dividì tras 3 egual 60 grads.',
    'geo.angle.triangle.step.neighbour':
      'L’angel tar B è l’angel vischin da l’angel exteriur: {eq}.',
    'geo.angle.triangle.step.two': 'Ils dus angels ensemen: {eq}.',
    'geo.angle.triangle.step.exists-yes':
      'Quai è main che 180°. Per il terz angel restan {eq}. Gea, quest triangel datti.',
    'geo.angle.triangle.step.exists-no':
      '{sum} è gia dapli che 180°. Per il terz angel na resta nagut. Na, in tal triangel na datti betg.',
    'geo.angle.triangle.hint.subtract': 'Quinta 180° minus ils dus angels enconuschents.',
    'geo.angle.triangle.hint.neighbour':
      'L’angel tar B e l’angel exteriur èn vi d’ina lingia dretga. Ensemen èn els 180°.',
    'geo.angle.triangle.hint.equal-sides':
      'Sche duas varts èn tuttina lungas, èn er ils angels vi da la terza vart tuttina gronds.',
    'geo.angle.triangle.hint.room': 'Suma ils dus angels. Resta anc insatge fin 180°?',
    'geo.angle.triangle.feedback.sum-360':
      'En il triangel dattan ils angels 180°, betg 360°. Sche ti stgarpas ils trais cantuns, furman els ensemen ina lingia dretga.',
    'geo.angle.triangle.feedback.apex-base':
      'Ils dus angels eguals èn vi da la vart AB, tar A e tar B. L’angel tar C è l’angel al piz.',
    'geo.angle.triangle.lesson.tear':
      'Taglia ora in triangel da palpiri e colurescha ses trais angels α, β e γ. Stgarpa lura ils trais cantuns.',
    'geo.angle.triangle.lesson.line':
      'Metta ils trais cantuns cun ils pizs in sper l’auter. Ensemen furman els ina lingia dretga. Perquai vala en mintga triangel: α + β + γ = 180°.',
    'geo.angle.triangle.lesson.parallel':
      'Dissegna tras C la parallela ad AB. Tar C chattas ti danovamain α e β: sco angels alternants. Ensemen cun γ furman els ina lingia dretga. Pia è α + β + γ = 180°.',
    'geo.angle.triangle.lesson.isosceles':
      'En il triangel isoscel èn ils dus angels vi da la basa tuttina gronds. Sche ti enconuschas l’angel al piz, quintas ti 180° minus quest angel e divideschas tras 2.',

    'geo.angle.polygon.name':
      '{n, plural, =3 {triangel} =4 {quadrangel} =5 {tschintgangel} =6 {sisangel} =7 {settangel} =8 {ottangel} =9 {novangel} =10 {dieschangel} =12 {dudeschangel} other {poligon cun # pizs}}',
    'geo.angle.polygon.prompt.missing': 'Quant grond è l’angel cun il segn da dumonda?',
    'geo.angle.polygon.prompt.sum': 'Quant gronda è la summa dals angels en in {shape}?',
    'geo.angle.polygon.prompt.regular':
      'Il {shape} è regular: tut las varts e tut ils angels èn tuttina gronds. Quant grond è in angel?',
    'geo.angle.polygon.prompt.corners':
      'In poligon ha la summa dals angels {sum}. Quants pizs ha el?',
    'geo.angle.polygon.unit.corners': 'pizs',
    'geo.angle.polygon.step.triangles':
      'Las diagonalas d’in piz ora partan il {shape} en {k} triangels: ({n} − 2) · 180° = {sum}.',
    'geo.angle.polygon.step.triangles.spoken':
      'Las diagonalas d’in piz ora partan il {shape} en {k} triangels: {n} minus 2 giada 180 grads egual {sum}.',
    'geo.angle.polygon.step.result': 'L’angel tschertgà: {eq}.',
    'geo.angle.polygon.step.diagonals':
      'Mintga triangel ha la summa dals angels 180°. Ensemen furman ils angels dals triangels ils angels dal poligon.',
    'geo.angle.polygon.step.share': 'Tut ils {n} angels èn tuttina gronds: {sum} : {n} = {size}.',
    'geo.angle.polygon.step.share.spoken':
      'Tut ils {n} angels èn tuttina gronds: {sum} dividì tras {n} egual {size}.',
    'geo.angle.polygon.step.count-triangles':
      'Mintga triangel porta 180°: {sum} : 180° = {k}. Quai èn {k} triangels.',
    'geo.angle.polygon.step.count-triangles.spoken':
      'Mintga triangel porta 180 grads: {sum} dividì tras 180 grads egual {k}. Quai èn {k} triangels.',
    'geo.angle.polygon.step.plus-two':
      'In poligon ha 2 pizs dapli che triangels: {k} + 2 = {n} pizs.',
    'geo.angle.polygon.step.plus-two.spoken':
      'In poligon ha 2 pizs dapli che triangels: {k} plus 2 egual {n} pizs.',
    'geo.angle.polygon.hint.split': 'Parta la figura d’in piz ora en triangels.',
    'geo.angle.polygon.hint.sum-first': 'Quinta l’emprim la summa dals angels en il {shape}.',
    'geo.angle.polygon.hint.count':
      'Dumbra ils pizs. In poligon sa parta en 2 triangels main ch’el ha pizs.',
    'geo.angle.polygon.hint.equal':
      'En il poligon regular èn tut ils angels tuttina gronds. Parta la summa dals angels tras il dumber da pizs.',
    'geo.angle.polygon.hint.per-triangle':
      'Quants triangels da mintgamai 180° dattan questa summa dals angels?',
    'geo.angle.polygon.hint.two-more': 'In poligon ha 2 pizs dapli che triangels.',
    'geo.angle.polygon.feedback.sum-180':
      '180° è la summa dals angels en il triangel. In poligon cun dapli pizs sa parta en plirs triangels.',
    'geo.angle.polygon.feedback.n-times':
      'D’in piz ora na resultan betg uschè blers triangels sco pizs, mabain 2 main. Dissegna las diagonalas e dumbra.',
    'geo.angle.polygon.feedback.exterior':
      'Quai è l’angel, per il qual ins sa volva tar mintga piz. Ils angels en il poligon èn qua obtus: guarda il maletg.',
    'geo.angle.polygon.lesson.split':
      'Dissegna en in tschintgangel las diagonalas d’in piz ora. El sa parta en 3 triangels. Mintgin ha la summa dals angels 180°. Pia ha il tschintgangel la summa dals angels 3 · 180° = 540°.',
    'geo.angle.polygon.lesson.regular':
      'In poligon cun n pizs sa parta en n − 2 triangels. Sia summa dals angels è (n − 2) · 180°. En il poligon regular èn tut ils angels eguals: parta la summa tras n. En il sisangel regular: 720° : 6 = 120°.',

    'geo.angles.summary.h-kinds': 'Sorts d’angels',
    'geo.angles.summary.kinds':
      'α è acut (sut 90°), β è dretg (90°), γ è obtus (tranter 90° e 180°). In angel stendì mesira 180°, in angel surobtus è tranter 180° e 360°, in angel cumplet mesira 360°.',
    'geo.angles.summary.h-measure': 'Mesirar angels',
    'geo.angles.summary.measure':
      'Ina rotaziun entira èn 360°. Sin l’ura èn tranter duas uras 30°, tranter dus strichs da minutas 6°. Stima adina l’emprim: acut u obtus?',
    'geo.angles.summary.h-lines': 'Angels vi da lingias dretgas',
    'geo.angles.summary.lines':
      'Angels vischins dattan ensemen 180°. Angels opposts èn tuttina gronds. Enturn in punct dattan ils angels 360°.',
    'geo.angles.summary.parallel':
      'Vi da parallelas èn angels correspundents (F) ed angels alternants (Z) tuttina gronds: α. Ils angels da la figura C dattan ensemen 180°: α + β = 180°.',
    'geo.angles.summary.h-triangle': 'Summa dals angels en il triangel',
    'geo.angles.summary.triangle':
      'En mintga triangel dattan ils trais angels ensemen 180°. En il triangel isoscel èn ils angels da basa tuttina gronds, en il triangel equilateral mesiran tut ils angels 60°.',
    'geo.angles.summary.proof':
      'La parallela tras C al mussa: α e β turnan sco angels alternants e furman cun γ ina lingia dretga.',
    'geo.angles.summary.h-polygon': 'Summa dals angels en il poligon',
    'geo.angles.summary.polygon':
      'In poligon cun n pizs sa parta d’in piz ora en n − 2 triangels. Quadrangel: 360°, tschintgangel: 540°, sisangel: 720°. En il poligon regular partas ti la summa tras n.',
    'geo.angles.summary.word.vertex': 'piz, chommas',
    'geo.angles.summary.meaning.vertex':
      'Il punct, nua che l’angel è, e las duas mezlingias che al furman.',
    'geo.angles.summary.word.adjacent': 'angels vischins',
    'geo.angles.summary.meaning.adjacent':
      'Dus angels in sper l’auter vi d’ina lingia dretga. Ensemen 180°.',
    'geo.angles.summary.word.vertical': 'angels opposts',
    'geo.angles.summary.meaning.vertical':
      'Dus angels in visavi l’auter al punct d’intersecziun da duas lingias dretgas. Tuttina gronds.',
    'geo.angles.summary.word.corresponding': 'angels correspundents',
    'geo.angles.summary.meaning.corresponding':
      'Angels al medem lieu vi da duas parallelas (figura F). Tuttina gronds.',
    'geo.angles.summary.word.alternate': 'angels alternants',
    'geo.angles.summary.meaning.alternate':
      'Angels en crusch tranter duas parallelas (figura Z). Tuttina gronds.',
    'geo.angles.summary.word.regular': 'poligon regular',
    'geo.angles.summary.meaning.regular': 'Tut las varts e tut ils angels èn tuttina gronds.',

    'geo.angles.use.clock.who': 'Ina scolara a la staziun',
    'geo.angles.use.clock.said':
      'Ella guarda sin l’ura da la staziun. A las 3 ed a las 9 furman ils mussaders in angel dretg: 3 intervals da 30° èn 90°.',
    'geo.angles.use.frame.who': 'Ina falegnama EFZ',
    'geo.angles.use.frame.said':
      'Ella fa ramas da maletgs. Tar il rectangel s’entaupan duas listas en in angel dretg, mintgina vegn tagliada sin 45°. Tar ina stgatletta sisangulara mesira mintga cantun 120°.',
    'geo.angles.use.frame.corners': 'Pizs',
    'geo.angles.use.frame.sum': 'Summa dals angels',
    'geo.angles.use.frame.each': 'Angel tar mintga piz (regular)',
    'geo.angles.use.roof.who': 'In lennari EFZ',
    'geo.angles.use.roof.said':
      'El construescha in tetg a duas alas. Omaduas alas èn inclinadas per 35°. L’angel al culm resulta da la summa dals angels en il triangel: 180° − 35° − 35° = 110°.',
    'geo.angles.use.survey.who': 'Ina geomaticra EFZ',
    'geo.angles.use.survey.said':
      'Ella mesira ils angels d’ina parcella cun in tachimeter. En la mesiraziun dumbra ina rotaziun entira 400 gon empè da 360°. Ils quatter angels d’ina parcella quadrangulara dattan ensemen 400 gon, pia 360°.',
  },
}
