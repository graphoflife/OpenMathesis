/**
 * Messages of geo.trig-right (vocabulary: theory.md section 9), in all five locales.
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'geo.trig-right.deg': '{n}°',
    'geo.trig-right.deg.spoken': '{n} Grad',
    'geo.trig-right.unit.cm': 'cm',
    'geo.trig-right.unit.cm.spoken': 'Zentimeter',
    'geo.trig-right.unit.m': 'm',
    'geo.trig-right.unit.m.spoken': 'Meter',
    'geo.trig-right.greek.alpha': 'Alpha',
    'geo.trig-right.greek.beta': 'Beta',
    'geo.trig-right.greek.gamma': 'Gamma',
    'geo.trig-right.greek.epsilon': 'Epsilon',
    'geo.trig-right.greek.phi': 'Phi',
    'geo.trig-right.fn.sin': 'sin',
    'geo.trig-right.fn.sin.spoken': 'Sinus',
    'geo.trig-right.fn.cos': 'cos',
    'geo.trig-right.fn.cos.spoken': 'Kosinus',
    'geo.trig-right.fn.tan': 'tan',
    'geo.trig-right.fn.tan.spoken': 'Tangens',
    'geo.trig-right.inv.sin': 'sin⁻¹',
    'geo.trig-right.inv.sin.spoken': 'Arkussinus von',
    'geo.trig-right.inv.cos': 'cos⁻¹',
    'geo.trig-right.inv.cos.spoken': 'Arkuskosinus von',
    'geo.trig-right.inv.tan': 'tan⁻¹',
    'geo.trig-right.inv.tan.spoken': 'Arkustangens von',
    'geo.trig-right.fn-name.sin': 'Sinus',
    'geo.trig-right.fn-name.cos': 'Kosinus',
    'geo.trig-right.fn-name.tan': 'Tangens',
    'geo.trig-right.over': 'durch',
    'geo.trig-right.times': 'mal',
    'geo.trig-right.plus': 'plus',
    'geo.trig-right.minus': 'minus',
    'geo.trig-right.equals': 'gleich',
    'geo.trig-right.approx': 'ungefähr',
    'geo.trig-right.role.opp': 'Gegenkathete',
    'geo.trig-right.role.adj': 'Ankathete',
    'geo.trig-right.role.hyp': 'Hypotenuse',
    'geo.trig-right.step.name':
      'Von {angle} aus gesehen: {opp} ist die Gegenkathete, {adj} die Ankathete und {hyp} die Hypotenuse.',
    'geo.trig-right.calculator': 'Taschenrechner erlaubt (Modus DEG).',
    'geo.trig-right.round1': 'Runde auf eine Dezimale.',
    'geo.trig-right.round2': 'Runde auf zwei Dezimalen.',

    'geo.trig-right.ratios.prompt.name': 'Welche Seite ist die {role} von {angle}?',
    'geo.trig-right.ratios.prompt.which': 'Was ist das Verhältnis {ratio} für den Winkel {angle}?',
    'geo.trig-right.ratios.none': 'keines davon',
    'geo.trig-right.ratios.prompt.ratio': 'Gib {fn} als Bruch an.',
    'geo.trig-right.ratios.prompt.identity':
      'Für einen spitzen Winkel α gilt {given}. Berechne {ask} als Bruch.',
    'geo.trig-right.ratios.prompt.exact': 'Gib den exakten Wert von {fn} an, ohne Taschenrechner.',
    'geo.trig-right.ratios.step.name-result': 'Gesucht ist die {role}: {x}.',
    'geo.trig-right.ratios.step.which-roles':
      'Im Verhältnis {ratio} steht die {num} oben und die {den} unten.',
    'geo.trig-right.ratios.step.which-none':
      'Das ist keines der drei: {ratio} ist der Kehrwert von einem der Verhältnisse.',
    'geo.trig-right.ratios.step.which-result': 'Das ist {def}.',
    'geo.trig-right.ratios.step.ratio-rule': 'Es gilt: {fn} = {num} durch {den}.',
    'geo.trig-right.ratios.step.ratio-result': 'Setze die Längen ein: {chain}',
    'geo.trig-right.ratios.step.exact-half':
      'Halbiere ein gleichseitiges Dreieck mit Seite 2. Das halbe Dreieck hat die Seiten 1, √3 und 2 und die Winkel 30°, 60° und 90°. Der Seite 1 liegt der 30°-Winkel gegenüber.',
    'geo.trig-right.ratios.step.exact-square':
      'Halbiere ein Quadrat mit Seite 1 längs der Diagonale. Die Katheten sind 1, die Hypotenuse ist √2, beide spitzen Winkel sind 45°.',
    'geo.trig-right.ratios.step.exact-result': 'Lies das Verhältnis ab: {chain}',
    'geo.trig-right.ratios.step.identity-draw':
      'Zeichne ein rechtwinkliges Dreieck mit der {known} {p} und der Hypotenuse {h}.',
    'geo.trig-right.ratios.step.identity-pyth':
      'Die {missing} kommt aus dem Satz des Pythagoras: {chain}',
    'geo.trig-right.ratios.step.identity-result': 'Lies ab: {chain}',
    'geo.trig-right.ratios.hint.mark':
      'Suche zuerst den markierten Winkel. Die Seite gegenüber ist die Gegenkathete.',
    'geo.trig-right.ratios.hint.roles':
      'Die Hypotenuse liegt dem rechten Winkel gegenüber. Die Ankathete liegt am markierten Winkel an.',
    'geo.trig-right.ratios.hint.def': 'Es gilt {def}.',
    'geo.trig-right.ratios.hint.identity-draw':
      'Zeichne ein rechtwinkliges Dreieck, das zu diesem Wert passt.',
    'geo.trig-right.ratios.hint.identity-pyth':
      'Die dritte Seite findest du mit dem Satz des Pythagoras.',
    'geo.trig-right.ratios.hint.exact-half':
      'Denke an ein halbes gleichseitiges Dreieck mit Seite 2.',
    'geo.trig-right.ratios.hint.exact-square': 'Denke an ein halbes Quadrat mit Seite 1.',
    'geo.trig-right.ratios.hint.exact-read':
      'Schreibe das Verhältnis der passenden Seiten auf, mit Wurzel.',
    'geo.trig-right.ratios.feedback.sin-cos-swapped':
      'Gegenkathete und Ankathete sind vertauscht. Die Gegenkathete liegt {angle} gegenüber, die Ankathete liegt an {angle} an.',
    'geo.trig-right.ratios.feedback.sin-cos-swapped-identity':
      'Das ist der gegebene Wert. Gesucht ist der andere: Zeichne das Dreieck und berechne die dritte Seite.',
    'geo.trig-right.ratios.feedback.tan-inverted':
      'Das ist Ankathete durch Gegenkathete, also umgekehrt. Der Tangens ist Gegenkathete durch Ankathete.',
    'geo.trig-right.ratios.feedback.hyp-in-numerator':
      'Das Verhältnis steht auf dem Kopf. Die Hypotenuse ist die längste Seite und steht unten: Sinus und Kosinus sind kleiner als 1.',
    'geo.trig-right.ratios.feedback.exact-complement':
      'Das ist der Wert für {other}, nicht für {deg}. Im halben gleichseitigen Dreieck liegt der 60°-Winkel der Seite √3 gegenüber.',
    'geo.trig-right.ratios.feedback.no-squares':
      'Sinus und Kosinus ergeben zusammen nicht 1. Es gilt (sin α)² + (cos α)² = 1. Zeichne das Dreieck und berechne die dritte Seite mit Pythagoras.',

    'geo.trig-right.solve.prompt.side': 'Berechne {x}.',
    'geo.trig-right.solve.prompt.bare-side':
      'Im rechtwinkligen Dreieck ABC mit γ = 90° ist {angle} und {given}. Berechne {x}.',
    'geo.trig-right.solve.prompt.values': 'Es gilt {sin}, {cos} und {tan}.',
    'geo.trig-right.solve.prompt.exact':
      'Gib das exakte Ergebnis an, mit Wurzel und ohne Taschenrechner.',
    'geo.trig-right.solve.prompt.angle': 'Berechne den Winkel {angle}.',
    'geo.trig-right.solve.prompt.bare-angle':
      'Im rechtwinkligen Dreieck ABC mit γ = 90° ist {g1} und {g2}. Berechne den Winkel {angle}.',
    'geo.trig-right.solve.step.pick':
      'Gegeben ist die {s1}, gesucht die {s2}. Diese zwei Seiten verbindet der {fn}.',
    'geo.trig-right.solve.step.pick-angle':
      'Gegeben sind die {s1} und die {s2}. Diese zwei Seiten verbindet der {fn}.',
    'geo.trig-right.solve.step.equation': 'Schreibe die Gleichung mit dem Bruch: {chain}',
    'geo.trig-right.solve.step.solve': 'Löse nach der Unbekannten auf: {chain}',
    'geo.trig-right.solve.step.check-side':
      'Gerundet ist {res}. Probe: Die Hypotenuse ist mit {hyp} die längste Seite.',
    'geo.trig-right.solve.step.ratio': 'Berechne das Verhältnis: {chain}',
    'geo.trig-right.solve.step.inverse': 'Die Umkehrfunktion gibt den Winkel: {chain}',
    'geo.trig-right.solve.step.check-angle':
      'Also ist {res}. Probe: Der Winkel liegt zwischen 0° und 90°. Dem grösseren spitzen Winkel liegt die längere Kathete gegenüber.',
    'geo.trig-right.solve.hint.pick':
      'Welche zwei Seiten sind gegeben oder gesucht? Wähle danach Sinus, Kosinus oder Tangens.',
    'geo.trig-right.solve.hint.equation':
      'Es gilt {def}. Setze die Zahlen ein und löse nach der Unbekannten auf.',
    'geo.trig-right.solve.hint.inverse':
      'Berechne zuerst das Verhältnis. Dann gibt die Taste sin⁻¹, cos⁻¹ oder tan⁻¹ den Winkel.',
    'geo.trig-right.solve.feedback.sin-cos-swapped':
      'Da passt die Funktion nicht. Von {angle} aus gesehen geht es um die {s1} und die {s2}: Benenne die Seiten von {angle} aus.',
    'geo.trig-right.solve.feedback.radians':
      'Der Taschenrechner rechnet im Bogenmass (RAD). Stelle ihn auf Grad (DEG) um: sin 30° muss 0.5 geben.',
    'geo.trig-right.solve.feedback.inverted-equation':
      'Hier wurde multipliziert statt dividiert oder umgekehrt. Schreibe zuerst die Gleichung mit dem Bruch, dann löse auf. Die Hypotenuse muss die längste Seite sein.',
    'geo.trig-right.solve.feedback.ratio-as-angle':
      'Das ist das Verhältnis, noch nicht der Winkel. Wende die Umkehrfunktion an, zum Beispiel sin⁻¹.',
    'geo.trig-right.solve.feedback.complement':
      'Das ist der andere spitze Winkel. Welcher Winkel ist gesucht? Benenne die Seiten von ihm aus.',

    'geo.trig-right.apply.prompt.slope-angle':
      'Ein Strassenschild zeigt {p} % Steigung: Die Strasse steigt {p} m auf 100 m waagrechte Strecke. Wie gross ist der Steigungswinkel?',
    'geo.trig-right.apply.prompt.slope-percent':
      'Eine Strasse steigt unter einem Winkel von {alpha} an. Wie viel Prozent Steigung zeigt das Schild?',
    'geo.trig-right.apply.prompt.ladder-height':
      'Eine Leiter von {len} Länge lehnt an einer Wand. Sie bildet mit dem Boden einen Winkel von {alpha}. Wie hoch reicht sie an der Wand?',
    'geo.trig-right.apply.prompt.ladder-foot':
      'Eine Leiter von {len} Länge lehnt an einer Wand. Sie bildet mit dem Boden einen Winkel von {alpha}. Wie weit steht ihr Fuss von der Wand entfernt?',
    'geo.trig-right.apply.prompt.elevation-tower':
      'Du stehst {d} vom Fuss eines Turms entfernt und siehst die Spitze unter dem Höhenwinkel {eps}. Wie hoch ist der Turm?',
    'geo.trig-right.apply.prompt.elevation-tree':
      'Du stehst {d} vom Stamm eines Baums entfernt und siehst die Spitze unter dem Höhenwinkel {eps}. Wie hoch ist der Baum?',
    'geo.trig-right.apply.prompt.eye': 'Deine Augen sind {eye} über dem Boden.',
    'geo.trig-right.apply.prompt.depression-summit':
      'Von einem Aussichtspunkt {h} über einem See siehst du ein Boot unter dem Tiefenwinkel {delta}. Wie weit ist das Boot waagrecht entfernt?',
    'geo.trig-right.apply.prompt.depression-bridge':
      'Von einer Brücke {h} über dem Talboden siehst du ein Haus unter dem Tiefenwinkel {delta}. Wie weit ist das Haus waagrecht entfernt?',
    'geo.trig-right.apply.prompt.depression-plane':
      'Ein Flugzeug fliegt {h} über dem Boden. Die Pilotin sieht den Anfang der Piste unter dem Tiefenwinkel {delta}. Wie weit ist die Piste waagrecht entfernt?',
    'geo.trig-right.apply.prompt.iso-gable':
      'Zwei Dachsparren von je {s} Länge treffen sich am First unter dem Winkel {gamma}. Wie breit ist der Giebel unten?',
    'geo.trig-right.apply.prompt.iso-compass':
      'Die Schenkel eines Zirkels sind je {s} lang und um {gamma} geöffnet. Wie weit liegen die Spitzen auseinander?',
    'geo.trig-right.apply.prompt.rafter':
      'Ein Dach hat eine Neigung von {alpha}. Von der Mauer bis unter den First sind es waagrecht {w}. Wie lang ist ein Sparren?',
    'geo.trig-right.apply.prompt.twostep':
      'Du siehst die Spitze eines Turms unter dem Höhenwinkel {a1}. Dann gehst du {d} geradeaus auf den Turm zu und misst {a2}. Wie hoch ist der Turm?',
    'geo.trig-right.apply.step.slope-meaning':
      '{p} % Steigung heisst: {p} m Höhe auf 100 m waagrechte Strecke.',
    'geo.trig-right.apply.step.slope-tan':
      'Höhe und waagrechte Strecke sind Gegenkathete und Ankathete: {chain}',
    'geo.trig-right.apply.step.slope-angle': 'Der Steigungswinkel: {chain}',
    'geo.trig-right.apply.step.slope-meaning-percent':
      'Die Prozentzahl ist die Höhe auf 100 m waagrechte Strecke.',
    'geo.trig-right.apply.step.slope-rise': 'Auf 100 m waagrecht steigt die Strasse um {chain}',
    'geo.trig-right.apply.step.slope-percent': 'Die Steigung ist also etwa {p} %.',
    'geo.trig-right.apply.step.ladder-height':
      'Die Leiter ist die Hypotenuse, die Höhe an der Wand die Gegenkathete des Winkels am Boden. Diese zwei verbindet der Sinus.',
    'geo.trig-right.apply.step.ladder-foot':
      'Die Leiter ist die Hypotenuse, der Abstand zur Wand die Ankathete. Diese zwei verbindet der Kosinus.',
    'geo.trig-right.apply.step.result': 'Ergebnis: {chain} {unit}',
    'geo.trig-right.apply.step.elevation':
      'Der Abstand ist die Ankathete, die Höhe die Gegenkathete des Höhenwinkels. Diese zwei verbindet der Tangens.',
    'geo.trig-right.apply.step.elevation-eye':
      'Der Höhenwinkel beginnt auf Augenhöhe. Berechne zuerst die Höhe über deinen Augen: Der Abstand ist die Ankathete, das gibt den Tangens.',
    'geo.trig-right.apply.step.elevation-tan': 'Mit dem Tangens: {chain}',
    'geo.trig-right.apply.step.add-eye': 'Zähle die Augenhöhe dazu: {chain}',
    'geo.trig-right.apply.step.answer': 'Ergebnis: etwa {res}.',
    'geo.trig-right.apply.step.depression':
      'Der Tiefenwinkel {delta} beginnt bei der Waagrechten. Unten im Dreieck liegt derselbe Winkel (Wechselwinkel). Die Höhe ist seine Gegenkathete, die gesuchte Strecke seine Ankathete.',
    'geo.trig-right.apply.step.depression-tan': 'Gleichung: {chain}',
    'geo.trig-right.apply.step.iso-split':
      'Die Höhe teilt das gleichschenklige Dreieck in zwei rechtwinklige Dreiecke. Sie halbiert die Basis und den Winkel an der Spitze: {half}.',
    'geo.trig-right.apply.step.iso-half':
      'Die halbe Basis ist die Gegenkathete des halben Winkels: {chain}',
    'geo.trig-right.apply.step.iso-double': 'Verdopple: {chain} {unit}',
    'geo.trig-right.apply.step.rafter':
      'Der Sparren ist die Hypotenuse, die waagrechte Strecke die Ankathete des Neigungswinkels. Diese zwei verbindet der Kosinus.',
    'geo.trig-right.apply.step.rafter-cos': 'Gleichung: {chain}',
    'geo.trig-right.apply.step.twostep-unknowns':
      'Es gibt zwei Unbekannte: die Höhe h und den Abstand x vom näheren Punkt bis zum Turm.',
    'geo.trig-right.apply.step.twostep-equations': 'Zwei rechtwinklige Dreiecke: {near} und {far}.',
    'geo.trig-right.apply.step.twostep-x': 'Setze gleich und löse nach x auf: {chain}',
    'geo.trig-right.apply.step.twostep-h': 'Dann die Höhe: {chain} {unit}',
    'geo.trig-right.apply.hint.slope':
      'Die Prozentzahl ist Höhe durch waagrechte Strecke, mal 100.',
    'geo.trig-right.apply.hint.slope-tan':
      'Höhe durch waagrechte Strecke ist der Tangens des Steigungswinkels.',
    'geo.trig-right.apply.hint.sketch':
      'Mach eine Skizze: Wo ist der rechte Winkel, wo der gegebene Winkel?',
    'geo.trig-right.apply.hint.pick':
      'Welche zwei Seiten sind gegeben oder gesucht? Wähle danach Sinus, Kosinus oder Tangens.',
    'geo.trig-right.apply.hint.depression':
      'Der Tiefenwinkel beginnt bei der Waagrechten, nicht bei der Senkrechten.',
    'geo.trig-right.apply.hint.elevation':
      'Der Abstand ist die Ankathete, die Höhe die Gegenkathete: Nimm den Tangens.',
    'geo.trig-right.apply.hint.eye':
      'Der Höhenwinkel wird auf Augenhöhe gemessen. Zähle am Schluss die Augenhöhe dazu.',
    'geo.trig-right.apply.hint.iso':
      'Zeichne die Höhe ein. Sie halbiert die Basis und den Winkel an der Spitze.',
    'geo.trig-right.apply.hint.twostep':
      'Nenne die Höhe h und den Abstand vom näheren Punkt bis zum Turm x.',
    'geo.trig-right.apply.hint.twostep-equations':
      'Schreibe für beide Punkte h mit dem Tangens auf und setze gleich.',
    'geo.trig-right.apply.feedback.percent-as-degrees':
      'Prozent sind keine Grad. 100 % Steigung sind 45°, nicht 90°. Nimm den Tangens.',
    'geo.trig-right.apply.feedback.percent-sin':
      'Die Steigung ist Höhe durch waagrechte Strecke, nicht durch die Länge der Strasse. Nimm tan⁻¹, nicht sin⁻¹.',
    'geo.trig-right.apply.feedback.eye-height-forgotten':
      'Das ist vom Boden aus gerechnet. Der Winkel wird auf Augenhöhe gemessen: Zähle die Augenhöhe dazu.',
    'geo.trig-right.apply.feedback.depression-from-vertical':
      'Der Tiefenwinkel beginnt bei der Waagrechten. Die Höhe ist die Gegenkathete, die waagrechte Strecke die Ankathete.',
    'geo.trig-right.apply.feedback.not-doubled':
      'Das ist die halbe Basis. Die Höhe teilt die Basis in zwei gleiche Teile: Verdopple noch.',
    'geo.trig-right.apply.feedback.half-angle-missed':
      'Die Höhe halbiert auch den Winkel an der Spitze. Im halben Dreieck liegt nur der halbe Winkel.',

    'geo.trig-right.lesson.practice': 'Jetzt du.',
    'geo.trig-right.lesson.ratios.names':
      'Im rechtwinkligen Dreieck heisst die Seite gegenüber dem rechten Winkel Hypotenuse. Von α aus gesehen liegt die Gegenkathete gegenüber, die Ankathete liegt an α an. Für β ist es umgekehrt.',
    'geo.trig-right.lesson.ratios.similar':
      'Diese drei rechtwinkligen Dreiecke haben denselben Winkel α, sie sind ähnlich. Gegenkathete durch Hypotenuse ist in allen gleich: 3/5 = 6/10 = 9/15. Das Verhältnis hängt nur vom Winkel ab.',
    'geo.trig-right.lesson.ratios.definitions':
      'Die Verhältnisse haben Namen. Sinus: Gegenkathete durch Hypotenuse. Kosinus: Ankathete durch Hypotenuse. Tangens: Gegenkathete durch Ankathete.',
    'geo.trig-right.lesson.solve.recipe':
      'So gehst du vor: Markiere den Winkel und benenne die Seiten von ihm aus. Welche zwei Seiten hast du, welche suchst du? Wähle Sinus, Kosinus oder Tangens. Schreibe die Gleichung mit dem Bruch und löse nach der Unbekannten auf.',
    'geo.trig-right.lesson.solve.denominator':
      'Steht die Unbekannte unten im Bruch, zum Beispiel sin 40° = 7 / x, dann multipliziere mit x und teile durch sin 40°: x = 7 / sin 40°. Probe: Die Hypotenuse ist die längste Seite.',
    'geo.trig-right.lesson.solve.angle':
      'Für einen Winkel rechnest du zuerst das Verhältnis aus. Die Taste sin⁻¹ (oder cos⁻¹, tan⁻¹) gibt den Winkel dazu. Stelle den Taschenrechner auf DEG: sin 30° muss 0.5 geben.',
    'geo.trig-right.lesson.solve.unit':
      'Mach die Hypotenuse 1 lang. Dann ist die Gegenkathete genau sin α und die Ankathete genau cos α.',
    'geo.trig-right.lesson.solve.unit-enlarged':
      'Ein Dreieck mit Hypotenuse 12 ist dieses Dreieck 12-mal vergrössert. Also ist seine Gegenkathete 12 · sin α und seine Ankathete 12 · cos α.',
    'geo.trig-right.lesson.apply.sketch':
      'Bei Anwendungen machst du zuerst eine Skizze. Suche das rechtwinklige Dreieck, markiere den gegebenen Winkel und die gesuchte Strecke. Dann rechnest du wie im Dreieck.',
    'geo.trig-right.lesson.apply.slope':
      'Eine Steigung von 12 % heisst: 12 m Höhe auf 100 m waagrecht. Der Steigungswinkel ist tan⁻¹(12/100), etwa 6.8°. 100 % sind 45°, nicht 90°.',
    'geo.trig-right.lesson.apply.horizontal':
      'Höhenwinkel ε und Tiefenwinkel δ beginnen beide bei der Waagrechten. Von der Hütte zum Gipfel und vom Gipfel zur Hütte sind sie gleich gross (Wechselwinkel).',

    'geo.trig-right.summary.h-ratios': 'Sinus, Kosinus, Tangens',
    'geo.trig-right.summary.names':
      'Von α aus: a ist die Gegenkathete, b die Ankathete, c die Hypotenuse gegenüber dem rechten Winkel.',
    'geo.trig-right.summary.definitions':
      'Gegenkathete durch Hypotenuse, Ankathete durch Hypotenuse, Gegenkathete durch Ankathete:',
    'geo.trig-right.summary.similar':
      'Alle rechtwinkligen Dreiecke mit demselben Winkel α sind ähnlich. Darum hängen die Verhältnisse nur von α ab, nicht von der Grösse.',
    'geo.trig-right.summary.h-solve': 'Seiten und Winkel berechnen',
    'geo.trig-right.summary.recipe':
      'Zuerst die Gleichung mit dem Bruch, dann auflösen. Die Unbekannte kann oben oder unten stehen.',
    'geo.trig-right.summary.angle':
      'Einen Winkel gibt die Umkehrfunktion. Der Taschenrechner muss auf DEG stehen.',
    'geo.trig-right.summary.exact':
      'Exakte Werte aus dem halben gleichseitigen Dreieck und dem halben Quadrat: sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2, tan 45° = 1.',
    'geo.trig-right.summary.h-apply': 'Anwendungen',
    'geo.trig-right.summary.slope':
      'Steigung in Prozent: Höhe durch waagrechte Strecke, mal 100. Der Steigungswinkel ist tan⁻¹ von Höhe durch waagrechte Strecke. 100 % sind 45°.',
    'geo.trig-right.summary.horizontal':
      'Höhenwinkel und Tiefenwinkel beginnen bei der Waagrechten. Der Höhenwinkel wird auf Augenhöhe gemessen: Die Augenhöhe kommt am Schluss dazu.',
    'geo.trig-right.word.hypotenuse': 'Hypotenuse',
    'geo.trig-right.word.hypotenuse.meaning': 'Die längste Seite, gegenüber dem rechten Winkel.',
    'geo.trig-right.word.opposite': 'Gegenkathete',
    'geo.trig-right.word.opposite.meaning': 'Die Kathete, die dem Winkel gegenüberliegt.',
    'geo.trig-right.word.adjacent': 'Ankathete',
    'geo.trig-right.word.adjacent.meaning': 'Die Kathete, die am Winkel anliegt.',
    'geo.trig-right.word.inverse': 'Arkussinus, sin⁻¹',
    'geo.trig-right.word.inverse.meaning':
      'Gibt zu einem Sinuswert den Winkel; ebenso cos⁻¹ und tan⁻¹.',
    'geo.trig-right.word.elevation': 'Höhenwinkel',
    'geo.trig-right.word.elevation.meaning':
      'Der Winkel von der Waagrechten nach oben zu einem Punkt.',
    'geo.trig-right.word.depression': 'Tiefenwinkel',
    'geo.trig-right.word.depression.meaning':
      'Der Winkel von der Waagrechten nach unten zu einem Punkt.',
    'geo.trig-right.word.gradient': 'Steigung',
    'geo.trig-right.word.gradient.meaning':
      'Höhe durch waagrechte Strecke, oft in Prozent angegeben.',
    'geo.trig-right.word.deg': 'Gradmass (DEG)',
    'geo.trig-right.word.deg.meaning': 'Die Einstellung des Taschenrechners für Winkel in Grad.',

    'geo.trig-right.use.cyclist.who': 'Eine Velofahrerin plant eine Passfahrt',
    'geo.trig-right.use.cyclist':
      'Ein Schild am Pass zeigt 9 % Steigung: 9 m Höhe auf 100 m waagrecht. Der Steigungswinkel ist tan⁻¹(0.09), nur etwa 5.1°. Für die Beine ist das trotzdem viel.',
    'geo.trig-right.use.cyclist.slider': 'Steigung in %',
    'geo.trig-right.use.cyclist.rise': 'Höhe auf 1 km waagrecht',
    'geo.trig-right.use.ski.who': 'Eine Familie im Skigebiet',
    'geo.trig-right.use.ski':
      'Eine Piste fällt auf 900 m Kartendistanz um 300 m. Das sind etwa 33 % Gefälle, der Winkel ist tan⁻¹(1/3), etwa 18.4°.',
    'geo.trig-right.use.rafter.who': 'Eine Zimmerin EFZ',
    'geo.trig-right.use.rafter':
      'Ein Dach hat 35° Neigung, die halbe Spannweite ist 4.5 m. Ein Sparren ist 4.5 m / cos 35° lang, etwa 5.49 m, ohne Dachvorsprung.',
    'geo.trig-right.use.tree.who': 'Ein Forstwart EFZ',
    'geo.trig-right.use.tree':
      'Er steht 25 m vom Baum entfernt und misst einen Höhenwinkel von 40°. Mit 1.7 m Augenhöhe ist der Baum etwa 25 m · tan 40° + 1.7 m, also rund 22.7 m hoch.',
    'geo.trig-right.use.survey.who': 'Eine Geomatikerin EFZ',
    'geo.trig-right.use.survey':
      'Sie misst am Hang eine schräge Distanz von 120 m bei 12° Neigung. Für den Plan braucht sie die waagrechte Distanz: 120 m · cos 12°, etwa 117.4 m.',
  },
  'fr-CH': {
    'geo.trig-right.deg': '{n}°',
    'geo.trig-right.deg.spoken': '{n} degrés',
    'geo.trig-right.unit.cm': 'cm',
    'geo.trig-right.unit.cm.spoken': 'centimètres',
    'geo.trig-right.unit.m': 'm',
    'geo.trig-right.unit.m.spoken': 'mètres',
    'geo.trig-right.greek.alpha': 'alpha',
    'geo.trig-right.greek.beta': 'bêta',
    'geo.trig-right.greek.gamma': 'gamma',
    'geo.trig-right.greek.epsilon': 'epsilon',
    'geo.trig-right.greek.phi': 'phi',
    'geo.trig-right.fn.sin': 'sin',
    'geo.trig-right.fn.sin.spoken': 'sinus',
    'geo.trig-right.fn.cos': 'cos',
    'geo.trig-right.fn.cos.spoken': 'cosinus',
    'geo.trig-right.fn.tan': 'tan',
    'geo.trig-right.fn.tan.spoken': 'tangente',
    'geo.trig-right.inv.sin': 'sin⁻¹',
    'geo.trig-right.inv.sin.spoken': 'arc sinus de',
    'geo.trig-right.inv.cos': 'cos⁻¹',
    'geo.trig-right.inv.cos.spoken': 'arc cosinus de',
    'geo.trig-right.inv.tan': 'tan⁻¹',
    'geo.trig-right.inv.tan.spoken': 'arc tangente de',
    'geo.trig-right.fn-name.sin': 'le sinus',
    'geo.trig-right.fn-name.cos': 'le cosinus',
    'geo.trig-right.fn-name.tan': 'la tangente',
    'geo.trig-right.over': 'sur',
    'geo.trig-right.times': 'fois',
    'geo.trig-right.plus': 'plus',
    'geo.trig-right.minus': 'moins',
    'geo.trig-right.equals': 'égale',
    'geo.trig-right.approx': 'environ',
    'geo.trig-right.role.opp': 'la cathète opposée',
    'geo.trig-right.role.adj': 'la cathète adjacente',
    'geo.trig-right.role.hyp': 'l’hypoténuse',
    'geo.trig-right.step.name':
      'Vu depuis {angle} : {opp} est la cathète opposée, {adj} la cathète adjacente et {hyp} l’hypoténuse.',
    'geo.trig-right.calculator': 'Calculatrice autorisée (mode DEG).',
    'geo.trig-right.round1': 'Arrondis au dixième.',
    'geo.trig-right.round2': 'Arrondis au centième.',

    'geo.trig-right.ratios.prompt.name': 'Quel côté est {role} de {angle} ?',
    'geo.trig-right.ratios.prompt.which': 'Que vaut le rapport {ratio} pour l’angle {angle} ?',
    'geo.trig-right.ratios.none': 'aucun de ceux-ci',
    'geo.trig-right.ratios.prompt.ratio': 'Écris {fn} sous forme de fraction.',
    'geo.trig-right.ratios.prompt.identity':
      'Pour un angle aigu α, on a {given}. Calcule {ask} sous forme de fraction.',
    'geo.trig-right.ratios.prompt.exact': 'Donne la valeur exacte de {fn}, sans calculatrice.',
    'geo.trig-right.ratios.step.name-result': 'On cherche {role} : {x}.',
    'geo.trig-right.ratios.step.which-roles':
      'Dans le rapport {ratio}, {num} est en haut et {den} en bas.',
    'geo.trig-right.ratios.step.which-none':
      'Ce n’est aucun des trois : {ratio} est l’inverse d’un des rapports.',
    'geo.trig-right.ratios.step.which-result': 'C’est {def}.',
    'geo.trig-right.ratios.step.ratio-rule': 'Rappel : {fn} est le rapport entre {num} et {den}.',
    'geo.trig-right.ratios.step.ratio-result': 'Remplace par les longueurs : {chain}',
    'geo.trig-right.ratios.step.exact-half':
      'Coupe en deux un triangle équilatéral de côté 2. La moitié a les côtés 1, √3 et 2 et les angles 30°, 60° et 90°. L’angle de 30° est opposé au côté 1.',
    'geo.trig-right.ratios.step.exact-square':
      'Coupe un carré de côté 1 le long de sa diagonale. Les cathètes valent 1, l’hypoténuse √2, les deux angles aigus 45°.',
    'geo.trig-right.ratios.step.exact-result': 'Lis le rapport : {chain}',
    'geo.trig-right.ratios.step.identity-draw':
      'Dessine un triangle rectangle avec {known} {p} et l’hypoténuse {h}.',
    'geo.trig-right.ratios.step.identity-pyth':
      'Le théorème de Pythagore donne {missing} : {chain}',
    'geo.trig-right.ratios.step.identity-result': 'Lis le résultat : {chain}',
    'geo.trig-right.ratios.hint.mark':
      'Cherche d’abord l’angle marqué. Le côté en face est la cathète opposée.',
    'geo.trig-right.ratios.hint.roles':
      'L’hypoténuse est en face de l’angle droit. La cathète adjacente touche l’angle marqué.',
    'geo.trig-right.ratios.hint.def': 'Rappel : {def}.',
    'geo.trig-right.ratios.hint.identity-draw':
      'Dessine un triangle rectangle qui correspond à cette valeur.',
    'geo.trig-right.ratios.hint.identity-pyth':
      'Tu trouves le troisième côté avec le théorème de Pythagore.',
    'geo.trig-right.ratios.hint.exact-half':
      'Pense à la moitié d’un triangle équilatéral de côté 2.',
    'geo.trig-right.ratios.hint.exact-square': 'Pense à la moitié d’un carré de côté 1.',
    'geo.trig-right.ratios.hint.exact-read':
      'Écris le rapport des côtés qui conviennent, avec la racine.',
    'geo.trig-right.ratios.feedback.sin-cos-swapped':
      'Les cathètes opposée et adjacente sont inversées. La cathète opposée est en face de {angle}, la cathète adjacente touche {angle}.',
    'geo.trig-right.ratios.feedback.sin-cos-swapped-identity':
      'C’est la valeur donnée. On cherche l’autre : dessine le triangle et calcule le troisième côté.',
    'geo.trig-right.ratios.feedback.tan-inverted':
      'C’est cathète adjacente sur cathète opposée, donc à l’envers. La tangente est cathète opposée sur cathète adjacente.',
    'geo.trig-right.ratios.feedback.hyp-in-numerator':
      'Le rapport est à l’envers. L’hypoténuse est le plus long côté et va en bas : le sinus et le cosinus sont plus petits que 1.',
    'geo.trig-right.ratios.feedback.exact-complement':
      'C’est la valeur pour {other}, pas pour {deg}. Dans le demi-triangle équilatéral, l’angle de 60° est opposé au côté √3.',
    'geo.trig-right.ratios.feedback.no-squares':
      'Le sinus et le cosinus ne donnent pas 1 ensemble. On a (sin α)² + (cos α)² = 1. Dessine le triangle et calcule le troisième côté avec Pythagore.',

    'geo.trig-right.solve.prompt.side': 'Calcule {x}.',
    'geo.trig-right.solve.prompt.bare-side':
      'Dans le triangle rectangle ABC avec γ = 90°, on a {angle} et {given}. Calcule {x}.',
    'geo.trig-right.solve.prompt.values': 'On a {sin}, {cos} et {tan}.',
    'geo.trig-right.solve.prompt.exact':
      'Donne le résultat exact, avec racine et sans calculatrice.',
    'geo.trig-right.solve.prompt.angle': 'Calcule l’angle {angle}.',
    'geo.trig-right.solve.prompt.bare-angle':
      'Dans le triangle rectangle ABC avec γ = 90°, on a {g1} et {g2}. Calcule l’angle {angle}.',
    'geo.trig-right.solve.step.pick':
      'On connaît {s1}, on cherche {s2}. C’est {fn} qui relie ces deux côtés.',
    'geo.trig-right.solve.step.pick-angle':
      'On connaît {s1} et {s2}. C’est {fn} qui relie ces deux côtés.',
    'geo.trig-right.solve.step.equation': 'Écris l’équation avec la fraction : {chain}',
    'geo.trig-right.solve.step.solve': 'Résous pour l’inconnue : {chain}',
    'geo.trig-right.solve.step.check-side':
      'Arrondi, {res}. Vérification : l’hypoténuse, {hyp}, est le plus long côté.',
    'geo.trig-right.solve.step.ratio': 'Calcule le rapport : {chain}',
    'geo.trig-right.solve.step.inverse': 'La fonction réciproque donne l’angle : {chain}',
    'geo.trig-right.solve.step.check-angle':
      'Donc {res}. Vérification : l’angle est entre 0° et 90°. Le plus grand angle aigu est opposé à la plus longue cathète.',
    'geo.trig-right.solve.hint.pick':
      'Quels deux côtés sont donnés ou cherchés ? Choisis ensuite sinus, cosinus ou tangente.',
    'geo.trig-right.solve.hint.equation':
      'Rappel : {def}. Remplace par les nombres et résous pour l’inconnue.',
    'geo.trig-right.solve.hint.inverse':
      'Calcule d’abord le rapport. Ensuite, la touche sin⁻¹, cos⁻¹ ou tan⁻¹ donne l’angle.',
    'geo.trig-right.solve.feedback.sin-cos-swapped':
      'La fonction ne convient pas. Vu depuis {angle}, il s’agit de {s1} et de {s2} : nomme les côtés depuis {angle}.',
    'geo.trig-right.solve.feedback.radians':
      'La calculatrice est en radians (RAD). Passe en degrés (DEG) : sin 30° doit donner 0,5.',
    'geo.trig-right.solve.feedback.inverted-equation':
      'Ici, on a multiplié au lieu de diviser, ou l’inverse. Écris d’abord l’équation avec la fraction, puis résous. L’hypoténuse doit être le plus long côté.',
    'geo.trig-right.solve.feedback.ratio-as-angle':
      'C’est le rapport, pas encore l’angle. Applique la fonction réciproque, par exemple sin⁻¹.',
    'geo.trig-right.solve.feedback.complement':
      'C’est l’autre angle aigu. Quel angle cherche-t-on ? Nomme les côtés depuis cet angle.',

    'geo.trig-right.apply.prompt.slope-angle':
      'Un panneau indique une pente de {p} % : la route monte de {p} m sur 100 m de distance horizontale. Quel est l’angle de pente ?',
    'geo.trig-right.apply.prompt.slope-percent':
      'Une route monte avec un angle de {alpha}. Quelle pente en pour cent le panneau indique-t-il ?',
    'geo.trig-right.apply.prompt.ladder-height':
      'Une échelle de {len} est appuyée contre un mur. Elle forme avec le sol un angle de {alpha}. Jusqu’à quelle hauteur atteint-elle le mur ?',
    'geo.trig-right.apply.prompt.ladder-foot':
      'Une échelle de {len} est appuyée contre un mur. Elle forme avec le sol un angle de {alpha}. À quelle distance du mur se trouve son pied ?',
    'geo.trig-right.apply.prompt.elevation-tower':
      'Tu te tiens à {d} du pied d’une tour et tu vois son sommet sous un angle d’élévation de {eps}. Quelle est la hauteur de la tour ?',
    'geo.trig-right.apply.prompt.elevation-tree':
      'Tu te tiens à {d} du tronc d’un arbre et tu vois sa cime sous un angle d’élévation de {eps}. Quelle est la hauteur de l’arbre ?',
    'geo.trig-right.apply.prompt.eye': 'Tes yeux sont à {eye} au-dessus du sol.',
    'geo.trig-right.apply.prompt.depression-summit':
      'D’un belvédère situé {h} au-dessus d’un lac, tu vois un bateau sous un angle de dépression de {delta}. À quelle distance horizontale se trouve le bateau ?',
    'geo.trig-right.apply.prompt.depression-bridge':
      'D’un pont situé {h} au-dessus du fond de la vallée, tu vois une maison sous un angle de dépression de {delta}. À quelle distance horizontale se trouve la maison ?',
    'geo.trig-right.apply.prompt.depression-plane':
      'Un avion vole à {h} au-dessus du sol. La pilote voit le début de la piste sous un angle de dépression de {delta}. À quelle distance horizontale se trouve la piste ?',
    'geo.trig-right.apply.prompt.iso-gable':
      'Deux chevrons de {s} chacun se rejoignent au faîte sous un angle de {gamma}. Quelle est la largeur du pignon en bas ?',
    'geo.trig-right.apply.prompt.iso-compass':
      'Les branches d’un compas mesurent {s} chacune et sont ouvertes de {gamma}. Quelle distance sépare les pointes ?',
    'geo.trig-right.apply.prompt.rafter':
      'Un toit a une inclinaison de {alpha}. Du mur jusque sous le faîte, il y a {w} à l’horizontale. Quelle est la longueur d’un chevron ?',
    'geo.trig-right.apply.prompt.twostep':
      'Tu vois le sommet d’une tour sous un angle d’élévation de {a1}. Puis tu avances de {d} tout droit vers la tour et tu mesures {a2}. Quelle est la hauteur de la tour ?',
    'geo.trig-right.apply.step.slope-meaning':
      'Une pente de {p} % signifie : {p} m de hauteur sur 100 m de distance horizontale.',
    'geo.trig-right.apply.step.slope-tan':
      'La hauteur et la distance horizontale sont la cathète opposée et la cathète adjacente : {chain}',
    'geo.trig-right.apply.step.slope-angle': 'L’angle de pente : {chain}',
    'geo.trig-right.apply.step.slope-meaning-percent':
      'Le pourcentage est la hauteur sur 100 m de distance horizontale.',
    'geo.trig-right.apply.step.slope-rise': 'Sur 100 m à l’horizontale, la route monte de {chain}',
    'geo.trig-right.apply.step.slope-percent': 'La pente est donc d’environ {p} %.',
    'geo.trig-right.apply.step.ladder-height':
      'L’échelle est l’hypoténuse, la hauteur contre le mur la cathète opposée de l’angle au sol. C’est le sinus qui relie ces deux côtés.',
    'geo.trig-right.apply.step.ladder-foot':
      'L’échelle est l’hypoténuse, la distance au mur la cathète adjacente. C’est le cosinus qui relie ces deux côtés.',
    'geo.trig-right.apply.step.result': 'Résultat : {chain} {unit}',
    'geo.trig-right.apply.step.elevation':
      'La distance est la cathète adjacente, la hauteur la cathète opposée de l’angle d’élévation. C’est la tangente qui relie ces deux côtés.',
    'geo.trig-right.apply.step.elevation-eye':
      'L’angle d’élévation part de la hauteur des yeux. Calcule d’abord la hauteur au-dessus de tes yeux : la distance est la cathète adjacente, cela donne la tangente.',
    'geo.trig-right.apply.step.elevation-tan': 'Avec la tangente : {chain}',
    'geo.trig-right.apply.step.add-eye': 'Ajoute la hauteur des yeux : {chain}',
    'geo.trig-right.apply.step.answer': 'Résultat : environ {res}.',
    'geo.trig-right.apply.step.depression':
      'L’angle de dépression {delta} part de l’horizontale. En bas dans le triangle, on retrouve le même angle (angles alternes-internes). La hauteur est sa cathète opposée, la distance cherchée sa cathète adjacente.',
    'geo.trig-right.apply.step.depression-tan': 'Équation : {chain}',
    'geo.trig-right.apply.step.iso-split':
      'La hauteur partage le triangle isocèle en deux triangles rectangles. Elle coupe en deux la base et l’angle au sommet : {half}.',
    'geo.trig-right.apply.step.iso-half':
      'La demi-base est la cathète opposée du demi-angle : {chain}',
    'geo.trig-right.apply.step.iso-double': 'Double : {chain} {unit}',
    'geo.trig-right.apply.step.rafter':
      'Le chevron est l’hypoténuse, la distance horizontale la cathète adjacente de l’angle d’inclinaison. C’est le cosinus qui relie ces deux côtés.',
    'geo.trig-right.apply.step.rafter-cos': 'Équation : {chain}',
    'geo.trig-right.apply.step.twostep-unknowns':
      'Il y a deux inconnues : la hauteur h et la distance x du point le plus proche jusqu’à la tour.',
    'geo.trig-right.apply.step.twostep-equations': 'Deux triangles rectangles : {near} et {far}.',
    'geo.trig-right.apply.step.twostep-x': 'Égalise et résous pour x : {chain}',
    'geo.trig-right.apply.step.twostep-h': 'Puis la hauteur : {chain} {unit}',
    'geo.trig-right.apply.hint.slope':
      'Le pourcentage est la hauteur divisée par la distance horizontale, fois 100.',
    'geo.trig-right.apply.hint.slope-tan':
      'La hauteur divisée par la distance horizontale est la tangente de l’angle de pente.',
    'geo.trig-right.apply.hint.sketch':
      'Fais un croquis : où est l’angle droit, où est l’angle donné ?',
    'geo.trig-right.apply.hint.pick':
      'Quels deux côtés sont donnés ou cherchés ? Choisis ensuite sinus, cosinus ou tangente.',
    'geo.trig-right.apply.hint.depression':
      'L’angle de dépression part de l’horizontale, pas de la verticale.',
    'geo.trig-right.apply.hint.elevation':
      'La distance est la cathète adjacente, la hauteur la cathète opposée : prends la tangente.',
    'geo.trig-right.apply.hint.eye':
      'L’angle d’élévation se mesure à la hauteur des yeux. Ajoute la hauteur des yeux à la fin.',
    'geo.trig-right.apply.hint.iso':
      'Trace la hauteur. Elle coupe en deux la base et l’angle au sommet.',
    'geo.trig-right.apply.hint.twostep':
      'Appelle h la hauteur et x la distance du point le plus proche jusqu’à la tour.',
    'geo.trig-right.apply.hint.twostep-equations':
      'Pour les deux points, écris h avec la tangente, puis égalise.',
    'geo.trig-right.apply.feedback.percent-as-degrees':
      'Les pour cent ne sont pas des degrés. Une pente de 100 % fait 45°, pas 90°. Prends la tangente.',
    'geo.trig-right.apply.feedback.percent-sin':
      'La pente est la hauteur divisée par la distance horizontale, pas par la longueur de la route. Prends tan⁻¹, pas sin⁻¹.',
    'geo.trig-right.apply.feedback.eye-height-forgotten':
      'Là, tu as calculé depuis le sol. L’angle se mesure à la hauteur des yeux : ajoute la hauteur des yeux.',
    'geo.trig-right.apply.feedback.depression-from-vertical':
      'L’angle de dépression part de l’horizontale. La hauteur est la cathète opposée, la distance horizontale la cathète adjacente.',
    'geo.trig-right.apply.feedback.not-doubled':
      'C’est la demi-base. La hauteur partage la base en deux parties égales : double encore.',
    'geo.trig-right.apply.feedback.half-angle-missed':
      'La hauteur coupe aussi en deux l’angle au sommet. Dans le demi-triangle, il n’y a que le demi-angle.',

    'geo.trig-right.lesson.practice': 'À toi.',
    'geo.trig-right.lesson.ratios.names':
      'Dans un triangle rectangle, le côté en face de l’angle droit s’appelle l’hypoténuse. Vu depuis α, la cathète opposée est en face, la cathète adjacente touche α. Pour β, c’est l’inverse.',
    'geo.trig-right.lesson.ratios.similar':
      'Ces trois triangles rectangles ont le même angle α : ils sont semblables. Cathète opposée sur hypoténuse est la même dans tous : 3/5 = 6/10 = 9/15. Le rapport ne dépend que de l’angle.',
    'geo.trig-right.lesson.ratios.definitions':
      'Les rapports ont des noms. Sinus : cathète opposée sur hypoténuse. Cosinus : cathète adjacente sur hypoténuse. Tangente : cathète opposée sur cathète adjacente.',
    'geo.trig-right.lesson.solve.recipe':
      'Voici comment faire : marque l’angle et nomme les côtés depuis cet angle. Quels deux côtés as-tu, lequel cherches-tu ? Choisis sinus, cosinus ou tangente. Écris l’équation avec la fraction et résous pour l’inconnue.',
    'geo.trig-right.lesson.solve.denominator':
      'Si l’inconnue est en bas de la fraction, par exemple sin 40° = 7 / x, multiplie par x et divise par sin 40° : x = 7 / sin 40°. Vérification : l’hypoténuse est le plus long côté.',
    'geo.trig-right.lesson.solve.angle':
      'Pour un angle, calcule d’abord le rapport. La touche sin⁻¹ (ou cos⁻¹, tan⁻¹) donne l’angle correspondant. Mets la calculatrice en mode DEG : sin 30° doit donner 0,5.',
    'geo.trig-right.lesson.solve.unit':
      'Donne à l’hypoténuse la longueur 1. Alors la cathète opposée vaut exactement sin α et la cathète adjacente exactement cos α.',
    'geo.trig-right.lesson.solve.unit-enlarged':
      'Un triangle d’hypoténuse 12 est ce triangle agrandi 12 fois. Sa cathète opposée vaut donc 12 · sin α et sa cathète adjacente 12 · cos α.',
    'geo.trig-right.lesson.apply.sketch':
      'Dans les applications, fais d’abord un croquis. Cherche le triangle rectangle, marque l’angle donné et la longueur cherchée. Ensuite, calcule comme dans le triangle.',
    'geo.trig-right.lesson.apply.slope':
      'Une pente de 12 % signifie : 12 m de hauteur sur 100 m à l’horizontale. L’angle de pente est tan⁻¹(12/100), environ 6,8°. 100 % font 45°, pas 90°.',
    'geo.trig-right.lesson.apply.horizontal':
      'L’angle d’élévation ε et l’angle de dépression δ partent tous deux de l’horizontale. De la cabane au sommet et du sommet à la cabane, ils sont égaux (angles alternes-internes).',

    'geo.trig-right.summary.h-ratios': 'Sinus, cosinus, tangente',
    'geo.trig-right.summary.names':
      'Depuis α : a est la cathète opposée, b la cathète adjacente, c l’hypoténuse en face de l’angle droit.',
    'geo.trig-right.summary.definitions':
      'Cathète opposée sur hypoténuse, cathète adjacente sur hypoténuse, cathète opposée sur cathète adjacente :',
    'geo.trig-right.summary.similar':
      'Tous les triangles rectangles avec le même angle α sont semblables. C’est pourquoi les rapports ne dépendent que de α, pas de la taille.',
    'geo.trig-right.summary.h-solve': 'Calculer des côtés et des angles',
    'geo.trig-right.summary.recipe':
      'D’abord l’équation avec la fraction, puis résoudre. L’inconnue peut être en haut ou en bas.',
    'geo.trig-right.summary.angle':
      'La fonction réciproque donne un angle. La calculatrice doit être en mode DEG.',
    'geo.trig-right.summary.exact':
      'Valeurs exactes tirées du demi-triangle équilatéral et du demi-carré : sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2, tan 45° = 1.',
    'geo.trig-right.summary.h-apply': 'Applications',
    'geo.trig-right.summary.slope':
      'Pente en pour cent : hauteur divisée par distance horizontale, fois 100. L’angle de pente est tan⁻¹ de la hauteur divisée par la distance horizontale. 100 % font 45°.',
    'geo.trig-right.summary.horizontal':
      'Les angles d’élévation et de dépression partent de l’horizontale. L’angle d’élévation se mesure à la hauteur des yeux : on ajoute la hauteur des yeux à la fin.',
    'geo.trig-right.word.hypotenuse': 'hypoténuse',
    'geo.trig-right.word.hypotenuse.meaning': 'Le plus long côté, en face de l’angle droit.',
    'geo.trig-right.word.opposite': 'cathète opposée',
    'geo.trig-right.word.opposite.meaning': 'La cathète qui est en face de l’angle.',
    'geo.trig-right.word.adjacent': 'cathète adjacente',
    'geo.trig-right.word.adjacent.meaning': 'La cathète qui touche l’angle.',
    'geo.trig-right.word.inverse': 'arc sinus, sin⁻¹',
    'geo.trig-right.word.inverse.meaning':
      'Donne l’angle pour une valeur du sinus ; de même cos⁻¹ et tan⁻¹.',
    'geo.trig-right.word.elevation': 'angle d’élévation',
    'geo.trig-right.word.elevation.meaning':
      'L’angle depuis l’horizontale vers le haut jusqu’à un point.',
    'geo.trig-right.word.depression': 'angle de dépression',
    'geo.trig-right.word.depression.meaning':
      'L’angle depuis l’horizontale vers le bas jusqu’à un point.',
    'geo.trig-right.word.gradient': 'pente',
    'geo.trig-right.word.gradient.meaning':
      'Hauteur divisée par distance horizontale, souvent donnée en pour cent.',
    'geo.trig-right.word.deg': 'mode degrés (DEG)',
    'geo.trig-right.word.deg.meaning': 'Le réglage de la calculatrice pour les angles en degrés.',

    'geo.trig-right.use.cyclist.who': 'Une cycliste prépare la montée d’un col',
    'geo.trig-right.use.cyclist':
      'Un panneau sur la route du col indique 9 % de pente : 9 m de hauteur sur 100 m à l’horizontale. L’angle est tan⁻¹(0,09), seulement environ 5,1°. Pour les jambes, c’est quand même beaucoup.',
    'geo.trig-right.use.cyclist.slider': 'Pente en %',
    'geo.trig-right.use.cyclist.rise': 'Hauteur sur 1 km à l’horizontale',
    'geo.trig-right.use.ski.who': 'Une famille dans une station de ski',
    'geo.trig-right.use.ski':
      'Une piste descend de 300 m sur 900 m de distance sur la carte. Cela fait environ 33 % de pente, l’angle est tan⁻¹(1/3), environ 18,4°.',
    'geo.trig-right.use.rafter.who': 'Une charpentière CFC',
    'geo.trig-right.use.rafter':
      'Un toit a une inclinaison de 35°, la demi-portée est de 4,5 m. Un chevron mesure 4,5 m / cos 35°, environ 5,49 m, sans le débord de toit.',
    'geo.trig-right.use.tree.who': 'Un forestier-bûcheron CFC',
    'geo.trig-right.use.tree':
      'Il se tient à 25 m de l’arbre et mesure un angle d’élévation de 40°. Avec ses yeux à 1,7 m, l’arbre mesure environ 25 m · tan 40° + 1,7 m, soit environ 22,7 m.',
    'geo.trig-right.use.survey.who': 'Une géomaticienne CFC',
    'geo.trig-right.use.survey':
      'Sur une pente de 12°, elle mesure une distance oblique de 120 m. Pour le plan, il lui faut la distance horizontale : 120 m · cos 12°, environ 117,4 m.',
  },
  'it-CH': {
    'geo.trig-right.deg': '{n}°',
    'geo.trig-right.deg.spoken': '{n} gradi',
    'geo.trig-right.unit.cm': 'cm',
    'geo.trig-right.unit.cm.spoken': 'centimetri',
    'geo.trig-right.unit.m': 'm',
    'geo.trig-right.unit.m.spoken': 'metri',
    'geo.trig-right.greek.alpha': 'alfa',
    'geo.trig-right.greek.beta': 'beta',
    'geo.trig-right.greek.gamma': 'gamma',
    'geo.trig-right.greek.epsilon': 'epsilon',
    'geo.trig-right.greek.phi': 'fi',
    'geo.trig-right.fn.sin': 'sin',
    'geo.trig-right.fn.sin.spoken': 'seno',
    'geo.trig-right.fn.cos': 'cos',
    'geo.trig-right.fn.cos.spoken': 'coseno',
    'geo.trig-right.fn.tan': 'tan',
    'geo.trig-right.fn.tan.spoken': 'tangente',
    'geo.trig-right.inv.sin': 'sin⁻¹',
    'geo.trig-right.inv.sin.spoken': 'arcoseno di',
    'geo.trig-right.inv.cos': 'cos⁻¹',
    'geo.trig-right.inv.cos.spoken': 'arcocoseno di',
    'geo.trig-right.inv.tan': 'tan⁻¹',
    'geo.trig-right.inv.tan.spoken': 'arcotangente di',
    'geo.trig-right.fn-name.sin': 'il seno',
    'geo.trig-right.fn-name.cos': 'il coseno',
    'geo.trig-right.fn-name.tan': 'la tangente',
    'geo.trig-right.over': 'fratto',
    'geo.trig-right.times': 'per',
    'geo.trig-right.plus': 'più',
    'geo.trig-right.minus': 'meno',
    'geo.trig-right.equals': 'uguale',
    'geo.trig-right.approx': 'circa',
    'geo.trig-right.role.opp': 'il cateto opposto',
    'geo.trig-right.role.adj': 'il cateto adiacente',
    'geo.trig-right.role.hyp': 'l’ipotenusa',
    'geo.trig-right.step.name':
      'Visto da {angle}: {opp} è il cateto opposto, {adj} il cateto adiacente e {hyp} l’ipotenusa.',
    'geo.trig-right.calculator': 'Calcolatrice permessa (modalità DEG).',
    'geo.trig-right.round1': 'Arrotonda a un decimale.',
    'geo.trig-right.round2': 'Arrotonda a due decimali.',

    'geo.trig-right.ratios.prompt.name': 'Quale lato è {role} di {angle}?',
    'geo.trig-right.ratios.prompt.which': 'Che cos’è il rapporto {ratio} per l’angolo {angle}?',
    'geo.trig-right.ratios.none': 'nessuno di questi',
    'geo.trig-right.ratios.prompt.ratio': 'Scrivi {fn} come frazione.',
    'geo.trig-right.ratios.prompt.identity':
      'Per un angolo acuto α vale {given}. Calcola {ask} come frazione.',
    'geo.trig-right.ratios.prompt.exact': 'Indica il valore esatto di {fn}, senza calcolatrice.',
    'geo.trig-right.ratios.step.name-result': 'Si cerca {role}: {x}.',
    'geo.trig-right.ratios.step.which-roles': 'Nel rapporto {ratio} sopra c’è {num} e sotto {den}.',
    'geo.trig-right.ratios.step.which-none':
      'Non è nessuno dei tre: {ratio} è l’inverso di uno dei rapporti.',
    'geo.trig-right.ratios.step.which-result': 'È {def}.',
    'geo.trig-right.ratios.step.ratio-rule': 'Ricorda: {fn} è il rapporto tra {num} e {den}.',
    'geo.trig-right.ratios.step.ratio-result': 'Sostituisci le lunghezze: {chain}',
    'geo.trig-right.ratios.step.exact-half':
      'Dimezza un triangolo equilatero di lato 2. Il mezzo triangolo ha i lati 1, √3 e 2 e gli angoli 30°, 60° e 90°. Al lato 1 si oppone l’angolo di 30°.',
    'geo.trig-right.ratios.step.exact-square':
      'Dimezza un quadrato di lato 1 lungo la diagonale. I cateti misurano 1, l’ipotenusa √2, entrambi gli angoli acuti 45°.',
    'geo.trig-right.ratios.step.exact-result': 'Leggi il rapporto: {chain}',
    'geo.trig-right.ratios.step.identity-draw':
      'Disegna un triangolo rettangolo con {known} {p} e l’ipotenusa {h}.',
    'geo.trig-right.ratios.step.identity-pyth':
      'Dal teorema di Pitagora si ricava {missing}: {chain}',
    'geo.trig-right.ratios.step.identity-result': 'Leggi il risultato: {chain}',
    'geo.trig-right.ratios.hint.mark':
      'Cerca prima l’angolo segnato. Il lato di fronte è il cateto opposto.',
    'geo.trig-right.ratios.hint.roles':
      'L’ipotenusa sta di fronte all’angolo retto. Il cateto adiacente tocca l’angolo segnato.',
    'geo.trig-right.ratios.hint.def': 'Ricorda: {def}.',
    'geo.trig-right.ratios.hint.identity-draw':
      'Disegna un triangolo rettangolo adatto a questo valore.',
    'geo.trig-right.ratios.hint.identity-pyth': 'Trovi il terzo lato con il teorema di Pitagora.',
    'geo.trig-right.ratios.hint.exact-half': 'Pensa a mezzo triangolo equilatero di lato 2.',
    'geo.trig-right.ratios.hint.exact-square': 'Pensa a mezzo quadrato di lato 1.',
    'geo.trig-right.ratios.hint.exact-read': 'Scrivi il rapporto tra i lati giusti, con la radice.',
    'geo.trig-right.ratios.feedback.sin-cos-swapped':
      'Cateto opposto e cateto adiacente sono scambiati. Il cateto opposto sta di fronte a {angle}, il cateto adiacente tocca {angle}.',
    'geo.trig-right.ratios.feedback.sin-cos-swapped-identity':
      'Questo è il valore dato. Si cerca l’altro: disegna il triangolo e calcola il terzo lato.',
    'geo.trig-right.ratios.feedback.tan-inverted':
      'Questo è cateto adiacente fratto cateto opposto, cioè al contrario. La tangente è cateto opposto fratto cateto adiacente.',
    'geo.trig-right.ratios.feedback.hyp-in-numerator':
      'Il rapporto è capovolto. L’ipotenusa è il lato più lungo e sta sotto: seno e coseno sono minori di 1.',
    'geo.trig-right.ratios.feedback.exact-complement':
      'Questo è il valore per {other}, non per {deg}. Nel mezzo triangolo equilatero l’angolo di 60° sta di fronte al lato √3.',
    'geo.trig-right.ratios.feedback.no-squares':
      'Seno e coseno insieme non danno 1. Vale (sin α)² + (cos α)² = 1. Disegna il triangolo e calcola il terzo lato con Pitagora.',

    'geo.trig-right.solve.prompt.side': 'Calcola {x}.',
    'geo.trig-right.solve.prompt.bare-side':
      'Nel triangolo rettangolo ABC con γ = 90° vale {angle} e {given}. Calcola {x}.',
    'geo.trig-right.solve.prompt.values': 'Vale {sin}, {cos} e {tan}.',
    'geo.trig-right.solve.prompt.exact':
      'Indica il risultato esatto, con la radice e senza calcolatrice.',
    'geo.trig-right.solve.prompt.angle': 'Calcola l’angolo {angle}.',
    'geo.trig-right.solve.prompt.bare-angle':
      'Nel triangolo rettangolo ABC con γ = 90° vale {g1} e {g2}. Calcola l’angolo {angle}.',
    'geo.trig-right.solve.step.pick':
      'Conosci {s1} e cerchi {s2}. A legare questi due lati è {fn}.',
    'geo.trig-right.solve.step.pick-angle': 'Conosci {s1} e {s2}. A legare questi due lati è {fn}.',
    'geo.trig-right.solve.step.equation': 'Scrivi l’equazione con la frazione: {chain}',
    'geo.trig-right.solve.step.solve': 'Risolvi rispetto all’incognita: {chain}',
    'geo.trig-right.solve.step.check-side':
      'Arrotondato è {res}. Verifica: l’ipotenusa, con {hyp}, è il lato più lungo.',
    'geo.trig-right.solve.step.ratio': 'Calcola il rapporto: {chain}',
    'geo.trig-right.solve.step.inverse': 'La funzione inversa dà l’angolo: {chain}',
    'geo.trig-right.solve.step.check-angle':
      'Quindi {res}. Verifica: l’angolo è tra 0° e 90°. Di fronte all’angolo acuto più grande sta il cateto più lungo.',
    'geo.trig-right.solve.hint.pick':
      'Quali due lati sono dati o cercati? Scegli poi seno, coseno o tangente.',
    'geo.trig-right.solve.hint.equation':
      'Ricorda: {def}. Sostituisci i numeri e risolvi rispetto all’incognita.',
    'geo.trig-right.solve.hint.inverse':
      'Calcola prima il rapporto. Poi il tasto sin⁻¹, cos⁻¹ o tan⁻¹ dà l’angolo.',
    'geo.trig-right.solve.feedback.sin-cos-swapped':
      'Questa funzione non va bene. Visto da {angle} ti servono {s1} e {s2}: dai i nomi ai lati partendo da {angle}.',
    'geo.trig-right.solve.feedback.radians':
      'La calcolatrice è in radianti (RAD). Passa ai gradi (DEG): sin 30° deve dare 0,5.',
    'geo.trig-right.solve.feedback.inverted-equation':
      'Qui hai moltiplicato invece di dividere, o al contrario. Scrivi prima l’equazione con la frazione, poi risolvi. L’ipotenusa deve essere il lato più lungo.',
    'geo.trig-right.solve.feedback.ratio-as-angle':
      'Questo è il rapporto, non ancora l’angolo. Applica la funzione inversa, per esempio sin⁻¹.',
    'geo.trig-right.solve.feedback.complement':
      'Questo è l’altro angolo acuto. Quale angolo si cerca? Dai i nomi ai lati partendo da lui.',

    'geo.trig-right.apply.prompt.slope-angle':
      'Un cartello stradale indica una pendenza di {p} %: la strada sale di {p} m su 100 m di distanza orizzontale. Quanto misura l’angolo di pendenza?',
    'geo.trig-right.apply.prompt.slope-percent':
      'Una strada sale con un angolo di {alpha}. Quale pendenza in percento indica il cartello?',
    'geo.trig-right.apply.prompt.ladder-height':
      'Una scala lunga {len} è appoggiata a un muro. Forma con il suolo un angolo di {alpha}. Fino a che altezza arriva sul muro?',
    'geo.trig-right.apply.prompt.ladder-foot':
      'Una scala lunga {len} è appoggiata a un muro. Forma con il suolo un angolo di {alpha}. Quanto dista il suo piede dal muro?',
    'geo.trig-right.apply.prompt.elevation-tower':
      'Ti trovi a {d} dalla base di una torre e ne vedi la cima con un angolo di elevazione di {eps}. Quanto è alta la torre?',
    'geo.trig-right.apply.prompt.elevation-tree':
      'Ti trovi a {d} dal tronco di un albero e ne vedi la cima con un angolo di elevazione di {eps}. Quanto è alto l’albero?',
    'geo.trig-right.apply.prompt.eye': 'I tuoi occhi sono a {eye} dal suolo.',
    'geo.trig-right.apply.prompt.depression-summit':
      'Da un belvedere {h} sopra un lago vedi una barca con un angolo di depressione di {delta}. A che distanza orizzontale si trova la barca?',
    'geo.trig-right.apply.prompt.depression-bridge':
      'Da un ponte {h} sopra il fondovalle vedi una casa con un angolo di depressione di {delta}. A che distanza orizzontale si trova la casa?',
    'geo.trig-right.apply.prompt.depression-plane':
      'Un aereo vola a {h} dal suolo. La pilota vede l’inizio della pista con un angolo di depressione di {delta}. A che distanza orizzontale si trova la pista?',
    'geo.trig-right.apply.prompt.iso-gable':
      'Due puntoni lunghi {s} ciascuno si incontrano al colmo con un angolo di {gamma}. Quanto è largo il frontone in basso?',
    'geo.trig-right.apply.prompt.iso-compass':
      'Le aste di un compasso sono lunghe {s} ciascuna e aperte di {gamma}. Quanto distano le punte?',
    'geo.trig-right.apply.prompt.rafter':
      'Un tetto ha un’inclinazione di {alpha}. Dal muro fin sotto il colmo ci sono {w} in orizzontale. Quanto è lungo un puntone?',
    'geo.trig-right.apply.prompt.twostep':
      'Vedi la cima di una torre con un angolo di elevazione di {a1}. Poi avanzi di {d} dritto verso la torre e misuri {a2}. Quanto è alta la torre?',
    'geo.trig-right.apply.step.slope-meaning':
      'Una pendenza di {p} % significa: {p} m di altezza su 100 m di distanza orizzontale.',
    'geo.trig-right.apply.step.slope-tan':
      'Altezza e distanza orizzontale sono cateto opposto e cateto adiacente: {chain}',
    'geo.trig-right.apply.step.slope-angle': 'L’angolo di pendenza: {chain}',
    'geo.trig-right.apply.step.slope-meaning-percent':
      'La percentuale è l’altezza su 100 m di distanza orizzontale.',
    'geo.trig-right.apply.step.slope-rise': 'Su 100 m in orizzontale la strada sale di {chain}',
    'geo.trig-right.apply.step.slope-percent': 'La pendenza è quindi circa {p} %.',
    'geo.trig-right.apply.step.ladder-height':
      'La scala è l’ipotenusa, l’altezza sul muro è il cateto opposto dell’angolo al suolo. A legare questi due lati è il seno.',
    'geo.trig-right.apply.step.ladder-foot':
      'La scala è l’ipotenusa, la distanza dal muro è il cateto adiacente. A legare questi due lati è il coseno.',
    'geo.trig-right.apply.step.result': 'Risultato: {chain} {unit}',
    'geo.trig-right.apply.step.elevation':
      'La distanza è il cateto adiacente, l’altezza il cateto opposto dell’angolo di elevazione. A legare questi due lati è la tangente.',
    'geo.trig-right.apply.step.elevation-eye':
      'L’angolo di elevazione parte dall’altezza degli occhi. Calcola prima l’altezza sopra i tuoi occhi: la distanza è il cateto adiacente, quindi usi la tangente.',
    'geo.trig-right.apply.step.elevation-tan': 'Con la tangente: {chain}',
    'geo.trig-right.apply.step.add-eye': 'Aggiungi l’altezza degli occhi: {chain}',
    'geo.trig-right.apply.step.answer': 'Risultato: circa {res}.',
    'geo.trig-right.apply.step.depression':
      'L’angolo di depressione {delta} parte dall’orizzontale. In basso nel triangolo c’è lo stesso angolo (angoli alterni interni). L’altezza è il suo cateto opposto, la distanza cercata il suo cateto adiacente.',
    'geo.trig-right.apply.step.depression-tan': 'Equazione: {chain}',
    'geo.trig-right.apply.step.iso-split':
      'L’altezza divide il triangolo isoscele in due triangoli rettangoli. Dimezza la base e l’angolo al vertice: {half}.',
    'geo.trig-right.apply.step.iso-half':
      'La mezza base è il cateto opposto del mezzo angolo: {chain}',
    'geo.trig-right.apply.step.iso-double': 'Raddoppia: {chain} {unit}',
    'geo.trig-right.apply.step.rafter':
      'Il puntone è l’ipotenusa, la distanza orizzontale il cateto adiacente dell’angolo di inclinazione. A legare questi due lati è il coseno.',
    'geo.trig-right.apply.step.rafter-cos': 'Equazione: {chain}',
    'geo.trig-right.apply.step.twostep-unknowns':
      'Ci sono due incognite: l’altezza h e la distanza x dal punto più vicino alla torre.',
    'geo.trig-right.apply.step.twostep-equations': 'Due triangoli rettangoli: {near} e {far}.',
    'geo.trig-right.apply.step.twostep-x': 'Uguaglia e risolvi rispetto a x: {chain}',
    'geo.trig-right.apply.step.twostep-h': 'Poi l’altezza: {chain} {unit}',
    'geo.trig-right.apply.hint.slope':
      'La percentuale è altezza diviso distanza orizzontale, per 100.',
    'geo.trig-right.apply.hint.slope-tan':
      'Altezza diviso distanza orizzontale è la tangente dell’angolo di pendenza.',
    'geo.trig-right.apply.hint.sketch':
      'Fai uno schizzo: dov’è l’angolo retto, dov’è l’angolo dato?',
    'geo.trig-right.apply.hint.pick':
      'Quali due lati sono dati o cercati? Scegli poi seno, coseno o tangente.',
    'geo.trig-right.apply.hint.depression':
      'L’angolo di depressione parte dall’orizzontale, non dalla verticale.',
    'geo.trig-right.apply.hint.elevation':
      'La distanza è il cateto adiacente, l’altezza il cateto opposto: usa la tangente.',
    'geo.trig-right.apply.hint.eye':
      'L’angolo di elevazione si misura all’altezza degli occhi. Alla fine aggiungi l’altezza degli occhi.',
    'geo.trig-right.apply.hint.iso': 'Disegna l’altezza. Dimezza la base e l’angolo al vertice.',
    'geo.trig-right.apply.hint.twostep':
      'Chiama h l’altezza e x la distanza dal punto più vicino alla torre.',
    'geo.trig-right.apply.hint.twostep-equations':
      'Per entrambi i punti scrivi h con la tangente e uguaglia.',
    'geo.trig-right.apply.feedback.percent-as-degrees':
      'I percento non sono gradi. Una pendenza del 100 % corrisponde a 45°, non a 90°. Usa la tangente.',
    'geo.trig-right.apply.feedback.percent-sin':
      'La pendenza è altezza diviso distanza orizzontale, non diviso la lunghezza della strada. Usa tan⁻¹, non sin⁻¹.',
    'geo.trig-right.apply.feedback.eye-height-forgotten':
      'Questo è calcolato dal suolo. L’angolo si misura all’altezza degli occhi: aggiungi l’altezza degli occhi.',
    'geo.trig-right.apply.feedback.depression-from-vertical':
      'L’angolo di depressione parte dall’orizzontale. L’altezza è il cateto opposto, la distanza orizzontale il cateto adiacente.',
    'geo.trig-right.apply.feedback.not-doubled':
      'Questa è la mezza base. L’altezza divide la base in due parti uguali: raddoppia ancora.',
    'geo.trig-right.apply.feedback.half-angle-missed':
      'L’altezza dimezza anche l’angolo al vertice. Nel mezzo triangolo c’è solo il mezzo angolo.',

    'geo.trig-right.lesson.practice': 'Ora tocca a te.',
    'geo.trig-right.lesson.ratios.names':
      'Nel triangolo rettangolo il lato di fronte all’angolo retto si chiama ipotenusa. Visto da α, il cateto opposto sta di fronte, il cateto adiacente tocca α. Per β è il contrario.',
    'geo.trig-right.lesson.ratios.similar':
      'Questi tre triangoli rettangoli hanno lo stesso angolo α: sono simili. Cateto opposto fratto ipotenusa è uguale in tutti: 3/5 = 6/10 = 9/15. Il rapporto dipende solo dall’angolo.',
    'geo.trig-right.lesson.ratios.definitions':
      'I rapporti hanno dei nomi. Seno: cateto opposto fratto ipotenusa. Coseno: cateto adiacente fratto ipotenusa. Tangente: cateto opposto fratto cateto adiacente.',
    'geo.trig-right.lesson.solve.recipe':
      'Ecco come fare: segna l’angolo e dai i nomi ai lati partendo da lui. Quali due lati hai, quale cerchi? Scegli seno, coseno o tangente. Scrivi l’equazione con la frazione e risolvi rispetto all’incognita.',
    'geo.trig-right.lesson.solve.denominator':
      'Se l’incognita è sotto nella frazione, per esempio sin 40° = 7 / x, moltiplica per x e dividi per sin 40°: x = 7 / sin 40°. Verifica: l’ipotenusa è il lato più lungo.',
    'geo.trig-right.lesson.solve.angle':
      'Per un angolo calcoli prima il rapporto. Il tasto sin⁻¹ (o cos⁻¹, tan⁻¹) dà l’angolo corrispondente. Imposta la calcolatrice su DEG: sin 30° deve dare 0,5.',
    'geo.trig-right.lesson.solve.unit':
      'Prendi l’ipotenusa lunga 1. Allora il cateto opposto è esattamente sin α e il cateto adiacente esattamente cos α.',
    'geo.trig-right.lesson.solve.unit-enlarged':
      'Un triangolo con ipotenusa 12 è questo triangolo ingrandito 12 volte. Quindi il suo cateto opposto è 12 · sin α e il suo cateto adiacente 12 · cos α.',
    'geo.trig-right.lesson.apply.sketch':
      'Nelle applicazioni fai prima uno schizzo. Cerca il triangolo rettangolo, segna l’angolo dato e la lunghezza cercata. Poi calcoli come nel triangolo.',
    'geo.trig-right.lesson.apply.slope':
      'Una pendenza del 12 % significa: 12 m di altezza su 100 m in orizzontale. L’angolo di pendenza è tan⁻¹(12/100), circa 6,8°. Il 100 % corrisponde a 45°, non a 90°.',
    'geo.trig-right.lesson.apply.horizontal':
      'L’angolo di elevazione ε e l’angolo di depressione δ partono entrambi dall’orizzontale. Dalla capanna alla vetta e dalla vetta alla capanna sono uguali (angoli alterni interni).',

    'geo.trig-right.summary.h-ratios': 'Seno, coseno, tangente',
    'geo.trig-right.summary.names':
      'Da α: a è il cateto opposto, b il cateto adiacente, c l’ipotenusa di fronte all’angolo retto.',
    'geo.trig-right.summary.definitions':
      'Cateto opposto fratto ipotenusa, cateto adiacente fratto ipotenusa, cateto opposto fratto cateto adiacente:',
    'geo.trig-right.summary.similar':
      'Tutti i triangoli rettangoli con lo stesso angolo α sono simili. Per questo i rapporti dipendono solo da α, non dalla grandezza.',
    'geo.trig-right.summary.h-solve': 'Calcolare lati e angoli',
    'geo.trig-right.summary.recipe':
      'Prima l’equazione con la frazione, poi risolvere. L’incognita può stare sopra o sotto.',
    'geo.trig-right.summary.angle':
      'Un angolo lo dà la funzione inversa. La calcolatrice deve essere su DEG.',
    'geo.trig-right.summary.exact':
      'Valori esatti dal mezzo triangolo equilatero e dal mezzo quadrato: sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2, tan 45° = 1.',
    'geo.trig-right.summary.h-apply': 'Applicazioni',
    'geo.trig-right.summary.slope':
      'Pendenza in percento: altezza diviso distanza orizzontale, per 100. L’angolo di pendenza è tan⁻¹ di altezza diviso distanza orizzontale. Il 100 % corrisponde a 45°.',
    'geo.trig-right.summary.horizontal':
      'Angolo di elevazione e angolo di depressione partono dall’orizzontale. L’angolo di elevazione si misura all’altezza degli occhi: l’altezza degli occhi si aggiunge alla fine.',
    'geo.trig-right.word.hypotenuse': 'ipotenusa',
    'geo.trig-right.word.hypotenuse.meaning': 'Il lato più lungo, di fronte all’angolo retto.',
    'geo.trig-right.word.opposite': 'cateto opposto',
    'geo.trig-right.word.opposite.meaning': 'Il cateto che sta di fronte all’angolo.',
    'geo.trig-right.word.adjacent': 'cateto adiacente',
    'geo.trig-right.word.adjacent.meaning': 'Il cateto che tocca l’angolo.',
    'geo.trig-right.word.inverse': 'arcoseno, sin⁻¹',
    'geo.trig-right.word.inverse.meaning':
      'Dà l’angolo per un valore del seno; lo stesso vale per cos⁻¹ e tan⁻¹.',
    'geo.trig-right.word.elevation': 'angolo di elevazione',
    'geo.trig-right.word.elevation.meaning':
      'L’angolo dall’orizzontale verso l’alto fino a un punto.',
    'geo.trig-right.word.depression': 'angolo di depressione',
    'geo.trig-right.word.depression.meaning':
      'L’angolo dall’orizzontale verso il basso fino a un punto.',
    'geo.trig-right.word.gradient': 'pendenza',
    'geo.trig-right.word.gradient.meaning':
      'Altezza diviso distanza orizzontale, spesso indicata in percento.',
    'geo.trig-right.word.deg': 'modalità gradi (DEG)',
    'geo.trig-right.word.deg.meaning': 'L’impostazione della calcolatrice per gli angoli in gradi.',

    'geo.trig-right.use.cyclist.who': 'Una ciclista prepara la salita a un passo',
    'geo.trig-right.use.cyclist':
      'Un cartello sulla strada del passo indica una pendenza del 9 %: 9 m di altezza su 100 m in orizzontale. L’angolo è tan⁻¹(0,09), solo circa 5,1°. Per le gambe è comunque tanto.',
    'geo.trig-right.use.cyclist.slider': 'Pendenza in %',
    'geo.trig-right.use.cyclist.rise': 'Altezza su 1 km in orizzontale',
    'geo.trig-right.use.ski.who': 'Una famiglia in una stazione sciistica',
    'geo.trig-right.use.ski':
      'Una pista scende di 300 m su 900 m di distanza sulla carta. Sono circa il 33 % di pendenza, l’angolo è tan⁻¹(1/3), circa 18,4°.',
    'geo.trig-right.use.rafter.who': 'Una carpentiera AFC',
    'geo.trig-right.use.rafter':
      'Un tetto ha un’inclinazione di 35°, la mezza luce è di 4,5 m. Un puntone è lungo 4,5 m / cos 35°, circa 5,49 m, senza la sporgenza del tetto.',
    'geo.trig-right.use.tree.who': 'Un selvicoltore AFC',
    'geo.trig-right.use.tree':
      'Si trova a 25 m dall’albero e misura un angolo di elevazione di 40°. Con gli occhi a 1,7 m, l’albero è alto circa 25 m · tan 40° + 1,7 m, cioè circa 22,7 m.',
    'geo.trig-right.use.survey.who': 'Una geomatica AFC',
    'geo.trig-right.use.survey':
      'Su un pendio di 12° misura una distanza inclinata di 120 m. Per il piano le serve la distanza orizzontale: 120 m · cos 12°, circa 117,4 m.',
  },
  en: {
    'geo.trig-right.deg': '{n}°',
    'geo.trig-right.deg.spoken': '{n} degrees',
    'geo.trig-right.unit.cm': 'cm',
    'geo.trig-right.unit.cm.spoken': 'centimetres',
    'geo.trig-right.unit.m': 'm',
    'geo.trig-right.unit.m.spoken': 'metres',
    'geo.trig-right.greek.alpha': 'alpha',
    'geo.trig-right.greek.beta': 'beta',
    'geo.trig-right.greek.gamma': 'gamma',
    'geo.trig-right.greek.epsilon': 'epsilon',
    'geo.trig-right.greek.phi': 'phi',
    'geo.trig-right.fn.sin': 'sin',
    'geo.trig-right.fn.sin.spoken': 'sine',
    'geo.trig-right.fn.cos': 'cos',
    'geo.trig-right.fn.cos.spoken': 'cosine',
    'geo.trig-right.fn.tan': 'tan',
    'geo.trig-right.fn.tan.spoken': 'tangent',
    'geo.trig-right.inv.sin': 'sin⁻¹',
    'geo.trig-right.inv.sin.spoken': 'inverse sine of',
    'geo.trig-right.inv.cos': 'cos⁻¹',
    'geo.trig-right.inv.cos.spoken': 'inverse cosine of',
    'geo.trig-right.inv.tan': 'tan⁻¹',
    'geo.trig-right.inv.tan.spoken': 'inverse tangent of',
    'geo.trig-right.fn-name.sin': 'sine',
    'geo.trig-right.fn-name.cos': 'cosine',
    'geo.trig-right.fn-name.tan': 'tangent',
    'geo.trig-right.over': 'over',
    'geo.trig-right.times': 'times',
    'geo.trig-right.plus': 'plus',
    'geo.trig-right.minus': 'minus',
    'geo.trig-right.equals': 'equals',
    'geo.trig-right.approx': 'is about',
    'geo.trig-right.role.opp': 'opposite side',
    'geo.trig-right.role.adj': 'adjacent side',
    'geo.trig-right.role.hyp': 'hypotenuse',
    'geo.trig-right.step.name':
      'Seen from {angle}: {opp} is the opposite side, {adj} the adjacent side and {hyp} the hypotenuse.',
    'geo.trig-right.calculator': 'Calculator allowed (DEG mode).',
    'geo.trig-right.round1': 'Round to one decimal place.',
    'geo.trig-right.round2': 'Round to two decimal places.',

    'geo.trig-right.ratios.prompt.name': 'Which side is the {role} of {angle}?',
    'geo.trig-right.ratios.prompt.which': 'What is the ratio {ratio} for the angle {angle}?',
    'geo.trig-right.ratios.none': 'none of these',
    'geo.trig-right.ratios.prompt.ratio': 'Write {fn} as a fraction.',
    'geo.trig-right.ratios.prompt.identity':
      'For an acute angle α, {given}. Work out {ask} as a fraction.',
    'geo.trig-right.ratios.prompt.exact': 'Give the exact value of {fn}, without a calculator.',
    'geo.trig-right.ratios.step.name-result': 'The {role} is {x}.',
    'geo.trig-right.ratios.step.which-roles':
      'In the ratio {ratio}, the {num} is on top and the {den} at the bottom.',
    'geo.trig-right.ratios.step.which-none':
      'It is none of the three: {ratio} is the reciprocal of one of the ratios.',
    'geo.trig-right.ratios.step.which-result': 'That is {def}.',
    'geo.trig-right.ratios.step.ratio-rule': 'Remember: {fn} = {num} over {den}.',
    'geo.trig-right.ratios.step.ratio-result': 'Put in the lengths: {chain}',
    'geo.trig-right.ratios.step.exact-half':
      'Cut an equilateral triangle with side 2 in half. The half has sides 1, √3 and 2 and angles 30°, 60° and 90°. The 30° angle faces the side 1.',
    'geo.trig-right.ratios.step.exact-square':
      'Cut a square with side 1 along its diagonal. The legs are 1, the hypotenuse is √2, and both acute angles are 45°.',
    'geo.trig-right.ratios.step.exact-result': 'Read off the ratio: {chain}',
    'geo.trig-right.ratios.step.identity-draw':
      'Draw a right triangle with {known} {p} and hypotenuse {h}.',
    'geo.trig-right.ratios.step.identity-pyth': 'The {missing} comes from Pythagoras: {chain}',
    'geo.trig-right.ratios.step.identity-result': 'Read off: {chain}',
    'geo.trig-right.ratios.hint.mark':
      'Find the marked angle first. The side facing it is the opposite side.',
    'geo.trig-right.ratios.hint.roles':
      'The hypotenuse faces the right angle. The adjacent side touches the marked angle.',
    'geo.trig-right.ratios.hint.def': 'Remember {def}.',
    'geo.trig-right.ratios.hint.identity-draw': 'Draw a right triangle that fits this value.',
    'geo.trig-right.ratios.hint.identity-pyth': 'Find the third side with Pythagoras.',
    'geo.trig-right.ratios.hint.exact-half': 'Think of half an equilateral triangle with side 2.',
    'geo.trig-right.ratios.hint.exact-square': 'Think of half a square with side 1.',
    'geo.trig-right.ratios.hint.exact-read':
      'Write down the ratio of the right sides, with the root.',
    'geo.trig-right.ratios.feedback.sin-cos-swapped':
      'The opposite and the adjacent side are swapped. The opposite side faces {angle}; the adjacent side touches {angle}.',
    'geo.trig-right.ratios.feedback.sin-cos-swapped-identity':
      'That is the given value. The other one is asked: draw the triangle and work out the third side.',
    'geo.trig-right.ratios.feedback.tan-inverted':
      'That is adjacent over opposite, the wrong way round. The tangent is opposite over adjacent.',
    'geo.trig-right.ratios.feedback.hyp-in-numerator':
      'The ratio is upside down. The hypotenuse is the longest side and goes at the bottom: sine and cosine are less than 1.',
    'geo.trig-right.ratios.feedback.exact-complement':
      'That is the value for {other}, not for {deg}. In half an equilateral triangle, the 60° angle faces the side √3.',
    'geo.trig-right.ratios.feedback.no-squares':
      'Sine and cosine do not add up to 1. The rule is (sin α)² + (cos α)² = 1. Draw the triangle and find the third side with Pythagoras.',

    'geo.trig-right.solve.prompt.side': 'Find {x}.',
    'geo.trig-right.solve.prompt.bare-side':
      'In the right triangle ABC with γ = 90°, {angle} and {given}. Find {x}.',
    'geo.trig-right.solve.prompt.values': 'Use {sin}, {cos} and {tan}.',
    'geo.trig-right.solve.prompt.exact':
      'Give the exact result, with a root and without a calculator.',
    'geo.trig-right.solve.prompt.angle': 'Find the angle {angle}.',
    'geo.trig-right.solve.prompt.bare-angle':
      'In the right triangle ABC with γ = 90°, {g1} and {g2}. Find the angle {angle}.',
    'geo.trig-right.solve.step.pick':
      'The {s1} is given and the {s2} is asked. The {fn} links these two sides.',
    'geo.trig-right.solve.step.pick-angle':
      'The {s1} and the {s2} are given. The {fn} links these two sides.',
    'geo.trig-right.solve.step.equation': 'Write the equation with the fraction: {chain}',
    'geo.trig-right.solve.step.solve': 'Solve for the unknown: {chain}',
    'geo.trig-right.solve.step.check-side':
      'Rounded, {res}. Check: the hypotenuse, {hyp}, is the longest side.',
    'geo.trig-right.solve.step.ratio': 'Work out the ratio: {chain}',
    'geo.trig-right.solve.step.inverse': 'The inverse function gives the angle: {chain}',
    'geo.trig-right.solve.step.check-angle':
      'So {res}. Check: the angle is between 0° and 90°. The larger acute angle faces the longer leg.',
    'geo.trig-right.solve.hint.pick':
      'Which two sides are given or asked? That tells you sine, cosine or tangent.',
    'geo.trig-right.solve.hint.equation':
      'Remember {def}. Put in the numbers and solve for the unknown.',
    'geo.trig-right.solve.hint.inverse':
      'Work out the ratio first. Then the key sin⁻¹, cos⁻¹ or tan⁻¹ gives the angle.',
    'geo.trig-right.solve.feedback.sin-cos-swapped':
      'That is the wrong function. Seen from {angle}, the sides are the {s1} and the {s2}: name the sides from {angle}.',
    'geo.trig-right.solve.feedback.radians':
      'The calculator is in radian mode (RAD). Switch it to degrees (DEG): sin 30° must give 0.5.',
    'geo.trig-right.solve.feedback.inverted-equation':
      'This multiplies where it should divide, or the other way round. Write the equation with the fraction first, then solve it. The hypotenuse must be the longest side.',
    'geo.trig-right.solve.feedback.ratio-as-angle':
      'That is the ratio, not yet the angle. Use the inverse function, for example sin⁻¹.',
    'geo.trig-right.solve.feedback.complement':
      'That is the other acute angle. Which angle is asked? Name the sides from it.',

    'geo.trig-right.apply.prompt.slope-angle':
      'A road sign shows a {p} % gradient: the road rises {p} m over 100 m of horizontal distance. What is the angle of inclination?',
    'geo.trig-right.apply.prompt.slope-percent':
      'A road rises at an angle of {alpha}. What percentage does the road sign show?',
    'geo.trig-right.apply.prompt.ladder-height':
      'A ladder {len} long leans against a wall. It makes an angle of {alpha} with the ground. How high up the wall does it reach?',
    'geo.trig-right.apply.prompt.ladder-foot':
      'A ladder {len} long leans against a wall. It makes an angle of {alpha} with the ground. How far is its foot from the wall?',
    'geo.trig-right.apply.prompt.elevation-tower':
      'You stand {d} from the foot of a tower and see its top at an angle of elevation of {eps}. How tall is the tower?',
    'geo.trig-right.apply.prompt.elevation-tree':
      'You stand {d} from the trunk of a tree and see its top at an angle of elevation of {eps}. How tall is the tree?',
    'geo.trig-right.apply.prompt.eye': 'Your eyes are {eye} above the ground.',
    'geo.trig-right.apply.prompt.depression-summit':
      'From a viewpoint {h} above a lake, you see a boat at an angle of depression of {delta}. How far away is the boat horizontally?',
    'geo.trig-right.apply.prompt.depression-bridge':
      'From a bridge {h} above the valley floor, you see a house at an angle of depression of {delta}. How far away is the house horizontally?',
    'geo.trig-right.apply.prompt.depression-plane':
      'A plane flies {h} above the ground. The pilot sees the start of the runway at an angle of depression of {delta}. How far away is the runway horizontally?',
    'geo.trig-right.apply.prompt.iso-gable':
      'Two rafters, each {s} long, meet at the ridge at an angle of {gamma}. How wide is the gable at the bottom?',
    'geo.trig-right.apply.prompt.iso-compass':
      'The legs of a pair of compasses are {s} long each and open at {gamma}. How far apart are the tips?',
    'geo.trig-right.apply.prompt.rafter':
      'A roof has a pitch of {alpha}. From the wall to below the ridge is {w} horizontally. How long is a rafter?',
    'geo.trig-right.apply.prompt.twostep':
      'You see the top of a tower at an angle of elevation of {a1}. Then you walk {d} straight towards the tower and measure {a2}. How tall is the tower?',
    'geo.trig-right.apply.step.slope-meaning':
      'A {p} % gradient means: {p} m up over 100 m of horizontal distance.',
    'geo.trig-right.apply.step.slope-tan':
      'The rise and the horizontal distance are the opposite and the adjacent side: {chain}',
    'geo.trig-right.apply.step.slope-angle': 'The angle of inclination: {chain}',
    'geo.trig-right.apply.step.slope-meaning-percent':
      'The percentage is the rise over 100 m of horizontal distance.',
    'geo.trig-right.apply.step.slope-rise': 'Over 100 m horizontally, the road rises {chain}',
    'geo.trig-right.apply.step.slope-percent': 'So the gradient is about {p} %.',
    'geo.trig-right.apply.step.ladder-height':
      'The ladder is the hypotenuse, the height on the wall is the opposite side of the angle at the ground. The sine links these two.',
    'geo.trig-right.apply.step.ladder-foot':
      'The ladder is the hypotenuse, the distance to the wall is the adjacent side. The cosine links these two.',
    'geo.trig-right.apply.step.result': 'Result: {chain} {unit}',
    'geo.trig-right.apply.step.elevation':
      'The distance is the adjacent side, the height the opposite side of the angle of elevation. The tangent links these two.',
    'geo.trig-right.apply.step.elevation-eye':
      'The angle of elevation starts at eye height. First work out the height above your eyes: the distance is the adjacent side, so use the tangent.',
    'geo.trig-right.apply.step.elevation-tan': 'With the tangent: {chain}',
    'geo.trig-right.apply.step.add-eye': 'Add the eye height: {chain}',
    'geo.trig-right.apply.step.answer': 'Result: about {res}.',
    'geo.trig-right.apply.step.depression':
      'The angle of depression {delta} starts at the horizontal. The same angle sits at the bottom of the triangle (alternate angles). The height is its opposite side, the distance asked its adjacent side.',
    'geo.trig-right.apply.step.depression-tan': 'Equation: {chain}',
    'geo.trig-right.apply.step.iso-split':
      'The height splits the isosceles triangle into two right triangles. It halves the base and the angle at the top: {half}.',
    'geo.trig-right.apply.step.iso-half':
      'Half the base is the opposite side of half the angle: {chain}',
    'geo.trig-right.apply.step.iso-double': 'Double it: {chain} {unit}',
    'geo.trig-right.apply.step.rafter':
      'The rafter is the hypotenuse, the horizontal distance the adjacent side of the pitch angle. The cosine links these two.',
    'geo.trig-right.apply.step.rafter-cos': 'Equation: {chain}',
    'geo.trig-right.apply.step.twostep-unknowns':
      'There are two unknowns: the height h and the distance x from the nearer point to the tower.',
    'geo.trig-right.apply.step.twostep-equations': 'Two right triangles: {near} and {far}.',
    'geo.trig-right.apply.step.twostep-x': 'Set them equal and solve for x: {chain}',
    'geo.trig-right.apply.step.twostep-h': 'Then the height: {chain} {unit}',
    'geo.trig-right.apply.hint.slope':
      'The percentage is the rise over the horizontal distance, times 100.',
    'geo.trig-right.apply.hint.slope-tan':
      'Rise over horizontal distance is the tangent of the angle of inclination.',
    'geo.trig-right.apply.hint.sketch':
      'Make a sketch: where is the right angle, where is the given angle?',
    'geo.trig-right.apply.hint.pick':
      'Which two sides are given or asked? That tells you sine, cosine or tangent.',
    'geo.trig-right.apply.hint.depression':
      'The angle of depression starts at the horizontal, not at the vertical.',
    'geo.trig-right.apply.hint.elevation':
      'The distance is the adjacent side, the height the opposite side: use the tangent.',
    'geo.trig-right.apply.hint.eye':
      'The angle of elevation is measured at eye height. Add the eye height at the end.',
    'geo.trig-right.apply.hint.iso':
      'Draw the height. It halves the base and the angle at the top.',
    'geo.trig-right.apply.hint.twostep':
      'Call the height h and the distance from the nearer point to the tower x.',
    'geo.trig-right.apply.hint.twostep-equations':
      'Write h with the tangent for both points and set the two equal.',
    'geo.trig-right.apply.feedback.percent-as-degrees':
      'Percent are not degrees. A 100 % gradient is 45°, not 90°. Use the tangent.',
    'geo.trig-right.apply.feedback.percent-sin':
      'The gradient is the rise over the horizontal distance, not over the length of the road. Use tan⁻¹, not sin⁻¹.',
    'geo.trig-right.apply.feedback.eye-height-forgotten':
      'That is measured from the ground. The angle is measured at eye height: add the eye height.',
    'geo.trig-right.apply.feedback.depression-from-vertical':
      'The angle of depression starts at the horizontal. The height is the opposite side, the horizontal distance the adjacent side.',
    'geo.trig-right.apply.feedback.not-doubled':
      'That is half the base. The height splits the base into two equal parts: double it.',
    'geo.trig-right.apply.feedback.half-angle-missed':
      'The height also halves the angle at the top. The half triangle only has half the angle.',

    'geo.trig-right.lesson.practice': 'Your turn.',
    'geo.trig-right.lesson.ratios.names':
      'In a right triangle, the side facing the right angle is the hypotenuse. Seen from α, the opposite side faces α and the adjacent side touches α. For β it is the other way round.',
    'geo.trig-right.lesson.ratios.similar':
      'These three right triangles have the same angle α, so they are similar. Opposite over hypotenuse is the same in all of them: 3/5 = 6/10 = 9/15. The ratio depends only on the angle.',
    'geo.trig-right.lesson.ratios.definitions':
      'The ratios have names. Sine: opposite over hypotenuse. Cosine: adjacent over hypotenuse. Tangent: opposite over adjacent.',
    'geo.trig-right.lesson.solve.recipe':
      'Here is how: mark the angle and name the sides from it. Which two sides do you have, which one do you want? Choose sine, cosine or tangent. Write the equation with the fraction and solve for the unknown.',
    'geo.trig-right.lesson.solve.denominator':
      'If the unknown is at the bottom, for example sin 40° = 7 / x, multiply by x and divide by sin 40°: x = 7 / sin 40°. Check: the hypotenuse is the longest side.',
    'geo.trig-right.lesson.solve.angle':
      'For an angle, work out the ratio first. The key sin⁻¹ (or cos⁻¹, tan⁻¹) gives the angle. Set the calculator to DEG: sin 30° must give 0.5.',
    'geo.trig-right.lesson.solve.unit':
      'Make the hypotenuse 1 long. Then the opposite side is exactly sin α and the adjacent side exactly cos α.',
    'geo.trig-right.lesson.solve.unit-enlarged':
      'A triangle with hypotenuse 12 is this triangle enlarged 12 times. So its opposite side is 12 · sin α and its adjacent side 12 · cos α.',
    'geo.trig-right.lesson.apply.sketch':
      'In applications, make a sketch first. Find the right triangle, mark the given angle and the length asked. Then work as in any triangle.',
    'geo.trig-right.lesson.apply.slope':
      'A 12 % gradient means: 12 m up over 100 m horizontally. The angle of inclination is tan⁻¹(12/100), about 6.8°. 100 % is 45°, not 90°.',
    'geo.trig-right.lesson.apply.horizontal':
      'The angle of elevation ε and the angle of depression δ both start at the horizontal. From the hut to the summit and from the summit to the hut they are equal (alternate angles).',

    'geo.trig-right.summary.h-ratios': 'Sine, cosine, tangent',
    'geo.trig-right.summary.names':
      'Seen from α: a is the opposite side, b the adjacent side, c the hypotenuse facing the right angle.',
    'geo.trig-right.summary.definitions':
      'Opposite over hypotenuse, adjacent over hypotenuse, opposite over adjacent:',
    'geo.trig-right.summary.similar':
      'All right triangles with the same angle α are similar. So the ratios depend only on α, not on the size.',
    'geo.trig-right.summary.h-solve': 'Finding sides and angles',
    'geo.trig-right.summary.recipe':
      'First the equation with the fraction, then solve. The unknown can be on top or at the bottom.',
    'geo.trig-right.summary.angle':
      'The inverse function gives an angle. The calculator must be in DEG mode.',
    'geo.trig-right.summary.exact':
      'Exact values from half an equilateral triangle and half a square: sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2, tan 45° = 1.',
    'geo.trig-right.summary.h-apply': 'Applications',
    'geo.trig-right.summary.slope':
      'Gradient in percent: rise over horizontal distance, times 100. The angle of inclination is tan⁻¹ of rise over horizontal distance. 100 % is 45°.',
    'geo.trig-right.summary.horizontal':
      'Angles of elevation and depression start at the horizontal. The angle of elevation is measured at eye height: add the eye height at the end.',
    'geo.trig-right.word.hypotenuse': 'hypotenuse',
    'geo.trig-right.word.hypotenuse.meaning': 'The longest side, facing the right angle.',
    'geo.trig-right.word.opposite': 'opposite side',
    'geo.trig-right.word.opposite.meaning': 'The leg that faces the angle.',
    'geo.trig-right.word.adjacent': 'adjacent side',
    'geo.trig-right.word.adjacent.meaning': 'The leg that touches the angle.',
    'geo.trig-right.word.inverse': 'inverse sine, sin⁻¹',
    'geo.trig-right.word.inverse.meaning':
      'Gives the angle for a sine value; cos⁻¹ and tan⁻¹ work the same way.',
    'geo.trig-right.word.elevation': 'angle of elevation',
    'geo.trig-right.word.elevation.meaning': 'The angle up from the horizontal to a point.',
    'geo.trig-right.word.depression': 'angle of depression',
    'geo.trig-right.word.depression.meaning': 'The angle down from the horizontal to a point.',
    'geo.trig-right.word.gradient': 'gradient',
    'geo.trig-right.word.gradient.meaning':
      'Rise over horizontal distance, often given in percent.',
    'geo.trig-right.word.deg': 'degree mode (DEG)',
    'geo.trig-right.word.deg.meaning': 'The calculator setting for angles in degrees.',

    'geo.trig-right.use.cyclist.who': 'A cyclist planning a pass ride',
    'geo.trig-right.use.cyclist':
      'A sign on the pass road shows a 9 % gradient: 9 m up over 100 m horizontally. The angle is tan⁻¹(0.09), only about 5.1°. For the legs it is still a lot.',
    'geo.trig-right.use.cyclist.slider': 'Gradient in %',
    'geo.trig-right.use.cyclist.rise': 'Rise over 1 km horizontally',
    'geo.trig-right.use.ski.who': 'A family at a ski resort',
    'geo.trig-right.use.ski':
      'A piste drops 300 m over 900 m of map distance. That is a gradient of about 33 %, and the angle is tan⁻¹(1/3), about 18.4°.',
    'geo.trig-right.use.rafter.who': 'A carpenter (Zimmerin EFZ)',
    'geo.trig-right.use.rafter':
      'A roof has a 35° pitch and a half-span of 4.5 m. A rafter is 4.5 m / cos 35° long, about 5.49 m, without the overhang.',
    'geo.trig-right.use.tree.who': 'A forester (Forstwart EFZ)',
    'geo.trig-right.use.tree':
      'He stands 25 m from a tree and measures an angle of elevation of 40°. With his eyes 1.7 m above the ground, the tree is about 25 m · tan 40° + 1.7 m, roughly 22.7 m tall.',
    'geo.trig-right.use.survey.who': 'A geomatics technician (Geomatikerin EFZ)',
    'geo.trig-right.use.survey':
      'She measures a slope distance of 120 m on a 12° slope. The plan needs the horizontal distance: 120 m · cos 12°, about 117.4 m.',
  },
  rm: {
    'geo.trig-right.deg': '{n}°',
    'geo.trig-right.deg.spoken': '{n} grads',
    'geo.trig-right.unit.cm': 'cm',
    'geo.trig-right.unit.cm.spoken': 'centimeters',
    'geo.trig-right.unit.m': 'm',
    'geo.trig-right.unit.m.spoken': 'meters',
    'geo.trig-right.greek.alpha': 'alfa',
    'geo.trig-right.greek.beta': 'beta',
    'geo.trig-right.greek.gamma': 'gamma',
    'geo.trig-right.greek.epsilon': 'epsilon',
    'geo.trig-right.greek.phi': 'fi',
    'geo.trig-right.fn.sin': 'sin',
    'geo.trig-right.fn.sin.spoken': 'sinus',
    'geo.trig-right.fn.cos': 'cos',
    'geo.trig-right.fn.cos.spoken': 'cosinus',
    'geo.trig-right.fn.tan': 'tan',
    'geo.trig-right.fn.tan.spoken': 'tangens',
    'geo.trig-right.inv.sin': 'sin⁻¹',
    'geo.trig-right.inv.sin.spoken': 'arcus sinus da',
    'geo.trig-right.inv.cos': 'cos⁻¹',
    'geo.trig-right.inv.cos.spoken': 'arcus cosinus da',
    'geo.trig-right.inv.tan': 'tan⁻¹',
    'geo.trig-right.inv.tan.spoken': 'arcus tangens da',
    'geo.trig-right.fn-name.sin': 'il sinus',
    'geo.trig-right.fn-name.cos': 'il cosinus',
    'geo.trig-right.fn-name.tan': 'il tangens',
    'geo.trig-right.over': 'tras',
    'geo.trig-right.times': 'giada',
    'geo.trig-right.plus': 'plus',
    'geo.trig-right.minus': 'minus',
    'geo.trig-right.equals': 'egual',
    'geo.trig-right.approx': 'circa',
    'geo.trig-right.role.opp': 'la catheta opposta',
    'geo.trig-right.role.adj': 'la catheta adiacenta',
    'geo.trig-right.role.hyp': 'l’ipotenusa',
    'geo.trig-right.step.name':
      'Vis da {angle}: {opp} è la catheta opposta, {adj} la catheta adiacenta e {hyp} l’ipotenusa.',
    'geo.trig-right.calculator': 'Maschina da quintar permessa (modus DEG).',
    'geo.trig-right.round1': 'Arrunda sin ina cifra decimala.',
    'geo.trig-right.round2': 'Arrunda sin duas cifras decimalas.',

    'geo.trig-right.ratios.prompt.name': 'Tge vart è {role} da {angle}?',
    'geo.trig-right.ratios.prompt.which': 'Tge è il rapport {ratio} per l’angul {angle}?',
    'geo.trig-right.ratios.none': 'nagin da quels',
    'geo.trig-right.ratios.prompt.ratio': 'Scriva {fn} sco fracziun.',
    'geo.trig-right.ratios.prompt.identity':
      'Per in angul acut α vala {given}. Quinta {ask} sco fracziun.',
    'geo.trig-right.ratios.prompt.exact':
      'Scriva la valur exacta da {fn}, senza maschina da quintar.',
    'geo.trig-right.ratios.step.name-result': 'Tschertgada è {role}: {x}.',
    'geo.trig-right.ratios.step.which-roles': 'En il rapport {ratio} stat {num} sura e {den} sut.',
    'geo.trig-right.ratios.step.which-none':
      'Quai n’è nagin dals trais: {ratio} è la valur inversa d’in dals rapports.',
    'geo.trig-right.ratios.step.which-result': 'Quai è {def}.',
    'geo.trig-right.ratios.step.ratio-rule': 'Ti sas: {fn} è il rapport tranter {num} e {den}.',
    'geo.trig-right.ratios.step.ratio-result': 'Metta en las lunghezzas: {chain}',
    'geo.trig-right.ratios.step.exact-half':
      'Parta in triangel equilateral cun la vart 2 en dus. Il mez triangel ha las varts 1, √3 e 2 ed ils anguls 30°, 60° e 90°. Visavi da la vart 1 è l’angul da 30°.',
    'geo.trig-right.ratios.step.exact-square':
      'Parta in quadrat cun la vart 1 lung la diagonala. Las cathetas èn 1, l’ipotenusa è √2, omadus anguls acuts èn 45°.',
    'geo.trig-right.ratios.step.exact-result': 'Legia il rapport: {chain}',
    'geo.trig-right.ratios.step.identity-draw':
      'Dissegna in triangel cun angul dretg cun {known} {p} e l’ipotenusa {h}.',
    'geo.trig-right.ratios.step.identity-pyth': 'La sentenza da Pitagoras dat {missing}: {chain}',
    'geo.trig-right.ratios.step.identity-result': 'Legia: {chain}',
    'geo.trig-right.ratios.hint.mark':
      'Tschertga l’emprim l’angul marcà. La vart visavi è la catheta opposta.',
    'geo.trig-right.ratios.hint.roles':
      'L’ipotenusa è visavi da l’angul dretg. La catheta adiacenta tutga l’angul marcà.',
    'geo.trig-right.ratios.hint.def': 'I vala {def}.',
    'geo.trig-right.ratios.hint.identity-draw':
      'Dissegna in triangel cun angul dretg che correspunda a questa valur.',
    'geo.trig-right.ratios.hint.identity-pyth':
      'La terza vart chattas ti cun la sentenza da Pitagoras.',
    'geo.trig-right.ratios.hint.exact-half': 'Pensa ad in mez triangel equilateral cun la vart 2.',
    'geo.trig-right.ratios.hint.exact-square': 'Pensa ad in mez quadrat cun la vart 1.',
    'geo.trig-right.ratios.hint.exact-read':
      'Scriva il rapport da las varts che correspundan, cun ragisch.',
    'geo.trig-right.ratios.feedback.sin-cos-swapped':
      'La catheta opposta e la catheta adiacenta èn scumbigliadas. La catheta opposta è visavi da {angle}, la catheta adiacenta tutga {angle}.',
    'geo.trig-right.ratios.feedback.sin-cos-swapped-identity':
      'Quai è la valur dada. Tschertgada è l’autra: Dissegna il triangel e quinta la terza vart.',
    'geo.trig-right.ratios.feedback.tan-inverted':
      'Quai è catheta adiacenta tras catheta opposta, pia il cuntrari. Il tangens è catheta opposta tras catheta adiacenta.',
    'geo.trig-right.ratios.feedback.hyp-in-numerator':
      'Il rapport stat sin il chau. L’ipotenusa è la vart la pli lunga e stat sut: Sinus e cosinus èn pli pitschens che 1.',
    'geo.trig-right.ratios.feedback.exact-complement':
      'Quai è la valur per {other}, betg per {deg}. En il mez triangel equilateral è l’angul da 60° visavi da la vart √3.',
    'geo.trig-right.ratios.feedback.no-squares':
      'Sinus e cosinus na dattan ensemen betg 1. I vala (sin α)² + (cos α)² = 1. Dissegna il triangel e quinta la terza vart cun Pitagoras.',

    'geo.trig-right.solve.prompt.side': 'Quinta {x}.',
    'geo.trig-right.solve.prompt.bare-side':
      'En il triangel cun angul dretg ABC cun γ = 90° vala {angle} e {given}. Quinta {x}.',
    'geo.trig-right.solve.prompt.values': 'I vala {sin}, {cos} e {tan}.',
    'geo.trig-right.solve.prompt.exact':
      'Scriva il resultat exact, cun ragisch e senza maschina da quintar.',
    'geo.trig-right.solve.prompt.angle': 'Quinta l’angul {angle}.',
    'geo.trig-right.solve.prompt.bare-angle':
      'En il triangel cun angul dretg ABC cun γ = 90° vala {g1} e {g2}. Quinta l’angul {angle}.',
    'geo.trig-right.solve.step.pick':
      'Ti enconuschas {s1} e tschertgas {s2}. Questas duas varts collia {fn}.',
    'geo.trig-right.solve.step.pick-angle':
      'Ti enconuschas {s1} e {s2}. Questas duas varts collia {fn}.',
    'geo.trig-right.solve.step.equation': 'Scriva l’equaziun cun la fracziun: {chain}',
    'geo.trig-right.solve.step.solve': 'Schlia tenor l’incognita: {chain}',
    'geo.trig-right.solve.step.check-side':
      'Arrundà è {res}. Controlla: L’ipotenusa è cun {hyp} la vart la pli lunga.',
    'geo.trig-right.solve.step.ratio': 'Quinta il rapport: {chain}',
    'geo.trig-right.solve.step.inverse': 'La funcziun inversa dat l’angul: {chain}',
    'geo.trig-right.solve.step.check-angle':
      'Pia è {res}. Controlla: L’angul è tranter 0° e 90°. Visavi da l’angul acut pli grond è la catheta pli lunga.',
    'geo.trig-right.solve.hint.pick':
      'Tge duas varts èn dadas u tschertgadas? Tscherna lura sinus, cosinus u tangens.',
    'geo.trig-right.solve.hint.equation':
      'I vala {def}. Metta en ils dumbers e schlia tenor l’incognita.',
    'geo.trig-right.solve.hint.inverse':
      'Quinta l’emprim il rapport. Lura dat la tasta sin⁻¹, cos⁻¹ u tan⁻¹ l’angul.',
    'geo.trig-right.solve.feedback.sin-cos-swapped':
      'La funcziun na correspunda betg. Vis da {angle} sa tracti da {s1} e da {s2}: Numna las varts a partir da {angle}.',
    'geo.trig-right.solve.feedback.radians':
      'La maschina da quintar quinta en radiants (RAD). Mida sin grads (DEG): sin 30° sto dar 0.5.',
    'geo.trig-right.solve.feedback.inverted-equation':
      'Qua è vegnì multiplitgà empè da dividì u il cuntrari. Scriva l’emprim l’equaziun cun la fracziun, lura schlia. L’ipotenusa sto esser la vart la pli lunga.',
    'geo.trig-right.solve.feedback.ratio-as-angle':
      'Quai è il rapport, anc betg l’angul. Dovra la funcziun inversa, per exempel sin⁻¹.',
    'geo.trig-right.solve.feedback.complement':
      'Quai è l’auter angul acut. Tge angul è tschertgà? Numna las varts a partir dad el.',

    'geo.trig-right.apply.prompt.slope-angle':
      'Ina tavla da via mussa {p} % pendenza: La via munta {p} m sin 100 m distanza orizontala. Quant grond è l’angul da pendenza?',
    'geo.trig-right.apply.prompt.slope-percent':
      'Ina via munta cun in angul da {alpha}. Quants pertschient pendenza mussa la tavla?',
    'geo.trig-right.apply.prompt.ladder-height':
      'Ina stgala da {len} è puntada vi d’ina paraid. Ella fa cun il terren in angul da {alpha}. Fin a tge autezza tanscha ella vi da la paraid?',
    'geo.trig-right.apply.prompt.ladder-foot':
      'Ina stgala da {len} è puntada vi d’ina paraid. Ella fa cun il terren in angul da {alpha}. Quant lunsch davent da la paraid stat ses pe?',
    'geo.trig-right.apply.prompt.elevation-tower':
      'Ti stas {d} davent dal pe d’ina tur e vesas il piz sut l’angul d’elevaziun {eps}. Quant auta è la tur?',
    'geo.trig-right.apply.prompt.elevation-tree':
      'Ti stas {d} davent dal bist d’ina planta e vesas la tschima sut l’angul d’elevaziun {eps}. Quant auta è la planta?',
    'geo.trig-right.apply.prompt.eye': 'Tes egls èn {eye} sur il terren.',
    'geo.trig-right.apply.prompt.depression-summit':
      'D’in punct da vista {h} sur in lai vesas ti ina bartga sut l’angul da depressiun {delta}. Quant lunsch davent è la bartga orizontalmain?',
    'geo.trig-right.apply.prompt.depression-bridge':
      'D’ina punt {h} sur il fund da la val vesas ti ina chasa sut l’angul da depressiun {delta}. Quant lunsch davent è la chasa orizontalmain?',
    'geo.trig-right.apply.prompt.depression-plane':
      'In aviun sgola {h} sur il terren. La pilota vesa il cumenzament da la pista sut l’angul da depressiun {delta}. Quant lunsch davent è la pista orizontalmain?',
    'geo.trig-right.apply.prompt.iso-gable':
      'Dus chabruns da mintgamai {s} sa scuntran sisum il culm sut l’angul {gamma}. Quant lunsch èn els dapart giusut?',
    'geo.trig-right.apply.prompt.iso-compass':
      'Las chommas d’in circul èn mintgamai {s} lungas ed avertas per {gamma}. Quant lunsch èn las pizzas dapart?',
    'geo.trig-right.apply.prompt.rafter':
      'In tetg ha ina inclinaziun da {alpha}. Da la paraid fin sut il culm èn quai orizontalmain {w}. Quant lung è in chabrun?',
    'geo.trig-right.apply.prompt.twostep':
      'Ti vesas il piz d’ina tur sut l’angul d’elevaziun {a1}. Lura vas ti {d} directamain vers la tur e mesiras {a2}. Quant auta è la tur?',
    'geo.trig-right.apply.step.slope-meaning':
      '{p} % pendenza vul dir: {p} m autezza sin 100 m distanza orizontala.',
    'geo.trig-right.apply.step.slope-tan':
      'Autezza e distanza orizontala èn catheta opposta e catheta adiacenta: {chain}',
    'geo.trig-right.apply.step.slope-angle': 'L’angul da pendenza: {chain}',
    'geo.trig-right.apply.step.slope-meaning-percent':
      'Il dumber da pertschient è l’autezza sin 100 m distanza orizontala.',
    'geo.trig-right.apply.step.slope-rise': 'Sin 100 m orizontalmain munta la via per {chain}',
    'geo.trig-right.apply.step.slope-percent': 'La pendenza è pia circa {p} %.',
    'geo.trig-right.apply.step.ladder-height':
      'La stgala è l’ipotenusa, l’autezza vi da la paraid la catheta opposta da l’angul sin il terren. Questas duas collia il sinus.',
    'geo.trig-right.apply.step.ladder-foot':
      'La stgala è l’ipotenusa, la distanza da la paraid la catheta adiacenta. Questas duas collia il cosinus.',
    'geo.trig-right.apply.step.result': 'Resultat: {chain} {unit}',
    'geo.trig-right.apply.step.elevation':
      'La distanza è la catheta adiacenta, l’autezza la catheta opposta da l’angul d’elevaziun. Questas duas collia il tangens.',
    'geo.trig-right.apply.step.elevation-eye':
      'L’angul d’elevaziun cumenza a l’autezza dals egls. Quinta l’emprim l’autezza sur tes egls: La distanza è la catheta adiacenta, quai dat il tangens.',
    'geo.trig-right.apply.step.elevation-tan': 'Cun il tangens: {chain}',
    'geo.trig-right.apply.step.add-eye': 'Agiunta l’autezza dals egls: {chain}',
    'geo.trig-right.apply.step.answer': 'Resultat: circa {res}.',
    'geo.trig-right.apply.step.depression':
      'L’angul da depressiun {delta} cumenza tar l’orizontala. Giu en il triangel è il medem angul (anguls alternants). L’autezza è sia catheta opposta, la distanza tschertgada sia catheta adiacenta.',
    'geo.trig-right.apply.step.depression-tan': 'Equaziun: {chain}',
    'geo.trig-right.apply.step.iso-split':
      'L’autezza parta il triangel isoscel en dus triangels cun angul dretg. Ella parta la basa e l’angul sisum en dus: {half}.',
    'geo.trig-right.apply.step.iso-half':
      'La mesa basa è la catheta opposta dal mez angul: {chain}',
    'geo.trig-right.apply.step.iso-double': 'Dubla: {chain} {unit}',
    'geo.trig-right.apply.step.rafter':
      'Il chabrun è l’ipotenusa, la distanza orizontala la catheta adiacenta da l’angul d’inclinaziun. Questas duas collia il cosinus.',
    'geo.trig-right.apply.step.rafter-cos': 'Equaziun: {chain}',
    'geo.trig-right.apply.step.twostep-unknowns':
      'I dat duas incognitas: l’autezza h e la distanza x dal punct pli datiers fin a la tur.',
    'geo.trig-right.apply.step.twostep-equations': 'Dus triangels cun angul dretg: {near} e {far}.',
    'geo.trig-right.apply.step.twostep-x': 'Fa egual e schlia tenor x: {chain}',
    'geo.trig-right.apply.step.twostep-h': 'Lura l’autezza: {chain} {unit}',
    'geo.trig-right.apply.hint.slope':
      'Il dumber da pertschient è autezza tras distanza orizontala, giada 100.',
    'geo.trig-right.apply.hint.slope-tan':
      'Autezza tras distanza orizontala è il tangens da l’angul da pendenza.',
    'geo.trig-right.apply.hint.sketch': 'Fa ina skizza: Nua è l’angul dretg, nua l’angul dà?',
    'geo.trig-right.apply.hint.pick':
      'Tge duas varts èn dadas u tschertgadas? Tscherna lura sinus, cosinus u tangens.',
    'geo.trig-right.apply.hint.depression':
      'L’angul da depressiun cumenza tar l’orizontala, betg tar la verticala.',
    'geo.trig-right.apply.hint.elevation':
      'La distanza è la catheta adiacenta, l’autezza la catheta opposta: Prenda il tangens.',
    'geo.trig-right.apply.hint.eye':
      'L’angul d’elevaziun vegn mesirà a l’autezza dals egls. Agiunta a la fin l’autezza dals egls.',
    'geo.trig-right.apply.hint.iso':
      'Dissegna l’autezza. Ella parta la basa e l’angul sisum en dus.',
    'geo.trig-right.apply.hint.twostep':
      'Numna l’autezza h e la distanza dal punct pli datiers fin a la tur x.',
    'geo.trig-right.apply.hint.twostep-equations':
      'Scriva per omadus puncts h cun il tangens e fa egual.',
    'geo.trig-right.apply.feedback.percent-as-degrees':
      'Pertschient n’èn betg grads. 100 % pendenza èn 45°, betg 90°. Prenda il tangens.',
    'geo.trig-right.apply.feedback.percent-sin':
      'La pendenza è autezza tras distanza orizontala, betg tras la lunghezza da la via. Prenda tan⁻¹, betg sin⁻¹.',
    'geo.trig-right.apply.feedback.eye-height-forgotten':
      'Quai è quintà a partir dal terren. L’angul vegn mesirà a l’autezza dals egls: Agiunta l’autezza dals egls.',
    'geo.trig-right.apply.feedback.depression-from-vertical':
      'L’angul da depressiun cumenza tar l’orizontala. L’autezza è la catheta opposta, la distanza orizontala la catheta adiacenta.',
    'geo.trig-right.apply.feedback.not-doubled':
      'Quai è la mesa basa. L’autezza parta la basa en duas parts egualas: Dubla anc.',
    'geo.trig-right.apply.feedback.half-angle-missed':
      'L’autezza parta er l’angul sisum en dus. En il mez triangel è mo il mez angul.',

    'geo.trig-right.lesson.practice': 'Ussa ti.',
    'geo.trig-right.lesson.ratios.names':
      'En il triangel cun angul dretg sa numna la vart visavi da l’angul dretg ipotenusa. Vis da α è la catheta opposta visavi, la catheta adiacenta tutga α. Per β èsi il cuntrari.',
    'geo.trig-right.lesson.ratios.similar':
      'Quests trais triangels cun angul dretg han il medem angul α, els èn sumegliants. Catheta opposta tras ipotenusa è en tuts tuttina: 3/5 = 6/10 = 9/15. Il rapport dependa mo da l’angul.',
    'geo.trig-right.lesson.ratios.definitions':
      'Ils rapports han nums. Sinus: catheta opposta tras ipotenusa. Cosinus: catheta adiacenta tras ipotenusa. Tangens: catheta opposta tras catheta adiacenta.',
    'geo.trig-right.lesson.solve.recipe':
      'Uschia vas ti per: Marca l’angul e numna las varts a partir dad el. Tge duas varts has ti, tge vart tschertgas ti? Tscherna sinus, cosinus u tangens. Scriva l’equaziun cun la fracziun e schlia tenor l’incognita.',
    'geo.trig-right.lesson.solve.denominator':
      'Sche l’incognita stat sut en la fracziun, per exempel sin 40° = 7 / x, lura multiplitgescha cun x e dividescha tras sin 40°: x = 7 / sin 40°. Controlla: L’ipotenusa è la vart la pli lunga.',
    'geo.trig-right.lesson.solve.angle':
      'Per in angul quintas ti l’emprim il rapport. La tasta sin⁻¹ (u cos⁻¹, tan⁻¹) dat l’angul tar quel. Metta la maschina da quintar sin DEG: sin 30° sto dar 0.5.',
    'geo.trig-right.lesson.solve.unit':
      'Fa l’ipotenusa 1 lunga. Lura è la catheta opposta exactamain sin α e la catheta adiacenta exactamain cos α.',
    'geo.trig-right.lesson.solve.unit-enlarged':
      'In triangel cun l’ipotenusa 12 è quest triangel engrondì 12 giadas. Pia è sia catheta opposta 12 · sin α e sia catheta adiacenta 12 · cos α.',
    'geo.trig-right.lesson.apply.sketch':
      'Tar applicaziuns fas ti l’emprim ina skizza. Tschertga il triangel cun angul dretg, marca l’angul dà e la distanza tschertgada. Lura quintas ti sco en il triangel.',
    'geo.trig-right.lesson.apply.slope':
      'Ina pendenza da 12 % vul dir: 12 m autezza sin 100 m orizontalmain. L’angul da pendenza è tan⁻¹(12/100), circa 6.8°. 100 % èn 45°, betg 90°.',
    'geo.trig-right.lesson.apply.horizontal':
      'L’angul d’elevaziun ε e l’angul da depressiun δ cumenzan omadus tar l’orizontala. Da la chamona al piz e dal piz a la chamona èn els tuttina gronds (anguls alternants).',

    'geo.trig-right.summary.h-ratios': 'Sinus, cosinus, tangens',
    'geo.trig-right.summary.names':
      'Da α ord vis: a è la catheta opposta, b la catheta adiacenta, c l’ipotenusa visavi da l’angul dretg.',
    'geo.trig-right.summary.definitions':
      'Catheta opposta tras ipotenusa, catheta adiacenta tras ipotenusa, catheta opposta tras catheta adiacenta:',
    'geo.trig-right.summary.similar':
      'Tut ils triangels cun angul dretg cun il medem angul α èn sumegliants. Perquai dependan ils rapports mo da α, betg da la grondezza.',
    'geo.trig-right.summary.h-solve': 'Quintar varts ed anguls',
    'geo.trig-right.summary.recipe':
      'L’emprim l’equaziun cun la fracziun, lura schliar. L’incognita po star sura u sut.',
    'geo.trig-right.summary.angle':
      'In angul dat la funcziun inversa. La maschina da quintar sto esser sin DEG.',
    'geo.trig-right.summary.exact':
      'Valurs exactas dal mez triangel equilateral e dal mez quadrat: sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2, tan 45° = 1.',
    'geo.trig-right.summary.h-apply': 'Applicaziuns',
    'geo.trig-right.summary.slope':
      'Pendenza en pertschient: autezza tras distanza orizontala, giada 100. L’angul da pendenza è tan⁻¹ dad autezza tras distanza orizontala. 100 % èn 45°.',
    'geo.trig-right.summary.horizontal':
      'L’angul d’elevaziun e l’angul da depressiun cumenzan tar l’orizontala. L’angul d’elevaziun vegn mesirà a l’autezza dals egls: L’autezza dals egls vegn agiuntada a la fin.',
    'geo.trig-right.word.hypotenuse': 'ipotenusa',
    'geo.trig-right.word.hypotenuse.meaning': 'La vart la pli lunga, visavi da l’angul dretg.',
    'geo.trig-right.word.opposite': 'catheta opposta',
    'geo.trig-right.word.opposite.meaning': 'La catheta che è visavi da l’angul.',
    'geo.trig-right.word.adjacent': 'catheta adiacenta',
    'geo.trig-right.word.adjacent.meaning': 'La catheta che tutga l’angul.',
    'geo.trig-right.word.inverse': 'arcus sinus, sin⁻¹',
    'geo.trig-right.word.inverse.meaning':
      'Dat tar ina valur dal sinus l’angul; uschia er cos⁻¹ e tan⁻¹.',
    'geo.trig-right.word.elevation': 'angul d’elevaziun',
    'geo.trig-right.word.elevation.meaning': 'L’angul da l’orizontala ensi fin tar in punct.',
    'geo.trig-right.word.depression': 'angul da depressiun',
    'geo.trig-right.word.depression.meaning': 'L’angul da l’orizontala engiu fin tar in punct.',
    'geo.trig-right.word.gradient': 'pendenza',
    'geo.trig-right.word.gradient.meaning':
      'Autezza tras distanza orizontala, savens indichada en pertschient.',
    'geo.trig-right.word.deg': 'modus da grads (DEG)',
    'geo.trig-right.word.deg.meaning':
      'La configuraziun da la maschina da quintar per anguls en grads.',

    'geo.trig-right.use.cyclist.who': 'Ina ciclista planisescha ina tura sur in pass',
    'geo.trig-right.use.cyclist':
      'Ina tavla al pass mussa 9 % pendenza: 9 m autezza sin 100 m orizontalmain. L’angul da pendenza è tan⁻¹(0.09), mo circa 5.1°. Per las chommas è quai tuttina bler.',
    'geo.trig-right.use.cyclist.slider': 'Pendenza en %',
    'geo.trig-right.use.cyclist.rise': 'Autezza sin 1 km orizontalmain',
    'geo.trig-right.use.ski.who': 'Ina famiglia en in territori da skis',
    'geo.trig-right.use.ski':
      'Ina pista croda 300 m sin 900 m distanza sin la charta. Quai èn circa 33 % pendenza, l’angul è tan⁻¹(1/3), circa 18.4°.',
    'geo.trig-right.use.rafter.who': 'Ina lennaria AFQ',
    'geo.trig-right.use.rafter':
      'In tetg ha 35° inclinaziun, la mesa largezza è 4.5 m. In chabrun è 4.5 m / cos 35° lung, circa 5.49 m, senza la sporta dal tetg.',
    'geo.trig-right.use.tree.who': 'In selvicultur AFQ',
    'geo.trig-right.use.tree':
      'El stat 25 m davent da la planta e mesira in angul d’elevaziun da 40°. Cun 1.7 m autezza dals egls è la planta circa 25 m · tan 40° + 1.7 m, pia radund 22.7 m auta.',
    'geo.trig-right.use.survey.who': 'Ina geomaticra AFQ',
    'geo.trig-right.use.survey':
      'Ella mesira en la spunda ina distanza sbiessa da 120 m cun 12° inclinaziun. Per il plan dovra ella la distanza orizontala: 120 m · cos 12°, circa 117.4 m.',
  },
}
