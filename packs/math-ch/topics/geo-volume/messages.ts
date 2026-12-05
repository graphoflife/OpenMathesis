/**
 * Messages of geo.volume in de-CH, fr-CH, it-CH, en and rm (vocabulary: theory.md section 9). French
 * uses NNBSP before ? ! ; and NBSP before :. Romansh is AI-written and goes to the native review (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'geo.volume.unit.cm': 'cm',
    'geo.volume.unit.cm.spoken': 'Zentimeter',
    'geo.volume.unit.cm2': 'cm²',
    'geo.volume.unit.cm2.spoken': 'Quadratzentimeter',
    'geo.volume.unit.cm3': 'cm³',
    'geo.volume.unit.cm3.spoken': 'Kubikzentimeter',
    'geo.volume.unit.dm': 'dm',
    'geo.volume.unit.dm2': 'dm²',
    'geo.volume.unit.dm2.spoken': 'Quadratdezimeter',
    'geo.volume.unit.dm3': 'dm³',
    'geo.volume.unit.dm3.spoken': 'Kubikdezimeter',
    'geo.volume.unit.l': 'l',
    'geo.volume.unit.l.spoken': 'Liter',
    'geo.volume.unit.m': 'm',
    'geo.volume.unit.m2': 'm²',
    'geo.volume.unit.m2.spoken': 'Quadratmeter',
    'geo.volume.result.volume': 'Das Volumen ist {v} {u}.',
    'geo.volume.result.height': 'Die Höhe ist {v} {u}.',
    'geo.volume.result.capacity': 'Es passen {v} {u} hinein.',
    'geo.volume.result.surface': 'Die Oberfläche ist {v} {u}.',
    'geo.volume.result.edge': 'Die Kante ist {v} {u} lang.',
    'geo.volume.result.paint': 'Zu streichen sind {v} {u}.',
    'geo.volume.result.length': 'Das Prisma ist {v} {u} lang.',
    'geo.volume.result.mantle': 'Der Mantel ist {v} {u} gross.',

    'geo.cuboid.volume.prompt.cubes':
      'Der Quader ist aus gleichen Würfeln gebaut. Wie viele Würfel sind es?',
    'geo.cuboid.volume.prompt.volume':
      'Ein Quader ist {a} cm lang, {b} cm breit und {c} cm hoch. Berechne sein Volumen.',
    'geo.cuboid.volume.prompt.edge':
      'Ein Quader hat das Volumen {V} cm³. Er ist {a} cm lang und {b} cm breit. Wie hoch ist er?',
    'geo.cuboid.volume.prompt.edge.spoken':
      'Ein Quader hat das Volumen {V} Kubikzentimeter. Er ist {a} Zentimeter lang und {b} Zentimeter breit. Wie hoch ist er?',
    'geo.cuboid.volume.prompt.litres':
      'Ein Aquarium ist {a} dm lang, {b} dm breit und {c} dm hoch. Wie viele Liter Wasser passen hinein?',
    'geo.cuboid.volume.prompt.mixed':
      'Eine Schachtel ist {a} dm lang, {b} cm breit und {c} cm hoch. Berechne ihr Volumen in cm³.',
    'geo.cuboid.volume.prompt.mixed.spoken':
      'Eine Schachtel ist {a} Dezimeter lang, {b} Zentimeter breit und {c} Zentimeter hoch. Berechne ihr Volumen in Kubikzentimetern.',
    'geo.cuboid.volume.prompt.cm-litres':
      'Ein Aquarium ist {a} cm lang, {b} cm breit und {c} cm hoch. Wie viele Liter Wasser passen hinein?',
    'geo.cuboid.volume.step.floor': 'Auf dem Boden liegen {b} Reihen mit je {a} Würfeln: {eq}.',
    'geo.cuboid.volume.step.layers': 'Es sind {c} Schichten: {eq}.',
    'geo.cuboid.volume.step.count': 'Es sind {v} Würfel.',
    'geo.cuboid.volume.step.base': 'Die Grundfläche: {eq} {u}.',
    'geo.cuboid.volume.step.divide': 'Volumen durch Grundfläche gibt die Höhe: {eq} {u}.',
    'geo.cuboid.volume.step.volume': 'Das Volumen: {eq} {u}.',
    'geo.cuboid.volume.step.volume-layers': 'Es sind {c} Schichten. Das Volumen: {eq} {u}.',
    'geo.cuboid.volume.step.dm3-litre': '1 dm³ ist 1 Liter. Also sind {v} dm³ gleich {v} Liter.',
    'geo.cuboid.volume.step.dm3-litre.spoken':
      'Ein Kubikdezimeter ist ein Liter. Also sind {v} Kubikdezimeter gleich {v} Liter.',
    'geo.cuboid.volume.step.convert': 'Zuerst alle Kanten in cm: {a} dm = {cm} cm.',
    'geo.cuboid.volume.step.cm3-litre': '1 Liter sind 1000 cm³: {eq}.',
    'geo.cuboid.volume.step.cm3-litre.spoken': 'Ein Liter sind 1000 Kubikzentimeter: {eq}.',
    'geo.cuboid.volume.hint.layers':
      'Wie viele Würfel liegen auf dem Boden? Wie viele Schichten gibt es?',
    'geo.cuboid.volume.hint.floor': 'Eine Schicht hat {b} Reihen mit je {a} Würfeln.',
    'geo.cuboid.volume.hint.multiply': 'Multipliziere alle drei Kanten: {a} · {b} · {c}.',
    'geo.cuboid.volume.hint.edge':
      'Volumen = Grundfläche · Höhe. Die Grundfläche kannst du ausrechnen.',
    'geo.cuboid.volume.hint.divide': 'Rechne {V} : {G}.',
    'geo.cuboid.volume.hint.litre': 'Ein Würfel mit 1 dm Kante fasst genau 1 Liter.',
    'geo.cuboid.volume.hint.same-unit': 'Schreibe zuerst alle Kanten in derselben Einheit.',
    'geo.cuboid.volume.hint.convert': '{a} dm sind {cm} cm.',
    'geo.cuboid.volume.hint.litre-cm3': '1 Liter sind 1 dm³, also 1000 cm³.',
    'geo.cuboid.volume.hint.litre-cm3.spoken':
      'Ein Liter ist ein Kubikdezimeter, also 1000 Kubikzentimeter.',
    'geo.cuboid.volume.feedback.added':
      'Du hast die Kanten addiert. Das Volumen zählt Würfel: Multipliziere die drei Kanten.',
    'geo.cuboid.volume.feedback.base-only':
      'Das ist erst eine Schicht. Es liegen {c} Schichten übereinander.',
    'geo.cuboid.volume.feedback.mixed-units':
      'Die Kanten haben verschiedene Einheiten. Schreibe zuerst {a} dm als {cm} cm.',
    'geo.cuboid.volume.feedback.factor-ten':
      'Bei Volumen ist der Schritt 1000, nicht 10 oder 100: 1 dm³ = 10 · 10 · 10 cm³ = 1000 cm³ = 1 Liter.',
    'geo.cuboid.volume.feedback.factor-ten.spoken':
      'Bei Volumen ist der Schritt 1000, nicht 10 oder 100: Ein Kubikdezimeter ist 10 mal 10 mal 10 Kubikzentimeter, also 1000 Kubikzentimeter, also ein Liter.',
    'geo.cuboid.volume.lesson.layers':
      'Das Volumen sagt, wie viele Würfel in einen Körper passen. Fülle zuerst den Boden: 3 Reihen mit je 4 Würfeln sind 12. Es gibt 2 solche Schichten, also 24 Würfel.',
    'geo.cuboid.volume.lesson.formula':
      'Für einen Quader mit den Kanten a, b und c: Auf den Boden passen a · b Würfel, und es gibt c Schichten. Also V = a · b · c. Alle Kanten müssen dieselbe Einheit haben.',
    'geo.cuboid.volume.lesson.litre':
      'Ein Würfel mit 1 dm = 10 cm Kante hat das Volumen 1 dm³. In ihn passen 10 · 10 · 10 = 1000 kleine Würfel von 1 cm³. Und er fasst genau 1 Liter.',
    'geo.cuboid.volume.lesson.litre-box':
      'Darum: Rechnest du mit Kanten in dm, ist das Volumen in dm³ gleich die Zahl der Liter.',

    'geo.cuboid.surface.prompt.net':
      'Das ist das Netz eines Quaders mit den Kanten {a} cm, {b} cm und {c} cm. Wie gross ist seine Oberfläche?',
    'geo.cuboid.surface.prompt.drawing':
      'Ein Quader ist {a} cm lang, {b} cm breit und {c} cm hoch. Berechne seine Oberfläche.',
    'geo.cuboid.surface.prompt.cube': 'Ein Würfel hat die Kante {a} cm. Berechne seine Oberfläche.',
    'geo.cuboid.surface.prompt.cube-edge':
      'Ein Würfel hat die Oberfläche {S} cm². Wie lang ist seine Kante?',
    'geo.cuboid.surface.prompt.cube-edge.spoken':
      'Ein Würfel hat die Oberfläche {S} Quadratzentimeter. Wie lang ist seine Kante?',
    'geo.cuboid.surface.prompt.open':
      'Eine Schachtel ohne Deckel ist {a} cm lang, {b} cm breit und {c} cm hoch. Wie viel Karton braucht man dafür?',
    'geo.cuboid.surface.prompt.room':
      'Ein Zimmer ist {a} m lang, {b} m breit und {c} m hoch. Die vier Wände und die Decke werden gestrichen, das Fenster ({win} m²) nicht. Wie viel Fläche ist zu streichen?',
    'geo.cuboid.surface.prompt.room.spoken':
      'Ein Zimmer ist {a} Meter lang, {b} Meter breit und {c} Meter hoch. Die vier Wände und die Decke werden gestrichen, das Fenster mit {win} Quadratmetern nicht. Wie viel Fläche ist zu streichen?',
    'geo.cuboid.surface.step.faces':
      'Es gibt drei verschiedene Rechtecke: {ab}, {ac} und {bc} (in {u}).',
    'geo.cuboid.surface.step.double': 'Jedes Rechteck kommt zweimal vor: {eq} {u}.',
    'geo.cuboid.surface.step.square': 'Eine Fläche ist ein Quadrat: {eq} {u}.',
    'geo.cuboid.surface.step.six': 'Ein Würfel hat 6 gleiche Flächen: {eq} {u}.',
    'geo.cuboid.surface.step.one-face': 'Eine der 6 Flächen: {eq} {u}.',
    'geo.cuboid.surface.step.root':
      'Welche Zahl mal sich selbst gibt das? {eq}, also ist die Kante {a} cm.',
    'geo.cuboid.surface.step.bottom': 'Der Boden (einmal, es gibt keinen Deckel): {eq} {u}.',
    'geo.cuboid.surface.step.front-back': 'Vorne und hinten: {eq} {u}.',
    'geo.cuboid.surface.step.sides': 'Links und rechts: {eq} {u}.',
    'geo.cuboid.surface.step.sum': 'Zusammen: {eq} {u}.',
    'geo.cuboid.surface.step.walls': 'Die vier Wände (Umfang mal Höhe): {eq} {u}.',
    'geo.cuboid.surface.step.ceiling': 'Die Decke: {eq} {u}.',
    'geo.cuboid.surface.step.window': 'Wände und Decke, ohne das Fenster: {eq} {u}.',
    'geo.cuboid.surface.hint.wrap':
      'Die Oberfläche ist das Papier zum Einpacken: alle 6 Flächen zusammen.',
    'geo.cuboid.surface.hint.three':
      'Es gibt drei verschiedene Rechtecke: Boden, Vorderseite und Seite.',
    'geo.cuboid.surface.hint.cube': 'Ein Würfel hat 6 gleiche quadratische Flächen.',
    'geo.cuboid.surface.hint.cube-face': 'Eine Fläche ist {a} · {a}.',
    'geo.cuboid.surface.hint.cube-edge': 'Rechne zuerst {S} : 6. Das ist eine Fläche.',
    'geo.cuboid.surface.hint.open': 'Ohne Deckel hat die Schachtel nur 5 Flächen.',
    'geo.cuboid.surface.hint.room': 'Gestrichen werden 4 Wände und die Decke, nicht der Boden.',
    'geo.cuboid.surface.hint.room-walls':
      'Alle vier Wände zusammen sind ein langes Rechteck: Umfang des Bodens mal Höhe.',
    'geo.cuboid.surface.feedback.no-double':
      'Du hast jede Art von Fläche nur einmal gezählt. Ein Quader hat 6 Flächen: Jedes Rechteck kommt zweimal vor.',
    'geo.cuboid.surface.feedback.no-double-room':
      'Du hast nur zwei Wände gezählt. Das Zimmer hat vier Wände: Jede kommt zweimal vor.',
    'geo.cuboid.surface.feedback.volume':
      'Das ist das Volumen. Die Oberfläche ist das Papier zum Einpacken: Addiere die Flächen.',
    'geo.cuboid.surface.feedback.lid-counted':
      'Die Schachtel hat keinen Deckel. Zähle den Boden nur einmal.',
    'geo.cuboid.surface.lesson.wrap':
      'Die Oberfläche ist das Papier, mit dem du einen Quader genau einpackst. Falte ihn auf: Du siehst 6 Rechtecke. Vorne und hinten, links und rechts, oben und unten sind gleich gross. Also S = 2 · (a · b + a · c + b · c).',
    'geo.cuboid.surface.lesson.open':
      'Eine Schachtel ohne Deckel hat nur 5 Flächen: Der Boden zählt einmal, die vier Seiten zählen wie beim Quader.',

    'geo.prism.volume.prompt.right':
      'Die Grundfläche eines Prismas ist ein rechtwinkliges Dreieck mit den Katheten {g} cm und {hg} cm. Das Prisma ist {l} cm lang. Berechne sein Volumen.',
    'geo.prism.volume.prompt.slant':
      'Die Grundfläche eines Prismas ist ein Dreieck: Grundseite {g} cm, Höhe {hg} cm, schräge Seite {s} cm. Das Prisma ist {l} cm lang. Berechne sein Volumen.',
    'geo.prism.volume.prompt.base-v':
      'Ein Prisma hat die Grundfläche {G} cm² und ist {l} cm lang. Berechne sein Volumen.',
    'geo.prism.volume.prompt.base-v.spoken':
      'Ein Prisma hat die Grundfläche {G} Quadratzentimeter und ist {l} Zentimeter lang. Berechne sein Volumen.',
    'geo.prism.volume.prompt.base-h':
      'Ein Prisma hat das Volumen {V} cm³ und die Grundfläche {G} cm². Wie lang ist es?',
    'geo.prism.volume.prompt.base-h.spoken':
      'Ein Prisma hat das Volumen {V} Kubikzentimeter und die Grundfläche {G} Quadratzentimeter. Wie lang ist es?',
    'geo.prism.volume.prompt.lshape':
      'Die Grundfläche eines Prismas hat die Form eines L (Masse im Bild). Das Prisma ist {l} cm lang. Berechne sein Volumen.',
    'geo.prism.volume.step.which-height':
      'Die Höhe {hg} cm steht senkrecht auf der Grundseite. Die schräge Seite {s} cm brauchst du nicht.',
    'geo.prism.volume.step.triangle': 'Die Grundfläche ist ein Dreieck: {eq} {u}.',
    'geo.prism.volume.step.volume': 'Grundfläche mal Länge: {eq} {u}.',
    'geo.prism.volume.step.length': 'Volumen durch Grundfläche: {eq} {u}.',
    'geo.prism.volume.step.lshape': 'Grosses Rechteck {big}, ohne die Ecke {cut}: {eq} {u}.',
    'geo.prism.volume.hint.layers':
      'Bei jedem Prisma gilt: Volumen = Grundfläche · Höhe (hier: Länge).',
    'geo.prism.volume.hint.half': 'Das Dreieck ist ein halbes Rechteck.',
    'geo.prism.volume.hint.height':
      'Für die Fläche des Dreiecks brauchst du die Höhe {hg} cm, die senkrecht steht.',
    'geo.prism.volume.hint.multiply': 'Rechne {G} · {l}.',
    'geo.prism.volume.hint.divide': 'Rechne {V} : {G}.',
    'geo.prism.volume.hint.lshape':
      'Ergänze das L zu einem grossen Rechteck und ziehe die fehlende Ecke ab.',
    'geo.prism.volume.feedback.no-half':
      'Das ist das Volumen des ganzen Quaders. Das Dreieck ist nur die Hälfte des Rechtecks: Teile durch 2.',
    'geo.prism.volume.feedback.slant-side':
      'Du hast die schräge Seite {s} cm genommen. Die Höhe des Dreiecks steht senkrecht: Sie ist {hg} cm.',
    'geo.prism.volume.lesson.layers':
      'Ein Prisma hat zwei gleiche Grundflächen, die genau übereinander liegen. Wie beim Quader legst du Schicht auf Schicht: Volumen = Grundfläche · Höhe. Ein Prisma mit einem rechtwinkligen Dreieck ist ein halber Quader.',
    'geo.prism.volume.lesson.height':
      'Die Höhe eines Dreiecks steht immer senkrecht auf der Grundseite. Eine schräge Seite ist keine Höhe.',

    'geo.cylinder.pi': 'Rechne mit π = {pi}.',
    'geo.cylinder.pi.spoken': 'Rechne mit Pi gleich {pi}.',
    'geo.cylinder.prompt.vol-r':
      'Ein Zylinder hat den Radius {r} cm und die Höhe {h} cm. Berechne sein Volumen. {pi}',
    'geo.cylinder.prompt.vol-d':
      'Ein Zylinder hat den Durchmesser {d} cm und die Höhe {h} cm. Berechne sein Volumen. {pi}',
    'geo.cylinder.prompt.mantle':
      'Eine Dose hat den Radius {r} cm und die Höhe {h} cm. Wie gross ist ihr Mantel (die Etikette rundherum)? {pi}',
    'geo.cylinder.prompt.surface':
      'Eine geschlossene Dose hat den Radius {r} cm und die Höhe {h} cm. Berechne ihre Oberfläche. {pi}',
    'geo.cylinder.prompt.litres':
      'Ein Topf hat innen den Radius {r} cm und die Höhe {h} cm. Wie viele Liter fasst er? {pi}',
    'geo.cylinder.prompt.height':
      'Ein Zylinder hat den Radius {r} cm und das Volumen {V} cm³. Wie hoch ist er? {pi}',
    'geo.cylinder.prompt.height.spoken':
      'Ein Zylinder hat den Radius {r} Zentimeter und das Volumen {V} Kubikzentimeter. Wie hoch ist er? {pi}',
    'geo.cylinder.step.base': 'Die Grundfläche ist ein Kreis: {eq} {u}.',
    'geo.cylinder.step.volume': 'Grundfläche mal Höhe: {eq} {u}.',
    'geo.cylinder.step.radius': 'Der Radius ist der halbe Durchmesser: {eq} {u}.',
    'geo.cylinder.step.unroll':
      'Rolle den Mantel ab: Er ist ein Rechteck. Seine Höhe ist die Höhe der Dose.',
    'geo.cylinder.step.circumference': 'Seine Breite ist der Umfang des Kreises: {eq} {u}.',
    'geo.cylinder.step.mantle': 'Breite mal Höhe: {eq} {u}.',
    'geo.cylinder.step.two-bases': 'Boden und Deckel, zwei Kreise: {eq} {u}.',
    'geo.cylinder.step.mantle-short': 'Der Mantel, Umfang mal Höhe: {eq} {u}.',
    'geo.cylinder.step.sum': 'Zusammen: {eq} {u}.',
    'geo.cylinder.step.litres': '1 Liter sind 1000 cm³: {eq}.',
    'geo.cylinder.step.litres.spoken': 'Ein Liter sind 1000 Kubikzentimeter: {eq}.',
    'geo.cylinder.step.height': 'Volumen durch Grundfläche: {eq} {u}.',
    'geo.cylinder.hint.layers': 'Auch beim Zylinder gilt: Volumen = Grundfläche · Höhe.',
    'geo.cylinder.hint.base': 'Die Grundfläche ist ein Kreis: π · {r} · {r}.',
    'geo.cylinder.hint.radius': 'In der Formel steht der Radius, nicht der Durchmesser.',
    'geo.cylinder.hint.half': 'Der Durchmesser ist {d} cm, also ist der Radius {r} cm.',
    'geo.cylinder.hint.unroll': 'Rolle den Mantel ab: Er ist ein Rechteck.',
    'geo.cylinder.hint.circumference': 'Die Breite des Mantels ist der Umfang: 2 · π · r.',
    'geo.cylinder.hint.parts': 'Die Oberfläche besteht aus zwei Kreisen und dem Mantel.',
    'geo.cylinder.hint.litre': 'Rechne das Volumen in cm³ aus. 1000 cm³ sind 1 Liter.',
    'geo.cylinder.hint.litre.spoken':
      'Rechne das Volumen in Kubikzentimetern aus. 1000 Kubikzentimeter sind ein Liter.',
    'geo.cylinder.hint.divide':
      'Rechne zuerst die Grundfläche aus und teile dann das Volumen durch sie.',
    'geo.cylinder.feedback.r-doubled': 'r² heisst r · r, nicht 2 · r. Rechne {r} · {r}.',
    'geo.cylinder.feedback.diameter-as-radius':
      'Du hast mit dem Durchmesser {d} cm gerechnet. In die Formel gehört der Radius: {r} cm.',
    'geo.cylinder.feedback.mantle-radius':
      'Die Breite des Mantels ist der ganze Umfang: 2 · π · r, nicht π · r.',
    'geo.cylinder.feedback.one-base':
      'Eine geschlossene Dose hat einen Boden und einen Deckel: zwei Kreise.',
    'geo.cylinder.feedback.factor-ten': 'Bei Volumen ist der Schritt 1000: 1000 cm³ sind 1 Liter.',
    'geo.cylinder.feedback.factor-ten.spoken':
      'Bei Volumen ist der Schritt 1000: 1000 Kubikzentimeter sind ein Liter.',
    'geo.cylinder.lesson.volume':
      'Ein Zylinder ist ein Prisma mit einem Kreis als Grundfläche. Darum gilt auch hier: Volumen = Grundfläche · Höhe, also V = π · r² · h. Wir rechnen mit π = 3.14.',
    'geo.cylinder.lesson.unroll':
      'Schneide die Etikette einer Dose auf und lege sie flach: ein Rechteck. Seine Höhe ist die Höhe der Dose, seine Breite einmal rund um den Kreis, der Umfang 2 · π · r.',

    'geo.volume.summary.h-cuboid': 'Volumen des Quaders',
    'geo.volume.summary.cuboid':
      'Auf den Boden passen a · b Würfel, und es gibt c Schichten. Alle Kanten in derselben Einheit.',
    'geo.volume.summary.layers': '3 Reihen mit je 4 Würfeln, 2 Schichten: 24 Würfel.',
    'geo.volume.summary.units':
      'Ein Würfel mit 1 dm Kante fasst 1 Liter. Bei Volumen ist der Schritt 1000.',
    'geo.volume.summary.h-surface': 'Oberfläche des Quaders',
    'geo.volume.summary.surface':
      'Drei verschiedene Rechtecke, jedes zweimal. Eine Schachtel ohne Deckel hat nur 5 Flächen.',
    'geo.volume.summary.net': 'Das Netz zeigt die 6 Flächen.',
    'geo.volume.summary.h-prism': 'Volumen des Prismas',
    'geo.volume.summary.prism':
      'G ist die Grundfläche, h die Höhe des Prismas. Bei einem Dreieck als Grundfläche: Grundseite mal Höhe durch 2.',
    'geo.volume.summary.h-cylinder': 'Zylinder',
    'geo.volume.summary.cylinder':
      'Der Zylinder ist ein Prisma mit einem Kreis als Grundfläche. Der Mantel ist abgerollt ein Rechteck. Wir rechnen mit π = {pi}.',
    'geo.volume.word.volume': 'Volumen',
    'geo.volume.word.volume.meaning':
      'Wie viel Platz ein Körper einnimmt, gemessen in Würfeln (cm³, dm³, l).',
    'geo.volume.word.surface': 'Oberfläche',
    'geo.volume.word.surface.meaning': 'Alle Flächen eines Körpers zusammen, in cm² oder m².',
    'geo.volume.word.cuboid': 'Quader',
    'geo.volume.word.cuboid.meaning': 'Ein Körper aus 6 Rechtecken, wie eine Schachtel.',
    'geo.volume.word.prism': 'Prisma',
    'geo.volume.word.prism.meaning':
      'Ein Körper mit zwei gleichen Grundflächen, die genau übereinander liegen.',
    'geo.volume.word.base': 'Grundfläche',
    'geo.volume.word.base.meaning': 'Die Fläche, auf der ein Körper steht.',
    'geo.volume.word.mantle': 'Mantel',
    'geo.volume.word.mantle.meaning':
      'Die Seitenfläche eines Zylinders, wie die Etikette einer Dose.',
    'geo.volume.word.litre': 'Liter',
    'geo.volume.word.litre.meaning': '1 Liter = 1 dm³ = 1000 cm³.',

    'geo.volume.use.everyday': 'Im Alltag',
    'geo.volume.use.aquarium':
      'Eine Familie kauft ein Aquarium: 60 cm lang, 30 cm breit, 35 cm hoch. Das sind 6 dm · 3 dm · 3.5 dm = 63 dm³, also 63 Liter Wasser, wenn es bis oben voll ist.',
    'geo.volume.use.aquarium.slider': 'Wasserhöhe (cm)',
    'geo.volume.use.aquarium.water': 'Wasser',
    'geo.volume.use.present':
      'Ein Geschenk in einer Schachtel von 30 cm × 20 cm × 10 cm braucht ohne Überlappung 2 · (600 + 300 + 200) = 2200 cm² Papier. Mit etwas Rand zum Kleben nimmst du ein wenig mehr.',
    'geo.volume.use.foundation.who': 'Maurerin EFZ',
    'geo.volume.use.foundation':
      'Für ein Streifenfundament bestellt sie Beton: 8 m lang, 0.4 m breit, 0.6 m tief. Das sind 8 · 0.4 · 0.6 = 1.92 m³.',
    'geo.volume.use.foundation.slider': 'Länge (m)',
    'geo.volume.use.foundation.concrete': 'Beton',
    'geo.volume.use.painter.who': 'Malerin EFZ',
    'geo.volume.use.painter':
      'Bevor sie Farbe kauft, berechnet sie die Wandfläche eines Zimmers von 5 m × 4 m und 2.5 m Höhe: 2 · (5 + 4) · 2.5 = 45 m². Fenster und Türen zieht sie ab.',
    'geo.volume.use.can.who': 'Lebensmitteltechnologin EFZ',
    'geo.volume.use.can':
      'Eine Dose soll etwa einen halben Liter fassen. Mit r = 4 cm und h = 10 cm sind es 3.14 · 4 · 4 · 10 = 502.4 cm³, also etwa 0.5 Liter.',
    'geo.volume.use.can.slider': 'Höhe (cm)',
    'geo.volume.use.can.content': 'Inhalt',
  },
  'fr-CH': {
    'geo.volume.unit.cm': 'cm',
    'geo.volume.unit.cm.spoken': 'centimètres',
    'geo.volume.unit.cm2': 'cm²',
    'geo.volume.unit.cm2.spoken': 'centimètres carrés',
    'geo.volume.unit.cm3': 'cm³',
    'geo.volume.unit.cm3.spoken': 'centimètres cubes',
    'geo.volume.unit.dm': 'dm',
    'geo.volume.unit.dm2': 'dm²',
    'geo.volume.unit.dm2.spoken': 'décimètres carrés',
    'geo.volume.unit.dm3': 'dm³',
    'geo.volume.unit.dm3.spoken': 'décimètres cubes',
    'geo.volume.unit.l': 'l',
    'geo.volume.unit.l.spoken': 'litres',
    'geo.volume.unit.m': 'm',
    'geo.volume.unit.m2': 'm²',
    'geo.volume.unit.m2.spoken': 'mètres carrés',
    'geo.volume.result.volume': 'Le volume est de {v} {u}.',
    'geo.volume.result.height': 'La hauteur est de {v} {u}.',
    'geo.volume.result.capacity': 'Il contient {v} {u}.',
    'geo.volume.result.surface': 'L’aire totale est de {v} {u}.',
    'geo.volume.result.edge': 'L’arête mesure {v} {u}.',
    'geo.volume.result.paint': 'Il faut peindre {v} {u}.',
    'geo.volume.result.length': 'Le prisme mesure {v} {u} de long.',
    'geo.volume.result.mantle': 'La surface latérale est de {v} {u}.',

    'geo.cuboid.volume.prompt.cubes':
      'Le pavé droit est fait de cubes égaux. Combien y a-t-il de cubes ?',
    'geo.cuboid.volume.prompt.volume':
      'Un pavé droit mesure {a} cm de long, {b} cm de large et {c} cm de haut. Calcule son volume.',
    'geo.cuboid.volume.prompt.edge':
      'Un pavé droit a un volume de {V} cm³. Il mesure {a} cm de long et {b} cm de large. Quelle est sa hauteur ?',
    'geo.cuboid.volume.prompt.edge.spoken':
      'Un pavé droit a un volume de {V} centimètres cubes. Il mesure {a} centimètres de long et {b} centimètres de large. Quelle est sa hauteur ?',
    'geo.cuboid.volume.prompt.litres':
      'Un aquarium mesure {a} dm de long, {b} dm de large et {c} dm de haut. Combien de litres d’eau contient-il ?',
    'geo.cuboid.volume.prompt.mixed':
      'Une boîte mesure {a} dm de long, {b} cm de large et {c} cm de haut. Calcule son volume en cm³.',
    'geo.cuboid.volume.prompt.mixed.spoken':
      'Une boîte mesure {a} décimètres de long, {b} centimètres de large et {c} centimètres de haut. Calcule son volume en centimètres cubes.',
    'geo.cuboid.volume.prompt.cm-litres':
      'Un aquarium mesure {a} cm de long, {b} cm de large et {c} cm de haut. Combien de litres d’eau contient-il ?',
    'geo.cuboid.volume.step.floor': 'Au fond, il y a {b} rangées de {a} cubes : {eq}.',
    'geo.cuboid.volume.step.layers': 'Il y a {c} couches : {eq}.',
    'geo.cuboid.volume.step.count': 'Il y a {v} cubes.',
    'geo.cuboid.volume.step.base': 'L’aire de la base : {eq} {u}.',
    'geo.cuboid.volume.step.divide':
      'Le volume divisé par l’aire de la base donne la hauteur : {eq} {u}.',
    'geo.cuboid.volume.step.volume': 'Le volume : {eq} {u}.',
    'geo.cuboid.volume.step.volume-layers': 'Il y a {c} couches. Le volume : {eq} {u}.',
    'geo.cuboid.volume.step.dm3-litre': '1 dm³ vaut 1 litre. Donc {v} dm³ valent {v} litres.',
    'geo.cuboid.volume.step.dm3-litre.spoken':
      'Un décimètre cube vaut un litre. Donc {v} décimètres cubes valent {v} litres.',
    'geo.cuboid.volume.step.convert': 'D’abord toutes les arêtes en cm : {a} dm = {cm} cm.',
    'geo.cuboid.volume.step.cm3-litre': '1 litre vaut 1000 cm³ : {eq}.',
    'geo.cuboid.volume.step.cm3-litre.spoken': 'Un litre vaut 1000 centimètres cubes : {eq}.',
    'geo.cuboid.volume.hint.layers':
      'Combien de cubes y a-t-il au fond ? Combien de couches y a-t-il ?',
    'geo.cuboid.volume.hint.floor': 'Une couche a {b} rangées de {a} cubes.',
    'geo.cuboid.volume.hint.multiply': 'Multiplie les trois arêtes : {a} · {b} · {c}.',
    'geo.cuboid.volume.hint.edge':
      'Volume = aire de la base · hauteur. Tu peux calculer l’aire de la base.',
    'geo.cuboid.volume.hint.divide': 'Calcule {V} : {G}.',
    'geo.cuboid.volume.hint.litre': 'Un cube de 1 dm d’arête contient exactement 1 litre.',
    'geo.cuboid.volume.hint.same-unit': 'Écris d’abord toutes les arêtes dans la même unité.',
    'geo.cuboid.volume.hint.convert': '{a} dm, c’est {cm} cm.',
    'geo.cuboid.volume.hint.litre-cm3': '1 litre vaut 1 dm³, donc 1000 cm³.',
    'geo.cuboid.volume.hint.litre-cm3.spoken':
      'Un litre vaut un décimètre cube, donc 1000 centimètres cubes.',
    'geo.cuboid.volume.feedback.added':
      'Tu as additionné les arêtes. Le volume compte des cubes : multiplie les trois arêtes.',
    'geo.cuboid.volume.feedback.base-only':
      'Ce n’est qu’une couche. Il y a {c} couches l’une sur l’autre.',
    'geo.cuboid.volume.feedback.mixed-units':
      'Les arêtes ont des unités différentes. Écris d’abord {a} dm en cm : {cm} cm.',
    'geo.cuboid.volume.feedback.factor-ten':
      'Pour le volume, le pas est 1000, pas 10 ni 100 : 1 dm³ = 10 · 10 · 10 cm³ = 1000 cm³ = 1 litre.',
    'geo.cuboid.volume.feedback.factor-ten.spoken':
      'Pour le volume, le pas est 1000, pas 10 ni 100 : un décimètre cube vaut 10 fois 10 fois 10 centimètres cubes, donc 1000 centimètres cubes, donc un litre.',
    'geo.cuboid.volume.lesson.layers':
      'Le volume dit combien de cubes entrent dans un solide. Remplis d’abord le fond : 3 rangées de 4 cubes font 12. Il y a 2 couches comme celle-ci, donc 24 cubes.',
    'geo.cuboid.volume.lesson.formula':
      'Pour un pavé droit d’arêtes a, b et c : a · b cubes entrent au fond, et il y a c couches. Donc V = a · b · c. Toutes les arêtes doivent avoir la même unité.',
    'geo.cuboid.volume.lesson.litre':
      'Un cube de 1 dm = 10 cm d’arête a un volume de 1 dm³. Il contient 10 · 10 · 10 = 1000 petits cubes de 1 cm³. Et il contient exactement 1 litre.',
    'geo.cuboid.volume.lesson.litre-box':
      'Donc : si tu calcules avec des arêtes en dm, le volume en dm³ est le nombre de litres.',

    'geo.cuboid.surface.prompt.net':
      'Voici le patron d’un pavé droit d’arêtes {a} cm, {b} cm et {c} cm. Quelle est son aire totale ?',
    'geo.cuboid.surface.prompt.drawing':
      'Un pavé droit mesure {a} cm de long, {b} cm de large et {c} cm de haut. Calcule son aire totale.',
    'geo.cuboid.surface.prompt.cube': 'Un cube a une arête de {a} cm. Calcule son aire totale.',
    'geo.cuboid.surface.prompt.cube-edge':
      'Un cube a une aire totale de {S} cm². Quelle est la longueur de son arête ?',
    'geo.cuboid.surface.prompt.cube-edge.spoken':
      'Un cube a une aire totale de {S} centimètres carrés. Quelle est la longueur de son arête ?',
    'geo.cuboid.surface.prompt.open':
      'Une boîte sans couvercle mesure {a} cm de long, {b} cm de large et {c} cm de haut. Combien de carton faut-il ?',
    'geo.cuboid.surface.prompt.room':
      'Une chambre mesure {a} m de long, {b} m de large et {c} m de haut. On peint les quatre murs et le plafond, mais pas la fenêtre ({win} m²). Quelle aire faut-il peindre ?',
    'geo.cuboid.surface.prompt.room.spoken':
      'Une chambre mesure {a} mètres de long, {b} mètres de large et {c} mètres de haut. On peint les quatre murs et le plafond, mais pas la fenêtre de {win} mètres carrés. Quelle aire faut-il peindre ?',
    'geo.cuboid.surface.step.faces':
      'Il y a trois rectangles différents : {ab}, {ac} et {bc} (en {u}).',
    'geo.cuboid.surface.step.double': 'Chaque rectangle apparaît deux fois : {eq} {u}.',
    'geo.cuboid.surface.step.square': 'Une face est un carré : {eq} {u}.',
    'geo.cuboid.surface.step.six': 'Un cube a 6 faces égales : {eq} {u}.',
    'geo.cuboid.surface.step.one-face': 'Une des 6 faces : {eq} {u}.',
    'geo.cuboid.surface.step.root':
      'Quel nombre multiplié par lui-même donne cela ? {eq}, donc l’arête mesure {a} cm.',
    'geo.cuboid.surface.step.bottom': 'Le fond (une fois, il n’y a pas de couvercle) : {eq} {u}.',
    'geo.cuboid.surface.step.front-back': 'Devant et derrière : {eq} {u}.',
    'geo.cuboid.surface.step.sides': 'À gauche et à droite : {eq} {u}.',
    'geo.cuboid.surface.step.sum': 'Ensemble : {eq} {u}.',
    'geo.cuboid.surface.step.walls': 'Les quatre murs (périmètre fois hauteur) : {eq} {u}.',
    'geo.cuboid.surface.step.ceiling': 'Le plafond : {eq} {u}.',
    'geo.cuboid.surface.step.window': 'Murs et plafond, sans la fenêtre : {eq} {u}.',
    'geo.cuboid.surface.hint.wrap':
      'L’aire totale, c’est le papier pour emballer : les 6 faces ensemble.',
    'geo.cuboid.surface.hint.three':
      'Il y a trois rectangles différents : le fond, l’avant et le côté.',
    'geo.cuboid.surface.hint.cube': 'Un cube a 6 faces carrées égales.',
    'geo.cuboid.surface.hint.cube-face': 'Une face mesure {a} · {a}.',
    'geo.cuboid.surface.hint.cube-edge': 'Calcule d’abord {S} : 6. C’est une face.',
    'geo.cuboid.surface.hint.open': 'Sans couvercle, la boîte n’a que 5 faces.',
    'geo.cuboid.surface.hint.room': 'On peint 4 murs et le plafond, pas le sol.',
    'geo.cuboid.surface.hint.room-walls':
      'Les quatre murs ensemble forment un long rectangle : périmètre du sol fois hauteur.',
    'geo.cuboid.surface.feedback.no-double':
      'Tu as compté chaque sorte de face une seule fois. Un pavé droit a 6 faces : chaque rectangle apparaît deux fois.',
    'geo.cuboid.surface.feedback.no-double-room':
      'Tu n’as compté que deux murs. La chambre a quatre murs : chacun apparaît deux fois.',
    'geo.cuboid.surface.feedback.volume':
      'C’est le volume. L’aire totale, c’est le papier pour emballer : additionne les faces.',
    'geo.cuboid.surface.feedback.lid-counted':
      'La boîte n’a pas de couvercle. Compte le fond une seule fois.',
    'geo.cuboid.surface.lesson.wrap':
      'L’aire totale, c’est le papier qui emballe exactement un pavé droit. Déplie-le : tu vois 6 rectangles. Devant et derrière, à gauche et à droite, en haut et en bas, ils sont égaux. Donc S = 2 · (a · b + a · c + b · c).',
    'geo.cuboid.surface.lesson.open':
      'Une boîte sans couvercle n’a que 5 faces : le fond compte une fois, les quatre côtés comptent comme pour le pavé droit.',

    'geo.prism.volume.prompt.right':
      'La base d’un prisme est un triangle rectangle de cathètes {g} cm et {hg} cm. Le prisme mesure {l} cm de long. Calcule son volume.',
    'geo.prism.volume.prompt.slant':
      'La base d’un prisme est un triangle : base {g} cm, hauteur {hg} cm, côté oblique {s} cm. Le prisme mesure {l} cm de long. Calcule son volume.',
    'geo.prism.volume.prompt.base-v':
      'Un prisme a une base d’aire {G} cm² et mesure {l} cm de long. Calcule son volume.',
    'geo.prism.volume.prompt.base-v.spoken':
      'Un prisme a une base d’aire {G} centimètres carrés et mesure {l} centimètres de long. Calcule son volume.',
    'geo.prism.volume.prompt.base-h':
      'Un prisme a un volume de {V} cm³ et une base d’aire {G} cm². Quelle est sa longueur ?',
    'geo.prism.volume.prompt.base-h.spoken':
      'Un prisme a un volume de {V} centimètres cubes et une base d’aire {G} centimètres carrés. Quelle est sa longueur ?',
    'geo.prism.volume.prompt.lshape':
      'La base d’un prisme a la forme d’un L (mesures sur l’image). Le prisme mesure {l} cm de long. Calcule son volume.',
    'geo.prism.volume.step.which-height':
      'La hauteur {hg} cm est perpendiculaire à la base du triangle. Tu n’as pas besoin du côté oblique {s} cm.',
    'geo.prism.volume.step.triangle': 'La base est un triangle : {eq} {u}.',
    'geo.prism.volume.step.volume': 'Aire de la base fois longueur : {eq} {u}.',
    'geo.prism.volume.step.length': 'Volume divisé par l’aire de la base : {eq} {u}.',
    'geo.prism.volume.step.lshape': 'Grand rectangle {big}, sans le coin {cut} : {eq} {u}.',
    'geo.prism.volume.hint.layers':
      'Pour tout prisme : volume = aire de la base · hauteur (ici : longueur).',
    'geo.prism.volume.hint.half': 'Le triangle est un demi-rectangle.',
    'geo.prism.volume.hint.height':
      'Pour l’aire du triangle, il te faut la hauteur {hg} cm, qui est perpendiculaire.',
    'geo.prism.volume.hint.multiply': 'Calcule {G} · {l}.',
    'geo.prism.volume.hint.divide': 'Calcule {V} : {G}.',
    'geo.prism.volume.hint.lshape':
      'Complète le L en un grand rectangle et enlève le coin qui manque.',
    'geo.prism.volume.feedback.no-half':
      'C’est le volume du pavé droit entier. Le triangle n’est que la moitié du rectangle : divise par 2.',
    'geo.prism.volume.feedback.slant-side':
      'Tu as pris le côté oblique {s} cm. La hauteur du triangle est perpendiculaire : elle mesure {hg} cm.',
    'geo.prism.volume.lesson.layers':
      'Un prisme a deux bases égales, exactement l’une au-dessus de l’autre. Comme pour le pavé droit, tu empiles couche sur couche : volume = aire de la base · hauteur. Un prisme à base de triangle rectangle est un demi-pavé droit.',
    'geo.prism.volume.lesson.height':
      'La hauteur d’un triangle est toujours perpendiculaire à sa base. Un côté oblique n’est pas une hauteur.',

    'geo.cylinder.pi': 'Calcule avec π = {pi}.',
    'geo.cylinder.pi.spoken': 'Calcule avec pi égal {pi}.',
    'geo.cylinder.prompt.vol-r':
      'Un cylindre a un rayon de {r} cm et une hauteur de {h} cm. Calcule son volume. {pi}',
    'geo.cylinder.prompt.vol-d':
      'Un cylindre a un diamètre de {d} cm et une hauteur de {h} cm. Calcule son volume. {pi}',
    'geo.cylinder.prompt.mantle':
      'Une boîte de conserve a un rayon de {r} cm et une hauteur de {h} cm. Quelle est sa surface latérale (l’étiquette tout autour) ? {pi}',
    'geo.cylinder.prompt.surface':
      'Une boîte de conserve fermée a un rayon de {r} cm et une hauteur de {h} cm. Calcule son aire totale. {pi}',
    'geo.cylinder.prompt.litres':
      'Une casserole a, à l’intérieur, un rayon de {r} cm et une hauteur de {h} cm. Combien de litres contient-elle ? {pi}',
    'geo.cylinder.prompt.height':
      'Un cylindre a un rayon de {r} cm et un volume de {V} cm³. Quelle est sa hauteur ? {pi}',
    'geo.cylinder.prompt.height.spoken':
      'Un cylindre a un rayon de {r} centimètres et un volume de {V} centimètres cubes. Quelle est sa hauteur ? {pi}',
    'geo.cylinder.step.base': 'La base est un disque : {eq} {u}.',
    'geo.cylinder.step.volume': 'Aire de la base fois hauteur : {eq} {u}.',
    'geo.cylinder.step.radius': 'Le rayon est la moitié du diamètre : {eq} {u}.',
    'geo.cylinder.step.unroll':
      'Déroule la surface latérale : c’est un rectangle. Sa hauteur est la hauteur de la boîte.',
    'geo.cylinder.step.circumference': 'Sa largeur est le périmètre du cercle : {eq} {u}.',
    'geo.cylinder.step.mantle': 'Largeur fois hauteur : {eq} {u}.',
    'geo.cylinder.step.two-bases': 'Le fond et le couvercle, deux disques : {eq} {u}.',
    'geo.cylinder.step.mantle-short': 'La surface latérale, périmètre fois hauteur : {eq} {u}.',
    'geo.cylinder.step.sum': 'Ensemble : {eq} {u}.',
    'geo.cylinder.step.litres': '1 litre vaut 1000 cm³ : {eq}.',
    'geo.cylinder.step.litres.spoken': 'Un litre vaut 1000 centimètres cubes : {eq}.',
    'geo.cylinder.step.height': 'Volume divisé par l’aire de la base : {eq} {u}.',
    'geo.cylinder.hint.layers': 'Pour le cylindre aussi : volume = aire de la base · hauteur.',
    'geo.cylinder.hint.base': 'La base est un disque : π · {r} · {r}.',
    'geo.cylinder.hint.radius': 'La formule utilise le rayon, pas le diamètre.',
    'geo.cylinder.hint.half': 'Le diamètre mesure {d} cm, donc le rayon mesure {r} cm.',
    'geo.cylinder.hint.unroll': 'Déroule la surface latérale : c’est un rectangle.',
    'geo.cylinder.hint.circumference':
      'La largeur de la surface latérale est le périmètre : 2 · π · r.',
    'geo.cylinder.hint.parts': 'L’aire totale est faite de deux disques et de la surface latérale.',
    'geo.cylinder.hint.litre': 'Calcule le volume en cm³. 1000 cm³ font 1 litre.',
    'geo.cylinder.hint.litre.spoken':
      'Calcule le volume en centimètres cubes. 1000 centimètres cubes font un litre.',
    'geo.cylinder.hint.divide':
      'Calcule d’abord l’aire de la base, puis divise le volume par elle.',
    'geo.cylinder.feedback.r-doubled': 'r² veut dire r · r, pas 2 · r. Calcule {r} · {r}.',
    'geo.cylinder.feedback.diameter-as-radius':
      'Tu as calculé avec le diamètre {d} cm. La formule utilise le rayon : {r} cm.',
    'geo.cylinder.feedback.mantle-radius':
      'La largeur de la surface latérale est le périmètre entier : 2 · π · r, pas π · r.',
    'geo.cylinder.feedback.one-base': 'Une boîte fermée a un fond et un couvercle : deux disques.',
    'geo.cylinder.feedback.factor-ten': 'Pour le volume, le pas est 1000 : 1000 cm³ font 1 litre.',
    'geo.cylinder.feedback.factor-ten.spoken':
      'Pour le volume, le pas est 1000 : 1000 centimètres cubes font un litre.',
    'geo.cylinder.lesson.volume':
      'Un cylindre est un prisme dont la base est un disque. Donc ici aussi : volume = aire de la base · hauteur, soit V = π · r² · h. Nous calculons avec π = 3,14.',
    'geo.cylinder.lesson.unroll':
      'Découpe l’étiquette d’une boîte de conserve et pose-la à plat : un rectangle. Sa hauteur est la hauteur de la boîte, sa largeur fait le tour du cercle : le périmètre 2 · π · r.',

    'geo.volume.summary.h-cuboid': 'Volume du pavé droit',
    'geo.volume.summary.cuboid':
      'a · b cubes entrent au fond, et il y a c couches. Toutes les arêtes dans la même unité.',
    'geo.volume.summary.layers': '3 rangées de 4 cubes, 2 couches : 24 cubes.',
    'geo.volume.summary.units':
      'Un cube de 1 dm d’arête contient 1 litre. Pour le volume, le pas est 1000.',
    'geo.volume.summary.h-surface': 'Aire totale du pavé droit',
    'geo.volume.summary.surface':
      'Trois rectangles différents, chacun deux fois. Une boîte sans couvercle n’a que 5 faces.',
    'geo.volume.summary.net': 'Le patron montre les 6 faces.',
    'geo.volume.summary.h-prism': 'Volume du prisme',
    'geo.volume.summary.prism':
      'G est l’aire de la base, h la hauteur du prisme. Pour une base en triangle : base fois hauteur divisé par 2.',
    'geo.volume.summary.h-cylinder': 'Cylindre',
    'geo.volume.summary.cylinder':
      'Le cylindre est un prisme dont la base est un disque. Déroulée, la surface latérale est un rectangle. Nous calculons avec π = {pi}.',
    'geo.volume.word.volume': 'volume',
    'geo.volume.word.volume.meaning':
      'La place qu’occupe un solide, mesurée en cubes (cm³, dm³, l).',
    'geo.volume.word.surface': 'aire totale',
    'geo.volume.word.surface.meaning': 'Toutes les faces d’un solide ensemble, en cm² ou en m².',
    'geo.volume.word.cuboid': 'pavé droit',
    'geo.volume.word.cuboid.meaning': 'Un solide fait de 6 rectangles, comme une boîte.',
    'geo.volume.word.prism': 'prisme',
    'geo.volume.word.prism.meaning':
      'Un solide avec deux bases égales, exactement l’une au-dessus de l’autre.',
    'geo.volume.word.base': 'base',
    'geo.volume.word.base.meaning': 'La face sur laquelle un solide est posé.',
    'geo.volume.word.mantle': 'surface latérale',
    'geo.volume.word.mantle.meaning':
      'Le côté d’un cylindre, comme l’étiquette d’une boîte de conserve.',
    'geo.volume.word.litre': 'litre',
    'geo.volume.word.litre.meaning': '1 litre = 1 dm³ = 1000 cm³.',

    'geo.volume.use.everyday': 'Au quotidien',
    'geo.volume.use.aquarium':
      'Une famille achète un aquarium : 60 cm de long, 30 cm de large, 35 cm de haut. Cela fait 6 dm · 3 dm · 3,5 dm = 63 dm³, donc 63 litres d’eau s’il est plein jusqu’en haut.',
    'geo.volume.use.aquarium.slider': 'Hauteur de l’eau (cm)',
    'geo.volume.use.aquarium.water': 'Eau',
    'geo.volume.use.present':
      'Un cadeau dans une boîte de 30 cm × 20 cm × 10 cm demande, sans chevauchement, 2 · (600 + 300 + 200) = 2200 cm² de papier. Avec un peu de bord pour coller, tu en prends un peu plus.',
    'geo.volume.use.foundation.who': 'Maçonne CFC',
    'geo.volume.use.foundation':
      'Pour une semelle filante, elle commande du béton : 8 m de long, 0,4 m de large, 0,6 m de profondeur. Cela fait 8 · 0,4 · 0,6 = 1,92 m³.',
    'geo.volume.use.foundation.slider': 'Longueur (m)',
    'geo.volume.use.foundation.concrete': 'Béton',
    'geo.volume.use.painter.who': 'Peintre CFC',
    'geo.volume.use.painter':
      'Avant d’acheter la peinture, elle calcule l’aire des murs d’une chambre de 5 m × 4 m et de 2,5 m de haut : 2 · (5 + 4) · 2,5 = 45 m². Elle enlève les fenêtres et les portes.',
    'geo.volume.use.can.who': 'Technologue en denrées alimentaires CFC',
    'geo.volume.use.can':
      'Une boîte de conserve doit contenir environ un demi-litre. Avec r = 4 cm et h = 10 cm, cela fait 3,14 · 4 · 4 · 10 = 502,4 cm³, donc environ 0,5 litre.',
    'geo.volume.use.can.slider': 'Hauteur (cm)',
    'geo.volume.use.can.content': 'Contenu',
  },
  'it-CH': {
    'geo.volume.unit.cm': 'cm',
    'geo.volume.unit.cm.spoken': 'centimetri',
    'geo.volume.unit.cm2': 'cm²',
    'geo.volume.unit.cm2.spoken': 'centimetri quadrati',
    'geo.volume.unit.cm3': 'cm³',
    'geo.volume.unit.cm3.spoken': 'centimetri cubi',
    'geo.volume.unit.dm': 'dm',
    'geo.volume.unit.dm2': 'dm²',
    'geo.volume.unit.dm2.spoken': 'decimetri quadrati',
    'geo.volume.unit.dm3': 'dm³',
    'geo.volume.unit.dm3.spoken': 'decimetri cubi',
    'geo.volume.unit.l': 'l',
    'geo.volume.unit.l.spoken': 'litri',
    'geo.volume.unit.m': 'm',
    'geo.volume.unit.m2': 'm²',
    'geo.volume.unit.m2.spoken': 'metri quadrati',
    'geo.volume.result.volume': 'Il volume è {v} {u}.',
    'geo.volume.result.height': 'L’altezza è {v} {u}.',
    'geo.volume.result.capacity': 'Ci stanno {v} {u}.',
    'geo.volume.result.surface': 'La superficie totale è {v} {u}.',
    'geo.volume.result.edge': 'Lo spigolo è lungo {v} {u}.',
    'geo.volume.result.paint': 'Da dipingere ci sono {v} {u}.',
    'geo.volume.result.length': 'Il prisma è lungo {v} {u}.',
    'geo.volume.result.mantle': 'La superficie laterale è {v} {u}.',

    'geo.cuboid.volume.prompt.cubes':
      'Il parallelepipedo è fatto di cubi uguali. Quanti cubi sono?',
    'geo.cuboid.volume.prompt.volume':
      'Un parallelepipedo rettangolo è lungo {a} cm, largo {b} cm e alto {c} cm. Calcola il suo volume.',
    'geo.cuboid.volume.prompt.edge':
      'Un parallelepipedo rettangolo ha un volume di {V} cm³. È lungo {a} cm e largo {b} cm. Quanto è alto?',
    'geo.cuboid.volume.prompt.edge.spoken':
      'Un parallelepipedo rettangolo ha un volume di {V} centimetri cubi. È lungo {a} centimetri e largo {b} centimetri. Quanto è alto?',
    'geo.cuboid.volume.prompt.litres':
      'Un acquario è lungo {a} dm, largo {b} dm e alto {c} dm. Quanti litri d’acqua contiene?',
    'geo.cuboid.volume.prompt.mixed':
      'Una scatola è lunga {a} dm, larga {b} cm e alta {c} cm. Calcola il suo volume in cm³.',
    'geo.cuboid.volume.prompt.mixed.spoken':
      'Una scatola è lunga {a} decimetri, larga {b} centimetri e alta {c} centimetri. Calcola il suo volume in centimetri cubi.',
    'geo.cuboid.volume.prompt.cm-litres':
      'Un acquario è lungo {a} cm, largo {b} cm e alto {c} cm. Quanti litri d’acqua contiene?',
    'geo.cuboid.volume.step.floor': 'Sul fondo ci sono {b} file da {a} cubi: {eq}.',
    'geo.cuboid.volume.step.layers': 'Ci sono {c} strati: {eq}.',
    'geo.cuboid.volume.step.count': 'Sono {v} cubi.',
    'geo.cuboid.volume.step.base': 'L’area di base: {eq} {u}.',
    'geo.cuboid.volume.step.divide': 'Volume diviso area di base dà l’altezza: {eq} {u}.',
    'geo.cuboid.volume.step.volume': 'Il volume: {eq} {u}.',
    'geo.cuboid.volume.step.volume-layers': 'Ci sono {c} strati. Il volume: {eq} {u}.',
    'geo.cuboid.volume.step.dm3-litre': '1 dm³ è 1 litro. Quindi {v} dm³ sono {v} litri.',
    'geo.cuboid.volume.step.dm3-litre.spoken':
      'Un decimetro cubo è un litro. Quindi {v} decimetri cubi sono {v} litri.',
    'geo.cuboid.volume.step.convert': 'Prima tutti gli spigoli in cm: {a} dm = {cm} cm.',
    'geo.cuboid.volume.step.cm3-litre': '1 litro sono 1000 cm³: {eq}.',
    'geo.cuboid.volume.step.cm3-litre.spoken': 'Un litro sono 1000 centimetri cubi: {eq}.',
    'geo.cuboid.volume.hint.layers': 'Quanti cubi ci sono sul fondo? Quanti strati ci sono?',
    'geo.cuboid.volume.hint.floor': 'Uno strato ha {b} file da {a} cubi.',
    'geo.cuboid.volume.hint.multiply': 'Moltiplica i tre spigoli: {a} · {b} · {c}.',
    'geo.cuboid.volume.hint.edge':
      'Volume = area di base · altezza. L’area di base la puoi calcolare.',
    'geo.cuboid.volume.hint.divide': 'Calcola {V} : {G}.',
    'geo.cuboid.volume.hint.litre': 'Un cubo con spigolo di 1 dm contiene esattamente 1 litro.',
    'geo.cuboid.volume.hint.same-unit': 'Scrivi prima tutti gli spigoli nella stessa unità.',
    'geo.cuboid.volume.hint.convert': '{a} dm sono {cm} cm.',
    'geo.cuboid.volume.hint.litre-cm3': '1 litro è 1 dm³, cioè 1000 cm³.',
    'geo.cuboid.volume.hint.litre-cm3.spoken':
      'Un litro è un decimetro cubo, cioè 1000 centimetri cubi.',
    'geo.cuboid.volume.feedback.added':
      'Hai addizionato gli spigoli. Il volume conta i cubi: moltiplica i tre spigoli.',
    'geo.cuboid.volume.feedback.base-only':
      'Questo è solo uno strato. Ci sono {c} strati uno sopra l’altro.',
    'geo.cuboid.volume.feedback.mixed-units':
      'Gli spigoli hanno unità diverse. Scrivi prima {a} dm come {cm} cm.',
    'geo.cuboid.volume.feedback.factor-ten':
      'Per il volume il passo è 1000, non 10 o 100: 1 dm³ = 10 · 10 · 10 cm³ = 1000 cm³ = 1 litro.',
    'geo.cuboid.volume.feedback.factor-ten.spoken':
      'Per il volume il passo è 1000, non 10 o 100: un decimetro cubo è 10 per 10 per 10 centimetri cubi, cioè 1000 centimetri cubi, cioè un litro.',
    'geo.cuboid.volume.lesson.layers':
      'Il volume dice quanti cubi entrano in un solido. Riempi prima il fondo: 3 file da 4 cubi sono 12. Ci sono 2 strati così, quindi 24 cubi.',
    'geo.cuboid.volume.lesson.formula':
      'Per un parallelepipedo rettangolo con spigoli a, b e c: sul fondo entrano a · b cubi, e ci sono c strati. Quindi V = a · b · c. Tutti gli spigoli devono avere la stessa unità.',
    'geo.cuboid.volume.lesson.litre':
      'Un cubo con spigolo 1 dm = 10 cm ha il volume 1 dm³. Ci entrano 10 · 10 · 10 = 1000 cubetti da 1 cm³. E contiene esattamente 1 litro.',
    'geo.cuboid.volume.lesson.litre-box':
      'Perciò: se calcoli con spigoli in dm, il volume in dm³ è il numero di litri.',

    'geo.cuboid.surface.prompt.net':
      'Questo è lo sviluppo di un parallelepipedo rettangolo con spigoli {a} cm, {b} cm e {c} cm. Quanto misura la sua superficie totale?',
    'geo.cuboid.surface.prompt.drawing':
      'Un parallelepipedo rettangolo è lungo {a} cm, largo {b} cm e alto {c} cm. Calcola la sua superficie totale.',
    'geo.cuboid.surface.prompt.cube':
      'Un cubo ha lo spigolo di {a} cm. Calcola la sua superficie totale.',
    'geo.cuboid.surface.prompt.cube-edge':
      'Un cubo ha una superficie totale di {S} cm². Quanto è lungo il suo spigolo?',
    'geo.cuboid.surface.prompt.cube-edge.spoken':
      'Un cubo ha una superficie totale di {S} centimetri quadrati. Quanto è lungo il suo spigolo?',
    'geo.cuboid.surface.prompt.open':
      'Una scatola senza coperchio è lunga {a} cm, larga {b} cm e alta {c} cm. Quanto cartone serve?',
    'geo.cuboid.surface.prompt.room':
      'Una stanza è lunga {a} m, larga {b} m e alta {c} m. Si dipingono le quattro pareti e il soffitto, ma non la finestra ({win} m²). Quanta superficie bisogna dipingere?',
    'geo.cuboid.surface.prompt.room.spoken':
      'Una stanza è lunga {a} metri, larga {b} metri e alta {c} metri. Si dipingono le quattro pareti e il soffitto, ma non la finestra di {win} metri quadrati. Quanta superficie bisogna dipingere?',
    'geo.cuboid.surface.step.faces': 'Ci sono tre rettangoli diversi: {ab}, {ac} e {bc} (in {u}).',
    'geo.cuboid.surface.step.double': 'Ogni rettangolo compare due volte: {eq} {u}.',
    'geo.cuboid.surface.step.square': 'Una faccia è un quadrato: {eq} {u}.',
    'geo.cuboid.surface.step.six': 'Un cubo ha 6 facce uguali: {eq} {u}.',
    'geo.cuboid.surface.step.one-face': 'Una delle 6 facce: {eq} {u}.',
    'geo.cuboid.surface.step.root':
      'Quale numero per sé stesso dà questo? {eq}, quindi lo spigolo è {a} cm.',
    'geo.cuboid.surface.step.bottom': 'Il fondo (una volta, non c’è coperchio): {eq} {u}.',
    'geo.cuboid.surface.step.front-back': 'Davanti e dietro: {eq} {u}.',
    'geo.cuboid.surface.step.sides': 'A sinistra e a destra: {eq} {u}.',
    'geo.cuboid.surface.step.sum': 'Insieme: {eq} {u}.',
    'geo.cuboid.surface.step.walls': 'Le quattro pareti (perimetro per altezza): {eq} {u}.',
    'geo.cuboid.surface.step.ceiling': 'Il soffitto: {eq} {u}.',
    'geo.cuboid.surface.step.window': 'Pareti e soffitto, senza la finestra: {eq} {u}.',
    'geo.cuboid.surface.hint.wrap':
      'La superficie totale è la carta per impacchettare: tutte le 6 facce insieme.',
    'geo.cuboid.surface.hint.three':
      'Ci sono tre rettangoli diversi: il fondo, il davanti e il lato.',
    'geo.cuboid.surface.hint.cube': 'Un cubo ha 6 facce quadrate uguali.',
    'geo.cuboid.surface.hint.cube-face': 'Una faccia è {a} · {a}.',
    'geo.cuboid.surface.hint.cube-edge': 'Calcola prima {S} : 6. Questa è una faccia.',
    'geo.cuboid.surface.hint.open': 'Senza coperchio la scatola ha solo 5 facce.',
    'geo.cuboid.surface.hint.room': 'Si dipingono 4 pareti e il soffitto, non il pavimento.',
    'geo.cuboid.surface.hint.room-walls':
      'Le quattro pareti insieme sono un lungo rettangolo: perimetro del pavimento per altezza.',
    'geo.cuboid.surface.feedback.no-double':
      'Hai contato ogni tipo di faccia una volta sola. Un parallelepipedo ha 6 facce: ogni rettangolo compare due volte.',
    'geo.cuboid.surface.feedback.no-double-room':
      'Hai contato solo due pareti. La stanza ha quattro pareti: ognuna compare due volte.',
    'geo.cuboid.surface.feedback.volume':
      'Questo è il volume. La superficie totale è la carta per impacchettare: addiziona le facce.',
    'geo.cuboid.surface.feedback.lid-counted':
      'La scatola non ha coperchio. Conta il fondo una volta sola.',
    'geo.cuboid.surface.lesson.wrap':
      'La superficie totale è la carta che avvolge esattamente un parallelepipedo. Aprilo: vedi 6 rettangoli. Davanti e dietro, sinistra e destra, sopra e sotto sono uguali. Quindi S = 2 · (a · b + a · c + b · c).',
    'geo.cuboid.surface.lesson.open':
      'Una scatola senza coperchio ha solo 5 facce: il fondo conta una volta, i quattro lati contano come nel parallelepipedo.',

    'geo.prism.volume.prompt.right':
      'La base di un prisma è un triangolo rettangolo con cateti di {g} cm e {hg} cm. Il prisma è lungo {l} cm. Calcola il suo volume.',
    'geo.prism.volume.prompt.slant':
      'La base di un prisma è un triangolo: base {g} cm, altezza {hg} cm, lato obliquo {s} cm. Il prisma è lungo {l} cm. Calcola il suo volume.',
    'geo.prism.volume.prompt.base-v':
      'Un prisma ha un’area di base di {G} cm² ed è lungo {l} cm. Calcola il suo volume.',
    'geo.prism.volume.prompt.base-v.spoken':
      'Un prisma ha un’area di base di {G} centimetri quadrati ed è lungo {l} centimetri. Calcola il suo volume.',
    'geo.prism.volume.prompt.base-h':
      'Un prisma ha un volume di {V} cm³ e un’area di base di {G} cm². Quanto è lungo?',
    'geo.prism.volume.prompt.base-h.spoken':
      'Un prisma ha un volume di {V} centimetri cubi e un’area di base di {G} centimetri quadrati. Quanto è lungo?',
    'geo.prism.volume.prompt.lshape':
      'La base di un prisma ha la forma di una L (misure nella figura). Il prisma è lungo {l} cm. Calcola il suo volume.',
    'geo.prism.volume.step.which-height':
      'L’altezza {hg} cm è perpendicolare alla base del triangolo. Il lato obliquo {s} cm non ti serve.',
    'geo.prism.volume.step.triangle': 'La base è un triangolo: {eq} {u}.',
    'geo.prism.volume.step.volume': 'Area di base per lunghezza: {eq} {u}.',
    'geo.prism.volume.step.length': 'Volume diviso area di base: {eq} {u}.',
    'geo.prism.volume.step.lshape': 'Rettangolo grande {big}, senza l’angolo {cut}: {eq} {u}.',
    'geo.prism.volume.hint.layers':
      'Per ogni prisma vale: volume = area di base · altezza (qui: lunghezza).',
    'geo.prism.volume.hint.half': 'Il triangolo è mezzo rettangolo.',
    'geo.prism.volume.hint.height':
      'Per l’area del triangolo ti serve l’altezza {hg} cm, che è perpendicolare.',
    'geo.prism.volume.hint.multiply': 'Calcola {G} · {l}.',
    'geo.prism.volume.hint.divide': 'Calcola {V} : {G}.',
    'geo.prism.volume.hint.lshape':
      'Completa la L in un grande rettangolo e togli l’angolo che manca.',
    'geo.prism.volume.feedback.no-half':
      'Questo è il volume del parallelepipedo intero. Il triangolo è solo metà del rettangolo: dividi per 2.',
    'geo.prism.volume.feedback.slant-side':
      'Hai preso il lato obliquo {s} cm. L’altezza del triangolo è perpendicolare: è {hg} cm.',
    'geo.prism.volume.lesson.layers':
      'Un prisma ha due basi uguali, esattamente una sopra l’altra. Come nel parallelepipedo, metti strato su strato: volume = area di base · altezza. Un prisma con un triangolo rettangolo è mezzo parallelepipedo.',
    'geo.prism.volume.lesson.height':
      'L’altezza di un triangolo è sempre perpendicolare alla base. Un lato obliquo non è un’altezza.',

    'geo.cylinder.pi': 'Calcola con π = {pi}.',
    'geo.cylinder.pi.spoken': 'Calcola con pi greco uguale {pi}.',
    'geo.cylinder.prompt.vol-r':
      'Un cilindro ha raggio {r} cm e altezza {h} cm. Calcola il suo volume. {pi}',
    'geo.cylinder.prompt.vol-d':
      'Un cilindro ha diametro {d} cm e altezza {h} cm. Calcola il suo volume. {pi}',
    'geo.cylinder.prompt.mantle':
      'Una lattina ha raggio {r} cm e altezza {h} cm. Quanto misura la sua superficie laterale (l’etichetta tutt’intorno)? {pi}',
    'geo.cylinder.prompt.surface':
      'Una lattina chiusa ha raggio {r} cm e altezza {h} cm. Calcola la sua superficie totale. {pi}',
    'geo.cylinder.prompt.litres':
      'Una pentola ha all’interno raggio {r} cm e altezza {h} cm. Quanti litri contiene? {pi}',
    'geo.cylinder.prompt.height':
      'Un cilindro ha raggio {r} cm e volume {V} cm³. Quanto è alto? {pi}',
    'geo.cylinder.prompt.height.spoken':
      'Un cilindro ha raggio {r} centimetri e volume {V} centimetri cubi. Quanto è alto? {pi}',
    'geo.cylinder.step.base': 'La base è un cerchio: {eq} {u}.',
    'geo.cylinder.step.volume': 'Area di base per altezza: {eq} {u}.',
    'geo.cylinder.step.radius': 'Il raggio è metà del diametro: {eq} {u}.',
    'geo.cylinder.step.unroll':
      'Srotola la superficie laterale: è un rettangolo. La sua altezza è l’altezza della lattina.',
    'geo.cylinder.step.circumference': 'La sua larghezza è la circonferenza del cerchio: {eq} {u}.',
    'geo.cylinder.step.mantle': 'Larghezza per altezza: {eq} {u}.',
    'geo.cylinder.step.two-bases': 'Fondo e coperchio, due cerchi: {eq} {u}.',
    'geo.cylinder.step.mantle-short':
      'La superficie laterale, circonferenza per altezza: {eq} {u}.',
    'geo.cylinder.step.sum': 'Insieme: {eq} {u}.',
    'geo.cylinder.step.litres': '1 litro sono 1000 cm³: {eq}.',
    'geo.cylinder.step.litres.spoken': 'Un litro sono 1000 centimetri cubi: {eq}.',
    'geo.cylinder.step.height': 'Volume diviso area di base: {eq} {u}.',
    'geo.cylinder.hint.layers': 'Anche per il cilindro vale: volume = area di base · altezza.',
    'geo.cylinder.hint.base': 'La base è un cerchio: π · {r} · {r}.',
    'geo.cylinder.hint.radius': 'Nella formula c’è il raggio, non il diametro.',
    'geo.cylinder.hint.half': 'Il diametro è {d} cm, quindi il raggio è {r} cm.',
    'geo.cylinder.hint.unroll': 'Srotola la superficie laterale: è un rettangolo.',
    'geo.cylinder.hint.circumference':
      'La larghezza della superficie laterale è la circonferenza: 2 · π · r.',
    'geo.cylinder.hint.parts':
      'La superficie totale è fatta di due cerchi e della superficie laterale.',
    'geo.cylinder.hint.litre': 'Calcola il volume in cm³. 1000 cm³ sono 1 litro.',
    'geo.cylinder.hint.litre.spoken':
      'Calcola il volume in centimetri cubi. 1000 centimetri cubi sono un litro.',
    'geo.cylinder.hint.divide': 'Calcola prima l’area di base, poi dividi il volume per essa.',
    'geo.cylinder.feedback.r-doubled': 'r² vuol dire r · r, non 2 · r. Calcola {r} · {r}.',
    'geo.cylinder.feedback.diameter-as-radius':
      'Hai calcolato con il diametro {d} cm. Nella formula va il raggio: {r} cm.',
    'geo.cylinder.feedback.mantle-radius':
      'La larghezza della superficie laterale è l’intera circonferenza: 2 · π · r, non π · r.',
    'geo.cylinder.feedback.one-base': 'Una lattina chiusa ha un fondo e un coperchio: due cerchi.',
    'geo.cylinder.feedback.factor-ten': 'Per il volume il passo è 1000: 1000 cm³ sono 1 litro.',
    'geo.cylinder.feedback.factor-ten.spoken':
      'Per il volume il passo è 1000: 1000 centimetri cubi sono un litro.',
    'geo.cylinder.lesson.volume':
      'Un cilindro è un prisma con un cerchio come base. Perciò anche qui: volume = area di base · altezza, cioè V = π · r² · h. Calcoliamo con π = 3,14.',
    'geo.cylinder.lesson.unroll':
      'Taglia l’etichetta di una lattina e stendila: un rettangolo. La sua altezza è l’altezza della lattina, la sua larghezza un giro intorno al cerchio, la circonferenza 2 · π · r.',

    'geo.volume.summary.h-cuboid': 'Volume del parallelepipedo',
    'geo.volume.summary.cuboid':
      'Sul fondo entrano a · b cubi, e ci sono c strati. Tutti gli spigoli nella stessa unità.',
    'geo.volume.summary.layers': '3 file da 4 cubi, 2 strati: 24 cubi.',
    'geo.volume.summary.units':
      'Un cubo con spigolo di 1 dm contiene 1 litro. Per il volume il passo è 1000.',
    'geo.volume.summary.h-surface': 'Superficie totale del parallelepipedo',
    'geo.volume.summary.surface':
      'Tre rettangoli diversi, ognuno due volte. Una scatola senza coperchio ha solo 5 facce.',
    'geo.volume.summary.net': 'Lo sviluppo mostra le 6 facce.',
    'geo.volume.summary.h-prism': 'Volume del prisma',
    'geo.volume.summary.prism':
      'G è l’area di base, h l’altezza del prisma. Con un triangolo come base: base per altezza diviso 2.',
    'geo.volume.summary.h-cylinder': 'Cilindro',
    'geo.volume.summary.cylinder':
      'Il cilindro è un prisma con un cerchio come base. La superficie laterale srotolata è un rettangolo. Calcoliamo con π = {pi}.',
    'geo.volume.word.volume': 'volume',
    'geo.volume.word.volume.meaning':
      'Quanto spazio occupa un solido, misurato in cubi (cm³, dm³, l).',
    'geo.volume.word.surface': 'superficie totale',
    'geo.volume.word.surface.meaning': 'Tutte le facce di un solido insieme, in cm² o m².',
    'geo.volume.word.cuboid': 'parallelepipedo rettangolo',
    'geo.volume.word.cuboid.meaning': 'Un solido fatto di 6 rettangoli, come una scatola.',
    'geo.volume.word.prism': 'prisma',
    'geo.volume.word.prism.meaning':
      'Un solido con due basi uguali, esattamente una sopra l’altra.',
    'geo.volume.word.base': 'area di base',
    'geo.volume.word.base.meaning': 'La faccia su cui poggia un solido.',
    'geo.volume.word.mantle': 'superficie laterale',
    'geo.volume.word.mantle.meaning': 'Il fianco di un cilindro, come l’etichetta di una lattina.',
    'geo.volume.word.litre': 'litro',
    'geo.volume.word.litre.meaning': '1 litro = 1 dm³ = 1000 cm³.',

    'geo.volume.use.everyday': 'Nella vita di tutti i giorni',
    'geo.volume.use.aquarium':
      'Una famiglia compra un acquario: lungo 60 cm, largo 30 cm, alto 35 cm. Sono 6 dm · 3 dm · 3,5 dm = 63 dm³, cioè 63 litri d’acqua se è pieno fino in cima.',
    'geo.volume.use.aquarium.slider': 'Altezza dell’acqua (cm)',
    'geo.volume.use.aquarium.water': 'Acqua',
    'geo.volume.use.present':
      'Un regalo in una scatola di 30 cm × 20 cm × 10 cm richiede, senza sovrapposizioni, 2 · (600 + 300 + 200) = 2200 cm² di carta. Con un po’ di bordo per incollare ne prendi un po’ di più.',
    'geo.volume.use.foundation.who': 'Muratrice AFC',
    'geo.volume.use.foundation':
      'Per una fondazione continua ordina calcestruzzo: lunga 8 m, larga 0,4 m, profonda 0,6 m. Sono 8 · 0,4 · 0,6 = 1,92 m³.',
    'geo.volume.use.foundation.slider': 'Lunghezza (m)',
    'geo.volume.use.foundation.concrete': 'Calcestruzzo',
    'geo.volume.use.painter.who': 'Pittrice AFC',
    'geo.volume.use.painter':
      'Prima di comprare la pittura, calcola la superficie delle pareti di una stanza di 5 m × 4 m, alta 2,5 m: 2 · (5 + 4) · 2,5 = 45 m². Toglie finestre e porte.',
    'geo.volume.use.can.who': 'Tecnologa alimentare AFC',
    'geo.volume.use.can':
      'Una lattina deve contenere circa mezzo litro. Con r = 4 cm e h = 10 cm sono 3,14 · 4 · 4 · 10 = 502,4 cm³, cioè circa 0,5 litri.',
    'geo.volume.use.can.slider': 'Altezza (cm)',
    'geo.volume.use.can.content': 'Contenuto',
  },
  en: {
    'geo.volume.unit.cm': 'cm',
    'geo.volume.unit.cm.spoken': 'centimetres',
    'geo.volume.unit.cm2': 'cm²',
    'geo.volume.unit.cm2.spoken': 'square centimetres',
    'geo.volume.unit.cm3': 'cm³',
    'geo.volume.unit.cm3.spoken': 'cubic centimetres',
    'geo.volume.unit.dm': 'dm',
    'geo.volume.unit.dm2': 'dm²',
    'geo.volume.unit.dm2.spoken': 'square decimetres',
    'geo.volume.unit.dm3': 'dm³',
    'geo.volume.unit.dm3.spoken': 'cubic decimetres',
    'geo.volume.unit.l': 'l',
    'geo.volume.unit.l.spoken': 'litres',
    'geo.volume.unit.m': 'm',
    'geo.volume.unit.m2': 'm²',
    'geo.volume.unit.m2.spoken': 'square metres',
    'geo.volume.result.volume': 'The volume is {v} {u}.',
    'geo.volume.result.height': 'The height is {v} {u}.',
    'geo.volume.result.capacity': 'It holds {v} {u}.',
    'geo.volume.result.surface': 'The surface area is {v} {u}.',
    'geo.volume.result.edge': 'The edge is {v} {u} long.',
    'geo.volume.result.paint': 'The area to paint is {v} {u}.',
    'geo.volume.result.length': 'The prism is {v} {u} long.',
    'geo.volume.result.mantle': 'The lateral surface is {v} {u}.',

    'geo.cuboid.volume.prompt.cubes':
      'The cuboid is built from equal cubes. How many cubes are there?',
    'geo.cuboid.volume.prompt.volume':
      'A cuboid is {a} cm long, {b} cm wide and {c} cm high. Work out its volume.',
    'geo.cuboid.volume.prompt.edge':
      'A cuboid has a volume of {V} cm³. It is {a} cm long and {b} cm wide. How high is it?',
    'geo.cuboid.volume.prompt.edge.spoken':
      'A cuboid has a volume of {V} cubic centimetres. It is {a} centimetres long and {b} centimetres wide. How high is it?',
    'geo.cuboid.volume.prompt.litres':
      'A fish tank is {a} dm long, {b} dm wide and {c} dm high. How many litres of water does it hold?',
    'geo.cuboid.volume.prompt.mixed':
      'A box is {a} dm long, {b} cm wide and {c} cm high. Work out its volume in cm³.',
    'geo.cuboid.volume.prompt.mixed.spoken':
      'A box is {a} decimetres long, {b} centimetres wide and {c} centimetres high. Work out its volume in cubic centimetres.',
    'geo.cuboid.volume.prompt.cm-litres':
      'A fish tank is {a} cm long, {b} cm wide and {c} cm high. How many litres of water does it hold?',
    'geo.cuboid.volume.step.floor': 'The floor has {b} rows of {a} cubes: {eq}.',
    'geo.cuboid.volume.step.layers': 'There are {c} layers: {eq}.',
    'geo.cuboid.volume.step.count': 'There are {v} cubes.',
    'geo.cuboid.volume.step.base': 'The base: {eq} {u}.',
    'geo.cuboid.volume.step.divide': 'Volume divided by base gives the height: {eq} {u}.',
    'geo.cuboid.volume.step.volume': 'The volume: {eq} {u}.',
    'geo.cuboid.volume.step.volume-layers': 'There are {c} layers. The volume: {eq} {u}.',
    'geo.cuboid.volume.step.dm3-litre': '1 dm³ is 1 litre. So {v} dm³ is {v} litres.',
    'geo.cuboid.volume.step.dm3-litre.spoken':
      'One cubic decimetre is one litre. So {v} cubic decimetres is {v} litres.',
    'geo.cuboid.volume.step.convert': 'First write every edge in cm: {a} dm = {cm} cm.',
    'geo.cuboid.volume.step.cm3-litre': '1 litre is 1000 cm³: {eq}.',
    'geo.cuboid.volume.step.cm3-litre.spoken': 'One litre is 1000 cubic centimetres: {eq}.',
    'geo.cuboid.volume.hint.layers': 'How many cubes fit on the floor? How many layers are there?',
    'geo.cuboid.volume.hint.floor': 'One layer has {b} rows of {a} cubes.',
    'geo.cuboid.volume.hint.multiply': 'Multiply all three edges: {a} × {b} × {c}.',
    'geo.cuboid.volume.hint.edge': 'Volume = base × height. You can work out the base.',
    'geo.cuboid.volume.hint.divide': 'Work out {V} ÷ {G}.',
    'geo.cuboid.volume.hint.litre': 'A cube with 1 dm edges holds exactly 1 litre.',
    'geo.cuboid.volume.hint.same-unit': 'First write all edges in the same unit.',
    'geo.cuboid.volume.hint.convert': '{a} dm is {cm} cm.',
    'geo.cuboid.volume.hint.litre-cm3': '1 litre is 1 dm³, that is 1000 cm³.',
    'geo.cuboid.volume.hint.litre-cm3.spoken':
      'One litre is one cubic decimetre, that is 1000 cubic centimetres.',
    'geo.cuboid.volume.feedback.added':
      'You added the edges. Volume counts cubes: multiply the three edges.',
    'geo.cuboid.volume.feedback.base-only':
      'That is only one layer. There are {c} layers on top of each other.',
    'geo.cuboid.volume.feedback.mixed-units':
      'The edges have different units. First write {a} dm as {cm} cm.',
    'geo.cuboid.volume.feedback.factor-ten':
      'For volume the step is 1000, not 10 or 100: 1 dm³ = 10 × 10 × 10 cm³ = 1000 cm³ = 1 litre.',
    'geo.cuboid.volume.feedback.factor-ten.spoken':
      'For volume the step is 1000, not 10 or 100: one cubic decimetre is 10 times 10 times 10 cubic centimetres, that is 1000 cubic centimetres, that is one litre.',
    'geo.cuboid.volume.lesson.layers':
      'Volume tells you how many cubes fit into a solid. Fill the floor first: 3 rows of 4 cubes make 12. There are 2 such layers, so 24 cubes.',
    'geo.cuboid.volume.lesson.formula':
      'For a cuboid with edges a, b and c: a × b cubes fit on the floor, and there are c layers. So V = a × b × c. All edges must be in the same unit.',
    'geo.cuboid.volume.lesson.litre':
      'A cube with 1 dm = 10 cm edges has a volume of 1 dm³. It holds 10 × 10 × 10 = 1000 small cubes of 1 cm³. And it holds exactly 1 litre.',
    'geo.cuboid.volume.lesson.litre-box':
      'So when you work with edges in dm, the volume in dm³ is the number of litres.',

    'geo.cuboid.surface.prompt.net':
      'This is the net of a cuboid with edges {a} cm, {b} cm and {c} cm. What is its surface area?',
    'geo.cuboid.surface.prompt.drawing':
      'A cuboid is {a} cm long, {b} cm wide and {c} cm high. Work out its surface area.',
    'geo.cuboid.surface.prompt.cube': 'A cube has edges of {a} cm. Work out its surface area.',
    'geo.cuboid.surface.prompt.cube-edge':
      'A cube has a surface area of {S} cm². How long is its edge?',
    'geo.cuboid.surface.prompt.cube-edge.spoken':
      'A cube has a surface area of {S} square centimetres. How long is its edge?',
    'geo.cuboid.surface.prompt.open':
      'A box without a lid is {a} cm long, {b} cm wide and {c} cm high. How much card do you need for it?',
    'geo.cuboid.surface.prompt.room':
      'A room is {a} m long, {b} m wide and {c} m high. The four walls and the ceiling are painted, the window ({win} m²) is not. How much area is painted?',
    'geo.cuboid.surface.prompt.room.spoken':
      'A room is {a} metres long, {b} metres wide and {c} metres high. The four walls and the ceiling are painted, the window of {win} square metres is not. How much area is painted?',
    'geo.cuboid.surface.step.faces':
      'There are three different rectangles: {ab}, {ac} and {bc} (in {u}).',
    'geo.cuboid.surface.step.double': 'Each rectangle appears twice: {eq} {u}.',
    'geo.cuboid.surface.step.square': 'One face is a square: {eq} {u}.',
    'geo.cuboid.surface.step.six': 'A cube has 6 equal faces: {eq} {u}.',
    'geo.cuboid.surface.step.one-face': 'One of the 6 faces: {eq} {u}.',
    'geo.cuboid.surface.step.root':
      'Which number times itself gives that? {eq}, so the edge is {a} cm.',
    'geo.cuboid.surface.step.bottom': 'The bottom (once, there is no lid): {eq} {u}.',
    'geo.cuboid.surface.step.front-back': 'Front and back: {eq} {u}.',
    'geo.cuboid.surface.step.sides': 'Left and right: {eq} {u}.',
    'geo.cuboid.surface.step.sum': 'Together: {eq} {u}.',
    'geo.cuboid.surface.step.walls': 'The four walls (perimeter times height): {eq} {u}.',
    'geo.cuboid.surface.step.ceiling': 'The ceiling: {eq} {u}.',
    'geo.cuboid.surface.step.window': 'Walls and ceiling, without the window: {eq} {u}.',
    'geo.cuboid.surface.hint.wrap':
      'The surface area is the paper you need to wrap it: all 6 faces together.',
    'geo.cuboid.surface.hint.three':
      'There are three different rectangles: bottom, front and side.',
    'geo.cuboid.surface.hint.cube': 'A cube has 6 equal square faces.',
    'geo.cuboid.surface.hint.cube-face': 'One face is {a} × {a}.',
    'geo.cuboid.surface.hint.cube-edge': 'First work out {S} ÷ 6. That is one face.',
    'geo.cuboid.surface.hint.open': 'Without a lid the box has only 5 faces.',
    'geo.cuboid.surface.hint.room': 'Paint 4 walls and the ceiling, not the floor.',
    'geo.cuboid.surface.hint.room-walls':
      'The four walls together make one long rectangle: the perimeter of the floor times the height.',
    'geo.cuboid.surface.feedback.no-double':
      'You counted each kind of face only once. A cuboid has 6 faces: each rectangle appears twice.',
    'geo.cuboid.surface.feedback.no-double-room':
      'You counted only two walls. The room has four walls: each appears twice.',
    'geo.cuboid.surface.feedback.volume':
      'That is the volume. The surface area is the wrapping paper: add up the faces.',
    'geo.cuboid.surface.feedback.lid-counted': 'The box has no lid. Count the bottom only once.',
    'geo.cuboid.surface.lesson.wrap':
      'The surface area is the paper that wraps a cuboid exactly. Unfold it: you see 6 rectangles. Front and back, left and right, top and bottom are the same size. So S = 2 × (a × b + a × c + b × c).',
    'geo.cuboid.surface.lesson.open':
      'A box without a lid has only 5 faces: the bottom counts once, the four sides count as for the cuboid.',

    'geo.prism.volume.prompt.right':
      'The base of a prism is a right-angled triangle with legs {g} cm and {hg} cm. The prism is {l} cm long. Work out its volume.',
    'geo.prism.volume.prompt.slant':
      'The base of a prism is a triangle: base side {g} cm, height {hg} cm, slanted side {s} cm. The prism is {l} cm long. Work out its volume.',
    'geo.prism.volume.prompt.base-v':
      'A prism has a base area of {G} cm² and is {l} cm long. Work out its volume.',
    'geo.prism.volume.prompt.base-v.spoken':
      'A prism has a base area of {G} square centimetres and is {l} centimetres long. Work out its volume.',
    'geo.prism.volume.prompt.base-h':
      'A prism has a volume of {V} cm³ and a base area of {G} cm². How long is it?',
    'geo.prism.volume.prompt.base-h.spoken':
      'A prism has a volume of {V} cubic centimetres and a base area of {G} square centimetres. How long is it?',
    'geo.prism.volume.prompt.lshape':
      'The base of a prism is L-shaped (measures in the picture). The prism is {l} cm long. Work out its volume.',
    'geo.prism.volume.step.which-height':
      'The height {hg} cm is at a right angle to the base side. You do not need the slanted side {s} cm.',
    'geo.prism.volume.step.triangle': 'The base is a triangle: {eq} {u}.',
    'geo.prism.volume.step.volume': 'Base times length: {eq} {u}.',
    'geo.prism.volume.step.length': 'Volume divided by base: {eq} {u}.',
    'geo.prism.volume.step.lshape': 'Big rectangle {big}, without the corner {cut}: {eq} {u}.',
    'geo.prism.volume.hint.layers': 'For every prism: volume = base × height (here: the length).',
    'geo.prism.volume.hint.half': 'The triangle is half a rectangle.',
    'geo.prism.volume.hint.height':
      'For the area of the triangle you need the height {hg} cm, the one at a right angle.',
    'geo.prism.volume.hint.multiply': 'Work out {G} × {l}.',
    'geo.prism.volume.hint.divide': 'Work out {V} ÷ {G}.',
    'geo.prism.volume.hint.lshape':
      'Complete the L to a big rectangle and take away the missing corner.',
    'geo.prism.volume.feedback.no-half':
      'That is the volume of the whole cuboid. The triangle is only half the rectangle: divide by 2.',
    'geo.prism.volume.feedback.slant-side':
      'You used the slanted side {s} cm. The height of the triangle is at a right angle: it is {hg} cm.',
    'geo.prism.volume.lesson.layers':
      'A prism has two equal bases, exactly one above the other. As with the cuboid, you stack layer on layer: volume = base × height. A prism on a right-angled triangle is half a cuboid.',
    'geo.prism.volume.lesson.height':
      'The height of a triangle is always at a right angle to the base side. A slanted side is not a height.',

    'geo.cylinder.pi': 'Use π = {pi}.',
    'geo.cylinder.pi.spoken': 'Use pi equals {pi}.',
    'geo.cylinder.prompt.vol-r':
      'A cylinder has a radius of {r} cm and a height of {h} cm. Work out its volume. {pi}',
    'geo.cylinder.prompt.vol-d':
      'A cylinder has a diameter of {d} cm and a height of {h} cm. Work out its volume. {pi}',
    'geo.cylinder.prompt.mantle':
      'A can has a radius of {r} cm and a height of {h} cm. What is the area of its lateral surface (the label all round)? {pi}',
    'geo.cylinder.prompt.surface':
      'A closed can has a radius of {r} cm and a height of {h} cm. Work out its surface area. {pi}',
    'geo.cylinder.prompt.litres':
      'Inside, a pot has a radius of {r} cm and a height of {h} cm. How many litres does it hold? {pi}',
    'geo.cylinder.prompt.height':
      'A cylinder has a radius of {r} cm and a volume of {V} cm³. How high is it? {pi}',
    'geo.cylinder.prompt.height.spoken':
      'A cylinder has a radius of {r} centimetres and a volume of {V} cubic centimetres. How high is it? {pi}',
    'geo.cylinder.step.base': 'The base is a circle: {eq} {u}.',
    'geo.cylinder.step.volume': 'Base times height: {eq} {u}.',
    'geo.cylinder.step.radius': 'The radius is half the diameter: {eq} {u}.',
    'geo.cylinder.step.unroll':
      'Unroll the lateral surface: it is a rectangle. Its height is the height of the can.',
    'geo.cylinder.step.circumference': 'Its width is the circumference of the circle: {eq} {u}.',
    'geo.cylinder.step.mantle': 'Width times height: {eq} {u}.',
    'geo.cylinder.step.two-bases': 'Bottom and lid, two circles: {eq} {u}.',
    'geo.cylinder.step.mantle-short': 'The lateral surface, circumference times height: {eq} {u}.',
    'geo.cylinder.step.sum': 'Together: {eq} {u}.',
    'geo.cylinder.step.litres': '1 litre is 1000 cm³: {eq}.',
    'geo.cylinder.step.litres.spoken': 'One litre is 1000 cubic centimetres: {eq}.',
    'geo.cylinder.step.height': 'Volume divided by base: {eq} {u}.',
    'geo.cylinder.hint.layers': 'For a cylinder too: volume = base × height.',
    'geo.cylinder.hint.base': 'The base is a circle: π × {r} × {r}.',
    'geo.cylinder.hint.radius': 'The formula needs the radius, not the diameter.',
    'geo.cylinder.hint.half': 'The diameter is {d} cm, so the radius is {r} cm.',
    'geo.cylinder.hint.unroll': 'Unroll the lateral surface: it is a rectangle.',
    'geo.cylinder.hint.circumference':
      'The width of the lateral surface is the circumference: 2 × π × r.',
    'geo.cylinder.hint.parts': 'The surface consists of two circles and the lateral surface.',
    'geo.cylinder.hint.litre': 'Work out the volume in cm³. 1000 cm³ is 1 litre.',
    'geo.cylinder.hint.litre.spoken':
      'Work out the volume in cubic centimetres. 1000 cubic centimetres is one litre.',
    'geo.cylinder.hint.divide': 'First work out the base, then divide the volume by it.',
    'geo.cylinder.feedback.r-doubled': 'r² means r × r, not 2 × r. Work out {r} × {r}.',
    'geo.cylinder.feedback.diameter-as-radius':
      'You used the diameter {d} cm. The formula needs the radius: {r} cm.',
    'geo.cylinder.feedback.mantle-radius':
      'The width of the lateral surface is the whole circumference: 2 × π × r, not π × r.',
    'geo.cylinder.feedback.one-base': 'A closed can has a bottom and a lid: two circles.',
    'geo.cylinder.feedback.factor-ten': 'For volume the step is 1000: 1000 cm³ is 1 litre.',
    'geo.cylinder.feedback.factor-ten.spoken':
      'For volume the step is 1000: 1000 cubic centimetres is one litre.',
    'geo.cylinder.lesson.volume':
      'A cylinder is a prism with a circle as its base. So here too: volume = base × height, that is V = π × r² × h. We use π = 3.14.',
    'geo.cylinder.lesson.unroll':
      'Cut the label of a can and lay it flat: a rectangle. Its height is the height of the can, its width once round the circle, the circumference 2 × π × r.',

    'geo.volume.summary.h-cuboid': 'Volume of a cuboid',
    'geo.volume.summary.cuboid':
      'a × b cubes fit on the floor, and there are c layers. All edges in the same unit.',
    'geo.volume.summary.layers': '3 rows of 4 cubes, 2 layers: 24 cubes.',
    'geo.volume.summary.units':
      'A cube with 1 dm edges holds 1 litre. For volume the step is 1000.',
    'geo.volume.summary.h-surface': 'Surface area of a cuboid',
    'geo.volume.summary.surface':
      'Three different rectangles, each twice. A box without a lid has only 5 faces.',
    'geo.volume.summary.net': 'The net shows the 6 faces.',
    'geo.volume.summary.h-prism': 'Volume of a prism',
    'geo.volume.summary.prism':
      'G is the base area, h the height of the prism. For a triangle as base: base side times height divided by 2.',
    'geo.volume.summary.h-cylinder': 'Cylinder',
    'geo.volume.summary.cylinder':
      'A cylinder is a prism with a circle as its base. Unrolled, its lateral surface M is a rectangle. We use π = {pi}.',
    'geo.volume.word.volume': 'volume',
    'geo.volume.word.volume.meaning':
      'How much space a solid takes up, measured in cubes (cm³, dm³, l).',
    'geo.volume.word.surface': 'surface area',
    'geo.volume.word.surface.meaning': 'All the faces of a solid together, in cm² or m².',
    'geo.volume.word.cuboid': 'cuboid',
    'geo.volume.word.cuboid.meaning': 'A solid made of 6 rectangles, like a box.',
    'geo.volume.word.prism': 'prism',
    'geo.volume.word.prism.meaning': 'A solid with two equal bases, exactly one above the other.',
    'geo.volume.word.base': 'base',
    'geo.volume.word.base.meaning': 'The face a solid stands on.',
    'geo.volume.word.mantle': 'lateral surface',
    'geo.volume.word.mantle.meaning': 'The side of a cylinder, like the label of a can.',
    'geo.volume.word.litre': 'litre',
    'geo.volume.word.litre.meaning': '1 litre = 1 dm³ = 1000 cm³.',

    'geo.volume.use.everyday': 'In everyday life',
    'geo.volume.use.aquarium':
      'A family buys a fish tank: 60 cm long, 30 cm wide, 35 cm high. That is 6 dm × 3 dm × 3.5 dm = 63 dm³, so 63 litres of water when it is full to the top.',
    'geo.volume.use.aquarium.slider': 'Water depth (cm)',
    'geo.volume.use.aquarium.water': 'Water',
    'geo.volume.use.present':
      'A present in a box of 30 cm × 20 cm × 10 cm needs 2 × (600 + 300 + 200) = 2200 cm² of paper without overlap. With a little edge for the tape you take a bit more.',
    'geo.volume.use.foundation.who': 'Bricklayer (EFZ)',
    'geo.volume.use.foundation':
      'She orders concrete for a strip foundation: 8 m long, 0.4 m wide, 0.6 m deep. That is 8 × 0.4 × 0.6 = 1.92 m³.',
    'geo.volume.use.foundation.slider': 'Length (m)',
    'geo.volume.use.foundation.concrete': 'Concrete',
    'geo.volume.use.painter.who': 'Painter (EFZ)',
    'geo.volume.use.painter':
      'Before buying paint, she works out the wall area of a room of 5 m × 4 m and 2.5 m high: 2 × (5 + 4) × 2.5 = 45 m². She subtracts windows and doors.',
    'geo.volume.use.can.who': 'Food technologist (EFZ)',
    'geo.volume.use.can':
      'A can should hold about half a litre. With r = 4 cm and h = 10 cm it is 3.14 × 4 × 4 × 10 = 502.4 cm³, so about 0.5 litres.',
    'geo.volume.use.can.slider': 'Height (cm)',
    'geo.volume.use.can.content': 'Content',
  },
  rm: {
    'geo.volume.unit.cm': 'cm',
    'geo.volume.unit.cm.spoken': 'centimeters',
    'geo.volume.unit.cm2': 'cm²',
    'geo.volume.unit.cm2.spoken': 'centimeters quadrat',
    'geo.volume.unit.cm3': 'cm³',
    'geo.volume.unit.cm3.spoken': 'centimeters cubic',
    'geo.volume.unit.dm': 'dm',
    'geo.volume.unit.dm2': 'dm²',
    'geo.volume.unit.dm2.spoken': 'decimeters quadrat',
    'geo.volume.unit.dm3': 'dm³',
    'geo.volume.unit.dm3.spoken': 'decimeters cubic',
    'geo.volume.unit.l': 'l',
    'geo.volume.unit.l.spoken': 'liters',
    'geo.volume.unit.m': 'm',
    'geo.volume.unit.m2': 'm²',
    'geo.volume.unit.m2.spoken': 'meters quadrat',
    'geo.volume.result.volume': 'Il volumen è {v} {u}.',
    'geo.volume.result.height': 'L’autezza è {v} {u}.',
    'geo.volume.result.capacity': 'I tschaben {v} {u}.',
    'geo.volume.result.surface': 'La surfatscha è {v} {u}.',
    'geo.volume.result.edge': 'L’ur è {v} {u} lung.',
    'geo.volume.result.paint': 'Da pitturar èn {v} {u}.',
    'geo.volume.result.length': 'Il prisma è {v} {u} lung.',
    'geo.volume.result.mantle': 'La surfatscha laterala è {v} {u}.',

    'geo.cuboid.volume.prompt.cubes':
      'Il quader è construì cun cubs tuttina gronds. Quants cubs èn quai?',
    'geo.cuboid.volume.prompt.volume':
      'In quader è {a} cm lung, {b} cm lad e {c} cm aut. Quinta ses volumen.',
    'geo.cuboid.volume.prompt.edge':
      'In quader ha il volumen {V} cm³. El è {a} cm lung e {b} cm lad. Quant aut è el?',
    'geo.cuboid.volume.prompt.edge.spoken':
      'In quader ha il volumen {V} centimeters cubic. El è {a} centimeters lung e {b} centimeters lad. Quant aut è el?',
    'geo.cuboid.volume.prompt.litres':
      'In aquari è {a} dm lung, {b} dm lad e {c} dm aut. Quants liters aua tschaben en el?',
    'geo.cuboid.volume.prompt.mixed':
      'Ina stgatla è {a} dm lunga, {b} cm lada e {c} cm auta. Quinta ses volumen en cm³.',
    'geo.cuboid.volume.prompt.mixed.spoken':
      'Ina stgatla è {a} decimeters lunga, {b} centimeters lada e {c} centimeters auta. Quinta ses volumen en centimeters cubic.',
    'geo.cuboid.volume.prompt.cm-litres':
      'In aquari è {a} cm lung, {b} cm lad e {c} cm aut. Quants liters aua tschaben en el?',
    'geo.cuboid.volume.step.floor': 'Sin il fund èn {b} retschas da mintgamai {a} cubs: {eq}.',
    'geo.cuboid.volume.step.layers': 'I dat {c} strats: {eq}.',
    'geo.cuboid.volume.step.count': 'I èn {v} cubs.',
    'geo.cuboid.volume.step.base': 'La surfatscha da basa: {eq} {u}.',
    'geo.cuboid.volume.step.divide': 'Volumen tras surfatscha da basa dat l’autezza: {eq} {u}.',
    'geo.cuboid.volume.step.volume': 'Il volumen: {eq} {u}.',
    'geo.cuboid.volume.step.volume-layers': 'I dat {c} strats. Il volumen: {eq} {u}.',
    'geo.cuboid.volume.step.dm3-litre': '1 dm³ è 1 liter. Pia èn {v} dm³ tuttina sco {v} liters.',
    'geo.cuboid.volume.step.dm3-litre.spoken':
      'In decimeter cubic è in liter. Pia èn {v} decimeters cubic tuttina sco {v} liters.',
    'geo.cuboid.volume.step.convert': 'L’emprim tut ils urs en cm: {a} dm = {cm} cm.',
    'geo.cuboid.volume.step.cm3-litre': '1 liter èn 1000 cm³: {eq}.',
    'geo.cuboid.volume.step.cm3-litre.spoken': 'In liter èn 1000 centimeters cubic: {eq}.',
    'geo.cuboid.volume.hint.layers': 'Quants cubs èn sin il fund? Quants strats datti?',
    'geo.cuboid.volume.hint.floor': 'In strat ha {b} retschas da mintgamai {a} cubs.',
    'geo.cuboid.volume.hint.multiply': 'Multiplitgescha tut ils trais urs: {a} · {b} · {c}.',
    'geo.cuboid.volume.hint.edge':
      'Volumen = surfatscha da basa · autezza. La surfatscha da basa pos ti quintar.',
    'geo.cuboid.volume.hint.divide': 'Quinta {V} : {G}.',
    'geo.cuboid.volume.hint.litre': 'In cub cun in ur da 1 dm tschiffa exactamain 1 liter.',
    'geo.cuboid.volume.hint.same-unit': 'Scriva l’emprim tut ils urs en la medema unitad.',
    'geo.cuboid.volume.hint.convert': '{a} dm èn {cm} cm.',
    'geo.cuboid.volume.hint.litre-cm3': '1 liter è 1 dm³, pia 1000 cm³.',
    'geo.cuboid.volume.hint.litre-cm3.spoken':
      'In liter è in decimeter cubic, pia 1000 centimeters cubic.',
    'geo.cuboid.volume.feedback.added':
      'Ti has fatg plus cun ils urs. Il volumen dumbra cubs: Multiplitgescha ils trais urs.',
    'geo.cuboid.volume.feedback.base-only': 'Quai è pir in strat. I èn {c} strats in sur l’auter.',
    'geo.cuboid.volume.feedback.mixed-units':
      'Ils urs han differentas unitads. Scriva l’emprim {a} dm sco {cm} cm.',
    'geo.cuboid.volume.feedback.factor-ten':
      'Tar il volumen è il pass 1000, betg 10 u 100: 1 dm³ = 10 · 10 · 10 cm³ = 1000 cm³ = 1 liter.',
    'geo.cuboid.volume.feedback.factor-ten.spoken':
      'Tar il volumen è il pass 1000, betg 10 u 100: In decimeter cubic è 10 giada 10 giada 10 centimeters cubic, pia 1000 centimeters cubic, pia in liter.',
    'geo.cuboid.volume.lesson.layers':
      'Il volumen di, quants cubs che plazzan en in corp. Emplenescha l’emprim il fund: 3 retschas da mintgamai 4 cubs èn 12. I dat 2 tals strats, pia 24 cubs.',
    'geo.cuboid.volume.lesson.formula':
      'Per in quader cun ils urs a, b e c: Sin il fund plazzan a · b cubs, ed i dat c strats. Pia V = a · b · c. Tut ils urs ston avair la medema unitad.',
    'geo.cuboid.volume.lesson.litre':
      'In cub cun in ur da 1 dm = 10 cm ha il volumen 1 dm³. En el plazzan 10 · 10 · 10 = 1000 pitschens cubs da 1 cm³. Ed el tschiffa exactamain 1 liter.',
    'geo.cuboid.volume.lesson.litre-box':
      'Perquai: Sche ti quintas cun urs en dm, è il volumen en dm³ il dumber da liters.',

    'geo.cuboid.surface.prompt.net':
      'Quai è la rait d’in quader cun ils urs {a} cm, {b} cm e {c} cm. Quant gronda è sia surfatscha?',
    'geo.cuboid.surface.prompt.drawing':
      'In quader è {a} cm lung, {b} cm lad e {c} cm aut. Quinta sia surfatscha.',
    'geo.cuboid.surface.prompt.cube': 'In cub ha l’ur {a} cm. Quinta sia surfatscha.',
    'geo.cuboid.surface.prompt.cube-edge': 'In cub ha la surfatscha {S} cm². Quant lung è ses ur?',
    'geo.cuboid.surface.prompt.cube-edge.spoken':
      'In cub ha la surfatscha {S} centimeters quadrat. Quant lung è ses ur?',
    'geo.cuboid.surface.prompt.open':
      'Ina stgatla senza cuvertgel è {a} cm lunga, {b} cm lada e {c} cm auta. Quant cartun dovri per quai?',
    'geo.cuboid.surface.prompt.room':
      'Ina stanza è {a} m lunga, {b} m lada e {c} m auta. Las quatter paraids ed il plafond vegnan pitturads, la fanestra ({win} m²) betg. Quanta surfatscha è da pitturar?',
    'geo.cuboid.surface.prompt.room.spoken':
      'Ina stanza è {a} meters lunga, {b} meters lada e {c} meters auta. Las quatter paraids ed il plafond vegnan pitturads, la fanestra cun {win} meters quadrat betg. Quanta surfatscha è da pitturar?',
    'geo.cuboid.surface.step.faces':
      'I dat trais differents rectanguls: {ab}, {ac} e {bc} (en {u}).',
    'geo.cuboid.surface.step.double': 'Mintga rectangul vegn avant duas giadas: {eq} {u}.',
    'geo.cuboid.surface.step.square': 'Ina fatscha è in quadrat: {eq} {u}.',
    'geo.cuboid.surface.step.six': 'In cub ha 6 fatschas tuttina grondas: {eq} {u}.',
    'geo.cuboid.surface.step.one-face': 'Ina da las 6 fatschas: {eq} {u}.',
    'geo.cuboid.surface.step.root': 'Tge dumber giada sasez dat quai? {eq}, pia è l’ur {a} cm.',
    'geo.cuboid.surface.step.bottom': 'Il fund (ina giada, i na dat nagin cuvertgel): {eq} {u}.',
    'geo.cuboid.surface.step.front-back': 'Davant e davos: {eq} {u}.',
    'geo.cuboid.surface.step.sides': 'Sanester e dretg: {eq} {u}.',
    'geo.cuboid.surface.step.sum': 'Ensemen: {eq} {u}.',
    'geo.cuboid.surface.step.walls': 'Las quatter paraids (circumferenza giada autezza): {eq} {u}.',
    'geo.cuboid.surface.step.ceiling': 'Il plafond: {eq} {u}.',
    'geo.cuboid.surface.step.window': 'Paraids e plafond, senza la fanestra: {eq} {u}.',
    'geo.cuboid.surface.hint.wrap':
      'La surfatscha è il palpiri per pachetar: tut las 6 fatschas ensemen.',
    'geo.cuboid.surface.hint.three': 'I dat trais differents rectanguls: fund, vart davant e vart.',
    'geo.cuboid.surface.hint.cube': 'In cub ha 6 fatschas quadratas tuttina grondas.',
    'geo.cuboid.surface.hint.cube-face': 'Ina fatscha è {a} · {a}.',
    'geo.cuboid.surface.hint.cube-edge': 'Quinta l’emprim {S} : 6. Quai è ina fatscha.',
    'geo.cuboid.surface.hint.open': 'Senza cuvertgel ha la stgatla mo 5 fatschas.',
    'geo.cuboid.surface.hint.room':
      'Pitturadas vegnan 4 paraids ed il plafond, betg il plantschiu.',
    'geo.cuboid.surface.hint.room-walls':
      'Tut las quatter paraids ensemen èn in lung rectangul: circumferenza dal plantschiu giada autezza.',
    'geo.cuboid.surface.feedback.no-double':
      'Ti has dumbrà mintga sort da fatscha mo ina giada. In quader ha 6 fatschas: Mintga rectangul vegn avant duas giadas.',
    'geo.cuboid.surface.feedback.no-double-room':
      'Ti has dumbrà mo duas paraids. La stanza ha quatter paraids: Mintgina vegn avant duas giadas.',
    'geo.cuboid.surface.feedback.volume':
      'Quai è il volumen. La surfatscha è il palpiri per pachetar: Fa plus cun las fatschas.',
    'geo.cuboid.surface.feedback.lid-counted':
      'La stgatla n’ha nagin cuvertgel. Dumbra il fund mo ina giada.',
    'geo.cuboid.surface.lesson.wrap':
      'La surfatscha è il palpiri, cun il qual ti pacheteschas exactamain in quader. Avra el: Ti vesas 6 rectanguls. Davant e davos, sanester e dretg, sura e sut èn tuttina gronds. Pia S = 2 · (a · b + a · c + b · c).',
    'geo.cuboid.surface.lesson.open':
      'Ina stgatla senza cuvertgel ha mo 5 fatschas: Il fund quinta ina giada, las quatter varts quintan sco tar il quader.',

    'geo.prism.volume.prompt.right':
      'La surfatscha da basa d’in prisma è in triangul rectangular cun las cathetas {g} cm e {hg} cm. Il prisma è {l} cm lung. Quinta ses volumen.',
    'geo.prism.volume.prompt.slant':
      'La surfatscha da basa d’in prisma è in triangul: vart da basa {g} cm, autezza {hg} cm, vart oblica {s} cm. Il prisma è {l} cm lung. Quinta ses volumen.',
    'geo.prism.volume.prompt.base-v':
      'In prisma ha la surfatscha da basa {G} cm² ed è {l} cm lung. Quinta ses volumen.',
    'geo.prism.volume.prompt.base-v.spoken':
      'In prisma ha la surfatscha da basa {G} centimeters quadrat ed è {l} centimeters lung. Quinta ses volumen.',
    'geo.prism.volume.prompt.base-h':
      'In prisma ha il volumen {V} cm³ e la surfatscha da basa {G} cm². Quant lung è el?',
    'geo.prism.volume.prompt.base-h.spoken':
      'In prisma ha il volumen {V} centimeters cubic e la surfatscha da basa {G} centimeters quadrat. Quant lung è el?',
    'geo.prism.volume.prompt.lshape':
      'La surfatscha da basa d’in prisma ha la furma d’in L (mesiras en il maletg). Il prisma è {l} cm lung. Quinta ses volumen.',
    'geo.prism.volume.step.which-height':
      'L’autezza {hg} cm stat perpendiculara sin la vart da basa. La vart oblica {s} cm na dovras ti betg.',
    'geo.prism.volume.step.triangle': 'La surfatscha da basa è in triangul: {eq} {u}.',
    'geo.prism.volume.step.volume': 'Surfatscha da basa giada lunghezza: {eq} {u}.',
    'geo.prism.volume.step.length': 'Volumen tras surfatscha da basa: {eq} {u}.',
    'geo.prism.volume.step.lshape': 'Grond rectangul {big}, senza il chantun {cut}: {eq} {u}.',
    'geo.prism.volume.hint.layers':
      'Tar mintga prisma vala: volumen = surfatscha da basa · autezza (qua: lunghezza).',
    'geo.prism.volume.hint.half': 'Il triangul è in mez rectangul.',
    'geo.prism.volume.hint.height':
      'Per la surfatscha dal triangul dovras ti l’autezza {hg} cm, che stat perpendiculara.',
    'geo.prism.volume.hint.multiply': 'Quinta {G} · {l}.',
    'geo.prism.volume.hint.divide': 'Quinta {V} : {G}.',
    'geo.prism.volume.hint.lshape':
      'Cumplettescha il L ad in grond rectangul e subtrahescha il chantun che manca.',
    'geo.prism.volume.feedback.no-half':
      'Quai è il volumen dal quader entir. Il triangul è mo la mesadad dal rectangul: Dividescha tras 2.',
    'geo.prism.volume.feedback.slant-side':
      'Ti has prendì la vart oblica {s} cm. L’autezza dal triangul stat perpendiculara: Ella è {hg} cm.',
    'geo.prism.volume.lesson.layers':
      'In prisma ha duas surfatschas da basa tuttina grondas, ina exactamain sur l’autra. Sco tar il quader mettas ti strat sin strat: volumen = surfatscha da basa · autezza. In prisma cun in triangul rectangular è in mez quader.',
    'geo.prism.volume.lesson.height':
      'L’autezza d’in triangul stat adina perpendiculara sin la vart da basa. Ina vart oblica n’è nagina autezza.',

    'geo.cylinder.pi': 'Quinta cun π = {pi}.',
    'geo.cylinder.pi.spoken': 'Quinta cun pi egual {pi}.',
    'geo.cylinder.prompt.vol-r':
      'In cilinder ha il radius {r} cm e l’autezza {h} cm. Quinta ses volumen. {pi}',
    'geo.cylinder.prompt.vol-d':
      'In cilinder ha il diameter {d} cm e l’autezza {h} cm. Quinta ses volumen. {pi}',
    'geo.cylinder.prompt.mantle':
      'Ina stgatla da conserva ha il radius {r} cm e l’autezza {h} cm. Quant gronda è sia surfatscha laterala (l’etichetta enturn enturn)? {pi}',
    'geo.cylinder.prompt.surface':
      'Ina stgatla da conserva serrada ha il radius {r} cm e l’autezza {h} cm. Quinta sia surfatscha. {pi}',
    'geo.cylinder.prompt.litres':
      'Ina padella ha endadens il radius {r} cm e l’autezza {h} cm. Quants liters tschiffa ella? {pi}',
    'geo.cylinder.prompt.height':
      'In cilinder ha il radius {r} cm e il volumen {V} cm³. Quant aut è el? {pi}',
    'geo.cylinder.prompt.height.spoken':
      'In cilinder ha il radius {r} centimeters e il volumen {V} centimeters cubic. Quant aut è el? {pi}',
    'geo.cylinder.step.base': 'La surfatscha da basa è in rudi: {eq} {u}.',
    'geo.cylinder.step.volume': 'Surfatscha da basa giada autezza: {eq} {u}.',
    'geo.cylinder.step.radius': 'Il radius è il mez diameter: {eq} {u}.',
    'geo.cylinder.step.unroll':
      'Rodla giu la surfatscha laterala: Ella è in rectangul. Sia autezza è l’autezza da la stgatla.',
    'geo.cylinder.step.circumference': 'Sia ladezza è la circumferenza dal rudi: {eq} {u}.',
    'geo.cylinder.step.mantle': 'Ladezza giada autezza: {eq} {u}.',
    'geo.cylinder.step.two-bases': 'Fund e cuvertgel, dus rudis: {eq} {u}.',
    'geo.cylinder.step.mantle-short':
      'La surfatscha laterala, circumferenza giada autezza: {eq} {u}.',
    'geo.cylinder.step.sum': 'Ensemen: {eq} {u}.',
    'geo.cylinder.step.litres': '1 liter èn 1000 cm³: {eq}.',
    'geo.cylinder.step.litres.spoken': 'In liter èn 1000 centimeters cubic: {eq}.',
    'geo.cylinder.step.height': 'Volumen tras surfatscha da basa: {eq} {u}.',
    'geo.cylinder.hint.layers': 'Er tar il cilinder vala: volumen = surfatscha da basa · autezza.',
    'geo.cylinder.hint.base': 'La surfatscha da basa è in rudi: π · {r} · {r}.',
    'geo.cylinder.hint.radius': 'En la formla stat il radius, betg il diameter.',
    'geo.cylinder.hint.half': 'Il diameter è {d} cm, pia è il radius {r} cm.',
    'geo.cylinder.hint.unroll': 'Rodla giu la surfatscha laterala: Ella è in rectangul.',
    'geo.cylinder.hint.circumference':
      'La ladezza da la surfatscha laterala è la circumferenza: 2 · π · r.',
    'geo.cylinder.hint.parts': 'La surfatscha sa cumpona da dus rudis e da la surfatscha laterala.',
    'geo.cylinder.hint.litre': 'Quinta il volumen en cm³. 1000 cm³ èn 1 liter.',
    'geo.cylinder.hint.litre.spoken':
      'Quinta il volumen en centimeters cubic. 1000 centimeters cubic èn in liter.',
    'geo.cylinder.hint.divide':
      'Quinta l’emprim la surfatscha da basa e dividescha lura il volumen tras ella.',
    'geo.cylinder.feedback.r-doubled': 'r² vul dir r · r, betg 2 · r. Quinta {r} · {r}.',
    'geo.cylinder.feedback.diameter-as-radius':
      'Ti has quintà cun il diameter {d} cm. En la formla tutga il radius: {r} cm.',
    'geo.cylinder.feedback.mantle-radius':
      'La ladezza da la surfatscha laterala è l’entira circumferenza: 2 · π · r, betg π · r.',
    'geo.cylinder.feedback.one-base':
      'Ina stgatla da conserva serrada ha in fund ed in cuvertgel: dus rudis.',
    'geo.cylinder.feedback.factor-ten': 'Tar il volumen è il pass 1000: 1000 cm³ èn 1 liter.',
    'geo.cylinder.feedback.factor-ten.spoken':
      'Tar il volumen è il pass 1000: 1000 centimeters cubic èn in liter.',
    'geo.cylinder.lesson.volume':
      'In cilinder è in prisma cun in rudi sco surfatscha da basa. Perquai vala er qua: volumen = surfatscha da basa · autezza, pia V = π · r² · h. Nus quintain cun π = 3.14.',
    'geo.cylinder.lesson.unroll':
      'Taglia si l’etichetta d’ina stgatla da conserva e metta ella plat: in rectangul. Sia autezza è l’autezza da la stgatla, sia ladezza ina giada enturn il rudi, la circumferenza 2 · π · r.',

    'geo.volume.summary.h-cuboid': 'Volumen dal quader',
    'geo.volume.summary.cuboid':
      'Sin il fund plazzan a · b cubs, ed i dat c strats. Tut ils urs en la medema unitad.',
    'geo.volume.summary.layers': '3 retschas da mintgamai 4 cubs, 2 strats: 24 cubs.',
    'geo.volume.summary.units':
      'In cub cun in ur da 1 dm tschiffa 1 liter. Tar il volumen è il pass 1000.',
    'geo.volume.summary.h-surface': 'Surfatscha dal quader',
    'geo.volume.summary.surface':
      'Trais differents rectanguls, mintgin duas giadas. Ina stgatla senza cuvertgel ha mo 5 fatschas.',
    'geo.volume.summary.net': 'La rait mussa las 6 fatschas.',
    'geo.volume.summary.h-prism': 'Volumen dal prisma',
    'geo.volume.summary.prism':
      'G è la surfatscha da basa, h l’autezza dal prisma. Cun in triangul sco surfatscha da basa: vart da basa giada autezza tras 2.',
    'geo.volume.summary.h-cylinder': 'Cilinder',
    'geo.volume.summary.cylinder':
      'Il cilinder è in prisma cun in rudi sco surfatscha da basa. Rodlada giu è la surfatscha laterala in rectangul. Nus quintain cun π = {pi}.',
    'geo.volume.word.volume': 'volumen',
    'geo.volume.word.volume.meaning': 'Quant plaz ch’in corp prenda, mesirà en cubs (cm³, dm³, l).',
    'geo.volume.word.surface': 'surfatscha',
    'geo.volume.word.surface.meaning': 'Tut las fatschas d’in corp ensemen, en cm² u m².',
    'geo.volume.word.cuboid': 'quader',
    'geo.volume.word.cuboid.meaning': 'In corp da 6 rectanguls, sco ina stgatla.',
    'geo.volume.word.prism': 'prisma',
    'geo.volume.word.prism.meaning':
      'In corp cun duas surfatschas da basa tuttina grondas, ina exactamain sur l’autra.',
    'geo.volume.word.base': 'surfatscha da basa',
    'geo.volume.word.base.meaning': 'La fatscha, sin la quala in corp stat.',
    'geo.volume.word.mantle': 'surfatscha laterala',
    'geo.volume.word.mantle.meaning':
      'La fatscha laterala d’in cilinder, sco l’etichetta d’ina stgatla da conserva.',
    'geo.volume.word.litre': 'liter',
    'geo.volume.word.litre.meaning': '1 liter = 1 dm³ = 1000 cm³.',

    'geo.volume.use.everyday': 'En il mintgadi',
    'geo.volume.use.aquarium':
      'Ina famiglia cumpra in aquari: 60 cm lung, 30 cm lad, 35 cm aut. Quai èn 6 dm · 3 dm · 3.5 dm = 63 dm³, pia 63 liters aua, sch’el è plain fin sisum.',
    'geo.volume.use.aquarium.slider': 'Autezza da l’aua (cm)',
    'geo.volume.use.aquarium.water': 'Aua',
    'geo.volume.use.present':
      'In regal en ina stgatla da 30 cm × 20 cm × 10 cm dovra senza surposiziun 2 · (600 + 300 + 200) = 2200 cm² palpiri. Cun in pau ur per encollar prendas ti in pau dapli.',
    'geo.volume.use.foundation.who': 'Mirunza EFZ',
    'geo.volume.use.foundation':
      'Per in fundament en furma da strivla empustatga ella betun: 8 m lung, 0.4 m lad, 0.6 m profund. Quai èn 8 · 0.4 · 0.6 = 1.92 m³.',
    'geo.volume.use.foundation.slider': 'Lunghezza (m)',
    'geo.volume.use.foundation.concrete': 'Betun',
    'geo.volume.use.painter.who': 'Pictura EFZ',
    'geo.volume.use.painter':
      'Avant ch’ella cumpra colur, quinta ella la surfatscha da las paraids d’ina stanza da 5 m × 4 m e 2.5 m autezza: 2 · (5 + 4) · 2.5 = 45 m². Fanestras e portas subtrahescha ella.',
    'geo.volume.use.can.who': 'Tecnologa da victualias EFZ',
    'geo.volume.use.can':
      'Ina stgatla da conserva duai tschiffar var in mez liter. Cun r = 4 cm e h = 10 cm èn quai 3.14 · 4 · 4 · 10 = 502.4 cm³, pia var 0.5 liters.',
    'geo.volume.use.can.slider': 'Autezza (cm)',
    'geo.volume.use.can.content': 'Cuntegn',
  },
}
