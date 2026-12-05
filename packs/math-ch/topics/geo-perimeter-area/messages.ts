/**
 * Messages of geo.perimeter-area (vocabulary: theory.md section 9), in all five locales.
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'geo.perimeter-area.qty': `{v}${NBSP}{unit, select, cm {cm} m {m} cm2 {cm²} other {m²}}`,
    'geo.perimeter-area.qty.spoken':
      '{v} {unit, select, cm {Zentimeter} m {Meter} cm2 {Quadratzentimeter} other {Quadratmeter}}',
    'geo.perimeter-area.unit': '{unit, select, cm {cm} m {m} cm2 {cm²} other {m²}}',
    'geo.perimeter-area.figure': 'Figur {name}',

    'geo.perimeter.grid.prompt': 'Ein Häuschen ist 1 cm lang. Wie lang ist der Umfang der Figur?',
    'geo.perimeter.grid.prompt.largest': 'Welche Figur hat den grössten Umfang?',
    'geo.perimeter.grid.step.each': 'Bestimme den Umfang jeder Figur: Zähle die Striche rundherum.',
    'geo.perimeter.grid.step.figure': 'Figur {name}: {eq}. Der Umfang ist {u}.',
    'geo.perimeter.grid.step.largest': 'Figur {name} hat den grössten Umfang.',
    'geo.perimeter.grid.step.walk':
      'Geh auf den Linien einmal um die Figur herum. Die Figur hat {k} Seiten.',
    'geo.perimeter.grid.step.sides': 'Zähle die Striche jeder Seite und addiere: {eq}',
    'geo.perimeter.grid.step.result': 'Der Umfang ist {u}.',
    'geo.perimeter.grid.hint.lines':
      'Der Umfang ist der Weg auf den Linien rund um die Figur. Zähle die Striche, nicht die Häuschen.',
    'geo.perimeter.grid.hint.each': 'Zähle bei jeder Figur die Striche rundherum.',
    'geo.perimeter.grid.hint.sides':
      'Die Figur hat {k} Seiten. Zähle die Striche jeder Seite und addiere.',
    'geo.perimeter.grid.feedback.border-squares':
      'Du hast die Häuschen am Rand gezählt. Der Umfang ist der Weg auf den Linien: Zähle die Striche.',
    'geo.perimeter.grid.feedback.area-instead':
      'Du hast die Häuschen innen gezählt, das ist die Fläche. Der Umfang ist der Zaun rundherum: Zähle die Striche.',

    'geo.area.grid.prompt': 'Ein Häuschen ist 1 cm². Wie gross ist die Fläche der Figur?',
    'geo.area.grid.prompt.largest': 'Welche Figur hat die grösste Fläche?',
    'geo.area.grid.step.columns': 'Zähle die Häuschen Spalte für Spalte: {eq}',
    'geo.area.grid.step.result': 'Die Fläche ist {a}.',
    'geo.area.grid.step.rows': 'Die Figur hat {rows} Reihen mit je {per} Häuschen.',
    'geo.area.grid.step.multiply': 'Rechne Reihen mal Häuschen pro Reihe: {eq}',
    'geo.area.grid.step.full': 'Zähle zuerst die ganzen Häuschen: {full}.',
    'geo.area.grid.step.halves':
      'Dazu kommen {halves} halbe Häuschen. Zwei halbe sind ein ganzes: {halves} halbe sind {whole, plural, one {# ganzes} other {# ganze}}.',
    'geo.area.grid.step.add': 'Zusammen: {eq}. Die Fläche ist {a}.',
    'geo.area.grid.step.figure': 'Figur {name}: {a}.',
    'geo.area.grid.step.same-perimeter':
      'Alle drei Figuren haben den gleichen Umfang, {u}. Die Fläche ist trotzdem verschieden.',
    'geo.area.grid.step.largest': 'Figur {name} hat die grösste Fläche.',
    'geo.area.grid.hint.inside':
      'Die Fläche sind die Häuschen innen. Zähle, was die Figur bedeckt.',
    'geo.area.grid.hint.columns': 'Zähle Spalte für Spalte und addiere.',
    'geo.area.grid.hint.rows': '{rows} Reihen mit je {per} Häuschen.',
    'geo.area.grid.hint.halves': 'Zähle die ganzen und die halben Häuschen getrennt.',
    'geo.area.grid.hint.two-halves': 'Zwei halbe Häuschen sind ein ganzes.',
    'geo.area.grid.hint.each': 'Zähle bei jeder Figur die Häuschen innen.',
    'geo.area.grid.feedback.perimeter-instead':
      'Du hast die Striche rundherum gezählt, das ist der Umfang. Die Fläche sind die Häuschen innen.',
    'geo.area.grid.feedback.half-as-whole':
      'Du hast jedes halbe Häuschen als ganzes gezählt. Zwei halbe sind ein ganzes.',

    'geo.rect.perimeter.prompt.rect': 'Berechne den Umfang des Rechtecks.',
    'geo.rect.perimeter.prompt.square': 'Ein Quadrat hat die Seite {a}. Berechne den Umfang.',
    'geo.rect.perimeter.prompt.missing':
      'Das Rechteck hat den Umfang {u}. Wie lang ist die andere Seite?',
    'geo.rect.perimeter.prompt.fence':
      'Ein Gemüsebeet ist {a} lang und {b} breit. Wie viel Zaun braucht es rundherum?',
    'geo.rect.perimeter.prompt.gate':
      'Ein Garten ist {a} lang und {b} breit. Rundherum kommt ein Zaun, aber 1 m bleibt frei für das Gartentor. Wie lang wird der Zaun?',
    'geo.rect.perimeter.prompt.frame':
      'Ein Bild ist {a} breit und {b} hoch. Rundherum kommt eine Holzleiste. Wie lang ist die Leiste?',
    'geo.rect.perimeter.prompt.hall':
      'Eine Turnhalle ist {a} lang und {b} breit. Du läufst einmal der Wand entlang rundherum. Wie weit läufst du?',
    'geo.rect.perimeter.step.four':
      'Ein Rechteck hat vier Seiten: zweimal die Länge und zweimal die Breite.',
    'geo.rect.perimeter.step.square': 'Ein Quadrat hat vier gleich lange Seiten.',
    'geo.rect.perimeter.step.add': 'Addiere alle vier Seiten: {eq}. Kürzer: {eq2}.',
    'geo.rect.perimeter.step.gate': 'Ohne das Tor: {eq}.',
    'geo.rect.perimeter.step.result': 'Der Umfang ist {u}.',
    'geo.rect.perimeter.step.result-fence': 'Der Zaun ist {u} lang.',
    'geo.rect.perimeter.step.halve':
      'Im Umfang stecken zwei Längen und zwei Breiten. Die Hälfte ist eine Länge plus eine Breite: {eq}.',
    'geo.rect.perimeter.step.subtract': 'Ziehe die bekannte Seite ab: {eq}.',
    'geo.rect.perimeter.step.side': 'Die andere Seite ist {b} lang.',
    'geo.rect.perimeter.hint.walk': 'Geh einmal rund um das Rechteck. Wie viele Seiten hat es?',
    'geo.rect.perimeter.hint.sides': 'Zwei Seiten sind {a} lang, zwei Seiten sind {b} lang.',
    'geo.rect.perimeter.hint.square': 'Alle vier Seiten sind {a} lang.',
    'geo.rect.perimeter.hint.two-each': 'Im Umfang stecken zwei Längen und zwei Breiten.',
    'geo.rect.perimeter.hint.halve': 'Die Hälfte von {u} ist eine Länge plus eine Breite.',
    'geo.rect.perimeter.feedback.two-sides':
      'Du hast nur zwei Seiten addiert. Das Rechteck hat vier Seiten: Geh einmal rundherum.',
    'geo.rect.perimeter.feedback.product':
      'Du hast multipliziert, das gibt die Fläche. Der Umfang ist eine Länge: Addiere die Seiten.',
    'geo.rect.perimeter.feedback.missing-not-halved':
      'Nach dem Abziehen bleiben zwei gesuchte Seiten übrig, nicht eine. Teile den Rest noch durch 2.',

    'geo.rect.area.prompt.rect': 'Berechne die Fläche des Rechtecks.',
    'geo.rect.area.prompt.missing':
      'Das Rechteck hat die Fläche {A}. Wie lang ist die andere Seite?',
    'geo.rect.area.prompt.square-side': 'Ein Quadrat hat die Fläche {A}. Wie lang ist eine Seite?',
    'geo.rect.area.prompt.room':
      'Ein Zimmer ist {a} lang und {b} breit. Wie viel Parkett braucht es für den Boden?',
    'geo.rect.area.prompt.lawn':
      'Ein Rasen ist {a} lang und {b} breit. Wie gross ist die Rasenfläche?',
    'geo.rect.area.prompt.poster':
      'Ein Plakat ist {a} breit und {b} hoch. Wie gross ist seine Fläche?',
    'geo.rect.area.step.rows':
      'In das Rechteck {rows, plural, one {passt # Reihe} other {passen # Reihen}} mit je {per} Quadraten von 1 {unit, select, cm2 {cm²} other {m²}}.',
    'geo.rect.area.step.rows.spoken':
      'In das Rechteck {rows, plural, one {passt # Reihe} other {passen # Reihen}} mit je {per} Quadraten von 1 {unit, select, cm2 {Quadratzentimeter} other {Quadratmeter}}.',
    'geo.rect.area.step.multiply': 'Fläche = Länge mal Breite: {eq}.',
    'geo.rect.area.step.result': 'Die Fläche ist {A}.',
    'geo.rect.area.step.missing': 'Fläche = Länge mal Breite. Also: {a} mal wie viel gibt {A}?',
    'geo.rect.area.step.divide': 'Rechne umgekehrt: {eq}.',
    'geo.rect.area.step.side': 'Die Seite ist {b} lang.',
    'geo.rect.area.step.square':
      'Beim Quadrat sind beide Seiten gleich lang. Welche Zahl mal sich selbst gibt {A}?',
    'geo.rect.area.step.square-check': 'Es ist {eq}.',
    'geo.rect.area.hint.inverse': 'Fläche = Länge mal Breite. Rechne umgekehrt.',
    'geo.rect.area.hint.times': '{a} mal wie viel gibt {A}?',
    'geo.rect.area.hint.square': 'Beide Seiten des Quadrats sind gleich lang.',
    'geo.rect.area.hint.square-times': 'Welche Zahl mal sich selbst gibt {A}?',
    'geo.rect.area.hint.lawn':
      'Die Fläche ist der Rasen, nicht der Zaun: Wie viele Quadrate passen hinein?',
    'geo.rect.area.hint.rows':
      '{rows, plural, one {# Reihe} other {# Reihen}} mit je {per} Quadraten.',
    'geo.rect.area.feedback.sum':
      'Du hast die Seiten addiert. Für die Fläche multiplizierst du: Reihen mal Quadrate pro Reihe.',
    'geo.rect.area.feedback.perimeter-instead':
      'Das ist der Umfang, der Zaun rundherum. Die Fläche ist der Rasen innen: Länge mal Breite.',
    'geo.rect.area.feedback.missing-subtract':
      'Du hast subtrahiert. Die Fläche ist ein Produkt: {a} mal wie viel gibt {A}?',

    'geo.area.composite.prompt.area':
      'Berechne die Fläche der Figur. Alle Seiten stehen rechtwinklig aufeinander.',
    'geo.area.composite.prompt.perimeter':
      'Berechne den Umfang der Figur. Alle Seiten stehen rechtwinklig aufeinander.',
    'geo.area.composite.prompt.wall':
      'Eine Malerin streicht eine Wand, aber nicht das Fenster. Wie gross ist die Fläche zum Streichen?',
    'geo.area.composite.prompt.lawn':
      'In einem Rasen liegt ein Teich. Wie gross ist die Rasenfläche ohne den Teich?',
    'geo.area.composite.step.whole': 'Die ganze Fläche: {eq}.',
    'geo.area.composite.step.hole-wall': 'Das Fenster: {eq}.',
    'geo.area.composite.step.hole-lawn': 'Der Teich: {eq}.',
    'geo.area.composite.step.subtract': 'Ziehe ab: {eq}. Die Fläche ist {A}.',
    'geo.area.composite.step.missing':
      'Gegenüberliegende Seiten sind zusammen gleich lang. Die fehlende Seite: {eq}.',
    'geo.area.composite.step.missing-2': 'Ebenso: {eq}.',
    'geo.area.composite.step.missing-notch':
      'Die beiden Seiten der Einbuchtung sind gleich lang: {s}.',
    'geo.area.composite.step.missing-left': 'Die linke Seite ist so lang wie die rechte: {s}.',
    'geo.area.composite.step.all-sides': 'Addiere alle {k} Seiten: {eq}.',
    'geo.area.composite.step.perimeter': 'Der Umfang ist {u}.',
    'geo.area.composite.step.split': 'Zerlege die Figur mit einer Linie in zwei Rechtecke.',
    'geo.area.composite.step.part-bottom': 'Das untere Rechteck: {eq}.',
    'geo.area.composite.step.part-top': 'Das obere Rechteck: {eq}.',
    'geo.area.composite.step.add': 'Zusammen: {eq}. Die Fläche ist {A}.',
    'geo.area.composite.hint.split': 'Zerlege die Figur in zwei Rechtecke.',
    'geo.area.composite.hint.cut':
      'Zieh eine Linie dort, wo die Figur schmaler wird. Rechne jedes Rechteck für sich.',
    'geo.area.composite.hint.opposite':
      'Gegenüberliegende Seiten sind zusammen gleich lang. So findest du die fehlenden Seiten.',
    'geo.area.composite.hint.complete':
      'Rechne zuerst die ganze Fläche, als ob nichts fehlen würde.',
    'geo.area.composite.hint.subtract': 'Ziehe dann das Stück ab, das fehlt.',
    'geo.area.composite.hint.count-sides':
      'Die Figur hat {k} Seiten. Alle gehören zum Umfang, auch die ohne Zahl.',
    'geo.area.composite.feedback.enclosing':
      'Das ist die Fläche des ganzen Rechtecks. Ein Stück fehlt: Ziehe es ab.',
    'geo.area.composite.feedback.overlap-twice':
      'Ein Stück hast du zweimal gezählt. Zerlege die Figur mit einer einzigen Linie, dann überlappen sich die Teile nicht.',
    'geo.area.composite.feedback.labelled-only':
      'Du hast nur die Seiten mit Zahl addiert. Rechne zuerst die fehlenden Seiten aus und addiere dann alle.',

    'geo.triangle.area.prompt.right':
      'Ein Häuschen ist 1 cm lang. Berechne die Fläche des rechtwinkligen Dreiecks.',
    'geo.triangle.area.prompt.triangle': 'Berechne die Fläche des Dreiecks.',
    'geo.triangle.area.prompt.parallelogram': 'Berechne die Fläche des Parallelogramms.',
    'geo.triangle.area.prompt.missing-h-triangle':
      'Das Dreieck hat die Fläche {A}. Wie lang ist die Höhe?',
    'geo.triangle.area.prompt.missing-g-triangle':
      'Das Dreieck hat die Fläche {A}. Wie lang ist die Grundseite?',
    'geo.triangle.area.prompt.missing-h-parallelogram':
      'Das Parallelogramm hat die Fläche {A}. Wie lang ist die Höhe?',
    'geo.triangle.area.prompt.missing-g-parallelogram':
      'Das Parallelogramm hat die Fläche {A}. Wie lang ist die Grundseite?',
    'geo.triangle.area.step.legs':
      'Die beiden Seiten am rechten Winkel sind Grundseite und Höhe: g = {g}, h = {h}. Das Dreieck ist die Hälfte des Rechtecks.',
    'geo.triangle.area.step.base-height':
      'Grundseite g = {g}, Höhe h = {h}. Die Höhe steht rechtwinklig auf der Grundseite.',
    'geo.triangle.area.step.not-slant': 'Die schräge Seite ({s}) brauchst du nicht.',
    'geo.triangle.area.step.outside':
      'Die Höhe liegt hier ausserhalb des Dreiecks. Sie gilt trotzdem.',
    'geo.triangle.area.step.half': 'Das Rechteck g mal h: {eq}.',
    'geo.triangle.area.step.result': 'Das Dreieck ist die Hälfte davon: {eq}. Die Fläche ist {A}.',
    'geo.triangle.area.step.move':
      'Schneide links ein Dreieck ab und lege es rechts an. So entsteht ein Rechteck g mal h. Die schräge Seite ({s}) zählt nicht.',
    'geo.triangle.area.step.parallelogram-area': 'Fläche = g mal h: {eq}. Die Fläche ist {A}.',
    'geo.triangle.area.step.double':
      'Das Dreieck ist die Hälfte des Rechtecks g mal h. Das Rechteck ist doppelt so gross: {eq}.',
    'geo.triangle.area.step.parallelogram-formula': 'Beim Parallelogramm ist die Fläche g mal h.',
    'geo.triangle.area.step.divide-h': 'Rechne umgekehrt: {eq}.',
    'geo.triangle.area.step.divide-g': 'Rechne umgekehrt: {eq}.',
    'geo.triangle.area.step.result-h': 'Die Höhe ist {x}.',
    'geo.triangle.area.step.result-g': 'Die Grundseite ist {x}.',
    'geo.triangle.area.hint.half': 'Das Dreieck ist die Hälfte eines Rechtecks.',
    'geo.triangle.area.hint.legs': 'Zähle die Häuschen der beiden Seiten am rechten Winkel.',
    'geo.triangle.area.hint.height':
      'Nimm die Höhe: die gestrichelte Linie mit dem rechten Winkel, nicht die schräge Seite.',
    'geo.triangle.area.hint.parallelogram':
      'Schneide ein Dreieck ab und lege es auf die andere Seite: Es entsteht ein Rechteck.',
    'geo.triangle.area.hint.formula': 'Fläche = g mal h durch 2.',
    'geo.triangle.area.hint.double': 'Verdopple zuerst die Fläche: Das ist g mal h.',
    'geo.triangle.area.hint.inverse': 'Fläche = g mal h. Rechne umgekehrt.',
    'geo.triangle.area.feedback.no-half':
      'Das ist das ganze Rechteck g mal h. Das Dreieck ist nur die Hälfte davon.',
    'geo.triangle.area.feedback.no-half-missing':
      'Das Dreieck ist nur die Hälfte des Rechtecks g mal h. Verdopple zuerst die Fläche.',
    'geo.triangle.area.feedback.slant-side':
      'Du hast die schräge Seite genommen. Die Höhe steht rechtwinklig auf der Grundseite: Nimm die gestrichelte Linie.',
    'geo.triangle.area.feedback.parallelogram-halved':
      'Das Parallelogramm ist kein Dreieck. Schneide ab und lege um: Es wird ein ganzes Rechteck g mal h, nicht die Hälfte.',
    'geo.triangle.area.feedback.parallelogram-halved-missing':
      'Beim Parallelogramm ist die Fläche g mal h, ohne Halbieren. Rechne umgekehrt mit g mal h.',
    'geo.triangle.area.feedback.parallelogram-sides':
      'Du hast die zwei Seiten multipliziert. Beim Parallelogramm brauchst du die Höhe, nicht die schräge Seite.',

    'geo.perimeter-area.lesson.walk':
      'Der Umfang ist der Weg einmal rund um die Figur, wie ein Zaun um einen Garten. Du gehst auf den Linien und zählst die Striche.',
    'geo.perimeter-area.lesson.walk-count':
      'Beim Rechteck mit 5 und 3 Häuschen: {eq}. Der Umfang ist 16 cm. Markiere die Ecke, wo du startest.',
    'geo.perimeter-area.lesson.cover':
      'Die Fläche sagt, wie viel Platz die Figur bedeckt, wie Platten auf einem Boden. Du zählst die Häuschen innen. Ein Häuschen ist 1 cm².',
    'geo.perimeter-area.lesson.halves':
      'Manche Häuschen sind nur halb in der Figur. Zwei halbe Häuschen ergeben ein ganzes.',
    'geo.perimeter-area.lesson.fence':
      'Ein Rechteck hat zwei lange und zwei kurze Seiten. Für den Umfang addierst du alle vier: {eq}. Kürzer: {eq2}. Die Zeichnung ist nicht massstabgetreu: Rechne mit den Zahlen.',
    'geo.perimeter-area.lesson.rows':
      'In das Rechteck passen 4 Reihen mit je 7 Häuschen. Das sind {eq} Häuschen, also 28 cm².',
    'geo.perimeter-area.lesson.formula':
      'Du musst nicht jedes Häuschen zählen: Fläche = Länge mal Breite, kurz A = a · b. Die Einheit ist cm² oder m².',
    'geo.perimeter-area.lesson.formula.spoken':
      'Du musst nicht jedes Häuschen zählen: Fläche gleich Länge mal Breite. Die Einheit ist Quadratzentimeter oder Quadratmeter.',
    'geo.perimeter-area.lesson.fence-lawn':
      'Der Umfang ist der Zaun um den Garten, die Fläche ist der Rasen darin. Beim Rechteck 7 cm mal 4 cm ist der Zaun 22 cm lang, der Rasen 28 cm² gross.',
    'geo.perimeter-area.lesson.same-perimeter':
      'Beide Rechtecke haben den Umfang 16 cm. Das lange hat 12 cm² Fläche, das Quadrat 16 cm². Gleicher Umfang heisst nicht gleiche Fläche.',
    'geo.perimeter-area.lesson.split':
      'Eine L-Form zerlegst du mit einer Linie in zwei Rechtecke. Rechne beide Flächen und addiere.',
    'geo.perimeter-area.lesson.complete':
      'Fehlt ein Stück, ergänzt du die Figur zum grossen Rechteck. Rechne das grosse Rechteck und ziehe das fehlende Stück ab.',
    'geo.perimeter-area.lesson.cut':
      'Beim Parallelogramm schneidest du links ein Dreieck ab und legst es rechts an. Es entsteht ein Rechteck mit Grundseite g und Höhe h. Also: Fläche = g mal h.',
    'geo.perimeter-area.lesson.two-triangles':
      'Zwei gleiche Dreiecke legen ein Parallelogramm. Ein Dreieck ist also die Hälfte: Fläche = g mal h durch 2.',

    'geo.perimeter-area.summary.h-perimeter': 'Umfang',
    'geo.perimeter-area.summary.perimeter':
      'Der Umfang ist die Länge des Randes: einmal rundherum, alle Seiten addiert. Er ist eine Länge, in cm oder m.',
    'geo.perimeter-area.summary.perimeter-picture':
      'Rechteck 5 cm mal 3 cm: Umfang 16 cm, Fläche 15 cm².',
    'geo.perimeter-area.summary.h-area': 'Fläche',
    'geo.perimeter-area.summary.area':
      'Die Fläche zählt Quadrate: 1 cm² ist ein Quadrat mit 1 cm Seitenlänge. Beim Rechteck: Länge mal Breite, weil a Reihen mit je b Quadraten hineinpassen.',
    'geo.perimeter-area.summary.same-perimeter':
      'Gleicher Umfang (16 cm), verschiedene Fläche: 12 cm² und 16 cm².',
    'geo.perimeter-area.summary.h-composite': 'Zusammengesetzte Figuren',
    'geo.perimeter-area.summary.composite':
      'Zerlegen: in Rechtecke teilen und die Flächen addieren. Ergänzen: zum grossen Rechteck ergänzen und das fehlende Stück abziehen. Für den Umfang zählen nur die Seiten aussen.',
    'geo.perimeter-area.summary.h-triangle': 'Dreieck und Parallelogramm',
    'geo.perimeter-area.summary.triangle':
      'Die Höhe h steht rechtwinklig auf der Grundseite g. Das Dreieck ist die Hälfte des Rechtecks g mal h.',
    'geo.perimeter-area.summary.parallelogram':
      'Beim Parallelogramm schneidest du ein Dreieck ab und legst es um: Es entsteht ein Rechteck g mal h. Die schräge Seite brauchst du nicht.',
    'geo.perimeter-area.summary.triangle-picture':
      'Zwei gleiche Dreiecke ergeben ein Parallelogramm mit derselben Grundseite und Höhe.',
    'geo.perimeter-area.word.perimeter': 'Umfang',
    'geo.perimeter-area.word.perimeter.meaning': 'Die Länge des Weges einmal rund um eine Figur.',
    'geo.perimeter-area.word.area': 'Fläche',
    'geo.perimeter-area.word.area.meaning': 'Wie viel Platz eine Figur bedeckt.',
    'geo.perimeter-area.word.cm2': 'Quadratzentimeter (cm²)',
    'geo.perimeter-area.word.cm2.spoken': 'Quadratzentimeter',
    'geo.perimeter-area.word.cm2.meaning':
      'Ein Quadrat mit 1 cm Seitenlänge. Ebenso: 1 m² ist ein Quadrat mit 1 m Seitenlänge.',
    'geo.perimeter-area.word.base': 'Grundseite',
    'geo.perimeter-area.word.base.meaning': 'Die Seite, auf der die Höhe steht.',
    'geo.perimeter-area.word.height': 'Höhe',
    'geo.perimeter-area.word.height.meaning':
      'Der kürzeste Abstand von der Ecke gegenüber zur Grundseite; sie steht rechtwinklig darauf.',
    'geo.perimeter-area.word.composite': 'zerlegen und ergänzen',
    'geo.perimeter-area.word.composite.meaning':
      'Zwei Wege für zusammengesetzte Figuren: in Teile schneiden oder zum Rechteck ergänzen.',

    'geo.perimeter-area.use.garden.who': 'Eine Familie mit einem Schrebergarten',
    'geo.perimeter-area.use.garden':
      'Das Gemüsebeet ist 6 m lang und 4 m breit. Für den Zaun braucht es den Umfang, 20 m Draht. Für den Rasensamen daneben zählt die Fläche, beim Beet wären es 24 m².',
    'geo.perimeter-area.use.garden.slider': 'Länge des Beets (m)',
    'geo.perimeter-area.use.garden.fence': 'Zaun',
    'geo.perimeter-area.use.garden.area': 'Fläche',
    'geo.perimeter-area.use.parquet.who': 'Bodenlegerin EFZ',
    'geo.perimeter-area.use.parquet':
      'Sie bestellt Parkett für ein Zimmer von 5 m mal 4 m, also 20 m². Sie bestellt etwas mehr, weil beim Zuschneiden Reste entstehen (Verschnitt).',
    'geo.perimeter-area.use.parquet.slider': 'Länge des Zimmers (m), Breite 4 m',
    'geo.perimeter-area.use.parquet.area': 'Bodenfläche',
    'geo.perimeter-area.use.paint.who': 'Maler EFZ',
    'geo.perimeter-area.use.paint':
      'Eine Wand ist 5 m breit und 2.5 m hoch, also 12.5 m². Das Fenster misst 1.5 m mal 1.2 m, also 1.8 m². Gestrichen werden 12.5 − 1.8 = 10.7 m². Danach richtet sich die Menge Farbe.',
    'geo.perimeter-area.use.lawn.who': 'Landschaftsgärtnerin EFZ',
    'geo.perimeter-area.use.lawn':
      'Sie plant einen Rasen in L-Form: 12 m mal 8 m, ohne eine Ecke von 4 m mal 3 m. Die Rollrasen decken 96 − 12 = 84 m². Für die Randsteine zählt der Umfang: 40 m.',
    'geo.perimeter-area.use.gable.who': 'Zimmermann EFZ',
    'geo.perimeter-area.use.gable':
      'Der Giebel eines Hauses ist ein Dreieck mit 9 m Grundseite und 4 m Höhe. Für die Holzverkleidung rechnet er 9 mal 4 durch 2 = 18 m².',
    'geo.perimeter-area.use.gable.slider': 'Höhe des Giebels (m)',
    'geo.perimeter-area.use.gable.area': 'Giebelfläche',
  },
  'fr-CH': {
    'geo.perimeter-area.qty': `{v}${NBSP}{unit, select, cm {cm} m {m} cm2 {cm²} other {m²}}`,
    'geo.perimeter-area.qty.spoken':
      '{v} {unit, select, cm {centimètres} m {mètres} cm2 {centimètres carrés} other {mètres carrés}}',
    'geo.perimeter-area.unit': '{unit, select, cm {cm} m {m} cm2 {cm²} other {m²}}',
    'geo.perimeter-area.figure': 'Figure {name}',

    'geo.perimeter.grid.prompt': `Un carreau mesure 1 cm de côté. Quelle est la longueur du périmètre de la figure${NNBSP}?`,
    'geo.perimeter.grid.prompt.largest': `Quelle figure a le plus grand périmètre${NNBSP}?`,
    'geo.perimeter.grid.step.each': `Trouve le périmètre de chaque figure${NBSP}: compte les segments tout autour.`,
    'geo.perimeter.grid.step.figure': `Figure {name}${NBSP}: {eq}. Le périmètre est de {u}.`,
    'geo.perimeter.grid.step.largest': 'La figure {name} a le plus grand périmètre.',
    'geo.perimeter.grid.step.walk':
      'Fais une fois le tour de la figure sur les lignes. La figure a {k} côtés.',
    'geo.perimeter.grid.step.sides': `Compte les segments de chaque côté et additionne${NBSP}: {eq}`,
    'geo.perimeter.grid.step.result': 'Le périmètre est de {u}.',
    'geo.perimeter.grid.hint.lines':
      'Le périmètre est le chemin sur les lignes autour de la figure. Compte les segments, pas les carreaux.',
    'geo.perimeter.grid.hint.each': 'Pour chaque figure, compte les segments tout autour.',
    'geo.perimeter.grid.hint.sides':
      'La figure a {k} côtés. Compte les segments de chaque côté et additionne.',
    'geo.perimeter.grid.feedback.border-squares': `Tu as compté les carreaux du bord. Le périmètre est le chemin sur les lignes${NBSP}: compte les segments.`,
    'geo.perimeter.grid.feedback.area-instead': `Tu as compté les carreaux à l’intérieur, c’est l’aire. Le périmètre est la clôture tout autour${NBSP}: compte les segments.`,

    'geo.area.grid.prompt': `Un carreau mesure 1 cm². Quelle est l’aire de la figure${NNBSP}?`,
    'geo.area.grid.prompt.largest': `Quelle figure a la plus grande aire${NNBSP}?`,
    'geo.area.grid.step.columns': `Compte les carreaux colonne par colonne${NBSP}: {eq}`,
    'geo.area.grid.step.result': 'L’aire est de {a}.',
    'geo.area.grid.step.rows': 'La figure a {rows} rangées de {per} carreaux.',
    'geo.area.grid.step.multiply': `Calcule rangées fois carreaux par rangée${NBSP}: {eq}`,
    'geo.area.grid.step.full': `Compte d’abord les carreaux entiers${NBSP}: {full}.`,
    'geo.area.grid.step.halves': `Il y a encore {halves} demi-carreaux. Deux demis font un entier${NBSP}: {halves} demis font {whole, plural, one {# entier} other {# entiers}}.`,
    'geo.area.grid.step.add': `Ensemble${NBSP}: {eq}. L’aire est de {a}.`,
    'geo.area.grid.step.figure': `Figure {name}${NBSP}: {a}.`,
    'geo.area.grid.step.same-perimeter':
      'Les trois figures ont le même périmètre, {u}. Leur aire est pourtant différente.',
    'geo.area.grid.step.largest': 'La figure {name} a la plus grande aire.',
    'geo.area.grid.hint.inside':
      'L’aire, ce sont les carreaux à l’intérieur. Compte ce que la figure recouvre.',
    'geo.area.grid.hint.columns': 'Compte colonne par colonne et additionne.',
    'geo.area.grid.hint.rows': '{rows} rangées de {per} carreaux.',
    'geo.area.grid.hint.halves': 'Compte séparément les carreaux entiers et les demi-carreaux.',
    'geo.area.grid.hint.two-halves': 'Deux demi-carreaux font un carreau entier.',
    'geo.area.grid.hint.each': 'Pour chaque figure, compte les carreaux à l’intérieur.',
    'geo.area.grid.feedback.perimeter-instead':
      'Tu as compté les segments tout autour, c’est le périmètre. L’aire, ce sont les carreaux à l’intérieur.',
    'geo.area.grid.feedback.half-as-whole':
      'Tu as compté chaque demi-carreau comme un entier. Deux demis font un entier.',

    'geo.rect.perimeter.prompt.rect': 'Calcule le périmètre du rectangle.',
    'geo.rect.perimeter.prompt.square': 'Un carré a des côtés de {a}. Calcule son périmètre.',
    'geo.rect.perimeter.prompt.missing': `Le rectangle a un périmètre de {u}. Quelle est la longueur de l’autre côté${NNBSP}?`,
    'geo.rect.perimeter.prompt.fence': `Un potager mesure {a} de long et {b} de large. Combien de clôture faut-il tout autour${NNBSP}?`,
    'geo.rect.perimeter.prompt.gate': `Un jardin mesure {a} de long et {b} de large. On met une clôture tout autour, mais 1 m reste libre pour le portail. Quelle est la longueur de la clôture${NNBSP}?`,
    'geo.rect.perimeter.prompt.frame': `Un tableau mesure {a} de large et {b} de haut. On met une baguette en bois tout autour. Quelle est la longueur de la baguette${NNBSP}?`,
    'geo.rect.perimeter.prompt.hall': `Une salle de gym mesure {a} de long et {b} de large. Tu en fais une fois le tour le long des murs. Quelle distance parcours-tu${NNBSP}?`,
    'geo.rect.perimeter.step.four': `Un rectangle a quatre côtés${NBSP}: deux fois la longueur et deux fois la largeur.`,
    'geo.rect.perimeter.step.square': 'Un carré a quatre côtés de même longueur.',
    'geo.rect.perimeter.step.add': `Additionne les quatre côtés${NBSP}: {eq}. Plus court${NBSP}: {eq2}.`,
    'geo.rect.perimeter.step.gate': `Sans le portail${NBSP}: {eq}.`,
    'geo.rect.perimeter.step.result': 'Le périmètre est de {u}.',
    'geo.rect.perimeter.step.result-fence': 'La clôture mesure {u}.',
    'geo.rect.perimeter.step.halve': `Le périmètre contient deux longueurs et deux largeurs. La moitié, c’est une longueur plus une largeur${NBSP}: {eq}.`,
    'geo.rect.perimeter.step.subtract': `Enlève le côté connu${NBSP}: {eq}.`,
    'geo.rect.perimeter.step.side': 'L’autre côté mesure {b}.',
    'geo.rect.perimeter.hint.walk': `Fais une fois le tour du rectangle. Combien de côtés a-t-il${NNBSP}?`,
    'geo.rect.perimeter.hint.sides': 'Deux côtés mesurent {a}, deux côtés mesurent {b}.',
    'geo.rect.perimeter.hint.square': 'Les quatre côtés mesurent {a}.',
    'geo.rect.perimeter.hint.two-each': 'Le périmètre contient deux longueurs et deux largeurs.',
    'geo.rect.perimeter.hint.halve': 'La moitié de {u}, c’est une longueur plus une largeur.',
    'geo.rect.perimeter.feedback.two-sides': `Tu n’as additionné que deux côtés. Le rectangle a quatre côtés${NBSP}: fais une fois le tour.`,
    'geo.rect.perimeter.feedback.product': `Tu as multiplié, cela donne l’aire. Le périmètre est une longueur${NBSP}: additionne les côtés.`,
    'geo.rect.perimeter.feedback.missing-not-halved':
      'Après la soustraction, il reste deux côtés cherchés, pas un seul. Divise encore le reste par 2.',

    'geo.rect.area.prompt.rect': 'Calcule l’aire du rectangle.',
    'geo.rect.area.prompt.missing': `Le rectangle a une aire de {A}. Quelle est la longueur de l’autre côté${NNBSP}?`,
    'geo.rect.area.prompt.square-side': `Un carré a une aire de {A}. Quelle est la longueur d’un côté${NNBSP}?`,
    'geo.rect.area.prompt.room': `Une chambre mesure {a} de long et {b} de large. Combien de parquet faut-il pour le sol${NNBSP}?`,
    'geo.rect.area.prompt.lawn': `Une pelouse mesure {a} de long et {b} de large. Quelle est l’aire de la pelouse${NNBSP}?`,
    'geo.rect.area.prompt.poster': `Une affiche mesure {a} de large et {b} de haut. Quelle est son aire${NNBSP}?`,
    'geo.rect.area.step.rows':
      'Dans le rectangle, il y a {rows, plural, one {# rangée} other {# rangées}} de {per} carrés de 1 {unit, select, cm2 {cm²} other {m²}}.',
    'geo.rect.area.step.rows.spoken':
      'Dans le rectangle, il y a {rows, plural, one {# rangée} other {# rangées}} de {per} carrés de 1 {unit, select, cm2 {centimètre carré} other {mètre carré}}.',
    'geo.rect.area.step.multiply': `Aire = longueur fois largeur${NBSP}: {eq}.`,
    'geo.rect.area.step.result': 'L’aire est de {A}.',
    'geo.rect.area.step.missing': `Aire = longueur fois largeur. Donc${NBSP}: {a} fois combien donne {A}${NNBSP}?`,
    'geo.rect.area.step.divide': `Calcule à l’envers${NBSP}: {eq}.`,
    'geo.rect.area.step.side': 'Le côté mesure {b}.',
    'geo.rect.area.step.square': `Dans un carré, les deux côtés ont la même longueur. Quel nombre multiplié par lui-même donne {A}${NNBSP}?`,
    'geo.rect.area.step.square-check': `En effet${NBSP}: {eq}.`,
    'geo.rect.area.hint.inverse': 'Aire = longueur fois largeur. Calcule à l’envers.',
    'geo.rect.area.hint.times': `{a} fois combien donne {A}${NNBSP}?`,
    'geo.rect.area.hint.square': 'Les deux côtés du carré ont la même longueur.',
    'geo.rect.area.hint.square-times': `Quel nombre multiplié par lui-même donne {A}${NNBSP}?`,
    'geo.rect.area.hint.lawn': `L’aire, c’est la pelouse, pas la clôture${NBSP}: combien de carrés y entrent${NNBSP}?`,
    'geo.rect.area.hint.rows': '{rows, plural, one {# rangée} other {# rangées}} de {per} carrés.',
    'geo.rect.area.feedback.sum': `Tu as additionné les côtés. Pour l’aire, tu multiplies${NBSP}: rangées fois carrés par rangée.`,
    'geo.rect.area.feedback.perimeter-instead': `C’est le périmètre, la clôture tout autour. L’aire, c’est la pelouse à l’intérieur${NBSP}: longueur fois largeur.`,
    'geo.rect.area.feedback.missing-subtract': `Tu as soustrait. L’aire est un produit${NBSP}: {a} fois combien donne {A}${NNBSP}?`,

    'geo.area.composite.prompt.area':
      'Calcule l’aire de la figure. Tous les côtés forment des angles droits.',
    'geo.area.composite.prompt.perimeter':
      'Calcule le périmètre de la figure. Tous les côtés forment des angles droits.',
    'geo.area.composite.prompt.wall': `Une peintre peint un mur, mais pas la fenêtre. Quelle est l’aire à peindre${NNBSP}?`,
    'geo.area.composite.prompt.lawn': `Il y a un étang dans une pelouse. Quelle est l’aire de la pelouse sans l’étang${NNBSP}?`,
    'geo.area.composite.step.whole': `L’aire entière${NBSP}: {eq}.`,
    'geo.area.composite.step.hole-wall': `La fenêtre${NBSP}: {eq}.`,
    'geo.area.composite.step.hole-lawn': `L’étang${NBSP}: {eq}.`,
    'geo.area.composite.step.subtract': `Soustrais${NBSP}: {eq}. L’aire est de {A}.`,
    'geo.area.composite.step.missing': `Les côtés opposés ont ensemble la même longueur. Le côté manquant${NBSP}: {eq}.`,
    'geo.area.composite.step.missing-2': `De même${NBSP}: {eq}.`,
    'geo.area.composite.step.missing-notch': `Les deux côtés de l’encoche ont la même longueur${NBSP}: {s}.`,
    'geo.area.composite.step.missing-left': `Le côté gauche est aussi long que le côté droit${NBSP}: {s}.`,
    'geo.area.composite.step.all-sides': `Additionne les {k} côtés${NBSP}: {eq}.`,
    'geo.area.composite.step.perimeter': 'Le périmètre est de {u}.',
    'geo.area.composite.step.split': 'Décompose la figure en deux rectangles avec une ligne.',
    'geo.area.composite.step.part-bottom': `Le rectangle du bas${NBSP}: {eq}.`,
    'geo.area.composite.step.part-top': `Le rectangle du haut${NBSP}: {eq}.`,
    'geo.area.composite.step.add': `Ensemble${NBSP}: {eq}. L’aire est de {A}.`,
    'geo.area.composite.hint.split': 'Décompose la figure en deux rectangles.',
    'geo.area.composite.hint.cut':
      'Trace une ligne là où la figure devient plus étroite. Calcule chaque rectangle séparément.',
    'geo.area.composite.hint.opposite':
      'Les côtés opposés ont ensemble la même longueur. Ainsi, tu trouves les côtés manquants.',
    'geo.area.composite.hint.complete':
      'Calcule d’abord l’aire entière, comme s’il ne manquait rien.',
    'geo.area.composite.hint.subtract': 'Soustrais ensuite le morceau qui manque.',
    'geo.area.composite.hint.count-sides':
      'La figure a {k} côtés. Tous font partie du périmètre, même ceux sans nombre.',
    'geo.area.composite.feedback.enclosing': `C’est l’aire du rectangle entier. Il manque un morceau${NBSP}: soustrais-le.`,
    'geo.area.composite.feedback.overlap-twice':
      'Tu as compté un morceau deux fois. Décompose la figure avec une seule ligne, ainsi les parties ne se chevauchent pas.',
    'geo.area.composite.feedback.labelled-only':
      'Tu n’as additionné que les côtés avec un nombre. Calcule d’abord les côtés manquants, puis additionne-les tous.',

    'geo.triangle.area.prompt.right':
      'Un carreau mesure 1 cm de côté. Calcule l’aire du triangle rectangle.',
    'geo.triangle.area.prompt.triangle': 'Calcule l’aire du triangle.',
    'geo.triangle.area.prompt.parallelogram': 'Calcule l’aire du parallélogramme.',
    'geo.triangle.area.prompt.missing-h-triangle': `Le triangle a une aire de {A}. Quelle est la longueur de la hauteur${NNBSP}?`,
    'geo.triangle.area.prompt.missing-g-triangle': `Le triangle a une aire de {A}. Quelle est la longueur de la base${NNBSP}?`,
    'geo.triangle.area.prompt.missing-h-parallelogram': `Le parallélogramme a une aire de {A}. Quelle est la longueur de la hauteur${NNBSP}?`,
    'geo.triangle.area.prompt.missing-g-parallelogram': `Le parallélogramme a une aire de {A}. Quelle est la longueur de la base${NNBSP}?`,
    'geo.triangle.area.step.legs': `Les deux côtés de l’angle droit sont la base et la hauteur${NBSP}: g = {g}, h = {h}. Le triangle est la moitié du rectangle.`,
    'geo.triangle.area.step.base-height':
      'Base g = {g}, hauteur h = {h}. La hauteur est perpendiculaire à la base.',
    'geo.triangle.area.step.not-slant': 'Tu n’as pas besoin du côté oblique ({s}).',
    'geo.triangle.area.step.outside':
      'Ici, la hauteur est à l’extérieur du triangle. Elle compte quand même.',
    'geo.triangle.area.step.half': `Le rectangle g fois h${NBSP}: {eq}.`,
    'geo.triangle.area.step.result': `Le triangle en est la moitié${NBSP}: {eq}. L’aire est de {A}.`,
    'geo.triangle.area.step.move':
      'Coupe un triangle à gauche et pose-le à droite. Tu obtiens un rectangle g fois h. Le côté oblique ({s}) ne compte pas.',
    'geo.triangle.area.step.parallelogram-area': `Aire = g fois h${NBSP}: {eq}. L’aire est de {A}.`,
    'geo.triangle.area.step.double': `Le triangle est la moitié du rectangle g fois h. Le rectangle est deux fois plus grand${NBSP}: {eq}.`,
    'geo.triangle.area.step.parallelogram-formula': 'Pour le parallélogramme, l’aire est g fois h.',
    'geo.triangle.area.step.divide-h': `Calcule à l’envers${NBSP}: {eq}.`,
    'geo.triangle.area.step.divide-g': `Calcule à l’envers${NBSP}: {eq}.`,
    'geo.triangle.area.step.result-h': 'La hauteur mesure {x}.',
    'geo.triangle.area.step.result-g': 'La base mesure {x}.',
    'geo.triangle.area.hint.half': 'Le triangle est la moitié d’un rectangle.',
    'geo.triangle.area.hint.legs': 'Compte les carreaux des deux côtés de l’angle droit.',
    'geo.triangle.area.hint.height': `Prends la hauteur${NBSP}: la ligne pointillée avec l’angle droit, pas le côté oblique.`,
    'geo.triangle.area.hint.parallelogram': `Coupe un triangle et pose-le de l’autre côté${NBSP}: tu obtiens un rectangle.`,
    'geo.triangle.area.hint.formula': 'Aire = g fois h divisé par 2.',
    'geo.triangle.area.hint.double': `Double d’abord l’aire${NBSP}: c’est g fois h.`,
    'geo.triangle.area.hint.inverse': 'Aire = g fois h. Calcule à l’envers.',
    'geo.triangle.area.feedback.no-half':
      'C’est le rectangle entier g fois h. Le triangle n’en est que la moitié.',
    'geo.triangle.area.feedback.no-half-missing':
      'Le triangle n’est que la moitié du rectangle g fois h. Double d’abord l’aire.',
    'geo.triangle.area.feedback.slant-side': `Tu as pris le côté oblique. La hauteur est perpendiculaire à la base${NBSP}: prends la ligne pointillée.`,
    'geo.triangle.area.feedback.parallelogram-halved': `Le parallélogramme n’est pas un triangle. Coupe et déplace${NBSP}: il devient un rectangle entier g fois h, pas la moitié.`,
    'geo.triangle.area.feedback.parallelogram-halved-missing':
      'Pour le parallélogramme, l’aire est g fois h, sans diviser par 2. Calcule à l’envers avec g fois h.',
    'geo.triangle.area.feedback.parallelogram-sides':
      'Tu as multiplié les deux côtés. Pour le parallélogramme, il te faut la hauteur, pas le côté oblique.',

    'geo.perimeter-area.lesson.walk':
      'Le périmètre est le chemin qui fait une fois le tour de la figure, comme une clôture autour d’un jardin. Tu marches sur les lignes et tu comptes les segments.',
    'geo.perimeter-area.lesson.walk-count': `Pour le rectangle de 5 et 3 carreaux${NBSP}: {eq}. Le périmètre est de 16 cm. Marque le coin où tu commences.`,
    'geo.perimeter-area.lesson.cover':
      'L’aire dit combien de place la figure recouvre, comme des dalles sur un sol. Tu comptes les carreaux à l’intérieur. Un carreau mesure 1 cm².',
    'geo.perimeter-area.lesson.halves':
      'Certains carreaux ne sont qu’à moitié dans la figure. Deux demi-carreaux font un carreau entier.',
    'geo.perimeter-area.lesson.fence': `Un rectangle a deux longs côtés et deux courts. Pour le périmètre, tu additionnes les quatre${NBSP}: {eq}. Plus court${NBSP}: {eq2}. Le dessin n’est pas à l’échelle${NBSP}: calcule avec les nombres.`,
    'geo.perimeter-area.lesson.rows':
      'Dans le rectangle, il y a 4 rangées de 7 carreaux. Cela fait {eq} carreaux, donc 28 cm².',
    'geo.perimeter-area.lesson.formula': `Tu n’as pas besoin de compter chaque carreau${NBSP}: aire = longueur fois largeur, en bref A = a · b. L’unité est le cm² ou le m².`,
    'geo.perimeter-area.lesson.formula.spoken': `Tu n’as pas besoin de compter chaque carreau${NBSP}: aire égale longueur fois largeur. L’unité est le centimètre carré ou le mètre carré.`,
    'geo.perimeter-area.lesson.fence-lawn':
      'Le périmètre est la clôture autour du jardin, l’aire est la pelouse à l’intérieur. Pour le rectangle de 7 cm sur 4 cm, la clôture mesure 22 cm et la pelouse 28 cm².',
    'geo.perimeter-area.lesson.same-perimeter':
      'Les deux rectangles ont un périmètre de 16 cm. Le long a une aire de 12 cm², le carré 16 cm². Même périmètre ne veut pas dire même aire.',
    'geo.perimeter-area.lesson.split':
      'Une forme en L se décompose avec une ligne en deux rectangles. Calcule les deux aires et additionne-les.',
    'geo.perimeter-area.lesson.complete':
      'S’il manque un morceau, complète la figure en un grand rectangle. Calcule le grand rectangle et soustrais le morceau qui manque.',
    'geo.perimeter-area.lesson.cut': `Pour le parallélogramme, tu coupes un triangle à gauche et tu le poses à droite. Tu obtiens un rectangle de base g et de hauteur h. Donc${NBSP}: aire = g fois h.`,
    'geo.perimeter-area.lesson.two-triangles': `Deux triangles identiques forment un parallélogramme. Un triangle en est donc la moitié${NBSP}: aire = g fois h divisé par 2.`,

    'geo.perimeter-area.summary.h-perimeter': 'Périmètre',
    'geo.perimeter-area.summary.perimeter': `Le périmètre est la longueur du bord${NBSP}: une fois tout autour, tous les côtés additionnés. C’est une longueur, en cm ou en m.`,
    'geo.perimeter-area.summary.perimeter-picture': `Rectangle de 5 cm sur 3 cm${NBSP}: périmètre 16 cm, aire 15 cm².`,
    'geo.perimeter-area.summary.h-area': 'Aire',
    'geo.perimeter-area.summary.area': `L’aire compte des carrés${NBSP}: 1 cm² est un carré de 1 cm de côté. Pour le rectangle${NBSP}: longueur fois largeur, car a rangées de b carrés y entrent.`,
    'geo.perimeter-area.summary.same-perimeter': `Même périmètre (16 cm), aires différentes${NBSP}: 12 cm² et 16 cm².`,
    'geo.perimeter-area.summary.h-composite': 'Figures composées',
    'geo.perimeter-area.summary.composite': `Décomposer${NBSP}: couper en rectangles et additionner les aires. Compléter${NBSP}: compléter en un grand rectangle et soustraire le morceau qui manque. Pour le périmètre, seuls les côtés extérieurs comptent.`,
    'geo.perimeter-area.summary.h-triangle': 'Triangle et parallélogramme',
    'geo.perimeter-area.summary.triangle':
      'La hauteur h est perpendiculaire à la base g. Le triangle est la moitié du rectangle g fois h.',
    'geo.perimeter-area.summary.parallelogram': `Pour le parallélogramme, tu coupes un triangle et tu le déplaces${NBSP}: tu obtiens un rectangle g fois h. Tu n’as pas besoin du côté oblique.`,
    'geo.perimeter-area.summary.triangle-picture':
      'Deux triangles identiques forment un parallélogramme de même base et de même hauteur.',
    'geo.perimeter-area.word.perimeter': 'périmètre',
    'geo.perimeter-area.word.perimeter.meaning':
      'La longueur du chemin qui fait une fois le tour d’une figure.',
    'geo.perimeter-area.word.area': 'aire',
    'geo.perimeter-area.word.area.meaning': 'Combien de place une figure recouvre.',
    'geo.perimeter-area.word.cm2': 'centimètre carré (cm²)',
    'geo.perimeter-area.word.cm2.spoken': 'centimètre carré',
    'geo.perimeter-area.word.cm2.meaning':
      'Un carré de 1 cm de côté. De même, 1 m² est un carré de 1 m de côté.',
    'geo.perimeter-area.word.base': 'base',
    'geo.perimeter-area.word.base.meaning': 'Le côté sur lequel se trouve la hauteur.',
    'geo.perimeter-area.word.height': 'hauteur',
    'geo.perimeter-area.word.height.meaning': `La plus courte distance entre le sommet opposé et la base${NNBSP}; elle est perpendiculaire à la base.`,
    'geo.perimeter-area.word.composite': 'décomposer et compléter',
    'geo.perimeter-area.word.composite.meaning': `Deux façons de traiter les figures composées${NBSP}: couper en parties ou compléter en un rectangle.`,

    'geo.perimeter-area.use.garden.who': 'Une famille avec un jardin familial',
    'geo.perimeter-area.use.garden': `Le potager mesure 6 m de long et 4 m de large. Pour la clôture, il faut le périmètre${NBSP}: 20 m de grillage. Pour le gazon à côté, c’est l’aire qui compte${NNBSP}; pour le potager, ce serait 24 m².`,
    'geo.perimeter-area.use.garden.slider': 'Longueur du potager (m)',
    'geo.perimeter-area.use.garden.fence': 'Clôture',
    'geo.perimeter-area.use.garden.area': 'Aire',
    'geo.perimeter-area.use.parquet.who': 'Parqueteuse CFC',
    'geo.perimeter-area.use.parquet':
      'Elle commande du parquet pour une chambre de 5 m sur 4 m, donc 20 m². Elle en commande un peu plus, car la découpe laisse des chutes.',
    'geo.perimeter-area.use.parquet.slider': 'Longueur de la chambre (m), largeur 4 m',
    'geo.perimeter-area.use.parquet.area': 'Surface du sol',
    'geo.perimeter-area.use.paint.who': 'Peintre CFC',
    'geo.perimeter-area.use.paint':
      'Un mur mesure 5 m de large et 2,5 m de haut, donc 12,5 m². La fenêtre mesure 1,5 m sur 1,2 m, donc 1,8 m². On peint 12,5 − 1,8 = 10,7 m². La quantité de peinture en dépend.',
    'geo.perimeter-area.use.lawn.who': 'Paysagiste CFC',
    'geo.perimeter-area.use.lawn': `Elle planifie une pelouse en forme de L${NBSP}: 12 m sur 8 m, sans un coin de 4 m sur 3 m. Les rouleaux de gazon couvrent 96 − 12 = 84 m². Pour les bordures, c’est le périmètre qui compte${NBSP}: 40 m.`,
    'geo.perimeter-area.use.gable.who': 'Charpentier CFC',
    'geo.perimeter-area.use.gable':
      'Le pignon d’une maison est un triangle de 9 m de base et de 4 m de hauteur. Pour le revêtement en bois, il calcule 9 fois 4 divisé par 2 = 18 m².',
    'geo.perimeter-area.use.gable.slider': 'Hauteur du pignon (m)',
    'geo.perimeter-area.use.gable.area': 'Surface du pignon',
  },
  'it-CH': {
    'geo.perimeter-area.qty': `{v}${NBSP}{unit, select, cm {cm} m {m} cm2 {cm²} other {m²}}`,
    'geo.perimeter-area.qty.spoken':
      '{v} {unit, select, cm {centimetri} m {metri} cm2 {centimetri quadrati} other {metri quadrati}}',
    'geo.perimeter-area.unit': '{unit, select, cm {cm} m {m} cm2 {cm²} other {m²}}',
    'geo.perimeter-area.figure': 'Figura {name}',

    'geo.perimeter.grid.prompt':
      'Un quadretto è lungo 1 cm. Quanto è lungo il perimetro della figura?',
    'geo.perimeter.grid.prompt.largest': 'Quale figura ha il perimetro più grande?',
    'geo.perimeter.grid.step.each':
      'Trova il perimetro di ogni figura: conta i segmenti tutto intorno.',
    'geo.perimeter.grid.step.figure': 'Figura {name}: {eq}. Il perimetro è {u}.',
    'geo.perimeter.grid.step.largest': 'La figura {name} ha il perimetro più grande.',
    'geo.perimeter.grid.step.walk':
      'Fai una volta il giro della figura sulle linee. La figura ha {k} lati.',
    'geo.perimeter.grid.step.sides': 'Conta i segmenti di ogni lato e addiziona: {eq}',
    'geo.perimeter.grid.step.result': 'Il perimetro è {u}.',
    'geo.perimeter.grid.hint.lines':
      'Il perimetro è il percorso sulle linee intorno alla figura. Conta i segmenti, non i quadretti.',
    'geo.perimeter.grid.hint.each': 'Per ogni figura conta i segmenti tutto intorno.',
    'geo.perimeter.grid.hint.sides':
      'La figura ha {k} lati. Conta i segmenti di ogni lato e addiziona.',
    'geo.perimeter.grid.feedback.border-squares':
      'Hai contato i quadretti sul bordo. Il perimetro è il percorso sulle linee: conta i segmenti.',
    'geo.perimeter.grid.feedback.area-instead':
      'Hai contato i quadretti all’interno, questa è l’area. Il perimetro è il recinto tutto intorno: conta i segmenti.',

    'geo.area.grid.prompt': 'Un quadretto è 1 cm². Quanto è grande l’area della figura?',
    'geo.area.grid.prompt.largest': 'Quale figura ha l’area più grande?',
    'geo.area.grid.step.columns': 'Conta i quadretti colonna per colonna: {eq}',
    'geo.area.grid.step.result': 'L’area è {a}.',
    'geo.area.grid.step.rows': 'La figura ha {rows} righe di {per} quadretti.',
    'geo.area.grid.step.multiply': 'Calcola le righe per i quadretti di ogni riga: {eq}',
    'geo.area.grid.step.full': 'Conta prima i quadretti interi: {full}.',
    'geo.area.grid.step.halves':
      'Ci sono ancora {halves} mezzi quadretti. Due mezzi fanno un intero: {halves} mezzi fanno {whole, plural, one {# intero} other {# interi}}.',
    'geo.area.grid.step.add': 'Insieme: {eq}. L’area è {a}.',
    'geo.area.grid.step.figure': 'Figura {name}: {a}.',
    'geo.area.grid.step.same-perimeter':
      'Tutte e tre le figure hanno lo stesso perimetro, {u}. L’area però è diversa.',
    'geo.area.grid.step.largest': 'La figura {name} ha l’area più grande.',
    'geo.area.grid.hint.inside':
      'L’area sono i quadretti all’interno. Conta quello che la figura copre.',
    'geo.area.grid.hint.columns': 'Conta colonna per colonna e addiziona.',
    'geo.area.grid.hint.rows': '{rows} righe di {per} quadretti.',
    'geo.area.grid.hint.halves': 'Conta separatamente i quadretti interi e i mezzi quadretti.',
    'geo.area.grid.hint.two-halves': 'Due mezzi quadretti fanno un quadretto intero.',
    'geo.area.grid.hint.each': 'Per ogni figura conta i quadretti all’interno.',
    'geo.area.grid.feedback.perimeter-instead':
      'Hai contato i segmenti tutto intorno, questo è il perimetro. L’area sono i quadretti all’interno.',
    'geo.area.grid.feedback.half-as-whole':
      'Hai contato ogni mezzo quadretto come un intero. Due mezzi fanno un intero.',

    'geo.rect.perimeter.prompt.rect': 'Calcola il perimetro del rettangolo.',
    'geo.rect.perimeter.prompt.square': 'Un quadrato ha il lato di {a}. Calcola il perimetro.',
    'geo.rect.perimeter.prompt.missing':
      'Il rettangolo ha un perimetro di {u}. Quanto è lungo l’altro lato?',
    'geo.rect.perimeter.prompt.fence':
      'Un orto è lungo {a} e largo {b}. Quanta recinzione serve tutto intorno?',
    'geo.rect.perimeter.prompt.gate':
      'Un giardino è lungo {a} e largo {b}. Tutto intorno si mette una recinzione, ma 1 m resta libero per il cancello. Quanto è lunga la recinzione?',
    'geo.rect.perimeter.prompt.frame':
      'Un quadro è largo {a} e alto {b}. Tutto intorno si mette una cornice di legno. Quanto è lunga la cornice?',
    'geo.rect.perimeter.prompt.hall':
      'Una palestra è lunga {a} e larga {b}. Fai una volta il giro lungo le pareti. Quanta strada fai?',
    'geo.rect.perimeter.step.four':
      'Un rettangolo ha quattro lati: due volte la lunghezza e due volte la larghezza.',
    'geo.rect.perimeter.step.square': 'Un quadrato ha quattro lati della stessa lunghezza.',
    'geo.rect.perimeter.step.add': 'Addiziona tutti e quattro i lati: {eq}. Più breve: {eq2}.',
    'geo.rect.perimeter.step.gate': 'Senza il cancello: {eq}.',
    'geo.rect.perimeter.step.result': 'Il perimetro è {u}.',
    'geo.rect.perimeter.step.result-fence': 'La recinzione è lunga {u}.',
    'geo.rect.perimeter.step.halve':
      'Nel perimetro ci sono due lunghezze e due larghezze. La metà è una lunghezza più una larghezza: {eq}.',
    'geo.rect.perimeter.step.subtract': 'Togli il lato conosciuto: {eq}.',
    'geo.rect.perimeter.step.side': 'L’altro lato è lungo {b}.',
    'geo.rect.perimeter.hint.walk': 'Fai una volta il giro del rettangolo. Quanti lati ha?',
    'geo.rect.perimeter.hint.sides': 'Due lati sono lunghi {a}, due lati sono lunghi {b}.',
    'geo.rect.perimeter.hint.square': 'Tutti e quattro i lati sono lunghi {a}.',
    'geo.rect.perimeter.hint.two-each': 'Nel perimetro ci sono due lunghezze e due larghezze.',
    'geo.rect.perimeter.hint.halve': 'La metà di {u} è una lunghezza più una larghezza.',
    'geo.rect.perimeter.feedback.two-sides':
      'Hai addizionato solo due lati. Il rettangolo ha quattro lati: fai una volta il giro.',
    'geo.rect.perimeter.feedback.product':
      'Hai moltiplicato, questo dà l’area. Il perimetro è una lunghezza: addiziona i lati.',
    'geo.rect.perimeter.feedback.missing-not-halved':
      'Dopo la sottrazione restano due lati cercati, non uno. Dividi ancora il resto per 2.',

    'geo.rect.area.prompt.rect': 'Calcola l’area del rettangolo.',
    'geo.rect.area.prompt.missing': 'Il rettangolo ha un’area di {A}. Quanto è lungo l’altro lato?',
    'geo.rect.area.prompt.square-side': 'Un quadrato ha un’area di {A}. Quanto è lungo un lato?',
    'geo.rect.area.prompt.room':
      'Una camera è lunga {a} e larga {b}. Quanto parquet serve per il pavimento?',
    'geo.rect.area.prompt.lawn':
      'Un prato è lungo {a} e largo {b}. Quanto è grande l’area del prato?',
    'geo.rect.area.prompt.poster':
      'Un manifesto è largo {a} e alto {b}. Quanto è grande la sua area?',
    'geo.rect.area.step.rows':
      'Nel rettangolo {rows, plural, one {entra # riga} other {entrano # righe}} di {per} quadrati da 1 {unit, select, cm2 {cm²} other {m²}}.',
    'geo.rect.area.step.rows.spoken':
      'Nel rettangolo {rows, plural, one {entra # riga} other {entrano # righe}} di {per} quadrati da 1 {unit, select, cm2 {centimetro quadrato} other {metro quadrato}}.',
    'geo.rect.area.step.multiply': 'Area = lunghezza per larghezza: {eq}.',
    'geo.rect.area.step.result': 'L’area è {A}.',
    'geo.rect.area.step.missing': 'Area = lunghezza per larghezza. Quindi: {a} per quanto fa {A}?',
    'geo.rect.area.step.divide': 'Calcola al contrario: {eq}.',
    'geo.rect.area.step.side': 'Il lato è lungo {b}.',
    'geo.rect.area.step.square':
      'Nel quadrato i due lati sono lunghi uguali. Quale numero per sé stesso fa {A}?',
    'geo.rect.area.step.square-check': 'Infatti: {eq}.',
    'geo.rect.area.hint.inverse': 'Area = lunghezza per larghezza. Calcola al contrario.',
    'geo.rect.area.hint.times': '{a} per quanto fa {A}?',
    'geo.rect.area.hint.square': 'I due lati del quadrato sono lunghi uguali.',
    'geo.rect.area.hint.square-times': 'Quale numero per sé stesso fa {A}?',
    'geo.rect.area.hint.lawn':
      'L’area è il prato, non la recinzione: quanti quadrati ci stanno dentro?',
    'geo.rect.area.hint.rows': '{rows, plural, one {# riga} other {# righe}} di {per} quadrati.',
    'geo.rect.area.feedback.sum':
      'Hai addizionato i lati. Per l’area moltiplichi: le righe per i quadrati di ogni riga.',
    'geo.rect.area.feedback.perimeter-instead':
      'Questo è il perimetro, la recinzione tutto intorno. L’area è il prato all’interno: lunghezza per larghezza.',
    'geo.rect.area.feedback.missing-subtract':
      'Hai sottratto. L’area è un prodotto: {a} per quanto fa {A}?',

    'geo.area.composite.prompt.area':
      'Calcola l’area della figura. Tutti i lati formano angoli retti.',
    'geo.area.composite.prompt.perimeter':
      'Calcola il perimetro della figura. Tutti i lati formano angoli retti.',
    'geo.area.composite.prompt.wall':
      'Una pittrice dipinge una parete, ma non la finestra. Quanto è grande l’area da dipingere?',
    'geo.area.composite.prompt.lawn':
      'In un prato c’è uno stagno. Quanto è grande l’area del prato senza lo stagno?',
    'geo.area.composite.step.whole': 'L’area intera: {eq}.',
    'geo.area.composite.step.hole-wall': 'La finestra: {eq}.',
    'geo.area.composite.step.hole-lawn': 'Lo stagno: {eq}.',
    'geo.area.composite.step.subtract': 'Sottrai: {eq}. L’area è {A}.',
    'geo.area.composite.step.missing':
      'I lati opposti, insieme, sono lunghi uguali. Il lato mancante: {eq}.',
    'geo.area.composite.step.missing-2': 'Allo stesso modo: {eq}.',
    'geo.area.composite.step.missing-notch': 'I due lati della rientranza sono lunghi uguali: {s}.',
    'geo.area.composite.step.missing-left': 'Il lato sinistro è lungo come quello destro: {s}.',
    'geo.area.composite.step.all-sides': 'Addiziona tutti i {k} lati: {eq}.',
    'geo.area.composite.step.perimeter': 'Il perimetro è {u}.',
    'geo.area.composite.step.split': 'Scomponi la figura in due rettangoli con una linea.',
    'geo.area.composite.step.part-bottom': 'Il rettangolo in basso: {eq}.',
    'geo.area.composite.step.part-top': 'Il rettangolo in alto: {eq}.',
    'geo.area.composite.step.add': 'Insieme: {eq}. L’area è {A}.',
    'geo.area.composite.hint.split': 'Scomponi la figura in due rettangoli.',
    'geo.area.composite.hint.cut':
      'Traccia una linea dove la figura diventa più stretta. Calcola ogni rettangolo da solo.',
    'geo.area.composite.hint.opposite':
      'I lati opposti, insieme, sono lunghi uguali. Così trovi i lati mancanti.',
    'geo.area.composite.hint.complete': 'Calcola prima l’area intera, come se non mancasse niente.',
    'geo.area.composite.hint.subtract': 'Poi sottrai il pezzo che manca.',
    'geo.area.composite.hint.count-sides':
      'La figura ha {k} lati. Fanno tutti parte del perimetro, anche quelli senza numero.',
    'geo.area.composite.feedback.enclosing':
      'Questa è l’area del rettangolo intero. Manca un pezzo: sottrailo.',
    'geo.area.composite.feedback.overlap-twice':
      'Hai contato un pezzo due volte. Scomponi la figura con una sola linea, così le parti non si sovrappongono.',
    'geo.area.composite.feedback.labelled-only':
      'Hai addizionato solo i lati con un numero. Calcola prima i lati mancanti e poi addizionali tutti.',

    'geo.triangle.area.prompt.right':
      'Un quadretto è lungo 1 cm. Calcola l’area del triangolo rettangolo.',
    'geo.triangle.area.prompt.triangle': 'Calcola l’area del triangolo.',
    'geo.triangle.area.prompt.parallelogram': 'Calcola l’area del parallelogramma.',
    'geo.triangle.area.prompt.missing-h-triangle':
      'Il triangolo ha un’area di {A}. Quanto è lunga l’altezza?',
    'geo.triangle.area.prompt.missing-g-triangle':
      'Il triangolo ha un’area di {A}. Quanto è lunga la base?',
    'geo.triangle.area.prompt.missing-h-parallelogram':
      'Il parallelogramma ha un’area di {A}. Quanto è lunga l’altezza?',
    'geo.triangle.area.prompt.missing-g-parallelogram':
      'Il parallelogramma ha un’area di {A}. Quanto è lunga la base?',
    'geo.triangle.area.step.legs':
      'I due lati dell’angolo retto sono base e altezza: g = {g}, h = {h}. Il triangolo è la metà del rettangolo.',
    'geo.triangle.area.step.base-height':
      'Base g = {g}, altezza h = {h}. L’altezza è perpendicolare alla base.',
    'geo.triangle.area.step.not-slant': 'Il lato obliquo ({s}) non ti serve.',
    'geo.triangle.area.step.outside': 'Qui l’altezza sta fuori dal triangolo. Vale lo stesso.',
    'geo.triangle.area.step.half': 'Il rettangolo g per h: {eq}.',
    'geo.triangle.area.step.result': 'Il triangolo ne è la metà: {eq}. L’area è {A}.',
    'geo.triangle.area.step.move':
      'Taglia un triangolo a sinistra e mettilo a destra. Così nasce un rettangolo g per h. Il lato obliquo ({s}) non conta.',
    'geo.triangle.area.step.parallelogram-area': 'Area = g per h: {eq}. L’area è {A}.',
    'geo.triangle.area.step.double':
      'Il triangolo è la metà del rettangolo g per h. Il rettangolo è grande il doppio: {eq}.',
    'geo.triangle.area.step.parallelogram-formula': 'Nel parallelogramma l’area è g per h.',
    'geo.triangle.area.step.divide-h': 'Calcola al contrario: {eq}.',
    'geo.triangle.area.step.divide-g': 'Calcola al contrario: {eq}.',
    'geo.triangle.area.step.result-h': 'L’altezza è {x}.',
    'geo.triangle.area.step.result-g': 'La base è {x}.',
    'geo.triangle.area.hint.half': 'Il triangolo è la metà di un rettangolo.',
    'geo.triangle.area.hint.legs': 'Conta i quadretti dei due lati dell’angolo retto.',
    'geo.triangle.area.hint.height':
      'Prendi l’altezza: la linea tratteggiata con l’angolo retto, non il lato obliquo.',
    'geo.triangle.area.hint.parallelogram':
      'Taglia un triangolo e mettilo dall’altra parte: nasce un rettangolo.',
    'geo.triangle.area.hint.formula': 'Area = g per h diviso 2.',
    'geo.triangle.area.hint.double': 'Raddoppia prima l’area: questo è g per h.',
    'geo.triangle.area.hint.inverse': 'Area = g per h. Calcola al contrario.',
    'geo.triangle.area.feedback.no-half':
      'Questo è il rettangolo intero g per h. Il triangolo ne è solo la metà.',
    'geo.triangle.area.feedback.no-half-missing':
      'Il triangolo è solo la metà del rettangolo g per h. Raddoppia prima l’area.',
    'geo.triangle.area.feedback.slant-side':
      'Hai preso il lato obliquo. L’altezza è perpendicolare alla base: prendi la linea tratteggiata.',
    'geo.triangle.area.feedback.parallelogram-halved':
      'Il parallelogramma non è un triangolo. Taglia e sposta: diventa un rettangolo intero g per h, non la metà.',
    'geo.triangle.area.feedback.parallelogram-halved-missing':
      'Nel parallelogramma l’area è g per h, senza dimezzare. Calcola al contrario con g per h.',
    'geo.triangle.area.feedback.parallelogram-sides':
      'Hai moltiplicato i due lati. Nel parallelogramma ti serve l’altezza, non il lato obliquo.',

    'geo.perimeter-area.lesson.walk':
      'Il perimetro è il percorso di un giro intorno alla figura, come una recinzione intorno a un giardino. Cammini sulle linee e conti i segmenti.',
    'geo.perimeter-area.lesson.walk-count':
      'Nel rettangolo di 5 e 3 quadretti: {eq}. Il perimetro è 16 cm. Segna l’angolo da cui parti.',
    'geo.perimeter-area.lesson.cover':
      'L’area dice quanto spazio copre la figura, come le piastrelle su un pavimento. Conti i quadretti all’interno. Un quadretto è 1 cm².',
    'geo.perimeter-area.lesson.halves':
      'Alcuni quadretti sono solo a metà nella figura. Due mezzi quadretti fanno un intero.',
    'geo.perimeter-area.lesson.fence':
      'Un rettangolo ha due lati lunghi e due corti. Per il perimetro addizioni tutti e quattro: {eq}. Più breve: {eq2}. Il disegno non è in scala: calcola con i numeri.',
    'geo.perimeter-area.lesson.rows':
      'Nel rettangolo entrano 4 righe di 7 quadretti. Sono {eq} quadretti, quindi 28 cm².',
    'geo.perimeter-area.lesson.formula':
      'Non devi contare ogni quadretto: area = lunghezza per larghezza, in breve A = a · b. L’unità è cm² o m².',
    'geo.perimeter-area.lesson.formula.spoken':
      'Non devi contare ogni quadretto: area uguale lunghezza per larghezza. L’unità è il centimetro quadrato o il metro quadrato.',
    'geo.perimeter-area.lesson.fence-lawn':
      'Il perimetro è la recinzione intorno al giardino, l’area è il prato all’interno. Nel rettangolo di 7 cm per 4 cm la recinzione è lunga 22 cm, il prato misura 28 cm².',
    'geo.perimeter-area.lesson.same-perimeter':
      'I due rettangoli hanno un perimetro di 16 cm. Quello lungo ha un’area di 12 cm², il quadrato di 16 cm². Stesso perimetro non vuol dire stessa area.',
    'geo.perimeter-area.lesson.split':
      'Una forma a L si scompone con una linea in due rettangoli. Calcola le due aree e addizionale.',
    'geo.perimeter-area.lesson.complete':
      'Se manca un pezzo, completa la figura in un grande rettangolo. Calcola il grande rettangolo e sottrai il pezzo che manca.',
    'geo.perimeter-area.lesson.cut':
      'Nel parallelogramma tagli un triangolo a sinistra e lo metti a destra. Nasce un rettangolo con base g e altezza h. Quindi: area = g per h.',
    'geo.perimeter-area.lesson.two-triangles':
      'Due triangoli uguali formano un parallelogramma. Un triangolo ne è quindi la metà: area = g per h diviso 2.',

    'geo.perimeter-area.summary.h-perimeter': 'Perimetro',
    'geo.perimeter-area.summary.perimeter':
      'Il perimetro è la lunghezza del bordo: un giro intero, tutti i lati addizionati. È una lunghezza, in cm o m.',
    'geo.perimeter-area.summary.perimeter-picture':
      'Rettangolo di 5 cm per 3 cm: perimetro 16 cm, area 15 cm².',
    'geo.perimeter-area.summary.h-area': 'Area',
    'geo.perimeter-area.summary.area':
      'L’area conta quadrati: 1 cm² è un quadrato con il lato di 1 cm. Nel rettangolo: lunghezza per larghezza, perché ci stanno a righe di b quadrati.',
    'geo.perimeter-area.summary.same-perimeter':
      'Stesso perimetro (16 cm), area diversa: 12 cm² e 16 cm².',
    'geo.perimeter-area.summary.h-composite': 'Figure composte',
    'geo.perimeter-area.summary.composite':
      'Scomporre: dividere in rettangoli e addizionare le aree. Completare: completare in un grande rettangolo e sottrarre il pezzo che manca. Per il perimetro contano solo i lati esterni.',
    'geo.perimeter-area.summary.h-triangle': 'Triangolo e parallelogramma',
    'geo.perimeter-area.summary.triangle':
      'L’altezza h è perpendicolare alla base g. Il triangolo è la metà del rettangolo g per h.',
    'geo.perimeter-area.summary.parallelogram':
      'Nel parallelogramma tagli un triangolo e lo sposti: nasce un rettangolo g per h. Il lato obliquo non ti serve.',
    'geo.perimeter-area.summary.triangle-picture':
      'Due triangoli uguali formano un parallelogramma con la stessa base e la stessa altezza.',
    'geo.perimeter-area.word.perimeter': 'perimetro',
    'geo.perimeter-area.word.perimeter.meaning':
      'La lunghezza del percorso di un giro intorno a una figura.',
    'geo.perimeter-area.word.area': 'area',
    'geo.perimeter-area.word.area.meaning': 'Quanto spazio copre una figura.',
    'geo.perimeter-area.word.cm2': 'centimetro quadrato (cm²)',
    'geo.perimeter-area.word.cm2.spoken': 'centimetro quadrato',
    'geo.perimeter-area.word.cm2.meaning':
      'Un quadrato con il lato di 1 cm. Allo stesso modo, 1 m² è un quadrato con il lato di 1 m.',
    'geo.perimeter-area.word.base': 'base',
    'geo.perimeter-area.word.base.meaning': 'Il lato su cui sta l’altezza.',
    'geo.perimeter-area.word.height': 'altezza',
    'geo.perimeter-area.word.height.meaning':
      'La distanza più breve dal vertice opposto alla base; è perpendicolare alla base.',
    'geo.perimeter-area.word.composite': 'scomporre e completare',
    'geo.perimeter-area.word.composite.meaning':
      'Due modi per le figure composte: tagliare in parti o completare in un rettangolo.',

    'geo.perimeter-area.use.garden.who': 'Una famiglia con un orto familiare',
    'geo.perimeter-area.use.garden':
      'L’orto è lungo 6 m e largo 4 m. Per la recinzione serve il perimetro, 20 m di rete. Per i semi del prato accanto conta l’area: per l’orto sarebbero 24 m².',
    'geo.perimeter-area.use.garden.slider': 'Lunghezza dell’orto (m)',
    'geo.perimeter-area.use.garden.fence': 'Recinzione',
    'geo.perimeter-area.use.garden.area': 'Area',
    'geo.perimeter-area.use.parquet.who': 'Posatrice di pavimenti AFC',
    'geo.perimeter-area.use.parquet':
      'Ordina del parquet per una camera di 5 m per 4 m, quindi 20 m². Ne ordina un po’ di più, perché tagliando restano degli scarti.',
    'geo.perimeter-area.use.parquet.slider': 'Lunghezza della camera (m), larghezza 4 m',
    'geo.perimeter-area.use.parquet.area': 'Superficie del pavimento',
    'geo.perimeter-area.use.paint.who': 'Pittore AFC',
    'geo.perimeter-area.use.paint':
      'Una parete è larga 5 m e alta 2,5 m, quindi 12,5 m². La finestra misura 1,5 m per 1,2 m, quindi 1,8 m². Si dipingono 12,5 − 1,8 = 10,7 m². La quantità di pittura dipende da questo.',
    'geo.perimeter-area.use.lawn.who': 'Giardiniera paesaggista AFC',
    'geo.perimeter-area.use.lawn':
      'Progetta un prato a forma di L: 12 m per 8 m, senza un angolo di 4 m per 3 m. I rotoli di prato coprono 96 − 12 = 84 m². Per le pietre di bordo conta il perimetro: 40 m.',
    'geo.perimeter-area.use.gable.who': 'Carpentiere AFC',
    'geo.perimeter-area.use.gable':
      'Il frontone di una casa è un triangolo con 9 m di base e 4 m di altezza. Per il rivestimento in legno calcola 9 per 4 diviso 2 = 18 m².',
    'geo.perimeter-area.use.gable.slider': 'Altezza del frontone (m)',
    'geo.perimeter-area.use.gable.area': 'Superficie del frontone',
  },
  en: {
    'geo.perimeter-area.qty': `{v}${NBSP}{unit, select, cm {cm} m {m} cm2 {cm²} other {m²}}`,
    'geo.perimeter-area.qty.spoken':
      '{v} {unit, select, cm {centimetres} m {metres} cm2 {square centimetres} other {square metres}}',
    'geo.perimeter-area.unit': '{unit, select, cm {cm} m {m} cm2 {cm²} other {m²}}',
    'geo.perimeter-area.figure': 'Figure {name}',

    'geo.perimeter.grid.prompt':
      'One square is 1 cm long. How long is the perimeter of the figure?',
    'geo.perimeter.grid.prompt.largest': 'Which figure has the largest perimeter?',
    'geo.perimeter.grid.step.each':
      'Find the perimeter of each figure: count the lines all the way round.',
    'geo.perimeter.grid.step.figure': 'Figure {name}: {eq}. The perimeter is {u}.',
    'geo.perimeter.grid.step.largest': 'Figure {name} has the largest perimeter.',
    'geo.perimeter.grid.step.walk':
      'Walk once round the figure on the lines. The figure has {k} sides.',
    'geo.perimeter.grid.step.sides': 'Count the lines on each side and add: {eq}',
    'geo.perimeter.grid.step.result': 'The perimeter is {u}.',
    'geo.perimeter.grid.hint.lines':
      'The perimeter is the path along the lines round the figure. Count the lines, not the squares.',
    'geo.perimeter.grid.hint.each': 'For each figure, count the lines all the way round.',
    'geo.perimeter.grid.hint.sides':
      'The figure has {k} sides. Count the lines on each side and add.',
    'geo.perimeter.grid.feedback.border-squares':
      'You counted the squares along the edge. The perimeter is the path on the lines: count the lines.',
    'geo.perimeter.grid.feedback.area-instead':
      'You counted the squares inside: that is the area. The perimeter is the fence round it: count the lines.',

    'geo.area.grid.prompt': 'One square is 1 cm². What is the area of the figure?',
    'geo.area.grid.prompt.largest': 'Which figure has the largest area?',
    'geo.area.grid.step.columns': 'Count the squares column by column: {eq}',
    'geo.area.grid.step.result': 'The area is {a}.',
    'geo.area.grid.step.rows': 'The figure has {rows} rows of {per} squares.',
    'geo.area.grid.step.multiply': 'Rows times squares per row: {eq}',
    'geo.area.grid.step.full': 'First count the whole squares: {full}.',
    'geo.area.grid.step.halves':
      'There are also {halves} half squares. Two halves make one whole: {halves} halves are {whole, plural, one {# whole square} other {# whole squares}}.',
    'geo.area.grid.step.add': 'Together: {eq}. The area is {a}.',
    'geo.area.grid.step.figure': 'Figure {name}: {a}.',
    'geo.area.grid.step.same-perimeter':
      'All three figures have the same perimeter, {u}. Still, their areas differ.',
    'geo.area.grid.step.largest': 'Figure {name} has the largest area.',
    'geo.area.grid.hint.inside': 'The area is the squares inside. Count what the figure covers.',
    'geo.area.grid.hint.columns': 'Count column by column and add.',
    'geo.area.grid.hint.rows': '{rows} rows of {per} squares.',
    'geo.area.grid.hint.halves': 'Count the whole and the half squares separately.',
    'geo.area.grid.hint.two-halves': 'Two half squares make one whole square.',
    'geo.area.grid.hint.each': 'For each figure, count the squares inside.',
    'geo.area.grid.feedback.perimeter-instead':
      'You counted the lines round the figure: that is the perimeter. The area is the squares inside.',
    'geo.area.grid.feedback.half-as-whole':
      'You counted each half square as a whole one. Two halves make one whole.',

    'geo.rect.perimeter.prompt.rect': 'Work out the perimeter of the rectangle.',
    'geo.rect.perimeter.prompt.square': 'A square has sides of {a}. Work out its perimeter.',
    'geo.rect.perimeter.prompt.missing':
      'The rectangle has a perimeter of {u}. How long is the other side?',
    'geo.rect.perimeter.prompt.fence':
      'A vegetable bed is {a} long and {b} wide. How much fence is needed to go all round it?',
    'geo.rect.perimeter.prompt.gate':
      'A garden is {a} long and {b} wide. A fence goes all round it, but 1 m is left open for the gate. How long is the fence?',
    'geo.rect.perimeter.prompt.frame':
      'A picture is {a} wide and {b} high. A wooden strip goes all round it. How long is the strip?',
    'geo.rect.perimeter.prompt.hall':
      'A gym is {a} long and {b} wide. You run once round it along the walls. How far do you run?',
    'geo.rect.perimeter.step.four':
      'A rectangle has four sides: the length twice and the width twice.',
    'geo.rect.perimeter.step.square': 'A square has four sides of the same length.',
    'geo.rect.perimeter.step.add': 'Add all four sides: {eq}. Shorter: {eq2}.',
    'geo.rect.perimeter.step.gate': 'Without the gate: {eq}.',
    'geo.rect.perimeter.step.result': 'The perimeter is {u}.',
    'geo.rect.perimeter.step.result-fence': 'The fence is {u} long.',
    'geo.rect.perimeter.step.halve':
      'The perimeter holds two lengths and two widths. Half of it is one length plus one width: {eq}.',
    'geo.rect.perimeter.step.subtract': 'Take away the side you know: {eq}.',
    'geo.rect.perimeter.step.side': 'The other side is {b} long.',
    'geo.rect.perimeter.hint.walk': 'Walk once round the rectangle. How many sides does it have?',
    'geo.rect.perimeter.hint.sides': 'Two sides are {a} long, two sides are {b} long.',
    'geo.rect.perimeter.hint.square': 'All four sides are {a} long.',
    'geo.rect.perimeter.hint.two-each': 'The perimeter holds two lengths and two widths.',
    'geo.rect.perimeter.hint.halve': 'Half of {u} is one length plus one width.',
    'geo.rect.perimeter.feedback.two-sides':
      'You added only two sides. The rectangle has four: walk once all the way round.',
    'geo.rect.perimeter.feedback.product':
      'You multiplied: that gives the area. The perimeter is a length: add the sides.',
    'geo.rect.perimeter.feedback.missing-not-halved':
      'After taking away, two unknown sides are left, not one. Divide the rest by 2.',

    'geo.rect.area.prompt.rect': 'Work out the area of the rectangle.',
    'geo.rect.area.prompt.missing': 'The rectangle has an area of {A}. How long is the other side?',
    'geo.rect.area.prompt.square-side': 'A square has an area of {A}. How long is one side?',
    'geo.rect.area.prompt.room':
      'A room is {a} long and {b} wide. How much parquet is needed for the floor?',
    'geo.rect.area.prompt.lawn': 'A lawn is {a} long and {b} wide. What is the area of the lawn?',
    'geo.rect.area.prompt.poster': 'A poster is {a} wide and {b} high. What is its area?',
    'geo.rect.area.step.rows':
      'The rectangle holds {rows, plural, one {# row} other {# rows}} of {per} squares of 1 {unit, select, cm2 {cm²} other {m²}}.',
    'geo.rect.area.step.rows.spoken':
      'The rectangle holds {rows, plural, one {# row} other {# rows}} of {per} squares of 1 {unit, select, cm2 {square centimetre} other {square metre}}.',
    'geo.rect.area.step.multiply': 'Area = length times width: {eq}.',
    'geo.rect.area.step.result': 'The area is {A}.',
    'geo.rect.area.step.missing': 'Area = length times width. So: {a} times what gives {A}?',
    'geo.rect.area.step.divide': 'Work backwards: {eq}.',
    'geo.rect.area.step.side': 'The side is {b} long.',
    'geo.rect.area.step.square':
      'In a square both sides are the same length. Which number times itself gives {A}?',
    'geo.rect.area.step.square-check': 'Indeed, {eq}.',
    'geo.rect.area.hint.inverse': 'Area = length times width. Work backwards.',
    'geo.rect.area.hint.times': '{a} times what gives {A}?',
    'geo.rect.area.hint.square': 'Both sides of a square are the same length.',
    'geo.rect.area.hint.square-times': 'Which number times itself gives {A}?',
    'geo.rect.area.hint.lawn': 'The area is the lawn, not the fence: how many squares fit inside?',
    'geo.rect.area.hint.rows': '{rows, plural, one {# row} other {# rows}} of {per} squares.',
    'geo.rect.area.feedback.sum':
      'You added the sides. For the area you multiply: rows times squares per row.',
    'geo.rect.area.feedback.perimeter-instead':
      'That is the perimeter, the fence round it. The area is the lawn inside: length times width.',
    'geo.rect.area.feedback.missing-subtract':
      'You subtracted. The area is a product: {a} times what gives {A}?',

    'geo.area.composite.prompt.area':
      'Work out the area of the figure. All sides meet at right angles.',
    'geo.area.composite.prompt.perimeter':
      'Work out the perimeter of the figure. All sides meet at right angles.',
    'geo.area.composite.prompt.wall':
      'A painter paints a wall, but not the window. What area has to be painted?',
    'geo.area.composite.prompt.lawn':
      'There is a pond in a lawn. What is the area of the lawn without the pond?',
    'geo.area.composite.step.whole': 'The whole area: {eq}.',
    'geo.area.composite.step.hole-wall': 'The window: {eq}.',
    'geo.area.composite.step.hole-lawn': 'The pond: {eq}.',
    'geo.area.composite.step.subtract': 'Subtract: {eq}. The area is {A}.',
    'geo.area.composite.step.missing':
      'Opposite sides have the same total length. The missing side: {eq}.',
    'geo.area.composite.step.missing-2': 'Likewise: {eq}.',
    'geo.area.composite.step.missing-notch': 'The two sides of the notch are equally long: {s}.',
    'geo.area.composite.step.missing-left': 'The left side is as long as the right side: {s}.',
    'geo.area.composite.step.all-sides': 'Add all {k} sides: {eq}.',
    'geo.area.composite.step.perimeter': 'The perimeter is {u}.',
    'geo.area.composite.step.split': 'Split the figure into two rectangles with one line.',
    'geo.area.composite.step.part-bottom': 'The bottom rectangle: {eq}.',
    'geo.area.composite.step.part-top': 'The top rectangle: {eq}.',
    'geo.area.composite.step.add': 'Together: {eq}. The area is {A}.',
    'geo.area.composite.hint.split': 'Split the figure into two rectangles.',
    'geo.area.composite.hint.cut':
      'Draw a line where the figure gets narrower. Work out each rectangle on its own.',
    'geo.area.composite.hint.opposite':
      'Opposite sides have the same total length. That gives you the missing sides.',
    'geo.area.composite.hint.complete':
      'First work out the whole area, as if nothing were missing.',
    'geo.area.composite.hint.subtract': 'Then subtract the piece that is missing.',
    'geo.area.composite.hint.count-sides':
      'The figure has {k} sides. All of them belong to the perimeter, also those without a number.',
    'geo.area.composite.feedback.enclosing':
      'That is the area of the whole rectangle. A piece is missing: subtract it.',
    'geo.area.composite.feedback.overlap-twice':
      'You counted one piece twice. Split the figure with a single line, so the parts do not overlap.',
    'geo.area.composite.feedback.labelled-only':
      'You added only the sides with a number. First work out the missing sides, then add all of them.',

    'geo.triangle.area.prompt.right':
      'One square is 1 cm long. Work out the area of the right triangle.',
    'geo.triangle.area.prompt.triangle': 'Work out the area of the triangle.',
    'geo.triangle.area.prompt.parallelogram': 'Work out the area of the parallelogram.',
    'geo.triangle.area.prompt.missing-h-triangle':
      'The triangle has an area of {A}. How long is the height?',
    'geo.triangle.area.prompt.missing-g-triangle':
      'The triangle has an area of {A}. How long is the base?',
    'geo.triangle.area.prompt.missing-h-parallelogram':
      'The parallelogram has an area of {A}. How long is the height?',
    'geo.triangle.area.prompt.missing-g-parallelogram':
      'The parallelogram has an area of {A}. How long is the base?',
    'geo.triangle.area.step.legs':
      'The two sides at the right angle are base and height: g = {g}, h = {h}. The triangle is half of the rectangle.',
    'geo.triangle.area.step.base-height':
      'Base g = {g}, height h = {h}. The height is at right angles to the base.',
    'geo.triangle.area.step.not-slant': 'You do not need the slanted side ({s}).',
    'geo.triangle.area.step.outside': 'Here the height lies outside the triangle. It still counts.',
    'geo.triangle.area.step.half': 'The rectangle g times h: {eq}.',
    'geo.triangle.area.step.result': 'The triangle is half of it: {eq}. The area is {A}.',
    'geo.triangle.area.step.move':
      'Cut off a triangle on the left and put it on the right. A rectangle g times h appears. The slanted side ({s}) does not count.',
    'geo.triangle.area.step.parallelogram-area': 'Area = g times h: {eq}. The area is {A}.',
    'geo.triangle.area.step.double':
      'The triangle is half of the rectangle g times h. The rectangle is twice as large: {eq}.',
    'geo.triangle.area.step.parallelogram-formula': 'For a parallelogram the area is g times h.',
    'geo.triangle.area.step.divide-h': 'Work backwards: {eq}.',
    'geo.triangle.area.step.divide-g': 'Work backwards: {eq}.',
    'geo.triangle.area.step.result-h': 'The height is {x}.',
    'geo.triangle.area.step.result-g': 'The base is {x}.',
    'geo.triangle.area.hint.half': 'The triangle is half of a rectangle.',
    'geo.triangle.area.hint.legs': 'Count the squares along the two sides at the right angle.',
    'geo.triangle.area.hint.height':
      'Use the height: the dashed line with the right angle, not the slanted side.',
    'geo.triangle.area.hint.parallelogram':
      'Cut off a triangle and put it on the other side: a rectangle appears.',
    'geo.triangle.area.hint.formula': 'Area = g times h divided by 2.',
    'geo.triangle.area.hint.double': 'First double the area: that is g times h.',
    'geo.triangle.area.hint.inverse': 'Area = g times h. Work backwards.',
    'geo.triangle.area.feedback.no-half':
      'That is the whole rectangle g times h. The triangle is only half of it.',
    'geo.triangle.area.feedback.no-half-missing':
      'The triangle is only half of the rectangle g times h. First double the area.',
    'geo.triangle.area.feedback.slant-side':
      'You used the slanted side. The height is at right angles to the base: use the dashed line.',
    'geo.triangle.area.feedback.parallelogram-halved':
      'A parallelogram is not a triangle. Cut and move: it becomes a whole rectangle g times h, not half of one.',
    'geo.triangle.area.feedback.parallelogram-halved-missing':
      'For a parallelogram the area is g times h, without halving. Work backwards from g times h.',
    'geo.triangle.area.feedback.parallelogram-sides':
      'You multiplied the two sides. For a parallelogram you need the height, not the slanted side.',

    'geo.perimeter-area.lesson.walk':
      'The perimeter is the path once round the figure, like a fence round a garden. You walk on the lines and count them.',
    'geo.perimeter-area.lesson.walk-count':
      'For the rectangle of 5 by 3 squares: {eq}. The perimeter is 16 cm. Mark the corner where you start.',
    'geo.perimeter-area.lesson.cover':
      'The area tells how much space the figure covers, like tiles on a floor. You count the squares inside. One square is 1 cm².',
    'geo.perimeter-area.lesson.halves':
      'Some squares are only half inside the figure. Two half squares make one whole.',
    'geo.perimeter-area.lesson.fence':
      'A rectangle has two long and two short sides. For the perimeter you add all four: {eq}. Shorter: {eq2}. The drawing is not to scale: work with the numbers.',
    'geo.perimeter-area.lesson.rows':
      'The rectangle holds 4 rows of 7 squares. That is {eq} squares, so 28 cm².',
    'geo.perimeter-area.lesson.formula':
      'You need not count every square: area = length times width, in short A = a · b. The unit is cm² or m².',
    'geo.perimeter-area.lesson.formula.spoken':
      'You need not count every square: area equals length times width. The unit is square centimetres or square metres.',
    'geo.perimeter-area.lesson.fence-lawn':
      'The perimeter is the fence round the garden, the area is the lawn inside. For the rectangle 7 cm by 4 cm the fence is 22 cm long and the lawn is 28 cm².',
    'geo.perimeter-area.lesson.same-perimeter':
      'Both rectangles have a perimeter of 16 cm. The long one has an area of 12 cm², the square 16 cm². The same perimeter does not mean the same area.',
    'geo.perimeter-area.lesson.split':
      'Split an L-shape with one line into two rectangles. Work out both areas and add them.',
    'geo.perimeter-area.lesson.complete':
      'If a piece is missing, complete the figure to a large rectangle. Work out the large rectangle and subtract the missing piece.',
    'geo.perimeter-area.lesson.cut':
      'Cut a triangle off the left of the parallelogram and put it on the right. A rectangle with base g and height h appears. So: area = g times h.',
    'geo.perimeter-area.lesson.two-triangles':
      'Two equal triangles make a parallelogram. So one triangle is half of it: area = g times h divided by 2.',

    'geo.perimeter-area.summary.h-perimeter': 'Perimeter',
    'geo.perimeter-area.summary.perimeter':
      'The perimeter is the length of the boundary: once round, all sides added. It is a length, in cm or m.',
    'geo.perimeter-area.summary.perimeter-picture':
      'Rectangle 5 cm by 3 cm: perimeter 16 cm, area 15 cm².',
    'geo.perimeter-area.summary.h-area': 'Area',
    'geo.perimeter-area.summary.area':
      'Area counts squares: 1 cm² is a square with sides of 1 cm. For a rectangle: length times width, because a rows of b squares fit inside.',
    'geo.perimeter-area.summary.same-perimeter':
      'Same perimeter (16 cm), different areas: 12 cm² and 16 cm².',
    'geo.perimeter-area.summary.h-composite': 'Composite figures',
    'geo.perimeter-area.summary.composite':
      'Split: cut into rectangles and add the areas. Complete: make a large rectangle and subtract the missing piece. For the perimeter only the outside sides count.',
    'geo.perimeter-area.summary.h-triangle': 'Triangle and parallelogram',
    'geo.perimeter-area.summary.triangle':
      'The height h is at right angles to the base g. The triangle is half of the rectangle g times h.',
    'geo.perimeter-area.summary.parallelogram':
      'For a parallelogram, cut off a triangle and move it: a rectangle g times h appears. You do not need the slanted side.',
    'geo.perimeter-area.summary.triangle-picture':
      'Two equal triangles make a parallelogram with the same base and height.',
    'geo.perimeter-area.word.perimeter': 'perimeter',
    'geo.perimeter-area.word.perimeter.meaning': 'The length of the path once round a figure.',
    'geo.perimeter-area.word.area': 'area',
    'geo.perimeter-area.word.area.meaning': 'How much space a figure covers.',
    'geo.perimeter-area.word.cm2': 'square centimetre (cm²)',
    'geo.perimeter-area.word.cm2.spoken': 'square centimetre',
    'geo.perimeter-area.word.cm2.meaning':
      'A square with sides of 1 cm. Likewise, 1 m² is a square with sides of 1 m.',
    'geo.perimeter-area.word.base': 'base',
    'geo.perimeter-area.word.base.meaning': 'The side the height stands on.',
    'geo.perimeter-area.word.height': 'height',
    'geo.perimeter-area.word.height.meaning':
      'The shortest distance from the opposite corner to the base; it meets the base at a right angle.',
    'geo.perimeter-area.word.composite': 'split and complete',
    'geo.perimeter-area.word.composite.meaning':
      'Two ways for composite figures: cut into parts, or complete to a rectangle.',

    'geo.perimeter-area.use.garden.who': 'A family with an allotment garden',
    'geo.perimeter-area.use.garden':
      'The vegetable bed is 6 m long and 4 m wide. For the fence they need the perimeter, 20 m of wire. For the lawn seed next to it the area counts; for the bed it would be 24 m².',
    'geo.perimeter-area.use.garden.slider': 'Length of the bed (m)',
    'geo.perimeter-area.use.garden.fence': 'Fence',
    'geo.perimeter-area.use.garden.area': 'Area',
    'geo.perimeter-area.use.parquet.who': 'A floor layer in training (EFZ)',
    'geo.perimeter-area.use.parquet':
      'She orders parquet for a room of 5 m by 4 m, so 20 m². She orders a bit more, because cutting leaves offcuts.',
    'geo.perimeter-area.use.parquet.slider': 'Length of the room (m), width 4 m',
    'geo.perimeter-area.use.parquet.area': 'Floor area',
    'geo.perimeter-area.use.paint.who': 'A painter (EFZ)',
    'geo.perimeter-area.use.paint':
      'A wall is 5 m wide and 2.5 m high, so 12.5 m². The window is 1.5 m by 1.2 m, so 1.8 m². The painted area is 12.5 − 1.8 = 10.7 m². The amount of paint depends on it.',
    'geo.perimeter-area.use.lawn.who': 'A landscape gardener (EFZ)',
    'geo.perimeter-area.use.lawn':
      'She plans an L-shaped lawn: 12 m by 8 m without a corner of 4 m by 3 m. The turf rolls cover 96 − 12 = 84 m². For the edging stones the perimeter counts: 40 m.',
    'geo.perimeter-area.use.gable.who': 'A carpenter (EFZ)',
    'geo.perimeter-area.use.gable':
      'The gable of a house is a triangle with a base of 9 m and a height of 4 m. For the wooden cladding he works out 9 times 4 divided by 2 = 18 m².',
    'geo.perimeter-area.use.gable.slider': 'Height of the gable (m)',
    'geo.perimeter-area.use.gable.area': 'Gable area',
  },
  rm: {
    'geo.perimeter-area.qty': `{v}${NBSP}{unit, select, cm {cm} m {m} cm2 {cm²} other {m²}}`,
    'geo.perimeter-area.qty.spoken':
      '{v} {unit, select, cm {centimeters} m {meters} cm2 {centimeters quadrat} other {meters quadrat}}',
    'geo.perimeter-area.unit': '{unit, select, cm {cm} m {m} cm2 {cm²} other {m²}}',
    'geo.perimeter-area.figure': 'Figura {name}',

    'geo.perimeter.grid.prompt':
      'In quadratin è 1 cm lung. Quant lunga è la circumferenza da la figura?',
    'geo.perimeter.grid.prompt.largest': 'Tge figura ha la pli gronda circumferenza?',
    'geo.perimeter.grid.step.each':
      'Chatta la circumferenza da mintga figura: Dumbra ils stritgs enturn enturn.',
    'geo.perimeter.grid.step.figure': 'Figura {name}: {eq}. La circumferenza è {u}.',
    'geo.perimeter.grid.step.largest': 'La figura {name} ha la pli gronda circumferenza.',
    'geo.perimeter.grid.step.walk':
      'Va sin las lingias ina giada enturn la figura. La figura ha {k} varts.',
    'geo.perimeter.grid.step.sides': 'Dumbra ils stritgs da mintga vart e fa plus: {eq}',
    'geo.perimeter.grid.step.result': 'La circumferenza è {u}.',
    'geo.perimeter.grid.hint.lines':
      'La circumferenza è la via sin las lingias enturn la figura. Dumbra ils stritgs, betg ils quadratins.',
    'geo.perimeter.grid.hint.each': 'Dumbra tar mintga figura ils stritgs enturn enturn.',
    'geo.perimeter.grid.hint.sides':
      'La figura ha {k} varts. Dumbra ils stritgs da mintga vart e fa plus.',
    'geo.perimeter.grid.feedback.border-squares':
      'Ti has dumbrà ils quadratins al rom. La circumferenza è la via sin las lingias: Dumbra ils stritgs.',
    'geo.perimeter.grid.feedback.area-instead':
      'Ti has dumbrà ils quadratins endadens, quai è la surfatscha. La circumferenza è la saiv enturn enturn: Dumbra ils stritgs.',

    'geo.area.grid.prompt': 'In quadratin è 1 cm². Quant gronda è la surfatscha da la figura?',
    'geo.area.grid.prompt.largest': 'Tge figura ha la pli gronda surfatscha?',
    'geo.area.grid.step.columns': 'Dumbra ils quadratins colonna per colonna: {eq}',
    'geo.area.grid.step.result': 'La surfatscha è {a}.',
    'geo.area.grid.step.rows': 'La figura ha {rows} retschas da mintgamai {per} quadratins.',
    'geo.area.grid.step.multiply': 'Quinta retschas giada quadratins per retscha: {eq}',
    'geo.area.grid.step.full': 'Dumbra l’emprim ils quadratins entirs: {full}.',
    'geo.area.grid.step.halves':
      'Latiers vegnan {halves} mezs quadratins. Dus mezs èn in entir: {halves} mezs èn {whole, plural, one {# entir} other {# entirs}}.',
    'geo.area.grid.step.add': 'Ensemen: {eq}. La surfatscha è {a}.',
    'geo.area.grid.step.figure': 'Figura {name}: {a}.',
    'geo.area.grid.step.same-perimeter':
      'Tut las trais figuras han la medema circumferenza, {u}. La surfatscha è tuttina differenta.',
    'geo.area.grid.step.largest': 'La figura {name} ha la pli gronda surfatscha.',
    'geo.area.grid.hint.inside':
      'La surfatscha èn ils quadratins endadens. Dumbra quai che la figura cuvra.',
    'geo.area.grid.hint.columns': 'Dumbra colonna per colonna e fa plus.',
    'geo.area.grid.hint.rows': '{rows} retschas da mintgamai {per} quadratins.',
    'geo.area.grid.hint.halves': 'Dumbra separadamain ils quadratins entirs ed ils mezs.',
    'geo.area.grid.hint.two-halves': 'Dus mezs quadratins èn in quadratin entir.',
    'geo.area.grid.hint.each': 'Dumbra tar mintga figura ils quadratins endadens.',
    'geo.area.grid.feedback.perimeter-instead':
      'Ti has dumbrà ils stritgs enturn enturn, quai è la circumferenza. La surfatscha èn ils quadratins endadens.',
    'geo.area.grid.feedback.half-as-whole':
      'Ti has dumbrà mintga mez quadratin sco entir. Dus mezs èn in entir.',

    'geo.rect.perimeter.prompt.rect': 'Quinta la circumferenza dal rectangul.',
    'geo.rect.perimeter.prompt.square': 'In quadrat ha la vart {a}. Quinta la circumferenza.',
    'geo.rect.perimeter.prompt.missing':
      'Il rectangul ha la circumferenza {u}. Quant lunga è l’autra vart?',
    'geo.rect.perimeter.prompt.fence':
      'In iert da verdura è {a} lung e {b} lad. Quanta saiv dovri enturn enturn?',
    'geo.rect.perimeter.prompt.gate':
      'In iert è {a} lung e {b} lad. Enturn enturn vegn ina saiv, ma 1 m resta liber per la porta. Quant lunga vegn la saiv?',
    'geo.rect.perimeter.prompt.frame':
      'In maletg è {a} lad e {b} aut. Enturn enturn vegn ina lista da lain. Quant lunga è la lista?',
    'geo.rect.perimeter.prompt.hall':
      'Ina sala da gimnastica è {a} lunga e {b} lada. Ti curras ina giada enturn sper las paraids. Quant lunsch curras ti?',
    'geo.rect.perimeter.step.four':
      'In rectangul ha quatter varts: duas giadas la lunghezza e duas giadas la ladezza.',
    'geo.rect.perimeter.step.square': 'In quadrat ha quatter varts tuttina lungas.',
    'geo.rect.perimeter.step.add': 'Fa plus cun tut las quatter varts: {eq}. Pli curt: {eq2}.',
    'geo.rect.perimeter.step.gate': 'Senza la porta: {eq}.',
    'geo.rect.perimeter.step.result': 'La circumferenza è {u}.',
    'geo.rect.perimeter.step.result-fence': 'La saiv è {u} lunga.',
    'geo.rect.perimeter.step.halve':
      'En la circumferenza èn duas lunghezzas e duas ladezzas. La mesadad è ina lunghezza plus ina ladezza: {eq}.',
    'geo.rect.perimeter.step.subtract': 'Prenda davent la vart enconuschenta: {eq}.',
    'geo.rect.perimeter.step.side': 'L’autra vart è {b} lunga.',
    'geo.rect.perimeter.hint.walk': 'Va ina giada enturn il rectangul. Quantas varts ha el?',
    'geo.rect.perimeter.hint.sides': 'Duas varts èn {a} lungas, duas varts èn {b} lungas.',
    'geo.rect.perimeter.hint.square': 'Tut las quatter varts èn {a} lungas.',
    'geo.rect.perimeter.hint.two-each': 'En la circumferenza èn duas lunghezzas e duas ladezzas.',
    'geo.rect.perimeter.hint.halve': 'La mesadad da {u} è ina lunghezza plus ina ladezza.',
    'geo.rect.perimeter.feedback.two-sides':
      'Ti has fatg plus mo cun duas varts. Il rectangul ha quatter varts: Va ina giada enturn enturn.',
    'geo.rect.perimeter.feedback.product':
      'Ti has multiplitgà, quai dat la surfatscha. La circumferenza è ina lunghezza: Fa plus cun las varts.',
    'geo.rect.perimeter.feedback.missing-not-halved':
      'Suenter la subtracziun restan duas varts tschertgadas, betg ina. Divida il rest anc tras 2.',

    'geo.rect.area.prompt.rect': 'Quinta la surfatscha dal rectangul.',
    'geo.rect.area.prompt.missing':
      'Il rectangul ha la surfatscha {A}. Quant lunga è l’autra vart?',
    'geo.rect.area.prompt.square-side': 'In quadrat ha la surfatscha {A}. Quant lunga è ina vart?',
    'geo.rect.area.prompt.room':
      'Ina stanza è {a} lunga e {b} lada. Quant parchet dovri per il fund?',
    'geo.rect.area.prompt.lawn':
      'Ina prada è {a} lunga e {b} lada. Quant gronda è la surfatscha da la prada?',
    'geo.rect.area.prompt.poster': 'In placat è {a} lad e {b} aut. Quant gronda è sia surfatscha?',
    'geo.rect.area.step.rows':
      'En il rectangul {rows, plural, one {ha plaz # retscha} other {han plaz # retschas}} da mintgamai {per} quadrats da 1 {unit, select, cm2 {cm²} other {m²}}.',
    'geo.rect.area.step.rows.spoken':
      'En il rectangul {rows, plural, one {ha plaz # retscha} other {han plaz # retschas}} da mintgamai {per} quadrats da 1 {unit, select, cm2 {centimeter quadrat} other {meter quadrat}}.',
    'geo.rect.area.step.multiply': 'Surfatscha = lunghezza giada ladezza: {eq}.',
    'geo.rect.area.step.result': 'La surfatscha è {A}.',
    'geo.rect.area.step.missing':
      'Surfatscha = lunghezza giada ladezza. Pia: {a} giada quant dat {A}?',
    'geo.rect.area.step.divide': 'Quinta a l’enviers: {eq}.',
    'geo.rect.area.step.side': 'La vart è {b} lunga.',
    'geo.rect.area.step.square':
      'Tar il quadrat èn omaduas varts tuttina lungas. Tge dumber giada sasez dat {A}?',
    'geo.rect.area.step.square-check': 'I vala: {eq}.',
    'geo.rect.area.hint.inverse': 'Surfatscha = lunghezza giada ladezza. Quinta a l’enviers.',
    'geo.rect.area.hint.times': '{a} giada quant dat {A}?',
    'geo.rect.area.hint.square': 'Omaduas varts dal quadrat èn tuttina lungas.',
    'geo.rect.area.hint.square-times': 'Tge dumber giada sasez dat {A}?',
    'geo.rect.area.hint.lawn': 'La surfatscha è la prada, betg la saiv: Quants quadrats han plaz?',
    'geo.rect.area.hint.rows':
      '{rows, plural, one {# retscha} other {# retschas}} da mintgamai {per} quadrats.',
    'geo.rect.area.feedback.sum':
      'Ti has fatg plus cun las varts. Per la surfatscha multiplitgeschas ti: retschas giada quadrats per retscha.',
    'geo.rect.area.feedback.perimeter-instead':
      'Quai è la circumferenza, la saiv enturn enturn. La surfatscha è la prada endadens: lunghezza giada ladezza.',
    'geo.rect.area.feedback.missing-subtract':
      'Ti has fatg minus. La surfatscha è in product: {a} giada quant dat {A}?',

    'geo.area.composite.prompt.area':
      'Quinta la surfatscha da la figura. Tut las varts stattan en angel dretg ina sin l’autra.',
    'geo.area.composite.prompt.perimeter':
      'Quinta la circumferenza da la figura. Tut las varts stattan en angel dretg ina sin l’autra.',
    'geo.area.composite.prompt.wall':
      'Ina pictura malegia ina paraid, ma betg la fanestra. Quant gronda è la surfatscha da malegiar?',
    'geo.area.composite.prompt.lawn':
      'En ina prada è in stagn. Quant gronda è la surfatscha da la prada senza il stagn?',
    'geo.area.composite.step.whole': 'L’entira surfatscha: {eq}.',
    'geo.area.composite.step.hole-wall': 'La fanestra: {eq}.',
    'geo.area.composite.step.hole-lawn': 'Il stagn: {eq}.',
    'geo.area.composite.step.subtract': 'Fa minus: {eq}. La surfatscha è {A}.',
    'geo.area.composite.step.missing':
      'Varts visavi èn ensemen tuttina lungas. La vart che manca: {eq}.',
    'geo.area.composite.step.missing-2': 'Medemamain: {eq}.',
    'geo.area.composite.step.missing-notch': 'Las duas varts da l’entagl èn tuttina lungas: {s}.',
    'geo.area.composite.step.missing-left': 'La vart sanestra è uschè lunga sco la dretga: {s}.',
    'geo.area.composite.step.all-sides': 'Fa plus cun tut las {k} varts: {eq}.',
    'geo.area.composite.step.perimeter': 'La circumferenza è {u}.',
    'geo.area.composite.step.split': 'Decumpona la figura cun ina lingia en dus rectanguls.',
    'geo.area.composite.step.part-bottom': 'Il rectangul sut: {eq}.',
    'geo.area.composite.step.part-top': 'Il rectangul sura: {eq}.',
    'geo.area.composite.step.add': 'Ensemen: {eq}. La surfatscha è {A}.',
    'geo.area.composite.hint.split': 'Decumpona la figura en dus rectanguls.',
    'geo.area.composite.hint.cut':
      'Tira ina lingia là, nua che la figura daventa pli stretga. Quinta mintga rectangul per sai.',
    'geo.area.composite.hint.opposite':
      'Varts visavi èn ensemen tuttina lungas. Uschia chattas ti las varts che mancan.',
    'geo.area.composite.hint.complete':
      'Quinta l’emprim l’entira surfatscha, sco sche nagut na mancass.',
    'geo.area.composite.hint.subtract': 'Prenda lura davent il toc che manca.',
    'geo.area.composite.hint.count-sides':
      'La figura ha {k} varts. Tuttas tutgan tar la circumferenza, er quellas senza dumber.',
    'geo.area.composite.feedback.enclosing':
      'Quai è la surfatscha da l’entir rectangul. In toc manca: Prenda el davent.',
    'geo.area.composite.feedback.overlap-twice':
      'Ti has dumbrà in toc duas giadas. Decumpona la figura cun ina suletta lingia, lura na sa surponan las parts betg.',
    'geo.area.composite.feedback.labelled-only':
      'Ti has fatg plus mo cun las varts cun dumber. Quinta l’emprim las varts che mancan e fa lura plus cun tuttas.',

    'geo.triangle.area.prompt.right':
      'In quadratin è 1 cm lung. Quinta la surfatscha dal triangel cun angel dretg.',
    'geo.triangle.area.prompt.triangle': 'Quinta la surfatscha dal triangel.',
    'geo.triangle.area.prompt.parallelogram': 'Quinta la surfatscha dal parallelogram.',
    'geo.triangle.area.prompt.missing-h-triangle':
      'Il triangel ha la surfatscha {A}. Quant lunga è l’autezza?',
    'geo.triangle.area.prompt.missing-g-triangle':
      'Il triangel ha la surfatscha {A}. Quant lunga è la basa?',
    'geo.triangle.area.prompt.missing-h-parallelogram':
      'Il parallelogram ha la surfatscha {A}. Quant lunga è l’autezza?',
    'geo.triangle.area.prompt.missing-g-parallelogram':
      'Il parallelogram ha la surfatscha {A}. Quant lunga è la basa?',
    'geo.triangle.area.step.legs':
      'Las duas varts vi da l’angel dretg èn basa ed autezza: g = {g}, h = {h}. Il triangel è la mesadad dal rectangul.',
    'geo.triangle.area.step.base-height':
      'Basa g = {g}, autezza h = {h}. L’autezza stat en angel dretg sin la basa.',
    'geo.triangle.area.step.not-slant': 'La vart sbiessa ({s}) na dovras ti betg.',
    'geo.triangle.area.step.outside': 'L’autezza è qua ordaifer il triangel. Ella vala tuttina.',
    'geo.triangle.area.step.half': 'Il rectangul g giada h: {eq}.',
    'geo.triangle.area.step.result': 'Il triangel è la mesadad da quai: {eq}. La surfatscha è {A}.',
    'geo.triangle.area.step.move':
      'Taglia giu a sanestra in triangel e metta el a dretga. Uschia resulta in rectangul g giada h. La vart sbiessa ({s}) na quinta betg.',
    'geo.triangle.area.step.parallelogram-area':
      'Surfatscha = g giada h: {eq}. La surfatscha è {A}.',
    'geo.triangle.area.step.double':
      'Il triangel è la mesadad dal rectangul g giada h. Il rectangul è dubel uschè grond: {eq}.',
    'geo.triangle.area.step.parallelogram-formula':
      'Tar il parallelogram è la surfatscha g giada h.',
    'geo.triangle.area.step.divide-h': 'Quinta a l’enviers: {eq}.',
    'geo.triangle.area.step.divide-g': 'Quinta a l’enviers: {eq}.',
    'geo.triangle.area.step.result-h': 'L’autezza è {x}.',
    'geo.triangle.area.step.result-g': 'La basa è {x}.',
    'geo.triangle.area.hint.half': 'Il triangel è la mesadad d’in rectangul.',
    'geo.triangle.area.hint.legs': 'Dumbra ils quadratins da las duas varts vi da l’angel dretg.',
    'geo.triangle.area.hint.height':
      'Prenda l’autezza: la lingia stritgada cun l’angel dretg, betg la vart sbiessa.',
    'geo.triangle.area.hint.parallelogram':
      'Taglia giu in triangel e metta el da l’autra vart: I resulta in rectangul.',
    'geo.triangle.area.hint.formula': 'Surfatscha = g giada h tras 2.',
    'geo.triangle.area.hint.double': 'Dubla l’emprim la surfatscha: Quai è g giada h.',
    'geo.triangle.area.hint.inverse': 'Surfatscha = g giada h. Quinta a l’enviers.',
    'geo.triangle.area.feedback.no-half':
      'Quai è l’entir rectangul g giada h. Il triangel è mo la mesadad da quai.',
    'geo.triangle.area.feedback.no-half-missing':
      'Il triangel è mo la mesadad dal rectangul g giada h. Dubla l’emprim la surfatscha.',
    'geo.triangle.area.feedback.slant-side':
      'Ti has prendì la vart sbiessa. L’autezza stat en angel dretg sin la basa: Prenda la lingia stritgada.',
    'geo.triangle.area.feedback.parallelogram-halved':
      'Il parallelogram n’è nagin triangel. Taglia giu e metta enturn: I daventa in entir rectangul g giada h, betg la mesadad.',
    'geo.triangle.area.feedback.parallelogram-halved-missing':
      'Tar il parallelogram è la surfatscha g giada h, senza far la mesadad. Quinta a l’enviers cun g giada h.',
    'geo.triangle.area.feedback.parallelogram-sides':
      'Ti has multiplitgà las duas varts. Tar il parallelogram dovras ti l’autezza, betg la vart sbiessa.',

    'geo.perimeter-area.lesson.walk':
      'La circumferenza è la via ina giada enturn la figura, sco ina saiv enturn in iert. Ti vas sin las lingias e dumbras ils stritgs.',
    'geo.perimeter-area.lesson.walk-count':
      'Tar il rectangul cun 5 e 3 quadratins: {eq}. La circumferenza è 16 cm. Marca il chantun, nua che ti cumenzas.',
    'geo.perimeter-area.lesson.cover':
      'La surfatscha di, quant plaz che la figura cuvra, sco plattas sin in fund. Ti dumbras ils quadratins endadens. In quadratin è 1 cm².',
    'geo.perimeter-area.lesson.halves':
      'Intgins quadratins èn mo per mesadad en la figura. Dus mezs quadratins èn in entir.',
    'geo.perimeter-area.lesson.fence':
      'In rectangul ha duas varts lungas e duas curtas. Per la circumferenza fas ti plus cun tut las quatter: {eq}. Pli curt: {eq2}. Il dissegn n’è betg en scala: Quinta cun ils dumbers.',
    'geo.perimeter-area.lesson.rows':
      'En il rectangul han plaz 4 retschas da mintgamai 7 quadratins. Quai èn {eq} quadratins, pia 28 cm².',
    'geo.perimeter-area.lesson.formula':
      'Ti na stos betg dumbrar mintga quadratin: surfatscha = lunghezza giada ladezza, curt A = a · b. L’unitad è cm² u m².',
    'geo.perimeter-area.lesson.formula.spoken':
      'Ti na stos betg dumbrar mintga quadratin: surfatscha è lunghezza giada ladezza. L’unitad è centimeter quadrat u meter quadrat.',
    'geo.perimeter-area.lesson.fence-lawn':
      'La circumferenza è la saiv enturn l’iert, la surfatscha è la prada en l’iert. Tar il rectangul 7 cm giada 4 cm è la saiv 22 cm lunga, la prada 28 cm² gronda.',
    'geo.perimeter-area.lesson.same-perimeter':
      'Omadus rectanguls han la circumferenza 16 cm. Il lung ha 12 cm² surfatscha, il quadrat 16 cm². Medema circumferenza na vul betg dir medema surfatscha.',
    'geo.perimeter-area.lesson.split':
      'Ina furma en L decumponas ti cun ina lingia en dus rectanguls. Quinta omaduas surfatschas e fa plus.',
    'geo.perimeter-area.lesson.complete':
      'Sch’in toc manca, cumpletteschas ti la figura al grond rectangul. Quinta il grond rectangul e prenda davent il toc che manca.',
    'geo.perimeter-area.lesson.cut':
      'Tar il parallelogram taglias ti giu a sanestra in triangel e al mettas a dretga. I resulta in rectangul cun basa g ed autezza h. Pia: surfatscha = g giada h.',
    'geo.perimeter-area.lesson.two-triangles':
      'Dus triangels identics dattan in parallelogram. In triangel è pia la mesadad: surfatscha = g giada h tras 2.',

    'geo.perimeter-area.summary.h-perimeter': 'Circumferenza',
    'geo.perimeter-area.summary.perimeter':
      'La circumferenza è la lunghezza dal rom: ina giada enturn enturn, tut las varts ensemen. Ella è ina lunghezza, en cm u m.',
    'geo.perimeter-area.summary.perimeter-picture':
      'Rectangul 5 cm giada 3 cm: circumferenza 16 cm, surfatscha 15 cm².',
    'geo.perimeter-area.summary.h-area': 'Surfatscha',
    'geo.perimeter-area.summary.area':
      'La surfatscha dumbra quadrats: 1 cm² è in quadrat cun ina vart da 1 cm. Tar il rectangul: lunghezza giada ladezza, perquai che a retschas da mintgamai b quadrats han plaz.',
    'geo.perimeter-area.summary.same-perimeter':
      'Medema circumferenza (16 cm), surfatscha differenta: 12 cm² e 16 cm².',
    'geo.perimeter-area.summary.h-composite': 'Figuras cumponidas',
    'geo.perimeter-area.summary.composite':
      'Decumponer: divider en rectanguls e far plus cun las surfatschas. Cumplettar: cumplettar al grond rectangul e prender davent il toc che manca. Per la circumferenza quintan mo las varts dadora.',
    'geo.perimeter-area.summary.h-triangle': 'Triangel e parallelogram',
    'geo.perimeter-area.summary.triangle':
      'L’autezza h stat en angel dretg sin la basa g. Il triangel è la mesadad dal rectangul g giada h.',
    'geo.perimeter-area.summary.parallelogram':
      'Tar il parallelogram taglias ti giu in triangel e al mettas enturn: I resulta in rectangul g giada h. La vart sbiessa na dovras ti betg.',
    'geo.perimeter-area.summary.triangle-picture':
      'Dus triangels identics dattan in parallelogram cun la medema basa e la medema autezza.',
    'geo.perimeter-area.word.perimeter': 'circumferenza',
    'geo.perimeter-area.word.perimeter.meaning':
      'La lunghezza da la via ina giada enturn ina figura.',
    'geo.perimeter-area.word.area': 'surfatscha',
    'geo.perimeter-area.word.area.meaning': 'Quant plaz ch’ina figura cuvra.',
    'geo.perimeter-area.word.cm2': 'centimeter quadrat (cm²)',
    'geo.perimeter-area.word.cm2.spoken': 'centimeter quadrat',
    'geo.perimeter-area.word.cm2.meaning':
      'In quadrat cun ina vart da 1 cm. Medemamain: 1 m² è in quadrat cun ina vart da 1 m.',
    'geo.perimeter-area.word.base': 'basa',
    'geo.perimeter-area.word.base.meaning': 'La vart, sin la quala l’autezza stat.',
    'geo.perimeter-area.word.height': 'autezza',
    'geo.perimeter-area.word.height.meaning':
      'La distanza la pli curta dal chantun visavi a la basa; ella stat en angel dretg sin la basa.',
    'geo.perimeter-area.word.composite': 'decumponer e cumplettar',
    'geo.perimeter-area.word.composite.meaning':
      'Duas vias per figuras cumponidas: tagliar en parts u cumplettar ad in rectangul.',

    'geo.perimeter-area.use.garden.who': 'Ina famiglia cun in iert da famiglia',
    'geo.perimeter-area.use.garden':
      'L’iert da verdura è 6 m lung e 4 m lad. Per la saiv dovri la circumferenza, 20 m fildirom. Per la sem da prada sperasvi quinta la surfatscha, tar l’iert fissan quai 24 m².',
    'geo.perimeter-area.use.garden.slider': 'Lunghezza da l’iert (m)',
    'geo.perimeter-area.use.garden.fence': 'Saiv',
    'geo.perimeter-area.use.garden.area': 'Surfatscha',
    'geo.perimeter-area.use.parquet.who': 'Posadra da parchet AFC',
    'geo.perimeter-area.use.parquet':
      'Ella empusta parchet per ina stanza da 5 m giada 4 m, pia 20 m². Ella empusta in pau dapli, perquai ch’i restan tocs cun tagliar.',
    'geo.perimeter-area.use.parquet.slider': 'Lunghezza da la stanza (m), ladezza 4 m',
    'geo.perimeter-area.use.parquet.area': 'Surfatscha dal fund',
    'geo.perimeter-area.use.paint.who': 'Pictur AFC',
    'geo.perimeter-area.use.paint':
      'Ina paraid è 5 m lada e 2.5 m auta, pia 12.5 m². La fanestra mesira 1.5 m giada 1.2 m, pia 1.8 m². Malegià vegnan 12.5 − 1.8 = 10.7 m². Da quai dependa la quantitad da colur.',
    'geo.perimeter-area.use.lawn.who': 'Iertiera da cuntrada AFC',
    'geo.perimeter-area.use.lawn':
      'Ella planisescha ina prada en furma da L: 12 m giada 8 m, senza in chantun da 4 m giada 3 m. Il tarpun da prada cuvra 96 − 12 = 84 m². Per ils craps da rom quinta la circumferenza: 40 m.',
    'geo.perimeter-area.use.gable.who': 'Lennari AFC',
    'geo.perimeter-area.use.gable':
      'Il pignun d’ina chasa è in triangel cun 9 m basa e 4 m autezza. Per il revestiment da lain quinta el 9 giada 4 tras 2 = 18 m².',
    'geo.perimeter-area.use.gable.slider': 'Autezza dal pignun (m)',
    'geo.perimeter-area.use.gable.area': 'Surfatscha dal pignun',
  },
}
