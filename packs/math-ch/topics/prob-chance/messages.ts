/**
 * Messages of prob.chance (vocabulary: theory.md section 9). Balls and sectors
 * are named by their pattern (ausgemalt, gestreift, gepunktet, kariert), the
 * words the scene descriptions use. The German endings (prob.adj.e, .es, .en)
 * do not tell French, Italian or Romansh the gender of the noun, so those
 * languages use invariable pattern words (à rayures, a righe, cun strivlas)
 * that agree with balls and sectors alike. Romansh is AI-written and
 * unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'prob.adj': '{tone, select, a {ausgemalt} b {gestreift} c {gepunktet} other {kariert}}',
    'prob.adj.e': '{tone, select, a {ausgemalte} b {gestreifte} c {gepunktete} other {karierte}}',
    'prob.adj.es':
      '{tone, select, a {ausgemaltes} b {gestreiftes} c {gepunktetes} other {kariertes}}',
    'prob.adj.en':
      '{tone, select, a {ausgemalten} b {gestreiften} c {gepunkteten} other {karierten}}',
    'prob.one.urn': 'eine {adj} Kugel',
    'prob.one.spinner': 'ein {adj} Feld',
    'prob.many.urn': '{count} {adj} {count, plural, one {Kugel} other {Kugeln}}',
    'prob.many.spinner': '{count} {adj} {count, plural, one {Feld} other {Felder}}',
    'prob.and2': '{a} und {b}',
    'prob.and3': '{a}, {b} und {c}',
    'prob.contents.urn': 'Im Säckchen sind {list}.',
    'prob.contents.spinner': 'Das Glücksrad hat {total} gleich grosse Felder: {list}.',
    'prob.die.face': 'eine {k}',
    'prob.die.below': 'eine Zahl kleiner als {k}',
    'prob.die.above': 'eine Zahl grösser als {k}',
    'prob.die.even': 'eine gerade Zahl',
    'prob.die.odd': 'eine ungerade Zahl',
    'prob.die.three': 'eine Zahl, die durch 3 teilbar ist',
    'prob.sum.sum': 'die Augensumme {s}',
    'prob.sum.double': 'einen Pasch (zweimal die gleiche Zahl)',
    'prob.sum.atLeast': 'eine Augensumme von mindestens {s}',
    'prob.word.impossible': 'unmöglich',
    'prob.word.possible': 'möglich',
    'prob.word.certain': 'sicher',
    'prob.word.unlikely': 'unwahrscheinlich',
    'prob.word.likely': 'wahrscheinlich',

    'prob.likely.prompt.urn':
      '{contents} Du ziehst ohne hinzuschauen eine Kugel. Wie wahrscheinlich ist {thing}?',
    'prob.likely.prompt.spinner': '{contents} Du drehst einmal. Wie wahrscheinlich ist {thing}?',
    'prob.likely.prompt.die': 'Du würfelst einmal. Wie wahrscheinlich ist {event}?',
    'prob.likely.prompt.compare':
      '{device, select, urn {Hier sind zwei Säckchen, zuerst A, dann B. Du ziehst ohne hinzuschauen eine Kugel.} other {Hier sind zwei Glücksräder, zuerst A, dann B. Du drehst einmal.}} Wo ist die Chance grösser für {thing}?',
    'prob.likely.prompt.memory.die':
      '{name} hat {times}-mal hintereinander eine {outcome} gewürfelt. Wie wahrscheinlich ist beim nächsten Wurf eine {outcome}?',
    'prob.likely.prompt.memory.coin':
      '{name} hat eine Münze {times}-mal geworfen und jedes Mal {side, select, h {Kopf} other {Zahl}} bekommen. Wie wahrscheinlich ist beim nächsten Wurf {side, select, h {Kopf} other {Zahl}}?',
    'prob.likely.option.a': '{device, select, urn {Bei Säckchen A} other {Bei Glücksrad A}}',
    'prob.likely.option.b': '{device, select, urn {Bei Säckchen B} other {Bei Glücksrad B}}',
    'prob.likely.option.same': 'Bei beiden gleich',
    'prob.likely.option.less.die': 'Weniger wahrscheinlich als vorher',
    'prob.likely.option.same.die': 'Gleich wahrscheinlich wie vorher',
    'prob.likely.option.more.die': 'Wahrscheinlicher als vorher',
    'prob.likely.option.less.coin': 'Weniger wahrscheinlich als vorher',
    'prob.likely.option.same.coin': 'Gleich wahrscheinlich wie vorher',
    'prob.likely.option.more.coin': 'Wahrscheinlicher als vorher',
    'prob.likely.step.count.urn':
      'Im Säckchen sind {total} Kugeln. {f, plural, =0 {Keine ist {adj}.} one {Eine davon ist {adj}.} other {# davon sind {adj}.}}',
    'prob.likely.step.count.spinner':
      'Das Glücksrad hat {total} gleich grosse Felder. {f, plural, =0 {Keines ist {adj}.} one {Eines davon ist {adj}.} other {# davon sind {adj}.}}',
    'prob.likely.step.die':
      'Ein Würfel zeigt 1, 2, 3, 4, 5 oder 6. {f, plural, =0 {Keine dieser Zahlen passt.} one {Es passt nur: {list}.} other {Es passen: {list}.}}',
    'prob.likely.step.verdict':
      '{verdict, select, impossible {Es gibt keine Möglichkeit dafür: Das ist unmöglich.} certain {Alle {total} Möglichkeiten passen: Das ist sicher.} likely {{f} von {total} passen, mehr als die Hälfte: Das ist wahrscheinlich.} unlikely {{f, plural, one {# von {total} passt} other {# von {total} passen}}, weniger als die Hälfte: Das ist unwahrscheinlich.} other {{f, plural, one {# von {total} passt} other {# von {total} passen}}, aber nicht alle: Das ist möglich.}}',
    'prob.likely.step.share':
      '{device, select, urn {Säckchen} other {Glücksrad}} {name}: {f} von {total} sind {adj}, das ist der Anteil {p}.',
    'prob.likely.step.common': 'Gleich grosse Nenner machen den Vergleich einfach: {a} und {b}.',
    'prob.likely.step.better':
      '{better, select, a {Der Anteil ist bei A grösser. Dort ist die Chance grösser.} b {Der Anteil ist bei B grösser. Dort ist die Chance grösser.} other {Die Anteile sind gleich gross. Die Chance ist bei beiden gleich.}}',
    'prob.likely.step.memory':
      '{device, select, die {Ein Würfel} other {Eine Münze}} hat kein Gedächtnis. Jeder Wurf ist neu und hängt nicht von den Würfen vorher ab.',
    'prob.likely.step.memory.die':
      'Die Wahrscheinlichkeit für eine {outcome} bleibt bei jedem Wurf {p}. Sie ist gleich wie vorher.',
    'prob.likely.step.memory.coin':
      'Die Wahrscheinlichkeit für {side, select, h {Kopf} other {Zahl}} bleibt bei jedem Wurf {p}. Sie ist gleich wie vorher.',
    'prob.likely.hint.words': 'Kann es passieren? Muss es passieren?',
    'prob.likely.hint.likely': 'Ist es mehr oder weniger als die Hälfte?',
    'prob.likely.hint.count.urn': 'Zähle die {adj} Kugeln und alle Kugeln.',
    'prob.likely.hint.count.spinner': 'Zähle die {adj} Felder und alle Felder.',
    'prob.likely.hint.die': 'Welche Zahlen von 1 bis 6 passen?',
    'prob.likely.hint.share': 'Vergleiche den Anteil, nicht nur die Anzahl.',
    'prob.likely.hint.fractions': 'Schreibe beide Anteile als Bruch: {a} und {b}.',
    'prob.likely.hint.memory':
      'Weiss {device, select, die {der Würfel} other {die Münze}}, was vorher kam?',
    'prob.likely.hint.single':
      'Wie gross ist die Chance bei einem einzigen {device, select, die {Wurf mit dem Würfel} other {Wurf mit der Münze}}?',
    'prob.likely.feedback.possible-as-certain':
      'Es passt fast alles, aber nicht alles: {other, plural, one {Ein Ergebnis passt} other {# Ergebnisse passen}} nicht. Es kann also auch anders kommen. Sicher ist es erst, wenn alles passt.',
    'prob.likely.feedback.more-balls-better':
      'Bei {name} gibt es mehr passende, aber auch {other} andere. Vergleiche den Anteil: Bei {name} ist er nur {p}.',
    'prob.likely.feedback.due-outcome':
      '{device, select, die {Der Würfel} other {Die Münze}} gleicht nichts aus. Jeder Wurf ist neu, die Chance bleibt gleich.',
    'prob.likely.lesson.explain':
      'Bei diesem Glücksrad sind 7 von 8 Feldern ausgemalt. Ausgemalt ist sehr wahrscheinlich, aber nicht sicher: Der Zeiger kann auch auf dem gestreiften Feld stehen bleiben. Unmöglich heisst: Es kann nie passieren. Sicher heisst: Es passiert immer.',
    'prob.likely.lesson.share':
      'In diesem Säckchen sind 4 ausgemalte Kugeln, in einem anderen nur 3. Trotzdem ist die Chance hier kleiner: Es sind auch 6 gestreifte dabei. Es zählt der Anteil: 4 von 10 gegen 3 von 4.',
    'prob.likely.lesson.practice': 'Jetzt du: unmöglich, möglich oder sicher?',

    'prob.count.label.corner': 'Nr.',
    'prob.count.label.outfit.a': 'T-Shirt {i}',
    'prob.count.label.outfit.b': 'Hose {i}',
    'prob.count.label.meal.a': 'Hauptgang {i}',
    'prob.count.label.meal.b': 'Dessert {i}',
    'prob.count.label.card.a': 'Karte {i}',
    'prob.count.label.card.b': 'Couvert {i}',
    'prob.count.prompt.two.outfit':
      'Für die Schulreise hast du {a} T-Shirts und {b} Hosen. Wie viele verschiedene Kombinationen aus einem T-Shirt und einer Hose gibt es?',
    'prob.count.prompt.two.meal':
      'Im Lagerhaus gibt es {a} Hauptgänge und {b} Desserts zur Auswahl. Wie viele verschiedene Menüs aus einem Hauptgang und einem Dessert gibt es?',
    'prob.count.prompt.two.card':
      'Du wählst für eine Einladung eine von {a} Karten und eines von {b} Couverts. Wie viele Möglichkeiten gibt es?',
    'prob.count.prompt.three.outfit':
      'Du hast {a} T-Shirts, {b} Hosen und {c} Mützen. Wie viele verschiedene Kombinationen aus einem T-Shirt, einer Hose und einer Mütze gibt es?',
    'prob.count.prompt.three.menu':
      'Ein Menü hat eine Vorspeise, einen Hauptgang und ein Dessert. Zur Auswahl stehen {a} Vorspeisen, {b} Hauptgänge und {c} Desserts. Wie viele verschiedene Menüs gibt es?',
    'prob.count.prompt.three.sandwich':
      'Für ein Sandwich wählst du eines von {a} Broten, eine von {b} Füllungen und eine von {c} Saucen. Wie viele verschiedene Sandwiches gibt es?',
    'prob.count.names': '{first} und {last}',
    'prob.count.prompt.arrange.books':
      'Du stellst {n} verschiedene Bücher nebeneinander ins Regal. Auf wie viele Arten geht das?',
    'prob.count.prompt.arrange.photo':
      '{names} stellen sich für ein Foto in eine Reihe. Wie viele verschiedene Reihenfolgen gibt es?',
    'prob.count.prompt.arrange.talks':
      '{names} halten je einen Vortrag, einer nach dem anderen. Wie viele verschiedene Reihenfolgen gibt es?',
    'prob.count.prompt.code':
      'Ein Zahlenschloss hat einen Code mit {k} Ziffern. Er besteht nur aus den Ziffern {digits}. {repeat, select, yes {Eine Ziffer darf mehrmals vorkommen.} other {Jede Ziffer kommt höchstens einmal vor.}} Wie viele Codes gibt es?',
    'prob.count.prompt.pairs.hands':
      '{n} Kinder begrüssen sich. Jedes gibt jedem anderen einmal die Hand. Wie viele Handschläge sind das?',
    'prob.count.prompt.pairs.match':
      'Beim Tischtennis spielt jedes von {n} Kindern genau einmal gegen jedes andere. Wie viele Spiele gibt es?',
    'prob.count.prompt.pairs.duo':
      'Aus {n} Kindern sollen zwei zusammen einen Posten am Sporttag betreuen. Wie viele verschiedene Zweiergruppen gibt es?',
    'prob.count.prompt.pairs.roles':
      'Aus {n} Kindern werden eine Klassensprecherin oder ein Klassensprecher und eine Stellvertretung gewählt. Wie viele Möglichkeiten gibt es?',
    'prob.count.prompt.pairs.reading':
      'Aus {n} Kindern wird gelost, wer als Erstes und wer als Zweites vorliest. Wie viele Möglichkeiten gibt es?',
    'prob.count.step.two.outfit':
      'Zu jedem der {a} T-Shirts passen alle {b} Hosen. Die Tabelle zeigt jede Kombination einmal.',
    'prob.count.step.two.meal':
      'Zu jedem der {a} Hauptgänge passen alle {b} Desserts. Die Tabelle zeigt jedes Menü einmal.',
    'prob.count.step.two.card':
      'Zu jeder der {a} Karten passen alle {b} Couverts. Die Tabelle zeigt jede Möglichkeit einmal.',
    'prob.count.step.product': 'Möglichkeiten: {eq}',
    'prob.count.step.three.outfit':
      'T-Shirt und Hose ergeben {ab} Kombinationen. Jede davon passt zu allen {c} Mützen.',
    'prob.count.step.three.menu':
      'Vorspeise und Hauptgang ergeben {ab} Möglichkeiten. Jede davon passt zu allen {c} Desserts.',
    'prob.count.step.three.sandwich':
      'Brot und Füllung ergeben {ab} Möglichkeiten. Jede davon passt zu allen {c} Saucen.',
    'prob.count.step.places':
      'Für den ersten Platz gibt es {n} Möglichkeiten, für den zweiten nur noch {second}, und so weiter bis zum letzten Platz.',
    'prob.count.step.code.repeat': 'Für jede Stelle gibt es {m} Ziffern, auch für die späteren.',
    'prob.count.step.code.once':
      'Für die erste Stelle gibt es {m} Ziffern. Für die zweite noch {second}, weil eine schon verwendet ist.',
    'prob.count.step.ordered.roles':
      'Für die erste Rolle gibt es {n} Kinder, für die zweite bleiben {second}. Die Reihenfolge zählt: Ana als Sprecherin und Ben als Stellvertreter ist etwas anderes als umgekehrt.',
    'prob.count.step.ordered.reading':
      'Für den ersten Platz gibt es {n} Kinder, für den zweiten bleiben {second}. Die Reihenfolge zählt.',
    'prob.count.step.each':
      'Jedes der {n} Kinder hat {second} Partner: {eq}. So ist aber jedes Paar doppelt gezählt.',
    'prob.count.step.twice': 'Ana mit Ben ist das gleiche Paar wie Ben mit Ana: {eq}',
    'prob.count.hint.each': 'Nimm die erste Wahl. Mit wie vielen anderen passt sie zusammen?',
    'prob.count.hint.multiply': 'Jede Wahl passt zu jeder anderen: Multipliziere.',
    'prob.count.hint.first': 'Wie viele Möglichkeiten gibt es für den ersten Platz? Es sind {n}.',
    'prob.count.hint.gone': 'Wer schon einen Platz hat, ist für die nächsten Plätze weg.',
    'prob.count.hint.first-digit': 'Für die erste Stelle gibt es {m} Ziffern.',
    'prob.count.hint.again': 'Jede Ziffer darf wieder vorkommen.',
    'prob.count.hint.used': 'Eine Ziffer, die schon verwendet ist, fällt weg.',
    'prob.count.hint.roles':
      'Zählt die Reihenfolge? Ist «Ana, dann Ben» das Gleiche wie «Ben, dann Ana»?',
    'prob.count.hint.list': 'Schreibe die Paare für drei Kinder auf: Ana–Ben, Ana–Cla, Ben–Cla.',
    'prob.count.hint.same-pair': 'Ana–Ben und Ben–Ana sind das gleiche Paar.',
    'prob.count.feedback.added':
      'Du hast die Anzahlen addiert. Aber jede Wahl passt zu jeder anderen: Die Tabelle hat für jede Kombination ein Feld. Multipliziere.',
    'prob.count.feedback.repeats-allowed':
      'Du hast gerechnet, als dürfte etwas zweimal vorkommen. Was schon einen Platz hat, ist weg: Es bleibt jedes Mal eine Möglichkeit weniger.',
    'prob.count.feedback.order-ignored':
      'Hier zählt die Reihenfolge: {x} und {y} sind verschiedene Codes. Du darfst nicht durch 2 teilen.',
    'prob.count.feedback.order-ignored.roles':
      'Hier zählt die Reihenfolge: Wer als Erstes kommt, ist nicht gleich wie wer als Zweites kommt. Du darfst nicht durch 2 teilen.',
    'prob.count.feedback.pairs-twice':
      'Du hast jedes Paar doppelt gezählt: Ana–Ben ist das gleiche wie Ben–Ana. Teile durch 2.',
    'prob.count.lesson.explain':
      'Du hast 3 T-Shirts und 4 Hosen. Schreibe die T-Shirts untereinander und die Hosen nebeneinander. Jedes Feld der Tabelle ist eine Kombination: 3 Zeilen mal 4 Spalten.',
    'prob.count.lesson.places':
      'Drei Bücher in eine Reihe: Für den ersten Platz hast du 3 Bücher, dann noch 2, dann nur noch 1. {eq}',
    'prob.count.lesson.practice': 'Jetzt du: Wie viele Möglichkeiten gibt es?',

    'prob.laplace.not.urn': 'eine Kugel, die nicht {adj} ist',
    'prob.laplace.not.spinner': 'ein Feld, das nicht {adj} ist',
    'prob.laplace.prompt.die':
      'Du würfelst einmal. Wie gross ist die Wahrscheinlichkeit für {event}? Gib sie als gekürzten Bruch an.',
    'prob.laplace.prompt.urn':
      '{contents} Du ziehst ohne hinzuschauen eine Kugel. Wie gross ist die Wahrscheinlichkeit für {event}?',
    'prob.laplace.prompt.spinner':
      '{contents} Du drehst einmal. Wie gross ist die Wahrscheinlichkeit für {event}?',
    'prob.laplace.prompt.sum':
      'Du würfelst mit zwei Würfeln und zählst die Augen zusammen. Wie gross ist die Wahrscheinlichkeit für {event}?',
    'prob.laplace.step.die': 'Ein Würfel hat 6 gleich wahrscheinliche Ergebnisse: 1 bis 6.',
    'prob.laplace.step.favourable.list':
      'Günstig {f, plural, one {ist # Ergebnis} other {sind # Ergebnisse}}: {list}.',
    'prob.laplace.step.possible.urn':
      'Jede der {total} Kugeln hat die gleiche Chance. Möglich sind {total} Ergebnisse.',
    'prob.laplace.step.possible.spinner':
      'Die {total} Felder sind gleich gross. Möglich sind {total} Ergebnisse.',
    'prob.laplace.step.favourable.urn':
      '{f, plural, one {Günstig ist # {adj} Kugel.} other {Günstig sind # {adj} Kugeln.}}',
    'prob.laplace.step.favourable.spinner':
      '{f, plural, one {Günstig ist # {adj} Feld.} other {Günstig sind # {adj} Felder.}}',
    'prob.laplace.step.not':
      '{device, select, urn {{x, plural, one {# Kugel ist} other {# Kugeln sind}}} other {{x, plural, one {# Feld ist} other {# Felder sind}}}} {adj}. Günstig sind alle anderen: {eq}.',
    'prob.laplace.step.table':
      'Zwei Würfel ergeben {eq} gleich wahrscheinliche Paare. Die Tabelle zeigt jedes Paar einmal.',
    'prob.laplace.step.cells':
      '{f, plural, one {Günstig für {event} ist # Feld der Tabelle.} other {Günstig für {event} sind # Felder der Tabelle.}}',
    'prob.laplace.step.result': 'P = günstige : mögliche = {eq}',
    'prob.laplace.step.result.spoken': 'Die Wahrscheinlichkeit ist günstige durch mögliche: {eq}.',
    'prob.laplace.hint.rule': 'Wahrscheinlichkeit = günstige Ergebnisse : mögliche Ergebnisse.',
    'prob.laplace.hint.possible':
      'Es gibt {total} mögliche Ergebnisse. Wie viele davon sind günstig?',
    'prob.laplace.hint.not': 'Zähle alle, die nicht {adj} sind. Insgesamt sind es {total}.',
    'prob.laplace.hint.table':
      'Stell dir die Tabelle mit 6 mal 6 Feldern vor. In wie vielen Feldern passt es?',
    'prob.laplace.feedback.odds':
      'Du hast günstige durch ungünstige gerechnet. Unten im Bruch stehen alle {total} Ergebnisse: {p}.',
    'prob.laplace.feedback.inverted':
      'Der Bruch steht auf dem Kopf. Eine Wahrscheinlichkeit ist nie grösser als 1: Oben die günstigen, unten alle.',
    'prob.laplace.feedback.one-over-kinds':
      'Es gibt nicht von jeder Sorte gleich viele. Mehr Kugeln oder Felder einer Sorte machen sie wahrscheinlicher. Zähle sie.',
    'prob.laplace.feedback.complement-missed':
      'Gefragt war: nicht {adj}. Günstig sind also alle anderen, {f} von {total}.',
    'prob.laplace.feedback.sums-equal':
      'Die Summen von 2 bis 12 sind nicht gleich wahrscheinlich. Die 7 kommt in 6 von 36 Feldern vor, die 2 nur in einem. Zähle in der Tabelle.',
    'prob.laplace.lesson.explain':
      'Im Säckchen sind 5 Kugeln, 2 davon ausgemalt. Ziehst du oft und legst die Kugel immer zurück, sind etwa 2 von 5 Ziehungen ausgemalt. Die Wahrscheinlichkeit ist {p}.',
    'prob.laplace.lesson.table':
      'Bei zwei Würfeln steht der erste oben, der zweite links. Jedes Feld ist ein Paar, und alle {eq} Paare sind gleich wahrscheinlich. Im Feld steht die Augensumme.',
    'prob.laplace.lesson.seven':
      'Die Summe 7 steht in 6 Feldern, die Summe 2 nur in einem. Die 7 ist am wahrscheinlichsten: {eq}.',
    'prob.laplace.lesson.practice': 'Jetzt du: günstige durch mögliche, dann kürzen.',

    'prob.tree.event.twice': 'zweimal eine {adj} Kugel zu ziehen',
    'prob.tree.event.then': 'zuerst eine {x} und dann eine {y} Kugel zu ziehen',
    'prob.tree.event.mixed': 'eine {x} und eine {y} Kugel zu ziehen, egal in welcher Reihenfolge',
    'prob.tree.event.at-least': 'mindestens eine {adj} Kugel zu ziehen',
    'prob.tree.prompt.coins':
      'Du wirfst zwei Münzen. Wie gross ist die Wahrscheinlichkeit für {event, select, hh {zweimal Kopf} tt {zweimal Zahl} other {einmal Kopf und einmal Zahl}}?',
    'prob.tree.prompt.coin-die':
      'Du wirfst eine Münze und würfelst einmal. Wie gross ist die Wahrscheinlichkeit, dass die Münze «{side, select, h {Kopf} other {Zahl}}» zeigt und du {event} würfelst?',
    'prob.tree.prompt.urn':
      '{contents} Du ziehst zweimal eine Kugel{replace, select, yes { und legst sie jedes Mal zurück} other {, ohne sie zurückzulegen}}. Wie gross ist die Wahrscheinlichkeit, {event}?',
    'prob.tree.step.first': '1. Zug: {x} mit {px}, {y} mit {py}.',
    'prob.tree.step.back':
      'Die Kugel kommt zurück: Beim 2. Zug sind wieder alle {total} Kugeln im Säckchen.',
    'prob.tree.step.gone':
      'Ohne Zurücklegen fehlt beim 2. Zug die erste Kugel. Nach einer {adj} Kugel sind noch {left} Kugeln im Säckchen.',
    'prob.tree.step.path': 'Pfad {x} – {y}: {eq}',
    'prob.tree.step.add': 'Die Pfade zum gleichen Ereignis werden addiert: {eq}',
    'prob.tree.step.complement':
      'Das Gegenteil von «mindestens eine {x} Kugel» ist «zwei {y} Kugeln».',
    'prob.tree.step.subtract': 'Von 1 abziehen: {eq}',
    'prob.tree.step.result': 'P = {eq}',
    'prob.tree.step.result.spoken': 'Die Wahrscheinlichkeit ist {eq}.',
    'prob.tree.step.coins':
      'Jede Münze zeigt mit 1/2 {side, select, h {Kopf} other {Zahl}}. Entlang des Pfades wird multipliziert: {eq}.',
    'prob.tree.step.coins.spoken':
      'Jede Münze zeigt mit einem Halb {side, select, h {Kopf} other {Zahl}}. Entlang des Pfades wird multipliziert: {eq}.',
    'prob.tree.step.coins.paths':
      'Zwei Pfade passen: Kopf – Zahl und Zahl – Kopf. Jeder Pfad hat {eq}.',
    'prob.tree.step.coin-die':
      'Die Münze zeigt {side, select, h {Kopf} other {Zahl}} mit 1/2. Der Würfel passt in {f} von 6 Fällen: {p}.',
    'prob.tree.step.coin-die.spoken':
      'Die Münze zeigt {side, select, h {Kopf} other {Zahl}} mit einem Halb. Der Würfel passt in {f} von 6 Fällen: {p}.',
    'prob.tree.step.multiply': 'Entlang des Pfades wird multipliziert: {eq}',
    'prob.tree.hint.draw': 'Zeichne einen Baum: zuerst der 1. Schritt, dann an jedem Ast der 2.',
    'prob.tree.hint.multiply': 'Entlang eines Pfades wird multipliziert.',
    'prob.tree.hint.gone': 'Beim 2. Zug fehlt eine Kugel: unten im Bruch eine weniger.',
    'prob.tree.hint.paths': 'Welche Pfade führen zum Ereignis? Es sind zwei.',
    'prob.tree.hint.add': 'Multipliziere entlang jedes Pfades und addiere dann die Pfade.',
    'prob.tree.hint.complement': 'Rechne zuerst die Wahrscheinlichkeit für zwei {adj} Kugeln.',
    'prob.tree.feedback.with-replacement':
      'Die erste Kugel ist nicht zurückgelegt worden. Beim 2. Zug sind nur noch {left} Kugeln im Säckchen, und eine davon fehlt bei ihrer Farbe.',
    'prob.tree.feedback.denominator-kept':
      'Du hast eine passende Kugel weggenommen, aber nicht bei allen Kugeln. Nach dem 1. Zug sind nur noch {left} Kugeln im Säckchen.',
    'prob.tree.feedback.added-along-path':
      'Entlang eines Pfades wird multipliziert, nicht addiert: «von diesen Fällen wieder ein Teil» ist ein Produkt.',
    'prob.tree.feedback.one-path':
      'Es gibt zwei Pfade zu diesem Ereignis: Die Reihenfolge ist egal. Rechne beide und addiere sie.',
    'prob.tree.feedback.multiplied-across':
      'Verschiedene Pfade werden addiert, nicht multipliziert. Multipliziert wird nur entlang eines Pfades.',
    'prob.tree.lesson.explain':
      'Im Säckchen sind 3 ausgemalte und 2 gestreifte Kugeln. In 3/5 aller Fälle ist die erste Kugel ausgemalt. Danach sind noch 2 ausgemalte von 4 Kugeln da. Von den 3/5 ist also noch 2/4 wieder ausgemalt: {eq}.',
    'prob.tree.lesson.explain.spoken':
      'Im Säckchen sind 3 ausgemalte und 2 gestreifte Kugeln. In drei Fünfteln aller Fälle ist die erste Kugel ausgemalt. Danach sind noch 2 ausgemalte von 4 Kugeln da. Von den drei Fünfteln sind also zwei Viertel wieder ausgemalt: {eq}.',
    'prob.tree.lesson.add':
      'Führen mehrere Pfade zum gleichen Ereignis, werden ihre Wahrscheinlichkeiten addiert. Alle Pfade zusammen ergeben genau 1.',
    'prob.tree.lesson.practice': 'Jetzt du: Multipliziere entlang des Pfades.',

    'prob.chance.summary.h-words': 'Unmöglich, möglich, sicher',
    'prob.chance.summary.words':
      'Ein Ereignis ist unmöglich, wenn es nie passieren kann, und sicher, wenn es immer passiert. Dazwischen ist es möglich: wahrscheinlich, wenn mehr als die Hälfte der gleich wahrscheinlichen Ergebnisse passt. Beim Vergleichen zählt der Anteil, nicht die Anzahl.',
    'prob.chance.summary.spinner':
      '6 von 8 Feldern sind ausgemalt: Ausgemalt ist wahrscheinlich, aber nicht sicher.',
    'prob.chance.summary.h-count': 'Möglichkeiten zählen',
    'prob.chance.summary.count':
      'Passt jede von a Möglichkeiten zu jeder von b, gibt es a · b Kombinationen (3 T-Shirts, 4 Hosen). n Dinge in eine Reihe: n · (n − 1) · … · 1. Paare, bei denen die Reihenfolge nicht zählt: n · (n − 1) : 2.',
    'prob.chance.summary.count.spoken':
      'Passt jede von a Möglichkeiten zu jeder von b, gibt es a mal b Kombinationen. n Dinge in eine Reihe: n mal n minus 1 und so weiter bis 1. Paare, bei denen die Reihenfolge nicht zählt: n mal n minus 1, geteilt durch 2.',
    'prob.chance.summary.h-laplace': 'Wahrscheinlichkeit als Bruch',
    'prob.chance.summary.laplace':
      'Sind alle Ergebnisse gleich wahrscheinlich, gilt: P = günstige Ergebnisse : mögliche Ergebnisse. 2 ausgemalte von 5 Kugeln:',
    'prob.chance.summary.complement': 'Gegenereignis: P(nicht E) = 1 − P(E). Nicht ausgemalt:',
    'prob.chance.summary.complement.spoken':
      'Gegenereignis: Die Wahrscheinlichkeit für «nicht E» ist 1 minus die Wahrscheinlichkeit für E.',
    'prob.chance.summary.dice':
      'Zwei Würfel: 36 gleich wahrscheinliche Felder. Die Summe 7 steht in 6 davon: {eq}.',
    'prob.chance.summary.h-tree': 'Baumdiagramm',
    'prob.chance.summary.tree':
      'Bei zwei Schritten: Entlang eines Pfades wird multipliziert, verschiedene Pfade zum gleichen Ereignis werden addiert. Ohne Zurücklegen ändern sich beim 2. Zug die Brüche.',
    'prob.chance.summary.word.experiment': 'Zufallsexperiment',
    'prob.chance.summary.meaning.experiment':
      'Das Ergebnis lässt sich nicht vorhersagen, die möglichen Ergebnisse aber kennt man.',
    'prob.chance.summary.word.outcome': 'Ergebnis',
    'prob.chance.summary.meaning.outcome':
      'Was herauskommen kann, zum Beispiel eine 4 beim Würfeln.',
    'prob.chance.summary.word.event': 'Ereignis',
    'prob.chance.summary.meaning.event':
      'Mehrere Ergebnisse zusammen, zum Beispiel «eine gerade Zahl».',
    'prob.chance.summary.word.probability': 'Wahrscheinlichkeit',
    'prob.chance.summary.meaning.probability': 'Eine Zahl von 0 (unmöglich) bis 1 (sicher).',
    'prob.chance.summary.word.complement': 'Gegenereignis',
    'prob.chance.summary.meaning.complement': 'Alles, was nicht zum Ereignis gehört.',
    'prob.chance.summary.word.replacement': 'ohne Zurücklegen',
    'prob.chance.summary.meaning.replacement': 'Die gezogene Kugel bleibt draussen.',

    'prob.chance.use.lots.who': 'Eine Klasse',
    'prob.chance.use.lots.said':
      'Wer zuerst vorträgt, wird gelost: 22 Namen auf Zetteln im Säckchen. Jedes Kind hat die gleiche Chance, {p}.',
    'prob.chance.use.lock.who': 'Eine Schülerin mit einem Veloschloss',
    'prob.chance.use.lock.said':
      'Ihr Schloss hat 3 Rädchen mit je 10 Ziffern: {eq} Codes. Raten lohnt sich nicht.',
    'prob.chance.use.lock.wheels': 'Rädchen',
    'prob.chance.use.lock.codes': 'Codes',
    'prob.chance.use.weather.who': 'Eine Familie vor einer Wanderung',
    'prob.chance.use.weather.said':
      'Der Wetterbericht meldet 30 % Regenwahrscheinlichkeit, also {p}. Regen ist eher unwahrscheinlich, aber möglich: Die Regenjacke kommt mit.',
    'prob.chance.use.lab.who': 'Eine Laborantin EFZ, Fachrichtung Biologie',
    'prob.chance.use.lab.said':
      'Bei einer Kreuzung Aa mal Aa erwartet sie die Merkmale nach der Tabelle: aa kommt in einem von 4 gleich wahrscheinlichen Feldern vor, also {p}.',
    'prob.chance.use.checks.who': 'Ein Produktionsmechaniker EFZ',
    'prob.chance.use.checks.said':
      'Zwei Kontrollen nacheinander übersehen zum Beispiel je 1 von 10 Fehlern. Beide übersehen einen Fehler nur mit {eq}.',
    'prob.chance.use.later.who': 'Später in der Schule',
    'prob.chance.use.later.said':
      'Am Gymnasium und in der Berufsmaturität geht es weiter mit Statistik, Erwartungswert und Binomialverteilung. Auch Genetik und Risiken im Alltag beruhen auf Wahrscheinlichkeiten.',
  },
  'fr-CH': {
    'prob.adj': '{tone, select, a {de couleur unie} b {à rayures} c {à pois} other {à carreaux}}',
    'prob.adj.e': '{tone, select, a {de couleur unie} b {à rayures} c {à pois} other {à carreaux}}',
    'prob.adj.es':
      '{tone, select, a {de couleur unie} b {à rayures} c {à pois} other {à carreaux}}',
    'prob.adj.en':
      '{tone, select, a {de couleur unie} b {à rayures} c {à pois} other {à carreaux}}',
    'prob.one.urn': 'une boule {adj}',
    'prob.one.spinner': 'un secteur {adj}',
    'prob.many.urn': '{count} {count, plural, one {boule} other {boules}} {adj}',
    'prob.many.spinner': '{count} {count, plural, one {secteur} other {secteurs}} {adj}',
    'prob.and2': '{a} et {b}',
    'prob.and3': '{a}, {b} et {c}',
    'prob.contents.urn': 'Dans le sac, il y a {list}.',
    'prob.contents.spinner': `La roue de la chance a {total} secteurs égaux${NBSP}: {list}.`,
    'prob.die.face': 'un {k}',
    'prob.die.below': 'un nombre plus petit que {k}',
    'prob.die.above': 'un nombre plus grand que {k}',
    'prob.die.even': 'un nombre pair',
    'prob.die.odd': 'un nombre impair',
    'prob.die.three': 'un nombre divisible par 3',
    'prob.sum.sum': 'une somme de {s}',
    'prob.sum.double': 'un double (deux fois le même nombre)',
    'prob.sum.atLeast': 'une somme d’au moins {s}',
    'prob.word.impossible': 'impossible',
    'prob.word.possible': 'possible',
    'prob.word.certain': 'certain',
    'prob.word.unlikely': 'peu probable',
    'prob.word.likely': 'probable',

    'prob.likely.prompt.urn': `{contents} Tu tires une boule sans regarder. Quelle est la chance de tirer {thing}${NNBSP}?`,
    'prob.likely.prompt.spinner': `{contents} Tu fais tourner la roue une fois. Quelle est la chance d’obtenir {thing}${NNBSP}?`,
    'prob.likely.prompt.die': `Tu lances le dé une fois. Quelle est la chance d’obtenir {event}${NNBSP}?`,
    'prob.likely.prompt.compare': `{device, select, urn {Voici deux sacs, d’abord A, puis B. Tu tires une boule sans regarder.} other {Voici deux roues de la chance, d’abord A, puis B. Tu fais tourner la roue une fois.}} Où la chance d’obtenir {thing} est-elle plus grande${NNBSP}?`,
    'prob.likely.prompt.memory.die': `{name} a obtenu {times} fois de suite un {outcome}. Quelle est la chance d’obtenir un {outcome} au prochain lancer${NNBSP}?`,
    'prob.likely.prompt.memory.coin': `{name} a lancé une pièce {times} fois et a obtenu {side, select, h {face} other {pile}} chaque fois. Quelle est la chance d’obtenir {side, select, h {face} other {pile}} au prochain lancer${NNBSP}?`,
    'prob.likely.option.a': '{device, select, urn {Avec le sac A} other {Avec la roue A}}',
    'prob.likely.option.b': '{device, select, urn {Avec le sac B} other {Avec la roue B}}',
    'prob.likely.option.same': 'Pareil pour les deux',
    'prob.likely.option.less.die': 'Moins probable qu’avant',
    'prob.likely.option.same.die': 'Aussi probable qu’avant',
    'prob.likely.option.more.die': 'Plus probable qu’avant',
    'prob.likely.option.less.coin': 'Moins probable qu’avant',
    'prob.likely.option.same.coin': 'Aussi probable qu’avant',
    'prob.likely.option.more.coin': 'Plus probable qu’avant',
    'prob.likely.step.count.urn':
      'Il y a {total} boules dans le sac. {f, plural, =0 {Aucune n’est {adj}.} one {Une d’entre elles est {adj}.} other {# d’entre elles sont {adj}.}}',
    'prob.likely.step.count.spinner':
      'La roue a {total} secteurs égaux. {f, plural, =0 {Aucun n’est {adj}.} one {Un d’entre eux est {adj}.} other {# d’entre eux sont {adj}.}}',
    'prob.likely.step.die': `Un dé montre 1, 2, 3, 4, 5 ou 6. {f, plural, =0 {Aucun de ces nombres ne convient.} one {Un seul convient${NBSP}: {list}.} other {Ceux-ci conviennent${NBSP}: {list}.}}`,
    'prob.likely.step.verdict': `{verdict, select, impossible {Il n’y a aucune possibilité${NBSP}: c’est impossible.} certain {Les {total} possibilités conviennent toutes${NBSP}: c’est certain.} likely {{f} sur {total} conviennent, plus de la moitié${NBSP}: c’est probable.} unlikely {{f, plural, one {# sur {total} convient} other {# sur {total} conviennent}}, moins de la moitié${NBSP}: c’est peu probable.} other {{f, plural, one {# sur {total} convient} other {# sur {total} conviennent}}, mais pas toutes${NBSP}: c’est possible.}}`,
    'prob.likely.step.share': `{device, select, urn {Sac} other {Roue}} {name}${NBSP}: {f, plural, one {# sur {total} est {adj}} other {# sur {total} sont {adj}}}, c’est la part {p}.`,
    'prob.likely.step.common': `Avec le même dénominateur, la comparaison est facile${NBSP}: {a} et {b}.`,
    'prob.likely.step.better':
      '{better, select, a {La part est plus grande avec A. La chance y est plus grande.} b {La part est plus grande avec B. La chance y est plus grande.} other {Les parts sont égales. La chance est la même pour les deux.}}',
    'prob.likely.step.memory':
      '{device, select, die {Un dé} other {Une pièce}} n’a pas de mémoire. Chaque lancer est nouveau et ne dépend pas des lancers d’avant.',
    'prob.likely.step.memory.die':
      'La probabilité d’obtenir un {outcome} reste {p} à chaque lancer. Elle est la même qu’avant.',
    'prob.likely.step.memory.coin':
      'La probabilité d’obtenir {side, select, h {face} other {pile}} reste {p} à chaque lancer. Elle est la même qu’avant.',
    'prob.likely.hint.words': `Est-ce que ça peut arriver${NNBSP}? Est-ce que ça doit arriver${NNBSP}?`,
    'prob.likely.hint.likely': `Est-ce plus ou moins que la moitié${NNBSP}?`,
    'prob.likely.hint.count.urn': 'Compte les boules {adj} et toutes les boules.',
    'prob.likely.hint.count.spinner': 'Compte les secteurs {adj} et tous les secteurs.',
    'prob.likely.hint.die': `Quels nombres de 1 à 6 conviennent${NNBSP}?`,
    'prob.likely.hint.share': 'Compare la part, pas seulement le nombre.',
    'prob.likely.hint.fractions': `Écris les deux parts sous forme de fraction${NBSP}: {a} et {b}.`,
    'prob.likely.hint.memory': `Est-ce que {device, select, die {le dé} other {la pièce}} sait ce qui est sorti avant${NNBSP}?`,
    'prob.likely.hint.single': `Quelle est la chance pour un seul {device, select, die {lancer de dé} other {lancer de pièce}}${NNBSP}?`,
    'prob.likely.feedback.possible-as-certain': `Presque tout convient, mais pas tout${NBSP}: {other, plural, one {une issue ne convient pas} other {# issues ne conviennent pas}}. Ça peut donc aussi se passer autrement. C’est certain seulement si tout convient.`,
    'prob.likely.feedback.more-balls-better': `Avec {name}, il y en a plus qui conviennent, mais aussi {other} autres. Compare la part${NBSP}: avec {name}, elle n’est que de {p}.`,
    'prob.likely.feedback.due-outcome':
      '{device, select, die {Le dé} other {La pièce}} ne compense rien. Chaque lancer est nouveau, la chance reste la même.',
    'prob.likely.lesson.explain': `Sur cette roue, 7 secteurs sur 8 sont de couleur unie. De couleur unie, c’est très probable, mais pas certain${NBSP}: l’aiguille peut aussi s’arrêter sur le secteur à rayures. Impossible veut dire${NBSP}: ça ne peut jamais arriver. Certain veut dire${NBSP}: ça arrive toujours.`,
    'prob.likely.lesson.share': `Dans ce sac, il y a 4 boules de couleur unie, dans un autre seulement 3. Pourtant, la chance est plus petite ici${NBSP}: il y a aussi 6 boules à rayures. C’est la part qui compte${NBSP}: 4 sur 10 contre 3 sur 4.`,
    'prob.likely.lesson.practice': `À toi${NBSP}: impossible, possible ou certain${NNBSP}?`,

    'prob.count.label.corner': 'N°',
    'prob.count.label.outfit.a': 'T-shirt {i}',
    'prob.count.label.outfit.b': 'Pantalon {i}',
    'prob.count.label.meal.a': 'Plat {i}',
    'prob.count.label.meal.b': 'Dessert {i}',
    'prob.count.label.card.a': 'Carte {i}',
    'prob.count.label.card.b': 'Enveloppe {i}',
    'prob.count.prompt.two.outfit': `Pour la course d’école, tu as {a} t-shirts et {b} pantalons. Combien de combinaisons différentes d’un t-shirt et d’un pantalon y a-t-il${NNBSP}?`,
    'prob.count.prompt.two.meal': `Au camp, on peut choisir entre {a} plats principaux et {b} desserts. Combien de menus différents avec un plat principal et un dessert y a-t-il${NNBSP}?`,
    'prob.count.prompt.two.card': `Pour une invitation, tu choisis une carte parmi {a} et une enveloppe parmi {b}. Combien de possibilités y a-t-il${NNBSP}?`,
    'prob.count.prompt.three.outfit': `Tu as {a} t-shirts, {b} pantalons et {c} bonnets. Combien de combinaisons différentes d’un t-shirt, d’un pantalon et d’un bonnet y a-t-il${NNBSP}?`,
    'prob.count.prompt.three.menu': `Un menu comprend une entrée, un plat principal et un dessert. On a le choix entre {a} entrées, {b} plats principaux et {c} desserts. Combien de menus différents y a-t-il${NNBSP}?`,
    'prob.count.prompt.three.sandwich': `Pour un sandwich, tu choisis un pain parmi {a}, une garniture parmi {b} et une sauce parmi {c}. Combien de sandwichs différents y a-t-il${NNBSP}?`,
    'prob.count.names': '{first} et {last}',
    'prob.count.prompt.arrange.books': `Tu ranges {n} livres différents côte à côte sur l’étagère. De combien de façons peux-tu le faire${NNBSP}?`,
    'prob.count.prompt.arrange.photo': `{names} se mettent en rang pour une photo. Combien d’ordres différents y a-t-il${NNBSP}?`,
    'prob.count.prompt.arrange.talks': `{names} font chacun un exposé, l’un après l’autre. Combien d’ordres différents y a-t-il${NNBSP}?`,
    'prob.count.prompt.code': `Un cadenas à code a un code de {k} chiffres. Il n’utilise que les chiffres {digits}. {repeat, select, yes {Un chiffre peut revenir plusieurs fois.} other {Chaque chiffre apparaît au plus une fois.}} Combien de codes y a-t-il${NNBSP}?`,
    'prob.count.prompt.pairs.hands': `{n} enfants se saluent. Chacun serre une fois la main de chaque autre. Combien de poignées de main cela fait-il${NNBSP}?`,
    'prob.count.prompt.pairs.match': `Au tennis de table, chacun des {n} enfants joue exactement une fois contre chaque autre. Combien de matchs y a-t-il${NNBSP}?`,
    'prob.count.prompt.pairs.duo': `Parmi {n} enfants, deux doivent s’occuper ensemble d’un poste à la journée sportive. Combien de groupes de deux différents y a-t-il${NNBSP}?`,
    'prob.count.prompt.pairs.roles': `Parmi {n} enfants, on élit une ou un délégué de classe et une personne suppléante. Combien de possibilités y a-t-il${NNBSP}?`,
    'prob.count.prompt.pairs.reading': `Parmi {n} enfants, on tire au sort qui lit en premier et qui lit en deuxième. Combien de possibilités y a-t-il${NNBSP}?`,
    'prob.count.step.two.outfit':
      'Chacun des {a} t-shirts va avec les {b} pantalons. Le tableau montre chaque combinaison une fois.',
    'prob.count.step.two.meal':
      'Chacun des {a} plats principaux va avec les {b} desserts. Le tableau montre chaque menu une fois.',
    'prob.count.step.two.card':
      'Chacune des {a} cartes va avec les {b} enveloppes. Le tableau montre chaque possibilité une fois.',
    'prob.count.step.product': `Possibilités${NBSP}: {eq}`,
    'prob.count.step.three.outfit':
      'T-shirt et pantalon donnent {ab} combinaisons. Chacune va avec les {c} bonnets.',
    'prob.count.step.three.menu':
      'Entrée et plat principal donnent {ab} possibilités. Chacune va avec les {c} desserts.',
    'prob.count.step.three.sandwich':
      'Pain et garniture donnent {ab} possibilités. Chacune va avec les {c} sauces.',
    'prob.count.step.places':
      'Pour la première place, il y a {n} possibilités, pour la deuxième il n’en reste que {second}, et ainsi de suite jusqu’à la dernière place.',
    'prob.count.step.code.repeat':
      'Pour chaque position, il y a {m} chiffres, même pour les suivantes.',
    'prob.count.step.code.once':
      'Pour la première position, il y a {m} chiffres. Pour la deuxième, il en reste {second}, car un chiffre est déjà utilisé.',
    'prob.count.step.ordered.roles': `Pour le premier rôle, il y a {n} enfants, pour le deuxième il en reste {second}. L’ordre compte${NBSP}: Ana déléguée et Ben suppléant, ce n’est pas la même chose que l’inverse.`,
    'prob.count.step.ordered.reading':
      'Pour la première place, il y a {n} enfants, pour la deuxième il en reste {second}. L’ordre compte.',
    'prob.count.step.each': `Chacun des {n} enfants a {second} partenaires${NBSP}: {eq}. Mais ainsi, chaque paire est comptée deux fois.`,
    'prob.count.step.twice': `Ana avec Ben, c’est la même paire que Ben avec Ana${NBSP}: {eq}`,
    'prob.count.hint.each': `Prends le premier choix. Avec combien d’autres va-t-il${NNBSP}?`,
    'prob.count.hint.multiply': `Chaque choix va avec chaque autre${NBSP}: multiplie.`,
    'prob.count.hint.first': `Combien de possibilités y a-t-il pour la première place${NNBSP}? Il y en a {n}.`,
    'prob.count.hint.gone': 'Qui a déjà une place n’est plus libre pour les places suivantes.',
    'prob.count.hint.first-digit': 'Pour la première position, il y a {m} chiffres.',
    'prob.count.hint.again': 'Chaque chiffre peut revenir.',
    'prob.count.hint.used': 'Un chiffre déjà utilisé n’est plus disponible.',
    'prob.count.hint.roles': `L’ordre compte-t-il${NNBSP}? «${NNBSP}Ana, puis Ben${NNBSP}», est-ce la même chose que «${NNBSP}Ben, puis Ana${NNBSP}»${NNBSP}?`,
    'prob.count.hint.list': `Écris les paires pour trois enfants${NBSP}: Ana–Ben, Ana–Cla, Ben–Cla.`,
    'prob.count.hint.same-pair': 'Ana–Ben et Ben–Ana sont la même paire.',
    'prob.count.feedback.added': `Tu as additionné les nombres. Mais chaque choix va avec chaque autre${NBSP}: le tableau a une case pour chaque combinaison. Multiplie.`,
    'prob.count.feedback.repeats-allowed': `Tu as calculé comme si une chose pouvait revenir deux fois. Ce qui a déjà une place n’est plus libre${NBSP}: il reste chaque fois une possibilité de moins.`,
    'prob.count.feedback.order-ignored': `Ici, l’ordre compte${NBSP}: {x} et {y} sont des codes différents. Tu ne dois pas diviser par 2.`,
    'prob.count.feedback.order-ignored.roles': `Ici, l’ordre compte${NBSP}: passer en premier, ce n’est pas la même chose que passer en deuxième. Tu ne dois pas diviser par 2.`,
    'prob.count.feedback.pairs-twice': `Tu as compté chaque paire deux fois${NBSP}: Ana–Ben, c’est la même paire que Ben–Ana. Divise par 2.`,
    'prob.count.lesson.explain': `Tu as 3 t-shirts et 4 pantalons. Écris les t-shirts les uns sous les autres et les pantalons côte à côte. Chaque case du tableau est une combinaison${NBSP}: 3 lignes fois 4 colonnes.`,
    'prob.count.lesson.places': `Trois livres en rang${NBSP}: pour la première place, tu as 3 livres, puis 2, puis il n’en reste qu’un. {eq}`,
    'prob.count.lesson.practice': `À toi${NBSP}: combien de possibilités y a-t-il${NNBSP}?`,

    'prob.laplace.not.urn': 'une boule qui n’est pas {adj}',
    'prob.laplace.not.spinner': 'un secteur qui n’est pas {adj}',
    'prob.laplace.prompt.die': `Tu lances le dé une fois. Quelle est la probabilité d’obtenir {event}${NNBSP}? Donne-la sous forme de fraction irréductible.`,
    'prob.laplace.prompt.urn': `{contents} Tu tires une boule sans regarder. Quelle est la probabilité de tirer {event}${NNBSP}?`,
    'prob.laplace.prompt.spinner': `{contents} Tu fais tourner la roue une fois. Quelle est la probabilité d’obtenir {event}${NNBSP}?`,
    'prob.laplace.prompt.sum': `Tu lances deux dés et tu additionnes les points. Quelle est la probabilité d’obtenir {event}${NNBSP}?`,
    'prob.laplace.step.die': `Un dé a 6 issues également probables${NBSP}: de 1 à 6.`,
    'prob.laplace.step.favourable.list': `{f, plural, one {L’issue favorable est} other {Les # issues favorables sont}}${NBSP}: {list}.`,
    'prob.laplace.step.possible.urn':
      'Chacune des {total} boules a la même chance. Il y a {total} issues possibles.',
    'prob.laplace.step.possible.spinner':
      'Les {total} secteurs sont égaux. Il y a {total} issues possibles.',
    'prob.laplace.step.favourable.urn':
      '{f, plural, one {# boule {adj} est favorable.} other {# boules {adj} sont favorables.}}',
    'prob.laplace.step.favourable.spinner':
      '{f, plural, one {# secteur {adj} est favorable.} other {# secteurs {adj} sont favorables.}}',
    'prob.laplace.step.not': `{device, select, urn {{x, plural, one {# boule est} other {# boules sont}} {adj}. Toutes les autres sont favorables} other {{x, plural, one {# secteur est} other {# secteurs sont}} {adj}. Tous les autres sont favorables}}${NBSP}: {eq}.`,
    'prob.laplace.step.table':
      'Deux dés donnent {eq} paires également probables. Le tableau montre chaque paire une fois.',
    'prob.laplace.step.cells':
      '{f, plural, one {# case du tableau est favorable à {event}.} other {# cases du tableau sont favorables à {event}.}}',
    'prob.laplace.step.result': `P = favorables${NBSP}: possibles = {eq}`,
    'prob.laplace.step.result.spoken': `La probabilité, c’est favorables divisé par possibles${NBSP}: {eq}.`,
    'prob.laplace.hint.rule': `Probabilité = issues favorables${NBSP}: issues possibles.`,
    'prob.laplace.hint.possible': `Il y a {total} issues possibles. Combien sont favorables${NNBSP}?`,
    'prob.laplace.hint.not': 'Compte tout ce qui n’est pas {adj}. Il y en a {total} en tout.',
    'prob.laplace.hint.table': `Imagine le tableau de 6 fois 6 cases. Dans combien de cases ça convient${NNBSP}?`,
    'prob.laplace.feedback.odds': `Tu as calculé favorables divisé par défavorables. En bas de la fraction, il y a les {total} issues${NBSP}: {p}.`,
    'prob.laplace.feedback.inverted': `La fraction est à l’envers. Une probabilité n’est jamais plus grande que 1${NBSP}: en haut les issues favorables, en bas toutes.`,
    'prob.laplace.feedback.one-over-kinds':
      'Il n’y en a pas autant de chaque sorte. Plus de boules ou de secteurs d’une sorte la rendent plus probable. Compte-les.',
    'prob.laplace.feedback.complement-missed': `La question était${NBSP}: pas {adj}. Les issues favorables sont donc toutes les autres, {f} sur {total}.`,
    'prob.laplace.feedback.sums-equal':
      'Les sommes de 2 à 12 ne sont pas également probables. Le 7 apparaît dans 6 cases sur 36, le 2 dans une seule. Compte dans le tableau.',
    'prob.laplace.lesson.explain':
      'Dans le sac, il y a 5 boules, dont 2 de couleur unie. Si tu tires souvent et remets chaque fois la boule, environ 2 tirages sur 5 donnent une boule de couleur unie. La probabilité est {p}.',
    'prob.laplace.lesson.table':
      'Avec deux dés, le premier est en haut, le deuxième à gauche. Chaque case est une paire, et les {eq} paires sont toutes également probables. Dans la case, il y a la somme des points.',
    'prob.laplace.lesson.seven': `La somme 7 est dans 6 cases, la somme 2 dans une seule. Le 7 est le plus probable${NBSP}: {eq}.`,
    'prob.laplace.lesson.practice': `À toi${NBSP}: favorables divisé par possibles, puis simplifie.`,

    'prob.tree.event.twice': 'tirer deux fois une boule {adj}',
    'prob.tree.event.then': 'tirer d’abord une boule {x}, puis une boule {y}',
    'prob.tree.event.mixed': 'tirer une boule {x} et une boule {y}, dans n’importe quel ordre',
    'prob.tree.event.at-least': 'tirer au moins une boule {adj}',
    'prob.tree.prompt.coins': `Tu lances deux pièces. Quelle est la probabilité d’obtenir {event, select, hh {deux fois face} tt {deux fois pile} other {une fois face et une fois pile}}${NNBSP}?`,
    'prob.tree.prompt.coin-die': `Tu lances une pièce et un dé. Quelle est la probabilité que la pièce montre «${NNBSP}{side, select, h {face} other {pile}}${NNBSP}» et que tu obtiennes {event} avec le dé${NNBSP}?`,
    'prob.tree.prompt.urn': `{contents} Tu tires deux fois une boule{replace, select, yes { et tu la remets chaque fois} other {, sans la remettre}}. Quelle est la probabilité de {event}${NNBSP}?`,
    'prob.tree.step.first': `1er tirage${NBSP}: {x} avec {px}, {y} avec {py}.`,
    'prob.tree.step.back': `La boule est remise${NBSP}: au 2e tirage, les {total} boules sont de nouveau toutes dans le sac.`,
    'prob.tree.step.gone':
      'Sans remise, la première boule manque au 2e tirage. Après une boule {adj}, il reste {left} boules dans le sac.',
    'prob.tree.step.path': `Chemin {x} – {y}${NBSP}: {eq}`,
    'prob.tree.step.add': `On additionne les chemins qui mènent au même événement${NBSP}: {eq}`,
    'prob.tree.step.complement': `Le contraire de «${NNBSP}au moins une boule {x}${NNBSP}» est «${NNBSP}deux boules {y}${NNBSP}».`,
    'prob.tree.step.subtract': `Soustraire de 1${NBSP}: {eq}`,
    'prob.tree.step.result': 'P = {eq}',
    'prob.tree.step.result.spoken': 'La probabilité est {eq}.',
    'prob.tree.step.coins': `Chaque pièce montre {side, select, h {face} other {pile}} avec 1/2. On multiplie le long du chemin${NBSP}: {eq}.`,
    'prob.tree.step.coins.spoken': `Chaque pièce montre {side, select, h {face} other {pile}} avec un demi. On multiplie le long du chemin${NBSP}: {eq}.`,
    'prob.tree.step.coins.paths': `Deux chemins conviennent${NBSP}: face – pile et pile – face. Chaque chemin a {eq}.`,
    'prob.tree.step.coin-die': `La pièce montre {side, select, h {face} other {pile}} avec 1/2. Le dé convient dans {f} cas sur 6${NBSP}: {p}.`,
    'prob.tree.step.coin-die.spoken': `La pièce montre {side, select, h {face} other {pile}} avec un demi. Le dé convient dans {f} cas sur 6${NBSP}: {p}.`,
    'prob.tree.step.multiply': `On multiplie le long du chemin${NBSP}: {eq}`,
    'prob.tree.hint.draw': `Dessine un arbre${NBSP}: d’abord la 1re étape, puis la 2e au bout de chaque branche.`,
    'prob.tree.hint.multiply': 'Le long d’un chemin, on multiplie.',
    'prob.tree.hint.gone': `Au 2e tirage, il manque une boule${NBSP}: une de moins en bas de la fraction.`,
    'prob.tree.hint.paths': `Quels chemins mènent à l’événement${NNBSP}? Il y en a deux.`,
    'prob.tree.hint.add': 'Multiplie le long de chaque chemin, puis additionne les chemins.',
    'prob.tree.hint.complement': 'Calcule d’abord la probabilité de deux boules {adj}.',
    'prob.tree.feedback.with-replacement':
      'La première boule n’a pas été remise. Au 2e tirage, il ne reste que {left} boules dans le sac, et il en manque une de sa sorte.',
    'prob.tree.feedback.denominator-kept':
      'Tu as enlevé une boule qui convient, mais pas du total des boules. Après le 1er tirage, il ne reste que {left} boules dans le sac.',
    'prob.tree.feedback.added-along-path': `Le long d’un chemin, on multiplie, on n’additionne pas${NBSP}: «${NNBSP}de ces cas, encore une partie${NNBSP}» est un produit.`,
    'prob.tree.feedback.one-path': `Il y a deux chemins vers cet événement${NBSP}: l’ordre ne compte pas. Calcule les deux et additionne-les.`,
    'prob.tree.feedback.multiplied-across':
      'Des chemins différents s’additionnent, ils ne se multiplient pas. On multiplie seulement le long d’un chemin.',
    'prob.tree.lesson.explain': `Dans le sac, il y a 3 boules de couleur unie et 2 boules à rayures. Dans 3/5 des cas, la première boule est de couleur unie. Ensuite, il reste 2 boules de couleur unie sur 4. Parmi ces 3/5, la deuxième boule est donc encore de couleur unie dans 2/4 des cas${NBSP}: {eq}.`,
    'prob.tree.lesson.explain.spoken': `Dans le sac, il y a 3 boules de couleur unie et 2 boules à rayures. Dans trois cinquièmes des cas, la première boule est de couleur unie. Ensuite, il reste 2 boules de couleur unie sur 4. Parmi ces trois cinquièmes, la deuxième boule est donc encore de couleur unie dans deux quarts des cas${NBSP}: {eq}.`,
    'prob.tree.lesson.add':
      'Si plusieurs chemins mènent au même événement, on additionne leurs probabilités. Tous les chemins ensemble donnent exactement 1.',
    'prob.tree.lesson.practice': `À toi${NBSP}: multiplie le long du chemin.`,

    'prob.chance.summary.h-words': 'Impossible, possible, certain',
    'prob.chance.summary.words': `Un événement est impossible s’il ne peut jamais arriver, et certain s’il arrive toujours. Entre les deux, il est possible${NBSP}: probable si plus de la moitié des issues également probables conviennent. Pour comparer, c’est la part qui compte, pas le nombre.`,
    'prob.chance.summary.spinner': `6 secteurs sur 8 sont de couleur unie${NBSP}: de couleur unie, c’est probable, mais pas certain.`,
    'prob.chance.summary.h-count': 'Compter les possibilités',
    'prob.chance.summary.count': `Si chacune de a possibilités va avec chacune de b, il y a a · b combinaisons (3 t-shirts, 4 pantalons). n objets en rang${NBSP}: n · (n − 1) · … · 1. Paires où l’ordre ne compte pas${NBSP}: n · (n − 1)${NBSP}: 2.`,
    'prob.chance.summary.count.spoken': `Si chacune de a possibilités va avec chacune de b, il y a a fois b combinaisons. n objets en rang${NBSP}: n fois n moins 1, et ainsi de suite jusqu’à 1. Paires où l’ordre ne compte pas${NBSP}: n fois n moins 1, divisé par 2.`,
    'prob.chance.summary.h-laplace': 'La probabilité comme fraction',
    'prob.chance.summary.laplace': `Si toutes les issues sont également probables, alors P = issues favorables${NBSP}: issues possibles. 2 boules de couleur unie sur 5${NBSP}:`,
    'prob.chance.summary.complement': `Événement contraire${NBSP}: P(non E) = 1 − P(E). Pas de couleur unie${NBSP}:`,
    'prob.chance.summary.complement.spoken': `Événement contraire${NBSP}: la probabilité de «${NNBSP}non E${NNBSP}» est 1 moins la probabilité de E.`,
    'prob.chance.summary.dice': `Deux dés${NBSP}: 36 cases également probables. La somme 7 est dans 6 d’entre elles${NBSP}: {eq}.`,
    'prob.chance.summary.h-tree': 'Arbre de probabilités',
    'prob.chance.summary.tree': `En deux étapes${NBSP}: on multiplie le long d’un chemin, on additionne les chemins différents qui mènent au même événement. Sans remise, les fractions changent au 2e tirage.`,
    'prob.chance.summary.word.experiment': 'Expérience aléatoire',
    'prob.chance.summary.meaning.experiment':
      'On ne peut pas prévoir le résultat, mais on connaît les issues possibles.',
    'prob.chance.summary.word.outcome': 'Issue',
    'prob.chance.summary.meaning.outcome': 'Ce qui peut sortir, par exemple un 4 au dé.',
    'prob.chance.summary.word.event': 'Événement',
    'prob.chance.summary.meaning.event': `Plusieurs issues ensemble, par exemple «${NNBSP}un nombre pair${NNBSP}».`,
    'prob.chance.summary.word.probability': 'Probabilité',
    'prob.chance.summary.meaning.probability': 'Un nombre de 0 (impossible) à 1 (certain).',
    'prob.chance.summary.word.complement': 'Événement contraire',
    'prob.chance.summary.meaning.complement': 'Tout ce qui ne fait pas partie de l’événement.',
    'prob.chance.summary.word.replacement': 'sans remise',
    'prob.chance.summary.meaning.replacement': 'La boule tirée reste dehors.',

    'prob.chance.use.lots.who': 'Une classe',
    'prob.chance.use.lots.said': `Qui présente en premier est tiré au sort${NBSP}: 22 noms sur des billets dans un sac. Chaque enfant a la même chance, {p}.`,
    'prob.chance.use.lock.who': 'Une élève avec un cadenas de vélo',
    'prob.chance.use.lock.said': `Son cadenas a 3 molettes de 10 chiffres chacune${NBSP}: {eq} codes. Deviner n’en vaut pas la peine.`,
    'prob.chance.use.lock.wheels': 'Molettes',
    'prob.chance.use.lock.codes': 'Codes',
    'prob.chance.use.weather.who': 'Une famille avant une randonnée',
    'prob.chance.use.weather.said': `La météo annonce 30${NNBSP}% de probabilité de pluie, donc {p}. La pluie est plutôt peu probable, mais possible${NBSP}: on prend la veste de pluie.`,
    'prob.chance.use.lab.who': 'Une laborantine CFC, orientation biologie',
    'prob.chance.use.lab.said': `Pour un croisement Aa fois Aa, elle prévoit les caractères avec le tableau${NBSP}: aa apparaît dans une des 4 cases également probables, donc {p}.`,
    'prob.chance.use.checks.who': 'Un mécanicien de production CFC',
    'prob.chance.use.checks.said':
      'Deux contrôles l’un après l’autre ratent chacun, par exemple, 1 défaut sur 10. Un défaut échappe aux deux seulement avec {eq}.',
    'prob.chance.use.later.who': 'Plus tard à l’école',
    'prob.chance.use.later.said':
      'Au gymnase et en maturité professionnelle, on continue avec la statistique, l’espérance et la loi binomiale. La génétique et les risques du quotidien reposent aussi sur les probabilités.',
  },
  'it-CH': {
    'prob.adj': '{tone, select, a {a tinta unita} b {a righe} c {a puntini} other {a quadretti}}',
    'prob.adj.e': '{tone, select, a {a tinta unita} b {a righe} c {a puntini} other {a quadretti}}',
    'prob.adj.es':
      '{tone, select, a {a tinta unita} b {a righe} c {a puntini} other {a quadretti}}',
    'prob.adj.en':
      '{tone, select, a {a tinta unita} b {a righe} c {a puntini} other {a quadretti}}',
    'prob.one.urn': 'una pallina {adj}',
    'prob.one.spinner': 'un settore {adj}',
    'prob.many.urn': '{count} {count, plural, one {pallina} other {palline}} {adj}',
    'prob.many.spinner': '{count} {count, plural, one {settore} other {settori}} {adj}',
    'prob.and2': '{a} e {b}',
    'prob.and3': '{a}, {b} e {c}',
    'prob.contents.urn': 'Nel sacchetto ci sono {list}.',
    'prob.contents.spinner': 'La ruota della fortuna ha {total} settori uguali: {list}.',
    'prob.die.face': 'un {k}',
    'prob.die.below': 'un numero minore di {k}',
    'prob.die.above': 'un numero maggiore di {k}',
    'prob.die.even': 'un numero pari',
    'prob.die.odd': 'un numero dispari',
    'prob.die.three': 'un numero divisibile per 3',
    'prob.sum.sum': 'una somma di {s}',
    'prob.sum.double': 'un doppio (due volte lo stesso numero)',
    'prob.sum.atLeast': 'una somma di almeno {s}',
    'prob.word.impossible': 'impossibile',
    'prob.word.possible': 'possibile',
    'prob.word.certain': 'certo',
    'prob.word.unlikely': 'poco probabile',
    'prob.word.likely': 'probabile',

    'prob.likely.prompt.urn':
      '{contents} Estrai una pallina senza guardare. Quanto è probabile estrarre {thing}?',
    'prob.likely.prompt.spinner':
      '{contents} Giri la ruota una volta. Quanto è probabile ottenere {thing}?',
    'prob.likely.prompt.die': 'Lanci il dado una volta. Quanto è probabile ottenere {event}?',
    'prob.likely.prompt.compare':
      '{device, select, urn {Ecco due sacchetti, prima A, poi B. Estrai una pallina senza guardare.} other {Ecco due ruote della fortuna, prima A, poi B. Giri la ruota una volta.}} Dove è maggiore la probabilità di ottenere {thing}?',
    'prob.likely.prompt.memory.die':
      '{name} ha ottenuto {times} volte di fila un {outcome}. Quanto è probabile un {outcome} al prossimo lancio?',
    'prob.likely.prompt.memory.coin':
      '{name} ha lanciato una moneta {times} volte e ha ottenuto ogni volta {side, select, h {testa} other {croce}}. Quanto è probabile {side, select, h {testa} other {croce}} al prossimo lancio?',
    'prob.likely.option.a': '{device, select, urn {Nel sacchetto A} other {Nella ruota A}}',
    'prob.likely.option.b': '{device, select, urn {Nel sacchetto B} other {Nella ruota B}}',
    'prob.likely.option.same': 'Uguale per tutti e due',
    'prob.likely.option.less.die': 'Meno probabile di prima',
    'prob.likely.option.same.die': 'Probabile come prima',
    'prob.likely.option.more.die': 'Più probabile di prima',
    'prob.likely.option.less.coin': 'Meno probabile di prima',
    'prob.likely.option.same.coin': 'Probabile come prima',
    'prob.likely.option.more.coin': 'Più probabile di prima',
    'prob.likely.step.count.urn':
      'Nel sacchetto ci sono {total} palline. {f, plural, =0 {Nessuna è {adj}.} one {Una è {adj}.} other {# sono {adj}.}}',
    'prob.likely.step.count.spinner':
      'La ruota ha {total} settori uguali. {f, plural, =0 {Nessuno è {adj}.} one {Uno è {adj}.} other {# sono {adj}.}}',
    'prob.likely.step.die':
      'Un dado mostra 1, 2, 3, 4, 5 o 6. {f, plural, =0 {Nessuno di questi numeri va bene.} one {Va bene solo: {list}.} other {Vanno bene: {list}.}}',
    'prob.likely.step.verdict':
      '{verdict, select, impossible {Non c’è nessuna possibilità: è impossibile.} certain {Tutte le {total} possibilità vanno bene: è certo.} likely {{f} su {total} vanno bene, più della metà: è probabile.} unlikely {{f, plural, one {# su {total} va bene} other {# su {total} vanno bene}}, meno della metà: è poco probabile.} other {{f, plural, one {# su {total} va bene} other {# su {total} vanno bene}}, ma non tutte: è possibile.}}',
    'prob.likely.step.share':
      '{device, select, urn {Sacchetto} other {Ruota}} {name}: {f, plural, one {# su {total} è {adj}} other {# su {total} sono {adj}}}, la parte è {p}.',
    'prob.likely.step.common': 'Con lo stesso denominatore il confronto è facile: {a} e {b}.',
    'prob.likely.step.better':
      '{better, select, a {La parte è maggiore in A. Lì la probabilità è maggiore.} b {La parte è maggiore in B. Lì la probabilità è maggiore.} other {Le parti sono uguali. La probabilità è la stessa per tutti e due.}}',
    'prob.likely.step.memory':
      '{device, select, die {Un dado} other {Una moneta}} non ha memoria. Ogni lancio è nuovo e non dipende dai lanci di prima.',
    'prob.likely.step.memory.die':
      'La probabilità di un {outcome} resta {p} a ogni lancio. È la stessa di prima.',
    'prob.likely.step.memory.coin':
      'La probabilità di {side, select, h {testa} other {croce}} resta {p} a ogni lancio. È la stessa di prima.',
    'prob.likely.hint.words': 'Può succedere? Deve succedere?',
    'prob.likely.hint.likely': 'È più o meno della metà?',
    'prob.likely.hint.count.urn': 'Conta le palline {adj} e tutte le palline.',
    'prob.likely.hint.count.spinner': 'Conta i settori {adj} e tutti i settori.',
    'prob.likely.hint.die': 'Quali numeri da 1 a 6 vanno bene?',
    'prob.likely.hint.share': 'Confronta la parte, non solo il numero.',
    'prob.likely.hint.fractions': 'Scrivi le due parti come frazione: {a} e {b}.',
    'prob.likely.hint.memory':
      '{device, select, die {Il dado} other {La moneta}} sa che cosa è uscito prima?',
    'prob.likely.hint.single':
      'Qual è la probabilità con un solo {device, select, die {lancio del dado} other {lancio della moneta}}?',
    'prob.likely.feedback.possible-as-certain':
      'Va bene quasi tutto, ma non tutto: {other, plural, one {un esito non va bene} other {# esiti non vanno bene}}. Quindi può anche andare diversamente. È certo solo se va bene tutto.',
    'prob.likely.feedback.more-balls-better':
      'In {name} ci sono più casi favorevoli, ma anche {other} altri casi. Confronta la parte: in {name} è solo {p}.',
    'prob.likely.feedback.due-outcome':
      '{device, select, die {Il dado} other {La moneta}} non compensa niente. Ogni lancio è nuovo, la probabilità resta la stessa.',
    'prob.likely.lesson.explain':
      'Su questa ruota 7 settori su 8 sono a tinta unita. A tinta unita è molto probabile, ma non certo: la lancetta può fermarsi anche sul settore a righe. Impossibile vuol dire: non può mai succedere. Certo vuol dire: succede sempre.',
    'prob.likely.lesson.share':
      'In questo sacchetto ci sono 4 palline a tinta unita, in un altro solo 3. Eppure qui la probabilità è minore: ci sono anche 6 palline a righe. Conta la parte: 4 su 10 contro 3 su 4.',
    'prob.likely.lesson.practice': 'Ora tocca a te: impossibile, possibile o certo?',

    'prob.count.label.corner': 'N.',
    'prob.count.label.outfit.a': 'Maglietta {i}',
    'prob.count.label.outfit.b': 'Pantaloni {i}',
    'prob.count.label.meal.a': 'Piatto {i}',
    'prob.count.label.meal.b': 'Dessert {i}',
    'prob.count.label.card.a': 'Biglietto {i}',
    'prob.count.label.card.b': 'Busta {i}',
    'prob.count.prompt.two.outfit':
      'Per la gita scolastica hai {a} magliette e {b} paia di pantaloni. Quante combinazioni diverse di una maglietta e di un paio di pantaloni ci sono?',
    'prob.count.prompt.two.meal':
      'In colonia si può scegliere tra {a} piatti principali e {b} dessert. Quanti menu diversi con un piatto principale e un dessert ci sono?',
    'prob.count.prompt.two.card':
      'Per un invito scegli uno di {a} biglietti e una di {b} buste. Quante possibilità ci sono?',
    'prob.count.prompt.three.outfit':
      'Hai {a} magliette, {b} paia di pantaloni e {c} berretti. Quante combinazioni diverse di una maglietta, un paio di pantaloni e un berretto ci sono?',
    'prob.count.prompt.three.menu':
      'Un menu ha un antipasto, un piatto principale e un dessert. Si può scegliere tra {a} antipasti, {b} piatti principali e {c} dessert. Quanti menu diversi ci sono?',
    'prob.count.prompt.three.sandwich':
      'Per un panino scegli uno di {a} tipi di pane, uno di {b} ripieni e una di {c} salse. Quanti panini diversi ci sono?',
    'prob.count.names': '{first} e {last}',
    'prob.count.prompt.arrange.books':
      'Metti {n} libri diversi uno accanto all’altro sullo scaffale. In quanti modi puoi farlo?',
    'prob.count.prompt.arrange.photo':
      '{names} si mettono in fila per una foto. Quanti ordini diversi ci sono?',
    'prob.count.prompt.arrange.talks':
      '{names} fanno ognuno una presentazione, uno dopo l’altro. Quanti ordini diversi ci sono?',
    'prob.count.prompt.code':
      'Un lucchetto a combinazione ha un codice di {k} cifre. Usa solo le cifre {digits}. {repeat, select, yes {Una cifra può comparire più volte.} other {Ogni cifra compare al massimo una volta.}} Quanti codici ci sono?',
    'prob.count.prompt.pairs.hands':
      '{n} bambini si salutano. Ognuno dà una volta la mano a ogni altro. Quante strette di mano sono?',
    'prob.count.prompt.pairs.match':
      'A ping-pong ognuno dei {n} bambini gioca esattamente una volta contro ogni altro. Quante partite ci sono?',
    'prob.count.prompt.pairs.duo':
      'Tra {n} bambini, due devono occuparsi insieme di una postazione alla giornata sportiva. Quanti gruppi di due diversi ci sono?',
    'prob.count.prompt.pairs.roles':
      'Tra {n} bambini si eleggono una o un rappresentante di classe e una persona supplente. Quante possibilità ci sono?',
    'prob.count.prompt.pairs.reading':
      'Tra {n} bambini si estrae a sorte chi legge per primo e chi per secondo. Quante possibilità ci sono?',
    'prob.count.step.two.outfit':
      'Con ognuna delle {a} magliette vanno bene tutti i {b} pantaloni. La tabella mostra ogni combinazione una volta.',
    'prob.count.step.two.meal':
      'Con ognuno dei {a} piatti principali vanno bene tutti i {b} dessert. La tabella mostra ogni menu una volta.',
    'prob.count.step.two.card':
      'Con ognuno dei {a} biglietti vanno bene tutte le {b} buste. La tabella mostra ogni possibilità una volta.',
    'prob.count.step.product': 'Possibilità: {eq}',
    'prob.count.step.three.outfit':
      'Maglietta e pantaloni danno {ab} combinazioni. Ognuna va bene con tutti i {c} berretti.',
    'prob.count.step.three.menu':
      'Antipasto e piatto principale danno {ab} possibilità. Ognuna va bene con tutti i {c} dessert.',
    'prob.count.step.three.sandwich':
      'Pane e ripieno danno {ab} possibilità. Ognuna va bene con tutte le {c} salse.',
    'prob.count.step.places':
      'Per il primo posto ci sono {n} possibilità, per il secondo ne restano solo {second}, e così via fino all’ultimo posto.',
    'prob.count.step.code.repeat': 'Per ogni posizione ci sono {m} cifre, anche per quelle dopo.',
    'prob.count.step.code.once':
      'Per la prima posizione ci sono {m} cifre. Per la seconda ne restano {second}, perché una è già usata.',
    'prob.count.step.ordered.roles':
      'Per il primo ruolo ci sono {n} bambini, per il secondo ne restano {second}. L’ordine conta: Ana rappresentante e Ben supplente è diverso dal contrario.',
    'prob.count.step.ordered.reading':
      'Per il primo posto ci sono {n} bambini, per il secondo ne restano {second}. L’ordine conta.',
    'prob.count.step.each':
      'Ognuno dei {n} bambini ha {second} compagni: {eq}. Così però ogni coppia è contata due volte.',
    'prob.count.step.twice': 'Ana con Ben è la stessa coppia di Ben con Ana: {eq}',
    'prob.count.hint.each': 'Prendi la prima scelta. Con quante altre si combina?',
    'prob.count.hint.multiply': 'Ogni scelta va bene con ogni altra: moltiplica.',
    'prob.count.hint.first': 'Quante possibilità ci sono per il primo posto? Sono {n}.',
    'prob.count.hint.gone': 'Chi ha già un posto non è più libero per i posti seguenti.',
    'prob.count.hint.first-digit': 'Per la prima posizione ci sono {m} cifre.',
    'prob.count.hint.again': 'Ogni cifra può comparire di nuovo.',
    'prob.count.hint.used': 'Una cifra già usata non si può più usare.',
    'prob.count.hint.roles': 'L’ordine conta? «Ana, poi Ben» è la stessa cosa di «Ben, poi Ana»?',
    'prob.count.hint.list': 'Scrivi le coppie per tre bambini: Ana–Ben, Ana–Cla, Ben–Cla.',
    'prob.count.hint.same-pair': 'Ana–Ben e Ben–Ana sono la stessa coppia.',
    'prob.count.feedback.added':
      'Hai addizionato i numeri. Ma ogni scelta va bene con ogni altra: la tabella ha una casella per ogni combinazione. Moltiplica.',
    'prob.count.feedback.repeats-allowed':
      'Hai calcolato come se qualcosa potesse comparire due volte. Chi ha già un posto non è più libero: ogni volta resta una possibilità in meno.',
    'prob.count.feedback.order-ignored':
      'Qui l’ordine conta: {x} e {y} sono codici diversi. Non devi dividere per 2.',
    'prob.count.feedback.order-ignored.roles':
      'Qui l’ordine conta: chi viene per primo non è come chi viene per secondo. Non devi dividere per 2.',
    'prob.count.feedback.pairs-twice':
      'Hai contato ogni coppia due volte: Ana–Ben è la stessa coppia di Ben–Ana. Dividi per 2.',
    'prob.count.lesson.explain':
      'Hai 3 magliette e 4 paia di pantaloni. Scrivi le magliette una sotto l’altra e i pantaloni uno accanto all’altro. Ogni casella della tabella è una combinazione: 3 righe per 4 colonne.',
    'prob.count.lesson.places':
      'Tre libri in fila: per il primo posto hai 3 libri, poi 2, poi solo 1. {eq}',
    'prob.count.lesson.practice': 'Ora tocca a te: quante possibilità ci sono?',

    'prob.laplace.not.urn': 'una pallina che non è {adj}',
    'prob.laplace.not.spinner': 'un settore che non è {adj}',
    'prob.laplace.prompt.die':
      'Lanci il dado una volta. Qual è la probabilità di ottenere {event}? Scrivila come frazione ridotta ai minimi termini.',
    'prob.laplace.prompt.urn':
      '{contents} Estrai una pallina senza guardare. Qual è la probabilità di estrarre {event}?',
    'prob.laplace.prompt.spinner':
      '{contents} Giri la ruota una volta. Qual è la probabilità di ottenere {event}?',
    'prob.laplace.prompt.sum':
      'Lanci due dadi e sommi i punti. Qual è la probabilità di ottenere {event}?',
    'prob.laplace.step.die': 'Un dado ha 6 esiti ugualmente probabili: da 1 a 6.',
    'prob.laplace.step.favourable.list':
      '{f, plural, one {Il caso favorevole è} other {I # casi favorevoli sono}}: {list}.',
    'prob.laplace.step.possible.urn':
      'Ognuna delle {total} palline ha la stessa probabilità. I casi possibili sono {total}.',
    'prob.laplace.step.possible.spinner':
      'I {total} settori sono uguali. I casi possibili sono {total}.',
    'prob.laplace.step.favourable.urn':
      '{f, plural, one {È favorevole # pallina {adj}.} other {Sono favorevoli # palline {adj}.}}',
    'prob.laplace.step.favourable.spinner':
      '{f, plural, one {È favorevole # settore {adj}.} other {Sono favorevoli # settori {adj}.}}',
    'prob.laplace.step.not':
      '{device, select, urn {{x, plural, one {# pallina è} other {# palline sono}}} other {{x, plural, one {# settore è} other {# settori sono}}}} {adj}. Sono favorevoli tutti gli altri casi: {eq}.',
    'prob.laplace.step.table':
      'Due dadi danno {eq} coppie ugualmente probabili. La tabella mostra ogni coppia una volta.',
    'prob.laplace.step.cells':
      '{f, plural, one {Per {event} è favorevole # casella della tabella.} other {Per {event} sono favorevoli # caselle della tabella.}}',
    'prob.laplace.step.result': 'P = favorevoli : possibili = {eq}',
    'prob.laplace.step.result.spoken': 'La probabilità è favorevoli diviso possibili: {eq}.',
    'prob.laplace.hint.rule': 'Probabilità = casi favorevoli : casi possibili.',
    'prob.laplace.hint.possible': 'Ci sono {total} casi possibili. Quanti sono favorevoli?',
    'prob.laplace.hint.not': 'Conta tutto ciò che non è {adj}. In tutto sono {total}.',
    'prob.laplace.hint.table':
      'Immagina la tabella con 6 per 6 caselle. In quante caselle va bene?',
    'prob.laplace.feedback.odds':
      'Hai calcolato favorevoli diviso sfavorevoli. Sotto nella frazione ci sono tutti i {total} casi: {p}.',
    'prob.laplace.feedback.inverted':
      'La frazione è capovolta. Una probabilità non è mai maggiore di 1: sopra i casi favorevoli, sotto tutti.',
    'prob.laplace.feedback.one-over-kinds':
      'Non ce ne sono tanti di ogni tipo. Più palline o settori di un tipo lo rendono più probabile. Contali.',
    'prob.laplace.feedback.complement-missed':
      'La domanda era: non {adj}. Sono quindi favorevoli tutti gli altri, {f} su {total}.',
    'prob.laplace.feedback.sums-equal':
      'Le somme da 2 a 12 non sono ugualmente probabili. Il 7 compare in 6 caselle su 36, il 2 solo in una. Conta nella tabella.',
    'prob.laplace.lesson.explain':
      'Nel sacchetto ci sono 5 palline, 2 delle quali a tinta unita. Se estrai spesso e rimetti ogni volta la pallina, circa 2 estrazioni su 5 danno una pallina a tinta unita. La probabilità è {p}.',
    'prob.laplace.lesson.table':
      'Con due dadi, il primo è in alto, il secondo a sinistra. Ogni casella è una coppia, e tutte le {eq} coppie sono ugualmente probabili. Nella casella c’è la somma dei punti.',
    'prob.laplace.lesson.seven':
      'La somma 7 è in 6 caselle, la somma 2 solo in una. Il 7 è il più probabile: {eq}.',
    'prob.laplace.lesson.practice': 'Ora tocca a te: favorevoli diviso possibili, poi riduci.',

    'prob.tree.event.twice': 'estrarre due volte una pallina {adj}',
    'prob.tree.event.then': 'estrarre prima una pallina {x} e poi una pallina {y}',
    'prob.tree.event.mixed': 'estrarre una pallina {x} e una pallina {y}, in qualsiasi ordine',
    'prob.tree.event.at-least': 'estrarre almeno una pallina {adj}',
    'prob.tree.prompt.coins':
      'Lanci due monete. Qual è la probabilità di ottenere {event, select, hh {due volte testa} tt {due volte croce} other {una volta testa e una volta croce}}?',
    'prob.tree.prompt.coin-die':
      'Lanci una moneta e un dado. Qual è la probabilità che la moneta mostri «{side, select, h {testa} other {croce}}» e che tu ottenga {event} con il dado?',
    'prob.tree.prompt.urn':
      '{contents} Estrai due volte una pallina{replace, select, yes { e la rimetti ogni volta} other {, senza rimetterla}}. Qual è la probabilità di {event}?',
    'prob.tree.step.first': '1ª estrazione: {x} con {px}, {y} con {py}.',
    'prob.tree.step.back':
      'La pallina viene rimessa: alla 2ª estrazione ci sono di nuovo tutte le {total} palline nel sacchetto.',
    'prob.tree.step.gone':
      'Senza reimmissione, alla 2ª estrazione manca la prima pallina. Dopo una pallina {adj}, nel sacchetto restano {left} palline.',
    'prob.tree.step.path': 'Percorso {x} – {y}: {eq}',
    'prob.tree.step.add': 'I percorsi verso lo stesso evento si sommano: {eq}',
    'prob.tree.step.complement': 'Il contrario di «almeno una pallina {x}» è «due palline {y}».',
    'prob.tree.step.subtract': 'Sottrarre da 1: {eq}',
    'prob.tree.step.result': 'P = {eq}',
    'prob.tree.step.result.spoken': 'La probabilità è {eq}.',
    'prob.tree.step.coins':
      'Ogni moneta mostra {side, select, h {testa} other {croce}} con 1/2. Lungo il percorso si moltiplica: {eq}.',
    'prob.tree.step.coins.spoken':
      'Ogni moneta mostra {side, select, h {testa} other {croce}} con un mezzo. Lungo il percorso si moltiplica: {eq}.',
    'prob.tree.step.coins.paths':
      'Vanno bene due percorsi: testa – croce e croce – testa. Ogni percorso ha {eq}.',
    'prob.tree.step.coin-die':
      'La moneta mostra {side, select, h {testa} other {croce}} con 1/2. Il dado va bene in {f} casi su 6: {p}.',
    'prob.tree.step.coin-die.spoken':
      'La moneta mostra {side, select, h {testa} other {croce}} con un mezzo. Il dado va bene in {f} casi su 6: {p}.',
    'prob.tree.step.multiply': 'Lungo il percorso si moltiplica: {eq}',
    'prob.tree.hint.draw':
      'Disegna un albero: prima il 1º passo, poi il 2º alla fine di ogni ramo.',
    'prob.tree.hint.multiply': 'Lungo un percorso si moltiplica.',
    'prob.tree.hint.gone':
      'Alla 2ª estrazione manca una pallina: sotto nella frazione una in meno.',
    'prob.tree.hint.paths': 'Quali percorsi portano all’evento? Sono due.',
    'prob.tree.hint.add': 'Moltiplica lungo ogni percorso e poi somma i percorsi.',
    'prob.tree.hint.complement': 'Calcola prima la probabilità di due palline {adj}.',
    'prob.tree.feedback.with-replacement':
      'La prima pallina non è stata rimessa. Alla 2ª estrazione nel sacchetto restano solo {left} palline, e ne manca una del suo tipo.',
    'prob.tree.feedback.denominator-kept':
      'Hai tolto una pallina che va bene, ma non dal totale delle palline. Dopo la 1ª estrazione nel sacchetto restano solo {left} palline.',
    'prob.tree.feedback.added-along-path':
      'Lungo un percorso si moltiplica, non si somma: «di questi casi, di nuovo una parte» è un prodotto.',
    'prob.tree.feedback.one-path':
      'Ci sono due percorsi verso questo evento: l’ordine non conta. Calcola tutti e due e sommali.',
    'prob.tree.feedback.multiplied-across':
      'Percorsi diversi si sommano, non si moltiplicano. Si moltiplica solo lungo un percorso.',
    'prob.tree.lesson.explain':
      'Nel sacchetto ci sono 3 palline a tinta unita e 2 a righe. Nei 3/5 dei casi la prima pallina è a tinta unita. Poi restano 2 palline a tinta unita su 4. Di quei 3/5, quindi, la seconda pallina è di nuovo a tinta unita nei 2/4 dei casi: {eq}.',
    'prob.tree.lesson.explain.spoken':
      'Nel sacchetto ci sono 3 palline a tinta unita e 2 a righe. Nei tre quinti dei casi la prima pallina è a tinta unita. Poi restano 2 palline a tinta unita su 4. Di quei tre quinti, quindi, la seconda pallina è di nuovo a tinta unita nei due quarti dei casi: {eq}.',
    'prob.tree.lesson.add':
      'Se più percorsi portano allo stesso evento, le loro probabilità si sommano. Tutti i percorsi insieme danno esattamente 1.',
    'prob.tree.lesson.practice': 'Ora tocca a te: moltiplica lungo il percorso.',

    'prob.chance.summary.h-words': 'Impossibile, possibile, certo',
    'prob.chance.summary.words':
      'Un evento è impossibile se non può mai succedere, e certo se succede sempre. In mezzo è possibile: probabile se va bene più della metà degli esiti ugualmente probabili. Per confrontare conta la parte, non il numero.',
    'prob.chance.summary.spinner':
      '6 settori su 8 sono a tinta unita: a tinta unita è probabile, ma non certo.',
    'prob.chance.summary.h-count': 'Contare le possibilità',
    'prob.chance.summary.count':
      'Se ognuna di a possibilità va bene con ognuna di b, ci sono a · b combinazioni (3 magliette, 4 pantaloni). n oggetti in fila: n · (n − 1) · … · 1. Coppie in cui l’ordine non conta: n · (n − 1) : 2.',
    'prob.chance.summary.count.spoken':
      'Se ognuna di a possibilità va bene con ognuna di b, ci sono a per b combinazioni. n oggetti in fila: n per n meno 1 e così via fino a 1. Coppie in cui l’ordine non conta: n per n meno 1, diviso 2.',
    'prob.chance.summary.h-laplace': 'La probabilità come frazione',
    'prob.chance.summary.laplace':
      'Se tutti gli esiti sono ugualmente probabili, vale: P = casi favorevoli : casi possibili. 2 palline a tinta unita su 5:',
    'prob.chance.summary.complement': 'Evento contrario: P(non E) = 1 − P(E). Non a tinta unita:',
    'prob.chance.summary.complement.spoken':
      'Evento contrario: la probabilità di «non E» è 1 meno la probabilità di E.',
    'prob.chance.summary.dice':
      'Due dadi: 36 caselle ugualmente probabili. La somma 7 è in 6 di esse: {eq}.',
    'prob.chance.summary.h-tree': 'Diagramma ad albero',
    'prob.chance.summary.tree':
      'In due passi: lungo un percorso si moltiplica, percorsi diversi verso lo stesso evento si sommano. Senza reimmissione, alla 2ª estrazione le frazioni cambiano.',
    'prob.chance.summary.word.experiment': 'Esperimento casuale',
    'prob.chance.summary.meaning.experiment':
      'Non si può prevedere il risultato, ma si conoscono gli esiti possibili.',
    'prob.chance.summary.word.outcome': 'Esito',
    'prob.chance.summary.meaning.outcome': 'Ciò che può uscire, per esempio un 4 con il dado.',
    'prob.chance.summary.word.event': 'Evento',
    'prob.chance.summary.meaning.event': 'Più esiti insieme, per esempio «un numero pari».',
    'prob.chance.summary.word.probability': 'Probabilità',
    'prob.chance.summary.meaning.probability': 'Un numero da 0 (impossibile) a 1 (certo).',
    'prob.chance.summary.word.complement': 'Evento contrario',
    'prob.chance.summary.meaning.complement': 'Tutto ciò che non fa parte dell’evento.',
    'prob.chance.summary.word.replacement': 'senza reimmissione',
    'prob.chance.summary.meaning.replacement': 'La pallina estratta resta fuori.',

    'prob.chance.use.lots.who': 'Una classe',
    'prob.chance.use.lots.said':
      'Chi presenta per primo viene estratto a sorte: 22 nomi su bigliettini in un sacchetto. Ogni bambino ha la stessa probabilità, {p}.',
    'prob.chance.use.lock.who': 'Un’allieva con un lucchetto per la bici',
    'prob.chance.use.lock.said':
      'Il suo lucchetto ha 3 rotelle con 10 cifre ciascuna: {eq} codici. Tirare a indovinare non conviene.',
    'prob.chance.use.lock.wheels': 'Rotelle',
    'prob.chance.use.lock.codes': 'Codici',
    'prob.chance.use.weather.who': 'Una famiglia prima di un’escursione',
    'prob.chance.use.weather.said':
      'Il meteo indica il 30% di probabilità di pioggia, cioè {p}. La pioggia è piuttosto poco probabile, ma possibile: la giacca impermeabile viene con noi.',
    'prob.chance.use.lab.who': 'Una laboratorista AFC, indirizzo biologia',
    'prob.chance.use.lab.said':
      'In un incrocio Aa per Aa si aspetta i caratteri secondo la tabella: aa compare in una delle 4 caselle ugualmente probabili, cioè {p}.',
    'prob.chance.use.checks.who': 'Un meccanico di produzione AFC',
    'prob.chance.use.checks.said':
      'Due controlli uno dopo l’altro non vedono ciascuno, per esempio, 1 difetto su 10. Un difetto sfugge a tutti e due solo con {eq}.',
    'prob.chance.use.later.who': 'Più avanti a scuola',
    'prob.chance.use.later.said':
      'Al liceo e alla maturità professionale si continua con la statistica, il valore atteso e la distribuzione binomiale. Anche la genetica e i rischi della vita quotidiana si basano sulla probabilità.',
  },
  en: {
    'prob.adj': '{tone, select, a {filled} b {striped} c {dotted} other {checked}}',
    'prob.adj.e': '{tone, select, a {filled} b {striped} c {dotted} other {checked}}',
    'prob.adj.es': '{tone, select, a {filled} b {striped} c {dotted} other {checked}}',
    'prob.adj.en': '{tone, select, a {filled} b {striped} c {dotted} other {checked}}',
    'prob.one.urn': 'a {adj} ball',
    'prob.one.spinner': 'a {adj} section',
    'prob.many.urn': '{count} {adj} {count, plural, one {ball} other {balls}}',
    'prob.many.spinner': '{count} {adj} {count, plural, one {section} other {sections}}',
    'prob.and2': '{a} and {b}',
    'prob.and3': '{a}, {b} and {c}',
    'prob.contents.urn': 'In the bag there are {list}.',
    'prob.contents.spinner': 'The spinner has {total} equal sections: {list}.',
    'prob.die.face': 'a {k}',
    'prob.die.below': 'a number less than {k}',
    'prob.die.above': 'a number greater than {k}',
    'prob.die.even': 'an even number',
    'prob.die.odd': 'an odd number',
    'prob.die.three': 'a number that can be divided by 3',
    'prob.sum.sum': 'a sum of {s}',
    'prob.sum.double': 'a double (the same number twice)',
    'prob.sum.atLeast': 'a sum of at least {s}',
    'prob.word.impossible': 'impossible',
    'prob.word.possible': 'possible',
    'prob.word.certain': 'certain',
    'prob.word.unlikely': 'unlikely',
    'prob.word.likely': 'likely',

    'prob.likely.prompt.urn':
      '{contents} You take one ball without looking. How likely is {thing}?',
    'prob.likely.prompt.spinner': '{contents} You spin once. How likely is {thing}?',
    'prob.likely.prompt.die': 'You roll a die once. How likely is {event}?',
    'prob.likely.prompt.compare':
      '{device, select, urn {Here are two bags, first A, then B. You take one ball without looking.} other {Here are two spinners, first A, then B. You spin once.}} Where is the chance greater of getting {thing}?',
    'prob.likely.prompt.memory.die':
      '{name} has rolled a {outcome} {times} times in a row. How likely is a {outcome} on the next roll?',
    'prob.likely.prompt.memory.coin':
      '{name} has tossed a coin {times} times and got {side, select, h {heads} other {tails}} every time. How likely is {side, select, h {heads} other {tails}} on the next toss?',
    'prob.likely.option.a': '{device, select, urn {With bag A} other {With spinner A}}',
    'prob.likely.option.b': '{device, select, urn {With bag B} other {With spinner B}}',
    'prob.likely.option.same': 'The same for both',
    'prob.likely.option.less.die': 'Less likely than before',
    'prob.likely.option.same.die': 'As likely as before',
    'prob.likely.option.more.die': 'More likely than before',
    'prob.likely.option.less.coin': 'Less likely than before',
    'prob.likely.option.same.coin': 'As likely as before',
    'prob.likely.option.more.coin': 'More likely than before',
    'prob.likely.step.count.urn':
      'There are {total} balls in the bag. {f, plural, =0 {None is {adj}.} one {One of them is {adj}.} other {# of them are {adj}.}}',
    'prob.likely.step.count.spinner':
      'The spinner has {total} equal sections. {f, plural, =0 {None is {adj}.} one {One of them is {adj}.} other {# of them are {adj}.}}',
    'prob.likely.step.die':
      'A die shows 1, 2, 3, 4, 5 or 6. {f, plural, =0 {None of these numbers fits.} one {Only this one fits: {list}.} other {These fit: {list}.}}',
    'prob.likely.step.verdict':
      '{verdict, select, impossible {There is no way for it to happen: it is impossible.} certain {All {total} outcomes fit: it is certain.} likely {{f} of {total} fit, more than half: it is likely.} unlikely {{f, plural, one {# of {total} fits} other {# of {total} fit}}, less than half: it is unlikely.} other {{f, plural, one {# of {total} fits} other {# of {total} fit}}, but not all: it is possible.}}',
    'prob.likely.step.share':
      '{device, select, urn {Bag} other {Spinner}} {name}: {f} of {total} are {adj}, a share of {p}.',
    'prob.likely.step.common': 'The same denominator makes them easy to compare: {a} and {b}.',
    'prob.likely.step.better':
      '{better, select, a {The share is greater with A. The chance is greater there.} b {The share is greater with B. The chance is greater there.} other {The shares are equal. The chance is the same for both.}}',
    'prob.likely.step.memory':
      '{device, select, die {A die} other {A coin}} has no memory. Every throw is new and does not depend on the throws before.',
    'prob.likely.step.memory.die':
      'The probability of a {outcome} stays {p} on every roll. It is the same as before.',
    'prob.likely.step.memory.coin':
      'The probability of {side, select, h {heads} other {tails}} stays {p} on every toss. It is the same as before.',
    'prob.likely.hint.words': 'Can it happen? Must it happen?',
    'prob.likely.hint.likely': 'Is it more or less than half?',
    'prob.likely.hint.count.urn': 'Count the {adj} balls and all the balls.',
    'prob.likely.hint.count.spinner': 'Count the {adj} sections and all the sections.',
    'prob.likely.hint.die': 'Which numbers from 1 to 6 fit?',
    'prob.likely.hint.share': 'Compare the share, not just the number.',
    'prob.likely.hint.fractions': 'Write both shares as fractions: {a} and {b}.',
    'prob.likely.hint.memory':
      'Does {device, select, die {the die} other {the coin}} know what came before?',
    'prob.likely.hint.single':
      'How big is the chance for one single {device, select, die {roll of the die} other {toss of the coin}}?',
    'prob.likely.feedback.possible-as-certain':
      'Almost everything fits, but not everything: {other, plural, one {one outcome does} other {# outcomes do}} not. So it can turn out differently. It is only certain when everything fits.',
    'prob.likely.feedback.more-balls-better':
      '{name} has more that fit, but also {other} others. Compare the share: with {name} it is only {p}.',
    'prob.likely.feedback.due-outcome':
      '{device, select, die {The die} other {The coin}} does not even things out. Every throw is new; the chance stays the same.',
    'prob.likely.lesson.explain':
      'On this spinner, 7 of 8 sections are filled. Filled is very likely, but not certain: the pointer can also stop on the striped section. Impossible means: it can never happen. Certain means: it always happens.',
    'prob.likely.lesson.share':
      'This bag has 4 filled balls, another one only 3. Still, the chance is smaller here: there are also 6 striped ones. What counts is the share: 4 of 10 against 3 of 4.',
    'prob.likely.lesson.practice': 'Your turn: impossible, possible or certain?',

    'prob.count.label.corner': 'No.',
    'prob.count.label.outfit.a': 'Shirt {i}',
    'prob.count.label.outfit.b': 'Trousers {i}',
    'prob.count.label.meal.a': 'Main {i}',
    'prob.count.label.meal.b': 'Dessert {i}',
    'prob.count.label.card.a': 'Card {i}',
    'prob.count.label.card.b': 'Envelope {i}',
    'prob.count.prompt.two.outfit':
      'For the school trip you have {a} T-shirts and {b} pairs of trousers. How many different combinations of one T-shirt and one pair of trousers are there?',
    'prob.count.prompt.two.meal':
      'At the camp house there are {a} main courses and {b} desserts to choose from. How many different meals of one main course and one dessert are there?',
    'prob.count.prompt.two.card':
      'For an invitation you choose one of {a} cards and one of {b} envelopes. How many possibilities are there?',
    'prob.count.prompt.three.outfit':
      'You have {a} T-shirts, {b} pairs of trousers and {c} caps. How many different combinations of one T-shirt, one pair of trousers and one cap are there?',
    'prob.count.prompt.three.menu':
      'A meal has a starter, a main course and a dessert. There are {a} starters, {b} main courses and {c} desserts. How many different meals are there?',
    'prob.count.prompt.three.sandwich':
      'For a sandwich you choose one of {a} breads, one of {b} fillings and one of {c} sauces. How many different sandwiches are there?',
    'prob.count.names': '{first} and {last}',
    'prob.count.prompt.arrange.books':
      'You put {n} different books side by side on the shelf. In how many ways can you do that?',
    'prob.count.prompt.arrange.photo':
      '{names} stand in a row for a photo. How many different orders are there?',
    'prob.count.prompt.arrange.talks':
      '{names} each give a talk, one after the other. How many different orders are there?',
    'prob.count.prompt.code':
      'A combination lock has a code of {k} digits. It uses only the digits {digits}. {repeat, select, yes {A digit may appear more than once.} other {Each digit appears at most once.}} How many codes are there?',
    'prob.count.prompt.pairs.hands':
      '{n} children greet each other. Each one shakes hands with every other one once. How many handshakes is that?',
    'prob.count.prompt.pairs.match':
      'At table tennis, each of {n} children plays exactly once against every other one. How many games are there?',
    'prob.count.prompt.pairs.duo':
      'Two of {n} children are to run a station at sports day together. How many different pairs are there?',
    'prob.count.prompt.pairs.roles':
      'From {n} children, a class representative and a deputy are chosen. How many possibilities are there?',
    'prob.count.prompt.pairs.reading':
      'From {n} children, lots decide who reads first and who reads second. How many possibilities are there?',
    'prob.count.step.two.outfit':
      'Each of the {a} T-shirts goes with all {b} pairs of trousers. The table shows each combination once.',
    'prob.count.step.two.meal':
      'Each of the {a} main courses goes with all {b} desserts. The table shows each meal once.',
    'prob.count.step.two.card':
      'Each of the {a} cards goes with all {b} envelopes. The table shows each possibility once.',
    'prob.count.step.product': 'Possibilities: {eq}',
    'prob.count.step.three.outfit':
      'T-shirt and trousers give {ab} combinations. Each of them goes with all {c} caps.',
    'prob.count.step.three.menu':
      'Starter and main course give {ab} possibilities. Each of them goes with all {c} desserts.',
    'prob.count.step.three.sandwich':
      'Bread and filling give {ab} possibilities. Each of them goes with all {c} sauces.',
    'prob.count.step.places':
      'For the first place there are {n} possibilities, for the second only {second}, and so on down to the last place.',
    'prob.count.step.code.repeat': 'For every position there are {m} digits, the later ones too.',
    'prob.count.step.code.once':
      'For the first position there are {m} digits. For the second there are {second}, because one is already used.',
    'prob.count.step.ordered.roles':
      'For the first role there are {n} children, for the second {second} are left. Order matters: Ana as representative and Ben as deputy is not the same as the other way round.',
    'prob.count.step.ordered.reading':
      'For the first place there are {n} children, for the second {second} are left. Order matters.',
    'prob.count.step.each':
      'Each of the {n} children has {second} partners: {eq}. But that counts every pair twice.',
    'prob.count.step.twice': 'Ana with Ben is the same pair as Ben with Ana: {eq}',
    'prob.count.hint.each': 'Take the first choice. How many others does it go with?',
    'prob.count.hint.multiply': 'Every choice goes with every other one: multiply.',
    'prob.count.hint.first': 'How many possibilities are there for the first place? There are {n}.',
    'prob.count.hint.gone': 'Whoever already has a place is gone for the next places.',
    'prob.count.hint.first-digit': 'For the first position there are {m} digits.',
    'prob.count.hint.again': 'Every digit may appear again.',
    'prob.count.hint.used': 'A digit that is already used drops out.',
    'prob.count.hint.roles':
      'Does the order matter? Is "Ana, then Ben" the same as "Ben, then Ana"?',
    'prob.count.hint.list': 'Write down the pairs for three children: Ana–Ben, Ana–Cla, Ben–Cla.',
    'prob.count.hint.same-pair': 'Ana–Ben and Ben–Ana are the same pair.',
    'prob.count.feedback.added':
      'You added the numbers. But every choice goes with every other one: the table has a cell for each combination. Multiply.',
    'prob.count.feedback.repeats-allowed':
      'You counted as if something could appear twice. What already has a place is gone: there is one possibility fewer each time.',
    'prob.count.feedback.order-ignored':
      'Here the order matters: {x} and {y} are different codes. You must not divide by 2.',
    'prob.count.feedback.order-ignored.roles':
      'Here the order matters: coming first is not the same as coming second. You must not divide by 2.',
    'prob.count.feedback.pairs-twice':
      'You counted every pair twice: Ana–Ben is the same as Ben–Ana. Divide by 2.',
    'prob.count.lesson.explain':
      'You have 3 T-shirts and 4 pairs of trousers. Write the T-shirts down the side and the trousers across the top. Every cell of the table is one combination: 3 rows times 4 columns.',
    'prob.count.lesson.places':
      'Three books in a row: for the first place you have 3 books, then 2, then only 1. {eq}',
    'prob.count.lesson.practice': 'Your turn: how many possibilities are there?',

    'prob.laplace.not.urn': 'a ball that is not {adj}',
    'prob.laplace.not.spinner': 'a section that is not {adj}',
    'prob.laplace.prompt.die':
      'You roll a die once. What is the probability of {event}? Give it as a fraction in lowest terms.',
    'prob.laplace.prompt.urn':
      '{contents} You take one ball without looking. What is the probability of {event}?',
    'prob.laplace.prompt.spinner': '{contents} You spin once. What is the probability of {event}?',
    'prob.laplace.prompt.sum':
      'You roll two dice and add the numbers. What is the probability of {event}?',
    'prob.laplace.step.die': 'A die has 6 equally likely outcomes: 1 to 6.',
    'prob.laplace.step.favourable.list':
      'Favourable: {f, plural, one {# outcome} other {# outcomes}}, {list}.',
    'prob.laplace.step.possible.urn':
      'Each of the {total} balls has the same chance. There are {total} possible outcomes.',
    'prob.laplace.step.possible.spinner':
      'The {total} sections are the same size. There are {total} possible outcomes.',
    'prob.laplace.step.favourable.urn':
      'Favourable: {f} {adj} {f, plural, one {ball} other {balls}}.',
    'prob.laplace.step.favourable.spinner':
      'Favourable: {f} {adj} {f, plural, one {section} other {sections}}.',
    'prob.laplace.step.not':
      '{device, select, urn {{x, plural, one {# ball is} other {# balls are}}} other {{x, plural, one {# section is} other {# sections are}}}} {adj}. All the others are favourable: {eq}.',
    'prob.laplace.step.table':
      'Two dice give {eq} equally likely pairs. The table shows each pair once.',
    'prob.laplace.step.cells':
      '{f, plural, one {# cell of the table is} other {# cells of the table are}} favourable for {event}.',
    'prob.laplace.step.result': 'P = favourable : possible = {eq}',
    'prob.laplace.step.result.spoken': 'The probability is favourable over possible: {eq}.',
    'prob.laplace.hint.rule': 'Probability = favourable outcomes : possible outcomes.',
    'prob.laplace.hint.possible':
      'There are {total} possible outcomes. How many of them are favourable?',
    'prob.laplace.hint.not': 'Count all that are not {adj}. There are {total} in all.',
    'prob.laplace.hint.table':
      'Picture the table with 6 by 6 cells. In how many cells does it fit?',
    'prob.laplace.feedback.odds':
      'You divided favourable by unfavourable. The bottom of the fraction is all {total} outcomes: {p}.',
    'prob.laplace.feedback.inverted':
      'The fraction is upside down. A probability is never greater than 1: favourable on top, all at the bottom.',
    'prob.laplace.feedback.one-over-kinds':
      'There are not equally many of each kind. More balls or sections of one kind make it more likely. Count them.',
    'prob.laplace.feedback.complement-missed':
      'The question was: not {adj}. So all the others are favourable, {f} of {total}.',
    'prob.laplace.feedback.sums-equal':
      'The sums from 2 to 12 are not equally likely. 7 appears in 6 of 36 cells, 2 in only one. Count in the table.',
    'prob.laplace.lesson.explain':
      'There are 5 balls in the bag, 2 of them filled. If you draw many times and always put the ball back, about 2 of every 5 draws are filled. The probability is {p}.',
    'prob.laplace.lesson.table':
      'With two dice, the first goes across the top and the second down the side. Every cell is one pair, and all {eq} pairs are equally likely. The cell shows the sum.',
    'prob.laplace.lesson.seven':
      'The sum 7 is in 6 cells, the sum 2 in only one. 7 is the most likely: {eq}.',
    'prob.laplace.lesson.practice': 'Your turn: favourable over possible, then simplify.',

    'prob.tree.event.twice': 'of drawing a {adj} ball twice',
    'prob.tree.event.then': 'of drawing first a {x} and then a {y} ball',
    'prob.tree.event.mixed': 'of drawing one {x} and one {y} ball, in any order',
    'prob.tree.event.at-least': 'of drawing at least one {adj} ball',
    'prob.tree.prompt.coins':
      'You toss two coins. What is the probability of {event, select, hh {heads twice} tt {tails twice} other {one heads and one tails}}?',
    'prob.tree.prompt.coin-die':
      'You toss a coin and roll a die once. What is the probability that the coin shows {side, select, h {heads} other {tails}} and you roll {event}?',
    'prob.tree.prompt.urn':
      '{contents} You draw a ball twice, {replace, select, yes {putting it back each time} other {without putting it back}}. What is the probability {event}?',
    'prob.tree.step.first': '1st draw: {x} with {px}, {y} with {py}.',
    'prob.tree.step.back':
      'The ball goes back: for the 2nd draw all {total} balls are in the bag again.',
    'prob.tree.step.gone':
      'Without replacement, the first ball is missing for the 2nd draw. After a {adj} ball there are {left} balls left in the bag.',
    'prob.tree.step.path': 'Path {x} – {y}: {eq}',
    'prob.tree.step.add': 'Paths to the same event are added: {eq}',
    'prob.tree.step.complement': 'The opposite of "at least one {x} ball" is "two {y} balls".',
    'prob.tree.step.subtract': 'Subtract from 1: {eq}',
    'prob.tree.step.result': 'P = {eq}',
    'prob.tree.step.result.spoken': 'The probability is {eq}.',
    'prob.tree.step.coins':
      'Each coin shows {side, select, h {heads} other {tails}} with 1/2. Multiply along the path: {eq}.',
    'prob.tree.step.coins.spoken':
      'Each coin shows {side, select, h {heads} other {tails}} with one half. Multiply along the path: {eq}.',
    'prob.tree.step.coins.paths':
      'Two paths fit: heads – tails and tails – heads. Each path has {eq}.',
    'prob.tree.step.coin-die':
      'The coin shows {side, select, h {heads} other {tails}} with 1/2. The die fits in {f} of 6 cases: {p}.',
    'prob.tree.step.coin-die.spoken':
      'The coin shows {side, select, h {heads} other {tails}} with one half. The die fits in {f} of 6 cases: {p}.',
    'prob.tree.step.multiply': 'Multiply along the path: {eq}',
    'prob.tree.hint.draw': 'Draw a tree: first the 1st step, then the 2nd on every branch.',
    'prob.tree.hint.multiply': 'Along a path, you multiply.',
    'prob.tree.hint.gone':
      'For the 2nd draw one ball is missing: one fewer at the bottom of the fraction.',
    'prob.tree.hint.paths': 'Which paths lead to the event? There are two.',
    'prob.tree.hint.add': 'Multiply along each path, then add the paths.',
    'prob.tree.hint.complement': 'First work out the probability of two {adj} balls.',
    'prob.tree.feedback.with-replacement':
      'The first ball was not put back. For the 2nd draw only {left} balls are in the bag, and one of its colour is missing.',
    'prob.tree.feedback.denominator-kept':
      'You took away one matching ball, but not from all the balls. After the 1st draw only {left} balls are in the bag.',
    'prob.tree.feedback.added-along-path':
      'Along a path you multiply, not add: "of those cases, a part again" is a product.',
    'prob.tree.feedback.one-path':
      'There are two paths to this event: the order does not matter. Work out both and add them.',
    'prob.tree.feedback.multiplied-across':
      'Different paths are added, not multiplied. You multiply only along one path.',
    'prob.tree.lesson.explain':
      'In the bag there are 3 filled and 2 striped balls. In 3/5 of all cases the first ball is filled. Then 2 filled of 4 balls are left. So of the 3/5, 2/4 are filled again: {eq}.',
    'prob.tree.lesson.explain.spoken':
      'In the bag there are 3 filled and 2 striped balls. In three fifths of all cases the first ball is filled. Then 2 filled of 4 balls are left. So of the three fifths, two quarters are filled again: {eq}.',
    'prob.tree.lesson.add':
      'If several paths lead to the same event, their probabilities are added. All paths together make exactly 1.',
    'prob.tree.lesson.practice': 'Your turn: multiply along the path.',

    'prob.chance.summary.h-words': 'Impossible, possible, certain',
    'prob.chance.summary.words':
      'An event is impossible if it can never happen, and certain if it always happens. In between it is possible: likely if more than half of the equally likely outcomes fit. When comparing, the share counts, not the number.',
    'prob.chance.summary.spinner': '6 of 8 sections are filled: filled is likely, but not certain.',
    'prob.chance.summary.h-count': 'Counting outcomes',
    'prob.chance.summary.count':
      'If each of a choices goes with each of b, there are a · b combinations (3 T-shirts, 4 trousers). n things in a row: n · (n − 1) · … · 1. Pairs where order does not matter: n · (n − 1) : 2.',
    'prob.chance.summary.count.spoken':
      'If each of a choices goes with each of b, there are a times b combinations. n things in a row: n times n minus 1 and so on down to 1. Pairs where order does not matter: n times n minus 1, divided by 2.',
    'prob.chance.summary.h-laplace': 'Probability as a fraction',
    'prob.chance.summary.laplace':
      'If all outcomes are equally likely: P = favourable outcomes : possible outcomes. 2 filled of 5 balls:',
    'prob.chance.summary.complement': 'Complement: P(not E) = 1 − P(E). Not filled:',
    'prob.chance.summary.complement.spoken':
      'Complement: the probability of "not E" is 1 minus the probability of E.',
    'prob.chance.summary.dice':
      'Two dice: 36 equally likely cells. The sum 7 is in 6 of them: {eq}.',
    'prob.chance.summary.h-tree': 'Tree diagram',
    'prob.chance.summary.tree':
      'With two stages: multiply along a path, add different paths to the same event. Without replacement, the fractions change for the 2nd draw.',
    'prob.chance.summary.word.experiment': 'random experiment',
    'prob.chance.summary.meaning.experiment':
      'The outcome cannot be predicted, but the possible outcomes are known.',
    'prob.chance.summary.word.outcome': 'outcome',
    'prob.chance.summary.meaning.outcome': 'What can come out, for example a 4 when rolling a die.',
    'prob.chance.summary.word.event': 'event',
    'prob.chance.summary.meaning.event': 'Several outcomes together, for example "an even number".',
    'prob.chance.summary.word.probability': 'probability',
    'prob.chance.summary.meaning.probability': 'A number from 0 (impossible) to 1 (certain).',
    'prob.chance.summary.word.complement': 'complement',
    'prob.chance.summary.meaning.complement': 'Everything that does not belong to the event.',
    'prob.chance.summary.word.replacement': 'without replacement',
    'prob.chance.summary.meaning.replacement': 'The ball you drew stays out.',

    'prob.chance.use.lots.who': 'A class',
    'prob.chance.use.lots.said':
      'Lots decide who presents first: 22 names on slips in a bag. Every child has the same chance, {p}.',
    'prob.chance.use.lock.who': 'A student with a bike lock',
    'prob.chance.use.lock.said':
      'Her lock has 3 wheels with 10 digits each: {eq} codes. Guessing is hopeless.',
    'prob.chance.use.lock.wheels': 'Wheels',
    'prob.chance.use.lock.codes': 'Codes',
    'prob.chance.use.weather.who': 'A family before a hike',
    'prob.chance.use.weather.said':
      'The forecast says a 30 % chance of rain, that is {p}. Rain is rather unlikely, but possible: the rain jacket comes along.',
    'prob.chance.use.lab.who': 'A lab technician EFZ, biology',
    'prob.chance.use.lab.said':
      'For a cross Aa times Aa she expects the traits from the table: aa appears in one of 4 equally likely cells, that is {p}.',
    'prob.chance.use.checks.who': 'A production mechanic EFZ',
    'prob.chance.use.checks.said':
      'Two checks in a row each miss, for example, 1 in 10 faults. A fault slips past both only with {eq}.',
    'prob.chance.use.later.who': 'Later at school',
    'prob.chance.use.later.said':
      'Upper secondary school goes on with statistics, expected value and the binomial distribution. Genetics and everyday risks are built on probability too.',
  },
  rm: {
    'prob.adj':
      '{tone, select, a {d’ina colur} b {cun strivlas} c {cun puncts} other {cun quadrats}}',
    'prob.adj.e':
      '{tone, select, a {d’ina colur} b {cun strivlas} c {cun puncts} other {cun quadrats}}',
    'prob.adj.es':
      '{tone, select, a {d’ina colur} b {cun strivlas} c {cun puncts} other {cun quadrats}}',
    'prob.adj.en':
      '{tone, select, a {d’ina colur} b {cun strivlas} c {cun puncts} other {cun quadrats}}',
    'prob.one.urn': 'ina balla {adj}',
    'prob.one.spinner': 'in champ {adj}',
    'prob.many.urn': '{count} {count, plural, one {balla} other {ballas}} {adj}',
    'prob.many.spinner': '{count} {count, plural, one {champ} other {champs}} {adj}',
    'prob.and2': '{a} e {b}',
    'prob.and3': '{a}, {b} e {c}',
    'prob.contents.urn': 'En il satg èn {list}.',
    'prob.contents.spinner': 'La roda da fortuna ha {total} champs equals: {list}.',
    'prob.die.face': 'in {k}',
    'prob.die.below': 'in dumber pli pitschen che {k}',
    'prob.die.above': 'in dumber pli grond che {k}',
    'prob.die.even': 'in dumber pèr',
    'prob.die.odd': 'in dumber dispèr',
    'prob.die.three': 'in dumber che sa lascha divider tras 3',
    'prob.sum.sum': 'la summa {s}',
    'prob.sum.double': 'in dubel (duas giadas il medem dumber)',
    'prob.sum.atLeast': 'ina summa d’almain {s}',
    'prob.word.impossible': 'nunpussaivel',
    'prob.word.possible': 'pussaivel',
    'prob.word.certain': 'segir',
    'prob.word.unlikely': 'improbabel',
    'prob.word.likely': 'probabel',

    'prob.likely.prompt.urn': '{contents} Ti trais ina balla senza guardar. Co probabel è {thing}?',
    'prob.likely.prompt.spinner':
      '{contents} Ti fas girar la roda ina giada. Co probabel è {thing}?',
    'prob.likely.prompt.die': 'Ti bittas il dad ina giada. Co probabel è {event}?',
    'prob.likely.prompt.compare':
      '{device, select, urn {Qua èn dus satgs, l’emprim A, lura B. Ti trais ina balla senza guardar.} other {Qua èn duas rodas da fortuna, l’emprima A, lura B. Ti fas girar la roda ina giada.}} Nua è la schanza pli gronda per {thing}?',
    'prob.likely.prompt.memory.die':
      '{name} ha bittà {times} giadas in suenter l’auter in {outcome}. Co probabel è in {outcome} la proxima giada?',
    'prob.likely.prompt.memory.coin':
      '{name} ha bittà ina munaida {times} giadas ed ha survegnì mintga giada {side, select, h {chau} other {cifra}}. Co probabel è {side, select, h {chau} other {cifra}} la proxima giada?',
    'prob.likely.option.a': '{device, select, urn {Tar il satg A} other {Tar la roda A}}',
    'prob.likely.option.b': '{device, select, urn {Tar il satg B} other {Tar la roda B}}',
    'prob.likely.option.same': 'Tar omadus tuttina',
    'prob.likely.option.less.die': 'Main probabel che avant',
    'prob.likely.option.same.die': 'Tuttina probabel sco avant',
    'prob.likely.option.more.die': 'Pli probabel che avant',
    'prob.likely.option.less.coin': 'Main probabel che avant',
    'prob.likely.option.same.coin': 'Tuttina probabel sco avant',
    'prob.likely.option.more.coin': 'Pli probabel che avant',
    'prob.likely.step.count.urn':
      'En il satg èn {total} ballas. {f, plural, =0 {Nagina n’è {adj}.} one {Ina da quellas è {adj}.} other {# da quellas èn {adj}.}}',
    'prob.likely.step.count.spinner':
      'La roda ha {total} champs equals. {f, plural, =0 {Nagin n’è {adj}.} one {In da quels è {adj}.} other {# da quels èn {adj}.}}',
    'prob.likely.step.die':
      'In dad mussa 1, 2, 3, 4, 5 u 6. {f, plural, =0 {Nagin da quests dumbers na va.} one {I va mo: {list}.} other {I van: {list}.}}',
    'prob.likely.step.verdict':
      '{verdict, select, impossible {I na dat nagina pussaivladad: Quai è nunpussaivel.} certain {Tut las {total} pussaivladads van: Quai è segir.} likely {{f} da {total} van, dapli che la mesadad: Quai è probabel.} unlikely {{f, plural, one {# da {total} va} other {# da {total} van}}, main che la mesadad: Quai è improbabel.} other {{f, plural, one {# da {total} va} other {# da {total} van}}, ma betg tuttas: Quai è pussaivel.}}',
    'prob.likely.step.share':
      '{device, select, urn {Satg} other {Roda}} {name}: {f, plural, one {# da {total} è {adj}} other {# da {total} èn {adj}}}, quai è la part {p}.',
    'prob.likely.step.common': 'Ils medems numnaders fan il cumparegliar simpel: {a} e {b}.',
    'prob.likely.step.better':
      '{better, select, a {La part è pli gronda tar A. Là è la schanza pli gronda.} b {La part è pli gronda tar B. Là è la schanza pli gronda.} other {Las parts èn tuttina grondas. La schanza è tuttina tar omadus.}}',
    'prob.likely.step.memory':
      '{device, select, die {In dad} other {Ina munaida}} n’ha nagina memoria. Mintga bittada è nova e na dependa betg da las bittadas avant.',
    'prob.likely.step.memory.die':
      'La probabilitad per in {outcome} resta tar mintga bittada {p}. Ella è tuttina sco avant.',
    'prob.likely.step.memory.coin':
      'La probabilitad per {side, select, h {chau} other {cifra}} resta tar mintga bittada {p}. Ella è tuttina sco avant.',
    'prob.likely.hint.words': 'Po quai capitar? Sto quai capitar?',
    'prob.likely.hint.likely': 'Èsi dapli u main che la mesadad?',
    'prob.likely.hint.count.urn': 'Dumbra las ballas {adj} e tut las ballas.',
    'prob.likely.hint.count.spinner': 'Dumbra ils champs {adj} e tut ils champs.',
    'prob.likely.hint.die': 'Tge dumbers da 1 fin 6 van?',
    'prob.likely.hint.share': 'Cumpareglia la part, betg mo il dumber.',
    'prob.likely.hint.fractions': 'Scriva omaduas parts sco fracziun: {a} e {b}.',
    'prob.likely.hint.memory':
      'Sa {device, select, die {il dad} other {la munaida}}, tge ch’è vegnì avant?',
    'prob.likely.hint.single':
      'Quant gronda è la schanza tar ina suletta bittada {device, select, die {cun il dad} other {cun la munaida}}?',
    'prob.likely.feedback.possible-as-certain':
      'Quasi tut va, ma betg tut: {other, plural, one {In resultat na va betg} other {# resultats na van betg}}. I po pia er vegnir auter. Segir èsi pir, sche tut va.',
    'prob.likely.feedback.more-balls-better':
      'Tar {name} hai dapli che van, ma er {other} auters. Cumpareglia la part: Tar {name} è ella mo {p}.',
    'prob.likely.feedback.due-outcome':
      '{device, select, die {Il dad} other {La munaida}} na cumpensescha nagut. Mintga bittada è nova, la schanza resta tuttina.',
    'prob.likely.lesson.explain':
      'Sin questa roda da fortuna èn 7 da 8 champs d’ina colur. D’ina colur è fitg probabel, ma betg segir: La flizza po er sa fermar sin il champ cun strivlas. Nunpussaivel vul dir: Quai na po mai capitar. Segir vul dir: Quai capita adina.',
    'prob.likely.lesson.share':
      'En quest satg èn 4 ballas d’ina colur, en in auter mo 3. Tuttina è la schanza qua pli pitschna: I èn er 6 ballas cun strivlas. Quai che quinta è la part: 4 da 10 cunter 3 da 4.',
    'prob.likely.lesson.practice': 'Ussa ti: nunpussaivel, pussaivel u segir?',

    'prob.count.label.corner': 'Nr.',
    'prob.count.label.outfit.a': 'T-shirt {i}',
    'prob.count.label.outfit.b': 'Chautschas {i}',
    'prob.count.label.meal.a': 'Plat {i}',
    'prob.count.label.meal.b': 'Dessert {i}',
    'prob.count.label.card.a': 'Carta {i}',
    'prob.count.label.card.b': 'Cuverta {i}',
    'prob.count.prompt.two.outfit':
      'Per l’excursiun da scola has ti {a} T-shirts e {b} chautschas. Quantas cumbinaziuns differentas d’in T-shirt e d’ina chautscha datti?',
    'prob.count.prompt.two.meal':
      'En la chasa da campa pon ins tscherner tranter {a} plats principals e {b} desserts. Quants menus differents d’in plat principal e d’in dessert datti?',
    'prob.count.prompt.two.card':
      'Per in invit tschernas ti ina da {a} cartas ed ina da {b} cuvertas. Quantas pussaivladads datti?',
    'prob.count.prompt.three.outfit':
      'Ti has {a} T-shirts, {b} chautschas e {c} chapitschs. Quantas cumbinaziuns differentas d’in T-shirt, d’ina chautscha e d’in chapitsch datti?',
    'prob.count.prompt.three.menu':
      'In menu ha ina entrada, in plat principal ed in dessert. A disposiziun stattan {a} entradas, {b} plats principals e {c} desserts. Quants menus differents datti?',
    'prob.count.prompt.three.sandwich':
      'Per in sandwich tschernas ti in da {a} pauns, in da {b} emplenaments ed ina da {c} sosas. Quants sandwichs differents datti?',
    'prob.count.names': '{first} e {last}',
    'prob.count.prompt.arrange.books':
      'Ti metts {n} cudeschs differents in sper l’auter en la curuna. En quantas modas va quai?',
    'prob.count.prompt.arrange.photo':
      '{names} sa mettan en ina retscha per ina foto. Quantas successiuns differentas datti?',
    'prob.count.prompt.arrange.talks':
      '{names} tegnan mintgin in referat, in suenter l’auter. Quantas successiuns differentas datti?',
    'prob.count.prompt.code':
      'Ina serra da cifras ha in code cun {k} cifras. El consista mo da las cifras {digits}. {repeat, select, yes {Ina cifra dastga cumparair pliras giadas.} other {Mintga cifra cumpara maximalmain ina giada.}} Quants codes datti?',
    'prob.count.prompt.pairs.hands':
      '{n} uffants sa salidan. Mintgin dat a mintga auter ina giada il maun. Quants salids da maun èn quai?',
    'prob.count.prompt.pairs.match':
      'Tar il tennis da maisa giogia mintgin da {n} uffants exactamain ina giada cunter mintga auter. Quants gieus datti?',
    'prob.count.prompt.pairs.duo':
      'Da {n} uffants duain dus survegliar ensemen in post al di da sport. Quantas gruppas da dus differentas datti?',
    'prob.count.prompt.pairs.roles':
      'Da {n} uffants vegnan elegids ina represchentanta u in represchentant da la classa ed ina substituziun. Quantas pussaivladads datti?',
    'prob.count.prompt.pairs.reading':
      'Da {n} uffants vegni tratg a la sort, tgi che legia sco emprim e tgi sco segund. Quantas pussaivladads datti?',
    'prob.count.step.two.outfit':
      'Tar mintgin dals {a} T-shirts van tut las {b} chautschas. La tabella mussa mintga cumbinaziun ina giada.',
    'prob.count.step.two.meal':
      'Tar mintgin dals {a} plats principals van tut ils {b} desserts. La tabella mussa mintga menu ina giada.',
    'prob.count.step.two.card':
      'Tar mintgina da las {a} cartas van tut las {b} cuvertas. La tabella mussa mintga pussaivladad ina giada.',
    'prob.count.step.product': 'Pussaivladads: {eq}',
    'prob.count.step.three.outfit':
      'T-shirt e chautscha dattan {ab} cumbinaziuns. Mintgina da quellas va cun tut ils {c} chapitschs.',
    'prob.count.step.three.menu':
      'Entrada e plat principal dattan {ab} pussaivladads. Mintgina da quellas va cun tut ils {c} desserts.',
    'prob.count.step.three.sandwich':
      'Paun ed emplenament dattan {ab} pussaivladads. Mintgina da quellas va cun tut las {c} sosas.',
    'prob.count.step.places':
      'Per l’emprim plaz datti {n} pussaivladads, per il segund mo pli {second}, ed uschia vinavant fin a l’ultim plaz.',
    'prob.count.step.code.repeat': 'Per mintga posiziun datti {m} cifras, er per las suandantas.',
    'prob.count.step.code.once':
      'Per l’emprima posiziun datti {m} cifras. Per la segunda mo pli {second}, perquai ch’ina è gia duvrada.',
    'prob.count.step.ordered.roles':
      'Per l’emprima rolla datti {n} uffants, per la segunda restan {second}. La successiun quinta: Ana sco represchentanta e Ben sco substitut è insatge auter che il cuntrari.',
    'prob.count.step.ordered.reading':
      'Per l’emprim plaz datti {n} uffants, per il segund restan {second}. La successiun quinta.',
    'prob.count.step.each':
      'Mintgin dals {n} uffants ha {second} partenaris: {eq}. Uschia è dentant mintga pèr dumbrà duas giadas.',
    'prob.count.step.twice': 'Ana cun Ben è il medem pèr sco Ben cun Ana: {eq}',
    'prob.count.hint.each': 'Prenda l’emprima tscherna. Cun quantas autras va ella ensemen?',
    'prob.count.hint.multiply': 'Mintga tscherna va cun mintga autra: Multiplitgescha.',
    'prob.count.hint.first': 'Quantas pussaivladads datti per l’emprim plaz? I èn {n}.',
    'prob.count.hint.gone': 'Tgi ch’ha gia in plaz, è davent per ils proxims plazs.',
    'prob.count.hint.first-digit': 'Per l’emprima posiziun datti {m} cifras.',
    'prob.count.hint.again': 'Mintga cifra dastga puspè cumparair.',
    'prob.count.hint.used': 'Ina cifra ch’è gia duvrada croda davent.',
    'prob.count.hint.roles':
      'Quinta la successiun? È «Ana, lura Ben» il medem sco «Ben, lura Ana»?',
    'prob.count.hint.list': 'Scriva si ils pèrs per trais uffants: Ana–Ben, Ana–Cla, Ben–Cla.',
    'prob.count.hint.same-pair': 'Ana–Ben e Ben–Ana èn il medem pèr.',
    'prob.count.feedback.added':
      'Ti has addiziunà ils dumbers. Ma mintga tscherna va cun mintga autra: La tabella ha in champ per mintga cumbinaziun. Multiplitgescha.',
    'prob.count.feedback.repeats-allowed':
      'Ti has quintà sco sch’insatge dastgass cumparair duas giadas. Quai ch’ha gia in plaz è davent: I resta mintga giada ina pussaivladad pli pauc.',
    'prob.count.feedback.order-ignored':
      'Qua quinta la successiun: {x} e {y} èn codes differents. Ti na dastgas betg divider tras 2.',
    'prob.count.feedback.order-ignored.roles':
      'Qua quinta la successiun: Tgi che vegn sco emprim n’è betg il medem sco tgi che vegn sco segund. Ti na dastgas betg divider tras 2.',
    'prob.count.feedback.pairs-twice':
      'Ti has dumbrà mintga pèr duas giadas: Ana–Ben è il medem pèr sco Ben–Ana. Dividescha tras 2.',
    'prob.count.lesson.explain':
      'Ti has 3 T-shirts e 4 chautschas. Scriva ils T-shirts in sut l’auter e las chautschas ina sper l’autra. Mintga champ da la tabella è ina cumbinaziun: 3 lingias giada 4 colonnas.',
    'prob.count.lesson.places':
      'Trais cudeschs en ina retscha: Per l’emprim plaz has ti 3 cudeschs, lura anc 2, lura mo pli 1. {eq}',
    'prob.count.lesson.practice': 'Ussa ti: Quantas pussaivladads datti?',

    'prob.laplace.not.urn': 'ina balla che n’è betg {adj}',
    'prob.laplace.not.spinner': 'in champ che n’è betg {adj}',
    'prob.laplace.prompt.die':
      'Ti bittas il dad ina giada. Quant gronda è la probabilitad per {event}? Indica ella sco fracziun scursanida.',
    'prob.laplace.prompt.urn':
      '{contents} Ti trais ina balla senza guardar. Quant gronda è la probabilitad per {event}?',
    'prob.laplace.prompt.spinner':
      '{contents} Ti fas girar la roda ina giada. Quant gronda è la probabilitad per {event}?',
    'prob.laplace.prompt.sum':
      'Ti bittas dus dads e fas la summa dals puncts. Quant gronda è la probabilitad per {event}?',
    'prob.laplace.step.die': 'In dad ha 6 resultats tuttina probabels: 1 fin 6.',
    'prob.laplace.step.favourable.list':
      '{f, plural, one {Favuraivel è # resultat} other {Favuraivels èn # resultats}}: {list}.',
    'prob.laplace.step.possible.urn':
      'Mintgina da las {total} ballas ha la medema schanza. Pussaivels èn {total} resultats.',
    'prob.laplace.step.possible.spinner':
      'Ils {total} champs èn tuttina gronds. Pussaivels èn {total} resultats.',
    'prob.laplace.step.favourable.urn':
      '{f, plural, one {Favuraivla è # balla {adj}.} other {Favuraivlas èn # ballas {adj}.}}',
    'prob.laplace.step.favourable.spinner':
      '{f, plural, one {Favuraivel è # champ {adj}.} other {Favuraivels èn # champs {adj}.}}',
    'prob.laplace.step.not':
      '{device, select, urn {{x, plural, one {# balla è} other {# ballas èn}} {adj}. Favuraivlas èn tut las autras} other {{x, plural, one {# champ è} other {# champs èn}} {adj}. Favuraivels èn tut ils auters}}: {eq}.',
    'prob.laplace.step.table':
      'Dus dads dattan {eq} pèrs tuttina probabels. La tabella mussa mintga pèr ina giada.',
    'prob.laplace.step.cells':
      '{f, plural, one {Favuraivel per {event} è # champ da la tabella.} other {Favuraivels per {event} èn # champs da la tabella.}}',
    'prob.laplace.step.result': 'P = favuraivels : pussaivels = {eq}',
    'prob.laplace.step.result.spoken': 'La probabilitad è favuraivels tras pussaivels: {eq}.',
    'prob.laplace.hint.rule': 'Probabilitad = resultats favuraivels : resultats pussaivels.',
    'prob.laplace.hint.possible':
      'I dat {total} resultats pussaivels. Quants da quels èn favuraivels?',
    'prob.laplace.hint.not': 'Dumbra tut quai che n’è betg {adj}. En tut èn quai {total}.',
    'prob.laplace.hint.table':
      'Imaginescha la tabella cun 6 giada 6 champs. En quants champs va quai?',
    'prob.laplace.feedback.odds':
      'Ti has quintà favuraivels tras betg favuraivels. Sut en la fracziun stattan tut ils {total} resultats: {p}.',
    'prob.laplace.feedback.inverted':
      'La fracziun stat sin il chau. Ina probabilitad n’è mai pli gronda che 1: Survart ils favuraivels, sutvart tuts.',
    'prob.laplace.feedback.one-over-kinds':
      'I na dat betg da mintga sort tuttina blers. Dapli ballas u champs d’ina sort fan quella pli probabla. Dumbra els.',
    'prob.laplace.feedback.complement-missed':
      'Dumandà era: betg {adj}. Favuraivels èn pia tut ils auters, {f} da {total}.',
    'prob.laplace.feedback.sums-equal':
      'Las summas da 2 fin 12 n’èn betg tuttina probablas. Il 7 cumpara en 6 da 36 champs, il 2 mo en in. Dumbra en la tabella.',
    'prob.laplace.lesson.explain':
      'En il satg èn 5 ballas, 2 da quellas d’ina colur. Sche ti trais savens e mettas mintga giada enavos la balla, è la balla var 2 da 5 giadas d’ina colur. La probabilitad è {p}.',
    'prob.laplace.lesson.table':
      'Tar dus dads stat l’emprim survart, il segund a sanestra. Mintga champ è in pèr, e tut ils {eq} pèrs èn tuttina probabels. En il champ stat la summa dals puncts.',
    'prob.laplace.lesson.seven':
      'La summa 7 stat en 6 champs, la summa 2 mo en in. Il 7 è il pli probabel: {eq}.',
    'prob.laplace.lesson.practice': 'Ussa ti: favuraivels tras pussaivels, lura scursanir.',

    'prob.tree.event.twice': 'da trair duas giadas ina balla {adj}',
    'prob.tree.event.then': 'da trair l’emprim ina balla {x} e lura ina balla {y}',
    'prob.tree.event.mixed': 'da trair ina balla {x} ed ina balla {y}, en tge successiun ch’i saja',
    'prob.tree.event.at-least': 'da trair almain ina balla {adj}',
    'prob.tree.prompt.coins':
      'Ti bittas duas munaidas. Quant gronda è la probabilitad per {event, select, hh {duas giadas chau} tt {duas giadas cifra} other {ina giada chau ed ina giada cifra}}?',
    'prob.tree.prompt.coin-die':
      'Ti bittas ina munaida ed il dad ina giada. Quant gronda è la probabilitad che la munaida mussia «{side, select, h {chau} other {cifra}}» e che ti bettias {event}?',
    'prob.tree.prompt.urn':
      '{contents} Ti trais duas giadas ina balla{replace, select, yes { e la mettas mintga giada enavos} other {, senza la remetter}}. Quant gronda è la probabilitad {event}?',
    'prob.tree.step.first': '1. giada: {x} cun {px}, {y} cun {py}.',
    'prob.tree.step.back':
      'La balla vegn enavos: Tar la 2. giada èn puspè tut las {total} ballas en il satg.',
    'prob.tree.step.gone':
      'Senza remetter manca tar la 2. giada l’emprima balla. Suenter ina balla {adj} èn anc {left} ballas en il satg.',
    'prob.tree.step.path': 'Percurs {x} – {y}: {eq}',
    'prob.tree.step.add': 'Ils percurs al medem eveniment vegnan addiziunads: {eq}',
    'prob.tree.step.complement': 'Il cuntrari da «almain ina balla {x}» è «duas ballas {y}».',
    'prob.tree.step.subtract': 'Subtrair da 1: {eq}',
    'prob.tree.step.result': 'P = {eq}',
    'prob.tree.step.result.spoken': 'La probabilitad è {eq}.',
    'prob.tree.step.coins':
      'Mintga munaida mussa cun 1/2 {side, select, h {chau} other {cifra}}. Lung il percurs vegni multiplitgà: {eq}.',
    'prob.tree.step.coins.spoken':
      'Mintga munaida mussa cun in mez {side, select, h {chau} other {cifra}}. Lung il percurs vegni multiplitgà: {eq}.',
    'prob.tree.step.coins.paths':
      'Dus percurs van: chau – cifra e cifra – chau. Mintga percurs ha {eq}.',
    'prob.tree.step.coin-die':
      'La munaida mussa {side, select, h {chau} other {cifra}} cun 1/2. Il dad va en {f} da 6 cas: {p}.',
    'prob.tree.step.coin-die.spoken':
      'La munaida mussa {side, select, h {chau} other {cifra}} cun in mez. Il dad va en {f} da 6 cas: {p}.',
    'prob.tree.step.multiply': 'Lung il percurs vegni multiplitgà: {eq}',
    'prob.tree.hint.draw': 'Dissegna ina planta: l’emprim il 1. pass, lura a mintga rom il 2.',
    'prob.tree.hint.multiply': 'Lung in percurs vegni multiplitgà.',
    'prob.tree.hint.gone': 'Tar la 2. giada manca ina balla: sut en la fracziun ina pli pauc.',
    'prob.tree.hint.paths': 'Tge percurs mainan a l’eveniment? I èn dus.',
    'prob.tree.hint.add': 'Multiplitgescha lung mintga percurs ed addiziunescha lura ils percurs.',
    'prob.tree.hint.complement': 'Quinta l’emprim la probabilitad per duas ballas {adj}.',
    'prob.tree.feedback.with-replacement':
      'L’emprima balla n’è betg vegnida remessa. Tar la 2. giada èn mo pli {left} ballas en il satg, ed ina da quellas manca tar sia sort.',
    'prob.tree.feedback.denominator-kept':
      'Ti has prendì davent ina balla che va, ma betg tar tut las ballas. Suenter la 1. giada èn mo pli {left} ballas en il satg.',
    'prob.tree.feedback.added-along-path':
      'Lung in percurs vegni multiplitgà, betg addiziunà: «da quests cas puspè ina part» è in product.',
    'prob.tree.feedback.one-path':
      'I dat dus percurs a quest eveniment: La successiun na fa nagina rolla. Quinta omadus ed addiziunescha els.',
    'prob.tree.feedback.multiplied-across':
      'Differents percurs vegnan addiziunads, betg multiplitgads. Multiplitgà vegni mo lung in percurs.',
    'prob.tree.lesson.explain':
      'En il satg èn 3 ballas d’ina colur e 2 cun strivlas. En 3/5 da tut ils cas è l’emprima balla d’ina colur. Lura èn anc 2 ballas d’ina colur da 4. Dals 3/5 è pia la segunda balla en 2/4 dals cas puspè d’ina colur: {eq}.',
    'prob.tree.lesson.explain.spoken':
      'En il satg èn 3 ballas d’ina colur e 2 cun strivlas. En trais tschintgavels da tut ils cas è l’emprima balla d’ina colur. Lura èn anc 2 ballas d’ina colur da 4. Dals trais tschintgavels è pia la segunda balla en dus quarts dals cas puspè d’ina colur: {eq}.',
    'prob.tree.lesson.add':
      'Mainan plirs percurs al medem eveniment, vegnan lur probabilitads addiziunadas. Tut ils percurs ensemen dattan exactamain 1.',
    'prob.tree.lesson.practice': 'Ussa ti: Multiplitgescha lung il percurs.',

    'prob.chance.summary.h-words': 'Nunpussaivel, pussaivel, segir',
    'prob.chance.summary.words':
      'In eveniment è nunpussaivel, sch’el na po mai capitar, e segir, sch’el capita adina. Tranteren è el pussaivel: probabel, sche dapli che la mesadad dals resultats tuttina probabels va. Tar il cumparegliar quinta la part, betg il dumber.',
    'prob.chance.summary.spinner':
      '6 da 8 champs èn d’ina colur: D’ina colur è probabel, ma betg segir.',
    'prob.chance.summary.h-count': 'Dumbrar pussaivladads',
    'prob.chance.summary.count':
      'Va mintgina da a pussaivladads cun mintgina da b, datti a · b cumbinaziuns (3 T-shirts, 4 chautschas). n chaussas en ina retscha: n · (n − 1) · … · 1. Pèrs, tar ils quals la successiun na quinta betg: n · (n − 1) : 2.',
    'prob.chance.summary.count.spoken':
      'Va mintgina da a pussaivladads cun mintgina da b, datti a giada b cumbinaziuns. n chaussas en ina retscha: n giada n minus 1 ed uschia vinavant fin 1. Pèrs, tar ils quals la successiun na quinta betg: n giada n minus 1, dividì tras 2.',
    'prob.chance.summary.h-laplace': 'Probabilitad sco fracziun',
    'prob.chance.summary.laplace':
      'Sche tut ils resultats èn tuttina probabels, vala: P = resultats favuraivels : resultats pussaivels. 2 ballas d’ina colur da 5:',
    'prob.chance.summary.complement': 'Eveniment cuntrari: P(betg E) = 1 − P(E). Betg d’ina colur:',
    'prob.chance.summary.complement.spoken':
      'Eveniment cuntrari: La probabilitad per «betg E» è 1 minus la probabilitad per E.',
    'prob.chance.summary.dice':
      'Dus dads: 36 champs tuttina probabels. La summa 7 stat en 6 da quels: {eq}.',
    'prob.chance.summary.h-tree': 'Diagram da planta',
    'prob.chance.summary.tree':
      'Tar dus pass: Lung in percurs vegni multiplitgà, differents percurs al medem eveniment vegnan addiziunads. Senza remetter sa midan las fracziuns tar la 2. giada.',
    'prob.chance.summary.word.experiment': 'Experiment casual',
    'prob.chance.summary.meaning.experiment':
      'Il resultat na sa lascha betg predir, ils resultats pussaivels dentant enconuscha ins.',
    'prob.chance.summary.word.outcome': 'Resultat',
    'prob.chance.summary.meaning.outcome': 'Quai che po vegnir ora, per exempel in 4 cun il dad.',
    'prob.chance.summary.word.event': 'Eveniment',
    'prob.chance.summary.meaning.event': 'Plirs resultats ensemen, per exempel «in dumber pèr».',
    'prob.chance.summary.word.probability': 'Probabilitad',
    'prob.chance.summary.meaning.probability': 'In dumber da 0 (nunpussaivel) fin 1 (segir).',
    'prob.chance.summary.word.complement': 'Eveniment cuntrari',
    'prob.chance.summary.meaning.complement': 'Tut quai che na tutga betg tar l’eveniment.',
    'prob.chance.summary.word.replacement': 'senza remetter',
    'prob.chance.summary.meaning.replacement': 'La balla tratga resta dadora.',

    'prob.chance.use.lots.who': 'Ina classa',
    'prob.chance.use.lots.said':
      'Tgi che preschenta sco emprim, vegn tratg a la sort: 22 nums sin cedels en in satg. Mintga uffant ha la medema schanza, {p}.',
    'prob.chance.use.lock.who': 'Ina scolara cun ina serra da velo',
    'prob.chance.use.lock.said':
      'Sia serra ha 3 rodinas cun mintgamai 10 cifras: {eq} codes. Empruvar d’indovinar na vala betg la paina.',
    'prob.chance.use.lock.wheels': 'Rodinas',
    'prob.chance.use.lock.codes': 'Codes',
    'prob.chance.use.weather.who': 'Ina famiglia avant ina viandada',
    'prob.chance.use.weather.said':
      'Il bulletin da l’aura annunzia 30 % probabilitad da plievgia, pia {p}. Plievgia è plitost improbabla, ma pussaivla: La giacca da plievgia vegn cun.',
    'prob.chance.use.lab.who': 'Ina laboranta AFC, specialisaziun biologia',
    'prob.chance.use.lab.said':
      'Tar ina crusada Aa giada Aa spetga ella las caracteristicas tenor la tabella: aa cumpara en in da 4 champs tuttina probabels, pia {p}.',
    'prob.chance.use.checks.who': 'In mecanicher da producziun AFC',
    'prob.chance.use.checks.said':
      'Duas controllas ina suenter l’autra survesan per exempel mintgamai 1 da 10 sbagls. Omaduas survesan in sbagl mo cun {eq}.',
    'prob.chance.use.later.who': 'Pli tard en scola',
    'prob.chance.use.later.said':
      'Al gimnasi ed en la maturitad professiunala va quai vinavant cun statistica, valur d’expectativa e distribuziun binomiala. Er la genetica ed ils ristgs en il mintgadi sa basan sin probabilitads.',
  },
}
