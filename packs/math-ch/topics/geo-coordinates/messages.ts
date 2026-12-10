/**
 * Messages of geo.coordinates (CLAUDE.md: never ß; French NNBSP before ? ! ; and NBSP before :).
 * Points are written in the school notation of each language: P(3|5), P(3 ; 5), P(3; 5), P(3, 5).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

/** A point in the French school notation: (2 ; 3) with a narrow no-break space before the semicolon. */
const FR = (x: string | number, y: string | number) => `(${x}${NNBSP}; ${y})`

export const messages: Messages = {
  'de-CH': {
    'geo.coord.pt': '({x}|{y})',
    'geo.coord.pt.spoken': 'x {x}, y {y}',
    'geo.coord.pt-named': '{label}({x}|{y})',
    'geo.coord.pt-named.spoken': '{label} mit x {x} und y {y}',
    'geo.coord.read1.prompt.read': 'Welche Koordinaten hat der Punkt P?',
    'geo.coord.read4.prompt.read': 'Welche Koordinaten hat der Punkt P?',
    'geo.coord.prompt.pick': 'Welcher Punkt hat die Koordinaten {p}?',
    'geo.coord.read4.prompt.quadrant': 'In welchem Quadranten liegt {p}?',
    'geo.coord.read4.prompt.reflect-x':
      'Spiegle {p} an der x-Achse. Welche Koordinaten hat der Bildpunkt P′?',
    'geo.coord.read4.prompt.reflect-y':
      'Spiegle {p} an der y-Achse. Welche Koordinaten hat der Bildpunkt P′?',
    'geo.coord.shapes.prompt.rectangle':
      'ABCD ist ein Rechteck mit {a}, {b} und {c}. Welche Koordinaten hat D?',
    'geo.coord.shapes.prompt.square':
      'ABCD ist ein Quadrat mit {a}, {b} und {c}. Welche Koordinaten hat D?',
    'geo.coord.shapes.prompt.parallelogram':
      'ABCD ist ein Parallelogramm mit {a}, {b} und {c}. Welche Koordinaten hat D?',
    'geo.coord.shapes.prompt.length': 'Wie lang ist die Strecke von {a} bis {b}?',
    'geo.coord.shapes.prompt.area':
      'Ein Rechteck hat die Eckpunkte {a}, {b}, {c} und {d}. Wie gross ist seine Fläche?',
    'geo.coord.unit.length': 'Einheiten',
    'geo.coord.unit.area': 'Häuschen',
    'geo.coord.quadrant.I': 'Quadrant I',
    'geo.coord.quadrant.II': 'Quadrant II',
    'geo.coord.quadrant.III': 'Quadrant III',
    'geo.coord.quadrant.IV': 'Quadrant IV',
    'geo.coord.quadrant.axis': 'auf einer Achse',

    'geo.coord.step.scale':
      'Achtung: Ein Häuschen ist hier {s} breit. Lies die Zahlen an den Achsen ab, zähle nicht die Häuschen.',
    'geo.coord.step.walk-right':
      'Starte im Ursprung und gehe auf der x-Achse nach rechts bis {x}. Also ist x = {x}.',
    'geo.coord.step.walk-left':
      'Starte im Ursprung und gehe auf der x-Achse nach links bis {x}. Links vom Ursprung sind die Zahlen negativ: x = {x}.',
    'geo.coord.step.walk-none':
      '{label} liegt auf der y-Achse: Du gehst nicht nach rechts oder links. Also ist x = 0.',
    'geo.coord.step.climb-up': 'Klettere dann nach oben bis zu {label}. Also ist y = {y}.',
    'geo.coord.step.climb-down':
      'Steige dann nach unten bis zu {label}. Unter dem Ursprung sind die Zahlen negativ: y = {y}.',
    'geo.coord.step.climb-none':
      '{label} liegt auf der x-Achse: Du kletterst nicht. Also ist y = 0.',
    'geo.coord.step.place': 'Suche den Punkt {p}: zuerst gehen, dann klettern.',
    'geo.coord.step.found': 'Dort liegt {p}.',
    'geo.coord.step.sign-x':
      '{side, select, right {x = {x} ist positiv: Der Punkt liegt rechts von der y-Achse.} left {x = {x} ist negativ: Der Punkt liegt links von der y-Achse.} other {x = 0: Der Punkt liegt auf der y-Achse.}}',
    'geo.coord.step.sign-y':
      '{side, select, above {y = {y} ist positiv: Der Punkt liegt über der x-Achse.} below {y = {y} ist negativ: Der Punkt liegt unter der x-Achse.} other {y = 0: Der Punkt liegt auf der x-Achse.}}',
    'geo.coord.step.quadrant':
      '{q, select, axis {Ein Punkt auf einer Achse liegt in keinem Quadranten.} other {Also liegt der Punkt im Quadranten {q}.}}',
    'geo.coord.step.reflect-x':
      'Beim Spiegeln an der x-Achse springt der Punkt nach oben oder unten auf die andere Seite der x-Achse.',
    'geo.coord.step.reflect-y':
      'Beim Spiegeln an der y-Achse springt der Punkt nach links oder rechts auf die andere Seite der y-Achse.',
    'geo.coord.step.reflect-x-keep': 'Er bleibt gleich weit rechts oder links: x bleibt {x}.',
    'geo.coord.step.reflect-y-keep': 'Er bleibt gleich hoch: y bleibt {y}.',
    'geo.coord.step.reflect-x-change':
      'Der Abstand zur x-Achse bleibt gleich, aber auf der anderen Seite: Aus y = {y} wird y = {y2}.',
    'geo.coord.step.reflect-y-change':
      'Der Abstand zur y-Achse bleibt gleich, aber auf der anderen Seite: Aus x = {x} wird x = {x2}.',
    'geo.coord.step.rect-sides':
      'Die Seiten des Rechtecks liegen parallel zu den Achsen. D ist der Nachbar von A und von C.',
    'geo.coord.step.copy-x':
      'D liegt genau über oder unter {from}: D hat dasselbe x wie {from}, also x = {x}.',
    'geo.coord.step.copy-y':
      'D liegt gleich hoch wie {from}: D hat dasselbe y wie {from}, also y = {y}.',
    'geo.coord.step.parallel':
      '{shape, select, square {Im Quadrat ABCD} other {Im Parallelogramm ABCD}} ist die Seite CD parallel und gleich lang wie BA. Du machst von C aus denselben Schritt wie von B nach A.',
    'geo.coord.step.move': 'Von B nach A ändert sich x um {dx} und y um {dy}.',
    'geo.coord.step.same-move': 'Derselbe Schritt von C aus: x: {ex}, y: {ey}.',
    'geo.coord.step.same-y': 'Beide Punkte haben y = {y}: Die Strecke ist waagrecht.',
    'geo.coord.step.same-x': 'Beide Punkte haben x = {x}: Die Strecke ist senkrecht.',
    'geo.coord.step.diff-x': 'Länge = grösseres x minus kleineres x: {eq}',
    'geo.coord.step.diff-y': 'Länge = grösseres y minus kleineres y: {eq}',
    'geo.coord.step.across':
      'Die Strecke geht über die Null: von {lo} bis 0 sind es {a}, von 0 bis {hi} sind es {hi}. Zusammen {len}.',
    'geo.coord.step.length-result': 'Die Strecke ist {len} Einheiten lang.',
    'geo.coord.step.width': 'Breite = grösstes x minus kleinstes x: {eq}',
    'geo.coord.step.height': 'Höhe = grösstes y minus kleinstes y: {eq}',
    'geo.coord.step.area': 'Fläche = Breite mal Höhe: {eq} Häuschen.',

    'geo.coord.hint.on-y-axis':
      'x = 0: Du gehst gar nicht nach rechts oder links. Der Punkt liegt auf der y-Achse.',
    'geo.coord.feedback.across-zero-area':
      'Eine Seite geht über die Null. Zähle beide Teile zusammen: auf der einen Seite von 0 und auf der anderen.',
    'geo.coord.feedback.count-points-area':
      'Du hast die Gitterpunkte gezählt. Eine Seite ist so lang wie die Zahl der Schritte, eins weniger als die Punkte.',
    'geo.coord.hint.walk-climb':
      'Erst gehen, dann klettern: Die erste Zahl ist x (nach rechts oder links), die zweite ist y (nach oben oder unten).',
    'geo.coord.hint.read-x': 'Geh vom Ursprung auf der x-Achse bis unter P. Dort steht x = {x}.',
    'geo.coord.hint.place-x': 'Geh vom Ursprung auf der x-Achse bis {x}. Klettere erst dann.',
    'geo.coord.hint.scale':
      'Schau die Zahlen an den Achsen an: Ein Häuschen ist {s} breit, nicht 1.',
    'geo.coord.hint.signs': 'Links vom Ursprung ist x negativ, unter dem Ursprung ist y negativ.',
    'geo.coord.hint.quadrant-signs':
      'Schau nur die Vorzeichen an: Ist x positiv oder negativ? Und y?',
    'geo.coord.hint.quadrant-order':
      'Quadrant I ist rechts oben. Dann geht es im Gegenuhrzeigersinn: II links oben, III links unten, IV rechts unten.',
    'geo.coord.hint.reflect-draw':
      'Zeichne P und die Spiegelachse. Wohin springt P auf der anderen Seite?',
    'geo.coord.hint.reflect-x':
      'An der x-Achse spiegeln: x bleibt gleich, y bekommt das andere Vorzeichen.',
    'geo.coord.hint.reflect-y':
      'An der y-Achse spiegeln: y bleibt gleich, x bekommt das andere Vorzeichen.',
    'geo.coord.hint.draw-shape': 'Geh im Bild der Reihe nach A, B, C, D um die Figur herum.',
    'geo.coord.hint.rect-copy':
      'D ist der Nachbar von A und von C: Von einem nimmst du x, vom anderen y.',
    'geo.coord.hint.move': 'Von C nach D gehst du gleich wie von B nach A.',
    'geo.coord.hint.same-coord':
      'Welche Koordinate ist bei beiden Punkten gleich? Dann zählt nur die andere.',
    'geo.coord.hint.count-squares':
      'Zeichne die Punkte und zähle die Häuschen dazwischen, nicht die Linien.',
    'geo.coord.hint.area-sides':
      'Bestimme zuerst die Breite (aus den x-Werten) und die Höhe (aus den y-Werten).',

    'geo.coord.feedback.swapped':
      'Du hast x und y vertauscht. Zuerst kommt x (gehen), dann y (klettern).',
    'geo.coord.feedback.counted-lines':
      'Du bist eins zu weit gekommen. Der Ursprung ist 0, nicht 1: Zähle die Schritte, nicht die Linien.',
    'geo.coord.feedback.step-ignored':
      'Du hast Häuschen gezählt. Hier ist ein Häuschen mehr als 1 breit: Lies die Zahl an der Achse ab.',
    'geo.coord.feedback.sign-lost':
      'Die Abstände stimmen, aber ein Minus fehlt. Links vom Ursprung und unter dem Ursprung sind die Zahlen negativ.',
    'geo.coord.feedback.one-sign':
      'Das Minus steht bei der falschen Zahl. Lies jede Achse für sich ab, mit ihrem eigenen Vorzeichen.',
    'geo.coord.feedback.mirror-wrong-axis-x':
      'Du hast an der y-Achse gespiegelt. An der x-Achse springt der Punkt nach oben oder unten: x bleibt gleich.',
    'geo.coord.feedback.mirror-wrong-axis-y':
      'Du hast an der x-Achse gespiegelt. An der y-Achse springt der Punkt nach links oder rechts: y bleibt gleich.',
    'geo.coord.feedback.vertex-order':
      'Dein Punkt macht die Figur ABDC. Geh der Reihe nach um die Figur: Nach C kommt D, und D ist wieder neben A.',
    'geo.coord.feedback.across-zero':
      'Die Strecke geht über die Null. Zähle beide Teile zusammen: links von 0 und rechts von 0.',
    'geo.coord.feedback.count-points':
      'Du hast die Gitterpunkte gezählt. Die Länge ist die Zahl der Schritte dazwischen, das ist eins weniger.',

    'geo.coord.lesson.walk.explain':
      'Ein Koordinatensystem hat zwei Achsen: die x-Achse liegt, die y-Achse steht. Sie kreuzen sich im Ursprung O(0|0). Um P zu erreichen, gehst du zuerst nach rechts, dann kletterst du hoch.',
    'geo.coord.lesson.walk.rule':
      'Erst gehen, dann klettern: P(3|5) heisst 3 nach rechts, dann 5 nach oben. x kommt vor y, wie im Alphabet.',
    'geo.coord.lesson.order.explain':
      'Hier siehst du A(3|5) und B(5|3). Es sind dieselben Zahlen, aber zwei verschiedene Orte. Darum ist die Reihenfolge fest: immer zuerst x.',
    'geo.coord.lesson.order.lines':
      'Du kannst dir die Achsen als zwei Zahlenstrahlen vorstellen: einer liegt, einer steht. Ein Punkt hat auf jedem eine Zahl.',
    'geo.coord.lesson.quadrants.explain':
      'Die Achsen gehen auch unter null weiter, wie bei einem Thermometer. Links vom Ursprung ist x negativ, unter dem Ursprung ist y negativ.',
    'geo.coord.lesson.quadrants.names':
      'Die Achsen teilen die Ebene in vier Quadranten: I rechts oben, II links oben, III links unten, IV rechts unten. A(4|2) liegt in I, B(−3|4) in II, C(−5|−2) in III, D(2|−4) in IV.',
    'geo.coord.lesson.corner.explain':
      'Bei einem Rechteck mit Seiten parallel zu den Achsen nimmst du für das vierte Eck das x vom einen Nachbarn und das y vom anderen.',
    'geo.coord.lesson.corner.move':
      'Bei einem Parallelogramm ABCD ist der Schritt von B nach A gleich wie der Schritt von C nach D.',

    'geo.coordinates.summary.h-plane': 'Das Koordinatensystem',
    'geo.coordinates.summary.plane':
      'Zwei Zahlenstrahlen kreuzen sich rechtwinklig im Ursprung O(0|0): die x-Achse waagrecht, die y-Achse senkrecht. Jeder Punkt hat genau ein Paar Koordinaten.',
    'geo.coordinates.summary.order':
      'Zuerst x, dann y: erst gehen, dann klettern. (3|5) und (5|3) sind verschiedene Punkte.',
    'geo.coordinates.summary.walk-picture': 'P(3|5): 3 nach rechts, dann 5 nach oben.',
    'geo.coordinates.summary.axes':
      'Ein Punkt auf der x-Achse hat y = 0, zum Beispiel (4|0). Ein Punkt auf der y-Achse hat x = 0, zum Beispiel (0|2).',
    'geo.coordinates.summary.h-quadrants': 'Vier Quadranten',
    'geo.coordinates.summary.quadrants':
      'Links vom Ursprung ist x negativ, unter dem Ursprung ist y negativ. Die Vorzeichen sagen, in welchem Quadranten ein Punkt liegt.',
    'geo.coordinates.summary.quadrants-picture':
      'I rechts oben (+|+), II links oben (−|+), III links unten (−|−), IV rechts unten (+|−).',
    'geo.coordinates.summary.h-shapes': 'Figuren und Längen',
    'geo.coordinates.summary.length':
      'Haben zwei Punkte dasselbe y, ist die Strecke waagrecht. Ihre Länge ist das grössere x minus das kleinere x, auch über die Null.',
    'geo.coordinates.summary.fourth':
      'Viertes Eck eines Parallelogramms ABCD: Von C aus machst du denselben Schritt wie von B nach A.',
    'geo.coordinates.summary.word.system': 'Koordinatensystem',
    'geo.coordinates.summary.word.system.meaning':
      'Zwei Achsen, die sich im Ursprung rechtwinklig kreuzen.',
    'geo.coordinates.summary.word.origin': 'Ursprung',
    'geo.coordinates.summary.word.origin.meaning': 'Der Punkt O(0|0), wo sich die Achsen kreuzen.',
    'geo.coordinates.summary.word.coordinates': 'Koordinaten',
    'geo.coordinates.summary.word.coordinates.meaning':
      'Das Zahlenpaar eines Punktes: zuerst die x-Koordinate, dann die y-Koordinate.',
    'geo.coordinates.summary.word.quadrant': 'Quadrant',
    'geo.coordinates.summary.word.quadrant.meaning':
      'Eines der vier Felder, in die die Achsen die Ebene teilen.',
    'geo.coordinates.summary.word.vertex': 'Eckpunkt',
    'geo.coordinates.summary.word.vertex.meaning':
      'Eine Ecke einer Figur, zum Beispiel A von ABCD.',

    'geo.coordinates.use.everyday': 'Eine Schülerin',
    'geo.coordinates.use.cinema':
      'Auf dem Kinoticket steht Reihe 7, Platz 12. Zwei Zahlen bestimmen einen Platz, und die Reihenfolge zählt: Reihe 12, Platz 7 ist ein anderer Sitz.',
    'geo.coordinates.use.hiker.who': 'Ein Wanderer',
    'geo.coordinates.use.hiker':
      'Auf der Schweizer Landeskarte steht neben jeder Hütte ein Koordinatenpaar: zuerst der Wert nach Osten, dann der Wert nach Norden. Der Nullpunkt liegt weit weg, darum sind die Zahlen gross: Bern liegt ungefähr bei {e} | {n} (in Metern).',
    'geo.coordinates.use.cnc.who': 'Eine Polymechanikerin EFZ',
    'geo.coordinates.use.cnc':
      'Sie programmiert eine CNC-Fräse. Der Nullpunkt liegt in der Mitte des Werkstücks, die Bohrlöcher stehen als Koordinaten in Millimetern im Programm, zum Beispiel (20|15) und (−20|15). Vertauschte Zahlen gäben ein Loch am falschen Ort.',
    'geo.coordinates.use.geomatics.who': 'Ein Geomatiker EFZ',
    'geo.coordinates.use.geomatics':
      'Er misst die Ecken eines Grundstücks und speichert sie als Koordinaten in Metern. Liegen zwei Ecken auf gleicher Höhe, ist die Seite dazwischen die Differenz der x-Werte.',
    'geo.coordinates.use.game.who': 'Eine Spieleentwicklerin',
    'geo.coordinates.use.game':
      'Sie setzt eine Figur auf den Bildschirm, in Pixeln gezählt. Auf dem Bildschirm zählt y oft nach unten. Die Mitte eines Bildes ist bei der halben Breite und der halben Höhe.',
    'geo.coordinates.use.game.slider': 'Breite des Bildes',
    'geo.coordinates.use.game.middle': 'x der Mitte',
  },
  'fr-CH': {
    'geo.coord.pt': FR('{x}', '{y}'),
    'geo.coord.pt.spoken': 'x {x}, y {y}',
    'geo.coord.pt-named': `{label}${FR('{x}', '{y}')}`,
    'geo.coord.pt-named.spoken': '{label} avec x {x} et y {y}',
    'geo.coord.read1.prompt.read': `Quelles sont les coordonnées du point P${NNBSP}?`,
    'geo.coord.read4.prompt.read': `Quelles sont les coordonnées du point P${NNBSP}?`,
    'geo.coord.prompt.pick': `Quel point a les coordonnées {p}${NNBSP}?`,
    'geo.coord.read4.prompt.quadrant': `Dans quel quadrant se trouve {p}${NNBSP}?`,
    'geo.coord.read4.prompt.reflect-x': `Fais la symétrie de {p} par rapport à l’axe des abscisses. Quelles sont les coordonnées de l’image P′${NNBSP}?`,
    'geo.coord.read4.prompt.reflect-y': `Fais la symétrie de {p} par rapport à l’axe des ordonnées. Quelles sont les coordonnées de l’image P′${NNBSP}?`,
    'geo.coord.shapes.prompt.rectangle': `ABCD est un rectangle avec {a}, {b} et {c}. Quelles sont les coordonnées de D${NNBSP}?`,
    'geo.coord.shapes.prompt.square': `ABCD est un carré avec {a}, {b} et {c}. Quelles sont les coordonnées de D${NNBSP}?`,
    'geo.coord.shapes.prompt.parallelogram': `ABCD est un parallélogramme avec {a}, {b} et {c}. Quelles sont les coordonnées de D${NNBSP}?`,
    'geo.coord.shapes.prompt.length': `Quelle est la longueur du segment de {a} à {b}${NNBSP}?`,
    'geo.coord.shapes.prompt.area': `Un rectangle a les sommets {a}, {b}, {c} et {d}. Quelle est son aire${NNBSP}?`,
    'geo.coord.unit.length': 'unités',
    'geo.coord.unit.area': 'carreaux',
    'geo.coord.quadrant.I': 'quadrant I',
    'geo.coord.quadrant.II': 'quadrant II',
    'geo.coord.quadrant.III': 'quadrant III',
    'geo.coord.quadrant.IV': 'quadrant IV',
    'geo.coord.quadrant.axis': 'sur un axe',

    'geo.coord.step.scale': `Attention${NBSP}: ici, un carreau vaut {s}. Lis les nombres sur les axes, ne compte pas les carreaux.`,
    'geo.coord.step.walk-right':
      'Pars de l’origine et avance vers la droite sur l’axe des abscisses jusqu’à {x}. Donc x = {x}.',
    'geo.coord.step.walk-left': `Pars de l’origine et avance vers la gauche sur l’axe des abscisses jusqu’à {x}. À gauche de l’origine, les nombres sont négatifs${NBSP}: x = {x}.`,
    'geo.coord.step.walk-none': `{label} est sur l’axe des ordonnées${NBSP}: tu ne vas ni à droite ni à gauche. Donc x = 0.`,
    'geo.coord.step.climb-up': 'Puis grimpe vers le haut jusqu’à {label}. Donc y = {y}.',
    'geo.coord.step.climb-down': `Puis descends jusqu’à {label}. Sous l’origine, les nombres sont négatifs${NBSP}: y = {y}.`,
    'geo.coord.step.climb-none': `{label} est sur l’axe des abscisses${NBSP}: tu ne grimpes pas. Donc y = 0.`,
    'geo.coord.step.place': `Cherche le point {p}${NBSP}: d’abord avancer, puis grimper.`,
    'geo.coord.step.found': '{p} est là.',
    'geo.coord.step.sign-x': `{side, select, right {x = {x} est positif${NBSP}: le point est à droite de l’axe des ordonnées.} left {x = {x} est négatif${NBSP}: le point est à gauche de l’axe des ordonnées.} other {x = 0${NBSP}: le point est sur l’axe des ordonnées.}}`,
    'geo.coord.step.sign-y': `{side, select, above {y = {y} est positif${NBSP}: le point est au-dessus de l’axe des abscisses.} below {y = {y} est négatif${NBSP}: le point est au-dessous de l’axe des abscisses.} other {y = 0${NBSP}: le point est sur l’axe des abscisses.}}`,
    'geo.coord.step.quadrant':
      '{q, select, axis {Un point sur un axe n’est dans aucun quadrant.} other {Donc le point est dans le quadrant {q}.}}',
    'geo.coord.step.reflect-x':
      'Dans la symétrie par rapport à l’axe des abscisses, le point saute vers le haut ou vers le bas, de l’autre côté de l’axe.',
    'geo.coord.step.reflect-y':
      'Dans la symétrie par rapport à l’axe des ordonnées, le point saute vers la gauche ou vers la droite, de l’autre côté de l’axe.',
    'geo.coord.step.reflect-x-keep': `Il reste aussi loin à droite ou à gauche${NBSP}: x reste {x}.`,
    'geo.coord.step.reflect-y-keep': `Il reste à la même hauteur${NBSP}: y reste {y}.`,
    'geo.coord.step.reflect-x-change': `La distance à l’axe des abscisses reste la même, mais de l’autre côté${NBSP}: y = {y} devient y = {y2}.`,
    'geo.coord.step.reflect-y-change': `La distance à l’axe des ordonnées reste la même, mais de l’autre côté${NBSP}: x = {x} devient x = {x2}.`,
    'geo.coord.step.rect-sides':
      'Les côtés du rectangle sont parallèles aux axes. D est le voisin de A et de C.',
    'geo.coord.step.copy-x': `D est juste au-dessus ou au-dessous de {from}${NBSP}: D a le même x que {from}, donc x = {x}.`,
    'geo.coord.step.copy-y': `D est à la même hauteur que {from}${NBSP}: D a le même y que {from}, donc y = {y}.`,
    'geo.coord.step.parallel':
      '{shape, select, square {Dans le carré ABCD} other {Dans le parallélogramme ABCD}}, le côté CD est parallèle à BA et de même longueur. Depuis C, tu fais le même pas que de B à A.',
    'geo.coord.step.move': 'De B à A, x change de {dx} et y de {dy}.',
    'geo.coord.step.same-move': `Le même pas depuis C${NBSP}: x${NBSP}: {ex}, y${NBSP}: {ey}.`,
    'geo.coord.step.same-y': `Les deux points ont y = {y}${NBSP}: le segment est horizontal.`,
    'geo.coord.step.same-x': `Les deux points ont x = {x}${NBSP}: le segment est vertical.`,
    'geo.coord.step.diff-x': `Longueur = le plus grand x moins le plus petit x${NBSP}: {eq}`,
    'geo.coord.step.diff-y': `Longueur = le plus grand y moins le plus petit y${NBSP}: {eq}`,
    'geo.coord.step.across': `Le segment passe par zéro${NBSP}: de {lo} à 0, il y a {a}, de 0 à {hi}, il y a {hi}. En tout {len}.`,
    'geo.coord.step.length-result': 'Le segment mesure {len} unités.',
    'geo.coord.step.width': `Largeur = le plus grand x moins le plus petit x${NBSP}: {eq}`,
    'geo.coord.step.height': `Hauteur = le plus grand y moins le plus petit y${NBSP}: {eq}`,
    'geo.coord.step.area': `Aire = largeur fois hauteur${NBSP}: {eq} carreaux.`,

    'geo.coord.hint.on-y-axis': `x = 0${NBSP}: tu ne vas ni à droite ni à gauche. Le point est sur l’axe des ordonnées.`,
    'geo.coord.feedback.across-zero-area': `Un côté passe par zéro. Additionne les deux parties${NBSP}: d’un côté de 0 et de l’autre.`,
    'geo.coord.feedback.count-points-area':
      'Tu as compté les points du quadrillage. Un côté est aussi long que le nombre de pas, un de moins que les points.',
    'geo.coord.hint.walk-climb': `D’abord avancer, puis grimper${NBSP}: le premier nombre est x (à droite ou à gauche), le second est y (en haut ou en bas).`,
    'geo.coord.hint.read-x':
      'Depuis l’origine, avance sur l’axe des abscisses jusque sous P. Là, x = {x}.',
    'geo.coord.hint.place-x':
      'Depuis l’origine, avance sur l’axe des abscisses jusqu’à {x}. Grimpe seulement ensuite.',
    'geo.coord.hint.scale': `Regarde les nombres sur les axes${NBSP}: un carreau vaut {s}, pas 1.`,
    'geo.coord.hint.signs': 'À gauche de l’origine, x est négatif. Sous l’origine, y est négatif.',
    'geo.coord.hint.quadrant-signs': `Regarde seulement les signes${NBSP}: x est-il positif ou négatif${NNBSP}? Et y${NNBSP}?`,
    'geo.coord.hint.quadrant-order': `Le quadrant I est en haut à droite. Ensuite, on tourne dans le sens inverse des aiguilles d’une montre${NBSP}: II en haut à gauche, III en bas à gauche, IV en bas à droite.`,
    'geo.coord.hint.reflect-draw': `Dessine P et l’axe de symétrie. Où arrive P de l’autre côté${NNBSP}?`,
    'geo.coord.hint.reflect-x': `Symétrie par rapport à l’axe des abscisses${NBSP}: x reste le même, y change de signe.`,
    'geo.coord.hint.reflect-y': `Symétrie par rapport à l’axe des ordonnées${NBSP}: y reste le même, x change de signe.`,
    'geo.coord.hint.draw-shape':
      'Sur le dessin, fais le tour de la figure dans l’ordre A, B, C, D.',
    'geo.coord.hint.rect-copy': `D est le voisin de A et de C${NBSP}: prends x chez l’un et y chez l’autre.`,
    'geo.coord.hint.move': 'De C à D, tu fais le même pas que de B à A.',
    'geo.coord.hint.same-coord': `Quelle coordonnée est la même pour les deux points${NNBSP}? Alors seule l’autre compte.`,
    'geo.coord.hint.count-squares':
      'Dessine les points et compte les carreaux entre eux, pas les lignes.',
    'geo.coord.hint.area-sides':
      'Trouve d’abord la largeur (avec les valeurs de x) et la hauteur (avec les valeurs de y).',

    'geo.coord.feedback.swapped': 'Tu as inversé x et y. D’abord x (avancer), puis y (grimper).',
    'geo.coord.feedback.counted-lines': `Tu as fait un pas de trop. L’origine est 0, pas 1${NBSP}: compte les pas, pas les lignes.`,
    'geo.coord.feedback.step-ignored': `Tu as compté les carreaux. Ici, un carreau vaut plus que 1${NBSP}: lis le nombre sur l’axe.`,
    'geo.coord.feedback.sign-lost':
      'Les distances sont justes, mais il manque un moins. À gauche de l’origine et sous l’origine, les nombres sont négatifs.',
    'geo.coord.feedback.one-sign':
      'Le moins est sur le mauvais nombre. Lis chaque axe séparément, avec son propre signe.',
    'geo.coord.feedback.mirror-wrong-axis-x': `Tu as fait la symétrie par rapport à l’axe des ordonnées. Par rapport à l’axe des abscisses, le point saute vers le haut ou vers le bas${NBSP}: x reste le même.`,
    'geo.coord.feedback.mirror-wrong-axis-y': `Tu as fait la symétrie par rapport à l’axe des abscisses. Par rapport à l’axe des ordonnées, le point saute vers la gauche ou vers la droite${NBSP}: y reste le même.`,
    'geo.coord.feedback.vertex-order': `Ton point forme la figure ABDC. Fais le tour de la figure dans l’ordre${NBSP}: après C vient D, et D est de nouveau à côté de A.`,
    'geo.coord.feedback.across-zero': `Le segment passe par zéro. Additionne les deux parties${NBSP}: à gauche de 0 et à droite de 0.`,
    'geo.coord.feedback.count-points':
      'Tu as compté les points du quadrillage. La longueur est le nombre de pas entre eux, c’est un de moins.',

    'geo.coord.lesson.walk.explain': `Un repère a deux axes${NBSP}: l’axe des abscisses est couché, l’axe des ordonnées est debout. Ils se croisent à l’origine O${FR(0, 0)}. Pour atteindre P, tu avances d’abord vers la droite, puis tu grimpes.`,
    'geo.coord.lesson.walk.rule': `D’abord avancer, puis grimper${NBSP}: P${FR(3, 5)} veut dire 3 vers la droite, puis 5 vers le haut. x vient avant y, comme dans l’alphabet.`,
    'geo.coord.lesson.order.explain': `Ici, tu vois A${FR(3, 5)} et B${FR(5, 3)}. Ce sont les mêmes nombres, mais deux endroits différents. C’est pourquoi l’ordre est fixe${NBSP}: toujours x d’abord.`,
    'geo.coord.lesson.order.lines': `Tu peux imaginer les axes comme deux droites numériques${NBSP}: l’une est couchée, l’autre est debout. Un point a un nombre sur chacune.`,
    'geo.coord.lesson.quadrants.explain':
      'Les axes continuent aussi sous zéro, comme sur un thermomètre. À gauche de l’origine, x est négatif. Sous l’origine, y est négatif.',
    'geo.coord.lesson.quadrants.names': `Les axes partagent le plan en quatre quadrants${NBSP}: I en haut à droite, II en haut à gauche, III en bas à gauche, IV en bas à droite. A${FR(4, 2)} est dans I, B${FR('−3', 4)} dans II, C${FR('−5', '−2')} dans III, D${FR(2, '−4')} dans IV.`,
    'geo.coord.lesson.corner.explain':
      'Pour un rectangle aux côtés parallèles aux axes, le quatrième sommet prend le x d’un voisin et le y de l’autre.',
    'geo.coord.lesson.corner.move':
      'Dans un parallélogramme ABCD, le pas de B à A est le même que le pas de C à D.',

    'geo.coordinates.summary.h-plane': 'Le repère',
    'geo.coordinates.summary.plane': `Deux droites numériques se croisent à angle droit à l’origine O${FR(0, 0)}${NBSP}: l’axe des abscisses est horizontal, l’axe des ordonnées vertical. Chaque point a exactement un couple de coordonnées.`,
    'geo.coordinates.summary.order': `D’abord x, puis y${NBSP}: d’abord avancer, puis grimper. ${FR(3, 5)} et ${FR(5, 3)} sont des points différents.`,
    'geo.coordinates.summary.walk-picture': `P${FR(3, 5)}${NBSP}: 3 vers la droite, puis 5 vers le haut.`,
    'geo.coordinates.summary.axes': `Un point sur l’axe des abscisses a y = 0, par exemple ${FR(4, 0)}. Un point sur l’axe des ordonnées a x = 0, par exemple ${FR(0, 2)}.`,
    'geo.coordinates.summary.h-quadrants': 'Quatre quadrants',
    'geo.coordinates.summary.quadrants':
      'À gauche de l’origine, x est négatif. Sous l’origine, y est négatif. Les signes disent dans quel quadrant se trouve un point.',
    'geo.coordinates.summary.quadrants-picture': `I en haut à droite ${FR('+', '+')}, II en haut à gauche ${FR('−', '+')}, III en bas à gauche ${FR('−', '−')}, IV en bas à droite ${FR('+', '−')}.`,
    'geo.coordinates.summary.h-shapes': 'Figures et longueurs',
    'geo.coordinates.summary.length':
      'Si deux points ont le même y, le segment est horizontal. Sa longueur est le plus grand x moins le plus petit x, même en passant par zéro.',
    'geo.coordinates.summary.fourth': `Quatrième sommet d’un parallélogramme ABCD${NBSP}: depuis C, tu fais le même pas que de B à A.`,
    'geo.coordinates.summary.word.system': 'repère',
    'geo.coordinates.summary.word.system.meaning':
      'Deux axes qui se croisent à angle droit à l’origine.',
    'geo.coordinates.summary.word.origin': 'origine',
    'geo.coordinates.summary.word.origin.meaning': `Le point O${FR(0, 0)} où les axes se croisent.`,
    'geo.coordinates.summary.word.coordinates': 'coordonnées',
    'geo.coordinates.summary.word.coordinates.meaning': `Le couple de nombres d’un point${NBSP}: d’abord l’abscisse (x), puis l’ordonnée (y).`,
    'geo.coordinates.summary.word.quadrant': 'quadrant',
    'geo.coordinates.summary.word.quadrant.meaning':
      'L’une des quatre parties du plan délimitées par les axes.',
    'geo.coordinates.summary.word.vertex': 'sommet',
    'geo.coordinates.summary.word.vertex.meaning': 'Un coin d’une figure, par exemple A dans ABCD.',

    'geo.coordinates.use.everyday': 'Une élève',
    'geo.coordinates.use.cinema': `Sur le billet de cinéma, il est écrit rangée 7, place 12. Deux nombres désignent une place, et l’ordre compte${NBSP}: rangée 12, place 7, c’est un autre siège.`,
    'geo.coordinates.use.hiker.who': 'Un randonneur',
    'geo.coordinates.use.hiker': `Sur la carte nationale suisse, chaque cabane a un couple de coordonnées${NBSP}: d’abord la valeur vers l’est, puis la valeur vers le nord. Le point zéro est loin, c’est pourquoi les nombres sont grands${NBSP}: Berne se trouve environ en {e}${NNBSP}; {n} (en mètres).`,
    'geo.coordinates.use.cnc.who': 'Une polymécanicienne CFC',
    'geo.coordinates.use.cnc': `Elle programme une fraiseuse CNC. Le point zéro est au milieu de la pièce. Dans le programme, les trous à percer sont des coordonnées en millimètres, par exemple ${FR(20, 15)} et ${FR('−20', 15)}. Des nombres inversés donneraient un trou au mauvais endroit.`,
    'geo.coordinates.use.geomatics.who': 'Un géomaticien CFC',
    'geo.coordinates.use.geomatics':
      'Il mesure les coins d’une parcelle et les enregistre comme coordonnées en mètres. Si deux coins sont à la même hauteur, le côté entre eux est la différence des valeurs de x.',
    'geo.coordinates.use.game.who': 'Une développeuse de jeux vidéo',
    'geo.coordinates.use.game':
      'Elle place un personnage sur l’écran, compté en pixels. Sur l’écran, y compte souvent vers le bas. Le milieu d’une image est à la moitié de la largeur et à la moitié de la hauteur.',
    'geo.coordinates.use.game.slider': 'Largeur de l’image',
    'geo.coordinates.use.game.middle': 'x du milieu',
  },
  'it-CH': {
    'geo.coord.pt': '({x}; {y})',
    'geo.coord.pt.spoken': 'x {x}, y {y}',
    'geo.coord.pt-named': '{label}({x}; {y})',
    'geo.coord.pt-named.spoken': '{label} con x {x} e y {y}',
    'geo.coord.read1.prompt.read': 'Quali sono le coordinate del punto P?',
    'geo.coord.read4.prompt.read': 'Quali sono le coordinate del punto P?',
    'geo.coord.prompt.pick': 'Quale punto ha le coordinate {p}?',
    'geo.coord.read4.prompt.quadrant': 'In quale quadrante si trova {p}?',
    'geo.coord.read4.prompt.reflect-x':
      'Rifletti {p} rispetto all’asse x. Quali sono le coordinate dell’immagine P′?',
    'geo.coord.read4.prompt.reflect-y':
      'Rifletti {p} rispetto all’asse y. Quali sono le coordinate dell’immagine P′?',
    'geo.coord.shapes.prompt.rectangle':
      'ABCD è un rettangolo con {a}, {b} e {c}. Quali sono le coordinate di D?',
    'geo.coord.shapes.prompt.square':
      'ABCD è un quadrato con {a}, {b} e {c}. Quali sono le coordinate di D?',
    'geo.coord.shapes.prompt.parallelogram':
      'ABCD è un parallelogramma con {a}, {b} e {c}. Quali sono le coordinate di D?',
    'geo.coord.shapes.prompt.length': 'Quanto è lungo il segmento da {a} a {b}?',
    'geo.coord.shapes.prompt.area':
      'Un rettangolo ha i vertici {a}, {b}, {c} e {d}. Quanto misura la sua area?',
    'geo.coord.unit.length': 'unità',
    'geo.coord.unit.area': 'quadretti',
    'geo.coord.quadrant.I': 'quadrante I',
    'geo.coord.quadrant.II': 'quadrante II',
    'geo.coord.quadrant.III': 'quadrante III',
    'geo.coord.quadrant.IV': 'quadrante IV',
    'geo.coord.quadrant.axis': 'su un asse',

    'geo.coord.step.scale':
      'Attenzione: qui un quadretto vale {s}. Leggi i numeri sugli assi, non contare i quadretti.',
    'geo.coord.step.walk-right':
      'Parti dall’origine e vai a destra sull’asse x fino a {x}. Quindi x = {x}.',
    'geo.coord.step.walk-left':
      'Parti dall’origine e vai a sinistra sull’asse x fino a {x}. A sinistra dell’origine i numeri sono negativi: x = {x}.',
    'geo.coord.step.walk-none':
      '{label} si trova sull’asse y: non vai né a destra né a sinistra. Quindi x = 0.',
    'geo.coord.step.climb-up': 'Poi sali fino a {label}. Quindi y = {y}.',
    'geo.coord.step.climb-down':
      'Poi scendi fino a {label}. Sotto l’origine i numeri sono negativi: y = {y}.',
    'geo.coord.step.climb-none': '{label} si trova sull’asse x: non sali. Quindi y = 0.',
    'geo.coord.step.place': 'Cerca il punto {p}: prima cammina, poi sali.',
    'geo.coord.step.found': 'Lì c’è {p}.',
    'geo.coord.step.sign-x':
      '{side, select, right {x = {x} è positivo: il punto si trova a destra dell’asse y.} left {x = {x} è negativo: il punto si trova a sinistra dell’asse y.} other {x = 0: il punto si trova sull’asse y.}}',
    'geo.coord.step.sign-y':
      '{side, select, above {y = {y} è positivo: il punto si trova sopra l’asse x.} below {y = {y} è negativo: il punto si trova sotto l’asse x.} other {y = 0: il punto si trova sull’asse x.}}',
    'geo.coord.step.quadrant':
      '{q, select, axis {Un punto su un asse non si trova in nessun quadrante.} other {Quindi il punto si trova nel quadrante {q}.}}',
    'geo.coord.step.reflect-x':
      'Nella simmetria rispetto all’asse x, il punto salta in su o in giù, dall’altra parte dell’asse x.',
    'geo.coord.step.reflect-y':
      'Nella simmetria rispetto all’asse y, il punto salta a sinistra o a destra, dall’altra parte dell’asse y.',
    'geo.coord.step.reflect-x-keep': 'Resta altrettanto a destra o a sinistra: x resta {x}.',
    'geo.coord.step.reflect-y-keep': 'Resta alla stessa altezza: y resta {y}.',
    'geo.coord.step.reflect-x-change':
      'La distanza dall’asse x resta la stessa, ma dall’altra parte: y = {y} diventa y = {y2}.',
    'geo.coord.step.reflect-y-change':
      'La distanza dall’asse y resta la stessa, ma dall’altra parte: x = {x} diventa x = {x2}.',
    'geo.coord.step.rect-sides':
      'I lati del rettangolo sono paralleli agli assi. D è il vicino di A e di C.',
    'geo.coord.step.copy-x':
      'D si trova proprio sopra o sotto {from}: D ha la stessa x di {from}, quindi x = {x}.',
    'geo.coord.step.copy-y':
      'D si trova alla stessa altezza di {from}: D ha la stessa y di {from}, quindi y = {y}.',
    'geo.coord.step.parallel':
      '{shape, select, square {Nel quadrato ABCD} other {Nel parallelogramma ABCD}} il lato CD è parallelo a BA e lungo uguale. Da C fai lo stesso passo che da B ad A.',
    'geo.coord.step.move': 'Da B ad A, x cambia di {dx} e y di {dy}.',
    'geo.coord.step.same-move': 'Lo stesso passo da C: x: {ex}, y: {ey}.',
    'geo.coord.step.same-y': 'Entrambi i punti hanno y = {y}: il segmento è orizzontale.',
    'geo.coord.step.same-x': 'Entrambi i punti hanno x = {x}: il segmento è verticale.',
    'geo.coord.step.diff-x': 'Lunghezza = x maggiore meno x minore: {eq}',
    'geo.coord.step.diff-y': 'Lunghezza = y maggiore meno y minore: {eq}',
    'geo.coord.step.across':
      'Il segmento passa per lo zero: da {lo} a 0 ci sono {a}, da 0 a {hi} ci sono {hi}. In tutto {len}.',
    'geo.coord.step.length-result': 'Il segmento è lungo {len} unità.',
    'geo.coord.step.width': 'Larghezza = x massima meno x minima: {eq}',
    'geo.coord.step.height': 'Altezza = y massima meno y minima: {eq}',
    'geo.coord.step.area': 'Area = larghezza per altezza: {eq} quadretti.',

    'geo.coord.hint.on-y-axis':
      'x = 0: non vai né a destra né a sinistra. Il punto si trova sull’asse y.',
    'geo.coord.feedback.across-zero-area':
      'Un lato passa per lo zero. Somma le due parti: da una parte dello 0 e dall’altra.',
    'geo.coord.feedback.count-points-area':
      'Hai contato i punti della griglia. Un lato è lungo quanto il numero di passi, uno in meno dei punti.',
    'geo.coord.hint.walk-climb':
      'Prima cammina, poi sali: il primo numero è x (a destra o a sinistra), il secondo è y (in su o in giù).',
    'geo.coord.hint.read-x': 'Dall’origine vai sull’asse x fino a sotto P. Lì x = {x}.',
    'geo.coord.hint.place-x': 'Dall’origine vai sull’asse x fino a {x}. Solo dopo sali.',
    'geo.coord.hint.scale': 'Guarda i numeri sugli assi: un quadretto vale {s}, non 1.',
    'geo.coord.hint.signs': 'A sinistra dell’origine x è negativo, sotto l’origine y è negativo.',
    'geo.coord.hint.quadrant-signs': 'Guarda solo i segni: x è positivo o negativo? E y?',
    'geo.coord.hint.quadrant-order':
      'Il quadrante I è in alto a destra. Poi si gira in senso antiorario: II in alto a sinistra, III in basso a sinistra, IV in basso a destra.',
    'geo.coord.hint.reflect-draw':
      'Disegna P e l’asse di simmetria. Dove salta P dall’altra parte?',
    'geo.coord.hint.reflect-x': 'Simmetria rispetto all’asse x: x resta uguale, y cambia segno.',
    'geo.coord.hint.reflect-y': 'Simmetria rispetto all’asse y: y resta uguale, x cambia segno.',
    'geo.coord.hint.draw-shape': 'Nel disegno, fai il giro della figura nell’ordine A, B, C, D.',
    'geo.coord.hint.rect-copy': 'D è il vicino di A e di C: da uno prendi x, dall’altro y.',
    'geo.coord.hint.move': 'Da C a D fai lo stesso passo che da B ad A.',
    'geo.coord.hint.same-coord':
      'Quale coordinata è uguale per i due punti? Allora conta solo l’altra.',
    'geo.coord.hint.count-squares': 'Disegna i punti e conta i quadretti in mezzo, non le linee.',
    'geo.coord.hint.area-sides':
      'Trova prima la larghezza (dai valori di x) e l’altezza (dai valori di y).',

    'geo.coord.feedback.swapped': 'Hai scambiato x e y. Prima viene x (camminare), poi y (salire).',
    'geo.coord.feedback.counted-lines':
      'Hai fatto un passo di troppo. L’origine è 0, non 1: conta i passi, non le linee.',
    'geo.coord.feedback.step-ignored':
      'Hai contato i quadretti. Qui un quadretto vale più di 1: leggi il numero sull’asse.',
    'geo.coord.feedback.sign-lost':
      'Le distanze sono giuste, ma manca un meno. A sinistra dell’origine e sotto l’origine i numeri sono negativi.',
    'geo.coord.feedback.one-sign':
      'Il meno è sul numero sbagliato. Leggi ogni asse per conto suo, con il suo segno.',
    'geo.coord.feedback.mirror-wrong-axis-x':
      'Hai fatto la simmetria rispetto all’asse y. Rispetto all’asse x il punto salta in su o in giù: x resta uguale.',
    'geo.coord.feedback.mirror-wrong-axis-y':
      'Hai fatto la simmetria rispetto all’asse x. Rispetto all’asse y il punto salta a sinistra o a destra: y resta uguale.',
    'geo.coord.feedback.vertex-order':
      'Il tuo punto forma la figura ABDC. Fai il giro della figura in ordine: dopo C viene D, e D è di nuovo accanto ad A.',
    'geo.coord.feedback.across-zero':
      'Il segmento passa per lo zero. Somma le due parti: a sinistra dello 0 e a destra dello 0.',
    'geo.coord.feedback.count-points':
      'Hai contato i punti della griglia. La lunghezza è il numero di passi in mezzo, cioè uno in meno.',

    'geo.coord.lesson.walk.explain':
      'Un sistema di coordinate ha due assi: l’asse x è sdraiato, l’asse y è in piedi. Si incrociano nell’origine O(0; 0). Per arrivare a P vai prima a destra, poi sali.',
    'geo.coord.lesson.walk.rule':
      'Prima cammina, poi sali: P(3; 5) vuol dire 3 a destra, poi 5 in su. x viene prima di y, come nell’alfabeto.',
    'geo.coord.lesson.order.explain':
      'Qui vedi A(3; 5) e B(5; 3). Sono gli stessi numeri, ma due posti diversi. Per questo l’ordine è fisso: sempre prima x.',
    'geo.coord.lesson.order.lines':
      'Puoi immaginare gli assi come due rette dei numeri: una è sdraiata, una è in piedi. Un punto ha un numero su ciascuna.',
    'geo.coord.lesson.quadrants.explain':
      'Gli assi continuano anche sotto lo zero, come su un termometro. A sinistra dell’origine x è negativo, sotto l’origine y è negativo.',
    'geo.coord.lesson.quadrants.names':
      'Gli assi dividono il piano in quattro quadranti: I in alto a destra, II in alto a sinistra, III in basso a sinistra, IV in basso a destra. A(4; 2) è nel I, B(−3; 4) nel II, C(−5; −2) nel III, D(2; −4) nel IV.',
    'geo.coord.lesson.corner.explain':
      'In un rettangolo con i lati paralleli agli assi, per il quarto vertice prendi la x di un vicino e la y dell’altro.',
    'geo.coord.lesson.corner.move':
      'In un parallelogramma ABCD il passo da B ad A è uguale al passo da C a D.',

    'geo.coordinates.summary.h-plane': 'Il sistema di coordinate',
    'geo.coordinates.summary.plane':
      'Due rette dei numeri si incrociano ad angolo retto nell’origine O(0; 0): l’asse x è orizzontale, l’asse y verticale. Ogni punto ha esattamente una coppia di coordinate.',
    'geo.coordinates.summary.order':
      'Prima x, poi y: prima cammina, poi sali. (3; 5) e (5; 3) sono punti diversi.',
    'geo.coordinates.summary.walk-picture': 'P(3; 5): 3 a destra, poi 5 in su.',
    'geo.coordinates.summary.axes':
      'Un punto sull’asse x ha y = 0, per esempio (4; 0). Un punto sull’asse y ha x = 0, per esempio (0; 2).',
    'geo.coordinates.summary.h-quadrants': 'Quattro quadranti',
    'geo.coordinates.summary.quadrants':
      'A sinistra dell’origine x è negativo, sotto l’origine y è negativo. I segni dicono in quale quadrante si trova un punto.',
    'geo.coordinates.summary.quadrants-picture':
      'I in alto a destra (+; +), II in alto a sinistra (−; +), III in basso a sinistra (−; −), IV in basso a destra (+; −).',
    'geo.coordinates.summary.h-shapes': 'Figure e lunghezze',
    'geo.coordinates.summary.length':
      'Se due punti hanno la stessa y, il segmento è orizzontale. La sua lunghezza è la x maggiore meno la x minore, anche attraverso lo zero.',
    'geo.coordinates.summary.fourth':
      'Quarto vertice di un parallelogramma ABCD: da C fai lo stesso passo che da B ad A.',
    'geo.coordinates.summary.word.system': 'sistema di coordinate',
    'geo.coordinates.summary.word.system.meaning':
      'Due assi che si incrociano ad angolo retto nell’origine.',
    'geo.coordinates.summary.word.origin': 'origine',
    'geo.coordinates.summary.word.origin.meaning': 'Il punto O(0; 0) dove si incrociano gli assi.',
    'geo.coordinates.summary.word.coordinates': 'coordinate',
    'geo.coordinates.summary.word.coordinates.meaning':
      'La coppia di numeri di un punto: prima l’ascissa (x), poi l’ordinata (y).',
    'geo.coordinates.summary.word.quadrant': 'quadrante',
    'geo.coordinates.summary.word.quadrant.meaning':
      'Una delle quattro parti in cui gli assi dividono il piano.',
    'geo.coordinates.summary.word.vertex': 'vertice',
    'geo.coordinates.summary.word.vertex.meaning':
      'Un angolo di una figura, per esempio A di ABCD.',

    'geo.coordinates.use.everyday': 'Un’allieva',
    'geo.coordinates.use.cinema':
      'Sul biglietto del cinema c’è scritto fila 7, posto 12. Due numeri indicano un posto e l’ordine conta: fila 12, posto 7 è un altro posto.',
    'geo.coordinates.use.hiker.who': 'Un escursionista',
    'geo.coordinates.use.hiker':
      'Sulla carta nazionale svizzera ogni capanna ha una coppia di coordinate: prima il valore verso est, poi il valore verso nord. Il punto zero è lontano, per questo i numeri sono grandi: Berna si trova circa a {e}; {n} (in metri).',
    'geo.coordinates.use.cnc.who': 'Una polimeccanica AFC',
    'geo.coordinates.use.cnc':
      'Programma una fresatrice CNC. Il punto zero è al centro del pezzo; nel programma i fori sono coordinate in millimetri, per esempio (20; 15) e (−20; 15). Con i numeri scambiati il foro sarebbe nel posto sbagliato.',
    'geo.coordinates.use.geomatics.who': 'Un geomatico AFC',
    'geo.coordinates.use.geomatics':
      'Misura gli angoli di un terreno e li salva come coordinate in metri. Se due angoli sono alla stessa altezza, il lato tra loro è la differenza dei valori di x.',
    'geo.coordinates.use.game.who': 'Una sviluppatrice di videogiochi',
    'geo.coordinates.use.game':
      'Mette un personaggio sullo schermo, contato in pixel. Sullo schermo y conta spesso verso il basso. Il centro di un’immagine è a metà larghezza e a metà altezza.',
    'geo.coordinates.use.game.slider': 'Larghezza dell’immagine',
    'geo.coordinates.use.game.middle': 'x del centro',
  },
  en: {
    'geo.coord.pt': '({x} | {y})',
    'geo.coord.pt.spoken': 'x {x}, y {y}',
    'geo.coord.pt-named': '{label}({x} | {y})',
    'geo.coord.pt-named.spoken': '{label} with x {x} and y {y}',
    'geo.coord.read1.prompt.read': 'What are the coordinates of point P?',
    'geo.coord.read4.prompt.read': 'What are the coordinates of point P?',
    'geo.coord.prompt.pick': 'Which point has the coordinates {p}?',
    'geo.coord.read4.prompt.quadrant': 'In which quadrant is {p}?',
    'geo.coord.read4.prompt.reflect-x':
      'Reflect {p} in the x-axis. What are the coordinates of the image P′?',
    'geo.coord.read4.prompt.reflect-y':
      'Reflect {p} in the y-axis. What are the coordinates of the image P′?',
    'geo.coord.shapes.prompt.rectangle':
      'ABCD is a rectangle with {a}, {b} and {c}. What are the coordinates of D?',
    'geo.coord.shapes.prompt.square':
      'ABCD is a square with {a}, {b} and {c}. What are the coordinates of D?',
    'geo.coord.shapes.prompt.parallelogram':
      'ABCD is a parallelogram with {a}, {b} and {c}. What are the coordinates of D?',
    'geo.coord.shapes.prompt.length': 'How long is the line from {a} to {b}?',
    'geo.coord.shapes.prompt.area':
      'A rectangle has the corners {a}, {b}, {c} and {d}. What is its area?',
    'geo.coord.unit.length': 'units',
    'geo.coord.unit.area': 'squares',
    'geo.coord.quadrant.I': 'quadrant I',
    'geo.coord.quadrant.II': 'quadrant II',
    'geo.coord.quadrant.III': 'quadrant III',
    'geo.coord.quadrant.IV': 'quadrant IV',
    'geo.coord.quadrant.axis': 'on an axis',

    'geo.coord.step.scale':
      'Careful: here one square is {s} wide. Read the numbers on the axes, do not count the squares.',
    'geo.coord.step.walk-right':
      'Start at the origin and walk along the x-axis to the right as far as {x}. So x = {x}.',
    'geo.coord.step.walk-left':
      'Start at the origin and walk along the x-axis to the left as far as {x}. Left of the origin the numbers are negative: x = {x}.',
    'geo.coord.step.walk-none':
      '{label} is on the y-axis: you do not walk right or left. So x = 0.',
    'geo.coord.step.climb-up': 'Then climb up to {label}. So y = {y}.',
    'geo.coord.step.climb-down':
      'Then climb down to {label}. Below the origin the numbers are negative: y = {y}.',
    'geo.coord.step.climb-none': '{label} is on the x-axis: you do not climb. So y = 0.',
    'geo.coord.step.place': 'Find the point {p}: walk first, then climb.',
    'geo.coord.step.found': 'There is {p}.',
    'geo.coord.step.sign-x':
      '{side, select, right {x = {x} is positive: the point is to the right of the y-axis.} left {x = {x} is negative: the point is to the left of the y-axis.} other {x = 0: the point is on the y-axis.}}',
    'geo.coord.step.sign-y':
      '{side, select, above {y = {y} is positive: the point is above the x-axis.} below {y = {y} is negative: the point is below the x-axis.} other {y = 0: the point is on the x-axis.}}',
    'geo.coord.step.quadrant':
      '{q, select, axis {A point on an axis is in no quadrant.} other {So the point is in {quadrant}.}}',
    'geo.coord.step.reflect-x':
      'Reflecting in the x-axis, the point jumps up or down to the other side of the x-axis.',
    'geo.coord.step.reflect-y':
      'Reflecting in the y-axis, the point jumps left or right to the other side of the y-axis.',
    'geo.coord.step.reflect-x-keep': 'It stays just as far right or left: x stays {x}.',
    'geo.coord.step.reflect-y-keep': 'It stays at the same height: y stays {y}.',
    'geo.coord.step.reflect-x-change':
      'The distance to the x-axis stays the same, but on the other side: y = {y} becomes y = {y2}.',
    'geo.coord.step.reflect-y-change':
      'The distance to the y-axis stays the same, but on the other side: x = {x} becomes x = {x2}.',
    'geo.coord.step.rect-sides':
      'The sides of the rectangle are parallel to the axes. D is the neighbour of A and of C.',
    'geo.coord.step.copy-x':
      'D is straight above or below {from}: D has the same x as {from}, so x = {x}.',
    'geo.coord.step.copy-y':
      'D is at the same height as {from}: D has the same y as {from}, so y = {y}.',
    'geo.coord.step.parallel':
      '{shape, select, square {In the square ABCD} other {In the parallelogram ABCD}} the side CD is parallel to BA and just as long. From C you make the same move as from B to A.',
    'geo.coord.step.move': 'From B to A, x changes by {dx} and y by {dy}.',
    'geo.coord.step.same-move': 'The same move from C: x: {ex}, y: {ey}.',
    'geo.coord.step.same-y': 'Both points have y = {y}: the line is horizontal.',
    'geo.coord.step.same-x': 'Both points have x = {x}: the line is vertical.',
    'geo.coord.step.diff-x': 'Length = larger x minus smaller x: {eq}',
    'geo.coord.step.diff-y': 'Length = larger y minus smaller y: {eq}',
    'geo.coord.step.across':
      'The line crosses zero: from {lo} to 0 is {a}, from 0 to {hi} is {hi}. Together {len}.',
    'geo.coord.step.length-result': 'The line is {len} units long.',
    'geo.coord.step.width': 'Width = largest x minus smallest x: {eq}',
    'geo.coord.step.height': 'Height = largest y minus smallest y: {eq}',
    'geo.coord.step.area': 'Area = width times height: {eq} squares.',

    'geo.coord.hint.on-y-axis':
      'x = 0: you do not walk right or left at all. The point is on the y-axis.',
    'geo.coord.feedback.across-zero-area':
      'One side crosses zero. Add both parts: on one side of 0 and on the other.',
    'geo.coord.feedback.count-points-area':
      'You counted the grid points. A side is as long as the number of steps, one less than the points.',
    'geo.coord.hint.walk-climb':
      'Walk first, then climb: the first number is x (right or left), the second is y (up or down).',
    'geo.coord.hint.read-x':
      'Walk from the origin along the x-axis until you are below P. There x = {x}.',
    'geo.coord.hint.place-x':
      'Walk from the origin along the x-axis as far as {x}. Only then climb.',
    'geo.coord.hint.scale': 'Look at the numbers on the axes: one square is {s} wide, not 1.',
    'geo.coord.hint.signs': 'Left of the origin x is negative, below the origin y is negative.',
    'geo.coord.hint.quadrant-signs': 'Look only at the signs: is x positive or negative? And y?',
    'geo.coord.hint.quadrant-order':
      'Quadrant I is top right. Then go anticlockwise: II top left, III bottom left, IV bottom right.',
    'geo.coord.hint.reflect-draw':
      'Draw P and the mirror axis. Where does P land on the other side?',
    'geo.coord.hint.reflect-x':
      'Reflecting in the x-axis: x stays the same, y gets the opposite sign.',
    'geo.coord.hint.reflect-y':
      'Reflecting in the y-axis: y stays the same, x gets the opposite sign.',
    'geo.coord.hint.draw-shape': 'In the picture, go round the shape in order A, B, C, D.',
    'geo.coord.hint.rect-copy':
      'D is the neighbour of A and of C: take x from one of them and y from the other.',
    'geo.coord.hint.move': 'From C to D you move the same way as from B to A.',
    'geo.coord.hint.same-coord':
      'Which coordinate is the same for both points? Then only the other one counts.',
    'geo.coord.hint.count-squares':
      'Draw the points and count the squares between them, not the lines.',
    'geo.coord.hint.area-sides':
      'First find the width (from the x values) and the height (from the y values).',

    'geo.coord.feedback.swapped': 'You swapped x and y. x comes first (walk), then y (climb).',
    'geo.coord.feedback.counted-lines':
      'You went one too far. The origin is 0, not 1: count the steps, not the lines.',
    'geo.coord.feedback.step-ignored':
      'You counted squares. Here one square is more than 1 wide: read the number on the axis.',
    'geo.coord.feedback.sign-lost':
      'The distances are right, but a minus is missing. Left of and below the origin the numbers are negative.',
    'geo.coord.feedback.one-sign':
      'The minus is on the wrong number. Read each axis on its own, with its own sign.',
    'geo.coord.feedback.mirror-wrong-axis-x':
      'You reflected in the y-axis. In the x-axis the point jumps up or down: x stays the same.',
    'geo.coord.feedback.mirror-wrong-axis-y':
      'You reflected in the x-axis. In the y-axis the point jumps left or right: y stays the same.',
    'geo.coord.feedback.vertex-order':
      'Your point makes the shape ABDC. Go round the shape in order: after C comes D, and D is next to A again.',
    'geo.coord.feedback.across-zero':
      'The line crosses zero. Add both parts: left of 0 and right of 0.',
    'geo.coord.feedback.count-points':
      'You counted the grid points. The length is the number of steps between them, one less.',

    'geo.coord.lesson.walk.explain':
      'A coordinate system has two axes: the x-axis lies flat, the y-axis stands up. They cross at the origin O(0 | 0). To reach P you walk to the right first, then you climb up.',
    'geo.coord.lesson.walk.rule':
      'Walk first, then climb: P(3 | 5) means 3 to the right, then 5 up. x comes before y, as in the alphabet.',
    'geo.coord.lesson.order.explain':
      'Here you see A(3 | 5) and B(5 | 3). The same numbers, but two different places. That is why the order is fixed: always x first.',
    'geo.coord.lesson.order.lines':
      'Think of the axes as two number lines: one lies flat, one stands up. A point has a number on each.',
    'geo.coord.lesson.quadrants.explain':
      'The axes go on below zero, as on a thermometer. Left of the origin x is negative, below the origin y is negative.',
    'geo.coord.lesson.quadrants.names':
      'The axes split the plane into four quadrants: I top right, II top left, III bottom left, IV bottom right. A(4 | 2) is in I, B(−3 | 4) in II, C(−5 | −2) in III, D(2 | −4) in IV.',
    'geo.coord.lesson.corner.explain':
      'For a rectangle with sides parallel to the axes, the fourth corner takes x from one neighbour and y from the other.',
    'geo.coord.lesson.corner.move':
      'In a parallelogram ABCD, the move from B to A is the same as the move from C to D.',

    'geo.coordinates.summary.h-plane': 'The coordinate system',
    'geo.coordinates.summary.plane':
      'Two number lines cross at right angles at the origin O(0 | 0): the x-axis horizontal, the y-axis vertical. Every point has exactly one pair of coordinates.',
    'geo.coordinates.summary.order':
      'First x, then y: walk first, then climb. (3 | 5) and (5 | 3) are different points.',
    'geo.coordinates.summary.walk-picture': 'P(3 | 5): 3 to the right, then 5 up.',
    'geo.coordinates.summary.axes':
      'A point on the x-axis has y = 0, for example (4 | 0). A point on the y-axis has x = 0, for example (0 | 2).',
    'geo.coordinates.summary.h-quadrants': 'Four quadrants',
    'geo.coordinates.summary.quadrants':
      'Left of the origin x is negative, below the origin y is negative. The signs tell you which quadrant a point is in.',
    'geo.coordinates.summary.quadrants-picture':
      'I top right (+ | +), II top left (− | +), III bottom left (− | −), IV bottom right (+ | −).',
    'geo.coordinates.summary.h-shapes': 'Shapes and lengths',
    'geo.coordinates.summary.length':
      'If two points have the same y, the line between them is horizontal. Its length is the larger x minus the smaller x, also across zero.',
    'geo.coordinates.summary.fourth':
      'Fourth corner of a parallelogram ABCD: from C you make the same move as from B to A.',
    'geo.coordinates.summary.word.system': 'coordinate system',
    'geo.coordinates.summary.word.system.meaning':
      'Two axes that cross at right angles at the origin.',
    'geo.coordinates.summary.word.origin': 'origin',
    'geo.coordinates.summary.word.origin.meaning': 'The point O(0 | 0) where the axes cross.',
    'geo.coordinates.summary.word.coordinates': 'coordinates',
    'geo.coordinates.summary.word.coordinates.meaning':
      'The pair of numbers of a point: first the x-coordinate, then the y-coordinate.',
    'geo.coordinates.summary.word.quadrant': 'quadrant',
    'geo.coordinates.summary.word.quadrant.meaning':
      'One of the four parts into which the axes split the plane.',
    'geo.coordinates.summary.word.vertex': 'corner (vertex)',
    'geo.coordinates.summary.word.vertex.meaning': 'A corner of a shape, for example A of ABCD.',

    'geo.coordinates.use.everyday': 'A student',
    'geo.coordinates.use.cinema':
      'The cinema ticket says row 7, seat 12. Two numbers name one seat, and the order matters: row 12, seat 7 is a different seat.',
    'geo.coordinates.use.hiker.who': 'A hiker',
    'geo.coordinates.use.hiker':
      'On the Swiss national map every hut has a pair of coordinates: first the value to the east, then the value to the north. The zero point is far away, so the numbers are large: Bern is at about {e} | {n} (in metres).',
    'geo.coordinates.use.cnc.who': 'A polymechanic in training (EFZ)',
    'geo.coordinates.use.cnc':
      'She programs a CNC milling machine. The zero point is the middle of the workpiece; the drill holes are coordinates in millimetres in the program, for example (20 | 15) and (−20 | 15). Swapped numbers would put a hole in the wrong place.',
    'geo.coordinates.use.geomatics.who': 'A geomatics technician in training (EFZ)',
    'geo.coordinates.use.geomatics':
      'He measures the corners of a plot of land and stores them as coordinates in metres. If two corners are at the same height, the side between them is the difference of the x values.',
    'geo.coordinates.use.game.who': 'A game developer',
    'geo.coordinates.use.game':
      'She places a character on the screen, counted in pixels. On screens y often counts downwards. The middle of a picture is at half the width and half the height.',
    'geo.coordinates.use.game.slider': 'Width of the picture',
    'geo.coordinates.use.game.middle': 'x of the middle',
  },
  rm: {
    'geo.coord.pt': '({x}|{y})',
    'geo.coord.pt.spoken': 'x {x}, y {y}',
    'geo.coord.pt-named': '{label}({x}|{y})',
    'geo.coord.pt-named.spoken': '{label} cun x {x} ed y {y}',
    'geo.coord.read1.prompt.read': 'Tge coordinatas ha il punct P?',
    'geo.coord.read4.prompt.read': 'Tge coordinatas ha il punct P?',
    'geo.coord.prompt.pick': 'Tge punct ha las coordinatas {p}?',
    'geo.coord.read4.prompt.quadrant': 'En tge quadrant è {p}?',
    'geo.coord.read4.prompt.reflect-x':
      'Spievla {p} vi da l’axa x. Tge coordinatas ha il punct P′?',
    'geo.coord.read4.prompt.reflect-y':
      'Spievla {p} vi da l’axa y. Tge coordinatas ha il punct P′?',
    'geo.coord.shapes.prompt.rectangle':
      'ABCD è in rectangul cun {a}, {b} e {c}. Tge coordinatas ha D?',
    'geo.coord.shapes.prompt.square': 'ABCD è in quadrat cun {a}, {b} e {c}. Tge coordinatas ha D?',
    'geo.coord.shapes.prompt.parallelogram':
      'ABCD è in parallelogram cun {a}, {b} e {c}. Tge coordinatas ha D?',
    'geo.coord.shapes.prompt.length': 'Quant lung è il segment da {a} fin {b}?',
    'geo.coord.shapes.prompt.area':
      'In rectangul ha ils cantuns {a}, {b}, {c} e {d}. Quant gronda è sia surfatscha?',
    'geo.coord.unit.length': 'unitads',
    'geo.coord.unit.area': 'quadrats',
    'geo.coord.quadrant.I': 'quadrant I',
    'geo.coord.quadrant.II': 'quadrant II',
    'geo.coord.quadrant.III': 'quadrant III',
    'geo.coord.quadrant.IV': 'quadrant IV',
    'geo.coord.quadrant.axis': 'sin in’axa',

    'geo.coord.step.scale':
      'Attenziun: Qua è in quadrat {s} lad. Legia ils dumbers sin las axas, na dumbra betg ils quadrats.',
    'geo.coord.step.walk-right':
      'Cumenza en l’origin e va sin l’axa x a dretga fin {x}. Pia è x = {x}.',
    'geo.coord.step.walk-left':
      'Cumenza en l’origin e va sin l’axa x a sanestra fin {x}. A sanestra da l’origin èn ils dumbers negativs: x = {x}.',
    'geo.coord.step.walk-none':
      '{label} è sin l’axa y: Ti na vas ni a dretga ni a sanestra. Pia è x = 0.',
    'geo.coord.step.climb-up': 'Rampigna lura ensi fin {label}. Pia è y = {y}.',
    'geo.coord.step.climb-down':
      'Va lura engiu fin {label}. Sut l’origin èn ils dumbers negativs: y = {y}.',
    'geo.coord.step.climb-none': '{label} è sin l’axa x: Ti na rampignas betg. Pia è y = 0.',
    'geo.coord.step.place': 'Tschertga il punct {p}: l’emprim ir, lura rampignar.',
    'geo.coord.step.found': 'Là è {p}.',
    'geo.coord.step.sign-x':
      '{side, select, right {x = {x} è positiv: Il punct è a dretga da l’axa y.} left {x = {x} è negativ: Il punct è a sanestra da l’axa y.} other {x = 0: Il punct è sin l’axa y.}}',
    'geo.coord.step.sign-y':
      '{side, select, above {y = {y} è positiv: Il punct è sur l’axa x.} below {y = {y} è negativ: Il punct è sut l’axa x.} other {y = 0: Il punct è sin l’axa x.}}',
    'geo.coord.step.quadrant':
      '{q, select, axis {In punct sin in’axa n’è en nagin quadrant.} other {Pia è il punct en il quadrant {q}.}}',
    'geo.coord.step.reflect-x':
      'Sch’ins spievla vi da l’axa x, siglia il punct ensi u engiu sin l’autra vart da l’axa x.',
    'geo.coord.step.reflect-y':
      'Sch’ins spievla vi da l’axa y, siglia il punct a sanestra u a dretga sin l’autra vart da l’axa y.',
    'geo.coord.step.reflect-x-keep': 'El resta tuttina lunsch a dretga u a sanestra: x resta {x}.',
    'geo.coord.step.reflect-y-keep': 'El resta tuttina aut: y resta {y}.',
    'geo.coord.step.reflect-x-change':
      'La distanza da l’axa x resta tuttina, ma sin l’autra vart: Ord y = {y} vegn y = {y2}.',
    'geo.coord.step.reflect-y-change':
      'La distanza da l’axa y resta tuttina, ma sin l’autra vart: Ord x = {x} vegn x = {x2}.',
    'geo.coord.step.rect-sides':
      'Las varts dal rectangul èn parallelas a las axas. D è il vischin dad A e da C.',
    'geo.coord.step.copy-x': 'D è exact sur u sut {from}: D ha il medem x sco {from}, pia x = {x}.',
    'geo.coord.step.copy-y': 'D è tuttina aut sco {from}: D ha il medem y sco {from}, pia y = {y}.',
    'geo.coord.step.parallel':
      '{shape, select, square {En il quadrat ABCD} other {En il parallelogram ABCD}} è la vart CD parallela e tuttina lunga sco BA. Da C fas ti il medem pass sco da B ad A.',
    'geo.coord.step.move': 'Da B ad A sa mida x per {dx} ed y per {dy}.',
    'geo.coord.step.same-move': 'Il medem pass da C: x: {ex}, y: {ey}.',
    'geo.coord.step.same-y': 'Omadus puncts han y = {y}: Il segment è orizontal.',
    'geo.coord.step.same-x': 'Omadus puncts han x = {x}: Il segment è vertical.',
    'geo.coord.step.diff-x': 'Lunghezza = il x pli grond minus il x pli pitschen: {eq}',
    'geo.coord.step.diff-y': 'Lunghezza = il y pli grond minus il y pli pitschen: {eq}',
    'geo.coord.step.across':
      'Il segment va sur la nulla: da {lo} fin 0 èn quai {a}, da 0 fin {hi} èn quai {hi}. Ensemen {len}.',
    'geo.coord.step.length-result': 'Il segment è {len} unitads lung.',
    'geo.coord.step.width': 'Ladezza = il x il pli grond minus il x il pli pitschen: {eq}',
    'geo.coord.step.height': 'Autezza = il y il pli grond minus il y il pli pitschen: {eq}',
    'geo.coord.step.area': 'Surfatscha = ladezza giadas autezza: {eq} quadrats.',

    'geo.coord.hint.on-y-axis':
      'x = 0: Ti na vas ni a dretga ni a sanestra. Il punct è sin l’axa y.',
    'geo.coord.feedback.across-zero-area':
      'Ina vart va sur la nulla. Dumbra ensemen omaduas parts: sin ina vart da 0 e sin l’autra.',
    'geo.coord.feedback.count-points-area':
      'Ti has dumbrà ils puncts da la rait. Ina vart è uschè lunga sco il dumber da pass, in pli pauc che ils puncts.',
    'geo.coord.hint.walk-climb':
      'L’emprim ir, lura rampignar: L’emprim dumber è x (a dretga u a sanestra), il segund è y (ensi u engiu).',
    'geo.coord.hint.read-x': 'Va da l’origin sin l’axa x fin sut P. Là stat x = {x}.',
    'geo.coord.hint.place-x': 'Va da l’origin sin l’axa x fin {x}. Rampigna pir lura.',
    'geo.coord.hint.scale': 'Guarda ils dumbers sin las axas: In quadrat è {s} lad, betg 1.',
    'geo.coord.hint.signs': 'A sanestra da l’origin è x negativ, sut l’origin è y negativ.',
    'geo.coord.hint.quadrant-signs': 'Guarda mo ils segns: È x positiv u negativ? Ed y?',
    'geo.coord.hint.quadrant-order':
      'Il quadrant I è a dretga sura. Lura vai cunter il senn da l’ura: II a sanestra sura, III a sanestra sut, IV a dretga sut.',
    'geo.coord.hint.reflect-draw':
      'Dissegna P e l’axa da simmetria. Nua siglia P sin l’autra vart?',
    'geo.coord.hint.reflect-x': 'Spievlar vi da l’axa x: x resta tuttina, y survegn l’auter segn.',
    'geo.coord.hint.reflect-y': 'Spievlar vi da l’axa y: y resta tuttina, x survegn l’auter segn.',
    'geo.coord.hint.draw-shape': 'Va en il maletg en urden A, B, C, D enturn la figura.',
    'geo.coord.hint.rect-copy': 'D è il vischin dad A e da C: Da l’in prendas ti x, da l’auter y.',
    'geo.coord.hint.move': 'Da C a D vas ti tuttina sco da B ad A.',
    'geo.coord.hint.same-coord':
      'Tge coordinata è tuttina tar omadus puncts? Lura quinta mo l’autra.',
    'geo.coord.hint.count-squares':
      'Dissegna ils puncts e dumbra ils quadrats tranteren, betg las lingias.',
    'geo.coord.hint.area-sides':
      'Fixescha l’emprim la ladezza (cun las valurs x) e l’autezza (cun las valurs y).',

    'geo.coord.feedback.swapped':
      'Ti has stgamià x ed y. L’emprim vegn x (ir), lura y (rampignar).',
    'geo.coord.feedback.counted-lines':
      'Ti has fatg in pass memia bler. L’origin è 0, betg 1: Dumbra ils pass, betg las lingias.',
    'geo.coord.feedback.step-ignored':
      'Ti has dumbrà quadrats. Qua è in quadrat pli lad che 1: Legia il dumber sin l’axa.',
    'geo.coord.feedback.sign-lost':
      'Las distanzas èn endretg, ma i manca in minus. A sanestra da l’origin e sut l’origin èn ils dumbers negativs.',
    'geo.coord.feedback.one-sign':
      'Il minus stat tar il fauss dumber. Legia mintga axa per sai, cun ses agen segn.',
    'geo.coord.feedback.mirror-wrong-axis-x':
      'Ti has spievlà vi da l’axa y. Vi da l’axa x siglia il punct ensi u engiu: x resta tuttina.',
    'geo.coord.feedback.mirror-wrong-axis-y':
      'Ti has spievlà vi da l’axa x. Vi da l’axa y siglia il punct a sanestra u a dretga: y resta tuttina.',
    'geo.coord.feedback.vertex-order':
      'Tes punct fa la figura ABDC. Va en urden enturn la figura: Suenter C vegn D, e D è puspè sper A.',
    'geo.coord.feedback.across-zero':
      'Il segment va sur la nulla. Dumbra ensemen omaduas parts: a sanestra da 0 e a dretga da 0.',
    'geo.coord.feedback.count-points':
      'Ti has dumbrà ils puncts da la rait. La lunghezza è il dumber da pass tranteren, quai è in pli pauc.',

    'geo.coord.lesson.walk.explain':
      'In sistem da coordinatas ha duas axas: L’axa x giascha, l’axa y stat. Ellas sa cruschan en l’origin O(0|0). Per arrivar tar P vas ti l’emprim a dretga, lura rampignas ti ensi.',
    'geo.coord.lesson.walk.rule':
      'L’emprim ir, lura rampignar: P(3|5) vul dir 3 a dretga, lura 5 ensi. x vegn avant y, sco en l’alfabet.',
    'geo.coord.lesson.order.explain':
      'Qua vesas ti A(3|5) e B(5|3). Quai èn ils medems dumbers, ma dus lieus differents. Perquai è l’urden fix: adina l’emprim x.',
    'geo.coord.lesson.order.lines':
      'Ti pos t’imaginar las axas sco duas lingias da dumbers: Ina giascha, ina stat. In punct ha in dumber sin mintgina.',
    'geo.coord.lesson.quadrants.explain':
      'Las axas van era vinavant sut nulla, sco tar in termometer. A sanestra da l’origin è x negativ, sut l’origin è y negativ.',
    'geo.coord.lesson.quadrants.names':
      'Las axas partan il plaun en quatter quadrants: I a dretga sura, II a sanestra sura, III a sanestra sut, IV a dretga sut. A(4|2) è en I, B(−3|4) en II, C(−5|−2) en III, D(2|−4) en IV.',
    'geo.coord.lesson.corner.explain':
      'Tar in rectangul cun varts parallelas a las axas prendas ti per il quart cantun il x dad in vischin ed il y da l’auter.',
    'geo.coord.lesson.corner.move':
      'Tar in parallelogram ABCD è il pass da B ad A il medem sco il pass da C a D.',

    'geo.coordinates.summary.h-plane': 'Il sistem da coordinatas',
    'geo.coordinates.summary.plane':
      'Duas lingias da dumbers sa cruschan en angul dretg en l’origin O(0|0): l’axa x orizontala, l’axa y verticala. Mintga punct ha exact in pèr da coordinatas.',
    'geo.coordinates.summary.order':
      'L’emprim x, lura y: l’emprim ir, lura rampignar. (3|5) e (5|3) èn puncts differents.',
    'geo.coordinates.summary.walk-picture': 'P(3|5): 3 a dretga, lura 5 ensi.',
    'geo.coordinates.summary.axes':
      'In punct sin l’axa x ha y = 0, per exempel (4|0). In punct sin l’axa y ha x = 0, per exempel (0|2).',
    'geo.coordinates.summary.h-quadrants': 'Quatter quadrants',
    'geo.coordinates.summary.quadrants':
      'A sanestra da l’origin è x negativ, sut l’origin è y negativ. Ils segns din, en tge quadrant ch’in punct è.',
    'geo.coordinates.summary.quadrants-picture':
      'I a dretga sura (+|+), II a sanestra sura (−|+), III a sanestra sut (−|−), IV a dretga sut (+|−).',
    'geo.coordinates.summary.h-shapes': 'Figuras e lunghezzas',
    'geo.coordinates.summary.length':
      'Han dus puncts il medem y, è il segment orizontal. Sia lunghezza è il x pli grond minus il x pli pitschen, era sur la nulla.',
    'geo.coordinates.summary.fourth':
      'Quart cantun dad in parallelogram ABCD: Da C fas ti il medem pass sco da B ad A.',
    'geo.coordinates.summary.word.system': 'sistem da coordinatas',
    'geo.coordinates.summary.word.system.meaning':
      'Duas axas che sa cruschan en angul dretg en l’origin.',
    'geo.coordinates.summary.word.origin': 'origin',
    'geo.coordinates.summary.word.origin.meaning': 'Il punct O(0|0), nua che las axas sa cruschan.',
    'geo.coordinates.summary.word.coordinates': 'coordinatas',
    'geo.coordinates.summary.word.coordinates.meaning':
      'Il pèr da dumbers dad in punct: l’emprim la coordinata x, lura la coordinata y.',
    'geo.coordinates.summary.word.quadrant': 'quadrant',
    'geo.coordinates.summary.word.quadrant.meaning':
      'In dals quatter champs, en ils quals las axas partan il plaun.',
    'geo.coordinates.summary.word.vertex': 'cantun',
    'geo.coordinates.summary.word.vertex.meaning':
      'In cantun dad ina figura, per exempel A da ABCD.',

    'geo.coordinates.use.everyday': 'Ina scolara',
    'geo.coordinates.use.cinema':
      'Sin il bigliet dal kino stat retscha 7, plazza 12. Dus dumbers fixeschan ina plazza, e l’urden fa la differenza: Retscha 12, plazza 7 è in auter sez.',
    'geo.coordinates.use.hiker.who': 'In viandant',
    'geo.coordinates.use.hiker':
      'Sin la charta naziunala svizra stat sper mintga chamona in pèr da coordinatas: l’emprim la valur vers ost, lura la valur vers nord. Il punct zero è lunsch davent, perquai èn ils dumbers gronds: Berna è circa tar {e} | {n} (en meters).',
    'geo.coordinates.use.cnc.who': 'Ina polimecanicra AFQ',
    'geo.coordinates.use.cnc':
      'Ella programmescha ina fresa CNC. Il punct zero è en il center da la pezza da lavur. Las foras stattan en il program sco coordinatas en millimeters, per exempel (20|15) e (−20|15). Cun dumbers stgamiads fiss ina fora al fauss lieu.',
    'geo.coordinates.use.geomatics.who': 'In geomaticher AFQ',
    'geo.coordinates.use.geomatics':
      'El mesira ils cantuns dad ina parcella e memorisescha els sco coordinatas en meters. Èn dus cantuns tuttina auts, è la vart tranteren la differenza da las valurs x.',
    'geo.coordinates.use.game.who': 'Ina sviluppadra da gieus',
    'geo.coordinates.use.game':
      'Ella metta ina figura sin il visur, dumbrà en pixels. Sin il visur dumbra y savens engiu. Il center dad in maletg è tar la mesa ladezza e la mesa autezza.',
    'geo.coordinates.use.game.slider': 'Ladezza dal maletg',
    'geo.coordinates.use.game.middle': 'x dal center',
  },
}
