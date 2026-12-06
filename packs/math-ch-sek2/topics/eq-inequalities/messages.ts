/**
 * Messages of eq.inequalities (vocabulary: theory.md section 9). All five locales are written; rm
 * awaits the native review.
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'eq.ineq.rel.lt': 'kleiner als',
    'eq.ineq.rel.le': 'kleiner oder gleich',
    'eq.ineq.rel.gt': 'grösser als',
    'eq.ineq.rel.ge': 'grösser oder gleich',
    'eq.ineq.set.out': '{left} oder {right}',
    'eq.ineq.set.all': 'alle {x}',
    'eq.ineq.set.none': 'kein {x}',
    'eq.ineq.set.only': 'nur {eq}',
    'eq.ineq.set.except': 'alle {x} ausser {r}',
    'eq.ineq.option.yes': 'Ja',
    'eq.ineq.option.no': 'Nein',
    'eq.ineq.step': '{op}: {ineq}',
    'eq.ineq.op.mul-pos':
      'Multipliziere beide Seiten mit {n}. Die Zahl ist positiv, das Zeichen bleibt',
    'eq.ineq.op.expand': 'Löse die Klammern auf',
    'eq.ineq.op.sub': 'Subtrahiere {n} auf beiden Seiten',
    'eq.ineq.op.add': 'Addiere {n} auf beiden Seiten',
    'eq.ineq.op.div-pos': 'Dividiere durch {n}. Die Zahl ist positiv, das Zeichen bleibt',
    'eq.ineq.op.div-neg': 'Dividiere durch {n}. Die Zahl ist negativ, das Zeichen kehrt um',
    'eq.ineq.step.cancel-true':
      'Die Terme mit {x} fallen weg. {stmt} ist wahr, egal welche Zahl {x} ist.',
    'eq.ineq.step.cancel-false':
      'Die Terme mit {x} fallen weg. {stmt} ist falsch, egal welche Zahl {x} ist.',
    'eq.ineq.step.result': 'Lösungsmenge: {set}',
    'eq.ineq.step.check': 'Probe mit {eqx}: links {left}, rechts {right}. {stmt} stimmt.',
    'eq.ineq.step.insert': 'Setze {eqx} ein. Links: {left}. Rechts: {right}.',
    'eq.ineq.step.test-yes': '{stmt} stimmt. Also ist {n} eine Lösung.',
    'eq.ineq.step.test-no': '{stmt} stimmt nicht. Also ist {n} keine Lösung.',
    'eq.ineq.step.largest': 'Die Lösungen sind {set}. Die grösste ganze Zahl darin ist {ans}.',
    'eq.ineq.step.smallest': 'Die Lösungen sind {set}. Die kleinste ganze Zahl darin ist {ans}.',
    'eq.ineq.linear.prompt.set': 'Löse die Ungleichung {ineq}. Welche Lösungsmenge stimmt?',
    'eq.ineq.linear.prompt.test': 'Ist {eqx} eine Lösung der Ungleichung {ineq}?',
    'eq.ineq.linear.prompt.largest':
      'Welches ist die grösste ganze Zahl {x}, welche die Ungleichung {ineq} erfüllt?',
    'eq.ineq.linear.prompt.smallest':
      'Welches ist die kleinste ganze Zahl {x}, welche die Ungleichung {ineq} erfüllt?',
    'eq.ineq.linear.hint.insert': 'Setze {eqx} auf beiden Seiten ein und rechne aus.',
    'eq.ineq.linear.hint.sides': 'Links ergibt sich {left}, rechts {right}. Passt das Zeichen?',
    'eq.ineq.linear.hint.equation':
      'Löse wie eine Gleichung. Neu ist nur eine Regel: Multiplizierst oder dividierst du mit einer negativen Zahl, so kehrt das Zeichen um.',
    'eq.ineq.linear.hint.cancel': 'Bring alle Terme mit {x} auf eine Seite. Was bleibt übrig?',
    'eq.ineq.linear.hint.numbers':
      'Bring die Zahlen auf die andere Seite. Addieren und Subtrahieren ändern das Zeichen nie.',
    'eq.ineq.linear.hint.divide-neg':
      'Du kommst auf {ineq}. Jetzt dividierst du durch {k}, eine negative Zahl.',
    'eq.ineq.linear.hint.divide-pos':
      'Du kommst auf {ineq}. Jetzt dividierst du durch {k}, eine positive Zahl.',
    'eq.ineq.linear.feedback.sign-not-reversed':
      'Aus {before} folgt {after}: Du dividierst durch {k}, eine negative Zahl. Dann kehrt das Zeichen um. Teste mit einer Zahl, ob es passt.',
    'eq.ineq.linear.feedback.reversed-for-negative-number':
      'Du dividierst durch {k}, eine positive Zahl. Dann bleibt das Zeichen, auch wenn auf der anderen Seite eine negative Zahl steht: {after}.',
    'eq.ineq.linear.feedback.strictness-out':
      'Das Zeichen {sign} ist streng: Der Randpunkt {r} selbst gehört nicht dazu.',
    'eq.ineq.linear.feedback.strictness-in': 'Beim Zeichen {sign} gehört der Randpunkt {r} dazu.',
    'eq.ineq.linear.feedback.moved-sub':
      'Eine Zahl wechselt die Seite nicht mit dem gleichen Vorzeichen. Subtrahiere {n} auf beiden Seiten: {after}.',
    'eq.ineq.linear.feedback.moved-add':
      'Eine Zahl wechselt die Seite nicht mit dem gleichen Vorzeichen. Addiere {n} auf beiden Seiten: {after}.',
    'eq.ineq.linear.feedback.boundary-as-integer':
      'Liegt deine Zahl wirklich in der Lösungsmenge {set}? Setze sie ein und prüfe. Der Randpunkt selbst gehört nicht immer dazu.',
    'eq.ineq.word.unit.days': 'Tage',
    'eq.ineq.word.marks.prompt':
      'Du hast die Noten {list} und {last}. Nach der nächsten Prüfung soll dein Durchschnitt mindestens 4 sein. Welche Note brauchst du mindestens?',
    'eq.ineq.word.marks.step-setup':
      'Mit der neuen Note {x} hast du {count} Noten. Der Durchschnitt soll mindestens 4 sein: {ineq}',
    'eq.ineq.word.marks.step-result': 'Du brauchst mindestens eine {mark}.',
    'eq.ineq.word.marks.hint1': 'Nenne die neue Note x und schreibe den Durchschnitt auf.',
    'eq.ineq.word.marks.hint2':
      'Der Durchschnitt ist die Summe aller Noten geteilt durch ihre Anzahl. Er soll mindestens 4 sein.',
    'eq.ineq.word.ski.prompt':
      'Ein Saisonabo kostet {pass} Fr., eine Tageskarte {day} Fr. Ab wie vielen Skitagen ist das Abo günstiger als Tageskarten?',
    'eq.ineq.word.ski.step-setup':
      'Für {n} Skitage kosten Tageskarten mehr als das Abo, wenn {ineq}.',
    'eq.ineq.word.ski.step-result':
      'Die Grenze ist etwa {approx}. Die kleinste ganze Zahl darüber ist {ans}: Ab {ans} Skitagen ist das Abo günstiger.',
    'eq.ineq.word.ski.step-result-equal':
      'Bei genau {r} Skitagen kosten beide gleich viel. Günstiger ist das Abo erst ab {ans} Skitagen.',
    'eq.ineq.word.ski.hint1': 'Wie viel kosten Tageskarten für n Skitage?',
    'eq.ineq.word.ski.hint2': 'Das Abo ist günstiger, wenn die Tageskarten zusammen mehr kosten.',
    'eq.ineq.word.ski.feedback':
      'Bei dieser Zahl von Tagen ist das Abo noch nicht günstiger. Gesucht ist die erste ganze Zahl, bei der die Tageskarten mehr kosten.',
    'eq.ineq.word.heater.prompt':
      'Ein Stromkreis mit 230 V ist mit {amp} A abgesichert. Alle Geräte zusammen dürfen höchstens 230 V · {amp} A = {power} W brauchen. Ein Heizlüfter braucht {watt} W. Wie viele Heizlüfter dürfen höchstens gleichzeitig laufen?',
    'eq.ineq.word.heater.prompt.spoken':
      'Ein Stromkreis mit 230 Volt ist mit {amp} Ampere abgesichert. Alle Geräte zusammen dürfen höchstens 230 Volt mal {amp} Ampere gleich {power} Watt brauchen. Ein Heizlüfter braucht {watt} Watt. Wie viele Heizlüfter dürfen höchstens gleichzeitig laufen?',
    'eq.ineq.word.heater.step-setup': '{n} Heizlüfter dürfen laufen, wenn {ineq}.',
    'eq.ineq.word.heater.step-result':
      'Die Grenze ist etwa {approx}. Die grösste ganze Zahl darunter ist {ans}: Höchstens {ans} Heizlüfter dürfen laufen.',
    'eq.ineq.word.heater.hint1': 'Wie viel Leistung brauchen n Heizlüfter zusammen?',
    'eq.ineq.word.heater.hint2':
      'Diese Leistung darf höchstens so gross sein wie die Grenze des Stromkreises.',
    'eq.ineq.word.heater.feedback':
      'Mit so vielen Heizlüftern wäre die Leistung zu gross. Gesucht ist die grösste ganze Zahl, welche die Ungleichung erfüllt: Hier rundest du ab.',
    'eq.ineq.quadratic.prompt.set': 'Löse die Ungleichung {ineq}. Welche Lösungsmenge stimmt?',
    'eq.ineq.quadratic.prompt.count': 'Wie viele ganze Zahlen {x} erfüllen die Ungleichung {ineq}?',
    'eq.ineq.q.op.one-side': 'Bring alles auf eine Seite. Dividiere nicht durch {x}',
    'eq.ineq.q.op.factor-x': 'Klammere {x} aus',
    'eq.ineq.q.op.times-minus': 'Multipliziere mit {m}. Das Zeichen kehrt um',
    'eq.ineq.q.step.no-zeros':
      'Die Diskriminante ist {D}, also negativ: Die Parabel hat keine Nullstellen.',
    'eq.ineq.q.step.up-above': 'Die Parabel öffnet nach oben und liegt ganz oberhalb der x-Achse.',
    'eq.ineq.q.step.up-touch':
      'Die Parabel öffnet nach oben. Ausser an dieser Stelle liegt sie oberhalb der x-Achse.',
    'eq.ineq.q.step.touch':
      'Die Diskriminante ist 0: {eq}. Die Parabel berührt die x-Achse nur bei {eqz}.',
    'eq.ineq.q.step.pure': 'Die Gleichung {eq} hat zwei Lösungen: {z1} und {z2}.',
    'eq.ineq.q.step.zeros-product':
      'Ein Produkt ist 0, wenn ein Faktor 0 ist. Die Nullstellen sind {z1} und {z2}.',
    'eq.ineq.q.step.zeros': 'Löse {eq}. Die Nullstellen sind {z1} und {z2}.',
    'eq.ineq.q.step.up-between':
      'Die Parabel öffnet nach oben. Unterhalb der x-Achse liegt sie zwischen den Nullstellen.',
    'eq.ineq.q.step.up-outside':
      'Die Parabel öffnet nach oben. Oberhalb der x-Achse liegt sie links und rechts von den Nullstellen.',
    'eq.ineq.q.step.ends-out': 'Das Zeichen {sign} ist streng: Die Nullstellen gehören nicht dazu.',
    'eq.ineq.q.step.ends-in': 'Beim Zeichen {sign} gehören die Nullstellen dazu.',
    'eq.ineq.q.step.count': 'Die ganzen Zahlen darin: {list}. Das sind {count}.',
    'eq.ineq.quadratic.hint.sketch':
      'Wo liegt die Parabel unterhalb oder oberhalb der x-Achse? Suche zuerst die Nullstellen.',
    'eq.ineq.quadratic.hint.xfactor':
      'Dividiere nicht durch {x}. Bring alles auf eine Seite und klammere {x} aus.',
    'eq.ineq.quadratic.hint.negative':
      'Die Parabel öffnet nach unten. Multipliziere zuerst mit {m} und kehre das Zeichen um.',
    'eq.ineq.quadratic.hint.no-zeros':
      'Berechne die Diskriminante. Ist sie negativ, gibt es keine Nullstellen.',
    'eq.ineq.quadratic.hint.touch':
      'Berechne die Diskriminante. Sie ist 0: Die Parabel berührt die x-Achse nur.',
    'eq.ineq.quadratic.hint.zeros': 'Die Nullstellen sind {z1} und {z2}.',
    'eq.ineq.quadratic.feedback.swapped-in':
      'Teste mit {eqx}, einer Zahl zwischen den Nullstellen: {stmt} stimmt. Die Lösungen liegen also zwischen den Nullstellen.',
    'eq.ineq.quadratic.feedback.swapped-out':
      'Teste mit {eqx}, einer Zahl zwischen den Nullstellen: {stmt} stimmt nicht. Die Lösungen liegen also ausserhalb.',
    'eq.ineq.quadratic.feedback.one-side-only':
      'Auch negative Zahlen haben grosse Quadrate: {sq}. Die Grenzen sind {neg} und {pos}, nicht nur {pos}.',
    'eq.ineq.quadratic.feedback.a-negative-not-reversed':
      'Multiplizierst du mit {m}, so kehrt das Zeichen um: Aus {before} wird {after}.',
    'eq.ineq.quadratic.feedback.divided-by-x':
      'Dividiere nicht durch {x}: Ist {x} negativ, kehrt das Zeichen um. Klammere lieber aus: {fact}.',
    'eq.ineq.quadratic.feedback.no-zeros-all':
      'Keine Nullstellen heisst nicht «keine Lösung». Die Parabel liegt ganz oberhalb der x-Achse: {poly} ist immer positiv.',
    'eq.ineq.quadratic.feedback.no-zeros-none':
      'Die Parabel hat keine Nullstellen und liegt ganz oberhalb der x-Achse. {poly} ist also nie negativ und nie 0.',
    'eq.ineq.lesson.what':
      'Eine Ungleichung hat meist unendlich viele Lösungen. {ineq} gilt für jede Zahl {x} mit {sol}. So ist {yes} eine Lösung, {no} aber nicht.',
    'eq.ineq.lesson.rule':
      'Du löst eine Ungleichung wie eine Gleichung. Eine Regel ist neu: Multiplizierst oder dividierst du beide Seiten mit einer negativen Zahl, so kehrt das Zeichen um. Aus {before} wird {after}.',
    'eq.ineq.lesson.check':
      'Prüfe am Schluss mit einer Zahl. {eqx} in {ineq} ergibt {stmt}. Das stimmt, und 0 liegt in {set}.',
    'eq.ineq.lesson.practice': 'Jetzt du.',
    'eq.ineq.lesson.mirror':
      'Multiplizieren mit {m} spiegelt die Zahlengerade bei 0. 2 liegt links von 5: {small}. Nach dem Spiegeln liegt −2 rechts von −5: {big}. Was kleiner war, ist jetzt grösser. Darum kehrt das Zeichen um.',
    'eq.ineq.lesson.mirror.spoken':
      'Multiplizieren mit {m} spiegelt die Zahlengerade bei 0. 2 liegt links von 5: {small}. Nach dem Spiegeln liegt minus 2 rechts von minus 5: {big}. Was kleiner war, ist jetzt grösser. Darum kehrt das Zeichen um.',
    'eq.ineq.lesson.no-reversal':
      'Du kannst das Umkehren auch vermeiden: Bring die Terme mit {x} auf die Seite, wo die Zahl davor positiv bleibt. Aus {a} wird {b}, dann {c}, also {d}.',
    'eq.ineq.lesson.parabola':
      '{ineq} fragt: Wo liegt die Parabel {y} unterhalb der x-Achse? Sie öffnet nach oben und schneidet die Achse bei {z1} und {z2}. Unterhalb liegt sie dazwischen: {set}.',
    'eq.ineq.lesson.outside':
      'Für {ineq} suchst du die zwei äusseren Stücke: {set}. «Oder» heisst: Eine Zahl liegt im linken oder im rechten Stück. In beiden zugleich kann sie nicht liegen.',
    'eq.ineq.lesson.special':
      'Hat eine nach oben offene Parabel keine Nullstellen, so liegt sie ganz oberhalb der x-Achse. Dann gilt {yes} für alle {x}, und {no} für kein {x}.',
    'eq.inequalities.summary.h-linear': 'Lineare Ungleichungen',
    'eq.inequalities.summary.what':
      'Eine Ungleichung vergleicht zwei Terme. Ihre Lösungsmenge ist meist unendlich: {ineq} gilt für alle {x} mit {sol}.',
    'eq.inequalities.summary.reverse':
      'Löse wie eine Gleichung. Multiplizierst oder dividierst du mit einer negativen Zahl, so kehrt das Zeichen um. Auch beim Vertauschen der Seiten kehrt es um.',
    'eq.inequalities.summary.strict':
      'Bei < und > gehört der Randpunkt nicht dazu, bei ≤ und ≥ schon. Prüfe am Schluss mit einer Zahl aus der Lösungsmenge.',
    'eq.inequalities.summary.strict.spoken':
      'Bei kleiner und grösser gehört der Randpunkt nicht dazu, bei kleiner oder gleich und grösser oder gleich schon. Prüfe am Schluss mit einer Zahl aus der Lösungsmenge.',
    'eq.inequalities.summary.special':
      'Fallen die Terme mit {x} weg, so bleibt eine Aussage ohne {x}. Ist sie wahr, lösen alle {x}; ist sie falsch, löst kein {x}.',
    'eq.inequalities.summary.h-quadratic': 'Quadratische Ungleichungen',
    'eq.inequalities.summary.parabola':
      'Bring alles auf eine Seite und suche die Nullstellen. Öffnet die Parabel nach oben, so ist sie zwischen den Nullstellen negativ und ausserhalb positiv.',
    'eq.inequalities.summary.pure': 'Denk an beide Wurzeln: {ineq} heisst {set}.',
    'eq.inequalities.summary.no-zeros':
      'Ohne Nullstellen hat der Term überall das Vorzeichen von a: alle {x} oder kein {x}. Berührt die Parabel die Achse nur, so fehlt oder bleibt genau ein Punkt.',
    'eq.inequalities.summary.divide-x':
      'Dividiere nie durch {x}: Du weisst nicht, ob {x} positiv ist. Bring alles auf eine Seite und klammere {x} aus.',
    'eq.inequalities.summary.word.inequality': 'Ungleichung',
    'eq.inequalities.summary.word.inequality.meaning':
      'Zwei Terme, verglichen mit kleiner, grösser, kleiner oder gleich, grösser oder gleich.',
    'eq.inequalities.summary.word.solution-set': 'Lösungsmenge',
    'eq.inequalities.summary.word.solution-set.meaning':
      'Alle Zahlen, welche die Ungleichung erfüllen.',
    'eq.inequalities.summary.word.boundary': 'Randpunkt',
    'eq.inequalities.summary.word.boundary.meaning':
      'Die Grenze der Lösungsmenge. Sie gehört nur bei «oder gleich» dazu.',
    'eq.inequalities.summary.word.reverse': 'Zeichen umkehren',
    'eq.inequalities.summary.word.reverse.meaning':
      'Aus kleiner wird grösser und umgekehrt: nötig beim Multiplizieren mit einer negativen Zahl.',
    'eq.inequalities.summary.word.or': 'oder',
    'eq.inequalities.summary.word.or.meaning':
      'Die Lösungsmenge hat zwei Stücke. Eine Zahl muss in einem davon liegen.',
    'eq.ineq.use.marks.who': 'Eine Gymnasiastin',
    'eq.ineq.use.marks.said':
      'Sie hat die Noten 3,5, 4 und 3,5. Nach der vierten Prüfung soll ihr Durchschnitt mindestens 4 sein. Aus {ineq} folgt {sol}: Sie braucht mindestens eine 5.',
    'eq.ineq.use.ski.who': 'Eine Familie in den Skiferien',
    'eq.ineq.use.ski.said':
      'Ein Saisonabo kostet zum Beispiel 480 Fr., eine Tageskarte 65 Fr. Das Abo lohnt sich, wenn {ineq}: ab 8 Skitagen.',
    'eq.ineq.use.ski.days': 'Skitage',
    'eq.ineq.use.ski.day-passes': 'Tageskarten',
    'eq.ineq.use.ski.season-pass': 'Saisonabo',
    'eq.ineq.use.heaters.who': 'Eine Elektroinstallateurin EFZ',
    'eq.ineq.use.heaters.said':
      'Ein Stromkreis mit 230 V und 10 A trägt höchstens 2300 W. Wie viele Heizlüfter mit je 600 W dürfen laufen? Aus {ineq} folgt {sol}: höchstens 3.',
    'eq.ineq.use.heaters.count': 'Heizlüfter',
    'eq.ineq.use.heaters.power': 'Leistung',
    'eq.ineq.use.stopping.who': 'Ein Fahrschüler',
    'eq.ineq.use.stopping.said':
      'Eine Faustregel der Fahrschule: Der Anhalteweg in Metern ist {term}, mit {u} gleich Tempo in km/h geteilt durch 10. Höchstens 40 m Anhalteweg heisst {ineq}, also {sol}: höchstens 50 km/h.',
    'eq.ineq.use.stopping.said.spoken':
      'Eine Faustregel der Fahrschule: Der Anhalteweg in Metern ist {term}, mit {u} gleich Tempo in Kilometern pro Stunde geteilt durch 10. Höchstens 40 Meter Anhalteweg heisst {ineq}, also {sol}: höchstens 50 Kilometer pro Stunde.',
    'eq.ineq.use.stopping.speed': 'Tempo in km/h',
    'eq.ineq.use.stopping.distance': 'Anhalteweg',
    'eq.ineq.use.later.who': 'Ein Schritt zu späterer Mathematik',
    'eq.ineq.use.later.said':
      'Ungleichungen brauchst du später oft: {root} gibt es nur, wenn {ineq}. In der Analysis fragst du, wo eine Funktion steigt, und bei Folgen, ab wann sie nahe genug an einem Grenzwert sind.',
  },
  'fr-CH': {
    'eq.ineq.rel.lt': 'plus petit que',
    'eq.ineq.rel.le': 'plus petit ou égal à',
    'eq.ineq.rel.gt': 'plus grand que',
    'eq.ineq.rel.ge': 'plus grand ou égal à',
    'eq.ineq.set.out': '{left} ou {right}',
    'eq.ineq.set.all': 'tous les {x}',
    'eq.ineq.set.none': 'aucun {x}',
    'eq.ineq.set.only': 'seulement {eq}',
    'eq.ineq.set.except': 'tous les {x} sauf {r}',
    'eq.ineq.option.yes': 'Oui',
    'eq.ineq.option.no': 'Non',
    'eq.ineq.step': '{op} : {ineq}',
    'eq.ineq.op.mul-pos':
      'Multiplie les deux membres par {n}. Le nombre est positif, le signe reste',
    'eq.ineq.op.expand': 'Développe les parenthèses',
    'eq.ineq.op.sub': 'Soustrais {n} des deux côtés',
    'eq.ineq.op.add': 'Additionne {n} des deux côtés',
    'eq.ineq.op.div-pos': 'Divise par {n}. Le nombre est positif, le signe reste',
    'eq.ineq.op.div-neg': 'Divise par {n}. Le nombre est négatif, le signe s’inverse',
    'eq.ineq.step.cancel-true':
      'Les termes en {x} disparaissent. {stmt} est vrai, quel que soit le nombre {x}.',
    'eq.ineq.step.cancel-false':
      'Les termes en {x} disparaissent. {stmt} est faux, quel que soit le nombre {x}.',
    'eq.ineq.step.result': 'Ensemble des solutions : {set}',
    'eq.ineq.step.check':
      'Vérification avec {eqx} : à gauche {left}, à droite {right}. {stmt} est vrai.',
    'eq.ineq.step.insert': 'Pose {eqx}. À gauche : {left}. À droite : {right}.',
    'eq.ineq.step.test-yes': '{stmt} est vrai. Donc {n} est une solution.',
    'eq.ineq.step.test-no': '{stmt} est faux. Donc {n} n’est pas une solution.',
    'eq.ineq.step.largest':
      'Les solutions sont {set}. Le plus grand nombre entier parmi elles est {ans}.',
    'eq.ineq.step.smallest':
      'Les solutions sont {set}. Le plus petit nombre entier parmi elles est {ans}.',
    'eq.ineq.linear.prompt.set':
      'Résous l’inéquation {ineq}. Quel ensemble des solutions est juste ?',
    'eq.ineq.linear.prompt.test': '{eqx} est-il une solution de l’inéquation {ineq} ?',
    'eq.ineq.linear.prompt.largest':
      'Quel est le plus grand nombre entier {x} qui vérifie l’inéquation {ineq} ?',
    'eq.ineq.linear.prompt.smallest':
      'Quel est le plus petit nombre entier {x} qui vérifie l’inéquation {ineq} ?',
    'eq.ineq.linear.hint.insert': 'Pose {eqx} et calcule les deux membres.',
    'eq.ineq.linear.hint.sides':
      'À gauche, tu obtiens {left}, à droite {right}. Le signe convient-il ?',
    'eq.ineq.linear.hint.equation':
      'Résous comme une équation. Une seule règle est nouvelle : si tu multiplies ou divises par un nombre négatif, le signe s’inverse.',
    'eq.ineq.linear.hint.cancel': 'Amène tous les termes en {x} d’un côté. Que reste-t-il ?',
    'eq.ineq.linear.hint.numbers':
      'Amène les nombres de l’autre côté. Additionner et soustraire ne changent jamais le signe.',
    'eq.ineq.linear.hint.divide-neg':
      'Tu arrives à {ineq}. Maintenant, tu divises par {k}, un nombre négatif.',
    'eq.ineq.linear.hint.divide-pos':
      'Tu arrives à {ineq}. Maintenant, tu divises par {k}, un nombre positif.',
    'eq.ineq.linear.feedback.sign-not-reversed':
      'De {before} découle {after} : tu divises par {k}, un nombre négatif. Alors le signe s’inverse. Teste avec un nombre si cela convient.',
    'eq.ineq.linear.feedback.reversed-for-negative-number':
      'Tu divises par {k}, un nombre positif. Alors le signe reste, même s’il y a un nombre négatif de l’autre côté : {after}.',
    'eq.ineq.linear.feedback.strictness-out':
      'Le signe {sign} est strict : la borne {r} elle-même n’en fait pas partie.',
    'eq.ineq.linear.feedback.strictness-in': 'Avec le signe {sign}, la borne {r} en fait partie.',
    'eq.ineq.linear.feedback.moved-sub':
      'Un nombre ne change pas de côté en gardant son signe. Soustrais {n} des deux côtés : {after}.',
    'eq.ineq.linear.feedback.moved-add':
      'Un nombre ne change pas de côté en gardant son signe. Additionne {n} des deux côtés : {after}.',
    'eq.ineq.linear.feedback.boundary-as-integer':
      'Ton nombre est-il vraiment dans l’ensemble des solutions {set} ? Teste-le dans l’inéquation. La borne elle-même n’en fait pas toujours partie.',
    'eq.ineq.word.unit.days': 'jours',
    'eq.ineq.word.marks.prompt':
      'Tu as les notes {list} et {last}. Après la prochaine épreuve, ta moyenne doit être d’au moins 4. Quelle note te faut-il au minimum ?',
    'eq.ineq.word.marks.step-setup':
      'Avec la nouvelle note {x}, tu as {count} notes. La moyenne doit être d’au moins 4 : {ineq}',
    'eq.ineq.word.marks.step-result': 'Il te faut au moins un {mark}.',
    'eq.ineq.word.marks.hint1': 'Appelle la nouvelle note x et écris la moyenne.',
    'eq.ineq.word.marks.hint2':
      'La moyenne est la somme de toutes les notes divisée par leur nombre. Elle doit être d’au moins 4.',
    'eq.ineq.word.ski.prompt':
      'Un abonnement de saison coûte {pass} fr., une carte journalière {day} fr. À partir de combien de jours de ski l’abonnement est-il plus avantageux que les cartes journalières ?',
    'eq.ineq.word.ski.step-setup':
      'Pour {n} jours de ski, les cartes journalières coûtent plus que l’abonnement si {ineq}.',
    'eq.ineq.word.ski.step-result':
      'La limite est d’environ {approx}. Le plus petit nombre entier au-dessus est {ans} : à partir de {ans} jours de ski, l’abonnement est plus avantageux.',
    'eq.ineq.word.ski.step-result-equal':
      'Pour exactement {r} jours de ski, les deux coûtent autant. L’abonnement n’est plus avantageux qu’à partir de {ans} jours de ski.',
    'eq.ineq.word.ski.hint1': 'Combien coûtent les cartes journalières pour n jours de ski ?',
    'eq.ineq.word.ski.hint2':
      'L’abonnement est plus avantageux quand les cartes journalières coûtent plus au total.',
    'eq.ineq.word.ski.feedback':
      'Pour ce nombre de jours, l’abonnement n’est pas encore plus avantageux. On cherche le premier nombre entier pour lequel les cartes journalières coûtent plus.',
    'eq.ineq.word.heater.prompt':
      'Un circuit de 230 V est protégé par un fusible de {amp} A. Tous les appareils ensemble peuvent consommer au plus 230 V · {amp} A = {power} W. Un radiateur soufflant consomme {watt} W. Combien de radiateurs soufflants peuvent fonctionner en même temps au maximum ?',
    'eq.ineq.word.heater.prompt.spoken':
      'Un circuit de 230 volts est protégé par un fusible de {amp} ampères. Tous les appareils ensemble peuvent consommer au plus 230 volts fois {amp} ampères égale {power} watts. Un radiateur soufflant consomme {watt} watts. Combien de radiateurs soufflants peuvent fonctionner en même temps au maximum ?',
    'eq.ineq.word.heater.step-setup': '{n} radiateurs soufflants peuvent fonctionner si {ineq}.',
    'eq.ineq.word.heater.step-result':
      'La limite est d’environ {approx}. Le plus grand nombre entier en dessous est {ans} : au maximum {ans} radiateurs soufflants peuvent fonctionner.',
    'eq.ineq.word.heater.hint1': 'Quelle puissance consomment n radiateurs soufflants ensemble ?',
    'eq.ineq.word.heater.hint2': 'Cette puissance ne doit pas dépasser la limite du circuit.',
    'eq.ineq.word.heater.feedback':
      'Avec autant de radiateurs soufflants, la puissance serait trop grande. On cherche le plus grand nombre entier qui vérifie l’inéquation : ici, tu arrondis vers le bas.',
    'eq.ineq.quadratic.prompt.set':
      'Résous l’inéquation {ineq}. Quel ensemble des solutions est juste ?',
    'eq.ineq.quadratic.prompt.count':
      'Combien de nombres entiers {x} vérifient l’inéquation {ineq} ?',
    'eq.ineq.q.op.one-side': 'Amène tout d’un côté. Ne divise pas par {x}',
    'eq.ineq.q.op.factor-x': 'Mets {x} en évidence',
    'eq.ineq.q.op.times-minus': 'Multiplie par {m}. Le signe s’inverse',
    'eq.ineq.q.step.no-zeros':
      'Le discriminant vaut {D}, il est donc négatif : la parabole n’a pas de zéros.',
    'eq.ineq.q.step.up-above':
      'La parabole est ouverte vers le haut et se trouve entièrement au-dessus de l’axe des x.',
    'eq.ineq.q.step.up-touch':
      'La parabole est ouverte vers le haut. Sauf en ce point, elle se trouve au-dessus de l’axe des x.',
    'eq.ineq.q.step.touch':
      'Le discriminant vaut 0 : {eq}. La parabole touche l’axe des x seulement en {eqz}.',
    'eq.ineq.q.step.pure': 'L’équation {eq} a deux solutions : {z1} et {z2}.',
    'eq.ineq.q.step.zeros-product':
      'Un produit vaut 0 si un facteur vaut 0. Les zéros sont {z1} et {z2}.',
    'eq.ineq.q.step.zeros': 'Résous {eq}. Les zéros sont {z1} et {z2}.',
    'eq.ineq.q.step.up-between':
      'La parabole est ouverte vers le haut. Elle se trouve sous l’axe des x entre les zéros.',
    'eq.ineq.q.step.up-outside':
      'La parabole est ouverte vers le haut. Elle se trouve au-dessus de l’axe des x à gauche et à droite des zéros.',
    'eq.ineq.q.step.ends-out': 'Le signe {sign} est strict : les zéros n’en font pas partie.',
    'eq.ineq.q.step.ends-in': 'Avec le signe {sign}, les zéros en font partie.',
    'eq.ineq.q.step.count': 'Les nombres entiers qu’il contient : {list}. Cela fait {count}.',
    'eq.ineq.quadratic.hint.sketch':
      'Où la parabole se trouve-t-elle sous ou au-dessus de l’axe des x ? Cherche d’abord les zéros.',
    'eq.ineq.quadratic.hint.xfactor':
      'Ne divise pas par {x}. Amène tout d’un côté et mets {x} en évidence.',
    'eq.ineq.quadratic.hint.negative':
      'La parabole est ouverte vers le bas. Multiplie d’abord par {m} et inverse le signe.',
    'eq.ineq.quadratic.hint.no-zeros':
      'Calcule le discriminant. S’il est négatif, il n’y a pas de zéros.',
    'eq.ineq.quadratic.hint.touch':
      'Calcule le discriminant. Il vaut 0 : la parabole ne fait que toucher l’axe des x.',
    'eq.ineq.quadratic.hint.zeros': 'Les zéros sont {z1} et {z2}.',
    'eq.ineq.quadratic.feedback.swapped-in':
      'Teste avec {eqx}, un nombre entre les zéros : {stmt} est vrai. Les solutions se trouvent donc entre les zéros.',
    'eq.ineq.quadratic.feedback.swapped-out':
      'Teste avec {eqx}, un nombre entre les zéros : {stmt} est faux. Les solutions se trouvent donc à l’extérieur.',
    'eq.ineq.quadratic.feedback.one-side-only':
      'Les nombres négatifs aussi ont de grands carrés : {sq}. Les bornes sont {neg} et {pos}, pas seulement {pos}.',
    'eq.ineq.quadratic.feedback.a-negative-not-reversed':
      'Si tu multiplies par {m}, le signe s’inverse : {before} devient {after}.',
    'eq.ineq.quadratic.feedback.divided-by-x':
      'Ne divise pas par {x} : si {x} est négatif, le signe s’inverse. Mets plutôt en évidence : {fact}.',
    'eq.ineq.quadratic.feedback.no-zeros-all':
      'Pas de zéros ne veut pas dire « pas de solution ». La parabole se trouve entièrement au-dessus de l’axe des x : {poly} est toujours positif.',
    'eq.ineq.quadratic.feedback.no-zeros-none':
      'La parabole n’a pas de zéros et se trouve entièrement au-dessus de l’axe des x. {poly} n’est donc jamais négatif et jamais 0.',
    'eq.ineq.lesson.what':
      'Une inéquation a en général une infinité de solutions. {ineq} est vraie pour tout nombre {x} avec {sol}. Ainsi, {yes} est une solution, mais pas {no}.',
    'eq.ineq.lesson.rule':
      'Tu résous une inéquation comme une équation. Une règle est nouvelle : si tu multiplies ou divises les deux membres par un nombre négatif, le signe s’inverse. {before} devient {after}.',
    'eq.ineq.lesson.check':
      'À la fin, vérifie avec un nombre. {eqx} dans {ineq} donne {stmt}. C’est vrai, et 0 est dans {set}.',
    'eq.ineq.lesson.practice': 'À toi.',
    'eq.ineq.lesson.mirror':
      'Multiplier par {m} reflète la droite numérique en 0. 2 est à gauche de 5 : {small}. Après la réflexion, −2 est à droite de −5 : {big}. Ce qui était plus petit est maintenant plus grand. C’est pourquoi le signe s’inverse.',
    'eq.ineq.lesson.mirror.spoken':
      'Multiplier par {m} reflète la droite numérique en 0. 2 est à gauche de 5 : {small}. Après la réflexion, moins 2 est à droite de moins 5 : {big}. Ce qui était plus petit est maintenant plus grand. C’est pourquoi le signe s’inverse.',
    'eq.ineq.lesson.no-reversal':
      'Tu peux aussi éviter l’inversion : amène les termes en {x} du côté où le nombre devant reste positif. {a} devient {b}, puis {c}, donc {d}.',
    'eq.ineq.lesson.parabola':
      '{ineq} demande : où la parabole {y} se trouve-t-elle sous l’axe des x ? Elle est ouverte vers le haut et coupe l’axe en {z1} et {z2}. Elle est en dessous entre les deux : {set}.',
    'eq.ineq.lesson.outside':
      'Pour {ineq}, tu cherches les deux parties extérieures : {set}. « Ou » veut dire : un nombre se trouve dans la partie gauche ou dans la partie droite. Il ne peut pas être dans les deux à la fois.',
    'eq.ineq.lesson.special':
      'Si une parabole ouverte vers le haut n’a pas de zéros, elle se trouve entièrement au-dessus de l’axe des x. Alors {yes} est vraie pour tous les {x}, et {no} pour aucun {x}.',
    'eq.inequalities.summary.h-linear': 'Inéquations du premier degré',
    'eq.inequalities.summary.what':
      'Une inéquation compare deux termes. Son ensemble des solutions est en général infini : {ineq} est vraie pour tous les {x} avec {sol}.',
    'eq.inequalities.summary.reverse':
      'Résous comme une équation. Si tu multiplies ou divises par un nombre négatif, le signe s’inverse. Il s’inverse aussi quand tu échanges les deux membres.',
    'eq.inequalities.summary.strict':
      'Avec < et >, la borne n’en fait pas partie, avec ≤ et ≥, elle en fait partie. À la fin, vérifie avec un nombre de l’ensemble des solutions.',
    'eq.inequalities.summary.strict.spoken':
      'Avec plus petit que et plus grand que, la borne n’en fait pas partie, avec plus petit ou égal à et plus grand ou égal à, elle en fait partie. À la fin, vérifie avec un nombre de l’ensemble des solutions.',
    'eq.inequalities.summary.special':
      'Si les termes en {x} disparaissent, il reste une affirmation sans {x}. Si elle est vraie, tous les {x} sont solutions ; si elle est fausse, aucun {x} ne l’est.',
    'eq.inequalities.summary.h-quadratic': 'Inéquations du second degré',
    'eq.inequalities.summary.parabola':
      'Amène tout d’un côté et cherche les zéros. Si la parabole est ouverte vers le haut, elle est négative entre les zéros et positive à l’extérieur.',
    'eq.inequalities.summary.pure': 'Pense aux deux racines : {ineq} veut dire {set}.',
    'eq.inequalities.summary.no-zeros':
      'Sans zéros, le terme a partout le signe de a : tous les {x} ou aucun {x}. Si la parabole ne fait que toucher l’axe, exactement un point manque ou reste.',
    'eq.inequalities.summary.divide-x':
      'Ne divise jamais par {x} : tu ne sais pas si {x} est positif. Amène tout d’un côté et mets {x} en évidence.',
    'eq.inequalities.summary.word.inequality': 'inéquation',
    'eq.inequalities.summary.word.inequality.meaning':
      'Deux termes comparés avec plus petit que, plus grand que, plus petit ou égal à, plus grand ou égal à.',
    'eq.inequalities.summary.word.solution-set': 'ensemble des solutions',
    'eq.inequalities.summary.word.solution-set.meaning':
      'Tous les nombres qui vérifient l’inéquation.',
    'eq.inequalities.summary.word.boundary': 'borne',
    'eq.inequalities.summary.word.boundary.meaning':
      'La limite de l’ensemble des solutions. Elle n’en fait partie qu’avec « ou égal à ».',
    'eq.inequalities.summary.word.reverse': 'inverser le signe',
    'eq.inequalities.summary.word.reverse.meaning':
      'Plus petit devient plus grand et inversement : nécessaire quand on multiplie par un nombre négatif.',
    'eq.inequalities.summary.word.or': 'ou',
    'eq.inequalities.summary.word.or.meaning':
      'L’ensemble des solutions a deux parties. Un nombre doit se trouver dans l’une d’elles.',
    'eq.ineq.use.marks.who': 'Une gymnasienne',
    'eq.ineq.use.marks.said':
      'Elle a les notes 3,5, 4 et 3,5. Après la quatrième épreuve, sa moyenne doit être d’au moins 4. De {ineq} découle {sol} : il lui faut au moins un 5.',
    'eq.ineq.use.ski.who': 'Une famille en vacances de ski',
    'eq.ineq.use.ski.said':
      'Un abonnement de saison coûte par exemple 480 fr., une carte journalière 65 fr. L’abonnement vaut la peine si {ineq} : à partir de 8 jours de ski.',
    'eq.ineq.use.ski.days': 'Jours de ski',
    'eq.ineq.use.ski.day-passes': 'Cartes journalières',
    'eq.ineq.use.ski.season-pass': 'Abonnement de saison',
    'eq.ineq.use.heaters.who': 'Une installatrice-électricienne CFC',
    'eq.ineq.use.heaters.said':
      'Un circuit de 230 V et 10 A supporte au plus 2300 W. Combien de radiateurs soufflants de 600 W chacun peuvent fonctionner ? De {ineq} découle {sol} : au maximum 3.',
    'eq.ineq.use.heaters.count': 'Radiateurs soufflants',
    'eq.ineq.use.heaters.power': 'Puissance',
    'eq.ineq.use.stopping.who': 'Un élève conducteur',
    'eq.ineq.use.stopping.said':
      'Une règle de l’auto-école : la distance d’arrêt en mètres est {term}, avec {u} égal à la vitesse en km/h divisée par 10. Une distance d’arrêt d’au plus 40 m veut dire {ineq}, donc {sol} : au plus 50 km/h.',
    'eq.ineq.use.stopping.said.spoken':
      'Une règle de l’auto-école : la distance d’arrêt en mètres est {term}, avec {u} égal à la vitesse en kilomètres par heure divisée par 10. Une distance d’arrêt d’au plus 40 mètres veut dire {ineq}, donc {sol} : au plus 50 kilomètres par heure.',
    'eq.ineq.use.stopping.speed': 'Vitesse en km/h',
    'eq.ineq.use.stopping.distance': 'Distance d’arrêt',
    'eq.ineq.use.later.who': 'Un pas vers la suite des mathématiques',
    'eq.ineq.use.later.said':
      'Tu auras souvent besoin d’inéquations plus tard : {root} n’existe que si {ineq}. En analyse, tu te demandes où une fonction croît, et pour les suites, à partir de quand elles sont assez proches d’une limite.',
  },
  'it-CH': {
    'eq.ineq.rel.lt': 'minore di',
    'eq.ineq.rel.le': 'minore o uguale a',
    'eq.ineq.rel.gt': 'maggiore di',
    'eq.ineq.rel.ge': 'maggiore o uguale a',
    'eq.ineq.set.out': '{left} o {right}',
    'eq.ineq.set.all': 'tutti gli {x}',
    'eq.ineq.set.none': 'nessun {x}',
    'eq.ineq.set.only': 'solo {eq}',
    'eq.ineq.set.except': 'tutti gli {x} tranne {r}',
    'eq.ineq.option.yes': 'Sì',
    'eq.ineq.option.no': 'No',
    'eq.ineq.step': '{op}: {ineq}',
    'eq.ineq.op.mul-pos':
      'Moltiplica entrambi i membri per {n}. Il numero è positivo, il segno resta',
    'eq.ineq.op.expand': 'Sciogli le parentesi',
    'eq.ineq.op.sub': 'Sottrai {n} da entrambi i membri',
    'eq.ineq.op.add': 'Somma {n} a entrambi i membri',
    'eq.ineq.op.div-pos': 'Dividi per {n}. Il numero è positivo, il segno resta',
    'eq.ineq.op.div-neg': 'Dividi per {n}. Il numero è negativo, il segno si inverte',
    'eq.ineq.step.cancel-true':
      'I termini con {x} si annullano. {stmt} è vero, qualunque numero sia {x}.',
    'eq.ineq.step.cancel-false':
      'I termini con {x} si annullano. {stmt} è falso, qualunque numero sia {x}.',
    'eq.ineq.step.result': 'Insieme delle soluzioni: {set}',
    'eq.ineq.step.check': 'Verifica con {eqx}: a sinistra {left}, a destra {right}. {stmt} è vero.',
    'eq.ineq.step.insert': 'Poni {eqx}. A sinistra: {left}. A destra: {right}.',
    'eq.ineq.step.test-yes': '{stmt} è vero. Quindi {n} è una soluzione.',
    'eq.ineq.step.test-no': '{stmt} è falso. Quindi {n} non è una soluzione.',
    'eq.ineq.step.largest':
      'Le soluzioni sono {set}. Il numero intero più grande tra esse è {ans}.',
    'eq.ineq.step.smallest':
      'Le soluzioni sono {set}. Il numero intero più piccolo tra esse è {ans}.',
    'eq.ineq.linear.prompt.set':
      'Risolvi la disequazione {ineq}. Quale insieme delle soluzioni è giusto?',
    'eq.ineq.linear.prompt.test': '{eqx} è una soluzione della disequazione {ineq}?',
    'eq.ineq.linear.prompt.largest':
      'Qual è il numero intero {x} più grande che soddisfa la disequazione {ineq}?',
    'eq.ineq.linear.prompt.smallest':
      'Qual è il numero intero {x} più piccolo che soddisfa la disequazione {ineq}?',
    'eq.ineq.linear.hint.insert': 'Poni {eqx} e calcola entrambi i membri.',
    'eq.ineq.linear.hint.sides': 'A sinistra ottieni {left}, a destra {right}. Il segno va bene?',
    'eq.ineq.linear.hint.equation':
      'Risolvi come un’equazione. C’è solo una regola nuova: se moltiplichi o dividi per un numero negativo, il segno si inverte.',
    'eq.ineq.linear.hint.cancel': 'Porta tutti i termini con {x} in un membro. Che cosa resta?',
    'eq.ineq.linear.hint.numbers':
      'Porta i numeri nell’altro membro. Sommare e sottrarre non cambiano mai il segno.',
    'eq.ineq.linear.hint.divide-neg': 'Arrivi a {ineq}. Ora dividi per {k}, un numero negativo.',
    'eq.ineq.linear.hint.divide-pos': 'Arrivi a {ineq}. Ora dividi per {k}, un numero positivo.',
    'eq.ineq.linear.feedback.sign-not-reversed':
      'Da {before} segue {after}: dividi per {k}, un numero negativo. Allora il segno si inverte. Prova con un numero se va bene.',
    'eq.ineq.linear.feedback.reversed-for-negative-number':
      'Dividi per {k}, un numero positivo. Allora il segno resta, anche se nell’altro membro c’è un numero negativo: {after}.',
    'eq.ineq.linear.feedback.strictness-out':
      'Il segno {sign} è stretto: l’estremo {r} stesso non è compreso.',
    'eq.ineq.linear.feedback.strictness-in': 'Con il segno {sign}, l’estremo {r} è compreso.',
    'eq.ineq.linear.feedback.moved-sub':
      'Un numero non passa nell’altro membro con lo stesso segno. Sottrai {n} da entrambi i membri: {after}.',
    'eq.ineq.linear.feedback.moved-add':
      'Un numero non passa nell’altro membro con lo stesso segno. Somma {n} a entrambi i membri: {after}.',
    'eq.ineq.linear.feedback.boundary-as-integer':
      'Il tuo numero è davvero nell’insieme delle soluzioni {set}? Provalo nella disequazione. L’estremo stesso non è sempre compreso.',
    'eq.ineq.word.unit.days': 'giorni',
    'eq.ineq.word.marks.prompt':
      'Hai le note {list} e {last}. Dopo la prossima verifica la tua media deve essere almeno 4. Che nota ti serve come minimo?',
    'eq.ineq.word.marks.step-setup':
      'Con la nuova nota {x} hai {count} note. La media deve essere almeno 4: {ineq}',
    'eq.ineq.word.marks.step-result': 'Ti serve almeno un {mark}.',
    'eq.ineq.word.marks.hint1': 'Chiama x la nuova nota e scrivi la media.',
    'eq.ineq.word.marks.hint2':
      'La media è la somma di tutte le note divisa per il loro numero. Deve essere almeno 4.',
    'eq.ineq.word.ski.prompt':
      'Un abbonamento stagionale costa {pass} fr., una carta giornaliera {day} fr. Da quanti giorni di sci l’abbonamento conviene più delle carte giornaliere?',
    'eq.ineq.word.ski.step-setup':
      'Per {n} giorni di sci, le carte giornaliere costano più dell’abbonamento se {ineq}.',
    'eq.ineq.word.ski.step-result':
      'Il limite è circa {approx}. Il numero intero più piccolo sopra è {ans}: da {ans} giorni di sci l’abbonamento conviene.',
    'eq.ineq.word.ski.step-result-equal':
      'Con esattamente {r} giorni di sci costano uguale. L’abbonamento conviene solo da {ans} giorni di sci.',
    'eq.ineq.word.ski.hint1': 'Quanto costano le carte giornaliere per n giorni di sci?',
    'eq.ineq.word.ski.hint2':
      'L’abbonamento conviene quando le carte giornaliere insieme costano di più.',
    'eq.ineq.word.ski.feedback':
      'Con questo numero di giorni l’abbonamento non conviene ancora. Si cerca il primo numero intero per cui le carte giornaliere costano di più.',
    'eq.ineq.word.heater.prompt':
      'Un circuito a 230 V è protetto con {amp} A. Tutti gli apparecchi insieme possono assorbire al massimo 230 V · {amp} A = {power} W. Un termoventilatore assorbe {watt} W. Quanti termoventilatori possono funzionare al massimo contemporaneamente?',
    'eq.ineq.word.heater.prompt.spoken':
      'Un circuito a 230 volt è protetto con {amp} ampere. Tutti gli apparecchi insieme possono assorbire al massimo 230 volt per {amp} ampere uguale {power} watt. Un termoventilatore assorbe {watt} watt. Quanti termoventilatori possono funzionare al massimo contemporaneamente?',
    'eq.ineq.word.heater.step-setup': '{n} termoventilatori possono funzionare se {ineq}.',
    'eq.ineq.word.heater.step-result':
      'Il limite è circa {approx}. Il numero intero più grande sotto è {ans}: al massimo {ans} termoventilatori possono funzionare.',
    'eq.ineq.word.heater.hint1': 'Quanta potenza assorbono n termoventilatori insieme?',
    'eq.ineq.word.heater.hint2':
      'Questa potenza può essere al massimo uguale al limite del circuito.',
    'eq.ineq.word.heater.feedback':
      'Con così tanti termoventilatori la potenza sarebbe troppo grande. Si cerca il numero intero più grande che soddisfa la disequazione: qui arrotondi per difetto.',
    'eq.ineq.quadratic.prompt.set':
      'Risolvi la disequazione {ineq}. Quale insieme delle soluzioni è giusto?',
    'eq.ineq.quadratic.prompt.count': 'Quanti numeri interi {x} soddisfano la disequazione {ineq}?',
    'eq.ineq.q.op.one-side': 'Porta tutto in un membro. Non dividere per {x}',
    'eq.ineq.q.op.factor-x': 'Raccogli {x}',
    'eq.ineq.q.op.times-minus': 'Moltiplica per {m}. Il segno si inverte',
    'eq.ineq.q.step.no-zeros': 'Il discriminante è {D}, quindi negativo: la parabola non ha zeri.',
    'eq.ineq.q.step.up-above': 'La parabola è aperta verso l’alto e sta tutta sopra l’asse x.',
    'eq.ineq.q.step.up-touch':
      'La parabola è aperta verso l’alto. Tranne in questo punto, sta sopra l’asse x.',
    'eq.ineq.q.step.touch': 'Il discriminante è 0: {eq}. La parabola tocca l’asse x solo in {eqz}.',
    'eq.ineq.q.step.pure': 'L’equazione {eq} ha due soluzioni: {z1} e {z2}.',
    'eq.ineq.q.step.zeros-product': 'Un prodotto è 0 se un fattore è 0. Gli zeri sono {z1} e {z2}.',
    'eq.ineq.q.step.zeros': 'Risolvi {eq}. Gli zeri sono {z1} e {z2}.',
    'eq.ineq.q.step.up-between':
      'La parabola è aperta verso l’alto. Sta sotto l’asse x tra gli zeri.',
    'eq.ineq.q.step.up-outside':
      'La parabola è aperta verso l’alto. Sta sopra l’asse x a sinistra e a destra degli zeri.',
    'eq.ineq.q.step.ends-out': 'Il segno {sign} è stretto: gli zeri non sono compresi.',
    'eq.ineq.q.step.ends-in': 'Con il segno {sign}, gli zeri sono compresi.',
    'eq.ineq.q.step.count': 'I numeri interi compresi: {list}. Sono {count}.',
    'eq.ineq.quadratic.hint.sketch':
      'Dove sta la parabola sotto o sopra l’asse x? Cerca prima gli zeri.',
    'eq.ineq.quadratic.hint.xfactor':
      'Non dividere per {x}. Porta tutto in un membro e raccogli {x}.',
    'eq.ineq.quadratic.hint.negative':
      'La parabola è aperta verso il basso. Moltiplica prima per {m} e inverti il segno.',
    'eq.ineq.quadratic.hint.no-zeros': 'Calcola il discriminante. Se è negativo, non ci sono zeri.',
    'eq.ineq.quadratic.hint.touch':
      'Calcola il discriminante. È 0: la parabola tocca solo l’asse x.',
    'eq.ineq.quadratic.hint.zeros': 'Gli zeri sono {z1} e {z2}.',
    'eq.ineq.quadratic.feedback.swapped-in':
      'Prova con {eqx}, un numero tra gli zeri: {stmt} è vero. Le soluzioni stanno quindi tra gli zeri.',
    'eq.ineq.quadratic.feedback.swapped-out':
      'Prova con {eqx}, un numero tra gli zeri: {stmt} è falso. Le soluzioni stanno quindi all’esterno.',
    'eq.ineq.quadratic.feedback.one-side-only':
      'Anche i numeri negativi hanno quadrati grandi: {sq}. Gli estremi sono {neg} e {pos}, non solo {pos}.',
    'eq.ineq.quadratic.feedback.a-negative-not-reversed':
      'Se moltiplichi per {m}, il segno si inverte: {before} diventa {after}.',
    'eq.ineq.quadratic.feedback.divided-by-x':
      'Non dividere per {x}: se {x} è negativo, il segno si inverte. Raccogli invece: {fact}.',
    'eq.ineq.quadratic.feedback.no-zeros-all':
      'Nessuno zero non vuol dire «nessuna soluzione». La parabola sta tutta sopra l’asse x: {poly} è sempre positivo.',
    'eq.ineq.quadratic.feedback.no-zeros-none':
      'La parabola non ha zeri e sta tutta sopra l’asse x. Quindi {poly} non è mai negativo e mai 0.',
    'eq.ineq.lesson.what':
      'Una disequazione ha di solito infinite soluzioni. {ineq} vale per ogni numero {x} con {sol}. Così {yes} è una soluzione, {no} invece no.',
    'eq.ineq.lesson.rule':
      'Risolvi una disequazione come un’equazione. Una regola è nuova: se moltiplichi o dividi entrambi i membri per un numero negativo, il segno si inverte. {before} diventa {after}.',
    'eq.ineq.lesson.check':
      'Alla fine verifica con un numero. {eqx} in {ineq} dà {stmt}. È vero, e 0 sta in {set}.',
    'eq.ineq.lesson.practice': 'Ora tocca a te.',
    'eq.ineq.lesson.mirror':
      'Moltiplicare per {m} riflette la retta numerica in 0. 2 sta a sinistra di 5: {small}. Dopo la riflessione, −2 sta a destra di −5: {big}. Ciò che era più piccolo ora è più grande. Per questo il segno si inverte.',
    'eq.ineq.lesson.mirror.spoken':
      'Moltiplicare per {m} riflette la retta numerica in 0. 2 sta a sinistra di 5: {small}. Dopo la riflessione, meno 2 sta a destra di meno 5: {big}. Ciò che era più piccolo ora è più grande. Per questo il segno si inverte.',
    'eq.ineq.lesson.no-reversal':
      'Puoi anche evitare l’inversione: porta i termini con {x} nel membro dove il numero davanti resta positivo. {a} diventa {b}, poi {c}, quindi {d}.',
    'eq.ineq.lesson.parabola':
      '{ineq} chiede: dove sta la parabola {y} sotto l’asse x? È aperta verso l’alto e taglia l’asse in {z1} e {z2}. Sta sotto in mezzo: {set}.',
    'eq.ineq.lesson.outside':
      'Per {ineq} cerchi le due parti esterne: {set}. «O» vuol dire: un numero sta nella parte sinistra o in quella destra. Non può stare in entrambe.',
    'eq.ineq.lesson.special':
      'Se una parabola aperta verso l’alto non ha zeri, sta tutta sopra l’asse x. Allora {yes} vale per tutti gli {x}, e {no} per nessun {x}.',
    'eq.inequalities.summary.h-linear': 'Disequazioni lineari',
    'eq.inequalities.summary.what':
      'Una disequazione confronta due termini. Il suo insieme delle soluzioni è di solito infinito: {ineq} vale per tutti gli {x} con {sol}.',
    'eq.inequalities.summary.reverse':
      'Risolvi come un’equazione. Se moltiplichi o dividi per un numero negativo, il segno si inverte. Si inverte anche se scambi i due membri.',
    'eq.inequalities.summary.strict':
      'Con < e > l’estremo non è compreso, con ≤ e ≥ sì. Alla fine verifica con un numero dell’insieme delle soluzioni.',
    'eq.inequalities.summary.strict.spoken':
      'Con minore di e maggiore di l’estremo non è compreso, con minore o uguale a e maggiore o uguale a sì. Alla fine verifica con un numero dell’insieme delle soluzioni.',
    'eq.inequalities.summary.special':
      'Se i termini con {x} si annullano, resta un’affermazione senza {x}. Se è vera, tutti gli {x} sono soluzioni; se è falsa, nessun {x} lo è.',
    'eq.inequalities.summary.h-quadratic': 'Disequazioni quadratiche',
    'eq.inequalities.summary.parabola':
      'Porta tutto in un membro e cerca gli zeri. Se la parabola è aperta verso l’alto, è negativa tra gli zeri e positiva all’esterno.',
    'eq.inequalities.summary.pure': 'Pensa a entrambe le radici: {ineq} vuol dire {set}.',
    'eq.inequalities.summary.no-zeros':
      'Senza zeri il termine ha ovunque il segno di a: tutti gli {x} o nessun {x}. Se la parabola tocca solo l’asse, manca o resta esattamente un punto.',
    'eq.inequalities.summary.divide-x':
      'Non dividere mai per {x}: non sai se {x} è positivo. Porta tutto in un membro e raccogli {x}.',
    'eq.inequalities.summary.word.inequality': 'disequazione',
    'eq.inequalities.summary.word.inequality.meaning':
      'Due termini confrontati con minore di, maggiore di, minore o uguale a, maggiore o uguale a.',
    'eq.inequalities.summary.word.solution-set': 'insieme delle soluzioni',
    'eq.inequalities.summary.word.solution-set.meaning':
      'Tutti i numeri che soddisfano la disequazione.',
    'eq.inequalities.summary.word.boundary': 'estremo',
    'eq.inequalities.summary.word.boundary.meaning':
      'Il confine dell’insieme delle soluzioni. È compreso solo con «o uguale a».',
    'eq.inequalities.summary.word.reverse': 'invertire il segno',
    'eq.inequalities.summary.word.reverse.meaning':
      'Minore diventa maggiore e viceversa: necessario quando si moltiplica per un numero negativo.',
    'eq.inequalities.summary.word.or': 'o',
    'eq.inequalities.summary.word.or.meaning':
      'L’insieme delle soluzioni ha due parti. Un numero deve stare in una di esse.',
    'eq.ineq.use.marks.who': 'Una liceale',
    'eq.ineq.use.marks.said':
      'Ha le note 3,5, 4 e 3,5. Dopo la quarta verifica la sua media deve essere almeno 4. Da {ineq} segue {sol}: le serve almeno un 5.',
    'eq.ineq.use.ski.who': 'Una famiglia in vacanza sugli sci',
    'eq.ineq.use.ski.said':
      'Un abbonamento stagionale costa per esempio 480 fr., una carta giornaliera 65 fr. L’abbonamento conviene se {ineq}: da 8 giorni di sci.',
    'eq.ineq.use.ski.days': 'Giorni di sci',
    'eq.ineq.use.ski.day-passes': 'Carte giornaliere',
    'eq.ineq.use.ski.season-pass': 'Abbonamento stagionale',
    'eq.ineq.use.heaters.who': 'Un’installatrice elettricista AFC',
    'eq.ineq.use.heaters.said':
      'Un circuito a 230 V e 10 A regge al massimo 2300 W. Quanti termoventilatori da 600 W ciascuno possono funzionare? Da {ineq} segue {sol}: al massimo 3.',
    'eq.ineq.use.heaters.count': 'Termoventilatori',
    'eq.ineq.use.heaters.power': 'Potenza',
    'eq.ineq.use.stopping.who': 'Un allievo conducente',
    'eq.ineq.use.stopping.said':
      'Una regola pratica della scuola guida: lo spazio di arresto in metri è {term}, con {u} uguale alla velocità in km/h divisa per 10. Al massimo 40 m di spazio di arresto vuol dire {ineq}, quindi {sol}: al massimo 50 km/h.',
    'eq.ineq.use.stopping.said.spoken':
      'Una regola pratica della scuola guida: lo spazio di arresto in metri è {term}, con {u} uguale alla velocità in chilometri all’ora divisa per 10. Al massimo 40 metri di spazio di arresto vuol dire {ineq}, quindi {sol}: al massimo 50 chilometri all’ora.',
    'eq.ineq.use.stopping.speed': 'Velocità in km/h',
    'eq.ineq.use.stopping.distance': 'Spazio di arresto',
    'eq.ineq.use.later.who': 'Un passo verso la matematica futura',
    'eq.ineq.use.later.said':
      'Le disequazioni ti serviranno spesso: {root} esiste solo se {ineq}. In analisi ti chiedi dove una funzione cresce, e nelle successioni da quando sono abbastanza vicine a un limite.',
  },
  en: {
    'eq.ineq.rel.lt': 'less than',
    'eq.ineq.rel.le': 'less than or equal to',
    'eq.ineq.rel.gt': 'greater than',
    'eq.ineq.rel.ge': 'greater than or equal to',
    'eq.ineq.set.out': '{left} or {right}',
    'eq.ineq.set.all': 'all {x}',
    'eq.ineq.set.none': 'no {x}',
    'eq.ineq.set.only': 'only {eq}',
    'eq.ineq.set.except': 'all {x} except {r}',
    'eq.ineq.option.yes': 'Yes',
    'eq.ineq.option.no': 'No',
    'eq.ineq.step': '{op}: {ineq}',
    'eq.ineq.op.mul-pos': 'Multiply both sides by {n}. The number is positive, the sign stays',
    'eq.ineq.op.expand': 'Expand the brackets',
    'eq.ineq.op.sub': 'Subtract {n} on both sides',
    'eq.ineq.op.add': 'Add {n} on both sides',
    'eq.ineq.op.div-pos': 'Divide by {n}. The number is positive, the sign stays',
    'eq.ineq.op.div-neg': 'Divide by {n}. The number is negative, the sign turns round',
    'eq.ineq.step.cancel-true':
      'The terms with {x} cancel. {stmt} is true, whatever number {x} is.',
    'eq.ineq.step.cancel-false':
      'The terms with {x} cancel. {stmt} is false, whatever number {x} is.',
    'eq.ineq.step.result': 'Solution set: {set}',
    'eq.ineq.step.check': 'Check with {eqx}: left {left}, right {right}. {stmt} is true.',
    'eq.ineq.step.insert': 'Put in {eqx}. Left: {left}. Right: {right}.',
    'eq.ineq.step.test-yes': '{stmt} is true. So {n} is a solution.',
    'eq.ineq.step.test-no': '{stmt} is false. So {n} is not a solution.',
    'eq.ineq.step.largest':
      'The solutions are {set}. The largest whole number among them is {ans}.',
    'eq.ineq.step.smallest':
      'The solutions are {set}. The smallest whole number among them is {ans}.',
    'eq.ineq.linear.prompt.set': 'Solve the inequality {ineq}. Which solution set is right?',
    'eq.ineq.linear.prompt.test': 'Is {eqx} a solution of the inequality {ineq}?',
    'eq.ineq.linear.prompt.largest':
      'What is the largest whole number {x} that satisfies the inequality {ineq}?',
    'eq.ineq.linear.prompt.smallest':
      'What is the smallest whole number {x} that satisfies the inequality {ineq}?',
    'eq.ineq.linear.hint.insert': 'Put {eqx} into both sides and work them out.',
    'eq.ineq.linear.hint.sides':
      'The left side gives {left}, the right side {right}. Does the sign fit?',
    'eq.ineq.linear.hint.equation':
      'Solve it like an equation. Only one rule is new: when you multiply or divide by a negative number, the sign turns round.',
    'eq.ineq.linear.hint.cancel': 'Bring all terms with {x} to one side. What is left?',
    'eq.ineq.linear.hint.numbers':
      'Bring the numbers to the other side. Adding and subtracting never change the sign.',
    'eq.ineq.linear.hint.divide-neg': 'You get {ineq}. Now you divide by {k}, a negative number.',
    'eq.ineq.linear.hint.divide-pos': 'You get {ineq}. Now you divide by {k}, a positive number.',
    'eq.ineq.linear.feedback.sign-not-reversed':
      'From {before} you get {after}: you divide by {k}, a negative number. Then the sign turns round. Test with a number to see if it fits.',
    'eq.ineq.linear.feedback.reversed-for-negative-number':
      'You divide by {k}, a positive number. Then the sign stays, even if there is a negative number on the other side: {after}.',
    'eq.ineq.linear.feedback.strictness-out':
      'The sign {sign} is strict: the boundary {r} itself is not included.',
    'eq.ineq.linear.feedback.strictness-in': 'With the sign {sign}, the boundary {r} is included.',
    'eq.ineq.linear.feedback.moved-sub':
      'A number does not change sides with the same sign. Subtract {n} on both sides: {after}.',
    'eq.ineq.linear.feedback.moved-add':
      'A number does not change sides with the same sign. Add {n} on both sides: {after}.',
    'eq.ineq.linear.feedback.boundary-as-integer':
      'Is your number really in the solution set {set}? Put it in and check. The boundary itself is not always included.',
    'eq.ineq.word.unit.days': 'days',
    'eq.ineq.word.marks.prompt':
      'Your marks are {list} and {last}. After the next test, your average should be at least 4. What mark do you need at least?',
    'eq.ineq.word.marks.step-setup':
      'With the new mark {x} you have {count} marks. The average should be at least 4: {ineq}',
    'eq.ineq.word.marks.step-result': 'You need at least a {mark}.',
    'eq.ineq.word.marks.hint1': 'Call the new mark x and write down the average.',
    'eq.ineq.word.marks.hint2':
      'The average is the sum of all marks divided by how many there are. It should be at least 4.',
    'eq.ineq.word.ski.prompt':
      'A season pass costs CHF {pass}, a day pass CHF {day}. From how many ski days on is the season pass cheaper than day passes?',
    'eq.ineq.word.ski.step-setup':
      'For {n} ski days, day passes cost more than the season pass if {ineq}.',
    'eq.ineq.word.ski.step-result':
      'The boundary is about {approx}. The smallest whole number above it is {ans}: from {ans} ski days on, the season pass is cheaper.',
    'eq.ineq.word.ski.step-result-equal':
      'For exactly {r} ski days both cost the same. The season pass is cheaper only from {ans} ski days on.',
    'eq.ineq.word.ski.hint1': 'How much do day passes for n ski days cost?',
    'eq.ineq.word.ski.hint2': 'The season pass is cheaper when the day passes together cost more.',
    'eq.ineq.word.ski.feedback':
      'For this number of days the season pass is not cheaper yet. You are looking for the first whole number where the day passes cost more.',
    'eq.ineq.word.heater.prompt':
      'A 230 V circuit has a {amp} A fuse. All devices together may use at most 230 V · {amp} A = {power} W. A fan heater uses {watt} W. At most how many fan heaters may run at the same time?',
    'eq.ineq.word.heater.prompt.spoken':
      'A 230 volt circuit has a {amp} ampere fuse. All devices together may use at most 230 volts times {amp} amperes equals {power} watts. A fan heater uses {watt} watts. At most how many fan heaters may run at the same time?',
    'eq.ineq.word.heater.step-setup': '{n} fan heaters may run if {ineq}.',
    'eq.ineq.word.heater.step-result':
      'The boundary is about {approx}. The largest whole number below it is {ans}: at most {ans} fan heaters may run.',
    'eq.ineq.word.heater.hint1': 'How much power do n fan heaters use together?',
    'eq.ineq.word.heater.hint2': 'This power may be at most the limit of the circuit.',
    'eq.ineq.word.heater.feedback':
      'With that many fan heaters the power would be too high. You are looking for the largest whole number that satisfies the inequality: here you round down.',
    'eq.ineq.quadratic.prompt.set': 'Solve the inequality {ineq}. Which solution set is right?',
    'eq.ineq.quadratic.prompt.count': 'How many whole numbers {x} satisfy the inequality {ineq}?',
    'eq.ineq.q.op.one-side': 'Bring everything to one side. Do not divide by {x}',
    'eq.ineq.q.op.factor-x': 'Take out the common factor {x}',
    'eq.ineq.q.op.times-minus': 'Multiply by {m}. The sign turns round',
    'eq.ineq.q.step.no-zeros':
      'The discriminant is {D}, so it is negative: the parabola has no zeros.',
    'eq.ineq.q.step.up-above': 'The parabola opens upwards and lies wholly above the x-axis.',
    'eq.ineq.q.step.up-touch':
      'The parabola opens upwards. Apart from this point it lies above the x-axis.',
    'eq.ineq.q.step.touch':
      'The discriminant is 0: {eq}. The parabola touches the x-axis only at {eqz}.',
    'eq.ineq.q.step.pure': 'The equation {eq} has two solutions: {z1} and {z2}.',
    'eq.ineq.q.step.zeros-product':
      'A product is 0 when one factor is 0. The zeros are {z1} and {z2}.',
    'eq.ineq.q.step.zeros': 'Solve {eq}. The zeros are {z1} and {z2}.',
    'eq.ineq.q.step.up-between':
      'The parabola opens upwards. It lies below the x-axis between the zeros.',
    'eq.ineq.q.step.up-outside':
      'The parabola opens upwards. It lies above the x-axis to the left and to the right of the zeros.',
    'eq.ineq.q.step.ends-out': 'The sign {sign} is strict: the zeros are not included.',
    'eq.ineq.q.step.ends-in': 'With the sign {sign}, the zeros are included.',
    'eq.ineq.q.step.count': 'The whole numbers in it: {list}. That is {count}.',
    'eq.ineq.quadratic.hint.sketch':
      'Where does the parabola lie below or above the x-axis? Find the zeros first.',
    'eq.ineq.quadratic.hint.xfactor':
      'Do not divide by {x}. Bring everything to one side and take out the factor {x}.',
    'eq.ineq.quadratic.hint.negative':
      'The parabola opens downwards. First multiply by {m} and turn the sign round.',
    'eq.ineq.quadratic.hint.no-zeros':
      'Work out the discriminant. If it is negative, there are no zeros.',
    'eq.ineq.quadratic.hint.touch':
      'Work out the discriminant. It is 0: the parabola only touches the x-axis.',
    'eq.ineq.quadratic.hint.zeros': 'The zeros are {z1} and {z2}.',
    'eq.ineq.quadratic.feedback.swapped-in':
      'Test with {eqx}, a number between the zeros: {stmt} is true. So the solutions lie between the zeros.',
    'eq.ineq.quadratic.feedback.swapped-out':
      'Test with {eqx}, a number between the zeros: {stmt} is false. So the solutions lie outside.',
    'eq.ineq.quadratic.feedback.one-side-only':
      'Negative numbers have large squares too: {sq}. The boundaries are {neg} and {pos}, not only {pos}.',
    'eq.ineq.quadratic.feedback.a-negative-not-reversed':
      'When you multiply by {m}, the sign turns round: {before} becomes {after}.',
    'eq.ineq.quadratic.feedback.divided-by-x':
      'Do not divide by {x}: if {x} is negative, the sign turns round. Take out the factor instead: {fact}.',
    'eq.ineq.quadratic.feedback.no-zeros-all':
      'No zeros does not mean “no solution”. The parabola lies wholly above the x-axis: {poly} is always positive.',
    'eq.ineq.quadratic.feedback.no-zeros-none':
      'The parabola has no zeros and lies wholly above the x-axis. So {poly} is never negative and never 0.',
    'eq.ineq.lesson.what':
      'An inequality usually has infinitely many solutions. {ineq} holds for every number {x} with {sol}. So {yes} is a solution, but {no} is not.',
    'eq.ineq.lesson.rule':
      'You solve an inequality like an equation. One rule is new: when you multiply or divide both sides by a negative number, the sign turns round. {before} becomes {after}.',
    'eq.ineq.lesson.check':
      'At the end, check with a number. {eqx} in {ineq} gives {stmt}. That is true, and 0 lies in {set}.',
    'eq.ineq.lesson.practice': 'Now you.',
    'eq.ineq.lesson.mirror':
      'Multiplying by {m} mirrors the number line at 0. 2 lies left of 5: {small}. After the mirror, −2 lies right of −5: {big}. What was smaller is now larger. That is why the sign turns round.',
    'eq.ineq.lesson.mirror.spoken':
      'Multiplying by {m} mirrors the number line at 0. 2 lies left of 5: {small}. After the mirror, minus 2 lies right of minus 5: {big}. What was smaller is now larger. That is why the sign turns round.',
    'eq.ineq.lesson.no-reversal':
      'You can also avoid the reversal: bring the terms with {x} to the side where the number in front stays positive. {a} becomes {b}, then {c}, so {d}.',
    'eq.ineq.lesson.parabola':
      '{ineq} asks: where does the parabola {y} lie below the x-axis? It opens upwards and crosses the axis at {z1} and {z2}. It lies below in between: {set}.',
    'eq.ineq.lesson.outside':
      'For {ineq} you look for the two outer parts: {set}. “Or” means: a number lies in the left part or in the right part. It cannot lie in both.',
    'eq.ineq.lesson.special':
      'If a parabola that opens upwards has no zeros, it lies wholly above the x-axis. Then {yes} holds for all {x}, and {no} for no {x}.',
    'eq.inequalities.summary.h-linear': 'Linear inequalities',
    'eq.inequalities.summary.what':
      'An inequality compares two terms. Its solution set is usually infinite: {ineq} holds for all {x} with {sol}.',
    'eq.inequalities.summary.reverse':
      'Solve it like an equation. When you multiply or divide by a negative number, the sign turns round. Swapping the two sides turns it round too.',
    'eq.inequalities.summary.strict':
      'With < and > the boundary is not included, with ≤ and ≥ it is. At the end, check with a number from the solution set.',
    'eq.inequalities.summary.strict.spoken':
      'With less than and greater than the boundary is not included, with less than or equal to and greater than or equal to it is. At the end, check with a number from the solution set.',
    'eq.inequalities.summary.special':
      'If the terms with {x} cancel, a statement without {x} is left. If it is true, all {x} solve it; if it is false, no {x} does.',
    'eq.inequalities.summary.h-quadratic': 'Quadratic inequalities',
    'eq.inequalities.summary.parabola':
      'Bring everything to one side and find the zeros. If the parabola opens upwards, it is negative between the zeros and positive outside.',
    'eq.inequalities.summary.pure': 'Think of both roots: {ineq} means {set}.',
    'eq.inequalities.summary.no-zeros':
      'Without zeros the term has the sign of a everywhere: all {x} or no {x}. If the parabola only touches the axis, exactly one point is missing or left.',
    'eq.inequalities.summary.divide-x':
      'Never divide by {x}: you do not know whether {x} is positive. Bring everything to one side and take out the factor {x}.',
    'eq.inequalities.summary.word.inequality': 'inequality',
    'eq.inequalities.summary.word.inequality.meaning':
      'Two terms compared with less than, greater than, less than or equal to, greater than or equal to.',
    'eq.inequalities.summary.word.solution-set': 'solution set',
    'eq.inequalities.summary.word.solution-set.meaning': 'All numbers that satisfy the inequality.',
    'eq.inequalities.summary.word.boundary': 'boundary point',
    'eq.inequalities.summary.word.boundary.meaning':
      'The edge of the solution set. It is included only with “or equal to”.',
    'eq.inequalities.summary.word.reverse': 'reverse the sign',
    'eq.inequalities.summary.word.reverse.meaning':
      'Less than becomes greater than and the other way round: needed when you multiply by a negative number.',
    'eq.inequalities.summary.word.or': 'or',
    'eq.inequalities.summary.word.or.meaning':
      'The solution set has two parts. A number must lie in one of them.',
    'eq.ineq.use.marks.who': 'A Gymnasium student',
    'eq.ineq.use.marks.said':
      'Her marks are 3.5, 4 and 3.5. After the fourth test her average should be at least 4. From {ineq} follows {sol}: she needs at least a 5.',
    'eq.ineq.use.ski.who': 'A family on a ski holiday',
    'eq.ineq.use.ski.said':
      'A season pass costs, for example, CHF 480, a day pass CHF 65. The season pass pays off if {ineq}: from 8 ski days on.',
    'eq.ineq.use.ski.days': 'Ski days',
    'eq.ineq.use.ski.day-passes': 'Day passes',
    'eq.ineq.use.ski.season-pass': 'Season pass',
    'eq.ineq.use.heaters.who': 'An electrician EFZ',
    'eq.ineq.use.heaters.said':
      'A circuit with 230 V and 10 A carries at most 2300 W. How many fan heaters of 600 W each may run? From {ineq} follows {sol}: at most 3.',
    'eq.ineq.use.heaters.count': 'Fan heaters',
    'eq.ineq.use.heaters.power': 'Power',
    'eq.ineq.use.stopping.who': 'A learner driver',
    'eq.ineq.use.stopping.said':
      'A driving-school rule of thumb: the stopping distance in metres is {term}, with {u} the speed in km/h divided by 10. At most 40 m stopping distance means {ineq}, so {sol}: at most 50 km/h.',
    'eq.ineq.use.stopping.said.spoken':
      'A driving-school rule of thumb: the stopping distance in metres is {term}, with {u} the speed in kilometres per hour divided by 10. At most 40 metres stopping distance means {ineq}, so {sol}: at most 50 kilometres per hour.',
    'eq.ineq.use.stopping.speed': 'Speed in km/h',
    'eq.ineq.use.stopping.distance': 'Stopping distance',
    'eq.ineq.use.later.who': 'A step to later mathematics',
    'eq.ineq.use.later.said':
      'You will often need inequalities later: {root} exists only if {ineq}. In calculus you ask where a function increases, and with sequences from when on they are close enough to a limit.',
  },
  rm: {
    'eq.ineq.rel.lt': 'pli pitschen che',
    'eq.ineq.rel.le': 'pli pitschen u egual',
    'eq.ineq.rel.gt': 'pli grond che',
    'eq.ineq.rel.ge': 'pli grond u egual',
    'eq.ineq.set.out': '{left} u {right}',
    'eq.ineq.set.all': 'tut ils {x}',
    'eq.ineq.set.none': 'nagin {x}',
    'eq.ineq.set.only': 'mo {eq}',
    'eq.ineq.set.except': 'tut ils {x} auter che {r}',
    'eq.ineq.option.yes': 'Gea',
    'eq.ineq.option.no': 'Na',
    'eq.ineq.step': '{op}: {ineq}',
    'eq.ineq.op.mul-pos':
      'Multiplitgescha omaduas varts cun {n}. Il dumber è positiv, il segn resta',
    'eq.ineq.op.expand': 'Multiplitgescha ora las parantesas',
    'eq.ineq.op.sub': 'Subtrahescha {n} sin omaduas varts',
    'eq.ineq.op.add': 'Addescha {n} sin omaduas varts',
    'eq.ineq.op.div-pos': 'Divida tras {n}. Il dumber è positiv, il segn resta',
    'eq.ineq.op.div-neg': 'Divida tras {n}. Il dumber è negativ, il segn sa volva',
    'eq.ineq.step.cancel-true':
      'Ils terms cun {x} crodan davent. {stmt} è vair, tge dumber che {x} è er adina.',
    'eq.ineq.step.cancel-false':
      'Ils terms cun {x} crodan davent. {stmt} è fauss, tge dumber che {x} è er adina.',
    'eq.ineq.step.result': 'Quantitad da soluziuns: {set}',
    'eq.ineq.step.check': 'Prova cun {eqx}: a sanestra {left}, a dretga {right}. {stmt} è correct.',
    'eq.ineq.step.insert': 'Remplazza {eqx}. A sanestra: {left}. A dretga: {right}.',
    'eq.ineq.step.test-yes': '{stmt} è correct. Pia è {n} ina soluziun.',
    'eq.ineq.step.test-no': '{stmt} n’è betg correct. Pia n’è {n} nagina soluziun.',
    'eq.ineq.step.largest': 'Las soluziuns èn {set}. Il pli grond dumber entir en quai è {ans}.',
    'eq.ineq.step.smallest':
      'Las soluziuns èn {set}. Il pli pitschen dumber entir en quai è {ans}.',
    'eq.ineq.linear.prompt.set':
      'Schlia l’inegualitad {ineq}. Tge quantitad da soluziuns è correcta?',
    'eq.ineq.linear.prompt.test': 'È {eqx} ina soluziun da l’inegualitad {ineq}?',
    'eq.ineq.linear.prompt.largest':
      'Tge è il pli grond dumber entir {x} che ademplescha l’inegualitad {ineq}?',
    'eq.ineq.linear.prompt.smallest':
      'Tge è il pli pitschen dumber entir {x} che ademplescha l’inegualitad {ineq}?',
    'eq.ineq.linear.hint.insert': 'Remplazza {eqx} sin omaduas varts e quinta.',
    'eq.ineq.linear.hint.sides':
      'A sanestra resulta {left}, a dretga {right}. Correspunda il segn?',
    'eq.ineq.linear.hint.equation':
      'Schlia sco ina equaziun. Nov è mo ina regla: Sche ti multiplitgeschas u dividas cun in dumber negativ, sa volva il segn.',
    'eq.ineq.linear.hint.cancel': 'Metta tut ils terms cun {x} sin ina vart. Tge resta?',
    'eq.ineq.linear.hint.numbers':
      'Metta ils dumbers sin l’autra vart. Addar e subtrahar na midan mai il segn.',
    'eq.ineq.linear.hint.divide-neg':
      'Ti arrivas tar {ineq}. Ussa dividas ti tras {k}, in dumber negativ.',
    'eq.ineq.linear.hint.divide-pos':
      'Ti arrivas tar {ineq}. Ussa dividas ti tras {k}, in dumber positiv.',
    'eq.ineq.linear.feedback.sign-not-reversed':
      'Ord {before} resulta {after}: Ti dividas tras {k}, in dumber negativ. Lura sa volva il segn. Prova cun in dumber, sch’i correspunda.',
    'eq.ineq.linear.feedback.reversed-for-negative-number':
      'Ti dividas tras {k}, in dumber positiv. Lura resta il segn, er sche sin l’autra vart stat in dumber negativ: {after}.',
    'eq.ineq.linear.feedback.strictness-out':
      'Il segn {sign} è strict: Il punct da cunfin {r} sez na tutga betg latiers.',
    'eq.ineq.linear.feedback.strictness-in':
      'Tar il segn {sign} tutga il punct da cunfin {r} latiers.',
    'eq.ineq.linear.feedback.moved-sub':
      'In dumber na mida betg la vart cun il medem segn. Subtrahescha {n} sin omaduas varts: {after}.',
    'eq.ineq.linear.feedback.moved-add':
      'In dumber na mida betg la vart cun il medem segn. Addescha {n} sin omaduas varts: {after}.',
    'eq.ineq.linear.feedback.boundary-as-integer':
      'È tes dumber propi en la quantitad da soluziuns {set}? Remplazza el e controlla. Il punct da cunfin sez na tutga betg adina latiers.',
    'eq.ineq.word.unit.days': 'dis',
    'eq.ineq.word.marks.prompt':
      'Ti has las notas {list} e {last}. Suenter il proxim examen duai tia media esser almain 4. Tge nota dovras ti almain?',
    'eq.ineq.word.marks.step-setup':
      'Cun la nova nota {x} has ti {count} notas. La media duai esser almain 4: {ineq}',
    'eq.ineq.word.marks.step-result': 'Ti dovras almain in {mark}.',
    'eq.ineq.word.marks.hint1': 'Numna la nova nota x e scriva la media.',
    'eq.ineq.word.marks.hint2':
      'La media è la summa da tut las notas dividida tras lur dumber. Ella duai esser almain 4.',
    'eq.ineq.word.ski.prompt':
      'In abunament da stagiun custa {pass} fr., ina carta dal di {day} fr. A partir da quants dis da skis è l’abunament pli favuraivel che cartas dal di?',
    'eq.ineq.word.ski.step-setup':
      'Per {n} dis da skis custan las cartas dal di dapli che l’abunament, sche {ineq}.',
    'eq.ineq.word.ski.step-result':
      'Il cunfin è var {approx}. Il pli pitschen dumber entir sur quai è {ans}: A partir da {ans} dis da skis è l’abunament pli favuraivel.',
    'eq.ineq.word.ski.step-result-equal':
      'Tar exactamain {r} dis da skis custan omadus tuttina bler. Pli favuraivel è l’abunament pir a partir da {ans} dis da skis.',
    'eq.ineq.word.ski.hint1': 'Quant custan las cartas dal di per n dis da skis?',
    'eq.ineq.word.ski.hint2':
      'L’abunament è pli favuraivel, sche las cartas dal di custan ensemen dapli.',
    'eq.ineq.word.ski.feedback':
      'Tar quest dumber da dis n’è l’abunament anc betg pli favuraivel. Tschertgà è l’emprim dumber entir, tar il qual las cartas dal di custan dapli.',
    'eq.ineq.word.heater.prompt':
      'In circuit da current cun 230 V è segirà cun {amp} A. Tut ils apparats ensemen dastgan duvrar maximalmain 230 V · {amp} A = {power} W. In ventilatur da chalur dovra {watt} W. Quants ventilaturs da chalur dastgan ir il pli bler a medem temp?',
    'eq.ineq.word.heater.prompt.spoken':
      'In circuit da current cun 230 volts è segirà cun {amp} ampères. Tut ils apparats ensemen dastgan duvrar maximalmain 230 volts giada {amp} ampères egual {power} watts. In ventilatur da chalur dovra {watt} watts. Quants ventilaturs da chalur dastgan ir il pli bler a medem temp?',
    'eq.ineq.word.heater.step-setup': '{n} ventilaturs da chalur dastgan ir, sche {ineq}.',
    'eq.ineq.word.heater.step-result':
      'Il cunfin è var {approx}. Il pli grond dumber entir sut quai è {ans}: Il pli bler {ans} ventilaturs da chalur dastgan ir.',
    'eq.ineq.word.heater.hint1': 'Quanta prestaziun dovran n ventilaturs da chalur ensemen?',
    'eq.ineq.word.heater.hint2':
      'Questa prestaziun dastga esser maximalmain uschè gronda sco il cunfin dal circuit.',
    'eq.ineq.word.heater.feedback':
      'Cun uschè blers ventilaturs da chalur fiss la prestaziun memia gronda. Tschertgà è il pli grond dumber entir che ademplescha l’inegualitad: Qua arrundeschas ti giu.',
    'eq.ineq.quadratic.prompt.set':
      'Schlia l’inegualitad {ineq}. Tge quantitad da soluziuns è correcta?',
    'eq.ineq.quadratic.prompt.count':
      'Quants dumbers entirs {x} adempleschan l’inegualitad {ineq}?',
    'eq.ineq.q.op.one-side': 'Metta tut sin ina vart. Na divida betg tras {x}',
    'eq.ineq.q.op.factor-x': 'Metta {x} avant parantesa',
    'eq.ineq.q.op.times-minus': 'Multiplitgescha cun {m}. Il segn sa volva',
    'eq.ineq.q.step.no-zeros':
      'La discriminanta è {D}, pia negativa: La parabola n’ha nagins puncts zero.',
    'eq.ineq.q.step.up-above': 'La parabola è averta ensi e sa chatta dal tut sur l’axa x.',
    'eq.ineq.q.step.up-touch':
      'La parabola è averta ensi. Auter che en quest lieu sa chatta ella sur l’axa x.',
    'eq.ineq.q.step.touch': 'La discriminanta è 0: {eq}. La parabola tutga l’axa x mo tar {eqz}.',
    'eq.ineq.q.step.pure': 'L’equaziun {eq} ha duas soluziuns: {z1} e {z2}.',
    'eq.ineq.q.step.zeros-product':
      'In product è 0, sch’in factur è 0. Ils puncts zero èn {z1} e {z2}.',
    'eq.ineq.q.step.zeros': 'Schlia {eq}. Ils puncts zero èn {z1} e {z2}.',
    'eq.ineq.q.step.up-between':
      'La parabola è averta ensi. Sut l’axa x sa chatta ella tranter ils puncts zero.',
    'eq.ineq.q.step.up-outside':
      'La parabola è averta ensi. Sur l’axa x sa chatta ella a sanestra ed a dretga dals puncts zero.',
    'eq.ineq.q.step.ends-out': 'Il segn {sign} è strict: Ils puncts zero na tutgan betg latiers.',
    'eq.ineq.q.step.ends-in': 'Tar il segn {sign} tutgan ils puncts zero latiers.',
    'eq.ineq.q.step.count': 'Ils dumbers entirs en quai: {list}. Quai èn {count}.',
    'eq.ineq.quadratic.hint.sketch':
      'Nua sa chatta la parabola sut u sur l’axa x? Tschertga l’emprim ils puncts zero.',
    'eq.ineq.quadratic.hint.xfactor':
      'Na divida betg tras {x}. Metta tut sin ina vart e metta {x} avant parantesa.',
    'eq.ineq.quadratic.hint.negative':
      'La parabola è averta engiu. Multiplitgescha l’emprim cun {m} e volva il segn.',
    'eq.ineq.quadratic.hint.no-zeros':
      'Quinta la discriminanta. Sch’ella è negativa, na datti nagins puncts zero.',
    'eq.ineq.quadratic.hint.touch':
      'Quinta la discriminanta. Ella è 0: La parabola tutga mo l’axa x.',
    'eq.ineq.quadratic.hint.zeros': 'Ils puncts zero èn {z1} e {z2}.',
    'eq.ineq.quadratic.feedback.swapped-in':
      'Prova cun {eqx}, in dumber tranter ils puncts zero: {stmt} è correct. Las soluziuns èn pia tranter ils puncts zero.',
    'eq.ineq.quadratic.feedback.swapped-out':
      'Prova cun {eqx}, in dumber tranter ils puncts zero: {stmt} n’è betg correct. Las soluziuns èn pia ordaifer.',
    'eq.ineq.quadratic.feedback.one-side-only':
      'Er dumbers negativs han gronds quadrats: {sq}. Ils cunfins èn {neg} e {pos}, betg mo {pos}.',
    'eq.ineq.quadratic.feedback.a-negative-not-reversed':
      'Sche ti multiplitgeschas cun {m}, sa volva il segn: Ord {before} daventa {after}.',
    'eq.ineq.quadratic.feedback.divided-by-x':
      'Na divida betg tras {x}: Sche {x} è negativ, sa volva il segn. Metta meglier avant parantesa: {fact}.',
    'eq.ineq.quadratic.feedback.no-zeros-all':
      'Nagins puncts zero na vul betg dir «nagina soluziun». La parabola sa chatta dal tut sur l’axa x: {poly} è adina positiv.',
    'eq.ineq.quadratic.feedback.no-zeros-none':
      'La parabola n’ha nagins puncts zero e sa chatta dal tut sur l’axa x. {poly} n’è pia mai negativ e mai 0.',
    'eq.ineq.lesson.what':
      'Ina inegualitad ha per il solit infinitamain bleras soluziuns. {ineq} vala per mintga dumber {x} cun {sol}. Uschia è {yes} ina soluziun, {no} dentant betg.',
    'eq.ineq.lesson.rule':
      'Ti schlias ina inegualitad sco ina equaziun. Ina regla è nova: Sche ti multiplitgeschas u dividas omaduas varts cun in dumber negativ, sa volva il segn. Ord {before} daventa {after}.',
    'eq.ineq.lesson.check':
      'Controlla a la fin cun in dumber. {eqx} en {ineq} dat {stmt}. Quai è correct, e 0 è en {set}.',
    'eq.ineq.lesson.practice': 'Ussa ti.',
    'eq.ineq.lesson.mirror':
      'Multiplitgar cun {m} spievla la lingia da dumbers tar 0. 2 è a sanestra da 5: {small}. Suenter il spievlar è −2 a dretga da −5: {big}. Quai ch’era pli pitschen, è ussa pli grond. Perquai sa volva il segn.',
    'eq.ineq.lesson.mirror.spoken':
      'Multiplitgar cun {m} spievla la lingia da dumbers tar 0. 2 è a sanestra da 5: {small}. Suenter il spievlar è minus 2 a dretga da minus 5: {big}. Quai ch’era pli pitschen, è ussa pli grond. Perquai sa volva il segn.',
    'eq.ineq.lesson.no-reversal':
      'Ti pos er evitar da volver il segn: Metta ils terms cun {x} sin la vart, nua ch’il dumber davant resta positiv. Ord {a} daventa {b}, lura {c}, pia {d}.',
    'eq.ineq.lesson.parabola':
      '{ineq} dumonda: Nua sa chatta la parabola {y} sut l’axa x? Ella è averta ensi e taglia l’axa tar {z1} e {z2}. Sut l’axa è ella tranter quels: {set}.',
    'eq.ineq.lesson.outside':
      'Per {ineq} tschertgas ti las duas parts ordaifer: {set}. «U» vul dir: In dumber è en la part sanestra u en la part dretga. En omaduas a medem temp na po el betg esser.',
    'eq.ineq.lesson.special':
      'Sch’ina parabola averta ensi n’ha nagins puncts zero, sa chatta ella dal tut sur l’axa x. Lura vala {yes} per tut ils {x}, e {no} per nagin {x}.',
    'eq.inequalities.summary.h-linear': 'Inegualitads linearas',
    'eq.inequalities.summary.what':
      'Ina inegualitad cumpareglia dus terms. Sia quantitad da soluziuns è per il solit infinita: {ineq} vala per tut ils {x} cun {sol}.',
    'eq.inequalities.summary.reverse':
      'Schlia sco ina equaziun. Sche ti multiplitgeschas u dividas cun in dumber negativ, sa volva il segn. Er cun barattar las varts sa volva el.',
    'eq.inequalities.summary.strict':
      'Tar < e > na tutga il punct da cunfin betg latiers, tar ≤ e ≥ bain. Controlla a la fin cun in dumber da la quantitad da soluziuns.',
    'eq.inequalities.summary.strict.spoken':
      'Tar pli pitschen che e pli grond che na tutga il punct da cunfin betg latiers, tar pli pitschen u egual e pli grond u egual bain. Controlla a la fin cun in dumber da la quantitad da soluziuns.',
    'eq.inequalities.summary.special':
      'Sche ils terms cun {x} crodan davent, resta ina constataziun senza {x}. Sch’ella è vaira, èn tut ils {x} soluziuns; sch’ella è faussa, nagin {x}.',
    'eq.inequalities.summary.h-quadratic': 'Inegualitads quadraticas',
    'eq.inequalities.summary.parabola':
      'Metta tut sin ina vart e tschertga ils puncts zero. Sche la parabola è averta ensi, è ella negativa tranter ils puncts zero e positiva ordaifer.',
    'eq.inequalities.summary.pure': 'Pensa a omaduas ragischs: {ineq} vul dir {set}.',
    'eq.inequalities.summary.no-zeros':
      'Senza puncts zero ha il term dapertut il segn da a: tut ils {x} u nagin {x}. Sche la parabola tutga mo l’axa, manca u resta exactamain in punct.',
    'eq.inequalities.summary.divide-x':
      'Divida mai tras {x}: Ti na sas betg, sche {x} è positiv. Metta tut sin ina vart e metta {x} avant parantesa.',
    'eq.inequalities.summary.word.inequality': 'inegualitad',
    'eq.inequalities.summary.word.inequality.meaning':
      'Dus terms, cumparegliads cun pli pitschen che, pli grond che, pli pitschen u egual, pli grond u egual.',
    'eq.inequalities.summary.word.solution-set': 'quantitad da soluziuns',
    'eq.inequalities.summary.word.solution-set.meaning':
      'Tut ils dumbers che adempleschan l’inegualitad.',
    'eq.inequalities.summary.word.boundary': 'punct da cunfin',
    'eq.inequalities.summary.word.boundary.meaning':
      'Il cunfin da la quantitad da soluziuns. El tutga mo tar «u egual» latiers.',
    'eq.inequalities.summary.word.reverse': 'volver il segn',
    'eq.inequalities.summary.word.reverse.meaning':
      'Ord pli pitschen daventa pli grond e viceversa: necessari cun multiplitgar cun in dumber negativ.',
    'eq.inequalities.summary.word.or': 'u',
    'eq.inequalities.summary.word.or.meaning':
      'La quantitad da soluziuns ha duas parts. In dumber sto esser en ina da quellas.',
    'eq.ineq.use.marks.who': 'Ina gimnasiasta',
    'eq.ineq.use.marks.said':
      'Ella ha las notas 3,5, 4 e 3,5. Suenter il quart examen duai sia media esser almain 4. Ord {ineq} resulta {sol}: Ella dovra almain in 5.',
    'eq.ineq.use.ski.who': 'Ina famiglia en las vacanzas da skis',
    'eq.ineq.use.ski.said':
      'In abunament da stagiun custa per exempel 480 fr., ina carta dal di 65 fr. L’abunament vala la paina, sche {ineq}: a partir da 8 dis da skis.',
    'eq.ineq.use.ski.days': 'Dis da skis',
    'eq.ineq.use.ski.day-passes': 'Cartas dal di',
    'eq.ineq.use.ski.season-pass': 'Abunament da stagiun',
    'eq.ineq.use.heaters.who': 'Ina installatura electricista EFZ',
    'eq.ineq.use.heaters.said':
      'In circuit da current cun 230 V e 10 A porta maximalmain 2300 W. Quants ventilaturs da chalur da mintgamai 600 W dastgan ir? Ord {ineq} resulta {sol}: il pli bler 3.',
    'eq.ineq.use.heaters.count': 'Ventilaturs da chalur',
    'eq.ineq.use.heaters.power': 'Prestaziun',
    'eq.ineq.use.stopping.who': 'In scolar da manischar',
    'eq.ineq.use.stopping.said':
      'Ina regla da la scola da manischar: La via da fermada en meters è {term}, cun {u} egual la sveltezza en km/h dividida tras 10. Maximalmain 40 m via da fermada vul dir {ineq}, pia {sol}: maximalmain 50 km/h.',
    'eq.ineq.use.stopping.said.spoken':
      'Ina regla da la scola da manischar: La via da fermada en meters è {term}, cun {u} egual la sveltezza en kilometers per ura dividida tras 10. Maximalmain 40 meters via da fermada vul dir {ineq}, pia {sol}: maximalmain 50 kilometers per ura.',
    'eq.ineq.use.stopping.speed': 'Sveltezza en km/h',
    'eq.ineq.use.stopping.distance': 'Via da fermada',
    'eq.ineq.use.later.who': 'In pass vers la matematica pli tard',
    'eq.ineq.use.later.said':
      'Inegualitads dovras ti pli tard savens: {root} exista mo, sche {ineq}. En l’analisa dumondas ti, nua ch’ina funcziun crescha, e tar las successiuns, a partir da cura ch’ellas èn avunda datiers d’ina valur limita.',
  },
}
