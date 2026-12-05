/**
 * Messages of geo.solids (vocabulary: theory.md section 9). de-CH and en are written; fr-CH, it-CH
 * and rm are translated (Romansh unreviewed, gate G4). Years 2–3 (geo.solids.name, geo.cubes.count): short sentences.
 */
import type { Messages } from '@openmathesis/pack-sdk'

/** "der Würfel", "die Kugel" … for {solid}. */
const DE_THE =
  '{solid, select, cube {der Würfel} cuboid {der Quader} prism {das Dreiecksprisma} pyramid {die Pyramide} cylinder {der Zylinder} cone {der Kegel} other {die Kugel}}'
const DE_THE_CAP =
  '{solid, select, cube {Der Würfel} cuboid {Der Quader} prism {Das Dreiecksprisma} pyramid {Die Pyramide} cylinder {Der Zylinder} cone {Der Kegel} other {Die Kugel}}'
/** "des Würfels" … for the solids of the face-shape items. */
const DE_OF =
  '{solid, select, cube {des Würfels} cuboid {des Quaders} prism {des Dreiecksprismas} other {der Pyramide}}'
const EN_THE =
  '{solid, select, cube {the cube} cuboid {the cuboid} prism {the triangular prism} pyramid {the pyramid} cylinder {the cylinder} cone {the cone} other {the sphere}}'
const EN_THE_CAP =
  '{solid, select, cube {The cube} cuboid {The cuboid} prism {The triangular prism} pyramid {The pyramid} cylinder {The cylinder} cone {The cone} other {The sphere}}'

const FR_THE =
  '{solid, select, cube {le cube} cuboid {le pavé} prism {le prisme à base triangulaire} pyramid {la pyramide} cylinder {le cylindre} cone {le cône} other {la boule}}'
const FR_THE_CAP =
  '{solid, select, cube {Le cube} cuboid {Le pavé} prism {Le prisme à base triangulaire} pyramid {La pyramide} cylinder {Le cylindre} cone {Le cône} other {La boule}}'
const FR_OF =
  '{solid, select, cube {du cube} cuboid {du pavé} prism {du prisme à base triangulaire} other {de la pyramide}}'
const IT_THE =
  '{solid, select, cube {il cubo} cuboid {il parallelepipedo} prism {il prisma triangolare} pyramid {la piramide} cylinder {il cilindro} cone {il cono} other {la sfera}}'
const IT_THE_CAP =
  '{solid, select, cube {Il cubo} cuboid {Il parallelepipedo} prism {Il prisma triangolare} pyramid {La piramide} cylinder {Il cilindro} cone {Il cono} other {La sfera}}'
const IT_OF =
  '{solid, select, cube {del cubo} cuboid {del parallelepipedo} prism {del prisma triangolare} other {della piramide}}'
const RM_THE =
  '{solid, select, cube {il cub} cuboid {il quader} prism {il prisma triangular} pyramid {la piramida} cylinder {il cilinder} cone {il cun} other {la culla}}'
const RM_THE_CAP =
  '{solid, select, cube {Il cub} cuboid {Il quader} prism {Il prisma triangular} pyramid {La piramida} cylinder {Il cilinder} cone {Il cun} other {La culla}}'
const RM_OF =
  '{solid, select, cube {dal cub} cuboid {dal quader} prism {dal prisma triangular} other {da la piramida}}'

