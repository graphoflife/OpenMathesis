/**
 * Messages of qty.proportion (vocabulary: theory.md section 9). Swiss rules: never ß; French NNBSP
 * before ? ! ; and NBSP before :. Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'qty.prop.money': '{cents, select, none {Fr. {x}.–} other {Fr. {x}}}',
    'qty.prop.money.spoken':
      '{cents, select, none {{fr} Franken} only {{rp} Rappen} other {{fr} Franken {rp}}}',
    'qty.prop.unit.fr': 'Fr.',
    'qty.prop.unit.l': 'l',
    'qty.prop.unit.pages': 'Seiten',
    'qty.prop.unit.g': 'g',
    'qty.prop.unit.ml': 'ml',
    'qty.prop.unit.m': 'm',
    'qty.prop.unit.km': 'km',
    'qty.prop.unit.cm': 'cm',
    'qty.prop.unit.mm': 'mm',

    'qty.prop.table.prompt.tickets':
      'Alle Eintritte ins Hallenbad kosten gleich viel. Ergänze die Tabelle.',
    'qty.prop.table.prompt.tap':
      'Ein Wasserhahn füllt jede Minute gleich viel Wasser in eine Wanne. Ergänze die Tabelle.',
    'qty.prop.table.prompt.printer':
      'Ein Drucker druckt jede Minute gleich viele Seiten. Ergänze die Tabelle.',
    'qty.prop.table.prompt.apples':
      'Auf dem Markt kostet jedes Kilogramm Äpfel gleich viel. Ergänze die Tabelle.',
    'qty.prop.table.prompt.decide': 'Ist diese Tabelle proportional?',
    'qty.prop.table.head.tickets': 'Eintritte',
    'qty.prop.table.head.price': 'Preis (Fr.)',
    'qty.prop.table.head.min': 'Minuten',
    'qty.prop.table.head.litres': 'Liter',
    'qty.prop.table.head.pages': 'Seiten',
    'qty.prop.table.head.kg': 'kg',
    'qty.prop.table.option.yes': 'Ja, sie ist proportional.',
    'qty.prop.table.option.no': 'Nein, sie ist nicht proportional.',
    'qty.prop.table.step.quotient': 'Rechne in jeder Spalte unten durch oben. Es gibt immer {k}.',
    'qty.prop.table.step.yes': 'Also ist die Tabelle proportional: y ist immer {k}-mal x.',
    'qty.prop.table.step.quotients':
      'Rechne unten durch oben: {y1} : {x1} = {q1}, aber {y2} : {x2} = {q2}. Das ist nicht gleich.',
    'qty.prop.table.step.zero':
      'Die Werte wachsen zwar gleichmässig. Aber zu x = 0 gehört hier y = {c}, nicht 0.',
    'qty.prop.table.step.no': 'Also ist die Tabelle nicht proportional.',
    'qty.prop.table.step.top':
      '{dir, select, up {Oben: {x1} · {m} = {x2}. Du rechnest mal {m}.} other {Oben: {x1} : {m} = {x2}. Du rechnest durch {m}.}}',
    'qty.prop.table.step.bottom':
      '{dir, select, up {Unten auch mal {m}: {y1} · {m} = {y2}.} other {Unten auch durch {m}: {y1} : {m} = {y2}.}}',
    'qty.prop.table.step.via':
      'Von {x1} zu {x2} geht es nicht mit einer ganzen Zahl. Gehe über {g}: {x1} : {a} = {g}.',
    'qty.prop.table.step.down': 'Unten auch durch {a}: {y1} : {a} = {yg}.',
    'qty.prop.table.step.up': 'Dann mal {b}: {g} · {b} = {x2} und {yg} · {b} = {y2}.',
    'qty.prop.table.hint.same': 'Was du oben rechnest, rechnest du auch unten.',
    'qty.prop.table.hint.factor':
      '{dir, select, up {Von {x1} zu {x2} ist mal {m}.} other {Von {x1} zu {x2} ist durch {m}.}}',
    'qty.prop.table.hint.via': 'Gehe über {g}: Rechne zuerst {x1} : {a}.',
    'qty.prop.table.hint.decide': 'Rechne in jeder Spalte unten durch oben.',
    'qty.prop.table.hint.quotient':
      'Proportional heisst: doppelt so viel oben gibt doppelt so viel unten.',
    'qty.prop.table.feedback.additive':
      'Du hast addiert. In einer proportionalen Tabelle multiplizierst oder dividierst du oben und unten mit derselben Zahl.',
    'qty.prop.table.feedback.operator-inverted':
      '{dir, select, up {Oben wird die Zahl grösser, also auch unten.} other {Oben wird die Zahl kleiner, also auch unten.}} Du hast die Rechnung umgedreht.',
    'qty.prop.table.feedback.constant-difference':
      'Gleichmässig wachsen reicht nicht. Zu x = 0 gehört hier y = {c}, nicht 0. Proportional heisst: doppelt so viel oben gibt doppelt so viel unten.',

    'qty.prop.rule3.amount.notebooks': '{n, plural, one {# Heft} other {# Hefte}}',
    'qty.prop.rule3.amount.apples': '{n} kg Äpfel',
    'qty.prop.rule3.amount.cherries': '{n} kg Kirschen',
    'qty.prop.rule3.amount.fabric': '{n} m Stoff',
    'qty.prop.rule3.amount.people': '{n, plural, one {# Person} other {# Personen}}',
    'qty.prop.rule3.qty.g': '{v} g',
    'qty.prop.rule3.qty.ml': '{v} ml',
    'qty.prop.rule3.unit.notebooks': 'Stück',
    'qty.prop.rule3.unit.apples': 'kg',
    'qty.prop.rule3.unit.cherries': 'kg',
    'qty.prop.rule3.unit.fabric': 'm',
    'qty.prop.rule3.unit.people': 'Personen',
    'qty.prop.rule3.what.flour': 'Mehl',
    'qty.prop.rule3.what.pasta': 'Teigwaren',
    'qty.prop.rule3.what.milk': 'Milch',
    'qty.prop.rule3.prompt.money': '{a} kosten {p}. Wie viel kosten {b}?',
    'qty.prop.rule3.prompt.recipe':
      'Für {a} braucht es {y} {what}. Wie viel {what} braucht es für {b}?',
    'qty.prop.rule3.prompt.asked-first':
      'Du kochst für {b}. Im Rezept steht: {y} {what} für {a}. Wie viel {what} brauchst du?',
    'qty.prop.rule3.step.given.money': '{a} kosten {p}.',
    'qty.prop.rule3.step.given.recipe': 'Für {a} braucht es {p}.',
    'qty.prop.rule3.step.one.money': '{one} kostet {p} : {x1} = {k}.',
    'qty.prop.rule3.step.one.recipe': 'Für {one} braucht es {p} : {x1} = {k}.',
    'qty.prop.rule3.step.result.money': '{b} kosten {x2} · {k} = {p}.',
    'qty.prop.rule3.step.result.recipe': 'Für {b} braucht es {x2} · {k} = {p}.',
    'qty.prop.rule3.hint.one.money': 'Rechne zuerst: Wie viel kostet {one}?',
    'qty.prop.rule3.hint.one.recipe': 'Rechne zuerst: Wie viel braucht es für {one}?',
    'qty.prop.rule3.hint.k.money': '{one} kostet {k}. Jetzt rechne mal {x2}.',
    'qty.prop.rule3.hint.k.recipe': 'Für {one} braucht es {k}. Jetzt rechne mal {x2}.',
    'qty.prop.rule3.feedback.unit-only':
      'Das ist der Wert für 1. Du bist fast fertig: Rechne noch mal {x2}.',
    'qty.prop.rule3.feedback.inverted':
      'Schätze zuerst: {b} {dir, select, more {sind mehr als {a}, also muss es mehr sein.} other {sind weniger als {a}, also muss es weniger sein.}} Rechne über 1: zuerst durch {x1}, dann mal {x2}.',
    'qty.prop.rule3.feedback.additive':
      'Beim Dreisatz wird nicht addiert. Rechne über den Wert für 1: zuerst durch {x1}, dann mal {x2}.',

    'qty.scale.ratio': '1 : {n}',
    'qty.scale.ratio.spoken': '1 zu {n}',
    'qty.scale.ratio.enlarge': '{n} : 1',
    'qty.scale.ratio.enlarge.spoken': '{n} zu 1',
    'qty.scale.len.m': '{v} m',
    'qty.scale.len.m.spoken': '{v} Meter',
    'qty.scale.len.km': '{v} km',
    'qty.scale.len.km.spoken': '{v} Kilometer',
    'qty.scale.len.cm': '{v} cm',
    'qty.scale.len.cm.spoken': '{v} Zentimeter',
    'qty.scale.len.mm': '{v} mm',
    'qty.scale.len.mm.spoken': '{v} Millimeter',
    'qty.scale.prompt.to-real.map':
      'Auf der Landeskarte {s} ist ein Wanderweg {a} lang. Wie lang ist er in Wirklichkeit? Antworte in {unit, select, m {Metern} other {Kilometern}}.',
    'qty.scale.prompt.to-real.plan':
      'Auf einem Plan im Massstab {s} ist eine Wand {a} lang. Wie lang ist sie in Wirklichkeit? Antworte in Metern.',
    'qty.scale.prompt.to-map.map':
      'Ein Weg ist in Wirklichkeit {r} lang. Wie lang ist er auf einer Karte im Massstab {s}?',
    'qty.scale.prompt.to-map.plan':
      'Ein Zimmer ist {r} lang. Wie lang zeichnest du es auf einem Plan im Massstab {s}?',
    'qty.scale.prompt.find-n':
      'Auf einer Karte sind {a} in Wirklichkeit {r}. Welchen Massstab hat die Karte?',
    'qty.scale.prompt.enlarge':
      'Ein Käfer ist im Massstab {s} gezeichnet. Auf der Zeichnung ist er {a} lang. Wie lang ist er in Wirklichkeit?',
    'qty.scale.step.means.map':
      'Massstab {s} heisst: 1 cm auf der Karte sind {n} cm in Wirklichkeit.',
    'qty.scale.step.means.plan':
      'Massstab {s} heisst: 1 cm auf dem Plan sind {n} cm in Wirklichkeit.',
    'qty.scale.step.times': '{a} cm · {n} = {cm}.',
    'qty.scale.step.to-m': '{cm} = {m}, denn 1 m = 100 cm.',
    'qty.scale.step.to-km': '{m} = {km}, denn 1 km = 1000 m.',
    'qty.scale.step.to-cm.m': 'Rechne in cm um: {r} = {cm}.',
    'qty.scale.step.to-cm.km': 'Rechne in cm um: {r} = {m} = {cm}.',
    'qty.scale.step.divide.map': 'Auf der Karte ist alles {n}-mal kleiner: {cm} cm : {n} = {a}.',
    'qty.scale.step.divide.plan': 'Auf dem Plan ist alles {n}-mal kleiner: {cm} cm : {n} = {a}.',
    'qty.scale.step.ratio':
      'Wie oft passt die Kartenlänge in die wirkliche Länge? {cm} : {a} = {n}.',
    'qty.scale.step.scale': 'Der Massstab ist {s}.',
    'qty.scale.step.enlarge':
      'Massstab {s} heisst: Die Zeichnung ist {n}-mal grösser als in Wirklichkeit.',
    'qty.scale.step.mm': 'Rechne in mm um: {a} = {mm}.',
    'qty.scale.step.shrink': 'In Wirklichkeit ist der Käfer {n}-mal kleiner: {mm} : {n} = {r}.',
    'qty.scale.hint.times.map': 'In Wirklichkeit ist alles {n}-mal so lang wie auf der Karte.',
    'qty.scale.hint.times.plan': 'In Wirklichkeit ist alles {n}-mal so lang wie auf dem Plan.',
    'qty.scale.hint.unit':
      'Rechne zuerst in cm. Dann wandle in {unit, select, m {m um: 1 m = 100 cm.} other {km um: 1 m = 100 cm und 1 km = 1000 m.}}',
    'qty.scale.hint.divide.map': 'Auf der Karte ist alles {n}-mal kleiner als in Wirklichkeit.',
    'qty.scale.hint.divide.plan': 'Auf dem Plan ist alles {n}-mal kleiner als in Wirklichkeit.',
    'qty.scale.hint.cm': 'Rechne die wirkliche Länge zuerst in cm um.',
    'qty.scale.hint.same-unit': 'Rechne beide Längen in dieselbe Einheit um, am besten in cm.',
    'qty.scale.hint.ratio': 'Wie oft passen {a} cm in {cm} cm?',
    'qty.scale.hint.bigger': 'Die Zeichnung ist {n}-mal grösser als der Käfer.',
    'qty.scale.hint.mm': 'Rechne zuerst in mm: {a} cm = {mm} mm.',
    'qty.scale.feedback.unit-not-converted':
      'Gut gerechnet, aber deine Zahl ist noch in der falschen Einheit. Gefragt sind {unit, select, m {Meter: 1 m = 100 cm.} other {Kilometer: 1 m = 100 cm und 1 km = 1000 m.}}',
    'qty.scale.feedback.unit-step-wrong': 'Prüfe die Umrechnung: 1 m = 100 cm und 1 km = 1000 m.',
    'qty.scale.feedback.direction-swapped.to-real':
      '{where, select, map {In Wirklichkeit ist der Weg länger als auf der Karte.} other {In Wirklichkeit ist die Wand länger als auf dem Plan.}} Also multiplizierst du mit {n}.',
    'qty.scale.feedback.direction-swapped.to-map':
      '{where, select, map {Die Karte} other {Der Plan}} ist kleiner als die Wirklichkeit. Also dividierst du durch {n}.',
    'qty.scale.feedback.direction-swapped.enlarge':
      'Die Zeichnung ist grösser als der Käfer. In Wirklichkeit ist er also kleiner: Dividiere durch {n}.',
    'qty.scale.feedback.units-mixed':
      'Rechne zuerst beide Längen in dieselbe Einheit um, am besten in cm. Dann dividierst du.',

    'qty.prop.inverse.option.direct': 'direkt proportional',
    'qty.prop.inverse.option.inverse': 'umgekehrt proportional',
    'qty.prop.inverse.option.neither': 'weder noch',
    'qty.prop.inverse.prompt.situation': '{sit} Wie hängen die beiden Grössen zusammen?',
    'qty.prop.inverse.prompt.table': 'Wie hängen x und y in dieser Tabelle zusammen?',
    'qty.prop.inverse.sit.apples': 'Die Menge Äpfel und ihr Preis.',
    'qty.prop.inverse.sit.tap': 'Ein Wasserhahn läuft gleichmässig: die Zeit und die Menge Wasser.',
    'qty.prop.inverse.sit.walk': 'Du gehst immer gleich schnell: die Zeit und der Weg.',
    'qty.prop.inverse.sit.fence':
      'Ein Zaun wird gestrichen: die Anzahl Helfer und die Zeit, bis er fertig ist.',
    'qty.prop.inverse.sit.bus':
      'Ein Car kostet für die ganze Fahrt gleich viel: die Anzahl Kinder und der Betrag pro Kind.',
    'qty.prop.inverse.sit.speed':
      'Eine Fahrt von Bern nach Zürich: die Geschwindigkeit und die Fahrzeit.',
    'qty.prop.inverse.sit.hay':
      'Ein Heuvorrat: die Anzahl Kühe und die Anzahl Tage, die er reicht.',
    'qty.prop.inverse.sit.age': 'Ein Kind wächst: sein Alter und seine Körpergrösse.',
    'qty.prop.inverse.sit.taxi':
      'Ein Taxi kostet eine Grundtaxe und dann pro Kilometer gleich viel: die Strecke und der Preis.',
    'qty.prop.inverse.why.apples': 'Doppelt so viele Äpfel kosten doppelt so viel.',
    'qty.prop.inverse.why.tap': 'In doppelt so viel Zeit fliesst doppelt so viel Wasser.',
    'qty.prop.inverse.why.walk': 'In doppelt so viel Zeit gehst du doppelt so weit.',
    'qty.prop.inverse.why.fence':
      'Doppelt so viele Helfer brauchen nur halb so viel Zeit. Die ganze Arbeit bleibt gleich.',
    'qty.prop.inverse.why.bus':
      'Doppelt so viele Kinder zahlen pro Kind nur halb so viel. Der Car kostet gleich viel.',
    'qty.prop.inverse.why.speed':
      'Doppelt so schnell braucht nur halb so viel Zeit. Der Weg bleibt gleich.',
    'qty.prop.inverse.why.hay': 'Für doppelt so viele Kühe reicht das Heu nur halb so lang.',
    'qty.prop.inverse.why.age':
      'Ein Kind mit 10 Jahren ist nicht doppelt so gross wie mit 5 Jahren, und das Wachsen hört einmal auf.',
    'qty.prop.inverse.why.taxi':
      'Wegen der Grundtaxe kostet die doppelte Strecke nicht das Doppelte, und für 0 km zahlst du schon etwas.',
    'qty.prop.inverse.step.kind':
      'Also: {kind, select, direct {direkt proportional} inverse {umgekehrt proportional} other {weder noch}}.',
    'qty.prop.inverse.step.table-product': 'Oben mal unten gibt in jeder Spalte {p}.',
    'qty.prop.inverse.step.table-quotient': 'Unten durch oben gibt in jeder Spalte {k}.',
    'qty.prop.inverse.step.table-neither':
      'Unten durch oben gibt {q1} und {q2}, oben mal unten gibt {p1} und {p2}. Weder das eine noch das andere bleibt gleich.',
    'qty.prop.inverse.x.fence': '{n, plural, one {# Freund} other {# Freunde}}',
    'qty.prop.inverse.x.bus': '{n, plural, one {# Kind} other {# Kinder}}',
    'qty.prop.inverse.x.hay': '{n, plural, one {# Kuh} other {# Kühe}}',
    'qty.prop.inverse.x.hike': '{n, plural, one {# Stunde} other {# Stunden}}',
    'qty.prop.inverse.x.printer': '{n, plural, one {# Minute} other {# Minuten}}',
    'qty.prop.inverse.y.fence': '{n, plural, one {# Stunde} other {# Stunden}}',
    'qty.prop.inverse.y.hay': '{n, plural, one {# Tag} other {# Tage}}',
    'qty.prop.inverse.y.hike': '{n} km',
    'qty.prop.inverse.y.printer': '{n, plural, one {# Seite} other {# Seiten}}',
    'qty.prop.inverse.unit.x.fence': 'Freunde',
    'qty.prop.inverse.unit.x.bus': 'Kinder',
    'qty.prop.inverse.unit.x.hay': 'Kühe',
    'qty.prop.inverse.unit.y.fence': 'h',
    'qty.prop.inverse.unit.y.hay': 'Tage',
    'qty.prop.inverse.unit.y.hike': 'km',
    'qty.prop.inverse.unit.y.printer': 'Seiten',
    'qty.prop.inverse.prompt.find-y.fence':
      '{x1} streichen einen Zaun in {y1}. Wie lange brauchen {x2}, wenn alle gleich schnell arbeiten?',
    'qty.prop.inverse.prompt.find-y.bus':
      'Die Klasse mietet einen Car für die Schulreise. Fahren {x1} mit, zahlt jedes Kind {y1}. Wie viel zahlt jedes Kind, wenn {x2} mitfahren?',
    'qty.prop.inverse.prompt.find-y.hay':
      'Das Heu reicht für {x1} {y1}. Wie lange reicht es für {x2}?',
    'qty.prop.inverse.prompt.find-y.hike':
      'Eine Gruppe wandert immer gleich schnell. In {x1} schafft sie {y1}. Wie weit kommt sie in {x2}?',
    'qty.prop.inverse.prompt.find-y.printer':
      'Ein Drucker druckt in {x1} {y1}. Wie viele Seiten druckt er in {x2}?',
    'qty.prop.inverse.prompt.find-x.fence':
      '{x1} streichen einen Zaun in {y1}. Wie viele Freunde braucht es, damit er in {y2} fertig ist?',
    'qty.prop.inverse.prompt.find-x.bus':
      'Die Klasse mietet einen Car für die Schulreise. Fahren {x1} mit, zahlt jedes Kind {y1}. Wie viele Kinder müssen mitfahren, damit jedes Kind {y2} zahlt?',
    'qty.prop.inverse.prompt.find-x.hay':
      'Das Heu reicht für {x1} {y1}. Für wie viele Kühe reicht es {y2}?',
    'qty.prop.inverse.which.fence': 'Mehr Freunde brauchen weniger Zeit: umgekehrt proportional.',
    'qty.prop.inverse.which.bus': 'Mehr Kinder zahlen pro Kind weniger: umgekehrt proportional.',
    'qty.prop.inverse.which.hay':
      'Für mehr Kühe reicht das Heu weniger lang: umgekehrt proportional.',
    'qty.prop.inverse.which.hike': 'In mehr Zeit kommt die Gruppe weiter: direkt proportional.',
    'qty.prop.inverse.which.printer':
      'In mehr Zeit druckt der Drucker mehr Seiten: direkt proportional.',
    'qty.prop.inverse.step.unit': 'Für {one}: {y1} : {x1} = {k}.',
    'qty.prop.inverse.step.times': '{x2} · {k} = {y2}.',
    'qty.prop.inverse.step.product': 'Das Produkt bleibt gleich: {x1} · {y1} = {p}.',
    'qty.prop.inverse.step.divide': '{p} : {by} = {v}.',
    'qty.prop.inverse.result.fence': '{x} brauchen {y}.',
    'qty.prop.inverse.result.bus': 'Fahren {x} mit, zahlt jedes Kind {y}.',
    'qty.prop.inverse.result.hay': 'Für {x} reicht das Heu {y}.',
    'qty.prop.inverse.result.hike': 'In {x} kommt die Gruppe {y} weit.',
    'qty.prop.inverse.result.printer': 'In {x} druckt er {y}.',
    'qty.prop.inverse.hint.decide':
      'Frage dich: Wenn die eine Grösse doppelt so gross wird, was passiert mit der anderen?',
    'qty.prop.inverse.hint.double':
      'Doppelt und doppelt: direkt proportional. Doppelt und halb: umgekehrt proportional.',
    'qty.prop.inverse.hint.table': 'Rechne in jeder Spalte oben mal unten und unten durch oben.',
    'qty.prop.inverse.hint.more-or-less':
      'Frage dich zuerst: Mehr von der einen Grösse – gibt das mehr oder weniger von der anderen?',
    'qty.prop.inverse.hint.unit': 'Rechne zuerst den Wert für 1: {y1} : {x1} = {k}.',
    'qty.prop.inverse.hint.product': 'Das Produkt bleibt gleich: {x1} · {y1} = {p}.',
    'qty.prop.inverse.feedback.decide-direct':
      'Hier gibt mehr von der einen Grösse weniger von der anderen. Das ist umgekehrt proportional.',
    'qty.prop.inverse.feedback.even':
      'Gleichmässig wachsen reicht nicht. Direkt proportional heisst: Das Doppelte gibt das Doppelte, und zu 0 gehört 0.',
    'qty.prop.inverse.feedback.treated-direct':
      '{which} Rechne mit dem Produkt, das gleich bleibt: {x1} · {y1} = {p}.',
    'qty.prop.inverse.feedback.additive':
      'Eins mehr heisst nicht eins weniger. Das Produkt muss gleich bleiben: {x1} · {y1} = {p}.',
    'qty.prop.inverse.feedback.direct-inverted':
      '{which} Rechne über den Wert für 1: erst dividieren, dann multiplizieren.',

    'qty.prop.table.lesson.explain':
      'In einer Proportionalitätstabelle rechnest du oben und unten dasselbe. 2 kg Äpfel kosten {p1}. 6 kg sind dreimal so viel, also kosten sie auch dreimal so viel: {p2}.',
    'qty.prop.table.lesson.check':
      'Ob eine Tabelle proportional ist, prüfst du so: Rechne in jeder Spalte unten durch oben. Gibt es immer dieselbe Zahl, ist sie proportional. Gleichmässig wachsen allein reicht nicht.',
    'qty.prop.rule3.lesson.line':
      'Oben stehen die Kilogramm, unten die Franken. Beide Linien beginnen bei 0. Jeder Sprung oben ist auch ein Sprung unten: dreimal so viele Kilogramm, dreimal so viele Franken.',
    'qty.prop.rule3.lesson.unit':
      'Finde zuerst heraus, was 1 kg kostet. 3 kg kosten {p3}, also kostet 1 kg einen Drittel davon: {p1}. 5 kg kosten fünfmal so viel: {p5}.',
    'qty.prop.rule3.lesson.estimate':
      'Schätze am Schluss: Mehr Kilogramm müssen mehr kosten. So merkst du, wenn du falsch herum gerechnet hast.',
    'qty.scale.lesson.explain':
      'Bei 1 : {n} ist alles {n}-mal kleiner als in Wirklichkeit. 1 cm auf der Karte sind {n} cm draussen, also {m} m.',
    'qty.scale.lesson.km':
      'Auf dieser Wanderkarte sind 4 cm genau 1 km. So weit gehst du in etwa einer Viertelstunde.',
    'qty.prop.inverse.lesson.hours': 'Stunden',
    'qty.prop.inverse.lesson.explain':
      'Ein Zaun braucht 24 Stunden Arbeit. Ein Freund allein braucht 24 Stunden. Vier Freunde teilen sich die Arbeit: je 6 Stunden. Drei Freunde: je 8 Stunden. Das Produkt bleibt immer 24.',
    'qty.prop.inverse.lesson.ask':
      'Frage dich zuerst: Mehr Helfer – mehr oder weniger Zeit? Weniger Zeit heisst: umgekehrt proportional. Dann rechnest du mit dem Produkt.',

    'qty.proportion.summary.h-table': 'Proportionale Tabellen',
    'qty.proportion.summary.table-rule':
      'Zwei Grössen sind proportional, wenn doppelt so viel von der einen doppelt so viel von der anderen gibt. In der Tabelle rechnest du oben und unten mit derselben Zahl. Zu 0 gehört immer 0.',
    'qty.proportion.summary.table-picture': '2 kg kosten {p1}, 6 kg kosten dreimal so viel: {p2}.',
    'qty.proportion.summary.not-proportional':
      'Gleichmässig wachsen reicht nicht: Bei 1 → 4, 2 → 5, 3 → 6 gehört zu 0 der Wert 3. Diese Tabelle ist nicht proportional.',
    'qty.proportion.summary.h-rule3': 'Dreisatz',
    'qty.proportion.summary.rule3-rule':
      'Schliesse zuerst auf 1, dann auf die gesuchte Menge. Jeder Schritt rechnet beide Grössen mit derselben Zahl.',
    'qty.proportion.summary.h-scale': 'Massstab',
    'qty.proportion.summary.scale-rule':
      '1 : n heisst: Die Wirklichkeit ist n-mal so gross. Wirklichkeit = Karte · n und Karte = Wirklichkeit : n, beide Längen in derselben Einheit. Bei 1 : {n} ist 1 cm auf der Karte {m} m.',
    'qty.proportion.summary.h-inverse': 'Umgekehrt proportional',
    'qty.proportion.summary.inverse-rule':
      'Doppelt so viel von der einen Grösse gibt halb so viel von der anderen. Dann bleibt das Produkt gleich: 4 · 6 = 3 · 8 = 24. Frage immer zuerst: mehr oder weniger?',
    'qty.proportion.word.proportional': 'proportional',
    'qty.proportion.word.proportional.meaning':
      'Doppelt so viel gibt doppelt so viel, halb so viel gibt halb so viel.',
    'qty.proportion.word.inverse': 'umgekehrt proportional',
    'qty.proportion.word.inverse.meaning':
      'Doppelt so viel gibt halb so viel. Das Produkt bleibt gleich.',
    'qty.proportion.word.table': 'Proportionalitätstabelle',
    'qty.proportion.word.table.meaning': 'Eine Tabelle mit zwei proportionalen Grössen.',
    'qty.proportion.word.rule3': 'Dreisatz',
    'qty.proportion.word.rule3.meaning':
      'Rechnen in drei Schritten: was gegeben ist, der Wert für 1, was gesucht ist.',
    'qty.proportion.word.unit-value': 'Wert für 1',
    'qty.proportion.word.unit-value.meaning':
      'Was 1 Stück, 1 kg oder 1 Person kostet oder braucht, zum Beispiel der Kilopreis.',
    'qty.proportion.word.scale': 'Massstab',
    'qty.proportion.word.scale.meaning':
      'Wie stark eine Karte oder ein Plan verkleinert ist, zum Beispiel bei der Landeskarte.',

    'qty.proportion.use.everyday': 'Im Alltag',
    'qty.proportion.use.market':
      'Auf dem Markt kostet 1 kg Äpfel {k}. Für eineinhalb Kilogramm zahlst du anderthalbmal so viel: {p}.',
    'qty.proportion.use.market.slider': 'Menge (kg)',
    'qty.proportion.use.market.price': 'Preis',
    'qty.proportion.use.hike':
      'Für die Schulreise misst die Klasse den Weg auf der Landeskarte {s}: {a} cm. In Wirklichkeit sind das {km} km, denn 4 cm sind 1 km.',
    'qty.proportion.use.hike.slider': 'Länge auf der Karte (cm)',
    'qty.proportion.use.hike.km': 'In Wirklichkeit',
    'qty.proportion.use.kitchen.who': 'Köchin EFZ',
    'qty.proportion.use.kitchen':
      'Im Rezept für 4 Portionen stehen {a} g Mehl. Für ein Lager mit 50 Portionen rechnet sie über eine Portion: 75 g mal 50 gibt {b} g.',
    'qty.proportion.use.kitchen.slider': 'Portionen',
    'qty.proportion.use.kitchen.flour': 'Mehl',
    'qty.proportion.use.plan.who': 'Zeichnerin EFZ, Fachrichtung Architektur',
    'qty.proportion.use.plan':
      'Sie zeichnet einen Grundriss im Massstab {s}. Eine Wand ist auf dem Plan {a} cm lang, in Wirklichkeit {m} m.',
    'qty.proportion.use.plan.slider': 'Länge auf dem Plan (cm)',
    'qty.proportion.use.plan.real': 'In Wirklichkeit',
    'qty.proportion.use.hay.who': 'Landwirt EFZ',
    'qty.proportion.use.hay':
      'Sein Heu reicht für 12 Kühe 30 Tage. Kommen 3 Kühe dazu, reicht es weniger lang: 12 · 30 = 360 Kuh-Tage, und 360 : 15 = 24 Tage.',
    'qty.proportion.use.hay.slider': 'Anzahl Kühe',
    'qty.proportion.use.hay.days': 'Tage',
  },

  'fr-CH': {
    'qty.prop.money': '{cents, select, none {Fr. {x}.–} other {Fr. {x}}}',
    'qty.prop.money.spoken':
      '{cents, select, none {{fr, plural, one {# franc} other {# francs}}} only {{rp} centimes} other {{fr, plural, one {# franc} other {# francs}} {rp}}}',
    'qty.prop.unit.fr': 'Fr.',
    'qty.prop.unit.l': 'l',
    'qty.prop.unit.pages': 'pages',
    'qty.prop.unit.g': 'g',
    'qty.prop.unit.ml': 'ml',
    'qty.prop.unit.m': 'm',
    'qty.prop.unit.km': 'km',
    'qty.prop.unit.cm': 'cm',
    'qty.prop.unit.mm': 'mm',
    'qty.prop.table.prompt.tickets':
      'Toutes les entrées à la piscine couverte coûtent le même prix. Complète le tableau.',
    'qty.prop.table.prompt.tap':
      'Un robinet verse chaque minute la même quantité d’eau dans une baignoire. Complète le tableau.',
    'qty.prop.table.prompt.printer':
      'Une imprimante imprime chaque minute le même nombre de pages. Complète le tableau.',
    'qty.prop.table.prompt.apples':
      'Au marché, chaque kilogramme de pommes coûte le même prix. Complète le tableau.',
    'qty.prop.table.prompt.decide': `Ce tableau est-il proportionnel${NNBSP}?`,
    'qty.prop.table.head.tickets': 'Entrées',
    'qty.prop.table.head.price': 'Prix (Fr.)',
    'qty.prop.table.head.min': 'Minutes',
    'qty.prop.table.head.litres': 'Litres',
    'qty.prop.table.head.pages': 'Pages',
    'qty.prop.table.head.kg': 'kg',
    'qty.prop.table.option.yes': 'Oui, il est proportionnel.',
    'qty.prop.table.option.no': 'Non, il n’est pas proportionnel.',
    'qty.prop.table.step.quotient':
      'Dans chaque colonne, divise le nombre du bas par celui du haut. Tu obtiens toujours {k}.',
    'qty.prop.table.step.yes': `Le tableau est donc proportionnel${NBSP}: y vaut toujours {k} fois x.`,
    'qty.prop.table.step.quotients': `Divise le bas par le haut${NBSP}: {y1}${NBSP}: {x1} = {q1}, mais {y2}${NBSP}: {x2} = {q2}. Ce n’est pas pareil.`,
    'qty.prop.table.step.zero':
      'Les valeurs augmentent bien régulièrement. Mais ici, à x = 0 correspond y = {c}, pas 0.',
    'qty.prop.table.step.no': 'Le tableau n’est donc pas proportionnel.',
    'qty.prop.table.step.top': `{dir, select, up {En haut${NBSP}: {x1} · {m} = {x2}. Tu multiplies par {m}.} other {En haut${NBSP}: {x1}${NBSP}: {m} = {x2}. Tu divises par {m}.}}`,
    'qty.prop.table.step.bottom': `{dir, select, up {En bas aussi fois {m}${NBSP}: {y1} · {m} = {y2}.} other {En bas aussi divisé par {m}${NBSP}: {y1}${NBSP}: {m} = {y2}.}}`,
    'qty.prop.table.step.via': `De {x1} à {x2}, cela ne va pas avec un nombre entier. Passe par {g}${NBSP}: {x1}${NBSP}: {a} = {g}.`,
    'qty.prop.table.step.down': `En bas aussi divisé par {a}${NBSP}: {y1}${NBSP}: {a} = {yg}.`,
    'qty.prop.table.step.up': `Puis fois {b}${NBSP}: {g} · {b} = {x2} et {yg} · {b} = {y2}.`,
    'qty.prop.table.hint.same': 'Ce que tu calcules en haut, tu le calcules aussi en bas.',
    'qty.prop.table.hint.factor':
      '{dir, select, up {De {x1} à {x2}, c’est fois {m}.} other {De {x1} à {x2}, c’est divisé par {m}.}}',
    'qty.prop.table.hint.via': `Passe par {g}${NBSP}: calcule d’abord {x1}${NBSP}: {a}.`,
    'qty.prop.table.hint.decide': 'Dans chaque colonne, divise le bas par le haut.',
    'qty.prop.table.hint.quotient': `Proportionnel signifie${NBSP}: deux fois plus en haut donne deux fois plus en bas.`,
    'qty.prop.table.feedback.additive':
      'Tu as additionné. Dans un tableau de proportionnalité, tu multiplies ou divises en haut et en bas par le même nombre.',
    'qty.prop.table.feedback.operator-inverted':
      '{dir, select, up {En haut, le nombre devient plus grand, donc en bas aussi.} other {En haut, le nombre devient plus petit, donc en bas aussi.}} Tu as inversé le calcul.',
    'qty.prop.table.feedback.constant-difference': `Augmenter régulièrement ne suffit pas. Ici, à x = 0 correspond y = {c}, pas 0. Proportionnel signifie${NBSP}: deux fois plus en haut donne deux fois plus en bas.`,
    'qty.prop.rule3.amount.notebooks': '{n, plural, one {# cahier} other {# cahiers}}',
    'qty.prop.rule3.amount.apples': '{n} kg de pommes',
    'qty.prop.rule3.amount.cherries': '{n} kg de cerises',
    'qty.prop.rule3.amount.fabric': '{n} m de tissu',
    'qty.prop.rule3.amount.people': '{n, plural, one {# personne} other {# personnes}}',
    'qty.prop.rule3.qty.g': '{v} g',
    'qty.prop.rule3.qty.ml': '{v} ml',
    'qty.prop.rule3.unit.notebooks': 'pièces',
    'qty.prop.rule3.unit.apples': 'kg',
    'qty.prop.rule3.unit.cherries': 'kg',
    'qty.prop.rule3.unit.fabric': 'm',
    'qty.prop.rule3.unit.people': 'personnes',
    'qty.prop.rule3.what.flour': 'farine',
    'qty.prop.rule3.what.pasta': 'pâtes',
    'qty.prop.rule3.what.milk': 'lait',
    'qty.prop.rule3.prompt.money': `{a} coûtent {p}. Combien coûtent {b}${NNBSP}?`,
    'qty.prop.rule3.prompt.recipe': `Pour {a}, il faut {y} de {what}. Combien de {what} faut-il pour {b}${NNBSP}?`,
    'qty.prop.rule3.prompt.asked-first': `Tu cuisines pour {b}. La recette indique${NBSP}: {y} de {what} pour {a}. Combien de {what} te faut-il${NNBSP}?`,
    'qty.prop.rule3.step.given.money': '{a} coûtent {p}.',
    'qty.prop.rule3.step.given.recipe': 'Pour {a}, il faut {p}.',
    'qty.prop.rule3.step.one.money': `{one} coûte {p}${NBSP}: {x1} = {k}.`,
    'qty.prop.rule3.step.one.recipe': `Pour {one}, il faut {p}${NBSP}: {x1} = {k}.`,
    'qty.prop.rule3.step.result.money': '{b} coûtent {x2} · {k} = {p}.',
    'qty.prop.rule3.step.result.recipe': 'Pour {b}, il faut {x2} · {k} = {p}.',
    'qty.prop.rule3.hint.one.money': `Calcule d’abord${NBSP}: combien coûte {one}${NNBSP}?`,
    'qty.prop.rule3.hint.one.recipe': `Calcule d’abord${NBSP}: combien en faut-il pour {one}${NNBSP}?`,
    'qty.prop.rule3.hint.k.money': '{one} coûte {k}. Maintenant, multiplie par {x2}.',
    'qty.prop.rule3.hint.k.recipe': 'Pour {one}, il faut {k}. Maintenant, multiplie par {x2}.',
    'qty.prop.rule3.feedback.unit-only': `C’est la valeur pour 1. Tu as presque fini${NBSP}: multiplie encore par {x2}.`,
    'qty.prop.rule3.feedback.inverted': `Estime d’abord${NBSP}: {b}, {dir, select, more {c’est plus que {a}, donc le résultat doit être plus grand.} other {c’est moins que {a}, donc le résultat doit être plus petit.}} Passe par 1${NBSP}: d’abord divise par {x1}, puis multiplie par {x2}.`,
    'qty.prop.rule3.feedback.additive': `Dans la règle de trois, on n’additionne pas. Passe par la valeur pour 1${NBSP}: d’abord divise par {x1}, puis multiplie par {x2}.`,
    'qty.scale.ratio': `1${NBSP}: {n}`,
    'qty.scale.ratio.spoken': '1 sur {n}',
    'qty.scale.ratio.enlarge': `{n}${NBSP}: 1`,
    'qty.scale.ratio.enlarge.spoken': '{n} sur 1',
    'qty.scale.len.m': '{v} m',
    'qty.scale.len.m.spoken': '{v, plural, one {# mètre} other {# mètres}}',
    'qty.scale.len.km': '{v} km',
    'qty.scale.len.km.spoken': '{v, plural, one {# kilomètre} other {# kilomètres}}',
    'qty.scale.len.cm': '{v} cm',
    'qty.scale.len.cm.spoken': '{v, plural, one {# centimètre} other {# centimètres}}',
    'qty.scale.len.mm': '{v} mm',
    'qty.scale.len.mm.spoken': '{v, plural, one {# millimètre} other {# millimètres}}',
    'qty.scale.prompt.to-real.map': `Sur la carte nationale {s}, un chemin de randonnée mesure {a}. Quelle est sa longueur réelle${NNBSP}? Réponds en {unit, select, m {mètres} other {kilomètres}}.`,
    'qty.scale.prompt.to-real.plan': `Sur un plan à l’échelle {s}, un mur mesure {a}. Quelle est sa longueur réelle${NNBSP}? Réponds en mètres.`,
    'qty.scale.prompt.to-map.map': `Un chemin mesure {r} en réalité. Quelle est sa longueur sur une carte à l’échelle {s}${NNBSP}?`,
    'qty.scale.prompt.to-map.plan': `Une chambre mesure {r} de long. Quelle longueur dessines-tu sur un plan à l’échelle {s}${NNBSP}?`,
    'qty.scale.prompt.find-n': `Sur une carte, {a} correspondent à {r} en réalité. Quelle est l’échelle de la carte${NNBSP}?`,
    'qty.scale.prompt.enlarge': `Un scarabée est dessiné à l’échelle {s}. Sur le dessin, il mesure {a}. Quelle est sa longueur réelle${NNBSP}?`,
    'qty.scale.step.means.map': `L’échelle {s} signifie${NBSP}: 1 cm sur la carte correspond à {n} cm en réalité.`,
    'qty.scale.step.means.plan': `L’échelle {s} signifie${NBSP}: 1 cm sur le plan correspond à {n} cm en réalité.`,
    'qty.scale.step.times': '{a} cm · {n} = {cm}.',
    'qty.scale.step.to-m': '{cm} = {m}, car 1 m = 100 cm.',
    'qty.scale.step.to-km': '{m} = {km}, car 1 km = 1000 m.',
    'qty.scale.step.to-cm.m': `Convertis en cm${NBSP}: {r} = {cm}.`,
    'qty.scale.step.to-cm.km': `Convertis en cm${NBSP}: {r} = {m} = {cm}.`,
    'qty.scale.step.divide.map': `Sur la carte, tout est {n} fois plus petit${NBSP}: {cm} cm${NBSP}: {n} = {a}.`,
    'qty.scale.step.divide.plan': `Sur le plan, tout est {n} fois plus petit${NBSP}: {cm} cm${NBSP}: {n} = {a}.`,
    'qty.scale.step.ratio': `Combien de fois la longueur sur la carte entre-t-elle dans la longueur réelle${NNBSP}? {cm}${NBSP}: {a} = {n}.`,
    'qty.scale.step.scale': 'L’échelle est {s}.',
    'qty.scale.step.enlarge': `L’échelle {s} signifie${NBSP}: le dessin est {n} fois plus grand que la réalité.`,
    'qty.scale.step.mm': `Convertis en mm${NBSP}: {a} = {mm}.`,
    'qty.scale.step.shrink': `En réalité, le scarabée est {n} fois plus petit${NBSP}: {mm}${NBSP}: {n} = {r}.`,
    'qty.scale.hint.times.map': 'En réalité, tout est {n} fois plus long que sur la carte.',
    'qty.scale.hint.times.plan': 'En réalité, tout est {n} fois plus long que sur le plan.',
    'qty.scale.hint.unit': `Calcule d’abord en cm. Puis convertis en {unit, select, m {m${NBSP}: 1 m = 100 cm.} other {km${NBSP}: 1 m = 100 cm et 1 km = 1000 m.}}`,
    'qty.scale.hint.divide.map': 'Sur la carte, tout est {n} fois plus petit qu’en réalité.',
    'qty.scale.hint.divide.plan': 'Sur le plan, tout est {n} fois plus petit qu’en réalité.',
    'qty.scale.hint.cm': 'Convertis d’abord la longueur réelle en cm.',
    'qty.scale.hint.same-unit':
      'Convertis les deux longueurs dans la même unité, de préférence en cm.',
    'qty.scale.hint.ratio': `Combien de fois {a} cm entrent-ils dans {cm} cm${NNBSP}?`,
    'qty.scale.hint.bigger': 'Le dessin est {n} fois plus grand que le scarabée.',
    'qty.scale.hint.mm': `Calcule d’abord en mm${NBSP}: {a} cm = {mm} mm.`,
    'qty.scale.feedback.unit-not-converted': `Bien calculé, mais ton nombre est encore dans la mauvaise unité. On demande des {unit, select, m {mètres${NBSP}: 1 m = 100 cm.} other {kilomètres${NBSP}: 1 m = 100 cm et 1 km = 1000 m.}}`,
    'qty.scale.feedback.unit-step-wrong': `Vérifie la conversion${NBSP}: 1 m = 100 cm et 1 km = 1000 m.`,
    'qty.scale.feedback.direction-swapped.to-real':
      '{where, select, map {En réalité, le chemin est plus long que sur la carte.} other {En réalité, le mur est plus long que sur le plan.}} Tu multiplies donc par {n}.',
    'qty.scale.feedback.direction-swapped.to-map':
      '{where, select, map {La carte est plus petite} other {Le plan est plus petit}} que la réalité. Tu divises donc par {n}.',
    'qty.scale.feedback.direction-swapped.enlarge': `Le dessin est plus grand que le scarabée. En réalité, il est donc plus petit${NBSP}: divise par {n}.`,
    'qty.scale.feedback.units-mixed':
      'Convertis d’abord les deux longueurs dans la même unité, de préférence en cm. Ensuite, divise.',
    'qty.prop.inverse.option.direct': 'proportionnel',
    'qty.prop.inverse.option.inverse': 'inversement proportionnel',
    'qty.prop.inverse.option.neither': 'ni l’un ni l’autre',
    'qty.prop.inverse.prompt.situation': `{sit} Comment les deux grandeurs sont-elles liées${NNBSP}?`,
    'qty.prop.inverse.prompt.table': `Comment x et y sont-ils liés dans ce tableau${NNBSP}?`,
    'qty.prop.inverse.sit.apples': 'La quantité de pommes et leur prix.',
    'qty.prop.inverse.sit.tap': `Un robinet coule régulièrement${NBSP}: le temps et la quantité d’eau.`,
    'qty.prop.inverse.sit.walk': `Tu marches toujours à la même vitesse${NBSP}: le temps et la distance.`,
    'qty.prop.inverse.sit.fence': `On peint une clôture${NBSP}: le nombre d’aides et le temps jusqu’à ce qu’elle soit finie.`,
    'qty.prop.inverse.sit.bus': `Un car coûte le même prix pour tout le trajet${NBSP}: le nombre d’enfants et le montant par enfant.`,
    'qty.prop.inverse.sit.speed': `Un trajet de Berne à Zurich${NBSP}: la vitesse et la durée du trajet.`,
    'qty.prop.inverse.sit.hay': `Une réserve de foin${NBSP}: le nombre de vaches et le nombre de jours qu’elle dure.`,
    'qty.prop.inverse.sit.age': `Un enfant grandit${NBSP}: son âge et sa taille.`,
    'qty.prop.inverse.sit.taxi': `Un taxi coûte une prise en charge, puis le même prix par kilomètre${NBSP}: la distance et le prix.`,
    'qty.prop.inverse.why.apples': 'Deux fois plus de pommes coûtent deux fois plus.',
    'qty.prop.inverse.why.tap': 'En deux fois plus de temps, il coule deux fois plus d’eau.',
    'qty.prop.inverse.why.walk': 'En deux fois plus de temps, tu vas deux fois plus loin.',
    'qty.prop.inverse.why.fence':
      'Deux fois plus d’aides ont besoin de deux fois moins de temps. Le travail total reste le même.',
    'qty.prop.inverse.why.bus':
      'Avec deux fois plus d’enfants, chaque enfant paie deux fois moins. Le car coûte le même prix.',
    'qty.prop.inverse.why.speed':
      'Deux fois plus vite, il faut deux fois moins de temps. La distance reste la même.',
    'qty.prop.inverse.why.hay':
      'Pour deux fois plus de vaches, le foin dure deux fois moins longtemps.',
    'qty.prop.inverse.why.age':
      'Un enfant de 10 ans n’est pas deux fois plus grand qu’à 5 ans, et la croissance s’arrête un jour.',
    'qty.prop.inverse.why.taxi':
      'À cause de la prise en charge, le double de distance ne coûte pas le double, et pour 0 km, tu paies déjà quelque chose.',
    'qty.prop.inverse.step.kind': `Donc${NBSP}: {kind, select, direct {proportionnel} inverse {inversement proportionnel} other {ni l’un ni l’autre}}.`,
    'qty.prop.inverse.step.table-product': 'Le haut fois le bas donne {p} dans chaque colonne.',
    'qty.prop.inverse.step.table-quotient':
      'Le bas divisé par le haut donne {k} dans chaque colonne.',
    'qty.prop.inverse.step.table-neither':
      'Le bas divisé par le haut donne {q1} et {q2}, le haut fois le bas donne {p1} et {p2}. Aucun des deux ne reste le même.',
    'qty.prop.inverse.x.fence': '{n, plural, one {# ami} other {# amis}}',
    'qty.prop.inverse.x.bus': '{n, plural, one {# enfant} other {# enfants}}',
    'qty.prop.inverse.x.hay': '{n, plural, one {# vache} other {# vaches}}',
    'qty.prop.inverse.x.hike': '{n, plural, one {# heure} other {# heures}}',
    'qty.prop.inverse.x.printer': '{n, plural, one {# minute} other {# minutes}}',
    'qty.prop.inverse.y.fence': '{n, plural, one {# heure} other {# heures}}',
    'qty.prop.inverse.y.hay': '{n, plural, one {# jour} other {# jours}}',
    'qty.prop.inverse.y.hike': '{n} km',
    'qty.prop.inverse.y.printer': '{n, plural, one {# page} other {# pages}}',
    'qty.prop.inverse.unit.x.fence': 'amis',
    'qty.prop.inverse.unit.x.bus': 'enfants',
    'qty.prop.inverse.unit.x.hay': 'vaches',
    'qty.prop.inverse.unit.y.fence': 'h',
    'qty.prop.inverse.unit.y.hay': 'jours',
    'qty.prop.inverse.unit.y.hike': 'km',
    'qty.prop.inverse.unit.y.printer': 'pages',
    'qty.prop.inverse.prompt.find-y.fence': `{x1} peignent une clôture en {y1}. Combien de temps faut-il à {x2}, si tous travaillent aussi vite${NNBSP}?`,
    'qty.prop.inverse.prompt.find-y.bus': `La classe loue un car pour la course d’école. Si {x1} participent, chaque enfant paie {y1}. Combien paie chaque enfant si {x2} participent${NNBSP}?`,
    'qty.prop.inverse.prompt.find-y.hay': `Le foin suffit pour {x1} pendant {y1}. Combien de temps suffit-il pour {x2}${NNBSP}?`,
    'qty.prop.inverse.prompt.find-y.hike': `Un groupe marche toujours à la même vitesse. En {x1}, il parcourt {y1}. Quelle distance parcourt-il en {x2}${NNBSP}?`,
    'qty.prop.inverse.prompt.find-y.printer': `Une imprimante imprime {y1} en {x1}. Combien de pages imprime-t-elle en {x2}${NNBSP}?`,
    'qty.prop.inverse.prompt.find-x.fence': `{x1} peignent une clôture en {y1}. Combien d’amis faut-il pour qu’elle soit finie en {y2}${NNBSP}?`,
    'qty.prop.inverse.prompt.find-x.bus': `La classe loue un car pour la course d’école. Si {x1} participent, chaque enfant paie {y1}. Combien d’enfants doivent participer pour que chaque enfant paie {y2}${NNBSP}?`,
    'qty.prop.inverse.prompt.find-x.hay': `Le foin suffit pour {x1} pendant {y1}. Pour combien de vaches suffit-il pendant {y2}${NNBSP}?`,
    'qty.prop.inverse.which.fence': `Plus d’amis ont besoin de moins de temps${NBSP}: inversement proportionnel.`,
    'qty.prop.inverse.which.bus': `Plus il y a d’enfants, moins chacun paie${NBSP}: inversement proportionnel.`,
    'qty.prop.inverse.which.hay': `Pour plus de vaches, le foin dure moins longtemps${NBSP}: inversement proportionnel.`,
    'qty.prop.inverse.which.hike': `En plus de temps, le groupe va plus loin${NBSP}: proportionnel.`,
    'qty.prop.inverse.which.printer': `En plus de temps, l’imprimante imprime plus de pages${NBSP}: proportionnel.`,
    'qty.prop.inverse.step.unit': `Pour {one}${NBSP}: {y1}${NBSP}: {x1} = {k}.`,
    'qty.prop.inverse.step.times': '{x2} · {k} = {y2}.',
    'qty.prop.inverse.step.product': `Le produit reste le même${NBSP}: {x1} · {y1} = {p}.`,
    'qty.prop.inverse.step.divide': `{p}${NBSP}: {by} = {v}.`,
    'qty.prop.inverse.result.fence': '{x} ont besoin de {y}.',
    'qty.prop.inverse.result.bus': 'Si {x} participent, chaque enfant paie {y}.',
    'qty.prop.inverse.result.hay': 'Pour {x}, le foin suffit pendant {y}.',
    'qty.prop.inverse.result.hike': 'En {x}, le groupe parcourt {y}.',
    'qty.prop.inverse.result.printer': 'En {x}, elle imprime {y}.',
    'qty.prop.inverse.hint.decide': `Demande-toi${NBSP}: si l’une des grandeurs double, que se passe-t-il avec l’autre${NNBSP}?`,
    'qty.prop.inverse.hint.double': `Double et double${NBSP}: proportionnel. Double et moitié${NBSP}: inversement proportionnel.`,
    'qty.prop.inverse.hint.table':
      'Dans chaque colonne, calcule le haut fois le bas et le bas divisé par le haut.',
    'qty.prop.inverse.hint.more-or-less': `Demande-toi d’abord${NBSP}: plus de l’une des grandeurs, cela donne plus ou moins de l’autre${NNBSP}?`,
    'qty.prop.inverse.hint.unit': `Calcule d’abord la valeur pour 1${NBSP}: {y1}${NBSP}: {x1} = {k}.`,
    'qty.prop.inverse.hint.product': `Le produit reste le même${NBSP}: {x1} · {y1} = {p}.`,
    'qty.prop.inverse.feedback.decide-direct':
      'Ici, plus de l’une des grandeurs donne moins de l’autre. C’est inversement proportionnel.',
    'qty.prop.inverse.feedback.even': `Augmenter régulièrement ne suffit pas. Proportionnel signifie${NBSP}: le double donne le double, et à 0 correspond 0.`,
    'qty.prop.inverse.feedback.treated-direct': `{which} Calcule avec le produit, qui reste le même${NBSP}: {x1} · {y1} = {p}.`,
    'qty.prop.inverse.feedback.additive': `Un de plus ne veut pas dire un de moins. Le produit doit rester le même${NBSP}: {x1} · {y1} = {p}.`,
    'qty.prop.inverse.feedback.direct-inverted': `{which} Passe par la valeur pour 1${NBSP}: d’abord diviser, puis multiplier.`,
    'qty.prop.table.lesson.explain': `Dans un tableau de proportionnalité, tu fais le même calcul en haut et en bas. 2 kg de pommes coûtent {p1}. 6 kg, c’est trois fois plus, donc cela coûte aussi trois fois plus${NBSP}: {p2}.`,
    'qty.prop.table.lesson.check': `Pour savoir si un tableau est proportionnel${NBSP}: dans chaque colonne, divise le bas par le haut. Si tu obtiens toujours le même nombre, il est proportionnel. Augmenter régulièrement ne suffit pas.`,
    'qty.prop.rule3.lesson.line': `En haut, il y a les kilogrammes, en bas les francs. Les deux droites commencent à 0. Chaque saut en haut est aussi un saut en bas${NBSP}: trois fois plus de kilogrammes, trois fois plus de francs.`,
    'qty.prop.rule3.lesson.unit': `Cherche d’abord combien coûte 1 kg. 3 kg coûtent {p3}, donc 1 kg coûte un tiers de ce prix${NBSP}: {p1}. 5 kg coûtent cinq fois plus${NBSP}: {p5}.`,
    'qty.prop.rule3.lesson.estimate': `À la fin, estime${NBSP}: plus de kilogrammes doivent coûter plus. Ainsi, tu remarques si tu as calculé à l’envers.`,
    'qty.scale.lesson.explain': `À 1${NBSP}: {n}, tout est {n} fois plus petit qu’en réalité. 1 cm sur la carte, c’est {n} cm sur le terrain, donc {m} m.`,
    'qty.scale.lesson.km':
      'Sur cette carte de randonnée, 4 cm font exactement 1 km. Tu marches cette distance en un quart d’heure environ.',
    'qty.prop.inverse.lesson.hours': 'Heures',
    'qty.prop.inverse.lesson.explain': `Une clôture demande 24 heures de travail. Un ami seul a besoin de 24 heures. Quatre amis se partagent le travail${NBSP}: 6 heures chacun. Trois amis${NBSP}: 8 heures chacun. Le produit reste toujours 24.`,
    'qty.prop.inverse.lesson.ask': `Demande-toi d’abord${NBSP}: plus d’aides, plus ou moins de temps${NNBSP}? Moins de temps signifie${NBSP}: inversement proportionnel. Ensuite, tu calcules avec le produit.`,
    'qty.proportion.summary.h-table': 'Tableaux de proportionnalité',
    'qty.proportion.summary.table-rule':
      'Deux grandeurs sont proportionnelles si deux fois plus de l’une donne deux fois plus de l’autre. Dans le tableau, tu calcules en haut et en bas avec le même nombre. À 0 correspond toujours 0.',
    'qty.proportion.summary.table-picture': `2 kg coûtent {p1}, 6 kg coûtent trois fois plus${NBSP}: {p2}.`,
    'qty.proportion.summary.not-proportional': `Augmenter régulièrement ne suffit pas${NBSP}: avec 1 → 4, 2 → 5, 3 → 6, la valeur 3 correspond à 0. Ce tableau n’est pas proportionnel.`,
    'qty.proportion.summary.h-rule3': 'Règle de trois',
    'qty.proportion.summary.rule3-rule':
      'Passe d’abord à 1, puis à la quantité cherchée. À chaque étape, les deux grandeurs sont calculées avec le même nombre.',
    'qty.proportion.summary.h-scale': 'Échelle',
    'qty.proportion.summary.scale-rule': `1${NBSP}: n signifie${NBSP}: la réalité est n fois plus grande. Réalité = carte · n et carte = réalité${NBSP}: n, les deux longueurs dans la même unité. À 1${NBSP}: {n}, 1 cm sur la carte fait {m} m.`,
    'qty.proportion.summary.h-inverse': 'Proportionnalité inverse',
    'qty.proportion.summary.inverse-rule': `Deux fois plus de l’une des grandeurs donne deux fois moins de l’autre. Le produit reste alors le même${NBSP}: 4 · 6 = 3 · 8 = 24. Demande-toi toujours d’abord${NBSP}: plus ou moins${NNBSP}?`,
    'qty.proportion.word.proportional': 'proportionnel',
    'qty.proportion.word.proportional.meaning':
      'Deux fois plus donne deux fois plus, deux fois moins donne deux fois moins.',
    'qty.proportion.word.inverse': 'inversement proportionnel',
    'qty.proportion.word.inverse.meaning':
      'Deux fois plus donne deux fois moins. Le produit reste le même.',
    'qty.proportion.word.table': 'tableau de proportionnalité',
    'qty.proportion.word.table.meaning': 'Un tableau avec deux grandeurs proportionnelles.',
    'qty.proportion.word.rule3': 'règle de trois',
    'qty.proportion.word.rule3.meaning': `Calculer en trois étapes${NBSP}: ce qui est donné, la valeur pour 1, ce qui est cherché.`,
    'qty.proportion.word.unit-value': 'valeur pour 1',
    'qty.proportion.word.unit-value.meaning':
      'Ce que coûte ou demande 1 pièce, 1 kg ou 1 personne, par exemple le prix au kilo.',
    'qty.proportion.word.scale': 'échelle',
    'qty.proportion.word.scale.meaning':
      'À quel point une carte ou un plan est réduit, par exemple la carte nationale.',
    'qty.proportion.use.everyday': 'Au quotidien',
    'qty.proportion.use.market': `Au marché, 1 kg de pommes coûte {k}. Pour un kilogramme et demi, tu paies une fois et demie autant${NBSP}: {p}.`,
    'qty.proportion.use.market.slider': 'Quantité (kg)',
    'qty.proportion.use.market.price': 'Prix',
    'qty.proportion.use.hike': `Pour la course d’école, la classe mesure le chemin sur la carte nationale {s}${NBSP}: {a} cm. En réalité, cela fait {km} km, car 4 cm font 1 km.`,
    'qty.proportion.use.hike.slider': 'Longueur sur la carte (cm)',
    'qty.proportion.use.hike.km': 'En réalité',
    'qty.proportion.use.kitchen.who': 'Cuisinière CFC',
    'qty.proportion.use.kitchen': `La recette pour 4 portions indique {a} g de farine. Pour un camp de 50 portions, elle passe par une portion${NBSP}: 75 g fois 50 donne {b} g.`,
    'qty.proportion.use.kitchen.slider': 'Portions',
    'qty.proportion.use.kitchen.flour': 'Farine',
    'qty.proportion.use.plan.who': 'Dessinatrice CFC, orientation architecture',
    'qty.proportion.use.plan':
      'Elle dessine un plan à l’échelle {s}. Un mur mesure {a} cm sur le plan, {m} m en réalité.',
    'qty.proportion.use.plan.slider': 'Longueur sur le plan (cm)',
    'qty.proportion.use.plan.real': 'En réalité',
    'qty.proportion.use.hay.who': 'Agriculteur CFC',
    'qty.proportion.use.hay': `Son foin suffit pour 12 vaches pendant 30 jours. Si 3 vaches s’ajoutent, il dure moins longtemps${NBSP}: 12 · 30 = 360 jours-vache, et 360${NBSP}: 15 = 24 jours.`,
    'qty.proportion.use.hay.slider': 'Nombre de vaches',
    'qty.proportion.use.hay.days': 'Jours',
  },
  'it-CH': {
    'qty.prop.money': '{cents, select, none {Fr. {x}.–} other {Fr. {x}}}',
    'qty.prop.money.spoken':
      '{cents, select, none {{fr, plural, one {# franco} other {# franchi}}} only {{rp} centesimi} other {{fr, plural, one {# franco} other {# franchi}} {rp}}}',
    'qty.prop.unit.fr': 'Fr.',
    'qty.prop.unit.l': 'l',
    'qty.prop.unit.pages': 'pagine',
    'qty.prop.unit.g': 'g',
    'qty.prop.unit.ml': 'ml',
    'qty.prop.unit.m': 'm',
    'qty.prop.unit.km': 'km',
    'qty.prop.unit.cm': 'cm',
    'qty.prop.unit.mm': 'mm',
    'qty.prop.table.prompt.tickets':
      'Tutti gli ingressi alla piscina coperta costano uguale. Completa la tabella.',
    'qty.prop.table.prompt.tap':
      'Un rubinetto versa ogni minuto la stessa quantità d’acqua in una vasca. Completa la tabella.',
    'qty.prop.table.prompt.printer':
      'Una stampante stampa ogni minuto lo stesso numero di pagine. Completa la tabella.',
    'qty.prop.table.prompt.apples':
      'Al mercato ogni chilogrammo di mele costa uguale. Completa la tabella.',
    'qty.prop.table.prompt.decide': 'Questa tabella è proporzionale?',
    'qty.prop.table.head.tickets': 'Ingressi',
    'qty.prop.table.head.price': 'Prezzo (Fr.)',
    'qty.prop.table.head.min': 'Minuti',
    'qty.prop.table.head.litres': 'Litri',
    'qty.prop.table.head.pages': 'Pagine',
    'qty.prop.table.head.kg': 'kg',
    'qty.prop.table.option.yes': 'Sì, è proporzionale.',
    'qty.prop.table.option.no': 'No, non è proporzionale.',
    'qty.prop.table.step.quotient':
      'In ogni colonna dividi il numero sotto per quello sopra. Ottieni sempre {k}.',
    'qty.prop.table.step.yes': 'Quindi la tabella è proporzionale: y è sempre {k} volte x.',
    'qty.prop.table.step.quotients':
      'Dividi sotto per sopra: {y1} : {x1} = {q1}, ma {y2} : {x2} = {q2}. Non è uguale.',
    'qty.prop.table.step.zero':
      'I valori crescono in modo regolare. Ma qui a x = 0 corrisponde y = {c}, non 0.',
    'qty.prop.table.step.no': 'Quindi la tabella non è proporzionale.',
    'qty.prop.table.step.top':
      '{dir, select, up {Sopra: {x1} · {m} = {x2}. Moltiplichi per {m}.} other {Sopra: {x1} : {m} = {x2}. Dividi per {m}.}}',
    'qty.prop.table.step.bottom':
      '{dir, select, up {Anche sotto per {m}: {y1} · {m} = {y2}.} other {Anche sotto diviso {m}: {y1} : {m} = {y2}.}}',
    'qty.prop.table.step.via':
      'Da {x1} a {x2} non si arriva con un numero intero. Passa per {g}: {x1} : {a} = {g}.',
    'qty.prop.table.step.down': 'Anche sotto diviso {a}: {y1} : {a} = {yg}.',
    'qty.prop.table.step.up': 'Poi per {b}: {g} · {b} = {x2} e {yg} · {b} = {y2}.',
    'qty.prop.table.hint.same': 'Quello che calcoli sopra lo calcoli anche sotto.',
    'qty.prop.table.hint.factor':
      '{dir, select, up {Da {x1} a {x2} è per {m}.} other {Da {x1} a {x2} è diviso {m}.}}',
    'qty.prop.table.hint.via': 'Passa per {g}: calcola prima {x1} : {a}.',
    'qty.prop.table.hint.decide': 'In ogni colonna dividi sotto per sopra.',
    'qty.prop.table.hint.quotient': 'Proporzionale significa: il doppio sopra dà il doppio sotto.',
    'qty.prop.table.feedback.additive':
      'Hai addizionato. In una tabella di proporzionalità moltiplichi o dividi sopra e sotto per lo stesso numero.',
    'qty.prop.table.feedback.operator-inverted':
      '{dir, select, up {Sopra il numero diventa più grande, quindi anche sotto.} other {Sopra il numero diventa più piccolo, quindi anche sotto.}} Hai invertito il calcolo.',
    'qty.prop.table.feedback.constant-difference':
      'Crescere in modo regolare non basta. Qui a x = 0 corrisponde y = {c}, non 0. Proporzionale significa: il doppio sopra dà il doppio sotto.',
    'qty.prop.rule3.amount.notebooks': '{n, plural, one {# quaderno} other {# quaderni}}',
    'qty.prop.rule3.amount.apples': '{n} kg di mele',
    'qty.prop.rule3.amount.cherries': '{n} kg di ciliegie',
    'qty.prop.rule3.amount.fabric': '{n} m di stoffa',
    'qty.prop.rule3.amount.people': '{n, plural, one {# persona} other {# persone}}',
    'qty.prop.rule3.qty.g': '{v} g',
    'qty.prop.rule3.qty.ml': '{v} ml',
    'qty.prop.rule3.unit.notebooks': 'pezzi',
    'qty.prop.rule3.unit.apples': 'kg',
    'qty.prop.rule3.unit.cherries': 'kg',
    'qty.prop.rule3.unit.fabric': 'm',
    'qty.prop.rule3.unit.people': 'persone',
    'qty.prop.rule3.what.flour': 'farina',
    'qty.prop.rule3.what.pasta': 'pasta',
    'qty.prop.rule3.what.milk': 'latte',
    'qty.prop.rule3.prompt.money': '{a} costano {p}. Quanto costano {b}?',
    'qty.prop.rule3.prompt.recipe':
      'Per {a} servono {y} di {what}. Che quantità di {what} serve per {b}?',
    'qty.prop.rule3.prompt.asked-first':
      'Cucini per {b}. Nella ricetta c’è scritto: {y} di {what} per {a}. Che quantità di {what} ti serve?',
    'qty.prop.rule3.step.given.money': '{a} costano {p}.',
    'qty.prop.rule3.step.given.recipe': 'Per {a} servono {p}.',
    'qty.prop.rule3.step.one.money': '{one} costa {p} : {x1} = {k}.',
    'qty.prop.rule3.step.one.recipe': 'Per {one} servono {p} : {x1} = {k}.',
    'qty.prop.rule3.step.result.money': '{b} costano {x2} · {k} = {p}.',
    'qty.prop.rule3.step.result.recipe': 'Per {b} servono {x2} · {k} = {p}.',
    'qty.prop.rule3.hint.one.money': 'Calcola prima: quanto costa {one}?',
    'qty.prop.rule3.hint.one.recipe': 'Calcola prima: quanto serve per {one}?',
    'qty.prop.rule3.hint.k.money': '{one} costa {k}. Ora moltiplica per {x2}.',
    'qty.prop.rule3.hint.k.recipe': 'Per {one} servono {k}. Ora moltiplica per {x2}.',
    'qty.prop.rule3.feedback.unit-only':
      'Questo è il valore per 1. Hai quasi finito: moltiplica ancora per {x2}.',
    'qty.prop.rule3.feedback.inverted':
      'Stima prima: {b} {dir, select, more {sono più di {a}, quindi il risultato deve essere più grande.} other {sono meno di {a}, quindi il risultato deve essere più piccolo.}} Passa per 1: prima dividi per {x1}, poi moltiplica per {x2}.',
    'qty.prop.rule3.feedback.additive':
      'Nella regola del tre non si addiziona. Passa per il valore per 1: prima dividi per {x1}, poi moltiplica per {x2}.',
    'qty.scale.ratio': '1 : {n}',
    'qty.scale.ratio.spoken': '1 a {n}',
    'qty.scale.ratio.enlarge': '{n} : 1',
    'qty.scale.ratio.enlarge.spoken': '{n} a 1',
    'qty.scale.len.m': '{v} m',
    'qty.scale.len.m.spoken': '{v, plural, one {# metro} other {# metri}}',
    'qty.scale.len.km': '{v} km',
    'qty.scale.len.km.spoken': '{v, plural, one {# chilometro} other {# chilometri}}',
    'qty.scale.len.cm': '{v} cm',
    'qty.scale.len.cm.spoken': '{v, plural, one {# centimetro} other {# centimetri}}',
    'qty.scale.len.mm': '{v} mm',
    'qty.scale.len.mm.spoken': '{v, plural, one {# millimetro} other {# millimetri}}',
    'qty.scale.prompt.to-real.map':
      'Sulla carta nazionale {s} un sentiero è lungo {a}. Quanto è lungo in realtà? Rispondi in {unit, select, m {metri} other {chilometri}}.',
    'qty.scale.prompt.to-real.plan':
      'Su una pianta in scala {s} una parete è lunga {a}. Quanto è lunga in realtà? Rispondi in metri.',
    'qty.scale.prompt.to-map.map':
      'Un sentiero in realtà è lungo {r}. Quanto è lungo su una carta in scala {s}?',
    'qty.scale.prompt.to-map.plan':
      'Una camera è lunga {r}. Quanto la disegni lunga su una pianta in scala {s}?',
    'qty.scale.prompt.find-n':
      'Su una carta {a} corrispondono a {r} in realtà. Qual è la scala della carta?',
    'qty.scale.prompt.enlarge':
      'Un coleottero è disegnato in scala {s}. Sul disegno è lungo {a}. Quanto è lungo in realtà?',
    'qty.scale.step.means.map':
      'Scala {s} significa: 1 cm sulla carta corrisponde a {n} cm in realtà.',
    'qty.scale.step.means.plan':
      'Scala {s} significa: 1 cm sulla pianta corrisponde a {n} cm in realtà.',
    'qty.scale.step.times': '{a} cm · {n} = {cm}.',
    'qty.scale.step.to-m': '{cm} = {m}, perché 1 m = 100 cm.',
    'qty.scale.step.to-km': '{m} = {km}, perché 1 km = 1000 m.',
    'qty.scale.step.to-cm.m': 'Converti in cm: {r} = {cm}.',
    'qty.scale.step.to-cm.km': 'Converti in cm: {r} = {m} = {cm}.',
    'qty.scale.step.divide.map': 'Sulla carta tutto è {n} volte più piccolo: {cm} cm : {n} = {a}.',
    'qty.scale.step.divide.plan':
      'Sulla pianta tutto è {n} volte più piccolo: {cm} cm : {n} = {a}.',
    'qty.scale.step.ratio':
      'Quante volte sta la lunghezza sulla carta nella lunghezza reale? {cm} : {a} = {n}.',
    'qty.scale.step.scale': 'La scala è {s}.',
    'qty.scale.step.enlarge':
      'Scala {s} significa: il disegno è {n} volte più grande della realtà.',
    'qty.scale.step.mm': 'Converti in mm: {a} = {mm}.',
    'qty.scale.step.shrink': 'In realtà il coleottero è {n} volte più piccolo: {mm} : {n} = {r}.',
    'qty.scale.hint.times.map': 'In realtà tutto è {n} volte più lungo che sulla carta.',
    'qty.scale.hint.times.plan': 'In realtà tutto è {n} volte più lungo che sulla pianta.',
    'qty.scale.hint.unit':
      'Calcola prima in cm. Poi converti in {unit, select, m {m: 1 m = 100 cm.} other {km: 1 m = 100 cm e 1 km = 1000 m.}}',
    'qty.scale.hint.divide.map': 'Sulla carta tutto è {n} volte più piccolo che in realtà.',
    'qty.scale.hint.divide.plan': 'Sulla pianta tutto è {n} volte più piccolo che in realtà.',
    'qty.scale.hint.cm': 'Converti prima la lunghezza reale in cm.',
    'qty.scale.hint.same-unit': 'Converti le due lunghezze nella stessa unità, meglio in cm.',
    'qty.scale.hint.ratio': 'Quante volte stanno {a} cm in {cm} cm?',
    'qty.scale.hint.bigger': 'Il disegno è {n} volte più grande del coleottero.',
    'qty.scale.hint.mm': 'Calcola prima in mm: {a} cm = {mm} mm.',
    'qty.scale.feedback.unit-not-converted':
      'Ben calcolato, ma il tuo numero è ancora nell’unità sbagliata. Sono richiesti i {unit, select, m {metri: 1 m = 100 cm.} other {chilometri: 1 m = 100 cm e 1 km = 1000 m.}}',
    'qty.scale.feedback.unit-step-wrong': 'Controlla la conversione: 1 m = 100 cm e 1 km = 1000 m.',
    'qty.scale.feedback.direction-swapped.to-real':
      '{where, select, map {In realtà il sentiero è più lungo che sulla carta.} other {In realtà la parete è più lunga che sulla pianta.}} Quindi moltiplichi per {n}.',
    'qty.scale.feedback.direction-swapped.to-map':
      '{where, select, map {La carta} other {La pianta}} è più piccola della realtà. Quindi dividi per {n}.',
    'qty.scale.feedback.direction-swapped.enlarge':
      'Il disegno è più grande del coleottero. In realtà quindi è più piccolo: dividi per {n}.',
    'qty.scale.feedback.units-mixed':
      'Converti prima le due lunghezze nella stessa unità, meglio in cm. Poi dividi.',
    'qty.prop.inverse.option.direct': 'direttamente proporzionale',
    'qty.prop.inverse.option.inverse': 'inversamente proporzionale',
    'qty.prop.inverse.option.neither': 'nessuna delle due',
    'qty.prop.inverse.prompt.situation': '{sit} Come sono legate le due grandezze?',
    'qty.prop.inverse.prompt.table': 'Come sono legati x e y in questa tabella?',
    'qty.prop.inverse.sit.apples': 'La quantità di mele e il loro prezzo.',
    'qty.prop.inverse.sit.tap':
      'Un rubinetto scorre in modo regolare: il tempo e la quantità d’acqua.',
    'qty.prop.inverse.sit.walk': 'Cammini sempre alla stessa velocità: il tempo e il percorso.',
    'qty.prop.inverse.sit.fence':
      'Si dipinge uno steccato: il numero di aiutanti e il tempo fino alla fine del lavoro.',
    'qty.prop.inverse.sit.bus':
      'Un torpedone costa lo stesso per tutto il viaggio: il numero di bambini e l’importo per bambino.',
    'qty.prop.inverse.sit.speed':
      'Un viaggio da Berna a Zurigo: la velocità e il tempo di viaggio.',
    'qty.prop.inverse.sit.hay':
      'Una scorta di fieno: il numero di mucche e il numero di giorni per cui basta.',
    'qty.prop.inverse.sit.age': 'Un bambino cresce: la sua età e la sua statura.',
    'qty.prop.inverse.sit.taxi':
      'Un taxi costa una tariffa base e poi lo stesso per ogni chilometro: il percorso e il prezzo.',
    'qty.prop.inverse.why.apples': 'Il doppio delle mele costa il doppio.',
    'qty.prop.inverse.why.tap': 'In un tempo doppio scorre il doppio dell’acqua.',
    'qty.prop.inverse.why.walk': 'In un tempo doppio vai lontano il doppio.',
    'qty.prop.inverse.why.fence':
      'Il doppio degli aiutanti ha bisogno solo di metà tempo. Il lavoro totale resta uguale.',
    'qty.prop.inverse.why.bus':
      'Con il doppio dei bambini ognuno paga solo la metà. Il torpedone costa lo stesso.',
    'qty.prop.inverse.why.speed':
      'Il doppio più veloce richiede solo metà tempo. Il percorso resta uguale.',
    'qty.prop.inverse.why.hay': 'Per il doppio delle mucche il fieno basta solo per metà tempo.',
    'qty.prop.inverse.why.age':
      'Un bambino di 10 anni non è alto il doppio di quando aveva 5 anni, e prima o poi smette di crescere.',
    'qty.prop.inverse.why.taxi':
      'Per via della tariffa base il percorso doppio non costa il doppio, e per 0 km paghi già qualcosa.',
    'qty.prop.inverse.step.kind':
      'Quindi: {kind, select, direct {direttamente proporzionale} inverse {inversamente proporzionale} other {nessuna delle due}}.',
    'qty.prop.inverse.step.table-product': 'Sopra per sotto dà {p} in ogni colonna.',
    'qty.prop.inverse.step.table-quotient': 'Sotto diviso sopra dà {k} in ogni colonna.',
    'qty.prop.inverse.step.table-neither':
      'Sotto diviso sopra dà {q1} e {q2}, sopra per sotto dà {p1} e {p2}. Né l’uno né l’altro resta uguale.',
    'qty.prop.inverse.x.fence': '{n, plural, one {# amico} other {# amici}}',
    'qty.prop.inverse.x.bus': '{n, plural, one {# bambino} other {# bambini}}',
    'qty.prop.inverse.x.hay': '{n, plural, one {# mucca} other {# mucche}}',
    'qty.prop.inverse.x.hike': '{n, plural, one {# ora} other {# ore}}',
    'qty.prop.inverse.x.printer': '{n, plural, one {# minuto} other {# minuti}}',
    'qty.prop.inverse.y.fence': '{n, plural, one {# ora} other {# ore}}',
    'qty.prop.inverse.y.hay': '{n, plural, one {# giorno} other {# giorni}}',
    'qty.prop.inverse.y.hike': '{n} km',
    'qty.prop.inverse.y.printer': '{n, plural, one {# pagina} other {# pagine}}',
    'qty.prop.inverse.unit.x.fence': 'amici',
    'qty.prop.inverse.unit.x.bus': 'bambini',
    'qty.prop.inverse.unit.x.hay': 'mucche',
    'qty.prop.inverse.unit.y.fence': 'h',
    'qty.prop.inverse.unit.y.hay': 'giorni',
    'qty.prop.inverse.unit.y.hike': 'km',
    'qty.prop.inverse.unit.y.printer': 'pagine',
    'qty.prop.inverse.prompt.find-y.fence':
      '{x1} dipingono uno steccato in {y1}. Quanto tempo impiegano {x2}, se tutti lavorano alla stessa velocità?',
    'qty.prop.inverse.prompt.find-y.bus':
      'La classe noleggia un torpedone per la gita scolastica. Se partecipano {x1}, ogni bambino paga {y1}. Quanto paga ogni bambino se partecipano {x2}?',
    'qty.prop.inverse.prompt.find-y.hay':
      'Il fieno basta per {x1} per {y1}. Per quanto tempo basta per {x2}?',
    'qty.prop.inverse.prompt.find-y.hike':
      'Un gruppo cammina sempre alla stessa velocità. In {x1} percorre {y1}. Quanta strada fa in {x2}?',
    'qty.prop.inverse.prompt.find-y.printer':
      'Una stampante stampa {y1} in {x1}. Quante pagine stampa in {x2}?',
    'qty.prop.inverse.prompt.find-x.fence':
      '{x1} dipingono uno steccato in {y1}. Quanti amici servono perché sia finito in {y2}?',
    'qty.prop.inverse.prompt.find-x.bus':
      'La classe noleggia un torpedone per la gita scolastica. Se partecipano {x1}, ogni bambino paga {y1}. Quanti bambini devono partecipare perché ognuno paghi {y2}?',
    'qty.prop.inverse.prompt.find-x.hay':
      'Il fieno basta per {x1} per {y1}. Per quante mucche basta per {y2}?',
    'qty.prop.inverse.which.fence': 'Più amici impiegano meno tempo: inversamente proporzionale.',
    'qty.prop.inverse.which.bus': 'Più bambini pagano meno a testa: inversamente proporzionale.',
    'qty.prop.inverse.which.hay':
      'Per più mucche il fieno basta meno a lungo: inversamente proporzionale.',
    'qty.prop.inverse.which.hike':
      'In più tempo il gruppo va più lontano: direttamente proporzionale.',
    'qty.prop.inverse.which.printer':
      'In più tempo la stampante stampa più pagine: direttamente proporzionale.',
    'qty.prop.inverse.step.unit': 'Per {one}: {y1} : {x1} = {k}.',
    'qty.prop.inverse.step.times': '{x2} · {k} = {y2}.',
    'qty.prop.inverse.step.product': 'Il prodotto resta uguale: {x1} · {y1} = {p}.',
    'qty.prop.inverse.step.divide': '{p} : {by} = {v}.',
    'qty.prop.inverse.result.fence': '{x} impiegano {y}.',
    'qty.prop.inverse.result.bus': 'Se partecipano {x}, ogni bambino paga {y}.',
    'qty.prop.inverse.result.hay': 'Per {x} il fieno basta {y}.',
    'qty.prop.inverse.result.hike': 'In {x} il gruppo percorre {y}.',
    'qty.prop.inverse.result.printer': 'In {x} stampa {y}.',
    'qty.prop.inverse.hint.decide':
      'Chiediti: se una grandezza raddoppia, che cosa succede all’altra?',
    'qty.prop.inverse.hint.double':
      'Doppio e doppio: direttamente proporzionale. Doppio e metà: inversamente proporzionale.',
    'qty.prop.inverse.hint.table': 'In ogni colonna calcola sopra per sotto e sotto diviso sopra.',
    'qty.prop.inverse.hint.more-or-less':
      'Chiediti prima: più di una grandezza dà più o meno dell’altra?',
    'qty.prop.inverse.hint.unit': 'Calcola prima il valore per 1: {y1} : {x1} = {k}.',
    'qty.prop.inverse.hint.product': 'Il prodotto resta uguale: {x1} · {y1} = {p}.',
    'qty.prop.inverse.feedback.decide-direct':
      'Qui più di una grandezza dà meno dell’altra. Questo è inversamente proporzionale.',
    'qty.prop.inverse.feedback.even':
      'Crescere in modo regolare non basta. Direttamente proporzionale significa: il doppio dà il doppio, e a 0 corrisponde 0.',
    'qty.prop.inverse.feedback.treated-direct':
      '{which} Calcola con il prodotto, che resta uguale: {x1} · {y1} = {p}.',
    'qty.prop.inverse.feedback.additive':
      'Uno in più non significa uno in meno. Il prodotto deve restare uguale: {x1} · {y1} = {p}.',
    'qty.prop.inverse.feedback.direct-inverted':
      '{which} Passa per il valore per 1: prima dividere, poi moltiplicare.',
    'qty.prop.table.lesson.explain':
      'In una tabella di proporzionalità fai lo stesso calcolo sopra e sotto. 2 kg di mele costano {p1}. 6 kg sono il triplo, quindi costano anche il triplo: {p2}.',
    'qty.prop.table.lesson.check':
      'Per sapere se una tabella è proporzionale: in ogni colonna dividi sotto per sopra. Se ottieni sempre lo stesso numero, è proporzionale. Crescere in modo regolare non basta.',
    'qty.prop.rule3.lesson.line':
      'Sopra ci sono i chilogrammi, sotto i franchi. Le due rette partono da 0. Ogni salto sopra è anche un salto sotto: il triplo dei chilogrammi, il triplo dei franchi.',
    'qty.prop.rule3.lesson.unit':
      'Scopri prima quanto costa 1 kg. 3 kg costano {p3}, quindi 1 kg costa un terzo: {p1}. 5 kg costano cinque volte tanto: {p5}.',
    'qty.prop.rule3.lesson.estimate':
      'Alla fine stima: più chilogrammi devono costare di più. Così ti accorgi se hai calcolato al contrario.',
    'qty.scale.lesson.explain':
      'Con 1 : {n} tutto è {n} volte più piccolo che in realtà. 1 cm sulla carta sono {n} cm sul terreno, cioè {m} m.',
    'qty.scale.lesson.km':
      'Su questa carta escursionistica 4 cm sono esattamente 1 km. Lo percorri a piedi in circa un quarto d’ora.',
    'qty.prop.inverse.lesson.hours': 'Ore',
    'qty.prop.inverse.lesson.explain':
      'Uno steccato richiede 24 ore di lavoro. Un amico da solo impiega 24 ore. Quattro amici si dividono il lavoro: 6 ore ciascuno. Tre amici: 8 ore ciascuno. Il prodotto resta sempre 24.',
    'qty.prop.inverse.lesson.ask':
      'Chiediti prima: più aiutanti, più o meno tempo? Meno tempo significa: inversamente proporzionale. Poi calcoli con il prodotto.',
    'qty.proportion.summary.h-table': 'Tabelle di proporzionalità',
    'qty.proportion.summary.table-rule':
      'Due grandezze sono proporzionali se il doppio dell’una dà il doppio dell’altra. Nella tabella calcoli sopra e sotto con lo stesso numero. A 0 corrisponde sempre 0.',
    'qty.proportion.summary.table-picture': '2 kg costano {p1}, 6 kg costano il triplo: {p2}.',
    'qty.proportion.summary.not-proportional':
      'Crescere in modo regolare non basta: con 1 → 4, 2 → 5, 3 → 6 a 0 corrisponde il valore 3. Questa tabella non è proporzionale.',
    'qty.proportion.summary.h-rule3': 'Regola del tre',
    'qty.proportion.summary.rule3-rule':
      'Passa prima a 1, poi alla quantità cercata. Ogni passo calcola le due grandezze con lo stesso numero.',
    'qty.proportion.summary.h-scale': 'Scala',
    'qty.proportion.summary.scale-rule':
      '1 : n significa: la realtà è n volte più grande. Realtà = carta · n e carta = realtà : n, le due lunghezze nella stessa unità. Con 1 : {n}, 1 cm sulla carta sono {m} m.',
    'qty.proportion.summary.h-inverse': 'Proporzionalità inversa',
    'qty.proportion.summary.inverse-rule':
      'Il doppio di una grandezza dà la metà dell’altra. Allora il prodotto resta uguale: 4 · 6 = 3 · 8 = 24. Chiediti sempre prima: di più o di meno?',
    'qty.proportion.word.proportional': 'proporzionale',
    'qty.proportion.word.proportional.meaning': 'Il doppio dà il doppio, la metà dà la metà.',
    'qty.proportion.word.inverse': 'inversamente proporzionale',
    'qty.proportion.word.inverse.meaning': 'Il doppio dà la metà. Il prodotto resta uguale.',
    'qty.proportion.word.table': 'tabella di proporzionalità',
    'qty.proportion.word.table.meaning': 'Una tabella con due grandezze proporzionali.',
    'qty.proportion.word.rule3': 'regola del tre',
    'qty.proportion.word.rule3.meaning':
      'Calcolare in tre passi: ciò che è dato, il valore per 1, ciò che si cerca.',
    'qty.proportion.word.unit-value': 'valore per 1',
    'qty.proportion.word.unit-value.meaning':
      'Quanto costa o quanto serve per 1 pezzo, 1 kg o 1 persona, per esempio il prezzo al chilo.',
    'qty.proportion.word.scale': 'scala',
    'qty.proportion.word.scale.meaning':
      'Quanto è rimpicciolita una carta o una pianta, per esempio la carta nazionale.',
    'qty.proportion.use.everyday': 'Nella vita di tutti i giorni',
    'qty.proportion.use.market':
      'Al mercato 1 kg di mele costa {k}. Per un chilogrammo e mezzo paghi una volta e mezza tanto: {p}.',
    'qty.proportion.use.market.slider': 'Quantità (kg)',
    'qty.proportion.use.market.price': 'Prezzo',
    'qty.proportion.use.hike':
      'Per la gita scolastica la classe misura il percorso sulla carta nazionale {s}: {a} cm. In realtà sono {km} km, perché 4 cm sono 1 km.',
    'qty.proportion.use.hike.slider': 'Lunghezza sulla carta (cm)',
    'qty.proportion.use.hike.km': 'In realtà',
    'qty.proportion.use.kitchen.who': 'Cuoca AFC',
    'qty.proportion.use.kitchen':
      'La ricetta per 4 porzioni indica {a} g di farina. Per un campo con 50 porzioni passa per una porzione: 75 g per 50 dà {b} g.',
    'qty.proportion.use.kitchen.slider': 'Porzioni',
    'qty.proportion.use.kitchen.flour': 'Farina',
    'qty.proportion.use.plan.who': 'Disegnatrice AFC, indirizzo architettura',
    'qty.proportion.use.plan':
      'Disegna una pianta in scala {s}. Una parete sulla pianta è lunga {a} cm, in realtà {m} m.',
    'qty.proportion.use.plan.slider': 'Lunghezza sulla pianta (cm)',
    'qty.proportion.use.plan.real': 'In realtà',
    'qty.proportion.use.hay.who': 'Agricoltore AFC',
    'qty.proportion.use.hay':
      'Il suo fieno basta per 12 mucche per 30 giorni. Se si aggiungono 3 mucche, basta meno a lungo: 12 · 30 = 360 giorni-mucca, e 360 : 15 = 24 giorni.',
    'qty.proportion.use.hay.slider': 'Numero di mucche',
    'qty.proportion.use.hay.days': 'Giorni',
  },
  en: {
    'qty.prop.money': 'CHF {x}',
    'qty.prop.money.spoken':
      '{cents, select, none {{fr, plural, one {# franc} other {# francs}}} only {{rp} centimes} other {{fr, plural, one {# franc} other {# francs}} {rp}}}',
    'qty.prop.unit.fr': 'CHF',
    'qty.prop.unit.l': 'l',
    'qty.prop.unit.pages': 'pages',
    'qty.prop.unit.g': 'g',
    'qty.prop.unit.ml': 'ml',
    'qty.prop.unit.m': 'm',
    'qty.prop.unit.km': 'km',
    'qty.prop.unit.cm': 'cm',
    'qty.prop.unit.mm': 'mm',

    'qty.prop.table.prompt.tickets':
      'Every ticket for the indoor pool costs the same. Complete the table.',
    'qty.prop.table.prompt.tap':
      'A tap fills a tub with the same amount of water every minute. Complete the table.',
    'qty.prop.table.prompt.printer':
      'A printer prints the same number of pages every minute. Complete the table.',
    'qty.prop.table.prompt.apples':
      'At the market every kilogram of apples costs the same. Complete the table.',
    'qty.prop.table.prompt.decide': 'Is this table proportional?',
    'qty.prop.table.head.tickets': 'Tickets',
    'qty.prop.table.head.price': 'Price (CHF)',
    'qty.prop.table.head.min': 'Minutes',
    'qty.prop.table.head.litres': 'Litres',
    'qty.prop.table.head.pages': 'Pages',
    'qty.prop.table.head.kg': 'kg',
    'qty.prop.table.option.yes': 'Yes, it is proportional.',
    'qty.prop.table.option.no': 'No, it is not proportional.',
    'qty.prop.table.step.quotient':
      'In every column, divide the bottom number by the top number. You always get {k}.',
    'qty.prop.table.step.yes': 'So the table is proportional: y is always {k} times x.',
    'qty.prop.table.step.quotients':
      'Divide bottom by top: {y1} ÷ {x1} = {q1}, but {y2} ÷ {x2} = {q2}. They are not equal.',
    'qty.prop.table.step.zero':
      'The values do grow evenly. But here x = 0 goes with y = {c}, not with 0.',
    'qty.prop.table.step.no': 'So the table is not proportional.',
    'qty.prop.table.step.top':
      '{dir, select, up {Top row: {x1} × {m} = {x2}. You multiply by {m}.} other {Top row: {x1} ÷ {m} = {x2}. You divide by {m}.}}',
    'qty.prop.table.step.bottom':
      '{dir, select, up {Bottom row, also times {m}: {y1} × {m} = {y2}.} other {Bottom row, also divided by {m}: {y1} ÷ {m} = {y2}.}}',
    'qty.prop.table.step.via':
      'You cannot get from {x1} to {x2} with a whole number. Go through {g}: {x1} ÷ {a} = {g}.',
    'qty.prop.table.step.down': 'Bottom row, also divided by {a}: {y1} ÷ {a} = {yg}.',
    'qty.prop.table.step.up': 'Then times {b}: {g} × {b} = {x2} and {yg} × {b} = {y2}.',
    'qty.prop.table.hint.same': 'Whatever you do to the top row, do to the bottom row too.',
    'qty.prop.table.hint.factor':
      '{dir, select, up {From {x1} to {x2} is times {m}.} other {From {x1} to {x2} is divided by {m}.}}',
    'qty.prop.table.hint.via': 'Go through {g}: first work out {x1} ÷ {a}.',
    'qty.prop.table.hint.decide': 'In every column, divide the bottom number by the top number.',
    'qty.prop.table.hint.quotient':
      'Proportional means: twice as much on top gives twice as much below.',
    'qty.prop.table.feedback.additive':
      'You added. In a proportional table you multiply or divide the top and the bottom by the same number.',
    'qty.prop.table.feedback.operator-inverted':
      '{dir, select, up {The top number gets bigger, so the bottom one does too.} other {The top number gets smaller, so the bottom one does too.}} You turned the calculation round.',
    'qty.prop.table.feedback.constant-difference':
      'Growing evenly is not enough. Here x = 0 goes with y = {c}, not with 0. Proportional means: twice as much on top gives twice as much below.',

    'qty.prop.rule3.amount.notebooks':
      '{n, plural, one {# exercise book} other {# exercise books}}',
    'qty.prop.rule3.amount.apples': '{n} kg of apples',
    'qty.prop.rule3.amount.cherries': '{n} kg of cherries',
    'qty.prop.rule3.amount.fabric': '{n} m of fabric',
    'qty.prop.rule3.amount.people': '{n, plural, one {# person} other {# people}}',
    'qty.prop.rule3.qty.g': '{v} g',
    'qty.prop.rule3.qty.ml': '{v} ml',
    'qty.prop.rule3.unit.notebooks': 'pieces',
    'qty.prop.rule3.unit.apples': 'kg',
    'qty.prop.rule3.unit.cherries': 'kg',
    'qty.prop.rule3.unit.fabric': 'm',
    'qty.prop.rule3.unit.people': 'people',
    'qty.prop.rule3.what.flour': 'flour',
    'qty.prop.rule3.what.pasta': 'pasta',
    'qty.prop.rule3.what.milk': 'milk',
    'qty.prop.rule3.prompt.money': '{a} cost {p}. How much do {b} cost?',
    'qty.prop.rule3.prompt.recipe':
      'For {a} you need {y} of {what}. How much {what} do you need for {b}?',
    'qty.prop.rule3.prompt.asked-first':
      'You are cooking for {b}. The recipe says: {y} of {what} for {a}. How much {what} do you need?',
    'qty.prop.rule3.step.given.money': '{a} cost {p}.',
    'qty.prop.rule3.step.given.recipe': 'For {a} you need {p}.',
    'qty.prop.rule3.step.one.money': '{one} costs {p} ÷ {x1} = {k}.',
    'qty.prop.rule3.step.one.recipe': 'For {one} you need {p} ÷ {x1} = {k}.',
    'qty.prop.rule3.step.result.money': '{b} cost {x2} × {k} = {p}.',
    'qty.prop.rule3.step.result.recipe': 'For {b} you need {x2} × {k} = {p}.',
    'qty.prop.rule3.hint.one.money': 'First work out: how much does {one} cost?',
    'qty.prop.rule3.hint.one.recipe': 'First work out: how much do you need for {one}?',
    'qty.prop.rule3.hint.k.money': '{one} costs {k}. Now multiply by {x2}.',
    'qty.prop.rule3.hint.k.recipe': 'For {one} you need {k}. Now multiply by {x2}.',
    'qty.prop.rule3.feedback.unit-only':
      'That is the value of one. You are nearly done: multiply by {x2}.',
    'qty.prop.rule3.feedback.inverted':
      'Estimate first: {b} {dir, select, more {are more than {a}, so the answer must be more.} other {are less than {a}, so the answer must be less.}} Go through one: first divide by {x1}, then multiply by {x2}.',
    'qty.prop.rule3.feedback.additive':
      'With unit rates you do not add. Go through the value of one: first divide by {x1}, then multiply by {x2}.',

    'qty.scale.ratio': '1 : {n}',
    'qty.scale.ratio.spoken': '1 to {n}',
    'qty.scale.ratio.enlarge': '{n} : 1',
    'qty.scale.ratio.enlarge.spoken': '{n} to 1',
    'qty.scale.len.m': '{v} m',
    'qty.scale.len.m.spoken': '{v} metres',
    'qty.scale.len.km': '{v} km',
    'qty.scale.len.km.spoken': '{v} kilometres',
    'qty.scale.len.cm': '{v} cm',
    'qty.scale.len.cm.spoken': '{v} centimetres',
    'qty.scale.len.mm': '{v} mm',
    'qty.scale.len.mm.spoken': '{v} millimetres',
    'qty.scale.prompt.to-real.map':
      'On the national map {s} a hiking trail is {a} long. How long is it in reality? Answer in {unit, select, m {metres} other {kilometres}}.',
    'qty.scale.prompt.to-real.plan':
      'On a plan at scale {s} a wall is {a} long. How long is it in reality? Answer in metres.',
    'qty.scale.prompt.to-map.map':
      'A path is {r} long in reality. How long is it on a map at scale {s}?',
    'qty.scale.prompt.to-map.plan':
      'A room is {r} long. How long do you draw it on a plan at scale {s}?',
    'qty.scale.prompt.find-n':
      'On a map, {a} stand for {r} in reality. What is the scale of the map?',
    'qty.scale.prompt.enlarge':
      'A beetle is drawn at scale {s}. In the drawing it is {a} long. How long is it in reality?',
    'qty.scale.step.means.map': 'Scale {s} means: 1 cm on the map is {n} cm in reality.',
    'qty.scale.step.means.plan': 'Scale {s} means: 1 cm on the plan is {n} cm in reality.',
    'qty.scale.step.times': '{a} cm × {n} = {cm}.',
    'qty.scale.step.to-m': '{cm} = {m}, because 1 m = 100 cm.',
    'qty.scale.step.to-km': '{m} = {km}, because 1 km = 1000 m.',
    'qty.scale.step.to-cm.m': 'Change to cm: {r} = {cm}.',
    'qty.scale.step.to-cm.km': 'Change to cm: {r} = {m} = {cm}.',
    'qty.scale.step.divide.map': 'On the map everything is {n} times smaller: {cm} cm ÷ {n} = {a}.',
    'qty.scale.step.divide.plan':
      'On the plan everything is {n} times smaller: {cm} cm ÷ {n} = {a}.',
    'qty.scale.step.ratio':
      'How many times does the map length fit into the real length? {cm} ÷ {a} = {n}.',
    'qty.scale.step.scale': 'The scale is {s}.',
    'qty.scale.step.enlarge': 'Scale {s} means: the drawing is {n} times larger than in reality.',
    'qty.scale.step.mm': 'Change to mm: {a} = {mm}.',
    'qty.scale.step.shrink': 'In reality the beetle is {n} times smaller: {mm} ÷ {n} = {r}.',
    'qty.scale.hint.times.map': 'In reality everything is {n} times as long as on the map.',
    'qty.scale.hint.times.plan': 'In reality everything is {n} times as long as on the plan.',
    'qty.scale.hint.unit':
      'Work in cm first. Then change to {unit, select, m {m: 1 m = 100 cm.} other {km: 1 m = 100 cm and 1 km = 1000 m.}}',
    'qty.scale.hint.divide.map': 'On the map everything is {n} times smaller than in reality.',
    'qty.scale.hint.divide.plan': 'On the plan everything is {n} times smaller than in reality.',
    'qty.scale.hint.cm': 'First change the real length to cm.',
    'qty.scale.hint.same-unit': 'Change both lengths to the same unit, best to cm.',
    'qty.scale.hint.ratio': 'How many times does {a} cm fit into {cm} cm?',
    'qty.scale.hint.bigger': 'The drawing is {n} times larger than the beetle.',
    'qty.scale.hint.mm': 'Work in mm first: {a} cm = {mm} mm.',
    'qty.scale.feedback.unit-not-converted':
      'Well calculated, but your number is still in the wrong unit. The question asks for {unit, select, m {metres: 1 m = 100 cm.} other {kilometres: 1 m = 100 cm and 1 km = 1000 m.}}',
    'qty.scale.feedback.unit-step-wrong': 'Check the conversion: 1 m = 100 cm and 1 km = 1000 m.',
    'qty.scale.feedback.direction-swapped.to-real':
      '{where, select, map {In reality the path is longer than on the map.} other {In reality the wall is longer than on the plan.}} So you multiply by {n}.',
    'qty.scale.feedback.direction-swapped.to-map':
      'The {where, select, map {map} other {plan}} is smaller than reality. So you divide by {n}.',
    'qty.scale.feedback.direction-swapped.enlarge':
      'The drawing is larger than the beetle. So in reality it is smaller: divide by {n}.',
    'qty.scale.feedback.units-mixed':
      'First change both lengths to the same unit, best to cm. Then divide.',

    'qty.prop.inverse.option.direct': 'directly proportional',
    'qty.prop.inverse.option.inverse': 'inversely proportional',
    'qty.prop.inverse.option.neither': 'neither',
    'qty.prop.inverse.prompt.situation': '{sit} How are the two quantities related?',
    'qty.prop.inverse.prompt.table': 'How are x and y related in this table?',
    'qty.prop.inverse.sit.apples': 'The amount of apples and their price.',
    'qty.prop.inverse.sit.tap': 'A tap runs evenly: the time and the amount of water.',
    'qty.prop.inverse.sit.walk': 'You always walk at the same speed: the time and the distance.',
    'qty.prop.inverse.sit.fence':
      'A fence is being painted: the number of helpers and the time until it is done.',
    'qty.prop.inverse.sit.bus':
      'A coach costs the same for the whole trip: the number of children and the amount per child.',
    'qty.prop.inverse.sit.speed': 'A trip from Bern to Zurich: the speed and the travel time.',
    'qty.prop.inverse.sit.hay':
      'A store of hay: the number of cows and the number of days it lasts.',
    'qty.prop.inverse.sit.age': 'A child grows: their age and their height.',
    'qty.prop.inverse.sit.taxi':
      'A taxi costs a basic fee and then the same for every kilometre: the distance and the price.',
    'qty.prop.inverse.why.apples': 'Twice as many apples cost twice as much.',
    'qty.prop.inverse.why.tap': 'In twice the time, twice as much water flows.',
    'qty.prop.inverse.why.walk': 'In twice the time you walk twice as far.',
    'qty.prop.inverse.why.fence':
      'Twice as many helpers need only half the time. The total work stays the same.',
    'qty.prop.inverse.why.bus':
      'Twice as many children pay only half as much each. The coach costs the same.',
    'qty.prop.inverse.why.speed':
      'Twice as fast takes only half the time. The distance stays the same.',
    'qty.prop.inverse.why.hay': 'For twice as many cows the hay lasts only half as long.',
    'qty.prop.inverse.why.age':
      'A child of 10 is not twice as tall as at 5, and growing stops at some point.',
    'qty.prop.inverse.why.taxi':
      'Because of the basic fee, twice the distance does not cost twice as much, and you already pay something for 0 km.',
    'qty.prop.inverse.step.kind':
      'So: {kind, select, direct {directly proportional} inverse {inversely proportional} other {neither}}.',
    'qty.prop.inverse.step.table-product': 'Top times bottom gives {p} in every column.',
    'qty.prop.inverse.step.table-quotient': 'Bottom divided by top gives {k} in every column.',
    'qty.prop.inverse.step.table-neither':
      'Bottom divided by top gives {q1} and {q2}; top times bottom gives {p1} and {p2}. Neither stays the same.',
    'qty.prop.inverse.x.fence': '{n, plural, one {# friend} other {# friends}}',
    'qty.prop.inverse.x.bus': '{n, plural, one {# child} other {# children}}',
    'qty.prop.inverse.x.hay': '{n, plural, one {# cow} other {# cows}}',
    'qty.prop.inverse.x.hike': '{n, plural, one {# hour} other {# hours}}',
    'qty.prop.inverse.x.printer': '{n, plural, one {# minute} other {# minutes}}',
    'qty.prop.inverse.y.fence': '{n, plural, one {# hour} other {# hours}}',
    'qty.prop.inverse.y.hay': '{n, plural, one {# day} other {# days}}',
    'qty.prop.inverse.y.hike': '{n} km',
    'qty.prop.inverse.y.printer': '{n, plural, one {# page} other {# pages}}',
    'qty.prop.inverse.unit.x.fence': 'friends',
    'qty.prop.inverse.unit.x.bus': 'children',
    'qty.prop.inverse.unit.x.hay': 'cows',
    'qty.prop.inverse.unit.y.fence': 'h',
    'qty.prop.inverse.unit.y.hay': 'days',
    'qty.prop.inverse.unit.y.hike': 'km',
    'qty.prop.inverse.unit.y.printer': 'pages',
    'qty.prop.inverse.prompt.find-y.fence':
      '{x1} paint a fence in {y1}. How long do {x2} need if everyone works equally fast?',
    'qty.prop.inverse.prompt.find-y.bus':
      'The class hires a coach for the school trip. If {x1} come along, each child pays {y1}. How much does each child pay if {x2} come along?',
    'qty.prop.inverse.prompt.find-y.hay':
      'The hay lasts {x1} for {y1}. How long does it last {x2}?',
    'qty.prop.inverse.prompt.find-y.hike':
      'A group always hikes at the same speed. In {x1} it covers {y1}. How far does it get in {x2}?',
    'qty.prop.inverse.prompt.find-y.printer':
      'A printer prints {y1} in {x1}. How many pages does it print in {x2}?',
    'qty.prop.inverse.prompt.find-x.fence':
      '{x1} paint a fence in {y1}. How many friends are needed to finish it in {y2}?',
    'qty.prop.inverse.prompt.find-x.bus':
      'The class hires a coach for the school trip. If {x1} come along, each child pays {y1}. How many children must come along so that each child pays {y2}?',
    'qty.prop.inverse.prompt.find-x.hay':
      'The hay lasts {x1} for {y1}. For how many cows does it last {y2}?',
    'qty.prop.inverse.which.fence': 'More friends need less time: inversely proportional.',
    'qty.prop.inverse.which.bus': 'More children pay less each: inversely proportional.',
    'qty.prop.inverse.which.hay': 'For more cows the hay lasts less long: inversely proportional.',
    'qty.prop.inverse.which.hike': 'In more time the group gets further: directly proportional.',
    'qty.prop.inverse.which.printer':
      'In more time the printer prints more pages: directly proportional.',
    'qty.prop.inverse.step.unit': 'For {one}: {y1} ÷ {x1} = {k}.',
    'qty.prop.inverse.step.times': '{x2} × {k} = {y2}.',
    'qty.prop.inverse.step.product': 'The product stays the same: {x1} × {y1} = {p}.',
    'qty.prop.inverse.step.divide': '{p} ÷ {by} = {v}.',
    'qty.prop.inverse.result.fence': '{x} need {y}.',
    'qty.prop.inverse.result.bus': 'If {x} come along, each child pays {y}.',
    'qty.prop.inverse.result.hay': 'The hay lasts {x} for {y}.',
    'qty.prop.inverse.result.hike': 'In {x} the group gets {y} far.',
    'qty.prop.inverse.result.printer': 'In {x} it prints {y}.',
    'qty.prop.inverse.hint.decide':
      'Ask yourself: if one quantity doubles, what happens to the other?',
    'qty.prop.inverse.hint.double':
      'Double and double: directly proportional. Double and half: inversely proportional.',
    'qty.prop.inverse.hint.table':
      'In every column, work out top times bottom and bottom divided by top.',
    'qty.prop.inverse.hint.more-or-less':
      'Ask yourself first: more of one quantity – does that give more or less of the other?',
    'qty.prop.inverse.hint.unit': 'First find the value of one: {y1} ÷ {x1} = {k}.',
    'qty.prop.inverse.hint.product': 'The product stays the same: {x1} × {y1} = {p}.',
    'qty.prop.inverse.feedback.decide-direct':
      'Here more of one quantity gives less of the other. That is inversely proportional.',
    'qty.prop.inverse.feedback.even':
      'Growing evenly is not enough. Directly proportional means: double gives double, and 0 goes with 0.',
    'qty.prop.inverse.feedback.treated-direct':
      '{which} Work with the product, which stays the same: {x1} × {y1} = {p}.',
    'qty.prop.inverse.feedback.additive':
      'One more does not mean one less. The product must stay the same: {x1} × {y1} = {p}.',
    'qty.prop.inverse.feedback.direct-inverted':
      '{which} Go through the value of one: divide first, then multiply.',

    'qty.prop.table.lesson.explain':
      'In a proportional table you do the same to the top and the bottom. 2 kg of apples cost {p1}. 6 kg is three times as much, so it also costs three times as much: {p2}.',
    'qty.prop.table.lesson.check':
      'To check whether a table is proportional, divide the bottom by the top in every column. If you always get the same number, it is proportional. Growing evenly alone is not enough.',
    'qty.prop.rule3.lesson.line':
      'Kilograms on top, francs below. Both lines start at 0. Every jump on top is the same jump below: three times as many kilograms, three times as many francs.',
    'qty.prop.rule3.lesson.unit':
      'First find what 1 kg costs. 3 kg cost {p3}, so 1 kg costs a third of that: {p1}. 5 kg cost five times as much: {p5}.',
    'qty.prop.rule3.lesson.estimate':
      'Estimate at the end: more kilograms must cost more. That way you notice if you calculated the wrong way round.',
    'qty.scale.lesson.explain':
      'At 1 : {n} everything is {n} times smaller than in reality. 1 cm on the map is {n} cm out there, which is {m} m.',
    'qty.scale.lesson.km':
      'On this hiking map 4 cm are exactly 1 km. That is about a quarter of an hour on foot.',
    'qty.prop.inverse.lesson.hours': 'Hours',
    'qty.prop.inverse.lesson.explain':
      'A fence takes 24 hours of work. One friend alone needs 24 hours. Four friends share the work: 6 hours each. Three friends: 8 hours each. The product is always 24.',
    'qty.prop.inverse.lesson.ask':
      'Ask yourself first: more helpers – more or less time? Less time means inversely proportional. Then work with the product.',

    'qty.proportion.summary.h-table': 'Proportional tables',
    'qty.proportion.summary.table-rule':
      'Two quantities are proportional if twice as much of one gives twice as much of the other. In the table you multiply or divide the top and the bottom by the same number. 0 always goes with 0.',
    'qty.proportion.summary.table-picture': '2 kg cost {p1}, 6 kg cost three times as much: {p2}.',
    'qty.proportion.summary.not-proportional':
      'Growing evenly is not enough: in 1 → 4, 2 → 5, 3 → 6 the value 3 goes with 0. This table is not proportional.',
    'qty.proportion.summary.h-rule3': 'Unit rates (rule of three)',
    'qty.proportion.summary.rule3-rule':
      'First go to one, then to the amount you want. Each step does the same to both quantities.',
    'qty.proportion.summary.h-scale': 'Scale',
    'qty.proportion.summary.scale-rule':
      '1 : n means: reality is n times as large. Reality = map × n and map = reality ÷ n, both lengths in the same unit. At 1 : {n}, 1 cm on the map is {m} m.',
    'qty.proportion.summary.h-inverse': 'Inverse proportion',
    'qty.proportion.summary.inverse-rule':
      'Twice as much of one quantity gives half as much of the other. Then the product stays the same: 4 × 6 = 3 × 8 = 24. Always ask first: more or less?',
    'qty.proportion.word.proportional': 'proportional',
    'qty.proportion.word.proportional.meaning':
      'Twice as much gives twice as much, half gives half.',
    'qty.proportion.word.inverse': 'inversely proportional',
    'qty.proportion.word.inverse.meaning':
      'Twice as much gives half as much. The product stays the same.',
    'qty.proportion.word.table': 'proportional table',
    'qty.proportion.word.table.meaning': 'A table of two proportional quantities.',
    'qty.proportion.word.rule3': 'rule of three',
    'qty.proportion.word.rule3.meaning':
      'Working in three steps: what is given, the value of one, what you want.',
    'qty.proportion.word.unit-value': 'value of one',
    'qty.proportion.word.unit-value.meaning':
      'What 1 piece, 1 kg or 1 person costs or needs, for example the price per kilogram.',
    'qty.proportion.word.scale': 'scale',
    'qty.proportion.word.scale.meaning':
      'How much a map or a plan is shrunk, for example on the Swiss national map.',

    'qty.proportion.use.everyday': 'In everyday life',
    'qty.proportion.use.market':
      'At the market 1 kg of apples costs {k}. For one and a half kilograms you pay one and a half times as much: {p}.',
    'qty.proportion.use.market.slider': 'Amount (kg)',
    'qty.proportion.use.market.price': 'Price',
    'qty.proportion.use.hike':
      'For the school trip the class measures the route on the national map {s}: {a} cm. In reality that is {km} km, because 4 cm are 1 km.',
    'qty.proportion.use.hike.slider': 'Length on the map (cm)',
    'qty.proportion.use.hike.km': 'In reality',
    'qty.proportion.use.kitchen.who': 'Cook (EFZ apprenticeship)',
    'qty.proportion.use.kitchen':
      'The recipe for 4 portions says {a} g of flour. For a camp with 50 portions she goes through one portion: 75 g times 50 gives {b} g.',
    'qty.proportion.use.kitchen.slider': 'Portions',
    'qty.proportion.use.kitchen.flour': 'Flour',
    'qty.proportion.use.plan.who': 'Architectural draughtswoman (EFZ apprenticeship)',
    'qty.proportion.use.plan':
      'She draws a floor plan at scale {s}. A wall is {a} cm long on the plan and {m} m in reality.',
    'qty.proportion.use.plan.slider': 'Length on the plan (cm)',
    'qty.proportion.use.plan.real': 'In reality',
    'qty.proportion.use.hay.who': 'Farmer (EFZ apprenticeship)',
    'qty.proportion.use.hay':
      'His hay lasts 12 cows for 30 days. If 3 more cows come, it lasts less long: 12 × 30 = 360 cow-days, and 360 ÷ 15 = 24 days.',
    'qty.proportion.use.hay.slider': 'Number of cows',
    'qty.proportion.use.hay.days': 'Days',
  },

  rm: {
    'qty.prop.money': '{cents, select, none {Fr. {x}.–} other {Fr. {x}}}',
    'qty.prop.money.spoken':
      '{cents, select, none {{fr, plural, one {# franc} other {# francs}}} only {{rp} raps} other {{fr, plural, one {# franc} other {# francs}} {rp}}}',
    'qty.prop.unit.fr': 'Fr.',
    'qty.prop.unit.l': 'l',
    'qty.prop.unit.pages': 'paginas',
    'qty.prop.unit.g': 'g',
    'qty.prop.unit.ml': 'ml',
    'qty.prop.unit.m': 'm',
    'qty.prop.unit.km': 'km',
    'qty.prop.unit.cm': 'cm',
    'qty.prop.unit.mm': 'mm',
    'qty.prop.table.prompt.tickets':
      'Tut las entradas en il bogn cuvert costan tuttina bler. Cumplettescha la tabella.',
    'qty.prop.table.prompt.tap':
      'Ina spina emplenescha mintga minuta tuttina bler aua en ina bognera. Cumplettescha la tabella.',
    'qty.prop.table.prompt.printer':
      'In stampader stampa mintga minuta tuttina bleras paginas. Cumplettescha la tabella.',
    'qty.prop.table.prompt.apples':
      'Sin il martgà costa mintga kilogram mails tuttina bler. Cumplettescha la tabella.',
    'qty.prop.table.prompt.decide': 'È questa tabella proporziunala?',
    'qty.prop.table.head.tickets': 'Entradas',
    'qty.prop.table.head.price': 'Custs (Fr.)',
    'qty.prop.table.head.min': 'Minutas',
    'qty.prop.table.head.litres': 'Liters',
    'qty.prop.table.head.pages': 'Paginas',
    'qty.prop.table.head.kg': 'kg',
    'qty.prop.table.option.yes': 'Gea, ella è proporziunala.',
    'qty.prop.table.option.no': 'Na, ella n’è betg proporziunala.',
    'qty.prop.table.step.quotient': 'Quinta en mintga colonna sut tras sura. I dat adina {k}.',
    'qty.prop.table.step.yes': 'Pia è la tabella proporziunala: y è adina {k} giadas x.',
    'qty.prop.table.step.quotients':
      'Quinta sut tras sura: {y1} : {x1} = {q1}, ma {y2} : {x2} = {q2}. Quai n’è betg il medem.',
    'qty.prop.table.step.zero':
      'Las valurs creschan bain regularmain. Ma tar x = 0 tutga qua y = {c}, betg 0.',
    'qty.prop.table.step.no': 'Pia n’è la tabella betg proporziunala.',
    'qty.prop.table.step.top':
      '{dir, select, up {Sura: {x1} · {m} = {x2}. Ti quintas giada {m}.} other {Sura: {x1} : {m} = {x2}. Ti quintas tras {m}.}}',
    'qty.prop.table.step.bottom':
      '{dir, select, up {Er sut giada {m}: {y1} · {m} = {y2}.} other {Er sut tras {m}: {y1} : {m} = {y2}.}}',
    'qty.prop.table.step.via':
      'Da {x1} a {x2} na va quai betg cun in dumber entir. Va sur {g}: {x1} : {a} = {g}.',
    'qty.prop.table.step.down': 'Er sut tras {a}: {y1} : {a} = {yg}.',
    'qty.prop.table.step.up': 'Lura giada {b}: {g} · {b} = {x2} e {yg} · {b} = {y2}.',
    'qty.prop.table.hint.same': 'Quai che ti quintas sura, quintas ti er sut.',
    'qty.prop.table.hint.factor':
      '{dir, select, up {Da {x1} a {x2} è giada {m}.} other {Da {x1} a {x2} è tras {m}.}}',
    'qty.prop.table.hint.via': 'Va sur {g}: Quinta l’emprim {x1} : {a}.',
    'qty.prop.table.hint.decide': 'Quinta en mintga colonna sut tras sura.',
    'qty.prop.table.hint.quotient': 'Proporziunal munta: il dubel sura dat il dubel sut.',
    'qty.prop.table.feedback.additive':
      'Ti has addì. En ina tabella da proporziunalitad multiplitgeschas u partas ti sura e sut cun il medem dumber.',
    'qty.prop.table.feedback.operator-inverted':
      '{dir, select, up {Sura daventa il dumber pli grond, pia er sut.} other {Sura daventa il dumber pli pitschen, pia er sut.}} Ti has vieut il quint.',
    'qty.prop.table.feedback.constant-difference':
      'Crescher regularmain na tanscha betg. Tar x = 0 tutga qua y = {c}, betg 0. Proporziunal munta: il dubel sura dat il dubel sut.',
    'qty.prop.rule3.amount.notebooks': '{n, plural, one {# carnet} other {# carnets}}',
    'qty.prop.rule3.amount.apples': '{n} kg mails',
    'qty.prop.rule3.amount.cherries': '{n} kg tschareschas',
    'qty.prop.rule3.amount.fabric': '{n} m stoffa',
    'qty.prop.rule3.amount.people': '{n, plural, one {# persuna} other {# persunas}}',
    'qty.prop.rule3.qty.g': '{v} g',
    'qty.prop.rule3.qty.ml': '{v} ml',
    'qty.prop.rule3.unit.notebooks': 'tocs',
    'qty.prop.rule3.unit.apples': 'kg',
    'qty.prop.rule3.unit.cherries': 'kg',
    'qty.prop.rule3.unit.fabric': 'm',
    'qty.prop.rule3.unit.people': 'persunas',
    'qty.prop.rule3.what.flour': 'farina',
    'qty.prop.rule3.what.pasta': 'pasta',
    'qty.prop.rule3.what.milk': 'latg',
    'qty.prop.rule3.prompt.money': '{a} costan {p}. Quant costan {b}?',
    'qty.prop.rule3.prompt.recipe': 'Per {a} dovri {y} {what}. Quant {what} dovri per {b}?',
    'qty.prop.rule3.prompt.asked-first':
      'Ti cuschinas per {b}. En il recept stat: {y} {what} per {a}. Quant {what} dovras ti?',
    'qty.prop.rule3.step.given.money': '{a} costan {p}.',
    'qty.prop.rule3.step.given.recipe': 'Per {a} dovri {p}.',
    'qty.prop.rule3.step.one.money': '{one} custa {p} : {x1} = {k}.',
    'qty.prop.rule3.step.one.recipe': 'Per {one} dovri {p} : {x1} = {k}.',
    'qty.prop.rule3.step.result.money': '{b} costan {x2} · {k} = {p}.',
    'qty.prop.rule3.step.result.recipe': 'Per {b} dovri {x2} · {k} = {p}.',
    'qty.prop.rule3.hint.one.money': 'Quinta l’emprim: Quant custa {one}?',
    'qty.prop.rule3.hint.one.recipe': 'Quinta l’emprim: Quant dovri per {one}?',
    'qty.prop.rule3.hint.k.money': '{one} custa {k}. Ussa quinta giada {x2}.',
    'qty.prop.rule3.hint.k.recipe': 'Per {one} dovri {k}. Ussa quinta giada {x2}.',
    'qty.prop.rule3.feedback.unit-only':
      'Quai è la valur per 1. Ti es quasi a fin: Quinta anc giada {x2}.',
    'qty.prop.rule3.feedback.inverted':
      'Stima l’emprim: {b} {dir, select, more {èn dapli che {a}, pia sto i esser dapli.} other {èn main che {a}, pia sto i esser main.}} Quinta sur 1: l’emprim tras {x1}, lura giada {x2}.',
    'qty.prop.rule3.feedback.additive':
      'Tar la regla da trais na vegni betg addì. Quinta sur la valur per 1: l’emprim tras {x1}, lura giada {x2}.',
    'qty.scale.ratio': '1 : {n}',
    'qty.scale.ratio.spoken': '1 per {n}',
    'qty.scale.ratio.enlarge': '{n} : 1',
    'qty.scale.ratio.enlarge.spoken': '{n} per 1',
    'qty.scale.len.m': '{v} m',
    'qty.scale.len.m.spoken': '{v, plural, one {# meter} other {# meters}}',
    'qty.scale.len.km': '{v} km',
    'qty.scale.len.km.spoken': '{v, plural, one {# kilometer} other {# kilometers}}',
    'qty.scale.len.cm': '{v} cm',
    'qty.scale.len.cm.spoken': '{v, plural, one {# centimeter} other {# centimeters}}',
    'qty.scale.len.mm': '{v} mm',
    'qty.scale.len.mm.spoken': '{v, plural, one {# millimeter} other {# millimeters}}',
    'qty.scale.prompt.to-real.map':
      'Sin la charta naziunala {s} è ina senda da viandar {a} lunga. Quant lunga è ella en realitad? Respunda en {unit, select, m {meters} other {kilometers}}.',
    'qty.scale.prompt.to-real.plan':
      'Sin in plan en la scala {s} è ina paraid {a} lunga. Quant lunga è ella en realitad? Respunda en meters.',
    'qty.scale.prompt.to-map.map':
      'Ina via è en realitad {r} lunga. Quant lunga è ella sin ina charta en la scala {s}?',
    'qty.scale.prompt.to-map.plan':
      'Ina stanza è {r} lunga. Quant lunga la dissegnas ti sin in plan en la scala {s}?',
    'qty.scale.prompt.find-n': 'Sin ina charta èn {a} en realitad {r}. Tge scala ha la charta?',
    'qty.scale.prompt.enlarge':
      'In chafer è dissegnà en la scala {s}. Sin il dissegn è el {a} lung. Quant lung è el en realitad?',
    'qty.scale.step.means.map': 'Scala {s} munta: 1 cm sin la charta èn {n} cm en realitad.',
    'qty.scale.step.means.plan': 'Scala {s} munta: 1 cm sin il plan èn {n} cm en realitad.',
    'qty.scale.step.times': '{a} cm · {n} = {cm}.',
    'qty.scale.step.to-m': '{cm} = {m}, perquai che 1 m = 100 cm.',
    'qty.scale.step.to-km': '{m} = {km}, perquai che 1 km = 1000 m.',
    'qty.scale.step.to-cm.m': 'Converta en cm: {r} = {cm}.',
    'qty.scale.step.to-cm.km': 'Converta en cm: {r} = {m} = {cm}.',
    'qty.scale.step.divide.map':
      'Sin la charta è tut {n} giadas pli pitschen: {cm} cm : {n} = {a}.',
    'qty.scale.step.divide.plan': 'Sin il plan è tut {n} giadas pli pitschen: {cm} cm : {n} = {a}.',
    'qty.scale.step.ratio':
      'Quantas giadas cuntegna la lunghezza reala la lunghezza sin la charta? {cm} : {a} = {n}.',
    'qty.scale.step.scale': 'La scala è {s}.',
    'qty.scale.step.enlarge': 'Scala {s} munta: Il dissegn è {n} giadas pli grond che en realitad.',
    'qty.scale.step.mm': 'Converta en mm: {a} = {mm}.',
    'qty.scale.step.shrink': 'En realitad è il chafer {n} giadas pli pitschen: {mm} : {n} = {r}.',
    'qty.scale.hint.times.map': 'En realitad è tut {n} giadas uschè lung sco sin la charta.',
    'qty.scale.hint.times.plan': 'En realitad è tut {n} giadas uschè lung sco sin il plan.',
    'qty.scale.hint.unit':
      'Quinta l’emprim en cm. Lura converta en {unit, select, m {m: 1 m = 100 cm.} other {km: 1 m = 100 cm ed 1 km = 1000 m.}}',
    'qty.scale.hint.divide.map': 'Sin la charta è tut {n} giadas pli pitschen che en realitad.',
    'qty.scale.hint.divide.plan': 'Sin il plan è tut {n} giadas pli pitschen che en realitad.',
    'qty.scale.hint.cm': 'Converta l’emprim la lunghezza reala en cm.',
    'qty.scale.hint.same-unit':
      'Converta omaduas lunghezzas en la medema unitad, il meglier en cm.',
    'qty.scale.hint.ratio': 'Quantas giadas han {a} cm plaz en {cm} cm?',
    'qty.scale.hint.bigger': 'Il dissegn è {n} giadas pli grond ch’il chafer.',
    'qty.scale.hint.mm': 'Quinta l’emprim en mm: {a} cm = {mm} mm.',
    'qty.scale.feedback.unit-not-converted':
      'Bain quintà, ma tes dumber è anc en la fallida unitad. Dumandà èn {unit, select, m {meters: 1 m = 100 cm.} other {kilometers: 1 m = 100 cm ed 1 km = 1000 m.}}',
    'qty.scale.feedback.unit-step-wrong':
      'Controllescha la conversiun: 1 m = 100 cm ed 1 km = 1000 m.',
    'qty.scale.feedback.direction-swapped.to-real':
      '{where, select, map {En realitad è la via pli lunga che sin la charta.} other {En realitad è la paraid pli lunga che sin il plan.}} Pia multiplitgeschas ti cun {n}.',
    'qty.scale.feedback.direction-swapped.to-map':
      '{where, select, map {La charta è pli pitschna} other {Il plan è pli pitschen}} che la realitad. Pia partas ti tras {n}.',
    'qty.scale.feedback.direction-swapped.enlarge':
      'Il dissegn è pli grond ch’il chafer. En realitad è el pia pli pitschen: Parta tras {n}.',
    'qty.scale.feedback.units-mixed':
      'Converta l’emprim omaduas lunghezzas en la medema unitad, il meglier en cm. Lura partas ti.',
    'qty.prop.inverse.option.direct': 'directamain proporziunal',
    'qty.prop.inverse.option.inverse': 'proporziunal invers',
    'qty.prop.inverse.option.neither': 'nagin dals dus',
    'qty.prop.inverse.prompt.situation': '{sit} Co dependan las duas grondezzas ina da l’autra?',
    'qty.prop.inverse.prompt.table': 'Co dependan x ed y en questa tabella in da l’auter?',
    'qty.prop.inverse.sit.apples': 'La quantitad da mails e lur pretsch.',
    'qty.prop.inverse.sit.tap': 'Ina spina cula regularmain: il temp e la quantitad d’aua.',
    'qty.prop.inverse.sit.walk': 'Ti vas adina tuttina svelt: il temp e la via.',
    'qty.prop.inverse.sit.fence':
      'Ina saiv vegn piturada: il dumber da gidanters ed il temp, fin ch’ella è finida.',
    'qty.prop.inverse.sit.bus':
      'In car custa per l’entir viadi tuttina bler: il dumber d’uffants ed il import per uffant.',
    'qty.prop.inverse.sit.speed': 'In viadi da Berna a Turitg: la sveltezza ed il temp da viadi.',
    'qty.prop.inverse.sit.hay':
      'Ina provisiun da fain: il dumber da vatgas ed il dumber da dis ch’ella tanscha.',
    'qty.prop.inverse.sit.age': 'In uffant crescha: sia vegliadetgna e sia grondezza.',
    'qty.prop.inverse.sit.taxi':
      'In taxi custa ina taxa da basa e lura per kilometer tuttina bler: la distanza ed il pretsch.',
    'qty.prop.inverse.why.apples': 'Il dubel da mails custa il dubel.',
    'qty.prop.inverse.why.tap': 'En il dubel temp cula il dubel aua.',
    'qty.prop.inverse.why.walk': 'En il dubel temp vas ti il dubel uschè lunsch.',
    'qty.prop.inverse.why.fence':
      'Il dubel gidanters dovran mo la mesadad dal temp. L’entira lavur resta la medema.',
    'qty.prop.inverse.why.bus':
      'Il dubel uffants paja per uffant mo la mesadad. Il car custa tuttina bler.',
    'qty.prop.inverse.why.speed':
      'Il dubel uschè svelt dovra mo la mesadad dal temp. La via resta la medema.',
    'qty.prop.inverse.why.hay': 'Per il dubel vatgas tanscha il fain mo la mesadad dal temp.',
    'qty.prop.inverse.why.age':
      'In uffant da 10 onns n’è betg il dubel uschè grond sco cun 5 onns, ed il crescher chala inagada.',
    'qty.prop.inverse.why.taxi':
      'Pervi da la taxa da basa na custa la dubla distanza betg il dubel, e per 0 km pajas ti gia insatge.',
    'qty.prop.inverse.step.kind':
      'Pia: {kind, select, direct {directamain proporziunal} inverse {proporziunal invers} other {nagin dals dus}}.',
    'qty.prop.inverse.step.table-product': 'Sura giada sut dat en mintga colonna {p}.',
    'qty.prop.inverse.step.table-quotient': 'Sut tras sura dat en mintga colonna {k}.',
    'qty.prop.inverse.step.table-neither':
      'Sut tras sura dat {q1} e {q2}, sura giada sut dat {p1} e {p2}. Nagin dals dus na resta il medem.',
    'qty.prop.inverse.x.fence': '{n, plural, one {# ami} other {# amis}}',
    'qty.prop.inverse.x.bus': '{n, plural, one {# uffant} other {# uffants}}',
    'qty.prop.inverse.x.hay': '{n, plural, one {# vatga} other {# vatgas}}',
    'qty.prop.inverse.x.hike': '{n, plural, one {# ura} other {# uras}}',
    'qty.prop.inverse.x.printer': '{n, plural, one {# minuta} other {# minutas}}',
    'qty.prop.inverse.y.fence': '{n, plural, one {# ura} other {# uras}}',
    'qty.prop.inverse.y.hay': '{n, plural, one {# di} other {# dis}}',
    'qty.prop.inverse.y.hike': '{n} km',
    'qty.prop.inverse.y.printer': '{n, plural, one {# pagina} other {# paginas}}',
    'qty.prop.inverse.unit.x.fence': 'amis',
    'qty.prop.inverse.unit.x.bus': 'uffants',
    'qty.prop.inverse.unit.x.hay': 'vatgas',
    'qty.prop.inverse.unit.y.fence': 'h',
    'qty.prop.inverse.unit.y.hay': 'dis',
    'qty.prop.inverse.unit.y.hike': 'km',
    'qty.prop.inverse.unit.y.printer': 'paginas',
    'qty.prop.inverse.prompt.find-y.fence':
      '{x1} pitureschan ina saiv en {y1}. Quant ditg dovran {x2}, sch’els lavuran tuts tuttina svelt?',
    'qty.prop.inverse.prompt.find-y.bus':
      'La classa prenda a fit in car per l’excursiun da scola. Sche {x1} van cun, paja mintga uffant {y1}. Quant paja mintga uffant, sche {x2} van cun?',
    'qty.prop.inverse.prompt.find-y.hay':
      'Il fain tanscha per {x1} {y1}. Quant ditg tanscha el per {x2}?',
    'qty.prop.inverse.prompt.find-y.hike':
      'Ina gruppa chamina adina tuttina svelt. En {x1} fa ella {y1}. Quant lunsch va ella en {x2}?',
    'qty.prop.inverse.prompt.find-y.printer':
      'In stampader stampa en {x1} {y1}. Quantas paginas stampa el en {x2}?',
    'qty.prop.inverse.prompt.find-x.fence':
      '{x1} pitureschan ina saiv en {y1}. Quants amis dovri, per ch’ella saja finida en {y2}?',
    'qty.prop.inverse.prompt.find-x.bus':
      'La classa prenda a fit in car per l’excursiun da scola. Sche {x1} van cun, paja mintga uffant {y1}. Quants uffants ston ir cun, per che mintga uffant paja {y2}?',
    'qty.prop.inverse.prompt.find-x.hay':
      'Il fain tanscha per {x1} {y1}. Per quantas vatgas tanscha el {y2}?',
    'qty.prop.inverse.which.fence': 'Dapli amis dovran main temp: proporziunal invers.',
    'qty.prop.inverse.which.bus': 'Dapli uffants pajan per uffant main: proporziunal invers.',
    'qty.prop.inverse.which.hay':
      'Per dapli vatgas tanscha il fain main ditg: proporziunal invers.',
    'qty.prop.inverse.which.hike':
      'En dapli temp va la gruppa pli lunsch: directamain proporziunal.',
    'qty.prop.inverse.which.printer':
      'En dapli temp stampa il stampader dapli paginas: directamain proporziunal.',
    'qty.prop.inverse.step.unit': 'Per {one}: {y1} : {x1} = {k}.',
    'qty.prop.inverse.step.times': '{x2} · {k} = {y2}.',
    'qty.prop.inverse.step.product': 'Il product resta il medem: {x1} · {y1} = {p}.',
    'qty.prop.inverse.step.divide': '{p} : {by} = {v}.',
    'qty.prop.inverse.result.fence': '{x} dovran {y}.',
    'qty.prop.inverse.result.bus': 'Sche {x} van cun, paja mintga uffant {y}.',
    'qty.prop.inverse.result.hay': 'Per {x} tanscha il fain {y}.',
    'qty.prop.inverse.result.hike': 'En {x} va la gruppa {y} lunsch.',
    'qty.prop.inverse.result.printer': 'En {x} stampa el {y}.',
    'qty.prop.inverse.hint.decide':
      'Ta dumonda: Sch’ina grondezza daventa il dubel uschè gronda, tge capita cun l’autra?',
    'qty.prop.inverse.hint.double':
      'Dubel e dubel: directamain proporziunal. Dubel e mesadad: proporziunal invers.',
    'qty.prop.inverse.hint.table': 'Quinta en mintga colonna sura giada sut e sut tras sura.',
    'qty.prop.inverse.hint.more-or-less':
      'Ta dumonda l’emprim: Dapli da l’ina grondezza – dat quai dapli u main da l’autra?',
    'qty.prop.inverse.hint.unit': 'Quinta l’emprim la valur per 1: {y1} : {x1} = {k}.',
    'qty.prop.inverse.hint.product': 'Il product resta il medem: {x1} · {y1} = {p}.',
    'qty.prop.inverse.feedback.decide-direct':
      'Qua dat dapli da l’ina grondezza main da l’autra. Quai è proporziunal invers.',
    'qty.prop.inverse.feedback.even':
      'Crescher regularmain na tanscha betg. Directamain proporziunal munta: Il dubel dat il dubel, e tar 0 tutga 0.',
    'qty.prop.inverse.feedback.treated-direct':
      '{which} Quinta cun il product che resta il medem: {x1} · {y1} = {p}.',
    'qty.prop.inverse.feedback.additive':
      'In dapli na munta betg in main. Il product sto restar il medem: {x1} · {y1} = {p}.',
    'qty.prop.inverse.feedback.direct-inverted':
      '{which} Quinta sur la valur per 1: l’emprim partir, lura multiplitgar.',
    'qty.prop.table.lesson.explain':
      'En ina tabella da proporziunalitad quintas ti sura e sut il medem. 2 kg mails costan {p1}. 6 kg èn trais giadas uschè bler, pia costan els er trais giadas uschè bler: {p2}.',
    'qty.prop.table.lesson.check':
      'Sch’ina tabella è proporziunala, controllas ti uschia: Quinta en mintga colonna sut tras sura. Dat quai adina il medem dumber, è ella proporziunala. Crescher regularmain na tanscha betg.',
    'qty.prop.rule3.lesson.line':
      'Sura stattan ils kilograms, sut ils francs. Omaduas lingias cumenzan tar 0. Mintga sigl sura è er in sigl sut: trais giadas uschè blers kilograms, trais giadas uschè blers francs.',
    'qty.prop.rule3.lesson.unit':
      'Chatta l’emprim ora, quant che 1 kg custa. 3 kg costan {p3}, pia custa 1 kg in terz da quai: {p1}. 5 kg costan tschintg giadas uschè bler: {p5}.',
    'qty.prop.rule3.lesson.estimate':
      'Stima a la fin: Dapli kilograms ston custar dapli. Uschia remartgas ti, sche ti has quintà a l’enviers.',
    'qty.scale.lesson.explain':
      'Tar 1 : {n} è tut {n} giadas pli pitschen che en realitad. 1 cm sin la charta èn {n} cm ordaifer, pia {m} m.',
    'qty.scale.lesson.km':
      'Sin questa charta da viandar èn 4 cm exactamain 1 km. Uschè lunsch vas ti en var in quart d’ura.',
    'qty.prop.inverse.lesson.hours': 'Uras',
    'qty.prop.inverse.lesson.explain':
      'Ina saiv dovra 24 uras lavur. In ami persul dovra 24 uras. Quatter amis partan la lavur: mintgin 6 uras. Trais amis: mintgin 8 uras. Il product resta adina 24.',
    'qty.prop.inverse.lesson.ask':
      'Ta dumonda l’emprim: Dapli gidanters – dapli u main temp? Main temp munta: proporziunal invers. Lura quintas ti cun il product.',
    'qty.proportion.summary.h-table': 'Tabellas proporziunalas',
    'qty.proportion.summary.table-rule':
      'Duas grondezzas èn proporziunalas, sch’il dubel da l’ina dat il dubel da l’autra. En la tabella quintas ti sura e sut cun il medem dumber. Tar 0 tutga adina 0.',
    'qty.proportion.summary.table-picture':
      '2 kg costan {p1}, 6 kg costan trais giadas uschè bler: {p2}.',
    'qty.proportion.summary.not-proportional':
      'Crescher regularmain na tanscha betg: Tar 1 → 4, 2 → 5, 3 → 6 tutga tar 0 la valur 3. Questa tabella n’è betg proporziunala.',
    'qty.proportion.summary.h-rule3': 'Regla da trais',
    'qty.proportion.summary.rule3-rule':
      'Va l’emprim sin 1, lura sin la quantitad tschertgada. Mintga pass quinta omaduas grondezzas cun il medem dumber.',
    'qty.proportion.summary.h-scale': 'Scala',
    'qty.proportion.summary.scale-rule':
      '1 : n munta: La realitad è n giadas uschè gronda. Realitad = charta · n e charta = realitad : n, omaduas lunghezzas en la medema unitad. Tar 1 : {n} è 1 cm sin la charta {m} m.',
    'qty.proportion.summary.h-inverse': 'Proporziunal invers',
    'qty.proportion.summary.inverse-rule':
      'Il dubel da l’ina grondezza dat la mesadad da l’autra. Lura resta il product il medem: 4 · 6 = 3 · 8 = 24. Ta dumonda adina l’emprim: dapli u main?',
    'qty.proportion.word.proportional': 'proporziunal',
    'qty.proportion.word.proportional.meaning': 'Il dubel dat il dubel, la mesadad dat la mesadad.',
    'qty.proportion.word.inverse': 'proporziunal invers',
    'qty.proportion.word.inverse.meaning': 'Il dubel dat la mesadad. Il product resta il medem.',
    'qty.proportion.word.table': 'tabella da proporziunalitad',
    'qty.proportion.word.table.meaning': 'Ina tabella cun duas grondezzas proporziunalas.',
    'qty.proportion.word.rule3': 'regla da trais',
    'qty.proportion.word.rule3.meaning':
      'Quintar en trais pass: quai ch’è dà, la valur per 1, quai ch’è tschertgà.',
    'qty.proportion.word.unit-value': 'valur per 1',
    'qty.proportion.word.unit-value.meaning':
      'Quai che 1 toc, 1 kg u 1 persuna custa u dovra, per exempel il pretsch per kilo.',
    'qty.proportion.word.scale': 'scala',
    'qty.proportion.word.scale.meaning':
      'Quant fitg ch’ina charta u in plan è empitschnì, per exempel tar la charta naziunala.',
    'qty.proportion.use.everyday': 'En il mintgadi',
    'qty.proportion.use.market':
      'Sin il martgà custa 1 kg mails {k}. Per in kilogram e mez pajas ti in e mez giada uschè bler: {p}.',
    'qty.proportion.use.market.slider': 'Quantitad (kg)',
    'qty.proportion.use.market.price': 'Pretsch',
    'qty.proportion.use.hike':
      'Per l’excursiun da scola mesira la classa la via sin la charta naziunala {s}: {a} cm. En realitad èn quai {km} km, perquai che 4 cm èn 1 km.',
    'qty.proportion.use.hike.slider': 'Lunghezza sin la charta (cm)',
    'qty.proportion.use.hike.km': 'En realitad',
    'qty.proportion.use.kitchen.who': 'Cuschiniera EFZ',
    'qty.proportion.use.kitchen':
      'En il recept per 4 portiuns stattan {a} g farina. Per in champ cun 50 portiuns quinta ella sur ina portiun: 75 g giada 50 dat {b} g.',
    'qty.proportion.use.kitchen.slider': 'Portiuns',
    'qty.proportion.use.kitchen.flour': 'Farina',
    'qty.proportion.use.plan.who': 'Dissegnadra EFZ, specialisaziun architectura',
    'qty.proportion.use.plan':
      'Ella dissegna in plan en la scala {s}. Ina paraid è sin il plan {a} cm lunga, en realitad {m} m.',
    'qty.proportion.use.plan.slider': 'Lunghezza sin il plan (cm)',
    'qty.proportion.use.plan.real': 'En realitad',
    'qty.proportion.use.hay.who': 'Pur EFZ',
    'qty.proportion.use.hay':
      'Ses fain tanscha per 12 vatgas 30 dis. Sche 3 vatgas vegnan vitiers, tanscha el main ditg: 12 · 30 = 360 dis-vatga, e 360 : 15 = 24 dis.',
    'qty.proportion.use.hay.slider': 'Dumber da vatgas',
    'qty.proportion.use.hay.days': 'Dis',
  },
}
