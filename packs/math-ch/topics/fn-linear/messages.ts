/**
 * Messages of fn.linear in all five locales (CLAUDE.md: never ß; French NNBSP before ? ! ; and
 * NBSP before :). fr-CH says "fonction affine" for y = mx + q; rm awaits native review.
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'fn.pt': '{label}({x}|{y})',
    'fn.money': 'Fr. {amount}',
    'fn.money-whole': 'Fr. {francs}.–',
    'fn.unit.francs': 'Fr.',
    'fn.table.prompt': 'Ergänze die Wertetabelle von {eq}.',
    'fn.table.prompt.words':
      'Die Regel heisst: x mal {m}, dann plus {q}. Ergänze die Wertetabelle.',
    'fn.table.prompt.find-x': 'Die Tabelle gehört zu {eq}. Welcher x-Wert fehlt?',
    'fn.table.prompt.continue':
      'Die Tabelle gehört zu einer linearen Funktion. Welcher y-Wert gehört zum letzten x-Wert?',
    'fn.table.step.insert': 'Setze x = {x0} in die Regel ein: {eq}',
    'fn.table.step.result': 'Unter x = {x0} steht also y = {y0}.',
    'fn.table.step.equation': 'Gesucht ist das x mit {eq}.',
    'fn.table.step.minus-q': 'Nimm auf beiden Seiten die Zahl ohne x weg: {eq}',
    'fn.table.step.divide': 'Teile beide Seiten durch {m}: {eq}',
    'fn.table.step.check': 'Probe: {eq}',
    'fn.table.step.per-column':
      'Von Spalte zu Spalte wächst x um 1, und y {dir, select, down {nimmt um {step} ab} other {wächst um {step}}}.',
    'fn.table.step.gap':
      'Von x = {from} bis x = {to} sind es {gap} Schritte. y ändert sich also um {eq}.',
    'fn.table.step.add': 'Also: {eq}',
    'fn.table.hint.find-x': 'Welches x gibt y = {y0}? Stelle eine Gleichung auf.',
    'fn.table.hint.equation': 'Löse {eq}.',
    'fn.table.hint.step': 'Um wie viel ändert sich y, wenn x um 1 wächst?',
    'fn.table.hint.gap': 'Von x = {from} bis x = {to} wächst x um {gap}, nicht um 1.',
    'fn.table.hint.insert': 'Setze x = {x0} in die Regel ein.',
    'fn.table.hint.calc': 'Rechne {expr}. Punkt vor Strich.',
    'fn.table.feedback.negative-x-sign':
      'Achte auf das Vorzeichen: {product}. Mit Klammern geht das Minus nicht verloren.',
    'fn.table.feedback.added-first':
      'Punkt vor Strich: zuerst {product}, erst dann kommt {q} dazu.',
    'fn.table.feedback.step-per-cell':
      'Von x = {from} bis x = {to} sind es {gap} Schritte, nicht einer. y ändert sich also um {total}.',
    'fn.table.lesson.machine':
      'Eine Funktion ist wie eine Maschine: Du gibst x hinein, sie gibt y heraus. Bei {eq} rechnet sie «mal 2, dann plus 1». Für x = 3: {calc}.',
    'fn.table.lesson.negative': 'Bei negativen x-Werten helfen Klammern: {calc}.',
    'fn.table.lesson.practice': 'Jetzt du: Ergänze die Tabelle.',
    'fn.graph.read.prompt.y-at': 'Lies am Graphen ab: Welchen y-Wert hat die Gerade bei x = {x0}?',
    'fn.graph.read.prompt.x-at':
      'Lies am Graphen ab: Bei welchem x-Wert hat die Gerade den y-Wert {y0}?',
    'fn.graph.read.prompt.trend-graph': 'Ist die Funktion steigend, fallend oder konstant?',
    'fn.graph.read.prompt.trend-eq': 'Ist die Funktion {eq} steigend, fallend oder konstant?',
    'fn.graph.read.prompt.match': 'Welche Gerade gehört zur Wertetabelle?',
    'fn.graph.read.option.up': 'steigend',
    'fn.graph.read.option.down': 'fallend',
    'fn.graph.read.option.flat': 'konstant',
    'fn.graph.read.option.line': 'Gerade {label}',
    'fn.graph.read.step.grid':
      'Achtung: Ein Häuschen ist hier {g} Einheiten, und nur jede zweite Linie ist beschriftet (0, {twice}, …).',
    'fn.graph.read.step.start-x': 'Beginne auf der x-Achse bei {x0}.',
    'fn.graph.read.step.start-y': 'Beginne auf der y-Achse bei {y0}.',
    'fn.graph.read.step.read-y':
      'Gehe senkrecht bis zur Geraden (Punkt {p}), dann waagrecht zur y-Achse: y = {y0}.',
    'fn.graph.read.step.read-x':
      'Gehe waagrecht bis zur Geraden (Punkt {p}), dann senkrecht zur x-Achse: x = {x0}.',
    'fn.graph.read.step.trend-graph.up':
      'Von links nach rechts geht die Gerade nach oben: Die Funktion ist steigend.',
    'fn.graph.read.step.trend-graph.down':
      'Von links nach rechts geht die Gerade nach unten: Die Funktion ist fallend.',
    'fn.graph.read.step.trend-graph.flat':
      'Die Gerade verläuft waagrecht: Die Funktion ist konstant.',
    'fn.graph.read.step.trend-m': 'Bei {eq} ist die Steigung m = {m}.',
    'fn.graph.read.step.trend-eq.up':
      'Bei {a} ist y = {ya}, bei {b} ist y = {yb}: y wird grösser, die Funktion ist steigend.',
    'fn.graph.read.step.trend-eq.down':
      'Bei {a} ist y = {ya}, bei {b} ist y = {yb}: y wird kleiner, die Funktion ist fallend.',
    'fn.graph.read.step.trend-eq.flat': 'Für jedes x ist y = {ya}: Die Funktion ist konstant.',
    'fn.graph.read.step.points': 'Zeichne die Punkte der Tabelle ein: {a}, {b}, {c}.',
    'fn.graph.read.step.match': 'Alle drei Punkte liegen auf der Geraden {label}.',
    'fn.graph.read.hint.start-x': 'Beginne auf der x-Achse, nicht auf der y-Achse.',
    'fn.graph.read.hint.start-y': 'Beginne auf der y-Achse, nicht auf der x-Achse.',
    'fn.graph.read.hint.walk-x':
      'Gehe bei x = {x0} senkrecht bis zur Geraden, dann waagrecht zur y-Achse.',
    'fn.graph.read.hint.walk-y':
      'Gehe bei y = {y0} waagrecht bis zur Geraden, dann senkrecht zur x-Achse.',
    'fn.graph.read.hint.grid':
      'Lies die Zahlen an der Achse, nicht die Häuschen: Ein Häuschen ist {g} Einheiten.',
    'fn.graph.read.hint.left-right': 'Lies die Gerade von links nach rechts.',
    'fn.graph.read.hint.follow':
      'Folge der Geraden mit dem Finger nach rechts: Geht es nach oben, nach unten oder geradeaus?',
    'fn.graph.read.hint.number-before-x': 'Schau auf die Zahl vor x.',
    'fn.graph.read.hint.two-values': 'Setze {a} und {b} ein und vergleiche die y-Werte.',
    'fn.graph.read.hint.points': 'Suche die Punkte der Tabelle im Koordinatensystem.',
    'fn.graph.read.hint.first-point': 'Auf welchen Geraden liegt der Punkt {p}?',
    'fn.graph.read.feedback.axes-swapped-y':
      'Du hast {x0} auf der y-Achse gesucht. Der x-Wert steht auf der x-Achse: Beginne dort.',
    'fn.graph.read.feedback.axes-swapped-x':
      'Du hast {y0} auf der x-Achse gesucht. Der y-Wert steht auf der y-Achse: Beginne dort.',
    'fn.graph.read.feedback.grid-count':
      'Du hast Häuschen gezählt. Hier ist ein Häuschen {g} Einheiten: Lies die Zahlen an der Achse.',
    'fn.graph.read.lesson.walk':
      'So liest du einen Graphen: Gehe auf der x-Achse zum x-Wert, zum Beispiel 4. Dann senkrecht bis zur Geraden und waagrecht zur y-Achse. Dort steht y = 6.',
    'fn.graph.read.lesson.labels':
      'Lies immer die Zahlen an den Achsen. Ein Häuschen ist nicht immer 1, manchmal 2 oder 5.',
    'fn.graph.read.lesson.practice': 'Jetzt du: Lies am Graphen ab.',
    'fn.slope.prompt.m-graph': 'Bestimme die Steigung m der Geraden. Das Steigungsdreieck hilft.',
    'fn.slope.prompt.q-graph':
      'Bestimme den y-Achsenabschnitt q: Wo schneidet die Gerade die y-Achse?',
    'fn.slope.prompt.m-table':
      'Die Wertetabelle gehört zu einer linearen Funktion. Bestimme die Steigung m.',
    'fn.slope.prompt.m-points': 'Eine Gerade geht durch {p} und {q}. Bestimme ihre Steigung m.',
    'fn.slope.prompt.read-m': 'Wie gross ist die Steigung m der Geraden {eq}?',
    'fn.slope.prompt.read-q': 'Wie gross ist der y-Achsenabschnitt q der Geraden {eq}?',
    'fn.slope.step.walk.up':
      'Vom Punkt A gehst du {run} nach rechts und {rise} nach oben bis zum Punkt B.',
    'fn.slope.step.walk.down':
      'Vom Punkt A gehst du {run} nach rechts und {rise} nach unten bis zum Punkt B.',
    'fn.slope.step.rise-run':
      'Die Steigung ist «nach oben» geteilt durch «nach rechts»; nach unten zählt negativ.',
    'fn.slope.step.q-graph':
      'Die Gerade schneidet die y-Achse im Punkt Q bei y = {q}. Also ist q = {q}.',
    'fn.slope.step.table.up': 'Von Spalte zu Spalte wächst x um {run} und y um {rise}.',
    'fn.slope.step.table.down': 'Von Spalte zu Spalte wächst x um {run}, und y nimmt um {rise} ab.',
    'fn.slope.step.points-run': 'Nach rechts (Unterschied der x-Werte): {eq}',
    'fn.slope.step.points-rise': 'Nach oben (Unterschied der y-Werte): {eq}',
    'fn.slope.step.divide': 'Teile beide Seiten durch {k}: {eq}',
    'fn.slope.step.reorder': 'Schreibe zuerst das Glied mit x: {eq}',
    'fn.slope.step.read-m': 'Die Zahl vor x ist die Steigung: {m}',
    'fn.slope.step.read-q': 'Die Zahl ohne x ist der y-Achsenabschnitt: {q}',
    'fn.slope.hint.triangle':
      'Wie viele Häuschen geht das Dreieck nach rechts, wie viele nach oben oder unten?',
    'fn.slope.hint.rise-run': 'm = nach oben : nach rechts. Nach unten zählt negativ.',
    'fn.slope.hint.q': 'q ist der y-Wert bei x = 0.',
    'fn.slope.hint.q-axis': 'Suche den Punkt, wo die Gerade die y-Achse kreuzt, nicht die x-Achse.',
    'fn.slope.hint.table': 'Um wie viel wachsen x und y von Spalte zu Spalte?',
    'fn.slope.hint.points': 'Rechne die Unterschiede aus: zuerst bei x, dann bei y.',
    'fn.slope.hint.normal-form': 'Bringe die Gleichung in die Form {eq}.',
    'fn.slope.hint.divide': 'Teile beide Seiten durch {k}.',
    'fn.slope.hint.reorder': 'Die Reihenfolge spielt keine Rolle: Die Zahl vor x ist die Steigung.',
    'fn.slope.feedback.run-over-rise':
      'Du hast umgekehrt geteilt. Die Steigung ist «nach oben» : «nach rechts», also {rise} : {run}.',
    'fn.slope.feedback.sign-lost': 'Die Steigung ist negativ: Die Gerade fällt.',
    'fn.slope.feedback.rise-only': 'Nach rechts geht es {run}, nicht 1. Teile noch durch {run}.',
    'fn.slope.feedback.x-intercept':
      'Das ist der Schnittpunkt mit der x-Achse. q ist der y-Wert bei x = 0, dort wo die Gerade die y-Achse schneidet.',
    'fn.slope.lesson.walk':
      'Stell dich auf die Gerade. Mach einen Schritt nach rechts. Wie viele Schritte musst du nach oben, um wieder auf der Geraden zu sein? Hier sind es 2: Die Steigung ist m = 2.',
    'fn.slope.lesson.falling':
      'Geht es nach unten, ist die Steigung negativ. Hier: 1 nach rechts, 1 nach unten, also m = −1.',
    'fn.slope.lesson.big-triangle':
      'Grosse und kleine Steigungsdreiecke geben dieselbe Steigung: 1 : 2 und 2 : 4 sind beide ein Halb.',
    'fn.slope.lesson.practice': 'Jetzt du: Bestimme die Steigung.',
    'fn.equation.prompt.graph': 'Bestimme die Gleichung der Geraden.',
    'fn.equation.prompt.table': 'Bestimme die Gleichung der linearen Funktion zur Wertetabelle.',
    'fn.equation.prompt.point':
      'Eine Gerade hat die Steigung {m} und geht durch {p}. Bestimme ihre Gleichung.',
    'fn.equation.prompt.two-points': 'Eine Gerade geht durch {p} und {q}. Bestimme ihre Gleichung.',
    'fn.equation.prompt.story.taxi':
      'Eine Taxifahrt kostet {base} Grundtaxe und {per} pro Kilometer. Schreibe den Preis y in Franken für x Kilometer als Gleichung.',
    'fn.equation.prompt.story.candle':
      'Eine Kerze ist {h} cm hoch. Sie brennt pro Stunde {burn} cm ab. Schreibe die Höhe y in cm nach x Stunden als Gleichung.',
    'fn.equation.prompt.story.savings':
      'Du hast {start} gespart. Jede Woche legst du {per} dazu. Schreibe deinen Betrag y in Franken nach x Wochen als Gleichung.',
    'fn.equation.step.graph-q': 'Die Gerade schneidet die y-Achse bei {q}: q = {q}.',
    'fn.equation.step.graph-m.up':
      'Vom Punkt Q einen Schritt nach rechts, dann {rise} nach oben bis zur Geraden: m = {m}.',
    'fn.equation.step.graph-m.down':
      'Vom Punkt Q einen Schritt nach rechts, dann {rise} nach unten bis zur Geraden: m = {m}.',
    'fn.equation.step.table-q': 'In der Spalte x = 0 steht y = {q}: q = {q}.',
    'fn.equation.step.slope':
      'x wächst um {dx}, y ändert sich um {dy}. Die Steigung ist die Änderung von y geteilt durch die Änderung von x:',
    'fn.equation.step.insert': 'Setze den Punkt {p} in y = mx + q ein: {eq}',
    'fn.equation.step.solve-q': 'Löse {eq} nach q auf: {q}',
    'fn.equation.step.result': 'Die Gleichung heisst {eq}.',
    'fn.equation.step.story-q.taxi': 'Bei 0 km kostet die Fahrt schon die Grundtaxe: q = {q}.',
    'fn.equation.step.story-m.taxi': 'Pro Kilometer kommen {m} Franken dazu: m = {m}.',
    'fn.equation.step.story-q.candle': 'Zu Beginn (x = 0) ist die Kerze {q} cm hoch: q = {q}.',
    'fn.equation.step.story-m.candle':
      'Pro Stunde wird sie {abs} cm kürzer, also ist die Steigung negativ: m = {m}.',
    'fn.equation.step.story-q.savings': 'Zu Beginn hast du schon {q} Franken: q = {q}.',
    'fn.equation.step.story-m.savings': 'Pro Woche kommen {m} Franken dazu: m = {m}.',
    'fn.equation.hint.graph-q': 'Lies zuerst q ab: Wo schneidet die Gerade die y-Achse?',
    'fn.equation.hint.graph-m': 'Dann m: ein Schritt nach rechts, wie viele nach oben oder unten?',
    'fn.equation.hint.table-q': 'Suche die Spalte mit x = 0. Dort steht q.',
    'fn.equation.hint.table-m': 'Um wie viel ändert sich y, wenn x um 1 wächst? Das ist m.',
    'fn.equation.hint.point': 'Die Steigung kennst du. Setze den Punkt ein, um q zu finden.',
    'fn.equation.hint.insert': 'Löse {eq}.',
    'fn.equation.hint.two-points': 'Berechne zuerst die Steigung aus den beiden Punkten.',
    'fn.equation.hint.then-q': 'Setze dann einen Punkt in y = mx + q ein und finde q.',
    'fn.equation.hint.story-q.taxi': 'Was kostet die Fahrt bei 0 km? Das ist q.',
    'fn.equation.hint.story-q.candle': 'Wie hoch ist die Kerze zu Beginn? Das ist q.',
    'fn.equation.hint.story-q.savings': 'Wie viel hast du zu Beginn? Das ist q.',
    'fn.equation.hint.story-m.taxi': 'Um wie viel steigt der Preis pro Kilometer? Das ist m.',
    'fn.equation.hint.story-m.candle':
      'Um wie viel ändert sich die Höhe pro Stunde? Kürzer werden heisst: m ist negativ.',
    'fn.equation.hint.story-m.savings': 'Um wie viel wächst dein Betrag pro Woche? Das ist m.',
    'fn.equation.feedback.m-q-swapped':
      'Die Zahl vor x ist die Steigung m, die Zahl allein ist q. Prüfe: Die Gerade geht durch {p}.',
    'fn.equation.feedback.q-sign':
      'Achte auf das Vorzeichen von q: Die Gerade schneidet die y-Achse bei {q}.',
    'fn.equation.feedback.point-as-q':
      '{y1} ist der y-Wert bei x = {x1}, nicht bei x = 0. Deine Gleichung gibt bei x = {x1} den Wert {wrong}.',
    'fn.equation.lesson.table':
      'Schau auf die y-Zeile: Sie wächst um 3, wenn x um 1 wächst. Diese 3 ist die Steigung. Bei x = 0 ist y = 2: Dort beginnt die Gerade auf der y-Achse. Also {eq}.',
    'fn.equation.lesson.check':
      'Mach immer die Probe mit einem weiteren Punkt: {calc} passt zur Tabelle.',
    'fn.equation.lesson.story':
      'Ein Taxi kostet Fr. 6.– fürs Einsteigen und Fr. 3.50 pro Kilometer. Das ist {eq}: q ist der Startpreis, m der Preis pro Kilometer.',
    'fn.equation.lesson.graph':
      'Im Graphen ist q der Punkt auf der y-Achse, und m sagt, wie viel es pro Schritt nach rechts hinaufgeht. Hier: {eq}.',
    'fn.equation.lesson.practice': 'Jetzt du: Bestimme die Gleichung.',
    'fn.linear.summary.h-function': 'Funktionen',
    'fn.linear.summary.function':
      'Eine Funktion ordnet jedem x genau ein y zu. Man kann sie als Regel, als Wertetabelle, als Graph oder als Gleichung angeben.',
    'fn.linear.summary.linear':
      'Eine Funktion ist linear, wenn ihr Graph eine Gerade ist. Ihre Gleichung hat die Form:',
    'fn.linear.summary.h-table': 'Wertetabelle',
    'fn.linear.summary.table':
      'Setze die x-Werte in die Regel ein, negative Zahlen in Klammern. Wächst x um 1, ändert sich y immer um gleich viel: um m.',
    'fn.linear.summary.h-graph': 'Graph, Steigung und y-Achsenabschnitt',
    'fn.linear.summary.graph':
      'Zum Ablesen gehst du auf der x-Achse zum x-Wert, senkrecht zur Geraden und waagrecht zur y-Achse. Lies die Zahlen an den Achsen, nicht die Häuschen.',
    'fn.linear.summary.picture':
      'Die Gerade {eq}: Sie schneidet die y-Achse bei q = 1. Ein Schritt nach rechts, 2 nach oben: m = 2.',
    'fn.linear.summary.slope':
      'Steigung m = nach oben : nach rechts im Steigungsdreieck. m > 0: steigend, m < 0: fallend, m = 0: konstant.',
    'fn.linear.summary.h-equation': 'Geradengleichung',
    'fn.linear.summary.equation':
      'Durch zwei Punkte: zuerst m aus den Unterschieden, dann einen Punkt einsetzen und q ausrechnen. Probe mit dem anderen Punkt.',
    'fn.linear.summary.word.function': 'Funktion',
    'fn.linear.summary.word.function.meaning': 'Regel, die jedem x genau ein y zuordnet',
    'fn.linear.summary.word.table': 'Wertetabelle',
    'fn.linear.summary.word.table.meaning': 'Tabelle mit x-Werten und den passenden y-Werten',
    'fn.linear.summary.word.graph': 'Graph',
    'fn.linear.summary.word.graph.meaning': 'alle Punkte (x|y) einer Funktion im Koordinatensystem',
    'fn.linear.summary.word.slope': 'Steigung m',
    'fn.linear.summary.word.slope.meaning': 'so viel ändert sich y, wenn x um 1 wächst',
    'fn.linear.summary.word.intercept': 'y-Achsenabschnitt q',
    'fn.linear.summary.word.intercept.meaning':
      'der y-Wert bei x = 0, wo die Gerade die y-Achse schneidet',
    'fn.linear.summary.word.triangle': 'Steigungsdreieck',
    'fn.linear.summary.word.triangle.meaning':
      'Dreieck an der Geraden: nach rechts, dann nach oben oder unten',
    'fn.linear.summary.word.equation': 'Geradengleichung',
    'fn.linear.summary.word.equation.meaning': 'y = mx + q mit den Zahlen der Geraden',
    'fn.use.phone-plans.who': 'Eine Jugendliche vergleicht Handy-Abos',
    'fn.use.phone-plans.said':
      'Abo A kostet Fr. 10.– im Monat und Fr. 5.– pro GB: {a}. Abo B kostet Fr. 25.– und Fr. 2.– pro GB: {b}. Bei 5 GB kosten beide gleich viel; wer mehr braucht, fährt mit B günstiger. Die Preise sind ein Beispiel.',
    'fn.use.phone-plans.gb': 'Daten pro Monat in GB',
    'fn.use.phone-plans.a': 'Abo A',
    'fn.use.phone-plans.b': 'Abo B',
    'fn.use.taxi.who': 'Nach einem Konzert mit dem Taxi nach Hause',
    'fn.use.taxi.said':
      'Ein Beispieltarif: Fr. 6.– Grundtaxe und Fr. 3.50 pro Kilometer, also {eq}. 8 km kosten dann Fr. 34.–. Die echten Tarife sind von Stadt zu Stadt verschieden.',
    'fn.use.taxi.km': 'Strecke in km',
    'fn.use.taxi.price': 'Preis',
    'fn.use.electrician.who': 'Eine Elektroinstallateurin EFZ',
    'fn.use.electrician.said':
      'Für eine Offerte rechnet sie eine feste Anfahrt und einen Stundenansatz, zum Beispiel Fr. 60.– und Fr. 95.– pro Stunde: {eq}. q ist die Anfahrt, m der Stundenansatz.',
    'fn.use.electrician.hours': 'Arbeitszeit in Stunden',
    'fn.use.electrician.offer': 'Offerte',
    'fn.use.basin.who': 'Ein Fachmann Betriebsunterhalt EFZ',
    'fn.use.basin.said':
      'Er lässt ein Becken leer laufen. Das Wasser steht 2 m hoch und sinkt pro Stunde um 0.25 m: {eq}. Nach 8 Stunden ist das Becken leer.',
    'fn.use.basin.hours': 'Zeit in Stunden',
    'fn.use.basin.level': 'Wasserstand',
    'fn.use.road-gradient.who': 'Eine Bauingenieurin',
    'fn.use.road-gradient.said':
      'Eine Strasse steigt auf 100 m um 8 m. Die Steigung ist {m} = {value}; auf dem Verkehrsschild steht 8 %. Die Steigung in Prozent ist m mal 100.',
  },
  'fr-CH': {
    'fn.pt': '{label}({x} ; {y})',
    'fn.money': 'Fr. {amount}',
    'fn.money-whole': 'Fr. {francs}.–',
    'fn.unit.francs': 'Fr.',
    'fn.table.prompt': 'Complète le tableau de valeurs de {eq}.',
    'fn.table.prompt.words':
      'La règle est : x fois {m}, puis plus {q}. Complète le tableau de valeurs.',
    'fn.table.prompt.find-x': 'Le tableau correspond à {eq}. Quelle valeur de x manque ?',
    'fn.table.prompt.continue':
      'Le tableau correspond à une fonction affine. Quelle valeur de y va avec la dernière valeur de x ?',
    'fn.table.step.insert': 'Remplace x par {x0} dans la règle : {eq}',
    'fn.table.step.result': 'Sous x = {x0}, on écrit donc y = {y0}.',
    'fn.table.step.equation': 'On cherche le x tel que {eq}.',
    'fn.table.step.minus-q': 'Enlève des deux côtés le nombre sans x : {eq}',
    'fn.table.step.divide': 'Divise les deux côtés par {m} : {eq}',
    'fn.table.step.check': 'Vérification : {eq}',
    'fn.table.step.per-column':
      'D’une colonne à l’autre, x augmente de 1 et y {dir, select, down {diminue de {step}} other {augmente de {step}}}.',
    'fn.table.step.gap': 'De x = {from} à x = {to}, il y a {gap} pas. y change donc de {eq}.',
    'fn.table.step.add': 'Donc : {eq}',
    'fn.table.hint.find-x': 'Quel x donne y = {y0} ? Pose une équation.',
    'fn.table.hint.equation': 'Résous {eq}.',
    'fn.table.hint.step': 'De combien y change-t-il quand x augmente de 1 ?',
    'fn.table.hint.gap': 'De x = {from} à x = {to}, x augmente de {gap}, pas de 1.',
    'fn.table.hint.insert': 'Remplace x par {x0} dans la règle.',
    'fn.table.hint.calc': 'Calcule {expr}. D’abord la multiplication.',
    'fn.table.feedback.negative-x-sign':
      'Attention au signe : {product}. Avec des parenthèses, le moins ne se perd pas.',
    'fn.table.feedback.added-first':
      'D’abord la multiplication : {product}, ensuite seulement on ajoute {q}.',
    'fn.table.feedback.step-per-cell':
      'De x = {from} à x = {to}, il y a {gap} pas, pas un seul. y change donc de {total}.',
    'fn.table.lesson.machine':
      'Une fonction est comme une machine : tu y mets x, elle donne y. Pour {eq}, elle calcule « fois 2, puis plus 1 ». Pour x = 3 : {calc}.',
    'fn.table.lesson.negative': 'Avec des valeurs de x négatives, les parenthèses aident : {calc}.',
    'fn.table.lesson.practice': 'À toi : complète le tableau.',
    'fn.graph.read.prompt.y-at':
      'Lis sur le graphique : quelle valeur de y a la droite en x = {x0} ?',
    'fn.graph.read.prompt.x-at':
      'Lis sur le graphique : pour quelle valeur de x la droite a-t-elle la valeur y = {y0} ?',
    'fn.graph.read.prompt.trend-graph':
      'La fonction est-elle croissante, décroissante ou constante ?',
    'fn.graph.read.prompt.trend-eq':
      'La fonction {eq} est-elle croissante, décroissante ou constante ?',
    'fn.graph.read.prompt.match': 'Quelle droite correspond au tableau de valeurs ?',
    'fn.graph.read.option.up': 'croissante',
    'fn.graph.read.option.down': 'décroissante',
    'fn.graph.read.option.flat': 'constante',
    'fn.graph.read.option.line': 'droite {label}',
    'fn.graph.read.step.grid':
      'Attention : ici, un carré vaut {g} unités, et seule une ligne sur deux est numérotée (0, {twice}, …).',
    'fn.graph.read.step.start-x': 'Commence sur l’axe des x à {x0}.',
    'fn.graph.read.step.start-y': 'Commence sur l’axe des y à {y0}.',
    'fn.graph.read.step.read-y':
      'Va verticalement jusqu’à la droite (point {p}), puis horizontalement jusqu’à l’axe des y : y = {y0}.',
    'fn.graph.read.step.read-x':
      'Va horizontalement jusqu’à la droite (point {p}), puis verticalement jusqu’à l’axe des x : x = {x0}.',
    'fn.graph.read.step.trend-graph.up':
      'De gauche à droite, la droite monte : la fonction est croissante.',
    'fn.graph.read.step.trend-graph.down':
      'De gauche à droite, la droite descend : la fonction est décroissante.',
    'fn.graph.read.step.trend-graph.flat': 'La droite est horizontale : la fonction est constante.',
    'fn.graph.read.step.trend-m': 'Dans {eq}, la pente est m = {m}.',
    'fn.graph.read.step.trend-eq.up':
      'Pour {a}, y = {ya} ; pour {b}, y = {yb} : y augmente, la fonction est croissante.',
    'fn.graph.read.step.trend-eq.down':
      'Pour {a}, y = {ya} ; pour {b}, y = {yb} : y diminue, la fonction est décroissante.',
    'fn.graph.read.step.trend-eq.flat': 'Pour tout x, y = {ya} : la fonction est constante.',
    'fn.graph.read.step.points': 'Place les points du tableau : {a}, {b}, {c}.',
    'fn.graph.read.step.match': 'Les trois points sont sur la droite {label}.',
    'fn.graph.read.hint.start-x': 'Commence sur l’axe des x, pas sur l’axe des y.',
    'fn.graph.read.hint.start-y': 'Commence sur l’axe des y, pas sur l’axe des x.',
    'fn.graph.read.hint.walk-x':
      'En x = {x0}, va verticalement jusqu’à la droite, puis horizontalement jusqu’à l’axe des y.',
    'fn.graph.read.hint.walk-y':
      'En y = {y0}, va horizontalement jusqu’à la droite, puis verticalement jusqu’à l’axe des x.',
    'fn.graph.read.hint.grid':
      'Lis les nombres sur l’axe, pas les carrés : un carré vaut {g} unités.',
    'fn.graph.read.hint.left-right': 'Lis la droite de gauche à droite.',
    'fn.graph.read.hint.follow':
      'Suis la droite avec le doigt, de gauche à droite : monte-t-elle, descend-elle ou reste-t-elle à plat ?',
    'fn.graph.read.hint.number-before-x': 'Regarde le nombre devant x.',
    'fn.graph.read.hint.two-values': 'Calcule y pour {a} et pour {b}, puis compare.',
    'fn.graph.read.hint.points': 'Cherche les points du tableau dans le repère.',
    'fn.graph.read.hint.first-point': 'Sur quelles droites se trouve le point {p} ?',
    'fn.graph.read.feedback.axes-swapped-y':
      'Tu as cherché {x0} sur l’axe des y. La valeur de x se trouve sur l’axe des x : commence là.',
    'fn.graph.read.feedback.axes-swapped-x':
      'Tu as cherché {y0} sur l’axe des x. La valeur de y se trouve sur l’axe des y : commence là.',
    'fn.graph.read.feedback.grid-count':
      'Tu as compté les carrés. Ici, un carré vaut {g} unités : lis les nombres sur l’axe.',
    'fn.graph.read.lesson.walk':
      'Voici comment lire un graphique : sur l’axe des x, va jusqu’à la valeur de x, par exemple 4. Puis monte verticalement jusqu’à la droite et va horizontalement jusqu’à l’axe des y. Là, tu lis y = 6.',
    'fn.graph.read.lesson.labels':
      'Lis toujours les nombres sur les axes. Un carré ne vaut pas toujours 1, parfois 2 ou 5.',
    'fn.graph.read.lesson.practice': 'À toi : lis sur le graphique.',
    'fn.slope.prompt.m-graph': 'Détermine la pente m de la droite. Le triangle de pente t’aide.',
    'fn.slope.prompt.q-graph':
      'Détermine l’ordonnée à l’origine q : où la droite coupe-t-elle l’axe des y ?',
    'fn.slope.prompt.m-table':
      'Le tableau de valeurs correspond à une fonction affine. Détermine la pente m.',
    'fn.slope.prompt.m-points': 'Une droite passe par {p} et {q}. Détermine sa pente m.',
    'fn.slope.prompt.read-m': 'Quelle est la pente m de la droite {eq} ?',
    'fn.slope.prompt.read-q': 'Quelle est l’ordonnée à l’origine q de la droite {eq} ?',
    'fn.slope.step.walk.up':
      'Depuis le point A, tu vas de {run} vers la droite et de {rise} vers le haut jusqu’au point B.',
    'fn.slope.step.walk.down':
      'Depuis le point A, tu vas de {run} vers la droite et de {rise} vers le bas jusqu’au point B.',
    'fn.slope.step.rise-run':
      'La pente, c’est « vers le haut » divisé par « vers la droite » ; vers le bas compte en négatif.',
    'fn.slope.step.q-graph': 'La droite coupe l’axe des y au point Q, en y = {q}. Donc q = {q}.',
    'fn.slope.step.table.up': 'D’une colonne à l’autre, x augmente de {run} et y de {rise}.',
    'fn.slope.step.table.down':
      'D’une colonne à l’autre, x augmente de {run} et y diminue de {rise}.',
    'fn.slope.step.points-run': 'Vers la droite (différence des valeurs de x) : {eq}',
    'fn.slope.step.points-rise': 'Vers le haut (différence des valeurs de y) : {eq}',
    'fn.slope.step.divide': 'Divise les deux côtés par {k} : {eq}',
    'fn.slope.step.reorder': 'Écris d’abord le terme avec x : {eq}',
    'fn.slope.step.read-m': 'Le nombre devant x est la pente : {m}',
    'fn.slope.step.read-q': 'Le nombre sans x est l’ordonnée à l’origine : {q}',
    'fn.slope.hint.triangle':
      'De combien de carrés le triangle va-t-il vers la droite, et de combien vers le haut ou le bas ?',
    'fn.slope.hint.rise-run': 'm = vers le haut : vers la droite. Vers le bas compte en négatif.',
    'fn.slope.hint.q': 'q est la valeur de y en x = 0.',
    'fn.slope.hint.q-axis': 'Cherche le point où la droite coupe l’axe des y, pas l’axe des x.',
    'fn.slope.hint.table': 'De combien x et y augmentent-ils d’une colonne à l’autre ?',
    'fn.slope.hint.points': 'Calcule les différences : d’abord pour x, puis pour y.',
    'fn.slope.hint.normal-form': 'Mets l’équation sous la forme {eq}.',
    'fn.slope.hint.divide': 'Divise les deux côtés par {k}.',
    'fn.slope.hint.reorder': 'L’ordre ne compte pas : le nombre devant x est la pente.',
    'fn.slope.feedback.run-over-rise':
      'Tu as divisé à l’envers. La pente, c’est « vers le haut » : « vers la droite », donc {rise} : {run}.',
    'fn.slope.feedback.sign-lost': 'La pente est négative : la droite descend.',
    'fn.slope.feedback.rise-only':
      'Vers la droite, on avance de {run}, pas de 1. Divise encore par {run}.',
    'fn.slope.feedback.x-intercept':
      'C’est le point d’intersection avec l’axe des x. q est la valeur de y en x = 0, là où la droite coupe l’axe des y.',
    'fn.slope.lesson.walk':
      'Place-toi sur la droite. Fais un pas vers la droite. Combien de pas dois-tu faire vers le haut pour être de nouveau sur la droite ? Ici, c’est 2 : la pente est m = 2.',
    'fn.slope.lesson.falling':
      'Si on descend, la pente est négative. Ici : 1 vers la droite, 1 vers le bas, donc m = −1.',
    'fn.slope.lesson.big-triangle':
      'Grands et petits triangles de pente donnent la même pente : 1 : 2 et 2 : 4 valent tous les deux un demi.',
    'fn.slope.lesson.practice': 'À toi : détermine la pente.',
    'fn.equation.prompt.graph': 'Détermine l’équation de la droite.',
    'fn.equation.prompt.table': 'Détermine l’équation de la fonction affine du tableau de valeurs.',
    'fn.equation.prompt.point':
      'Une droite a la pente {m} et passe par {p}. Détermine son équation.',
    'fn.equation.prompt.two-points': 'Une droite passe par {p} et {q}. Détermine son équation.',
    'fn.equation.prompt.story.taxi':
      'Une course en taxi coûte {base} de prise en charge et {per} par kilomètre. Écris le prix y en francs pour x kilomètres sous forme d’équation.',
    'fn.equation.prompt.story.candle':
      'Une bougie mesure {h} cm. Elle brûle de {burn} cm par heure. Écris sa hauteur y en cm après x heures sous forme d’équation.',
    'fn.equation.prompt.story.savings':
      'Tu as économisé {start}. Chaque semaine, tu ajoutes {per}. Écris ton montant y en francs après x semaines sous forme d’équation.',
    'fn.equation.step.graph-q': 'La droite coupe l’axe des y en {q} : q = {q}.',
    'fn.equation.step.graph-m.up':
      'Depuis le point Q, un pas vers la droite, puis {rise} vers le haut jusqu’à la droite : m = {m}.',
    'fn.equation.step.graph-m.down':
      'Depuis le point Q, un pas vers la droite, puis {rise} vers le bas jusqu’à la droite : m = {m}.',
    'fn.equation.step.table-q': 'Dans la colonne x = 0, on lit y = {q} : q = {q}.',
    'fn.equation.step.slope':
      'x augmente de {dx}, y change de {dy}. La pente est la variation de y divisée par la variation de x :',
    'fn.equation.step.insert': 'Insère le point {p} dans y = mx + q : {eq}',
    'fn.equation.step.solve-q': 'Résous {eq} pour trouver q : {q}',
    'fn.equation.step.result': 'L’équation est {eq}.',
    'fn.equation.step.story-q.taxi': 'À 0 km, la course coûte déjà la prise en charge : q = {q}.',
    'fn.equation.step.story-m.taxi': 'Chaque kilomètre ajoute {m} francs : m = {m}.',
    'fn.equation.step.story-q.candle': 'Au début (x = 0), la bougie mesure {q} cm : q = {q}.',
    'fn.equation.step.story-m.candle':
      'Chaque heure, elle raccourcit de {abs} cm, donc la pente est négative : m = {m}.',
    'fn.equation.step.story-q.savings': 'Au début, tu as déjà {q} francs : q = {q}.',
    'fn.equation.step.story-m.savings': 'Chaque semaine ajoute {m} francs : m = {m}.',
    'fn.equation.hint.graph-q': 'Lis d’abord q : où la droite coupe-t-elle l’axe des y ?',
    'fn.equation.hint.graph-m': 'Puis m : un pas vers la droite, combien vers le haut ou le bas ?',
    'fn.equation.hint.table-q': 'Cherche la colonne où x = 0. C’est là que se trouve q.',
    'fn.equation.hint.table-m': 'De combien y change-t-il quand x augmente de 1 ? C’est m.',
    'fn.equation.hint.point': 'Tu connais la pente. Insère le point pour trouver q.',
    'fn.equation.hint.insert': 'Résous {eq}.',
    'fn.equation.hint.two-points': 'Calcule d’abord la pente à partir des deux points.',
    'fn.equation.hint.then-q': 'Insère ensuite un point dans y = mx + q et trouve q.',
    'fn.equation.hint.story-q.taxi': 'Combien coûte la course à 0 km ? C’est q.',
    'fn.equation.hint.story-q.candle': 'Quelle est la hauteur de la bougie au début ? C’est q.',
    'fn.equation.hint.story-q.savings': 'Combien as-tu au début ? C’est q.',
    'fn.equation.hint.story-m.taxi': 'De combien le prix augmente-t-il par kilomètre ? C’est m.',
    'fn.equation.hint.story-m.candle':
      'De combien la hauteur change-t-elle par heure ? Raccourcir veut dire : m est négatif.',
    'fn.equation.hint.story-m.savings':
      'De combien ton montant augmente-t-il par semaine ? C’est m.',
    'fn.equation.feedback.m-q-swapped':
      'Le nombre devant x est la pente m, le nombre seul est q. Vérifie : la droite passe par {p}.',
    'fn.equation.feedback.q-sign': 'Attention au signe de q : la droite coupe l’axe des y en {q}.',
    'fn.equation.feedback.point-as-q':
      '{y1} est la valeur de y en x = {x1}, pas en x = 0. Ton équation donne {wrong} en x = {x1}.',
    'fn.equation.lesson.table':
      'Regarde la ligne des y : elle augmente de 3 quand x augmente de 1. Ce 3 est la pente. En x = 0, y = 2 : c’est là que la droite commence sur l’axe des y. Donc {eq}.',
    'fn.equation.lesson.check':
      'Vérifie toujours avec un autre point : {calc} correspond au tableau.',
    'fn.equation.lesson.story':
      'Un taxi coûte Fr. 6.– de prise en charge et Fr. 3.50 par kilomètre. Cela donne {eq} : q est le prix de départ, m le prix par kilomètre.',
    'fn.equation.lesson.graph':
      'Sur le graphique, q est le point sur l’axe des y, et m dit de combien on monte à chaque pas vers la droite. Ici : {eq}.',
    'fn.equation.lesson.practice': 'À toi : détermine l’équation.',
    'fn.linear.summary.h-function': 'Fonctions',
    'fn.linear.summary.function':
      'Une fonction associe à chaque x exactement un y. On peut la donner par une règle, un tableau de valeurs, une représentation graphique ou une équation.',
    'fn.linear.summary.linear':
      'Une fonction est affine si sa représentation graphique est une droite. Son équation a la forme :',
    'fn.linear.summary.h-table': 'Tableau de valeurs',
    'fn.linear.summary.table':
      'Remplace x par ses valeurs dans la règle, les nombres négatifs entre parenthèses. Quand x augmente de 1, y change toujours de la même quantité : de m.',
    'fn.linear.summary.h-graph': 'Représentation graphique, pente et ordonnée à l’origine',
    'fn.linear.summary.graph':
      'Pour lire une valeur, va sur l’axe des x jusqu’à la valeur de x, verticalement jusqu’à la droite, puis horizontalement jusqu’à l’axe des y. Lis les nombres sur les axes, pas les carrés.',
    'fn.linear.summary.picture':
      'La droite {eq} : elle coupe l’axe des y en q = 1. Un pas vers la droite, 2 vers le haut : m = 2.',
    'fn.linear.summary.slope':
      'Pente m = vers le haut : vers la droite dans le triangle de pente. m > 0 : croissante, m < 0 : décroissante, m = 0 : constante.',
    'fn.linear.summary.h-equation': 'Équation de droite',
    'fn.linear.summary.equation':
      'Par deux points : d’abord m à partir des différences, puis insérer un point et calculer q. Vérifier avec l’autre point.',
    'fn.linear.summary.word.function': 'fonction',
    'fn.linear.summary.word.function.meaning': 'règle qui associe à chaque x exactement un y',
    'fn.linear.summary.word.table': 'tableau de valeurs',
    'fn.linear.summary.word.table.meaning':
      'tableau avec des valeurs de x et les valeurs de y correspondantes',
    'fn.linear.summary.word.graph': 'représentation graphique',
    'fn.linear.summary.word.graph.meaning': 'tous les points (x ; y) d’une fonction dans le repère',
    'fn.linear.summary.word.slope': 'pente m',
    'fn.linear.summary.word.slope.meaning': 'de combien y change quand x augmente de 1',
    'fn.linear.summary.word.intercept': 'ordonnée à l’origine q',
    'fn.linear.summary.word.intercept.meaning':
      'la valeur de y en x = 0, là où la droite coupe l’axe des y',
    'fn.linear.summary.word.triangle': 'triangle de pente',
    'fn.linear.summary.word.triangle.meaning':
      'triangle le long de la droite : vers la droite, puis vers le haut ou le bas',
    'fn.linear.summary.word.equation': 'équation de droite',
    'fn.linear.summary.word.equation.meaning': 'y = mx + q avec les nombres de la droite',
    'fn.use.phone-plans.who': 'Une adolescente compare des abonnements de téléphone',
    'fn.use.phone-plans.said':
      'L’abonnement A coûte Fr. 10.– par mois et Fr. 5.– par Go : {a}. L’abonnement B coûte Fr. 25.– et Fr. 2.– par Go : {b}. À 5 Go, les deux coûtent autant ; si on utilise plus, B est meilleur marché. Les prix sont un exemple.',
    'fn.use.phone-plans.gb': 'Données par mois en Go',
    'fn.use.phone-plans.a': 'Abonnement A',
    'fn.use.phone-plans.b': 'Abonnement B',
    'fn.use.taxi.who': 'Rentrer en taxi après un concert',
    'fn.use.taxi.said':
      'Un tarif d’exemple : Fr. 6.– de prise en charge et Fr. 3.50 par kilomètre, donc {eq}. 8 km coûtent alors Fr. 34.–. Les vrais tarifs varient d’une ville à l’autre.',
    'fn.use.taxi.km': 'Distance en km',
    'fn.use.taxi.price': 'Prix',
    'fn.use.electrician.who': 'Une installatrice-électricienne CFC',
    'fn.use.electrician.said':
      'Pour une offre, elle compte un déplacement fixe et un tarif horaire, par exemple Fr. 60.– et Fr. 95.– par heure : {eq}. q est le déplacement, m le tarif horaire.',
    'fn.use.electrician.hours': 'Temps de travail en heures',
    'fn.use.electrician.offer': 'Offre',
    'fn.use.basin.who': 'Un agent d’exploitation CFC',
    'fn.use.basin.said':
      'Il vide un bassin. L’eau a 2 m de profondeur et baisse de 0,25 m par heure : {eq}. Après 8 heures, le bassin est vide.',
    'fn.use.basin.hours': 'Temps en heures',
    'fn.use.basin.level': 'Niveau de l’eau',
    'fn.use.road-gradient.who': 'Une ingénieure civile',
    'fn.use.road-gradient.said':
      'Une route monte de 8 m sur 100 m. La pente est {m} = {value} ; le panneau indique 8 %. La pente en pour cent, c’est m fois 100.',
  },
  'it-CH': {
    'fn.pt': '{label}({x}; {y})',
    'fn.money': 'Fr. {amount}',
    'fn.money-whole': 'Fr. {francs}.–',
    'fn.unit.francs': 'Fr.',
    'fn.table.prompt': 'Completa la tabella di valori di {eq}.',
    'fn.table.prompt.words': 'La regola è: x per {m}, poi più {q}. Completa la tabella di valori.',
    'fn.table.prompt.find-x': 'La tabella appartiene a {eq}. Quale valore di x manca?',
    'fn.table.prompt.continue':
      'La tabella appartiene a una funzione lineare. Quale valore di y va con l’ultimo valore di x?',
    'fn.table.step.insert': 'Sostituisci x = {x0} nella regola: {eq}',
    'fn.table.step.result': 'Sotto x = {x0} c’è quindi y = {y0}.',
    'fn.table.step.equation': 'Si cerca la x con {eq}.',
    'fn.table.step.minus-q': 'Togli da entrambi i lati il numero senza x: {eq}',
    'fn.table.step.divide': 'Dividi entrambi i lati per {m}: {eq}',
    'fn.table.step.check': 'Verifica: {eq}',
    'fn.table.step.per-column':
      'Da una colonna all’altra x aumenta di 1, e y {dir, select, down {diminuisce di {step}} other {aumenta di {step}}}.',
    'fn.table.step.gap': 'Da x = {from} a x = {to} ci sono {gap} passi. Quindi y cambia di {eq}.',
    'fn.table.step.add': 'Quindi: {eq}',
    'fn.table.hint.find-x': 'Quale x dà y = {y0}? Scrivi un’equazione.',
    'fn.table.hint.equation': 'Risolvi {eq}.',
    'fn.table.hint.step': 'Di quanto cambia y quando x aumenta di 1?',
    'fn.table.hint.gap': 'Da x = {from} a x = {to}, x aumenta di {gap}, non di 1.',
    'fn.table.hint.insert': 'Sostituisci x = {x0} nella regola.',
    'fn.table.hint.calc': 'Calcola {expr}. Prima la moltiplicazione.',
    'fn.table.feedback.negative-x-sign':
      'Attenzione al segno: {product}. Con le parentesi il meno non si perde.',
    'fn.table.feedback.added-first':
      'Prima la moltiplicazione: {product}, solo dopo si aggiunge {q}.',
    'fn.table.feedback.step-per-cell':
      'Da x = {from} a x = {to} ci sono {gap} passi, non uno. Quindi y cambia di {total}.',
    'fn.table.lesson.machine':
      'Una funzione è come una macchina: tu metti dentro x, lei dà y. Con {eq} calcola «per 2, poi più 1». Per x = 3: {calc}.',
    'fn.table.lesson.negative': 'Con valori di x negativi le parentesi aiutano: {calc}.',
    'fn.table.lesson.practice': 'Ora tocca a te: completa la tabella.',
    'fn.graph.read.prompt.y-at': 'Leggi sul grafico: quale valore di y ha la retta in x = {x0}?',
    'fn.graph.read.prompt.x-at':
      'Leggi sul grafico: per quale valore di x la retta ha il valore y = {y0}?',
    'fn.graph.read.prompt.trend-graph': 'La funzione è crescente, decrescente o costante?',
    'fn.graph.read.prompt.trend-eq': 'La funzione {eq} è crescente, decrescente o costante?',
    'fn.graph.read.prompt.match': 'Quale retta corrisponde alla tabella di valori?',
    'fn.graph.read.option.up': 'crescente',
    'fn.graph.read.option.down': 'decrescente',
    'fn.graph.read.option.flat': 'costante',
    'fn.graph.read.option.line': 'retta {label}',
    'fn.graph.read.step.grid':
      'Attenzione: qui un quadretto vale {g} unità, e solo una linea su due è numerata (0, {twice}, …).',
    'fn.graph.read.step.start-x': 'Parti dall’asse x in {x0}.',
    'fn.graph.read.step.start-y': 'Parti dall’asse y in {y0}.',
    'fn.graph.read.step.read-y':
      'Vai in verticale fino alla retta (punto {p}), poi in orizzontale fino all’asse y: y = {y0}.',
    'fn.graph.read.step.read-x':
      'Vai in orizzontale fino alla retta (punto {p}), poi in verticale fino all’asse x: x = {x0}.',
    'fn.graph.read.step.trend-graph.up':
      'Da sinistra a destra la retta sale: la funzione è crescente.',
    'fn.graph.read.step.trend-graph.down':
      'Da sinistra a destra la retta scende: la funzione è decrescente.',
    'fn.graph.read.step.trend-graph.flat': 'La retta è orizzontale: la funzione è costante.',
    'fn.graph.read.step.trend-m': 'In {eq} la pendenza è m = {m}.',
    'fn.graph.read.step.trend-eq.up':
      'Per {a}, y = {ya}; per {b}, y = {yb}: y diventa più grande, la funzione è crescente.',
    'fn.graph.read.step.trend-eq.down':
      'Per {a}, y = {ya}; per {b}, y = {yb}: y diventa più piccolo, la funzione è decrescente.',
    'fn.graph.read.step.trend-eq.flat': 'Per ogni x, y = {ya}: la funzione è costante.',
    'fn.graph.read.step.points': 'Disegna i punti della tabella: {a}, {b}, {c}.',
    'fn.graph.read.step.match': 'Tutti e tre i punti stanno sulla retta {label}.',
    'fn.graph.read.hint.start-x': 'Parti dall’asse x, non dall’asse y.',
    'fn.graph.read.hint.start-y': 'Parti dall’asse y, non dall’asse x.',
    'fn.graph.read.hint.walk-x':
      'In x = {x0} vai in verticale fino alla retta, poi in orizzontale fino all’asse y.',
    'fn.graph.read.hint.walk-y':
      'In y = {y0} vai in orizzontale fino alla retta, poi in verticale fino all’asse x.',
    'fn.graph.read.hint.grid':
      'Leggi i numeri sull’asse, non i quadretti: un quadretto vale {g} unità.',
    'fn.graph.read.hint.left-right': 'Leggi la retta da sinistra a destra.',
    'fn.graph.read.hint.follow':
      'Segui la retta verso destra con il dito: sale, scende o va dritta?',
    'fn.graph.read.hint.number-before-x': 'Guarda il numero davanti a x.',
    'fn.graph.read.hint.two-values': 'Calcola y per {a} e per {b} e confronta i valori.',
    'fn.graph.read.hint.points': 'Cerca i punti della tabella nel sistema di riferimento.',
    'fn.graph.read.hint.first-point': 'Su quali rette sta il punto {p}?',
    'fn.graph.read.feedback.axes-swapped-y':
      'Hai cercato {x0} sull’asse y. Il valore di x si trova sull’asse x: parti da lì.',
    'fn.graph.read.feedback.axes-swapped-x':
      'Hai cercato {y0} sull’asse x. Il valore di y si trova sull’asse y: parti da lì.',
    'fn.graph.read.feedback.grid-count':
      'Hai contato i quadretti. Qui un quadretto vale {g} unità: leggi i numeri sull’asse.',
    'fn.graph.read.lesson.walk':
      'Ecco come si legge un grafico: sull’asse x vai al valore di x, per esempio 4. Poi in verticale fino alla retta e in orizzontale fino all’asse y. Lì c’è y = 6.',
    'fn.graph.read.lesson.labels':
      'Leggi sempre i numeri sugli assi. Un quadretto non vale sempre 1, a volte 2 o 5.',
    'fn.graph.read.lesson.practice': 'Ora tocca a te: leggi sul grafico.',
    'fn.slope.prompt.m-graph':
      'Determina la pendenza m della retta. Il triangolo della pendenza ti aiuta.',
    'fn.slope.prompt.q-graph': 'Determina l’intercetta q: dove la retta taglia l’asse y?',
    'fn.slope.prompt.m-table':
      'La tabella di valori appartiene a una funzione lineare. Determina la pendenza m.',
    'fn.slope.prompt.m-points': 'Una retta passa per {p} e {q}. Determina la sua pendenza m.',
    'fn.slope.prompt.read-m': 'Quanto vale la pendenza m della retta {eq}?',
    'fn.slope.prompt.read-q': 'Quanto vale l’intercetta q della retta {eq}?',
    'fn.slope.step.walk.up':
      'Dal punto A vai di {run} verso destra e di {rise} verso l’alto fino al punto B.',
    'fn.slope.step.walk.down':
      'Dal punto A vai di {run} verso destra e di {rise} verso il basso fino al punto B.',
    'fn.slope.step.rise-run':
      'La pendenza è «verso l’alto» diviso «verso destra»; verso il basso conta come negativo.',
    'fn.slope.step.q-graph': 'La retta taglia l’asse y nel punto Q, in y = {q}. Quindi q = {q}.',
    'fn.slope.step.table.up': 'Da una colonna all’altra x aumenta di {run} e y di {rise}.',
    'fn.slope.step.table.down':
      'Da una colonna all’altra x aumenta di {run}, e y diminuisce di {rise}.',
    'fn.slope.step.points-run': 'Verso destra (differenza dei valori di x): {eq}',
    'fn.slope.step.points-rise': 'Verso l’alto (differenza dei valori di y): {eq}',
    'fn.slope.step.divide': 'Dividi entrambi i lati per {k}: {eq}',
    'fn.slope.step.reorder': 'Scrivi prima il termine con x: {eq}',
    'fn.slope.step.read-m': 'Il numero davanti a x è la pendenza: {m}',
    'fn.slope.step.read-q': 'Il numero senza x è l’intercetta: {q}',
    'fn.slope.hint.triangle':
      'Di quanti quadretti va il triangolo verso destra, e di quanti verso l’alto o il basso?',
    'fn.slope.hint.rise-run':
      'm = verso l’alto : verso destra. Verso il basso conta come negativo.',
    'fn.slope.hint.q': 'q è il valore di y in x = 0.',
    'fn.slope.hint.q-axis': 'Cerca il punto dove la retta taglia l’asse y, non l’asse x.',
    'fn.slope.hint.table': 'Di quanto aumentano x e y da una colonna all’altra?',
    'fn.slope.hint.points': 'Calcola le differenze: prima per x, poi per y.',
    'fn.slope.hint.normal-form': 'Porta l’equazione nella forma {eq}.',
    'fn.slope.hint.divide': 'Dividi entrambi i lati per {k}.',
    'fn.slope.hint.reorder': 'L’ordine non conta: il numero davanti a x è la pendenza.',
    'fn.slope.feedback.run-over-rise':
      'Hai diviso al contrario. La pendenza è «verso l’alto» : «verso destra», quindi {rise} : {run}.',
    'fn.slope.feedback.sign-lost': 'La pendenza è negativa: la retta scende.',
    'fn.slope.feedback.rise-only':
      'Verso destra si va di {run}, non di 1. Dividi ancora per {run}.',
    'fn.slope.feedback.x-intercept':
      'Questo è il punto d’intersezione con l’asse x. q è il valore di y in x = 0, dove la retta taglia l’asse y.',
    'fn.slope.lesson.walk':
      'Mettiti sulla retta. Fai un passo verso destra. Quanti passi devi fare verso l’alto per tornare sulla retta? Qui sono 2: la pendenza è m = 2.',
    'fn.slope.lesson.falling':
      'Se si scende, la pendenza è negativa. Qui: 1 verso destra, 1 verso il basso, quindi m = −1.',
    'fn.slope.lesson.big-triangle':
      'Triangoli della pendenza grandi e piccoli danno la stessa pendenza: 1 : 2 e 2 : 4 valgono entrambi un mezzo.',
    'fn.slope.lesson.practice': 'Ora tocca a te: determina la pendenza.',
    'fn.equation.prompt.graph': 'Determina l’equazione della retta.',
    'fn.equation.prompt.table':
      'Determina l’equazione della funzione lineare della tabella di valori.',
    'fn.equation.prompt.point':
      'Una retta ha pendenza {m} e passa per {p}. Determina la sua equazione.',
    'fn.equation.prompt.two-points': 'Una retta passa per {p} e {q}. Determina la sua equazione.',
    'fn.equation.prompt.story.taxi':
      'Una corsa in taxi costa {base} di tassa base e {per} al chilometro. Scrivi il prezzo y in franchi per x chilometri come equazione.',
    'fn.equation.prompt.story.candle':
      'Una candela è alta {h} cm. Ogni ora si consuma di {burn} cm. Scrivi l’altezza y in cm dopo x ore come equazione.',
    'fn.equation.prompt.story.savings':
      'Hai risparmiato {start}. Ogni settimana aggiungi {per}. Scrivi il tuo importo y in franchi dopo x settimane come equazione.',
    'fn.equation.step.graph-q': 'La retta taglia l’asse y in {q}: q = {q}.',
    'fn.equation.step.graph-m.up':
      'Dal punto Q un passo verso destra, poi {rise} verso l’alto fino alla retta: m = {m}.',
    'fn.equation.step.graph-m.down':
      'Dal punto Q un passo verso destra, poi {rise} verso il basso fino alla retta: m = {m}.',
    'fn.equation.step.table-q': 'Nella colonna x = 0 c’è y = {q}: q = {q}.',
    'fn.equation.step.slope':
      'x aumenta di {dx}, y cambia di {dy}. La pendenza è la variazione di y divisa per la variazione di x:',
    'fn.equation.step.insert': 'Sostituisci il punto {p} in y = mx + q: {eq}',
    'fn.equation.step.solve-q': 'Risolvi {eq} rispetto a q: {q}',
    'fn.equation.step.result': 'L’equazione è {eq}.',
    'fn.equation.step.story-q.taxi': 'A 0 km la corsa costa già la tassa base: q = {q}.',
    'fn.equation.step.story-m.taxi': 'Ogni chilometro si aggiungono {m} franchi: m = {m}.',
    'fn.equation.step.story-q.candle': 'All’inizio (x = 0) la candela è alta {q} cm: q = {q}.',
    'fn.equation.step.story-m.candle':
      'Ogni ora diventa più corta di {abs} cm, quindi la pendenza è negativa: m = {m}.',
    'fn.equation.step.story-q.savings': 'All’inizio hai già {q} franchi: q = {q}.',
    'fn.equation.step.story-m.savings': 'Ogni settimana si aggiungono {m} franchi: m = {m}.',
    'fn.equation.hint.graph-q': 'Leggi prima q: dove la retta taglia l’asse y?',
    'fn.equation.hint.graph-m': 'Poi m: un passo verso destra, quanti verso l’alto o il basso?',
    'fn.equation.hint.table-q': 'Cerca la colonna con x = 0. Lì c’è q.',
    'fn.equation.hint.table-m': 'Di quanto cambia y quando x aumenta di 1? Questo è m.',
    'fn.equation.hint.point': 'La pendenza la conosci. Sostituisci il punto per trovare q.',
    'fn.equation.hint.insert': 'Risolvi {eq}.',
    'fn.equation.hint.two-points': 'Calcola prima la pendenza dai due punti.',
    'fn.equation.hint.then-q': 'Poi sostituisci un punto in y = mx + q e trova q.',
    'fn.equation.hint.story-q.taxi': 'Quanto costa la corsa a 0 km? Questo è q.',
    'fn.equation.hint.story-q.candle': 'Quanto è alta la candela all’inizio? Questo è q.',
    'fn.equation.hint.story-q.savings': 'Quanto hai all’inizio? Questo è q.',
    'fn.equation.hint.story-m.taxi': 'Di quanto aumenta il prezzo al chilometro? Questo è m.',
    'fn.equation.hint.story-m.candle':
      'Di quanto cambia l’altezza ogni ora? Diventare più corta vuol dire: m è negativo.',
    'fn.equation.hint.story-m.savings':
      'Di quanto aumenta il tuo importo ogni settimana? Questo è m.',
    'fn.equation.feedback.m-q-swapped':
      'Il numero davanti a x è la pendenza m, il numero da solo è q. Verifica: la retta passa per {p}.',
    'fn.equation.feedback.q-sign': 'Attenzione al segno di q: la retta taglia l’asse y in {q}.',
    'fn.equation.feedback.point-as-q':
      '{y1} è il valore di y in x = {x1}, non in x = 0. La tua equazione in x = {x1} dà {wrong}.',
    'fn.equation.lesson.table':
      'Guarda la riga delle y: aumenta di 3 quando x aumenta di 1. Questo 3 è la pendenza. In x = 0, y = 2: lì la retta parte sull’asse y. Quindi {eq}.',
    'fn.equation.lesson.check':
      'Fai sempre la verifica con un altro punto: {calc} corrisponde alla tabella.',
    'fn.equation.lesson.story':
      'Un taxi costa Fr. 6.– per salire e Fr. 3.50 al chilometro. Questo è {eq}: q è il prezzo di partenza, m il prezzo al chilometro.',
    'fn.equation.lesson.graph':
      'Nel grafico q è il punto sull’asse y, e m dice di quanto si sale a ogni passo verso destra. Qui: {eq}.',
    'fn.equation.lesson.practice': 'Ora tocca a te: determina l’equazione.',
    'fn.linear.summary.h-function': 'Funzioni',
    'fn.linear.summary.function':
      'Una funzione associa a ogni x esattamente un y. Si può dare come regola, tabella di valori, grafico o equazione.',
    'fn.linear.summary.linear':
      'Una funzione è lineare se il suo grafico è una retta. La sua equazione ha la forma:',
    'fn.linear.summary.h-table': 'Tabella di valori',
    'fn.linear.summary.table':
      'Sostituisci i valori di x nella regola, i numeri negativi tra parentesi. Quando x aumenta di 1, y cambia sempre della stessa quantità: di m.',
    'fn.linear.summary.h-graph': 'Grafico, pendenza e intercetta',
    'fn.linear.summary.graph':
      'Per leggere un valore vai sull’asse x fino al valore di x, in verticale fino alla retta e in orizzontale fino all’asse y. Leggi i numeri sugli assi, non i quadretti.',
    'fn.linear.summary.picture':
      'La retta {eq}: taglia l’asse y in q = 1. Un passo verso destra, 2 verso l’alto: m = 2.',
    'fn.linear.summary.slope':
      'Pendenza m = verso l’alto : verso destra nel triangolo della pendenza. m > 0: crescente, m < 0: decrescente, m = 0: costante.',
    'fn.linear.summary.h-equation': 'Equazione della retta',
    'fn.linear.summary.equation':
      'Per due punti: prima m dalle differenze, poi sostituire un punto e calcolare q. Verifica con l’altro punto.',
    'fn.linear.summary.word.function': 'funzione',
    'fn.linear.summary.word.function.meaning': 'regola che associa a ogni x esattamente un y',
    'fn.linear.summary.word.table': 'tabella di valori',
    'fn.linear.summary.word.table.meaning':
      'tabella con valori di x e i valori di y corrispondenti',
    'fn.linear.summary.word.graph': 'grafico',
    'fn.linear.summary.word.graph.meaning':
      'tutti i punti (x; y) di una funzione nel sistema di riferimento',
    'fn.linear.summary.word.slope': 'pendenza m',
    'fn.linear.summary.word.slope.meaning': 'di quanto cambia y quando x aumenta di 1',
    'fn.linear.summary.word.intercept': 'intercetta q',
    'fn.linear.summary.word.intercept.meaning':
      'il valore di y in x = 0, dove la retta taglia l’asse y',
    'fn.linear.summary.word.triangle': 'triangolo della pendenza',
    'fn.linear.summary.word.triangle.meaning':
      'triangolo lungo la retta: verso destra, poi verso l’alto o il basso',
    'fn.linear.summary.word.equation': 'equazione della retta',
    'fn.linear.summary.word.equation.meaning': 'y = mx + q con i numeri della retta',
    'fn.use.phone-plans.who': 'Una ragazza confronta abbonamenti per il cellulare',
    'fn.use.phone-plans.said':
      'L’abbonamento A costa Fr. 10.– al mese e Fr. 5.– per GB: {a}. L’abbonamento B costa Fr. 25.– e Fr. 2.– per GB: {b}. Con 5 GB costano uguale; chi ne usa di più spende meno con B. I prezzi sono un esempio.',
    'fn.use.phone-plans.gb': 'Dati al mese in GB',
    'fn.use.phone-plans.a': 'Abbonamento A',
    'fn.use.phone-plans.b': 'Abbonamento B',
    'fn.use.taxi.who': 'Dopo un concerto, a casa in taxi',
    'fn.use.taxi.said':
      'Una tariffa d’esempio: Fr. 6.– di tassa base e Fr. 3.50 al chilometro, quindi {eq}. 8 km costano allora Fr. 34.–. Le tariffe vere cambiano da città a città.',
    'fn.use.taxi.km': 'Distanza in km',
    'fn.use.taxi.price': 'Prezzo',
    'fn.use.electrician.who': 'Un’installatrice elettricista AFC',
    'fn.use.electrician.said':
      'Per un’offerta calcola una trasferta fissa e una tariffa oraria, per esempio Fr. 60.– e Fr. 95.– all’ora: {eq}. q è la trasferta, m la tariffa oraria.',
    'fn.use.electrician.hours': 'Tempo di lavoro in ore',
    'fn.use.electrician.offer': 'Offerta',
    'fn.use.basin.who': 'Un operatore per la manutenzione AFC',
    'fn.use.basin.said':
      'Svuota una vasca. L’acqua è alta 2 m e scende di 0,25 m all’ora: {eq}. Dopo 8 ore la vasca è vuota.',
    'fn.use.basin.hours': 'Tempo in ore',
    'fn.use.basin.level': 'Livello dell’acqua',
    'fn.use.road-gradient.who': 'Un’ingegnera civile',
    'fn.use.road-gradient.said':
      'Una strada sale di 8 m su 100 m. La pendenza è {m} = {value}; sul cartello stradale c’è scritto 8 %. La pendenza in percento è m per 100.',
  },
  en: {
    'fn.pt': '{label}({x}, {y})',
    'fn.money': 'Fr. {amount}',
    'fn.money-whole': 'Fr. {francs}.–',
    'fn.unit.francs': 'Fr.',
    'fn.table.prompt': 'Complete the table of values for {eq}.',
    'fn.table.prompt.words':
      'The rule is: x times {m}, then add {q}. Complete the table of values.',
    'fn.table.prompt.find-x': 'The table belongs to {eq}. Which value of x is missing?',
    'fn.table.prompt.continue':
      'The table belongs to a linear function. Which value of y goes with the last value of x?',
    'fn.table.step.insert': 'Put x = {x0} into the rule: {eq}',
    'fn.table.step.result': 'So y = {y0} goes below x = {x0}.',
    'fn.table.step.equation': 'You are looking for the x with {eq}.',
    'fn.table.step.minus-q': 'Take away the number without x on both sides: {eq}',
    'fn.table.step.divide': 'Divide both sides by {m}: {eq}',
    'fn.table.step.check': 'Check: {eq}',
    'fn.table.step.per-column':
      'From column to column x grows by 1, and y {dir, select, down {goes down by {step}} other {goes up by {step}}}.',
    'fn.table.step.gap': 'From x = {from} to x = {to} there are {gap} steps. So y changes by {eq}.',
    'fn.table.step.add': 'So: {eq}',
    'fn.table.hint.find-x': 'Which x gives y = {y0}? Write an equation.',
    'fn.table.hint.equation': 'Solve {eq}.',
    'fn.table.hint.step': 'By how much does y change when x grows by 1?',
    'fn.table.hint.gap': 'From x = {from} to x = {to}, x grows by {gap}, not by 1.',
    'fn.table.hint.insert': 'Put x = {x0} into the rule.',
    'fn.table.hint.calc': 'Work out {expr}. Multiply first, then add.',
    'fn.table.feedback.negative-x-sign': 'Watch the sign: {product}. Brackets keep the minus.',
    'fn.table.feedback.added-first': 'Multiply first: {product}, and only then add {q}.',
    'fn.table.feedback.step-per-cell':
      'From x = {from} to x = {to} there are {gap} steps, not one. So y changes by {total}.',
    'fn.table.lesson.machine':
      'A function is like a machine: you put x in and y comes out. For {eq} it works "times 2, then add 1". For x = 3: {calc}.',
    'fn.table.lesson.negative': 'With negative values of x, brackets help: {calc}.',
    'fn.table.lesson.practice': 'Your turn: complete the table.',
    'fn.graph.read.prompt.y-at':
      'Read it off the graph: what is the value of y on the line at x = {x0}?',
    'fn.graph.read.prompt.x-at':
      'Read it off the graph: at which value of x does the line reach y = {y0}?',
    'fn.graph.read.prompt.trend-graph': 'Is the function rising, falling or constant?',
    'fn.graph.read.prompt.trend-eq': 'Is the function {eq} rising, falling or constant?',
    'fn.graph.read.prompt.match': 'Which line belongs to the table of values?',
    'fn.graph.read.option.up': 'rising',
    'fn.graph.read.option.down': 'falling',
    'fn.graph.read.option.flat': 'constant',
    'fn.graph.read.option.line': 'line {label}',
    'fn.graph.read.step.grid':
      'Careful: one square is {g} units here, and only every second line is labelled (0, {twice}, …).',
    'fn.graph.read.step.start-x': 'Start on the x-axis at {x0}.',
    'fn.graph.read.step.start-y': 'Start on the y-axis at {y0}.',
    'fn.graph.read.step.read-y':
      'Go straight up or down to the line (point {p}), then across to the y-axis: y = {y0}.',
    'fn.graph.read.step.read-x':
      'Go across to the line (point {p}), then straight up or down to the x-axis: x = {x0}.',
    'fn.graph.read.step.trend-graph.up':
      'From left to right the line goes up: the function is rising.',
    'fn.graph.read.step.trend-graph.down':
      'From left to right the line goes down: the function is falling.',
    'fn.graph.read.step.trend-graph.flat': 'The line is horizontal: the function is constant.',
    'fn.graph.read.step.trend-m': 'In {eq} the slope is m = {m}.',
    'fn.graph.read.step.trend-eq.up':
      'At {a}, y = {ya}; at {b}, y = {yb}: y gets bigger, so the function is rising.',
    'fn.graph.read.step.trend-eq.down':
      'At {a}, y = {ya}; at {b}, y = {yb}: y gets smaller, so the function is falling.',
    'fn.graph.read.step.trend-eq.flat': 'For every x, y = {ya}: the function is constant.',
    'fn.graph.read.step.points': 'Plot the points of the table: {a}, {b}, {c}.',
    'fn.graph.read.step.match': 'All three points lie on line {label}.',
    'fn.graph.read.hint.start-x': 'Start on the x-axis, not on the y-axis.',
    'fn.graph.read.hint.start-y': 'Start on the y-axis, not on the x-axis.',
    'fn.graph.read.hint.walk-x':
      'At x = {x0}, go straight up or down to the line, then across to the y-axis.',
    'fn.graph.read.hint.walk-y':
      'At y = {y0}, go across to the line, then straight up or down to the x-axis.',
    'fn.graph.read.hint.grid':
      'Read the numbers on the axis, not the squares: one square is {g} units.',
    'fn.graph.read.hint.left-right': 'Read the line from left to right.',
    'fn.graph.read.hint.follow':
      'Follow the line to the right with your finger: does it go up, down or straight on?',
    'fn.graph.read.hint.number-before-x': 'Look at the number in front of x.',
    'fn.graph.read.hint.two-values': 'Put in {a} and {b} and compare the values of y.',
    'fn.graph.read.hint.points': 'Find the points of the table in the coordinate system.',
    'fn.graph.read.hint.first-point': 'Which lines go through the point {p}?',
    'fn.graph.read.feedback.axes-swapped-y':
      'You looked for {x0} on the y-axis. The value of x is on the x-axis: start there.',
    'fn.graph.read.feedback.axes-swapped-x':
      'You looked for {y0} on the x-axis. The value of y is on the y-axis: start there.',
    'fn.graph.read.feedback.grid-count':
      'You counted squares. Here one square is {g} units: read the numbers on the axis.',
    'fn.graph.read.lesson.walk':
      'This is how you read a graph: go along the x-axis to the value of x, for example 4. Then straight up to the line and across to the y-axis. There you read y = 6.',
    'fn.graph.read.lesson.labels':
      'Always read the numbers on the axes. A square is not always 1; sometimes it is 2 or 5.',
    'fn.graph.read.lesson.practice': 'Your turn: read it off the graph.',
    'fn.slope.prompt.m-graph': 'Find the slope m of the line. The slope triangle helps.',
    'fn.slope.prompt.q-graph': 'Find the y-intercept q: where does the line cross the y-axis?',
    'fn.slope.prompt.m-table':
      'The table of values belongs to a linear function. Find the slope m.',
    'fn.slope.prompt.m-points': 'A line goes through {p} and {q}. Find its slope m.',
    'fn.slope.prompt.read-m': 'What is the slope m of the line {eq}?',
    'fn.slope.prompt.read-q': 'What is the y-intercept q of the line {eq}?',
    'fn.slope.step.walk.up': 'From point A you go {run} to the right and {rise} up to point B.',
    'fn.slope.step.walk.down': 'From point A you go {run} to the right and {rise} down to point B.',
    'fn.slope.step.rise-run': 'The slope is "up" divided by "right"; down counts as negative.',
    'fn.slope.step.q-graph': 'The line crosses the y-axis at point Q, at y = {q}. So q = {q}.',
    'fn.slope.step.table.up': 'From column to column x grows by {run} and y grows by {rise}.',
    'fn.slope.step.table.down':
      'From column to column x grows by {run}, and y goes down by {rise}.',
    'fn.slope.step.points-run': 'To the right (difference of the x values): {eq}',
    'fn.slope.step.points-rise': 'Up (difference of the y values): {eq}',
    'fn.slope.step.divide': 'Divide both sides by {k}: {eq}',
    'fn.slope.step.reorder': 'Write the term with x first: {eq}',
    'fn.slope.step.read-m': 'The number in front of x is the slope: {m}',
    'fn.slope.step.read-q': 'The number without x is the y-intercept: {q}',
    'fn.slope.hint.triangle':
      'How many squares does the triangle go to the right, and how many up or down?',
    'fn.slope.hint.rise-run': 'm = up ÷ right. Down counts as negative.',
    'fn.slope.hint.q': 'q is the value of y at x = 0.',
    'fn.slope.hint.q-axis': 'Find where the line crosses the y-axis, not the x-axis.',
    'fn.slope.hint.table': 'By how much do x and y change from column to column?',
    'fn.slope.hint.points': 'Work out the differences: first in x, then in y.',
    'fn.slope.hint.normal-form': 'Bring the equation into the form {eq}.',
    'fn.slope.hint.divide': 'Divide both sides by {k}.',
    'fn.slope.hint.reorder': 'The order does not matter: the number in front of x is the slope.',
    'fn.slope.feedback.run-over-rise':
      'You divided the other way round. The slope is "up" ÷ "right", so {rise} ÷ {run}.',
    'fn.slope.feedback.sign-lost': 'The slope is negative: the line falls.',
    'fn.slope.feedback.rise-only': 'It goes {run} to the right, not 1. Divide by {run} as well.',
    'fn.slope.feedback.x-intercept':
      'That is where the line crosses the x-axis. q is the value of y at x = 0, where the line crosses the y-axis.',
    'fn.slope.lesson.walk':
      'Stand on the line. Take one step to the right. How many steps up do you need to get back onto the line? Here it is 2: the slope is m = 2.',
    'fn.slope.lesson.falling':
      'If you have to go down, the slope is negative. Here: 1 to the right, 1 down, so m = −1.',
    'fn.slope.lesson.big-triangle':
      'Big and small slope triangles give the same slope: 1 ÷ 2 and 2 ÷ 4 are both one half.',
    'fn.slope.lesson.practice': 'Your turn: find the slope.',
    'fn.equation.prompt.graph': 'Find the equation of the line.',
    'fn.equation.prompt.table': 'Find the equation of the linear function in the table of values.',
    'fn.equation.prompt.point': 'A line has the slope {m} and goes through {p}. Find its equation.',
    'fn.equation.prompt.two-points': 'A line goes through {p} and {q}. Find its equation.',
    'fn.equation.prompt.story.taxi':
      'A taxi ride costs a base fee of {base} and {per} per kilometre. Write the price y in francs for x kilometres as an equation.',
    'fn.equation.prompt.story.candle':
      'A candle is {h} cm tall. It burns down {burn} cm per hour. Write its height y in cm after x hours as an equation.',
    'fn.equation.prompt.story.savings':
      'You have saved {start}. Every week you add {per}. Write your amount y in francs after x weeks as an equation.',
    'fn.equation.step.graph-q': 'The line crosses the y-axis at {q}: q = {q}.',
    'fn.equation.step.graph-m.up':
      'From point Q one step to the right, then {rise} up to the line: m = {m}.',
    'fn.equation.step.graph-m.down':
      'From point Q one step to the right, then {rise} down to the line: m = {m}.',
    'fn.equation.step.table-q': 'In the column x = 0 you find y = {q}: q = {q}.',
    'fn.equation.step.slope':
      'x grows by {dx} and y changes by {dy}. The slope is the change in y divided by the change in x:',
    'fn.equation.step.insert': 'Put the point {p} into y = mx + q: {eq}',
    'fn.equation.step.solve-q': 'Solve {eq} for q: {q}',
    'fn.equation.step.result': 'The equation is {eq}.',
    'fn.equation.step.story-q.taxi': 'At 0 km the ride already costs the base fee: q = {q}.',
    'fn.equation.step.story-m.taxi': 'Each kilometre adds {m} francs: m = {m}.',
    'fn.equation.step.story-q.candle': 'At the start (x = 0) the candle is {q} cm tall: q = {q}.',
    'fn.equation.step.story-m.candle':
      'Each hour it gets {abs} cm shorter, so the slope is negative: m = {m}.',
    'fn.equation.step.story-q.savings': 'At the start you already have {q} francs: q = {q}.',
    'fn.equation.step.story-m.savings': 'Each week adds {m} francs: m = {m}.',
    'fn.equation.hint.graph-q': 'First read q: where does the line cross the y-axis?',
    'fn.equation.hint.graph-m': 'Then m: one step to the right, how many up or down?',
    'fn.equation.hint.table-q': 'Find the column with x = 0. There you find q.',
    'fn.equation.hint.table-m': 'By how much does y change when x grows by 1? That is m.',
    'fn.equation.hint.point': 'You know the slope. Put the point in to find q.',
    'fn.equation.hint.insert': 'Solve {eq}.',
    'fn.equation.hint.two-points': 'First work out the slope from the two points.',
    'fn.equation.hint.then-q': 'Then put one point into y = mx + q and find q.',
    'fn.equation.hint.story-q.taxi': 'What does the ride cost at 0 km? That is q.',
    'fn.equation.hint.story-q.candle': 'How tall is the candle at the start? That is q.',
    'fn.equation.hint.story-q.savings': 'How much do you have at the start? That is q.',
    'fn.equation.hint.story-m.taxi': 'By how much does the price go up per kilometre? That is m.',
    'fn.equation.hint.story-m.candle':
      'By how much does the height change per hour? Getting shorter means m is negative.',
    'fn.equation.hint.story-m.savings': 'By how much does your amount grow per week? That is m.',
    'fn.equation.feedback.m-q-swapped':
      'The number in front of x is the slope m; the number on its own is q. Check: the line goes through {p}.',
    'fn.equation.feedback.q-sign': 'Watch the sign of q: the line crosses the y-axis at {q}.',
    'fn.equation.feedback.point-as-q':
      '{y1} is the value of y at x = {x1}, not at x = 0. Your equation gives {wrong} at x = {x1}.',
    'fn.equation.lesson.table':
      'Look at the y row: it goes up by 3 each time x goes up by 1. That 3 is the slope. At x = 0, y is 2: that is where the line starts on the y-axis. So {eq}.',
    'fn.equation.lesson.check': 'Always check with one more point: {calc} fits the table.',
    'fn.equation.lesson.story':
      'A taxi costs Fr. 6.– to get in and Fr. 3.50 per kilometre. That is {eq}: q is the starting price, m the price per kilometre.',
    'fn.equation.lesson.graph':
      'On the graph, q is the point on the y-axis, and m says how far it goes up for each step to the right. Here: {eq}.',
    'fn.equation.lesson.practice': 'Your turn: find the equation.',
    'fn.linear.summary.h-function': 'Functions',
    'fn.linear.summary.function':
      'A function gives every x exactly one y. It can be given as a rule, a table of values, a graph or an equation.',
    'fn.linear.summary.linear':
      'A function is linear when its graph is a straight line. Its equation has the form:',
    'fn.linear.summary.h-table': 'Table of values',
    'fn.linear.summary.table':
      'Put the values of x into the rule, negative numbers in brackets. When x grows by 1, y always changes by the same amount: by m.',
    'fn.linear.summary.h-graph': 'Graph, slope and y-intercept',
    'fn.linear.summary.graph':
      'To read a value, go along the x-axis to the value of x, straight up or down to the line and across to the y-axis. Read the numbers on the axes, not the squares.',
    'fn.linear.summary.picture':
      'The line {eq}: it crosses the y-axis at q = 1. One step to the right, 2 up: m = 2.',
    'fn.linear.summary.slope':
      'Slope m = up ÷ right in the slope triangle. m > 0: rising, m < 0: falling, m = 0: constant.',
    'fn.linear.summary.h-equation': 'Equation of a line',
    'fn.linear.summary.equation':
      'Through two points: first m from the differences, then put in one point and work out q. Check with the other point.',
    'fn.linear.summary.word.function': 'function',
    'fn.linear.summary.word.function.meaning': 'a rule that gives every x exactly one y',
    'fn.linear.summary.word.table': 'table of values',
    'fn.linear.summary.word.table.meaning': 'a table with values of x and the matching values of y',
    'fn.linear.summary.word.graph': 'graph',
    'fn.linear.summary.word.graph.meaning':
      'all the points (x, y) of a function in the coordinate system',
    'fn.linear.summary.word.slope': 'slope m',
    'fn.linear.summary.word.slope.meaning': 'how much y changes when x grows by 1',
    'fn.linear.summary.word.intercept': 'y-intercept q',
    'fn.linear.summary.word.intercept.meaning':
      'the value of y at x = 0, where the line crosses the y-axis',
    'fn.linear.summary.word.triangle': 'slope triangle',
    'fn.linear.summary.word.triangle.meaning':
      'a triangle on the line: to the right, then up or down',
    'fn.linear.summary.word.equation': 'equation of a line',
    'fn.linear.summary.word.equation.meaning': 'y = mx + q with the numbers of the line',
    'fn.use.phone-plans.who': 'A teenager comparing phone plans',
    'fn.use.phone-plans.said':
      'Plan A costs Fr. 10.– a month and Fr. 5.– per GB: {a}. Plan B costs Fr. 25.– and Fr. 2.– per GB: {b}. At 5 GB both cost the same; if you need more, B is cheaper. The prices are an example.',
    'fn.use.phone-plans.gb': 'Data per month in GB',
    'fn.use.phone-plans.a': 'Plan A',
    'fn.use.phone-plans.b': 'Plan B',
    'fn.use.taxi.who': 'Taking a taxi home after a concert',
    'fn.use.taxi.said':
      'An example fare: Fr. 6.– base fee and Fr. 3.50 per kilometre, so {eq}. Then 8 km cost Fr. 34.–. Real fares differ from town to town.',
    'fn.use.taxi.km': 'Distance in km',
    'fn.use.taxi.price': 'Price',
    'fn.use.electrician.who': 'An electrician (EFZ)',
    'fn.use.electrician.said':
      'For a quote she adds a fixed travel fee and an hourly rate, for example Fr. 60.– and Fr. 95.– per hour: {eq}. q is the travel fee, m the hourly rate.',
    'fn.use.electrician.hours': 'Working time in hours',
    'fn.use.electrician.offer': 'Quote',
    'fn.use.basin.who': 'A building maintenance specialist (EFZ)',
    'fn.use.basin.said':
      'He drains a pool. The water is 2 m deep and drops by 0.25 m per hour: {eq}. After 8 hours the pool is empty.',
    'fn.use.basin.hours': 'Time in hours',
    'fn.use.basin.level': 'Water level',
    'fn.use.road-gradient.who': 'A civil engineer',
    'fn.use.road-gradient.said':
      'A road rises 8 m over 100 m. The slope is {m} = {value}; the road sign shows 8 %. The slope in percent is m times 100.',
  },
  rm: {
    'fn.pt': '{label}({x}|{y})',
    'fn.money': 'Fr. {amount}',
    'fn.money-whole': 'Fr. {francs}.–',
    'fn.unit.francs': 'Fr.',
    'fn.table.prompt': 'Cumplettescha la tabella da valurs da {eq}.',
    'fn.table.prompt.words':
      'La regla è: x giada {m}, lura plus {q}. Cumplettescha la tabella da valurs.',
    'fn.table.prompt.find-x': 'La tabella tutga tar {eq}. Tge valur x mancla?',
    'fn.table.prompt.continue':
      'La tabella tutga tar ina funcziun lineara. Tge valur y tutga tar l’ultima valur x?',
    'fn.table.step.insert': 'Mett x = {x0} en la regla: {eq}',
    'fn.table.step.result': 'Sut x = {x0} stat pia y = {y0}.',
    'fn.table.step.equation': 'Nus tschertgain l’x cun {eq}.',
    'fn.table.step.minus-q': 'Prenda davent da omaduas varts il dumber senza x: {eq}',
    'fn.table.step.divide': 'Parta omaduas varts tras {m}: {eq}',
    'fn.table.step.check': 'Cuntrolla: {eq}',
    'fn.table.step.per-column':
      'Da colonna a colonna crescha x per 1, ed y {dir, select, down {sa diminuescha per {step}} other {crescha per {step}}}.',
    'fn.table.step.gap': 'Da x = {from} fin x = {to} èn quai {gap} pass. y sa mida pia per {eq}.',
    'fn.table.step.add': 'Pia: {eq}',
    'fn.table.hint.find-x': 'Tge x dat y = {y0}? Fa ina equaziun.',
    'fn.table.hint.equation': 'Schlia {eq}.',
    'fn.table.hint.step': 'Per quant sa mida y, sch’x crescha per 1?',
    'fn.table.hint.gap': 'Da x = {from} fin x = {to} crescha x per {gap}, betg per 1.',
    'fn.table.hint.insert': 'Mett x = {x0} en la regla.',
    'fn.table.hint.calc': 'Quinta {expr}. L’emprim multiplitgar.',
    'fn.table.feedback.negative-x-sign':
      'Fa attenziun al segn: {product}. Cun parentesas na va il minus betg a perder.',
    'fn.table.feedback.added-first': 'L’emprim multiplitgar: {product}, pir lura vegn {q} vitiers.',
    'fn.table.feedback.step-per-cell':
      'Da x = {from} fin x = {to} èn quai {gap} pass, betg in. y sa mida pia per {total}.',
    'fn.table.lesson.machine':
      'Ina funcziun è sco ina maschina: Ti das x en, ella dat y ora. Tar {eq} quinta ella «giada 2, lura plus 1». Per x = 3: {calc}.',
    'fn.table.lesson.negative': 'Tar valurs x negativas gidan parentesas: {calc}.',
    'fn.table.lesson.practice': 'Ussa ti: Cumplettescha la tabella.',
    'fn.graph.read.prompt.y-at': 'Legia sin il grafic: Tge valur y ha la lingia tar x = {x0}?',
    'fn.graph.read.prompt.x-at':
      'Legia sin il grafic: Tar tge valur x ha la lingia la valur y {y0}?',
    'fn.graph.read.prompt.trend-graph': 'È la funcziun creschenta, sbassanta u constanta?',
    'fn.graph.read.prompt.trend-eq': 'È la funcziun {eq} creschenta, sbassanta u constanta?',
    'fn.graph.read.prompt.match': 'Tge lingia tutga tar la tabella da valurs?',
    'fn.graph.read.option.up': 'creschenta',
    'fn.graph.read.option.down': 'sbassanta',
    'fn.graph.read.option.flat': 'constanta',
    'fn.graph.read.option.line': 'lingia {label}',
    'fn.graph.read.step.grid':
      'Attenziun: In quadrat è qua {g} unitads, e mo mintga segunda lingia è numerada (0, {twice}, …).',
    'fn.graph.read.step.start-x': 'Cumenza sin l’axa x tar {x0}.',
    'fn.graph.read.step.start-y': 'Cumenza sin l’axa y tar {y0}.',
    'fn.graph.read.step.read-y':
      'Va verticalmain fin tar la lingia (punct {p}), lura orizontalmain fin tar l’axa y: y = {y0}.',
    'fn.graph.read.step.read-x':
      'Va orizontalmain fin tar la lingia (punct {p}), lura verticalmain fin tar l’axa x: x = {x0}.',
    'fn.graph.read.step.trend-graph.up':
      'Da sanestra a dretga va la lingia ensi: La funcziun è creschenta.',
    'fn.graph.read.step.trend-graph.down':
      'Da sanestra a dretga va la lingia engiu: La funcziun è sbassanta.',
    'fn.graph.read.step.trend-graph.flat': 'La lingia è orizontala: La funcziun è constanta.',
    'fn.graph.read.step.trend-m': 'Tar {eq} è la pendenza m = {m}.',
    'fn.graph.read.step.trend-eq.up':
      'Tar {a} è y = {ya}, tar {b} è y = {yb}: y daventa pli grond, la funcziun è creschenta.',
    'fn.graph.read.step.trend-eq.down':
      'Tar {a} è y = {ya}, tar {b} è y = {yb}: y daventa pli pitschen, la funcziun è sbassanta.',
    'fn.graph.read.step.trend-eq.flat': 'Per mintga x è y = {ya}: La funcziun è constanta.',
    'fn.graph.read.step.points': 'Dissegna ils puncts da la tabella: {a}, {b}, {c}.',
    'fn.graph.read.step.match': 'Tuts trais puncts èn sin la lingia {label}.',
    'fn.graph.read.hint.start-x': 'Cumenza sin l’axa x, betg sin l’axa y.',
    'fn.graph.read.hint.start-y': 'Cumenza sin l’axa y, betg sin l’axa x.',
    'fn.graph.read.hint.walk-x':
      'Va tar x = {x0} verticalmain fin tar la lingia, lura orizontalmain fin tar l’axa y.',
    'fn.graph.read.hint.walk-y':
      'Va tar y = {y0} orizontalmain fin tar la lingia, lura verticalmain fin tar l’axa x.',
    'fn.graph.read.hint.grid':
      'Legia ils dumbers sin l’axa, betg ils quadrats: In quadrat è {g} unitads.',
    'fn.graph.read.hint.left-right': 'Legia la lingia da sanestra a dretga.',
    'fn.graph.read.hint.follow':
      'Suonda la lingia cun il det vers dretga: Va ella ensi, engiu u directamain?',
    'fn.graph.read.hint.number-before-x': 'Guarda il dumber avant x.',
    'fn.graph.read.hint.two-values': 'Mett en {a} e {b} e cumpareglia las valurs y.',
    'fn.graph.read.hint.points': 'Tschertga ils puncts da la tabella en il sistem da coordinatas.',
    'fn.graph.read.hint.first-point': 'Sin tge lingias è il punct {p}?',
    'fn.graph.read.feedback.axes-swapped-y':
      'Ti has tschertgà {x0} sin l’axa y. La valur x è sin l’axa x: Cumenza là.',
    'fn.graph.read.feedback.axes-swapped-x':
      'Ti has tschertgà {y0} sin l’axa x. La valur y è sin l’axa y: Cumenza là.',
    'fn.graph.read.feedback.grid-count':
      'Ti has dumbrà quadrats. Qua è in quadrat {g} unitads: Legia ils dumbers sin l’axa.',
    'fn.graph.read.lesson.walk':
      'Uschia legias ti in grafic: Va sin l’axa x tar la valur x, per exempel 4. Lura verticalmain fin tar la lingia ed orizontalmain fin tar l’axa y. Là stat y = 6.',
    'fn.graph.read.lesson.labels':
      'Legia adina ils dumbers sin las axas. In quadrat n’è betg adina 1, mintgatant 2 u 5.',
    'fn.graph.read.lesson.practice': 'Ussa ti: Legia sin il grafic.',
    'fn.slope.prompt.m-graph':
      'Determinescha la pendenza m da la lingia. Il triangul da pendenza gida.',
    'fn.slope.prompt.q-graph':
      'Determinescha l’intersecziun q cun l’axa y: Nua taglia la lingia l’axa y?',
    'fn.slope.prompt.m-table':
      'La tabella da valurs tutga tar ina funcziun lineara. Determinescha la pendenza m.',
    'fn.slope.prompt.m-points': 'Ina lingia va tras {p} e {q}. Determinescha sia pendenza m.',
    'fn.slope.prompt.read-m': 'Quant gronda è la pendenza m da la lingia {eq}?',
    'fn.slope.prompt.read-q': 'Tge è l’intersecziun q cun l’axa y da la lingia {eq}?',
    'fn.slope.step.walk.up': 'Dal punct A vas ti {run} a dretga e {rise} ensi fin tar il punct B.',
    'fn.slope.step.walk.down':
      'Dal punct A vas ti {run} a dretga e {rise} engiu fin tar il punct B.',
    'fn.slope.step.rise-run': 'La pendenza è «ensi» partì tras «a dretga»; engiu dumbra negativ.',
    'fn.slope.step.q-graph': 'La lingia taglia l’axa y en il punct Q tar y = {q}. Pia è q = {q}.',
    'fn.slope.step.table.up': 'Da colonna a colonna crescha x per {run} ed y per {rise}.',
    'fn.slope.step.table.down':
      'Da colonna a colonna crescha x per {run}, ed y sa diminuescha per {rise}.',
    'fn.slope.step.points-run': 'A dretga (differenza da las valurs x): {eq}',
    'fn.slope.step.points-rise': 'Ensi (differenza da las valurs y): {eq}',
    'fn.slope.step.divide': 'Parta omaduas varts tras {k}: {eq}',
    'fn.slope.step.reorder': 'Scriva l’emprim il term cun x: {eq}',
    'fn.slope.step.read-m': 'Il dumber avant x è la pendenza: {m}',
    'fn.slope.step.read-q': 'Il dumber senza x è l’intersecziun cun l’axa y: {q}',
    'fn.slope.hint.triangle': 'Quants quadrats va il triangul a dretga, e quants ensi u engiu?',
    'fn.slope.hint.rise-run': 'm = ensi : a dretga. Engiu dumbra negativ.',
    'fn.slope.hint.q': 'q è la valur y tar x = 0.',
    'fn.slope.hint.q-axis': 'Tschertga il punct nua che la lingia taglia l’axa y, betg l’axa x.',
    'fn.slope.hint.table': 'Per quant creschan x ed y da colonna a colonna?',
    'fn.slope.hint.points': 'Quinta las differenzas: l’emprim tar x, lura tar y.',
    'fn.slope.hint.normal-form': 'Mett l’equaziun en la furma {eq}.',
    'fn.slope.hint.divide': 'Parta omaduas varts tras {k}.',
    'fn.slope.hint.reorder': 'La successiun n’è betg impurtanta: Il dumber avant x è la pendenza.',
    'fn.slope.feedback.run-over-rise':
      'Ti has partì a l’envers. La pendenza è «ensi» : «a dretga», pia {rise} : {run}.',
    'fn.slope.feedback.sign-lost': 'La pendenza è negativa: La lingia va engiu.',
    'fn.slope.feedback.rise-only': 'A dretga vai {run}, betg 1. Parta anc tras {run}.',
    'fn.slope.feedback.x-intercept':
      'Quai è il punct d’intersecziun cun l’axa x. q è la valur y tar x = 0, là nua che la lingia taglia l’axa y.',
    'fn.slope.lesson.walk':
      'Sta sin la lingia. Fa in pass a dretga. Quants pass stos ti far ensi per esser puspè sin la lingia? Qua èn quai 2: La pendenza è m = 2.',
    'fn.slope.lesson.falling':
      'Sch’i va engiu, è la pendenza negativa. Qua: 1 a dretga, 1 engiu, pia m = −1.',
    'fn.slope.lesson.big-triangle':
      'Triangels da pendenza gronds e pitschens dattan la medema pendenza: 1 : 2 e 2 : 4 èn omadus in mez.',
    'fn.slope.lesson.practice': 'Ussa ti: Determinescha la pendenza.',
    'fn.equation.prompt.graph': 'Determinescha l’equaziun da la lingia.',
    'fn.equation.prompt.table':
      'Determinescha l’equaziun da la funcziun lineara tar la tabella da valurs.',
    'fn.equation.prompt.point':
      'Ina lingia ha la pendenza {m} e va tras {p}. Determinescha sia equaziun.',
    'fn.equation.prompt.two-points': 'Ina lingia va tras {p} e {q}. Determinescha sia equaziun.',
    'fn.equation.prompt.story.taxi':
      'In viadi cun taxi custa {base} taxa da basa e {per} per kilometer. Scriva il pretsch y en francs per x kilometers sco equaziun.',
    'fn.equation.prompt.story.candle':
      'Ina chandaila è {h} cm auta. Mintga ura arda ella {burn} cm. Scriva l’autezza y en cm suenter x uras sco equaziun.',
    'fn.equation.prompt.story.savings':
      'Ti has spargnà {start}. Mintga emna mettas ti {per} vitiers. Scriva tia summa y en francs suenter x emnas sco equaziun.',
    'fn.equation.step.graph-q': 'La lingia taglia l’axa y tar {q}: q = {q}.',
    'fn.equation.step.graph-m.up':
      'Dal punct Q in pass a dretga, lura {rise} ensi fin tar la lingia: m = {m}.',
    'fn.equation.step.graph-m.down':
      'Dal punct Q in pass a dretga, lura {rise} engiu fin tar la lingia: m = {m}.',
    'fn.equation.step.table-q': 'En la colonna x = 0 stat y = {q}: q = {q}.',
    'fn.equation.step.slope':
      'x crescha per {dx}, y sa mida per {dy}. La pendenza è la midada dad y partida tras la midada dad x:',
    'fn.equation.step.insert': 'Mett il punct {p} en y = mx + q: {eq}',
    'fn.equation.step.solve-q': 'Schlia {eq} tenor q: {q}',
    'fn.equation.step.result': 'L’equaziun è {eq}.',
    'fn.equation.step.story-q.taxi': 'Tar 0 km custa il viadi gia la taxa da basa: q = {q}.',
    'fn.equation.step.story-m.taxi': 'Per kilometer vegnan {m} francs vitiers: m = {m}.',
    'fn.equation.step.story-q.candle':
      'Al cumenzament (x = 0) è la chandaila {q} cm auta: q = {q}.',
    'fn.equation.step.story-m.candle':
      'Mintga ura daventa ella {abs} cm pli curta, pia è la pendenza negativa: m = {m}.',
    'fn.equation.step.story-q.savings': 'Al cumenzament has ti gia {q} francs: q = {q}.',
    'fn.equation.step.story-m.savings': 'Per emna vegnan {m} francs vitiers: m = {m}.',
    'fn.equation.hint.graph-q': 'Legia l’emprim q: Nua taglia la lingia l’axa y?',
    'fn.equation.hint.graph-m': 'Lura m: in pass a dretga, quants ensi u engiu?',
    'fn.equation.hint.table-q': 'Tschertga la colonna cun x = 0. Là stat q.',
    'fn.equation.hint.table-m': 'Per quant sa mida y, sch’x crescha per 1? Quai è m.',
    'fn.equation.hint.point': 'La pendenza enconuschas ti. Mett en il punct per chattar q.',
    'fn.equation.hint.insert': 'Schlia {eq}.',
    'fn.equation.hint.two-points': 'Quinta l’emprim la pendenza ord ils dus puncts.',
    'fn.equation.hint.then-q': 'Mett lura in punct en y = mx + q e chatta q.',
    'fn.equation.hint.story-q.taxi': 'Quant custa il viadi tar 0 km? Quai è q.',
    'fn.equation.hint.story-q.candle': 'Quant auta è la chandaila al cumenzament? Quai è q.',
    'fn.equation.hint.story-q.savings': 'Quant has ti al cumenzament? Quai è q.',
    'fn.equation.hint.story-m.taxi': 'Per quant crescha il pretsch per kilometer? Quai è m.',
    'fn.equation.hint.story-m.candle':
      'Per quant sa mida l’autezza per ura? Daventar pli curt vul dir: m è negativ.',
    'fn.equation.hint.story-m.savings': 'Per quant crescha tia summa per emna? Quai è m.',
    'fn.equation.feedback.m-q-swapped':
      'Il dumber avant x è la pendenza m, il dumber sulet è q. Cuntrolla: La lingia va tras {p}.',
    'fn.equation.feedback.q-sign': 'Fa attenziun al segn da q: La lingia taglia l’axa y tar {q}.',
    'fn.equation.feedback.point-as-q':
      '{y1} è la valur y tar x = {x1}, betg tar x = 0. Tia equaziun dat tar x = {x1} la valur {wrong}.',
    'fn.equation.lesson.table':
      'Guarda la retscha dals y: Ella crescha per 3, sch’x crescha per 1. Quest 3 è la pendenza. Tar x = 0 è y = 2: Là cumenza la lingia sin l’axa y. Pia {eq}.',
    'fn.equation.lesson.check':
      'Fa adina il cuntrol cun in ulteriur punct: {calc} correspunda a la tabella.',
    'fn.equation.lesson.story':
      'In taxi custa Fr. 6.– per entrar e Fr. 3.50 per kilometer. Quai è {eq}: q è il pretsch da partenza, m il pretsch per kilometer.',
    'fn.equation.lesson.graph':
      'En il grafic è q il punct sin l’axa y, ed m di quant ch’i va ensi per mintga pass a dretga. Qua: {eq}.',
    'fn.equation.lesson.practice': 'Ussa ti: Determinescha l’equaziun.',
    'fn.linear.summary.h-function': 'Funcziuns',
    'fn.linear.summary.function':
      'Ina funcziun attribuescha a mintga x exactamain in y. Ins po la dar sco regla, sco tabella da valurs, sco grafic u sco equaziun.',
    'fn.linear.summary.linear':
      'Ina funcziun è lineara, sche ses grafic è ina lingia dretga. Sia equaziun ha la furma:',
    'fn.linear.summary.h-table': 'Tabella da valurs',
    'fn.linear.summary.table':
      'Mett las valurs x en la regla, dumbers negativs en parentesas. Sch’x crescha per 1, sa mida y adina per la medema quantitad: per m.',
    'fn.linear.summary.h-graph': 'Grafic, pendenza ed intersecziun cun l’axa y',
    'fn.linear.summary.graph':
      'Per leger vas ti sin l’axa x tar la valur x, verticalmain fin tar la lingia ed orizontalmain fin tar l’axa y. Legia ils dumbers sin las axas, betg ils quadrats.',
    'fn.linear.summary.picture':
      'La lingia {eq}: Ella taglia l’axa y tar q = 1. In pass a dretga, 2 ensi: m = 2.',
    'fn.linear.summary.slope':
      'Pendenza m = ensi : a dretga en il triangul da pendenza. m > 0: creschenta, m < 0: sbassanta, m = 0: constanta.',
    'fn.linear.summary.h-equation': 'Equaziun da la lingia',
    'fn.linear.summary.equation':
      'Tras dus puncts: l’emprim m ord las differenzas, lura metter en in punct e quintar q. Cuntrol cun l’auter punct.',
    'fn.linear.summary.word.function': 'funcziun',
    'fn.linear.summary.word.function.meaning': 'regla che attribuescha a mintga x exactamain in y',
    'fn.linear.summary.word.table': 'tabella da valurs',
    'fn.linear.summary.word.table.meaning': 'tabella cun valurs x e las valurs y correspundentas',
    'fn.linear.summary.word.graph': 'grafic',
    'fn.linear.summary.word.graph.meaning':
      'tut ils puncts (x|y) d’ina funcziun en il sistem da coordinatas',
    'fn.linear.summary.word.slope': 'pendenza m',
    'fn.linear.summary.word.slope.meaning': 'per quant che y sa mida, sch’x crescha per 1',
    'fn.linear.summary.word.intercept': 'intersecziun q cun l’axa y',
    'fn.linear.summary.word.intercept.meaning':
      'la valur y tar x = 0, nua che la lingia taglia l’axa y',
    'fn.linear.summary.word.triangle': 'triangul da pendenza',
    'fn.linear.summary.word.triangle.meaning':
      'triangul vi da la lingia: a dretga, lura ensi u engiu',
    'fn.linear.summary.word.equation': 'equaziun da la lingia',
    'fn.linear.summary.word.equation.meaning': 'y = mx + q cun ils dumbers da la lingia',
    'fn.use.phone-plans.who': 'Ina giuvenila cumpareglia abunaments da telefonin',
    'fn.use.phone-plans.said':
      'L’abunament A custa Fr. 10.– il mais e Fr. 5.– per GB: {a}. L’abunament B custa Fr. 25.– e Fr. 2.– per GB: {b}. Tar 5 GB custan omadus tuttina bler; tgi che dovra dapli, paja main cun B. Ils pretschs èn in exempel.',
    'fn.use.phone-plans.gb': 'Datas per mais en GB',
    'fn.use.phone-plans.a': 'Abunament A',
    'fn.use.phone-plans.b': 'Abunament B',
    'fn.use.taxi.who': 'Cun il taxi a chasa suenter in concert',
    'fn.use.taxi.said':
      'Ina tariffa d’exempel: Fr. 6.– taxa da basa e Fr. 3.50 per kilometer, pia {eq}. 8 km custan lura Fr. 34.–. Las tariffas veras èn differentas da citad a citad.',
    'fn.use.taxi.km': 'Distanza en km',
    'fn.use.taxi.price': 'Pretsch',
    'fn.use.electrician.who': 'Ina installatura electricista EFZ',
    'fn.use.electrician.said':
      'Per ina offerta quinta ella in viadi fix ed ina tariffa per ura, per exempel Fr. 60.– e Fr. 95.– per ura: {eq}. q è il viadi, m la tariffa per ura.',
    'fn.use.electrician.hours': 'Temp da lavur en uras',
    'fn.use.electrician.offer': 'Offerta',
    'fn.use.basin.who': 'In spezialist per il manteniment d’edifizis EFZ',
    'fn.use.basin.said':
      'El lascha svidar in bassin. L’aua è 2 m auta e sa sbassa per 0.25 m per ura: {eq}. Suenter 8 uras è il bassin vid.',
    'fn.use.basin.hours': 'Temp en uras',
    'fn.use.basin.level': 'Nivel da l’aua',
    'fn.use.road-gradient.who': 'Ina inschiniera da construcziun',
    'fn.use.road-gradient.said':
      'Ina via va ensi 8 m sin 100 m. La pendenza è {m} = {value}; sin il signal stat 8 %. La pendenza en pertschient è m giada 100.',
  },
}
