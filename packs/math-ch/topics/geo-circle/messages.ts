/**
 * Messages of geo.circle in de-CH, fr-CH, it-CH, en and rm (vocabulary: theory.md section 9). French
 * uses NNBSP before ? ! ; and NBSP before :. Romansh is AI-written and goes to the native review (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'geo.circle.unit.cm': 'cm',
    'geo.circle.unit.cm.spoken': 'Zentimeter',
    'geo.circle.unit.m': 'm',
    'geo.circle.unit.m.spoken': 'Meter',
    'geo.circle.unit.cm2': 'cm²',
    'geo.circle.unit.cm2.spoken': 'Quadratzentimeter',
    'geo.circle.unit.m2': 'm²',
    'geo.circle.unit.m2.spoken': 'Quadratmeter',
    'geo.circle.about': 'etwa {v}',

    'geo.circle.circumference.prompt.from-d':
      '{ctx, select, plate {Ein Teller hat einen Durchmesser von {d}.} table {Ein runder Tisch hat einen Durchmesser von {d}.} bed {Ein rundes Blumenbeet hat einen Durchmesser von {d}.} other {Ein Kreis hat den Durchmesser {d}.}} Wie lang ist der Umfang? Rechne mit π = {pi}.',
    'geo.circle.circumference.prompt.from-r':
      '{ctx, select, table {Eine runde Tischplatte hat einen Radius von {r}.} bed {Ein rundes Blumenbeet hat einen Radius von {r}.} pond {Ein runder Teich hat einen Radius von {r}.} other {Ein Kreis hat den Radius {r}.}} Wie lang ist der Umfang? Rechne mit π = {pi}.',
    'geo.circle.circumference.prompt.estimate':
      'Ein Kreis hat den Durchmesser {d}. Ungefähr wie lang ist sein Umfang? Es ist π = {pi}.',
    'geo.circle.circumference.prompt.to-d':
      '{ctx, select, wheel {Ein Velorad hat einen Umfang von {c}.} trunk {Ein Baumstamm hat einen Umfang von {c}.} other {Ein Kreis hat den Umfang {c}.}} Wie gross ist der Durchmesser? Rechne mit π = {pi}.',
    'geo.circle.circumference.prompt.semicircle':
      'Ein Halbkreis hat den Durchmesser {d}. Wie lang ist sein Umfang, also Bogen und Durchmesser zusammen? Rechne mit π = {pi}.',
    'geo.circle.circumference.prompt.rolling':
      'Ein Velorad hat einen Durchmesser von {d}. Wie viele Meter fährt das Velo bei {turns} Umdrehungen des Rads? Rechne mit π = {pi}.',
    'geo.circle.circumference.step.diameter': 'Der Durchmesser ist {d}.',
    'geo.circle.circumference.step.radius':
      'Der Radius ist gegeben. Der Durchmesser ist doppelt so lang: {eq}.',
    'geo.circle.circumference.step.times': 'Umfang = π · Durchmesser: {eq}.',
    'geo.circle.circumference.step.result': 'Der Umfang ist {c}.',
    'geo.circle.circumference.step.estimate':
      'Der Umfang ist etwas mehr als 3-mal der Durchmesser: {eq}.',
    'geo.circle.circumference.step.exact': 'Genau gerechnet: {eq}.',
    'geo.circle.circumference.step.estimate-result': 'Am nächsten liegt etwa {c}.',
    'geo.circle.circumference.step.backwards':
      'Umfang = π · Durchmesser. Rückwärts: Durchmesser = Umfang : π.',
    'geo.circle.circumference.step.divide': 'Dividiere: {eq}.',
    'geo.circle.circumference.step.check': 'Probe: {eq}.',
    'geo.circle.circumference.step.result-d': 'Der Durchmesser ist {d}.',
    'geo.circle.circumference.step.arc': 'Der Bogen ist der halbe Kreisumfang: {eq}.',
    'geo.circle.circumference.step.plus-diameter': 'Dazu kommt der Durchmesser: {eq}.',
    'geo.circle.circumference.step.one-turn':
      'Bei einer Umdrehung rollt das Rad seinen Umfang ab: {eq}, also {c}.',
    'geo.circle.circumference.step.turns': 'Bei {turns} Umdrehungen: {eq}.',
    'geo.circle.circumference.step.to-metres': '{cm} sind {m}.',
    'geo.circle.circumference.hint.formula': 'Umfang = π · Durchmesser.',
    'geo.circle.circumference.hint.times': 'Rechne π · {d}.',
    'geo.circle.circumference.hint.radius':
      'Der Radius ist {r}. Der Durchmesser ist doppelt so lang.',
    'geo.circle.circumference.hint.estimate':
      'π ist etwas mehr als 3. Der Umfang ist also etwas mehr als 3-mal der Durchmesser.',
    'geo.circle.circumference.hint.estimate-three': 'Rechne 3 · {d}.',
    'geo.circle.circumference.hint.backwards':
      'Umfang = π · Durchmesser. Welche Zahl mal π gibt den Umfang?',
    'geo.circle.circumference.hint.divide': 'Dividiere den Umfang durch π.',
    'geo.circle.circumference.hint.semicircle':
      'Der Rand des Halbkreises hat zwei Teile: den Bogen und den Durchmesser.',
    'geo.circle.circumference.hint.semicircle-parts':
      'Der Bogen ist der halbe Kreisumfang. Zähle den Durchmesser dazu.',
    'geo.circle.circumference.hint.rolling':
      'Bei einer Umdrehung kommt das Velo um den Umfang des Rads weiter.',
    'geo.circle.circumference.hint.metres': '100 cm sind 1 m.',
    'geo.circle.circumference.feedback.radius-as-diameter':
      'Du hast π mit dem Radius multipliziert. Beim Umfang brauchst du den Durchmesser: Er ist doppelt so lang wie der Radius.',
    'geo.circle.circumference.feedback.diameter-doubled':
      'Du hast den Durchmesser verdoppelt. Umfang = π · Durchmesser; verdoppeln musst du nur den Radius.',
    'geo.circle.circumference.feedback.area-formula':
      'Das ist die Formel für die Fläche. Der Umfang ist eine Länge: π · Durchmesser.',
    'geo.circle.circumference.feedback.inverse-times':
      'Du hast mit π multipliziert. Der Durchmesser ist kürzer als der Umfang {c}: etwa ein Drittel davon. Dividiere durch π.',
    'geo.circle.circumference.feedback.arc-only':
      'Das ist nur der Bogen. Zum Umfang des Halbkreises gehört auch der gerade Rand, der Durchmesser.',
    'geo.circle.circumference.lesson.measure':
      'Miss mit einer Schnur den Rand eines Deckels, eines Tellers und einer Münze. Miss dann quer durch die Mitte: den Durchmesser. Teile den Umfang durch den Durchmesser. Es gibt immer etwas mehr als 3.',
    'geo.circle.circumference.lesson.pi':
      'Diese Zahl ist bei jedem Kreis gleich. Sie heisst π (Pi). Wir rechnen mit π = {pi}.',
    'geo.circle.circumference.lesson.formula':
      'Also: Umfang = π · Durchmesser. Kennst du nur den Radius, verdopple ihn zuerst.',

    'geo.circle.area.prompt.circle-r':
      '{ctx, select, bed {Ein rundes Blumenbeet hat einen Radius von {len}.} pond {Ein runder Teich hat einen Radius von {len}.} other {Ein Kreis hat den Radius {len}.}} Wie gross ist die Fläche? Rechne mit π = {pi}.',
    'geo.circle.area.prompt.circle-d':
      '{ctx, select, pizza {Eine runde Pizza hat einen Durchmesser von {len}.} other {Ein Kreis hat den Durchmesser {len}.}} Wie gross ist die Fläche? Rechne mit π = {pi}.',
    'geo.circle.area.prompt.estimate':
      'Ein Kreis hat den Radius {len}. Ungefähr wie gross ist seine Fläche? Es ist π = {pi}.',
    'geo.circle.area.prompt.half':
      '{given, select, d {Ein Halbkreis hat den Durchmesser {len}.} other {Ein Halbkreis hat den Radius {len}.}} Wie gross ist seine Fläche? Rechne mit π = {pi}.',
    'geo.circle.area.prompt.quarter':
      'Ein Viertelkreis hat den Radius {len}. Wie gross ist seine Fläche? Rechne mit π = {pi}.',
    'geo.circle.area.prompt.ring':
      'Ein Kreisring hat aussen den Radius {R} und innen den Radius {r}. Wie gross ist die Fläche des Rings? Rechne mit π = {pi}.',
    'geo.circle.area.prompt.arch':
      'Die Figur ist ein Rechteck, {w} breit und {h} hoch, mit einem Halbkreis darauf. Wie gross ist ihre Fläche? Rechne mit π = {pi}.',
    'geo.circle.area.prompt.r-from-a':
      'Ein Kreis hat die Fläche {a}. Wie gross ist der Radius? Rechne mit π = {pi}.',
    'geo.circle.area.step.radius': 'Der Radius ist die Hälfte des Durchmessers: {eq}.',
    'geo.circle.area.step.square': 'Rechne zuerst Radius mal Radius: {eq}.',
    'geo.circle.area.step.times': 'Dann mal π: {eq}.',
    'geo.circle.area.step.result': 'Die Fläche ist {a}.',
    'geo.circle.area.step.estimate': 'Die Fläche ist etwas mehr als 3 · Radius · Radius: {eq}.',
    'geo.circle.area.step.exact': 'Genau gerechnet: {eq}.',
    'geo.circle.area.step.estimate-result': 'Am nächsten liegt etwa {a}.',
    'geo.circle.area.step.part':
      '{part, select, half {Der Halbkreis ist die Hälfte davon} other {Der Viertelkreis ist ein Viertel davon}}: {eq}.',
    'geo.circle.area.step.ring-outer': 'Fläche des grossen Kreises: {eq}.',
    'geo.circle.area.step.ring-inner': 'Fläche des kleinen Kreises: {eq}.',
    'geo.circle.area.step.ring-minus': 'Der Ring ist der grosse Kreis ohne den kleinen: {eq}.',
    'geo.circle.area.step.arch-rect': 'Fläche des Rechtecks: {eq}.',
    'geo.circle.area.step.arch-half':
      'Der Halbkreis ist so breit wie das Rechteck; sein Radius ist {r}. Fläche: {eq}.',
    'geo.circle.area.step.arch-sum': 'Zusammen: {eq}.',
    'geo.circle.area.step.divide': 'Fläche = π · r · r. Rückwärts: r · r = Fläche : π, also {eq}.',
    'geo.circle.area.step.root': 'Welche Zahl mal sich selbst gibt {sq}? {eq}.',
    'geo.circle.area.step.result-r': 'Der Radius ist {r}.',
    'geo.circle.area.hint.formula': 'Fläche = π · Radius · Radius.',
    'geo.circle.area.hint.radius': 'Halbiere zuerst den Durchmesser: Der Radius ist {r}.',
    'geo.circle.area.hint.square': 'Rechne zuerst {r} · {r}, dann mal π.',
    'geo.circle.area.hint.estimate':
      'Die Kreisfläche liegt zwischen 2 · r · r und 4 · r · r, etwas über 3 · r · r.',
    'geo.circle.area.hint.estimate-three': 'Rechne 3 · {r} · {r}.',
    'geo.circle.area.hint.part':
      'Rechne zuerst die Fläche des ganzen Kreises. {part, select, half {Dann nimm die Hälfte.} other {Dann nimm einen Viertel.}}',
    'geo.circle.area.hint.ring': 'Der Ring ist der grosse Kreis ohne den kleinen Kreis.',
    'geo.circle.area.hint.ring-two':
      'Rechne beide Kreisflächen und subtrahiere die kleine von der grossen.',
    'geo.circle.area.hint.arch': 'Teile die Figur in ein Rechteck und einen Halbkreis.',
    'geo.circle.area.hint.arch-parts':
      'Der Durchmesser des Halbkreises ist die Breite des Rechtecks. Addiere die beiden Flächen.',
    'geo.circle.area.hint.backwards': 'Dividiere die Fläche durch π. Das gibt r · r.',
    'geo.circle.area.hint.root': 'Welche Zahl mal sich selbst gibt {sq}?',
    'geo.circle.area.feedback.two-r':
      'Du hast 2 · π · r gerechnet. Das ist der Umfang. Für die Fläche rechnest du r · r, also {r} · {r}, und dann mal π.',
    'geo.circle.area.feedback.diameter':
      'Du hast den Durchmesser in die Formel gesetzt. Die Formel braucht den Radius: Halbiere zuerst den Durchmesser.',
    'geo.circle.area.feedback.whole-circle':
      'Das ist die Fläche des ganzen Kreises. Gefragt ist nur ein Teil davon.',
    'geo.circle.area.feedback.whole-circle-arch':
      'Du hast einen ganzen Kreis dazugezählt. Auf dem Rechteck sitzt nur ein Halbkreis: Nimm die Hälfte der Kreisfläche.',
    'geo.circle.area.feedback.ring-difference':
      'Du hast mit der Differenz der Radien gerechnet. Rechne beide Kreisflächen einzeln und subtrahiere dann.',
    'geo.circle.area.feedback.no-root':
      'Die Fläche durch π gibt r · r = {sq}, noch nicht r. Welche Zahl mal sich selbst gibt {sq}?',
    'geo.circle.area.lesson.squares-outer':
      'Zeichne ein Quadrat um den Kreis. Seine Seite ist der Durchmesser, also 2 · r. Seine Fläche ist 4 · r · r.',
    'geo.circle.area.lesson.squares-inner':
      'Das Quadrat im Kreis, auf die Spitze gestellt, ist halb so gross: 2 · r · r. Der Kreis liegt dazwischen, etwas über 3 · r · r.',
    'geo.circle.area.lesson.squares-formula':
      'Genau ist die Fläche π · r · r. Wir rechnen mit π = {pi}.',
    'geo.circle.area.lesson.pizza-cut':
      'Schneide eine Pizza in 16 Stücke. Lege sie nebeneinander, abwechselnd mit der Spitze nach oben und nach unten.',
    'geo.circle.area.lesson.pizza-rect':
      'Es gibt fast ein Rechteck. Es ist so hoch wie der Radius r und so lang wie der halbe Rand, also π · r.',
    'geo.circle.area.lesson.pizza-formula':
      'Fläche des Rechtecks: π · r mal r. Darum ist die Kreisfläche π · r · r.',

    'geo.circle.summary.h-parts': 'Radius und Durchmesser',
    'geo.circle.summary.parts':
      'Der Radius r geht vom Mittelpunkt zum Rand. Der Durchmesser d geht durch den Mittelpunkt von Rand zu Rand: d = 2 · r.',
    'geo.circle.summary.h-circumference': 'Umfang',
    'geo.circle.summary.c-rule':
      'Bei jedem Kreis ist der Umfang etwas mehr als 3-mal der Durchmesser. Diese Zahl heisst π; wir rechnen mit π = {pi}.',
    'geo.circle.summary.c-math': 'u = \\pi \\cdot d = 2 \\cdot \\pi \\cdot r',
    'geo.circle.summary.c-back': 'Rückwärts: Durchmesser = Umfang : π.',
    'geo.circle.summary.h-area': 'Fläche',
    'geo.circle.summary.a-rule':
      'Die Fläche ist π mal Radius mal Radius. Ist der Durchmesser gegeben, halbiere ihn zuerst.',
    'geo.circle.summary.a-math': 'A = \\pi \\cdot r \\cdot r = \\pi \\cdot r^2',
    'geo.circle.summary.a-picture':
      'Die Kreisfläche liegt zwischen den zwei Quadraten: zwischen 2 · r · r und 4 · r · r.',
    'geo.circle.summary.parts-of-circle':
      'Ein Halbkreis hat die halbe Fläche, ein Viertelkreis einen Viertel. Zum Umfang eines Halbkreises gehört auch der Durchmesser.',
    'geo.circle.summary.check':
      'Prüfe die Einheit: Der Umfang ist eine Länge (cm), die Fläche eine Fläche (cm²).',
    'geo.circle.word.centre': 'Mittelpunkt',
    'geo.circle.word.centre.meaning':
      'Der Punkt in der Mitte. Alle Randpunkte sind gleich weit weg.',
    'geo.circle.word.radius': 'Radius',
    'geo.circle.word.radius.meaning': 'Die Strecke vom Mittelpunkt zum Rand.',
    'geo.circle.word.diameter': 'Durchmesser',
    'geo.circle.word.diameter.meaning':
      'Die Strecke durch den Mittelpunkt von Rand zu Rand, doppelt so lang wie der Radius.',
    'geo.circle.word.circumference': 'Umfang',
    'geo.circle.word.circumference.meaning': 'Die Länge des Kreisrands.',
    'geo.circle.word.pi': 'Kreiszahl π (Pi)',
    'geo.circle.word.pi.meaning': 'Umfang durch Durchmesser, bei jedem Kreis etwa 3.14.',
    'geo.circle.word.semicircle': 'Halbkreis',
    'geo.circle.word.semicircle.meaning': 'Ein Kreis, der entlang eines Durchmessers halbiert ist.',
    'geo.circle.word.ring': 'Kreisring',
    'geo.circle.word.ring.meaning': 'Die Fläche zwischen zwei Kreisen mit demselben Mittelpunkt.',

    'geo.circle.use.everyday': 'Im Alltag',
    'geo.circle.use.pizza':
      'Ist eine Pizza mit 30 cm Durchmesser mehr als zwei Pizzas mit 20 cm? Die grosse hat etwa 706.5 cm², die zwei kleinen zusammen 628 cm². Die grosse ist mehr.',
    'geo.circle.use.pizza.slider': 'Durchmesser (cm)',
    'geo.circle.use.pizza.area': 'Fläche',
    'geo.circle.use.bike':
      'Ein Velorad hat 70 cm Durchmesser. Bei jeder Umdrehung fährt das Velo um den Umfang weiter, etwa 2.2 m. Bei 100 Umdrehungen sind das etwa 220 m.',
    'geo.circle.use.bike.slider': 'Umdrehungen',
    'geo.circle.use.bike.distance': 'Strecke',
    'geo.circle.use.garden.who': 'Gärtnerin EFZ, Garten- und Landschaftsbau',
    'geo.circle.use.garden':
      'Sie legt ein rundes Blumenbeet mit 1.5 m Radius an. Für die Rasenkante braucht sie den Umfang, etwa 9.42 m; für die Erde die Fläche, etwa 7.07 m².',
    'geo.circle.use.garden.slider': 'Radius (m)',
    'geo.circle.use.garden.edge': 'Rasenkante',
    'geo.circle.use.garden.area': 'Fläche',
    'geo.circle.use.table.who': 'Schreiner EFZ',
    'geo.circle.use.table':
      'Eine runde Tischplatte mit 1.2 m Durchmesser bekommt ein Kantenband. Er rechnet den Umfang: etwa 3.77 m, und schneidet ein wenig mehr zu.',
    'geo.circle.use.table.slider': 'Durchmesser (m)',
    'geo.circle.use.table.band': 'Kantenband',
    'geo.circle.use.lathe.who': 'Polymechanikerin EFZ',
    'geo.circle.use.lathe':
      'An der Drehbank dreht sich ein Werkstück mit 40 mm Durchmesser. Bei jeder Umdrehung läuft sein Rand etwa 125.6 mm am Werkzeug vorbei. Daraus rechnet sie, wie schnell sie drehen darf.',
    'geo.circle.use.lathe.slider': 'Durchmesser (mm)',
    'geo.circle.use.lathe.turn': 'Weg pro Umdrehung',
  },
  'fr-CH': {
    'geo.circle.unit.cm': 'cm',
    'geo.circle.unit.cm.spoken': 'centimètres',
    'geo.circle.unit.m': 'm',
    'geo.circle.unit.m.spoken': 'mètres',
    'geo.circle.unit.cm2': 'cm²',
    'geo.circle.unit.cm2.spoken': 'centimètres carrés',
    'geo.circle.unit.m2': 'm²',
    'geo.circle.unit.m2.spoken': 'mètres carrés',
    'geo.circle.about': 'environ {v}',

    'geo.circle.circumference.prompt.from-d':
      '{ctx, select, plate {Une assiette a un diamètre de {d}.} table {Une table ronde a un diamètre de {d}.} bed {Un massif de fleurs rond a un diamètre de {d}.} other {Un cercle a un diamètre de {d}.}} Quel est son périmètre ? Calcule avec π = {pi}.',
    'geo.circle.circumference.prompt.from-r':
      '{ctx, select, table {Un plateau de table rond a un rayon de {r}.} bed {Un massif de fleurs rond a un rayon de {r}.} pond {Un étang rond a un rayon de {r}.} other {Un cercle a un rayon de {r}.}} Quel est son périmètre ? Calcule avec π = {pi}.',
    'geo.circle.circumference.prompt.estimate':
      'Un cercle a un diamètre de {d}. Quel est environ son périmètre ? On a π = {pi}.',
    'geo.circle.circumference.prompt.to-d':
      '{ctx, select, wheel {Une roue de vélo a un périmètre de {c}.} trunk {Un tronc d’arbre a un périmètre de {c}.} other {Un cercle a un périmètre de {c}.}} Quel est son diamètre ? Calcule avec π = {pi}.',
    'geo.circle.circumference.prompt.semicircle':
      'Un demi-cercle a un diamètre de {d}. Quel est son périmètre, c’est-à-dire l’arc et le diamètre ensemble ? Calcule avec π = {pi}.',
    'geo.circle.circumference.prompt.rolling':
      'Une roue de vélo a un diamètre de {d}. Combien de mètres le vélo parcourt-il en {turns} tours de roue ? Calcule avec π = {pi}.',
    'geo.circle.circumference.step.diameter': 'Le diamètre mesure {d}.',
    'geo.circle.circumference.step.radius':
      'Le rayon est donné. Le diamètre est deux fois plus long : {eq}.',
    'geo.circle.circumference.step.times': 'Périmètre = π · diamètre : {eq}.',
    'geo.circle.circumference.step.result': 'Le périmètre mesure {c}.',
    'geo.circle.circumference.step.estimate':
      'Le périmètre fait un peu plus de 3 fois le diamètre : {eq}.',
    'geo.circle.circumference.step.exact': 'Calcul exact : {eq}.',
    'geo.circle.circumference.step.estimate-result': 'Le plus proche est environ {c}.',
    'geo.circle.circumference.step.backwards':
      'Périmètre = π · diamètre. À l’envers : diamètre = périmètre : π.',
    'geo.circle.circumference.step.divide': 'Divise : {eq}.',
    'geo.circle.circumference.step.check': 'Vérification : {eq}.',
    'geo.circle.circumference.step.result-d': 'Le diamètre mesure {d}.',
    'geo.circle.circumference.step.arc': 'L’arc est la moitié du périmètre du cercle : {eq}.',
    'geo.circle.circumference.step.plus-diameter': 'On ajoute le diamètre : {eq}.',
    'geo.circle.circumference.step.one-turn':
      'En un tour, la roue déroule son périmètre : {eq}, donc {c}.',
    'geo.circle.circumference.step.turns': 'En {turns} tours : {eq}.',
    'geo.circle.circumference.step.to-metres': '{cm}, c’est {m}.',
    'geo.circle.circumference.hint.formula': 'Périmètre = π · diamètre.',
    'geo.circle.circumference.hint.times': 'Calcule π · {d}.',
    'geo.circle.circumference.hint.radius':
      'Le rayon mesure {r}. Le diamètre est deux fois plus long.',
    'geo.circle.circumference.hint.estimate':
      'π vaut un peu plus que 3. Le périmètre fait donc un peu plus de 3 fois le diamètre.',
    'geo.circle.circumference.hint.estimate-three': 'Calcule 3 · {d}.',
    'geo.circle.circumference.hint.backwards':
      'Périmètre = π · diamètre. Quel nombre fois π donne le périmètre ?',
    'geo.circle.circumference.hint.divide': 'Divise le périmètre par π.',
    'geo.circle.circumference.hint.semicircle':
      'Le bord du demi-cercle a deux parties : l’arc et le diamètre.',
    'geo.circle.circumference.hint.semicircle-parts':
      'L’arc est la moitié du périmètre du cercle. Ajoute le diamètre.',
    'geo.circle.circumference.hint.rolling': 'En un tour, le vélo avance du périmètre de la roue.',
    'geo.circle.circumference.hint.metres': '100 cm font 1 m.',
    'geo.circle.circumference.feedback.radius-as-diameter':
      'Tu as multiplié π par le rayon. Pour le périmètre, il faut le diamètre : il est deux fois plus long que le rayon.',
    'geo.circle.circumference.feedback.diameter-doubled':
      'Tu as doublé le diamètre. Périmètre = π · diamètre ; il ne faut doubler que le rayon.',
    'geo.circle.circumference.feedback.area-formula':
      'C’est la formule de l’aire. Le périmètre est une longueur : π · diamètre.',
    'geo.circle.circumference.feedback.inverse-times':
      'Tu as multiplié par π. Le diamètre est plus court que le périmètre {c} : environ un tiers. Divise par π.',
    'geo.circle.circumference.feedback.arc-only':
      'Ce n’est que l’arc. Le périmètre du demi-cercle comprend aussi le bord droit, le diamètre.',
    'geo.circle.circumference.lesson.measure':
      'Avec une ficelle, mesure le bord d’un couvercle, d’une assiette et d’une pièce. Mesure ensuite à travers le centre : le diamètre. Divise le périmètre par le diamètre. Tu obtiens toujours un peu plus que 3.',
    'geo.circle.circumference.lesson.pi':
      'Ce nombre est le même pour tous les cercles. Il s’appelle π (pi). Nous calculons avec π = {pi}.',
    'geo.circle.circumference.lesson.formula':
      'Donc : périmètre = π · diamètre. Si tu ne connais que le rayon, double-le d’abord.',

    'geo.circle.area.prompt.circle-r':
      '{ctx, select, bed {Un massif de fleurs rond a un rayon de {len}.} pond {Un étang rond a un rayon de {len}.} other {Un cercle a un rayon de {len}.}} Quelle est son aire ? Calcule avec π = {pi}.',
    'geo.circle.area.prompt.circle-d':
      '{ctx, select, pizza {Une pizza ronde a un diamètre de {len}.} other {Un cercle a un diamètre de {len}.}} Quelle est son aire ? Calcule avec π = {pi}.',
    'geo.circle.area.prompt.estimate':
      'Un cercle a un rayon de {len}. Quelle est environ son aire ? On a π = {pi}.',
    'geo.circle.area.prompt.half':
      '{given, select, d {Un demi-disque a un diamètre de {len}.} other {Un demi-disque a un rayon de {len}.}} Quelle est son aire ? Calcule avec π = {pi}.',
    'geo.circle.area.prompt.quarter':
      'Un quart de disque a un rayon de {len}. Quelle est son aire ? Calcule avec π = {pi}.',
    'geo.circle.area.prompt.ring':
      'Une couronne a un rayon extérieur de {R} et un rayon intérieur de {r}. Quelle est l’aire de la couronne ? Calcule avec π = {pi}.',
    'geo.circle.area.prompt.arch':
      'La figure est un rectangle de {w} de large et {h} de haut, surmonté d’un demi-disque. Quelle est son aire ? Calcule avec π = {pi}.',
    'geo.circle.area.prompt.r-from-a':
      'Un disque a une aire de {a}. Quel est son rayon ? Calcule avec π = {pi}.',
    'geo.circle.area.step.radius': 'Le rayon est la moitié du diamètre : {eq}.',
    'geo.circle.area.step.square': 'Calcule d’abord rayon fois rayon : {eq}.',
    'geo.circle.area.step.times': 'Puis fois π : {eq}.',
    'geo.circle.area.step.result': 'L’aire est de {a}.',
    'geo.circle.area.step.estimate': 'L’aire fait un peu plus que 3 · rayon · rayon : {eq}.',
    'geo.circle.area.step.exact': 'Calcul exact : {eq}.',
    'geo.circle.area.step.estimate-result': 'Le plus proche est environ {a}.',
    'geo.circle.area.step.part':
      '{part, select, half {Le demi-disque en est la moitié} other {Le quart de disque en est le quart}} : {eq}.',
    'geo.circle.area.step.ring-outer': 'Aire du grand disque : {eq}.',
    'geo.circle.area.step.ring-inner': 'Aire du petit disque : {eq}.',
    'geo.circle.area.step.ring-minus': 'La couronne, c’est le grand disque sans le petit : {eq}.',
    'geo.circle.area.step.arch-rect': 'Aire du rectangle : {eq}.',
    'geo.circle.area.step.arch-half':
      'Le demi-disque est aussi large que le rectangle ; son rayon mesure {r}. Aire : {eq}.',
    'geo.circle.area.step.arch-sum': 'Ensemble : {eq}.',
    'geo.circle.area.step.divide': 'Aire = π · r · r. À l’envers : r · r = aire : π, donc {eq}.',
    'geo.circle.area.step.root': 'Quel nombre multiplié par lui-même donne {sq} ? {eq}.',
    'geo.circle.area.step.result-r': 'Le rayon mesure {r}.',
    'geo.circle.area.hint.formula': 'Aire = π · rayon · rayon.',
    'geo.circle.area.hint.radius': 'Divise d’abord le diamètre par 2 : le rayon mesure {r}.',
    'geo.circle.area.hint.square': 'Calcule d’abord {r} · {r}, puis fois π.',
    'geo.circle.area.hint.estimate':
      'L’aire du disque est entre 2 · r · r et 4 · r · r, un peu plus que 3 · r · r.',
    'geo.circle.area.hint.estimate-three': 'Calcule 3 · {r} · {r}.',
    'geo.circle.area.hint.part':
      'Calcule d’abord l’aire du disque entier. {part, select, half {Puis prends la moitié.} other {Puis prends le quart.}}',
    'geo.circle.area.hint.ring': 'La couronne, c’est le grand disque sans le petit.',
    'geo.circle.area.hint.ring-two':
      'Calcule les aires des deux disques et soustrais la petite de la grande.',
    'geo.circle.area.hint.arch': 'Partage la figure en un rectangle et un demi-disque.',
    'geo.circle.area.hint.arch-parts':
      'Le diamètre du demi-disque est la largeur du rectangle. Additionne les deux aires.',
    'geo.circle.area.hint.backwards': 'Divise l’aire par π. Cela donne r · r.',
    'geo.circle.area.hint.root': 'Quel nombre multiplié par lui-même donne {sq} ?',
    'geo.circle.area.feedback.two-r':
      'Tu as calculé 2 · π · r. C’est le périmètre. Pour l’aire, tu calcules r · r, donc {r} · {r}, puis fois π.',
    'geo.circle.area.feedback.diameter':
      'Tu as mis le diamètre dans la formule. La formule utilise le rayon : divise d’abord le diamètre par 2.',
    'geo.circle.area.feedback.whole-circle':
      'C’est l’aire du disque entier. On ne demande qu’une partie.',
    'geo.circle.area.feedback.whole-circle-arch':
      'Tu as ajouté un disque entier. Sur le rectangle, il n’y a qu’un demi-disque : prends la moitié de l’aire du disque.',
    'geo.circle.area.feedback.ring-difference':
      'Tu as calculé avec la différence des rayons. Calcule les aires des deux disques séparément, puis soustrais.',
    'geo.circle.area.feedback.no-root':
      'L’aire divisée par π donne r · r = {sq}, pas encore r. Quel nombre multiplié par lui-même donne {sq} ?',
    'geo.circle.area.lesson.squares-outer':
      'Dessine un carré autour du cercle. Son côté est le diamètre, donc 2 · r. Son aire est 4 · r · r.',
    'geo.circle.area.lesson.squares-inner':
      'Le carré dans le cercle, posé sur une pointe, est deux fois plus petit : 2 · r · r. Le disque est entre les deux, un peu plus que 3 · r · r.',
    'geo.circle.area.lesson.squares-formula':
      'Exactement, l’aire est π · r · r. Nous calculons avec π = {pi}.',
    'geo.circle.area.lesson.pizza-cut':
      'Coupe une pizza en 16 parts. Pose-les côte à côte, la pointe une fois en haut, une fois en bas.',
    'geo.circle.area.lesson.pizza-rect':
      'Cela donne presque un rectangle. Il est aussi haut que le rayon r et aussi long que la moitié du bord, donc π · r.',
    'geo.circle.area.lesson.pizza-formula':
      'Aire du rectangle : π · r fois r. C’est pourquoi l’aire du disque est π · r · r.',

    'geo.circle.summary.h-parts': 'Rayon et diamètre',
    'geo.circle.summary.parts':
      'Le rayon r va du centre au bord. Le diamètre d va d’un bord à l’autre en passant par le centre : d = 2 · r.',
    'geo.circle.summary.h-circumference': 'Périmètre',
    'geo.circle.summary.c-rule':
      'Pour tout cercle, le périmètre fait un peu plus de 3 fois le diamètre. Ce nombre s’appelle π ; nous calculons avec π = {pi}.',
    'geo.circle.summary.c-math': 'P = \\pi \\cdot d = 2 \\cdot \\pi \\cdot r',
    'geo.circle.summary.c-back': 'À l’envers : diamètre = périmètre : π.',
    'geo.circle.summary.h-area': 'Aire',
    'geo.circle.summary.a-rule':
      'L’aire est π fois rayon fois rayon. Si le diamètre est donné, divise-le d’abord par 2.',
    'geo.circle.summary.a-math': 'A = \\pi \\cdot r \\cdot r = \\pi \\cdot r^2',
    'geo.circle.summary.a-picture':
      'L’aire du disque est entre les deux carrés : entre 2 · r · r et 4 · r · r.',
    'geo.circle.summary.parts-of-circle':
      'Un demi-disque a la moitié de l’aire, un quart de disque le quart. Le périmètre d’un demi-cercle comprend aussi le diamètre.',
    'geo.circle.summary.check':
      'Vérifie l’unité : le périmètre est une longueur (cm), l’aire une surface (cm²).',
    'geo.circle.word.centre': 'centre',
    'geo.circle.word.centre.meaning':
      'Le point au milieu. Tous les points du bord sont à la même distance.',
    'geo.circle.word.radius': 'rayon',
    'geo.circle.word.radius.meaning': 'Le segment du centre au bord.',
    'geo.circle.word.diameter': 'diamètre',
    'geo.circle.word.diameter.meaning':
      'Le segment d’un bord à l’autre par le centre, deux fois plus long que le rayon.',
    'geo.circle.word.circumference': 'périmètre (circonférence)',
    'geo.circle.word.circumference.meaning': 'La longueur du bord du cercle.',
    'geo.circle.word.pi': 'nombre π (pi)',
    'geo.circle.word.pi.meaning': 'Périmètre divisé par diamètre, environ 3,14 pour tout cercle.',
    'geo.circle.word.semicircle': 'demi-cercle',
    'geo.circle.word.semicircle.meaning': 'Un cercle coupé en deux le long d’un diamètre.',
    'geo.circle.word.ring': 'couronne',
    'geo.circle.word.ring.meaning': 'La surface entre deux cercles qui ont le même centre.',

    'geo.circle.use.everyday': 'Au quotidien',
    'geo.circle.use.pizza':
      'Une pizza de 30 cm de diamètre, est-ce plus que deux pizzas de 20 cm ? La grande a environ 706,5 cm², les deux petites ensemble 628 cm². La grande, c’est plus.',
    'geo.circle.use.pizza.slider': 'Diamètre (cm)',
    'geo.circle.use.pizza.area': 'Aire',
    'geo.circle.use.bike':
      'Une roue de vélo a 70 cm de diamètre. À chaque tour, le vélo avance du périmètre, environ 2,2 m. En 100 tours, cela fait environ 220 m.',
    'geo.circle.use.bike.slider': 'Tours',
    'geo.circle.use.bike.distance': 'Distance',
    'geo.circle.use.garden.who': 'Horticultrice CFC, paysagisme',
    'geo.circle.use.garden':
      'Elle aménage un massif de fleurs rond de 1,5 m de rayon. Pour la bordure, il lui faut le périmètre, environ 9,42 m ; pour la terre, l’aire, environ 7,07 m².',
    'geo.circle.use.garden.slider': 'Rayon (m)',
    'geo.circle.use.garden.edge': 'Bordure',
    'geo.circle.use.garden.area': 'Aire',
    'geo.circle.use.table.who': 'Menuisier CFC',
    'geo.circle.use.table':
      'Un plateau de table rond de 1,2 m de diamètre reçoit une bande de chant. Il calcule le périmètre : environ 3,77 m, et coupe un peu plus.',
    'geo.circle.use.table.slider': 'Diamètre (m)',
    'geo.circle.use.table.band': 'Bande de chant',
    'geo.circle.use.lathe.who': 'Polymécanicienne CFC',
    'geo.circle.use.lathe':
      'Sur le tour, une pièce de 40 mm de diamètre tourne. À chaque tour, son bord passe environ 125,6 mm devant l’outil. Elle en déduit à quelle vitesse elle peut tourner.',
    'geo.circle.use.lathe.slider': 'Diamètre (mm)',
    'geo.circle.use.lathe.turn': 'Chemin par tour',
  },
  'it-CH': {
    'geo.circle.unit.cm': 'cm',
    'geo.circle.unit.cm.spoken': 'centimetri',
    'geo.circle.unit.m': 'm',
    'geo.circle.unit.m.spoken': 'metri',
    'geo.circle.unit.cm2': 'cm²',
    'geo.circle.unit.cm2.spoken': 'centimetri quadrati',
    'geo.circle.unit.m2': 'm²',
    'geo.circle.unit.m2.spoken': 'metri quadrati',
    'geo.circle.about': 'circa {v}',

    'geo.circle.circumference.prompt.from-d':
      '{ctx, select, plate {Un piatto ha un diametro di {d}.} table {Un tavolo rotondo ha un diametro di {d}.} bed {Un’aiuola rotonda ha un diametro di {d}.} other {Un cerchio ha il diametro {d}.}} Quanto è lunga la circonferenza? Calcola con π = {pi}.',
    'geo.circle.circumference.prompt.from-r':
      '{ctx, select, table {Un piano di tavolo rotondo ha un raggio di {r}.} bed {Un’aiuola rotonda ha un raggio di {r}.} pond {Uno stagno rotondo ha un raggio di {r}.} other {Un cerchio ha il raggio {r}.}} Quanto è lunga la circonferenza? Calcola con π = {pi}.',
    'geo.circle.circumference.prompt.estimate':
      'Un cerchio ha il diametro {d}. Circa quanto è lunga la sua circonferenza? Vale π = {pi}.',
    'geo.circle.circumference.prompt.to-d':
      '{ctx, select, wheel {La ruota di una bicicletta ha una circonferenza di {c}.} trunk {Un tronco d’albero ha una circonferenza di {c}.} other {Un cerchio ha la circonferenza {c}.}} Quanto misura il diametro? Calcola con π = {pi}.',
    'geo.circle.circumference.prompt.semicircle':
      'Un semicerchio ha il diametro {d}. Quanto è lungo il suo contorno, cioè arco e diametro insieme? Calcola con π = {pi}.',
    'geo.circle.circumference.prompt.rolling':
      'La ruota di una bicicletta ha un diametro di {d}. Quanti metri percorre la bicicletta con {turns} giri della ruota? Calcola con π = {pi}.',
    'geo.circle.circumference.step.diameter': 'Il diametro è {d}.',
    'geo.circle.circumference.step.radius':
      'È dato il raggio. Il diametro è lungo il doppio: {eq}.',
    'geo.circle.circumference.step.times': 'Circonferenza = π · diametro: {eq}.',
    'geo.circle.circumference.step.result': 'La circonferenza è {c}.',
    'geo.circle.circumference.step.estimate':
      'La circonferenza è un po’ più di 3 volte il diametro: {eq}.',
    'geo.circle.circumference.step.exact': 'Calcolo esatto: {eq}.',
    'geo.circle.circumference.step.estimate-result': 'Il valore più vicino è circa {c}.',
    'geo.circle.circumference.step.backwards':
      'Circonferenza = π · diametro. All’indietro: diametro = circonferenza : π.',
    'geo.circle.circumference.step.divide': 'Dividi: {eq}.',
    'geo.circle.circumference.step.check': 'Verifica: {eq}.',
    'geo.circle.circumference.step.result-d': 'Il diametro è {d}.',
    'geo.circle.circumference.step.arc': 'L’arco è metà della circonferenza: {eq}.',
    'geo.circle.circumference.step.plus-diameter': 'Si aggiunge il diametro: {eq}.',
    'geo.circle.circumference.step.one-turn':
      'In un giro la ruota srotola la sua circonferenza: {eq}, cioè {c}.',
    'geo.circle.circumference.step.turns': 'Con {turns} giri: {eq}.',
    'geo.circle.circumference.step.to-metres': '{cm} sono {m}.',
    'geo.circle.circumference.hint.formula': 'Circonferenza = π · diametro.',
    'geo.circle.circumference.hint.times': 'Calcola π · {d}.',
    'geo.circle.circumference.hint.radius': 'Il raggio è {r}. Il diametro è lungo il doppio.',
    'geo.circle.circumference.hint.estimate':
      'π è un po’ più di 3. La circonferenza è quindi un po’ più di 3 volte il diametro.',
    'geo.circle.circumference.hint.estimate-three': 'Calcola 3 · {d}.',
    'geo.circle.circumference.hint.backwards':
      'Circonferenza = π · diametro. Quale numero per π dà la circonferenza?',
    'geo.circle.circumference.hint.divide': 'Dividi la circonferenza per π.',
    'geo.circle.circumference.hint.semicircle':
      'Il contorno del semicerchio ha due parti: l’arco e il diametro.',
    'geo.circle.circumference.hint.semicircle-parts':
      'L’arco è metà della circonferenza. Aggiungi il diametro.',
    'geo.circle.circumference.hint.rolling':
      'In un giro la bicicletta avanza della circonferenza della ruota.',
    'geo.circle.circumference.hint.metres': '100 cm sono 1 m.',
    'geo.circle.circumference.feedback.radius-as-diameter':
      'Hai moltiplicato π per il raggio. Per la circonferenza ti serve il diametro: è lungo il doppio del raggio.',
    'geo.circle.circumference.feedback.diameter-doubled':
      'Hai raddoppiato il diametro. Circonferenza = π · diametro; va raddoppiato solo il raggio.',
    'geo.circle.circumference.feedback.area-formula':
      'Questa è la formula dell’area. La circonferenza è una lunghezza: π · diametro.',
    'geo.circle.circumference.feedback.inverse-times':
      'Hai moltiplicato per π. Il diametro è più corto della circonferenza {c}: circa un terzo. Dividi per π.',
    'geo.circle.circumference.feedback.arc-only':
      'Questo è solo l’arco. Al contorno del semicerchio appartiene anche il bordo dritto, il diametro.',
    'geo.circle.circumference.lesson.measure':
      'Con uno spago misura il bordo di un coperchio, di un piatto e di una moneta. Poi misura attraverso il centro: il diametro. Dividi la circonferenza per il diametro. Viene sempre un po’ più di 3.',
    'geo.circle.circumference.lesson.pi':
      'Questo numero è uguale per ogni cerchio. Si chiama π (pi greco). Calcoliamo con π = {pi}.',
    'geo.circle.circumference.lesson.formula':
      'Quindi: circonferenza = π · diametro. Se conosci solo il raggio, prima raddoppialo.',

    'geo.circle.area.prompt.circle-r':
      '{ctx, select, bed {Un’aiuola rotonda ha un raggio di {len}.} pond {Uno stagno rotondo ha un raggio di {len}.} other {Un cerchio ha il raggio {len}.}} Quanto misura l’area? Calcola con π = {pi}.',
    'geo.circle.area.prompt.circle-d':
      '{ctx, select, pizza {Una pizza rotonda ha un diametro di {len}.} other {Un cerchio ha il diametro {len}.}} Quanto misura l’area? Calcola con π = {pi}.',
    'geo.circle.area.prompt.estimate':
      'Un cerchio ha il raggio {len}. Circa quanto misura la sua area? Vale π = {pi}.',
    'geo.circle.area.prompt.half':
      '{given, select, d {Un semicerchio ha il diametro {len}.} other {Un semicerchio ha il raggio {len}.}} Quanto misura la sua area? Calcola con π = {pi}.',
    'geo.circle.area.prompt.quarter':
      'Un quarto di cerchio ha il raggio {len}. Quanto misura la sua area? Calcola con π = {pi}.',
    'geo.circle.area.prompt.ring':
      'Una corona circolare ha il raggio esterno {R} e il raggio interno {r}. Quanto misura l’area della corona? Calcola con π = {pi}.',
    'geo.circle.area.prompt.arch':
      'La figura è un rettangolo largo {w} e alto {h}, con sopra un semicerchio. Quanto misura la sua area? Calcola con π = {pi}.',
    'geo.circle.area.prompt.r-from-a':
      'Un cerchio ha l’area {a}. Quanto misura il raggio? Calcola con π = {pi}.',
    'geo.circle.area.step.radius': 'Il raggio è metà del diametro: {eq}.',
    'geo.circle.area.step.square': 'Calcola prima raggio per raggio: {eq}.',
    'geo.circle.area.step.times': 'Poi per π: {eq}.',
    'geo.circle.area.step.result': 'L’area è {a}.',
    'geo.circle.area.step.estimate': 'L’area è un po’ più di 3 · raggio · raggio: {eq}.',
    'geo.circle.area.step.exact': 'Calcolo esatto: {eq}.',
    'geo.circle.area.step.estimate-result': 'Il valore più vicino è circa {a}.',
    'geo.circle.area.step.part':
      '{part, select, half {Il semicerchio ne è la metà} other {Il quarto di cerchio ne è un quarto}}: {eq}.',
    'geo.circle.area.step.ring-outer': 'Area del cerchio grande: {eq}.',
    'geo.circle.area.step.ring-inner': 'Area del cerchio piccolo: {eq}.',
    'geo.circle.area.step.ring-minus': 'La corona è il cerchio grande senza quello piccolo: {eq}.',
    'geo.circle.area.step.arch-rect': 'Area del rettangolo: {eq}.',
    'geo.circle.area.step.arch-half':
      'Il semicerchio è largo come il rettangolo; il suo raggio è {r}. Area: {eq}.',
    'geo.circle.area.step.arch-sum': 'Insieme: {eq}.',
    'geo.circle.area.step.divide': 'Area = π · r · r. All’indietro: r · r = area : π, quindi {eq}.',
    'geo.circle.area.step.root': 'Quale numero per sé stesso dà {sq}? {eq}.',
    'geo.circle.area.step.result-r': 'Il raggio è {r}.',
    'geo.circle.area.hint.formula': 'Area = π · raggio · raggio.',
    'geo.circle.area.hint.radius': 'Dimezza prima il diametro: il raggio è {r}.',
    'geo.circle.area.hint.square': 'Calcola prima {r} · {r}, poi per π.',
    'geo.circle.area.hint.estimate':
      'L’area del cerchio è tra 2 · r · r e 4 · r · r, un po’ più di 3 · r · r.',
    'geo.circle.area.hint.estimate-three': 'Calcola 3 · {r} · {r}.',
    'geo.circle.area.hint.part':
      'Calcola prima l’area del cerchio intero. {part, select, half {Poi prendi la metà.} other {Poi prendi un quarto.}}',
    'geo.circle.area.hint.ring': 'La corona è il cerchio grande senza il cerchio piccolo.',
    'geo.circle.area.hint.ring-two': 'Calcola le due aree e sottrai la piccola dalla grande.',
    'geo.circle.area.hint.arch': 'Dividi la figura in un rettangolo e un semicerchio.',
    'geo.circle.area.hint.arch-parts':
      'Il diametro del semicerchio è la larghezza del rettangolo. Addiziona le due aree.',
    'geo.circle.area.hint.backwards': 'Dividi l’area per π. Questo dà r · r.',
    'geo.circle.area.hint.root': 'Quale numero per sé stesso dà {sq}?',
    'geo.circle.area.feedback.two-r':
      'Hai calcolato 2 · π · r. Questa è la circonferenza. Per l’area calcoli r · r, cioè {r} · {r}, e poi per π.',
    'geo.circle.area.feedback.diameter':
      'Hai messo il diametro nella formula. La formula vuole il raggio: dimezza prima il diametro.',
    'geo.circle.area.feedback.whole-circle':
      'Questa è l’area del cerchio intero. È richiesta solo una parte.',
    'geo.circle.area.feedback.whole-circle-arch':
      'Hai aggiunto un cerchio intero. Sul rettangolo c’è solo un semicerchio: prendi la metà dell’area del cerchio.',
    'geo.circle.area.feedback.ring-difference':
      'Hai calcolato con la differenza dei raggi. Calcola le due aree separatamente e poi sottrai.',
    'geo.circle.area.feedback.no-root':
      'L’area divisa per π dà r · r = {sq}, non ancora r. Quale numero per sé stesso dà {sq}?',
    'geo.circle.area.lesson.squares-outer':
      'Disegna un quadrato intorno al cerchio. Il suo lato è il diametro, cioè 2 · r. La sua area è 4 · r · r.',
    'geo.circle.area.lesson.squares-inner':
      'Il quadrato nel cerchio, messo su una punta, è grande la metà: 2 · r · r. Il cerchio sta in mezzo, un po’ più di 3 · r · r.',
    'geo.circle.area.lesson.squares-formula':
      'Esattamente, l’area è π · r · r. Calcoliamo con π = {pi}.',
    'geo.circle.area.lesson.pizza-cut':
      'Taglia una pizza in 16 fette. Mettile una accanto all’altra, con la punta una volta in su e una volta in giù.',
    'geo.circle.area.lesson.pizza-rect':
      'Viene quasi un rettangolo. È alto quanto il raggio r e lungo quanto metà del bordo, cioè π · r.',
    'geo.circle.area.lesson.pizza-formula':
      'Area del rettangolo: π · r per r. Perciò l’area del cerchio è π · r · r.',

    'geo.circle.summary.h-parts': 'Raggio e diametro',
    'geo.circle.summary.parts':
      'Il raggio r va dal centro al bordo. Il diametro d passa per il centro da bordo a bordo: d = 2 · r.',
    'geo.circle.summary.h-circumference': 'Circonferenza',
    'geo.circle.summary.c-rule':
      'In ogni cerchio la circonferenza è un po’ più di 3 volte il diametro. Questo numero si chiama π; calcoliamo con π = {pi}.',
    'geo.circle.summary.c-math': 'C = \\pi \\cdot d = 2 \\cdot \\pi \\cdot r',
    'geo.circle.summary.c-back': 'All’indietro: diametro = circonferenza : π.',
    'geo.circle.summary.h-area': 'Area',
    'geo.circle.summary.a-rule':
      'L’area è π per raggio per raggio. Se è dato il diametro, prima dimezzalo.',
    'geo.circle.summary.a-math': 'A = \\pi \\cdot r \\cdot r = \\pi \\cdot r^2',
    'geo.circle.summary.a-picture':
      'L’area del cerchio sta tra i due quadrati: tra 2 · r · r e 4 · r · r.',
    'geo.circle.summary.parts-of-circle':
      'Un semicerchio ha metà dell’area, un quarto di cerchio un quarto. Al contorno di un semicerchio appartiene anche il diametro.',
    'geo.circle.summary.check':
      'Controlla l’unità: la circonferenza è una lunghezza (cm), l’area una superficie (cm²).',
    'geo.circle.word.centre': 'centro',
    'geo.circle.word.centre.meaning':
      'Il punto nel mezzo. Tutti i punti del bordo sono alla stessa distanza.',
    'geo.circle.word.radius': 'raggio',
    'geo.circle.word.radius.meaning': 'Il segmento dal centro al bordo.',
    'geo.circle.word.diameter': 'diametro',
    'geo.circle.word.diameter.meaning':
      'Il segmento da bordo a bordo passando per il centro, lungo il doppio del raggio.',
    'geo.circle.word.circumference': 'circonferenza',
    'geo.circle.word.circumference.meaning': 'La lunghezza del bordo del cerchio.',
    'geo.circle.word.pi': 'pi greco π',
    'geo.circle.word.pi.meaning': 'Circonferenza diviso diametro, circa 3,14 per ogni cerchio.',
    'geo.circle.word.semicircle': 'semicerchio',
    'geo.circle.word.semicircle.meaning': 'Un cerchio tagliato a metà lungo un diametro.',
    'geo.circle.word.ring': 'corona circolare',
    'geo.circle.word.ring.meaning': 'La superficie tra due cerchi con lo stesso centro.',

    'geo.circle.use.everyday': 'Nella vita di tutti i giorni',
    'geo.circle.use.pizza':
      'Una pizza di 30 cm di diametro è più di due pizze di 20 cm? Quella grande ha circa 706,5 cm², le due piccole insieme 628 cm². Quella grande è di più.',
    'geo.circle.use.pizza.slider': 'Diametro (cm)',
    'geo.circle.use.pizza.area': 'Area',
    'geo.circle.use.bike':
      'La ruota di una bicicletta ha 70 cm di diametro. A ogni giro la bicicletta avanza della circonferenza, circa 2,2 m. Con 100 giri sono circa 220 m.',
    'geo.circle.use.bike.slider': 'Giri',
    'geo.circle.use.bike.distance': 'Distanza',
    'geo.circle.use.garden.who': 'Giardiniera paesaggista AFC',
    'geo.circle.use.garden':
      'Crea un’aiuola rotonda con 1,5 m di raggio. Per il bordo del prato le serve la circonferenza, circa 9,42 m; per la terra l’area, circa 7,07 m².',
    'geo.circle.use.garden.slider': 'Raggio (m)',
    'geo.circle.use.garden.edge': 'Bordo del prato',
    'geo.circle.use.garden.area': 'Area',
    'geo.circle.use.table.who': 'Falegname AFC',
    'geo.circle.use.table':
      'Un piano di tavolo rotondo di 1,2 m di diametro riceve un bordo. Calcola la circonferenza: circa 3,77 m, e ne taglia un po’ di più.',
    'geo.circle.use.table.slider': 'Diametro (m)',
    'geo.circle.use.table.band': 'Bordo',
    'geo.circle.use.lathe.who': 'Polimeccanica AFC',
    'geo.circle.use.lathe':
      'Al tornio gira un pezzo con 40 mm di diametro. A ogni giro il suo bordo passa per circa 125,6 mm davanti all’utensile. Da qui calcola quanto veloce può girare.',
    'geo.circle.use.lathe.slider': 'Diametro (mm)',
    'geo.circle.use.lathe.turn': 'Percorso per giro',
  },
  en: {
    'geo.circle.unit.cm': 'cm',
    'geo.circle.unit.cm.spoken': 'centimetres',
    'geo.circle.unit.m': 'm',
    'geo.circle.unit.m.spoken': 'metres',
    'geo.circle.unit.cm2': 'cm²',
    'geo.circle.unit.cm2.spoken': 'square centimetres',
    'geo.circle.unit.m2': 'm²',
    'geo.circle.unit.m2.spoken': 'square metres',
    'geo.circle.about': 'about {v}',

    'geo.circle.circumference.prompt.from-d':
      '{ctx, select, plate {A plate has a diameter of {d}.} table {A round table has a diameter of {d}.} bed {A round flower bed has a diameter of {d}.} other {A circle has the diameter {d}.}} How long is the circumference? Use π = {pi}.',
    'geo.circle.circumference.prompt.from-r':
      '{ctx, select, table {A round table top has a radius of {r}.} bed {A round flower bed has a radius of {r}.} pond {A round pond has a radius of {r}.} other {A circle has the radius {r}.}} How long is the circumference? Use π = {pi}.',
    'geo.circle.circumference.prompt.estimate':
      'A circle has the diameter {d}. About how long is its circumference? π = {pi}.',
    'geo.circle.circumference.prompt.to-d':
      '{ctx, select, wheel {A bicycle wheel has a circumference of {c}.} trunk {A tree trunk has a circumference of {c}.} other {A circle has the circumference {c}.}} How long is the diameter? Use π = {pi}.',
    'geo.circle.circumference.prompt.semicircle':
      'A semicircle has the diameter {d}. How long is its perimeter, the arc and the diameter together? Use π = {pi}.',
    'geo.circle.circumference.prompt.rolling':
      'A bicycle wheel has a diameter of {d}. How many metres does the bike go when the wheel turns {turns} times? Use π = {pi}.',
    'geo.circle.circumference.step.diameter': 'The diameter is {d}.',
    'geo.circle.circumference.step.radius':
      'The radius is given. The diameter is twice as long: {eq}.',
    'geo.circle.circumference.step.times': 'Circumference = π · diameter: {eq}.',
    'geo.circle.circumference.step.result': 'The circumference is {c}.',
    'geo.circle.circumference.step.estimate':
      'The circumference is a bit more than 3 times the diameter: {eq}.',
    'geo.circle.circumference.step.exact': 'Worked out exactly: {eq}.',
    'geo.circle.circumference.step.estimate-result': 'The closest is about {c}.',
    'geo.circle.circumference.step.backwards':
      'Circumference = π · diameter. Backwards: diameter = circumference : π.',
    'geo.circle.circumference.step.divide': 'Divide: {eq}.',
    'geo.circle.circumference.step.check': 'Check: {eq}.',
    'geo.circle.circumference.step.result-d': 'The diameter is {d}.',
    'geo.circle.circumference.step.arc': 'The arc is half the circumference of the circle: {eq}.',
    'geo.circle.circumference.step.plus-diameter': 'Add the diameter: {eq}.',
    'geo.circle.circumference.step.one-turn':
      'In one turn the wheel rolls out its circumference: {eq}, so {c}.',
    'geo.circle.circumference.step.turns': 'In {turns} turns: {eq}.',
    'geo.circle.circumference.step.to-metres': '{cm} is {m}.',
    'geo.circle.circumference.hint.formula': 'Circumference = π · diameter.',
    'geo.circle.circumference.hint.times': 'Work out π · {d}.',
    'geo.circle.circumference.hint.radius': 'The radius is {r}. The diameter is twice as long.',
    'geo.circle.circumference.hint.estimate':
      'π is a bit more than 3. So the circumference is a bit more than 3 times the diameter.',
    'geo.circle.circumference.hint.estimate-three': 'Work out 3 · {d}.',
    'geo.circle.circumference.hint.backwards':
      'Circumference = π · diameter. Which number times π gives the circumference?',
    'geo.circle.circumference.hint.divide': 'Divide the circumference by π.',
    'geo.circle.circumference.hint.semicircle':
      'The edge of a semicircle has two parts: the arc and the diameter.',
    'geo.circle.circumference.hint.semicircle-parts':
      'The arc is half the circumference of the circle. Add the diameter.',
    'geo.circle.circumference.hint.rolling':
      'In one turn the bike moves forward by the circumference of the wheel.',
    'geo.circle.circumference.hint.metres': '100 cm is 1 m.',
    'geo.circle.circumference.feedback.radius-as-diameter':
      'You multiplied π by the radius. The circumference needs the diameter: it is twice as long as the radius.',
    'geo.circle.circumference.feedback.diameter-doubled':
      'You doubled the diameter. Circumference = π · diameter; only the radius needs doubling.',
    'geo.circle.circumference.feedback.area-formula':
      'That is the formula for the area. The circumference is a length: π · diameter.',
    'geo.circle.circumference.feedback.inverse-times':
      'You multiplied by π. The diameter is shorter than the circumference {c}: about a third of it. Divide by π.',
    'geo.circle.circumference.feedback.arc-only':
      'That is only the arc. The perimeter of a semicircle also includes the straight edge, the diameter.',
    'geo.circle.circumference.lesson.measure':
      'Use a string to measure the edge of a lid, a plate and a coin. Then measure straight across through the middle: the diameter. Divide the circumference by the diameter. You always get a bit more than 3.',
    'geo.circle.circumference.lesson.pi':
      'This number is the same for every circle. It is called π (pi). We work with π = {pi}.',
    'geo.circle.circumference.lesson.formula':
      'So: circumference = π · diameter. If you only know the radius, double it first.',

    'geo.circle.area.prompt.circle-r':
      '{ctx, select, bed {A round flower bed has a radius of {len}.} pond {A round pond has a radius of {len}.} other {A circle has the radius {len}.}} What is the area? Use π = {pi}.',
    'geo.circle.area.prompt.circle-d':
      '{ctx, select, pizza {A round pizza has a diameter of {len}.} other {A circle has the diameter {len}.}} What is the area? Use π = {pi}.',
    'geo.circle.area.prompt.estimate':
      'A circle has the radius {len}. About how large is its area? π = {pi}.',
    'geo.circle.area.prompt.half':
      '{given, select, d {A semicircle has the diameter {len}.} other {A semicircle has the radius {len}.}} What is its area? Use π = {pi}.',
    'geo.circle.area.prompt.quarter':
      'A quarter circle has the radius {len}. What is its area? Use π = {pi}.',
    'geo.circle.area.prompt.ring':
      'A ring has the outer radius {R} and the inner radius {r}. What is the area of the ring? Use π = {pi}.',
    'geo.circle.area.prompt.arch':
      'The shape is a rectangle, {w} wide and {h} high, with a semicircle on top. What is its area? Use π = {pi}.',
    'geo.circle.area.prompt.r-from-a':
      'A circle has the area {a}. How long is the radius? Use π = {pi}.',
    'geo.circle.area.step.radius': 'The radius is half the diameter: {eq}.',
    'geo.circle.area.step.square': 'First work out radius times radius: {eq}.',
    'geo.circle.area.step.times': 'Then times π: {eq}.',
    'geo.circle.area.step.result': 'The area is {a}.',
    'geo.circle.area.step.estimate': 'The area is a bit more than 3 · radius · radius: {eq}.',
    'geo.circle.area.step.exact': 'Worked out exactly: {eq}.',
    'geo.circle.area.step.estimate-result': 'The closest is about {a}.',
    'geo.circle.area.step.part':
      '{part, select, half {The semicircle is half of it} other {The quarter circle is a quarter of it}}: {eq}.',
    'geo.circle.area.step.ring-outer': 'Area of the large circle: {eq}.',
    'geo.circle.area.step.ring-inner': 'Area of the small circle: {eq}.',
    'geo.circle.area.step.ring-minus': 'The ring is the large circle without the small one: {eq}.',
    'geo.circle.area.step.arch-rect': 'Area of the rectangle: {eq}.',
    'geo.circle.area.step.arch-half':
      'The semicircle is as wide as the rectangle; its radius is {r}. Area: {eq}.',
    'geo.circle.area.step.arch-sum': 'Together: {eq}.',
    'geo.circle.area.step.divide': 'Area = π · r · r. Backwards: r · r = area : π, so {eq}.',
    'geo.circle.area.step.root': 'Which number times itself gives {sq}? {eq}.',
    'geo.circle.area.step.result-r': 'The radius is {r}.',
    'geo.circle.area.hint.formula': 'Area = π · radius · radius.',
    'geo.circle.area.hint.radius': 'First halve the diameter: the radius is {r}.',
    'geo.circle.area.hint.square': 'First work out {r} · {r}, then times π.',
    'geo.circle.area.hint.estimate':
      'The area of a circle lies between 2 · r · r and 4 · r · r, a bit over 3 · r · r.',
    'geo.circle.area.hint.estimate-three': 'Work out 3 · {r} · {r}.',
    'geo.circle.area.hint.part':
      'First work out the area of the whole circle. {part, select, half {Then take half.} other {Then take a quarter.}}',
    'geo.circle.area.hint.ring': 'The ring is the large circle without the small circle.',
    'geo.circle.area.hint.ring-two':
      'Work out both circle areas and subtract the small one from the large one.',
    'geo.circle.area.hint.arch': 'Split the shape into a rectangle and a semicircle.',
    'geo.circle.area.hint.arch-parts':
      'The diameter of the semicircle is the width of the rectangle. Add the two areas.',
    'geo.circle.area.hint.backwards': 'Divide the area by π. That gives r · r.',
    'geo.circle.area.hint.root': 'Which number times itself gives {sq}?',
    'geo.circle.area.feedback.two-r':
      'You worked out 2 · π · r. That is the circumference. For the area, work out r · r, so {r} · {r}, then times π.',
    'geo.circle.area.feedback.diameter':
      'You put the diameter into the formula. The formula needs the radius: halve the diameter first.',
    'geo.circle.area.feedback.whole-circle':
      'That is the area of the whole circle. Only a part of it is asked for.',
    'geo.circle.area.feedback.whole-circle-arch':
      'You added a whole circle. Only a semicircle sits on the rectangle: take half the area of the circle.',
    'geo.circle.area.feedback.ring-difference':
      'You worked with the difference of the radii. Work out both circle areas on their own, then subtract.',
    'geo.circle.area.feedback.no-root':
      'The area divided by π gives r · r = {sq}, not yet r. Which number times itself gives {sq}?',
    'geo.circle.area.lesson.squares-outer':
      'Draw a square around the circle. Its side is the diameter, 2 · r. Its area is 4 · r · r.',
    'geo.circle.area.lesson.squares-inner':
      'The square inside the circle, standing on a corner, is half as large: 2 · r · r. The circle lies in between, a bit over 3 · r · r.',
    'geo.circle.area.lesson.squares-formula':
      'Exactly, the area is π · r · r. We work with π = {pi}.',
    'geo.circle.area.lesson.pizza-cut':
      'Cut a pizza into 16 slices. Lay them side by side, one tip up, the next tip down.',
    'geo.circle.area.lesson.pizza-rect':
      'You get almost a rectangle. It is as high as the radius r and as long as half the crust, π · r.',
    'geo.circle.area.lesson.pizza-formula':
      'Area of the rectangle: π · r times r. That is why the area of a circle is π · r · r.',

    'geo.circle.summary.h-parts': 'Radius and diameter',
    'geo.circle.summary.parts':
      'The radius r goes from the centre to the edge. The diameter d goes through the centre from edge to edge: d = 2 · r.',
    'geo.circle.summary.h-circumference': 'Circumference',
    'geo.circle.summary.c-rule':
      'For every circle the circumference is a bit more than 3 times the diameter. This number is called π; we work with π = {pi}.',
    'geo.circle.summary.c-math': 'C = \\pi \\cdot d = 2 \\cdot \\pi \\cdot r',
    'geo.circle.summary.c-back': 'Backwards: diameter = circumference : π.',
    'geo.circle.summary.h-area': 'Area',
    'geo.circle.summary.a-rule':
      'The area is π times radius times radius. If the diameter is given, halve it first.',
    'geo.circle.summary.a-math': 'A = \\pi \\cdot r \\cdot r = \\pi \\cdot r^2',
    'geo.circle.summary.a-picture':
      'The area of the circle lies between the two squares: between 2 · r · r and 4 · r · r.',
    'geo.circle.summary.parts-of-circle':
      'A semicircle has half the area, a quarter circle a quarter. The perimeter of a semicircle also includes the diameter.',
    'geo.circle.summary.check':
      'Check the unit: the circumference is a length (cm), the area is an area (cm²).',
    'geo.circle.word.centre': 'centre',
    'geo.circle.word.centre.meaning':
      'The point in the middle. All points on the edge are the same distance from it.',
    'geo.circle.word.radius': 'radius',
    'geo.circle.word.radius.meaning': 'The line from the centre to the edge.',
    'geo.circle.word.diameter': 'diameter',
    'geo.circle.word.diameter.meaning':
      'The line through the centre from edge to edge, twice as long as the radius.',
    'geo.circle.word.circumference': 'circumference',
    'geo.circle.word.circumference.meaning': 'The length of the edge of a circle.',
    'geo.circle.word.pi': 'pi (π)',
    'geo.circle.word.pi.meaning': 'Circumference divided by diameter, about 3.14 for every circle.',
    'geo.circle.word.semicircle': 'semicircle',
    'geo.circle.word.semicircle.meaning': 'A circle cut in half along a diameter.',
    'geo.circle.word.ring': 'ring',
    'geo.circle.word.ring.meaning': 'The area between two circles with the same centre.',

    'geo.circle.use.everyday': 'In everyday life',
    'geo.circle.use.pizza':
      'Is one pizza of 30 cm diameter more than two pizzas of 20 cm? The large one has about 706.5 cm², the two small ones together 628 cm². The large one is more.',
    'geo.circle.use.pizza.slider': 'Diameter (cm)',
    'geo.circle.use.pizza.area': 'Area',
    'geo.circle.use.bike':
      'A bicycle wheel has a diameter of 70 cm. With every turn the bike moves forward by the circumference, about 2.2 m. In 100 turns that is about 220 m.',
    'geo.circle.use.bike.slider': 'Turns',
    'geo.circle.use.bike.distance': 'Distance',
    'geo.circle.use.garden.who': 'A gardener in landscaping (EFZ)',
    'geo.circle.use.garden':
      'She lays out a round flower bed with a radius of 1.5 m. For the lawn edging she needs the circumference, about 9.42 m; for the soil the area, about 7.07 m².',
    'geo.circle.use.garden.slider': 'Radius (m)',
    'geo.circle.use.garden.edge': 'Lawn edging',
    'geo.circle.use.garden.area': 'Area',
    'geo.circle.use.table.who': 'A carpenter (Schreiner EFZ)',
    'geo.circle.use.table':
      'A round table top of 1.2 m diameter gets an edge band. He works out the circumference, about 3.77 m, and cuts a little more.',
    'geo.circle.use.table.slider': 'Diameter (m)',
    'geo.circle.use.table.band': 'Edge band',
    'geo.circle.use.lathe.who': 'A polymechanic (EFZ)',
    'geo.circle.use.lathe':
      'On the lathe a workpiece of 40 mm diameter turns. With every turn its edge passes the tool by about 125.6 mm. From this she works out how fast it may turn.',
    'geo.circle.use.lathe.slider': 'Diameter (mm)',
    'geo.circle.use.lathe.turn': 'Distance per turn',
  },
  rm: {
    'geo.circle.unit.cm': 'cm',
    'geo.circle.unit.cm.spoken': 'centimeters',
    'geo.circle.unit.m': 'm',
    'geo.circle.unit.m.spoken': 'meters',
    'geo.circle.unit.cm2': 'cm²',
    'geo.circle.unit.cm2.spoken': 'centimeters quadrat',
    'geo.circle.unit.m2': 'm²',
    'geo.circle.unit.m2.spoken': 'meters quadrat',
    'geo.circle.about': 'var {v}',

    'geo.circle.circumference.prompt.from-d':
      '{ctx, select, plate {In taglier ha in diameter da {d}.} table {Ina maisa rotunda ha in diameter da {d}.} bed {In letg da flurs rotund ha in diameter da {d}.} other {In rudi ha il diameter {d}.}} Quant lunga è la circumferenza? Quinta cun π = {pi}.',
    'geo.circle.circumference.prompt.from-r':
      '{ctx, select, table {Ina platta da maisa rotunda ha in radius da {r}.} bed {In letg da flurs rotund ha in radius da {r}.} pond {In lai rotund ha in radius da {r}.} other {In rudi ha il radius {r}.}} Quant lunga è la circumferenza? Quinta cun π = {pi}.',
    'geo.circle.circumference.prompt.estimate':
      'In rudi ha il diameter {d}. Var quant lunga è sia circumferenza? I vala π = {pi}.',
    'geo.circle.circumference.prompt.to-d':
      '{ctx, select, wheel {Ina roda da velo ha ina circumferenza da {c}.} trunk {In bist da planta ha ina circumferenza da {c}.} other {In rudi ha la circumferenza {c}.}} Quant grond è il diameter? Quinta cun π = {pi}.',
    'geo.circle.circumference.prompt.semicircle':
      'In mez rudi ha il diameter {d}. Quant lunga è sia circumferenza, pia artg e diameter ensemen? Quinta cun π = {pi}.',
    'geo.circle.circumference.prompt.rolling':
      'Ina roda da velo ha in diameter da {d}. Quants meters fa il velo cun {turns} rotaziuns da la roda? Quinta cun π = {pi}.',
    'geo.circle.circumference.step.diameter': 'Il diameter è {d}.',
    'geo.circle.circumference.step.radius': 'Il radius è dà. Il diameter è dubel uschè lung: {eq}.',
    'geo.circle.circumference.step.times': 'Circumferenza = π · diameter: {eq}.',
    'geo.circle.circumference.step.result': 'La circumferenza è {c}.',
    'geo.circle.circumference.step.estimate':
      'La circumferenza è in pau dapli che 3 giadas il diameter: {eq}.',
    'geo.circle.circumference.step.exact': 'Quintà exactamain: {eq}.',
    'geo.circle.circumference.step.estimate-result': 'Il pli datiers è var {c}.',
    'geo.circle.circumference.step.backwards':
      'Circumferenza = π · diameter. Enavos: diameter = circumferenza : π.',
    'geo.circle.circumference.step.divide': 'Dividescha: {eq}.',
    'geo.circle.circumference.step.check': 'Cuntrolla: {eq}.',
    'geo.circle.circumference.step.result-d': 'Il diameter è {d}.',
    'geo.circle.circumference.step.arc': 'L’artg è la mesa circumferenza dal rudi: {eq}.',
    'geo.circle.circumference.step.plus-diameter': 'Latiers vegn il diameter: {eq}.',
    'geo.circle.circumference.step.one-turn':
      'Cun ina rotaziun rodla la roda sia circumferenza: {eq}, pia {c}.',
    'geo.circle.circumference.step.turns': 'Cun {turns} rotaziuns: {eq}.',
    'geo.circle.circumference.step.to-metres': '{cm} èn {m}.',
    'geo.circle.circumference.hint.formula': 'Circumferenza = π · diameter.',
    'geo.circle.circumference.hint.times': 'Quinta π · {d}.',
    'geo.circle.circumference.hint.radius': 'Il radius è {r}. Il diameter è dubel uschè lung.',
    'geo.circle.circumference.hint.estimate':
      'π è in pau dapli che 3. La circumferenza è pia in pau dapli che 3 giadas il diameter.',
    'geo.circle.circumference.hint.estimate-three': 'Quinta 3 · {d}.',
    'geo.circle.circumference.hint.backwards':
      'Circumferenza = π · diameter. Tge dumber giada π dat la circumferenza?',
    'geo.circle.circumference.hint.divide': 'Dividescha la circumferenza tras π.',
    'geo.circle.circumference.hint.semicircle':
      'L’ur dal mez rudi ha duas parts: l’artg ed il diameter.',
    'geo.circle.circumference.hint.semicircle-parts':
      'L’artg è la mesa circumferenza dal rudi. Fa plus il diameter.',
    'geo.circle.circumference.hint.rolling':
      'Cun ina rotaziun va il velo enavant per la circumferenza da la roda.',
    'geo.circle.circumference.hint.metres': '100 cm èn 1 m.',
    'geo.circle.circumference.feedback.radius-as-diameter':
      'Ti has multiplitgà π cun il radius. Per la circumferenza dovras ti il diameter: El è dubel uschè lung sco il radius.',
    'geo.circle.circumference.feedback.diameter-doubled':
      'Ti has dublà il diameter. Circumferenza = π · diameter; dublar stos ti mo il radius.',
    'geo.circle.circumference.feedback.area-formula':
      'Quai è la formla per la surfatscha. La circumferenza è ina lunghezza: π · diameter.',
    'geo.circle.circumference.feedback.inverse-times':
      'Ti has multiplitgà cun π. Il diameter è pli curt che la circumferenza {c}: var in terz da quella. Dividescha tras π.',
    'geo.circle.circumference.feedback.arc-only':
      'Quai è mo l’artg. Tar la circumferenza dal mez rudi tutga er l’ur dretg, il diameter.',
    'geo.circle.circumference.lesson.measure':
      'Mesira cun ina cordella l’ur d’in cuvertgel, d’in taglier e d’ina munaida. Mesira lura tras il center: il diameter. Dividescha la circumferenza tras il diameter. I dat adina in pau dapli che 3.',
    'geo.circle.circumference.lesson.pi':
      'Quest dumber è il medem tar mintga rudi. El sa numna π (pi). Nus quintain cun π = {pi}.',
    'geo.circle.circumference.lesson.formula':
      'Pia: circumferenza = π · diameter. Sche ti enconuschas mo il radius, dubla el l’emprim.',

    'geo.circle.area.prompt.circle-r':
      '{ctx, select, bed {In letg da flurs rotund ha in radius da {len}.} pond {In lai rotund ha in radius da {len}.} other {In rudi ha il radius {len}.}} Quant gronda è la surfatscha? Quinta cun π = {pi}.',
    'geo.circle.area.prompt.circle-d':
      '{ctx, select, pizza {Ina pizza rotunda ha in diameter da {len}.} other {In rudi ha il diameter {len}.}} Quant gronda è la surfatscha? Quinta cun π = {pi}.',
    'geo.circle.area.prompt.estimate':
      'In rudi ha il radius {len}. Var quant gronda è sia surfatscha? I vala π = {pi}.',
    'geo.circle.area.prompt.half':
      '{given, select, d {In mez rudi ha il diameter {len}.} other {In mez rudi ha il radius {len}.}} Quant gronda è sia surfatscha? Quinta cun π = {pi}.',
    'geo.circle.area.prompt.quarter':
      'In quart rudi ha il radius {len}. Quant gronda è sia surfatscha? Quinta cun π = {pi}.',
    'geo.circle.area.prompt.ring':
      'In rudi annular ha dadora il radius {R} e dadens il radius {r}. Quant gronda è la surfatscha dal rudi annular? Quinta cun π = {pi}.',
    'geo.circle.area.prompt.arch':
      'La figura è in rectangul, {w} lad e {h} aut, cun in mez rudi sisur. Quant gronda è sia surfatscha? Quinta cun π = {pi}.',
    'geo.circle.area.prompt.r-from-a':
      'In rudi ha la surfatscha {a}. Quant grond è il radius? Quinta cun π = {pi}.',
    'geo.circle.area.step.radius': 'Il radius è la mesadad dal diameter: {eq}.',
    'geo.circle.area.step.square': 'Quinta l’emprim radius giada radius: {eq}.',
    'geo.circle.area.step.times': 'Lura giada π: {eq}.',
    'geo.circle.area.step.result': 'La surfatscha è {a}.',
    'geo.circle.area.step.estimate': 'La surfatscha è in pau dapli che 3 · radius · radius: {eq}.',
    'geo.circle.area.step.exact': 'Quintà exactamain: {eq}.',
    'geo.circle.area.step.estimate-result': 'Il pli datiers è var {a}.',
    'geo.circle.area.step.part':
      '{part, select, half {Il mez rudi è la mesadad da quai} other {Il quart rudi è in quart da quai}}: {eq}.',
    'geo.circle.area.step.ring-outer': 'Surfatscha dal grond rudi: {eq}.',
    'geo.circle.area.step.ring-inner': 'Surfatscha dal pitschen rudi: {eq}.',
    'geo.circle.area.step.ring-minus': 'Il rudi annular è il grond rudi senza il pitschen: {eq}.',
    'geo.circle.area.step.arch-rect': 'Surfatscha dal rectangul: {eq}.',
    'geo.circle.area.step.arch-half':
      'Il mez rudi è uschè lad sco il rectangul; ses radius è {r}. Surfatscha: {eq}.',
    'geo.circle.area.step.arch-sum': 'Ensemen: {eq}.',
    'geo.circle.area.step.divide':
      'Surfatscha = π · r · r. Enavos: r · r = surfatscha : π, pia {eq}.',
    'geo.circle.area.step.root': 'Tge dumber giada sasez dat {sq}? {eq}.',
    'geo.circle.area.step.result-r': 'Il radius è {r}.',
    'geo.circle.area.hint.formula': 'Surfatscha = π · radius · radius.',
    'geo.circle.area.hint.radius': 'Fa l’emprim la mesadad dal diameter: Il radius è {r}.',
    'geo.circle.area.hint.square': 'Quinta l’emprim {r} · {r}, lura giada π.',
    'geo.circle.area.hint.estimate':
      'La surfatscha dal rudi è tranter 2 · r · r e 4 · r · r, in pau dapli che 3 · r · r.',
    'geo.circle.area.hint.estimate-three': 'Quinta 3 · {r} · {r}.',
    'geo.circle.area.hint.part':
      'Quinta l’emprim la surfatscha dal rudi entir. {part, select, half {Lura prenda la mesadad.} other {Lura prenda in quart.}}',
    'geo.circle.area.hint.ring': 'Il rudi annular è il grond rudi senza il pitschen rudi.',
    'geo.circle.area.hint.ring-two':
      'Quinta omaduas surfatschas e subtrahescha la pitschna da la gronda.',
    'geo.circle.area.hint.arch': 'Parta la figura en in rectangul ed in mez rudi.',
    'geo.circle.area.hint.arch-parts':
      'Il diameter dal mez rudi è la ladezza dal rectangul. Fa plus cun las duas surfatschas.',
    'geo.circle.area.hint.backwards': 'Dividescha la surfatscha tras π. Quai dat r · r.',
    'geo.circle.area.hint.root': 'Tge dumber giada sasez dat {sq}?',
    'geo.circle.area.feedback.two-r':
      'Ti has quintà 2 · π · r. Quai è la circumferenza. Per la surfatscha quintas ti r · r, pia {r} · {r}, e lura giada π.',
    'geo.circle.area.feedback.diameter':
      'Ti has mess il diameter en la formla. La formla dovra il radius: Fa l’emprim la mesadad dal diameter.',
    'geo.circle.area.feedback.whole-circle':
      'Quai è la surfatscha dal rudi entir. Dumandà è mo ina part da quai.',
    'geo.circle.area.feedback.whole-circle-arch':
      'Ti has fatg plus in rudi entir. Sin il rectangul è mo in mez rudi: Prenda la mesadad da la surfatscha dal rudi.',
    'geo.circle.area.feedback.ring-difference':
      'Ti has quintà cun la differenza dals radius. Quinta omaduas surfatschas separadamain e subtrahescha lura.',
    'geo.circle.area.feedback.no-root':
      'La surfatscha tras π dat r · r = {sq}, anc betg r. Tge dumber giada sasez dat {sq}?',
    'geo.circle.area.lesson.squares-outer':
      'Dissegna in quadrat enturn il rudi. Sia vart è il diameter, pia 2 · r. Sia surfatscha è 4 · r · r.',
    'geo.circle.area.lesson.squares-inner':
      'Il quadrat en il rudi, mess sin ina piz, è mez uschè grond: 2 · r · r. Il rudi è tranter quels dus, in pau dapli che 3 · r · r.',
    'geo.circle.area.lesson.squares-formula':
      'Exactamain è la surfatscha π · r · r. Nus quintain cun π = {pi}.',
    'geo.circle.area.lesson.pizza-cut':
      'Taglia ina pizza en 16 tocs. Metta els in sper l’auter, alternond cun la piz ensi ed engiu.',
    'geo.circle.area.lesson.pizza-rect':
      'I dat quasi in rectangul. El è uschè aut sco il radius r ed uschè lung sco il mez ur, pia π · r.',
    'geo.circle.area.lesson.pizza-formula':
      'Surfatscha dal rectangul: π · r giada r. Perquai è la surfatscha dal rudi π · r · r.',

    'geo.circle.summary.h-parts': 'Radius e diameter',
    'geo.circle.summary.parts':
      'Il radius r va dal center fin a l’ur. Il diameter d va tras il center dad ur ad ur: d = 2 · r.',
    'geo.circle.summary.h-circumference': 'Circumferenza',
    'geo.circle.summary.c-rule':
      'Tar mintga rudi è la circumferenza in pau dapli che 3 giadas il diameter. Quest dumber sa numna π; nus quintain cun π = {pi}.',
    'geo.circle.summary.c-math': 'C = \\pi \\cdot d = 2 \\cdot \\pi \\cdot r',
    'geo.circle.summary.c-back': 'Enavos: diameter = circumferenza : π.',
    'geo.circle.summary.h-area': 'Surfatscha',
    'geo.circle.summary.a-rule':
      'La surfatscha è π giada radius giada radius. Sch’il diameter è dà, fa l’emprim la mesadad.',
    'geo.circle.summary.a-math': 'A = \\pi \\cdot r \\cdot r = \\pi \\cdot r^2',
    'geo.circle.summary.a-picture':
      'La surfatscha dal rudi è tranter ils dus quadrats: tranter 2 · r · r e 4 · r · r.',
    'geo.circle.summary.parts-of-circle':
      'In mez rudi ha la mesa surfatscha, in quart rudi in quart. Tar la circumferenza d’in mez rudi tutga er il diameter.',
    'geo.circle.summary.check':
      'Cuntrolla l’unitad: La circumferenza è ina lunghezza (cm), la surfatscha ina surfatscha (cm²).',
    'geo.circle.word.centre': 'center',
    'geo.circle.word.centre.meaning':
      'Il punct en il mez. Tut ils puncts da l’ur èn tuttina lunsch davent.',
    'geo.circle.word.radius': 'radius',
    'geo.circle.word.radius.meaning': 'La distanza dal center fin a l’ur.',
    'geo.circle.word.diameter': 'diameter',
    'geo.circle.word.diameter.meaning':
      'La distanza tras il center dad ur ad ur, dubel uschè lunga sco il radius.',
    'geo.circle.word.circumference': 'circumferenza',
    'geo.circle.word.circumference.meaning': 'La lunghezza da l’ur dal rudi.',
    'geo.circle.word.pi': 'dumber π (pi)',
    'geo.circle.word.pi.meaning': 'Circumferenza tras diameter, tar mintga rudi var 3.14.',
    'geo.circle.word.semicircle': 'mez rudi',
    'geo.circle.word.semicircle.meaning': 'In rudi partì en dus lung in diameter.',
    'geo.circle.word.ring': 'rudi annular',
    'geo.circle.word.ring.meaning': 'La surfatscha tranter dus rudis cun il medem center.',

    'geo.circle.use.everyday': 'En il mintgadi',
    'geo.circle.use.pizza':
      'È ina pizza cun 30 cm diameter dapli che duas pizzas cun 20 cm? La gronda ha var 706.5 cm², las duas pitschnas ensemen 628 cm². La gronda è dapli.',
    'geo.circle.use.pizza.slider': 'Diameter (cm)',
    'geo.circle.use.pizza.area': 'Surfatscha',
    'geo.circle.use.bike':
      'Ina roda da velo ha 70 cm diameter. Cun mintga rotaziun va il velo enavant per la circumferenza, var 2.2 m. Cun 100 rotaziuns èn quai var 220 m.',
    'geo.circle.use.bike.slider': 'Rotaziuns',
    'geo.circle.use.bike.distance': 'Distanza',
    'geo.circle.use.garden.who': 'Giardiniera EFZ, iertaria e cuntrada',
    'geo.circle.use.garden':
      'Ella fa in letg da flurs rotund cun 1.5 m radius. Per l’ur dal pastg dovra ella la circumferenza, var 9.42 m; per la terra la surfatscha, var 7.07 m².',
    'geo.circle.use.garden.slider': 'Radius (m)',
    'geo.circle.use.garden.edge': 'Ur dal pastg',
    'geo.circle.use.garden.area': 'Surfatscha',
    'geo.circle.use.table.who': 'Scrinari EFZ',
    'geo.circle.use.table':
      'Ina platta da maisa rotunda cun 1.2 m diameter survegn in bindel d’ur. El quinta la circumferenza: var 3.77 m, e taglia in pau dapli.',
    'geo.circle.use.table.slider': 'Diameter (m)',
    'geo.circle.use.table.band': 'Bindel d’ur',
    'geo.circle.use.lathe.who': 'Polimecanicra EFZ',
    'geo.circle.use.lathe':
      'Al turn sa volva in toc da lavur cun 40 mm diameter. Cun mintga rotaziun passa ses ur var 125.6 mm sper l’utensil. Ord quai quinta ella, quant svelt ch’ella dastga volver.',
    'geo.circle.use.lathe.slider': 'Diameter (mm)',
    'geo.circle.use.lathe.turn': 'Via per rotaziun',
  },
}
