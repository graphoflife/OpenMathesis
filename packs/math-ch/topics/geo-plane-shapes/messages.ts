/**
 * Messages of geo.plane-shapes in de-CH, fr-CH, it-CH, en and rm (CLAUDE.md, never ß; French NNBSP
 * before ? ! ; and NBSP before :). Hints and feedback of geo.shapes.name and geo.shapes.count follow
 * docs/authoring/young-learners.md in all five languages.
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    // Words and counted shapes
    'geo.plane-shapes.word.triangle': 'Dreieck',
    'geo.plane-shapes.word.square': 'Quadrat',
    'geo.plane-shapes.word.rectangle': 'Rechteck',
    'geo.plane-shapes.word.circle': 'Kreis',
    'geo.plane-shapes.word.quad': 'Viereck',
    'geo.plane-shapes.word.rhombus': 'Raute',
    'geo.plane-shapes.word.parallelogram': 'Parallelogramm',
    'geo.plane-shapes.word.trapezoid': 'Trapez',
    'geo.plane-shapes.word.kite': 'Drachenviereck',
    'geo.plane-shapes.many.triangle': '{count, plural, one {# Dreieck} other {# Dreiecke}}',
    'geo.plane-shapes.many.square': '{count, plural, one {# Quadrat} other {# Quadrate}}',
    'geo.plane-shapes.many.circle': '{count, plural, one {# Kreis} other {# Kreise}}',
    'geo.plane-shapes.ngon.3': '{count, plural, one {# Dreieck} other {# Dreiecke}}',
    'geo.plane-shapes.ngon.4': '{count, plural, one {# Viereck} other {# Vierecke}}',
    'geo.plane-shapes.ngon.5': '{count, plural, one {# Fünfeck} other {# Fünfecke}}',
    'geo.plane-shapes.ngon.6': '{count, plural, one {# Sechseck} other {# Sechsecke}}',

    // geo.shapes.name
    'geo.shapes.name.prompt.tap':
      '{shape, select, triangle {Tippe auf das Dreieck.} square {Tippe auf das Quadrat.} rectangle {Tippe auf das Rechteck.} other {Tippe auf den Kreis.}}',
    'geo.shapes.name.prompt.name': 'Wie heisst die Form?',
    'geo.shapes.name.prompt.picture':
      '{shape, select, triangle {Wie viele Dreiecke siehst du?} square {Wie viele Quadrate siehst du?} other {Wie viele Kreise siehst du?}}',
    'geo.shapes.name.step.turned': 'Die Form ist gedreht. Drehen ändert die Form nicht.',
    'geo.shapes.name.step.rule':
      '{shape, select, triangle {Ein Dreieck hat 3 Ecken und 3 gerade Seiten.} square {Ein Quadrat hat 4 Ecken. Alle 4 Seiten sind gleich lang.} rectangle {Ein Rechteck hat 4 Ecken wie ein Blatt Papier. Zwei Seiten sind länger als die anderen zwei.} circle {Ein Kreis ist rund. Er hat keine Ecken.} other {Die Form hat 4 Ecken und 4 gerade Seiten. Sie ist kein Quadrat und kein Rechteck.}}',
    'geo.shapes.name.step.tap-answer':
      '{shape, select, triangle {Das Dreieck} square {Das Quadrat} rectangle {Das Rechteck} other {Der Kreis}} ist Form {letter}.',
    'geo.shapes.name.step.name-answer': 'Die Form heisst {name}.',
    'geo.shapes.name.step.picture-find':
      '{shape, select, triangle {Die Dreiecke sind ausgemalt und nummeriert.} square {Die Quadrate sind ausgemalt und nummeriert.} other {Die Kreise sind ausgemalt und nummeriert.}}',
    'geo.shapes.name.step.picture-count': 'Du siehst {group}.',
    'geo.shapes.name.hint.look': 'Schau jede Form genau an.',
    'geo.shapes.name.hint.turn': 'Drehe das Bild im Kopf.',
    'geo.shapes.name.hint.corners': 'Zähle die Ecken.',
    'geo.shapes.name.hint.rule':
      '{shape, select, triangle {Ein Dreieck hat 3 Ecken.} square {Ein Quadrat hat 4 gleich lange Seiten.} rectangle {Ein Rechteck hat 4 Ecken. Zwei Seiten sind länger.} circle {Ein Kreis ist rund. Er hat keine Ecken.} other {Eine Form mit 4 Ecken heisst Viereck.}}',
    'geo.shapes.name.hint.picture-find':
      '{shape, select, triangle {Suche alle Dreiecke.} square {Suche alle Quadrate.} other {Suche alle Kreise.}}',
    'geo.shapes.name.hint.picture-count': 'Zeige mit dem Finger darauf. Zähle mit.',
    'geo.shapes.name.feedback.turned': 'Die Form ist gedreht. Drehen ändert die Form nicht.',
    'geo.shapes.name.feedback.square-rectangle':
      '{chosen, select, rectangle {Diese Form hat zwei längere Seiten. Beim Quadrat sind alle Seiten gleich lang.} other {Zwei Seiten sind länger als die anderen. Darum ist es kein Quadrat.}}',
    'geo.shapes.name.lesson.look':
      'Das sind vier Formen. A ist ein Dreieck: 3 Ecken. B ist ein Quadrat: 4 gleich lange Seiten. C ist ein Rechteck: 4 Ecken, zwei Seiten sind länger. D ist ein Kreis: rund, ohne Ecken.',
    'geo.shapes.name.lesson.square':
      'Quadrat oder Rechteck? Vergleiche die Seiten. Sind alle gleich lang, ist es ein Quadrat.',
    'geo.shapes.name.lesson.turn':
      'Links steht ein Quadrat. Rechts steht dasselbe Quadrat, nur gedreht. Drehe das Bild im Kopf: Drehen ändert die Form nicht.',

    // geo.shapes.count
    'geo.shapes.count.prompt.outline':
      '{what, select, sides {Wie viele Seiten hat die Figur?} other {Wie viele Ecken hat die Figur?}}',
    'geo.shapes.count.prompt.which': 'Ich habe {n} Ecken. Welche Form bin ich?',
    'geo.shapes.count.prompt.sum': '{first} und {second}: Wie viele Ecken sind es zusammen?',
    'geo.shapes.count.step.walk':
      'Lege den Finger auf Ecke 1. Fahre rundherum. Zähle jede Ecke einmal.',
    'geo.shapes.count.step.inner':
      '{r, plural, one {# Ecke zeigt nach innen. Sie zählt auch.} other {# Ecken zeigen nach innen. Sie zählen auch.}}',
    'geo.shapes.count.step.sides':
      'Jede Seite geht von einer Ecke zur nächsten. Es gibt gleich viele Seiten wie Ecken: {n}.',
    'geo.shapes.count.step.result':
      '{what, select, sides {Die Figur hat {n} Seiten.} other {Die Figur hat {n} Ecken.}}',
    'geo.shapes.count.step.which-item': '{letter} hat {n} Ecken',
    'geo.shapes.count.step.which-list': 'Zähle bei jeder Form die Ecken: {list}.',
    'geo.shapes.count.step.which-answer': 'Die Form mit {n} Ecken ist {letter}.',
    'geo.shapes.count.step.group-one': '{group} hat {n} Ecken.',
    'geo.shapes.count.step.group': '{group} haben {eq} Ecken.',
    'geo.shapes.count.step.together': 'Zusammen: {eq}',
    'geo.shapes.count.hint.finger': 'Lege den Finger auf eine Ecke.',
    'geo.shapes.count.hint.stop': 'Fahre rundherum. Hör bei der ersten Ecke auf.',
    'geo.shapes.count.hint.inner': 'Zähle auch die Ecken, die nach innen zeigen.',
    'geo.shapes.count.hint.sides': 'Fahre mit dem Finger den Seiten entlang.',
    'geo.shapes.count.hint.same': 'Es gibt gleich viele Seiten wie Ecken.',
    'geo.shapes.count.hint.each': 'Zähle bei jeder Form die Ecken.',
    'geo.shapes.count.hint.find': 'Suche die Form mit {n} Ecken.',
    'geo.shapes.count.hint.each-sum': 'Zähle die Ecken von jeder Form.',
    'geo.shapes.count.hint.add': 'Rechne {expr}.',
    'geo.shapes.count.feedback.start-twice':
      '{what, select, sides {Du hast eine Seite zweimal gezählt. Hör dort auf, wo du begonnen hast.} other {Du hast die erste Ecke zweimal gezählt. Hör dort auf, wo du begonnen hast.}}',
    'geo.shapes.count.feedback.sum-start-twice':
      'Du hast bei jeder Form eine Ecke zu viel. Zähle jede Ecke nur einmal.',
    'geo.shapes.count.feedback.corners-and-sides':
      '{what, select, sides {Du hast Ecken und Seiten gezählt. Zähle nur die Seiten.} other {Du hast Ecken und Seiten gezählt. Zähle nur die Ecken.}}',
    'geo.shapes.count.feedback.inner':
      'Auch Ecken nach innen sind Ecken. Zähle überall, wo die Linie knickt.',
    'geo.shapes.count.feedback.which-start-twice':
      'Form {letter} hat nur {n} Ecken. Zähle jede Ecke nur einmal.',
    'geo.shapes.count.feedback.which-corners-and-sides':
      'Form {letter} hat nur {n} Ecken. Zähle nur die Ecken, nicht die Seiten.',
    'geo.shapes.count.lesson.walk':
      'Lege den Finger auf eine Ecke. Fahre der Seite entlang. Bei jeder Ecke zählst du eins. Bist du zurück, hörst du auf. Dieses Fünfeck hat 5 Ecken und 5 Seiten.',
    'geo.shapes.count.lesson.inner':
      'Auch Ecken, die nach innen zeigen, sind Ecken. Der Pfeil hat 7 Ecken.',

    // geo.shapes.properties
    'geo.shapes.properties.prompt.right': 'Wie viele rechte Winkel hat die Figur?',
    'geo.shapes.properties.prompt.parallel': 'Wie viele Paare paralleler Seiten hat die Figur?',
    'geo.shapes.properties.prompt.which':
      '{name, select, square {Welche Figur ist ein Quadrat?} rectangle {Welche Figur ist ein Rechteck?} rhombus {Welche Figur ist eine Raute?} other {Welche Figur ist ein Parallelogramm?}}',
    'geo.shapes.properties.prompt.exact': 'Wie heisst die Figur genau? Wähle den genauesten Namen.',
    'geo.shapes.properties.prompt.statement': 'Stimmt das? {statement}',
    'geo.shapes.properties.prompt.one-pair': 'Welche Figur hat genau ein Paar paralleler Seiten?',
    'geo.shapes.properties.option.true': 'stimmt',
    'geo.shapes.properties.option.false': 'stimmt nicht',
    'geo.shapes.properties.statement.square-rectangle': 'Jedes Quadrat ist ein Rechteck.',
    'geo.shapes.properties.statement.square-rhombus': 'Jedes Quadrat ist eine Raute.',
    'geo.shapes.properties.statement.square-parallelogram': 'Jedes Quadrat ist ein Parallelogramm.',
    'geo.shapes.properties.statement.rectangle-parallelogram':
      'Jedes Rechteck ist ein Parallelogramm.',
    'geo.shapes.properties.statement.rhombus-parallelogram': 'Jede Raute ist ein Parallelogramm.',
    'geo.shapes.properties.statement.rectangle-square': 'Jedes Rechteck ist ein Quadrat.',
    'geo.shapes.properties.statement.rhombus-square': 'Jede Raute ist ein Quadrat.',
    'geo.shapes.properties.statement.parallelogram-rectangle':
      'Jedes Parallelogramm ist ein Rechteck.',
    'geo.shapes.properties.statement.parallelogram-rhombus': 'Jedes Parallelogramm ist eine Raute.',
    'geo.shapes.properties.statement.trapezoid-parallelogram':
      'Jedes Trapez ist ein Parallelogramm.',
    'geo.shapes.properties.reason.square-rectangle':
      'Ein Rechteck braucht vier rechte Winkel. Jedes Quadrat hat vier rechte Winkel. Also ist es auch ein Rechteck.',
    'geo.shapes.properties.reason.square-rhombus':
      'Eine Raute braucht vier gleich lange Seiten. Jedes Quadrat hat vier gleich lange Seiten. Also ist es auch eine Raute.',
    'geo.shapes.properties.reason.square-parallelogram':
      'Beim Quadrat sind die gegenüberliegenden Seiten parallel: zwei Paare. Also ist es auch ein Parallelogramm.',
    'geo.shapes.properties.reason.rectangle-parallelogram':
      'Beim Rechteck sind die gegenüberliegenden Seiten parallel: zwei Paare. Also ist es auch ein Parallelogramm.',
    'geo.shapes.properties.reason.rhombus-parallelogram':
      'Bei jeder Raute sind die gegenüberliegenden Seiten parallel: zwei Paare. Also ist sie auch ein Parallelogramm.',
    'geo.shapes.properties.reason.rectangle-square':
      'Ein Rechteck kann zwei lange und zwei kurze Seiten haben, wie dieses. Dann ist es kein Quadrat.',
    'geo.shapes.properties.reason.rhombus-square':
      'Eine Raute kann schiefe Winkel haben, wie diese. Dann ist sie kein Quadrat.',
    'geo.shapes.properties.reason.parallelogram-rectangle':
      'Ein Parallelogramm kann schiefe Winkel haben, wie dieses. Dann ist es kein Rechteck.',
    'geo.shapes.properties.reason.parallelogram-rhombus':
      'Ein Parallelogramm kann zwei lange und zwei kurze Seiten haben, wie dieses. Dann ist es keine Raute.',
    'geo.shapes.properties.reason.trapezoid-parallelogram':
      'Ein Trapez kann nur ein Paar paralleler Seiten haben, wie dieses. Dann ist es kein Parallelogramm.',
    'geo.shapes.properties.rule.square':
      'Ein Quadrat hat vier rechte Winkel und vier gleich lange Seiten.',
    'geo.shapes.properties.rule.rectangle': 'Ein Rechteck hat vier rechte Winkel.',
    'geo.shapes.properties.rule.rhombus': 'Eine Raute hat vier gleich lange Seiten.',
    'geo.shapes.properties.rule.parallelogram':
      'Ein Parallelogramm hat zwei Paare paralleler Seiten.',
    'geo.shapes.properties.dir.horizontal': 'waagrecht',
    'geo.shapes.properties.dir.vertical': 'senkrecht',
    'geo.shapes.properties.dir.steps':
      '{right} nach rechts und {up} {way, select, up {nach oben} other {nach unten}}',
    'geo.shapes.properties.step.paper':
      'Lege die Ecke eines Blatts Papier an jede Ecke der Figur. Passt sie genau, ist dort ein rechter Winkel.',
    'geo.shapes.properties.step.right-result':
      '{n, plural, =0 {Keine Ecke passt: Die Figur hat 0 rechte Winkel.} one {Die Figur hat # rechten Winkel.} other {Die Figur hat # rechte Winkel.}}',
    'geo.shapes.properties.step.steps':
      'Zähle bei jeder Seite die Schritte auf dem Gitter: wie viele nach rechts, wie viele nach oben oder unten.',
    'geo.shapes.properties.step.no-pair': 'Keine zwei Seiten machen die gleichen Schritte.',
    'geo.shapes.properties.step.pair':
      'Die Seiten {a} und {b} machen die gleichen Schritte ({dir}): Sie sind parallel.',
    'geo.shapes.properties.step.pairs-result':
      '{n, plural, =0 {Die Figur hat 0 Paare paralleler Seiten.} one {Die Figur hat # Paar paralleler Seiten.} other {Die Figur hat # Paare paralleler Seiten.}}',
    'geo.shapes.properties.step.which-answer': 'Das passt nur bei Figur {letter}.',
    'geo.shapes.properties.step.turned':
      'Die Figur ist nur gedreht. Drehen ändert ihren Namen nicht.',
    'geo.shapes.properties.step.order':
      'Frage der Reihe nach: Vier rechte Winkel? Vier gleich lange Seiten? Wie viele Paare paralleler Seiten?',
    'geo.shapes.properties.step.facts':
      '{right, plural, =0 {Keine rechten Winkel} one {# rechter Winkel} other {# rechte Winkel}}, {equal, select, yes {alle Seiten gleich lang} other {nicht alle Seiten gleich lang}}, {pairs, plural, =0 {keine parallelen Seiten} one {# Paar paralleler Seiten} other {# Paare paralleler Seiten}}.',
    'geo.shapes.properties.step.also.square':
      'Ein Quadrat ist auch ein Rechteck und eine Raute. «Quadrat» sagt am meisten.',
    'geo.shapes.properties.step.also.rectangle':
      'Ein Rechteck ist auch ein Parallelogramm. «Rechteck» sagt mehr.',
    'geo.shapes.properties.step.also.rhombus':
      'Eine Raute ist auch ein Parallelogramm. «Raute» sagt mehr.',
    'geo.shapes.properties.step.exact-answer': 'Der genaue Name ist {name}.',
    'geo.shapes.properties.step.statement-answer':
      '{truth, select, yes {Die Aussage stimmt.} other {Die Aussage stimmt nicht.}}',
    'geo.shapes.properties.step.pairs-item':
      '{letter}: {n, plural, =0 {0 Paare} one {# Paar} other {# Paare}}',
    'geo.shapes.properties.step.pairs-list':
      'Zähle bei jeder Figur die Paare paralleler Seiten: {list}.',
    'geo.shapes.properties.step.one-pair-answer': 'Genau ein Paar hat nur Figur {letter}.',
    'geo.shapes.properties.hint.right':
      'Ein rechter Winkel ist so wie die Ecke eines Blatts Papier.',
    'geo.shapes.properties.hint.right-each':
      'Prüfe jede Ecke für sich. Auch eine schräge Ecke kann ein rechter Winkel sein.',
    'geo.shapes.properties.hint.parallel':
      'Parallele Seiten haben überall den gleichen Abstand. Sie treffen sich nie.',
    'geo.shapes.properties.hint.steps':
      'Zähle bei jeder Seite die Häuschen: wie viele nach rechts, wie viele nach oben?',
    'geo.shapes.properties.hint.count-squares':
      'Zähle die Häuschen, um Seiten zu vergleichen. Prüfe die Ecken mit einem Blatt Papier.',
    'geo.shapes.properties.hint.turn': 'Drehen ändert den Namen nicht.',
    'geo.shapes.properties.hint.names':
      'Eine Figur kann mehrere Namen haben. Prüfe die Regel des zweiten Namens.',
    'geo.shapes.properties.hint.example':
      'Suche ein Beispiel, das nicht passt. Findest du keines, stimmt die Aussage.',
    'geo.shapes.properties.hint.one-pair': 'Zähle bei jeder Figur die Paare paralleler Seiten.',
    'geo.shapes.properties.hint.slanted': 'Auch schräge Seiten können parallel sein.',
    'geo.shapes.properties.feedback.upright':
      'Auch schräge Seiten können parallel sein. Zähle bei jeder Seite die Schritte auf dem Gitter.',
    'geo.shapes.properties.feedback.upright-choice':
      'Bei Figur {letter} sind auch die schrägen Seiten parallel. Sie hat also zwei Paare.',
    'geo.shapes.properties.feedback.tilted-square':
      'Die Figur ist nur gedreht. Sie hat vier rechte Winkel und vier gleich lange Seiten: Sie ist ein Quadrat.',
    'geo.shapes.properties.feedback.nesting': 'Eine Figur kann mehrere Namen haben. {reason}',
    'geo.shapes.properties.lesson.rectangle':
      'Ein Rechteck hat vier rechte Winkel. Prüfe sie mit der Ecke eines Blatts Papier. Auf dem Häuschenpapier siehst du: Gegenüberliegende Seiten sind gleich lang.',
    'geo.shapes.properties.lesson.square':
      'Ein Quadrat hat auch vier rechte Winkel. Also ist jedes Quadrat ein Rechteck, ein besonderes: Alle vier Seiten sind gleich lang.',
    'geo.shapes.properties.lesson.parallel':
      'Parallele Seiten machen auf dem Gitter die gleichen Schritte. Beim Parallelogramm sind es zwei Paare: oben und unten, links und rechts.',

    // Summary
    'geo.plane-shapes.summary.h-name': 'Formen erkennen',
    'geo.plane-shapes.summary.shapes':
      'Dreieck: 3 Ecken. Quadrat: 4 Ecken, alle Seiten gleich lang. Rechteck: 4 Ecken wie ein Blatt Papier. Kreis: rund, keine Ecken.',
    'geo.plane-shapes.summary.turn':
      'Drehen ändert die Form nicht: Ein Quadrat auf der Ecke ist ein Quadrat, ein Dreieck auf der Spitze ein Dreieck.',
    'geo.plane-shapes.summary.h-count': 'Ecken und Seiten',
    'geo.plane-shapes.summary.count':
      'Rundherum zählen: bei einer Ecke anfangen, jede Ecke einmal zählen, beim Anfang aufhören. Eine Figur hat gleich viele Seiten wie Ecken.',
    'geo.plane-shapes.summary.inner':
      'Auch Ecken, die nach innen zeigen, zählen: Der Pfeil hat 7 Ecken.',
    'geo.plane-shapes.summary.h-quads': 'Vierecke',
    'geo.plane-shapes.summary.rectangle':
      'Rechte Winkel prüfst du mit der Ecke eines Blatts Papier. Ein Rechteck hat vier rechte Winkel, ein Quadrat dazu vier gleich lange Seiten.',
    'geo.plane-shapes.summary.parallel':
      'Parallele Seiten machen auf dem Häuschenpapier die gleichen Schritte. Ein Parallelogramm hat zwei Paare paralleler Seiten.',
    'geo.plane-shapes.summary.order':
      'Vierecke ordnen: Vier rechte Winkel? Vier gleich lange Seiten? Wie viele Paare paralleler Seiten?',
    'geo.plane-shapes.summary.nesting':
      'Eine Figur kann mehrere Namen haben: Jedes Quadrat ist auch ein Rechteck und eine Raute, jedes Rechteck und jede Raute ein Parallelogramm. Man sagt den genauesten Namen.',
    'geo.plane-shapes.summary.word.corner': 'Ecke',
    'geo.plane-shapes.summary.meaning.corner': 'Dort treffen sich zwei Seiten.',
    'geo.plane-shapes.summary.word.side': 'Seite',
    'geo.plane-shapes.summary.meaning.side': 'Eine gerade Linie von einer Ecke zur nächsten.',
    'geo.plane-shapes.summary.word.right': 'rechter Winkel',
    'geo.plane-shapes.summary.meaning.right': 'Eine Ecke wie die Ecke eines Blatts Papier.',
    'geo.plane-shapes.summary.word.parallel': 'parallel',
    'geo.plane-shapes.summary.meaning.parallel':
      'Zwei Seiten mit überall gleichem Abstand; sie treffen sich nie.',
    'geo.plane-shapes.summary.word.rhombus': 'Raute',
    'geo.plane-shapes.summary.meaning.rhombus': 'Ein Viereck mit vier gleich langen Seiten.',
    'geo.plane-shapes.summary.word.trapezoid': 'Trapez',
    'geo.plane-shapes.summary.meaning.trapezoid': 'Ein Viereck mit einem Paar paralleler Seiten.',

    // Uses
    'geo.plane-shapes.use.signs.who': 'Ein Kind auf dem Schulweg',
    'geo.plane-shapes.use.signs.said':
      'Es kennt die Signale an ihrer Form, bevor es lesen kann. Ein Dreieck warnt vor einer Gefahr. Ein rundes Signal sagt, was verboten oder vorgeschrieben ist. Das Stop-Signal hat 8 Ecken.',
    'geo.plane-shapes.use.shelf.who': 'Eine Familie, die ein Regal aufbaut',
    'geo.plane-shapes.use.shelf.said':
      'Bevor sie die Schrauben anzieht, misst sie die beiden Diagonalen des Rahmens. Sind beide gleich lang, zum Beispiel 100 cm und 100 cm, ist der Rahmen ein Rechteck und nicht schief.',
    'geo.plane-shapes.use.tiles.who': 'Eine Plattenlegerin EFZ',
    'geo.plane-shapes.use.tiles.said':
      'Sie legt Böden mit quadratischen Platten, zum Beispiel 30 cm × 30 cm, oder mit Sechsecken. Die Platten müssen ohne Lücken aneinander passen. Bei Sechsecken treffen sich immer 3 Ecken in einem Punkt.',
    'geo.plane-shapes.use.carcass.who': 'Ein Schreiner EFZ',
    'geo.plane-shapes.use.carcass.said':
      'Er prüft, ob ein Schrankkorpus vier rechte Winkel hat. Der Korpus ist 80 cm breit und 60 cm hoch. Beide Diagonalen messen 100 cm: Der Korpus ist rechtwinklig.',
  },
  'fr-CH': {
    // Words and counted shapes
    'geo.plane-shapes.word.triangle': 'triangle',
    'geo.plane-shapes.word.square': 'carré',
    'geo.plane-shapes.word.rectangle': 'rectangle',
    'geo.plane-shapes.word.circle': 'cercle',
    'geo.plane-shapes.word.quad': 'quadrilatère',
    'geo.plane-shapes.word.rhombus': 'losange',
    'geo.plane-shapes.word.parallelogram': 'parallélogramme',
    'geo.plane-shapes.word.trapezoid': 'trapèze',
    'geo.plane-shapes.word.kite': 'cerf-volant',
    'geo.plane-shapes.many.triangle': '{count, plural, one {# triangle} other {# triangles}}',
    'geo.plane-shapes.many.square': '{count, plural, one {# carré} other {# carrés}}',
    'geo.plane-shapes.many.circle': '{count, plural, one {# cercle} other {# cercles}}',
    'geo.plane-shapes.ngon.3': '{count, plural, one {# triangle} other {# triangles}}',
    'geo.plane-shapes.ngon.4': '{count, plural, one {# quadrilatère} other {# quadrilatères}}',
    'geo.plane-shapes.ngon.5': '{count, plural, one {# pentagone} other {# pentagones}}',
    'geo.plane-shapes.ngon.6': '{count, plural, one {# hexagone} other {# hexagones}}',

    // geo.shapes.name
    'geo.shapes.name.prompt.tap':
      '{shape, select, triangle {Touche le triangle.} square {Touche le carré.} rectangle {Touche le rectangle.} other {Touche le cercle.}}',
    'geo.shapes.name.prompt.name': 'Comment s’appelle cette forme ?',
    'geo.shapes.name.prompt.picture':
      '{shape, select, triangle {Combien de triangles vois-tu ?} square {Combien de carrés vois-tu ?} other {Combien de cercles vois-tu ?}}',
    'geo.shapes.name.step.turned': 'La forme est tournée. Tourner ne change pas la forme.',
    'geo.shapes.name.step.rule':
      '{shape, select, triangle {Un triangle a 3 sommets et 3 côtés droits.} square {Un carré a 4 sommets. Ses 4 côtés ont la même longueur.} rectangle {Un rectangle a 4 sommets comme une feuille de papier. Deux côtés sont plus longs que les deux autres.} circle {Un cercle est rond. Il n’a pas de sommet.} other {La forme a 4 sommets et 4 côtés droits. Ce n’est ni un carré ni un rectangle.}}',
    'geo.shapes.name.step.tap-answer':
      '{shape, select, triangle {Le triangle} square {Le carré} rectangle {Le rectangle} other {Le cercle}} est la forme {letter}.',
    'geo.shapes.name.step.name-answer': 'Cette forme s’appelle {name}.',
    'geo.shapes.name.step.picture-find':
      '{shape, select, triangle {Les triangles sont coloriés et numérotés.} square {Les carrés sont coloriés et numérotés.} other {Les cercles sont coloriés et numérotés.}}',
    'geo.shapes.name.step.picture-count': 'Tu vois {group}.',
    'geo.shapes.name.hint.look': 'Regarde bien chaque forme.',
    'geo.shapes.name.hint.turn': 'Tourne l’image dans ta tête.',
    'geo.shapes.name.hint.corners': 'Compte les sommets.',
    'geo.shapes.name.hint.rule':
      '{shape, select, triangle {Un triangle a 3 sommets.} square {Un carré a 4 côtés de même longueur.} rectangle {Un rectangle a 4 sommets. Deux côtés sont plus longs.} circle {Un cercle est rond. Il n’a pas de sommet.} other {Une forme à 4 sommets est un quadrilatère.}}',
    'geo.shapes.name.hint.picture-find':
      '{shape, select, triangle {Cherche tous les triangles.} square {Cherche tous les carrés.} other {Cherche tous les cercles.}}',
    'geo.shapes.name.hint.picture-count': 'Montre chaque forme du doigt. Compte en même temps.',
    'geo.shapes.name.feedback.turned': 'La forme est tournée. Tourner ne change pas la forme.',
    'geo.shapes.name.feedback.square-rectangle':
      '{chosen, select, rectangle {Cette forme a deux côtés plus longs. Dans un carré, tous les côtés sont égaux.} other {Deux côtés sont plus longs que les autres. Ce n’est donc pas un carré.}}',
    'geo.shapes.name.lesson.look':
      'Voici quatre formes. A est un triangle : 3 sommets. B est un carré : 4 côtés de même longueur. C est un rectangle : 4 sommets, deux côtés sont plus longs. D est un cercle : rond, sans sommet.',
    'geo.shapes.name.lesson.square':
      'Carré ou rectangle ? Compare les côtés. S’ils ont tous la même longueur, c’est un carré.',
    'geo.shapes.name.lesson.turn':
      'À gauche, il y a un carré. À droite, c’est le même carré, mais tourné. Tourne l’image dans ta tête : tourner ne change pas la forme.',

    // geo.shapes.count
    'geo.shapes.count.prompt.outline':
      '{what, select, sides {Combien de côtés a la figure ?} other {Combien de sommets a la figure ?}}',
    'geo.shapes.count.prompt.which': 'J’ai {n} sommets. Quelle forme suis-je ?',
    'geo.shapes.count.prompt.sum': '{first} et {second} : combien de sommets en tout ?',
    'geo.shapes.count.step.walk':
      'Pose le doigt sur le sommet 1. Fais le tour. Compte chaque sommet une fois.',
    'geo.shapes.count.step.inner':
      '{r, plural, one {# sommet pointe vers l’intérieur. Il compte aussi.} other {# sommets pointent vers l’intérieur. Ils comptent aussi.}}',
    'geo.shapes.count.step.sides':
      'Chaque côté va d’un sommet au suivant. Il y a autant de côtés que de sommets : {n}.',
    'geo.shapes.count.step.result':
      '{what, select, sides {La figure a {n} côtés.} other {La figure a {n} sommets.}}',
    'geo.shapes.count.step.which-item': '{letter} a {n} sommets',
    'geo.shapes.count.step.which-list': 'Compte les sommets de chaque forme : {list}.',
    'geo.shapes.count.step.which-answer': 'La forme à {n} sommets est {letter}.',
    'geo.shapes.count.step.group-one': '{group} a {n} sommets.',
    'geo.shapes.count.step.group': '{group} ont {eq} sommets.',
    'geo.shapes.count.step.together': 'En tout : {eq}',
    'geo.shapes.count.hint.finger': 'Pose le doigt sur un sommet.',
    'geo.shapes.count.hint.stop': 'Fais le tour. Arrête-toi au premier sommet.',
    'geo.shapes.count.hint.inner': 'Compte aussi les sommets qui pointent vers l’intérieur.',
    'geo.shapes.count.hint.sides': 'Suis les côtés avec le doigt.',
    'geo.shapes.count.hint.same': 'Il y a autant de côtés que de sommets.',
    'geo.shapes.count.hint.each': 'Compte les sommets de chaque forme.',
    'geo.shapes.count.hint.find': 'Cherche la forme à {n} sommets.',
    'geo.shapes.count.hint.each-sum': 'Compte les sommets de chaque forme.',
    'geo.shapes.count.hint.add': 'Calcule {expr}.',
    'geo.shapes.count.feedback.start-twice':
      '{what, select, sides {Tu as compté un côté deux fois. Arrête-toi là où tu as commencé.} other {Tu as compté le premier sommet deux fois. Arrête-toi là où tu as commencé.}}',
    'geo.shapes.count.feedback.sum-start-twice':
      'Pour chaque forme, tu as un sommet de trop. Compte chaque sommet une seule fois.',
    'geo.shapes.count.feedback.corners-and-sides':
      '{what, select, sides {Tu as compté les sommets et les côtés. Compte seulement les côtés.} other {Tu as compté les sommets et les côtés. Compte seulement les sommets.}}',
    'geo.shapes.count.feedback.inner':
      'Les sommets vers l’intérieur sont aussi des sommets. Compte partout où la ligne tourne.',
    'geo.shapes.count.feedback.which-start-twice':
      'La forme {letter} a seulement {n} sommets. Compte chaque sommet une seule fois.',
    'geo.shapes.count.feedback.which-corners-and-sides':
      'La forme {letter} a seulement {n} sommets. Compte les sommets, pas les côtés.',
    'geo.shapes.count.lesson.walk':
      'Pose le doigt sur un sommet. Suis le côté. À chaque sommet, tu comptes un. Quand tu es revenu au début, tu t’arrêtes. Ce pentagone a 5 sommets et 5 côtés.',
    'geo.shapes.count.lesson.inner':
      'Les sommets qui pointent vers l’intérieur sont aussi des sommets. La flèche a 7 sommets.',

    // geo.shapes.properties
    'geo.shapes.properties.prompt.right': 'Combien d’angles droits a la figure ?',
    'geo.shapes.properties.prompt.parallel': 'Combien de paires de côtés parallèles a la figure ?',
    'geo.shapes.properties.prompt.which':
      '{name, select, square {Quelle figure est un carré ?} rectangle {Quelle figure est un rectangle ?} rhombus {Quelle figure est un losange ?} other {Quelle figure est un parallélogramme ?}}',
    'geo.shapes.properties.prompt.exact':
      'Quel est le nom exact de la figure ? Choisis le nom le plus précis.',
    'geo.shapes.properties.prompt.statement': 'Est-ce vrai ? {statement}',
    'geo.shapes.properties.prompt.one-pair':
      'Quelle figure a exactement une paire de côtés parallèles ?',
    'geo.shapes.properties.option.true': 'vrai',
    'geo.shapes.properties.option.false': 'faux',
    'geo.shapes.properties.statement.square-rectangle': 'Tout carré est un rectangle.',
    'geo.shapes.properties.statement.square-rhombus': 'Tout carré est un losange.',
    'geo.shapes.properties.statement.square-parallelogram': 'Tout carré est un parallélogramme.',
    'geo.shapes.properties.statement.rectangle-parallelogram':
      'Tout rectangle est un parallélogramme.',
    'geo.shapes.properties.statement.rhombus-parallelogram': 'Tout losange est un parallélogramme.',
    'geo.shapes.properties.statement.rectangle-square': 'Tout rectangle est un carré.',
    'geo.shapes.properties.statement.rhombus-square': 'Tout losange est un carré.',
    'geo.shapes.properties.statement.parallelogram-rectangle':
      'Tout parallélogramme est un rectangle.',
    'geo.shapes.properties.statement.parallelogram-rhombus': 'Tout parallélogramme est un losange.',
    'geo.shapes.properties.statement.trapezoid-parallelogram':
      'Tout trapèze est un parallélogramme.',
    'geo.shapes.properties.reason.square-rectangle':
      'Un rectangle doit avoir quatre angles droits. Tout carré a quatre angles droits. C’est donc aussi un rectangle.',
    'geo.shapes.properties.reason.square-rhombus':
      'Un losange doit avoir quatre côtés de même longueur. Tout carré a quatre côtés de même longueur. C’est donc aussi un losange.',
    'geo.shapes.properties.reason.square-parallelogram':
      'Dans un carré, les côtés opposés sont parallèles : deux paires. C’est donc aussi un parallélogramme.',
    'geo.shapes.properties.reason.rectangle-parallelogram':
      'Dans un rectangle, les côtés opposés sont parallèles : deux paires. C’est donc aussi un parallélogramme.',
    'geo.shapes.properties.reason.rhombus-parallelogram':
      'Dans tout losange, les côtés opposés sont parallèles : deux paires. C’est donc aussi un parallélogramme.',
    'geo.shapes.properties.reason.rectangle-square':
      'Un rectangle peut avoir deux côtés longs et deux côtés courts, comme celui-ci. Alors ce n’est pas un carré.',
    'geo.shapes.properties.reason.rhombus-square':
      'Un losange peut avoir des angles obliques, comme celui-ci. Alors ce n’est pas un carré.',
    'geo.shapes.properties.reason.parallelogram-rectangle':
      'Un parallélogramme peut avoir des angles obliques, comme celui-ci. Alors ce n’est pas un rectangle.',
    'geo.shapes.properties.reason.parallelogram-rhombus':
      'Un parallélogramme peut avoir deux côtés longs et deux côtés courts, comme celui-ci. Alors ce n’est pas un losange.',
    'geo.shapes.properties.reason.trapezoid-parallelogram':
      'Un trapèze peut n’avoir qu’une paire de côtés parallèles, comme celui-ci. Alors ce n’est pas un parallélogramme.',
    'geo.shapes.properties.rule.square':
      'Un carré a quatre angles droits et quatre côtés de même longueur.',
    'geo.shapes.properties.rule.rectangle': 'Un rectangle a quatre angles droits.',
    'geo.shapes.properties.rule.rhombus': 'Un losange a quatre côtés de même longueur.',
    'geo.shapes.properties.rule.parallelogram':
      'Un parallélogramme a deux paires de côtés parallèles.',
    'geo.shapes.properties.dir.horizontal': 'horizontal',
    'geo.shapes.properties.dir.vertical': 'vertical',
    'geo.shapes.properties.dir.steps':
      '{right} vers la droite et {up} {way, select, up {vers le haut} other {vers le bas}}',
    'geo.shapes.properties.step.paper':
      'Pose le coin d’une feuille de papier sur chaque sommet de la figure. S’il s’ajuste exactement, il y a là un angle droit.',
    'geo.shapes.properties.step.right-result':
      '{n, plural, =0 {Aucun sommet ne convient : la figure a 0 angle droit.} one {La figure a # angle droit.} other {La figure a # angles droits.}}',
    'geo.shapes.properties.step.steps':
      'Pour chaque côté, compte les pas sur le quadrillage : combien vers la droite, combien vers le haut ou le bas.',
    'geo.shapes.properties.step.no-pair': 'Aucun côté ne fait les mêmes pas qu’un autre.',
    'geo.shapes.properties.step.pair':
      'Les côtés {a} et {b} font les mêmes pas ({dir}) : ils sont parallèles.',
    'geo.shapes.properties.step.pairs-result':
      '{n, plural, =0 {La figure a 0 paire de côtés parallèles.} one {La figure a # paire de côtés parallèles.} other {La figure a # paires de côtés parallèles.}}',
    'geo.shapes.properties.step.which-answer': 'Cela ne convient qu’à la figure {letter}.',
    'geo.shapes.properties.step.turned':
      'La figure est seulement tournée. Tourner ne change pas son nom.',
    'geo.shapes.properties.step.order':
      'Pose les questions dans l’ordre : quatre angles droits ? Quatre côtés de même longueur ? Combien de paires de côtés parallèles ?',
    'geo.shapes.properties.step.facts':
      '{right, plural, =0 {Aucun angle droit} one {# angle droit} other {# angles droits}}, {equal, select, yes {tous les côtés de même longueur} other {pas tous les côtés de même longueur}}, {pairs, plural, =0 {aucun côté parallèle} one {# paire de côtés parallèles} other {# paires de côtés parallèles}}.',
    'geo.shapes.properties.step.also.square':
      'Un carré est aussi un rectangle et un losange. « Carré » en dit le plus.',
    'geo.shapes.properties.step.also.rectangle':
      'Un rectangle est aussi un parallélogramme. « Rectangle » en dit plus.',
    'geo.shapes.properties.step.also.rhombus':
      'Un losange est aussi un parallélogramme. « Losange » en dit plus.',
    'geo.shapes.properties.step.exact-answer': 'Le nom exact est {name}.',
    'geo.shapes.properties.step.statement-answer':
      '{truth, select, yes {L’affirmation est vraie.} other {L’affirmation est fausse.}}',
    'geo.shapes.properties.step.pairs-item':
      '{letter} : {n, plural, =0 {0 paire} one {# paire} other {# paires}}',
    'geo.shapes.properties.step.pairs-list':
      'Compte les paires de côtés parallèles de chaque figure : {list}.',
    'geo.shapes.properties.step.one-pair-answer':
      'Seule la figure {letter} a exactement une paire.',
    'geo.shapes.properties.hint.right': 'Un angle droit est comme le coin d’une feuille de papier.',
    'geo.shapes.properties.hint.right-each':
      'Vérifie chaque sommet séparément. Un sommet penché peut aussi être un angle droit.',
    'geo.shapes.properties.hint.parallel':
      'Des côtés parallèles sont partout à la même distance. Ils ne se rencontrent jamais.',
    'geo.shapes.properties.hint.steps':
      'Pour chaque côté, compte les carreaux : combien vers la droite, combien vers le haut ?',
    'geo.shapes.properties.hint.count-squares':
      'Compte les carreaux pour comparer les côtés. Vérifie les sommets avec une feuille de papier.',
    'geo.shapes.properties.hint.turn': 'Tourner ne change pas le nom.',
    'geo.shapes.properties.hint.names':
      'Une figure peut avoir plusieurs noms. Vérifie la règle du deuxième nom.',
    'geo.shapes.properties.hint.example':
      'Cherche un exemple qui ne convient pas. Si tu n’en trouves pas, l’affirmation est vraie.',
    'geo.shapes.properties.hint.one-pair':
      'Compte les paires de côtés parallèles de chaque figure.',
    'geo.shapes.properties.hint.slanted': 'Des côtés obliques peuvent aussi être parallèles.',
    'geo.shapes.properties.feedback.upright':
      'Des côtés obliques peuvent aussi être parallèles. Pour chaque côté, compte les pas sur le quadrillage.',
    'geo.shapes.properties.feedback.upright-choice':
      'Dans la figure {letter}, les côtés obliques sont aussi parallèles. Elle a donc deux paires.',
    'geo.shapes.properties.feedback.tilted-square':
      'La figure est seulement tournée. Elle a quatre angles droits et quatre côtés de même longueur : c’est un carré.',
    'geo.shapes.properties.feedback.nesting': 'Une figure peut avoir plusieurs noms. {reason}',
    'geo.shapes.properties.lesson.rectangle':
      'Un rectangle a quatre angles droits. Vérifie-les avec le coin d’une feuille de papier. Sur le papier quadrillé, tu vois : les côtés opposés ont la même longueur.',
    'geo.shapes.properties.lesson.square':
      'Un carré a aussi quatre angles droits. Tout carré est donc un rectangle, un rectangle spécial : ses quatre côtés ont la même longueur.',
    'geo.shapes.properties.lesson.parallel':
      'Des côtés parallèles font les mêmes pas sur le quadrillage. Le parallélogramme en a deux paires : en haut et en bas, à gauche et à droite.',

    // Summary
    'geo.plane-shapes.summary.h-name': 'Reconnaître les formes',
    'geo.plane-shapes.summary.shapes':
      'Triangle : 3 sommets. Carré : 4 sommets, tous les côtés de même longueur. Rectangle : 4 sommets comme une feuille de papier. Cercle : rond, sans sommet.',
    'geo.plane-shapes.summary.turn':
      'Tourner ne change pas la forme : un carré posé sur un sommet reste un carré, un triangle posé sur la pointe reste un triangle.',
    'geo.plane-shapes.summary.h-count': 'Sommets et côtés',
    'geo.plane-shapes.summary.count':
      'Faire le tour : commencer à un sommet, compter chaque sommet une fois, s’arrêter au départ. Une figure a autant de côtés que de sommets.',
    'geo.plane-shapes.summary.inner':
      'Les sommets qui pointent vers l’intérieur comptent aussi : la flèche a 7 sommets.',
    'geo.plane-shapes.summary.h-quads': 'Quadrilatères',
    'geo.plane-shapes.summary.rectangle':
      'Tu vérifies les angles droits avec le coin d’une feuille de papier. Un rectangle a quatre angles droits, un carré a en plus quatre côtés de même longueur.',
    'geo.plane-shapes.summary.parallel':
      'Des côtés parallèles font les mêmes pas sur le papier quadrillé. Un parallélogramme a deux paires de côtés parallèles.',
    'geo.plane-shapes.summary.order':
      'Classer les quadrilatères : quatre angles droits ? Quatre côtés de même longueur ? Combien de paires de côtés parallèles ?',
    'geo.plane-shapes.summary.nesting':
      'Une figure peut avoir plusieurs noms : tout carré est aussi un rectangle et un losange, tout rectangle et tout losange est un parallélogramme. On dit le nom le plus précis.',
    'geo.plane-shapes.summary.word.corner': 'sommet',
    'geo.plane-shapes.summary.meaning.corner': 'L’endroit où deux côtés se rencontrent.',
    'geo.plane-shapes.summary.word.side': 'côté',
    'geo.plane-shapes.summary.meaning.side': 'Une ligne droite d’un sommet au suivant.',
    'geo.plane-shapes.summary.word.right': 'angle droit',
    'geo.plane-shapes.summary.meaning.right': 'Un sommet comme le coin d’une feuille de papier.',
    'geo.plane-shapes.summary.word.parallel': 'parallèle',
    'geo.plane-shapes.summary.meaning.parallel':
      'Deux côtés partout à la même distance ; ils ne se rencontrent jamais.',
    'geo.plane-shapes.summary.word.rhombus': 'losange',
    'geo.plane-shapes.summary.meaning.rhombus': 'Un quadrilatère à quatre côtés de même longueur.',
    'geo.plane-shapes.summary.word.trapezoid': 'trapèze',
    'geo.plane-shapes.summary.meaning.trapezoid':
      'Un quadrilatère avec une paire de côtés parallèles.',

    // Uses
    'geo.plane-shapes.use.signs.who': 'Un enfant sur le chemin de l’école',
    'geo.plane-shapes.use.signs.said':
      'Il reconnaît les signaux à leur forme avant de savoir lire. Un triangle avertit d’un danger. Un signal rond dit ce qui est interdit ou obligatoire. Le signal stop a 8 sommets.',
    'geo.plane-shapes.use.shelf.who': 'Une famille qui monte une étagère',
    'geo.plane-shapes.use.shelf.said':
      'Avant de serrer les vis, elle mesure les deux diagonales du cadre. Si elles ont la même longueur, par exemple 100 cm et 100 cm, le cadre est un rectangle et il n’est pas de travers.',
    'geo.plane-shapes.use.tiles.who': 'Une carreleuse CFC',
    'geo.plane-shapes.use.tiles.said':
      'Elle pose des sols avec des carreaux carrés, par exemple 30 cm × 30 cm, ou avec des hexagones. Les carreaux doivent s’ajuster sans trous. Avec des hexagones, 3 sommets se rencontrent toujours en un point.',
    'geo.plane-shapes.use.carcass.who': 'Un menuisier CFC',
    'geo.plane-shapes.use.carcass.said':
      'Il vérifie qu’un corps d’armoire a quatre angles droits. Le corps mesure 80 cm de large et 60 cm de haut. Les deux diagonales mesurent 100 cm : le corps d’armoire est rectangle.',
  },
  'it-CH': {
    // Words and counted shapes
    'geo.plane-shapes.word.triangle': 'triangolo',
    'geo.plane-shapes.word.square': 'quadrato',
    'geo.plane-shapes.word.rectangle': 'rettangolo',
    'geo.plane-shapes.word.circle': 'cerchio',
    'geo.plane-shapes.word.quad': 'quadrilatero',
    'geo.plane-shapes.word.rhombus': 'rombo',
    'geo.plane-shapes.word.parallelogram': 'parallelogramma',
    'geo.plane-shapes.word.trapezoid': 'trapezio',
    'geo.plane-shapes.word.kite': 'deltoide',
    'geo.plane-shapes.many.triangle': '{count, plural, one {# triangolo} other {# triangoli}}',
    'geo.plane-shapes.many.square': '{count, plural, one {# quadrato} other {# quadrati}}',
    'geo.plane-shapes.many.circle': '{count, plural, one {# cerchio} other {# cerchi}}',
    'geo.plane-shapes.ngon.3': '{count, plural, one {# triangolo} other {# triangoli}}',
    'geo.plane-shapes.ngon.4': '{count, plural, one {# quadrilatero} other {# quadrilateri}}',
    'geo.plane-shapes.ngon.5': '{count, plural, one {# pentagono} other {# pentagoni}}',
    'geo.plane-shapes.ngon.6': '{count, plural, one {# esagono} other {# esagoni}}',

    // geo.shapes.name
    'geo.shapes.name.prompt.tap':
      '{shape, select, triangle {Tocca il triangolo.} square {Tocca il quadrato.} rectangle {Tocca il rettangolo.} other {Tocca il cerchio.}}',
    'geo.shapes.name.prompt.name': 'Come si chiama la forma?',
    'geo.shapes.name.prompt.picture':
      '{shape, select, triangle {Quanti triangoli vedi?} square {Quanti quadrati vedi?} other {Quanti cerchi vedi?}}',
    'geo.shapes.name.step.turned': 'La forma è girata. Girare non cambia la forma.',
    'geo.shapes.name.step.rule':
      '{shape, select, triangle {Un triangolo ha 3 vertici e 3 lati dritti.} square {Un quadrato ha 4 vertici. I suoi 4 lati sono lunghi uguali.} rectangle {Un rettangolo ha 4 vertici come un foglio di carta. Due lati sono più lunghi degli altri due.} circle {Un cerchio è rotondo. Non ha vertici.} other {La forma ha 4 vertici e 4 lati dritti. Non è un quadrato e non è un rettangolo.}}',
    'geo.shapes.name.step.tap-answer':
      '{shape, select, triangle {Il triangolo} square {Il quadrato} rectangle {Il rettangolo} other {Il cerchio}} è la forma {letter}.',
    'geo.shapes.name.step.name-answer': 'La forma si chiama {name}.',
    'geo.shapes.name.step.picture-find':
      '{shape, select, triangle {I triangoli sono colorati e numerati.} square {I quadrati sono colorati e numerati.} other {I cerchi sono colorati e numerati.}}',
    'geo.shapes.name.step.picture-count': 'Vedi {group}.',
    'geo.shapes.name.hint.look': 'Guarda bene ogni forma.',
    'geo.shapes.name.hint.turn': 'Gira il disegno nella tua testa.',
    'geo.shapes.name.hint.corners': 'Conta i vertici.',
    'geo.shapes.name.hint.rule':
      '{shape, select, triangle {Un triangolo ha 3 vertici.} square {Un quadrato ha 4 lati lunghi uguali.} rectangle {Un rettangolo ha 4 vertici. Due lati sono più lunghi.} circle {Un cerchio è rotondo. Non ha vertici.} other {Una forma con 4 vertici si chiama quadrilatero.}}',
    'geo.shapes.name.hint.picture-find':
      '{shape, select, triangle {Cerca tutti i triangoli.} square {Cerca tutti i quadrati.} other {Cerca tutti i cerchi.}}',
    'geo.shapes.name.hint.picture-count': 'Indica ogni forma con il dito. Conta insieme.',
    'geo.shapes.name.feedback.turned': 'La forma è girata. Girare non cambia la forma.',
    'geo.shapes.name.feedback.square-rectangle':
      '{chosen, select, rectangle {Questa forma ha due lati più lunghi. Nel quadrato tutti i lati sono lunghi uguali.} other {Due lati sono più lunghi degli altri. Quindi non è un quadrato.}}',
    'geo.shapes.name.lesson.look':
      'Ecco quattro forme. A è un triangolo: 3 vertici. B è un quadrato: 4 lati lunghi uguali. C è un rettangolo: 4 vertici, due lati sono più lunghi. D è un cerchio: rotondo, senza vertici.',
    'geo.shapes.name.lesson.square':
      'Quadrato o rettangolo? Confronta i lati. Se sono tutti lunghi uguali, è un quadrato.',
    'geo.shapes.name.lesson.turn':
      'A sinistra c’è un quadrato. A destra c’è lo stesso quadrato, solo girato. Gira il disegno nella tua testa: girare non cambia la forma.',

    // geo.shapes.count
    'geo.shapes.count.prompt.outline':
      '{what, select, sides {Quanti lati ha la figura?} other {Quanti vertici ha la figura?}}',
    'geo.shapes.count.prompt.which': 'Ho {n} vertici. Quale forma sono?',
    'geo.shapes.count.prompt.sum': '{first} e {second}: quanti vertici sono in tutto?',
    'geo.shapes.count.step.walk':
      'Metti il dito sul vertice 1. Fai il giro. Conta ogni vertice una volta.',
    'geo.shapes.count.step.inner':
      '{r, plural, one {# vertice punta verso l’interno. Conta anche lui.} other {# vertici puntano verso l’interno. Contano anche loro.}}',
    'geo.shapes.count.step.sides':
      'Ogni lato va da un vertice al successivo. Ci sono tanti lati quanti vertici: {n}.',
    'geo.shapes.count.step.result':
      '{what, select, sides {La figura ha {n} lati.} other {La figura ha {n} vertici.}}',
    'geo.shapes.count.step.which-item': '{letter} ha {n} vertici',
    'geo.shapes.count.step.which-list': 'Conta i vertici di ogni forma: {list}.',
    'geo.shapes.count.step.which-answer': 'La forma con {n} vertici è {letter}.',
    'geo.shapes.count.step.group-one': '{group} ha {n} vertici.',
    'geo.shapes.count.step.group': '{group} hanno {eq} vertici.',
    'geo.shapes.count.step.together': 'In tutto: {eq}',
    'geo.shapes.count.hint.finger': 'Metti il dito su un vertice.',
    'geo.shapes.count.hint.stop': 'Fai il giro. Fermati al primo vertice.',
    'geo.shapes.count.hint.inner': 'Conta anche i vertici che puntano verso l’interno.',
    'geo.shapes.count.hint.sides': 'Segui i lati con il dito.',
    'geo.shapes.count.hint.same': 'Ci sono tanti lati quanti vertici.',
    'geo.shapes.count.hint.each': 'Conta i vertici di ogni forma.',
    'geo.shapes.count.hint.find': 'Cerca la forma con {n} vertici.',
    'geo.shapes.count.hint.each-sum': 'Conta i vertici di ogni forma.',
    'geo.shapes.count.hint.add': 'Calcola {expr}.',
    'geo.shapes.count.feedback.start-twice':
      '{what, select, sides {Hai contato un lato due volte. Fermati dove hai cominciato.} other {Hai contato il primo vertice due volte. Fermati dove hai cominciato.}}',
    'geo.shapes.count.feedback.sum-start-twice':
      'In ogni forma hai un vertice in più. Conta ogni vertice una volta sola.',
    'geo.shapes.count.feedback.corners-and-sides':
      '{what, select, sides {Hai contato vertici e lati. Conta solo i lati.} other {Hai contato vertici e lati. Conta solo i vertici.}}',
    'geo.shapes.count.feedback.inner':
      'Anche i vertici verso l’interno sono vertici. Conta dove la linea fa una piega.',
    'geo.shapes.count.feedback.which-start-twice':
      'La forma {letter} ha solo {n} vertici. Conta ogni vertice una volta sola.',
    'geo.shapes.count.feedback.which-corners-and-sides':
      'La forma {letter} ha solo {n} vertici. Conta solo i vertici, non i lati.',
    'geo.shapes.count.lesson.walk':
      'Metti il dito su un vertice. Segui il lato. A ogni vertice conti uno. Quando sei tornato all’inizio, ti fermi. Questo pentagono ha 5 vertici e 5 lati.',
    'geo.shapes.count.lesson.inner':
      'Anche i vertici che puntano verso l’interno sono vertici. La freccia ha 7 vertici.',

    // geo.shapes.properties
    'geo.shapes.properties.prompt.right': 'Quanti angoli retti ha la figura?',
    'geo.shapes.properties.prompt.parallel': 'Quante coppie di lati paralleli ha la figura?',
    'geo.shapes.properties.prompt.which':
      '{name, select, square {Quale figura è un quadrato?} rectangle {Quale figura è un rettangolo?} rhombus {Quale figura è un rombo?} other {Quale figura è un parallelogramma?}}',
    'geo.shapes.properties.prompt.exact':
      'Qual è il nome esatto della figura? Scegli il nome più preciso.',
    'geo.shapes.properties.prompt.statement': 'È vero? {statement}',
    'geo.shapes.properties.prompt.one-pair':
      'Quale figura ha esattamente una coppia di lati paralleli?',
    'geo.shapes.properties.option.true': 'vero',
    'geo.shapes.properties.option.false': 'falso',
    'geo.shapes.properties.statement.square-rectangle': 'Ogni quadrato è un rettangolo.',
    'geo.shapes.properties.statement.square-rhombus': 'Ogni quadrato è un rombo.',
    'geo.shapes.properties.statement.square-parallelogram': 'Ogni quadrato è un parallelogramma.',
    'geo.shapes.properties.statement.rectangle-parallelogram':
      'Ogni rettangolo è un parallelogramma.',
    'geo.shapes.properties.statement.rhombus-parallelogram': 'Ogni rombo è un parallelogramma.',
    'geo.shapes.properties.statement.rectangle-square': 'Ogni rettangolo è un quadrato.',
    'geo.shapes.properties.statement.rhombus-square': 'Ogni rombo è un quadrato.',
    'geo.shapes.properties.statement.parallelogram-rectangle':
      'Ogni parallelogramma è un rettangolo.',
    'geo.shapes.properties.statement.parallelogram-rhombus': 'Ogni parallelogramma è un rombo.',
    'geo.shapes.properties.statement.trapezoid-parallelogram':
      'Ogni trapezio è un parallelogramma.',
    'geo.shapes.properties.reason.square-rectangle':
      'Un rettangolo deve avere quattro angoli retti. Ogni quadrato ha quattro angoli retti. Quindi è anche un rettangolo.',
    'geo.shapes.properties.reason.square-rhombus':
      'Un rombo deve avere quattro lati lunghi uguali. Ogni quadrato ha quattro lati lunghi uguali. Quindi è anche un rombo.',
    'geo.shapes.properties.reason.square-parallelogram':
      'Nel quadrato i lati opposti sono paralleli: due coppie. Quindi è anche un parallelogramma.',
    'geo.shapes.properties.reason.rectangle-parallelogram':
      'Nel rettangolo i lati opposti sono paralleli: due coppie. Quindi è anche un parallelogramma.',
    'geo.shapes.properties.reason.rhombus-parallelogram':
      'In ogni rombo i lati opposti sono paralleli: due coppie. Quindi è anche un parallelogramma.',
    'geo.shapes.properties.reason.rectangle-square':
      'Un rettangolo può avere due lati lunghi e due corti, come questo. Allora non è un quadrato.',
    'geo.shapes.properties.reason.rhombus-square':
      'Un rombo può avere angoli obliqui, come questo. Allora non è un quadrato.',
    'geo.shapes.properties.reason.parallelogram-rectangle':
      'Un parallelogramma può avere angoli obliqui, come questo. Allora non è un rettangolo.',
    'geo.shapes.properties.reason.parallelogram-rhombus':
      'Un parallelogramma può avere due lati lunghi e due corti, come questo. Allora non è un rombo.',
    'geo.shapes.properties.reason.trapezoid-parallelogram':
      'Un trapezio può avere una sola coppia di lati paralleli, come questo. Allora non è un parallelogramma.',
    'geo.shapes.properties.rule.square':
      'Un quadrato ha quattro angoli retti e quattro lati lunghi uguali.',
    'geo.shapes.properties.rule.rectangle': 'Un rettangolo ha quattro angoli retti.',
    'geo.shapes.properties.rule.rhombus': 'Un rombo ha quattro lati lunghi uguali.',
    'geo.shapes.properties.rule.parallelogram':
      'Un parallelogramma ha due coppie di lati paralleli.',
    'geo.shapes.properties.dir.horizontal': 'orizzontale',
    'geo.shapes.properties.dir.vertical': 'verticale',
    'geo.shapes.properties.dir.steps':
      '{right} a destra e {up} {way, select, up {in alto} other {in basso}}',
    'geo.shapes.properties.step.paper':
      'Appoggia l’angolo di un foglio di carta su ogni vertice della figura. Se combacia esattamente, lì c’è un angolo retto.',
    'geo.shapes.properties.step.right-result':
      '{n, plural, =0 {Nessun vertice combacia: la figura ha 0 angoli retti.} one {La figura ha # angolo retto.} other {La figura ha # angoli retti.}}',
    'geo.shapes.properties.step.steps':
      'Per ogni lato conta i passi sulla quadrettatura: quanti a destra, quanti in alto o in basso.',
    'geo.shapes.properties.step.no-pair': 'Nessuna coppia di lati fa gli stessi passi.',
    'geo.shapes.properties.step.pair':
      'I lati {a} e {b} fanno gli stessi passi ({dir}): sono paralleli.',
    'geo.shapes.properties.step.pairs-result':
      '{n, plural, =0 {La figura ha 0 coppie di lati paralleli.} one {La figura ha # coppia di lati paralleli.} other {La figura ha # coppie di lati paralleli.}}',
    'geo.shapes.properties.step.which-answer': 'Questo vale solo per la figura {letter}.',
    'geo.shapes.properties.step.turned': 'La figura è solo girata. Girare non cambia il suo nome.',
    'geo.shapes.properties.step.order':
      'Chiediti in ordine: quattro angoli retti? Quattro lati lunghi uguali? Quante coppie di lati paralleli?',
    'geo.shapes.properties.step.facts':
      '{right, plural, =0 {Nessun angolo retto} one {# angolo retto} other {# angoli retti}}, {equal, select, yes {tutti i lati lunghi uguali} other {non tutti i lati lunghi uguali}}, {pairs, plural, =0 {nessun lato parallelo} one {# coppia di lati paralleli} other {# coppie di lati paralleli}}.',
    'geo.shapes.properties.step.also.square':
      'Un quadrato è anche un rettangolo e un rombo. «Quadrato» dice di più.',
    'geo.shapes.properties.step.also.rectangle':
      'Un rettangolo è anche un parallelogramma. «Rettangolo» dice di più.',
    'geo.shapes.properties.step.also.rhombus':
      'Un rombo è anche un parallelogramma. «Rombo» dice di più.',
    'geo.shapes.properties.step.exact-answer': 'Il nome esatto è {name}.',
    'geo.shapes.properties.step.statement-answer':
      '{truth, select, yes {L’affermazione è vera.} other {L’affermazione è falsa.}}',
    'geo.shapes.properties.step.pairs-item':
      '{letter}: {n, plural, =0 {0 coppie} one {# coppia} other {# coppie}}',
    'geo.shapes.properties.step.pairs-list':
      'Conta le coppie di lati paralleli di ogni figura: {list}.',
    'geo.shapes.properties.step.one-pair-answer':
      'Solo la figura {letter} ha esattamente una coppia.',
    'geo.shapes.properties.hint.right': 'Un angolo retto è come l’angolo di un foglio di carta.',
    'geo.shapes.properties.hint.right-each':
      'Controlla ogni vertice da solo. Anche un vertice inclinato può essere un angolo retto.',
    'geo.shapes.properties.hint.parallel':
      'I lati paralleli hanno ovunque la stessa distanza. Non si incontrano mai.',
    'geo.shapes.properties.hint.steps':
      'Per ogni lato conta i quadretti: quanti a destra, quanti in alto?',
    'geo.shapes.properties.hint.count-squares':
      'Conta i quadretti per confrontare i lati. Controlla i vertici con un foglio di carta.',
    'geo.shapes.properties.hint.turn': 'Girare non cambia il nome.',
    'geo.shapes.properties.hint.names':
      'Una figura può avere più nomi. Controlla la regola del secondo nome.',
    'geo.shapes.properties.hint.example':
      'Cerca un esempio che non va bene. Se non lo trovi, l’affermazione è vera.',
    'geo.shapes.properties.hint.one-pair': 'Conta le coppie di lati paralleli di ogni figura.',
    'geo.shapes.properties.hint.slanted': 'Anche i lati obliqui possono essere paralleli.',
    'geo.shapes.properties.feedback.upright':
      'Anche i lati obliqui possono essere paralleli. Per ogni lato conta i passi sulla quadrettatura.',
    'geo.shapes.properties.feedback.upright-choice':
      'Nella figura {letter} anche i lati obliqui sono paralleli. Ha quindi due coppie.',
    'geo.shapes.properties.feedback.tilted-square':
      'La figura è solo girata. Ha quattro angoli retti e quattro lati lunghi uguali: è un quadrato.',
    'geo.shapes.properties.feedback.nesting': 'Una figura può avere più nomi. {reason}',
    'geo.shapes.properties.lesson.rectangle':
      'Un rettangolo ha quattro angoli retti. Controllali con l’angolo di un foglio di carta. Sulla carta a quadretti vedi: i lati opposti sono lunghi uguali.',
    'geo.shapes.properties.lesson.square':
      'Anche un quadrato ha quattro angoli retti. Quindi ogni quadrato è un rettangolo, un rettangolo speciale: tutti e quattro i lati sono lunghi uguali.',
    'geo.shapes.properties.lesson.parallel':
      'I lati paralleli fanno gli stessi passi sulla quadrettatura. Il parallelogramma ne ha due coppie: sopra e sotto, a sinistra e a destra.',

    // Summary
    'geo.plane-shapes.summary.h-name': 'Riconoscere le forme',
    'geo.plane-shapes.summary.shapes':
      'Triangolo: 3 vertici. Quadrato: 4 vertici, tutti i lati lunghi uguali. Rettangolo: 4 vertici come un foglio di carta. Cerchio: rotondo, senza vertici.',
    'geo.plane-shapes.summary.turn':
      'Girare non cambia la forma: un quadrato appoggiato su un vertice è un quadrato, un triangolo appoggiato sulla punta è un triangolo.',
    'geo.plane-shapes.summary.h-count': 'Vertici e lati',
    'geo.plane-shapes.summary.count':
      'Fare il giro: cominciare da un vertice, contare ogni vertice una volta, fermarsi all’inizio. Una figura ha tanti lati quanti vertici.',
    'geo.plane-shapes.summary.inner':
      'Anche i vertici che puntano verso l’interno contano: la freccia ha 7 vertici.',
    'geo.plane-shapes.summary.h-quads': 'Quadrilateri',
    'geo.plane-shapes.summary.rectangle':
      'Gli angoli retti li controlli con l’angolo di un foglio di carta. Un rettangolo ha quattro angoli retti, un quadrato ha in più quattro lati lunghi uguali.',
    'geo.plane-shapes.summary.parallel':
      'I lati paralleli fanno gli stessi passi sulla carta a quadretti. Un parallelogramma ha due coppie di lati paralleli.',
    'geo.plane-shapes.summary.order':
      'Ordinare i quadrilateri: quattro angoli retti? Quattro lati lunghi uguali? Quante coppie di lati paralleli?',
    'geo.plane-shapes.summary.nesting':
      'Una figura può avere più nomi: ogni quadrato è anche un rettangolo e un rombo, ogni rettangolo e ogni rombo è un parallelogramma. Si dice il nome più preciso.',
    'geo.plane-shapes.summary.word.corner': 'vertice',
    'geo.plane-shapes.summary.meaning.corner': 'Il punto dove si incontrano due lati.',
    'geo.plane-shapes.summary.word.side': 'lato',
    'geo.plane-shapes.summary.meaning.side': 'Una linea dritta da un vertice al successivo.',
    'geo.plane-shapes.summary.word.right': 'angolo retto',
    'geo.plane-shapes.summary.meaning.right': 'Un vertice come l’angolo di un foglio di carta.',
    'geo.plane-shapes.summary.word.parallel': 'parallelo',
    'geo.plane-shapes.summary.meaning.parallel':
      'Due lati che hanno ovunque la stessa distanza; non si incontrano mai.',
    'geo.plane-shapes.summary.word.rhombus': 'rombo',
    'geo.plane-shapes.summary.meaning.rhombus': 'Un quadrilatero con quattro lati lunghi uguali.',
    'geo.plane-shapes.summary.word.trapezoid': 'trapezio',
    'geo.plane-shapes.summary.meaning.trapezoid':
      'Un quadrilatero con una coppia di lati paralleli.',

    // Uses
    'geo.plane-shapes.use.signs.who': 'Un bambino sulla strada per la scuola',
    'geo.plane-shapes.use.signs.said':
      'Riconosce i segnali dalla forma prima di saper leggere. Un triangolo avverte di un pericolo. Un segnale rotondo dice che cosa è vietato o obbligatorio. Il segnale di stop ha 8 vertici.',
    'geo.plane-shapes.use.shelf.who': 'Una famiglia che monta uno scaffale',
    'geo.plane-shapes.use.shelf.said':
      'Prima di stringere le viti, misura le due diagonali del telaio. Se sono lunghe uguali, per esempio 100 cm e 100 cm, il telaio è un rettangolo e non è storto.',
    'geo.plane-shapes.use.tiles.who': 'Una piastrellista AFC',
    'geo.plane-shapes.use.tiles.said':
      'Posa pavimenti con piastrelle quadrate, per esempio 30 cm × 30 cm, o con esagoni. Le piastrelle devono combaciare senza buchi. Con gli esagoni, in un punto si incontrano sempre 3 vertici.',
    'geo.plane-shapes.use.carcass.who': 'Un falegname AFC',
    'geo.plane-shapes.use.carcass.said':
      'Controlla che il corpo di un armadio abbia quattro angoli retti. Il corpo è largo 80 cm e alto 60 cm. Le due diagonali misurano 100 cm: il corpo è rettangolare.',
  },
  en: {
    // Words and counted shapes
    'geo.plane-shapes.word.triangle': 'triangle',
    'geo.plane-shapes.word.square': 'square',
    'geo.plane-shapes.word.rectangle': 'rectangle',
    'geo.plane-shapes.word.circle': 'circle',
    'geo.plane-shapes.word.quad': 'quadrilateral',
    'geo.plane-shapes.word.rhombus': 'rhombus',
    'geo.plane-shapes.word.parallelogram': 'parallelogram',
    'geo.plane-shapes.word.trapezoid': 'trapezoid',
    'geo.plane-shapes.word.kite': 'kite',
    'geo.plane-shapes.many.triangle': '{count, plural, one {# triangle} other {# triangles}}',
    'geo.plane-shapes.many.square': '{count, plural, one {# square} other {# squares}}',
    'geo.plane-shapes.many.circle': '{count, plural, one {# circle} other {# circles}}',
    'geo.plane-shapes.ngon.3': '{count, plural, one {# triangle} other {# triangles}}',
    'geo.plane-shapes.ngon.4': '{count, plural, one {# quadrilateral} other {# quadrilaterals}}',
    'geo.plane-shapes.ngon.5': '{count, plural, one {# pentagon} other {# pentagons}}',
    'geo.plane-shapes.ngon.6': '{count, plural, one {# hexagon} other {# hexagons}}',

    // geo.shapes.name
    'geo.shapes.name.prompt.tap':
      'Tap the {shape, select, triangle {triangle} square {square} rectangle {rectangle} other {circle}}.',
    'geo.shapes.name.prompt.name': 'What is this shape called?',
    'geo.shapes.name.prompt.picture':
      'How many {shape, select, triangle {triangles} square {squares} other {circles}} can you see?',
    'geo.shapes.name.step.turned': 'The shape is turned. Turning does not change the shape.',
    'geo.shapes.name.step.rule':
      '{shape, select, triangle {A triangle has 3 corners and 3 straight sides.} square {A square has 4 corners. All 4 sides are the same length.} rectangle {A rectangle has 4 corners like a sheet of paper. Two sides are longer than the other two.} circle {A circle is round. It has no corners.} other {The shape has 4 corners and 4 straight sides. It is not a square and not a rectangle.}}',
    'geo.shapes.name.step.tap-answer':
      'The {shape, select, triangle {triangle} square {square} rectangle {rectangle} other {circle}} is shape {letter}.',
    'geo.shapes.name.step.name-answer': 'The shape is called {name}.',
    'geo.shapes.name.step.picture-find':
      'The {shape, select, triangle {triangles} square {squares} other {circles}} are coloured in and numbered.',
    'geo.shapes.name.step.picture-count': 'You can see {group}.',
    'geo.shapes.name.hint.look': 'Look at each shape carefully.',
    'geo.shapes.name.hint.turn': 'Turn the picture in your head.',
    'geo.shapes.name.hint.corners': 'Count the corners.',
    'geo.shapes.name.hint.rule':
      '{shape, select, triangle {A triangle has 3 corners.} square {A square has 4 sides of the same length.} rectangle {A rectangle has 4 corners. Two sides are longer.} circle {A circle is round. It has no corners.} other {A shape with 4 corners is a quadrilateral.}}',
    'geo.shapes.name.hint.picture-find':
      'Find all the {shape, select, triangle {triangles} square {squares} other {circles}}.',
    'geo.shapes.name.hint.picture-count': 'Point at each one. Count as you go.',
    'geo.shapes.name.feedback.turned': 'The shape is turned. Turning does not change the shape.',
    'geo.shapes.name.feedback.square-rectangle':
      '{chosen, select, rectangle {This shape has two longer sides. A square has all sides the same.} other {Two sides are longer than the others. So it is not a square.}}',
    'geo.shapes.name.lesson.look':
      'Here are four shapes. A is a triangle: 3 corners. B is a square: 4 sides of the same length. C is a rectangle: 4 corners, two sides are longer. D is a circle: round, with no corners.',
    'geo.shapes.name.lesson.square':
      'Square or rectangle? Compare the sides. If they are all the same length, it is a square.',
    'geo.shapes.name.lesson.turn':
      'On the left is a square. On the right is the same square, just turned. Turn the picture in your head: turning does not change the shape.',

    // geo.shapes.count
    'geo.shapes.count.prompt.outline':
      '{what, select, sides {How many sides does the shape have?} other {How many corners does the shape have?}}',
    'geo.shapes.count.prompt.which': 'I have {n} corners. Which shape am I?',
    'geo.shapes.count.prompt.sum': '{first} and {second}: how many corners are there altogether?',
    'geo.shapes.count.step.walk':
      'Put your finger on corner 1. Go all the way round. Count each corner once.',
    'geo.shapes.count.step.inner':
      '{r, plural, one {# corner points inwards. It counts too.} other {# corners point inwards. They count too.}}',
    'geo.shapes.count.step.sides':
      'Each side goes from one corner to the next. There are as many sides as corners: {n}.',
    'geo.shapes.count.step.result':
      '{what, select, sides {The shape has {n} sides.} other {The shape has {n} corners.}}',
    'geo.shapes.count.step.which-item': '{letter} has {n} corners',
    'geo.shapes.count.step.which-list': 'Count the corners of each shape: {list}.',
    'geo.shapes.count.step.which-answer': 'The shape with {n} corners is {letter}.',
    'geo.shapes.count.step.group-one': '{group} has {n} corners.',
    'geo.shapes.count.step.group': '{group} have {eq} corners.',
    'geo.shapes.count.step.together': 'Altogether: {eq}',
    'geo.shapes.count.hint.finger': 'Put your finger on a corner.',
    'geo.shapes.count.hint.stop': 'Go all the way round. Stop at the first corner.',
    'geo.shapes.count.hint.inner': 'Count the corners that point inwards too.',
    'geo.shapes.count.hint.sides': 'Move your finger along the sides.',
    'geo.shapes.count.hint.same': 'There are as many sides as corners.',
    'geo.shapes.count.hint.each': 'Count the corners of each shape.',
    'geo.shapes.count.hint.find': 'Find the shape with {n} corners.',
    'geo.shapes.count.hint.each-sum': 'Count the corners of each shape.',
    'geo.shapes.count.hint.add': 'Work out {expr}.',
    'geo.shapes.count.feedback.start-twice':
      '{what, select, sides {You counted one side twice. Stop where you started.} other {You counted the first corner twice. Stop where you started.}}',
    'geo.shapes.count.feedback.sum-start-twice':
      'You have one corner too many for each shape. Count each corner once.',
    'geo.shapes.count.feedback.corners-and-sides':
      '{what, select, sides {You counted corners and sides. Count only the sides.} other {You counted corners and sides. Count only the corners.}}',
    'geo.shapes.count.feedback.inner':
      'Corners that point inwards are corners too. Count every place where the line bends.',
    'geo.shapes.count.feedback.which-start-twice':
      'Shape {letter} has only {n} corners. Count each corner once.',
    'geo.shapes.count.feedback.which-corners-and-sides':
      'Shape {letter} has only {n} corners. Count only the corners, not the sides.',
    'geo.shapes.count.lesson.walk':
      'Put your finger on a corner. Move along the side. At each corner, count one. When you are back, stop. This pentagon has 5 corners and 5 sides.',
    'geo.shapes.count.lesson.inner':
      'Corners that point inwards are corners too. The arrow has 7 corners.',

    // geo.shapes.properties
    'geo.shapes.properties.prompt.right': 'How many right angles does the shape have?',
    'geo.shapes.properties.prompt.parallel':
      'How many pairs of parallel sides does the shape have?',
    'geo.shapes.properties.prompt.which':
      'Which shape is {name, select, square {a square} rectangle {a rectangle} rhombus {a rhombus} other {a parallelogram}}?',
    'geo.shapes.properties.prompt.exact':
      'What exactly is this shape called? Choose the most exact name.',
    'geo.shapes.properties.prompt.statement': 'Is this true? {statement}',
    'geo.shapes.properties.prompt.one-pair': 'Which shape has exactly one pair of parallel sides?',
    'geo.shapes.properties.option.true': 'true',
    'geo.shapes.properties.option.false': 'not true',
    'geo.shapes.properties.statement.square-rectangle': 'Every square is a rectangle.',
    'geo.shapes.properties.statement.square-rhombus': 'Every square is a rhombus.',
    'geo.shapes.properties.statement.square-parallelogram': 'Every square is a parallelogram.',
    'geo.shapes.properties.statement.rectangle-parallelogram':
      'Every rectangle is a parallelogram.',
    'geo.shapes.properties.statement.rhombus-parallelogram': 'Every rhombus is a parallelogram.',
    'geo.shapes.properties.statement.rectangle-square': 'Every rectangle is a square.',
    'geo.shapes.properties.statement.rhombus-square': 'Every rhombus is a square.',
    'geo.shapes.properties.statement.parallelogram-rectangle':
      'Every parallelogram is a rectangle.',
    'geo.shapes.properties.statement.parallelogram-rhombus': 'Every parallelogram is a rhombus.',
    'geo.shapes.properties.statement.trapezoid-parallelogram':
      'Every trapezoid is a parallelogram.',
    'geo.shapes.properties.reason.square-rectangle':
      'A rectangle needs four right angles. Every square has four right angles. So it is a rectangle too.',
    'geo.shapes.properties.reason.square-rhombus':
      'A rhombus needs four sides of the same length. Every square has four sides of the same length. So it is a rhombus too.',
    'geo.shapes.properties.reason.square-parallelogram':
      'In a square, opposite sides are parallel: two pairs. So it is a parallelogram too.',
    'geo.shapes.properties.reason.rectangle-parallelogram':
      'In a rectangle, opposite sides are parallel: two pairs. So it is a parallelogram too.',
    'geo.shapes.properties.reason.rhombus-parallelogram':
      'In every rhombus, opposite sides are parallel: two pairs. So it is a parallelogram too.',
    'geo.shapes.properties.reason.rectangle-square':
      'A rectangle can have two long and two short sides, like this one. Then it is not a square.',
    'geo.shapes.properties.reason.rhombus-square':
      'A rhombus can have slanted angles, like this one. Then it is not a square.',
    'geo.shapes.properties.reason.parallelogram-rectangle':
      'A parallelogram can have slanted angles, like this one. Then it is not a rectangle.',
    'geo.shapes.properties.reason.parallelogram-rhombus':
      'A parallelogram can have two long and two short sides, like this one. Then it is not a rhombus.',
    'geo.shapes.properties.reason.trapezoid-parallelogram':
      'A trapezoid can have just one pair of parallel sides, like this one. Then it is not a parallelogram.',
    'geo.shapes.properties.rule.square':
      'A square has four right angles and four sides of the same length.',
    'geo.shapes.properties.rule.rectangle': 'A rectangle has four right angles.',
    'geo.shapes.properties.rule.rhombus': 'A rhombus has four sides of the same length.',
    'geo.shapes.properties.rule.parallelogram': 'A parallelogram has two pairs of parallel sides.',
    'geo.shapes.properties.dir.horizontal': 'horizontal',
    'geo.shapes.properties.dir.vertical': 'vertical',
    'geo.shapes.properties.dir.steps': '{right} right and {up} {way, select, up {up} other {down}}',
    'geo.shapes.properties.step.paper':
      'Put the corner of a sheet of paper into each corner of the shape. If it fits exactly, the angle there is a right angle.',
    'geo.shapes.properties.step.right-result':
      '{n, plural, =0 {No corner fits: the shape has 0 right angles.} one {The shape has # right angle.} other {The shape has # right angles.}}',
    'geo.shapes.properties.step.steps':
      'For each side, count the steps on the grid: how many to the right, how many up or down.',
    'geo.shapes.properties.step.no-pair': 'No two sides take the same steps.',
    'geo.shapes.properties.step.pair':
      'Sides {a} and {b} take the same steps ({dir}): they are parallel.',
    'geo.shapes.properties.step.pairs-result':
      '{n, plural, =0 {The shape has 0 pairs of parallel sides.} one {The shape has # pair of parallel sides.} other {The shape has # pairs of parallel sides.}}',
    'geo.shapes.properties.step.which-answer': 'Only shape {letter} fits.',
    'geo.shapes.properties.step.turned':
      'The shape is only turned. Turning does not change its name.',
    'geo.shapes.properties.step.order':
      'Ask in this order: four right angles? Four sides of the same length? How many pairs of parallel sides?',
    'geo.shapes.properties.step.facts':
      '{right, plural, =0 {No right angles} one {# right angle} other {# right angles}}, {equal, select, yes {all sides the same length} other {not all sides the same length}}, {pairs, plural, =0 {no parallel sides} one {# pair of parallel sides} other {# pairs of parallel sides}}.',
    'geo.shapes.properties.step.also.square':
      'A square is also a rectangle and a rhombus. "Square" says the most.',
    'geo.shapes.properties.step.also.rectangle':
      'A rectangle is also a parallelogram. "Rectangle" says more.',
    'geo.shapes.properties.step.also.rhombus':
      'A rhombus is also a parallelogram. "Rhombus" says more.',
    'geo.shapes.properties.step.exact-answer': 'The exact name is {name}.',
    'geo.shapes.properties.step.statement-answer':
      '{truth, select, yes {The statement is true.} other {The statement is not true.}}',
    'geo.shapes.properties.step.pairs-item':
      '{letter}: {n, plural, =0 {0 pairs} one {# pair} other {# pairs}}',
    'geo.shapes.properties.step.pairs-list':
      'Count the pairs of parallel sides of each shape: {list}.',
    'geo.shapes.properties.step.one-pair-answer': 'Only shape {letter} has exactly one pair.',
    'geo.shapes.properties.hint.right': 'A right angle is like the corner of a sheet of paper.',
    'geo.shapes.properties.hint.right-each':
      'Check each corner on its own. A slanted corner can be a right angle too.',
    'geo.shapes.properties.hint.parallel':
      'Parallel sides stay the same distance apart everywhere. They never meet.',
    'geo.shapes.properties.hint.steps':
      'For each side, count the squares: how many to the right, how many up?',
    'geo.shapes.properties.hint.count-squares':
      'Count the squares to compare sides. Check the corners with a sheet of paper.',
    'geo.shapes.properties.hint.turn': 'Turning does not change the name.',
    'geo.shapes.properties.hint.names':
      'A shape can have several names. Check the rule of the second name.',
    'geo.shapes.properties.hint.example':
      'Look for an example that does not fit. If there is none, the statement is true.',
    'geo.shapes.properties.hint.one-pair': 'Count the pairs of parallel sides of each shape.',
    'geo.shapes.properties.hint.slanted': 'Slanted sides can be parallel too.',
    'geo.shapes.properties.feedback.upright':
      'Slanted sides can be parallel too. For each side, count the steps on the grid.',
    'geo.shapes.properties.feedback.upright-choice':
      'In shape {letter}, the slanted sides are parallel too. So it has two pairs.',
    'geo.shapes.properties.feedback.tilted-square':
      'The shape is only turned. It has four right angles and four sides of the same length: it is a square.',
    'geo.shapes.properties.feedback.nesting': 'A shape can have several names. {reason}',
    'geo.shapes.properties.lesson.rectangle':
      'A rectangle has four right angles. Check them with the corner of a sheet of paper. On squared paper you can see that opposite sides are the same length.',
    'geo.shapes.properties.lesson.square':
      'A square has four right angles too. So every square is a rectangle, a special one: all four sides are the same length.',
    'geo.shapes.properties.lesson.parallel':
      'Parallel sides take the same steps on the grid. A parallelogram has two pairs: top and bottom, left and right.',

    // Summary
    'geo.plane-shapes.summary.h-name': 'Recognising shapes',
    'geo.plane-shapes.summary.shapes':
      'Triangle: 3 corners. Square: 4 corners, all sides the same length. Rectangle: 4 corners like a sheet of paper. Circle: round, no corners.',
    'geo.plane-shapes.summary.turn':
      'Turning does not change the shape: a square standing on a corner is a square, a triangle on its tip is a triangle.',
    'geo.plane-shapes.summary.h-count': 'Corners and sides',
    'geo.plane-shapes.summary.count':
      'Counting round: start at one corner, count each corner once, stop at the start. A shape has as many sides as corners.',
    'geo.plane-shapes.summary.inner':
      'Corners that point inwards count too: the arrow has 7 corners.',
    'geo.plane-shapes.summary.h-quads': 'Quadrilaterals',
    'geo.plane-shapes.summary.rectangle':
      'Check right angles with the corner of a sheet of paper. A rectangle has four right angles; a square also has four sides of the same length.',
    'geo.plane-shapes.summary.parallel':
      'Parallel sides take the same steps on squared paper. A parallelogram has two pairs of parallel sides.',
    'geo.plane-shapes.summary.order':
      'Sorting quadrilaterals: four right angles? Four sides of the same length? How many pairs of parallel sides?',
    'geo.plane-shapes.summary.nesting':
      'A shape can have several names: every square is also a rectangle and a rhombus; every rectangle and every rhombus is a parallelogram. We say the most exact name.',
    'geo.plane-shapes.summary.word.corner': 'corner',
    'geo.plane-shapes.summary.meaning.corner': 'Where two sides meet.',
    'geo.plane-shapes.summary.word.side': 'side',
    'geo.plane-shapes.summary.meaning.side': 'A straight line from one corner to the next.',
    'geo.plane-shapes.summary.word.right': 'right angle',
    'geo.plane-shapes.summary.meaning.right': 'A corner like the corner of a sheet of paper.',
    'geo.plane-shapes.summary.word.parallel': 'parallel',
    'geo.plane-shapes.summary.meaning.parallel':
      'Two sides that stay the same distance apart everywhere; they never meet.',
    'geo.plane-shapes.summary.word.rhombus': 'rhombus',
    'geo.plane-shapes.summary.meaning.rhombus':
      'A quadrilateral with four sides of the same length.',
    'geo.plane-shapes.summary.word.trapezoid': 'trapezoid',
    'geo.plane-shapes.summary.meaning.trapezoid': 'A quadrilateral with a pair of parallel sides.',

    // Uses
    'geo.plane-shapes.use.signs.who': 'A child on the way to school',
    'geo.plane-shapes.use.signs.said':
      'The child knows road signs by their shape before being able to read. A triangle warns of danger. A round sign says what is forbidden or required. The stop sign has 8 corners.',
    'geo.plane-shapes.use.shelf.who': 'A family putting up a shelf',
    'geo.plane-shapes.use.shelf.said':
      'Before tightening the screws, they measure both diagonals of the frame. If both are the same length, for example 100 cm and 100 cm, the frame is a rectangle and not skewed.',
    'geo.plane-shapes.use.tiles.who': 'A tiler (Plattenlegerin EFZ)',
    'geo.plane-shapes.use.tiles.said':
      'She lays floors with square tiles, for example 30 cm × 30 cm, or with hexagons. The tiles must fit together without gaps. With hexagons, 3 corners always meet at one point.',
    'geo.plane-shapes.use.carcass.who': 'A cabinetmaker (Schreiner EFZ)',
    'geo.plane-shapes.use.carcass.said':
      'He checks that a cupboard carcass has four right angles. It is 80 cm wide and 60 cm high. Both diagonals measure 100 cm: the carcass is square at every corner.',
  },
  rm: {
    // Words and counted shapes
    'geo.plane-shapes.word.triangle': 'triangel',
    'geo.plane-shapes.word.square': 'quadrat',
    'geo.plane-shapes.word.rectangle': 'rectangel',
    'geo.plane-shapes.word.circle': 'rudi',
    'geo.plane-shapes.word.quad': 'quadrangel',
    'geo.plane-shapes.word.rhombus': 'romb',
    'geo.plane-shapes.word.parallelogram': 'parallelogram',
    'geo.plane-shapes.word.trapezoid': 'trapez',
    'geo.plane-shapes.word.kite': 'dragun',
    'geo.plane-shapes.many.triangle': '{count, plural, one {# triangel} other {# triangels}}',
    'geo.plane-shapes.many.square': '{count, plural, one {# quadrat} other {# quadrats}}',
    'geo.plane-shapes.many.circle': '{count, plural, one {# rudi} other {# rudis}}',
    'geo.plane-shapes.ngon.3': '{count, plural, one {# triangel} other {# triangels}}',
    'geo.plane-shapes.ngon.4': '{count, plural, one {# quadrangel} other {# quadrangels}}',
    'geo.plane-shapes.ngon.5': '{count, plural, one {# tschintgaun} other {# tschintgauns}}',
    'geo.plane-shapes.ngon.6': '{count, plural, one {# sisaun} other {# sisauns}}',

    // geo.shapes.name
    'geo.shapes.name.prompt.tap':
      '{shape, select, triangle {Tutga il triangel.} square {Tutga il quadrat.} rectangle {Tutga il rectangel.} other {Tutga il rudi.}}',
    'geo.shapes.name.prompt.name': 'Co sa numna la furma?',
    'geo.shapes.name.prompt.picture':
      '{shape, select, triangle {Quants triangels vesas ti?} square {Quants quadrats vesas ti?} other {Quants rudis vesas ti?}}',
    'geo.shapes.name.step.turned': 'La furma è volvida. Volver na mida betg la furma.',
    'geo.shapes.name.step.rule':
      '{shape, select, triangle {In triangel ha 3 cantuns e 3 varts dretgas.} square {In quadrat ha 4 cantuns. Tut las 4 varts èn tuttina lungas.} rectangle {In rectangel ha 4 cantuns sco in fegl palpiri. Duas varts èn pli lungas che las autras duas.} circle {In rudi è radund. El n’ha nagins cantuns.} other {La furma ha 4 cantuns e 4 varts dretgas. Ella n’è nagin quadrat e nagin rectangel.}}',
    'geo.shapes.name.step.tap-answer':
      '{shape, select, triangle {Il triangel} square {Il quadrat} rectangle {Il rectangel} other {Il rudi}} è la furma {letter}.',
    'geo.shapes.name.step.name-answer': 'La furma sa numna {name}.',
    'geo.shapes.name.step.picture-find':
      '{shape, select, triangle {Ils triangels èn colurads e numerads.} square {Ils quadrats èn colurads e numerads.} other {Ils rudis èn colurads e numerads.}}',
    'geo.shapes.name.step.picture-count': 'Ti vesas {group}.',
    'geo.shapes.name.hint.look': 'Guarda exact mintga furma.',
    'geo.shapes.name.hint.turn': 'Volva il maletg en il chau.',
    'geo.shapes.name.hint.corners': 'Dumbra ils cantuns.',
    'geo.shapes.name.hint.rule':
      '{shape, select, triangle {In triangel ha 3 cantuns.} square {In quadrat ha 4 varts tuttina lungas.} rectangle {In rectangel ha 4 cantuns. Duas varts èn pli lungas.} circle {In rudi è radund. El n’ha nagins cantuns.} other {Ina furma cun 4 cantuns sa numna quadrangel.}}',
    'geo.shapes.name.hint.picture-find':
      '{shape, select, triangle {Tschertga tut ils triangels.} square {Tschertga tut ils quadrats.} other {Tschertga tut ils rudis.}}',
    'geo.shapes.name.hint.picture-count': 'Mussa cun il det sin mintga furma. Dumbra cun.',
    'geo.shapes.name.feedback.turned': 'La furma è volvida. Volver na mida betg la furma.',
    'geo.shapes.name.feedback.square-rectangle':
      '{chosen, select, rectangle {Questa furma ha duas varts pli lungas. Tar il quadrat èn tut las varts tuttina lungas.} other {Duas varts èn pli lungas che las autras. Perquai n’è quai nagin quadrat.}}',
    'geo.shapes.name.lesson.look':
      'Quai èn quatter furmas. A è in triangel: 3 cantuns. B è in quadrat: 4 varts tuttina lungas. C è in rectangel: 4 cantuns, duas varts èn pli lungas. D è in rudi: radund, senza cantuns.',
    'geo.shapes.name.lesson.square':
      'Quadrat u rectangel? Cumpareglia las varts. Sch’ellas èn tut tuttina lungas, è quai in quadrat.',
    'geo.shapes.name.lesson.turn':
      'A sanestra è in quadrat. A dretga è il medem quadrat, mo volvì. Volva il maletg en il chau: volver na mida betg la furma.',

    // geo.shapes.count
    'geo.shapes.count.prompt.outline':
      '{what, select, sides {Quantas varts ha la figura?} other {Quants cantuns ha la figura?}}',
    'geo.shapes.count.prompt.which': 'Jau hai {n} cantuns. Tge furma sun jau?',
    'geo.shapes.count.prompt.sum': '{first} e {second}: quants cantuns èn quai ensemen?',
    'geo.shapes.count.step.walk':
      'Metta il det sin il cantun 1. Va enturn. Dumbra mintga cantun ina giada.',
    'geo.shapes.count.step.inner':
      '{r, plural, one {# cantun mussa vers l’intern. El dumbra er.} other {# cantuns mussan vers l’intern. Els dumbran er.}}',
    'geo.shapes.count.step.sides':
      'Mintga vart va d’in cantun al proxim. I dat tuttina bleras varts sco cantuns: {n}.',
    'geo.shapes.count.step.result':
      '{what, select, sides {La figura ha {n} varts.} other {La figura ha {n} cantuns.}}',
    'geo.shapes.count.step.which-item': '{letter} ha {n} cantuns',
    'geo.shapes.count.step.which-list': 'Dumbra ils cantuns da mintga furma: {list}.',
    'geo.shapes.count.step.which-answer': 'La furma cun {n} cantuns è {letter}.',
    'geo.shapes.count.step.group-one': '{group} ha {n} cantuns.',
    'geo.shapes.count.step.group': '{group} han {eq} cantuns.',
    'geo.shapes.count.step.together': 'Ensemen: {eq}',
    'geo.shapes.count.hint.finger': 'Metta il det sin in cantun.',
    'geo.shapes.count.hint.stop': 'Va enturn. Ferma tar l’emprim cantun.',
    'geo.shapes.count.hint.inner': 'Dumbra er ils cantuns che mussan vers l’intern.',
    'geo.shapes.count.hint.sides': 'Va cun il det lung las varts.',
    'geo.shapes.count.hint.same': 'I dat tuttina bleras varts sco cantuns.',
    'geo.shapes.count.hint.each': 'Dumbra ils cantuns da mintga furma.',
    'geo.shapes.count.hint.find': 'Tschertga la furma cun {n} cantuns.',
    'geo.shapes.count.hint.each-sum': 'Dumbra ils cantuns da mintga furma.',
    'geo.shapes.count.hint.add': 'Quinta {expr}.',
    'geo.shapes.count.feedback.start-twice':
      '{what, select, sides {Ti has dumbrà ina vart duas giadas. Ferma là nua che ti has cumenzà.} other {Ti has dumbrà l’emprim cantun duas giadas. Ferma là nua che ti has cumenzà.}}',
    'geo.shapes.count.feedback.sum-start-twice':
      'Tar mintga furma has ti in cantun memia bler. Dumbra mintga cantun mo ina giada.',
    'geo.shapes.count.feedback.corners-and-sides':
      '{what, select, sides {Ti has dumbrà cantuns e varts. Dumbra mo las varts.} other {Ti has dumbrà cantuns e varts. Dumbra mo ils cantuns.}}',
    'geo.shapes.count.feedback.inner':
      'Er cantuns vers l’intern èn cantuns. Dumbra dapertut nua che la lingia sa storscha.',
    'geo.shapes.count.feedback.which-start-twice':
      'La furma {letter} ha mo {n} cantuns. Dumbra mintga cantun mo ina giada.',
    'geo.shapes.count.feedback.which-corners-and-sides':
      'La furma {letter} ha mo {n} cantuns. Dumbra mo ils cantuns, betg las varts.',
    'geo.shapes.count.lesson.walk':
      'Metta il det sin in cantun. Va lung la vart. Tar mintga cantun dumbras ti in. Sche ti es enavos, chalas ti. Quest tschintgaun ha 5 cantuns e 5 varts.',
    'geo.shapes.count.lesson.inner':
      'Er cantuns che mussan vers l’intern èn cantuns. La frizza ha 7 cantuns.',

    // geo.shapes.properties
    'geo.shapes.properties.prompt.right': 'Quants angels dretgs ha la figura?',
    'geo.shapes.properties.prompt.parallel': 'Quants pèrs da varts parallelas ha la figura?',
    'geo.shapes.properties.prompt.which':
      '{name, select, square {Tge figura è in quadrat?} rectangle {Tge figura è in rectangel?} rhombus {Tge figura è in romb?} other {Tge figura è in parallelogram?}}',
    'geo.shapes.properties.prompt.exact':
      'Co sa numna la figura exact? Tscherna il num il pli exact.',
    'geo.shapes.properties.prompt.statement': 'È quai correct? {statement}',
    'geo.shapes.properties.prompt.one-pair': 'Tge figura ha exact in pèr da varts parallelas?',
    'geo.shapes.properties.option.true': 'correct',
    'geo.shapes.properties.option.false': 'betg correct',
    'geo.shapes.properties.statement.square-rectangle': 'Mintga quadrat è in rectangel.',
    'geo.shapes.properties.statement.square-rhombus': 'Mintga quadrat è in romb.',
    'geo.shapes.properties.statement.square-parallelogram': 'Mintga quadrat è in parallelogram.',
    'geo.shapes.properties.statement.rectangle-parallelogram':
      'Mintga rectangel è in parallelogram.',
    'geo.shapes.properties.statement.rhombus-parallelogram': 'Mintga romb è in parallelogram.',
    'geo.shapes.properties.statement.rectangle-square': 'Mintga rectangel è in quadrat.',
    'geo.shapes.properties.statement.rhombus-square': 'Mintga romb è in quadrat.',
    'geo.shapes.properties.statement.parallelogram-rectangle':
      'Mintga parallelogram è in rectangel.',
    'geo.shapes.properties.statement.parallelogram-rhombus': 'Mintga parallelogram è in romb.',
    'geo.shapes.properties.statement.trapezoid-parallelogram': 'Mintga trapez è in parallelogram.',
    'geo.shapes.properties.reason.square-rectangle':
      'In rectangel dovra quatter angels dretgs. Mintga quadrat ha quatter angels dretgs. Pia è el er in rectangel.',
    'geo.shapes.properties.reason.square-rhombus':
      'In romb dovra quatter varts tuttina lungas. Mintga quadrat ha quatter varts tuttina lungas. Pia è el er in romb.',
    'geo.shapes.properties.reason.square-parallelogram':
      'Tar il quadrat èn las varts visavi parallelas: dus pèrs. Pia è el er in parallelogram.',
    'geo.shapes.properties.reason.rectangle-parallelogram':
      'Tar il rectangel èn las varts visavi parallelas: dus pèrs. Pia è el er in parallelogram.',
    'geo.shapes.properties.reason.rhombus-parallelogram':
      'Tar mintga romb èn las varts visavi parallelas: dus pèrs. Pia è el er in parallelogram.',
    'geo.shapes.properties.reason.rectangle-square':
      'In rectangel po avair duas varts lungas e duas curtas, sco quest. Lura n’è el nagin quadrat.',
    'geo.shapes.properties.reason.rhombus-square':
      'In romb po avair angels sbiegs, sco quest. Lura n’è el nagin quadrat.',
    'geo.shapes.properties.reason.parallelogram-rectangle':
      'In parallelogram po avair angels sbiegs, sco quest. Lura n’è el nagin rectangel.',
    'geo.shapes.properties.reason.parallelogram-rhombus':
      'In parallelogram po avair duas varts lungas e duas curtas, sco quest. Lura n’è el nagin romb.',
    'geo.shapes.properties.reason.trapezoid-parallelogram':
      'In trapez po avair mo in pèr da varts parallelas, sco quest. Lura n’è el nagin parallelogram.',
    'geo.shapes.properties.rule.square':
      'In quadrat ha quatter angels dretgs e quatter varts tuttina lungas.',
    'geo.shapes.properties.rule.rectangle': 'In rectangel ha quatter angels dretgs.',
    'geo.shapes.properties.rule.rhombus': 'In romb ha quatter varts tuttina lungas.',
    'geo.shapes.properties.rule.parallelogram': 'In parallelogram ha dus pèrs da varts parallelas.',
    'geo.shapes.properties.dir.horizontal': 'orizontal',
    'geo.shapes.properties.dir.vertical': 'vertical',
    'geo.shapes.properties.dir.steps':
      '{right} a dretga e {up} {way, select, up {ensi} other {engiu}}',
    'geo.shapes.properties.step.paper':
      'Metta il cantun d’in fegl palpiri sin mintga cantun da la figura. Sch’el cumbina exact, è là in angel dretg.',
    'geo.shapes.properties.step.right-result':
      '{n, plural, =0 {Nagin cantun na cumbina: la figura ha 0 angels dretgs.} one {La figura ha # angel dretg.} other {La figura ha # angels dretgs.}}',
    'geo.shapes.properties.step.steps':
      'Dumbra tar mintga vart ils pass sin la rait: quants a dretga, quants ensi u engiu.',
    'geo.shapes.properties.step.no-pair': 'Naginas duas varts na fan ils medems pass.',
    'geo.shapes.properties.step.pair':
      'Las varts {a} e {b} fan ils medems pass ({dir}): ellas èn parallelas.',
    'geo.shapes.properties.step.pairs-result':
      '{n, plural, =0 {La figura ha 0 pèrs da varts parallelas.} one {La figura ha # pèr da varts parallelas.} other {La figura ha # pèrs da varts parallelas.}}',
    'geo.shapes.properties.step.which-answer': 'Quai cumbina mo tar la figura {letter}.',
    'geo.shapes.properties.step.turned': 'La figura è mo volvida. Volver na mida betg ses num.',
    'geo.shapes.properties.step.order':
      'Dumonda en la successiun: Quatter angels dretgs? Quatter varts tuttina lungas? Quants pèrs da varts parallelas?',
    'geo.shapes.properties.step.facts':
      '{right, plural, =0 {Nagins angels dretgs} one {# angel dretg} other {# angels dretgs}}, {equal, select, yes {tut las varts tuttina lungas} other {betg tut las varts tuttina lungas}}, {pairs, plural, =0 {naginas varts parallelas} one {# pèr da varts parallelas} other {# pèrs da varts parallelas}}.',
    'geo.shapes.properties.step.also.square':
      'In quadrat è er in rectangel ed in romb. «Quadrat» di il pli bler.',
    'geo.shapes.properties.step.also.rectangle':
      'In rectangel è er in parallelogram. «Rectangel» di dapli.',
    'geo.shapes.properties.step.also.rhombus': 'In romb è er in parallelogram. «Romb» di dapli.',
    'geo.shapes.properties.step.exact-answer': 'Il num exact è {name}.',
    'geo.shapes.properties.step.statement-answer':
      '{truth, select, yes {La constataziun è correcta.} other {La constataziun n’è betg correcta.}}',
    'geo.shapes.properties.step.pairs-item':
      '{letter}: {n, plural, =0 {0 pèrs} one {# pèr} other {# pèrs}}',
    'geo.shapes.properties.step.pairs-list':
      'Dumbra tar mintga figura ils pèrs da varts parallelas: {list}.',
    'geo.shapes.properties.step.one-pair-answer': 'Exact in pèr ha mo la figura {letter}.',
    'geo.shapes.properties.hint.right': 'In angel dretg è sco il cantun d’in fegl palpiri.',
    'geo.shapes.properties.hint.right-each':
      'Controllescha mintga cantun per sai. Er in cantun sbieg po esser in angel dretg.',
    'geo.shapes.properties.hint.parallel':
      'Varts parallelas han dapertut la medema distanza. Ellas na s’entaupan mai.',
    'geo.shapes.properties.hint.steps':
      'Dumbra tar mintga vart ils quadrats: quants a dretga, quants ensi?',
    'geo.shapes.properties.hint.count-squares':
      'Dumbra ils quadrats per cumparegliar las varts. Controllescha ils cantuns cun in fegl palpiri.',
    'geo.shapes.properties.hint.turn': 'Volver na mida betg il num.',
    'geo.shapes.properties.hint.names':
      'Ina figura po avair plirs nums. Controllescha la regla dal segund num.',
    'geo.shapes.properties.hint.example':
      'Tschertga in exempel che na cumbina betg. Sche ti na chattas nagin, è la constataziun correcta.',
    'geo.shapes.properties.hint.one-pair': 'Dumbra tar mintga figura ils pèrs da varts parallelas.',
    'geo.shapes.properties.hint.slanted': 'Er varts sbiegas pon esser parallelas.',
    'geo.shapes.properties.feedback.upright':
      'Er varts sbiegas pon esser parallelas. Dumbra tar mintga vart ils pass sin la rait.',
    'geo.shapes.properties.feedback.upright-choice':
      'Tar la figura {letter} èn er las varts sbiegas parallelas. Ella ha pia dus pèrs.',
    'geo.shapes.properties.feedback.tilted-square':
      'La figura è mo volvida. Ella ha quatter angels dretgs e quatter varts tuttina lungas: ella è in quadrat.',
    'geo.shapes.properties.feedback.nesting': 'Ina figura po avair plirs nums. {reason}',
    'geo.shapes.properties.lesson.rectangle':
      'In rectangel ha quatter angels dretgs. Controllescha quels cun il cantun d’in fegl palpiri. Sin il palpiri quadrettà vesas ti: las varts visavi èn tuttina lungas.',
    'geo.shapes.properties.lesson.square':
      'Er in quadrat ha quatter angels dretgs. Pia è mintga quadrat in rectangel, in rectangel spezial: tut las quatter varts èn tuttina lungas.',
    'geo.shapes.properties.lesson.parallel':
      'Varts parallelas fan sin la rait ils medems pass. Tar il parallelogram èn quai dus pèrs: sura e sut, a sanestra ed a dretga.',

    // Summary
    'geo.plane-shapes.summary.h-name': 'Renconuscher furmas',
    'geo.plane-shapes.summary.shapes':
      'Triangel: 3 cantuns. Quadrat: 4 cantuns, tut las varts tuttina lungas. Rectangel: 4 cantuns sco in fegl palpiri. Rudi: radund, nagins cantuns.',
    'geo.plane-shapes.summary.turn':
      'Volver na mida betg la furma: in quadrat sin il cantun è in quadrat, in triangel sin il piz è in triangel.',
    'geo.plane-shapes.summary.h-count': 'Cantuns e varts',
    'geo.plane-shapes.summary.count':
      'Dumbrar enturn: cumenzar tar in cantun, dumbrar mintga cantun ina giada, chalar tar il cumenzament. Ina figura ha tuttina bleras varts sco cantuns.',
    'geo.plane-shapes.summary.inner':
      'Er cantuns che mussan vers l’intern dumbran: la frizza ha 7 cantuns.',
    'geo.plane-shapes.summary.h-quads': 'Quadrangels',
    'geo.plane-shapes.summary.rectangle':
      'Anguls dretgs controlleschas ti cun il cantun d’in fegl palpiri. In rectangel ha quatter angels dretgs, in quadrat ha ultra da quai quatter varts tuttina lungas.',
    'geo.plane-shapes.summary.parallel':
      'Varts parallelas fan sin il palpiri quadrettà ils medems pass. In parallelogram ha dus pèrs da varts parallelas.',
    'geo.plane-shapes.summary.order':
      'Ordinar quadrangels: Quatter angels dretgs? Quatter varts tuttina lungas? Quants pèrs da varts parallelas?',
    'geo.plane-shapes.summary.nesting':
      'Ina figura po avair plirs nums: mintga quadrat è er in rectangel ed in romb, mintga rectangel e mintga romb è in parallelogram. Ins di il num il pli exact.',
    'geo.plane-shapes.summary.word.corner': 'cantun',
    'geo.plane-shapes.summary.meaning.corner': 'Là s’entaupan duas varts.',
    'geo.plane-shapes.summary.word.side': 'vart',
    'geo.plane-shapes.summary.meaning.side': 'Ina lingia dretga d’in cantun al proxim.',
    'geo.plane-shapes.summary.word.right': 'angel dretg',
    'geo.plane-shapes.summary.meaning.right': 'In cantun sco il cantun d’in fegl palpiri.',
    'geo.plane-shapes.summary.word.parallel': 'parallel',
    'geo.plane-shapes.summary.meaning.parallel':
      'Duas varts cun dapertut la medema distanza; ellas na s’entaupan mai.',
    'geo.plane-shapes.summary.word.rhombus': 'romb',
    'geo.plane-shapes.summary.meaning.rhombus': 'In quadrangel cun quatter varts tuttina lungas.',
    'geo.plane-shapes.summary.word.trapezoid': 'trapez',
    'geo.plane-shapes.summary.meaning.trapezoid': 'In quadrangel cun in pèr da varts parallelas.',

    // Uses
    'geo.plane-shapes.use.signs.who': 'In uffant sin la via da scola',
    'geo.plane-shapes.use.signs.said':
      'El enconuscha ils signals vi da lur furma, avant ch’el sa leger. In triangel avertescha d’in privel. In signal radund di tge ch’è scumandà u prescrit. Il signal da stop ha 8 cantuns.',
    'geo.plane-shapes.use.shelf.who': 'Ina famiglia che munta in gestell',
    'geo.plane-shapes.use.shelf.said':
      'Avant che strenscher las scrauvas, mesira ella las duas diagonalas dal rom. Sche omaduas èn tuttina lungas, per exempel 100 cm e 100 cm, è il rom in rectangel e betg sbieg.',
    'geo.plane-shapes.use.tiles.who': 'Ina plattenadra EFZ',
    'geo.plane-shapes.use.tiles.said':
      'Ella metta plantschieus cun plattas quadratas, per exempel 30 cm × 30 cm, u cun sisauns. Las plattas ston cumbinar senza largias. Tar sisauns s’entaupan adina 3 cantuns en in punct.',
    'geo.plane-shapes.use.carcass.who': 'In falegnam EFZ',
    'geo.plane-shapes.use.carcass.said':
      'El controllescha, sch’in corp d’armari ha quatter angels dretgs. Il corp è 80 cm lad e 60 cm aut. Omaduas diagonalas mesiran 100 cm: il corp ha angels dretgs.',
  },
}
