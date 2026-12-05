/**
 * Messages of qty.area-volume-units (vocabulary: theory.md section 9). Unit symbols are
 * messages with a spoken name, so read-aloud says "Quadratmeter", not "m hoch 2".
 * Decimals in texts follow the locale notation (3,05 m² in fr-CH and it-CH). Romansh is
 * AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'qty.area-volume-units.unit.km2': 'km²',
    'qty.area-volume-units.unit.km2.spoken': 'Quadratkilometer',
    'qty.area-volume-units.unit.ha': 'ha',
    'qty.area-volume-units.unit.ha.spoken': '{n, plural, one {Hektare} other {Hektaren}}',
    'qty.area-volume-units.unit.a': 'a',
    'qty.area-volume-units.unit.a.spoken': '{n, plural, one {Are} other {Aren}}',
    'qty.area-volume-units.unit.m2': 'm²',
    'qty.area-volume-units.unit.m2.spoken': 'Quadratmeter',
    'qty.area-volume-units.unit.dm2': 'dm²',
    'qty.area-volume-units.unit.dm2.spoken': 'Quadratdezimeter',
    'qty.area-volume-units.unit.cm2': 'cm²',
    'qty.area-volume-units.unit.cm2.spoken': 'Quadratzentimeter',
    'qty.area-volume-units.unit.mm2': 'mm²',
    'qty.area-volume-units.unit.mm2.spoken': 'Quadratmillimeter',
    'qty.area-volume-units.unit.km3': 'km³',
    'qty.area-volume-units.unit.km3.spoken': 'Kubikkilometer',
    'qty.area-volume-units.unit.m3': 'm³',
    'qty.area-volume-units.unit.m3.spoken': 'Kubikmeter',
    'qty.area-volume-units.unit.l': 'l',
    'qty.area-volume-units.unit.l.spoken': 'Liter',
    'qty.area-volume-units.unit.dm3': 'dm³',
    'qty.area-volume-units.unit.dm3.spoken': 'Kubikdezimeter',
    'qty.area-volume-units.unit.ml': 'ml',
    'qty.area-volume-units.unit.ml.spoken': 'Milliliter',
    'qty.area-volume-units.unit.cm3': 'cm³',
    'qty.area-volume-units.unit.cm3.spoken': 'Kubikzentimeter',
    'qty.area-volume-units.unit.mm3': 'mm³',
    'qty.area-volume-units.unit.mm3.spoken': 'Kubikmillimeter',
    'qty.area-volume-units.len.km': 'km',
    'qty.area-volume-units.len.km.spoken': 'Kilometer',
    'qty.area-volume-units.len.m': 'm',
    'qty.area-volume-units.len.m.spoken': 'Meter',
    'qty.area-volume-units.len.dm': 'dm',
    'qty.area-volume-units.len.dm.spoken': 'Dezimeter',
    'qty.area-volume-units.len.cm': 'cm',
    'qty.area-volume-units.len.cm.spoken': 'Zentimeter',
    'qty.area-volume-units.len.mm': 'mm',
    'qty.area-volume-units.len.mm.spoken': 'Millimeter',
    'qty.area-volume-units.qty': '{v} {u}',
    'qty.area-volume-units.qty2': '{a} {A} {b} {B}',
    'qty.area-volume-units.label.side': '10 {len}',
    'qty.area-volume-units.option.same': 'Beide sind gleich gross',
    'qty.area-volume-units.prompt': 'Wie viele {to} sind {q}?',
    'qty.area-volume-units.prompt.grid':
      'Jedes Häuschen ist 1 {small}. Jedes grosse Quadrat ist 1 {big}. Wie viele {to} sind {q}?',
    'qty.area-volume-units.fact': '1 {big} = {F} {small}',
    'qty.area-volume-units.fact.spoken': '1 {big} sind {F} {small}.',
    'qty.area-volume-units.why.l':
      'Ein Liter ist ein Würfel mit Kanten von 1 Dezimeter: 1 Liter ist 1 Kubikdezimeter.',
    'qty.area-volume-units.why.ml':
      'Ein Milliliter ist ein Würfel mit Kanten von 1 Zentimeter: 1 Milliliter ist 1 Kubikzentimeter.',
    'qty.area-volume-units.why.square':
      '1 {big} ist ein Quadrat mit Seiten von 1 {bigLen}, also {f} {smallLen}. Darin liegen {product} Quadrate von 1 {small}.',
    'qty.area-volume-units.why.cube':
      '1 {big} ist ein Würfel mit Kanten von 1 {bigLen}, also {f} {smallLen}. Darin liegen {product} Würfel von 1 {small}.',
    'qty.area-volume-units.why.land':
      '1 {big} ist ein Quadrat mit Seiten von {side}. Darin liegen {product} Quadrate von 1 {small}.',
    'qty.area-volume-units.why.chain':
      'In der Einheitentabelle ist jeder Schritt mal {base}. Von {big} bis {small} sind es {steps} Schritte.',
    'qty.area-volume-units.step.mul':
      'Die neue Einheit ist kleiner, also wird die Zahl grösser: {eq}',
    'qty.area-volume-units.step.div':
      'Die neue Einheit ist grösser, also wird die Zahl kleiner: {eq}',
    'qty.area-volume-units.step.table':
      'In der Einheitentabelle hat jede Einheit {k} Stellen. Schreibe {q} hinein und lies in {to} ab.',
    'qty.area-volume-units.step.mixed-big': 'Verwandle zuerst {q} in {to}: {eq}',
    'qty.area-volume-units.step.mixed-small': 'Die {q} sind {r}: {eq}',
    'qty.area-volume-units.step.mixed-add': 'Zähle {q} dazu: {eq}',
    'qty.area-volume-units.step.both-in': 'Schreibe beide Flächen in {to}: {q} = {r}.',
    'qty.area-volume-units.step.both-in.spoken': 'Schreibe beide Flächen in {to}: {q} sind {r}.',
    'qty.area-volume-units.step.same': 'Beide Flächen sind gleich gross.',
    'qty.area-volume-units.step.larger': '{a} sind mehr als {b}. Also ist {q} grösser.',
    'qty.area-volume-units.result': 'Ergebnis: {q} = {r}',
    'qty.area-volume-units.result.spoken': 'Ergebnis: {q} sind {r}.',
    'qty.area-volume-units.hint.down':
      '1 {big} = {F} {small}. Die neue Einheit ist kleiner, also wird die Zahl grösser.',
    'qty.area-volume-units.hint.down.spoken':
      '1 {big} sind {F} {small}. Die neue Einheit ist kleiner, also wird die Zahl grösser.',
    'qty.area-volume-units.hint.up':
      '1 {big} = {F} {small}. Die neue Einheit ist grösser, also wird die Zahl kleiner.',
    'qty.area-volume-units.hint.up.spoken':
      '1 {big} sind {F} {small}. Die neue Einheit ist grösser, also wird die Zahl kleiner.',
    'qty.area-volume-units.hint.grid':
      'Zähle die Häuschen in einem grossen Quadrat: 10 Reihen zu 10 Häuschen.',
    'qty.area-volume-units.hint.mixed-small': 'Verwandle zuerst {q} in {to}.',
    'qty.area-volume-units.hint.mixed-big':
      '1 {big} = {F} {small}. In der Einheitentabelle hat jede Flächeneinheit zwei Stellen.',
    'qty.area-volume-units.hint.mixed-big.spoken':
      '1 {big} sind {F} {small}. In der Einheitentabelle hat jede Flächeneinheit zwei Stellen.',
    'qty.area-volume-units.hint.both-in': 'Schreibe beide Flächen in {to}.',
    'qty.area-volume-units.feedback.wrong-direction':
      'Achte auf die Richtung: Ist die neue Einheit grösser, braucht es weniger davon. Dann wird die Zahl kleiner, nicht grösser.',
    'qty.area.units.prompt.compare': 'Was ist grösser?',
    'qty.area.units.hint.factor':
      'Bei Flächen ist jeder Schritt mal 100, nicht mal 10: Ein grosses Quadrat hat 10 Reihen zu 10 kleinen Quadraten.',
    'qty.area.units.feedback.length-factor':
      'Mal 10 gilt für Längen. Ein grosses Quadrat hat 10 Reihen zu 10 kleinen Quadraten: Bei Flächen ist jeder Schritt mal 100.',
    'qty.area.units.feedback.digits-as-unit':
      'In der Einheitentabelle hat jede Flächeneinheit zwei Stellen. Schreibe die Dezimalzahl hinein und fülle leere Stellen mit Nullen.',
    'qty.area.units.feedback.mixed-joined':
      'Die beiden Zahlen nebeneinander zu schreiben geht hier nicht. Verwandle zuerst {q} in {to} und zähle dann {r} dazu.',
    'qty.area.units.feedback.zero-dropped':
      'Jede Flächeneinheit hat zwei Stellen nach dem Punkt, nicht eine: {q} sind {r}.',
    'qty.volume.units.prompt.tank': 'Ein Wassertank fasst {q}. Wie viele Liter sind das?',
    'qty.volume.units.hint.factor':
      'Bei Volumen ist jeder Schritt mal 1000: Ein grosser Würfel hat 10 Schichten zu 10 mal 10 kleinen Würfeln. 1 Liter ist 1 Kubikdezimeter, 1 Milliliter ist 1 Kubikzentimeter.',
    'qty.volume.units.feedback.area-factor':
      'Mal 100 gilt für Flächen. Ein Würfel hat 10 mal 10 mal 10 kleine Würfel: Bei Volumen ist jeder Schritt mal 1000.',
    'qty.volume.units.feedback.length-factor':
      'Mal 10 gilt für Längen. Ein Würfel hat 10 Schichten zu 100 kleinen Würfeln: Bei Volumen ist jeder Schritt mal 1000.',
    'qty.volume.units.feedback.litre-as-cm3':
      'Ein Liter ist ein Würfel von 1 Dezimeter, also 1000 Kubikzentimeter. Erst ein Milliliter ist 1 Kubikzentimeter.',
    'qty.area.ha.prompt.fit': '{s} Welche Einheit passt?',
    'qty.area.ha.fit.stamp': 'Eine Briefmarke ist etwa {v} … gross.',
    'qty.area.ha.fit.sheet': 'Ein Blatt Papier im Format A4 ist etwa {v} … gross.',
    'qty.area.ha.fit.classroom': 'Ein Schulzimmer ist etwa {v} … gross.',
    'qty.area.ha.fit.flat': 'Eine 3½-Zimmer-Wohnung ist etwa {v} … gross.',
    'qty.area.ha.fit.garden': 'Ein Schrebergarten ist etwa {v} … gross.',
    'qty.area.ha.fit.plot': 'Der Bauplatz für ein Einfamilienhaus ist etwa {v} … gross.',
    'qty.area.ha.fit.pitch': 'Ein Fussballplatz ist etwa {v} … gross.',
    'qty.area.ha.fit.farm': 'Ein Bauernhof in der Schweiz hat im Durchschnitt etwa {v} … Land.',
    'qty.area.ha.fit.canton': 'Der Kanton Zug ist etwa {v} … gross.',
    'qty.area.ha.fit.switzerland': 'Die Schweiz ist etwa {v} … gross.',
    'qty.area.ha.prompt.field':
      'Ein rechteckiges Feld ist {L} lang und {W} breit. Wie viele Hektaren ist es gross?',
    'qty.area.ha.step.fit-cm2':
      '1 Quadratzentimeter ist ein Quadrat mit Seiten von 1 Zentimeter, etwa so gross wie ein Fingernagel.',
    'qty.area.ha.step.fit-dm2':
      '1 Quadratdezimeter ist ein Quadrat mit Seiten von 10 Zentimetern, etwa so gross wie eine Handfläche.',
    'qty.area.ha.step.fit-m2':
      '1 Quadratmeter ist ein Quadrat mit Seiten von 1 Meter, etwa so gross wie ein kleiner Tisch.',
    'qty.area.ha.step.fit-a':
      '1 Are ist ein Quadrat mit Seiten von 10 Metern, etwa anderthalb Schulzimmer.',
    'qty.area.ha.step.fit-ha':
      '1 Hektare ist ein Quadrat mit Seiten von 100 Metern, etwas grösser als ein Fussballplatz.',
    'qty.area.ha.step.fit-km2':
      '1 Quadratkilometer ist ein Quadrat mit Seiten von 1 Kilometer, so gross wie etwa 140 Fussballplätze.',
    'qty.area.ha.step.fit': 'Darum passt {u}.',
    'qty.area.ha.step.area': 'Fläche = Länge mal Breite: {eq}. Das Feld ist {q} gross.',
    'qty.area.ha.hint.table':
      'Quadratkilometer, Hektare, Are, Quadratmeter: Von einer Einheit zur nächsten ist es immer mal 100.',
    'qty.area.ha.hint.fit':
      'Stell dir die Fläche als Quadrat vor. Wie lang wäre eine Seite: 1 Zentimeter, 1 Meter, 10 Meter, 100 Meter oder 1 Kilometer?',
    'qty.area.ha.hint.fit-squares':
      'Eine Are ist ein Quadrat von 10 Metern, eine Hektare eines von 100 Metern, ein Quadratkilometer eines von 1 Kilometer.',
    'qty.area.ha.hint.field': 'Rechne zuerst die Fläche in Quadratmetern aus: Länge mal Breite.',
    'qty.area.ha.feedback.hecto-hundred':
      'Eine Hektare ist ein Quadrat von 100 Metern mal 100 Metern: 100 mal 100 Quadratmeter. 100 Quadratmeter sind erst eine Are.',
    'qty.area.ha.feedback.are-ten':
      'Eine Are ist ein Quadrat von 10 Metern mal 10 Metern. Darin liegen 10 mal 10, also 100 Quadratmeter.',
    'qty.area.ha.feedback.kilo-thousand':
      'Ein Quadratkilometer ist ein Quadrat von 1 Kilometer mal 1 Kilometer: 10 mal 10 Quadrate von einer Hektare, also 100 Hektaren.',
    'qty.area.units.lesson.grid':
      'Ein Quadratdezimeter ist ein Quadrat mit Seiten von 1 dm, also 10 cm. Auf Karopapier sind das 10 Reihen zu 10 Häuschen von 1 cm². Also ist 1 dm² = 100 cm², nicht 10.',
    'qty.area.units.lesson.grid.spoken':
      'Ein Quadratdezimeter ist ein Quadrat mit Seiten von einem Dezimeter, also zehn Zentimetern. Auf Karopapier sind das zehn Reihen zu zehn Häuschen von einem Quadratzentimeter. Also ist ein Quadratdezimeter hundert Quadratzentimeter, nicht zehn.',
    'qty.area.units.lesson.steps':
      'Genau so ist 1 m² = 100 dm² und 1 cm² = 100 mm². In der Flächentabelle ist jeder Schritt mal 100. Wird die Einheit kleiner, wird die Zahl grösser.',
    'qty.area.units.lesson.steps.spoken':
      'Genau so ist ein Quadratmeter hundert Quadratdezimeter und ein Quadratzentimeter hundert Quadratmillimeter. In der Flächentabelle ist jeder Schritt mal hundert. Wird die Einheit kleiner, wird die Zahl grösser.',
    'qty.area.units.lesson.table':
      'In der Einheitentabelle hat jede Flächeneinheit zwei Stellen. {q} steht so darin: Fülle die leere Stelle mit 0. Lies in dm² ab: {r}. Lies in m² ab: {s}.',
    'qty.area.units.lesson.table.spoken':
      'In der Einheitentabelle hat jede Flächeneinheit zwei Stellen. {q} steht so darin: Fülle die leere Stelle mit null. In Quadratdezimetern sind das {r}, in Quadratmetern {s}.',
    'qty.volume.units.lesson.layers':
      'Ein Kubikdezimeter ist ein Würfel mit Kanten von 10 cm. Eine Schicht am Boden hat 10 mal 10, also 100 Würfelchen von 1 cm³. Es gibt 10 Schichten: 1 dm³ = 1000 cm³. Bei Volumen ist jeder Schritt mal 1000.',
    'qty.volume.units.lesson.layers.spoken':
      'Ein Kubikdezimeter ist ein Würfel mit Kanten von zehn Zentimetern. Eine Schicht am Boden hat zehn mal zehn, also hundert Würfelchen von einem Kubikzentimeter. Es gibt zehn Schichten: ein Kubikdezimeter sind tausend Kubikzentimeter. Bei Volumen ist jeder Schritt mal tausend.',
    'qty.volume.units.lesson.litre':
      'Ein Liter ist genau 1 dm³: eine Milchpackung. Ein Milliliter ist 1 cm³: etwa ein Zuckerwürfel. In 1 m³ haben 1000 Liter Platz.',
    'qty.volume.units.lesson.litre.spoken':
      'Ein Liter ist genau ein Kubikdezimeter: eine Milchpackung. Ein Milliliter ist ein Kubikzentimeter: etwa ein Zuckerwürfel. In einem Kubikmeter haben tausend Liter Platz.',
    'qty.area.ha.lesson.squares':
      'Eine Are ist ein Quadrat mit Seiten von 10 m: 10 Reihen zu 10 Quadratmetern, also 100 m². Eine Hektare ist ein Quadrat mit Seiten von 100 m: 100 Aren, etwas mehr als ein Fussballplatz.',
    'qty.area.ha.lesson.squares.spoken':
      'Eine Are ist ein Quadrat mit Seiten von zehn Metern: zehn Reihen zu zehn Quadratmetern, also hundert Quadratmeter. Eine Hektare ist ein Quadrat mit Seiten von hundert Metern: hundert Aren, etwas mehr als ein Fussballplatz.',
    'qty.area.ha.lesson.table':
      'Aren und Hektaren füllen die Lücke zwischen m² und km². Von km² über ha und a bis m² ist jeder Schritt mal 100.',
    'qty.area.ha.lesson.table.spoken':
      'Aren und Hektaren füllen die Lücke zwischen Quadratmeter und Quadratkilometer. Vom Quadratkilometer über Hektare und Are bis zum Quadratmeter ist jeder Schritt mal hundert.',
    'qty.area-volume-units.summary.h-area': 'Flächenmasse',
    'qty.area-volume-units.summary.area-rule':
      'Eine Flächeneinheit ist ein Quadrat. Die Seite ist 10-mal so lang wie bei der nächstkleineren Einheit, darum ist jeder Schritt mal 10 · 10 = 100.',
    'qty.area-volume-units.summary.grid': '1 dm² sind 10 Reihen zu 10 cm²: 100 cm².',
    'qty.area-volume-units.summary.table':
      'Einheitentabelle: zwei Stellen pro Flächeneinheit. 3 m² 5 dm² = 305 dm² = 3.05 m².',
    'qty.area-volume-units.summary.h-land': 'Aren, Hektaren, Quadratkilometer',
    'qty.area-volume-units.summary.land-rule':
      'Eine Are ist ein Quadrat von 10 m, eine Hektare eines von 100 m, ein Quadratkilometer eines von 1 km. Auch hier ist jeder Schritt mal 100.',
    'qty.area-volume-units.summary.h-volume': 'Raummasse und Liter',
    'qty.area-volume-units.summary.volume-rule':
      'Eine Volumeneinheit ist ein Würfel: 10 Schichten zu 10 · 10 kleinen Würfeln. Jeder Schritt ist mal 1000. Dazu: 1 l = 1 dm³ und 1 ml = 1 cm³.',
    'qty.area-volume-units.summary.litre': '1 m³ = 1000 dm³ = 1000 l, 1 dm³ = 1000 cm³ = 1000 ml.',
    'qty.area-volume-units.summary.word.area': 'Fläche, Flächeninhalt',
    'qty.area-volume-units.summary.word.area.meaning':
      'Wie viel Platz eine Figur auf dem Boden oder auf dem Papier bedeckt.',
    'qty.area-volume-units.summary.word.square-metre': 'Quadratmeter (m²)',
    'qty.area-volume-units.summary.word.square-metre.meaning':
      'Die Fläche eines Quadrats mit Seiten von 1 m.',
    'qty.area-volume-units.summary.word.hectare': 'Are (a), Hektare (ha)',
    'qty.area-volume-units.summary.word.hectare.meaning':
      'Flächen für Land: ein Quadrat von 10 m und eines von 100 m Seitenlänge.',
    'qty.area-volume-units.summary.word.volume': 'Volumen, Rauminhalt',
    'qty.area-volume-units.summary.word.volume.meaning': 'Wie viel Platz ein Körper einnimmt.',
    'qty.area-volume-units.summary.word.cubic-metre': 'Kubikmeter (m³)',
    'qty.area-volume-units.summary.word.cubic-metre.meaning':
      'Das Volumen eines Würfels mit Kanten von 1 m.',
    'qty.area-volume-units.summary.word.litre': 'Liter (l)',
    'qty.area-volume-units.summary.word.litre.meaning':
      'So viel, wie in einen Würfel von 1 dm passt: 1 l = 1 dm³.',
    'qty.area-volume-units.use.flat.who': 'Eine Familie auf Wohnungssuche',
    'qty.area-volume-units.use.flat':
      'Zwei 3½-Zimmer-Wohnungen sind ausgeschrieben, eine mit {a}, eine mit {b}. Die zweite hat {d} mehr: etwa so viel wie ein kleines Kinderzimmer.',
    'qty.area-volume-units.use.aquarium.who': 'Eine Schülerin mit einem Aquarium',
    'qty.area-volume-units.use.aquarium':
      'Ihr Aquarium ist 60 cm lang, 30 cm breit und bis 35 cm hoch mit Wasser gefüllt. Das sind {v} = {w} = {l} Wasser.',
    'qty.area-volume-units.use.aquarium.slider': 'Wasserhöhe (cm)',
    'qty.area-volume-units.use.aquarium.cm3': 'Volumen',
    'qty.area-volume-units.use.aquarium.litres': 'Wasser',
    'qty.area-volume-units.use.parquet.who': 'Ein Bodenleger EFZ',
    'qty.area-volume-units.use.parquet':
      'Ein Zimmer ist {a} lang und {b} breit: {area}. Weil beim Zuschneiden etwa 10 % verloren gehen, bestellt er rund {order} Parkett.',
    'qty.area-volume-units.use.concrete.who': 'Eine Maurerin EFZ',
    'qty.area-volume-units.use.concrete':
      'Für eine Bodenplatte von {a} mal {b} und {d} Dicke bestellt sie {v} Beton. Der Betonwagen rechnet in Kubikmetern.',
    'qty.area-volume-units.use.concrete.slider': 'Dicke (cm)',
    'qty.area-volume-units.use.concrete.volume': 'Beton',
    'qty.area-volume-units.use.field.who': 'Eine Landwirtin EFZ',
    'qty.area-volume-units.use.field':
      'Sie plant Weizen auf einem Feld von 250 m mal 120 m. Das sind {m} oder {ha}. Saatgut und Dünger werden pro Hektare angegeben.',
    'qty.area-volume-units.use.register.who': 'Eine Geomatikingenieurin',
    'qty.area-volume-units.use.register':
      'Im Grundbuch steht die Fläche eines Grundstücks in Quadratmetern, zum Beispiel {m}. Im Gespräch mit Bauern heisst das oft {a}.',
  },
  'fr-CH': {
    'qty.area-volume-units.unit.km2': 'km²',
    'qty.area-volume-units.unit.km2.spoken':
      '{n, plural, one {kilomètre carré} other {kilomètres carrés}}',
    'qty.area-volume-units.unit.ha': 'ha',
    'qty.area-volume-units.unit.ha.spoken': '{n, plural, one {hectare} other {hectares}}',
    'qty.area-volume-units.unit.a': 'a',
    'qty.area-volume-units.unit.a.spoken': '{n, plural, one {are} other {ares}}',
    'qty.area-volume-units.unit.m2': 'm²',
    'qty.area-volume-units.unit.m2.spoken': '{n, plural, one {mètre carré} other {mètres carrés}}',
    'qty.area-volume-units.unit.dm2': 'dm²',
    'qty.area-volume-units.unit.dm2.spoken':
      '{n, plural, one {décimètre carré} other {décimètres carrés}}',
    'qty.area-volume-units.unit.cm2': 'cm²',
    'qty.area-volume-units.unit.cm2.spoken':
      '{n, plural, one {centimètre carré} other {centimètres carrés}}',
    'qty.area-volume-units.unit.mm2': 'mm²',
    'qty.area-volume-units.unit.mm2.spoken':
      '{n, plural, one {millimètre carré} other {millimètres carrés}}',
    'qty.area-volume-units.unit.km3': 'km³',
    'qty.area-volume-units.unit.km3.spoken':
      '{n, plural, one {kilomètre cube} other {kilomètres cubes}}',
    'qty.area-volume-units.unit.m3': 'm³',
    'qty.area-volume-units.unit.m3.spoken': '{n, plural, one {mètre cube} other {mètres cubes}}',
    'qty.area-volume-units.unit.l': 'l',
    'qty.area-volume-units.unit.l.spoken': '{n, plural, one {litre} other {litres}}',
    'qty.area-volume-units.unit.dm3': 'dm³',
    'qty.area-volume-units.unit.dm3.spoken':
      '{n, plural, one {décimètre cube} other {décimètres cubes}}',
    'qty.area-volume-units.unit.ml': 'ml',
    'qty.area-volume-units.unit.ml.spoken': '{n, plural, one {millilitre} other {millilitres}}',
    'qty.area-volume-units.unit.cm3': 'cm³',
    'qty.area-volume-units.unit.cm3.spoken':
      '{n, plural, one {centimètre cube} other {centimètres cubes}}',
    'qty.area-volume-units.unit.mm3': 'mm³',
    'qty.area-volume-units.unit.mm3.spoken':
      '{n, plural, one {millimètre cube} other {millimètres cubes}}',
    'qty.area-volume-units.len.km': 'km',
    'qty.area-volume-units.len.km.spoken': '{n, plural, one {kilomètre} other {kilomètres}}',
    'qty.area-volume-units.len.m': 'm',
    'qty.area-volume-units.len.m.spoken': '{n, plural, one {mètre} other {mètres}}',
    'qty.area-volume-units.len.dm': 'dm',
    'qty.area-volume-units.len.dm.spoken': '{n, plural, one {décimètre} other {décimètres}}',
    'qty.area-volume-units.len.cm': 'cm',
    'qty.area-volume-units.len.cm.spoken': '{n, plural, one {centimètre} other {centimètres}}',
    'qty.area-volume-units.len.mm': 'mm',
    'qty.area-volume-units.len.mm.spoken': '{n, plural, one {millimètre} other {millimètres}}',
    'qty.area-volume-units.qty': `{v}${NBSP}{u}`,
    'qty.area-volume-units.qty2': `{a}${NBSP}{A} {b}${NBSP}{B}`,
    'qty.area-volume-units.label.side': `10${NBSP}{len}`,
    'qty.area-volume-units.option.same': 'Les deux sont de même grandeur',
    'qty.area-volume-units.prompt': `Combien de {to} y a-t-il dans {q}${NNBSP}?`,
    'qty.area-volume-units.prompt.grid': `Chaque carreau vaut 1 {small}. Chaque grand carré vaut 1 {big}. Combien de {to} y a-t-il dans {q}${NNBSP}?`,
    'qty.area-volume-units.fact': '1 {big} = {F} {small}',
    'qty.area-volume-units.fact.spoken': '1 {big} égale {F} {small}.',
    'qty.area-volume-units.why.l': `Un litre est un cube de 1 décimètre d’arête${NBSP}: 1 litre, c’est 1 décimètre cube.`,
    'qty.area-volume-units.why.ml': `Un millilitre est un cube de 1 centimètre d’arête${NBSP}: 1 millilitre, c’est 1 centimètre cube.`,
    'qty.area-volume-units.why.square':
      '1 {big} est un carré de 1 {bigLen} de côté, donc de {f} {smallLen}. Il contient {product} carrés de 1 {small}.',
    'qty.area-volume-units.why.cube':
      '1 {big} est un cube de 1 {bigLen} d’arête, donc de {f} {smallLen}. Il contient {product} cubes de 1 {small}.',
    'qty.area-volume-units.why.land':
      '1 {big} est un carré de {side} de côté. Il contient {product} carrés de 1 {small}.',
    'qty.area-volume-units.why.chain':
      'Dans le tableau de conversion, chaque pas est fois {base}. De {big} à {small}, il y a {steps} pas.',
    'qty.area-volume-units.step.mul': `La nouvelle unité est plus petite, donc le nombre devient plus grand${NBSP}: {eq}`,
    'qty.area-volume-units.step.div': `La nouvelle unité est plus grande, donc le nombre devient plus petit${NBSP}: {eq}`,
    'qty.area-volume-units.step.table':
      'Dans le tableau de conversion, chaque unité a {k} chiffres. Écris {q} dans le tableau et lis en {to}.',
    'qty.area-volume-units.step.mixed-big': `Convertis d’abord {q} en {to}${NBSP}: {eq}`,
    'qty.area-volume-units.step.mixed-small': `Les {q} font {r}${NBSP}: {eq}`,
    'qty.area-volume-units.step.mixed-add': `Ajoute {q}${NBSP}: {eq}`,
    'qty.area-volume-units.step.both-in': `Écris les deux aires en {to}${NBSP}: {q} = {r}.`,
    'qty.area-volume-units.step.both-in.spoken': `Écris les deux aires en {to}${NBSP}: {q} égale {r}.`,
    'qty.area-volume-units.step.same': 'Les deux aires sont de même grandeur.',
    'qty.area-volume-units.step.larger':
      '{a}, c’est plus que {b}. Donc {q} est la plus grande aire.',
    'qty.area-volume-units.result': `Résultat${NBSP}: {q} = {r}`,
    'qty.area-volume-units.result.spoken': `Résultat${NBSP}: {q} égale {r}.`,
    'qty.area-volume-units.hint.down':
      '1 {big} = {F} {small}. La nouvelle unité est plus petite, donc le nombre devient plus grand.',
    'qty.area-volume-units.hint.down.spoken':
      '1 {big} égale {F} {small}. La nouvelle unité est plus petite, donc le nombre devient plus grand.',
    'qty.area-volume-units.hint.up':
      '1 {big} = {F} {small}. La nouvelle unité est plus grande, donc le nombre devient plus petit.',
    'qty.area-volume-units.hint.up.spoken':
      '1 {big} égale {F} {small}. La nouvelle unité est plus grande, donc le nombre devient plus petit.',
    'qty.area-volume-units.hint.grid': `Compte les carreaux d’un grand carré${NBSP}: 10 rangées de 10 carreaux.`,
    'qty.area-volume-units.hint.mixed-small': 'Convertis d’abord {q} en {to}.',
    'qty.area-volume-units.hint.mixed-big':
      '1 {big} = {F} {small}. Dans le tableau de conversion, chaque unité d’aire a deux chiffres.',
    'qty.area-volume-units.hint.mixed-big.spoken':
      '1 {big} égale {F} {small}. Dans le tableau de conversion, chaque unité d’aire a deux chiffres.',
    'qty.area-volume-units.hint.both-in': 'Écris les deux aires en {to}.',
    'qty.area-volume-units.feedback.wrong-direction': `Regarde le sens${NBSP}: si la nouvelle unité est plus grande, il en faut moins. Le nombre devient alors plus petit, pas plus grand.`,
    'qty.area.units.prompt.compare': `Qu’est-ce qui est plus grand${NNBSP}?`,
    'qty.area.units.hint.factor': `Pour les aires, chaque pas est fois 100, pas fois 10${NBSP}: un grand carré a 10 rangées de 10 petits carrés.`,
    'qty.area.units.feedback.length-factor': `Fois 10, c’est pour les longueurs. Un grand carré a 10 rangées de 10 petits carrés${NBSP}: pour les aires, chaque pas est fois 100.`,
    'qty.area.units.feedback.digits-as-unit':
      'Dans le tableau de conversion, chaque unité d’aire a deux chiffres. Écris le nombre décimal dans le tableau et remplis les colonnes vides avec des zéros.',
    'qty.area.units.feedback.mixed-joined':
      'Écrire les deux nombres l’un à côté de l’autre ne marche pas ici. Convertis d’abord {q} en {to}, puis ajoute {r}.',
    'qty.area.units.feedback.zero-dropped': `Chaque unité d’aire a deux chiffres après la virgule, pas un seul${NBSP}: {q} font {r}.`,
    'qty.volume.units.prompt.tank': `Un réservoir d’eau contient {q}. Combien de litres est-ce${NNBSP}?`,
    'qty.volume.units.hint.factor': `Pour les volumes, chaque pas est fois 1000${NBSP}: un grand cube a 10 couches de 10 sur 10 petits cubes. 1 litre, c’est 1 décimètre cube, 1 millilitre, c’est 1 centimètre cube.`,
    'qty.volume.units.feedback.area-factor': `Fois 100, c’est pour les aires. Un cube a 10 fois 10 fois 10 petits cubes${NBSP}: pour les volumes, chaque pas est fois 1000.`,
    'qty.volume.units.feedback.length-factor': `Fois 10, c’est pour les longueurs. Un cube a 10 couches de 100 petits cubes${NBSP}: pour les volumes, chaque pas est fois 1000.`,
    'qty.volume.units.feedback.litre-as-cm3':
      'Un litre est un cube de 1 décimètre, donc 1000 centimètres cubes. Seul un millilitre fait 1 centimètre cube.',
    'qty.area.ha.prompt.fit': `{s} Quelle unité convient${NNBSP}?`,
    'qty.area.ha.fit.stamp': 'L’aire d’un timbre est d’environ {v} ….',
    'qty.area.ha.fit.sheet': 'L’aire d’une feuille de papier A4 est d’environ {v} ….',
    'qty.area.ha.fit.classroom': 'L’aire d’une salle de classe est d’environ {v} ….',
    'qty.area.ha.fit.flat': 'L’aire d’un appartement de 3½ pièces est d’environ {v} ….',
    'qty.area.ha.fit.garden': 'L’aire d’un jardin familial est d’environ {v} ….',
    'qty.area.ha.fit.plot': 'L’aire du terrain d’une maison familiale est d’environ {v} ….',
    'qty.area.ha.fit.pitch': 'L’aire d’un terrain de football est d’environ {v} ….',
    'qty.area.ha.fit.farm': 'Une ferme en Suisse a en moyenne environ {v} … de terres.',
    'qty.area.ha.fit.canton': 'L’aire du canton de Zoug est d’environ {v} ….',
    'qty.area.ha.fit.switzerland': 'L’aire de la Suisse est d’environ {v} ….',
    'qty.area.ha.prompt.field': `Un champ rectangulaire mesure {L} de long et {W} de large. Quelle est son aire en hectares${NNBSP}?`,
    'qty.area.ha.step.fit-cm2':
      '1 centimètre carré est un carré de 1 centimètre de côté, à peu près la taille d’un ongle.',
    'qty.area.ha.step.fit-dm2':
      '1 décimètre carré est un carré de 10 centimètres de côté, à peu près la taille d’une paume de main.',
    'qty.area.ha.step.fit-m2':
      '1 mètre carré est un carré de 1 mètre de côté, à peu près la taille d’une petite table.',
    'qty.area.ha.step.fit-a':
      '1 are est un carré de 10 mètres de côté, environ une salle de classe et demie.',
    'qty.area.ha.step.fit-ha':
      '1 hectare est un carré de 100 mètres de côté, un peu plus qu’un terrain de football.',
    'qty.area.ha.step.fit-km2':
      '1 kilomètre carré est un carré de 1 kilomètre de côté, environ 140 terrains de football.',
    'qty.area.ha.step.fit': 'Donc {u} convient.',
    'qty.area.ha.step.area': `Aire = longueur fois largeur${NBSP}: {eq}. L’aire du champ est de {q}.`,
    'qty.area.ha.hint.table': `Kilomètre carré, hectare, are, mètre carré${NBSP}: d’une unité à la suivante, c’est toujours fois 100.`,
    'qty.area.ha.hint.fit': `Imagine l’aire comme un carré. Quelle serait la longueur d’un côté${NBSP}: 1 centimètre, 1 mètre, 10 mètres, 100 mètres ou 1 kilomètre${NNBSP}?`,
    'qty.area.ha.hint.fit-squares':
      'Un are est un carré de 10 mètres, un hectare un carré de 100 mètres, un kilomètre carré un carré de 1 kilomètre.',
    'qty.area.ha.hint.field': `Calcule d’abord l’aire en mètres carrés${NBSP}: longueur fois largeur.`,
    'qty.area.ha.feedback.hecto-hundred': `Un hectare est un carré de 100 mètres sur 100 mètres${NBSP}: 100 fois 100 mètres carrés. 100 mètres carrés, ce n’est qu’un are.`,
    'qty.area.ha.feedback.are-ten':
      'Un are est un carré de 10 mètres sur 10 mètres. Il contient 10 fois 10, donc 100 mètres carrés.',
    'qty.area.ha.feedback.kilo-thousand': `Un kilomètre carré est un carré de 1 kilomètre sur 1 kilomètre${NBSP}: 10 sur 10 carrés d’un hectare, donc 100 hectares.`,
    'qty.area.units.lesson.grid':
      'Un décimètre carré est un carré de 1 dm de côté, donc 10 cm. Sur du papier quadrillé, ce sont 10 rangées de 10 carreaux de 1 cm². Donc 1 dm² = 100 cm², pas 10.',
    'qty.area.units.lesson.grid.spoken':
      'Un décimètre carré est un carré d’un décimètre de côté, donc dix centimètres. Sur du papier quadrillé, ce sont dix rangées de dix carreaux d’un centimètre carré. Donc un décimètre carré, c’est cent centimètres carrés, pas dix.',
    'qty.area.units.lesson.steps':
      'De même, 1 m² = 100 dm² et 1 cm² = 100 mm². Dans le tableau des aires, chaque pas est fois 100. Quand l’unité devient plus petite, le nombre devient plus grand.',
    'qty.area.units.lesson.steps.spoken':
      'De même, un mètre carré, c’est cent décimètres carrés, et un centimètre carré, c’est cent millimètres carrés. Dans le tableau des aires, chaque pas est fois cent. Quand l’unité devient plus petite, le nombre devient plus grand.',
    'qty.area.units.lesson.table': `Dans le tableau de conversion, chaque unité d’aire a deux chiffres. Voici {q} dans le tableau${NBSP}: remplis la colonne vide avec 0. Lis en dm²${NBSP}: {r}. Lis en m²${NBSP}: {s}.`,
    'qty.area.units.lesson.table.spoken': `Dans le tableau de conversion, chaque unité d’aire a deux chiffres. Voici {q} dans le tableau${NBSP}: remplis la colonne vide avec zéro. En décimètres carrés, cela fait {r}, en mètres carrés {s}.`,
    'qty.volume.units.lesson.layers': `Un décimètre cube est un cube de 10 cm d’arête. La couche du fond a 10 sur 10, donc 100 petits cubes de 1 cm³. Il y a 10 couches${NBSP}: 1 dm³ = 1000 cm³. Pour les volumes, chaque pas est fois 1000.`,
    'qty.volume.units.lesson.layers.spoken': `Un décimètre cube est un cube de dix centimètres d’arête. La couche du fond a dix sur dix, donc cent petits cubes d’un centimètre cube. Il y a dix couches${NBSP}: un décimètre cube, c’est mille centimètres cubes. Pour les volumes, chaque pas est fois mille.`,
    'qty.volume.units.lesson.litre': `Un litre, c’est exactement 1 dm³${NBSP}: une brique de lait. Un millilitre, c’est 1 cm³${NBSP}: environ un morceau de sucre. 1 m³ contient 1000 litres.`,
    'qty.volume.units.lesson.litre.spoken': `Un litre, c’est exactement un décimètre cube${NBSP}: une brique de lait. Un millilitre, c’est un centimètre cube${NBSP}: environ un morceau de sucre. Un mètre cube contient mille litres.`,
    'qty.area.ha.lesson.squares': `Un are est un carré de 10 m de côté${NBSP}: 10 rangées de 10 mètres carrés, donc 100 m². Un hectare est un carré de 100 m de côté${NBSP}: 100 ares, un peu plus qu’un terrain de football.`,
    'qty.area.ha.lesson.squares.spoken': `Un are est un carré de dix mètres de côté${NBSP}: dix rangées de dix mètres carrés, donc cent mètres carrés. Un hectare est un carré de cent mètres de côté${NBSP}: cent ares, un peu plus qu’un terrain de football.`,
    'qty.area.ha.lesson.table':
      'Les ares et les hectares comblent le vide entre m² et km². Du km² au m², en passant par ha et a, chaque pas est fois 100.',
    'qty.area.ha.lesson.table.spoken':
      'Les ares et les hectares comblent le vide entre le mètre carré et le kilomètre carré. Du kilomètre carré au mètre carré, en passant par l’hectare et l’are, chaque pas est fois cent.',
    'qty.area-volume-units.summary.h-area': 'Unités d’aire',
    'qty.area-volume-units.summary.area-rule':
      'Une unité d’aire est un carré. Son côté est 10 fois plus long que celui de l’unité juste plus petite, donc chaque pas est fois 10 · 10 = 100.',
    'qty.area-volume-units.summary.grid': `1 dm², ce sont 10 rangées de 10 cm²${NBSP}: 100 cm².`,
    'qty.area-volume-units.summary.table': `Tableau de conversion${NBSP}: deux chiffres par unité d’aire. 3 m² 5 dm² = 305 dm² = 3,05 m².`,
    'qty.area-volume-units.summary.h-land': 'Ares, hectares, kilomètres carrés',
    'qty.area-volume-units.summary.land-rule':
      'Un are est un carré de 10 m, un hectare un carré de 100 m, un kilomètre carré un carré de 1 km. Ici aussi, chaque pas est fois 100.',
    'qty.area-volume-units.summary.h-volume': 'Unités de volume et litres',
    'qty.area-volume-units.summary.volume-rule': `Une unité de volume est un cube${NBSP}: 10 couches de 10 · 10 petits cubes. Chaque pas est fois 1000. En plus${NBSP}: 1 l = 1 dm³ et 1 ml = 1 cm³.`,
    'qty.area-volume-units.summary.litre': '1 m³ = 1000 dm³ = 1000 l, 1 dm³ = 1000 cm³ = 1000 ml.',
    'qty.area-volume-units.summary.word.area': 'aire',
    'qty.area-volume-units.summary.word.area.meaning':
      'La place qu’une figure couvre sur le sol ou sur le papier.',
    'qty.area-volume-units.summary.word.square-metre': 'mètre carré (m²)',
    'qty.area-volume-units.summary.word.square-metre.meaning': 'L’aire d’un carré de 1 m de côté.',
    'qty.area-volume-units.summary.word.hectare': 'are (a), hectare (ha)',
    'qty.area-volume-units.summary.word.hectare.meaning': `Aires pour les terrains${NBSP}: un carré de 10 m et un carré de 100 m de côté.`,
    'qty.area-volume-units.summary.word.volume': 'volume',
    'qty.area-volume-units.summary.word.volume.meaning': 'La place qu’un solide occupe.',
    'qty.area-volume-units.summary.word.cubic-metre': 'mètre cube (m³)',
    'qty.area-volume-units.summary.word.cubic-metre.meaning': 'Le volume d’un cube de 1 m d’arête.',
    'qty.area-volume-units.summary.word.litre': 'litre (l)',
    'qty.area-volume-units.summary.word.litre.meaning': `Ce qui tient dans un cube de 1 dm${NBSP}: 1 l = 1 dm³.`,
    'qty.area-volume-units.use.flat.who': 'Une famille qui cherche un appartement',
    'qty.area-volume-units.use.flat': `Deux appartements de 3½ pièces sont à louer, l’un de {a}, l’autre de {b}. Le second a {d} de plus${NBSP}: à peu près une petite chambre d’enfant.`,
    'qty.area-volume-units.use.aquarium.who': 'Une élève avec un aquarium',
    'qty.area-volume-units.use.aquarium':
      'Son aquarium mesure 60 cm de long et 30 cm de large, avec de l’eau jusqu’à 35 cm. Cela fait {v} = {w} = {l} d’eau.',
    'qty.area-volume-units.use.aquarium.slider': 'Hauteur de l’eau (cm)',
    'qty.area-volume-units.use.aquarium.cm3': 'Volume',
    'qty.area-volume-units.use.aquarium.litres': 'Eau',
    'qty.area-volume-units.use.parquet.who': 'Un poseur de sols CFC',
    'qty.area-volume-units.use.parquet': `Une pièce mesure {a} de long et {b} de large${NBSP}: {area}. Comme environ 10${NNBSP}% se perd à la découpe, il commande environ {order} de parquet.`,
    'qty.area-volume-units.use.concrete.who': 'Une maçonne CFC',
    'qty.area-volume-units.use.concrete':
      'Pour une dalle de {a} sur {b} et {d} d’épaisseur, elle commande {v} de béton. Le camion à béton compte en mètres cubes.',
    'qty.area-volume-units.use.concrete.slider': 'Épaisseur (cm)',
    'qty.area-volume-units.use.concrete.volume': 'Béton',
    'qty.area-volume-units.use.field.who': 'Une agricultrice CFC',
    'qty.area-volume-units.use.field':
      'Elle prévoit du blé sur un champ de 250 m sur 120 m. Cela fait {m} ou {ha}. Les semences et l’engrais sont indiqués par hectare.',
    'qty.area-volume-units.use.register.who': 'Une ingénieure en géomatique',
    'qty.area-volume-units.use.register':
      'Au registre foncier, l’aire d’une parcelle est indiquée en mètres carrés, par exemple {m}. En parlant avec les agriculteurs, on dit souvent {a}.',
  },
  'it-CH': {
    'qty.area-volume-units.unit.km2': 'km²',
    'qty.area-volume-units.unit.km2.spoken':
      '{n, plural, one {chilometro quadrato} other {chilometri quadrati}}',
    'qty.area-volume-units.unit.ha': 'ha',
    'qty.area-volume-units.unit.ha.spoken': '{n, plural, one {ettaro} other {ettari}}',
    'qty.area-volume-units.unit.a': 'a',
    'qty.area-volume-units.unit.a.spoken': '{n, plural, one {ara} other {are}}',
    'qty.area-volume-units.unit.m2': 'm²',
    'qty.area-volume-units.unit.m2.spoken':
      '{n, plural, one {metro quadrato} other {metri quadrati}}',
    'qty.area-volume-units.unit.dm2': 'dm²',
    'qty.area-volume-units.unit.dm2.spoken':
      '{n, plural, one {decimetro quadrato} other {decimetri quadrati}}',
    'qty.area-volume-units.unit.cm2': 'cm²',
    'qty.area-volume-units.unit.cm2.spoken':
      '{n, plural, one {centimetro quadrato} other {centimetri quadrati}}',
    'qty.area-volume-units.unit.mm2': 'mm²',
    'qty.area-volume-units.unit.mm2.spoken':
      '{n, plural, one {millimetro quadrato} other {millimetri quadrati}}',
    'qty.area-volume-units.unit.km3': 'km³',
    'qty.area-volume-units.unit.km3.spoken':
      '{n, plural, one {chilometro cubo} other {chilometri cubi}}',
    'qty.area-volume-units.unit.m3': 'm³',
    'qty.area-volume-units.unit.m3.spoken': '{n, plural, one {metro cubo} other {metri cubi}}',
    'qty.area-volume-units.unit.l': 'l',
    'qty.area-volume-units.unit.l.spoken': '{n, plural, one {litro} other {litri}}',
    'qty.area-volume-units.unit.dm3': 'dm³',
    'qty.area-volume-units.unit.dm3.spoken':
      '{n, plural, one {decimetro cubo} other {decimetri cubi}}',
    'qty.area-volume-units.unit.ml': 'ml',
    'qty.area-volume-units.unit.ml.spoken': '{n, plural, one {millilitro} other {millilitri}}',
    'qty.area-volume-units.unit.cm3': 'cm³',
    'qty.area-volume-units.unit.cm3.spoken':
      '{n, plural, one {centimetro cubo} other {centimetri cubi}}',
    'qty.area-volume-units.unit.mm3': 'mm³',
    'qty.area-volume-units.unit.mm3.spoken':
      '{n, plural, one {millimetro cubo} other {millimetri cubi}}',
    'qty.area-volume-units.len.km': 'km',
    'qty.area-volume-units.len.km.spoken': '{n, plural, one {chilometro} other {chilometri}}',
    'qty.area-volume-units.len.m': 'm',
    'qty.area-volume-units.len.m.spoken': '{n, plural, one {metro} other {metri}}',
    'qty.area-volume-units.len.dm': 'dm',
    'qty.area-volume-units.len.dm.spoken': '{n, plural, one {decimetro} other {decimetri}}',
    'qty.area-volume-units.len.cm': 'cm',
    'qty.area-volume-units.len.cm.spoken': '{n, plural, one {centimetro} other {centimetri}}',
    'qty.area-volume-units.len.mm': 'mm',
    'qty.area-volume-units.len.mm.spoken': '{n, plural, one {millimetro} other {millimetri}}',
    'qty.area-volume-units.qty': '{v} {u}',
    'qty.area-volume-units.qty2': '{a} {A} {b} {B}',
    'qty.area-volume-units.label.side': '10 {len}',
    'qty.area-volume-units.option.same': 'Hanno la stessa area',
    'qty.area-volume-units.prompt': 'Converti {q} in {to}.',
    'qty.area-volume-units.prompt.grid':
      'Ogni quadretto è 1 {small}. Ogni quadrato grande è 1 {big}. Converti {q} in {to}.',
    'qty.area-volume-units.fact': '1 {big} = {F} {small}',
    'qty.area-volume-units.fact.spoken': '1 {big} è uguale a {F} {small}.',
    'qty.area-volume-units.why.l':
      'Un litro è un cubo con spigoli di 1 decimetro: 1 litro è 1 decimetro cubo.',
    'qty.area-volume-units.why.ml':
      'Un millilitro è un cubo con spigoli di 1 centimetro: 1 millilitro è 1 centimetro cubo.',
    'qty.area-volume-units.why.square':
      '1 {big} è un quadrato con lati di 1 {bigLen}, cioè {f} {smallLen}. Contiene {product} quadrati di 1 {small}.',
    'qty.area-volume-units.why.cube':
      '1 {big} è un cubo con spigoli di 1 {bigLen}, cioè {f} {smallLen}. Contiene {product} cubi di 1 {small}.',
    'qty.area-volume-units.why.land':
      '1 {big} è un quadrato con lati di {side}. Contiene {product} quadrati di 1 {small}.',
    'qty.area-volume-units.why.chain':
      'Nella tabella di conversione ogni passaggio è per {base}. Da {big} a {small} ci sono {steps} passaggi.',
    'qty.area-volume-units.step.mul':
      'La nuova unità è più piccola, quindi il numero diventa più grande: {eq}',
    'qty.area-volume-units.step.div':
      'La nuova unità è più grande, quindi il numero diventa più piccolo: {eq}',
    'qty.area-volume-units.step.table':
      'Nella tabella di conversione ogni unità ha {k} cifre. Scrivi {q} nella tabella e leggi in {to}.',
    'qty.area-volume-units.step.mixed-big': 'Converti prima {q} in {to}: {eq}',
    'qty.area-volume-units.step.mixed-small': '{q} sono {r}: {eq}',
    'qty.area-volume-units.step.mixed-add': 'Aggiungi {q}: {eq}',
    'qty.area-volume-units.step.both-in': 'Scrivi le due aree in {to}: {q} = {r}.',
    'qty.area-volume-units.step.both-in.spoken': 'Scrivi le due aree in {to}: {q} è uguale a {r}.',
    'qty.area-volume-units.step.same': 'Le due aree sono uguali.',
    'qty.area-volume-units.step.larger': '{a} è più di {b}. Quindi {q} è l’area più grande.',
    'qty.area-volume-units.result': 'Risultato: {q} = {r}',
    'qty.area-volume-units.result.spoken': 'Risultato: {q} è uguale a {r}.',
    'qty.area-volume-units.hint.down':
      '1 {big} = {F} {small}. La nuova unità è più piccola, quindi il numero diventa più grande.',
    'qty.area-volume-units.hint.down.spoken':
      '1 {big} è uguale a {F} {small}. La nuova unità è più piccola, quindi il numero diventa più grande.',
    'qty.area-volume-units.hint.up':
      '1 {big} = {F} {small}. La nuova unità è più grande, quindi il numero diventa più piccolo.',
    'qty.area-volume-units.hint.up.spoken':
      '1 {big} è uguale a {F} {small}. La nuova unità è più grande, quindi il numero diventa più piccolo.',
    'qty.area-volume-units.hint.grid':
      'Conta i quadretti in un quadrato grande: 10 file da 10 quadretti.',
    'qty.area-volume-units.hint.mixed-small': 'Converti prima {q} in {to}.',
    'qty.area-volume-units.hint.mixed-big':
      '1 {big} = {F} {small}. Nella tabella di conversione ogni unità di superficie ha due cifre.',
    'qty.area-volume-units.hint.mixed-big.spoken':
      '1 {big} è uguale a {F} {small}. Nella tabella di conversione ogni unità di superficie ha due cifre.',
    'qty.area-volume-units.hint.both-in': 'Scrivi le due aree in {to}.',
    'qty.area-volume-units.feedback.wrong-direction':
      'Guarda la direzione: se la nuova unità è più grande, ne servono meno. Allora il numero diventa più piccolo, non più grande.',
    'qty.area.units.prompt.compare': 'Che cosa è più grande?',
    'qty.area.units.hint.factor':
      'Per le aree ogni passaggio è per 100, non per 10: un quadrato grande ha 10 file da 10 quadratini.',
    'qty.area.units.feedback.length-factor':
      'Per 10 vale per le lunghezze. Un quadrato grande ha 10 file da 10 quadratini: per le aree ogni passaggio è per 100.',
    'qty.area.units.feedback.digits-as-unit':
      'Nella tabella di conversione ogni unità di superficie ha due cifre. Scrivi il numero decimale nella tabella e riempi i posti vuoti con degli zeri.',
    'qty.area.units.feedback.mixed-joined':
      'Qui non puoi scrivere i due numeri uno accanto all’altro. Converti prima {q} in {to}, poi aggiungi {r}.',
    'qty.area.units.feedback.zero-dropped':
      'Ogni unità di superficie ha due cifre dopo la virgola, non una: {q} sono {r}.',
    'qty.volume.units.prompt.tank': 'Un serbatoio d’acqua contiene {q}. Quanti litri sono?',
    'qty.volume.units.hint.factor':
      'Per i volumi ogni passaggio è per 1000: un cubo grande ha 10 strati da 10 per 10 cubetti. 1 litro è 1 decimetro cubo, 1 millilitro è 1 centimetro cubo.',
    'qty.volume.units.feedback.area-factor':
      'Per 100 vale per le aree. Un cubo ha 10 per 10 per 10 cubetti: per i volumi ogni passaggio è per 1000.',
    'qty.volume.units.feedback.length-factor':
      'Per 10 vale per le lunghezze. Un cubo ha 10 strati da 100 cubetti: per i volumi ogni passaggio è per 1000.',
    'qty.volume.units.feedback.litre-as-cm3':
      'Un litro è un cubo di 1 decimetro, quindi 1000 centimetri cubi. Solo un millilitro è 1 centimetro cubo.',
    'qty.area.ha.prompt.fit': '{s} Quale unità va bene?',
    'qty.area.ha.fit.stamp': 'Un francobollo ha un’area di circa {v} ….',
    'qty.area.ha.fit.sheet': 'Un foglio di carta A4 ha un’area di circa {v} ….',
    'qty.area.ha.fit.classroom': 'Un’aula ha un’area di circa {v} ….',
    'qty.area.ha.fit.flat': 'Un appartamento di 3½ locali ha un’area di circa {v} ….',
    'qty.area.ha.fit.garden': 'Un orto familiare ha un’area di circa {v} ….',
    'qty.area.ha.fit.plot': 'Il terreno per una casa unifamiliare ha un’area di circa {v} ….',
    'qty.area.ha.fit.pitch': 'Un campo da calcio ha un’area di circa {v} ….',
    'qty.area.ha.fit.farm': 'Un’azienda agricola in Svizzera ha in media circa {v} … di terreno.',
    'qty.area.ha.fit.canton': 'Il Cantone di Zugo ha un’area di circa {v} ….',
    'qty.area.ha.fit.switzerland': 'La Svizzera ha un’area di circa {v} ….',
    'qty.area.ha.prompt.field':
      'Un campo rettangolare è lungo {L} e largo {W}. Quanti ettari misura la sua area?',
    'qty.area.ha.step.fit-cm2':
      '1 centimetro quadrato è un quadrato con lati di 1 centimetro, grande circa come un’unghia.',
    'qty.area.ha.step.fit-dm2':
      '1 decimetro quadrato è un quadrato con lati di 10 centimetri, grande circa come il palmo di una mano.',
    'qty.area.ha.step.fit-m2':
      '1 metro quadrato è un quadrato con lati di 1 metro, grande circa come un tavolino.',
    'qty.area.ha.step.fit-a': '1 ara è un quadrato con lati di 10 metri, circa un’aula e mezza.',
    'qty.area.ha.step.fit-ha':
      '1 ettaro è un quadrato con lati di 100 metri, un po’ più grande di un campo da calcio.',
    'qty.area.ha.step.fit-km2':
      '1 chilometro quadrato è un quadrato con lati di 1 chilometro, grande circa come 140 campi da calcio.',
    'qty.area.ha.step.fit': 'Quindi va bene {u}.',
    'qty.area.ha.step.area': 'Area = lunghezza per larghezza: {eq}. L’area del campo è di {q}.',
    'qty.area.ha.hint.table':
      'Chilometro quadrato, ettaro, ara, metro quadrato: da un’unità alla successiva è sempre per 100.',
    'qty.area.ha.hint.fit':
      'Immagina l’area come un quadrato. Quanto sarebbe lungo un lato: 1 centimetro, 1 metro, 10 metri, 100 metri o 1 chilometro?',
    'qty.area.ha.hint.fit-squares':
      'Un’ara è un quadrato di 10 metri, un ettaro uno di 100 metri, un chilometro quadrato uno di 1 chilometro.',
    'qty.area.ha.hint.field': 'Calcola prima l’area in metri quadrati: lunghezza per larghezza.',
    'qty.area.ha.feedback.hecto-hundred':
      'Un ettaro è un quadrato di 100 metri per 100 metri: 100 per 100 metri quadrati. 100 metri quadrati sono solo un’ara.',
    'qty.area.ha.feedback.are-ten':
      'Un’ara è un quadrato di 10 metri per 10 metri. Contiene 10 per 10, cioè 100 metri quadrati.',
    'qty.area.ha.feedback.kilo-thousand':
      'Un chilometro quadrato è un quadrato di 1 chilometro per 1 chilometro: 10 per 10 quadrati di un ettaro, quindi 100 ettari.',
    'qty.area.units.lesson.grid':
      'Un decimetro quadrato è un quadrato con lati di 1 dm, cioè 10 cm. Sulla carta a quadretti sono 10 file da 10 quadretti di 1 cm². Quindi 1 dm² = 100 cm², non 10.',
    'qty.area.units.lesson.grid.spoken':
      'Un decimetro quadrato è un quadrato con lati di un decimetro, cioè dieci centimetri. Sulla carta a quadretti sono dieci file da dieci quadretti di un centimetro quadrato. Quindi un decimetro quadrato è uguale a cento centimetri quadrati, non dieci.',
    'qty.area.units.lesson.steps':
      'Allo stesso modo 1 m² = 100 dm² e 1 cm² = 100 mm². Nella tabella delle superfici ogni passaggio è per 100. Se l’unità diventa più piccola, il numero diventa più grande.',
    'qty.area.units.lesson.steps.spoken':
      'Allo stesso modo un metro quadrato è uguale a cento decimetri quadrati e un centimetro quadrato è uguale a cento millimetri quadrati. Nella tabella delle superfici ogni passaggio è per cento. Se l’unità diventa più piccola, il numero diventa più grande.',
    'qty.area.units.lesson.table':
      'Nella tabella di conversione ogni unità di superficie ha due cifre. Ecco {q} nella tabella: riempi il posto vuoto con 0. Leggi in dm²: {r}. Leggi in m²: {s}.',
    'qty.area.units.lesson.table.spoken':
      'Nella tabella di conversione ogni unità di superficie ha due cifre. Ecco {q} nella tabella: riempi il posto vuoto con zero. In decimetri quadrati sono {r}, in metri quadrati {s}.',
    'qty.volume.units.lesson.layers':
      'Un decimetro cubo è un cubo con spigoli di 10 cm. Lo strato sul fondo ha 10 per 10, cioè 100 cubetti di 1 cm³. Ci sono 10 strati: 1 dm³ = 1000 cm³. Per i volumi ogni passaggio è per 1000.',
    'qty.volume.units.lesson.layers.spoken':
      'Un decimetro cubo è un cubo con spigoli di dieci centimetri. Lo strato sul fondo ha dieci per dieci, cioè cento cubetti di un centimetro cubo. Ci sono dieci strati: un decimetro cubo è uguale a mille centimetri cubi. Per i volumi ogni passaggio è per mille.',
    'qty.volume.units.lesson.litre':
      'Un litro è esattamente 1 dm³: un cartone di latte. Un millilitro è 1 cm³: circa una zolletta di zucchero. In 1 m³ stanno 1000 litri.',
    'qty.volume.units.lesson.litre.spoken':
      'Un litro è esattamente un decimetro cubo: un cartone di latte. Un millilitro è un centimetro cubo: circa una zolletta di zucchero. In un metro cubo stanno mille litri.',
    'qty.area.ha.lesson.squares':
      'Un’ara è un quadrato con lati di 10 m: 10 file da 10 metri quadrati, cioè 100 m². Un ettaro è un quadrato con lati di 100 m: 100 are, un po’ più di un campo da calcio.',
    'qty.area.ha.lesson.squares.spoken':
      'Un’ara è un quadrato con lati di dieci metri: dieci file da dieci metri quadrati, cioè cento metri quadrati. Un ettaro è un quadrato con lati di cento metri: cento are, un po’ più di un campo da calcio.',
    'qty.area.ha.lesson.table':
      'Are ed ettari riempiono il vuoto tra m² e km². Da km² a m², passando per ha e a, ogni passaggio è per 100.',
    'qty.area.ha.lesson.table.spoken':
      'Are ed ettari riempiono il vuoto tra metro quadrato e chilometro quadrato. Dal chilometro quadrato al metro quadrato, passando per l’ettaro e l’ara, ogni passaggio è per cento.',
    'qty.area-volume-units.summary.h-area': 'Unità di superficie',
    'qty.area-volume-units.summary.area-rule':
      'Un’unità di superficie è un quadrato. Il lato è 10 volte più lungo di quello dell’unità appena più piccola, quindi ogni passaggio è per 10 · 10 = 100.',
    'qty.area-volume-units.summary.grid': '1 dm² sono 10 file da 10 cm²: 100 cm².',
    'qty.area-volume-units.summary.table':
      'Tabella di conversione: due cifre per unità di superficie. 3 m² 5 dm² = 305 dm² = 3,05 m².',
    'qty.area-volume-units.summary.h-land': 'Are, ettari, chilometri quadrati',
    'qty.area-volume-units.summary.land-rule':
      'Un’ara è un quadrato di 10 m, un ettaro uno di 100 m, un chilometro quadrato uno di 1 km. Anche qui ogni passaggio è per 100.',
    'qty.area-volume-units.summary.h-volume': 'Unità di volume e litri',
    'qty.area-volume-units.summary.volume-rule':
      'Un’unità di volume è un cubo: 10 strati da 10 · 10 cubetti. Ogni passaggio è per 1000. Inoltre: 1 l = 1 dm³ e 1 ml = 1 cm³.',
    'qty.area-volume-units.summary.litre': '1 m³ = 1000 dm³ = 1000 l, 1 dm³ = 1000 cm³ = 1000 ml.',
    'qty.area-volume-units.summary.word.area': 'area, superficie',
    'qty.area-volume-units.summary.word.area.meaning':
      'Quanto spazio copre una figura sul pavimento o sulla carta.',
    'qty.area-volume-units.summary.word.square-metre': 'metro quadrato (m²)',
    'qty.area-volume-units.summary.word.square-metre.meaning':
      'L’area di un quadrato con lati di 1 m.',
    'qty.area-volume-units.summary.word.hectare': 'ara (a), ettaro (ha)',
    'qty.area-volume-units.summary.word.hectare.meaning':
      'Aree per i terreni: un quadrato con lati di 10 m e uno con lati di 100 m.',
    'qty.area-volume-units.summary.word.volume': 'volume',
    'qty.area-volume-units.summary.word.volume.meaning': 'Quanto spazio occupa un solido.',
    'qty.area-volume-units.summary.word.cubic-metre': 'metro cubo (m³)',
    'qty.area-volume-units.summary.word.cubic-metre.meaning':
      'Il volume di un cubo con spigoli di 1 m.',
    'qty.area-volume-units.summary.word.litre': 'litro (l)',
    'qty.area-volume-units.summary.word.litre.meaning':
      'Quanto sta in un cubo di 1 dm: 1 l = 1 dm³.',
    'qty.area-volume-units.use.flat.who': 'Una famiglia che cerca casa',
    'qty.area-volume-units.use.flat':
      'Due appartamenti di 3½ locali sono in affitto, uno di {a} e uno di {b}. Il secondo ha {d} in più: circa una piccola camera per bambini.',
    'qty.area-volume-units.use.aquarium.who': 'Un’allieva con un acquario',
    'qty.area-volume-units.use.aquarium':
      'Il suo acquario è lungo 60 cm e largo 30 cm, pieno d’acqua fino a 35 cm. Sono {v} = {w} = {l} d’acqua.',
    'qty.area-volume-units.use.aquarium.slider': 'Altezza dell’acqua (cm)',
    'qty.area-volume-units.use.aquarium.cm3': 'Volume',
    'qty.area-volume-units.use.aquarium.litres': 'Acqua',
    'qty.area-volume-units.use.parquet.who': 'Un posatore di pavimenti AFC',
    'qty.area-volume-units.use.parquet':
      'Una stanza è lunga {a} e larga {b}: {area}. Siccome nel tagliare si perde circa il 10 %, ordina circa {order} di parquet.',
    'qty.area-volume-units.use.concrete.who': 'Una muratrice AFC',
    'qty.area-volume-units.use.concrete':
      'Per una platea di {a} per {b} e {d} di spessore ordina {v} di calcestruzzo. L’autobetoniera conta in metri cubi.',
    'qty.area-volume-units.use.concrete.slider': 'Spessore (cm)',
    'qty.area-volume-units.use.concrete.volume': 'Calcestruzzo',
    'qty.area-volume-units.use.field.who': 'Un’agricoltrice AFC',
    'qty.area-volume-units.use.field':
      'Pianifica del frumento su un campo di 250 m per 120 m. Sono {m} o {ha}. Sementi e concime si indicano per ettaro.',
    'qty.area-volume-units.use.register.who': 'Un’ingegnera in geomatica',
    'qty.area-volume-units.use.register':
      'Nel registro fondiario l’area di un fondo è in metri quadrati, per esempio {m}. Parlando con i contadini, spesso si dice {a}.',
  },
  en: {
    'qty.area-volume-units.unit.km2': 'km²',
    'qty.area-volume-units.unit.km2.spoken':
      '{n, plural, one {square kilometre} other {square kilometres}}',
    'qty.area-volume-units.unit.ha': 'ha',
    'qty.area-volume-units.unit.ha.spoken': '{n, plural, one {hectare} other {hectares}}',
    'qty.area-volume-units.unit.a': 'a',
    'qty.area-volume-units.unit.a.spoken': '{n, plural, one {are} other {ares}}',
    'qty.area-volume-units.unit.m2': 'm²',
    'qty.area-volume-units.unit.m2.spoken': '{n, plural, one {square metre} other {square metres}}',
    'qty.area-volume-units.unit.dm2': 'dm²',
    'qty.area-volume-units.unit.dm2.spoken':
      '{n, plural, one {square decimetre} other {square decimetres}}',
    'qty.area-volume-units.unit.cm2': 'cm²',
    'qty.area-volume-units.unit.cm2.spoken':
      '{n, plural, one {square centimetre} other {square centimetres}}',
    'qty.area-volume-units.unit.mm2': 'mm²',
    'qty.area-volume-units.unit.mm2.spoken':
      '{n, plural, one {square millimetre} other {square millimetres}}',
    'qty.area-volume-units.unit.km3': 'km³',
    'qty.area-volume-units.unit.km3.spoken':
      '{n, plural, one {cubic kilometre} other {cubic kilometres}}',
    'qty.area-volume-units.unit.m3': 'm³',
    'qty.area-volume-units.unit.m3.spoken': '{n, plural, one {cubic metre} other {cubic metres}}',
    'qty.area-volume-units.unit.l': 'l',
    'qty.area-volume-units.unit.l.spoken': '{n, plural, one {litre} other {litres}}',
    'qty.area-volume-units.unit.dm3': 'dm³',
    'qty.area-volume-units.unit.dm3.spoken':
      '{n, plural, one {cubic decimetre} other {cubic decimetres}}',
    'qty.area-volume-units.unit.ml': 'ml',
    'qty.area-volume-units.unit.ml.spoken': '{n, plural, one {millilitre} other {millilitres}}',
    'qty.area-volume-units.unit.cm3': 'cm³',
    'qty.area-volume-units.unit.cm3.spoken':
      '{n, plural, one {cubic centimetre} other {cubic centimetres}}',
    'qty.area-volume-units.unit.mm3': 'mm³',
    'qty.area-volume-units.unit.mm3.spoken':
      '{n, plural, one {cubic millimetre} other {cubic millimetres}}',
    'qty.area-volume-units.len.km': 'km',
    'qty.area-volume-units.len.km.spoken': '{n, plural, one {kilometre} other {kilometres}}',
    'qty.area-volume-units.len.m': 'm',
    'qty.area-volume-units.len.m.spoken': '{n, plural, one {metre} other {metres}}',
    'qty.area-volume-units.len.dm': 'dm',
    'qty.area-volume-units.len.dm.spoken': '{n, plural, one {decimetre} other {decimetres}}',
    'qty.area-volume-units.len.cm': 'cm',
    'qty.area-volume-units.len.cm.spoken': '{n, plural, one {centimetre} other {centimetres}}',
    'qty.area-volume-units.len.mm': 'mm',
    'qty.area-volume-units.len.mm.spoken': '{n, plural, one {millimetre} other {millimetres}}',
    'qty.area-volume-units.qty': '{v} {u}',
    'qty.area-volume-units.qty2': '{a} {A} {b} {B}',
    'qty.area-volume-units.label.side': '10 {len}',
    'qty.area-volume-units.option.same': 'Both are the same size',
    'qty.area-volume-units.prompt': 'How many {to} are in {q}?',
    'qty.area-volume-units.prompt.grid':
      'Each small square is 1 {small}. Each large square is 1 {big}. How many {to} are in {q}?',
    'qty.area-volume-units.fact': '1 {big} = {F} {small}',
    'qty.area-volume-units.fact.spoken': '1 {big} is {F} {small}.',
    'qty.area-volume-units.why.l':
      'A litre is a cube with edges of 1 decimetre: 1 litre is 1 cubic decimetre.',
    'qty.area-volume-units.why.ml':
      'A millilitre is a cube with edges of 1 centimetre: 1 millilitre is 1 cubic centimetre.',
    'qty.area-volume-units.why.square':
      '1 {big} is a square with sides of 1 {bigLen}, that is {f} {smallLen}. It holds {product} squares of 1 {small}.',
    'qty.area-volume-units.why.cube':
      '1 {big} is a cube with edges of 1 {bigLen}, that is {f} {smallLen}. It holds {product} cubes of 1 {small}.',
    'qty.area-volume-units.why.land':
      '1 {big} is a square with sides of {side}. It holds {product} squares of 1 {small}.',
    'qty.area-volume-units.why.chain':
      'In the unit table, each step is times {base}. From {big} to {small} there are {steps} steps.',
    'qty.area-volume-units.step.mul': 'The new unit is smaller, so the number gets larger: {eq}',
    'qty.area-volume-units.step.div': 'The new unit is larger, so the number gets smaller: {eq}',
    'qty.area-volume-units.step.table':
      'In the unit table, each unit has {k} places. Write {q} in it and read it in {to}.',
    'qty.area-volume-units.step.mixed-big': 'First change {q} into {to}: {eq}',
    'qty.area-volume-units.step.mixed-small': 'The {q} are {r}: {eq}',
    'qty.area-volume-units.step.mixed-add': 'Add {q}: {eq}',
    'qty.area-volume-units.step.both-in': 'Write both areas in {to}: {q} = {r}.',
    'qty.area-volume-units.step.both-in.spoken': 'Write both areas in {to}: {q} is {r}.',
    'qty.area-volume-units.step.same': 'Both areas are the same size.',
    'qty.area-volume-units.step.larger': '{a} is more than {b}. So {q} is larger.',
    'qty.area-volume-units.result': 'Result: {q} = {r}',
    'qty.area-volume-units.result.spoken': 'Result: {q} is {r}.',
    'qty.area-volume-units.hint.down':
      '1 {big} = {F} {small}. The new unit is smaller, so the number gets larger.',
    'qty.area-volume-units.hint.down.spoken':
      '1 {big} is {F} {small}. The new unit is smaller, so the number gets larger.',
    'qty.area-volume-units.hint.up':
      '1 {big} = {F} {small}. The new unit is larger, so the number gets smaller.',
    'qty.area-volume-units.hint.up.spoken':
      '1 {big} is {F} {small}. The new unit is larger, so the number gets smaller.',
    'qty.area-volume-units.hint.grid':
      'Count the small squares in one large square: 10 rows of 10 squares.',
    'qty.area-volume-units.hint.mixed-small': 'First change {q} into {to}.',
    'qty.area-volume-units.hint.mixed-big':
      '1 {big} = {F} {small}. In the unit table, each area unit has two places.',
    'qty.area-volume-units.hint.mixed-big.spoken':
      '1 {big} is {F} {small}. In the unit table, each area unit has two places.',
    'qty.area-volume-units.hint.both-in': 'Write both areas in {to}.',
    'qty.area-volume-units.feedback.wrong-direction':
      'Check the direction: if the new unit is larger, you need fewer of them. Then the number gets smaller, not larger.',
    'qty.area.units.prompt.compare': 'Which is larger?',
    'qty.area.units.hint.factor':
      'For areas, each step is times 100, not times 10: a large square holds 10 rows of 10 small squares.',
    'qty.area.units.feedback.length-factor':
      'Times 10 is for lengths. A large square holds 10 rows of 10 small squares: for areas, each step is times 100.',
    'qty.area.units.feedback.digits-as-unit':
      'In the unit table, each area unit has two places. Write the decimal in it and fill empty places with zeros.',
    'qty.area.units.feedback.mixed-joined':
      'Writing the two numbers side by side does not work here. First change {q} into {to}, then add {r}.',
    'qty.area.units.feedback.zero-dropped':
      'Each area unit has two places after the point, not one: {q} are {r}.',
    'qty.volume.units.prompt.tank': 'A water tank holds {q}. How many litres is that?',
    'qty.volume.units.hint.factor':
      'For volumes, each step is times 1000: a large cube holds 10 layers of 10 by 10 small cubes. 1 litre is 1 cubic decimetre, 1 millilitre is 1 cubic centimetre.',
    'qty.volume.units.feedback.area-factor':
      'Times 100 is for areas. A cube holds 10 by 10 by 10 small cubes: for volumes, each step is times 1000.',
    'qty.volume.units.feedback.length-factor':
      'Times 10 is for lengths. A cube holds 10 layers of 100 small cubes: for volumes, each step is times 1000.',
    'qty.volume.units.feedback.litre-as-cm3':
      'A litre is a cube of 1 decimetre, so 1000 cubic centimetres. Only a millilitre is 1 cubic centimetre.',
    'qty.area.ha.prompt.fit': '{s} Which unit fits?',
    'qty.area.ha.fit.stamp': 'A stamp has an area of about {v} ….',
    'qty.area.ha.fit.sheet': 'A sheet of A4 paper has an area of about {v} ….',
    'qty.area.ha.fit.classroom': 'A classroom has an area of about {v} ….',
    'qty.area.ha.fit.flat': 'A flat for a family has an area of about {v} ….',
    'qty.area.ha.fit.garden': 'An allotment garden has an area of about {v} ….',
    'qty.area.ha.fit.plot': 'The plot for a family house has an area of about {v} ….',
    'qty.area.ha.fit.pitch': 'A football pitch has an area of about {v} ….',
    'qty.area.ha.fit.farm': 'An average farm in Switzerland has about {v} … of land.',
    'qty.area.ha.fit.canton': 'The canton of Zug has an area of about {v} ….',
    'qty.area.ha.fit.switzerland': 'Switzerland has an area of about {v} ….',
    'qty.area.ha.prompt.field':
      'A rectangular field is {L} long and {W} wide. How many hectares is its area?',
    'qty.area.ha.step.fit-cm2':
      '1 square centimetre is a square with sides of 1 centimetre, about the size of a fingernail.',
    'qty.area.ha.step.fit-dm2':
      '1 square decimetre is a square with sides of 10 centimetres, about the size of a palm.',
    'qty.area.ha.step.fit-m2':
      '1 square metre is a square with sides of 1 metre, about the size of a small table.',
    'qty.area.ha.step.fit-a':
      '1 are is a square with sides of 10 metres, about one and a half classrooms.',
    'qty.area.ha.step.fit-ha':
      '1 hectare is a square with sides of 100 metres, a bit larger than a football pitch.',
    'qty.area.ha.step.fit-km2':
      '1 square kilometre is a square with sides of 1 kilometre, about 140 football pitches.',
    'qty.area.ha.step.fit': 'So {u} fits.',
    'qty.area.ha.step.area': 'Area = length times width: {eq}. The field is {q}.',
    'qty.area.ha.hint.table':
      'Square kilometre, hectare, are, square metre: from one unit to the next it is always times 100.',
    'qty.area.ha.hint.fit':
      'Imagine the area as a square. How long would a side be: 1 centimetre, 1 metre, 10 metres, 100 metres or 1 kilometre?',
    'qty.area.ha.hint.fit-squares':
      'An are is a square of 10 metres, a hectare one of 100 metres, a square kilometre one of 1 kilometre.',
    'qty.area.ha.hint.field': 'First work out the area in square metres: length times width.',
    'qty.area.ha.feedback.hecto-hundred':
      'A hectare is a square of 100 metres by 100 metres: 100 times 100 square metres. 100 square metres is only one are.',
    'qty.area.ha.feedback.are-ten':
      'An are is a square of 10 metres by 10 metres. It holds 10 times 10, that is 100 square metres.',
    'qty.area.ha.feedback.kilo-thousand':
      'A square kilometre is a square of 1 kilometre by 1 kilometre: 10 by 10 squares of one hectare, so 100 hectares.',
    'qty.area.units.lesson.grid':
      'A square decimetre is a square with sides of 1 dm, that is 10 cm. On squared paper that is 10 rows of 10 small squares of 1 cm². So 1 dm² = 100 cm², not 10.',
    'qty.area.units.lesson.grid.spoken':
      'A square decimetre is a square with sides of one decimetre, that is ten centimetres. On squared paper that is ten rows of ten small squares of one square centimetre. So one square decimetre is a hundred square centimetres, not ten.',
    'qty.area.units.lesson.steps':
      'In the same way, 1 m² = 100 dm² and 1 cm² = 100 mm². In the area table, each step is times 100. When the unit gets smaller, the number gets larger.',
    'qty.area.units.lesson.steps.spoken':
      'In the same way, one square metre is a hundred square decimetres and one square centimetre is a hundred square millimetres. In the area table, each step is times a hundred. When the unit gets smaller, the number gets larger.',
    'qty.area.units.lesson.table':
      'In the unit table, each area unit has two places. This is how {q} looks: fill the empty place with 0. Read it in dm²: {r}. Read it in m²: {s}.',
    'qty.area.units.lesson.table.spoken':
      'In the unit table, each area unit has two places. This is how {q} looks: fill the empty place with zero. In square decimetres that is {r}, in square metres {s}.',
    'qty.volume.units.lesson.layers':
      'A cubic decimetre is a cube with edges of 10 cm. The bottom layer has 10 by 10, that is 100 small cubes of 1 cm³. There are 10 layers: 1 dm³ = 1000 cm³. For volumes, each step is times 1000.',
    'qty.volume.units.lesson.layers.spoken':
      'A cubic decimetre is a cube with edges of ten centimetres. The bottom layer has ten by ten, that is a hundred small cubes of one cubic centimetre. There are ten layers: one cubic decimetre is a thousand cubic centimetres. For volumes, each step is times a thousand.',
    'qty.volume.units.lesson.litre':
      'A litre is exactly 1 dm³: a milk carton. A millilitre is 1 cm³: about a sugar cube. 1 m³ holds 1000 litres.',
    'qty.volume.units.lesson.litre.spoken':
      'A litre is exactly one cubic decimetre: a milk carton. A millilitre is one cubic centimetre: about a sugar cube. One cubic metre holds a thousand litres.',
    'qty.area.ha.lesson.squares':
      'An are is a square with sides of 10 m: 10 rows of 10 square metres, that is 100 m². A hectare is a square with sides of 100 m: 100 ares, a bit more than a football pitch.',
    'qty.area.ha.lesson.squares.spoken':
      'An are is a square with sides of ten metres: ten rows of ten square metres, that is a hundred square metres. A hectare is a square with sides of a hundred metres: a hundred ares, a bit more than a football pitch.',
    'qty.area.ha.lesson.table':
      'Ares and hectares fill the gap between m² and km². From km² through ha and a to m², each step is times 100.',
    'qty.area.ha.lesson.table.spoken':
      'Ares and hectares fill the gap between square metres and square kilometres. From square kilometres through hectares and ares to square metres, each step is times a hundred.',
    'qty.area-volume-units.summary.h-area': 'Units of area',
    'qty.area-volume-units.summary.area-rule':
      'An area unit is a square. Its side is 10 times as long as that of the next smaller unit, so each step is times 10 · 10 = 100.',
    'qty.area-volume-units.summary.grid': '1 dm² is 10 rows of 10 cm²: 100 cm².',
    'qty.area-volume-units.summary.table':
      'Unit table: two places per area unit. 3 m² 5 dm² = 305 dm² = 3.05 m².',
    'qty.area-volume-units.summary.h-land': 'Ares, hectares, square kilometres',
    'qty.area-volume-units.summary.land-rule':
      'An are is a square of 10 m, a hectare one of 100 m, a square kilometre one of 1 km. Here too, each step is times 100.',
    'qty.area-volume-units.summary.h-volume': 'Units of volume and litres',
    'qty.area-volume-units.summary.volume-rule':
      'A volume unit is a cube: 10 layers of 10 · 10 small cubes. Each step is times 1000. Also: 1 l = 1 dm³ and 1 ml = 1 cm³.',
    'qty.area-volume-units.summary.litre': '1 m³ = 1000 dm³ = 1000 l, 1 dm³ = 1000 cm³ = 1000 ml.',
    'qty.area-volume-units.summary.word.area': 'area',
    'qty.area-volume-units.summary.word.area.meaning':
      'How much space a figure covers on the ground or on paper.',
    'qty.area-volume-units.summary.word.square-metre': 'square metre (m²)',
    'qty.area-volume-units.summary.word.square-metre.meaning':
      'The area of a square with sides of 1 m.',
    'qty.area-volume-units.summary.word.hectare': 'are (a), hectare (ha)',
    'qty.area-volume-units.summary.word.hectare.meaning':
      'Areas for land: a square with sides of 10 m and one with sides of 100 m.',
    'qty.area-volume-units.summary.word.volume': 'volume',
    'qty.area-volume-units.summary.word.volume.meaning': 'How much space a solid takes up.',
    'qty.area-volume-units.summary.word.cubic-metre': 'cubic metre (m³)',
    'qty.area-volume-units.summary.word.cubic-metre.meaning':
      'The volume of a cube with edges of 1 m.',
    'qty.area-volume-units.summary.word.litre': 'litre (l)',
    'qty.area-volume-units.summary.word.litre.meaning':
      'As much as fits into a cube of 1 dm: 1 l = 1 dm³.',
    'qty.area-volume-units.use.flat.who': 'A family looking for a flat',
    'qty.area-volume-units.use.flat':
      'Two flats are on offer, one with {a} and one with {b}. The second has {d} more: about as much as a small bedroom.',
    'qty.area-volume-units.use.aquarium.who': 'A pupil with an aquarium',
    'qty.area-volume-units.use.aquarium':
      'Her aquarium is 60 cm long and 30 cm wide, filled with water up to 35 cm. That is {v} = {w} = {l} of water.',
    'qty.area-volume-units.use.aquarium.slider': 'Water height (cm)',
    'qty.area-volume-units.use.aquarium.cm3': 'Volume',
    'qty.area-volume-units.use.aquarium.litres': 'Water',
    'qty.area-volume-units.use.parquet.who': 'A floor layer (EFZ)',
    'qty.area-volume-units.use.parquet':
      'A room is {a} long and {b} wide: {area}. Because about 10 % is lost when cutting, he orders about {order} of parquet.',
    'qty.area-volume-units.use.concrete.who': 'A bricklayer (EFZ)',
    'qty.area-volume-units.use.concrete':
      'For a floor slab of {a} by {b}, {d} thick, she orders {v} of concrete. The concrete lorry counts in cubic metres.',
    'qty.area-volume-units.use.concrete.slider': 'Thickness (cm)',
    'qty.area-volume-units.use.concrete.volume': 'Concrete',
    'qty.area-volume-units.use.field.who': 'A farmer (EFZ)',
    'qty.area-volume-units.use.field':
      'She plans wheat on a field of 250 m by 120 m. That is {m} or {ha}. Seed and fertiliser are given per hectare.',
    'qty.area-volume-units.use.register.who': 'A geomatics engineer',
    'qty.area-volume-units.use.register':
      'The land register gives the area of a plot in square metres, for example {m}. Farmers often call that {a}.',
  },
  rm: {
    'qty.area-volume-units.unit.km2': 'km²',
    'qty.area-volume-units.unit.km2.spoken':
      '{n, plural, one {kilometer quadrat} other {kilometers quadrats}}',
    'qty.area-volume-units.unit.ha': 'ha',
    'qty.area-volume-units.unit.ha.spoken': '{n, plural, one {hectara} other {hectaras}}',
    'qty.area-volume-units.unit.a': 'a',
    'qty.area-volume-units.unit.a.spoken': '{n, plural, one {ara} other {aras}}',
    'qty.area-volume-units.unit.m2': 'm²',
    'qty.area-volume-units.unit.m2.spoken':
      '{n, plural, one {meter quadrat} other {meters quadrats}}',
    'qty.area-volume-units.unit.dm2': 'dm²',
    'qty.area-volume-units.unit.dm2.spoken':
      '{n, plural, one {decimeter quadrat} other {decimeters quadrats}}',
    'qty.area-volume-units.unit.cm2': 'cm²',
    'qty.area-volume-units.unit.cm2.spoken':
      '{n, plural, one {centimeter quadrat} other {centimeters quadrats}}',
    'qty.area-volume-units.unit.mm2': 'mm²',
    'qty.area-volume-units.unit.mm2.spoken':
      '{n, plural, one {millimeter quadrat} other {millimeters quadrats}}',
    'qty.area-volume-units.unit.km3': 'km³',
    'qty.area-volume-units.unit.km3.spoken':
      '{n, plural, one {kilometer cubic} other {kilometers cubics}}',
    'qty.area-volume-units.unit.m3': 'm³',
    'qty.area-volume-units.unit.m3.spoken': '{n, plural, one {meter cubic} other {meters cubics}}',
    'qty.area-volume-units.unit.l': 'l',
    'qty.area-volume-units.unit.l.spoken': '{n, plural, one {liter} other {liters}}',
    'qty.area-volume-units.unit.dm3': 'dm³',
    'qty.area-volume-units.unit.dm3.spoken':
      '{n, plural, one {decimeter cubic} other {decimeters cubics}}',
    'qty.area-volume-units.unit.ml': 'ml',
    'qty.area-volume-units.unit.ml.spoken': '{n, plural, one {milliliter} other {milliliters}}',
    'qty.area-volume-units.unit.cm3': 'cm³',
    'qty.area-volume-units.unit.cm3.spoken':
      '{n, plural, one {centimeter cubic} other {centimeters cubics}}',
    'qty.area-volume-units.unit.mm3': 'mm³',
    'qty.area-volume-units.unit.mm3.spoken':
      '{n, plural, one {millimeter cubic} other {millimeters cubics}}',
    'qty.area-volume-units.len.km': 'km',
    'qty.area-volume-units.len.km.spoken': '{n, plural, one {kilometer} other {kilometers}}',
    'qty.area-volume-units.len.m': 'm',
    'qty.area-volume-units.len.m.spoken': '{n, plural, one {meter} other {meters}}',
    'qty.area-volume-units.len.dm': 'dm',
    'qty.area-volume-units.len.dm.spoken': '{n, plural, one {decimeter} other {decimeters}}',
    'qty.area-volume-units.len.cm': 'cm',
    'qty.area-volume-units.len.cm.spoken': '{n, plural, one {centimeter} other {centimeters}}',
    'qty.area-volume-units.len.mm': 'mm',
    'qty.area-volume-units.len.mm.spoken': '{n, plural, one {millimeter} other {millimeters}}',
    'qty.area-volume-units.qty': '{v} {u}',
    'qty.area-volume-units.qty2': '{a} {A} {b} {B}',
    'qty.area-volume-units.label.side': '10 {len}',
    'qty.area-volume-units.option.same': 'Omadus èn tuttina gronds',
    'qty.area-volume-units.prompt': 'Scriva {q} en {to}.',
    'qty.area-volume-units.prompt.grid':
      'Mintga quadrat pitschen è 1 {small}. Mintga quadrat grond è 1 {big}. Scriva {q} en {to}.',
    'qty.area-volume-units.fact': '1 {big} = {F} {small}',
    'qty.area-volume-units.fact.spoken': '1 {big} èn {F} {small}.',
    'qty.area-volume-units.why.l':
      'In liter è in cub cun urs da 1 decimeter: 1 liter è 1 decimeter cubic.',
    'qty.area-volume-units.why.ml':
      'In milliliter è in cub cun urs da 1 centimeter: 1 milliliter è 1 centimeter cubic.',
    'qty.area-volume-units.why.square':
      '1 {big} è in quadrat cun varts da 1 {bigLen}, pia {f} {smallLen}. En quel stattan {product} quadrats da 1 {small}.',
    'qty.area-volume-units.why.cube':
      '1 {big} è in cub cun urs da 1 {bigLen}, pia {f} {smallLen}. En quel stattan {product} cubs da 1 {small}.',
    'qty.area-volume-units.why.land':
      '1 {big} è in quadrat cun varts da {side}. En quel stattan {product} quadrats da 1 {small}.',
    'qty.area-volume-units.why.chain':
      'En la tabella da conversiun è mintga pass giada {base}. Da {big} fin {small} èn quai {steps} pass.',
    'qty.area-volume-units.step.mul':
      'La nova unitad è pli pitschna, perquai daventa il dumber pli grond: {eq}',
    'qty.area-volume-units.step.div':
      'La nova unitad è pli gronda, perquai daventa il dumber pli pitschen: {eq}',
    'qty.area-volume-units.step.table':
      'En la tabella da conversiun ha mintga unitad {k} posiziuns. Scriva {q} en la tabella e legia en {to}.',
    'qty.area-volume-units.step.mixed-big': 'Convertescha l’emprim {q} en {to}: {eq}',
    'qty.area-volume-units.step.mixed-small': '{q} èn {r}: {eq}',
    'qty.area-volume-units.step.mixed-add': 'Dumbra {q} latiers: {eq}',
    'qty.area-volume-units.step.both-in': 'Scriva omaduas surfatschas en {to}: {q} = {r}.',
    'qty.area-volume-units.step.both-in.spoken': 'Scriva omaduas surfatschas en {to}: {q} èn {r}.',
    'qty.area-volume-units.step.same': 'Omaduas surfatschas èn tuttina grondas.',
    'qty.area-volume-units.step.larger': '{a} è dapli che {b}. Perquai è {q} pli grond.',
    'qty.area-volume-units.result': 'Resultat: {q} = {r}',
    'qty.area-volume-units.result.spoken': 'Resultat: {q} èn {r}.',
    'qty.area-volume-units.hint.down':
      '1 {big} = {F} {small}. La nova unitad è pli pitschna, perquai daventa il dumber pli grond.',
    'qty.area-volume-units.hint.down.spoken':
      '1 {big} èn {F} {small}. La nova unitad è pli pitschna, perquai daventa il dumber pli grond.',
    'qty.area-volume-units.hint.up':
      '1 {big} = {F} {small}. La nova unitad è pli gronda, perquai daventa il dumber pli pitschen.',
    'qty.area-volume-units.hint.up.spoken':
      '1 {big} èn {F} {small}. La nova unitad è pli gronda, perquai daventa il dumber pli pitschen.',
    'qty.area-volume-units.hint.grid':
      'Dumbra ils quadrats pitschens en in quadrat grond: 10 lingias da 10 quadrats.',
    'qty.area-volume-units.hint.mixed-small': 'Convertescha l’emprim {q} en {to}.',
    'qty.area-volume-units.hint.mixed-big':
      '1 {big} = {F} {small}. En la tabella da conversiun ha mintga unitad da surfatscha duas posiziuns.',
    'qty.area-volume-units.hint.mixed-big.spoken':
      '1 {big} èn {F} {small}. En la tabella da conversiun ha mintga unitad da surfatscha duas posiziuns.',
    'qty.area-volume-units.hint.both-in': 'Scriva omaduas surfatschas en {to}.',
    'qty.area-volume-units.feedback.wrong-direction':
      'Guarda la direcziun: Sche la nova unitad è pli gronda, dovri damain da quellas. Lura daventa il dumber pli pitschen, betg pli grond.',
    'qty.area.units.prompt.compare': 'Tge è pli grond?',
    'qty.area.units.hint.factor':
      'Tar surfatschas è mintga pass giada 100, betg giada 10: In quadrat grond ha 10 lingias da 10 quadrats pitschens.',
    'qty.area.units.feedback.length-factor':
      'Giada 10 vala per lunghezzas. In quadrat grond ha 10 lingias da 10 quadrats pitschens: Tar surfatschas è mintga pass giada 100.',
    'qty.area.units.feedback.digits-as-unit':
      'En la tabella da conversiun ha mintga unitad da surfatscha duas posiziuns. Scriva il dumber decimal en la tabella ed emplenescha las posiziuns vidas cun zeros.',
    'qty.area.units.feedback.mixed-joined':
      'Qua na pos ti betg scriver ils dus dumbers in sper l’auter. Convertescha l’emprim {q} en {to} e dumbra lura {r} latiers.',
    'qty.area.units.feedback.zero-dropped':
      'Mintga unitad da surfatscha ha duas posiziuns suenter il punct, betg ina: {q} èn {r}.',
    'qty.volume.units.prompt.tank': 'In tanc d’aua tegna {q}. Quants liters èn quai?',
    'qty.volume.units.hint.factor':
      'Tar volumens è mintga pass giada 1000: In cub grond ha 10 stresas da 10 giadas 10 cubs pitschens. 1 liter è 1 decimeter cubic, 1 milliliter è 1 centimeter cubic.',
    'qty.volume.units.feedback.area-factor':
      'Giada 100 vala per surfatschas. In cub ha 10 giadas 10 giadas 10 cubs pitschens: Tar volumens è mintga pass giada 1000.',
    'qty.volume.units.feedback.length-factor':
      'Giada 10 vala per lunghezzas. In cub ha 10 stresas da 100 cubs pitschens: Tar volumens è mintga pass giada 1000.',
    'qty.volume.units.feedback.litre-as-cm3':
      'In liter è in cub da 1 decimeter, pia 1000 centimeters cubics. Pir in milliliter è 1 centimeter cubic.',
    'qty.area.ha.prompt.fit': '{s} Tge unitad passa?',
    'qty.area.ha.fit.stamp': 'Ina marca postala è var {v} … gronda.',
    'qty.area.ha.fit.sheet': 'In fegl da palpiri A4 è var {v} … grond.',
    'qty.area.ha.fit.classroom': 'Ina stanza da scola è var {v} … gronda.',
    'qty.area.ha.fit.flat': 'Ina abitaziun da 3½ stanzas è var {v} … gronda.',
    'qty.area.ha.fit.garden': 'In iert famigliar è var {v} … grond.',
    'qty.area.ha.fit.plot': 'Il terren per ina chasa unifamiliara è var {v} … grond.',
    'qty.area.ha.fit.pitch': 'In plaz da ballape è var {v} … grond.',
    'qty.area.ha.fit.farm': 'In bain puril en Svizra ha en media var {v} … terren.',
    'qty.area.ha.fit.canton': 'Il chantun Zug è var {v} … grond.',
    'qty.area.ha.fit.switzerland': 'La Svizra è var {v} … gronda.',
    'qty.area.ha.prompt.field':
      'In champ rectangular è {L} lung e {W} lad. Quantas hectaras è el grond?',
    'qty.area.ha.step.fit-cm2':
      '1 centimeter quadrat è in quadrat cun varts da 1 centimeter, var uschè grond sco ina ungla.',
    'qty.area.ha.step.fit-dm2':
      '1 decimeter quadrat è in quadrat cun varts da 10 centimeters, var uschè grond sco la palma dal maun.',
    'qty.area.ha.step.fit-m2':
      '1 meter quadrat è in quadrat cun varts da 1 meter, var uschè grond sco ina maisa pitschna.',
    'qty.area.ha.step.fit-a':
      '1 ara è in quadrat cun varts da 10 meters, var ina stanza da scola e mesa.',
    'qty.area.ha.step.fit-ha':
      '1 hectara è in quadrat cun varts da 100 meters, in pau pli gronda ch’in plaz da ballape.',
    'qty.area.ha.step.fit-km2':
      '1 kilometer quadrat è in quadrat cun varts da 1 kilometer, uschè grond sco var 140 plazs da ballape.',
    'qty.area.ha.step.fit': 'Perquai passa {u}.',
    'qty.area.ha.step.area': 'Surfatscha = lunghezza giada ladezza: {eq}. Il champ è {q} grond.',
    'qty.area.ha.hint.table':
      'Kilometer quadrat, hectara, ara, meter quadrat: Dad ina unitad a la proxima è quai adina giada 100.',
    'qty.area.ha.hint.fit':
      'Imaginescha la surfatscha sco quadrat. Quant lunga fiss ina vart: 1 centimeter, 1 meter, 10 meters, 100 meters u 1 kilometer?',
    'qty.area.ha.hint.fit-squares':
      'Ina ara è in quadrat da 10 meters, ina hectara in da 100 meters, in kilometer quadrat in da 1 kilometer.',
    'qty.area.ha.hint.field':
      'Calculescha l’emprim la surfatscha en meters quadrats: lunghezza giada ladezza.',
    'qty.area.ha.feedback.hecto-hundred':
      'Ina hectara è in quadrat da 100 meters giada 100 meters: 100 giadas 100 meters quadrats. 100 meters quadrats èn pir ina ara.',
    'qty.area.ha.feedback.are-ten':
      'Ina ara è in quadrat da 10 meters giada 10 meters. En quel stattan 10 giadas 10, pia 100 meters quadrats.',
    'qty.area.ha.feedback.kilo-thousand':
      'In kilometer quadrat è in quadrat da 1 kilometer giada 1 kilometer: 10 giadas 10 quadrats d’ina hectara, pia 100 hectaras.',
    'qty.area.units.lesson.grid':
      'In decimeter quadrat è in quadrat cun varts da 1 dm, pia 10 cm. Sin palpiri quadrettà èn quai 10 lingias da 10 quadrats da 1 cm². Pia è 1 dm² = 100 cm², betg 10.',
    'qty.area.units.lesson.grid.spoken':
      'In decimeter quadrat è in quadrat cun varts d’in decimeter, pia diesch centimeters. Sin palpiri quadrettà èn quai diesch lingias da diesch quadrats d’in centimeter quadrat. Pia è in decimeter quadrat tschient centimeters quadrats, betg diesch.',
    'qty.area.units.lesson.steps':
      'Uschia è 1 m² = 100 dm² ed 1 cm² = 100 mm². En la tabella da surfatschas è mintga pass giada 100. Sche l’unitad daventa pli pitschna, daventa il dumber pli grond.',
    'qty.area.units.lesson.steps.spoken':
      'Uschia è in meter quadrat tschient decimeters quadrats ed in centimeter quadrat tschient millimeters quadrats. En la tabella da surfatschas è mintga pass giada tschient. Sche l’unitad daventa pli pitschna, daventa il dumber pli grond.',
    'qty.area.units.lesson.table':
      'En la tabella da conversiun ha mintga unitad da surfatscha duas posiziuns. Uschia stat {q} en la tabella: Emplenescha la posiziun vida cun 0. Legia en dm²: {r}. Legia en m²: {s}.',
    'qty.area.units.lesson.table.spoken':
      'En la tabella da conversiun ha mintga unitad da surfatscha duas posiziuns. Uschia stat {q} en la tabella: Emplenescha la posiziun vida cun nulla. En decimeters quadrats èn quai {r}, en meters quadrats {s}.',
    'qty.volume.units.lesson.layers':
      'In decimeter cubic è in cub cun urs da 10 cm. Ina stresa sin il fund ha 10 giadas 10, pia 100 cubs pitschens da 1 cm³. I dat 10 stresas: 1 dm³ = 1000 cm³. Tar volumens è mintga pass giada 1000.',
    'qty.volume.units.lesson.layers.spoken':
      'In decimeter cubic è in cub cun urs da diesch centimeters. Ina stresa sin il fund ha diesch giadas diesch, pia tschient cubs pitschens d’in centimeter cubic. I dat diesch stresas: in decimeter cubic èn milli centimeters cubics. Tar volumens è mintga pass giada milli.',
    'qty.volume.units.lesson.litre':
      'In liter è exactamain 1 dm³: in pachet da latg. In milliliter è 1 cm³: var in toc zutger. En 1 m³ han 1000 liters plaz.',
    'qty.volume.units.lesson.litre.spoken':
      'In liter è exactamain in decimeter cubic: in pachet da latg. In milliliter è in centimeter cubic: var in toc zutger. En in meter cubic han milli liters plaz.',
    'qty.area.ha.lesson.squares':
      'Ina ara è in quadrat cun varts da 10 m: 10 lingias da 10 meters quadrats, pia 100 m². Ina hectara è in quadrat cun varts da 100 m: 100 aras, in pau dapli ch’in plaz da ballape.',
    'qty.area.ha.lesson.squares.spoken':
      'Ina ara è in quadrat cun varts da diesch meters: diesch lingias da diesch meters quadrats, pia tschient meters quadrats. Ina hectara è in quadrat cun varts da tschient meters: tschient aras, in pau dapli ch’in plaz da ballape.',
    'qty.area.ha.lesson.table':
      'Aras e hectaras empleneschan la largia tranter m² e km². Da km² sur ha ed a fin m² è mintga pass giada 100.',
    'qty.area.ha.lesson.table.spoken':
      'Aras e hectaras empleneschan la largia tranter meter quadrat e kilometer quadrat. Dal kilometer quadrat sur la hectara e l’ara fin al meter quadrat è mintga pass giada tschient.',
    'qty.area-volume-units.summary.h-area': 'Unitads da surfatscha',
    'qty.area-volume-units.summary.area-rule':
      'Ina unitad da surfatscha è in quadrat. La vart è 10 giadas uschè lunga sco tar la proxima unitad pli pitschna, perquai è mintga pass giada 10 · 10 = 100.',
    'qty.area-volume-units.summary.grid': '1 dm² èn 10 lingias da 10 cm²: 100 cm².',
    'qty.area-volume-units.summary.table':
      'Tabella da conversiun: duas posiziuns per unitad da surfatscha. 3 m² 5 dm² = 305 dm² = 3.05 m².',
    'qty.area-volume-units.summary.h-land': 'Aras, hectaras, kilometers quadrats',
    'qty.area-volume-units.summary.land-rule':
      'Ina ara è in quadrat da 10 m, ina hectara in da 100 m, in kilometer quadrat in da 1 km. Era qua è mintga pass giada 100.',
    'qty.area-volume-units.summary.h-volume': 'Unitads da volumen e liters',
    'qty.area-volume-units.summary.volume-rule':
      'Ina unitad da volumen è in cub: 10 stresas da 10 · 10 cubs pitschens. Mintga pass è giada 1000. Ultra da quai: 1 l = 1 dm³ ed 1 ml = 1 cm³.',
    'qty.area-volume-units.summary.litre': '1 m³ = 1000 dm³ = 1000 l, 1 dm³ = 1000 cm³ = 1000 ml.',
    'qty.area-volume-units.summary.word.area': 'surfatscha',
    'qty.area-volume-units.summary.word.area.meaning':
      'Quant plaz ch’ina figura cuvra sin il funs u sin il palpiri.',
    'qty.area-volume-units.summary.word.square-metre': 'meter quadrat (m²)',
    'qty.area-volume-units.summary.word.square-metre.meaning':
      'La surfatscha d’in quadrat cun varts da 1 m.',
    'qty.area-volume-units.summary.word.hectare': 'ara (a), hectara (ha)',
    'qty.area-volume-units.summary.word.hectare.meaning':
      'Surfatschas per terren: in quadrat cun varts da 10 m ed in cun varts da 100 m.',
    'qty.area-volume-units.summary.word.volume': 'volumen',
    'qty.area-volume-units.summary.word.volume.meaning': 'Quant plaz ch’in corp occupa.',
    'qty.area-volume-units.summary.word.cubic-metre': 'meter cubic (m³)',
    'qty.area-volume-units.summary.word.cubic-metre.meaning': 'Il volumen d’in cub cun urs da 1 m.',
    'qty.area-volume-units.summary.word.litre': 'liter (l)',
    'qty.area-volume-units.summary.word.litre.meaning':
      'Uschè bler sco quai che va en in cub da 1 dm: 1 l = 1 dm³.',
    'qty.area-volume-units.use.flat.who': 'Ina famiglia che tschertga in’abitaziun',
    'qty.area-volume-units.use.flat':
      'Duas abitaziuns da 3½ stanzas èn publitgadas, ina cun {a}, ina cun {b}. La segunda ha {d} dapli: var uschè bler sco ina pitschna stanza d’uffants.',
    'qty.area-volume-units.use.aquarium.who': 'Ina scolara cun in aquari',
    'qty.area-volume-units.use.aquarium':
      'Ses aquari è 60 cm lung, 30 cm lad ed emplenì cun aua fin 35 cm. Quai èn {v} = {w} = {l} aua.',
    'qty.area-volume-units.use.aquarium.slider': 'Autezza da l’aua (cm)',
    'qty.area-volume-units.use.aquarium.cm3': 'Volumen',
    'qty.area-volume-units.use.aquarium.litres': 'Aua',
    'qty.area-volume-units.use.parquet.who': 'In posader da plantschiu EFZ',
    'qty.area-volume-units.use.parquet':
      'Ina stanza è {a} lunga e {b} lada: {area}. Perquai che var 10 % van a perder cun tagliar, empusta el var {order} parchet.',
    'qty.area-volume-units.use.concrete.who': 'Ina miradra EFZ',
    'qty.area-volume-units.use.concrete':
      'Per ina platta da fundament da {a} giada {b} e {d} grossezza empusta ella {v} betun. Il camiun da betun quinta en meters cubics.',
    'qty.area-volume-units.use.concrete.slider': 'Grossezza (cm)',
    'qty.area-volume-units.use.concrete.volume': 'Betun',
    'qty.area-volume-units.use.field.who': 'Ina pura EFZ',
    'qty.area-volume-units.use.field':
      'Ella planisescha furment sin in champ da 250 m giada 120 m. Quai èn {m} u {ha}. Sem e grascha vegnan indicads per hectara.',
    'qty.area-volume-units.use.register.who': 'Ina indschegnera da geomatica',
    'qty.area-volume-units.use.register':
      'En il register funsil stat la surfatscha d’ina parcella en meters quadrats, per exempel {m}. En il discurs cun purs èn quai savens {a}.',
  },
}
