/**
 * Messages of geo.pythagoras in de-CH, fr-CH, it-CH, en and rm (vocabulary: theory.md section 9). French
 * uses NNBSP before ? ! ; and NBSP before :. Romansh is AI-written and goes to the native review (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'geo.pythagoras.root': 'Wurzel aus {x}',
    'geo.pythagoras.equals': 'gleich',
    'geo.pythagoras.unit.mm': 'mm',
    'geo.pythagoras.unit.mm.spoken': 'Millimeter',
    'geo.pythagoras.unit.cm': 'cm',
    'geo.pythagoras.unit.cm.spoken': 'Zentimeter',
    'geo.pythagoras.unit.m': 'm',
    'geo.pythagoras.unit.m.spoken': 'Meter',
    'geo.pythagoras.unit.cm2': 'cm²',
    'geo.pythagoras.step.find-hyp':
      'Der rechte Winkel liegt zwischen {l1} und {l2}. Gegenüber liegt die Hypotenuse {h}.',
    'geo.pythagoras.step.add': 'Addiere die Quadrate der Katheten: {chain}',
    'geo.pythagoras.step.subtract':
      'Gesucht ist eine Kathete. Subtrahiere die Quadrate, gross minus klein: {chain}',
    'geo.pythagoras.step.root': 'Ziehe die Wurzel: {chain}',
    'geo.pythagoras.step.check-hyp':
      'Also ist {res}. Probe: Das ist länger als jede Kathete und kürzer als {sum}.',
    'geo.pythagoras.step.check-leg':
      'Also ist {res}. Probe: Das ist kürzer als die Hypotenuse mit {c}.',
    'geo.pythagoras.feedback.position':
      'Die Hypotenuse liegt dem rechten Winkel gegenüber, egal wie sie heisst. Hier liegt {c} am rechten Winkel: {c} ist eine Kathete.',
    'geo.pythagoras.feedback.no-root':
      'Das ist das Quadrat der gesuchten Länge. Ziehe noch die Wurzel.',
    'geo.pythagoras.feedback.hyp-added':
      'Die Seiten darf man nicht einfach addieren: Ein solches Dreieck wäre ganz flach. Addiere die Quadrate, dann ziehe die Wurzel.',
    'geo.pythagoras.feedback.doubled':
      'Ein Quadrat ist eine Zahl mal sich selbst: 3² = 3 · 3 = 9, nicht 2 · 3.',
    'geo.pythagoras.feedback.leg-added':
      'Gesucht ist eine Kathete, nicht die Hypotenuse. Eine Kathete ist kürzer als die Hypotenuse: Subtrahiere die Quadrate.',
    'geo.pythagoras.feedback.leg-subtracted':
      'Die Seiten darf man nicht einfach subtrahieren. Subtrahiere die Quadrate, dann ziehe die Wurzel.',
    'geo.pythagoras.feedback.taxicab':
      'Du bist den Häuschen entlang gegangen, zuerst waagrecht, dann senkrecht. Der Abstand ist die gerade Strecke dazwischen: die Hypotenuse.',
    'geo.pythagoras.feedback.full-base':
      'Die Höhe halbiert die Basis. Im rechtwinkligen Dreieck liegt nur die halbe Basis.',

    'geo.pyth.hyp.prompt.square':
      'Die Katheten sind {a} und {b} lang. Wie gross ist das Quadrat über der Hypotenuse {c}?',
    'geo.pyth.hyp.prompt.which': 'Welche Seite ist die Hypotenuse?',
    'geo.pyth.hyp.prompt.bare':
      'Rechtwinkliges Dreieck: Der rechte Winkel liegt zwischen {l1} und {l2}. Es ist {g1} und {g2}. Berechne {h}.',
    'geo.pyth.hyp.prompt.picture': 'Berechne die Länge der Hypotenuse.',
    'geo.pyth.hyp.step.squares': 'Die Quadrate über den Katheten: {a2} und {b2}.',
    'geo.pyth.hyp.step.square-sum':
      'Zusammen sind sie so gross wie das Quadrat über der Hypotenuse: {chain}',
    'geo.pyth.hyp.step.which-angle':
      'Suche das Zeichen für den rechten Winkel. Er liegt zwischen den Seiten {l1} und {l2}: Das sind die Katheten.',
    'geo.pyth.hyp.step.which-result':
      'Die Hypotenuse liegt dem rechten Winkel gegenüber und ist die längste Seite: {h}.',
    'geo.pyth.hyp.hint.squares':
      'Das Quadrat über der Hypotenuse ist so gross wie die beiden anderen Quadrate zusammen.',
    'geo.pyth.hyp.hint.square-sum': 'Rechne {eq}.',
    'geo.pyth.hyp.hint.angle':
      'Suche zuerst den rechten Winkel. Die Seite gegenüber ist die Hypotenuse.',
    'geo.pyth.hyp.hint.opposite': 'Die Hypotenuse ist die längste Seite.',
    'geo.pyth.hyp.hint.formula': '{eq}: Addiere die Quadrate, dann ziehe die Wurzel.',
    'geo.pyth.hyp.lesson.squares':
      'Zeichne über jeder Seite eines rechtwinkligen Dreiecks ein Quadrat. Zähle die Häuschen: {sum}. Die zwei kleinen Quadrate sind zusammen so gross wie das grosse. Das ist der Satz des Pythagoras: {eq}.',
    'geo.pyth.hyp.lesson.recipe':
      'So gehst du vor: Suche den rechten Winkel. Die Seite gegenüber ist die Hypotenuse c, die längste Seite. Für c addierst du die Quadrate der Katheten und ziehst die Wurzel.',
    'geo.pyth.hyp.lesson.puzzle':
      'Zwei gleich grosse Quadrate, in jedem liegen vier gleiche rechtwinklige Dreiecke. Links bleibt ein schräges Quadrat frei: c². Rechts bleiben zwei Quadrate frei: a² und b².',
    'geo.pyth.hyp.lesson.puzzle-end':
      'Die grossen Quadrate sind gleich, die Dreiecke auch. Also sind die freien Flächen gleich gross: {eq}.',

    'geo.pyth.leg.prompt.bare':
      'Rechtwinkliges Dreieck: Der rechte Winkel liegt zwischen {l1} und {l2}. Es ist {g1} und {g2}. Berechne {x}.',
    'geo.pyth.leg.prompt.picture': 'Berechne die Länge der fehlenden Kathete.',
    'geo.pyth.leg.hint.find':
      'Welche Seite ist die Hypotenuse? Sie liegt dem rechten Winkel gegenüber.',
    'geo.pyth.leg.hint.formula': '{eq}: Subtrahiere die Quadrate, dann ziehe die Wurzel.',
    'geo.pyth.leg.lesson.explain':
      'Kennst du die Hypotenuse und eine Kathete, fehlt eine Kathete. Ihr Quadrat ist der Rest: {eq}. Also subtrahierst du die Quadrate, gross minus klein, und ziehst die Wurzel.',

    'geo.pyth.apply.point': '{name}({x}|{y})',
    'geo.pyth.apply.prompt.rect':
      'Ein Rechteck ist {w} lang und {h} breit. Wie lang ist die Diagonale?',
    'geo.pyth.apply.prompt.side':
      'Ein Rechteck ist {w} lang. Seine Diagonale misst {d}. Wie breit ist es?',
    'geo.pyth.apply.prompt.ladder':
      'Eine Leiter ist {len} lang. Ihr Fuss steht {foot} von der Wand entfernt. Wie hoch reicht sie an der Wand?',
    'geo.pyth.apply.prompt.ladder-len':
      'Eine Leiter soll an der Wand {height} hoch reichen. Ihr Fuss steht {foot} von der Wand entfernt. Wie lang ist die Leiter?',
    'geo.pyth.apply.prompt.dist': 'Wie weit sind die Punkte {A} und {B} voneinander entfernt?',
    'geo.pyth.apply.prompt.iso':
      'Ein gleichschenkliges Dreieck hat die Basis {g} und zwei Schenkel von {s}. Wie hoch ist es?',
    'geo.pyth.apply.prompt.converse':
      'Ein Dreieck hat die Seiten {x}, {y} und {z}. Ist es rechtwinklig?',
    'geo.pyth.apply.prompt.space':
      'Ein Quader hat die Kanten {a}, {b} und {c}. Wie lang ist seine Raumdiagonale? Sie geht von einer Ecke quer durch den Quader zur gegenüberliegenden Ecke.',
    'geo.pyth.apply.converse.yes': 'Ja, rechtwinklig',
    'geo.pyth.apply.converse.no': 'Nein, nicht rechtwinklig',
    'geo.pyth.apply.step.rect':
      'Die Diagonale teilt das Rechteck in zwei rechtwinklige Dreiecke. Die Diagonale ist ihre Hypotenuse.',
    'geo.pyth.apply.step.rect-result': 'Die Diagonale ist {len} lang.',
    'geo.pyth.apply.step.rect-side':
      'Die Diagonale teilt das Rechteck in zwei rechtwinklige Dreiecke. Die Diagonale ist die Hypotenuse, die gesuchte Seite eine Kathete.',
    'geo.pyth.apply.step.side-result': 'Das Rechteck ist {len} breit.',
    'geo.pyth.apply.step.ladder':
      'Wand, Boden und Leiter bilden ein rechtwinkliges Dreieck. Der rechte Winkel ist unten an der Wand, die Leiter ist die Hypotenuse.',
    'geo.pyth.apply.step.ladder-result': 'Die Leiter reicht {len} hoch.',
    'geo.pyth.apply.step.ladder-len-result': 'Die Leiter muss {len} lang sein.',
    'geo.pyth.apply.step.dist':
      'Gehe von A nach B zuerst waagrecht, dann senkrecht: {dx} und {dy} Einheiten. Das sind die Katheten, die Strecke AB ist die Hypotenuse.',
    'geo.pyth.apply.step.dist-result': 'Die Punkte sind {d} Einheiten voneinander entfernt.',
    'geo.pyth.apply.step.iso':
      'Die Höhe halbiert die Basis: {half}. Halbe Basis, Höhe und Schenkel bilden ein rechtwinkliges Dreieck; der Schenkel ist die Hypotenuse.',
    'geo.pyth.apply.step.iso-result': 'Das Dreieck ist {len} hoch.',
    'geo.pyth.apply.step.converse-longest':
      'Die längste Seite ist {z}. Nur sie kann die Hypotenuse sein.',
    'geo.pyth.apply.step.converse-squares':
      'Die zwei kürzeren Seiten: {short}. Die längste Seite: {long}.',
    'geo.pyth.apply.step.converse-yes': 'Beide Ergebnisse sind gleich. {answer}.',
    'geo.pyth.apply.step.converse-no': 'Die Ergebnisse sind verschieden. {answer}.',
    'geo.pyth.apply.step.space-base':
      'Zuerst die Diagonale {e} der Grundfläche: {chain}. Die Wurzel brauchst du nicht.',
    'geo.pyth.apply.step.space-diag':
      '{e}, die Kante {c} und die Raumdiagonale {d} bilden ein rechtwinkliges Dreieck: {chain}',
    'geo.pyth.apply.step.space-result': 'Die Raumdiagonale ist {len} lang.',
    'geo.pyth.apply.hint.find': 'Suche das rechtwinklige Dreieck. Welche Seite ist die Hypotenuse?',
    'geo.pyth.apply.hint.rect':
      'Die Diagonale ist die Hypotenuse, die Rechteckseiten sind die Katheten.',
    'geo.pyth.apply.hint.ladder':
      'Die Leiter ist die Hypotenuse. Wand und Boden bilden den rechten Winkel.',
    'geo.pyth.apply.hint.dist':
      'Von A nach B sind es {dx} Einheiten waagrecht und {dy} Einheiten senkrecht. Das sind die Katheten.',
    'geo.pyth.apply.hint.iso': 'Die Höhe halbiert die Basis. Rechne mit der halben Basis {half}.',
    'geo.pyth.apply.hint.converse':
      'Vergleiche die Quadrate der zwei kürzeren Seiten zusammen mit dem Quadrat der längsten.',
    'geo.pyth.apply.hint.longest': 'Sind sie gleich, ist das Dreieck rechtwinklig.',
    'geo.pyth.apply.hint.space':
      'Rechne zuerst die Diagonale der Grundfläche, dann die Raumdiagonale.',
    'geo.pyth.apply.hint.space-formula': 'Am Schluss gilt {eq}.',
    'geo.pyth.apply.lesson.explain':
      'In vielen Aufgaben steckt ein rechtwinkliges Dreieck: im Rechteck mit der Diagonale, bei der Leiter an der Wand, zwischen zwei Punkten im Koordinatensystem. Zeichne es ein, suche die Hypotenuse, dann rechne wie gewohnt.',

    'geo.pythagoras.summary.h-theorem': 'Der Satz',
    'geo.pythagoras.summary.theorem':
      'Im rechtwinkligen Dreieck liegt die Hypotenuse c dem rechten Winkel gegenüber; sie ist die längste Seite. Die Katheten a und b bilden den rechten Winkel.',
    'geo.pythagoras.summary.squares':
      'Die Quadrate über den Katheten sind zusammen so gross wie das Quadrat über der Hypotenuse: 9 + 16 = 25.',
    'geo.pythagoras.summary.h-hyp': 'Hypotenuse berechnen',
    'geo.pythagoras.summary.hyp': 'Addiere die Quadrate der Katheten, dann ziehe die Wurzel.',
    'geo.pythagoras.summary.h-leg': 'Kathete berechnen',
    'geo.pythagoras.summary.leg':
      'Subtrahiere die Quadrate, gross minus klein, dann ziehe die Wurzel.',
    'geo.pythagoras.summary.h-apply': 'Anwenden',
    'geo.pythagoras.summary.apply':
      'Suche das rechtwinklige Dreieck: die Diagonale im Rechteck, die Leiter an der Wand, die Strecke zwischen zwei Punkten, die Höhe im gleichschenkligen Dreieck. Mache immer die Probe: Die Hypotenuse ist die längste Seite.',
    'geo.pythagoras.summary.converse':
      'Umkehrung: Gilt für die Seiten eines Dreiecks a² + b² = c², dann ist es rechtwinklig. Mit 3, 4 und 5 m Schnur steckt man einen rechten Winkel ab.',
    'geo.pythagoras.word.hypotenuse': 'Hypotenuse',
    'geo.pythagoras.word.hypotenuse.meaning':
      'Die längste Seite im rechtwinkligen Dreieck. Sie liegt dem rechten Winkel gegenüber.',
    'geo.pythagoras.word.leg': 'Kathete',
    'geo.pythagoras.word.leg.meaning': 'Eine der zwei Seiten, die den rechten Winkel bilden.',
    'geo.pythagoras.word.right-angle': 'rechter Winkel',
    'geo.pythagoras.word.right-angle.meaning':
      'Ein Winkel von 90°, markiert mit einem kleinen Quadrat.',
    'geo.pythagoras.word.root': 'Quadratwurzel',
    'geo.pythagoras.word.root.meaning':
      'Die Zahl, die mit sich selbst multipliziert die gegebene Zahl ergibt: Die Wurzel aus 25 ist 5.',
    'geo.pythagoras.word.triple': 'pythagoreisches Zahlentripel',
    'geo.pythagoras.word.triple.meaning':
      'Drei ganze Zahlen mit a² + b² = c², zum Beispiel 3, 4, 5 oder 5, 12, 13.',
    'geo.pythagoras.word.converse': 'Umkehrung',
    'geo.pythagoras.word.converse.meaning': 'Gilt a² + b² = c², dann ist das Dreieck rechtwinklig.',
    'geo.pythagoras.use.everyday': 'Im Alltag',
    'geo.pythagoras.use.tv':
      'Eine Familie kauft einen Fernseher. Bildschirme werden mit der Diagonale angegeben. Ein Bildschirm ist 120 cm breit und 67.5 cm hoch. Seine Diagonale ist die Hypotenuse: etwa 138 cm.',
    'geo.pythagoras.use.field':
      'Ein Sportplatz ist 80 m lang und 60 m breit. Wer quer über den Platz geht, läuft 100 m statt 140 m den Rändern entlang.',
    'geo.pythagoras.use.rafter.who': 'Zimmerin EFZ',
    'geo.pythagoras.use.rafter':
      'Sie schneidet die Sparren für ein Dach zu. Das Dach steigt auf 4 m Länge um 3 m an. Ein Sparren ist die Hypotenuse: 5 m, dazu kommt der Dachvorsprung.',
    'geo.pythagoras.use.mason.who': 'Maurer EFZ',
    'geo.pythagoras.use.mason':
      'Auf der Baustelle prüft er eine Ecke: 3 m auf der einen Seite, 4 m auf der anderen. Misst die Diagonale genau 5 m, ist die Ecke rechtwinklig. Das ist die Umkehrung des Satzes.',
    'geo.pythagoras.use.mason.slider': 'Vielfaches k',
    'geo.pythagoras.use.mason.side1': 'Erste Seite',
    'geo.pythagoras.use.mason.side2': 'Zweite Seite',
    'geo.pythagoras.use.mason.diag': 'Diagonale',
  },
  'fr-CH': {
    'geo.pythagoras.root': 'la racine carrée de {x}',
    'geo.pythagoras.equals': 'égale',
    'geo.pythagoras.unit.mm': 'mm',
    'geo.pythagoras.unit.mm.spoken': 'millimètres',
    'geo.pythagoras.unit.cm': 'cm',
    'geo.pythagoras.unit.cm.spoken': 'centimètres',
    'geo.pythagoras.unit.m': 'm',
    'geo.pythagoras.unit.m.spoken': 'mètres',
    'geo.pythagoras.unit.cm2': 'cm²',
    'geo.pythagoras.step.find-hyp':
      'L’angle droit est entre {l1} et {l2}. En face se trouve l’hypoténuse {h}.',
    'geo.pythagoras.step.add': 'Additionne les carrés des cathètes : {chain}',
    'geo.pythagoras.step.subtract':
      'On cherche une cathète. Soustrais les carrés, le grand moins le petit : {chain}',
    'geo.pythagoras.step.root': 'Prends la racine carrée : {chain}',
    'geo.pythagoras.step.check-hyp':
      'Donc {res}. Vérification : c’est plus long que chaque cathète et plus court que {sum}.',
    'geo.pythagoras.step.check-leg':
      'Donc {res}. Vérification : c’est plus court que l’hypoténuse de {c}.',
    'geo.pythagoras.feedback.position':
      'L’hypoténuse est en face de l’angle droit, quel que soit son nom. Ici, {c} touche l’angle droit : {c} est une cathète.',
    'geo.pythagoras.feedback.no-root':
      'C’est le carré de la longueur cherchée. Prends encore la racine carrée.',
    'geo.pythagoras.feedback.hyp-added':
      'On ne peut pas simplement additionner les côtés : un tel triangle serait tout plat. Additionne les carrés, puis prends la racine carrée.',
    'geo.pythagoras.feedback.doubled':
      'Un carré, c’est un nombre multiplié par lui-même : 3² = 3 · 3 = 9, pas 2 · 3.',
    'geo.pythagoras.feedback.leg-added':
      'On cherche une cathète, pas l’hypoténuse. Une cathète est plus courte que l’hypoténuse : soustrais les carrés.',
    'geo.pythagoras.feedback.leg-subtracted':
      'On ne peut pas simplement soustraire les côtés. Soustrais les carrés, puis prends la racine carrée.',
    'geo.pythagoras.feedback.taxicab':
      'Tu as suivi les carreaux, d’abord à l’horizontale, puis à la verticale. La distance est le segment droit entre les deux : l’hypoténuse.',
    'geo.pythagoras.feedback.full-base':
      'La hauteur partage la base en deux. Dans le triangle rectangle, il n’y a que la moitié de la base.',

    'geo.pyth.hyp.prompt.square':
      'Les cathètes mesurent {a} et {b}. Quelle est l’aire du carré construit sur l’hypoténuse {c} ?',
    'geo.pyth.hyp.prompt.which': 'Quel côté est l’hypoténuse ?',
    'geo.pyth.hyp.prompt.bare':
      'Triangle rectangle : l’angle droit est entre {l1} et {l2}. On a {g1} et {g2}. Calcule {h}.',
    'geo.pyth.hyp.prompt.picture': 'Calcule la longueur de l’hypoténuse.',
    'geo.pyth.hyp.step.squares': 'Les carrés sur les cathètes : {a2} et {b2}.',
    'geo.pyth.hyp.step.square-sum':
      'Ensemble, ils sont aussi grands que le carré sur l’hypoténuse : {chain}',
    'geo.pyth.hyp.step.which-angle':
      'Cherche le signe de l’angle droit. Il est entre les côtés {l1} et {l2} : ce sont les cathètes.',
    'geo.pyth.hyp.step.which-result':
      'L’hypoténuse est en face de l’angle droit et c’est le côté le plus long : {h}.',
    'geo.pyth.hyp.hint.squares':
      'Le carré sur l’hypoténuse est aussi grand que les deux autres carrés ensemble.',
    'geo.pyth.hyp.hint.square-sum': 'Calcule {eq}.',
    'geo.pyth.hyp.hint.angle': 'Cherche d’abord l’angle droit. Le côté en face est l’hypoténuse.',
    'geo.pyth.hyp.hint.opposite': 'L’hypoténuse est le côté le plus long.',
    'geo.pyth.hyp.hint.formula': '{eq} : additionne les carrés, puis prends la racine carrée.',
    'geo.pyth.hyp.lesson.squares':
      'Dessine un carré sur chaque côté d’un triangle rectangle. Compte les carreaux : {sum}. Les deux petits carrés ensemble sont aussi grands que le grand. C’est le théorème de Pythagore : {eq}.',
    'geo.pyth.hyp.lesson.recipe':
      'Voici comment faire : cherche l’angle droit. Le côté en face est l’hypoténuse c, le côté le plus long. Pour c, tu additionnes les carrés des cathètes et tu prends la racine carrée.',
    'geo.pyth.hyp.lesson.puzzle':
      'Deux carrés de même taille ; dans chacun, quatre triangles rectangles égaux. À gauche, il reste un carré penché : c². À droite, il reste deux carrés : a² et b².',
    'geo.pyth.hyp.lesson.puzzle-end':
      'Les grands carrés sont égaux, les triangles aussi. Donc les surfaces libres sont égales : {eq}.',

    'geo.pyth.leg.prompt.bare':
      'Triangle rectangle : l’angle droit est entre {l1} et {l2}. On a {g1} et {g2}. Calcule {x}.',
    'geo.pyth.leg.prompt.picture': 'Calcule la longueur de la cathète qui manque.',
    'geo.pyth.leg.hint.find': 'Quel côté est l’hypoténuse ? Il est en face de l’angle droit.',
    'geo.pyth.leg.hint.formula': '{eq} : soustrais les carrés, puis prends la racine carrée.',
    'geo.pyth.leg.lesson.explain':
      'Si tu connais l’hypoténuse et une cathète, il manque une cathète. Son carré est le reste : {eq}. Tu soustrais donc les carrés, le grand moins le petit, et tu prends la racine carrée.',

    'geo.pyth.apply.point': '{name}({x} ; {y})',
    'geo.pyth.apply.prompt.rect':
      'Un rectangle mesure {w} de long et {h} de large. Quelle est la longueur de la diagonale ?',
    'geo.pyth.apply.prompt.side':
      'Un rectangle mesure {w} de long. Sa diagonale mesure {d}. Quelle est sa largeur ?',
    'geo.pyth.apply.prompt.ladder':
      'Une échelle mesure {len}. Son pied est à {foot} du mur. Jusqu’à quelle hauteur arrive-t-elle sur le mur ?',
    'geo.pyth.apply.prompt.ladder-len':
      'Une échelle doit arriver à {height} de haut sur le mur. Son pied est à {foot} du mur. Quelle est la longueur de l’échelle ?',
    'geo.pyth.apply.prompt.dist': 'Quelle est la distance entre les points {A} et {B} ?',
    'geo.pyth.apply.prompt.iso':
      'Un triangle isocèle a une base de {g} et deux côtés égaux de {s}. Quelle est sa hauteur ?',
    'geo.pyth.apply.prompt.converse': 'Un triangle a les côtés {x}, {y} et {z}. Est-il rectangle ?',
    'geo.pyth.apply.prompt.space':
      'Un pavé droit a les arêtes {a}, {b} et {c}. Quelle est la longueur de sa diagonale ? Elle va d’un sommet à travers le pavé jusqu’au sommet opposé.',
    'geo.pyth.apply.converse.yes': 'Oui, rectangle',
    'geo.pyth.apply.converse.no': 'Non, pas rectangle',
    'geo.pyth.apply.step.rect':
      'La diagonale partage le rectangle en deux triangles rectangles. La diagonale est leur hypoténuse.',
    'geo.pyth.apply.step.rect-result': 'La diagonale mesure {len}.',
    'geo.pyth.apply.step.rect-side':
      'La diagonale partage le rectangle en deux triangles rectangles. La diagonale est l’hypoténuse, le côté cherché une cathète.',
    'geo.pyth.apply.step.side-result': 'Le rectangle mesure {len} de large.',
    'geo.pyth.apply.step.ladder':
      'Le mur, le sol et l’échelle forment un triangle rectangle. L’angle droit est en bas du mur, l’échelle est l’hypoténuse.',
    'geo.pyth.apply.step.ladder-result': 'L’échelle arrive à {len} de haut.',
    'geo.pyth.apply.step.ladder-len-result': 'L’échelle doit mesurer {len}.',
    'geo.pyth.apply.step.dist':
      'Va de A à B d’abord à l’horizontale, puis à la verticale : {dx} et {dy} unités. Ce sont les cathètes, le segment AB est l’hypoténuse.',
    'geo.pyth.apply.step.dist-result': 'Les points sont à {d} unités l’un de l’autre.',
    'geo.pyth.apply.step.iso':
      'La hauteur partage la base en deux : {half}. La demi-base, la hauteur et le côté forment un triangle rectangle ; le côté est l’hypoténuse.',
    'geo.pyth.apply.step.iso-result': 'Le triangle mesure {len} de haut.',
    'geo.pyth.apply.step.converse-longest':
      'Le côté le plus long est {z}. Lui seul peut être l’hypoténuse.',
    'geo.pyth.apply.step.converse-squares':
      'Les deux côtés plus courts : {short}. Le côté le plus long : {long}.',
    'geo.pyth.apply.step.converse-yes': 'Les deux résultats sont égaux. {answer}.',
    'geo.pyth.apply.step.converse-no': 'Les résultats sont différents. {answer}.',
    'geo.pyth.apply.step.space-base':
      'D’abord la diagonale {e} de la base : {chain}. Tu n’as pas besoin de la racine.',
    'geo.pyth.apply.step.space-diag':
      '{e}, l’arête {c} et la diagonale {d} du pavé forment un triangle rectangle : {chain}',
    'geo.pyth.apply.step.space-result': 'La diagonale du pavé mesure {len}.',
    'geo.pyth.apply.hint.find': 'Cherche le triangle rectangle. Quel côté est l’hypoténuse ?',
    'geo.pyth.apply.hint.rect':
      'La diagonale est l’hypoténuse, les côtés du rectangle sont les cathètes.',
    'geo.pyth.apply.hint.ladder':
      'L’échelle est l’hypoténuse. Le mur et le sol forment l’angle droit.',
    'geo.pyth.apply.hint.dist':
      'De A à B, il y a {dx} unités à l’horizontale et {dy} unités à la verticale. Ce sont les cathètes.',
    'geo.pyth.apply.hint.iso':
      'La hauteur partage la base en deux. Calcule avec la demi-base {half}.',
    'geo.pyth.apply.hint.converse':
      'Compare les carrés des deux côtés plus courts, ensemble, avec le carré du plus long.',
    'geo.pyth.apply.hint.longest': 'S’ils sont égaux, le triangle est rectangle.',
    'geo.pyth.apply.hint.space':
      'Calcule d’abord la diagonale de la base, puis la diagonale du pavé.',
    'geo.pyth.apply.hint.space-formula': 'À la fin, on a {eq}.',
    'geo.pyth.apply.lesson.explain':
      'Beaucoup de problèmes cachent un triangle rectangle : dans le rectangle avec sa diagonale, avec l’échelle contre le mur, entre deux points d’un repère. Dessine-le, cherche l’hypoténuse, puis calcule comme d’habitude.',

    'geo.pythagoras.summary.h-theorem': 'Le théorème',
    'geo.pythagoras.summary.theorem':
      'Dans le triangle rectangle, l’hypoténuse c est en face de l’angle droit ; c’est le côté le plus long. Les cathètes a et b forment l’angle droit.',
    'geo.pythagoras.summary.squares':
      'Les carrés sur les cathètes sont ensemble aussi grands que le carré sur l’hypoténuse : 9 + 16 = 25.',
    'geo.pythagoras.summary.h-hyp': 'Calculer l’hypoténuse',
    'geo.pythagoras.summary.hyp':
      'Additionne les carrés des cathètes, puis prends la racine carrée.',
    'geo.pythagoras.summary.h-leg': 'Calculer une cathète',
    'geo.pythagoras.summary.leg':
      'Soustrais les carrés, le grand moins le petit, puis prends la racine carrée.',
    'geo.pythagoras.summary.h-apply': 'Appliquer',
    'geo.pythagoras.summary.apply':
      'Cherche le triangle rectangle : la diagonale du rectangle, l’échelle contre le mur, le segment entre deux points, la hauteur du triangle isocèle. Vérifie toujours : l’hypoténuse est le côté le plus long.',
    'geo.pythagoras.summary.converse':
      'Réciproque : si les côtés d’un triangle vérifient a² + b² = c², il est rectangle. Avec 3, 4 et 5 m de ficelle, on trace un angle droit.',
    'geo.pythagoras.word.hypotenuse': 'hypoténuse',
    'geo.pythagoras.word.hypotenuse.meaning':
      'Le côté le plus long du triangle rectangle. Il est en face de l’angle droit.',
    'geo.pythagoras.word.leg': 'cathète',
    'geo.pythagoras.word.leg.meaning': 'Un des deux côtés qui forment l’angle droit.',
    'geo.pythagoras.word.right-angle': 'angle droit',
    'geo.pythagoras.word.right-angle.meaning': 'Un angle de 90°, marqué par un petit carré.',
    'geo.pythagoras.word.root': 'racine carrée',
    'geo.pythagoras.word.root.meaning':
      'Le nombre qui, multiplié par lui-même, donne le nombre donné : la racine carrée de 25 est 5.',
    'geo.pythagoras.word.triple': 'triplet pythagoricien',
    'geo.pythagoras.word.triple.meaning':
      'Trois nombres entiers avec a² + b² = c², par exemple 3, 4, 5 ou 5, 12, 13.',
    'geo.pythagoras.word.converse': 'réciproque',
    'geo.pythagoras.word.converse.meaning': 'Si a² + b² = c², alors le triangle est rectangle.',
    'geo.pythagoras.use.everyday': 'Au quotidien',
    'geo.pythagoras.use.tv':
      'Une famille achète un téléviseur. Les écrans sont indiqués par leur diagonale. Un écran mesure 120 cm de large et 67,5 cm de haut. Sa diagonale est l’hypoténuse : environ 138 cm.',
    'geo.pythagoras.use.field':
      'Un terrain de sport mesure 80 m de long et 60 m de large. Qui le traverse en diagonale parcourt 100 m au lieu de 140 m le long des bords.',
    'geo.pythagoras.use.rafter.who': 'Charpentière CFC',
    'geo.pythagoras.use.rafter':
      'Elle coupe les chevrons d’un toit. Le toit monte de 3 m sur 4 m de longueur. Un chevron est l’hypoténuse : 5 m, plus le débord du toit.',
    'geo.pythagoras.use.mason.who': 'Maçon CFC',
    'geo.pythagoras.use.mason':
      'Sur le chantier, il vérifie un angle : 3 m d’un côté, 4 m de l’autre. Si la diagonale mesure exactement 5 m, l’angle est droit. C’est la réciproque du théorème.',
    'geo.pythagoras.use.mason.slider': 'Multiple k',
    'geo.pythagoras.use.mason.side1': 'Premier côté',
    'geo.pythagoras.use.mason.side2': 'Deuxième côté',
    'geo.pythagoras.use.mason.diag': 'Diagonale',
  },
  'it-CH': {
    'geo.pythagoras.root': 'la radice quadrata di {x}',
    'geo.pythagoras.equals': 'uguale',
    'geo.pythagoras.unit.mm': 'mm',
    'geo.pythagoras.unit.mm.spoken': 'millimetri',
    'geo.pythagoras.unit.cm': 'cm',
    'geo.pythagoras.unit.cm.spoken': 'centimetri',
    'geo.pythagoras.unit.m': 'm',
    'geo.pythagoras.unit.m.spoken': 'metri',
    'geo.pythagoras.unit.cm2': 'cm²',
    'geo.pythagoras.step.find-hyp':
      'L’angolo retto è tra {l1} e {l2}. Di fronte c’è l’ipotenusa {h}.',
    'geo.pythagoras.step.add': 'Addiziona i quadrati dei cateti: {chain}',
    'geo.pythagoras.step.subtract':
      'Si cerca un cateto. Sottrai i quadrati, grande meno piccolo: {chain}',
    'geo.pythagoras.step.root': 'Estrai la radice: {chain}',
    'geo.pythagoras.step.check-hyp':
      'Quindi {res}. Verifica: è più lunga di ogni cateto e più corta di {sum}.',
    'geo.pythagoras.step.check-leg': 'Quindi {res}. Verifica: è più corto dell’ipotenusa di {c}.',
    'geo.pythagoras.feedback.position':
      'L’ipotenusa sta di fronte all’angolo retto, comunque si chiami. Qui {c} tocca l’angolo retto: {c} è un cateto.',
    'geo.pythagoras.feedback.no-root':
      'Questo è il quadrato della lunghezza cercata. Estrai ancora la radice.',
    'geo.pythagoras.feedback.hyp-added':
      'I lati non si possono semplicemente addizionare: un triangolo così sarebbe piatto. Addiziona i quadrati, poi estrai la radice.',
    'geo.pythagoras.feedback.doubled':
      'Un quadrato è un numero per sé stesso: 3² = 3 · 3 = 9, non 2 · 3.',
    'geo.pythagoras.feedback.leg-added':
      'Si cerca un cateto, non l’ipotenusa. Un cateto è più corto dell’ipotenusa: sottrai i quadrati.',
    'geo.pythagoras.feedback.leg-subtracted':
      'I lati non si possono semplicemente sottrarre. Sottrai i quadrati, poi estrai la radice.',
    'geo.pythagoras.feedback.taxicab':
      'Sei andato lungo i quadretti, prima in orizzontale, poi in verticale. La distanza è il segmento dritto tra i due punti: l’ipotenusa.',
    'geo.pythagoras.feedback.full-base':
      'L’altezza divide la base a metà. Nel triangolo rettangolo c’è solo metà base.',

    'geo.pyth.hyp.prompt.square':
      'I cateti sono lunghi {a} e {b}. Quanto è grande il quadrato sull’ipotenusa {c}?',
    'geo.pyth.hyp.prompt.which': 'Quale lato è l’ipotenusa?',
    'geo.pyth.hyp.prompt.bare':
      'Triangolo rettangolo: l’angolo retto è tra {l1} e {l2}. Si ha {g1} e {g2}. Calcola {h}.',
    'geo.pyth.hyp.prompt.picture': 'Calcola la lunghezza dell’ipotenusa.',
    'geo.pyth.hyp.step.squares': 'I quadrati sui cateti: {a2} e {b2}.',
    'geo.pyth.hyp.step.square-sum':
      'Insieme sono grandi quanto il quadrato sull’ipotenusa: {chain}',
    'geo.pyth.hyp.step.which-angle':
      'Cerca il segno dell’angolo retto. Sta tra i lati {l1} e {l2}: questi sono i cateti.',
    'geo.pyth.hyp.step.which-result':
      'L’ipotenusa sta di fronte all’angolo retto ed è il lato più lungo: {h}.',
    'geo.pyth.hyp.hint.squares':
      'Il quadrato sull’ipotenusa è grande quanto gli altri due quadrati insieme.',
    'geo.pyth.hyp.hint.square-sum': 'Calcola {eq}.',
    'geo.pyth.hyp.hint.angle': 'Cerca prima l’angolo retto. Il lato di fronte è l’ipotenusa.',
    'geo.pyth.hyp.hint.opposite': 'L’ipotenusa è il lato più lungo.',
    'geo.pyth.hyp.hint.formula': '{eq}: addiziona i quadrati, poi estrai la radice.',
    'geo.pyth.hyp.lesson.squares':
      'Disegna un quadrato su ogni lato di un triangolo rettangolo. Conta i quadretti: {sum}. I due quadrati piccoli insieme sono grandi quanto quello grande. Questo è il teorema di Pitagora: {eq}.',
    'geo.pyth.hyp.lesson.recipe':
      'Ecco come fare: cerca l’angolo retto. Il lato di fronte è l’ipotenusa c, il lato più lungo. Per c addizioni i quadrati dei cateti ed estrai la radice.',
    'geo.pyth.hyp.lesson.puzzle':
      'Due quadrati uguali; in ognuno ci sono quattro triangoli rettangoli uguali. A sinistra resta libero un quadrato inclinato: c². A destra restano liberi due quadrati: a² e b².',
    'geo.pyth.hyp.lesson.puzzle-end':
      'I quadrati grandi sono uguali, i triangoli anche. Quindi le superfici libere sono uguali: {eq}.',

    'geo.pyth.leg.prompt.bare':
      'Triangolo rettangolo: l’angolo retto è tra {l1} e {l2}. Si ha {g1} e {g2}. Calcola {x}.',
    'geo.pyth.leg.prompt.picture': 'Calcola la lunghezza del cateto che manca.',
    'geo.pyth.leg.hint.find': 'Quale lato è l’ipotenusa? Sta di fronte all’angolo retto.',
    'geo.pyth.leg.hint.formula': '{eq}: sottrai i quadrati, poi estrai la radice.',
    'geo.pyth.leg.lesson.explain':
      'Se conosci l’ipotenusa e un cateto, manca un cateto. Il suo quadrato è il resto: {eq}. Quindi sottrai i quadrati, grande meno piccolo, ed estrai la radice.',

    'geo.pyth.apply.point': '{name}({x}; {y})',
    'geo.pyth.apply.prompt.rect':
      'Un rettangolo è lungo {w} e largo {h}. Quanto è lunga la diagonale?',
    'geo.pyth.apply.prompt.side':
      'Un rettangolo è lungo {w}. La sua diagonale misura {d}. Quanto è largo?',
    'geo.pyth.apply.prompt.ladder':
      'Una scala è lunga {len}. Il suo piede è a {foot} dal muro. Fino a che altezza arriva sul muro?',
    'geo.pyth.apply.prompt.ladder-len':
      'Una scala deve arrivare a {height} di altezza sul muro. Il suo piede è a {foot} dal muro. Quanto è lunga la scala?',
    'geo.pyth.apply.prompt.dist': 'Quanto distano i punti {A} e {B}?',
    'geo.pyth.apply.prompt.iso':
      'Un triangolo isoscele ha la base {g} e due lati obliqui di {s}. Quanto è alto?',
    'geo.pyth.apply.prompt.converse': 'Un triangolo ha i lati {x}, {y} e {z}. È rettangolo?',
    'geo.pyth.apply.prompt.space':
      'Un parallelepipedo rettangolo ha gli spigoli {a}, {b} e {c}. Quanto è lunga la sua diagonale? Va da un vertice, attraverso il solido, al vertice opposto.',
    'geo.pyth.apply.converse.yes': 'Sì, rettangolo',
    'geo.pyth.apply.converse.no': 'No, non rettangolo',
    'geo.pyth.apply.step.rect':
      'La diagonale divide il rettangolo in due triangoli rettangoli. La diagonale è la loro ipotenusa.',
    'geo.pyth.apply.step.rect-result': 'La diagonale è lunga {len}.',
    'geo.pyth.apply.step.rect-side':
      'La diagonale divide il rettangolo in due triangoli rettangoli. La diagonale è l’ipotenusa, il lato cercato un cateto.',
    'geo.pyth.apply.step.side-result': 'Il rettangolo è largo {len}.',
    'geo.pyth.apply.step.ladder':
      'Muro, pavimento e scala formano un triangolo rettangolo. L’angolo retto è in basso al muro, la scala è l’ipotenusa.',
    'geo.pyth.apply.step.ladder-result': 'La scala arriva a {len} di altezza.',
    'geo.pyth.apply.step.ladder-len-result': 'La scala deve essere lunga {len}.',
    'geo.pyth.apply.step.dist':
      'Vai da A a B prima in orizzontale, poi in verticale: {dx} e {dy} unità. Questi sono i cateti, il segmento AB è l’ipotenusa.',
    'geo.pyth.apply.step.dist-result': 'I punti distano {d} unità.',
    'geo.pyth.apply.step.iso':
      'L’altezza divide la base a metà: {half}. Metà base, altezza e lato obliquo formano un triangolo rettangolo; il lato obliquo è l’ipotenusa.',
    'geo.pyth.apply.step.iso-result': 'Il triangolo è alto {len}.',
    'geo.pyth.apply.step.converse-longest':
      'Il lato più lungo è {z}. Solo lui può essere l’ipotenusa.',
    'geo.pyth.apply.step.converse-squares':
      'I due lati più corti: {short}. Il lato più lungo: {long}.',
    'geo.pyth.apply.step.converse-yes': 'I due risultati sono uguali. {answer}.',
    'geo.pyth.apply.step.converse-no': 'I risultati sono diversi. {answer}.',
    'geo.pyth.apply.step.space-base':
      'Prima la diagonale {e} della base: {chain}. La radice non ti serve.',
    'geo.pyth.apply.step.space-diag':
      '{e}, lo spigolo {c} e la diagonale {d} del solido formano un triangolo rettangolo: {chain}',
    'geo.pyth.apply.step.space-result': 'La diagonale del solido è lunga {len}.',
    'geo.pyth.apply.hint.find': 'Cerca il triangolo rettangolo. Quale lato è l’ipotenusa?',
    'geo.pyth.apply.hint.rect': 'La diagonale è l’ipotenusa, i lati del rettangolo sono i cateti.',
    'geo.pyth.apply.hint.ladder':
      'La scala è l’ipotenusa. Muro e pavimento formano l’angolo retto.',
    'geo.pyth.apply.hint.dist':
      'Da A a B ci sono {dx} unità in orizzontale e {dy} unità in verticale. Questi sono i cateti.',
    'geo.pyth.apply.hint.iso': 'L’altezza divide la base a metà. Calcola con metà base {half}.',
    'geo.pyth.apply.hint.converse':
      'Confronta i quadrati dei due lati più corti, insieme, con il quadrato del più lungo.',
    'geo.pyth.apply.hint.longest': 'Se sono uguali, il triangolo è rettangolo.',
    'geo.pyth.apply.hint.space':
      'Calcola prima la diagonale della base, poi la diagonale del solido.',
    'geo.pyth.apply.hint.space-formula': 'Alla fine vale {eq}.',
    'geo.pyth.apply.lesson.explain':
      'In molti problemi si nasconde un triangolo rettangolo: nel rettangolo con la diagonale, nella scala contro il muro, tra due punti nel sistema di coordinate. Disegnalo, cerca l’ipotenusa, poi calcola come al solito.',

    'geo.pythagoras.summary.h-theorem': 'Il teorema',
    'geo.pythagoras.summary.theorem':
      'Nel triangolo rettangolo l’ipotenusa c sta di fronte all’angolo retto; è il lato più lungo. I cateti a e b formano l’angolo retto.',
    'geo.pythagoras.summary.squares':
      'I quadrati sui cateti insieme sono grandi quanto il quadrato sull’ipotenusa: 9 + 16 = 25.',
    'geo.pythagoras.summary.h-hyp': 'Calcolare l’ipotenusa',
    'geo.pythagoras.summary.hyp': 'Addiziona i quadrati dei cateti, poi estrai la radice.',
    'geo.pythagoras.summary.h-leg': 'Calcolare un cateto',
    'geo.pythagoras.summary.leg': 'Sottrai i quadrati, grande meno piccolo, poi estrai la radice.',
    'geo.pythagoras.summary.h-apply': 'Applicare',
    'geo.pythagoras.summary.apply':
      'Cerca il triangolo rettangolo: la diagonale nel rettangolo, la scala contro il muro, il segmento tra due punti, l’altezza nel triangolo isoscele. Fai sempre la verifica: l’ipotenusa è il lato più lungo.',
    'geo.pythagoras.summary.converse':
      'Teorema inverso: se per i lati di un triangolo vale a² + b² = c², allora è rettangolo. Con 3, 4 e 5 m di spago si traccia un angolo retto.',
    'geo.pythagoras.word.hypotenuse': 'ipotenusa',
    'geo.pythagoras.word.hypotenuse.meaning':
      'Il lato più lungo del triangolo rettangolo. Sta di fronte all’angolo retto.',
    'geo.pythagoras.word.leg': 'cateto',
    'geo.pythagoras.word.leg.meaning': 'Uno dei due lati che formano l’angolo retto.',
    'geo.pythagoras.word.right-angle': 'angolo retto',
    'geo.pythagoras.word.right-angle.meaning': 'Un angolo di 90°, segnato con un piccolo quadrato.',
    'geo.pythagoras.word.root': 'radice quadrata',
    'geo.pythagoras.word.root.meaning':
      'Il numero che, moltiplicato per sé stesso, dà il numero dato: la radice quadrata di 25 è 5.',
    'geo.pythagoras.word.triple': 'terna pitagorica',
    'geo.pythagoras.word.triple.meaning':
      'Tre numeri interi con a² + b² = c², per esempio 3, 4, 5 o 5, 12, 13.',
    'geo.pythagoras.word.converse': 'teorema inverso',
    'geo.pythagoras.word.converse.meaning':
      'Se vale a² + b² = c², allora il triangolo è rettangolo.',
    'geo.pythagoras.use.everyday': 'Nella vita di tutti i giorni',
    'geo.pythagoras.use.tv':
      'Una famiglia compra un televisore. Gli schermi si indicano con la diagonale. Uno schermo è largo 120 cm e alto 67,5 cm. La sua diagonale è l’ipotenusa: circa 138 cm.',
    'geo.pythagoras.use.field':
      'Un campo sportivo è lungo 80 m e largo 60 m. Chi lo attraversa in diagonale percorre 100 m invece di 140 m lungo i bordi.',
    'geo.pythagoras.use.rafter.who': 'Carpentiera AFC',
    'geo.pythagoras.use.rafter':
      'Taglia i puntoni per un tetto. Il tetto sale di 3 m su 4 m di lunghezza. Un puntone è l’ipotenusa: 5 m, più la sporgenza del tetto.',
    'geo.pythagoras.use.mason.who': 'Muratore AFC',
    'geo.pythagoras.use.mason':
      'In cantiere controlla un angolo: 3 m da un lato, 4 m dall’altro. Se la diagonale misura esattamente 5 m, l’angolo è retto. È il teorema inverso.',
    'geo.pythagoras.use.mason.slider': 'Multiplo k',
    'geo.pythagoras.use.mason.side1': 'Primo lato',
    'geo.pythagoras.use.mason.side2': 'Secondo lato',
    'geo.pythagoras.use.mason.diag': 'Diagonale',
  },
  en: {
    'geo.pythagoras.root': 'the square root of {x}',
    'geo.pythagoras.equals': 'equals',
    'geo.pythagoras.unit.mm': 'mm',
    'geo.pythagoras.unit.mm.spoken': 'millimetres',
    'geo.pythagoras.unit.cm': 'cm',
    'geo.pythagoras.unit.cm.spoken': 'centimetres',
    'geo.pythagoras.unit.m': 'm',
    'geo.pythagoras.unit.m.spoken': 'metres',
    'geo.pythagoras.unit.cm2': 'cm²',
    'geo.pythagoras.step.find-hyp':
      'The right angle lies between {l1} and {l2}. Opposite it is the hypotenuse {h}.',
    'geo.pythagoras.step.add': 'Add the squares of the legs: {chain}',
    'geo.pythagoras.step.subtract':
      'You are looking for a leg. Subtract the squares, big minus small: {chain}',
    'geo.pythagoras.step.root': 'Take the square root: {chain}',
    'geo.pythagoras.step.check-hyp':
      'So {res}. Check: that is longer than each leg and shorter than {sum}.',
    'geo.pythagoras.step.check-leg': 'So {res}. Check: that is shorter than the hypotenuse of {c}.',
    'geo.pythagoras.feedback.position':
      'The hypotenuse is opposite the right angle, whatever its name. Here {c} touches the right angle: {c} is a leg.',
    'geo.pythagoras.feedback.no-root':
      'That is the square of the length you want. Now take the square root.',
    'geo.pythagoras.feedback.hyp-added':
      'You cannot just add the sides: such a triangle would be completely flat. Add the squares, then take the square root.',
    'geo.pythagoras.feedback.doubled':
      'A square is a number times itself: 3² = 3 · 3 = 9, not 2 · 3.',
    'geo.pythagoras.feedback.leg-added':
      'You are looking for a leg, not the hypotenuse. A leg is shorter than the hypotenuse: subtract the squares.',
    'geo.pythagoras.feedback.leg-subtracted':
      'You cannot just subtract the sides. Subtract the squares, then take the square root.',
    'geo.pythagoras.feedback.taxicab':
      'You walked along the grid, first across, then up or down. The distance is the straight line between the points: the hypotenuse.',
    'geo.pythagoras.feedback.full-base':
      'The height cuts the base in half. The right triangle only has half of the base.',

    'geo.pyth.hyp.prompt.square':
      'The legs are {a} and {b} long. How big is the square on the hypotenuse {c}?',
    'geo.pyth.hyp.prompt.which': 'Which side is the hypotenuse?',
    'geo.pyth.hyp.prompt.bare':
      'Right triangle: the right angle lies between {l1} and {l2}. {g1} and {g2}. Work out {h}.',
    'geo.pyth.hyp.prompt.picture': 'Work out the length of the hypotenuse.',
    'geo.pyth.hyp.step.squares': 'The squares on the legs: {a2} and {b2}.',
    'geo.pyth.hyp.step.square-sum':
      'Together they are as big as the square on the hypotenuse: {chain}',
    'geo.pyth.hyp.step.which-angle':
      'Look for the right-angle mark. It lies between the sides {l1} and {l2}: these are the legs.',
    'geo.pyth.hyp.step.which-result':
      'The hypotenuse is opposite the right angle and is the longest side: {h}.',
    'geo.pyth.hyp.hint.squares':
      'The square on the hypotenuse is as big as the other two squares together.',
    'geo.pyth.hyp.hint.square-sum': 'Work out {eq}.',
    'geo.pyth.hyp.hint.angle':
      'First find the right angle. The side opposite it is the hypotenuse.',
    'geo.pyth.hyp.hint.opposite': 'The hypotenuse is the longest side.',
    'geo.pyth.hyp.hint.formula': '{eq}: add the squares, then take the square root.',
    'geo.pyth.hyp.lesson.squares':
      'Draw a square on each side of a right triangle. Count the squares: {sum}. The two small squares together are as big as the large one. That is Pythagoras’ theorem: {eq}.',
    'geo.pyth.hyp.lesson.recipe':
      'How to do it: find the right angle. The side opposite is the hypotenuse c, the longest side. For c, add the squares of the legs and take the square root.',
    'geo.pyth.hyp.lesson.puzzle':
      'Two squares of the same size, each with four equal right triangles inside. On the left a tilted square is left free: c². On the right two squares are left free: a² and b².',
    'geo.pyth.hyp.lesson.puzzle-end':
      'The big squares are the same, and so are the triangles. So the free areas are equal: {eq}.',

    'geo.pyth.leg.prompt.bare':
      'Right triangle: the right angle lies between {l1} and {l2}. {g1} and {g2}. Work out {x}.',
    'geo.pyth.leg.prompt.picture': 'Work out the length of the missing leg.',
    'geo.pyth.leg.hint.find': 'Which side is the hypotenuse? It is opposite the right angle.',
    'geo.pyth.leg.hint.formula': '{eq}: subtract the squares, then take the square root.',
    'geo.pyth.leg.lesson.explain':
      'If you know the hypotenuse and one leg, one leg is missing. Its square is what is left: {eq}. So you subtract the squares, big minus small, and take the square root.',

    'geo.pyth.apply.point': '{name}({x}, {y})',
    'geo.pyth.apply.prompt.rect': 'A rectangle is {w} long and {h} wide. How long is its diagonal?',
    'geo.pyth.apply.prompt.side':
      'A rectangle is {w} long. Its diagonal measures {d}. How wide is it?',
    'geo.pyth.apply.prompt.ladder':
      'A ladder is {len} long. Its foot stands {foot} from the wall. How high up the wall does it reach?',
    'geo.pyth.apply.prompt.ladder-len':
      'A ladder should reach {height} up the wall. Its foot stands {foot} from the wall. How long is the ladder?',
    'geo.pyth.apply.prompt.dist': 'How far apart are the points {A} and {B}?',
    'geo.pyth.apply.prompt.iso':
      'An isosceles triangle has the base {g} and two equal sides of {s}. How tall is it?',
    'geo.pyth.apply.prompt.converse':
      'A triangle has the sides {x}, {y} and {z}. Is it right-angled?',
    'geo.pyth.apply.prompt.space':
      'A cuboid has the edges {a}, {b} and {c}. How long is its space diagonal? It goes from one corner straight through the cuboid to the opposite corner.',
    'geo.pyth.apply.converse.yes': 'Yes, right-angled',
    'geo.pyth.apply.converse.no': 'No, not right-angled',
    'geo.pyth.apply.step.rect':
      'The diagonal cuts the rectangle into two right triangles. The diagonal is their hypotenuse.',
    'geo.pyth.apply.step.rect-result': 'The diagonal is {len} long.',
    'geo.pyth.apply.step.rect-side':
      'The diagonal cuts the rectangle into two right triangles. The diagonal is the hypotenuse, the side you want is a leg.',
    'geo.pyth.apply.step.side-result': 'The rectangle is {len} wide.',
    'geo.pyth.apply.step.ladder':
      'Wall, ground and ladder form a right triangle. The right angle is at the bottom of the wall, the ladder is the hypotenuse.',
    'geo.pyth.apply.step.ladder-result': 'The ladder reaches {len} high.',
    'geo.pyth.apply.step.ladder-len-result': 'The ladder must be {len} long.',
    'geo.pyth.apply.step.dist':
      'Go from A to B first across, then up or down: {dx} and {dy} units. These are the legs; the line AB is the hypotenuse.',
    'geo.pyth.apply.step.dist-result': 'The points are {d} units apart.',
    'geo.pyth.apply.step.iso':
      'The height cuts the base in half: {half}. Half the base, the height and one equal side form a right triangle; the equal side is the hypotenuse.',
    'geo.pyth.apply.step.iso-result': 'The triangle is {len} tall.',
    'geo.pyth.apply.step.converse-longest':
      'The longest side is {z}. Only this side can be the hypotenuse.',
    'geo.pyth.apply.step.converse-squares':
      'The two shorter sides: {short}. The longest side: {long}.',
    'geo.pyth.apply.step.converse-yes': 'Both results are equal. {answer}.',
    'geo.pyth.apply.step.converse-no': 'The results are different. {answer}.',
    'geo.pyth.apply.step.space-base':
      'First the diagonal {e} of the base: {chain}. You do not need its square root.',
    'geo.pyth.apply.step.space-diag':
      '{e}, the edge {c} and the space diagonal {d} form a right triangle: {chain}',
    'geo.pyth.apply.step.space-result': 'The space diagonal is {len} long.',
    'geo.pyth.apply.hint.find': 'Look for the right triangle. Which side is the hypotenuse?',
    'geo.pyth.apply.hint.rect':
      'The diagonal is the hypotenuse, the sides of the rectangle are the legs.',
    'geo.pyth.apply.hint.ladder':
      'The ladder is the hypotenuse. Wall and ground form the right angle.',
    'geo.pyth.apply.hint.dist':
      'From A to B it is {dx} units across and {dy} units up or down. These are the legs.',
    'geo.pyth.apply.hint.iso': 'The height cuts the base in half. Work with half the base, {half}.',
    'geo.pyth.apply.hint.converse':
      'Compare the squares of the two shorter sides added together with the square of the longest side.',
    'geo.pyth.apply.hint.longest': 'If they are equal, the triangle is right-angled.',
    'geo.pyth.apply.hint.space':
      'First work out the diagonal of the base, then the space diagonal.',
    'geo.pyth.apply.hint.space-formula': 'In the end, {eq}.',
    'geo.pyth.apply.lesson.explain':
      'Many problems hide a right triangle: in a rectangle with its diagonal, a ladder against a wall, between two points in the coordinate plane. Draw it in, find the hypotenuse, then work as usual.',

    'geo.pythagoras.summary.h-theorem': 'The theorem',
    'geo.pythagoras.summary.theorem':
      'In a right triangle the hypotenuse c is opposite the right angle; it is the longest side. The legs a and b form the right angle.',
    'geo.pythagoras.summary.squares':
      'The squares on the legs together are as big as the square on the hypotenuse: 9 + 16 = 25.',
    'geo.pythagoras.summary.h-hyp': 'Finding the hypotenuse',
    'geo.pythagoras.summary.hyp': 'Add the squares of the legs, then take the square root.',
    'geo.pythagoras.summary.h-leg': 'Finding a leg',
    'geo.pythagoras.summary.leg':
      'Subtract the squares, big minus small, then take the square root.',
    'geo.pythagoras.summary.h-apply': 'Using it',
    'geo.pythagoras.summary.apply':
      'Look for the right triangle: the diagonal of a rectangle, a ladder against a wall, the line between two points, the height of an isosceles triangle. Always check: the hypotenuse is the longest side.',
    'geo.pythagoras.summary.converse':
      'Converse: if the sides of a triangle have a² + b² = c², it is right-angled. With 3, 4 and 5 m of string you can set out a right angle.',
    'geo.pythagoras.word.hypotenuse': 'hypotenuse',
    'geo.pythagoras.word.hypotenuse.meaning':
      'The longest side of a right triangle. It is opposite the right angle.',
    'geo.pythagoras.word.leg': 'leg',
    'geo.pythagoras.word.leg.meaning': 'One of the two sides that form the right angle.',
    'geo.pythagoras.word.right-angle': 'right angle',
    'geo.pythagoras.word.right-angle.meaning': 'An angle of 90°, marked with a small square.',
    'geo.pythagoras.word.root': 'square root',
    'geo.pythagoras.word.root.meaning':
      'The number that, multiplied by itself, gives the number: the square root of 25 is 5.',
    'geo.pythagoras.word.triple': 'Pythagorean triple',
    'geo.pythagoras.word.triple.meaning':
      'Three whole numbers with a² + b² = c², for example 3, 4, 5 or 5, 12, 13.',
    'geo.pythagoras.word.converse': 'converse',
    'geo.pythagoras.word.converse.meaning': 'If a² + b² = c², the triangle is right-angled.',
    'geo.pythagoras.use.everyday': 'In everyday life',
    'geo.pythagoras.use.tv':
      'A family is buying a TV. Screens are sold by their diagonal. A screen is 120 cm wide and 67.5 cm high. Its diagonal is the hypotenuse: about 138 cm.',
    'geo.pythagoras.use.field':
      'A sports field is 80 m long and 60 m wide. Walking straight across it is 100 m instead of 140 m along the edges.',
    'geo.pythagoras.use.rafter.who': 'A carpenter in training',
    'geo.pythagoras.use.rafter':
      'She cuts the rafters for a roof. Over 4 m the roof rises 3 m. A rafter is the hypotenuse: 5 m, plus the overhang.',
    'geo.pythagoras.use.mason.who': 'A bricklayer',
    'geo.pythagoras.use.mason':
      'On the building site he checks a corner: 3 m along one side, 4 m along the other. If the diagonal is exactly 5 m, the corner is a right angle. That is the converse of the theorem.',
    'geo.pythagoras.use.mason.slider': 'Multiple k',
    'geo.pythagoras.use.mason.side1': 'First side',
    'geo.pythagoras.use.mason.side2': 'Second side',
    'geo.pythagoras.use.mason.diag': 'Diagonal',
  },
  rm: {
    'geo.pythagoras.root': 'la ragisch quadrata da {x}',
    'geo.pythagoras.equals': 'egual',
    'geo.pythagoras.unit.mm': 'mm',
    'geo.pythagoras.unit.mm.spoken': 'millimeters',
    'geo.pythagoras.unit.cm': 'cm',
    'geo.pythagoras.unit.cm.spoken': 'centimeters',
    'geo.pythagoras.unit.m': 'm',
    'geo.pythagoras.unit.m.spoken': 'meters',
    'geo.pythagoras.unit.cm2': 'cm²',
    'geo.pythagoras.step.find-hyp':
      'L’angel dretg è tranter {l1} e {l2}. Visavi è l’ipotenusa {h}.',
    'geo.pythagoras.step.add': 'Fa plus cun ils quadrats da las cathetas: {chain}',
    'geo.pythagoras.step.subtract':
      'Tschertgada è ina catheta. Subtrahescha ils quadrats, grond minus pitschen: {chain}',
    'geo.pythagoras.step.root': 'Prenda la ragisch: {chain}',
    'geo.pythagoras.step.check-hyp':
      'Pia {res}. Cuntrolla: Quai è pli lung che mintga catheta e pli curt che {sum}.',
    'geo.pythagoras.step.check-leg':
      'Pia {res}. Cuntrolla: Quai è pli curt che l’ipotenusa cun {c}.',
    'geo.pythagoras.feedback.position':
      'L’ipotenusa è visavi da l’angel dretg, tuttina co ch’ella sa numna. Qua è {c} vi da l’angel dretg: {c} è ina catheta.',
    'geo.pythagoras.feedback.no-root':
      'Quai è il quadrat da la lunghezza tschertgada. Prenda anc la ragisch.',
    'geo.pythagoras.feedback.hyp-added':
      'Las varts na dastga ins betg simplamain far plus: In tal triangel fiss dal tut plat. Fa plus cun ils quadrats, lura prenda la ragisch.',
    'geo.pythagoras.feedback.doubled':
      'In quadrat è in dumber giada sasez: 3² = 3 · 3 = 9, betg 2 · 3.',
    'geo.pythagoras.feedback.leg-added':
      'Tschertgada è ina catheta, betg l’ipotenusa. Ina catheta è pli curta che l’ipotenusa: Subtrahescha ils quadrats.',
    'geo.pythagoras.feedback.leg-subtracted':
      'Las varts na dastga ins betg simplamain subtrahar. Subtrahescha ils quadrats, lura prenda la ragisch.',
    'geo.pythagoras.feedback.taxicab':
      'Ti es ì lung ils quadratins, l’emprim orizontal, lura vertical. La distanza è la lingia dretga tranter quels: l’ipotenusa.',
    'geo.pythagoras.feedback.full-base':
      'L’autezza parta la basa en dus. En il triangel cun angel dretg è mo la mesa basa.',

    'geo.pyth.hyp.prompt.square':
      'Las cathetas èn {a} e {b} lungas. Quant grond è il quadrat sin l’ipotenusa {c}?',
    'geo.pyth.hyp.prompt.which': 'Tge vart è l’ipotenusa?',
    'geo.pyth.hyp.prompt.bare':
      'Triangel cun angel dretg: L’angel dretg è tranter {l1} e {l2}. I vala {g1} e {g2}. Quinta {h}.',
    'geo.pyth.hyp.prompt.picture': 'Quinta la lunghezza da l’ipotenusa.',
    'geo.pyth.hyp.step.squares': 'Ils quadrats sin las cathetas: {a2} e {b2}.',
    'geo.pyth.hyp.step.square-sum':
      'Ensemen èn els uschè gronds sco il quadrat sin l’ipotenusa: {chain}',
    'geo.pyth.hyp.step.which-angle':
      'Tschertga il segn per l’angel dretg. El è tranter las varts {l1} e {l2}: Quai èn las cathetas.',
    'geo.pyth.hyp.step.which-result':
      'L’ipotenusa è visavi da l’angel dretg ed è la vart la pli lunga: {h}.',
    'geo.pyth.hyp.hint.squares':
      'Il quadrat sin l’ipotenusa è uschè grond sco ils dus auters quadrats ensemen.',
    'geo.pyth.hyp.hint.square-sum': 'Quinta {eq}.',
    'geo.pyth.hyp.hint.angle': 'Tschertga l’emprim l’angel dretg. La vart visavi è l’ipotenusa.',
    'geo.pyth.hyp.hint.opposite': 'L’ipotenusa è la vart la pli lunga.',
    'geo.pyth.hyp.hint.formula': '{eq}: Fa plus cun ils quadrats, lura prenda la ragisch.',
    'geo.pyth.hyp.lesson.squares':
      'Dissegna sin mintga vart d’in triangel cun angel dretg in quadrat. Dumbra ils quadratins: {sum}. Ils dus pitschens quadrats èn ensemen uschè gronds sco il grond. Quai è la sentenza da Pitagoras: {eq}.',
    'geo.pyth.hyp.lesson.recipe':
      'Uschia vas ti per: Tschertga l’angel dretg. La vart visavi è l’ipotenusa c, la vart la pli lunga. Per c fas ti plus cun ils quadrats da las cathetas e prendas la ragisch.',
    'geo.pyth.hyp.lesson.puzzle':
      'Dus quadrats tuttina gronds, en mintgin quatter triangels cun angel dretg tuttina gronds. A sanestra resta in quadrat sbies liber: c². A dretga restan dus quadrats libers: a² e b².',
    'geo.pyth.hyp.lesson.puzzle-end':
      'Ils gronds quadrats èn tuttina, ils triangels er. Pia èn las surfatschas libras tuttina grondas: {eq}.',

    'geo.pyth.leg.prompt.bare':
      'Triangel cun angel dretg: L’angel dretg è tranter {l1} e {l2}. I vala {g1} e {g2}. Quinta {x}.',
    'geo.pyth.leg.prompt.picture': 'Quinta la lunghezza da la catheta che manca.',
    'geo.pyth.leg.hint.find': 'Tge vart è l’ipotenusa? Ella è visavi da l’angel dretg.',
    'geo.pyth.leg.hint.formula': '{eq}: Subtrahescha ils quadrats, lura prenda la ragisch.',
    'geo.pyth.leg.lesson.explain':
      'Sche ti enconuschas l’ipotenusa ed ina catheta, manca ina catheta. Ses quadrat è il rest: {eq}. Pia subtraheschas ti ils quadrats, grond minus pitschen, e prendas la ragisch.',

    'geo.pyth.apply.point': '{name}({x}|{y})',
    'geo.pyth.apply.prompt.rect': 'In rectangul è {w} lung e {h} lad. Quant lunga è la diagonala?',
    'geo.pyth.apply.prompt.side':
      'In rectangul è {w} lung. Sia diagonala mesira {d}. Quant lad è el?',
    'geo.pyth.apply.prompt.ladder':
      'Ina stgala è {len} lunga. Ses pe stat {foot} davent da la paraid. Fin a tge autezza tanscha ella vi da la paraid?',
    'geo.pyth.apply.prompt.ladder-len':
      'Ina stgala duai tanscher {height} ad aut vi da la paraid. Ses pe stat {foot} davent da la paraid. Quant lunga è la stgala?',
    'geo.pyth.apply.prompt.dist': 'Quant lunsch èn ils puncts {A} e {B} in da l’auter?',
    'geo.pyth.apply.prompt.iso':
      'In triangel isoscel ha la basa {g} e duas varts egualas da {s}. Quant aut è el?',
    'geo.pyth.apply.prompt.converse':
      'In triangel ha las varts {x}, {y} e {z}. Ha el in angel dretg?',
    'geo.pyth.apply.prompt.space':
      'In quader ha ils urs {a}, {b} e {c}. Quant lunga è sia diagonala spaziala? Ella va dad in chantun tras il quader al chantun visavi.',
    'geo.pyth.apply.converse.yes': 'Gea, cun angel dretg',
    'geo.pyth.apply.converse.no': 'Na, senza angel dretg',
    'geo.pyth.apply.step.rect':
      'La diagonala parta il rectangul en dus triangels cun angel dretg. La diagonala è lur ipotenusa.',
    'geo.pyth.apply.step.rect-result': 'La diagonala è {len} lunga.',
    'geo.pyth.apply.step.rect-side':
      'La diagonala parta il rectangul en dus triangels cun angel dretg. La diagonala è l’ipotenusa, la vart tschertgada ina catheta.',
    'geo.pyth.apply.step.side-result': 'Il rectangul è {len} lad.',
    'geo.pyth.apply.step.ladder':
      'Paraid, plantschiu e stgala furman in triangel cun angel dretg. L’angel dretg è giusut vi da la paraid, la stgala è l’ipotenusa.',
    'geo.pyth.apply.step.ladder-result': 'La stgala tanscha {len} ad aut.',
    'geo.pyth.apply.step.ladder-len-result': 'La stgala sto esser {len} lunga.',
    'geo.pyth.apply.step.dist':
      'Va da A a B l’emprim orizontal, lura vertical: {dx} e {dy} unitads. Quai èn las cathetas, la distanza AB è l’ipotenusa.',
    'geo.pyth.apply.step.dist-result': 'Ils puncts èn {d} unitads in da l’auter.',
    'geo.pyth.apply.step.iso':
      'L’autezza parta la basa en dus: {half}. Mesa basa, autezza e vart furman in triangel cun angel dretg; la vart è l’ipotenusa.',
    'geo.pyth.apply.step.iso-result': 'Il triangel è {len} aut.',
    'geo.pyth.apply.step.converse-longest':
      'La vart la pli lunga è {z}. Mo ella po esser l’ipotenusa.',
    'geo.pyth.apply.step.converse-squares':
      'Las duas varts pli curtas: {short}. La vart la pli lunga: {long}.',
    'geo.pyth.apply.step.converse-yes': 'Omadus resultats èn tuttina. {answer}.',
    'geo.pyth.apply.step.converse-no': 'Ils resultats èn differents. {answer}.',
    'geo.pyth.apply.step.space-base':
      'L’emprim la diagonala {e} da la surfatscha da basa: {chain}. La ragisch na dovras ti betg.',
    'geo.pyth.apply.step.space-diag':
      '{e}, l’ur {c} e la diagonala spaziala {d} furman in triangel cun angel dretg: {chain}',
    'geo.pyth.apply.step.space-result': 'La diagonala spaziala è {len} lunga.',
    'geo.pyth.apply.hint.find': 'Tschertga il triangel cun angel dretg. Tge vart è l’ipotenusa?',
    'geo.pyth.apply.hint.rect':
      'La diagonala è l’ipotenusa, las varts dal rectangul èn las cathetas.',
    'geo.pyth.apply.hint.ladder':
      'La stgala è l’ipotenusa. Paraid e plantschiu furman l’angel dretg.',
    'geo.pyth.apply.hint.dist':
      'Da A a B èn quai {dx} unitads orizontal e {dy} unitads vertical. Quai èn las cathetas.',
    'geo.pyth.apply.hint.iso': 'L’autezza parta la basa en dus. Quinta cun la mesa basa {half}.',
    'geo.pyth.apply.hint.converse':
      'Cumpara ils quadrats da las duas varts pli curtas ensemen cun il quadrat da la pli lunga.',
    'geo.pyth.apply.hint.longest': 'Sch’els èn tuttina, ha il triangel in angel dretg.',
    'geo.pyth.apply.hint.space':
      'Quinta l’emprim la diagonala da la surfatscha da basa, lura la diagonala spaziala.',
    'geo.pyth.apply.hint.space-formula': 'La fin vala {eq}.',
    'geo.pyth.apply.lesson.explain':
      'En bleras incumbensas è zuppà in triangel cun angel dretg: en il rectangul cun la diagonala, tar la stgala vi da la paraid, tranter dus puncts en il sistem da coordinatas. Dissegna el, tschertga l’ipotenusa, lura quinta sco usità.',

    'geo.pythagoras.summary.h-theorem': 'La sentenza',
    'geo.pythagoras.summary.theorem':
      'En il triangel cun angel dretg è l’ipotenusa c visavi da l’angel dretg; ella è la vart la pli lunga. Las cathetas a e b furman l’angel dretg.',
    'geo.pythagoras.summary.squares':
      'Ils quadrats sin las cathetas èn ensemen uschè gronds sco il quadrat sin l’ipotenusa: 9 + 16 = 25.',
    'geo.pythagoras.summary.h-hyp': 'Quintar l’ipotenusa',
    'geo.pythagoras.summary.hyp':
      'Fa plus cun ils quadrats da las cathetas, lura prenda la ragisch.',
    'geo.pythagoras.summary.h-leg': 'Quintar ina catheta',
    'geo.pythagoras.summary.leg':
      'Subtrahescha ils quadrats, grond minus pitschen, lura prenda la ragisch.',
    'geo.pythagoras.summary.h-apply': 'Applitgar',
    'geo.pythagoras.summary.apply':
      'Tschertga il triangel cun angel dretg: la diagonala en il rectangul, la stgala vi da la paraid, la distanza tranter dus puncts, l’autezza en il triangel isoscel. Cuntrolla adina: L’ipotenusa è la vart la pli lunga.',
    'geo.pythagoras.summary.converse':
      'Inversiun: Sche las varts d’in triangel cumplaneschan a² + b² = c², lura ha el in angel dretg. Cun 3, 4 e 5 m cordella marca ins in angel dretg.',
    'geo.pythagoras.word.hypotenuse': 'ipotenusa',
    'geo.pythagoras.word.hypotenuse.meaning':
      'La vart la pli lunga en il triangel cun angel dretg. Ella è visavi da l’angel dretg.',
    'geo.pythagoras.word.leg': 'catheta',
    'geo.pythagoras.word.leg.meaning': 'Ina da las duas varts che furman l’angel dretg.',
    'geo.pythagoras.word.right-angle': 'angel dretg',
    'geo.pythagoras.word.right-angle.meaning': 'In angel da 90°, marcà cun in pitschen quadrat.',
    'geo.pythagoras.word.root': 'ragisch quadrata',
    'geo.pythagoras.word.root.meaning':
      'Il dumber che dat, multiplitgà cun sasez, il dumber dà: La ragisch quadrata da 25 è 5.',
    'geo.pythagoras.word.triple': 'triplet da Pitagoras',
    'geo.pythagoras.word.triple.meaning':
      'Trais dumbers entirs cun a² + b² = c², per exempel 3, 4, 5 u 5, 12, 13.',
    'geo.pythagoras.word.converse': 'inversiun',
    'geo.pythagoras.word.converse.meaning':
      'Sche a² + b² = c², lura ha il triangel in angel dretg.',
    'geo.pythagoras.use.everyday': 'En il mintgadi',
    'geo.pythagoras.use.tv':
      'Ina famiglia cumpra in televisur. Ils visurs vegnan inditgads cun la diagonala. In visur è 120 cm lad e 67.5 cm aut. Sia diagonala è l’ipotenusa: var 138 cm.',
    'geo.pythagoras.use.field':
      'Ina plazza da sport è 80 m lunga e 60 m lada. Tgi che va a travers la plazza, fa 100 m empè da 140 m lung ils urs.',
    'geo.pythagoras.use.rafter.who': 'Lennaria EFZ',
    'geo.pythagoras.use.rafter':
      'Ella taglia ils chantiers per in tetg. Il tetg va ensi 3 m sin 4 m lunghezza. In chantier è l’ipotenusa: 5 m, plus la sporgenza dal tetg.',
    'geo.pythagoras.use.mason.who': 'Mirader EFZ',
    'geo.pythagoras.use.mason':
      'Sin il plaz da construcziun cuntrolla el in chantun: 3 m sin ina vart, 4 m sin l’autra. Sche la diagonala mesira exactamain 5 m, ha il chantun in angel dretg. Quai è l’inversiun da la sentenza.',
    'geo.pythagoras.use.mason.slider': 'Multipel k',
    'geo.pythagoras.use.mason.side1': 'Emprima vart',
    'geo.pythagoras.use.mason.side2': 'Segunda vart',
    'geo.pythagoras.use.mason.diag': 'Diagonala',
  },
}
