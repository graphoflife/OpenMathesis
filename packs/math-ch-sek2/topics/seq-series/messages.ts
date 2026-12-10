/**
 * Messages of seq.series (CLAUDE.md: never ß). French puts NNBSP before ? ! ; % and NBSP before :.
 * Amounts come from `t.money` ("Fr. 1000.–", "CHF 1000" in en); fixed ones are "{fr<rappen>}" placeholders.
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'seq.series.sigma': 'Summe für k von {from} bis {to} über {body}',
    'seq.series.w.etc': 'und so weiter',
    'seq.series.w.gt': 'grösser als',
    'seq.series.w.approx': 'ungefähr gleich',
    'seq.series.w.plus': 'plus',
    'seq.series.w.minus': 'minus',
    'seq.series.w.point': 'Komma',
    'seq.arith.prompt.next': 'Die Folge {list} ist arithmetisch. Bestimme das nächste Glied.',
    'seq.arith.prompt.table':
      'Die Tabelle zeigt die ersten Glieder einer arithmetischen Folge. Bestimme {a}.',
    'seq.arith.prompt.term': 'Eine arithmetische Folge hat {a1} und {d}. Berechne {a}.',
    'seq.arith.prompt.formula':
      'Die arithmetische Folge beginnt mit {list}. Gib die explizite Formel für {a} an.',
    'seq.arith.prompt.diff':
      'In einer arithmetischen Folge ist {ak} und {am}. Bestimme die Differenz d.',
    'seq.arith.prompt.first': 'In einer arithmetischen Folge ist {ak} und {am}. Bestimme {a1}.',
    'seq.arith.prompt.recursive':
      'Eine Folge ist rekursiv gegeben: {rule}. Ausserdem ist {ak}. Bestimme {a1}.',
    'seq.arith.prompt.index':
      'Eine arithmetische Folge hat {a1} und {d}. Die Zahl {v} ist ein Glied dieser Folge. Das wievielte? Gib n an.',
    'seq.arith.prompt.seats':
      'In einem Theater hat die erste Reihe {a1} Plätze. Jede Reihe hat {d, plural, one {# Platz} other {# Plätze}} mehr als die Reihe davor. Wie viele Plätze hat die Reihe {n}?',
    'seq.arith.step.diff': 'Die Differenz zweier Nachbarn: {eq} = {d}.',
    'seq.arith.step.next': 'Das nächste Glied: {eq} = {v}.',
    'seq.arith.step.steps': 'Von a₁ bis {a} sind es {steps} Schritte, jeder um d.',
    'seq.arith.step.formula': 'Also gilt {eq}.',
    'seq.arith.step.result': 'Rechne aus: {eq} = {v}.',
    'seq.arith.step.word': 'Das ist eine arithmetische Folge mit {a1} und {d}. Gesucht ist {a}.',
    'seq.arith.step.read': 'Lies ab: {a1} und {d}.',
    'seq.arith.step.insert': 'Setze in aₙ = a₁ + (n − 1) · d ein: {eq}.',
    'seq.arith.step.simplify': 'Vereinfache: {eq}.',
    'seq.arith.step.gap': 'Von {ak} bis {am} sind es {steps} Schritte.',
    'seq.arith.step.gap-eq': 'Diese Schritte zusammen: {eq} = {diff}.',
    'seq.arith.step.d': 'Teile durch die Anzahl Schritte: {eq}.',
    'seq.arith.step.recursive':
      'Jedes Glied ist das vorherige plus {d}. Die Folge ist arithmetisch mit der Differenz {d}.',
    'seq.arith.step.back': 'Von a₁ bis {a} sind es {steps} Schritte. Gehe sie rückwärts.',
    'seq.arith.step.index-eq': 'Setze aₙ gleich der Zahl: {eq}.',
    'seq.arith.step.index-solve': 'Löse nach n auf: {eq1}, also {eq2}.',
    'seq.arith.step.index-n': 'Also ist {eq}.',
    'seq.arith.hint.diff': 'Berechne die Differenz zweier Nachbarn.',
    'seq.arith.hint.add': 'Addiere {d} zum letzten Glied.',
    'seq.arith.hint.fence': 'Wie bei Zaunpfählen: Von a₁ bis {a} sind es {steps} Schritte.',
    'seq.arith.hint.formula': 'Rechne {eq}.',
    'seq.arith.hint.general': 'Die explizite Formel lautet {eq}.',
    'seq.arith.hint.read': 'Hier ist a₁ = {a1} und d = {d}.',
    'seq.arith.hint.gap': 'Von {ak} bis {am} sind es {steps} Schritte.',
    'seq.arith.hint.divide': 'Die {steps} Schritte zusammen ergeben {diff}. Teile.',
    'seq.arith.hint.back': 'Gehe von {a} aus {steps} Schritte zurück.',
    'seq.arith.hint.recursive': 'Die Regel sagt: Jedes Glied ist das vorherige plus {d}.',
    'seq.arith.hint.index': 'Löse die Gleichung {eq}.',
    'seq.arith.hint.index-steps':
      'Der Abstand {diff} besteht aus Schritten von {d}. Die Stelle n ist eins mehr als die Anzahl Schritte.',
    'seq.arith.feedback.off-by-one':
      'Du hast {n} Schritte gezählt. Von a₁ bis {a} sind es nur {steps}, wie bei Zaunpfählen: {n} Pfähle, {steps} Lücken.',
    'seq.arith.feedback.off-by-one-back':
      'Von a₁ bis {a} sind es {steps} Schritte, einer weniger als die Stelle.',
    'seq.arith.feedback.off-by-one-formula':
      'Prüfe mit n = 1: Deine Formel muss a₁ = {a1} ergeben. Bis aₙ sind es n − 1 Schritte, nicht n.',
    'seq.arith.feedback.no-start':
      'Du hast den Startwert vergessen. Die Folge beginnt bei {a1}, dazu kommen die Schritte.',
    'seq.arith.feedback.gap':
      'Du hast durch {terms} geteilt, die Anzahl Glieder. Von {ak} bis {am} sind es aber {steps} Schritte.',
    'seq.arith.feedback.index':
      'Das ist die Anzahl Schritte ab a₁. Welche Stelle erreichst du nach so vielen Schritten?',
    'seq.arith.lesson.same-step':
      'In einer arithmetischen Folge kommt immer die gleiche Zahl dazu, die Differenz. Bei 7, 11, 15, … ist {d}.',
    'seq.arith.lesson.fence':
      'Für a₂₀ musst du nicht 20 Glieder aufschreiben. a₁ ist der erste Zaunpfahl. Bis zum 20. Pfahl sind es 19 Lücken, jede ist d lang: {eq} = {v}.',
    'seq.arith.lesson.practice': 'Jetzt du: Berechne das Glied.',
    'seq.geom.option.arith': 'arithmetisch',
    'seq.geom.option.geom': 'geometrisch',
    'seq.geom.option.neither': 'weder noch',
    'seq.geom.prompt.next': 'Die Folge {list} ist geometrisch. Bestimme das nächste Glied.',
    'seq.geom.prompt.term': 'Eine geometrische Folge hat {a1} und {q}. Berechne {a}.',
    'seq.geom.prompt.formula':
      'Die geometrische Folge beginnt mit {list}. Gib die explizite Formel für {a} an.',
    'seq.geom.prompt.ratio':
      'In einer geometrischen Folge ist {ak} und {am}. Bestimme den Quotienten q.',
    'seq.geom.prompt.ratio-positive':
      'In einer geometrischen Folge mit positivem Quotienten ist {ak} und {am}. Bestimme den Quotienten q.',
    'seq.geom.prompt.classify': 'Ist die Folge {list} arithmetisch, geometrisch oder weder noch?',
    'seq.geom.prompt.percent':
      'Eine Folge beginnt mit {a1}. Jedes Glied ist um {p} % grösser als das vorherige. Berechne {a} auf zwei Dezimalen.',
    'seq.geom.prompt.index':
      'Eine geometrische Folge hat {a1} und {q}. Ab welchem Glied ist aₙ grösser als {bound}? Gib n an.',
    'seq.geom.step.ratio': 'Der Quotient zweier Nachbarn: {eq} = {q}.',
    'seq.geom.step.next': 'Das nächste Glied: {eq} = {v}.',
    'seq.geom.step.steps':
      'Von a₁ bis {a} sind es {steps} Schritte, bei jedem wird mit q multipliziert.',
    'seq.geom.step.formula': 'Also gilt {eq}.',
    'seq.geom.step.result': 'Rechne aus: {eq} = {v}.',
    'seq.geom.step.read': 'Lies ab: {a1} und {q}.',
    'seq.geom.step.insert': 'Setze in aₙ = a₁ · qⁿ⁻¹ ein: {eq}.',
    'seq.geom.step.gap': 'Von {ak} bis {am} sind es {steps} Schritte, jeder mal q.',
    'seq.geom.step.gap-eq': 'Also gilt {eq} = {r}.',
    'seq.geom.step.root-even': 'Welche positive Zahl ergibt im Quadrat {r}? Also {q}.',
    'seq.geom.step.root-odd': 'Welche Zahl ergibt hoch 3 genau {r}? Also {q}.',
    'seq.geom.step.diffs': 'Die Differenzen zweier Nachbarn: {list}.',
    'seq.geom.step.is-arith': 'Die Differenzen sind alle {d}: Die Folge ist arithmetisch.',
    'seq.geom.step.ratios': 'Die Differenzen sind nicht gleich. Die Quotienten: {list}.',
    'seq.geom.step.is-geom': 'Die Quotienten sind alle {q}: Die Folge ist geometrisch.',
    'seq.geom.step.is-neither':
      'Weder die Differenzen noch die Quotienten sind gleich: Die Folge ist weder arithmetisch noch geometrisch.',
    'seq.geom.step.percent': 'Um {p} % grösser heisst: {q}.',
    'seq.geom.step.rounded': 'Mit dem Taschenrechner: {a} ≈ {v}.',
    'seq.geom.step.index-eq': 'Gesucht ist das kleinste n mit {ineq}. Teile durch a₁: {eq}.',
    'seq.geom.step.index-log': 'Logarithmiere: {ineq} ≈ {v}.',
    'seq.geom.step.index-n': 'Die kleinste ganze Zahl dafür ist n − 1 = {k}, also n = {n}.',
    'seq.geom.step.index-check': 'Probe: {below} ist noch nicht grösser, {above} schon.',
    'seq.geom.hint.ratio': 'Teile ein Glied durch das vorherige.',
    'seq.geom.hint.times': 'Multipliziere das letzte Glied mit {q}.',
    'seq.geom.hint.fence': 'Von a₁ bis {a} sind es {steps} Schritte, also {steps}-mal mal q.',
    'seq.geom.hint.percent': 'Um {p} % grösser heisst mal {q}.',
    'seq.geom.hint.formula': 'Rechne {eq}.',
    'seq.geom.hint.general': 'Die explizite Formel lautet {eq}.',
    'seq.geom.hint.read': 'Hier ist a₁ = {a1} und q = {q}.',
    'seq.geom.hint.gap': 'Von {ak} bis {am} wird {steps}-mal mit q multipliziert.',
    'seq.geom.hint.root': 'Welche Zahl löst {eq}?',
    'seq.geom.hint.classify': 'Berechne zuerst die Differenzen zweier Nachbarn.',
    'seq.geom.hint.classify2': 'Sind die Differenzen nicht gleich, berechne die Quotienten.',
    'seq.geom.hint.index': 'Gesucht ist das kleinste n mit {eq} grösser als {v}.',
    'seq.geom.hint.log': 'Löse mit dem Logarithmus nach n − 1 auf und runde dann auf.',
    'seq.geom.feedback.off-by-one':
      'Du hast einmal zu oft mit q multipliziert. Von a₁ bis {a} sind es {steps} Schritte: a₁ selbst hat noch kein q.',
    'seq.geom.feedback.off-by-one-formula':
      'Prüfe mit n = 1: Deine Formel muss a₁ = {a1} ergeben. a₁ selbst hat noch kein q, darum ist der Exponent n − 1.',
    'seq.geom.feedback.off-by-one-index': 'Das ist der Exponent n − 1, nicht die Stelle n.',
    'seq.geom.feedback.exponent-as-factor':
      'Du hast mit dem Exponenten multipliziert. Eine Potenz heisst: wiederholt mit q multiplizieren, {eq}.',
    'seq.geom.feedback.ratio-divided':
      '{steps} Schritte mit dem Faktor q ergeben eine Potenz: {eq}. Ziehe die Wurzel, statt zu teilen.',
    'seq.geom.lesson.same-factor':
      'In einer geometrischen Folge wird immer mit der gleichen Zahl multipliziert, dem Quotienten. Bei 3, 6, 12, … ist {q}.',
    'seq.geom.lesson.fence':
      'Wieder Zaunpfähle: Von a₁ bis a₈ sind es 7 Schritte, also 7-mal mal q: {eq} = {v}.',
    'seq.geom.lesson.practice': 'Jetzt du: Bestimme das nächste Glied.',
    'seq.sum.prompt.sum': 'Berechne die Summe {sum}.',
    'seq.sum.prompt.params':
      'Eine arithmetische Folge hat {a1} und {d}. Berechne die Summe der ersten {n} Glieder, {s}.',
    'seq.sum.prompt.sigma': 'Berechne {sum}.',
    'seq.sum.prompt.geom': 'Berechne die Summe {sum}. Sie hat {n} Glieder.',
    'seq.sum.prompt.savings':
      'Du zahlst {n} Jahre lang jeweils am Jahresende {r} auf ein Konto ein. Der Zins beträgt {p} % pro Jahr. Wie viel ist direkt nach der letzten Einzahlung auf dem Konto? Runde auf Rappen.',
    'seq.sum.prompt.count': 'Die Summe {sum} ergibt {total}. Wie viele Glieder hat sie?',
    'seq.sum.step.count-list': 'Zähle die Glieder: {eq} = {n}.',
    'seq.sum.step.count-sigma': 'k läuft von {from} bis {to}. Das sind {eq} = {n} Glieder.',
    'seq.sum.step.first-last': 'Das erste und das letzte Glied: {a1} und {an}.',
    'seq.sum.step.pairs':
      'Erstes plus letztes Glied ergibt {pair}, ebenso das zweite plus das zweitletzte. Vorwärts und rückwärts geschrieben sind es {n} solche Paare, aber jedes Glied ist doppelt gezählt.',
    'seq.sum.step.arith': 'Darum gilt {eq} = {v}.',
    'seq.sum.step.geom-read': 'Hier ist {a1}, {q} und n = {n}.',
    'seq.sum.step.geom': 'Mit der Formel: {eq} = {v}.',
    'seq.sum.step.savings-terms':
      'Die letzte Einzahlung bekommt noch keinen Zins, die erste {k} Jahre lang. Zusammen: {sum}.',
    'seq.sum.step.count-an': 'Das letzte Glied ist {eq}.',
    'seq.sum.step.count-eq': 'Setze in die Summenformel ein: {eq}.',
    'seq.sum.step.count-n':
      'Löse die quadratische Gleichung oder probiere: Die positive Lösung ist n = {n}.',
    'seq.sum.step.count-check': 'Probe: {eq}.',
    'seq.sum.hint.count': 'Zähle zuerst, wie viele Glieder es sind.',
    'seq.sum.hint.sigma':
      'Schreibe die ersten Glieder und das letzte aus: {first} + {second} + … + {last}. k läuft von {from} bis {to}.',
    'seq.sum.hint.gauss':
      'Bilde Paare: Erstes plus letztes Glied ergibt {pair}. Rechne Anzahl Glieder mal {pair} und halbiere.',
    'seq.sum.hint.geom-read': 'Bestimme a₁, q und die Anzahl Glieder n.',
    'seq.sum.hint.geom': 'Verwende {eq} mit n = {n}.',
    'seq.sum.hint.savings':
      'Jede Einzahlung wächst verschieden lange. Das gibt eine geometrische Summe mit {n} Gliedern.',
    'seq.sum.hint.savings-q': 'Der Quotient ist q = {q}.',
    'seq.sum.hint.count-formula':
      'Das letzte Glied ist aₙ = a₁ + (n − 1) · d, die Summe sₙ = n · (a₁ + aₙ) : 2.',
    'seq.sum.hint.count-try': 'Löse die Gleichung nach n auf oder probiere ein paar Werte.',
    'seq.sum.feedback.no-halving':
      'Du hast jedes Glied doppelt gezählt. Vorwärts und rückwärts zusammen ergeben das Doppelte der Summe: Teile noch durch 2.',
    'seq.sum.feedback.term-count':
      'Zähle die Glieder noch einmal: Es sind {n}, auch das letzte gehört dazu.',
    'seq.sum.feedback.term-count-sigma':
      'Von k = {from} bis k = {to} sind es {n} Glieder. Die Differenz der Grenzen allein ist eins zu wenig.',
    'seq.sum.feedback.geom-last-exponent':
      'Die Summe hat {n} Glieder, darum steht in der Formel qⁿ mit n = {n}. Der Exponent des letzten Glieds ist eins kleiner.',
    'seq.sum.lesson.gauss':
      'Schreibe die Summe vorwärts, {forward}, und darunter rückwärts, {backward}. Jede Spalte ergibt 101, und es sind 100 Spalten: 10’100. Damit ist alles doppelt gezählt, die Summe ist 5050.',
    'seq.sum.lesson.gauss-rule':
      'Das gilt für jede arithmetische Summe: Anzahl Glieder mal erstes plus letztes, dann halbieren. {eq}',
    'seq.sum.lesson.shift':
      'Nimm s = {s}. Dann ist 2s = {s2}. Ziehe s von 2s ab: Alles in der Mitte fällt weg, es bleibt 2s − s = 1024 − 1. Also ist s = 1023.',
    'seq.sum.lesson.shift-rule': 'Allgemein, für q ≠ 1: {eq}',
    'seq.sum.lesson.practice': 'Jetzt du: Berechne die Summe.',
    'seq.geom.infinite.option.diverges': 'divergiert',
    'seq.geom.infinite.prompt.basic': 'Berechne den Wert der unendlichen Reihe {sum}.',
    'seq.geom.infinite.prompt.converge':
      'Konvergiert die unendliche Reihe {sum}? Wenn ja, gegen welchen Wert?',
    'seq.geom.infinite.prompt.decimal':
      'Schreibe die periodische Dezimalzahl {x} als vollständig gekürzten Bruch.',
    'seq.geom.infinite.prompt.bounce':
      'Ein Ball fällt aus {h} m Höhe. Nach jedem Aufprall springt er auf {q} der vorherigen Höhe. Welche Strecke legt er insgesamt zurück, wenn er immer weiter springt?',
    'seq.geom.infinite.prompt.first':
      'Eine unendliche geometrische Reihe mit {q} hat den Wert {s}. Bestimme {a1}.',
    'seq.geom.infinite.prompt.area-square':
      'Ein Quadrat hat {a} cm² Fläche. Verbindest du die Mitten seiner Seiten, entsteht ein Quadrat mit der halben Fläche. So geht es immer weiter. Wie gross ist die Summe aller Flächen?',
    'seq.geom.infinite.prompt.area-triangle':
      'Ein Dreieck hat {a} cm² Fläche. Verbindest du die Mitten seiner Seiten, hat das mittlere Dreieck einen Viertel der Fläche. Darin wieder das mittlere Dreieck, und so weiter. Wie gross ist die Summe aller Flächen?',
    'seq.geom.infinite.step.read': 'Das erste Glied ist {a1}, der Quotient {q} = {v}.',
    'seq.geom.infinite.step.read-q': 'Der Quotient ist {q}.',
    'seq.geom.infinite.step.check': 'Es gilt |q| < 1 bei {q}: Die Reihe konvergiert.',
    'seq.geom.infinite.step.formula': 'Also {eq} = {v}.',
    'seq.geom.infinite.step.diverges':
      'Hier ist |q| > 1: Die Glieder werden immer grösser, die Teilsummen nähern sich keinem Wert. Die Reihe divergiert.',
    'seq.geom.infinite.step.diverges-one':
      'Mit q = 1 kommt immer wieder {a1} dazu: Die Teilsummen wachsen über jede Grenze. Die Reihe divergiert.',
    'seq.geom.infinite.step.diverges-minus-one':
      'Mit q = −1 springen die Teilsummen zwischen {a1} und 0 hin und her. Sie nähern sich keinem Wert: Die Reihe divergiert.',
    'seq.geom.infinite.step.decimal-sum': 'Schreibe die Zahl als Reihe: {x} = {tail}',
    'seq.geom.infinite.step.decimal-split': 'Trenne die erste Ziffer ab: {x} = {pre} + ({tail})',
    'seq.geom.infinite.step.decimal-a1q': 'Das ist eine geometrische Reihe mit {a1} und {q}.',
    'seq.geom.infinite.step.decimal-add': 'Zusammen: {eq}.',
    'seq.geom.infinite.step.bounce-split':
      'Der Ball fällt zuerst {h} m. Danach geht er bei jedem Sprung hinauf und wieder hinunter: zuerst {up} m, dann jedes Mal {q} davon.',
    'seq.geom.infinite.step.bounce-total': 'Mit dem ersten Fall: {eq} = {v}, in Metern.',
    'seq.geom.infinite.step.first-eq': 'Setze in die Formel ein: {eq}.',
    'seq.geom.infinite.step.first-solve': 'Löse nach a₁ auf: {eq} = {v}.',
    'seq.geom.infinite.step.area-square':
      'Jedes Quadrat hat die halbe Fläche des vorherigen: Der Quotient ist {q}, das erste Quadrat hat {a} cm².',
    'seq.geom.infinite.step.area-triangle':
      'Jedes Dreieck hat einen Viertel der Fläche des vorherigen: Der Quotient ist {q}, das erste Dreieck hat {a} cm².',
    'seq.geom.infinite.step.area-sum': 'Die Flächen in cm²: {sum}',
    'seq.geom.infinite.hint.q': 'Bestimme zuerst q und prüfe, ob |q| < 1 ist.',
    'seq.geom.infinite.hint.formula': 'Für |q| < 1 gilt {eq}.',
    'seq.geom.infinite.hint.decimal': 'Schreibe die Zahl als Summe: {tail}',
    'seq.geom.infinite.hint.decimal-split':
      'Trenne die erste Ziffer nach dem Komma ab. Der Rest ist {tail}',
    'seq.geom.infinite.hint.decimal-q': 'Der Quotient ist {q}.',
    'seq.geom.infinite.hint.bounce':
      'Zeichne den Weg: einmal hinunter, dann bei jedem Sprung hinauf und wieder hinunter.',
    'seq.geom.infinite.hint.bounce-up': 'Der erste Sprung geht {up} m hinauf und wieder hinunter.',
    'seq.geom.infinite.hint.first': 'Löse die Formel nach a₁ auf.',
    'seq.geom.infinite.hint.area-square': 'Die Flächen bilden eine geometrische Reihe mit q = 1/2.',
    'seq.geom.infinite.hint.area-triangle':
      'Die Flächen bilden eine geometrische Reihe mit q = 1/4.',
    'seq.geom.infinite.feedback.sign-q': 'Achte auf das Vorzeichen: Bei {q} ist {eq}.',
    'seq.geom.infinite.feedback.diverges-anyway':
      'Die Formel gilt nur für |q| < 1. Bei {q} nähern sich die Teilsummen keinem Wert: Die Reihe divergiert.',
    'seq.geom.infinite.feedback.first-term-missed':
      'Im Zähler steht das erste Glied der Reihe. Du hast erst beim zweiten Glied angefangen.',
    'seq.geom.infinite.feedback.bounce-down-only':
      'Du hast nur die Wege nach unten gezählt. Nach jedem Aufprall geht der Ball auch wieder hinauf.',
    'seq.geom.infinite.lesson.halves':
      'Addiere {sum}. Die Teilsummen kommen 1 immer näher: Es fehlt jedes Mal noch die Hälfte des Rests. Wie ein Quadrat, das du halbierst, dann den Rest halbierst, und so weiter: Am Schluss ist es ganz gefüllt.',
    'seq.geom.infinite.lesson.rule':
      'Bei |q| < 1 wird qⁿ beliebig klein. Aus der Summenformel bleibt dann {eq}. Für 1/2 + 1/4 + … ergibt das {ex} = 1.',
    'seq.geom.infinite.lesson.diverge':
      'Bei |q| ≥ 1 klappt das nicht. Die Teilsummen von {sum} wachsen über jede Grenze: Die Reihe divergiert.',
    'seq.geom.infinite.lesson.practice': 'Jetzt du: Berechne den Wert der Reihe.',
    'seq.series.summary.h-sequence': 'Folgen',
    'seq.series.summary.sequence':
      'Eine Folge ist eine Liste von Zahlen a₁, a₂, a₃, …, die Glieder. Explizit gegeben berechnest du jedes Glied direkt aus n, rekursiv jedes aus dem vorherigen.',
    'seq.series.summary.h-arith': 'Arithmetische Folgen',
    'seq.series.summary.arith': 'Es kommt immer die gleiche Differenz d dazu:',
    'seq.series.summary.fence': 'Zaunpfähle: Von a₁ bis aₙ sind es n − 1 Schritte.',
    'seq.series.summary.h-geom': 'Geometrische Folgen',
    'seq.series.summary.geom':
      'Es wird immer mit dem gleichen Quotienten q multipliziert. Wachstum um p % heisst q = 1 + p/100.',
    'seq.series.summary.h-sum': 'Summen',
    'seq.series.summary.arith-sum':
      'Arithmetisch (Gauss): Anzahl Glieder mal erstes plus letztes, halbiert.',
    'seq.series.summary.geom-sum': 'Geometrisch, für q ≠ 1 (verschieben und abziehen):',
    'seq.series.summary.h-infinite': 'Unendliche geometrische Reihen',
    'seq.series.summary.infinite':
      'Prüfe zuerst |q| < 1. Dann konvergiert die Reihe, sonst divergiert sie.',
    'seq.series.summary.word.term': 'Glied',
    'seq.series.summary.word.term.meaning': 'Eine Zahl der Folge; a₅ ist das fünfte Glied.',
    'seq.series.summary.word.arith': 'arithmetische Folge',
    'seq.series.summary.word.arith.meaning': 'Gleiche Differenz d zwischen Nachbarn.',
    'seq.series.summary.word.geom': 'geometrische Folge',
    'seq.series.summary.word.geom.meaning': 'Gleicher Quotient q zwischen Nachbarn.',
    'seq.series.summary.word.series': 'Reihe, Partialsumme',
    'seq.series.summary.word.series.meaning':
      'Die Summe der Glieder; sₙ ist die Summe der ersten n.',
    'seq.series.summary.word.converge': 'konvergieren',
    'seq.series.summary.word.converge.meaning': 'Die Teilsummen nähern sich einem Grenzwert.',
    'seq.use.savings.who': 'Sparen für eine Reise',
    'seq.use.savings.said':
      'Du zahlst jedes Jahr am Jahresende {fr100000} ein, zum Beispiel zu 2 % Zins. Jede Einzahlung wächst verschieden lange: Das Guthaben ist eine geometrische Summe. Nach 10 Jahren sind es {fr1094972}. Der echte Zins ist eine Annahme.',
    'seq.use.savings.years': 'Jahre',
    'seq.use.savings.paid': 'eingezahlt',
    'seq.use.savings.balance': 'Guthaben',
    'seq.use.medication.who': 'Ein Medikament regelmässig nehmen',
    'seq.use.medication.said':
      'Ein vereinfachtes Beispiel: Alle 6 Stunden nimmst du 400 mg, und in 6 Stunden baut der Körper die Hälfte ab. Kurz nach einer Dosis ist die Menge {sum}. Sie nähert sich 800 mg, wird aber nie grösser.',
    'seq.use.medication.doses': 'Anzahl Dosen',
    'seq.use.medication.amount': 'Menge kurz nach der letzten Dosis',
    'seq.use.pipes.who': 'Ein Logistiker EFZ',
    'seq.use.pipes.said':
      'Rohre werden im Lager in Dreiecken gestapelt: oben 1, darunter 2, dann 3. Bei n Reihen sind es 1 + 2 + … + n = n · (n + 1) : 2 Rohre. Bei 10 Reihen sind es 55.',
    'seq.use.pipes.rows': 'Reihen',
    'seq.use.pipes.count': 'Anzahl Rohre',
    'seq.use.spindle.who': 'Eine Polymechanikerin EFZ',
    'seq.use.spindle.said':
      'Die Drehzahlen einer Bohrmaschine sind in Stufen eingeteilt. Oft ist jede Stufe gleich viel mal grösser als die vorherige: eine geometrische Folge. Bei den Normzahlen der Reihe R10 ist q ≈ 1.26, nach 10 Stufen ist der Wert 10-mal so gross.',
    'seq.use.spindle.step': 'Stufe',
    'seq.use.spindle.speed': 'Drehzahl',
    'seq.use.pension.who': 'Ein Studium in Versicherungsmathematik',
    'seq.use.pension.said':
      'Eine Aktuarin berechnet, was eine Rente heute wert ist, die 20 Jahre lang jedes Jahr {fr100000} auszahlt. Bei 2 % Zins ist jede spätere Zahlung heute weniger wert: {sum}. Das ist eine geometrische Summe mit q = 1/1.02.',
    'seq.use.pension.sum': '1000 plus 1000 durch 1.02 plus 1000 durch 1.02 hoch 2 und so weiter',
  },
  'fr-CH': {
    'seq.series.sigma': 'somme pour k de {from} à {to} de {body}',
    'seq.series.w.etc': 'et ainsi de suite',
    'seq.series.w.gt': 'plus grand que',
    'seq.series.w.approx': 'environ égal à',
    'seq.series.w.plus': 'plus',
    'seq.series.w.minus': 'moins',
    'seq.series.w.point': 'virgule',
    'seq.arith.prompt.next': 'La suite {list} est arithmétique. Détermine le terme suivant.',
    'seq.arith.prompt.table':
      'Le tableau montre les premiers termes d’une suite arithmétique. Détermine {a}.',
    'seq.arith.prompt.term': 'Une suite arithmétique a {a1} et {d}. Calcule {a}.',
    'seq.arith.prompt.formula':
      'La suite arithmétique commence par {list}. Donne la formule explicite de {a}.',
    'seq.arith.prompt.diff':
      'Dans une suite arithmétique, on a {ak} et {am}. Détermine la raison d.',
    'seq.arith.prompt.first': 'Dans une suite arithmétique, on a {ak} et {am}. Détermine {a1}.',
    'seq.arith.prompt.recursive': `Une suite est donnée par récurrence${NBSP}: {rule}. De plus, {ak}. Détermine {a1}.`,
    'seq.arith.prompt.index': `Une suite arithmétique a {a1} et {d}. Le nombre {v} est un terme de cette suite. Le combientième${NNBSP}? Donne n.`,
    'seq.arith.prompt.seats': `Dans un théâtre, la première rangée a {a1} places. Chaque rangée a {d, plural, one {# place} other {# places}} de plus que la précédente. Combien de places a la rangée {n}${NNBSP}?`,
    'seq.arith.step.diff': `La différence de deux voisins${NBSP}: {eq} = {d}.`,
    'seq.arith.step.next': `Le terme suivant${NBSP}: {eq} = {v}.`,
    'seq.arith.step.steps': 'De a₁ à {a}, il y a {steps} pas, chacun de d.',
    'seq.arith.step.formula': 'Donc {eq}.',
    'seq.arith.step.result': `Calcule${NBSP}: {eq} = {v}.`,
    'seq.arith.step.word': 'C’est une suite arithmétique avec {a1} et {d}. On cherche {a}.',
    'seq.arith.step.read': `Lis${NBSP}: {a1} et {d}.`,
    'seq.arith.step.insert': `Remplace dans aₙ = a₁ + (n − 1) · d${NBSP}: {eq}.`,
    'seq.arith.step.simplify': `Simplifie${NBSP}: {eq}.`,
    'seq.arith.step.gap': 'De {ak} à {am}, il y a {steps} pas.',
    'seq.arith.step.gap-eq': `Ces pas ensemble${NBSP}: {eq} = {diff}.`,
    'seq.arith.step.d': `Divise par le nombre de pas${NBSP}: {eq}.`,
    'seq.arith.step.recursive':
      'Chaque terme est le précédent plus {d}. La suite est arithmétique de raison {d}.',
    'seq.arith.step.back': 'De a₁ à {a}, il y a {steps} pas. Parcours-les à l’envers.',
    'seq.arith.step.index-eq': `Pose aₙ égal au nombre${NBSP}: {eq}.`,
    'seq.arith.step.index-solve': `Résous pour n${NBSP}: {eq1}, donc {eq2}.`,
    'seq.arith.step.index-n': 'Donc {eq}.',
    'seq.arith.hint.diff': 'Calcule la différence de deux voisins.',
    'seq.arith.hint.add': 'Ajoute {d} au dernier terme.',
    'seq.arith.hint.fence': `Comme pour les piquets d’une clôture${NBSP}: de a₁ à {a}, il y a {steps} pas.`,
    'seq.arith.hint.formula': 'Calcule {eq}.',
    'seq.arith.hint.general': 'La formule explicite est {eq}.',
    'seq.arith.hint.read': 'Ici, a₁ = {a1} et d = {d}.',
    'seq.arith.hint.gap': 'De {ak} à {am}, il y a {steps} pas.',
    'seq.arith.hint.divide': 'Les {steps} pas ensemble donnent {diff}. Divise.',
    'seq.arith.hint.back': 'Depuis {a}, recule de {steps} pas.',
    'seq.arith.hint.recursive': `La règle dit${NBSP}: chaque terme est le précédent plus {d}.`,
    'seq.arith.hint.index': 'Résous l’équation {eq}.',
    'seq.arith.hint.index-steps':
      'L’écart {diff} est fait de pas de {d}. Le rang n vaut un de plus que le nombre de pas.',
    'seq.arith.feedback.off-by-one': `Tu as compté {n} pas. De a₁ à {a}, il n’y en a que {steps}, comme pour les piquets d’une clôture${NBSP}: {n} piquets, {steps} intervalles.`,
    'seq.arith.feedback.off-by-one-back':
      'De a₁ à {a}, il y a {steps} pas, un de moins que le rang.',
    'seq.arith.feedback.off-by-one-formula': `Vérifie avec n = 1${NBSP}: ta formule doit donner a₁ = {a1}. Jusqu’à aₙ, il y a n − 1 pas, pas n.`,
    'seq.arith.feedback.no-start':
      'Tu as oublié la valeur de départ. La suite commence à {a1}, puis viennent les pas.',
    'seq.arith.feedback.gap':
      'Tu as divisé par {terms}, le nombre de termes. Mais de {ak} à {am}, il y a {steps} pas.',
    'seq.arith.feedback.index': `C’est le nombre de pas depuis a₁. Quel rang atteins-tu après autant de pas${NNBSP}?`,
    'seq.arith.lesson.same-step':
      'Dans une suite arithmétique, on ajoute toujours le même nombre, la raison. Pour 7, 11, 15, …, on a {d}.',
    'seq.arith.lesson.fence': `Pour a₂₀, pas besoin d’écrire 20 termes. a₁ est le premier piquet de la clôture. Jusqu’au 20e piquet, il y a 19 intervalles, chacun de longueur d${NBSP}: {eq} = {v}.`,
    'seq.arith.lesson.practice': `À toi${NBSP}: calcule le terme.`,
    'seq.geom.option.arith': 'arithmétique',
    'seq.geom.option.geom': 'géométrique',
    'seq.geom.option.neither': 'ni l’un ni l’autre',
    'seq.geom.prompt.next': 'La suite {list} est géométrique. Détermine le terme suivant.',
    'seq.geom.prompt.term': 'Une suite géométrique a {a1} et {q}. Calcule {a}.',
    'seq.geom.prompt.formula':
      'La suite géométrique commence par {list}. Donne la formule explicite de {a}.',
    'seq.geom.prompt.ratio':
      'Dans une suite géométrique, on a {ak} et {am}. Détermine la raison q.',
    'seq.geom.prompt.ratio-positive':
      'Dans une suite géométrique de raison positive, on a {ak} et {am}. Détermine la raison q.',
    'seq.geom.prompt.classify': `La suite {list} est-elle arithmétique, géométrique ou ni l’un ni l’autre${NNBSP}?`,
    'seq.geom.prompt.percent': `Une suite commence par {a1}. Chaque terme est plus grand de {p}${NNBSP}% que le précédent. Calcule {a} à deux décimales.`,
    'seq.geom.prompt.index': `Une suite géométrique a {a1} et {q}. À partir de quel terme aₙ est-il plus grand que {bound}${NNBSP}? Donne n.`,
    'seq.geom.step.ratio': `Le quotient de deux voisins${NBSP}: {eq} = {q}.`,
    'seq.geom.step.next': `Le terme suivant${NBSP}: {eq} = {v}.`,
    'seq.geom.step.steps': 'De a₁ à {a}, il y a {steps} pas, et à chacun on multiplie par q.',
    'seq.geom.step.formula': 'Donc {eq}.',
    'seq.geom.step.result': `Calcule${NBSP}: {eq} = {v}.`,
    'seq.geom.step.read': `Lis${NBSP}: {a1} et {q}.`,
    'seq.geom.step.insert': `Remplace dans aₙ = a₁ · qⁿ⁻¹${NBSP}: {eq}.`,
    'seq.geom.step.gap': 'De {ak} à {am}, il y a {steps} pas, chacun fois q.',
    'seq.geom.step.gap-eq': 'Donc {eq} = {r}.',
    'seq.geom.step.root-even': `Quel nombre positif au carré donne {r}${NNBSP}? Donc {q}.`,
    'seq.geom.step.root-odd': `Quel nombre au cube donne exactement {r}${NNBSP}? Donc {q}.`,
    'seq.geom.step.diffs': `Les différences de deux voisins${NBSP}: {list}.`,
    'seq.geom.step.is-arith': `Les différences valent toutes {d}${NBSP}: la suite est arithmétique.`,
    'seq.geom.step.ratios': `Les différences ne sont pas égales. Les quotients${NBSP}: {list}.`,
    'seq.geom.step.is-geom': `Les quotients valent tous {q}${NBSP}: la suite est géométrique.`,
    'seq.geom.step.is-neither': `Ni les différences ni les quotients ne sont égaux${NBSP}: la suite n’est ni arithmétique ni géométrique.`,
    'seq.geom.step.percent': `Plus grand de {p}${NNBSP}% signifie${NBSP}: {q}.`,
    'seq.geom.step.rounded': `Avec la calculatrice${NBSP}: {a} ≈ {v}.`,
    'seq.geom.step.index-eq': `On cherche le plus petit n avec {ineq}. Divise par a₁${NBSP}: {eq}.`,
    'seq.geom.step.index-log': `Prends le logarithme${NBSP}: {ineq} ≈ {v}.`,
    'seq.geom.step.index-n':
      'Le plus petit nombre entier qui convient est n − 1 = {k}, donc n = {n}.',
    'seq.geom.step.index-check': `Vérification${NBSP}: {below} n’est pas encore plus grand, {above} l’est.`,
    'seq.geom.hint.ratio': 'Divise un terme par le précédent.',
    'seq.geom.hint.times': 'Multiplie le dernier terme par {q}.',
    'seq.geom.hint.fence': 'De a₁ à {a}, il y a {steps} pas, donc {steps} fois fois q.',
    'seq.geom.hint.percent': `Plus grand de {p}${NNBSP}% signifie fois {q}.`,
    'seq.geom.hint.formula': 'Calcule {eq}.',
    'seq.geom.hint.general': 'La formule explicite est {eq}.',
    'seq.geom.hint.read': 'Ici, a₁ = {a1} et q = {q}.',
    'seq.geom.hint.gap': 'De {ak} à {am}, on multiplie {steps} fois par q.',
    'seq.geom.hint.root': `Quel nombre résout {eq}${NNBSP}?`,
    'seq.geom.hint.classify': 'Calcule d’abord les différences de deux voisins.',
    'seq.geom.hint.classify2': 'Si les différences ne sont pas égales, calcule les quotients.',
    'seq.geom.hint.index': 'On cherche le plus petit n avec {eq} plus grand que {v}.',
    'seq.geom.hint.log': 'Résous pour n − 1 avec le logarithme, puis arrondis vers le haut.',
    'seq.geom.feedback.off-by-one': `Tu as multiplié une fois de trop par q. De a₁ à {a}, il y a {steps} pas${NBSP}: a₁ lui-même n’a pas encore de q.`,
    'seq.geom.feedback.off-by-one-formula': `Vérifie avec n = 1${NBSP}: ta formule doit donner a₁ = {a1}. a₁ lui-même n’a pas encore de q, c’est pourquoi l’exposant est n − 1.`,
    'seq.geom.feedback.off-by-one-index': 'C’est l’exposant n − 1, pas le rang n.',
    'seq.geom.feedback.exponent-as-factor': `Tu as multiplié par l’exposant. Une puissance signifie multiplier par q de façon répétée${NBSP}: {eq}.`,
    'seq.geom.feedback.ratio-divided': `{steps} pas avec le facteur q donnent une puissance${NBSP}: {eq}. Prends la racine au lieu de diviser.`,
    'seq.geom.lesson.same-factor':
      'Dans une suite géométrique, on multiplie toujours par le même nombre, la raison. Pour 3, 6, 12, …, on a {q}.',
    'seq.geom.lesson.fence': `Encore des piquets${NBSP}: de a₁ à a₈, il y a 7 pas, donc 7 fois fois q${NBSP}: {eq} = {v}.`,
    'seq.geom.lesson.practice': `À toi${NBSP}: détermine le terme suivant.`,
    'seq.sum.prompt.sum': 'Calcule la somme {sum}.',
    'seq.sum.prompt.params':
      'Une suite arithmétique a {a1} et {d}. Calcule la somme des {n} premiers termes, {s}.',
    'seq.sum.prompt.sigma': 'Calcule {sum}.',
    'seq.sum.prompt.geom': 'Calcule la somme {sum}. Elle a {n} termes.',
    'seq.sum.prompt.savings': `Pendant {n} ans, tu verses {r} sur un compte à la fin de chaque année. L’intérêt est de {p}${NNBSP}% par an. Combien y a-t-il sur le compte juste après le dernier versement${NNBSP}? Arrondis au centime.`,
    'seq.sum.prompt.count': `La somme {sum} vaut {total}. Combien de termes a-t-elle${NNBSP}?`,
    'seq.sum.step.count-list': `Compte les termes${NBSP}: {eq} = {n}.`,
    'seq.sum.step.count-sigma': 'k va de {from} à {to}. Cela fait {eq} = {n} termes.',
    'seq.sum.step.first-last': `Le premier et le dernier terme${NBSP}: {a1} et {an}.`,
    'seq.sum.step.pairs':
      'Le premier plus le dernier terme donnent {pair}, de même le deuxième plus l’avant-dernier. Écrite à l’endroit et à l’envers, la somme forme {n} paires de ce type, mais chaque terme est compté deux fois.',
    'seq.sum.step.arith': 'C’est pourquoi {eq} = {v}.',
    'seq.sum.step.geom-read': 'Ici, {a1}, {q} et n = {n}.',
    'seq.sum.step.geom': `Avec la formule${NBSP}: {eq} = {v}.`,
    'seq.sum.step.savings-terms': `Le dernier versement ne rapporte pas encore d’intérêt, le premier en rapporte pendant {k} ans. Ensemble${NBSP}: {sum}.`,
    'seq.sum.step.count-an': 'Le dernier terme est {eq}.',
    'seq.sum.step.count-eq': `Remplace dans la formule de la somme${NBSP}: {eq}.`,
    'seq.sum.step.count-n': `Résous l’équation du second degré ou essaie${NBSP}: la solution positive est n = {n}.`,
    'seq.sum.step.count-check': `Vérification${NBSP}: {eq}.`,
    'seq.sum.hint.count': 'Compte d’abord combien il y a de termes.',
    'seq.sum.hint.sigma': `Écris les premiers termes et le dernier${NBSP}: {first} + {second} + … + {last}. k va de {from} à {to}.`,
    'seq.sum.hint.gauss': `Forme des paires${NBSP}: le premier plus le dernier terme donnent {pair}. Calcule le nombre de termes fois {pair} et prends la moitié.`,
    'seq.sum.hint.geom-read': 'Détermine a₁, q et le nombre de termes n.',
    'seq.sum.hint.geom': 'Utilise {eq} avec n = {n}.',
    'seq.sum.hint.savings':
      'Chaque versement croît pendant une durée différente. Cela donne une somme géométrique de {n} termes.',
    'seq.sum.hint.savings-q': 'La raison est q = {q}.',
    'seq.sum.hint.count-formula':
      'Le dernier terme est aₙ = a₁ + (n − 1) · d, la somme sₙ = n · (a₁ + aₙ) : 2.',
    'seq.sum.hint.count-try': 'Résous l’équation pour n ou essaie quelques valeurs.',
    'seq.sum.feedback.no-halving': `Tu as compté chaque terme deux fois. À l’endroit et à l’envers ensemble, cela fait le double de la somme${NBSP}: divise encore par 2.`,
    'seq.sum.feedback.term-count': `Compte encore une fois les termes${NBSP}: il y en a {n}, le dernier compris.`,
    'seq.sum.feedback.term-count-sigma':
      'De k = {from} à k = {to}, il y a {n} termes. La différence des bornes seule donne un de trop peu.',
    'seq.sum.feedback.geom-last-exponent':
      'La somme a {n} termes, c’est pourquoi la formule contient qⁿ avec n = {n}. L’exposant du dernier terme est plus petit d’un.',
    'seq.sum.lesson.gauss': `Écris la somme à l’endroit, {forward}, et en dessous à l’envers, {backward}. Chaque colonne donne 101, et il y a 100 colonnes${NBSP}: 10${NNBSP}100. Tout est compté deux fois, la somme vaut 5050.`,
    'seq.sum.lesson.gauss-rule': `Cela vaut pour toute somme arithmétique${NBSP}: nombre de termes fois premier plus dernier, puis prendre la moitié. {eq}`,
    'seq.sum.lesson.shift': `Prends s = {s}. Alors 2s = {s2}. Soustrais s de 2s${NBSP}: tout ce qui est au milieu disparaît, il reste 2s − s = 1024 − 1. Donc s = 1023.`,
    'seq.sum.lesson.shift-rule': `En général, pour q ≠ 1${NBSP}: {eq}`,
    'seq.sum.lesson.practice': `À toi${NBSP}: calcule la somme.`,
    'seq.geom.infinite.option.diverges': 'diverge',
    'seq.geom.infinite.prompt.basic': 'Calcule la valeur de la série infinie {sum}.',
    'seq.geom.infinite.prompt.converge': `La série infinie {sum} converge-t-elle${NNBSP}? Si oui, vers quelle valeur${NNBSP}?`,
    'seq.geom.infinite.prompt.decimal':
      'Écris le nombre décimal périodique {x} sous forme de fraction irréductible.',
    'seq.geom.infinite.prompt.bounce': `Une balle tombe d’une hauteur de {h} m. Après chaque rebond, elle remonte à {q} de la hauteur précédente. Quelle distance parcourt-elle en tout si elle rebondit sans fin${NNBSP}?`,
    'seq.geom.infinite.prompt.first':
      'Une série géométrique infinie avec {q} a la valeur {s}. Détermine {a1}.',
    'seq.geom.infinite.prompt.area-square': `Un carré a une aire de {a} cm². Si tu relies les milieux de ses côtés, tu obtiens un carré d’aire moitié. Et ainsi de suite, sans fin. Quelle est la somme de toutes les aires${NNBSP}?`,
    'seq.geom.infinite.prompt.area-triangle': `Un triangle a une aire de {a} cm². Si tu relies les milieux de ses côtés, le triangle du milieu a le quart de l’aire. Dans celui-ci, à nouveau le triangle du milieu, et ainsi de suite. Quelle est la somme de toutes les aires${NNBSP}?`,
    'seq.geom.infinite.step.read': 'Le premier terme est {a1}, la raison {q} = {v}.',
    'seq.geom.infinite.step.read-q': 'La raison est {q}.',
    'seq.geom.infinite.step.check': `On a |q| < 1 pour {q}${NBSP}: la série converge.`,
    'seq.geom.infinite.step.formula': 'Donc {eq} = {v}.',
    'seq.geom.infinite.step.diverges': `Ici, |q| > 1${NBSP}: les termes deviennent toujours plus grands, les sommes partielles ne s’approchent d’aucune valeur. La série diverge.`,
    'seq.geom.infinite.step.diverges-one': `Avec q = 1, on ajoute toujours à nouveau {a1}${NBSP}: les sommes partielles dépassent toute borne. La série diverge.`,
    'seq.geom.infinite.step.diverges-minus-one': `Avec q = −1, les sommes partielles sautent entre {a1} et 0. Elles ne s’approchent d’aucune valeur${NBSP}: la série diverge.`,
    'seq.geom.infinite.step.decimal-sum': `Écris le nombre comme une série${NBSP}: {x} = {tail}`,
    'seq.geom.infinite.step.decimal-split': `Sépare le premier chiffre${NBSP}: {x} = {pre} + ({tail})`,
    'seq.geom.infinite.step.decimal-a1q': 'C’est une série géométrique avec {a1} et {q}.',
    'seq.geom.infinite.step.decimal-add': `Ensemble${NBSP}: {eq}.`,
    'seq.geom.infinite.step.bounce-split': `La balle tombe d’abord de {h} m. Ensuite, à chaque rebond, elle monte et redescend${NBSP}: d’abord {up} m, puis chaque fois {q} de cela.`,
    'seq.geom.infinite.step.bounce-total': `Avec la première chute${NBSP}: {eq} = {v}, en mètres.`,
    'seq.geom.infinite.step.first-eq': `Remplace dans la formule${NBSP}: {eq}.`,
    'seq.geom.infinite.step.first-solve': `Résous pour a₁${NBSP}: {eq} = {v}.`,
    'seq.geom.infinite.step.area-square': `Chaque carré a la moitié de l’aire du précédent${NBSP}: la raison est {q}, le premier carré a {a} cm².`,
    'seq.geom.infinite.step.area-triangle': `Chaque triangle a le quart de l’aire du précédent${NBSP}: la raison est {q}, le premier triangle a {a} cm².`,
    'seq.geom.infinite.step.area-sum': `Les aires en cm²${NBSP}: {sum}`,
    'seq.geom.infinite.hint.q': 'Détermine d’abord q et vérifie si |q| < 1.',
    'seq.geom.infinite.hint.formula': 'Pour |q| < 1, on a {eq}.',
    'seq.geom.infinite.hint.decimal': `Écris le nombre comme une somme${NBSP}: {tail}`,
    'seq.geom.infinite.hint.decimal-split':
      'Sépare le premier chiffre après la virgule. Le reste est {tail}',
    'seq.geom.infinite.hint.decimal-q': 'La raison est {q}.',
    'seq.geom.infinite.hint.bounce': `Dessine le chemin${NBSP}: une fois vers le bas, puis à chaque rebond vers le haut et de nouveau vers le bas.`,
    'seq.geom.infinite.hint.bounce-up': 'Le premier rebond monte de {up} m et redescend.',
    'seq.geom.infinite.hint.first': 'Résous la formule pour a₁.',
    'seq.geom.infinite.hint.area-square': 'Les aires forment une série géométrique avec q = 1/2.',
    'seq.geom.infinite.hint.area-triangle': 'Les aires forment une série géométrique avec q = 1/4.',
    'seq.geom.infinite.feedback.sign-q': `Attention au signe${NBSP}: pour {q}, on a {eq}.`,
    'seq.geom.infinite.feedback.diverges-anyway': `La formule ne vaut que pour |q| < 1. Pour {q}, les sommes partielles ne s’approchent d’aucune valeur${NBSP}: la série diverge.`,
    'seq.geom.infinite.feedback.first-term-missed':
      'Au numérateur, il y a le premier terme de la série. Tu as commencé au deuxième terme.',
    'seq.geom.infinite.feedback.bounce-down-only':
      'Tu n’as compté que les trajets vers le bas. Après chaque rebond, la balle remonte aussi.',
    'seq.geom.infinite.lesson.halves': `Additionne {sum}. Les sommes partielles s’approchent toujours plus de 1${NBSP}: il manque chaque fois encore la moitié du reste. Comme un carré que tu partages en deux, puis tu partages le reste en deux, et ainsi de suite${NBSP}: à la fin, il est entièrement rempli.`,
    'seq.geom.infinite.lesson.rule':
      'Pour |q| < 1, qⁿ devient aussi petit qu’on veut. De la formule de la somme, il reste alors {eq}. Pour 1/2 + 1/4 + …, cela donne {ex} = 1.',
    'seq.geom.infinite.lesson.diverge': `Pour |q| ≥ 1, cela ne marche pas. Les sommes partielles de {sum} dépassent toute borne${NBSP}: la série diverge.`,
    'seq.geom.infinite.lesson.practice': `À toi${NBSP}: calcule la valeur de la série.`,
    'seq.series.summary.h-sequence': 'Suites',
    'seq.series.summary.sequence': `Une suite est une liste de nombres a₁, a₂, a₃, …, ses termes. Donnée de façon explicite, tu calcules chaque terme directement à partir de n${NNBSP}; par récurrence, chacun à partir du précédent.`,
    'seq.series.summary.h-arith': 'Suites arithmétiques',
    'seq.series.summary.arith': `On ajoute toujours la même raison d${NBSP}:`,
    'seq.series.summary.fence': `Piquets de clôture${NBSP}: de a₁ à aₙ, il y a n − 1 pas.`,
    'seq.series.summary.h-geom': 'Suites géométriques',
    'seq.series.summary.geom': `On multiplie toujours par la même raison q. Une croissance de p${NNBSP}% signifie q = 1 + p/100.`,
    'seq.series.summary.h-sum': 'Sommes',
    'seq.series.summary.arith-sum': `Arithmétique (Gauss)${NBSP}: nombre de termes fois premier plus dernier, divisé par deux.`,
    'seq.series.summary.geom-sum': `Géométrique, pour q ≠ 1 (décaler et soustraire)${NBSP}:`,
    'seq.series.summary.h-infinite': 'Séries géométriques infinies',
    'seq.series.summary.infinite': `Vérifie d’abord |q| < 1. Alors la série converge${NNBSP}; sinon, elle diverge.`,
    'seq.series.summary.word.term': 'terme',
    'seq.series.summary.word.term.meaning': `Un nombre de la suite${NNBSP}; a₅ est le cinquième terme.`,
    'seq.series.summary.word.arith': 'suite arithmétique',
    'seq.series.summary.word.arith.meaning': 'Même différence d entre voisins.',
    'seq.series.summary.word.geom': 'suite géométrique',
    'seq.series.summary.word.geom.meaning': 'Même quotient q entre voisins.',
    'seq.series.summary.word.series': 'série, somme partielle',
    'seq.series.summary.word.series.meaning': `La somme des termes${NNBSP}; sₙ est la somme des n premiers.`,
    'seq.series.summary.word.converge': 'converger',
    'seq.series.summary.word.converge.meaning': 'Les sommes partielles s’approchent d’une limite.',
    'seq.use.savings.who': 'Économiser pour un voyage',
    'seq.use.savings.said': `Tu verses {fr100000} à la fin de chaque année, par exemple à 2${NNBSP}% d’intérêt. Chaque versement croît pendant une durée différente${NBSP}: l’avoir est une somme géométrique. Après 10 ans, il y a {fr1094972}. Le vrai taux d’intérêt est une hypothèse.`,
    'seq.use.savings.years': 'années',
    'seq.use.savings.paid': 'versé',
    'seq.use.savings.balance': 'avoir',
    'seq.use.medication.who': 'Prendre un médicament régulièrement',
    'seq.use.medication.said': `Un exemple simplifié${NBSP}: tu prends 400 mg toutes les 6 heures, et en 6 heures le corps en élimine la moitié. Juste après une dose, la quantité est {sum}. Elle s’approche de 800 mg, mais ne la dépasse jamais.`,
    'seq.use.medication.doses': 'nombre de doses',
    'seq.use.medication.amount': 'quantité juste après la dernière dose',
    'seq.use.pipes.who': 'Un logisticien CFC',
    'seq.use.pipes.said': `Au dépôt, les tuyaux sont empilés en triangles${NBSP}: 1 en haut, 2 en dessous, puis 3. Avec n rangées, il y a 1 + 2 + … + n = n · (n + 1) : 2 tuyaux. Avec 10 rangées, cela fait 55.`,
    'seq.use.pipes.rows': 'rangées',
    'seq.use.pipes.count': 'nombre de tuyaux',
    'seq.use.spindle.who': 'Une polymécanicienne CFC',
    'seq.use.spindle.said': `Les vitesses de rotation d’une perceuse sont réparties en paliers. Souvent, chaque palier est le même nombre de fois plus grand que le précédent${NBSP}: une suite géométrique. Pour les nombres normaux de la série R10, q ≈ 1,26${NNBSP}; après 10 paliers, la valeur est 10 fois plus grande.`,
    'seq.use.spindle.step': 'palier',
    'seq.use.spindle.speed': 'vitesse de rotation',
    'seq.use.pension.who': 'Des études en sciences actuarielles',
    'seq.use.pension.said': `Une actuaire calcule ce que vaut aujourd’hui une rente qui verse {fr100000} chaque année pendant 20 ans. À 2${NNBSP}% d’intérêt, chaque paiement ultérieur vaut moins aujourd’hui${NBSP}: {sum}. C’est une somme géométrique avec q = 1/1,02.`,
    'seq.use.pension.sum':
      '1000 plus 1000 divisé par 1,02 plus 1000 divisé par 1,02 au carré et ainsi de suite',
  },
  'it-CH': {
    'seq.series.sigma': 'somma per k da {from} a {to} di {body}',
    'seq.series.w.etc': 'e così via',
    'seq.series.w.gt': 'maggiore di',
    'seq.series.w.approx': 'circa uguale a',
    'seq.series.w.plus': 'più',
    'seq.series.w.minus': 'meno',
    'seq.series.w.point': 'virgola',
    'seq.arith.prompt.next': 'La successione {list} è aritmetica. Determina il termine seguente.',
    'seq.arith.prompt.table':
      'La tabella mostra i primi termini di una successione aritmetica. Determina {a}.',
    'seq.arith.prompt.term': 'Una successione aritmetica ha {a1} e {d}. Calcola {a}.',
    'seq.arith.prompt.formula':
      'La successione aritmetica inizia con {list}. Indica la formula esplicita per {a}.',
    'seq.arith.prompt.diff':
      'In una successione aritmetica si ha {ak} e {am}. Determina la differenza d.',
    'seq.arith.prompt.first': 'In una successione aritmetica si ha {ak} e {am}. Determina {a1}.',
    'seq.arith.prompt.recursive':
      'Una successione è data in modo ricorsivo: {rule}. Inoltre {ak}. Determina {a1}.',
    'seq.arith.prompt.index':
      'Una successione aritmetica ha {a1} e {d}. Il numero {v} è un termine di questa successione. Quale? Indica n.',
    'seq.arith.prompt.seats':
      'In un teatro la prima fila ha {a1} posti. Ogni fila ha {d, plural, one {# posto} other {# posti}} in più di quella precedente. Quanti posti ha la fila {n}?',
    'seq.arith.step.diff': 'La differenza tra due termini vicini: {eq} = {d}.',
    'seq.arith.step.next': 'Il termine seguente: {eq} = {v}.',
    'seq.arith.step.steps': 'Da a₁ a {a} ci sono {steps} passi, ognuno di d.',
    'seq.arith.step.formula': 'Quindi {eq}.',
    'seq.arith.step.result': 'Calcola: {eq} = {v}.',
    'seq.arith.step.word': 'È una successione aritmetica con {a1} e {d}. Si cerca {a}.',
    'seq.arith.step.read': 'Leggi: {a1} e {d}.',
    'seq.arith.step.insert': 'Sostituisci in aₙ = a₁ + (n − 1) · d: {eq}.',
    'seq.arith.step.simplify': 'Semplifica: {eq}.',
    'seq.arith.step.gap': 'Da {ak} a {am} ci sono {steps} passi.',
    'seq.arith.step.gap-eq': 'Questi passi insieme: {eq} = {diff}.',
    'seq.arith.step.d': 'Dividi per il numero di passi: {eq}.',
    'seq.arith.step.recursive':
      'Ogni termine è il precedente più {d}. La successione è aritmetica con differenza {d}.',
    'seq.arith.step.back': 'Da a₁ a {a} ci sono {steps} passi. Percorrili all’indietro.',
    'seq.arith.step.index-eq': 'Poni aₙ uguale al numero: {eq}.',
    'seq.arith.step.index-solve': 'Risolvi rispetto a n: {eq1}, quindi {eq2}.',
    'seq.arith.step.index-n': 'Quindi {eq}.',
    'seq.arith.hint.diff': 'Calcola la differenza tra due termini vicini.',
    'seq.arith.hint.add': 'Aggiungi {d} all’ultimo termine.',
    'seq.arith.hint.fence':
      'Come per i pali di una staccionata: da a₁ a {a} ci sono {steps} passi.',
    'seq.arith.hint.formula': 'Calcola {eq}.',
    'seq.arith.hint.general': 'La formula esplicita è {eq}.',
    'seq.arith.hint.read': 'Qui a₁ = {a1} e d = {d}.',
    'seq.arith.hint.gap': 'Da {ak} a {am} ci sono {steps} passi.',
    'seq.arith.hint.divide': 'I {steps} passi insieme danno {diff}. Dividi.',
    'seq.arith.hint.back': 'Parti da {a} e torna indietro di {steps} passi.',
    'seq.arith.hint.recursive': 'La regola dice: ogni termine è il precedente più {d}.',
    'seq.arith.hint.index': 'Risolvi l’equazione {eq}.',
    'seq.arith.hint.index-steps':
      'La distanza {diff} è fatta di passi di {d}. Il posto n è uno in più del numero di passi.',
    'seq.arith.feedback.off-by-one':
      'Hai contato {n} passi. Da a₁ a {a} ce ne sono solo {steps}, come per i pali di una staccionata: {n} pali, {steps} spazi.',
    'seq.arith.feedback.off-by-one-back':
      'Da a₁ a {a} ci sono {steps} passi, uno in meno del posto.',
    'seq.arith.feedback.off-by-one-formula':
      'Verifica con n = 1: la tua formula deve dare a₁ = {a1}. Fino ad aₙ ci sono n − 1 passi, non n.',
    'seq.arith.feedback.no-start':
      'Hai dimenticato il valore iniziale. La successione inizia da {a1}, poi si aggiungono i passi.',
    'seq.arith.feedback.gap':
      'Hai diviso per {terms}, il numero di termini. Ma da {ak} a {am} ci sono {steps} passi.',
    'seq.arith.feedback.index':
      'Questo è il numero di passi da a₁. A quale posto arrivi dopo tanti passi?',
    'seq.arith.lesson.same-step':
      'In una successione aritmetica si aggiunge sempre lo stesso numero, la differenza. Per 7, 11, 15, … si ha {d}.',
    'seq.arith.lesson.fence':
      'Per a₂₀ non devi scrivere 20 termini. a₁ è il primo palo della staccionata. Fino al 20° palo ci sono 19 spazi, ognuno lungo d: {eq} = {v}.',
    'seq.arith.lesson.practice': 'Ora tocca a te: calcola il termine.',
    'seq.geom.option.arith': 'aritmetica',
    'seq.geom.option.geom': 'geometrica',
    'seq.geom.option.neither': 'né l’una né l’altra',
    'seq.geom.prompt.next': 'La successione {list} è geometrica. Determina il termine seguente.',
    'seq.geom.prompt.term': 'Una successione geometrica ha {a1} e {q}. Calcola {a}.',
    'seq.geom.prompt.formula':
      'La successione geometrica inizia con {list}. Indica la formula esplicita per {a}.',
    'seq.geom.prompt.ratio':
      'In una successione geometrica si ha {ak} e {am}. Determina la ragione q.',
    'seq.geom.prompt.ratio-positive':
      'In una successione geometrica con ragione positiva si ha {ak} e {am}. Determina la ragione q.',
    'seq.geom.prompt.classify':
      'La successione {list} è aritmetica, geometrica o né l’una né l’altra?',
    'seq.geom.prompt.percent':
      'Una successione inizia con {a1}. Ogni termine supera il precedente di {p}%. Calcola {a} con due decimali.',
    'seq.geom.prompt.index':
      'Una successione geometrica ha {a1} e {q}. Da quale termine in poi aₙ è maggiore di {bound}? Indica n.',
    'seq.geom.step.ratio': 'Il quoziente tra due termini vicini: {eq} = {q}.',
    'seq.geom.step.next': 'Il termine seguente: {eq} = {v}.',
    'seq.geom.step.steps': 'Da a₁ a {a} ci sono {steps} passi, e a ogni passo si moltiplica per q.',
    'seq.geom.step.formula': 'Quindi {eq}.',
    'seq.geom.step.result': 'Calcola: {eq} = {v}.',
    'seq.geom.step.read': 'Leggi: {a1} e {q}.',
    'seq.geom.step.insert': 'Sostituisci in aₙ = a₁ · qⁿ⁻¹: {eq}.',
    'seq.geom.step.gap': 'Da {ak} a {am} ci sono {steps} passi, ognuno per q.',
    'seq.geom.step.gap-eq': 'Quindi {eq} = {r}.',
    'seq.geom.step.root-even': 'Quale numero positivo al quadrato dà {r}? Quindi {q}.',
    'seq.geom.step.root-odd': 'Quale numero al cubo dà esattamente {r}? Quindi {q}.',
    'seq.geom.step.diffs': 'Le differenze tra due termini vicini: {list}.',
    'seq.geom.step.is-arith': 'Le differenze valgono tutte {d}: la successione è aritmetica.',
    'seq.geom.step.ratios': 'Le differenze non sono uguali. I quozienti: {list}.',
    'seq.geom.step.is-geom': 'I quozienti valgono tutti {q}: la successione è geometrica.',
    'seq.geom.step.is-neither':
      'Né le differenze né i quozienti sono uguali: la successione non è né aritmetica né geometrica.',
    'seq.geom.step.percent': 'Più grande di {p}% significa: {q}.',
    'seq.geom.step.rounded': 'Con la calcolatrice: {a} ≈ {v}.',
    'seq.geom.step.index-eq': 'Si cerca il più piccolo n con {ineq}. Dividi per a₁: {eq}.',
    'seq.geom.step.index-log': 'Applica il logaritmo: {ineq} ≈ {v}.',
    'seq.geom.step.index-n':
      'Il più piccolo numero intero che va bene è n − 1 = {k}, quindi n = {n}.',
    'seq.geom.step.index-check': 'Verifica: {below} non è ancora maggiore, {above} sì.',
    'seq.geom.hint.ratio': 'Dividi un termine per il precedente.',
    'seq.geom.hint.times': 'Moltiplica l’ultimo termine per {q}.',
    'seq.geom.hint.fence': 'Da a₁ a {a} ci sono {steps} passi, quindi {steps} volte per q.',
    'seq.geom.hint.percent': 'Più grande di {p}% significa per {q}.',
    'seq.geom.hint.formula': 'Calcola {eq}.',
    'seq.geom.hint.general': 'La formula esplicita è {eq}.',
    'seq.geom.hint.read': 'Qui a₁ = {a1} e q = {q}.',
    'seq.geom.hint.gap': 'Da {ak} a {am} si moltiplica {steps} volte per q.',
    'seq.geom.hint.root': 'Quale numero risolve {eq}?',
    'seq.geom.hint.classify': 'Calcola prima le differenze tra due termini vicini.',
    'seq.geom.hint.classify2': 'Se le differenze non sono uguali, calcola i quozienti.',
    'seq.geom.hint.index': 'Si cerca il più piccolo n con {eq} maggiore di {v}.',
    'seq.geom.hint.log': 'Risolvi rispetto a n − 1 con il logaritmo, poi arrotonda per eccesso.',
    'seq.geom.feedback.off-by-one':
      'Hai moltiplicato per q una volta di troppo. Da a₁ a {a} ci sono {steps} passi: a₁ stesso non ha ancora nessun q.',
    'seq.geom.feedback.off-by-one-formula':
      'Verifica con n = 1: la tua formula deve dare a₁ = {a1}. a₁ stesso non ha ancora nessun q, perciò l’esponente è n − 1.',
    'seq.geom.feedback.off-by-one-index': 'Questo è l’esponente n − 1, non il posto n.',
    'seq.geom.feedback.exponent-as-factor':
      'Hai moltiplicato per l’esponente. Una potenza significa moltiplicare ripetutamente per q: {eq}.',
    'seq.geom.feedback.ratio-divided':
      '{steps} passi con il fattore q danno una potenza: {eq}. Estrai la radice invece di dividere.',
    'seq.geom.lesson.same-factor':
      'In una successione geometrica si moltiplica sempre per lo stesso numero, la ragione. Per 3, 6, 12, … si ha {q}.',
    'seq.geom.lesson.fence':
      'Di nuovo i pali: da a₁ ad a₈ ci sono 7 passi, quindi 7 volte per q: {eq} = {v}.',
    'seq.geom.lesson.practice': 'Ora tocca a te: determina il termine seguente.',
    'seq.sum.prompt.sum': 'Calcola la somma {sum}.',
    'seq.sum.prompt.params':
      'Una successione aritmetica ha {a1} e {d}. Calcola la somma dei primi {n} termini, {s}.',
    'seq.sum.prompt.sigma': 'Calcola {sum}.',
    'seq.sum.prompt.geom': 'Calcola la somma {sum}. Ha {n} termini.',
    'seq.sum.prompt.savings':
      'Per {n} anni versi {r} su un conto alla fine di ogni anno. Il tasso d’interesse annuo è {p}%. Quanto c’è sul conto subito dopo l’ultimo versamento? Arrotonda al centesimo.',
    'seq.sum.prompt.count': 'La somma {sum} dà {total}. Quanti termini ha?',
    'seq.sum.step.count-list': 'Conta i termini: {eq} = {n}.',
    'seq.sum.step.count-sigma': 'k va da {from} a {to}. Sono {eq} = {n} termini.',
    'seq.sum.step.first-last': 'Il primo e l’ultimo termine: {a1} e {an}.',
    'seq.sum.step.pairs':
      'Il primo più l’ultimo termine dà {pair}, così come il secondo più il penultimo. Scritta in avanti e all’indietro, la somma forma {n} coppie di questo tipo, ma ogni termine è contato due volte.',
    'seq.sum.step.arith': 'Perciò {eq} = {v}.',
    'seq.sum.step.geom-read': 'Qui {a1}, {q} e n = {n}.',
    'seq.sum.step.geom': 'Con la formula: {eq} = {v}.',
    'seq.sum.step.savings-terms':
      'L’ultimo versamento non riceve ancora interessi, il primo per {k} anni. Insieme: {sum}.',
    'seq.sum.step.count-an': 'L’ultimo termine è {eq}.',
    'seq.sum.step.count-eq': 'Sostituisci nella formula della somma: {eq}.',
    'seq.sum.step.count-n':
      'Risolvi l’equazione di secondo grado o prova: la soluzione positiva è n = {n}.',
    'seq.sum.step.count-check': 'Verifica: {eq}.',
    'seq.sum.hint.count': 'Conta prima quanti termini ci sono.',
    'seq.sum.hint.sigma':
      'Scrivi i primi termini e l’ultimo: {first} + {second} + … + {last}. k va da {from} a {to}.',
    'seq.sum.hint.gauss':
      'Forma delle coppie: il primo più l’ultimo termine dà {pair}. Calcola il numero di termini per {pair} e dimezza.',
    'seq.sum.hint.geom-read': 'Determina a₁, q e il numero di termini n.',
    'seq.sum.hint.geom': 'Usa {eq} con n = {n}.',
    'seq.sum.hint.savings':
      'Ogni versamento cresce per un tempo diverso. Questo dà una somma geometrica con {n} termini.',
    'seq.sum.hint.savings-q': 'La ragione è q = {q}.',
    'seq.sum.hint.count-formula':
      'L’ultimo termine è aₙ = a₁ + (n − 1) · d, la somma sₙ = n · (a₁ + aₙ) : 2.',
    'seq.sum.hint.count-try': 'Risolvi l’equazione rispetto a n o prova alcuni valori.',
    'seq.sum.feedback.no-halving':
      'Hai contato ogni termine due volte. In avanti e all’indietro insieme danno il doppio della somma: dividi ancora per 2.',
    'seq.sum.feedback.term-count': 'Conta di nuovo i termini: sono {n}, compreso l’ultimo.',
    'seq.sum.feedback.term-count-sigma':
      'Da k = {from} a k = {to} ci sono {n} termini. La sola differenza dei limiti dà uno in meno.',
    'seq.sum.feedback.geom-last-exponent':
      'La somma ha {n} termini, perciò nella formula c’è qⁿ con n = {n}. L’esponente dell’ultimo termine è più piccolo di uno.',
    'seq.sum.lesson.gauss':
      'Scrivi la somma in avanti, {forward}, e sotto all’indietro, {backward}. Ogni colonna dà 101, e le colonne sono 100: 10’100. Così tutto è contato due volte, la somma è 5050.',
    'seq.sum.lesson.gauss-rule':
      'Questo vale per ogni somma aritmetica: numero di termini per primo più ultimo, poi dimezza. {eq}',
    'seq.sum.lesson.shift':
      'Prendi s = {s}. Allora 2s = {s2}. Sottrai s da 2s: tutto ciò che sta in mezzo si elimina, resta 2s − s = 1024 − 1. Quindi s = 1023.',
    'seq.sum.lesson.shift-rule': 'In generale, per q ≠ 1: {eq}',
    'seq.sum.lesson.practice': 'Ora tocca a te: calcola la somma.',
    'seq.geom.infinite.option.diverges': 'diverge',
    'seq.geom.infinite.prompt.basic': 'Calcola il valore della serie infinita {sum}.',
    'seq.geom.infinite.prompt.converge':
      'La serie infinita {sum} converge? Se sì, verso quale valore?',
    'seq.geom.infinite.prompt.decimal':
      'Scrivi il numero decimale periodico {x} come frazione ridotta ai minimi termini.',
    'seq.geom.infinite.prompt.bounce':
      'Una palla cade da un’altezza di {h} m. Dopo ogni rimbalzo risale a {q} dell’altezza precedente. Quale distanza percorre in tutto, se continua a rimbalzare?',
    'seq.geom.infinite.prompt.first':
      'Una serie geometrica infinita con {q} ha il valore {s}. Determina {a1}.',
    'seq.geom.infinite.prompt.area-square':
      'Un quadrato ha un’area di {a} cm². Se unisci i punti medi dei suoi lati, ottieni un quadrato con metà dell’area. E così via, senza fine. Quanto vale la somma di tutte le aree?',
    'seq.geom.infinite.prompt.area-triangle':
      'Un triangolo ha un’area di {a} cm². Se unisci i punti medi dei suoi lati, il triangolo centrale ha un quarto dell’area. Dentro di esso, di nuovo il triangolo centrale, e così via. Quanto vale la somma di tutte le aree?',
    'seq.geom.infinite.step.read': 'Il primo termine è {a1}, la ragione {q} = {v}.',
    'seq.geom.infinite.step.read-q': 'La ragione è {q}.',
    'seq.geom.infinite.step.check': 'Per {q} vale |q| < 1: la serie converge.',
    'seq.geom.infinite.step.formula': 'Quindi {eq} = {v}.',
    'seq.geom.infinite.step.diverges':
      'Qui |q| > 1: i termini diventano sempre più grandi, le somme parziali non si avvicinano a nessun valore. La serie diverge.',
    'seq.geom.infinite.step.diverges-one':
      'Con q = 1 si aggiunge sempre di nuovo {a1}: le somme parziali superano ogni limite. La serie diverge.',
    'seq.geom.infinite.step.diverges-minus-one':
      'Con q = −1 le somme parziali saltano avanti e indietro tra {a1} e 0. Non si avvicinano a nessun valore: la serie diverge.',
    'seq.geom.infinite.step.decimal-sum': 'Scrivi il numero come serie: {x} = {tail}',
    'seq.geom.infinite.step.decimal-split': 'Separa la prima cifra: {x} = {pre} + ({tail})',
    'seq.geom.infinite.step.decimal-a1q': 'È una serie geometrica con {a1} e {q}.',
    'seq.geom.infinite.step.decimal-add': 'Insieme: {eq}.',
    'seq.geom.infinite.step.bounce-split':
      'La palla cade prima di {h} m. Poi, a ogni rimbalzo, sale e riscende: prima {up} m, poi ogni volta {q} di questo.',
    'seq.geom.infinite.step.bounce-total': 'Con la prima caduta: {eq} = {v}, in metri.',
    'seq.geom.infinite.step.first-eq': 'Sostituisci nella formula: {eq}.',
    'seq.geom.infinite.step.first-solve': 'Risolvi rispetto ad a₁: {eq} = {v}.',
    'seq.geom.infinite.step.area-square':
      'Ogni quadrato ha metà dell’area del precedente: la ragione è {q}, il primo quadrato ha {a} cm².',
    'seq.geom.infinite.step.area-triangle':
      'Ogni triangolo ha un quarto dell’area del precedente: la ragione è {q}, il primo triangolo ha {a} cm².',
    'seq.geom.infinite.step.area-sum': 'Le aree in cm²: {sum}',
    'seq.geom.infinite.hint.q': 'Determina prima q e verifica se |q| < 1.',
    'seq.geom.infinite.hint.formula': 'Per |q| < 1 vale {eq}.',
    'seq.geom.infinite.hint.decimal': 'Scrivi il numero come somma: {tail}',
    'seq.geom.infinite.hint.decimal-split':
      'Separa la prima cifra dopo la virgola. Il resto è {tail}',
    'seq.geom.infinite.hint.decimal-q': 'La ragione è {q}.',
    'seq.geom.infinite.hint.bounce':
      'Disegna il percorso: una volta giù, poi a ogni rimbalzo su e di nuovo giù.',
    'seq.geom.infinite.hint.bounce-up': 'Il primo rimbalzo sale di {up} m e riscende.',
    'seq.geom.infinite.hint.first': 'Risolvi la formula rispetto ad a₁.',
    'seq.geom.infinite.hint.area-square': 'Le aree formano una serie geometrica con q = 1/2.',
    'seq.geom.infinite.hint.area-triangle': 'Le aree formano una serie geometrica con q = 1/4.',
    'seq.geom.infinite.feedback.sign-q': 'Attenzione al segno: per {q} si ha {eq}.',
    'seq.geom.infinite.feedback.diverges-anyway':
      'La formula vale solo per |q| < 1. Per {q} le somme parziali non si avvicinano a nessun valore: la serie diverge.',
    'seq.geom.infinite.feedback.first-term-missed':
      'Al numeratore c’è il primo termine della serie. Tu hai cominciato dal secondo termine.',
    'seq.geom.infinite.feedback.bounce-down-only':
      'Hai contato solo i tratti verso il basso. Dopo ogni rimbalzo la palla risale anche.',
    'seq.geom.infinite.lesson.halves':
      'Addiziona {sum}. Le somme parziali si avvicinano sempre di più a 1: ogni volta manca ancora la metà del resto. Come un quadrato che dividi a metà, poi dividi a metà il resto, e così via: alla fine è completamente riempito.',
    'seq.geom.infinite.lesson.rule':
      'Per |q| < 1, qⁿ diventa piccolo a piacere. Della formula della somma resta allora {eq}. Per 1/2 + 1/4 + … questo dà {ex} = 1.',
    'seq.geom.infinite.lesson.diverge':
      'Per |q| ≥ 1 questo non funziona. Le somme parziali di {sum} superano ogni limite: la serie diverge.',
    'seq.geom.infinite.lesson.practice': 'Ora tocca a te: calcola il valore della serie.',
    'seq.series.summary.h-sequence': 'Successioni',
    'seq.series.summary.sequence':
      'Una successione è una lista di numeri a₁, a₂, a₃, …, i suoi termini. Se è data in modo esplicito, calcoli ogni termine direttamente da n; se è data in modo ricorsivo, ognuno dal precedente.',
    'seq.series.summary.h-arith': 'Successioni aritmetiche',
    'seq.series.summary.arith': 'Si aggiunge sempre la stessa differenza d:',
    'seq.series.summary.fence': 'Pali di una staccionata: da a₁ ad aₙ ci sono n − 1 passi.',
    'seq.series.summary.h-geom': 'Successioni geometriche',
    'seq.series.summary.geom':
      'Si moltiplica sempre per la stessa ragione q. Una crescita del p% significa q = 1 + p/100.',
    'seq.series.summary.h-sum': 'Somme',
    'seq.series.summary.arith-sum':
      'Aritmetica (Gauss): numero di termini per primo più ultimo, diviso per due.',
    'seq.series.summary.geom-sum': 'Geometrica, per q ≠ 1 (spostare e sottrarre):',
    'seq.series.summary.h-infinite': 'Serie geometriche infinite',
    'seq.series.summary.infinite':
      'Verifica prima |q| < 1. Allora la serie converge, altrimenti diverge.',
    'seq.series.summary.word.term': 'termine',
    'seq.series.summary.word.term.meaning': 'Un numero della successione; a₅ è il quinto termine.',
    'seq.series.summary.word.arith': 'successione aritmetica',
    'seq.series.summary.word.arith.meaning': 'Stessa differenza d tra termini vicini.',
    'seq.series.summary.word.geom': 'successione geometrica',
    'seq.series.summary.word.geom.meaning': 'Stesso quoziente q tra termini vicini.',
    'seq.series.summary.word.series': 'serie, somma parziale',
    'seq.series.summary.word.series.meaning': 'La somma dei termini; sₙ è la somma dei primi n.',
    'seq.series.summary.word.converge': 'convergere',
    'seq.series.summary.word.converge.meaning': 'Le somme parziali si avvicinano a un limite.',
    'seq.use.savings.who': 'Risparmiare per un viaggio',
    'seq.use.savings.said':
      'Ogni anno, alla fine dell’anno, versi {fr100000}, per esempio al 2% di interesse. Ogni versamento cresce per un tempo diverso: il saldo è una somma geometrica. Dopo 10 anni sono {fr1094972}. Il vero tasso d’interesse è un’ipotesi.',
    'seq.use.savings.years': 'anni',
    'seq.use.savings.paid': 'versato',
    'seq.use.savings.balance': 'saldo',
    'seq.use.medication.who': 'Prendere un medicamento regolarmente',
    'seq.use.medication.said':
      'Un esempio semplificato: ogni 6 ore prendi 400 mg, e in 6 ore il corpo ne smaltisce la metà. Subito dopo una dose la quantità è {sum}. Si avvicina a 800 mg, ma non li supera mai.',
    'seq.use.medication.doses': 'numero di dosi',
    'seq.use.medication.amount': 'quantità subito dopo l’ultima dose',
    'seq.use.pipes.who': 'Un logistico AFC',
    'seq.use.pipes.said':
      'In magazzino i tubi vengono impilati a triangolo: 1 in alto, 2 sotto, poi 3. Con n file ci sono 1 + 2 + … + n = n · (n + 1) : 2 tubi. Con 10 file sono 55.',
    'seq.use.pipes.rows': 'file',
    'seq.use.pipes.count': 'numero di tubi',
    'seq.use.spindle.who': 'Una polimeccanica AFC',
    'seq.use.spindle.said':
      'Le velocità di rotazione di un trapano sono suddivise in livelli. Spesso ogni livello è lo stesso numero di volte più grande del precedente: una successione geometrica. Per i numeri normali della serie R10 q ≈ 1,26, e dopo 10 livelli il valore è 10 volte più grande.',
    'seq.use.spindle.step': 'livello',
    'seq.use.spindle.speed': 'velocità di rotazione',
    'seq.use.pension.who': 'Uno studio in scienze attuariali',
    'seq.use.pension.said':
      'Un’attuaria calcola quanto vale oggi una rendita che paga {fr100000} ogni anno per 20 anni. Al 2% di interesse, ogni pagamento successivo vale meno oggi: {sum}. È una somma geometrica con q = 1/1,02.',
    'seq.use.pension.sum': '1000 più 1000 diviso 1,02 più 1000 diviso 1,02 al quadrato e così via',
  },
  en: {
    'seq.series.sigma': 'sum for k from {from} to {to} of {body}',
    'seq.series.w.etc': 'and so on',
    'seq.series.w.gt': 'greater than',
    'seq.series.w.approx': 'approximately equal to',
    'seq.series.w.plus': 'plus',
    'seq.series.w.minus': 'minus',
    'seq.series.w.point': 'point',
    'seq.arith.prompt.next': 'The sequence {list} is arithmetic. Find the next term.',
    'seq.arith.prompt.table':
      'The table shows the first terms of an arithmetic sequence. Find {a}.',
    'seq.arith.prompt.term': 'An arithmetic sequence has {a1} and {d}. Calculate {a}.',
    'seq.arith.prompt.formula':
      'The arithmetic sequence starts {list}. Give the explicit formula for {a}.',
    'seq.arith.prompt.diff':
      'In an arithmetic sequence, {ak} and {am}. Find the common difference d.',
    'seq.arith.prompt.first': 'In an arithmetic sequence, {ak} and {am}. Find {a1}.',
    'seq.arith.prompt.recursive': 'A sequence is given recursively: {rule}. Also, {ak}. Find {a1}.',
    'seq.arith.prompt.index':
      'An arithmetic sequence has {a1} and {d}. The number {v} is a term of this sequence. Which term is it? Give n.',
    'seq.arith.prompt.seats':
      'In a theatre, the first row has {a1} seats. Each row has {d, plural, one {# seat} other {# seats}} more than the row before. How many seats does row {n} have?',
    'seq.arith.step.diff': 'The difference between neighbours: {eq} = {d}.',
    'seq.arith.step.next': 'The next term: {eq} = {v}.',
    'seq.arith.step.steps': 'From a₁ to {a} there are {steps} steps, each of size d.',
    'seq.arith.step.formula': 'So {eq}.',
    'seq.arith.step.result': 'Work it out: {eq} = {v}.',
    'seq.arith.step.word':
      'This is an arithmetic sequence with {a1} and {d}. You are looking for {a}.',
    'seq.arith.step.read': 'Read off: {a1} and {d}.',
    'seq.arith.step.insert': 'Put them into aₙ = a₁ + (n − 1) · d: {eq}.',
    'seq.arith.step.simplify': 'Simplify: {eq}.',
    'seq.arith.step.gap': 'From {ak} to {am} there are {steps} steps.',
    'seq.arith.step.gap-eq': 'These steps together: {eq} = {diff}.',
    'seq.arith.step.d': 'Divide by the number of steps: {eq}.',
    'seq.arith.step.recursive':
      'Each term is the one before plus {d}. The sequence is arithmetic with common difference {d}.',
    'seq.arith.step.back': 'From a₁ to {a} there are {steps} steps. Walk them backwards.',
    'seq.arith.step.index-eq': 'Set aₙ equal to the number: {eq}.',
    'seq.arith.step.index-solve': 'Solve for n: {eq1}, so {eq2}.',
    'seq.arith.step.index-n': 'So {eq}.',
    'seq.arith.hint.diff': 'Work out the difference between two neighbours.',
    'seq.arith.hint.add': 'Add {d} to the last term.',
    'seq.arith.hint.fence': 'Like fence posts: from a₁ to {a} there are {steps} steps.',
    'seq.arith.hint.formula': 'Work out {eq}.',
    'seq.arith.hint.general': 'The explicit formula is {eq}.',
    'seq.arith.hint.read': 'Here a₁ = {a1} and d = {d}.',
    'seq.arith.hint.gap': 'From {ak} to {am} there are {steps} steps.',
    'seq.arith.hint.divide': 'The {steps} steps together make {diff}. Divide.',
    'seq.arith.hint.back': 'Go back {steps} steps from {a}.',
    'seq.arith.hint.recursive': 'The rule says: each term is the one before plus {d}.',
    'seq.arith.hint.index': 'Solve the equation {eq}.',
    'seq.arith.hint.index-steps':
      'The distance {diff} is made of steps of {d}. The place n is one more than the number of steps.',
    'seq.arith.feedback.off-by-one':
      'You counted {n} steps. From a₁ to {a} there are only {steps}, like fence posts: {n} posts, {steps} gaps.',
    'seq.arith.feedback.off-by-one-back':
      'From a₁ to {a} there are {steps} steps, one fewer than the place.',
    'seq.arith.feedback.off-by-one-formula':
      'Check with n = 1: your formula must give a₁ = {a1}. Up to aₙ there are n − 1 steps, not n.',
    'seq.arith.feedback.no-start':
      'You left out the starting value. The sequence starts at {a1}, and the steps come on top.',
    'seq.arith.feedback.gap':
      'You divided by {terms}, the number of terms. But from {ak} to {am} there are {steps} steps.',
    'seq.arith.feedback.index':
      'That is the number of steps from a₁. Which place do you reach after that many steps?',
    'seq.arith.lesson.same-step':
      'In an arithmetic sequence the same number is added each time: the common difference. For 7, 11, 15, … we have {d}.',
    'seq.arith.lesson.fence':
      'For a₂₀ you do not need to write 20 terms. a₁ is the first fence post. Up to the 20th post there are 19 gaps, each d long: {eq} = {v}.',
    'seq.arith.lesson.practice': 'Your turn: find the term.',
    'seq.geom.option.arith': 'arithmetic',
    'seq.geom.option.geom': 'geometric',
    'seq.geom.option.neither': 'neither',
    'seq.geom.prompt.next': 'The sequence {list} is geometric. Find the next term.',
    'seq.geom.prompt.term': 'A geometric sequence has {a1} and {q}. Calculate {a}.',
    'seq.geom.prompt.formula':
      'The geometric sequence starts {list}. Give the explicit formula for {a}.',
    'seq.geom.prompt.ratio': 'In a geometric sequence, {ak} and {am}. Find the common ratio q.',
    'seq.geom.prompt.ratio-positive':
      'In a geometric sequence with a positive common ratio, {ak} and {am}. Find the common ratio q.',
    'seq.geom.prompt.classify': 'Is the sequence {list} arithmetic, geometric or neither?',
    'seq.geom.prompt.percent':
      'A sequence starts with {a1}. Each term is {p} % larger than the one before. Calculate {a} to two decimal places.',
    'seq.geom.prompt.index':
      'A geometric sequence has {a1} and {q}. From which term on is aₙ greater than {bound}? Give n.',
    'seq.geom.step.ratio': 'The ratio of two neighbours: {eq} = {q}.',
    'seq.geom.step.next': 'The next term: {eq} = {v}.',
    'seq.geom.step.steps': 'From a₁ to {a} there are {steps} steps, and each one multiplies by q.',
    'seq.geom.step.formula': 'So {eq}.',
    'seq.geom.step.result': 'Work it out: {eq} = {v}.',
    'seq.geom.step.read': 'Read off: {a1} and {q}.',
    'seq.geom.step.insert': 'Put them into aₙ = a₁ · qⁿ⁻¹: {eq}.',
    'seq.geom.step.gap': 'From {ak} to {am} there are {steps} steps, each times q.',
    'seq.geom.step.gap-eq': 'So {eq} = {r}.',
    'seq.geom.step.root-even': 'Which positive number squared gives {r}? So {q}.',
    'seq.geom.step.root-odd': 'Which number cubed gives {r}? So {q}.',
    'seq.geom.step.diffs': 'The differences between neighbours: {list}.',
    'seq.geom.step.is-arith': 'The differences are all {d}: the sequence is arithmetic.',
    'seq.geom.step.ratios': 'The differences are not equal. The ratios: {list}.',
    'seq.geom.step.is-geom': 'The ratios are all {q}: the sequence is geometric.',
    'seq.geom.step.is-neither':
      'Neither the differences nor the ratios are equal: the sequence is neither arithmetic nor geometric.',
    'seq.geom.step.percent': '{p} % larger means: {q}.',
    'seq.geom.step.rounded': 'With the calculator: {a} ≈ {v}.',
    'seq.geom.step.index-eq': 'You want the smallest n with {ineq}. Divide by a₁: {eq}.',
    'seq.geom.step.index-log': 'Take logarithms: {ineq} ≈ {v}.',
    'seq.geom.step.index-n': 'The smallest whole number for this is n − 1 = {k}, so n = {n}.',
    'seq.geom.step.index-check': 'Check: {below} is not greater yet, {above} is.',
    'seq.geom.hint.ratio': 'Divide a term by the one before.',
    'seq.geom.hint.times': 'Multiply the last term by {q}.',
    'seq.geom.hint.fence':
      'From a₁ to {a} there are {steps} steps, so multiply by q {steps} times.',
    'seq.geom.hint.percent': '{p} % larger means times {q}.',
    'seq.geom.hint.formula': 'Work out {eq}.',
    'seq.geom.hint.general': 'The explicit formula is {eq}.',
    'seq.geom.hint.read': 'Here a₁ = {a1} and q = {q}.',
    'seq.geom.hint.gap': 'From {ak} to {am} you multiply by q {steps} times.',
    'seq.geom.hint.root': 'Which number solves {eq}?',
    'seq.geom.hint.classify': 'First work out the differences between neighbours.',
    'seq.geom.hint.classify2': 'If the differences are not equal, work out the ratios.',
    'seq.geom.hint.index': 'You want the smallest n with {eq} greater than {v}.',
    'seq.geom.hint.log': 'Solve for n − 1 with a logarithm, then round up.',
    'seq.geom.feedback.off-by-one':
      'You multiplied by q once too often. From a₁ to {a} there are {steps} steps: a₁ itself has no q yet.',
    'seq.geom.feedback.off-by-one-formula':
      'Check with n = 1: your formula must give a₁ = {a1}. a₁ itself has no q yet, so the exponent is n − 1.',
    'seq.geom.feedback.off-by-one-index': 'That is the exponent n − 1, not the place n.',
    'seq.geom.feedback.exponent-as-factor':
      'You multiplied by the exponent. A power means multiplying by q again and again: {eq}.',
    'seq.geom.feedback.ratio-divided':
      '{steps} steps with the factor q give a power: {eq}. Take the root instead of dividing.',
    'seq.geom.lesson.same-factor':
      'In a geometric sequence you multiply by the same number each time: the common ratio. For 3, 6, 12, … we have {q}.',
    'seq.geom.lesson.fence':
      'Fence posts again: from a₁ to a₈ there are 7 steps, so multiply by q 7 times: {eq} = {v}.',
    'seq.geom.lesson.practice': 'Your turn: find the next term.',
    'seq.sum.prompt.sum': 'Calculate the sum {sum}.',
    'seq.sum.prompt.params':
      'An arithmetic sequence has {a1} and {d}. Calculate the sum of the first {n} terms, {s}.',
    'seq.sum.prompt.sigma': 'Calculate {sum}.',
    'seq.sum.prompt.geom': 'Calculate the sum {sum}. It has {n} terms.',
    'seq.sum.prompt.savings':
      'For {n} years you pay {r} into an account at the end of each year. The interest is {p} % per year. How much is in the account just after the last payment? Round to two decimal places.',
    'seq.sum.prompt.count': 'The sum {sum} comes to {total}. How many terms does it have?',
    'seq.sum.step.count-list': 'Count the terms: {eq} = {n}.',
    'seq.sum.step.count-sigma': 'k runs from {from} to {to}. That makes {eq} = {n} terms.',
    'seq.sum.step.first-last': 'The first and the last term: {a1} and {an}.',
    'seq.sum.step.pairs':
      'First plus last term makes {pair}, and so does second plus second to last. Written forwards and backwards there are {n} such pairs, but every term is counted twice.',
    'seq.sum.step.arith': 'So {eq} = {v}.',
    'seq.sum.step.geom-read': 'Here {a1}, {q} and n = {n}.',
    'seq.sum.step.geom': 'With the formula: {eq} = {v}.',
    'seq.sum.step.savings-terms':
      'The last payment earns no interest yet, the first one earns it for {k} years. Together: {sum}.',
    'seq.sum.step.count-an': 'The last term is {eq}.',
    'seq.sum.step.count-eq': 'Put it into the sum formula: {eq}.',
    'seq.sum.step.count-n':
      'Solve the quadratic equation or try values: the positive solution is n = {n}.',
    'seq.sum.step.count-check': 'Check: {eq}.',
    'seq.sum.hint.count': 'First count how many terms there are.',
    'seq.sum.hint.sigma':
      'Write out the first terms and the last: {first} + {second} + … + {last}. k runs from {from} to {to}.',
    'seq.sum.hint.gauss':
      'Make pairs: first plus last term makes {pair}. Take the number of terms times {pair} and halve it.',
    'seq.sum.hint.geom-read': 'Find a₁, q and the number of terms n.',
    'seq.sum.hint.geom': 'Use {eq} with n = {n}.',
    'seq.sum.hint.savings':
      'Each payment grows for a different number of years. That gives a geometric sum with {n} terms.',
    'seq.sum.hint.savings-q': 'The common ratio is q = {q}.',
    'seq.sum.hint.count-formula':
      'The last term is aₙ = a₁ + (n − 1) · d, the sum is sₙ = n · (a₁ + aₙ) : 2.',
    'seq.sum.hint.count-try': 'Solve the equation for n or try a few values.',
    'seq.sum.feedback.no-halving':
      'You counted every term twice. Forwards and backwards together make twice the sum: divide by 2.',
    'seq.sum.feedback.term-count': 'Count the terms again: there are {n}, the last one included.',
    'seq.sum.feedback.term-count-sigma':
      'From k = {from} to k = {to} there are {n} terms. The difference of the bounds alone is one too few.',
    'seq.sum.feedback.geom-last-exponent':
      'The sum has {n} terms, so the formula has qⁿ with n = {n}. The exponent of the last term is one smaller.',
    'seq.sum.lesson.gauss':
      'Write the sum forwards, {forward}, and below it backwards, {backward}. Each column makes 101, and there are 100 columns: 10’100. That counts everything twice, so the sum is 5050.',
    'seq.sum.lesson.gauss-rule':
      'This works for every arithmetic sum: number of terms times first plus last, then halve. {eq}',
    'seq.sum.lesson.shift':
      'Take s = {s}. Then 2s = {s2}. Subtract s from 2s: everything in the middle cancels, leaving 2s − s = 1024 − 1. So s = 1023.',
    'seq.sum.lesson.shift-rule': 'In general, for q ≠ 1: {eq}',
    'seq.sum.lesson.practice': 'Your turn: calculate the sum.',
    'seq.geom.infinite.option.diverges': 'diverges',
    'seq.geom.infinite.prompt.basic': 'Calculate the value of the infinite series {sum}.',
    'seq.geom.infinite.prompt.converge':
      'Does the infinite series {sum} converge? If so, to what value?',
    'seq.geom.infinite.prompt.decimal':
      'Write the repeating decimal {x} as a fraction in lowest terms.',
    'seq.geom.infinite.prompt.bounce':
      'A ball is dropped from a height of {h} m. After each bounce it rises to {q} of its previous height. How far does it travel in total if it keeps on bouncing?',
    'seq.geom.infinite.prompt.first':
      'An infinite geometric series with {q} has the value {s}. Find {a1}.',
    'seq.geom.infinite.prompt.area-square':
      'A square has an area of {a} cm². Joining the midpoints of its sides gives a square with half the area. This goes on for ever. What is the sum of all the areas?',
    'seq.geom.infinite.prompt.area-triangle':
      'A triangle has an area of {a} cm². Joining the midpoints of its sides gives a middle triangle with a quarter of the area. Inside it, the middle triangle again, and so on. What is the sum of all the areas?',
    'seq.geom.infinite.step.read': 'The first term is {a1}, the common ratio {q} = {v}.',
    'seq.geom.infinite.step.read-q': 'The common ratio is {q}.',
    'seq.geom.infinite.step.check': '|q| < 1 holds for {q}: the series converges.',
    'seq.geom.infinite.step.formula': 'So {eq} = {v}.',
    'seq.geom.infinite.step.diverges':
      'Here |q| > 1: the terms keep growing and the partial sums do not settle on a value. The series diverges.',
    'seq.geom.infinite.step.diverges-one':
      'With q = 1, {a1} is added again and again: the partial sums grow beyond every bound. The series diverges.',
    'seq.geom.infinite.step.diverges-minus-one':
      'With q = −1 the partial sums jump back and forth between {a1} and 0. They do not settle on a value: the series diverges.',
    'seq.geom.infinite.step.decimal-sum': 'Write the number as a series: {x} = {tail}',
    'seq.geom.infinite.step.decimal-split': 'Split off the first digit: {x} = {pre} + ({tail})',
    'seq.geom.infinite.step.decimal-a1q': 'This is a geometric series with {a1} and {q}.',
    'seq.geom.infinite.step.decimal-add': 'Together: {eq}.',
    'seq.geom.infinite.step.bounce-split':
      'The ball first falls {h} m. After that, each bounce goes up and down again: first {up} m, then {q} of that each time.',
    'seq.geom.infinite.step.bounce-total': 'With the first fall: {eq} = {v}, in metres.',
    'seq.geom.infinite.step.first-eq': 'Put the values into the formula: {eq}.',
    'seq.geom.infinite.step.first-solve': 'Solve for a₁: {eq} = {v}.',
    'seq.geom.infinite.step.area-square':
      'Each square has half the area of the one before: the common ratio is {q}, and the first square has {a} cm².',
    'seq.geom.infinite.step.area-triangle':
      'Each triangle has a quarter of the area of the one before: the common ratio is {q}, and the first triangle has {a} cm².',
    'seq.geom.infinite.step.area-sum': 'The areas in cm²: {sum}',
    'seq.geom.infinite.hint.q': 'First find q and check whether |q| < 1.',
    'seq.geom.infinite.hint.formula': 'For |q| < 1, {eq}.',
    'seq.geom.infinite.hint.decimal': 'Write the number as a sum: {tail}',
    'seq.geom.infinite.hint.decimal-split':
      'Split off the first digit after the point. The rest is {tail}',
    'seq.geom.infinite.hint.decimal-q': 'The common ratio is {q}.',
    'seq.geom.infinite.hint.bounce':
      'Draw the path: down once, then up and down again for each bounce.',
    'seq.geom.infinite.hint.bounce-up': 'The first bounce goes {up} m up and down again.',
    'seq.geom.infinite.hint.first': 'Solve the formula for a₁.',
    'seq.geom.infinite.hint.area-square': 'The areas form a geometric series with q = 1/2.',
    'seq.geom.infinite.hint.area-triangle': 'The areas form a geometric series with q = 1/4.',
    'seq.geom.infinite.feedback.sign-q': 'Watch the sign: for {q}, {eq}.',
    'seq.geom.infinite.feedback.diverges-anyway':
      'The formula only holds for |q| < 1. For {q} the partial sums do not settle on a value: the series diverges.',
    'seq.geom.infinite.feedback.first-term-missed':
      'The numerator is the first term of the series. You started at the second term.',
    'seq.geom.infinite.feedback.bounce-down-only':
      'You only counted the ways down. After each bounce the ball also goes up again.',
    'seq.geom.infinite.lesson.halves':
      'Add {sum}. The partial sums come ever closer to 1: each time, half of what is left is still missing. Like a square you halve, then halve the rest, and so on: in the end it is completely filled.',
    'seq.geom.infinite.lesson.rule':
      'For |q| < 1, qⁿ gets as small as you like. What is left of the sum formula is {eq}. For 1/2 + 1/4 + … this gives {ex} = 1.',
    'seq.geom.infinite.lesson.diverge':
      'For |q| ≥ 1 this does not work. The partial sums of {sum} grow beyond every bound: the series diverges.',
    'seq.geom.infinite.lesson.practice': 'Your turn: calculate the value of the series.',
    'seq.series.summary.h-sequence': 'Sequences',
    'seq.series.summary.sequence':
      'A sequence is a list of numbers a₁, a₂, a₃, …, its terms. Given explicitly, you work out each term directly from n; given recursively, each term from the one before.',
    'seq.series.summary.h-arith': 'Arithmetic sequences',
    'seq.series.summary.arith': 'The same difference d is added each time:',
    'seq.series.summary.fence': 'Fence posts: from a₁ to aₙ there are n − 1 steps.',
    'seq.series.summary.h-geom': 'Geometric sequences',
    'seq.series.summary.geom':
      'You multiply by the same ratio q each time. Growth by p % means q = 1 + p/100.',
    'seq.series.summary.h-sum': 'Sums',
    'seq.series.summary.arith-sum':
      'Arithmetic (Gauss): number of terms times first plus last, halved.',
    'seq.series.summary.geom-sum': 'Geometric, for q ≠ 1 (shift and subtract):',
    'seq.series.summary.h-infinite': 'Infinite geometric series',
    'seq.series.summary.infinite':
      'First check |q| < 1. Then the series converges; otherwise it diverges.',
    'seq.series.summary.word.term': 'term',
    'seq.series.summary.word.term.meaning': 'A number of the sequence; a₅ is the fifth term.',
    'seq.series.summary.word.arith': 'arithmetic sequence',
    'seq.series.summary.word.arith.meaning': 'The same difference d between neighbours.',
    'seq.series.summary.word.geom': 'geometric sequence',
    'seq.series.summary.word.geom.meaning': 'The same ratio q between neighbours.',
    'seq.series.summary.word.series': 'series, partial sum',
    'seq.series.summary.word.series.meaning': 'The sum of the terms; sₙ is the sum of the first n.',
    'seq.series.summary.word.converge': 'converge',
    'seq.series.summary.word.converge.meaning': 'The partial sums approach a limit.',
    'seq.use.savings.who': 'Saving for a trip',
    'seq.use.savings.said':
      'You pay in {fr100000} at the end of every year, for example at 2 % interest. Each payment grows for a different time: the balance is a geometric sum. After 10 years it is {fr1094972}. The real interest rate is an assumption.',
    'seq.use.savings.years': 'years',
    'seq.use.savings.paid': 'paid in',
    'seq.use.savings.balance': 'balance',
    'seq.use.medication.who': 'Taking a medicine regularly',
    'seq.use.medication.said':
      'A simplified example: you take 400 mg every 6 hours, and in 6 hours the body breaks down half of it. Just after a dose the amount is {sum}. It approaches 800 mg but never goes above it.',
    'seq.use.medication.doses': 'number of doses',
    'seq.use.medication.amount': 'amount just after the last dose',
    'seq.use.pipes.who': 'A logistics apprentice (Logistiker EFZ)',
    'seq.use.pipes.said':
      'Pipes are stacked in triangles in the warehouse: 1 on top, 2 below, then 3. With n rows there are 1 + 2 + … + n = n · (n + 1) : 2 pipes. With 10 rows that is 55.',
    'seq.use.pipes.rows': 'rows',
    'seq.use.pipes.count': 'number of pipes',
    'seq.use.spindle.who': 'A polymechanic (Polymechanikerin EFZ)',
    'seq.use.spindle.said':
      'The speeds of a drilling machine come in steps. Often each step is the same number of times larger than the one before: a geometric sequence. For the preferred numbers of the R10 series, q ≈ 1.26, and after 10 steps the value is 10 times as large.',
    'seq.use.spindle.step': 'step',
    'seq.use.spindle.speed': 'speed',
    'seq.use.pension.who': 'Studying actuarial science',
    'seq.use.pension.said':
      'An actuary works out what a pension paying {fr100000} every year for 20 years is worth today. At 2 % interest, each later payment is worth less today: {sum}. This is a geometric sum with q = 1/1.02.',
    'seq.use.pension.sum': '1000 plus 1000 over 1.02 plus 1000 over 1.02 squared and so on',
  },
  rm: {
    'seq.series.sigma': 'summa per k da {from} fin {to} da {body}',
    'seq.series.w.etc': 'e uschia vinavant',
    'seq.series.w.gt': 'pli grond che',
    'seq.series.w.approx': 'var gual',
    'seq.series.w.plus': 'plus',
    'seq.series.w.minus': 'minus',
    'seq.series.w.point': 'comma',
    'seq.arith.prompt.next': 'La successiun {list} è aritmetica. Determinescha il proxim element.',
    'seq.arith.prompt.table':
      'La tabella mussa ils emprims elements d’ina successiun aritmetica. Determinescha {a}.',
    'seq.arith.prompt.term': 'Ina successiun aritmetica ha {a1} e {d}. Quinta {a}.',
    'seq.arith.prompt.formula':
      'La successiun aritmetica cumenza cun {list}. Indica la furmla explicita per {a}.',
    'seq.arith.prompt.diff':
      'En ina successiun aritmetica è {ak} e {am}. Determinescha la differenza d.',
    'seq.arith.prompt.first': 'En ina successiun aritmetica è {ak} e {am}. Determinescha {a1}.',
    'seq.arith.prompt.recursive':
      'Ina successiun è dada recursivamain: {rule}. Ultra da quai è {ak}. Determinescha {a1}.',
    'seq.arith.prompt.index':
      'Ina successiun aritmetica ha {a1} e {d}. Il dumber {v} è in element da questa successiun. Il quantavel? Indica n.',
    'seq.arith.prompt.seats':
      'En in teater ha l’emprima retscha {a1} plazzas. Mintga retscha ha {d, plural, one {# plazza} other {# plazzas}} dapli che la retscha avant. Quantas plazzas ha la retscha {n}?',
    'seq.arith.step.diff': 'La differenza da dus vischins: {eq} = {d}.',
    'seq.arith.step.next': 'Il proxim element: {eq} = {v}.',
    'seq.arith.step.steps': 'Da a₁ fin {a} èn quai {steps} pass, mintgin per d.',
    'seq.arith.step.formula': 'Pia vala {eq}.',
    'seq.arith.step.result': 'Quinta: {eq} = {v}.',
    'seq.arith.step.word': 'Quai è ina successiun aritmetica cun {a1} e {d}. Tschertgà è {a}.',
    'seq.arith.step.read': 'Legia: {a1} e {d}.',
    'seq.arith.step.insert': 'Mett en en aₙ = a₁ + (n − 1) · d: {eq}.',
    'seq.arith.step.simplify': 'Simplifitgescha: {eq}.',
    'seq.arith.step.gap': 'Da {ak} fin {am} èn quai {steps} pass.',
    'seq.arith.step.gap-eq': 'Quests pass ensemen: {eq} = {diff}.',
    'seq.arith.step.d': 'Parta tras il dumber da pass: {eq}.',
    'seq.arith.step.recursive':
      'Mintga element è il precedent plus {d}. La successiun è aritmetica cun la differenza {d}.',
    'seq.arith.step.back': 'Da a₁ fin {a} èn quai {steps} pass. Va els enavos.',
    'seq.arith.step.index-eq': 'Mett aₙ gual al dumber: {eq}.',
    'seq.arith.step.index-solve': 'Resolva tenor n: {eq1}, pia {eq2}.',
    'seq.arith.step.index-n': 'Pia è {eq}.',
    'seq.arith.hint.diff': 'Quinta la differenza da dus vischins.',
    'seq.arith.hint.add': 'Agiunscha {d} a l’ultim element.',
    'seq.arith.hint.fence': 'Sco tar pals d’ina saiv: Da a₁ fin {a} èn quai {steps} pass.',
    'seq.arith.hint.formula': 'Quinta {eq}.',
    'seq.arith.hint.general': 'La furmla explicita è {eq}.',
    'seq.arith.hint.read': 'Qua è a₁ = {a1} e d = {d}.',
    'seq.arith.hint.gap': 'Da {ak} fin {am} èn quai {steps} pass.',
    'seq.arith.hint.divide': 'Ils {steps} pass ensemen dattan {diff}. Parta.',
    'seq.arith.hint.back': 'Va da {a} {steps} pass enavos.',
    'seq.arith.hint.recursive': 'La regla di: Mintga element è il precedent plus {d}.',
    'seq.arith.hint.index': 'Resolva l’equaziun {eq}.',
    'seq.arith.hint.index-steps':
      'La distanza {diff} consista da pass da {d}. La posiziun n è in dapli ch’il dumber da pass.',
    'seq.arith.feedback.off-by-one':
      'Ti has dumbrà {n} pass. Da a₁ fin {a} èn quai mo {steps}, sco tar pals d’ina saiv: {n} pals, {steps} interstizis.',
    'seq.arith.feedback.off-by-one-back':
      'Da a₁ fin {a} èn quai {steps} pass, in pass main che la posiziun.',
    'seq.arith.feedback.off-by-one-formula':
      'Controlla cun n = 1: Tia furmla sto dar a₁ = {a1}. Fin aₙ èn quai n − 1 pass, betg n.',
    'seq.arith.feedback.no-start':
      'Ti has emblidà la valur da partenza. La successiun cumenza tar {a1}, lura vegnan ils pass vitiers.',
    'seq.arith.feedback.gap':
      'Ti has dividì tras {terms}, il dumber d’elements. Da {ak} fin {am} èn quai dentant {steps} pass.',
    'seq.arith.feedback.index':
      'Quai è il dumber da pass a partir da a₁. Tge posiziun cuntanschas ti suenter uschè blers pass?',
    'seq.arith.lesson.same-step':
      'En ina successiun aritmetica vegn adina il medem dumber vitiers, la differenza. Tar 7, 11, 15, … è {d}.',
    'seq.arith.lesson.fence':
      'Per a₂₀ na stos ti betg scriver 20 elements. a₁ è l’emprim pal da la saiv. Fin il 20. pal èn quai 19 interstizis, mintgin lung d: {eq} = {v}.',
    'seq.arith.lesson.practice': 'Ussa ti: Quinta l’element.',
    'seq.geom.option.arith': 'aritmetica',
    'seq.geom.option.geom': 'geometrica',
    'seq.geom.option.neither': 'ni l’in ni l’auter',
    'seq.geom.prompt.next': 'La successiun {list} è geometrica. Determinescha il proxim element.',
    'seq.geom.prompt.term': 'Ina successiun geometrica ha {a1} e {q}. Quinta {a}.',
    'seq.geom.prompt.formula':
      'La successiun geometrica cumenza cun {list}. Indica la furmla explicita per {a}.',
    'seq.geom.prompt.ratio':
      'En ina successiun geometrica è {ak} e {am}. Determinescha il quozient q.',
    'seq.geom.prompt.ratio-positive':
      'En ina successiun geometrica cun quozient positiv è {ak} e {am}. Determinescha il quozient q.',
    'seq.geom.prompt.classify':
      'È la successiun {list} aritmetica, geometrica u ni l’in ni l’auter?',
    'seq.geom.prompt.percent':
      'Ina successiun cumenza cun {a1}. Mintga element è {p} % pli grond ch’il precedent. Quinta {a} sin duas posiziuns decimalas.',
    'seq.geom.prompt.index':
      'Ina successiun geometrica ha {a1} e {q}. A partir da tge element è aₙ pli grond che {bound}? Indica n.',
    'seq.geom.step.ratio': 'Il quozient da dus vischins: {eq} = {q}.',
    'seq.geom.step.next': 'Il proxim element: {eq} = {v}.',
    'seq.geom.step.steps':
      'Da a₁ fin {a} èn quai {steps} pass, tar mintgin vegn multiplitgà cun q.',
    'seq.geom.step.formula': 'Pia vala {eq}.',
    'seq.geom.step.result': 'Quinta: {eq} = {v}.',
    'seq.geom.step.read': 'Legia: {a1} e {q}.',
    'seq.geom.step.insert': 'Mett en en aₙ = a₁ · qⁿ⁻¹: {eq}.',
    'seq.geom.step.gap': 'Da {ak} fin {am} èn quai {steps} pass, mintgin giada q.',
    'seq.geom.step.gap-eq': 'Pia vala {eq} = {r}.',
    'seq.geom.step.root-even': 'Tge dumber positiv dat en il quadrat {r}? Pia {q}.',
    'seq.geom.step.root-odd': 'Tge dumber dat a la terza exactamain {r}? Pia {q}.',
    'seq.geom.step.diffs': 'Las differenzas da dus vischins: {list}.',
    'seq.geom.step.is-arith': 'Las differenzas èn tuttas {d}: La successiun è aritmetica.',
    'seq.geom.step.ratios': 'Las differenzas n’èn betg tuttina. Ils quozients: {list}.',
    'seq.geom.step.is-geom': 'Ils quozients èn tuts {q}: La successiun è geometrica.',
    'seq.geom.step.is-neither':
      'Ni las differenzas ni ils quozients èn tuttina: La successiun n’è ni aritmetica ni geometrica.',
    'seq.geom.step.percent': '{p} % pli grond munta: {q}.',
    'seq.geom.step.rounded': 'Cun il quintader: {a} ≈ {v}.',
    'seq.geom.step.index-eq': 'Tschertgà è il pli pitschen n cun {ineq}. Parta tras a₁: {eq}.',
    'seq.geom.step.index-log': 'Prenda il logaritmus: {ineq} ≈ {v}.',
    'seq.geom.step.index-n': 'Il pli pitschen dumber entir per quai è n − 1 = {k}, pia n = {n}.',
    'seq.geom.step.index-check': 'Controlla: {below} n’è anc betg pli grond, {above} gea.',
    'seq.geom.hint.ratio': 'Parta in element tras il precedent.',
    'seq.geom.hint.times': 'Multiplitgescha l’ultim element cun {q}.',
    'seq.geom.hint.fence': 'Da a₁ fin {a} èn quai {steps} pass, pia {steps} giadas giada q.',
    'seq.geom.hint.percent': '{p} % pli grond munta giada {q}.',
    'seq.geom.hint.formula': 'Quinta {eq}.',
    'seq.geom.hint.general': 'La furmla explicita è {eq}.',
    'seq.geom.hint.read': 'Qua è a₁ = {a1} e q = {q}.',
    'seq.geom.hint.gap': 'Da {ak} fin {am} vegn multiplitgà {steps} giadas cun q.',
    'seq.geom.hint.root': 'Tge dumber resolva {eq}?',
    'seq.geom.hint.classify': 'Quinta l’emprim las differenzas da dus vischins.',
    'seq.geom.hint.classify2': 'Sche las differenzas n’èn betg tuttina, quinta ils quozients.',
    'seq.geom.hint.index': 'Tschertgà è il pli pitschen n cun {eq} pli grond che {v}.',
    'seq.geom.hint.log': 'Resolva cun il logaritmus tenor n − 1 ed arrundescha lura ensi.',
    'seq.geom.feedback.off-by-one':
      'Ti has multiplitgà ina giada memia bler cun q. Da a₁ fin {a} èn quai {steps} pass: a₁ sez n’ha anc nagin q.',
    'seq.geom.feedback.off-by-one-formula':
      'Controlla cun n = 1: Tia furmla sto dar a₁ = {a1}. a₁ sez n’ha anc nagin q, perquai è l’exponent n − 1.',
    'seq.geom.feedback.off-by-one-index': 'Quai è l’exponent n − 1, betg la posiziun n.',
    'seq.geom.feedback.exponent-as-factor':
      'Ti has multiplitgà cun l’exponent. Ina potenza munta: multiplitgar repetidamain cun q, {eq}.',
    'seq.geom.feedback.ratio-divided':
      '{steps} pass cun il factur q dattan ina potenza: {eq}. Tira la ragisch, empè da divider.',
    'seq.geom.lesson.same-factor':
      'En ina successiun geometrica vegn adina multiplitgà cun il medem dumber, il quozient. Tar 3, 6, 12, … è {q}.',
    'seq.geom.lesson.fence':
      'Puspè pals d’ina saiv: Da a₁ fin a₈ èn quai 7 pass, pia 7 giadas giada q: {eq} = {v}.',
    'seq.geom.lesson.practice': 'Ussa ti: Determinescha il proxim element.',
    'seq.sum.prompt.sum': 'Quinta la summa {sum}.',
    'seq.sum.prompt.params':
      'Ina successiun aritmetica ha {a1} e {d}. Quinta la summa dals emprims {n} elements, {s}.',
    'seq.sum.prompt.sigma': 'Quinta {sum}.',
    'seq.sum.prompt.geom': 'Quinta la summa {sum}. Ella ha {n} elements.',
    'seq.sum.prompt.savings':
      'Durant {n} onns pajas ti mintga giada la fin da l’onn {r} sin in conto. Il tschains munta {p} % per onn. Quant è sin il conto directamain suenter l’ultim pajament? Arrundescha sin raps.',
    'seq.sum.prompt.count': 'La summa {sum} dat {total}. Quants elements ha ella?',
    'seq.sum.step.count-list': 'Dumbra ils elements: {eq} = {n}.',
    'seq.sum.step.count-sigma': 'k va da {from} fin {to}. Quai èn {eq} = {n} elements.',
    'seq.sum.step.first-last': 'L’emprim e l’ultim element: {a1} e {an}.',
    'seq.sum.step.pairs':
      'L’emprim plus l’ultim element dat {pair}, uschia er il segund plus il penultim. Scrit enavant ed enavos èn quai {n} tals pèrs, mo mintga element è dumbrà dubel.',
    'seq.sum.step.arith': 'Perquai vala {eq} = {v}.',
    'seq.sum.step.geom-read': 'Qua è {a1}, {q} ed n = {n}.',
    'seq.sum.step.geom': 'Cun la furmla: {eq} = {v}.',
    'seq.sum.step.savings-terms':
      'L’ultim pajament na survegn anc nagins tschains, l’emprim durant {k} onns. Ensemen: {sum}.',
    'seq.sum.step.count-an': 'L’ultim element è {eq}.',
    'seq.sum.step.count-eq': 'Mett en en la furmla da la summa: {eq}.',
    'seq.sum.step.count-n':
      'Resolva l’equaziun quadratica u emprova: La soluziun positiva è n = {n}.',
    'seq.sum.step.count-check': 'Controlla: {eq}.',
    'seq.sum.hint.count': 'Dumbra l’emprim, quants elements ch’i dat.',
    'seq.sum.hint.sigma':
      'Scriva ils emprims elements e l’ultim: {first} + {second} + … + {last}. k va da {from} fin {to}.',
    'seq.sum.hint.gauss':
      'Fa pèrs: L’emprim plus l’ultim element dat {pair}. Quinta il dumber d’elements giada {pair} e fa la mesadad.',
    'seq.sum.hint.geom-read': 'Determinescha a₁, q ed il dumber d’elements n.',
    'seq.sum.hint.geom': 'Dovra {eq} cun n = {n}.',
    'seq.sum.hint.savings':
      'Mintga pajament crescha differentamain ditg. Quai dat ina summa geometrica cun {n} elements.',
    'seq.sum.hint.savings-q': 'Il quozient è q = {q}.',
    'seq.sum.hint.count-formula':
      'L’ultim element è aₙ = a₁ + (n − 1) · d, la summa sₙ = n · (a₁ + aₙ) : 2.',
    'seq.sum.hint.count-try': 'Resolva l’equaziun tenor n u emprova in pèr valurs.',
    'seq.sum.feedback.no-halving':
      'Ti has dumbrà mintga element dubel. Enavant ed enavos ensemen dattan il dubel da la summa: Parta anc tras 2.',
    'seq.sum.feedback.term-count':
      'Dumbra ils elements anc ina giada: I èn {n}, er l’ultim tutga latiers.',
    'seq.sum.feedback.term-count-sigma':
      'Da k = {from} fin k = {to} èn quai {n} elements. La differenza dals cunfins sulet è in memia pauc.',
    'seq.sum.feedback.geom-last-exponent':
      'La summa ha {n} elements, perquai stat en la furmla qⁿ cun n = {n}. L’exponent da l’ultim element è in pli pitschen.',
    'seq.sum.lesson.gauss':
      'Scriva la summa enavant, {forward}, e sutvart enavos, {backward}. Mintga colonna dat 101, ed i èn 100 colonnas: 10’100. Uschia è tut dumbrà dubel, la summa è 5050.',
    'seq.sum.lesson.gauss-rule':
      'Quai vala per mintga summa aritmetica: Dumber d’elements giada l’emprim plus l’ultim, lura far la mesadad. {eq}',
    'seq.sum.lesson.shift':
      'Prenda s = {s}. Lura è 2s = {s2}. Prenda davent s da 2s: Tut en il mez croda davent, i resta 2s − s = 1024 − 1. Pia è s = 1023.',
    'seq.sum.lesson.shift-rule': 'En general, per q ≠ 1: {eq}',
    'seq.sum.lesson.practice': 'Ussa ti: Quinta la summa.',
    'seq.geom.infinite.option.diverges': 'divergescha',
    'seq.geom.infinite.prompt.basic': 'Quinta la valur da la seria infinita {sum}.',
    'seq.geom.infinite.prompt.converge':
      'Convergescha la seria infinita {sum}? Sche gea, cunter tge valur?',
    'seq.geom.infinite.prompt.decimal':
      'Scriva il dumber decimal periodic {x} sco fracziun scursanida cumplettamain.',
    'seq.geom.infinite.prompt.bounce':
      'Ina balla croda d’ina autezza da {h} m. Suenter mintga sbalz siglia ella fin {q} da l’autezza precedenta. Tge distanza fa ella en tut, sch’ella siglia adina vinavant?',
    'seq.geom.infinite.prompt.first':
      'Ina seria geometrica infinita cun {q} ha la valur {s}. Determinescha {a1}.',
    'seq.geom.infinite.prompt.area-square':
      'In quadrat ha ina surfatscha da {a} cm². Sche ti collias ils mezs da ses lads, resulta in quadrat cun la mesa surfatscha. Uschia va quai adina vinavant. Quant gronda è la summa da tut las surfatschas?',
    'seq.geom.infinite.prompt.area-triangle':
      'In triangel ha ina surfatscha da {a} cm². Sche ti collias ils mezs da ses lads, ha il triangel en il mez in quart da la surfatscha. En quel puspè il triangel en il mez, e uschia vinavant. Quant gronda è la summa da tut las surfatschas?',
    'seq.geom.infinite.step.read': 'L’emprim element è {a1}, il quozient {q} = {v}.',
    'seq.geom.infinite.step.read-q': 'Il quozient è {q}.',
    'seq.geom.infinite.step.check': 'I vala |q| < 1 tar {q}: La seria convergescha.',
    'seq.geom.infinite.step.formula': 'Pia {eq} = {v}.',
    'seq.geom.infinite.step.diverges':
      'Qua è |q| > 1: Ils elements daventan adina pli gronds, las summas parzialas na s’avischinan a nagina valur. La seria divergescha.',
    'seq.geom.infinite.step.diverges-one':
      'Cun q = 1 vegn adina puspè {a1} vitiers: Las summas parzialas creschan sur mintga cunfin. La seria divergescha.',
    'seq.geom.infinite.step.diverges-minus-one':
      'Cun q = −1 sigliottan las summas parzialas tranter {a1} e 0 nanavant e nanavos. Ellas na s’avischinan a nagina valur: La seria divergescha.',
    'seq.geom.infinite.step.decimal-sum': 'Scriva il dumber sco seria: {x} = {tail}',
    'seq.geom.infinite.step.decimal-split': 'Separa l’emprima cifra: {x} = {pre} + ({tail})',
    'seq.geom.infinite.step.decimal-a1q': 'Quai è ina seria geometrica cun {a1} e {q}.',
    'seq.geom.infinite.step.decimal-add': 'Ensemen: {eq}.',
    'seq.geom.infinite.step.bounce-split':
      'La balla croda l’emprim {h} m. Suenter va ella tar mintga sbalz ensi e puspè engiu: l’emprim {up} m, lura mintga giada {q} da quai.',
    'seq.geom.infinite.step.bounce-total': 'Cun l’emprima crudada: {eq} = {v}, en meters.',
    'seq.geom.infinite.step.first-eq': 'Mett en en la furmla: {eq}.',
    'seq.geom.infinite.step.first-solve': 'Resolva tenor a₁: {eq} = {v}.',
    'seq.geom.infinite.step.area-square':
      'Mintga quadrat ha la mesa surfatscha dal precedent: Il quozient è {q}, l’emprim quadrat ha {a} cm².',
    'seq.geom.infinite.step.area-triangle':
      'Mintga triangel ha in quart da la surfatscha dal precedent: Il quozient è {q}, l’emprim triangel ha {a} cm².',
    'seq.geom.infinite.step.area-sum': 'Las surfatschas en cm²: {sum}',
    'seq.geom.infinite.hint.q': 'Determinescha l’emprim q e controlla, sch’i vala |q| < 1.',
    'seq.geom.infinite.hint.formula': 'Per |q| < 1 vala {eq}.',
    'seq.geom.infinite.hint.decimal': 'Scriva il dumber sco summa: {tail}',
    'seq.geom.infinite.hint.decimal-split':
      'Separa l’emprima cifra suenter il punct. Il rest è {tail}',
    'seq.geom.infinite.hint.decimal-q': 'Il quozient è {q}.',
    'seq.geom.infinite.hint.bounce':
      'Dissegna la via: ina giada engiu, lura tar mintga sbalz ensi e puspè engiu.',
    'seq.geom.infinite.hint.bounce-up': 'L’emprim sbalz va {up} m ensi e puspè engiu.',
    'seq.geom.infinite.hint.first': 'Resolva la furmla tenor a₁.',
    'seq.geom.infinite.hint.area-square':
      'Las surfatschas furman ina seria geometrica cun q = 1/2.',
    'seq.geom.infinite.hint.area-triangle':
      'Las surfatschas furman ina seria geometrica cun q = 1/4.',
    'seq.geom.infinite.feedback.sign-q': 'Fa attenziun al segn: Tar {q} è {eq}.',
    'seq.geom.infinite.feedback.diverges-anyway':
      'La furmla vala mo per |q| < 1. Tar {q} na s’avischinan las summas parzialas a nagina valur: La seria divergescha.',
    'seq.geom.infinite.feedback.first-term-missed':
      'En il dumbrader stat l’emprim element da la seria. Ti has cumenzà pir tar il segund element.',
    'seq.geom.infinite.feedback.bounce-down-only':
      'Ti has dumbrà mo las vias engiu. Suenter mintga sbalz va la balla er puspè ensi.',
    'seq.geom.infinite.lesson.halves':
      'Agiunscha {sum}. Las summas parzialas s’avischinan adina dapli a 1: I manca mintga giada anc la mesadad dal rest. Sco in quadrat che ti partas en dus, lura partas ti il rest en dus, e uschia vinavant: La fin è el emplenì cumplettamain.',
    'seq.geom.infinite.lesson.rule':
      'Tar |q| < 1 daventa qⁿ uschè pitschen sco ch’ins vul. Da la furmla da la summa resta lura {eq}. Per 1/2 + 1/4 + … dat quai {ex} = 1.',
    'seq.geom.infinite.lesson.diverge':
      'Tar |q| ≥ 1 na funcziuna quai betg. Las summas parzialas da {sum} creschan sur mintga cunfin: La seria divergescha.',
    'seq.geom.infinite.lesson.practice': 'Ussa ti: Quinta la valur da la seria.',
    'seq.series.summary.h-sequence': 'Successiuns',
    'seq.series.summary.sequence':
      'Ina successiun è ina glista da dumbers a₁, a₂, a₃, …, ils elements. Sch’ella è dada explicitamain, quintas ti mintga element directamain ord n; sch’ella è dada recursivamain, mintgin ord il precedent.',
    'seq.series.summary.h-arith': 'Successiuns aritmeticas',
    'seq.series.summary.arith': 'I vegn adina la medema differenza d vitiers:',
    'seq.series.summary.fence': 'Pals d’ina saiv: Da a₁ fin aₙ èn quai n − 1 pass.',
    'seq.series.summary.h-geom': 'Successiuns geometricas',
    'seq.series.summary.geom':
      'I vegn adina multiplitgà cun il medem quozient q. Creschament per p % munta q = 1 + p/100.',
    'seq.series.summary.h-sum': 'Summas',
    'seq.series.summary.arith-sum':
      'Aritmetica (Gauss): Dumber d’elements giada l’emprim plus l’ultim, la mesadad da quai.',
    'seq.series.summary.geom-sum': 'Geometrica, per q ≠ 1 (spustar e prender davent):',
    'seq.series.summary.h-infinite': 'Serias geometricas infinitas',
    'seq.series.summary.infinite':
      'Controlla l’emprim |q| < 1. Lura convergescha la seria, uschiglio divergescha ella.',
    'seq.series.summary.word.term': 'element',
    'seq.series.summary.word.term.meaning':
      'In dumber da la successiun; a₅ è il tschintgavel element.',
    'seq.series.summary.word.arith': 'successiun aritmetica',
    'seq.series.summary.word.arith.meaning': 'Medema differenza d tranter vischins.',
    'seq.series.summary.word.geom': 'successiun geometrica',
    'seq.series.summary.word.geom.meaning': 'Medem quozient q tranter vischins.',
    'seq.series.summary.word.series': 'seria, summa parziala',
    'seq.series.summary.word.series.meaning':
      'La summa dals elements; sₙ è la summa dals emprims n.',
    'seq.series.summary.word.converge': 'convergir',
    'seq.series.summary.word.converge.meaning': 'Las summas parzialas s’avischinan ad ina limita.',
    'seq.use.savings.who': 'Spargnar per in viadi',
    'seq.use.savings.said':
      'Ti pajas mintga onn la fin da l’onn {fr100000}, per exempel cun 2 % tschains. Mintga pajament crescha differentamain ditg: L’aver è ina summa geometrica. Suenter 10 onns èn quai {fr1094972}. Il tschains effectiv è ina supposiziun.',
    'seq.use.savings.years': 'onns',
    'seq.use.savings.paid': 'pajà en',
    'seq.use.savings.balance': 'aver',
    'seq.use.medication.who': 'Prender regularmain in medicament',
    'seq.use.medication.said':
      'In exempel simplifitgà: Mintga 6 uras prendas ti 400 mg, ed en 6 uras decumpona il corp la mesadad. Curt suenter ina dosa è la quantitad {sum}. Ella s’avischina a 800 mg, ma na vegn mai pli gronda.',
    'seq.use.medication.doses': 'dumber da dosas',
    'seq.use.medication.amount': 'quantitad curt suenter l’ultima dosa',
    'seq.use.pipes.who': 'In logisticher AFQ',
    'seq.use.pipes.said':
      'Bischens vegnan stivads en il magasin en triangels: survart 1, sutvart 2, lura 3. Cun n retschas èn quai 1 + 2 + … + n = n · (n + 1) : 2 bischens. Cun 10 retschas èn quai 55.',
    'seq.use.pipes.rows': 'retschas',
    'seq.use.pipes.count': 'dumber da bischens',
    'seq.use.spindle.who': 'Ina polimecanicra AFQ',
    'seq.use.spindle.said':
      'Las velocitads da rotaziun d’ina maschina da forar èn partidas en stgalims. Savens è mintga stgalim il medem dumber da giadas pli grond ch’il precedent: ina successiun geometrica. Tar ils dumbers normads da la seria R10 è q ≈ 1.26, suenter 10 stgalims è la valur 10 giadas uschè gronda.',
    'seq.use.spindle.step': 'stgalim',
    'seq.use.spindle.speed': 'velocitad da rotaziun',
    'seq.use.pension.who': 'In studi en matematica d’assicuranza',
    'seq.use.pension.said':
      'Ina actuara quinta, tge che ina renta, che paja 20 onns mintga onn {fr100000}, vala oz. Cun 2 % tschains vala mintga pajament pli tard oz damain: {sum}. Quai è ina summa geometrica cun q = 1/1.02.',
    'seq.use.pension.sum':
      '1000 plus 1000 tras 1.02 plus 1000 tras 1.02 a la segunda e uschia vinavant',
  },
}