export const messages: Messages = {
  'de-CH': {
    'geo.solids.word.cube': 'Würfel',
    'geo.solids.word.cuboid': 'Quader',
    'geo.solids.word.prism': 'Dreiecksprisma',
    'geo.solids.word.pyramid': 'Pyramide',
    'geo.solids.word.cylinder': 'Zylinder',
    'geo.solids.word.cone': 'Kegel',
    'geo.solids.word.sphere': 'Kugel',
    'geo.solids.word.square': 'Quadrat',
    'geo.solids.word.rectangle': 'Rechteck',
    'geo.solids.word.circle': 'Kreis',
    'geo.solids.word.triangle': 'Dreieck',
    'geo.solids.unit.cm': 'cm',

    'geo.solids.name.prompt.picture': 'Wie heisst der Körper?',
    'geo.solids.name.prompt.object':
      'Welcher Körper sieht aus wie {object, select, can {eine Konservendose} candle {eine Kerze} ball {ein Ball} orange {eine Orange} marble {eine Murmel} die {ein Spielwürfel} shoebox {eine Schuhschachtel} brick {ein Backstein} znueniBox {eine Znüni-Box} cornet {ein Glacecornet} partyHat {ein Partyhut} tent {ein Zelt} other {eine Schokoladenschachtel mit dreieckigen Enden}}?',
    'geo.solids.name.prompt.rolls': 'Welcher Körper kann rollen?',
    'geo.solids.name.prompt.flat': 'Welcher Körper hat nur ebene Flächen?',
    'geo.solids.name.step.cube': 'Er kann nicht rollen. Er hat 6 gleiche Quadrate.',
    'geo.solids.name.step.cuboid': 'Er kann nicht rollen. Er hat 6 Rechtecke.',
    'geo.solids.name.step.prism': 'Er kann nicht rollen. Vorne und hinten ist ein Dreieck.',
    'geo.solids.name.step.pyramid':
      'Er kann nicht rollen. Unten ist ein Quadrat, oben eine Spitze.',
    'geo.solids.name.step.cylinder': 'Er kann rollen. Oben und unten ist ein Kreis.',
    'geo.solids.name.step.cone': 'Er kann rollen. Unten ist ein Kreis, oben eine Spitze.',
    'geo.solids.name.step.sphere': 'Er kann rollen. Er ist überall rund.',
    'geo.solids.name.step.name': 'Der Körper heisst {name}.',
    'geo.solids.name.step.object':
      '{object, select, can {Eine Konservendose hat die Form eines Zylinders.} candle {Eine Kerze hat die Form eines Zylinders.} ball {Ein Ball hat die Form einer Kugel.} orange {Eine Orange hat die Form einer Kugel.} marble {Eine Murmel hat die Form einer Kugel.} die {Ein Spielwürfel hat die Form eines Würfels.} shoebox {Eine Schuhschachtel hat die Form eines Quaders.} brick {Ein Backstein hat die Form eines Quaders.} znueniBox {Eine Znüni-Box hat die Form eines Quaders.} cornet {Ein Glacecornet hat die Form eines Kegels.} partyHat {Ein Partyhut hat die Form eines Kegels.} tent {Ein Zelt hat die Form eines Dreiecksprismas.} other {Die Schokoladenschachtel hat die Form eines Dreiecksprismas.}}',
    'geo.solids.name.step.rolls': 'Kugel, Zylinder und Kegel sind rund. Sie können rollen.',
    'geo.solids.name.step.flat': 'Würfel, Quader, Prisma und Pyramide haben nur ebene Flächen.',
    'geo.solids.name.step.only': 'Die Antwort ist: {name}.',
    'geo.solids.name.hint.roll': 'Kann er rollen? Schau die Flächen an.',
    'geo.solids.name.hint.cube': 'Sind alle Flächen gleich grosse Quadrate?',
    'geo.solids.name.hint.cuboid': 'Die Flächen sind Rechtecke. Sind alle gleich?',
    'geo.solids.name.hint.prism': 'Schau vorne und hinten. Welche Form siehst du?',
    'geo.solids.name.hint.pyramid': 'Unten ist ein Quadrat. Oben ist eine Spitze.',
    'geo.solids.name.hint.cylinder': 'Oben und unten ist ein Kreis.',
    'geo.solids.name.hint.cone': 'Unten ist ein Kreis. Oben ist eine Spitze.',
    'geo.solids.name.hint.sphere': 'Er ist überall rund.',
    'geo.solids.name.hint.try': 'Stell dir vor, du stösst den Körper an.',
    'geo.solids.name.hint.rolls': 'Ein Körper mit einer runden Fläche kann rollen.',
    'geo.solids.name.hint.flat': 'Eine ebene Fläche ist ganz flach, nicht gebogen.',
    'geo.solids.name.feedback.flat': '{flat} ist flach wie Papier. Der Körper ist nicht flach.',
    'geo.solids.name.feedback.cube':
      'Alle Flächen sind gleich grosse Quadrate. So ein Körper heisst Würfel.',
    'geo.solids.name.feedback.cuboid': 'Schau genau: Nicht alle Flächen sind Quadrate.',
    'geo.solids.name.feedback.cone': 'Eine Pyramide hat Kanten. Dieser Körper ist unten rund.',
    'geo.solids.name.feedback.pyramid': 'Ein Kegel ist unten rund. Dieser Körper hat Kanten.',
    'geo.solids.name.lesson.roll':
      'Ein Körper kann rollen oder nicht. Kugel, Zylinder und Kegel haben eine gebogene Fläche. Sie können rollen.',
    'geo.solids.name.lesson.faces':
      'Schau die Flächen an. Der Würfel hat 6 gleiche Quadrate. Ein Quadrat ist flach. Den Würfel kannst du in die Hand nehmen.',
    'geo.solids.name.lesson.practice': 'Jetzt du: Wie heisst der Körper?',

    'geo.cubes.count.prompt.iso': 'Wie viele Würfel hat das Gebäude?',
    'geo.cubes.count.prompt.hidden': 'Kein Würfel schwebt. Wie viele Würfel hat das Gebäude?',
    'geo.cubes.count.prompt.plan':
      'Das ist der Bauplan eines Würfelgebäudes. Wie viele Würfel braucht es?',
    'geo.cubes.count.prompt.missing':
      'Das Gebäude soll ein Quader werden: {cols} Würfel lang, {rows} Würfel breit und {height} Würfel hoch. Wie viele Würfel fehlen noch?',
    'geo.cubes.count.step.layer':
      '{layer, plural, =1 {Unterste Schicht} other {Schicht #}}: {count} Würfel.',
    'geo.cubes.count.step.sum': 'Zusammen sind es {n} Würfel.',
    'geo.cubes.count.step.towers':
      'Jede Zahl im Bauplan ist ein Turm. Sie sagt, wie viele Würfel dort aufeinander stehen.',
    'geo.cubes.count.step.under':
      'Kein Würfel schwebt: Unter jedem Würfel steht ein Würfel, auch wenn du ihn nicht siehst. Der Bauplan zeigt die Türme von oben.',
    'geo.cubes.count.step.full': 'Der ganze Quader hat {n} Würfel.',
    'geo.cubes.count.step.there': 'Im Gebäude sind schon {n} Würfel.',
    'geo.cubes.count.step.missing': 'Es fehlen {n} Würfel.',
    'geo.cubes.count.hint.tower': 'Jede Zahl ist ein Turm aus Würfeln.',
    'geo.cubes.count.hint.add': 'Zähle alle Zahlen im Bauplan zusammen.',
    'geo.cubes.count.hint.full':
      'Wie viele Würfel hat eine volle Schicht? Wie viele Schichten hat der Quader?',
    'geo.cubes.count.hint.layers': 'Zähle Schicht für Schicht, die unterste zuerst.',
    'geo.cubes.count.hint.under':
      'Die unterste Schicht hat {n} Würfel. Worauf stehen die Würfel oben?',
    'geo.cubes.count.hint.bottom': 'Die unterste Schicht hat {n} Würfel.',
    'geo.cubes.count.feedback.columns':
      'Du hast die Felder gezählt. Jede Zahl sagt, wie viele Würfel dort aufeinander stehen.',
    'geo.cubes.count.feedback.visible':
      'Du hast nur die Würfel gezählt, die du siehst. Kein Würfel schwebt: Worauf stehen die oberen Würfel?',
    'geo.cubes.count.lesson.layers':
      'Zähle Schicht für Schicht. In der untersten Schicht stehen 4 Würfel, darauf 2. Zusammen sind es 6.',
    'geo.cubes.count.lesson.float':
      'Kein Würfel schwebt. Unter jedem Würfel oben steht ein Würfel, auch wenn du ihn nicht siehst.',
    'geo.cubes.count.lesson.practice': 'Jetzt zählst du die Würfel.',
    'geo.cubes.count.lesson.plan-iso':
      'Dieses Würfelgebäude hat 4 Türme. Einige Würfel sind versteckt.',
    'geo.cubes.count.lesson.plan':
      'Der Bauplan zeigt das Gebäude von oben. In jedem Feld steht, wie viele Würfel dort aufeinander stehen. Der dicke Strich ist vorne.',
    'geo.cubes.count.lesson.practice-plan': 'Jetzt rechnest du mit dem Bauplan.',

    'geo.solids.count.prompt.faces': `Wie viele Flächen hat ${DE_THE}?`,
    'geo.solids.count.prompt.edges': `Wie viele Kanten hat ${DE_THE}?`,
    'geo.solids.count.prompt.vertices': `Wie viele Ecken hat ${DE_THE}?`,
    'geo.solids.count.prompt.flat': `Wie viele ebene Flächen hat ${DE_THE}?`,
    'geo.solids.count.prompt.squares': `Wie viele Flächen ${DE_OF} sind Quadrate?`,
    'geo.solids.count.prompt.triangles': `Wie viele Flächen ${DE_OF} sind Dreiecke?`,
    'geo.solids.count.prompt.rectangles': `Wie viele Flächen ${DE_OF} sind Rechtecke?`,
    'geo.solids.count.prompt.length': 'Wie viele Kanten des Quaders sind {length} lang?',
    'geo.solids.count.step.hidden-faces': 'Denk auch an die Flächen hinten und unten.',
    'geo.solids.count.step.hidden': 'Die gestrichelten Linien sind Kanten hinten. Zähle sie mit.',
    'geo.solids.count.step.faces.cube':
      'Vorne und hinten, oben und unten, links und rechts: je ein Quadrat.',
    'geo.solids.count.step.faces.cuboid':
      'Vorne und hinten, oben und unten, links und rechts: je ein Rechteck.',
    'geo.solids.count.step.faces.prism':
      'Vorne und hinten ist je ein Dreieck. Rundherum sind 3 Rechtecke.',
    'geo.solids.count.step.faces.pyramid': 'Unten ist ein Quadrat. Zur Spitze gehen 4 Dreiecke.',
    'geo.solids.count.step.edges.cube': 'Oben 4 Kanten, unten 4 Kanten, an der Seite 4 Kanten.',
    'geo.solids.count.step.edges.cuboid': 'Oben 4 Kanten, unten 4 Kanten, an der Seite 4 Kanten.',
    'geo.solids.count.step.edges.prism': 'Vorne 3 Kanten, hinten 3 Kanten, dazwischen 3 Kanten.',
    'geo.solids.count.step.edges.pyramid': 'Unten 4 Kanten, dazu 4 Kanten zur Spitze.',
    'geo.solids.count.step.vertices.cube': 'Oben 4 Ecken, unten 4 Ecken.',
    'geo.solids.count.step.vertices.cuboid': 'Oben 4 Ecken, unten 4 Ecken.',
    'geo.solids.count.step.vertices.prism': 'Vorne 3 Ecken, hinten 3 Ecken.',
    'geo.solids.count.step.vertices.pyramid': 'Unten 4 Ecken, dazu die Spitze.',
    'geo.solids.count.step.flat.cylinder':
      'Oben und unten ist ein Kreis. Rundherum ist die Fläche gebogen.',
    'geo.solids.count.step.flat.cone': 'Unten ist ein Kreis. Der Rest der Fläche ist gebogen.',
    'geo.solids.count.step.flat.sphere': 'Die Kugel ist überall gebogen.',
    'geo.solids.count.step.directions':
      'Ein Quader hat Kanten in 3 Richtungen: Länge, Breite und Höhe. In jeder Richtung sind 4 Kanten gleich lang.',
    'geo.solids.count.step.result.faces': `${DE_THE_CAP} hat {n} Flächen.`,
    'geo.solids.count.step.result.edges': `${DE_THE_CAP} hat {n} Kanten.`,
    'geo.solids.count.step.result.vertices': `${DE_THE_CAP} hat {n} Ecken.`,
    'geo.solids.count.step.result.flat': `${DE_THE_CAP} hat {n, plural, one {# ebene Fläche} other {# ebene Flächen}}.`,
    'geo.solids.count.step.result.squares':
      '{n, plural, one {# Fläche ist ein Quadrat} other {# Flächen sind Quadrate}}.',
    'geo.solids.count.step.result.triangles':
      '{n, plural, one {# Fläche ist ein Dreieck} other {# Flächen sind Dreiecke}}.',
    'geo.solids.count.step.result.rectangles':
      '{n, plural, one {# Fläche ist ein Rechteck} other {# Flächen sind Rechtecke}}.',
    'geo.solids.count.step.result.length': '{n} Kanten sind {length} lang.',
    'geo.solids.count.hint.faces':
      'Zähle der Reihe nach: vorne, hinten, oben, unten, an den Seiten.',
    'geo.solids.count.hint.edges': 'Eine Kante ist eine Linie, wo zwei Flächen zusammenstossen.',
    'geo.solids.count.hint.vertices': 'Eine Ecke ist ein Punkt, wo Kanten zusammenstossen.',
    'geo.solids.count.hint.hidden':
      'Denk an die Rückseite: Gestrichelte Linien sind Kanten, die du nicht siehst.',
    'geo.solids.count.hint.flat':
      'Eine ebene Fläche ist ganz flach. Darauf kann der Körper stehen.',
    'geo.solids.count.hint.flat.cylinder': 'Schau oben und unten.',
    'geo.solids.count.hint.flat.cone': 'Schau unten und bei der Spitze.',
    'geo.solids.count.hint.flat.sphere': 'Gibt es an der Kugel eine flache Stelle?',
    'geo.solids.count.hint.cube': 'Beim Würfel sind alle Flächen gleich.',
    'geo.solids.count.hint.prism': 'Schau vorne und hinten, dann rundherum.',
    'geo.solids.count.hint.pyramid': 'Schau unten, dann die Flächen bis zur Spitze.',
    'geo.solids.count.hint.parallel': 'Beim Quader sind Kanten in derselben Richtung gleich lang.',
    'geo.solids.count.feedback.visible':
      'Du hast nur gezählt, was vorne zu sehen ist. Die Rückseite gehört auch dazu: Die gestrichelten Linien sind Kanten hinten.',
    'geo.solids.count.feedback.edge-per-face':
      'Du hast jede Kante zweimal gezählt. Jede Kante gehört zu zwei Flächen.',
    'geo.solids.count.feedback.mixed.faces':
      'Gefragt sind die Flächen. Eine Fläche ist ein flaches Stück, keine Linie und kein Punkt.',
    'geo.solids.count.feedback.mixed.edges':
      'Gefragt sind die Kanten. Eine Kante ist eine Linie, eine Ecke ist ein Punkt.',
    'geo.solids.count.feedback.mixed.vertices':
      'Gefragt sind die Ecken. Eine Ecke ist ein Punkt, wo Kanten zusammenstossen.',
    'geo.solids.count.lesson.words':
      'Ein Körper hat Flächen, Kanten und Ecken. Wo zwei Flächen zusammenstossen, ist eine Kante. Wo Kanten zusammenstossen, ist eine Ecke.',
    'geo.solids.count.lesson.touch':
      'Fahre mit dem Finger einer Kante entlang. Zähle beim Würfel: oben 4, unten 4, an der Seite 4. Das sind 12 Kanten.',
    'geo.solids.count.lesson.practice': 'Jetzt zählst du.',

    'geo.nets.yes': 'Ja',
    'geo.nets.no': 'Nein',
    'geo.nets.prompt.yesno': 'Ist das ein Würfelnetz?',
    'geo.nets.prompt.pick': 'Welche Figur ist ein Würfelnetz?',
    'geo.nets.prompt.pick-not': 'Welche Figur ist kein Würfelnetz?',
    'geo.nets.prompt.opposite':
      'Das Netz wird zu einem Würfel gefaltet. Welche Fläche liegt gegenüber von A?',
    'geo.nets.prompt.dice':
      'Das ist das Netz eines Spielwürfels. Welche Zahl gehört auf das Feld mit dem Fragezeichen?',
    'geo.nets.prompt.cuboid':
      'Das ist das Netz eines Quaders. Wie lang ist die Kante mit dem Fragezeichen?',
    'geo.nets.step.base':
      'Nimm ein Quadrat als Boden und klapp die Nachbarn hoch. Jedes Quadrat landet auf einer anderen Seite des Würfels.',
    'geo.nets.step.yes': '{yes}, das ist ein Würfelnetz.',
    'geo.nets.step.no': '{no}, das ist kein Würfelnetz.',
    'geo.nets.step.not.block':
      'Vier Quadrate bilden ein Feld von 2 mal 2. Beim Falten liegen zwei davon aufeinander.',
    'geo.nets.step.not.row':
      'Mehr als 4 Quadrate liegen in einer Reihe. Um den Würfel herum passen nur 4.',
    'geo.nets.step.not.side':
      'Die zwei anderen Quadrate liegen auf derselben Seite der Viererreihe. Beim Falten liegen zwei Flächen aufeinander.',
    'geo.nets.step.not-at.block': '{letter}: Vier Quadrate bilden ein Feld von 2 mal 2.',
    'geo.nets.step.not-at.row': '{letter}: Mehr als 4 Quadrate liegen in einer Reihe.',
    'geo.nets.step.not-at.side':
      '{letter}: Die zwei anderen Quadrate liegen auf derselben Seite der Viererreihe.',
    'geo.nets.step.only': 'Nur {letter} ist ein Würfelnetz.',
    'geo.nets.step.only-not': 'Also ist {letter} kein Würfelnetz.',
    'geo.nets.step.never-touch': 'Gegenüberliegende Flächen berühren sich im Netz nie.',
    'geo.nets.step.row':
      'Zwischen {a} und {b} liegt in einer Reihe genau ein Quadrat. Die beiden äusseren liegen einander gegenüber.',
    'geo.nets.step.fold':
      'Falte im Kopf: Nimm {a} als Boden und klapp die Nachbarn hoch. {b} wird der Deckel.',
    'geo.nets.step.opposite': '{b} liegt gegenüber von A.',
    'geo.nets.step.seven': 'Auf einem Spielwürfel ergeben gegenüberliegende Augen zusammen 7.',
    'geo.nets.step.dice': 'Auf das Feld gehört die {n}.',
    'geo.nets.step.cuboid.fold':
      'Falte das Netz im Kopf. Kanten, die beim Falten aufeinandertreffen, sind gleich lang.',
    'geo.nets.step.cuboid.flap-top':
      'Die rechte Seitenfläche ist so breit, wie die unterste Fläche hoch ist: Diese Kanten treffen aufeinander.',
    'geo.nets.step.cuboid.top-side':
      'Die dritte Fläche von unten ist so hoch, wie die linke Seitenfläche breit ist: Diese Kanten treffen aufeinander.',
    'geo.nets.step.cuboid.back-side':
      'Die oberste Fläche ist so hoch wie die Seitenflächen: Alle Kanten in dieser Richtung sind gleich lang.',
    'geo.nets.step.cuboid.result': 'Die Kante ist {n} cm lang.',
    'geo.nets.hint.rules': 'Suche ein Feld von 2 mal 2 und Reihen mit mehr als 4 Quadraten.',
    'geo.nets.hint.fold': 'Falte im Kopf: Nimm ein Quadrat als Boden und klapp die Nachbarn hoch.',
    'geo.nets.hint.never-touch': 'Gegenüberliegende Flächen berühren sich im Netz nie.',
    'geo.nets.hint.skip': 'Gehe von A aus in einer Reihe und überspringe ein Quadrat.',
    'geo.nets.hint.seven': 'Gegenüberliegende Augen ergeben zusammen 7.',
    'geo.nets.hint.opposite': 'Welches Feld liegt dem Fragezeichen gegenüber?',
    'geo.nets.hint.cuboid.fold': 'Stell dir vor, wie du das Netz zum Quader faltest.',
    'geo.nets.hint.cuboid.meet':
      'Welche Kante trifft beim Falten auf die Kante mit dem Fragezeichen?',
    'geo.nets.feedback.six':
      'Sechs Quadrate reichen nicht immer. Falte im Kopf: Liegen zwei Flächen aufeinander?',
    'geo.nets.feedback.neighbour':
      '{b} stösst an A. Nachbarn teilen eine Kante, gegenüberliegende Flächen berühren sich nie.',
    'geo.nets.feedback.dice':
      'Die {m} liegt neben dem Fragezeichen, nicht gegenüber. Suche zuerst das gegenüberliegende Feld.',
    'geo.nets.lesson.net':
      'Schneidest du einen Würfel an einigen Kanten auf und legst ihn flach hin, bekommst du ein Würfelnetz. Es besteht aus 6 Quadraten.',
    'geo.nets.lesson.fold':
      'Falten im Kopf: Nimm ein Quadrat als Boden. Klapp die Nachbarn hoch. Das Quadrat nach dem nächsten in einer Reihe wird der Deckel: Es liegt dem Boden gegenüber.',
    'geo.nets.lesson.rules':
      'Es gibt 11 verschiedene Würfelnetze. Zwei Regeln helfen: Nie 4 Quadrate in einem Feld von 2 mal 2. Höchstens 4 Quadrate in einer Reihe.',
    'geo.nets.lesson.practice': 'Jetzt du: Ist das ein Würfelnetz?',

    'geo.solids.summary.h-names': 'Die Körper',
    'geo.solids.summary.names':
      'Würfel, Quader, Dreiecksprisma, quadratische Pyramide, Zylinder, Kegel und Kugel sind Körper. Kugel, Zylinder und Kegel können rollen. Die anderen haben nur ebene Flächen.',
    'geo.solids.summary.cuboid': 'Ein Quader. Die gestrichelten Linien sind Kanten hinten.',
    'geo.solids.summary.h-cubes': 'Würfelgebäude',
    'geo.solids.summary.cubes':
      'Zähle Schicht für Schicht, oder zähle die Zahlen im Bauplan zusammen. Kein Würfel schwebt.',
    'geo.solids.summary.h-count': 'Flächen, Kanten, Ecken',
    'geo.solids.summary.count':
      'Würfel und Quader: 6 Flächen, 12 Kanten, 8 Ecken. Dreiecksprisma: 5 Flächen, 9 Kanten, 6 Ecken. Quadratische Pyramide: 5 Flächen, 8 Kanten, 5 Ecken.',
    'geo.solids.summary.edges':
      'Kanten zählen: oben 4, unten 4, an der Seite 4. So zählst du jede Kante genau einmal.',
    'geo.solids.summary.h-nets': 'Würfelnetze',
    'geo.solids.summary.nets':
      'Ein Würfelnetz hat 6 Quadrate: nie ein Feld von 2 mal 2, höchstens 4 in einer Reihe. In einer Reihe von drei liegen die beiden äusseren Quadrate einander gegenüber. Auf dem Spielwürfel ergeben gegenüberliegende Augen 7.',
    'geo.solids.summary.word.face': 'Fläche',
    'geo.solids.summary.meaning.face':
      'Ein ebenes oder gebogenes Stück der Oberfläche eines Körpers.',
    'geo.solids.summary.word.edge': 'Kante',
    'geo.solids.summary.meaning.edge': 'Eine Linie, wo zwei Flächen zusammenstossen.',
    'geo.solids.summary.word.vertex': 'Ecke',
    'geo.solids.summary.meaning.vertex': 'Ein Punkt, wo Kanten zusammenstossen.',
    'geo.solids.summary.word.net': 'Netz',
    'geo.solids.summary.meaning.net': 'Eine flache Figur, die sich zum Körper falten lässt.',
    'geo.solids.summary.word.plan': 'Bauplan',
    'geo.solids.summary.meaning.plan':
      'Das Würfelgebäude von oben, mit der Zahl der Würfel in jedem Feld.',

    'geo.solids.use.dice.who': 'Ein Kind, das einen Spielwürfel bastelt',
    'geo.solids.use.dice.said':
      'Für das Leiterlispiel bastelt es einen Spielwürfel aus Karton. Damit er stimmt, liegen sich 1 und 6, 2 und 5, 3 und 4 gegenüber: zusammen immer 7.',
    'geo.solids.use.pallet.who': 'Eine Logistikerin EFZ',
    'geo.solids.use.pallet.said':
      'Sie stapelt gleiche Schachteln auf eine Palette: 4 mal 3 Schachteln in einer Schicht, 5 Schichten hoch. Sie zählt Schicht für Schicht: {eq} Schachteln.',
    'geo.solids.use.pallet.layers': 'Schichten',
    'geo.solids.use.pallet.boxes': 'Schachteln',
    'geo.solids.use.packaging.who': 'Ein Verpackungstechnologe EFZ',
    'geo.solids.use.packaging.said':
      'Er zeichnet das flache Netz einer Kartonschachtel. Es muss sich ohne Überlappung falten lassen und bekommt Klebelaschen.',
    'geo.solids.use.wall.who': 'Eine Maurerin EFZ',
    'geo.solids.use.wall.said':
      'Sie baut eine Mauer Schicht für Schicht, wie ein Würfelgebäude: 12 Steine in einer Schicht, 8 Schichten. Das sind {eq} Steine.',
  },
  'fr-CH': {
    'geo.solids.word.cube': 'cube',
    'geo.solids.word.cuboid': 'pavé',
    'geo.solids.word.prism': 'prisme à base triangulaire',
    'geo.solids.word.pyramid': 'pyramide',
    'geo.solids.word.cylinder': 'cylindre',
    'geo.solids.word.cone': 'cône',
    'geo.solids.word.sphere': 'boule',
    'geo.solids.word.square': 'carré',
    'geo.solids.word.rectangle': 'rectangle',
    'geo.solids.word.circle': 'cercle',
    'geo.solids.word.triangle': 'triangle',
    'geo.solids.unit.cm': 'cm',

    'geo.solids.name.prompt.picture': 'Comment s’appelle ce solide\u202f?',
    'geo.solids.name.prompt.object':
      'Quel solide ressemble à {object, select, can {une boîte de conserve} candle {une bougie} ball {un ballon} orange {une orange} marble {une bille} die {un dé} shoebox {une boîte à chaussures} brick {une brique} znueniBox {une boîte à goûter} cornet {un cornet de glace} partyHat {un chapeau de fête} tent {une tente} other {une boîte de chocolat aux bouts triangulaires}}\u202f?',
    'geo.solids.name.prompt.rolls': 'Quel solide peut rouler\u202f?',
    'geo.solids.name.prompt.flat': 'Quel solide a seulement des faces planes\u202f?',
    'geo.solids.name.step.cube': 'Il ne peut pas rouler. Il a 6 carrés pareils.',
    'geo.solids.name.step.cuboid': 'Il ne peut pas rouler. Il a 6 rectangles.',
    'geo.solids.name.step.prism': 'Il ne peut pas rouler. Devant et derrière, il y a un triangle.',
    'geo.solids.name.step.pyramid':
      'Il ne peut pas rouler. En bas, un carré\u202f; en haut, une pointe.',
    'geo.solids.name.step.cylinder': 'Il peut rouler. En haut et en bas, il y a un cercle.',
    'geo.solids.name.step.cone': 'Il peut rouler. En bas, un cercle\u202f; en haut, une pointe.',
    'geo.solids.name.step.sphere': 'Il peut rouler. Il est rond partout.',
    'geo.solids.name.step.name': 'Ce solide s’appelle {name}.',
    'geo.solids.name.step.object':
      '{object, select, can {Une boîte de conserve a la forme d’un cylindre.} candle {Une bougie a la forme d’un cylindre.} ball {Un ballon a la forme d’une boule.} orange {Une orange a la forme d’une boule.} marble {Une bille a la forme d’une boule.} die {Un dé a la forme d’un cube.} shoebox {Une boîte à chaussures a la forme d’un pavé.} brick {Une brique a la forme d’un pavé.} znueniBox {Une boîte à goûter a la forme d’un pavé.} cornet {Un cornet de glace a la forme d’un cône.} partyHat {Un chapeau de fête a la forme d’un cône.} tent {Une tente a la forme d’un prisme à base triangulaire.} other {La boîte de chocolat a la forme d’un prisme à base triangulaire.}}',
    'geo.solids.name.step.rolls':
      'La boule, le cylindre et le cône sont ronds. Ils peuvent rouler.',
    'geo.solids.name.step.flat':
      'Le cube, le pavé, le prisme et la pyramide ont seulement des faces planes.',
    'geo.solids.name.step.only': 'La réponse est\u00a0: {name}.',
    'geo.solids.name.hint.roll': 'Peut-il rouler\u202f? Regarde les faces.',
    'geo.solids.name.hint.cube': 'Toutes les faces sont-elles des carrés pareils\u202f?',
    'geo.solids.name.hint.cuboid':
      'Les faces sont des rectangles. Sont-elles toutes pareilles\u202f?',
    'geo.solids.name.hint.prism': 'Regarde devant et derrière. Quelle forme vois-tu\u202f?',
    'geo.solids.name.hint.pyramid': 'En bas, il y a un carré. En haut, une pointe.',
    'geo.solids.name.hint.cylinder': 'Un cercle en haut, un cercle en bas.',
    'geo.solids.name.hint.cone': 'En bas, il y a un cercle. En haut, une pointe.',
    'geo.solids.name.hint.sphere': 'Il est rond partout.',
    'geo.solids.name.hint.try': 'Imagine que tu pousses le solide.',
    'geo.solids.name.hint.rolls': 'Un solide avec une face ronde peut rouler.',
    'geo.solids.name.hint.flat': 'Une face plane est toute plate, pas courbée.',
    'geo.solids.name.feedback.flat':
      'Un {flat} est plat comme du papier. Le solide n’est pas plat.',
    'geo.solids.name.feedback.cube':
      'Toutes les faces sont des carrés pareils. Ce solide s’appelle cube.',
    'geo.solids.name.feedback.cuboid':
      'Regarde bien\u00a0: toutes les faces ne sont pas des carrés.',
    'geo.solids.name.feedback.cone': 'Une pyramide a des arêtes. Ce solide est rond en bas.',
    'geo.solids.name.feedback.pyramid': 'Un cône est rond en bas. Ce solide a des arêtes.',
    'geo.solids.name.lesson.roll':
      'Un solide peut rouler ou non. La boule, le cylindre et le cône ont une face courbée. Ils peuvent rouler.',
    'geo.solids.name.lesson.faces':
      'Regarde les faces. Le cube a 6 carrés pareils. Un carré est plat. Le cube, tu peux le prendre dans ta main.',
    'geo.solids.name.lesson.practice': 'À toi\u00a0: comment s’appelle ce solide\u202f?',

    'geo.cubes.count.prompt.iso': 'Combien de cubes a cette construction\u202f?',
    'geo.cubes.count.prompt.hidden':
      'Aucun cube ne flotte. Combien de cubes a cette construction\u202f?',
    'geo.cubes.count.prompt.plan':
      'Voici le plan d’une construction de cubes. Combien de cubes faut-il\u202f?',
    'geo.cubes.count.prompt.missing':
      'La construction doit devenir un pavé\u00a0: {cols} cubes de long, {rows} cubes de large et {height} cubes de haut. Combien de cubes manque-t-il encore\u202f?',
    'geo.cubes.count.step.layer':
      '{layer, plural, =1 {Couche du bas} other {Couche #}}\u00a0: {count} cubes.',
    'geo.cubes.count.step.sum': 'En tout, il y a {n} cubes.',
    'geo.cubes.count.step.towers':
      'Chaque nombre du plan est une tour. Il dit combien de cubes sont empilés à cet endroit.',
    'geo.cubes.count.step.under':
      'Aucun cube ne flotte\u00a0: sous chaque cube, il y a un cube, même si tu ne le vois pas. Le plan montre les tours vues d’en haut.',
    'geo.cubes.count.step.full': 'Le pavé entier a {n} cubes.',
    'geo.cubes.count.step.there': 'La construction a déjà {n} cubes.',
    'geo.cubes.count.step.missing': 'Il manque {n} cubes.',
    'geo.cubes.count.hint.tower': 'Chaque nombre est une tour de cubes.',
    'geo.cubes.count.hint.add': 'Additionne tous les nombres du plan.',
    'geo.cubes.count.hint.full':
      'Combien de cubes a une couche pleine\u202f? Combien de couches a le pavé\u202f?',
    'geo.cubes.count.hint.layers': 'Compte couche par couche, en commençant par celle du bas.',
    'geo.cubes.count.hint.under':
      'La couche du bas a {n} cubes. Sur quoi sont posés les cubes du haut\u202f?',
    'geo.cubes.count.hint.bottom': 'La couche du bas a {n} cubes.',
    'geo.cubes.count.feedback.columns':
      'Tu as compté les cases. Chaque nombre dit combien de cubes sont empilés à cet endroit.',
    'geo.cubes.count.feedback.visible':
      'Tu as compté seulement les cubes que tu vois. Aucun cube ne flotte\u00a0: sur quoi sont posés les cubes du haut\u202f?',
    'geo.cubes.count.lesson.layers':
      'Compte couche par couche. Dans la couche du bas, il y a 4 cubes, dessus 2. En tout, cela fait 6.',
    'geo.cubes.count.lesson.float':
      'Aucun cube ne flotte. Sous chaque cube du haut, il y a un cube, même si tu ne le vois pas.',
    'geo.cubes.count.lesson.practice': 'À toi de compter les cubes.',
    'geo.cubes.count.lesson.plan-iso':
      'Cette construction de cubes a 4 tours. Certains cubes sont cachés.',
    'geo.cubes.count.lesson.plan':
      'Le plan de construction montre la construction vue d’en haut. Dans chaque case, il est écrit combien de cubes sont empilés à cet endroit. Le trait épais est devant.',
    'geo.cubes.count.lesson.practice-plan': 'À toi de calculer avec le plan.',

    'geo.solids.count.prompt.faces': `Combien de faces a ${FR_THE}\u202f?`,
    'geo.solids.count.prompt.edges': `Combien d’arêtes a ${FR_THE}\u202f?`,
    'geo.solids.count.prompt.vertices': `Combien de sommets a ${FR_THE}\u202f?`,
    'geo.solids.count.prompt.flat': `Combien de faces planes a ${FR_THE}\u202f?`,
    'geo.solids.count.prompt.squares': `Combien de faces ${FR_OF} sont des carrés\u202f?`,
    'geo.solids.count.prompt.triangles': `Combien de faces ${FR_OF} sont des triangles\u202f?`,
    'geo.solids.count.prompt.rectangles': `Combien de faces ${FR_OF} sont des rectangles\u202f?`,
    'geo.solids.count.prompt.length': 'Combien d’arêtes du pavé mesurent {length}\u202f?',
    'geo.solids.count.step.hidden-faces': 'Pense aussi aux faces derrière et en dessous.',
    'geo.solids.count.step.hidden':
      'Les traits pointillés sont des arêtes derrière. Compte-les aussi.',
    'geo.solids.count.step.faces.cube':
      'Devant et derrière, en haut et en bas, à gauche et à droite\u00a0: un carré chaque fois.',
    'geo.solids.count.step.faces.cuboid':
      'Devant et derrière, en haut et en bas, à gauche et à droite\u00a0: un rectangle chaque fois.',
    'geo.solids.count.step.faces.prism':
      'Devant et derrière, il y a un triangle. Tout autour, il y a 3 rectangles.',
    'geo.solids.count.step.faces.pyramid':
      'En bas, il y a un carré. Vers la pointe montent 4 triangles.',
    'geo.solids.count.step.edges.cube':
      'En haut 4 arêtes, en bas 4 arêtes, sur les côtés 4 arêtes.',
    'geo.solids.count.step.edges.cuboid':
      'En haut 4 arêtes, en bas 4 arêtes, sur les côtés 4 arêtes.',
    'geo.solids.count.step.edges.prism':
      'Devant 3 arêtes, derrière 3 arêtes, entre les deux 3 arêtes.',
    'geo.solids.count.step.edges.pyramid': 'En bas 4 arêtes, plus 4 arêtes vers la pointe.',
    'geo.solids.count.step.vertices.cube': 'En haut 4 sommets, en bas 4 sommets.',
    'geo.solids.count.step.vertices.cuboid': 'En haut 4 sommets, en bas 4 sommets.',
    'geo.solids.count.step.vertices.prism': 'Devant 3 sommets, derrière 3 sommets.',
    'geo.solids.count.step.vertices.pyramid': 'En bas 4 sommets, plus la pointe.',
    'geo.solids.count.step.flat.cylinder':
      'En haut et en bas, il y a un cercle. Tout autour, la face est courbée.',
    'geo.solids.count.step.flat.cone': 'En bas, il y a un cercle. Le reste de la face est courbé.',
    'geo.solids.count.step.flat.sphere': 'La boule est courbée partout.',
    'geo.solids.count.step.directions':
      'Un pavé a des arêtes dans 3 directions\u00a0: longueur, largeur et hauteur. Dans chaque direction, 4 arêtes ont la même longueur.',
    'geo.solids.count.step.result.faces': `${FR_THE_CAP} a {n} faces.`,
    'geo.solids.count.step.result.edges': `${FR_THE_CAP} a {n} arêtes.`,
    'geo.solids.count.step.result.vertices': `${FR_THE_CAP} a {n} sommets.`,
    'geo.solids.count.step.result.flat': `${FR_THE_CAP} a {n, plural, one {# face plane} other {# faces planes}}.`,
    'geo.solids.count.step.result.squares':
      '{n, plural, one {# face est un carré} other {# faces sont des carrés}}.',
    'geo.solids.count.step.result.triangles':
      '{n, plural, one {# face est un triangle} other {# faces sont des triangles}}.',
    'geo.solids.count.step.result.rectangles':
      '{n, plural, one {# face est un rectangle} other {# faces sont des rectangles}}.',
    'geo.solids.count.step.result.length': '{n} arêtes mesurent {length}.',
    'geo.solids.count.hint.faces':
      'Compte dans l’ordre\u00a0: devant, derrière, en haut, en bas, sur les côtés.',
    'geo.solids.count.hint.edges': 'Une arête est une ligne où deux faces se touchent.',
    'geo.solids.count.hint.vertices': 'Un sommet est un point où des arêtes se touchent.',
    'geo.solids.count.hint.hidden':
      'Pense à l’arrière\u00a0: les traits pointillés sont des arêtes que tu ne vois pas.',
    'geo.solids.count.hint.flat':
      'Une face plane est toute plate. Le solide peut tenir debout dessus.',
    'geo.solids.count.hint.flat.cylinder': 'Regarde en haut et en bas.',
    'geo.solids.count.hint.flat.cone': 'Regarde en bas et à la pointe.',
    'geo.solids.count.hint.flat.sphere': 'La boule a-t-elle un endroit plat\u202f?',
    'geo.solids.count.hint.cube': 'Dans le cube, toutes les faces sont pareilles.',
    'geo.solids.count.hint.prism': 'Regarde devant et derrière, puis tout autour.',
    'geo.solids.count.hint.pyramid': 'Regarde en bas, puis les faces jusqu’à la pointe.',
    'geo.solids.count.hint.parallel':
      'Dans le pavé, les arêtes de même direction ont la même longueur.',
    'geo.solids.count.feedback.visible':
      'Tu as compté seulement ce qu’on voit devant. L’arrière compte aussi\u00a0: les traits pointillés sont des arêtes derrière.',
    'geo.solids.count.feedback.edge-per-face':
      'Tu as compté chaque arête deux fois. Chaque arête appartient à deux faces.',
    'geo.solids.count.feedback.mixed.faces':
      'On demande les faces. Une face est un morceau plat, pas une ligne ni un point.',
    'geo.solids.count.feedback.mixed.edges':
      'On demande les arêtes. Une arête est une ligne, un sommet est un point.',
    'geo.solids.count.feedback.mixed.vertices':
      'On demande les sommets. Un sommet est un point où des arêtes se touchent.',
    'geo.solids.count.lesson.words':
      'Un solide a des faces, des arêtes et des sommets. Là où deux faces se touchent, il y a une arête. Là où des arêtes se touchent, il y a un sommet.',
    'geo.solids.count.lesson.touch':
      'Suis une arête avec ton doigt. Compte sur le cube\u00a0: en haut 4, en bas 4, sur les côtés 4. Cela fait 12 arêtes.',
    'geo.solids.count.lesson.practice': 'À toi de compter.',

    'geo.nets.yes': 'Oui',
    'geo.nets.no': 'Non',
    'geo.nets.prompt.yesno': 'Est-ce un patron de cube\u202f?',
    'geo.nets.prompt.pick': 'Quelle figure est un patron de cube\u202f?',
    'geo.nets.prompt.pick-not': 'Quelle figure n’est pas un patron de cube\u202f?',
    'geo.nets.prompt.opposite':
      'On plie le patron pour faire un cube. Quelle face est en face de A\u202f?',
    'geo.nets.prompt.dice':
      'Voici le patron d’un dé. Quel nombre va sur la case avec le point d’interrogation\u202f?',
    'geo.nets.prompt.cuboid':
      'Voici le patron d’un pavé. Quelle est la longueur de l’arête avec le point d’interrogation\u202f?',
    'geo.nets.step.base':
      'Prends un carré comme fond et relève ses voisins. Chaque carré arrive sur une autre face du cube.',
    'geo.nets.step.yes': '{yes}, c’est un patron de cube.',
    'geo.nets.step.no': '{no}, ce n’est pas un patron de cube.',
    'geo.nets.step.not.block':
      'Quatre carrés forment un bloc de 2 sur 2. En pliant, deux d’entre eux se superposent.',
    'geo.nets.step.not.row': 'Plus de 4 carrés sont alignés. Autour du cube, il n’en tient que 4.',
    'geo.nets.step.not.side':
      'Les deux autres carrés sont du même côté de la rangée de quatre. En pliant, deux faces se superposent.',
    'geo.nets.step.not-at.block': '{letter}\u00a0: quatre carrés forment un bloc de 2 sur 2.',
    'geo.nets.step.not-at.row': '{letter}\u00a0: plus de 4 carrés sont alignés.',
    'geo.nets.step.not-at.side':
      '{letter}\u00a0: les deux autres carrés sont du même côté de la rangée de quatre.',
    'geo.nets.step.only': 'Seul {letter} est un patron de cube.',
    'geo.nets.step.only-not': 'Donc {letter} n’est pas un patron de cube.',
    'geo.nets.step.never-touch': 'Dans le patron, deux faces opposées ne se touchent jamais.',
    'geo.nets.step.row':
      'Entre {a} et {b}, il y a exactement un carré dans la rangée. Les deux carrés extérieurs sont opposés.',
    'geo.nets.step.fold':
      'Plie dans ta tête\u00a0: prends {a} comme fond et relève ses voisins. {b} devient le couvercle.',
    'geo.nets.step.opposite': '{b} est en face de A.',
    'geo.nets.step.seven': 'Sur un dé, les points de deux faces opposées font 7 ensemble.',
    'geo.nets.step.dice': 'Sur la case va le {n}.',
    'geo.nets.step.cuboid.fold':
      'Plie le patron dans ta tête. Les arêtes qui se rejoignent en pliant ont la même longueur.',
    'geo.nets.step.cuboid.flap-top':
      'La face de droite est aussi large que la face du bas est haute\u00a0: ces arêtes se rejoignent.',
    'geo.nets.step.cuboid.top-side':
      'La troisième face depuis le bas est aussi haute que la face de gauche est large\u00a0: ces arêtes se rejoignent.',
    'geo.nets.step.cuboid.back-side':
      'La face du haut est aussi haute que les faces latérales\u00a0: toutes les arêtes dans cette direction ont la même longueur.',
    'geo.nets.step.cuboid.result': 'L’arête mesure {n} cm.',
    'geo.nets.hint.rules': 'Cherche un bloc de 2 sur 2 et des rangées de plus de 4 carrés.',
    'geo.nets.hint.fold':
      'Plie dans ta tête\u00a0: prends un carré comme fond et relève ses voisins.',
    'geo.nets.hint.never-touch': 'Dans le patron, deux faces opposées ne se touchent jamais.',
    'geo.nets.hint.skip': 'Pars de A dans une rangée et saute un carré.',
    'geo.nets.hint.seven': 'Les points de deux faces opposées font 7 ensemble.',
    'geo.nets.hint.opposite': 'Quelle case est en face du point d’interrogation\u202f?',
    'geo.nets.hint.cuboid.fold': 'Imagine comment tu plies le patron pour faire le pavé.',
    'geo.nets.hint.cuboid.meet':
      'Quelle arête rejoint l’arête avec le point d’interrogation en pliant\u202f?',
    'geo.nets.feedback.six':
      'Six carrés ne suffisent pas toujours. Plie dans ta tête\u00a0: deux faces se superposent-elles\u202f?',
    'geo.nets.feedback.neighbour':
      '{b} touche A. Des voisins partagent une arête\u202f; des faces opposées ne se touchent jamais.',
    'geo.nets.feedback.dice':
      'Le {m} est à côté du point d’interrogation, pas en face. Cherche d’abord la case opposée.',
    'geo.nets.lesson.net':
      'Si tu découpes un cube le long de quelques arêtes et que tu le poses à plat, tu obtiens un patron de cube. Il est fait de 6 carrés.',
    'geo.nets.lesson.fold':
      'Plier dans ta tête\u00a0: prends un carré comme fond. Relève ses voisins. Dans une rangée, le carré d’après le suivant devient le couvercle\u00a0: il est en face du fond.',
    'geo.nets.lesson.rules':
      'Il y a 11 patrons de cube différents. Deux règles aident\u00a0: jamais 4 carrés en bloc de 2 sur 2. Au plus 4 carrés dans une rangée.',
    'geo.nets.lesson.practice': 'À toi\u00a0: est-ce un patron de cube\u202f?',

    'geo.solids.summary.h-names': 'Les solides',
    'geo.solids.summary.names':
      'Le cube, le pavé, le prisme à base triangulaire, la pyramide à base carrée, le cylindre, le cône et la boule sont des solides. La boule, le cylindre et le cône peuvent rouler. Les autres ont seulement des faces planes.',
    'geo.solids.summary.cuboid': 'Un pavé. Les traits pointillés sont des arêtes derrière.',
    'geo.solids.summary.h-cubes': 'Constructions de cubes',
    'geo.solids.summary.cubes':
      'Compte couche par couche, ou additionne les nombres du plan. Aucun cube ne flotte.',
    'geo.solids.summary.h-count': 'Faces, arêtes, sommets',
    'geo.solids.summary.count':
      'Cube et pavé\u00a0: 6 faces, 12 arêtes, 8 sommets. Prisme à base triangulaire\u00a0: 5 faces, 9 arêtes, 6 sommets. Pyramide à base carrée\u00a0: 5 faces, 8 arêtes, 5 sommets.',
    'geo.solids.summary.edges':
      'Compter les arêtes\u00a0: en haut 4, en bas 4, sur les côtés 4. Ainsi, tu comptes chaque arête une seule fois.',
    'geo.solids.summary.h-nets': 'Patrons de cube',
    'geo.solids.summary.nets':
      'Un patron de cube a 6 carrés\u00a0: jamais de bloc de 2 sur 2, au plus 4 dans une rangée. Dans une rangée de trois, les deux carrés extérieurs sont opposés. Sur un dé, deux faces opposées font 7 points.',
    'geo.solids.summary.word.face': 'face',
    'geo.solids.summary.meaning.face': 'Un morceau plan ou courbé de la surface d’un solide.',
    'geo.solids.summary.word.edge': 'arête',
    'geo.solids.summary.meaning.edge': 'Une ligne où deux faces se touchent.',
    'geo.solids.summary.word.vertex': 'sommet',
    'geo.solids.summary.meaning.vertex': 'Un point où des arêtes se touchent.',
    'geo.solids.summary.word.net': 'patron',
    'geo.solids.summary.meaning.net': 'Une figure plate qu’on peut plier pour obtenir le solide.',
    'geo.solids.summary.word.plan': 'plan de construction',
    'geo.solids.summary.meaning.plan':
      'La construction de cubes vue d’en haut, avec le nombre de cubes dans chaque case.',

    'geo.solids.use.dice.who': 'Un enfant qui bricole un dé',
    'geo.solids.use.dice.said':
      'Pour le jeu de l’échelle, il bricole un dé en carton. Pour qu’il soit juste, 1 et 6, 2 et 5, 3 et 4 sont opposés\u00a0: toujours 7 ensemble.',
    'geo.solids.use.pallet.who': 'Une logisticienne CFC',
    'geo.solids.use.pallet.said':
      'Elle empile des cartons identiques sur une palette\u00a0: 4 fois 3 cartons par couche, 5 couches de haut. Elle compte couche par couche\u00a0: {eq} cartons.',
    'geo.solids.use.pallet.layers': 'Couches',
    'geo.solids.use.pallet.boxes': 'Cartons',
    'geo.solids.use.packaging.who': 'Un technologue en emballage CFC',
    'geo.solids.use.packaging.said':
      'Il dessine le patron à plat d’une boîte en carton. Il doit se plier sans chevauchement et reçoit des languettes à coller.',
    'geo.solids.use.wall.who': 'Une maçonne CFC',
    'geo.solids.use.wall.said':
      'Elle construit un mur couche par couche, comme une construction de cubes\u00a0: 12 briques par couche, 8 couches. Cela fait {eq} briques.',
  },
  'it-CH': {
    'geo.solids.word.cube': 'cubo',
    'geo.solids.word.cuboid': 'parallelepipedo',
    'geo.solids.word.prism': 'prisma triangolare',
    'geo.solids.word.pyramid': 'piramide',
    'geo.solids.word.cylinder': 'cilindro',
    'geo.solids.word.cone': 'cono',
    'geo.solids.word.sphere': 'sfera',
    'geo.solids.word.square': 'quadrato',
    'geo.solids.word.rectangle': 'rettangolo',
    'geo.solids.word.circle': 'cerchio',
    'geo.solids.word.triangle': 'triangolo',
    'geo.solids.unit.cm': 'cm',

    'geo.solids.name.prompt.picture': 'Come si chiama il solido?',
    'geo.solids.name.prompt.object':
      'Quale solido assomiglia a {object, select, can {una lattina} candle {una candela} ball {un pallone} orange {un’arancia} marble {una biglia} die {un dado} shoebox {una scatola da scarpe} brick {un mattone} znueniBox {una scatola per la merenda} cornet {un cono gelato} partyHat {un cappellino da festa} tent {una tenda} other {una scatola di cioccolato con le estremità triangolari}}?',
    'geo.solids.name.prompt.rolls': 'Quale solido può rotolare?',
    'geo.solids.name.prompt.flat': 'Quale solido ha solo facce piane?',
    'geo.solids.name.step.cube': 'Non può rotolare. Ha 6 quadrati uguali.',
    'geo.solids.name.step.cuboid': 'Non può rotolare. Ha 6 rettangoli.',
    'geo.solids.name.step.prism': 'Non può rotolare. Davanti e dietro c’è un triangolo.',
    'geo.solids.name.step.pyramid': 'Non può rotolare. Sotto c’è un quadrato, sopra una punta.',
    'geo.solids.name.step.cylinder': 'Può rotolare. Sopra e sotto c’è un cerchio.',
    'geo.solids.name.step.cone': 'Può rotolare. Sotto c’è un cerchio, sopra una punta.',
    'geo.solids.name.step.sphere': 'Può rotolare. È rotondo dappertutto.',
    'geo.solids.name.step.name': 'Il solido si chiama {name}.',
    'geo.solids.name.step.object':
      '{object, select, can {Una lattina ha la forma di un cilindro.} candle {Una candela ha la forma di un cilindro.} ball {Un pallone ha la forma di una sfera.} orange {Un’arancia ha la forma di una sfera.} marble {Una biglia ha la forma di una sfera.} die {Un dado ha la forma di un cubo.} shoebox {Una scatola da scarpe ha la forma di un parallelepipedo.} brick {Un mattone ha la forma di un parallelepipedo.} znueniBox {Una scatola per la merenda ha la forma di un parallelepipedo.} cornet {Un cono gelato ha la forma di un cono.} partyHat {Un cappellino da festa ha la forma di un cono.} tent {Una tenda ha la forma di un prisma triangolare.} other {La scatola di cioccolato ha la forma di un prisma triangolare.}}',
    'geo.solids.name.step.rolls': 'Sfera, cilindro e cono sono rotondi. Possono rotolare.',
    'geo.solids.name.step.flat': 'Cubo, parallelepipedo, prisma e piramide hanno solo facce piane.',
    'geo.solids.name.step.only': 'La risposta è: {name}.',
    'geo.solids.name.hint.roll': 'Può rotolare? Guarda le facce.',
    'geo.solids.name.hint.cube': 'Tutte le facce sono quadrati uguali?',
    'geo.solids.name.hint.cuboid': 'Le facce sono rettangoli. Sono tutte uguali?',
    'geo.solids.name.hint.prism': 'Guarda davanti e dietro. Che forma vedi?',
    'geo.solids.name.hint.pyramid': 'Sotto c’è un quadrato. Sopra c’è una punta.',
    'geo.solids.name.hint.cylinder': 'Sopra e sotto c’è un cerchio.',
    'geo.solids.name.hint.cone': 'Sotto c’è un cerchio. Sopra c’è una punta.',
    'geo.solids.name.hint.sphere': 'È rotondo dappertutto.',
    'geo.solids.name.hint.try': 'Immagina di spingere il solido.',
    'geo.solids.name.hint.rolls': 'Un solido con una faccia rotonda può rotolare.',
    'geo.solids.name.hint.flat': 'Una faccia piana è tutta piatta, non curva.',
    'geo.solids.name.feedback.flat': 'Un {flat} è piatto come la carta. Il solido non è piatto.',
    'geo.solids.name.feedback.cube':
      'Tutte le facce sono quadrati uguali. Questo solido si chiama cubo.',
    'geo.solids.name.feedback.cuboid': 'Guarda bene: non tutte le facce sono quadrati.',
    'geo.solids.name.feedback.cone': 'Una piramide ha spigoli. Questo solido sotto è rotondo.',
    'geo.solids.name.feedback.pyramid': 'Un cono sotto è rotondo. Questo solido ha spigoli.',
    'geo.solids.name.lesson.roll':
      'Un solido può rotolare o no. Sfera, cilindro e cono hanno una faccia curva. Possono rotolare.',
    'geo.solids.name.lesson.faces':
      'Guarda le facce. Il cubo ha 6 quadrati uguali. Un quadrato è piatto. Il cubo lo puoi prendere in mano.',
    'geo.solids.name.lesson.practice': 'Tocca a te: come si chiama il solido?',

    'geo.cubes.count.prompt.iso': 'Quanti cubi ha la costruzione?',
    'geo.cubes.count.prompt.hidden':
      'Nessun cubo galleggia nell’aria. Quanti cubi ha la costruzione?',
    'geo.cubes.count.prompt.plan':
      'Questa è la pianta di una costruzione di cubi. Quanti cubi servono?',
    'geo.cubes.count.prompt.missing':
      'La costruzione deve diventare un parallelepipedo: {cols} cubi di lunghezza, {rows} cubi di larghezza e {height} cubi di altezza. Quanti cubi mancano ancora?',
    'geo.cubes.count.step.layer':
      '{layer, plural, =1 {Strato più basso} other {Strato #}}: {count} cubi.',
    'geo.cubes.count.step.sum': 'In tutto sono {n} cubi.',
    'geo.cubes.count.step.towers':
      'Ogni numero nella pianta è una torre. Dice quanti cubi ci sono uno sopra l’altro.',
    'geo.cubes.count.step.under':
      'Nessun cubo galleggia nell’aria: sotto ogni cubo c’è un cubo, anche se non lo vedi. La pianta mostra le torri dall’alto.',
    'geo.cubes.count.step.full': 'Il parallelepipedo intero ha {n} cubi.',
    'geo.cubes.count.step.there': 'Nella costruzione ci sono già {n} cubi.',
    'geo.cubes.count.step.missing': 'Mancano {n} cubi.',
    'geo.cubes.count.hint.tower': 'Ogni numero è una torre di cubi.',
    'geo.cubes.count.hint.add': 'Somma tutti i numeri della pianta.',
    'geo.cubes.count.hint.full':
      'Quanti cubi ha uno strato pieno? Quanti strati ha il parallelepipedo?',
    'geo.cubes.count.hint.layers': 'Conta strato per strato, prima quello più basso.',
    'geo.cubes.count.hint.under':
      'Lo strato più basso ha {n} cubi. Su che cosa poggiano i cubi in alto?',
    'geo.cubes.count.hint.bottom': 'Lo strato più basso ha {n} cubi.',
    'geo.cubes.count.feedback.columns':
      'Hai contato le caselle. Ogni numero dice quanti cubi ci sono uno sopra l’altro.',
    'geo.cubes.count.feedback.visible':
      'Hai contato solo i cubi che vedi. Nessun cubo galleggia nell’aria: su che cosa poggiano i cubi in alto?',
    'geo.cubes.count.lesson.layers':
      'Conta strato per strato. Nello strato più basso ci sono 4 cubi, sopra 2. In tutto sono 6.',
    'geo.cubes.count.lesson.float':
      'Nessun cubo galleggia nell’aria. Sotto ogni cubo in alto c’è un cubo, anche se non lo vedi.',
    'geo.cubes.count.lesson.practice': 'Ora conti tu i cubi.',
    'geo.cubes.count.lesson.plan-iso':
      'Questa costruzione di cubi ha 4 torri. Alcuni cubi sono nascosti.',
    'geo.cubes.count.lesson.plan':
      'La pianta mostra la costruzione dall’alto. In ogni casella c’è scritto quanti cubi ci sono uno sopra l’altro. La linea spessa è davanti.',
    'geo.cubes.count.lesson.practice-plan': 'Ora calcoli tu con la pianta.',

    'geo.solids.count.prompt.faces': `Quante facce ha ${IT_THE}?`,
    'geo.solids.count.prompt.edges': `Quanti spigoli ha ${IT_THE}?`,
    'geo.solids.count.prompt.vertices': `Quanti vertici ha ${IT_THE}?`,
    'geo.solids.count.prompt.flat': `Quante facce piane ha ${IT_THE}?`,
    'geo.solids.count.prompt.squares': `Quante facce ${IT_OF} sono quadrati?`,
    'geo.solids.count.prompt.triangles': `Quante facce ${IT_OF} sono triangoli?`,
    'geo.solids.count.prompt.rectangles': `Quante facce ${IT_OF} sono rettangoli?`,
    'geo.solids.count.prompt.length': 'Quanti spigoli del parallelepipedo sono lunghi {length}?',
    'geo.solids.count.step.hidden-faces': 'Pensa anche alle facce dietro e sotto.',
    'geo.solids.count.step.hidden': 'Le linee tratteggiate sono spigoli dietro. Contale anche.',
    'geo.solids.count.step.faces.cube':
      'Davanti e dietro, sopra e sotto, a sinistra e a destra: un quadrato ciascuno.',
    'geo.solids.count.step.faces.cuboid':
      'Davanti e dietro, sopra e sotto, a sinistra e a destra: un rettangolo ciascuno.',
    'geo.solids.count.step.faces.prism':
      'Davanti e dietro c’è un triangolo. Tutt’intorno ci sono 3 rettangoli.',
    'geo.solids.count.step.faces.pyramid':
      'Sotto c’è un quadrato. Verso la punta salgono 4 triangoli.',
    'geo.solids.count.step.edges.cube': 'Sopra 4 spigoli, sotto 4 spigoli, ai lati 4 spigoli.',
    'geo.solids.count.step.edges.cuboid': 'Sopra 4 spigoli, sotto 4 spigoli, ai lati 4 spigoli.',
    'geo.solids.count.step.edges.prism': 'Davanti 3 spigoli, dietro 3 spigoli, in mezzo 3 spigoli.',
    'geo.solids.count.step.edges.pyramid': 'Sotto 4 spigoli, più 4 spigoli verso la punta.',
    'geo.solids.count.step.vertices.cube': 'Sopra 4 vertici, sotto 4 vertici.',
    'geo.solids.count.step.vertices.cuboid': 'Sopra 4 vertici, sotto 4 vertici.',
    'geo.solids.count.step.vertices.prism': 'Davanti 3 vertici, dietro 3 vertici.',
    'geo.solids.count.step.vertices.pyramid': 'Sotto 4 vertici, più la punta.',
    'geo.solids.count.step.flat.cylinder':
      'Sopra e sotto c’è un cerchio. Tutt’intorno la faccia è curva.',
    'geo.solids.count.step.flat.cone': 'Sotto c’è un cerchio. Il resto della faccia è curvo.',
    'geo.solids.count.step.flat.sphere': 'La sfera è curva dappertutto.',
    'geo.solids.count.step.directions':
      'Un parallelepipedo ha spigoli in 3 direzioni: lunghezza, larghezza e altezza. In ogni direzione 4 spigoli sono lunghi uguali.',
    'geo.solids.count.step.result.faces': `${IT_THE_CAP} ha {n} facce.`,
    'geo.solids.count.step.result.edges': `${IT_THE_CAP} ha {n} spigoli.`,
    'geo.solids.count.step.result.vertices': `${IT_THE_CAP} ha {n} vertici.`,
    'geo.solids.count.step.result.flat': `${IT_THE_CAP} ha {n, plural, one {# faccia piana} other {# facce piane}}.`,
    'geo.solids.count.step.result.squares':
      '{n, plural, one {# faccia è un quadrato} other {# facce sono quadrati}}.',
    'geo.solids.count.step.result.triangles':
      '{n, plural, one {# faccia è un triangolo} other {# facce sono triangoli}}.',
    'geo.solids.count.step.result.rectangles':
      '{n, plural, one {# faccia è un rettangolo} other {# facce sono rettangoli}}.',
    'geo.solids.count.step.result.length': '{n} spigoli sono lunghi {length}.',
    'geo.solids.count.hint.faces': 'Conta in ordine: davanti, dietro, sopra, sotto, ai lati.',
    'geo.solids.count.hint.edges': 'Uno spigolo è una linea dove due facce si incontrano.',
    'geo.solids.count.hint.vertices': 'Un vertice è un punto dove si incontrano degli spigoli.',
    'geo.solids.count.hint.hidden':
      'Pensa al retro: le linee tratteggiate sono spigoli che non vedi.',
    'geo.solids.count.hint.flat':
      'Una faccia piana è tutta piatta. Il solido ci può stare appoggiato.',
    'geo.solids.count.hint.flat.cylinder': 'Guarda sopra e sotto.',
    'geo.solids.count.hint.flat.cone': 'Guarda sotto e alla punta.',
    'geo.solids.count.hint.flat.sphere': 'La sfera ha un punto piatto?',
    'geo.solids.count.hint.cube': 'Nel cubo tutte le facce sono uguali.',
    'geo.solids.count.hint.prism': 'Guarda davanti e dietro, poi tutt’intorno.',
    'geo.solids.count.hint.pyramid': 'Guarda sotto, poi le facce fino alla punta.',
    'geo.solids.count.hint.parallel':
      'Nel parallelepipedo gli spigoli nella stessa direzione sono lunghi uguali.',
    'geo.solids.count.feedback.visible':
      'Hai contato solo ciò che si vede davanti. Anche il retro conta: le linee tratteggiate sono spigoli dietro.',
    'geo.solids.count.feedback.edge-per-face':
      'Hai contato ogni spigolo due volte. Ogni spigolo appartiene a due facce.',
    'geo.solids.count.feedback.mixed.faces':
      'Si chiedono le facce. Una faccia è un pezzo piatto, non una linea e non un punto.',
    'geo.solids.count.feedback.mixed.edges':
      'Si chiedono gli spigoli. Uno spigolo è una linea, un vertice è un punto.',
    'geo.solids.count.feedback.mixed.vertices':
      'Si chiedono i vertici. Un vertice è un punto dove si incontrano degli spigoli.',
    'geo.solids.count.lesson.words':
      'Un solido ha facce, spigoli e vertici. Dove due facce si incontrano c’è uno spigolo. Dove si incontrano degli spigoli c’è un vertice.',
    'geo.solids.count.lesson.touch':
      'Segui uno spigolo con il dito. Nel cubo conta: sopra 4, sotto 4, ai lati 4. Sono 12 spigoli.',
    'geo.solids.count.lesson.practice': 'Ora conti tu.',

    'geo.nets.yes': 'Sì',
    'geo.nets.no': 'No',
    'geo.nets.prompt.yesno': 'È uno sviluppo del cubo?',
    'geo.nets.prompt.pick': 'Quale figura è uno sviluppo del cubo?',
    'geo.nets.prompt.pick-not': 'Quale figura non è uno sviluppo del cubo?',
    'geo.nets.prompt.opposite':
      'Lo sviluppo viene piegato a formare un cubo. Quale faccia è opposta ad A?',
    'geo.nets.prompt.dice':
      'Questo è lo sviluppo di un dado. Quale numero va nella casella con il punto di domanda?',
    'geo.nets.prompt.cuboid':
      'Questo è lo sviluppo di un parallelepipedo. Quanto è lungo lo spigolo con il punto di domanda?',
    'geo.nets.step.base':
      'Prendi un quadrato come fondo e alza i suoi vicini. Ogni quadrato finisce su un’altra faccia del cubo.',
    'geo.nets.step.yes': '{yes}, è uno sviluppo del cubo.',
    'geo.nets.step.no': '{no}, non è uno sviluppo del cubo.',
    'geo.nets.step.not.block':
      'Quattro quadrati formano un blocco di 2 per 2. Piegando, due di loro finiscono uno sopra l’altro.',
    'geo.nets.step.not.row': 'Più di 4 quadrati sono in fila. Intorno al cubo ce ne stanno solo 4.',
    'geo.nets.step.not.side':
      'Gli altri due quadrati sono dallo stesso lato della fila di quattro. Piegando, due facce finiscono una sopra l’altra.',
    'geo.nets.step.not-at.block': '{letter}: quattro quadrati formano un blocco di 2 per 2.',
    'geo.nets.step.not-at.row': '{letter}: più di 4 quadrati sono in fila.',
    'geo.nets.step.not-at.side':
      '{letter}: gli altri due quadrati sono dallo stesso lato della fila di quattro.',
    'geo.nets.step.only': 'Solo {letter} è uno sviluppo del cubo.',
    'geo.nets.step.only-not': 'Quindi {letter} non è uno sviluppo del cubo.',
    'geo.nets.step.never-touch': 'Nello sviluppo due facce opposte non si toccano mai.',
    'geo.nets.step.row':
      'Tra {a} e {b} c’è esattamente un quadrato in fila. I due quadrati esterni sono opposti.',
    'geo.nets.step.fold':
      'Piega nella tua testa: prendi {a} come fondo e alza i suoi vicini. {b} diventa il coperchio.',
    'geo.nets.step.opposite': '{b} è opposta ad A.',
    'geo.nets.step.seven': 'Su un dado i punti di due facce opposte fanno insieme 7.',
    'geo.nets.step.dice': 'Nella casella va il {n}.',
    'geo.nets.step.cuboid.fold':
      'Piega lo sviluppo nella tua testa. Gli spigoli che si incontrano piegando sono lunghi uguali.',
    'geo.nets.step.cuboid.flap-top':
      'La faccia laterale destra è larga quanto è alta la faccia più in basso: questi spigoli si incontrano.',
    'geo.nets.step.cuboid.top-side':
      'La terza faccia dal basso è alta quanto è larga la faccia laterale sinistra: questi spigoli si incontrano.',
    'geo.nets.step.cuboid.back-side':
      'La faccia più in alto è alta quanto le facce laterali: tutti gli spigoli in questa direzione sono lunghi uguali.',
    'geo.nets.step.cuboid.result': 'Lo spigolo è lungo {n} cm.',
    'geo.nets.hint.rules': 'Cerca un blocco di 2 per 2 e file con più di 4 quadrati.',
    'geo.nets.hint.fold': 'Piega nella tua testa: prendi un quadrato come fondo e alza i vicini.',
    'geo.nets.hint.never-touch': 'Nello sviluppo due facce opposte non si toccano mai.',
    'geo.nets.hint.skip': 'Parti da A in una fila e salta un quadrato.',
    'geo.nets.hint.seven': 'I punti di due facce opposte fanno insieme 7.',
    'geo.nets.hint.opposite': 'Quale casella è opposta al punto di domanda?',
    'geo.nets.hint.cuboid.fold': 'Immagina di piegare lo sviluppo per formare il parallelepipedo.',
    'geo.nets.hint.cuboid.meet':
      'Quale spigolo incontra lo spigolo con il punto di domanda quando pieghi?',
    'geo.nets.feedback.six':
      'Sei quadrati non bastano sempre. Piega nella tua testa: due facce finiscono una sopra l’altra?',
    'geo.nets.feedback.neighbour':
      '{b} tocca A. Le facce vicine hanno uno spigolo in comune, le facce opposte non si toccano mai.',
    'geo.nets.feedback.dice':
      'Il {m} è accanto al punto di domanda, non opposto. Cerca prima la casella opposta.',
    'geo.nets.lesson.net':
      'Se tagli un cubo lungo alcuni spigoli e lo stendi piatto, ottieni uno sviluppo del cubo. È fatto di 6 quadrati.',
    'geo.nets.lesson.fold':
      'Piegare nella testa: prendi un quadrato come fondo. Alza i suoi vicini. In una fila, il quadrato dopo il prossimo diventa il coperchio: è opposto al fondo.',
    'geo.nets.lesson.rules':
      'Ci sono 11 sviluppi del cubo diversi. Due regole aiutano: mai 4 quadrati in un blocco di 2 per 2. Al massimo 4 quadrati in una fila.',
    'geo.nets.lesson.practice': 'Tocca a te: è uno sviluppo del cubo?',

    'geo.solids.summary.h-names': 'I solidi',
    'geo.solids.summary.names':
      'Cubo, parallelepipedo, prisma triangolare, piramide a base quadrata, cilindro, cono e sfera sono solidi. Sfera, cilindro e cono possono rotolare. Gli altri hanno solo facce piane.',
    'geo.solids.summary.cuboid': 'Un parallelepipedo. Le linee tratteggiate sono spigoli dietro.',
    'geo.solids.summary.h-cubes': 'Costruzioni di cubi',
    'geo.solids.summary.cubes':
      'Conta strato per strato, oppure somma i numeri della pianta. Nessun cubo galleggia nell’aria.',
    'geo.solids.summary.h-count': 'Facce, spigoli, vertici',
    'geo.solids.summary.count':
      'Cubo e parallelepipedo: 6 facce, 12 spigoli, 8 vertici. Prisma triangolare: 5 facce, 9 spigoli, 6 vertici. Piramide a base quadrata: 5 facce, 8 spigoli, 5 vertici.',
    'geo.solids.summary.edges':
      'Contare gli spigoli: sopra 4, sotto 4, ai lati 4. Così conti ogni spigolo una volta sola.',
    'geo.solids.summary.h-nets': 'Sviluppi del cubo',
    'geo.solids.summary.nets':
      'Uno sviluppo del cubo ha 6 quadrati: mai un blocco di 2 per 2, al massimo 4 in una fila. In una fila di tre, i due quadrati esterni sono opposti. Sul dado i punti di due facce opposte fanno 7.',
    'geo.solids.summary.word.face': 'faccia',
    'geo.solids.summary.meaning.face': 'Un pezzo piano o curvo della superficie di un solido.',
    'geo.solids.summary.word.edge': 'spigolo',
    'geo.solids.summary.meaning.edge': 'Una linea dove due facce si incontrano.',
    'geo.solids.summary.word.vertex': 'vertice',
    'geo.solids.summary.meaning.vertex': 'Un punto dove si incontrano degli spigoli.',
    'geo.solids.summary.word.net': 'sviluppo',
    'geo.solids.summary.meaning.net': 'Una figura piatta che si può piegare per formare il solido.',
    'geo.solids.summary.word.plan': 'pianta',
    'geo.solids.summary.meaning.plan':
      'La costruzione di cubi vista dall’alto, con il numero di cubi in ogni casella.',

    'geo.solids.use.dice.who': 'Un bambino che costruisce un dado',
    'geo.solids.use.dice.said':
      'Per il gioco dell’oca costruisce un dado di cartone. Perché sia giusto, 1 e 6, 2 e 5, 3 e 4 sono opposti: insieme fanno sempre 7.',
    'geo.solids.use.pallet.who': 'Una logistica AFC',
    'geo.solids.use.pallet.said':
      'Impila scatole uguali su un bancale: 4 per 3 scatole in uno strato, 5 strati di altezza. Conta strato per strato: {eq} scatole.',
    'geo.solids.use.pallet.layers': 'Strati',
    'geo.solids.use.pallet.boxes': 'Scatole',
    'geo.solids.use.packaging.who': 'Un tecnologo dell’imballaggio AFC',
    'geo.solids.use.packaging.said':
      'Disegna lo sviluppo piatto di una scatola di cartone. Deve potersi piegare senza sovrapposizioni e riceve delle linguette da incollare.',
    'geo.solids.use.wall.who': 'Una muratrice AFC',
    'geo.solids.use.wall.said':
      'Costruisce un muro strato per strato, come una costruzione di cubi: 12 mattoni in uno strato, 8 strati. Sono {eq} mattoni.',
  },
  en: {
    'geo.solids.word.cube': 'cube',
    'geo.solids.word.cuboid': 'cuboid',
    'geo.solids.word.prism': 'triangular prism',
    'geo.solids.word.pyramid': 'pyramid',
    'geo.solids.word.cylinder': 'cylinder',
    'geo.solids.word.cone': 'cone',
    'geo.solids.word.sphere': 'sphere',
    'geo.solids.word.square': 'square',
    'geo.solids.word.rectangle': 'rectangle',
    'geo.solids.word.circle': 'circle',
    'geo.solids.word.triangle': 'triangle',
    'geo.solids.unit.cm': 'cm',

    'geo.solids.name.prompt.picture': 'What is this solid called?',
    'geo.solids.name.prompt.object':
      'Which solid looks like {object, select, can {a tin can} candle {a candle} ball {a ball} orange {an orange} marble {a marble} die {a dice} shoebox {a shoebox} brick {a brick} znueniBox {a snack box} cornet {an ice-cream cone} partyHat {a party hat} tent {a tent} other {a chocolate box with triangular ends}}?',
    'geo.solids.name.prompt.rolls': 'Which solid can roll?',
    'geo.solids.name.prompt.flat': 'Which solid has only flat faces?',
    'geo.solids.name.step.cube': 'It cannot roll. It has 6 equal squares.',
    'geo.solids.name.step.cuboid': 'It cannot roll. It has 6 rectangles.',
    'geo.solids.name.step.prism': 'It cannot roll. There is a triangle at the front and back.',
    'geo.solids.name.step.pyramid':
      'It cannot roll. It has a square at the bottom and a tip on top.',
    'geo.solids.name.step.cylinder': 'It can roll. There is a circle at the top and bottom.',
    'geo.solids.name.step.cone': 'It can roll. It has a circle at the bottom and a tip on top.',
    'geo.solids.name.step.sphere': 'It can roll. It is round everywhere.',
    'geo.solids.name.step.name': 'The solid is called a {name}.',
    'geo.solids.name.step.object':
      '{object, select, can {A tin can has the shape of a cylinder.} candle {A candle has the shape of a cylinder.} ball {A ball has the shape of a sphere.} orange {An orange has the shape of a sphere.} marble {A marble has the shape of a sphere.} die {A dice has the shape of a cube.} shoebox {A shoebox has the shape of a cuboid.} brick {A brick has the shape of a cuboid.} znueniBox {A snack box has the shape of a cuboid.} cornet {An ice-cream cone has the shape of a cone.} partyHat {A party hat has the shape of a cone.} tent {A tent has the shape of a triangular prism.} other {The chocolate box has the shape of a triangular prism.}}',
    'geo.solids.name.step.rolls': 'Sphere, cylinder and cone are round. They can roll.',
    'geo.solids.name.step.flat': 'Cube, cuboid, prism and pyramid have only flat faces.',
    'geo.solids.name.step.only': 'The answer is: {name}.',
    'geo.solids.name.hint.roll': 'Can it roll? Look at the faces.',
    'geo.solids.name.hint.cube': 'Are all faces squares of the same size?',
    'geo.solids.name.hint.cuboid': 'The faces are rectangles. Are they all the same?',
    'geo.solids.name.hint.prism': 'Look at the front and back. What shape do you see?',
    'geo.solids.name.hint.pyramid': 'There is a square at the bottom. There is a tip on top.',
    'geo.solids.name.hint.cylinder': 'There is a circle at the top and bottom.',
    'geo.solids.name.hint.cone': 'There is a circle at the bottom. There is a tip on top.',
    'geo.solids.name.hint.sphere': 'It is round everywhere.',
    'geo.solids.name.hint.try': 'Imagine you give the solid a push.',
    'geo.solids.name.hint.rolls': 'A solid with a curved face can roll.',
    'geo.solids.name.hint.flat': 'A flat face is completely flat, not curved.',
    'geo.solids.name.feedback.flat': 'A {flat} is flat like paper. The solid is not flat.',
    'geo.solids.name.feedback.cube':
      'All faces are squares of the same size. Such a solid is a cube.',
    'geo.solids.name.feedback.cuboid': 'Look closely: not all faces are squares.',
    'geo.solids.name.feedback.cone': 'A pyramid has edges. This solid is round at the bottom.',
    'geo.solids.name.feedback.pyramid': 'A cone is round at the bottom. This solid has edges.',
    'geo.solids.name.lesson.roll':
      'A solid can roll or not. Sphere, cylinder and cone have a curved face. They can roll.',
    'geo.solids.name.lesson.faces':
      'Look at the faces. The cube has 6 equal squares. A square is flat. You can hold the cube in your hand.',
    'geo.solids.name.lesson.practice': 'Your turn: what is the solid called?',

    'geo.cubes.count.prompt.iso': 'How many cubes does the building have?',
    'geo.cubes.count.prompt.hidden':
      'No cube floats in the air. How many cubes does the building have?',
    'geo.cubes.count.prompt.plan':
      'This is the building plan of a cube building. How many cubes does it need?',
    'geo.cubes.count.prompt.missing':
      'The building should become a cuboid: {cols} cubes long, {rows} cubes wide and {height} cubes high. How many cubes are still missing?',
    'geo.cubes.count.step.layer':
      '{layer, plural, =1 {Bottom layer} other {Layer #}}: {count, plural, one {# cube} other {# cubes}}.',
    'geo.cubes.count.step.sum': 'Together that makes {n} cubes.',
    'geo.cubes.count.step.towers':
      'Each number in the plan is a tower. It says how many cubes stand on top of each other there.',
    'geo.cubes.count.step.under':
      'No cube floats: under every cube there is a cube, even if you cannot see it. The plan shows the towers from above.',
    'geo.cubes.count.step.full': 'The whole cuboid has {n} cubes.',
    'geo.cubes.count.step.there': 'The building already has {n} cubes.',
    'geo.cubes.count.step.missing': '{n, plural, one {# cube is} other {# cubes are}} missing.',
    'geo.cubes.count.hint.tower': 'Each number is a tower of cubes.',
    'geo.cubes.count.hint.add': 'Add up all the numbers in the plan.',
    'geo.cubes.count.hint.full':
      'How many cubes are in a full layer? How many layers does the cuboid have?',
    'geo.cubes.count.hint.layers': 'Count layer by layer, the bottom one first.',
    'geo.cubes.count.hint.under':
      'The bottom layer has {n} cubes. What do the cubes on top stand on?',
    'geo.cubes.count.hint.bottom': 'The bottom layer has {n} cubes.',
    'geo.cubes.count.feedback.columns':
      'You counted the squares. Each number says how many cubes stand on top of each other there.',
    'geo.cubes.count.feedback.visible':
      'You counted only the cubes you can see. No cube floats: what do the upper cubes stand on?',
    'geo.cubes.count.lesson.layers':
      'Count layer by layer. The bottom layer has 4 cubes, with 2 on top. Together that makes 6.',
    'geo.cubes.count.lesson.float':
      'No cube floats. Under every cube on top there is a cube, even if you cannot see it.',
    'geo.cubes.count.lesson.practice': 'Now you count the cubes.',
    'geo.cubes.count.lesson.plan-iso': 'This cube building has 4 towers. Some cubes are hidden.',
    'geo.cubes.count.lesson.plan':
      'The building plan shows the building from above. Each square says how many cubes stand on top of each other there. The thick line is the front.',
    'geo.cubes.count.lesson.practice-plan': 'Now you work with the building plan.',

    'geo.solids.count.prompt.faces': `How many faces does ${EN_THE} have?`,
    'geo.solids.count.prompt.edges': `How many edges does ${EN_THE} have?`,
    'geo.solids.count.prompt.vertices': `How many vertices does ${EN_THE} have?`,
    'geo.solids.count.prompt.flat': `How many flat faces does ${EN_THE} have?`,
    'geo.solids.count.prompt.squares': `How many faces of ${EN_THE} are squares?`,
    'geo.solids.count.prompt.triangles': `How many faces of ${EN_THE} are triangles?`,
    'geo.solids.count.prompt.rectangles': `How many faces of ${EN_THE} are rectangles?`,
    'geo.solids.count.prompt.length': 'How many edges of the cuboid are {length} long?',
    'geo.solids.count.step.hidden-faces': 'Think of the faces at the back and at the bottom too.',
    'geo.solids.count.step.hidden': 'The dashed lines are edges at the back. Count them too.',
    'geo.solids.count.step.faces.cube':
      'Front and back, top and bottom, left and right: one square each.',
    'geo.solids.count.step.faces.cuboid':
      'Front and back, top and bottom, left and right: one rectangle each.',
    'geo.solids.count.step.faces.prism':
      'There is a triangle at the front and one at the back. Around them are 3 rectangles.',
    'geo.solids.count.step.faces.pyramid':
      'There is a square at the bottom. 4 triangles go up to the tip.',
    'geo.solids.count.step.edges.cube': '4 edges on top, 4 at the bottom, 4 at the sides.',
    'geo.solids.count.step.edges.cuboid': '4 edges on top, 4 at the bottom, 4 at the sides.',
    'geo.solids.count.step.edges.prism': '3 edges at the front, 3 at the back, 3 in between.',
    'geo.solids.count.step.edges.pyramid': '4 edges at the bottom, and 4 edges up to the tip.',
    'geo.solids.count.step.vertices.cube': '4 vertices on top, 4 at the bottom.',
    'geo.solids.count.step.vertices.cuboid': '4 vertices on top, 4 at the bottom.',
    'geo.solids.count.step.vertices.prism': '3 vertices at the front, 3 at the back.',
    'geo.solids.count.step.vertices.pyramid': '4 vertices at the bottom, and the tip.',
    'geo.solids.count.step.flat.cylinder':
      'There is a circle at the top and the bottom. The face around it is curved.',
    'geo.solids.count.step.flat.cone': 'There is a circle at the bottom. The rest is curved.',
    'geo.solids.count.step.flat.sphere': 'The sphere is curved everywhere.',
    'geo.solids.count.step.directions':
      'A cuboid has edges in 3 directions: length, width and height. In each direction, 4 edges are equally long.',
    'geo.solids.count.step.result.faces': `${EN_THE_CAP} has {n} faces.`,
    'geo.solids.count.step.result.edges': `${EN_THE_CAP} has {n} edges.`,
    'geo.solids.count.step.result.vertices': `${EN_THE_CAP} has {n} vertices.`,
    'geo.solids.count.step.result.flat': `${EN_THE_CAP} has {n, plural, one {# flat face} other {# flat faces}}.`,
    'geo.solids.count.step.result.squares':
      '{n, plural, one {# face is a square} other {# faces are squares}}.',
    'geo.solids.count.step.result.triangles':
      '{n, plural, one {# face is a triangle} other {# faces are triangles}}.',
    'geo.solids.count.step.result.rectangles':
      '{n, plural, one {# face is a rectangle} other {# faces are rectangles}}.',
    'geo.solids.count.step.result.length': '{n} edges are {length} long.',
    'geo.solids.count.hint.faces': 'Count in order: front, back, top, bottom, the sides.',
    'geo.solids.count.hint.edges': 'An edge is a line where two faces meet.',
    'geo.solids.count.hint.vertices': 'A vertex is a point where edges meet.',
    'geo.solids.count.hint.hidden': 'Think of the back: dashed lines are edges you cannot see.',
    'geo.solids.count.hint.flat': 'A flat face is completely flat. The solid can stand on it.',
    'geo.solids.count.hint.flat.cylinder': 'Look at the top and the bottom.',
    'geo.solids.count.hint.flat.cone': 'Look at the bottom and at the tip.',
    'geo.solids.count.hint.flat.sphere': 'Is there a flat spot on the sphere?',
    'geo.solids.count.hint.cube': 'All faces of a cube are the same.',
    'geo.solids.count.hint.prism': 'Look at the front and back, then all around.',
    'geo.solids.count.hint.pyramid': 'Look at the bottom, then at the faces up to the tip.',
    'geo.solids.count.hint.parallel': 'In a cuboid, edges in the same direction are equally long.',
    'geo.solids.count.feedback.visible':
      'You counted only what you see at the front. The back counts too: the dashed lines are edges at the back.',
    'geo.solids.count.feedback.edge-per-face':
      'You counted every edge twice. Each edge belongs to two faces.',
    'geo.solids.count.feedback.mixed.faces':
      'The question is about faces. A face is a flat piece, not a line and not a point.',
    'geo.solids.count.feedback.mixed.edges':
      'The question is about edges. An edge is a line, a vertex is a point.',
    'geo.solids.count.feedback.mixed.vertices':
      'The question is about vertices. A vertex is a point where edges meet.',
    'geo.solids.count.lesson.words':
      'A solid has faces, edges and vertices. Where two faces meet, there is an edge. Where edges meet, there is a vertex.',
    'geo.solids.count.lesson.touch':
      'Run your finger along an edge. Count on the cube: 4 on top, 4 at the bottom, 4 at the sides. That makes 12 edges.',
    'geo.solids.count.lesson.practice': 'Now you count.',

    'geo.nets.yes': 'Yes',
    'geo.nets.no': 'No',
    'geo.nets.prompt.yesno': 'Is this a net of a cube?',
    'geo.nets.prompt.pick': 'Which shape is a net of a cube?',
    'geo.nets.prompt.pick-not': 'Which shape is not a net of a cube?',
    'geo.nets.prompt.opposite': 'The net is folded into a cube. Which face is opposite A?',
    'geo.nets.prompt.dice':
      'This is the net of a dice. Which number belongs in the square with the question mark?',
    'geo.nets.prompt.cuboid':
      'This is the net of a cuboid. How long is the edge with the question mark?',
    'geo.nets.step.base':
      'Take one square as the base and fold up its neighbours. Every square lands on a different side of the cube.',
    'geo.nets.step.yes': '{yes}, this is a net of a cube.',
    'geo.nets.step.no': '{no}, this is not a net of a cube.',
    'geo.nets.step.not.block':
      'Four squares form a 2 by 2 block. When you fold, two of them land on top of each other.',
    'geo.nets.step.not.row': 'More than 4 squares lie in one row. Only 4 fit around the cube.',
    'geo.nets.step.not.side':
      'The two other squares are on the same side of the row of four. When you fold, two faces land on top of each other.',
    'geo.nets.step.not-at.block': '{letter}: four squares form a 2 by 2 block.',
    'geo.nets.step.not-at.row': '{letter}: more than 4 squares lie in one row.',
    'geo.nets.step.not-at.side':
      '{letter}: the two other squares are on the same side of the row of four.',
    'geo.nets.step.only': 'Only {letter} is a net of a cube.',
    'geo.nets.step.only-not': 'So {letter} is not a net of a cube.',
    'geo.nets.step.never-touch': 'Opposite faces never touch in the net.',
    'geo.nets.step.row':
      'In a row, there is exactly one square between {a} and {b}. The two outer ones are opposite each other.',
    'geo.nets.step.fold':
      'Fold in your head: take {a} as the base and fold up its neighbours. {b} becomes the lid.',
    'geo.nets.step.opposite': '{b} is opposite A.',
    'geo.nets.step.seven': 'On a dice, opposite faces always add up to 7.',
    'geo.nets.step.dice': 'The number {n} belongs there.',
    'geo.nets.step.cuboid.fold':
      'Fold the net in your head. Edges that meet when you fold are equally long.',
    'geo.nets.step.cuboid.flap-top':
      'The right side face is as wide as the bottom face is high: these edges meet.',
    'geo.nets.step.cuboid.top-side':
      'The third face from the bottom is as high as the left side face is wide: these edges meet.',
    'geo.nets.step.cuboid.back-side':
      'The top face is as high as the side faces: all edges in this direction are equally long.',
    'geo.nets.step.cuboid.result': 'The edge is {n} cm long.',
    'geo.nets.hint.rules': 'Look for a 2 by 2 block and for rows of more than 4 squares.',
    'geo.nets.hint.fold':
      'Fold in your head: take one square as the base and fold up its neighbours.',
    'geo.nets.hint.never-touch': 'Opposite faces never touch in the net.',
    'geo.nets.hint.skip': 'Go from A along a row and skip one square.',
    'geo.nets.hint.seven': 'Opposite faces of a dice add up to 7.',
    'geo.nets.hint.opposite': 'Which square is opposite the question mark?',
    'geo.nets.hint.cuboid.fold': 'Imagine folding the net into a cuboid.',
    'geo.nets.hint.cuboid.meet': 'Which edge meets the edge with the question mark when you fold?',
    'geo.nets.feedback.six':
      'Six squares are not always enough. Fold in your head: do two faces land on top of each other?',
    'geo.nets.feedback.neighbour':
      '{b} touches A. Neighbours share an edge; opposite faces never touch.',
    'geo.nets.feedback.dice':
      'The {m} is next to the question mark, not opposite it. First find the opposite square.',
    'geo.nets.lesson.net':
      'If you cut a cube open along some edges and lay it flat, you get a net of the cube. It is made of 6 squares.',
    'geo.nets.lesson.fold':
      'Folding in your head: take one square as the base. Fold up its neighbours. The square after the next one in a row becomes the lid: it is opposite the base.',
    'geo.nets.lesson.rules':
      'There are 11 different nets of a cube. Two rules help: never 4 squares in a 2 by 2 block. At most 4 squares in a row.',
    'geo.nets.lesson.practice': 'Your turn: is this a net of a cube?',

    'geo.solids.summary.h-names': 'The solids',
    'geo.solids.summary.names':
      'Cube, cuboid, triangular prism, square pyramid, cylinder, cone and sphere are solids. Sphere, cylinder and cone can roll. The others have only flat faces.',
    'geo.solids.summary.cuboid': 'A cuboid. The dashed lines are edges at the back.',
    'geo.solids.summary.h-cubes': 'Cube buildings',
    'geo.solids.summary.cubes':
      'Count layer by layer, or add up the numbers in the building plan. No cube floats.',
    'geo.solids.summary.h-count': 'Faces, edges, vertices',
    'geo.solids.summary.count':
      'Cube and cuboid: 6 faces, 12 edges, 8 vertices. Triangular prism: 5 faces, 9 edges, 6 vertices. Square pyramid: 5 faces, 8 edges, 5 vertices.',
    'geo.solids.summary.edges':
      'Counting edges: 4 on top, 4 at the bottom, 4 at the sides. That way you count each edge exactly once.',
    'geo.solids.summary.h-nets': 'Nets of a cube',
    'geo.solids.summary.nets':
      'A net of a cube has 6 squares: never a 2 by 2 block, at most 4 in a row. In a row of three, the two outer squares are opposite each other. On a dice, opposite faces add up to 7.',
    'geo.solids.summary.word.face': 'face',
    'geo.solids.summary.meaning.face': 'A flat or curved piece of the surface of a solid.',
    'geo.solids.summary.word.edge': 'edge',
    'geo.solids.summary.meaning.edge': 'A line where two faces meet.',
    'geo.solids.summary.word.vertex': 'vertex',
    'geo.solids.summary.meaning.vertex': 'A point where edges meet.',
    'geo.solids.summary.word.net': 'net',
    'geo.solids.summary.meaning.net': 'A flat shape that folds into the solid.',
    'geo.solids.summary.word.plan': 'building plan',
    'geo.solids.summary.meaning.plan':
      'The cube building seen from above, with the number of cubes in each square.',

    'geo.solids.use.dice.who': 'A child making a dice',
    'geo.solids.use.dice.said':
      'For a board game, a child makes a dice out of cardboard. For it to be right, 1 and 6, 2 and 5, 3 and 4 must be opposite: always 7 together.',
    'geo.solids.use.pallet.who': 'A logistics specialist (EFZ)',
    'geo.solids.use.pallet.said':
      'She stacks equal boxes on a pallet: 4 by 3 boxes in one layer, 5 layers high. She counts layer by layer: {eq} boxes.',
    'geo.solids.use.pallet.layers': 'layers',
    'geo.solids.use.pallet.boxes': 'boxes',
    'geo.solids.use.packaging.who': 'A packaging technologist (EFZ)',
    'geo.solids.use.packaging.said':
      'He draws the flat net of a cardboard box. It must fold without overlaps and gets flaps for the glue.',
    'geo.solids.use.wall.who': 'A bricklayer (EFZ)',
    'geo.solids.use.wall.said':
      'She builds a wall layer by layer, like a cube building: 12 bricks in one layer, 8 layers. That makes {eq} bricks.',
  },
  rm: {
    'geo.solids.word.cube': 'cub',
    'geo.solids.word.cuboid': 'quader',
    'geo.solids.word.prism': 'prisma triangular',
    'geo.solids.word.pyramid': 'piramida',
    'geo.solids.word.cylinder': 'cilinder',
    'geo.solids.word.cone': 'cun',
    'geo.solids.word.sphere': 'culla',
    'geo.solids.word.square': 'quadrat',
    'geo.solids.word.rectangle': 'rectangel',
    'geo.solids.word.circle': 'rudi',
    'geo.solids.word.triangle': 'triangel',
    'geo.solids.unit.cm': 'cm',

    'geo.solids.name.prompt.picture': 'Co sa numna il corp?',
    'geo.solids.name.prompt.object':
      'Tge corp vesa ora sco {object, select, can {ina stgatla da conserva} candle {ina chandaila} ball {ina balla} orange {ina oranscha} marble {ina balletta da giugar} die {in dad} shoebox {ina stgatla da chalzers} brick {in quadrel} znueniBox {ina stgatla da marenda} cornet {in cornet da glatsch} partyHat {in chapè da festa} tent {ina tenda} other {ina stgatla da chocolada cun fins triangulars}}?',
    'geo.solids.name.prompt.rolls': 'Tge corp po rullar?',
    'geo.solids.name.prompt.flat': 'Tge corp ha mo fatschas planas?',
    'geo.solids.name.step.cube': 'El na po betg rullar. El ha 6 quadrats tuttina.',
    'geo.solids.name.step.cuboid': 'El na po betg rullar. El ha 6 rectangels.',
    'geo.solids.name.step.prism': 'El na po betg rullar. Davant e davos è in triangel.',
    'geo.solids.name.step.pyramid': 'El na po betg rullar. Sut è in quadrat, sura ina piz.',
    'geo.solids.name.step.cylinder': 'El po rullar. Sura e sut è in rudi.',
    'geo.solids.name.step.cone': 'El po rullar. Sut è in rudi, sura ina piz.',
    'geo.solids.name.step.sphere': 'El po rullar. El è radund dapertut.',
    'geo.solids.name.step.name': 'Il corp sa numna {name}.',
    'geo.solids.name.step.object':
      '{object, select, can {Ina stgatla da conserva ha la furma d’in cilinder.} candle {Ina chandaila ha la furma d’in cilinder.} ball {Ina balla ha la furma d’ina culla.} orange {Ina oranscha ha la furma d’ina culla.} marble {Ina balletta da giugar ha la furma d’ina culla.} die {In dad ha la furma d’in cub.} shoebox {Ina stgatla da chalzers ha la furma d’in quader.} brick {In quadrel ha la furma d’in quader.} znueniBox {Ina stgatla da marenda ha la furma d’in quader.} cornet {In cornet da glatsch ha la furma d’in cun.} partyHat {In chapè da festa ha la furma d’in cun.} tent {Ina tenda ha la furma d’in prisma triangular.} other {La stgatla da chocolada ha la furma d’in prisma triangular.}}',
    'geo.solids.name.step.rolls': 'Culla, cilinder e cun èn radunds. Els pon rullar.',
    'geo.solids.name.step.flat': 'Cub, quader, prisma e piramida han mo fatschas planas.',
    'geo.solids.name.step.only': 'La resposta è: {name}.',
    'geo.solids.name.hint.roll': 'Po el rullar? Guarda las fatschas.',
    'geo.solids.name.hint.cube': 'Èn tut las fatschas quadrats tuttina gronds?',
    'geo.solids.name.hint.cuboid': 'Las fatschas èn rectangels. Èn tut tuttina?',
    'geo.solids.name.hint.prism': 'Guarda davant e davos. Tge furma vesas ti?',
    'geo.solids.name.hint.pyramid': 'Sut è in quadrat. Sura è ina piz.',
    'geo.solids.name.hint.cylinder': 'Sura e sut è in rudi.',
    'geo.solids.name.hint.cone': 'Sut è in rudi. Sura è ina piz.',
    'geo.solids.name.hint.sphere': 'El è radund dapertut.',
    'geo.solids.name.hint.try': 'Fa endament che ti das in stumpel al corp.',
    'geo.solids.name.hint.rolls': 'In corp cun ina fatscha radunda po rullar.',
    'geo.solids.name.hint.flat': 'Ina fatscha plana è dal tut plata, betg tortida.',
    'geo.solids.name.feedback.flat': 'In {flat} è plat sco palpiri. Il corp n’è betg plat.',
    'geo.solids.name.feedback.cube':
      'Tut las fatschas èn quadrats tuttina gronds. In tal corp sa numna cub.',
    'geo.solids.name.feedback.cuboid': 'Guarda exact: Betg tut las fatschas èn quadrats.',
    'geo.solids.name.feedback.cone': 'Ina piramida ha urs. Quest corp è radund sut.',
    'geo.solids.name.feedback.pyramid': 'In cun è radund sut. Quest corp ha urs.',
    'geo.solids.name.lesson.roll':
      'In corp po rullar u betg. Culla, cilinder e cun han ina fatscha tortida. Els pon rullar.',
    'geo.solids.name.lesson.faces':
      'Guarda las fatschas. Il cub ha 6 quadrats tuttina. In quadrat è plat. Il cub pos ti prender en maun.',
    'geo.solids.name.lesson.practice': 'Ussa ti: Co sa numna il corp?',

    'geo.cubes.count.prompt.iso': 'Quants cubs ha l’edifizi?',
    'geo.cubes.count.prompt.hidden': 'Nagin cub na flutga. Quants cubs ha l’edifizi?',
    'geo.cubes.count.prompt.plan':
      'Quai è il plan da construcziun d’in edifizi da cubs. Quants cubs dovri?',
    'geo.cubes.count.prompt.missing':
      'L’edifizi duai daventar in quader: {cols} cubs lung, {rows} cubs lad e {height} cubs aut. Quants cubs mancan anc?',
    'geo.cubes.count.step.layer':
      '{layer, plural, =1 {Stresa sut} other {Stresa #}}: {count} cubs.',
    'geo.cubes.count.step.sum': 'Ensemen èn quai {n} cubs.',
    'geo.cubes.count.step.towers':
      'Mintga dumber en il plan da construcziun è ina tur. El di quants cubs che stattan là in sin l’auter.',
    'geo.cubes.count.step.under':
      'Nagin cub na flutga: Sut mintga cub stat in cub, era sche ti na vesas betg el. Il plan da construcziun mussa las turs da sura.',
    'geo.cubes.count.step.full': 'Il quader entir ha {n} cubs.',
    'geo.cubes.count.step.there': 'En l’edifizi èn gia {n} cubs.',
    'geo.cubes.count.step.missing': 'I mancan {n} cubs.',
    'geo.cubes.count.hint.tower': 'Mintga dumber è ina tur da cubs.',
    'geo.cubes.count.hint.add': 'Dumbra ensemen tut ils dumbers en il plan da construcziun.',
    'geo.cubes.count.hint.full': 'Quants cubs ha ina stresa plaina? Quantas stresas ha il quader?',
    'geo.cubes.count.hint.layers': 'Dumbra stresa per stresa, l’emprim quella sut.',
    'geo.cubes.count.hint.under': 'La stresa sut ha {n} cubs. Sin tge stattan ils cubs sura?',
    'geo.cubes.count.hint.bottom': 'La stresa sut ha {n} cubs.',
    'geo.cubes.count.feedback.columns':
      'Ti has dumbrà ils champs. Mintga dumber di quants cubs che stattan là in sin l’auter.',
    'geo.cubes.count.feedback.visible':
      'Ti has dumbrà mo ils cubs che ti vesas. Nagin cub na flutga: Sin tge stattan ils cubs sura?',
    'geo.cubes.count.lesson.layers':
      'Dumbra stresa per stresa. En la stresa sut stattan 4 cubs, sura 2. Ensemen èn quai 6.',
    'geo.cubes.count.lesson.float':
      'Nagin cub na flutga. Sut mintga cub sura stat in cub, era sche ti na vesas betg el.',
    'geo.cubes.count.lesson.practice': 'Ussa dumbras ti ils cubs.',
    'geo.cubes.count.lesson.plan-iso':
      'Quest edifizi da cubs ha 4 turs. Insaquants cubs èn zuppads.',
    'geo.cubes.count.lesson.plan':
      'Il plan da construcziun mussa l’edifizi da sura. En mintga champ stat quants cubs che stattan là in sin l’auter. La lingia grossa è davant.',
    'geo.cubes.count.lesson.practice-plan': 'Ussa quintas ti cun il plan da construcziun.',

    'geo.solids.count.prompt.faces': `Quantas fatschas ha ${RM_THE}?`,
    'geo.solids.count.prompt.edges': `Quants urs ha ${RM_THE}?`,
    'geo.solids.count.prompt.vertices': `Quants cantuns ha ${RM_THE}?`,
    'geo.solids.count.prompt.flat': `Quantas fatschas planas ha ${RM_THE}?`,
    'geo.solids.count.prompt.squares': `Quantas fatschas ${RM_OF} èn quadrats?`,
    'geo.solids.count.prompt.triangles': `Quantas fatschas ${RM_OF} èn triangels?`,
    'geo.solids.count.prompt.rectangles': `Quantas fatschas ${RM_OF} èn rectangels?`,
    'geo.solids.count.prompt.length': 'Quants urs dal quader èn {length} lungs?',
    'geo.solids.count.step.hidden-faces': 'Pensa era a las fatschas davos e sut.',
    'geo.solids.count.step.hidden': 'Las lingias stritgadas èn urs davos. Dumbra era quels.',
    'geo.solids.count.step.faces.cube':
      'Davant e davos, sura e sut, a sanestra e a dretga: mintgamai in quadrat.',
    'geo.solids.count.step.faces.cuboid':
      'Davant e davos, sura e sut, a sanestra e a dretga: mintgamai in rectangel.',
    'geo.solids.count.step.faces.prism':
      'Davant e davos è mintgamai in triangel. Enturn enturn èn 3 rectangels.',
    'geo.solids.count.step.faces.pyramid': 'Sut è in quadrat. Vers la piz van 4 triangels.',
    'geo.solids.count.step.edges.cube': 'Sura 4 urs, sut 4 urs, da la vart 4 urs.',
    'geo.solids.count.step.edges.cuboid': 'Sura 4 urs, sut 4 urs, da la vart 4 urs.',
    'geo.solids.count.step.edges.prism': 'Davant 3 urs, davos 3 urs, tranteren 3 urs.',
    'geo.solids.count.step.edges.pyramid': 'Sut 4 urs, ultra da quai 4 urs vers la piz.',
    'geo.solids.count.step.vertices.cube': 'Sura 4 cantuns, sut 4 cantuns.',
    'geo.solids.count.step.vertices.cuboid': 'Sura 4 cantuns, sut 4 cantuns.',
    'geo.solids.count.step.vertices.prism': 'Davant 3 cantuns, davos 3 cantuns.',
    'geo.solids.count.step.vertices.pyramid': 'Sut 4 cantuns, ultra da quai la piz.',
    'geo.solids.count.step.flat.cylinder':
      'Sura e sut è in rudi. Enturn enturn è la fatscha tortida.',
    'geo.solids.count.step.flat.cone': 'Sut è in rudi. Il rest da la fatscha è tortì.',
    'geo.solids.count.step.flat.sphere': 'La culla è tortida dapertut.',
    'geo.solids.count.step.directions':
      'In quader ha urs en 3 direcziuns: lunghezza, ladezza ed autezza. En mintga direcziun èn 4 urs tuttina lungs.',
    'geo.solids.count.step.result.faces': `${RM_THE_CAP} ha {n} fatschas.`,
    'geo.solids.count.step.result.edges': `${RM_THE_CAP} ha {n} urs.`,
    'geo.solids.count.step.result.vertices': `${RM_THE_CAP} ha {n} cantuns.`,
    'geo.solids.count.step.result.flat': `${RM_THE_CAP} ha {n, plural, one {# fatscha plana} other {# fatschas planas}}.`,
    'geo.solids.count.step.result.squares':
      '{n, plural, one {# fatscha è in quadrat} other {# fatschas èn quadrats}}.',
    'geo.solids.count.step.result.triangles':
      '{n, plural, one {# fatscha è in triangel} other {# fatschas èn triangels}}.',
    'geo.solids.count.step.result.rectangles':
      '{n, plural, one {# fatscha è in rectangel} other {# fatschas èn rectangels}}.',
    'geo.solids.count.step.result.length': '{n} urs èn {length} lungs.',
    'geo.solids.count.hint.faces':
      'Dumbra in suenter l’auter: davant, davos, sura, sut, da las varts.',
    'geo.solids.count.hint.edges': 'In ur è ina lingia, nua che duas fatschas s’entaupan.',
    'geo.solids.count.hint.vertices': 'In cantun è in punct, nua che urs s’entaupan.',
    'geo.solids.count.hint.hidden':
      'Pensa a la vart davos: Lingias stritgadas èn urs che ti na vesas betg.',
    'geo.solids.count.hint.flat': 'Ina fatscha plana è dal tut plata. Il corp po star sin ella.',
    'geo.solids.count.hint.flat.cylinder': 'Guarda sura e sut.',
    'geo.solids.count.hint.flat.cone': 'Guarda sut e tar la piz.',
    'geo.solids.count.hint.flat.sphere': 'Ha la culla in lieu plat?',
    'geo.solids.count.hint.cube': 'Tar il cub èn tut las fatschas tuttina.',
    'geo.solids.count.hint.prism': 'Guarda davant e davos, lura enturn enturn.',
    'geo.solids.count.hint.pyramid': 'Guarda sut, lura las fatschas fin tar la piz.',
    'geo.solids.count.hint.parallel': 'Tar il quader èn urs en la medema direcziun tuttina lungs.',
    'geo.solids.count.feedback.visible':
      'Ti has dumbrà mo quai che sa vesa davant. Era la vart davos tutga latiers: Las lingias stritgadas èn urs davos.',
    'geo.solids.count.feedback.edge-per-face':
      'Ti has dumbrà mintga ur duas giadas. Mintga ur tutga tar duas fatschas.',
    'geo.solids.count.feedback.mixed.faces':
      'Dumandadas èn las fatschas. Ina fatscha è in toc plat, betg ina lingia e betg in punct.',
    'geo.solids.count.feedback.mixed.edges':
      'Dumandads èn ils urs. In ur è ina lingia, in cantun è in punct.',
    'geo.solids.count.feedback.mixed.vertices':
      'Dumandads èn ils cantuns. In cantun è in punct, nua che urs s’entaupan.',
    'geo.solids.count.lesson.words':
      'In corp ha fatschas, urs e cantuns. Nua che duas fatschas s’entaupan, è in ur. Nua che urs s’entaupan, è in cantun.',
    'geo.solids.count.lesson.touch':
      'Va cun il det lung in ur. Dumbra tar il cub: sura 4, sut 4, da la vart 4. Quai èn 12 urs.',
    'geo.solids.count.lesson.practice': 'Ussa dumbras ti.',

    'geo.nets.yes': 'Gea',
    'geo.nets.no': 'Na',
    'geo.nets.prompt.yesno': 'È quai ina rait da cub?',
    'geo.nets.prompt.pick': 'Tge figura è ina rait da cub?',
    'geo.nets.prompt.pick-not': 'Tge figura n’è nagina rait da cub?',
    'geo.nets.prompt.opposite': 'La rait vegn plegada ad in cub. Tge fatscha è visavi dad A?',
    'geo.nets.prompt.dice':
      'Quai è la rait d’in dad. Tge dumber tutga sin il champ cun il segn da dumonda?',
    'geo.nets.prompt.cuboid':
      'Quai è la rait d’in quader. Quant lung è l’ur cun il segn da dumonda?',
    'geo.nets.step.base':
      'Prenda in quadrat sco fund e plaja ils vischins ensi. Mintga quadrat arriva sin in’autra vart dal cub.',
    'geo.nets.step.yes': '{yes}, quai è ina rait da cub.',
    'geo.nets.step.no': '{no}, quai n’è nagina rait da cub.',
    'geo.nets.step.not.block':
      'Quatter quadrats furman in champ da 2 giada 2. Cun plegar èn dus da quels in sin l’auter.',
    'geo.nets.step.not.row':
      'Dapli che 4 quadrats èn en ina lingia. Enturn il cub han mo 4 plazza.',
    'geo.nets.step.not.side':
      'Ils dus auters quadrats èn sin la medema vart da la lingia da quatter. Cun plegar èn duas fatschas ina sin l’autra.',
    'geo.nets.step.not-at.block': '{letter}: Quatter quadrats furman in champ da 2 giada 2.',
    'geo.nets.step.not-at.row': '{letter}: Dapli che 4 quadrats èn en ina lingia.',
    'geo.nets.step.not-at.side':
      '{letter}: Ils dus auters quadrats èn sin la medema vart da la lingia da quatter.',
    'geo.nets.step.only': 'Mo {letter} è ina rait da cub.',
    'geo.nets.step.only-not': 'Pia n’è {letter} nagina rait da cub.',
    'geo.nets.step.never-touch': 'Fatschas visavi na sa tutgan mai en la rait.',
    'geo.nets.step.row':
      'Tranter {a} e {b} è en ina lingia exact in quadrat. Ils dus quadrats dadora èn in visavi da l’auter.',
    'geo.nets.step.fold':
      'Plaja en il chau: Prenda {a} sco fund e plaja ils vischins ensi. {b} daventa il viertgel.',
    'geo.nets.step.opposite': '{b} è visavi dad A.',
    'geo.nets.step.seven': 'Sin in dad dattan ils puncts da fatschas visavi ensemen 7.',
    'geo.nets.step.dice': 'Sin il champ tutga il {n}.',
    'geo.nets.step.cuboid.fold':
      'Plaja la rait en il chau. Urs che s’entaupan cun plegar èn tuttina lungs.',
    'geo.nets.step.cuboid.flap-top':
      'La fatscha laterala dretga è uschè lada sco la fatscha sut è auta: Quests urs s’entaupan.',
    'geo.nets.step.cuboid.top-side':
      'La terza fatscha da sut è uschè auta sco la fatscha laterala sanestra è lada: Quests urs s’entaupan.',
    'geo.nets.step.cuboid.back-side':
      'La fatscha sura è uschè auta sco las fatschas lateralas: Tut ils urs en questa direcziun èn tuttina lungs.',
    'geo.nets.step.cuboid.result': 'L’ur è {n} cm lung.',
    'geo.nets.hint.rules': 'Tschertga in champ da 2 giada 2 e lingias cun dapli che 4 quadrats.',
    'geo.nets.hint.fold': 'Plaja en il chau: Prenda in quadrat sco fund e plaja ils vischins ensi.',
    'geo.nets.hint.never-touch': 'Fatschas visavi na sa tutgan mai en la rait.',
    'geo.nets.hint.skip': 'Va dad A en ina lingia e siglia sur in quadrat.',
    'geo.nets.hint.seven': 'Ils puncts da fatschas visavi dattan ensemen 7.',
    'geo.nets.hint.opposite': 'Tge champ è visavi dal segn da dumonda?',
    'geo.nets.hint.cuboid.fold': 'Fa endament co che ti plajas la rait ad in quader.',
    'geo.nets.hint.cuboid.meet': 'Tge ur s’entaupa cun plegar cun l’ur cun il segn da dumonda?',
    'geo.nets.feedback.six':
      'Sis quadrats na bastan betg adina. Plaja en il chau: Èn duas fatschas ina sin l’autra?',
    'geo.nets.feedback.neighbour':
      '{b} tutga A. Vischins han in ur cuminaivel, fatschas visavi na sa tutgan mai.',
    'geo.nets.feedback.dice':
      'Il {m} è sper il segn da dumonda, betg visavi. Tschertga l’emprim il champ visavi.',
    'geo.nets.lesson.net':
      'Sche ti tagls si in cub lung insaquants urs e al metta plat, survegns ti ina rait da cub. Ella consista da 6 quadrats.',
    'geo.nets.lesson.fold':
      'Plegar en il chau: Prenda in quadrat sco fund. Plaja ils vischins ensi. Il quadrat suenter il proxim en ina lingia daventa il viertgel: El è visavi dal fund.',
    'geo.nets.lesson.rules':
      'I dat 11 differentas raits da cub. Duas reglas gidan: Mai 4 quadrats en in champ da 2 giada 2. Il pli 4 quadrats en ina lingia.',
    'geo.nets.lesson.practice': 'Ussa ti: È quai ina rait da cub?',

    'geo.solids.summary.h-names': 'Ils corps',
    'geo.solids.summary.names':
      'Cub, quader, prisma triangular, piramida quadratica, cilinder, cun e culla èn corps. Culla, cilinder e cun pon rullar. Ils auters han mo fatschas planas.',
    'geo.solids.summary.cuboid': 'In quader. Las lingias stritgadas èn urs davos.',
    'geo.solids.summary.h-cubes': 'Edifizis da cubs',
    'geo.solids.summary.cubes':
      'Dumbra stresa per stresa, u dumbra ensemen ils dumbers en il plan da construcziun. Nagin cub na flutga.',
    'geo.solids.summary.h-count': 'Fatschas, urs, cantuns',
    'geo.solids.summary.count':
      'Cub e quader: 6 fatschas, 12 urs, 8 cantuns. Prisma triangular: 5 fatschas, 9 urs, 6 cantuns. Piramida quadratica: 5 fatschas, 8 urs, 5 cantuns.',
    'geo.solids.summary.edges':
      'Dumbrar urs: sura 4, sut 4, da la vart 4. Uschia dumbras ti mintga ur exact ina giada.',
    'geo.solids.summary.h-nets': 'Raits da cub',
    'geo.solids.summary.nets':
      'Ina rait da cub ha 6 quadrats: mai in champ da 2 giada 2, il pli 4 en ina lingia. En ina lingia da trais èn ils dus quadrats dadora in visavi da l’auter. Sin il dad dattan ils puncts da fatschas visavi 7.',
    'geo.solids.summary.word.face': 'fatscha',
    'geo.solids.summary.meaning.face': 'In toc plan u tortì da la surfatscha d’in corp.',
    'geo.solids.summary.word.edge': 'ur',
    'geo.solids.summary.meaning.edge': 'Ina lingia, nua che duas fatschas s’entaupan.',
    'geo.solids.summary.word.vertex': 'cantun',
    'geo.solids.summary.meaning.vertex': 'In punct, nua che urs s’entaupan.',
    'geo.solids.summary.word.net': 'rait',
    'geo.solids.summary.meaning.net': 'Ina figura plata che sa lascha plegar al corp.',
    'geo.solids.summary.word.plan': 'plan da construcziun',
    'geo.solids.summary.meaning.plan':
      'L’edifizi da cubs da sura, cun il dumber da cubs en mintga champ.',

    'geo.solids.use.dice.who': 'In uffant che fa in dad',
    'geo.solids.use.dice.said':
      'Per il gieu da las stgalas fa el in dad da carton. Per ch’el saja correct, èn 1 e 6, 2 e 5, 3 e 4 in visavi da l’auter: ensemen adina 7.',
    'geo.solids.use.pallet.who': 'Ina logisticra EFZ',
    'geo.solids.use.pallet.said':
      'Ella stivla stgatlas tuttina sin ina paletta: 4 giada 3 stgatlas en ina stresa, 5 stresas aut. Ella dumbra stresa per stresa: {eq} stgatlas.',
    'geo.solids.use.pallet.layers': 'Stresas',
    'geo.solids.use.pallet.boxes': 'Stgatlas',
    'geo.solids.use.packaging.who': 'In tecnolog da pachetaziun EFZ',
    'geo.solids.use.packaging.said':
      'El dissegna la rait plata d’ina stgatla da carton. Ella sto sa laschar plegar senza surposiziun e survegn tocs per cular.',
    'geo.solids.use.wall.who': 'Ina mirunza EFZ',
    'geo.solids.use.wall.said':
      'Ella construescha in mir stresa per stresa, sco in edifizi da cubs: 12 quadrels en ina stresa, 8 stresas. Quai èn {eq} quadrels.',
  },
}
