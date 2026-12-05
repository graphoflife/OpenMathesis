/**
 * Messages of geo.symmetry (vocabulary: theory.md section 9). The axis skill is taught in year 2:
 * its hints and feedback follow docs/authoring/young-learners.md in all five languages.
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'geo.symmetry.yes': 'Ja',
    'geo.symmetry.no': 'Nein',
    'geo.symmetry.unit.squares': 'Häuschen',

    'geo.symmetry.axis.prompt.yesno': 'Ist die Linie eine Spiegelachse?',
    'geo.symmetry.axis.prompt.which': 'Welche Linie ist eine Spiegelachse?',
    'geo.symmetry.axis.prompt.count': 'Wie viele Spiegelachsen hat die Figur?',
    'geo.symmetry.axis.prompt.two': 'Welche Figur hat genau 2 Spiegelachsen?',
    'geo.symmetry.axis.step.fold': 'Falte die Figur im Kopf an der Linie.',
    'geo.symmetry.axis.step.fits':
      'Die beiden Hälften liegen genau aufeinander. Die Linie ist eine Spiegelachse.',
    'geo.symmetry.axis.step.halves':
      'Die beiden Teile sind gleich gross. Aber gefaltet liegen sie nicht aufeinander. Die Linie ist keine Spiegelachse.',
    'geo.symmetry.axis.step.misses':
      'Die beiden Hälften liegen nicht aufeinander. Die Linie ist keine Spiegelachse.',
    'geo.symmetry.axis.step.all':
      '{n, plural, one {Die Figur hat # Spiegelachse.} other {Die Figur hat # Spiegelachsen.}}',
    'geo.symmetry.axis.step.halves-line':
      'Linie {l} teilt die Figur in zwei gleich grosse Teile. Gefaltet liegen sie aber nicht aufeinander.',
    'geo.symmetry.axis.step.which':
      'Linie {l} ist die Spiegelachse: Gefaltet liegen die beiden Hälften genau aufeinander.',
    'geo.symmetry.axis.step.try':
      'Falte im Kopf: von oben nach unten, von links nach rechts und schräg durch die Ecken.',
    'geo.symmetry.axis.step.diagonals':
      'Die Diagonalen teilen die Figur in zwei gleich grosse Teile. Gefaltet treffen sich die Ecken aber nicht: Die Diagonalen sind keine Spiegelachsen.',
    'geo.symmetry.axis.step.counts': 'Anzahl Spiegelachsen: A {a}, B {b}, C {c}, D {d}.',
    'geo.symmetry.axis.step.two': 'Figur {l} hat genau 2 Spiegelachsen.',
    'geo.symmetry.axis.hint.fold': 'Falte die Figur im Kopf an der Linie.',
    'geo.symmetry.axis.hint.corners': 'Passen die Ecken genau aufeinander?',
    'geo.symmetry.axis.hint.try': 'Falte im Kopf. Probiere von oben nach unten und quer.',
    'geo.symmetry.axis.hint.diagonals': 'Probiere auch schräge Linien durch die Ecken.',
    'geo.symmetry.axis.hint.each': 'Zähle bei jeder Figur die Spiegelachsen.',
    'geo.symmetry.axis.feedback.halves':
      'Die zwei Teile sind gleich gross. Aber gefaltet passen sie nicht aufeinander.',
    'geo.symmetry.axis.feedback.upright': 'Schau auch schräg. Probiere die Linien durch die Ecken.',
    'geo.symmetry.axis.feedback.diagonal':
      'Falte im Kopf an der Diagonale. Die Ecken treffen sich nicht.',

    'geo.symmetry.mirror.prompt.point': 'Welcher Punkt ist das Spiegelbild von P?',
    'geo.symmetry.mirror.prompt.distance':
      "P wird an der Achse gespiegelt. Wie weit ist das Spiegelbild P' von P entfernt?",
    'geo.symmetry.mirror.prompt.complete': 'Welcher Punkt fehlt, damit die Figur symmetrisch ist?',
    'geo.symmetry.mirror.prompt.image': 'Welches Bild zeigt das Spiegelbild der Figur?',
    'geo.symmetry.mirror.prompt.image.details':
      'In jedem Bild ist die ausgemalte Figur das Original. Die gestreifte Figur ist ein Vorschlag für das Spiegelbild an der Achse.',
    'geo.symmetry.mirror.step.count':
      'P ist {d} Häuschen von der Achse entfernt. Zähle von P bis zur Achse.',
    'geo.symmetry.mirror.step.other-side.v':
      'Zähle auf der anderen Seite der Achse {d} Häuschen weiter. Die Reihe bleibt gleich.',
    'geo.symmetry.mirror.step.other-side.h':
      'Zähle auf der anderen Seite der Achse {d} Häuschen weiter. Die Spalte bleibt gleich.',
    'geo.symmetry.mirror.step.point': 'Das Spiegelbild ist Punkt {l}.',
    'geo.symmetry.mirror.step.same':
      "Das Spiegelbild P' liegt auf der anderen Seite, auch {d} Häuschen von der Achse entfernt.",
    'geo.symmetry.mirror.step.double': "Von P bis P' sind es {eq} Häuschen.",
    'geo.symmetry.mirror.step.double.spoken': 'Von P bis P Strich sind es {n} Häuschen.',
    'geo.symmetry.mirror.step.partner':
      'Jede Ecke hat auf der anderen Seite der Achse eine Partnerecke. Eine Ecke hat noch keine.',
    'geo.symmetry.mirror.step.corners':
      'Spiegle Ecke für Ecke: Jede Ecke geht gerade über die Achse und ist dahinter gleich weit entfernt.',
    'geo.symmetry.mirror.step.nearest':
      'Was nahe bei der Achse ist, bleibt nahe bei der Achse. Die Figur wird umgeklappt, nicht nur verschoben.',
    'geo.symmetry.mirror.step.image': 'Bild {l} zeigt das Spiegelbild.',
    'geo.symmetry.mirror.step.diagonal':
      'Die Achse geht schräg durch die Häuschenecken. Gehe von P schräg zur Achse: {s, plural, one {# Schritt} other {# Schritte}} von Ecke zu Ecke.',
    'geo.symmetry.mirror.step.diagonal-on':
      'Gehe in der gleichen Richtung {s, plural, one {# Schritt} other {# Schritte}} weiter, auf die andere Seite der Achse.',
    'geo.symmetry.mirror.hint.count': 'Zähle die Häuschen von P bis zur Achse.',
    'geo.symmetry.mirror.hint.row.v':
      'Das Spiegelbild liegt in der gleichen Reihe, gleich weit hinter der Achse.',
    'geo.symmetry.mirror.hint.row.h':
      'Das Spiegelbild liegt in der gleichen Spalte, gleich weit hinter der Achse.',
    'geo.symmetry.mirror.hint.partner': 'Welche Ecke hat auf der anderen Seite keine Partnerecke?',
    'geo.symmetry.mirror.hint.corners': 'Spiegle zuerst nur eine Ecke der Figur.',
    'geo.symmetry.mirror.hint.nearest':
      'Die Ecke, die der Achse am nächsten ist, bleibt der Achse am nächsten.',
    'geo.symmetry.mirror.hint.diagonal':
      'Gehe von P schräg zur Achse, von Häuschenecke zu Häuschenecke.',
    'geo.symmetry.mirror.hint.steps':
      'Zähle die Schritte bis zur Achse. Gehe gleich viele Schritte weiter.',
    'geo.symmetry.mirror.feedback.off-by-one':
      'Zähle nochmals: die Sprünge von Linie zu Linie, nicht die Linien. Das Spiegelbild ist gleich weit von der Achse entfernt wie der Punkt.',
    'geo.symmetry.mirror.feedback.off-by-one-diagonal':
      'Zähle nochmals die Schritte von Ecke zu Ecke. Hinter der Achse gehst du gleich viele Schritte wie davor.',
    'geo.symmetry.mirror.step.partner-count':
      'Die Ecke ohne Partnerecke ist {d} Häuschen von der Achse entfernt. Zähle auf der anderen Seite gleich viele Häuschen, in der gleichen Reihe.',
    'geo.symmetry.mirror.feedback.row.v':
      'Beim Spiegeln geht der Punkt gerade über die Achse. Er bleibt in seiner Reihe.',
    'geo.symmetry.mirror.feedback.row.h':
      'Beim Spiegeln geht der Punkt gerade über die Achse. Er bleibt in seiner Spalte.',
    'geo.symmetry.mirror.feedback.upside-down':
      'Diese Figur ist in die falsche Richtung geklappt. Prüfe eine Ecke: Sie geht gerade über die Achse.',
    'geo.symmetry.mirror.feedback.translated':
      'Diese Figur ist nur verschoben, nicht gespiegelt. Beim Spiegeln bleibt der Teil, der nahe bei der Achse ist, auch im Bild nahe bei der Achse.',
    'geo.symmetry.mirror.feedback.diagonal':
      'Die Achse ist schräg. Gehe darum schräg über die Achse, nicht gerade nach links oder rechts.',
    'geo.symmetry.mirror.feedback.not-doubled':
      "{d, plural, one {Von P bis zur Achse ist es # Häuschen.} other {Von P bis zur Achse sind es # Häuschen.}} Von P bis P' kommt der Weg hinter der Achse dazu.",
    'geo.symmetry.mirror.feedback.not-doubled.spoken':
      '{d, plural, one {Von P bis zur Achse ist es # Häuschen.} other {Von P bis zur Achse sind es # Häuschen.}} Von P bis P Strich kommt der Weg hinter der Achse dazu.',

    'geo.symmetry.axis.lesson.fold':
      'Stell dir vor, du faltest das Blatt an der Linie. Liegen beide Hälften genau aufeinander, ist die Linie eine Spiegelachse.',
    'geo.symmetry.axis.lesson.diagonal':
      'Die Diagonale teilt das Rechteck in zwei gleiche Dreiecke. Faltest du daran, treffen sich die Ecken aber nicht. Die Diagonale ist keine Spiegelachse.',
    'geo.symmetry.mirror.lesson.mirror':
      'Stell einen Spiegel auf die Achse. Das Bild ist gleich weit hinter dem Spiegel wie der Punkt davor. Darum zählst du die Häuschen bis zur Achse und gleich viele dahinter.',
    'geo.symmetry.mirror.lesson.corners':
      "Spiegle zuerst jede Ecke, dann verbinde die Bildpunkte in der gleichen Reihenfolge. A wird A', B wird B', C wird C'.",
    'geo.symmetry.mirror.lesson.corners.spoken':
      'Spiegle zuerst jede Ecke, dann verbinde die Bildpunkte in der gleichen Reihenfolge. A wird A Strich, B wird B Strich, C wird C Strich.',

    'geo.symmetry.summary.h-axis': 'Spiegelachsen',
    'geo.symmetry.summary.axis':
      'Eine Figur ist achsensymmetrisch, wenn du sie an einer Linie falten kannst und beide Hälften genau aufeinander liegen. Die Linie heisst Spiegelachse.',
    'geo.symmetry.summary.count':
      'Rechteck 2, Quadrat 4, Raute 2, gleichschenkliges Dreieck 1, gleichseitiges Dreieck 3, Parallelogramm 0. Ein regelmässiges Vieleck hat so viele Achsen wie Ecken.',
    'geo.symmetry.summary.rect': 'Das Rechteck hat 2 Spiegelachsen.',
    'geo.symmetry.summary.halves':
      'Gleich grosse Hälften reichen nicht: Die Diagonale eines Rechtecks ist keine Spiegelachse.',
    'geo.symmetry.summary.h-mirror': 'Spiegeln auf Karopapier',
    'geo.symmetry.summary.mirror':
      "Zähle die Häuschen von P gerade bis zur Achse. Zähle gleich viele auf der anderen Seite. P' bleibt in der gleichen Reihe.",
    'geo.symmetry.summary.point': "P ist 3 Häuschen von der Achse entfernt, P' auch.",
    'geo.symmetry.summary.corners':
      'Eine Figur spiegelst du Ecke für Ecke und verbindest die Bildpunkte. Das Spiegelbild ist umgeklappt: Was links war, ist jetzt rechts.',
    'geo.symmetry.summary.diagonal':
      'Bei einer schrägen Achse gehst du schräg über die Achse, von Häuschenecke zu Häuschenecke.',
    'geo.symmetry.summary.word.axis': 'Spiegelachse',
    'geo.symmetry.summary.meaning.axis': 'Die Linie, an der gefaltet oder gespiegelt wird.',
    'geo.symmetry.summary.word.symmetric': 'symmetrisch',
    'geo.symmetry.summary.meaning.symmetric': 'Beide Hälften liegen beim Falten genau aufeinander.',
    'geo.symmetry.summary.word.image': 'Spiegelbild, Bildpunkt',
    'geo.symmetry.summary.meaning.image': "Was beim Spiegeln entsteht: aus P wird P'.",
    'geo.symmetry.summary.word.square': 'Häuschen',
    'geo.symmetry.summary.meaning.square': 'Ein Quadrat auf dem Karopapier.',

    'geo.symmetry.use.cutout.who': 'Ein Kind bastelt einen Scherenschnitt',
    'geo.symmetry.use.cutout.said':
      'Es faltet das Papier einmal und schneidet ein halbes Muster aus. Aufgefaltet ist das Muster doppelt da: Der Falz ist die Spiegelachse. Mit zwei Faltungen gibt es zwei Achsen und das Muster viermal.',
    'geo.symmetry.use.tailor.who': 'Eine Bekleidungsgestalterin EFZ',
    'geo.symmetry.use.tailor.said':
      'Das Rückenteil einer Bluse ist symmetrisch. Sie legt nur das halbe Schnittmuster an den Stoffbruch, die gefaltete Kante des Stoffs. Ein halbes Muster von 25 cm Breite ergibt ein Rückenteil von 50 cm.',
    'geo.symmetry.use.print.who': 'Ein Polygraf EFZ',
    'geo.symmetry.use.print.said':
      'Er gestaltet eine Einladung mit einer Spiegelachse in der Mitte. Vor dem Druck prüft er, ob links und rechts der Achse alles gleich weit vom Rand entfernt ist.',
    'geo.symmetry.use.later.who': 'Für später in der Mathematik',
    'geo.symmetry.use.later.said':
      'Spiegeln ist eine der Abbildungen, mit denen du später Figuren verschiebst, drehst und vergleichst. Auch die Mittelsenkrechte bei Konstruktionen und manche Funktionsgraphen sind symmetrisch.',
  },
  'fr-CH': {
    'geo.symmetry.yes': 'Oui',
    'geo.symmetry.no': 'Non',
    'geo.symmetry.unit.squares': 'carreaux',

    'geo.symmetry.axis.prompt.yesno': 'La ligne est-elle un axe de symétrie ?',
    'geo.symmetry.axis.prompt.which': 'Quelle ligne est un axe de symétrie ?',
    'geo.symmetry.axis.prompt.count': 'Combien d’axes de symétrie la figure a-t-elle ?',
    'geo.symmetry.axis.prompt.two': 'Quelle figure a exactement 2 axes de symétrie ?',
    'geo.symmetry.axis.step.fold': 'Plie la figure sur la ligne, dans ta tête.',
    'geo.symmetry.axis.step.fits':
      'Les deux moitiés se superposent exactement. La ligne est un axe de symétrie.',
    'geo.symmetry.axis.step.halves':
      'Les deux parties ont la même taille. Mais pliées, elles ne se superposent pas. La ligne n’est pas un axe de symétrie.',
    'geo.symmetry.axis.step.misses':
      'Les deux moitiés ne se superposent pas. La ligne n’est pas un axe de symétrie.',
    'geo.symmetry.axis.step.all':
      '{n, plural, one {La figure a # axe de symétrie.} other {La figure a # axes de symétrie.}}',
    'geo.symmetry.axis.step.halves-line':
      'La ligne {l} partage la figure en deux parties de même taille. Mais pliées, elles ne se superposent pas.',
    'geo.symmetry.axis.step.which':
      'La ligne {l} est l’axe de symétrie : pliées, les deux moitiés se superposent exactement.',
    'geo.symmetry.axis.step.try':
      'Plie dans ta tête : de haut en bas, de gauche à droite et en biais par les coins.',
    'geo.symmetry.axis.step.diagonals':
      'Les diagonales partagent la figure en deux parties de même taille. Mais pliées, les coins ne se rejoignent pas : les diagonales ne sont pas des axes de symétrie.',
    'geo.symmetry.axis.step.counts': 'Nombre d’axes de symétrie : A {a}, B {b}, C {c}, D {d}.',
    'geo.symmetry.axis.step.two': 'La figure {l} a exactement 2 axes de symétrie.',
    'geo.symmetry.axis.hint.fold': 'Plie la figure sur la ligne, dans ta tête.',
    'geo.symmetry.axis.hint.corners': 'Les coins se superposent-ils exactement ?',
    'geo.symmetry.axis.hint.try': 'Plie dans ta tête. Essaie de haut en bas et en travers.',
    'geo.symmetry.axis.hint.diagonals': 'Essaie aussi les lignes en biais par les coins.',
    'geo.symmetry.axis.hint.each': 'Compte les axes de symétrie de chaque figure.',
    'geo.symmetry.axis.feedback.halves':
      'Les deux parties ont la même taille. Mais pliées, elles ne se superposent pas.',
    'geo.symmetry.axis.feedback.upright':
      'Regarde aussi en biais. Essaie les lignes par les coins.',
    'geo.symmetry.axis.feedback.diagonal':
      'Plie sur la diagonale, dans ta tête. Les coins ne se rejoignent pas.',

    'geo.symmetry.mirror.prompt.point': 'Quel point est le symétrique de P ?',
    'geo.symmetry.mirror.prompt.distance':
      "On fait la symétrie de P par rapport à l’axe. À quelle distance de P se trouve son image P' ?",
    'geo.symmetry.mirror.prompt.complete': 'Quel point manque pour que la figure soit symétrique ?',
    'geo.symmetry.mirror.prompt.image': 'Quelle image montre le symétrique de la figure ?',
    'geo.symmetry.mirror.prompt.image.details':
      'Dans chaque image, la figure coloriée est l’original. La figure rayée est une proposition pour son symétrique par rapport à l’axe.',
    'geo.symmetry.mirror.step.count':
      '{d, plural, one {P est à # carreau de l’axe.} other {P est à # carreaux de l’axe.}} Compte de P jusqu’à l’axe.',
    'geo.symmetry.mirror.step.other-side.v':
      'De l’autre côté de l’axe, compte encore {d, plural, one {# carreau} other {# carreaux}}. La rangée reste la même.',
    'geo.symmetry.mirror.step.other-side.h':
      'De l’autre côté de l’axe, compte encore {d, plural, one {# carreau} other {# carreaux}}. La colonne reste la même.',
    'geo.symmetry.mirror.step.point': 'Le symétrique est le point {l}.',
    'geo.symmetry.mirror.step.same':
      "L’image P' se trouve de l’autre côté, elle aussi à {d, plural, one {# carreau} other {# carreaux}} de l’axe.",
    'geo.symmetry.mirror.step.double': "De P à P', il y a {eq} carreaux.",
    'geo.symmetry.mirror.step.double.spoken': 'De P à P prime, il y a {n} carreaux.',
    'geo.symmetry.mirror.step.partner':
      'Chaque coin a un coin partenaire de l’autre côté de l’axe. Un coin n’en a pas encore.',
    'geo.symmetry.mirror.step.corners':
      'Fais la symétrie coin par coin : chaque coin passe tout droit de l’autre côté de l’axe et se retrouve à la même distance.',
    'geo.symmetry.mirror.step.nearest':
      'Ce qui est près de l’axe reste près de l’axe. La figure est retournée, pas seulement déplacée.',
    'geo.symmetry.mirror.step.image': 'L’image {l} montre le symétrique.',
    'geo.symmetry.mirror.step.diagonal':
      'L’axe passe en biais par les coins des carreaux. Va de P en biais jusqu’à l’axe : {s, plural, one {# pas} other {# pas}} de coin en coin.',
    'geo.symmetry.mirror.step.diagonal-on':
      'Continue de {s, plural, one {# pas} other {# pas}} dans la même direction, de l’autre côté de l’axe.',
    'geo.symmetry.mirror.hint.count': 'Compte les carreaux de P jusqu’à l’axe.',
    'geo.symmetry.mirror.hint.row.v':
      'Le symétrique est dans la même rangée, à la même distance derrière l’axe.',
    'geo.symmetry.mirror.hint.row.h':
      'Le symétrique est dans la même colonne, à la même distance derrière l’axe.',
    'geo.symmetry.mirror.hint.partner': 'Quel coin n’a pas de partenaire de l’autre côté ?',
    'geo.symmetry.mirror.hint.corners': 'Fais d’abord la symétrie d’un seul coin de la figure.',
    'geo.symmetry.mirror.hint.nearest':
      'Le coin le plus proche de l’axe reste le plus proche de l’axe.',
    'geo.symmetry.mirror.hint.diagonal':
      'Va de P en biais jusqu’à l’axe, de coin en coin des carreaux.',
    'geo.symmetry.mirror.hint.steps': 'Compte les pas jusqu’à l’axe. Fais ensuite autant de pas.',
    'geo.symmetry.mirror.feedback.off-by-one':
      'Compte encore une fois : les sauts d’une ligne à l’autre, pas les lignes. Le symétrique est aussi loin de l’axe que le point.',
    'geo.symmetry.mirror.feedback.off-by-one-diagonal':
      'Compte encore une fois les pas de coin en coin. Derrière l’axe, tu fais autant de pas que devant.',
    'geo.symmetry.mirror.step.partner-count':
      'Le coin sans partenaire est à {d, plural, one {# carreau} other {# carreaux}} de l’axe. De l’autre côté, compte autant de carreaux, dans la même rangée.',
    'geo.symmetry.mirror.feedback.row.v':
      'Dans une symétrie, le point passe tout droit de l’autre côté de l’axe. Il reste dans sa rangée.',
    'geo.symmetry.mirror.feedback.row.h':
      'Dans une symétrie, le point passe tout droit de l’autre côté de l’axe. Il reste dans sa colonne.',
    'geo.symmetry.mirror.feedback.upside-down':
      'Cette figure est retournée dans le mauvais sens. Vérifie un coin : il passe tout droit de l’autre côté de l’axe.',
    'geo.symmetry.mirror.feedback.translated':
      'Cette figure est seulement déplacée, pas retournée. Dans une symétrie, la partie proche de l’axe reste proche de l’axe dans l’image.',
    'geo.symmetry.mirror.feedback.diagonal':
      'L’axe est en biais. Passe donc en biais de l’autre côté de l’axe, pas tout droit vers la gauche ou la droite.',
    'geo.symmetry.mirror.feedback.not-doubled':
      "{d, plural, one {De P jusqu’à l’axe, il y a # carreau.} other {De P jusqu’à l’axe, il y a # carreaux.}} De P à P', il faut ajouter le chemin derrière l’axe.",
    'geo.symmetry.mirror.feedback.not-doubled.spoken':
      '{d, plural, one {De P jusqu’à l’axe, il y a # carreau.} other {De P jusqu’à l’axe, il y a # carreaux.}} De P à P prime, il faut ajouter le chemin derrière l’axe.',

    'geo.symmetry.axis.lesson.fold':
      'Imagine que tu plies la feuille sur la ligne. Si les deux moitiés se superposent exactement, la ligne est un axe de symétrie.',
    'geo.symmetry.axis.lesson.diagonal':
      'La diagonale partage le rectangle en deux triangles égaux. Mais si tu plies sur la diagonale, les coins ne se rejoignent pas. La diagonale n’est pas un axe de symétrie.',
    'geo.symmetry.mirror.lesson.mirror':
      'Pose un miroir sur l’axe. L’image est aussi loin derrière le miroir que le point devant. Tu comptes donc les carreaux jusqu’à l’axe, puis autant derrière.',
    'geo.symmetry.mirror.lesson.corners':
      "Fais d’abord la symétrie de chaque coin, puis relie les points images dans le même ordre. A devient A', B devient B', C devient C'.",
    'geo.symmetry.mirror.lesson.corners.spoken':
      'Fais d’abord la symétrie de chaque coin, puis relie les points images dans le même ordre. A devient A prime, B devient B prime, C devient C prime.',

    'geo.symmetry.summary.h-axis': 'Axes de symétrie',
    'geo.symmetry.summary.axis':
      'Une figure est symétrique si tu peux la plier sur une ligne et que les deux moitiés se superposent exactement. Cette ligne s’appelle l’axe de symétrie.',
    'geo.symmetry.summary.count':
      'Rectangle 2, carré 4, losange 2, triangle isocèle 1, triangle équilatéral 3, parallélogramme 0. Un polygone régulier a autant d’axes que de sommets.',
    'geo.symmetry.summary.rect': 'Le rectangle a 2 axes de symétrie.',
    'geo.symmetry.summary.halves':
      'Deux moitiés de même taille ne suffisent pas : la diagonale d’un rectangle n’est pas un axe de symétrie.',
    'geo.symmetry.summary.h-mirror': 'Symétrie sur papier quadrillé',
    'geo.symmetry.summary.mirror':
      "Compte les carreaux de P tout droit jusqu’à l’axe. Compte-en autant de l’autre côté. P' reste dans la même rangée.",
    'geo.symmetry.summary.point': "P est à 3 carreaux de l’axe, P' aussi.",
    'geo.symmetry.summary.corners':
      'Pour une figure, tu fais la symétrie coin par coin et tu relies les points images. Le symétrique est retourné : ce qui était à gauche est maintenant à droite.',
    'geo.symmetry.summary.diagonal':
      'Avec un axe en biais, tu passes en biais de l’autre côté de l’axe, de coin en coin des carreaux.',
    'geo.symmetry.summary.word.axis': 'axe de symétrie',
    'geo.symmetry.summary.meaning.axis': 'La ligne sur laquelle on plie ou fait la symétrie.',
    'geo.symmetry.summary.word.symmetric': 'symétrique',
    'geo.symmetry.summary.meaning.symmetric': 'Pliées, les deux moitiés se superposent exactement.',
    'geo.symmetry.summary.word.image': 'symétrique, point image',
    'geo.symmetry.summary.meaning.image': "Ce que donne la symétrie : P devient P'.",
    'geo.symmetry.summary.word.square': 'carreau',
    'geo.symmetry.summary.meaning.square': 'Un petit carré du papier quadrillé.',

    'geo.symmetry.use.cutout.who': 'Un enfant fait un découpage',
    'geo.symmetry.use.cutout.said':
      'Il plie le papier une fois et découpe un demi-motif. Déplié, le motif est là deux fois : le pli est l’axe de symétrie. Avec deux plis, il y a deux axes et le motif apparaît quatre fois.',
    'geo.symmetry.use.tailor.who': 'Une créatrice de vêtements CFC',
    'geo.symmetry.use.tailor.said':
      'Le dos d’un chemisier est symétrique. Elle pose seulement la moitié du patron contre le pli du tissu, le bord plié. Un demi-patron de 25 cm de large donne un dos de 50 cm.',
    'geo.symmetry.use.print.who': 'Un polygraphe CFC',
    'geo.symmetry.use.print.said':
      'Il crée une invitation avec un axe de symétrie au milieu. Avant l’impression, il vérifie qu’à gauche et à droite de l’axe, tout est à la même distance du bord.',
    'geo.symmetry.use.later.who': 'Pour plus tard en mathématiques',
    'geo.symmetry.use.later.said':
      'La symétrie est une des transformations avec lesquelles tu déplaceras, tourneras et compareras des figures plus tard. La médiatrice dans les constructions et certains graphiques de fonctions sont aussi symétriques.',
  },
  'it-CH': {
    'geo.symmetry.yes': 'Sì',
    'geo.symmetry.no': 'No',
    'geo.symmetry.unit.squares': 'quadretti',

    'geo.symmetry.axis.prompt.yesno': 'La linea è un asse di simmetria?',
    'geo.symmetry.axis.prompt.which': 'Quale linea è un asse di simmetria?',
    'geo.symmetry.axis.prompt.count': 'Quanti assi di simmetria ha la figura?',
    'geo.symmetry.axis.prompt.two': 'Quale figura ha esattamente 2 assi di simmetria?',
    'geo.symmetry.axis.step.fold': 'Piega a mente la figura lungo la linea.',
    'geo.symmetry.axis.step.fits':
      'Le due metà si sovrappongono esattamente. La linea è un asse di simmetria.',
    'geo.symmetry.axis.step.halves':
      'Le due parti sono grandi uguali. Ma piegate non si sovrappongono. La linea non è un asse di simmetria.',
    'geo.symmetry.axis.step.misses':
      'Le due metà non si sovrappongono. La linea non è un asse di simmetria.',
    'geo.symmetry.axis.step.all':
      '{n, plural, one {La figura ha # asse di simmetria.} other {La figura ha # assi di simmetria.}}',
    'geo.symmetry.axis.step.halves-line':
      'La linea {l} divide la figura in due parti grandi uguali. Ma piegate non si sovrappongono.',
    'geo.symmetry.axis.step.which':
      'La linea {l} è l’asse di simmetria: piegate, le due metà si sovrappongono esattamente.',
    'geo.symmetry.axis.step.try':
      'Piega a mente: dall’alto in basso, da sinistra a destra e in obliquo attraverso gli angoli.',
    'geo.symmetry.axis.step.diagonals':
      'Le diagonali dividono la figura in due parti grandi uguali. Ma piegando, gli angoli non si incontrano: le diagonali non sono assi di simmetria.',
    'geo.symmetry.axis.step.counts': 'Numero di assi di simmetria: A {a}, B {b}, C {c}, D {d}.',
    'geo.symmetry.axis.step.two': 'La figura {l} ha esattamente 2 assi di simmetria.',
    'geo.symmetry.axis.hint.fold': 'Piega a mente la figura lungo la linea.',
    'geo.symmetry.axis.hint.corners': 'Gli angoli si sovrappongono esattamente?',
    'geo.symmetry.axis.hint.try': 'Piega a mente. Prova dall’alto in basso e di traverso.',
    'geo.symmetry.axis.hint.diagonals': 'Prova anche linee oblique attraverso gli angoli.',
    'geo.symmetry.axis.hint.each': 'Conta gli assi di simmetria di ogni figura.',
    'geo.symmetry.axis.feedback.halves':
      'Le due parti sono grandi uguali. Ma piegate non si sovrappongono.',
    'geo.symmetry.axis.feedback.upright':
      'Guarda anche in obliquo. Prova le linee attraverso gli angoli.',
    'geo.symmetry.axis.feedback.diagonal':
      'Piega a mente lungo la diagonale. Gli angoli non si incontrano.',

    'geo.symmetry.mirror.prompt.point': 'Quale punto è il simmetrico di P?',
    'geo.symmetry.mirror.prompt.distance':
      "P viene ribaltato rispetto all’asse. Quanto dista da P il suo simmetrico P'?",
    'geo.symmetry.mirror.prompt.complete': 'Quale punto manca perché la figura sia simmetrica?',
    'geo.symmetry.mirror.prompt.image': 'Quale disegno mostra il simmetrico della figura?',
    'geo.symmetry.mirror.prompt.image.details':
      'In ogni disegno la figura colorata è l’originale. La figura a righe è una proposta per il suo simmetrico rispetto all’asse.',
    'geo.symmetry.mirror.step.count':
      '{d, plural, one {P dista # quadretto dall’asse.} other {P dista # quadretti dall’asse.}} Conta da P fino all’asse.',
    'geo.symmetry.mirror.step.other-side.v':
      'Dall’altra parte dell’asse conta ancora {d, plural, one {# quadretto} other {# quadretti}}. La riga resta la stessa.',
    'geo.symmetry.mirror.step.other-side.h':
      'Dall’altra parte dell’asse conta ancora {d, plural, one {# quadretto} other {# quadretti}}. La colonna resta la stessa.',
    'geo.symmetry.mirror.step.point': 'Il simmetrico è il punto {l}.',
    'geo.symmetry.mirror.step.same':
      "Il simmetrico P' sta dall’altra parte, anche lui a {d, plural, one {# quadretto} other {# quadretti}} dall’asse.",
    'geo.symmetry.mirror.step.double': "Da P a P' ci sono {eq} quadretti.",
    'geo.symmetry.mirror.step.double.spoken': 'Da P a P primo ci sono {n} quadretti.',
    'geo.symmetry.mirror.step.partner':
      'Ogni angolo ha un angolo compagno dall’altra parte dell’asse. Un angolo non ce l’ha ancora.',
    'geo.symmetry.mirror.step.corners':
      'Ribalta angolo per angolo: ogni angolo passa dritto oltre l’asse e dietro sta alla stessa distanza.',
    'geo.symmetry.mirror.step.nearest':
      'Ciò che è vicino all’asse resta vicino all’asse. La figura viene capovolta, non solo spostata.',
    'geo.symmetry.mirror.step.image': 'Il disegno {l} mostra il simmetrico.',
    'geo.symmetry.mirror.step.diagonal':
      'L’asse passa in obliquo attraverso gli angoli dei quadretti. Va’ da P in obliquo fino all’asse: {s, plural, one {# passo} other {# passi}} da angolo ad angolo.',
    'geo.symmetry.mirror.step.diagonal-on':
      'Continua nella stessa direzione per {s, plural, one {# passo} other {# passi}}, dall’altra parte dell’asse.',
    'geo.symmetry.mirror.hint.count': 'Conta i quadretti da P fino all’asse.',
    'geo.symmetry.mirror.hint.row.v':
      'Il simmetrico sta nella stessa riga, alla stessa distanza dietro l’asse.',
    'geo.symmetry.mirror.hint.row.h':
      'Il simmetrico sta nella stessa colonna, alla stessa distanza dietro l’asse.',
    'geo.symmetry.mirror.hint.partner': 'Quale angolo non ha un compagno dall’altra parte?',
    'geo.symmetry.mirror.hint.corners': 'Ribalta prima un solo angolo della figura.',
    'geo.symmetry.mirror.hint.nearest':
      'L’angolo più vicino all’asse resta il più vicino all’asse.',
    'geo.symmetry.mirror.hint.diagonal':
      'Va’ da P in obliquo fino all’asse, da angolo ad angolo dei quadretti.',
    'geo.symmetry.mirror.hint.steps': 'Conta i passi fino all’asse. Poi fai altrettanti passi.',
    'geo.symmetry.mirror.feedback.off-by-one':
      'Conta di nuovo: i salti da linea a linea, non le linee. Il simmetrico dista dall’asse quanto il punto.',
    'geo.symmetry.mirror.feedback.off-by-one-diagonal':
      'Conta di nuovo i passi da angolo ad angolo. Dietro l’asse fai tanti passi quanti davanti.',
    'geo.symmetry.mirror.step.partner-count':
      'L’angolo senza compagno dista {d, plural, one {# quadretto} other {# quadretti}} dall’asse. Dall’altra parte conta altrettanti quadretti, nella stessa riga.',
    'geo.symmetry.mirror.feedback.row.v':
      'Ribaltando, il punto passa dritto oltre l’asse. Resta nella sua riga.',
    'geo.symmetry.mirror.feedback.row.h':
      'Ribaltando, il punto passa dritto oltre l’asse. Resta nella sua colonna.',
    'geo.symmetry.mirror.feedback.upside-down':
      'Questa figura è capovolta nel verso sbagliato. Controlla un angolo: passa dritto oltre l’asse.',
    'geo.symmetry.mirror.feedback.translated':
      'Questa figura è solo spostata, non ribaltata. Ribaltando, la parte vicina all’asse resta vicina all’asse anche nell’immagine.',
    'geo.symmetry.mirror.feedback.diagonal':
      'L’asse è obliquo. Passa quindi in obliquo oltre l’asse, non dritto verso sinistra o destra.',
    'geo.symmetry.mirror.feedback.not-doubled':
      "{d, plural, one {Da P all’asse c’è # quadretto.} other {Da P all’asse ci sono # quadretti.}} Da P a P' si aggiunge il tratto dietro l’asse.",
    'geo.symmetry.mirror.feedback.not-doubled.spoken':
      '{d, plural, one {Da P all’asse c’è # quadretto.} other {Da P all’asse ci sono # quadretti.}} Da P a P primo si aggiunge il tratto dietro l’asse.',

    'geo.symmetry.axis.lesson.fold':
      'Immagina di piegare il foglio lungo la linea. Se le due metà si sovrappongono esattamente, la linea è un asse di simmetria.',
    'geo.symmetry.axis.lesson.diagonal':
      'La diagonale divide il rettangolo in due triangoli uguali. Ma se pieghi lungo la diagonale, gli angoli non si incontrano. La diagonale non è un asse di simmetria.',
    'geo.symmetry.mirror.lesson.mirror':
      'Metti uno specchio sull’asse. L’immagine sta dietro lo specchio alla stessa distanza del punto davanti. Per questo conti i quadretti fino all’asse e altrettanti dietro.',
    'geo.symmetry.mirror.lesson.corners':
      "Ribalta prima ogni angolo, poi unisci i punti immagine nello stesso ordine. A diventa A', B diventa B', C diventa C'.",
    'geo.symmetry.mirror.lesson.corners.spoken':
      'Ribalta prima ogni angolo, poi unisci i punti immagine nello stesso ordine. A diventa A primo, B diventa B primo, C diventa C primo.',

    'geo.symmetry.summary.h-axis': 'Assi di simmetria',
    'geo.symmetry.summary.axis':
      'Una figura è simmetrica se la puoi piegare lungo una linea e le due metà si sovrappongono esattamente. La linea si chiama asse di simmetria.',
    'geo.symmetry.summary.count':
      'Rettangolo 2, quadrato 4, rombo 2, triangolo isoscele 1, triangolo equilatero 3, parallelogramma 0. Un poligono regolare ha tanti assi quanti vertici.',
    'geo.symmetry.summary.rect': 'Il rettangolo ha 2 assi di simmetria.',
    'geo.symmetry.summary.halves':
      'Due metà grandi uguali non bastano: la diagonale di un rettangolo non è un asse di simmetria.',
    'geo.symmetry.summary.h-mirror': 'Ribaltare sulla carta a quadretti',
    'geo.symmetry.summary.mirror':
      "Conta i quadretti da P dritto fino all’asse. Contane altrettanti dall’altra parte. P' resta nella stessa riga.",
    'geo.symmetry.summary.point': "P dista 3 quadretti dall’asse, e anche P'.",
    'geo.symmetry.summary.corners':
      'Una figura la ribalti angolo per angolo e poi unisci i punti immagine. Il simmetrico è capovolto: ciò che era a sinistra ora è a destra.',
    'geo.symmetry.summary.diagonal':
      'Con un asse obliquo passi in obliquo oltre l’asse, da angolo ad angolo dei quadretti.',
    'geo.symmetry.summary.word.axis': 'asse di simmetria',
    'geo.symmetry.summary.meaning.axis': 'La linea lungo cui si piega o si ribalta.',
    'geo.symmetry.summary.word.symmetric': 'simmetrico',
    'geo.symmetry.summary.meaning.symmetric': 'Piegando, le due metà si sovrappongono esattamente.',
    'geo.symmetry.summary.word.image': 'immagine simmetrica, punto immagine',
    'geo.symmetry.summary.meaning.image': "Ciò che si ottiene ribaltando: P diventa P'.",
    'geo.symmetry.summary.word.square': 'quadretto',
    'geo.symmetry.summary.meaning.square': 'Un piccolo quadrato della carta a quadretti.',

    'geo.symmetry.use.cutout.who': 'Un bambino fa un ritaglio di carta',
    'geo.symmetry.use.cutout.said':
      'Piega la carta una volta e ritaglia mezzo motivo. Aperto, il motivo c’è due volte: la piega è l’asse di simmetria. Con due pieghe ci sono due assi e il motivo appare quattro volte.',
    'geo.symmetry.use.tailor.who': 'Una creatrice d’abbigliamento AFC',
    'geo.symmetry.use.tailor.said':
      'Il dietro di una camicetta è simmetrico. Lei appoggia solo metà del cartamodello sulla piega del tessuto, il bordo piegato. Mezzo cartamodello largo 25 cm dà un dietro largo 50 cm.',
    'geo.symmetry.use.print.who': 'Un poligrafo AFC',
    'geo.symmetry.use.print.said':
      'Crea un invito con un asse di simmetria nel mezzo. Prima della stampa controlla che a sinistra e a destra dell’asse tutto sia alla stessa distanza dal bordo.',
    'geo.symmetry.use.later.who': 'Per più avanti in matematica',
    'geo.symmetry.use.later.said':
      'La simmetria è una delle trasformazioni con cui più avanti sposterai, ruoterai e confronterai figure. Anche l’asse di un segmento nelle costruzioni e alcuni grafici di funzioni sono simmetrici.',
  },
  en: {
    'geo.symmetry.yes': 'Yes',
    'geo.symmetry.no': 'No',
    'geo.symmetry.unit.squares': 'squares',

    'geo.symmetry.axis.prompt.yesno': 'Is the line a line of symmetry?',
    'geo.symmetry.axis.prompt.which': 'Which line is a line of symmetry?',
    'geo.symmetry.axis.prompt.count': 'How many lines of symmetry does the shape have?',
    'geo.symmetry.axis.prompt.two': 'Which shape has exactly 2 lines of symmetry?',
    'geo.symmetry.axis.step.fold': 'Fold the shape along the line in your head.',
    'geo.symmetry.axis.step.fits':
      'The two halves lie exactly on top of each other. The line is a line of symmetry.',
    'geo.symmetry.axis.step.halves':
      'The two parts are the same size. But folded, they do not lie on top of each other. The line is not a line of symmetry.',
    'geo.symmetry.axis.step.misses':
      'The two halves do not lie on top of each other. The line is not a line of symmetry.',
    'geo.symmetry.axis.step.all':
      '{n, plural, one {The shape has # line of symmetry.} other {The shape has # lines of symmetry.}}',
    'geo.symmetry.axis.step.halves-line':
      'Line {l} cuts the shape into two parts of the same size. But folded, they do not lie on top of each other.',
    'geo.symmetry.axis.step.which':
      'Line {l} is the line of symmetry: folded, the two halves lie exactly on top of each other.',
    'geo.symmetry.axis.step.try':
      'Fold in your head: from top to bottom, from left to right and slanted through the corners.',
    'geo.symmetry.axis.step.diagonals':
      'The diagonals cut the shape into two parts of the same size. But folded, the corners do not meet: the diagonals are not lines of symmetry.',
    'geo.symmetry.axis.step.counts': 'Lines of symmetry: A {a}, B {b}, C {c}, D {d}.',
    'geo.symmetry.axis.step.two': 'Shape {l} has exactly 2 lines of symmetry.',
    'geo.symmetry.axis.hint.fold': 'Fold the shape along the line in your head.',
    'geo.symmetry.axis.hint.corners': 'Do the corners fit on top of each other?',
    'geo.symmetry.axis.hint.try': 'Fold in your head. Try top to bottom and across.',
    'geo.symmetry.axis.hint.diagonals': 'Also try slanted lines through the corners.',
    'geo.symmetry.axis.hint.each': 'Count the lines of symmetry of each shape.',
    'geo.symmetry.axis.feedback.halves':
      'The two parts are the same size. But folded, they do not fit.',
    'geo.symmetry.axis.feedback.upright':
      'Look at slanted lines too. Try the lines through the corners.',
    'geo.symmetry.axis.feedback.diagonal':
      'Fold along the diagonal in your head. The corners do not meet.',

    'geo.symmetry.mirror.prompt.point': 'Which point is the mirror image of P?',
    'geo.symmetry.mirror.prompt.distance':
      "P is reflected in the line. How far is its mirror image P' from P?",
    'geo.symmetry.mirror.prompt.complete': 'Which point is missing to make the shape symmetric?',
    'geo.symmetry.mirror.prompt.image': 'Which picture shows the mirror image of the shape?',
    'geo.symmetry.mirror.prompt.image.details':
      'In each picture the solid shape is the original. The striped shape is a suggestion for its mirror image in the line.',
    'geo.symmetry.mirror.step.count':
      'P is {d, plural, one {# square} other {# squares}} from the line. Count from P to the line.',
    'geo.symmetry.mirror.step.other-side.v':
      'On the other side of the line, count {d, plural, one {# square} other {# squares}} further. The row stays the same.',
    'geo.symmetry.mirror.step.other-side.h':
      'On the other side of the line, count {d, plural, one {# square} other {# squares}} further. The column stays the same.',
    'geo.symmetry.mirror.step.point': 'The mirror image is point {l}.',
    'geo.symmetry.mirror.step.same':
      "The mirror image P' is on the other side, also {d, plural, one {# square} other {# squares}} from the line.",
    'geo.symmetry.mirror.step.double': "From P to P' it is {eq} squares.",
    'geo.symmetry.mirror.step.double.spoken': 'From P to P prime it is {n} squares.',
    'geo.symmetry.mirror.step.partner':
      'Every corner has a partner corner on the other side of the line. One corner has none yet.',
    'geo.symmetry.mirror.step.corners':
      'Reflect corner by corner: each corner goes straight across the line and ends up just as far away behind it.',
    'geo.symmetry.mirror.step.nearest':
      'What is near the line stays near the line. The shape is flipped over, not just moved.',
    'geo.symmetry.mirror.step.image': 'Picture {l} shows the mirror image.',
    'geo.symmetry.mirror.step.diagonal':
      'The line runs slanted through the corners of the squares. Go from P slanted to the line: {s, plural, one {# step} other {# steps}} from corner to corner.',
    'geo.symmetry.mirror.step.diagonal-on':
      'Go on in the same direction for {s, plural, one {# step} other {# steps}}, to the other side of the line.',
    'geo.symmetry.mirror.hint.count': 'Count the squares from P to the line.',
    'geo.symmetry.mirror.hint.row.v':
      'The mirror image is in the same row, just as far behind the line.',
    'geo.symmetry.mirror.hint.row.h':
      'The mirror image is in the same column, just as far behind the line.',
    'geo.symmetry.mirror.hint.partner': 'Which corner has no partner on the other side?',
    'geo.symmetry.mirror.hint.corners': 'First reflect just one corner of the shape.',
    'geo.symmetry.mirror.hint.nearest': 'The corner nearest to the line stays nearest to the line.',
    'geo.symmetry.mirror.hint.diagonal':
      'Go from P slanted to the line, from corner to corner of the squares.',
    'geo.symmetry.mirror.hint.steps':
      'Count the steps to the line. Go the same number of steps further.',
    'geo.symmetry.mirror.feedback.off-by-one':
      'Count again: the jumps from line to line, not the lines. The mirror image is just as far from the mirror line as the point.',
    'geo.symmetry.mirror.feedback.off-by-one-diagonal':
      'Count the steps from corner to corner again. Behind the line you take as many steps as in front of it.',
    'geo.symmetry.mirror.step.partner-count':
      'The corner without a partner is {d, plural, one {# square} other {# squares}} from the line. Count the same number of squares on the other side, in the same row.',
    'geo.symmetry.mirror.feedback.row.v':
      'When you reflect, the point goes straight across the line. It stays in its row.',
    'geo.symmetry.mirror.feedback.row.h':
      'When you reflect, the point goes straight across the line. It stays in its column.',
    'geo.symmetry.mirror.feedback.upside-down':
      'This shape is flipped the wrong way. Check one corner: it goes straight across the line.',
    'geo.symmetry.mirror.feedback.translated':
      'This shape is only moved, not reflected. When you reflect, the part that is near the line is near the line in the image too.',
    'geo.symmetry.mirror.feedback.diagonal':
      'The line is slanted. So go slanted across the line, not straight to the left or right.',
    'geo.symmetry.mirror.feedback.not-doubled':
      "From P to the line it is {d, plural, one {# square} other {# squares}}. From P to P' you add the way behind the line.",
    'geo.symmetry.mirror.feedback.not-doubled.spoken':
      'From P to the line it is {d, plural, one {# square} other {# squares}}. From P to P prime you add the way behind the line.',

    'geo.symmetry.axis.lesson.fold':
      'Imagine you fold the paper along the line. If both halves lie exactly on top of each other, the line is a line of symmetry.',
    'geo.symmetry.axis.lesson.diagonal':
      'The diagonal cuts the rectangle into two equal triangles. But if you fold along it, the corners do not meet. The diagonal is not a line of symmetry.',
    'geo.symmetry.mirror.lesson.mirror':
      'Stand a mirror on the line. The image is just as far behind the mirror as the point is in front of it. So count the squares to the line and the same number behind it.',
    'geo.symmetry.mirror.lesson.corners':
      "First reflect every corner, then join the image points in the same order. A becomes A', B becomes B', C becomes C'.",
    'geo.symmetry.mirror.lesson.corners.spoken':
      'First reflect every corner, then join the image points in the same order. A becomes A prime, B becomes B prime, C becomes C prime.',

    'geo.symmetry.summary.h-axis': 'Lines of symmetry',
    'geo.symmetry.summary.axis':
      'A shape is symmetric if you can fold it along a line so that both halves lie exactly on top of each other. The line is called a line of symmetry or mirror line.',
    'geo.symmetry.summary.count':
      'Rectangle 2, square 4, rhombus 2, isosceles triangle 1, equilateral triangle 3, parallelogram 0. A regular polygon has as many lines of symmetry as corners.',
    'geo.symmetry.summary.rect': 'The rectangle has 2 lines of symmetry.',
    'geo.symmetry.summary.halves':
      'Equal halves are not enough: the diagonal of a rectangle is not a line of symmetry.',
    'geo.symmetry.summary.h-mirror': 'Reflecting on squared paper',
    'geo.symmetry.summary.mirror':
      "Count the squares from P straight to the line. Count the same number on the other side. P' stays in the same row.",
    'geo.symmetry.summary.point': "P is 3 squares from the line, and so is P'.",
    'geo.symmetry.summary.corners':
      'Reflect a shape corner by corner and join the image points. The mirror image is flipped over: what was on the left is now on the right.',
    'geo.symmetry.summary.diagonal':
      'With a slanted line, go slanted across the line, from corner to corner of the squares.',
    'geo.symmetry.summary.word.axis': 'line of symmetry, mirror line',
    'geo.symmetry.summary.meaning.axis': 'The line you fold or reflect along.',
    'geo.symmetry.summary.word.symmetric': 'symmetric',
    'geo.symmetry.summary.meaning.symmetric':
      'Both halves lie exactly on top of each other when folded.',
    'geo.symmetry.summary.word.image': 'mirror image, image point',
    'geo.symmetry.summary.meaning.image': "What you get by reflecting: P becomes P'.",
    'geo.symmetry.summary.word.square': 'square',
    'geo.symmetry.summary.meaning.square': 'One small square of the squared paper.',

    'geo.symmetry.use.cutout.who': 'A child making a paper cut-out',
    'geo.symmetry.use.cutout.said':
      'The child folds the paper once and cuts out half a pattern. Unfolded, the pattern is there twice: the fold is the line of symmetry. With two folds there are two lines and the pattern appears four times.',
    'geo.symmetry.use.tailor.who': 'A clothing designer in training (EFZ)',
    'geo.symmetry.use.tailor.said':
      'The back of a blouse is symmetric. She lays only half the pattern on the fold of the fabric. Half a pattern 25 cm wide gives a back 50 cm wide.',
    'geo.symmetry.use.print.who': 'A print media technologist (EFZ)',
    'geo.symmetry.use.print.said':
      'He designs an invitation with a line of symmetry in the middle. Before printing, he checks that everything left and right of the line is the same distance from the edge.',
    'geo.symmetry.use.later.who': 'For later in mathematics',
    'geo.symmetry.use.later.said':
      'Reflecting is one of the mappings you later use to move, turn and compare shapes. The perpendicular bisector in constructions and some graphs of functions are symmetric too.',
  },
  rm: {
    'geo.symmetry.yes': 'Gea',
    'geo.symmetry.no': 'Na',
    'geo.symmetry.unit.squares': 'quadrats',

    'geo.symmetry.axis.prompt.yesno': 'È la lingia ina axa da simetria?',
    'geo.symmetry.axis.prompt.which': 'Tge lingia è ina axa da simetria?',
    'geo.symmetry.axis.prompt.count': 'Quantas axas da simetria ha la figura?',
    'geo.symmetry.axis.prompt.two': 'Tge figura ha exact 2 axas da simetria?',
    'geo.symmetry.axis.step.fold': 'Balla la figura en il chau a la lingia.',
    'geo.symmetry.axis.step.fits':
      'Las duas mesadads stattan exact ina sin l’autra. La lingia è ina axa da simetria.',
    'geo.symmetry.axis.step.halves':
      'Las duas parts èn tuttina grondas. Ma ballà na stattan ellas betg ina sin l’autra. La lingia n’è betg ina axa da simetria.',
    'geo.symmetry.axis.step.misses':
      'Las duas mesadads na stattan betg ina sin l’autra. La lingia n’è betg ina axa da simetria.',
    'geo.symmetry.axis.step.all':
      '{n, plural, one {La figura ha # axa da simetria.} other {La figura ha # axas da simetria.}}',
    'geo.symmetry.axis.step.halves-line':
      'La lingia {l} parta la figura en duas parts tuttina grondas. Ma ballà na stattan ellas betg ina sin l’autra.',
    'geo.symmetry.axis.step.which':
      'La lingia {l} è l’axa da simetria: ballà stattan las duas mesadads exact ina sin l’autra.',
    'geo.symmetry.axis.step.try':
      'Balla en il chau: da si engiu, da sanestra a dretga e sbieg tras ils cantuns.',
    'geo.symmetry.axis.step.diagonals':
      'Las diagonalas partan la figura en duas parts tuttina grondas. Ma ballà na s’entaupan ils cantuns betg: las diagonalas n’èn betg axas da simetria.',
    'geo.symmetry.axis.step.counts': 'Dumber d’axas da simetria: A {a}, B {b}, C {c}, D {d}.',
    'geo.symmetry.axis.step.two': 'La figura {l} ha exact 2 axas da simetria.',
    'geo.symmetry.axis.hint.fold': 'Balla la figura en il chau a la lingia.',
    'geo.symmetry.axis.hint.corners': 'Stattan ils cantuns exact in sin l’auter?',
    'geo.symmetry.axis.hint.try': 'Balla en il chau. Emprova da si engiu e a traviers.',
    'geo.symmetry.axis.hint.diagonals': 'Emprova er lingias sbiegas tras ils cantuns.',
    'geo.symmetry.axis.hint.each': 'Dumbra las axas da simetria da mintga figura.',
    'geo.symmetry.axis.feedback.halves':
      'Las duas parts èn tuttina grondas. Ma ballà na stattan ellas betg ina sin l’autra.',
    'geo.symmetry.axis.feedback.upright': 'Guarda er sbieg. Emprova las lingias tras ils cantuns.',
    'geo.symmetry.axis.feedback.diagonal':
      'Balla en il chau a la diagonala. Ils cantuns na s’entaupan betg.',

    'geo.symmetry.mirror.prompt.point': 'Tge punct è il maletg spievlà da P?',
    'geo.symmetry.mirror.prompt.distance':
      "P vegn spievlà a l’axa. Quant lunsch davent da P è il maletg spievlà P'?",
    'geo.symmetry.mirror.prompt.complete': 'Tge punct manca, per che la figura saja simetrica?',
    'geo.symmetry.mirror.prompt.image': 'Tge maletg mussa il maletg spievlà da la figura?',
    'geo.symmetry.mirror.prompt.image.details':
      'En mintga maletg è la figura colurada l’original. La figura strivlada è ina proposta per il maletg spievlà a l’axa.',
    'geo.symmetry.mirror.step.count':
      '{d, plural, one {P è # quadrat davent da l’axa.} other {P è # quadrats davent da l’axa.}} Dumbra da P fin a l’axa.',
    'geo.symmetry.mirror.step.other-side.v':
      'Dumbra da l’autra vart da l’axa {d, plural, one {# quadrat} other {# quadrats}} vinavant. La retscha resta la medema.',
    'geo.symmetry.mirror.step.other-side.h':
      'Dumbra da l’autra vart da l’axa {d, plural, one {# quadrat} other {# quadrats}} vinavant. La colonna resta la medema.',
    'geo.symmetry.mirror.step.point': 'Il maletg spievlà è il punct {l}.',
    'geo.symmetry.mirror.step.same':
      "Il maletg spievlà P' è da l’autra vart, er {d, plural, one {# quadrat} other {# quadrats}} davent da l’axa.",
    'geo.symmetry.mirror.step.double': "Da P fin P' èn quai {eq} quadrats.",
    'geo.symmetry.mirror.step.double.spoken': 'Da P fin P strich èn quai {n} quadrats.',
    'geo.symmetry.mirror.step.partner':
      'Mintga cantun ha in cantun partenari da l’autra vart da l’axa. In cantun n’ha anc nagin.',
    'geo.symmetry.mirror.step.corners':
      'Spievla cantun per cantun: mintga cantun va dretg sur l’axa ed è davos tuttina lunsch davent.',
    'geo.symmetry.mirror.step.nearest':
      'Quai che è datiers da l’axa resta datiers da l’axa. La figura vegn volvida, betg mo spustada.',
    'geo.symmetry.mirror.step.image': 'Il maletg {l} mussa il maletg spievlà.',
    'geo.symmetry.mirror.step.diagonal':
      'L’axa va sbieg tras ils cantuns dals quadrats. Va da P sbieg fin a l’axa: {s, plural, one {# pass} other {# pass}} da cantun a cantun.',
    'geo.symmetry.mirror.step.diagonal-on':
      'Va {s, plural, one {# pass} other {# pass}} vinavant en la medema direcziun, da l’autra vart da l’axa.',
    'geo.symmetry.mirror.hint.count': 'Dumbra ils quadrats da P fin a l’axa.',
    'geo.symmetry.mirror.hint.row.v':
      'Il maletg spievlà è en la medema retscha, tuttina lunsch davos l’axa.',
    'geo.symmetry.mirror.hint.row.h':
      'Il maletg spievlà è en la medema colonna, tuttina lunsch davos l’axa.',
    'geo.symmetry.mirror.hint.partner': 'Tge cantun n’ha nagin partenari da l’autra vart?',
    'geo.symmetry.mirror.hint.corners': 'Spievla l’emprim mo in cantun da la figura.',
    'geo.symmetry.mirror.hint.nearest':
      'Il cantun il pli datiers da l’axa resta il pli datiers da l’axa.',
    'geo.symmetry.mirror.hint.diagonal':
      'Va da P sbieg fin a l’axa, da cantun a cantun dals quadrats.',
    'geo.symmetry.mirror.hint.steps':
      'Dumbra ils pass fin a l’axa. Va lura tuttina blers pass vinavant.',
    'geo.symmetry.mirror.feedback.off-by-one':
      'Dumbra anc ina giada: ils sigls da lingia a lingia, betg las lingias. Il maletg spievlà è tuttina lunsch davent da l’axa sco il punct.',
    'geo.symmetry.mirror.feedback.off-by-one-diagonal':
      'Dumbra anc ina giada ils pass da cantun a cantun. Davos l’axa fas ti tuttina blers pass sco avant.',
    'geo.symmetry.mirror.step.partner-count':
      'Il cantun senza partenari è {d, plural, one {# quadrat} other {# quadrats}} davent da l’axa. Dumbra da l’autra vart tuttina blers quadrats, en la medema retscha.',
    'geo.symmetry.mirror.feedback.row.v':
      'Cun spievlar va il punct dretg sur l’axa. El resta en sia retscha.',
    'geo.symmetry.mirror.feedback.row.h':
      'Cun spievlar va il punct dretg sur l’axa. El resta en sia colonna.',
    'geo.symmetry.mirror.feedback.upside-down':
      'Questa figura è volvida en la direcziun sbagliada. Controllescha in cantun: el va dretg sur l’axa.',
    'geo.symmetry.mirror.feedback.translated':
      'Questa figura è mo spustada, betg spievlada. Cun spievlar resta la part datiers da l’axa er en il maletg datiers da l’axa.',
    'geo.symmetry.mirror.feedback.diagonal':
      'L’axa è sbiega. Va perquai sbieg sur l’axa, betg dretg a sanestra u a dretga.',
    'geo.symmetry.mirror.feedback.not-doubled':
      "{d, plural, one {Da P fin a l’axa è quai # quadrat.} other {Da P fin a l’axa èn quai # quadrats.}} Da P fin P' vegn anc la via davos l’axa.",
    'geo.symmetry.mirror.feedback.not-doubled.spoken':
      '{d, plural, one {Da P fin a l’axa è quai # quadrat.} other {Da P fin a l’axa èn quai # quadrats.}} Da P fin P strich vegn anc la via davos l’axa.',

    'geo.symmetry.axis.lesson.fold':
      'Imaginescha che ti ballas il fegl a la lingia. Sche las duas mesadads stattan exact ina sin l’autra, è la lingia ina axa da simetria.',
    'geo.symmetry.axis.lesson.diagonal':
      'La diagonala parta il rectangel en dus triangels eguals. Ma sche ti ballas a la diagonala, na s’entaupan ils cantuns betg. La diagonala n’è betg ina axa da simetria.',
    'geo.symmetry.mirror.lesson.mirror':
      'Metta in spievel sin l’axa. Il maletg è tuttina lunsch davos il spievel sco il punct davant. Perquai dumbras ti ils quadrats fin a l’axa e tuttina blers davos.',
    'geo.symmetry.mirror.lesson.corners':
      "Spievla l’emprim mintga cantun, lura collia ils puncts dal maletg en la medema successiun. A daventa A', B daventa B', C daventa C'.",
    'geo.symmetry.mirror.lesson.corners.spoken':
      'Spievla l’emprim mintga cantun, lura collia ils puncts dal maletg en la medema successiun. A daventa A strich, B daventa B strich, C daventa C strich.',

    'geo.symmetry.summary.h-axis': 'Axas da simetria',
    'geo.symmetry.summary.axis':
      'Ina figura è simetrica, sche ti pos ballar ella a ina lingia e las duas mesadads stattan exact ina sin l’autra. La lingia sa numna axa da simetria.',
    'geo.symmetry.summary.count':
      'Rectangel 2, quadrat 4, romb 2, triangel isoscel 1, triangel equilateral 3, parallelogram 0. In poligon regular ha uschè bleras axas sco cantuns.',
    'geo.symmetry.summary.rect': 'Il rectangel ha 2 axas da simetria.',
    'geo.symmetry.summary.halves':
      'Mesadads tuttina grondas na tanschan betg: la diagonala d’in rectangel n’è betg ina axa da simetria.',
    'geo.symmetry.summary.h-mirror': 'Spievlar sin palpiri quadrettà',
    'geo.symmetry.summary.mirror':
      "Dumbra ils quadrats da P dretg fin a l’axa. Dumbra tuttina blers da l’autra vart. P' resta en la medema retscha.",
    'geo.symmetry.summary.point': "P è 3 quadrats davent da l’axa, P' er.",
    'geo.symmetry.summary.corners':
      'Ina figura spievlas ti cantun per cantun e collias ils puncts dal maletg. Il maletg spievlà è volvì: quai che era a sanestra è ussa a dretga.',
    'geo.symmetry.summary.diagonal':
      'Cun ina axa sbiega vas ti sbieg sur l’axa, da cantun a cantun dals quadrats.',
    'geo.symmetry.summary.word.axis': 'axa da simetria',
    'geo.symmetry.summary.meaning.axis': 'La lingia, a la quala ins balla u spievla.',
    'geo.symmetry.summary.word.symmetric': 'simetric',
    'geo.symmetry.summary.meaning.symmetric':
      'Cun ballar stattan las duas mesadads exact ina sin l’autra.',
    'geo.symmetry.summary.word.image': 'maletg spievlà, punct dal maletg',
    'geo.symmetry.summary.meaning.image': "Quai che resulta cun spievlar: P daventa P'.",
    'geo.symmetry.summary.word.square': 'quadrat',
    'geo.symmetry.summary.meaning.square': 'In quadrat sin il palpiri quadrettà.',

    'geo.symmetry.use.cutout.who': 'In uffant taglia ina figura da palpiri',
    'geo.symmetry.use.cutout.said':
      'El balla il palpiri ina giada e taglia ora in mez muster. Avert è il muster là duas giadas: la ballada è l’axa da simetria. Cun duas balladas datti duas axas ed il muster quatter giadas.',
    'geo.symmetry.use.tailor.who': 'Ina creadra da vestgadira EFZ',
    'geo.symmetry.use.tailor.said':
      'La part davos d’ina blusa è simetrica. Ella metta mo il mez muster da cusir a l’ur ballà da la stoffa. In mez muster da 25 cm ladezza dat ina part davos da 50 cm.',
    'geo.symmetry.use.print.who': 'In poligraf EFZ',
    'geo.symmetry.use.print.said':
      'El fa in invit cun ina axa da simetria en il mez. Avant che stampar controllescha el, sche tut è a sanestra ed a dretga da l’axa tuttina lunsch davent da l’ur.',
    'geo.symmetry.use.later.who': 'Per pli tard en la matematica',
    'geo.symmetry.use.later.said':
      'Spievlar è ina da las transfurmaziuns, cun las qualas ti spustas, volvas e cumparegleschas pli tard figuras. Er la perpendiculara mesauna en construcziuns e tscherts grafics da funcziuns èn simetrics.',
  },
}
