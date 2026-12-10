/**
 * Messages of the topic frac.convert (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'pct.idea.step.result-frac': '{pct} sind also {f}.',

    'frac.to-dec.repeating': '{start}{bare, select, yes { Komma} other {}} Periode {digits}',
    'frac.to-dec.equals': '{f} gleich {rep}',
    'frac.to-dec.approx': '{x} ungefähr {r}',
    'frac.to-dec.prompt.exact': 'Schreibe {f} als Dezimalzahl.',
    'frac.to-dec.prompt.round':
      'Schreibe {f} als Dezimalzahl. Runde auf {unit, select, tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}}.',
    'frac.to-dec.prompt.choice': 'Welche Dezimalzahl ist genau gleich {f}?',
    'frac.to-dec.step.whole': 'Zerlege in Ganze und einen Bruch: {eq}.',
    'frac.to-dec.step.no-power':
      'Den Nenner {d} kannst du nicht auf 10, 100 oder 1000 erweitern. Teile darum: {expr}.',
    'frac.to-dec.step.repeat':
      'Bei der Division kommt der Rest {r} immer wieder. Darum wiederholt sich die Ziffer {digits} ohne Ende. Man schreibt einen Strich darüber: {eq}.',
    'frac.to-dec.step.round':
      'Runde auf {unit, select, tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}}: Die nächste Ziffer ist {next}, also {dir, select, up {aufrunden} other {abrunden}}. {approx}.',
    'frac.to-dec.step.exact':
      'Genau gleich ist nur {rep}. {cut} hört nach zwei Stellen auf und ist nur ungefähr gleich.',
    'frac.to-dec.step.reduce-first': 'Kürze zuerst: {eq}.',
    'frac.to-dec.step.expand': 'Es gilt {prod}. Erweitere darum mit {k}: {eq}.',
    'frac.to-dec.step.place':
      '{f} sind {m} {unit, select, tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}}. Die letzte Ziffer steht an der {unit, select, tenths {ersten} hundredths {zweiten} other {dritten}} Stelle nach dem Punkt: {eq}.',
    'frac.to-dec.step.check-divide': 'Kontrolle mit der Division: {eq}.',
    'frac.to-dec.step.add-whole': 'Zähle die Ganzen dazu: {eq}.',
    'frac.to-dec.hint.divide': 'Ein Bruch ist eine Division. Rechne {expr}.',
    'frac.to-dec.hint.round':
      'Rechne eine Stelle mehr, als du brauchst. Runde dann auf {unit, select, tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}}.',
    'frac.to-dec.hint.period':
      'Kommt bei der Division ein Rest wieder, dann wiederholen sich auch die Ziffern.',
    'frac.to-dec.hint.whole': 'Zerlege zuerst: {eq}.',
    'frac.to-dec.hint.reduce-first':
      'Kürze zuerst. Danach lässt sich der Nenner auf 10, 100 oder 1000 erweitern.',
    'frac.to-dec.hint.expand': 'Mit welcher Zahl wird {d} zu 10, 100 oder 1000?',
    'frac.to-dec.hint.target': 'Es gilt {eq}. Erweitere mit dieser Zahl.',
    'frac.to-dec.hint.unit':
      'Der Nenner ist {d}. Es geht also um {unit, select, tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}}.',
    'frac.to-dec.hint.places':
      'Nach dem Punkt kommen zuerst die Zehntel, dann die Hundertstel, dann die Tausendstel.',
    'frac.to-dec.feedback.digits-joined':
      'Der Bruchstrich ist kein Dezimalpunkt. {f} bedeutet {expr}.',
    'frac.to-dec.feedback.unit-den-choice':
      'Die Ziffern des Nenners hinter dem Punkt ergeben einen anderen Bruch: {ten}. Für {f} teilst du 1 durch den Nenner: {rep}.',
    'frac.to-dec.feedback.unit-den-digits':
      'Die Ziffern des Nenners hinter dem Punkt ergeben {wrong}, und das ist ein anderer Wert. Erweitere {f} auf 10, 100 oder 1000: {eq}.',
    'frac.to-dec.feedback.zeros-ignored':
      'Achte auf die Stellen: Bei {f} geht es um {unit, select, tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}}. Die letzte Ziffer steht an der {unit, select, tenths {ersten} hundredths {zweiten} other {dritten}} Stelle nach dem Punkt, davor kommen Nullen: {eq}.',
    'frac.to-dec.feedback.cut-off-choice':
      '{cut} hört nach zwei Stellen auf. Bei {f} geht die Division aber ohne Ende weiter: {rep}.',
    'frac.to-dec.feedback.cut-off':
      'Du hast die Ziffern abgeschnitten. Beim Runden zählt die nächste Ziffer: Sie ist {next}, also wird aufgerundet. {approx}.',
    'frac.to-dec.lesson.hundredths':
      'Erweitere den Bruch auf Hundertstel. Es gilt {prod}, also erweitere mit 25: {eq}. 75 Hundertstel stehen als 7 Zehntel und 5 Hundertstel nach dem Punkt.',
    'frac.to-dec.lesson.divide':
      'Ein Bruch ist eine Division: {eq}. Das geht immer. Bei Dritteln hört die Division nie auf, denn der Rest kommt immer wieder: {third}.',
    'dec.to-frac.prompt.repeating': 'Welcher Bruch ist genau gleich {rep}?',
    'dec.to-frac.prompt.rounded': 'Welcher Bruch ergibt, auf Hundertstel gerundet, {r}?',
    'dec.to-frac.prompt.any': 'Schreibe {x} als Bruch.',
    'dec.to-frac.prompt.reduced': 'Schreibe {x} als Bruch und kürze vollständig.',
    'dec.to-frac.prompt.mixed': 'Schreibe {x} als gemischte Zahl und kürze vollständig.',
    'dec.to-frac.step.known': 'Rechne die Division {expr}: {eq}.',
    'dec.to-frac.step.rounded': 'Auf Hundertstel gerundet: {approx}.',
    'dec.to-frac.step.answer': 'Der gesuchte Bruch ist {f}.',
    'dec.to-frac.step.place':
      'Die letzte Ziffer von {x} steht bei den {unit, select, tenths {Zehnteln} hundredths {Hundertsteln} other {Tausendsteln}}: {eq}.',
    'dec.to-frac.step.reduce': 'Kürze: {eq}.',
    'dec.to-frac.hint.divide':
      'Ein Bruch ist eine Division. Rechne die Brüche zur Auswahl aus und vergleiche.',
    'dec.to-frac.hint.thirds': 'Merke dir: {eq}.',
    'dec.to-frac.hint.last':
      'Schau auf die letzte Ziffer nach dem Punkt: Steht sie bei den Zehnteln, Hundertsteln oder Tausendsteln? Das gibt den Nenner.',
    'dec.to-frac.hint.read-whole':
      'Lies die Zahl: {x} sind {w, plural, one {# Ganzes} other {# Ganze}} und {D} {unit, select, tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}}.',
    'dec.to-frac.hint.read':
      'Lies die Zahl: {x} sind {D} {unit, select, tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}}.',
    'dec.to-frac.hint.reduce': 'Kürze den Bruch dann, so weit es geht.',
    'dec.to-frac.feedback.digits-as-den-choice':
      '{wrong} ist viel kleiner als {x}. Die Ziffern nach dem Punkt gehören nicht in den Nenner.',
    'dec.to-frac.feedback.zeros-ignored':
      'Die Nullen nach dem Punkt zählen mit. Die letzte Ziffer von {x} steht bei den {unit, select, tenths {Zehnteln} hundredths {Hundertsteln} other {Tausendsteln}}: Das gibt den Nenner.',
    'dec.to-frac.feedback.digits-as-den':
      '{wrong} ist ein anderer Wert. Die Ziffern nach dem Punkt geben den Zähler, nicht den Nenner: {x} sind {D} {unit, select, tenths {Zehntel} hundredths {Hundertstel} other {Tausendstel}}.',
    'dec.to-frac.feedback.whole-dropped':
      'Vergiss die Ganzen nicht: {x} ist grösser als {w}. Schreibe die Ganzen vor den Bruch.',
    'dec.to-frac.lesson.places':
      'Lies die Zahl: {x} sind 35 Hundertstel. Die letzte Stelle gibt also den Nenner 100. Dann kürzen: {eq}.',
    'pct.idea.percent': `{p}${NNBSP}%`,
    'pct.idea.percent.spoken': '{p} Prozent',
    'pct.idea.prompt.to-dec': 'Schreibe {pct} als Dezimalzahl.',
    'pct.idea.prompt.to-frac': 'Schreibe {pct} als Bruch und kürze vollständig.',
    'pct.idea.prompt.to-pct': 'Wie viele Prozent sind {x}?',
    'pct.idea.prompt.to-pct-round':
      'Wie viele Prozent sind {x}? Runde auf eine Stelle nach dem Punkt.',
    'pct.idea.prompt.largest': 'Welcher Wert ist am grössten?',
    'pct.idea.step.item': '{x} sind {pct}.',
    'pct.idea.step.largest': 'Am grössten ist {x}.',
    'pct.idea.step.hundredths': 'Prozent heisst Hundertstel: {pct} sind {h}.',
    'pct.idea.step.divide': 'Teile durch 100: {eq}.',
    'pct.idea.step.result-dec': '{pct} sind also {x}.',
    'pct.idea.step.times': 'Rechne mal 100: {eq}.',
    'pct.idea.step.result-pct': '{x} sind also {pct}.',
    'pct.idea.step.reduce': 'Kürze: {eq}.',
    'pct.idea.step.expand': 'Erweitere auf Hundertstel: {eq}.',
    'pct.idea.step.to-dec': 'Schreibe den Bruch als Dezimalzahl: {eq}.',
    'pct.idea.step.to-dec-round': 'Teile und runde auf Tausendstel: {approx}.',
    'pct.idea.step.result-approx': '{x} sind also ungefähr {pct}.',
    'pct.idea.hint.same-form': 'Schreibe alle Werte gleich, zum Beispiel alle in Prozent.',
    'pct.idea.hint.hundredths': `1${NNBSP}% ist ein Hundertstel: {h} oder {d}.`,
    'pct.idea.hint.divide': 'Teile {p} durch 100.',
    'pct.idea.hint.times': 'Rechne {x} mal 100.',
    'pct.idea.hint.over100': 'Schreibe als Hundertstel: {h}.',
    'pct.idea.hint.reduce': 'Kürze dann, so weit es geht.',
    'pct.idea.hint.via-decimal':
      'Teile den Zähler durch den Nenner, auf drei Stellen nach dem Punkt.',
    'pct.idea.hint.round': 'Rechne mal 100 und runde auf eine Stelle nach dem Punkt.',
    'pct.idea.hint.expand':
      'Erweitere den Bruch auf Hundertstel. Geht das nicht, teile den Zähler durch den Nenner.',
    'pct.idea.feedback.one-place-dec':
      'Prozent sind Hundertstel, nicht Zehntel. Für {pct} teilst du durch 100, nicht durch 10.',
    'pct.idea.feedback.one-place-pct':
      'Prozent sind Hundertstel, nicht Zehntel. Rechne mal 100, nicht mal 10: {eq}.',
    'pct.idea.feedback.sign-only-dec':
      'Das Zeichen % heisst «Hundertstel». Ohne das Zeichen wird der Wert 100-mal so gross. Für {pct} teilst du die Zahl durch 100.',
    'pct.idea.feedback.sign-only-pct':
      'Nur das Zeichen % anhängen reicht nicht: Prozent zählen Hundertstel. Rechne {x} mal 100.',
    'pct.idea.feedback.decimal-digits':
      'Die Ziffern nach dem Punkt sind nicht einfach die Prozent. Rechne mal 100: {eq}.',
    'pct.idea.lesson.hundredths':
      'Das ganze Hunderterfeld sind {whole}. Jedes kleine Feld ist ein Hundertstel, also {one}. Färbe einen Viertel: 25 Felder, das sind {pct}. Es gilt {eq}.',
    'frac.convert.summary.to-dec': 'Bruch als Dezimalzahl',
    'frac.convert.summary.to-dec-rule':
      'Erweitere auf 10, 100 oder 1000. Oder teile den Zähler durch den Nenner: Das geht immer.',
    'frac.convert.summary.repeating': 'Periodische Dezimalzahlen',
    'frac.convert.summary.repeating-rule':
      'Bei Dritteln und Sechsteln geht die Division nie auf. Die Ziffern, die sich wiederholen, bekommen einen Strich: die Periode.',
    'frac.convert.summary.rounded': 'Ein gerundeter Wert ist nicht genau gleich: {approx}.',
    'frac.convert.summary.to-frac': 'Dezimalzahl als Bruch',
    'frac.convert.summary.to-frac-rule':
      'Die letzte Stelle nach dem Punkt gibt den Nenner: Zehntel, Hundertstel oder Tausendstel. Dann kürzen.',
    'frac.convert.summary.percent': 'Prozent',
    'frac.convert.summary.percent-rule': `Prozent heisst Hundertstel. 100${NNBSP}% sind das Ganze.`,
    'frac.convert.summary.percent-picture': 'Ein Viertel des Hunderterfelds: 25 von 100 Feldern.',
    'frac.convert.summary.benchmarks': 'Diese Werte lohnt es sich zu merken.',
    'frac.convert.word.decimal': 'Dezimalzahl',
    'frac.convert.word.decimal.meaning': 'Eine Zahl mit Stellen nach dem Punkt, zum Beispiel 0.75.',
    'frac.convert.word.percent': 'Prozent',
    'frac.convert.word.percent.meaning': 'Hundertstel: 25 Prozent sind 25 von 100.',
    'frac.convert.word.hundredth': 'Hundertstel',
    'frac.convert.word.hundredth.meaning':
      'Ein Teil von 100 gleich grossen Teilen. Die zweite Stelle nach dem Punkt.',
    'frac.convert.word.period': 'Periode',
    'frac.convert.word.period.meaning':
      'Ziffern, die sich ohne Ende wiederholen. Sie bekommen einen Strich.',
    'frac.convert.word.rounded': 'gerundet',
    'frac.convert.word.rounded.meaning':
      'Nicht genau, sondern ungefähr gleich. Das Zeichen dafür ist ≈.',
    'frac.convert.use.everyday': 'Alltag',
    'frac.convert.use.sale':
      'Eine Jacke kostet 80 Franken. Im Ausverkauf gibt es {pct} Rabatt. {pct} sind {f} des Preises: Du sparst 20 Franken. Auf einem anderen Schild steht «halber Preis»: Das ist {half}, also {fifty}, und damit mehr Rabatt.',
    'frac.convert.use.rain':
      'Die Wetter-App zeigt ein Regenrisiko von {pct}. Das heisst: An 30 von 100 solchen Tagen regnet es, also an {f} der Tage. Als Dezimalzahl: {x}.',
    'frac.convert.use.saline.who': 'Fachfrau Gesundheit EFZ',
    'frac.convert.use.saline':
      'Eine Kochsalzlösung für Infusionen enthält {pct} Salz. Das sind {f}: In 1000 Milliliter Lösung sind 9 Gramm Salz gelöst.',
    'frac.convert.use.saline.slider': 'Lösung in Milliliter',
    'frac.convert.use.saline.salt': 'Salz darin',
    'frac.convert.use.milk.who': 'Milchtechnologe EFZ',
    'frac.convert.use.milk':
      'Vollmilch enthält {pct} Fett. Das sind {f} oder {x}: In 1000 Kilogramm Milch stecken 35 Kilogramm Fett. Damit rechnet die Molkerei aus, wie viel Rahm und Butter sie herstellen kann.',
    'frac.convert.use.milk.slider': 'Milch in Kilogramm',
    'frac.convert.use.milk.fat': 'Fett darin',
  },
  'fr-CH': {
    'pct.idea.step.result-frac': '{pct}, cela fait donc {f}.',

    'frac.to-dec.repeating': '{start}{bare, select, yes { virgule} other {}} période {digits}',
    'frac.to-dec.equals': '{f} égale {rep}',
    'frac.to-dec.approx': '{x} vaut environ {r}',
    'frac.to-dec.prompt.exact': 'Écris {f} sous forme de nombre décimal.',
    'frac.to-dec.prompt.round':
      'Écris {f} sous forme de nombre décimal, arrondi {unit, select, tenths {au dixième} hundredths {au centième} other {au millième}}.',
    'frac.to-dec.prompt.choice': `Quel nombre décimal est exactement égal à {f}${NNBSP}?`,
    'frac.to-dec.step.whole': `Décompose en entiers et en fraction${NBSP}: {eq}.`,
    'frac.to-dec.step.no-power': `Le dénominateur {d} ne peut pas être amplifié en 10, 100 ou 1000. Divise donc${NBSP}: {expr}.`,
    'frac.to-dec.step.repeat': `Dans la division, le reste {r} revient toujours. Le chiffre {digits} se répète donc sans fin. On met un trait au-dessus${NBSP}: {eq}.`,
    'frac.to-dec.step.round': `Arrondis {unit, select, tenths {au dixième} hundredths {au centième} other {au millième}}${NBSP}: le chiffre suivant est {next}, donc on arrondit {dir, select, up {vers le haut} other {vers le bas}}. {approx}.`,
    'frac.to-dec.step.exact':
      'Seul {rep} est exactement égal. {cut} s’arrête après deux décimales et n’est qu’environ égal.',
    'frac.to-dec.step.reduce-first': `Simplifie d’abord${NBSP}: {eq}.`,
    'frac.to-dec.step.expand': `On a {prod}. Amplifie donc par {k}${NBSP}: {eq}.`,
    'frac.to-dec.step.place': `{f}, ce sont {unit, select, tenths {{m, plural, one {# dixième} other {# dixièmes}}} hundredths {{m, plural, one {# centième} other {# centièmes}}} other {{m, plural, one {# millième} other {# millièmes}}}}. Le dernier chiffre est à la {unit, select, tenths {première} hundredths {deuxième} other {troisième}} place après la virgule${NBSP}: {eq}.`,
    'frac.to-dec.step.check-divide': `Vérification par la division${NBSP}: {eq}.`,
    'frac.to-dec.step.add-whole': `Ajoute les entiers${NBSP}: {eq}.`,
    'frac.to-dec.hint.divide': 'Une fraction est une division. Calcule {expr}.',
    'frac.to-dec.hint.round':
      'Calcule une décimale de plus que nécessaire. Arrondis ensuite {unit, select, tenths {au dixième} hundredths {au centième} other {au millième}}.',
    'frac.to-dec.hint.period':
      'Si un reste revient dans la division, les chiffres se répètent aussi.',
    'frac.to-dec.hint.whole': `Décompose d’abord${NBSP}: {eq}.`,
    'frac.to-dec.hint.reduce-first':
      'Simplifie d’abord. Ensuite, le dénominateur peut être amplifié en 10, 100 ou 1000.',
    'frac.to-dec.hint.expand': `Par quel nombre faut-il multiplier {d} pour obtenir 10, 100 ou 1000${NNBSP}?`,
    'frac.to-dec.hint.target': 'On a {eq}. Amplifie par ce nombre.',
    'frac.to-dec.hint.unit':
      'Le dénominateur est {d}. Il s’agit donc de {unit, select, tenths {dixièmes} hundredths {centièmes} other {millièmes}}.',
    'frac.to-dec.hint.places':
      'Après la virgule viennent d’abord les dixièmes, puis les centièmes, puis les millièmes.',
    'frac.to-dec.feedback.digits-joined':
      'La barre de fraction n’est pas une virgule. {f} veut dire {expr}.',
    'frac.to-dec.feedback.unit-den-choice': `Les chiffres du dénominateur après la virgule donnent une autre fraction${NBSP}: {ten}. Pour {f}, divise 1 par le dénominateur${NBSP}: {rep}.`,
    'frac.to-dec.feedback.unit-den-digits': `Les chiffres du dénominateur après la virgule donnent {wrong}, et c’est une autre valeur. Amplifie {f} en 10, 100 ou 1000${NBSP}: {eq}.`,
    'frac.to-dec.feedback.zeros-ignored': `Attention aux positions${NBSP}: pour {f}, il s’agit de {unit, select, tenths {dixièmes} hundredths {centièmes} other {millièmes}}. Le dernier chiffre est à la {unit, select, tenths {première} hundredths {deuxième} other {troisième}} place après la virgule, avec des zéros devant${NBSP}: {eq}.`,
    'frac.to-dec.feedback.cut-off-choice': `{cut} s’arrête après deux décimales. Pour {f}, la division continue sans fin${NBSP}: {rep}.`,
    'frac.to-dec.feedback.cut-off': `Tu as coupé les chiffres. Pour arrondir, regarde le chiffre suivant${NBSP}: c’est {next}, donc on arrondit vers le haut. {approx}.`,
    'frac.to-dec.lesson.hundredths': `Amplifie la fraction en centièmes. On a {prod}, donc amplifie par 25${NBSP}: {eq}. 75 centièmes s’écrivent 7 dixièmes et 5 centièmes après la virgule.`,
    'frac.to-dec.lesson.divide': `Une fraction est une division${NBSP}: {eq}. Cela marche toujours. Pour les tiers, la division ne s’arrête jamais, car le reste revient toujours${NBSP}: {third}.`,
    'dec.to-frac.prompt.repeating': `Quelle fraction est exactement égale à {rep}${NNBSP}?`,
    'dec.to-frac.prompt.rounded': `Quelle fraction donne {r}, arrondie au centième${NNBSP}?`,
    'dec.to-frac.prompt.any': 'Écris {x} sous forme de fraction.',
    'dec.to-frac.prompt.reduced': 'Écris {x} sous forme de fraction irréductible.',
    'dec.to-frac.prompt.mixed':
      'Écris {x} sous forme de nombre mixte, avec une fraction irréductible.',
    'dec.to-frac.step.known': `Calcule la division {expr}${NBSP}: {eq}.`,
    'dec.to-frac.step.rounded': `Arrondi au centième${NBSP}: {approx}.`,
    'dec.to-frac.step.answer': 'La fraction cherchée est {f}.',
    'dec.to-frac.step.place': `Le dernier chiffre de {x} est aux {unit, select, tenths {dixièmes} hundredths {centièmes} other {millièmes}}${NBSP}: {eq}.`,
    'dec.to-frac.step.reduce': `Simplifie${NBSP}: {eq}.`,
    'dec.to-frac.hint.divide':
      'Une fraction est une division. Calcule les fractions proposées et compare.',
    'dec.to-frac.hint.thirds': `Retiens${NBSP}: {eq}.`,
    'dec.to-frac.hint.last': `Regarde le dernier chiffre après la virgule${NBSP}: est-il aux dixièmes, aux centièmes ou aux millièmes${NNBSP}? Cela donne le dénominateur.`,
    'dec.to-frac.hint.read-whole': `Lis le nombre${NBSP}: {x}, ce sont {w, plural, one {# unité} other {# unités}} et {unit, select, tenths {{D, plural, one {# dixième} other {# dixièmes}}} hundredths {{D, plural, one {# centième} other {# centièmes}}} other {{D, plural, one {# millième} other {# millièmes}}}}.`,
    'dec.to-frac.hint.read': `Lis le nombre${NBSP}: {x}, ce sont {unit, select, tenths {{D, plural, one {# dixième} other {# dixièmes}}} hundredths {{D, plural, one {# centième} other {# centièmes}}} other {{D, plural, one {# millième} other {# millièmes}}}}.`,
    'dec.to-frac.hint.reduce': 'Simplifie ensuite la fraction le plus possible.',
    'dec.to-frac.feedback.digits-as-den-choice':
      '{wrong} est bien plus petit que {x}. Les chiffres après la virgule ne vont pas au dénominateur.',
    'dec.to-frac.feedback.zeros-ignored': `Les zéros après la virgule comptent. Le dernier chiffre de {x} est aux {unit, select, tenths {dixièmes} hundredths {centièmes} other {millièmes}}${NBSP}: cela donne le dénominateur.`,
    'dec.to-frac.feedback.digits-as-den': `{wrong} est une autre valeur. Les chiffres après la virgule donnent le numérateur, pas le dénominateur${NBSP}: {x}, ce sont {unit, select, tenths {{D, plural, one {# dixième} other {# dixièmes}}} hundredths {{D, plural, one {# centième} other {# centièmes}}} other {{D, plural, one {# millième} other {# millièmes}}}}.`,
    'dec.to-frac.feedback.whole-dropped': `N’oublie pas les entiers${NBSP}: {x} est plus grand que {w}. Écris les entiers devant la fraction.`,
    'dec.to-frac.lesson.places': `Lis le nombre${NBSP}: {x}, ce sont 35 centièmes. Le dernier chiffre donne donc le dénominateur 100. Puis simplifie${NBSP}: {eq}.`,
    'pct.idea.percent': `{p}${NNBSP}%`,
    'pct.idea.percent.spoken': '{p} pour cent',
    'pct.idea.prompt.to-dec': 'Écris {pct} sous forme de nombre décimal.',
    'pct.idea.prompt.to-frac': 'Écris {pct} sous forme de fraction irréductible.',
    'pct.idea.prompt.to-pct': `{x}, cela fait combien de pour cent${NNBSP}?`,
    'pct.idea.prompt.to-pct-round': `{x}, cela fait combien de pour cent${NNBSP}? Arrondis au dixième.`,
    'pct.idea.prompt.largest': `Quelle valeur est la plus grande${NNBSP}?`,
    'pct.idea.step.item': '{x}, cela fait {pct}.',
    'pct.idea.step.largest': 'La plus grande valeur est {x}.',
    'pct.idea.step.hundredths': `Pour cent veut dire centièmes${NBSP}: {pct}, ce sont {h}.`,
    'pct.idea.step.divide': `Divise par 100${NBSP}: {eq}.`,
    'pct.idea.step.result-dec': '{pct}, cela fait donc {x}.',
    'pct.idea.step.times': `Multiplie par 100${NBSP}: {eq}.`,
    'pct.idea.step.result-pct': '{x}, cela fait donc {pct}.',
    'pct.idea.step.reduce': `Simplifie${NBSP}: {eq}.`,
    'pct.idea.step.expand': `Amplifie en centièmes${NBSP}: {eq}.`,
    'pct.idea.step.to-dec': `Écris la fraction sous forme de nombre décimal${NBSP}: {eq}.`,
    'pct.idea.step.to-dec-round': `Divise et arrondis au millième${NBSP}: {approx}.`,
    'pct.idea.step.result-approx': '{x}, cela fait donc environ {pct}.',
    'pct.idea.hint.same-form':
      'Écris toutes les valeurs de la même façon, par exemple toutes en pour cent.',
    'pct.idea.hint.hundredths': `1${NNBSP}% est un centième${NBSP}: {h} ou {d}.`,
    'pct.idea.hint.divide': 'Divise {p} par 100.',
    'pct.idea.hint.times': 'Multiplie {x} par 100.',
    'pct.idea.hint.over100': `Écris en centièmes${NBSP}: {h}.`,
    'pct.idea.hint.reduce': 'Simplifie ensuite le plus possible.',
    'pct.idea.hint.via-decimal':
      'Divise le numérateur par le dénominateur, jusqu’à trois décimales.',
    'pct.idea.hint.round': 'Multiplie par 100 et arrondis au dixième.',
    'pct.idea.hint.expand':
      'Amplifie la fraction en centièmes. Si ce n’est pas possible, divise le numérateur par le dénominateur.',
    'pct.idea.feedback.one-place-dec':
      'Les pour cent sont des centièmes, pas des dixièmes. Pour {pct}, divise par 100, pas par 10.',
    'pct.idea.feedback.one-place-pct': `Les pour cent sont des centièmes, pas des dixièmes. Multiplie par 100, pas par 10${NBSP}: {eq}.`,
    'pct.idea.feedback.sign-only-dec': `Le signe % veut dire «${NNBSP}centièmes${NNBSP}». Sans le signe, la valeur devient 100 fois plus grande. Pour {pct}, divise le nombre par 100.`,
    'pct.idea.feedback.sign-only-pct': `Ajouter seulement le signe % ne suffit pas${NBSP}: les pour cent comptent des centièmes. Multiplie {x} par 100.`,
    'pct.idea.feedback.decimal-digits': `Les chiffres après la virgule ne sont pas directement les pour cent. Multiplie par 100${NBSP}: {eq}.`,
    'pct.idea.lesson.hundredths': `Le carré de cent entier, c’est {whole}. Chaque petit carré est un centième, donc {one}. Colorie un quart${NBSP}: 25 carrés, c’est {pct}. On a {eq}.`,
    'frac.convert.summary.to-dec': 'Fraction en nombre décimal',
    'frac.convert.summary.to-dec-rule': `Amplifie en 10, 100 ou 1000. Ou divise le numérateur par le dénominateur${NBSP}: cela marche toujours.`,
    'frac.convert.summary.repeating': 'Nombres décimaux périodiques',
    'frac.convert.summary.repeating-rule': `Pour les tiers et les sixièmes, la division ne s’arrête jamais. Les chiffres qui se répètent reçoivent un trait${NBSP}: la période.`,
    'frac.convert.summary.rounded': `Une valeur arrondie n’est pas exactement égale${NBSP}: {approx}.`,
    'frac.convert.summary.to-frac': 'Nombre décimal en fraction',
    'frac.convert.summary.to-frac-rule': `La dernière décimale donne le dénominateur${NBSP}: dixièmes, centièmes ou millièmes. Puis simplifie.`,
    'frac.convert.summary.percent': 'Pour cent',
    'frac.convert.summary.percent-rule': `Pour cent veut dire centièmes. 100${NNBSP}%, c’est le tout.`,
    'frac.convert.summary.percent-picture': `Un quart du carré de cent${NBSP}: 25 carrés sur 100.`,
    'frac.convert.summary.benchmarks': 'Ces valeurs valent la peine d’être retenues.',
    'frac.convert.word.decimal': 'nombre décimal',
    'frac.convert.word.decimal.meaning':
      'Un nombre avec des chiffres après la virgule, par exemple 0,75.',
    'frac.convert.word.percent': 'pour cent',
    'frac.convert.word.percent.meaning': `Des centièmes${NBSP}: 25 pour cent, c’est 25 sur 100.`,
    'frac.convert.word.hundredth': 'centième',
    'frac.convert.word.hundredth.meaning':
      'Une part sur 100 parts égales. La deuxième place après la virgule.',
    'frac.convert.word.period': 'période',
    'frac.convert.word.period.meaning':
      'Des chiffres qui se répètent sans fin. Ils reçoivent un trait.',
    'frac.convert.word.rounded': 'arrondi',
    'frac.convert.word.rounded.meaning': 'Pas exact, mais environ égal. Le signe est ≈.',
    'frac.convert.use.everyday': 'Vie quotidienne',
    'frac.convert.use.sale': `Une veste coûte 80 francs. Pendant les soldes, il y a {pct} de rabais. {pct}, c’est {f} du prix${NBSP}: tu économises 20 francs. Sur une autre étiquette, on lit «${NNBSP}moitié prix${NNBSP}»${NBSP}: c’est {half}, donc {fifty}, un plus grand rabais.`,
    'frac.convert.use.rain': `L’application météo indique un risque de pluie de {pct}. Cela veut dire${NBSP}: il pleut lors de 30 jours semblables sur 100, donc lors de {f} des jours. En nombre décimal${NBSP}: {x}.`,
    'frac.convert.use.saline.who': 'Assistante en soins et santé communautaire CFC',
    'frac.convert.use.saline': `Une solution saline pour perfusion contient {pct} de sel. C’est {f}${NBSP}: dans 1000 millilitres de solution, il y a 9 grammes de sel.`,
    'frac.convert.use.saline.slider': 'Solution en millilitres',
    'frac.convert.use.saline.salt': 'Sel contenu',
    'frac.convert.use.milk.who': 'Technologue du lait CFC',
    'frac.convert.use.milk': `Le lait entier contient {pct} de matière grasse. C’est {f} ou {x}${NBSP}: dans 1000 kilogrammes de lait, il y a 35 kilogrammes de matière grasse. La laiterie calcule ainsi combien de crème et de beurre elle peut produire.`,
    'frac.convert.use.milk.slider': 'Lait en kilogrammes',
    'frac.convert.use.milk.fat': 'Matière grasse contenue',
  },
  'it-CH': {
    'pct.idea.step.result-frac': '{pct} sono quindi {f}.',

    'frac.to-dec.repeating': '{start}{bare, select, yes { virgola} other {}} periodo {digits}',
    'frac.to-dec.equals': '{f} uguale {rep}',
    'frac.to-dec.approx': '{x} circa uguale a {r}',
    'frac.to-dec.prompt.exact': 'Scrivi {f} come numero decimale.',
    'frac.to-dec.prompt.round':
      'Scrivi {f} come numero decimale, arrotondato {unit, select, tenths {ai decimi} hundredths {ai centesimi} other {ai millesimi}}.',
    'frac.to-dec.prompt.choice': 'Quale numero decimale è esattamente uguale a {f}?',
    'frac.to-dec.step.whole': 'Scomponi in interi e una frazione: {eq}.',
    'frac.to-dec.step.no-power':
      'Il denominatore {d} non si può amplificare a 10, 100 o 1000. Quindi dividi: {expr}.',
    'frac.to-dec.step.repeat':
      'Nella divisione il resto {r} ritorna sempre. Perciò la cifra {digits} si ripete senza fine. Si scrive un trattino sopra: {eq}.',
    'frac.to-dec.step.round':
      'Arrotonda {unit, select, tenths {ai decimi} hundredths {ai centesimi} other {ai millesimi}}: la cifra seguente è {next}, quindi arrotondi {dir, select, up {per eccesso} other {per difetto}}. {approx}.',
    'frac.to-dec.step.exact':
      'Solo {rep} è esattamente uguale. {cut} si ferma dopo due cifre decimali ed è solo circa uguale.',
    'frac.to-dec.step.reduce-first': 'Prima semplifica: {eq}.',
    'frac.to-dec.step.expand': 'Vale {prod}. Quindi amplifica per {k}: {eq}.',
    'frac.to-dec.step.place':
      '{f} sono {unit, select, tenths {{m, plural, one {# decimo} other {# decimi}}} hundredths {{m, plural, one {# centesimo} other {# centesimi}}} other {{m, plural, one {# millesimo} other {# millesimi}}}}. L’ultima cifra sta al {unit, select, tenths {primo} hundredths {secondo} other {terzo}} posto dopo la virgola: {eq}.',
    'frac.to-dec.step.check-divide': 'Controllo con la divisione: {eq}.',
    'frac.to-dec.step.add-whole': 'Aggiungi gli interi: {eq}.',
    'frac.to-dec.hint.divide': 'Una frazione è una divisione. Calcola {expr}.',
    'frac.to-dec.hint.round':
      'Calcola una cifra in più del necessario. Poi arrotonda {unit, select, tenths {ai decimi} hundredths {ai centesimi} other {ai millesimi}}.',
    'frac.to-dec.hint.period': 'Se nella divisione un resto ritorna, si ripetono anche le cifre.',
    'frac.to-dec.hint.whole': 'Prima scomponi: {eq}.',
    'frac.to-dec.hint.reduce-first':
      'Prima semplifica. Poi il denominatore si può amplificare a 10, 100 o 1000.',
    'frac.to-dec.hint.expand':
      'Per quale numero devi moltiplicare {d} per ottenere 10, 100 o 1000?',
    'frac.to-dec.hint.target': 'Vale {eq}. Amplifica per questo numero.',
    'frac.to-dec.hint.unit':
      'Il denominatore è {d}. Si tratta quindi di {unit, select, tenths {decimi} hundredths {centesimi} other {millesimi}}.',
    'frac.to-dec.hint.places':
      'Dopo la virgola vengono prima i decimi, poi i centesimi, poi i millesimi.',
    'frac.to-dec.feedback.digits-joined':
      'La linea di frazione non è una virgola. {f} vuol dire {expr}.',
    'frac.to-dec.feedback.unit-den-choice':
      'Le cifre del denominatore dopo la virgola danno un’altra frazione: {ten}. Per {f} dividi 1 per il denominatore: {rep}.',
    'frac.to-dec.feedback.unit-den-digits':
      'Le cifre del denominatore dopo la virgola danno {wrong}, che è un altro valore. Amplifica {f} a 10, 100 o 1000: {eq}.',
    'frac.to-dec.feedback.zeros-ignored':
      'Attenzione ai posti: in {f} si tratta di {unit, select, tenths {decimi} hundredths {centesimi} other {millesimi}}. L’ultima cifra sta al {unit, select, tenths {primo} hundredths {secondo} other {terzo}} posto dopo la virgola, con degli zeri davanti: {eq}.',
    'frac.to-dec.feedback.cut-off-choice':
      '{cut} si ferma dopo due cifre decimali. Per {f} invece la divisione continua senza fine: {rep}.',
    'frac.to-dec.feedback.cut-off':
      'Hai tagliato le cifre. Per arrotondare guarda la cifra seguente: è {next}, quindi si arrotonda per eccesso. {approx}.',
    'frac.to-dec.lesson.hundredths':
      'Amplifica la frazione in centesimi. Vale {prod}, quindi amplifica per 25: {eq}. 75 centesimi si scrivono come 7 decimi e 5 centesimi dopo la virgola.',
    'frac.to-dec.lesson.divide':
      'Una frazione è una divisione: {eq}. Funziona sempre. Con i terzi la divisione non finisce mai, perché il resto ritorna sempre: {third}.',
    'dec.to-frac.prompt.repeating': 'Quale frazione è esattamente uguale a {rep}?',
    'dec.to-frac.prompt.rounded': 'Quale frazione, arrotondata ai centesimi, dà {r}?',
    'dec.to-frac.prompt.any': 'Scrivi {x} come frazione.',
    'dec.to-frac.prompt.reduced': 'Scrivi {x} come frazione ridotta ai minimi termini.',
    'dec.to-frac.prompt.mixed': 'Scrivi {x} come numero misto, ridotto ai minimi termini.',
    'dec.to-frac.step.known': 'Calcola la divisione {expr}: {eq}.',
    'dec.to-frac.step.rounded': 'Arrotondato ai centesimi: {approx}.',
    'dec.to-frac.step.answer': 'La frazione cercata è {f}.',
    'dec.to-frac.step.place':
      'L’ultima cifra di {x} sta ai {unit, select, tenths {decimi} hundredths {centesimi} other {millesimi}}: {eq}.',
    'dec.to-frac.step.reduce': 'Semplifica: {eq}.',
    'dec.to-frac.hint.divide':
      'Una frazione è una divisione. Calcola le frazioni proposte e confronta.',
    'dec.to-frac.hint.thirds': 'Ricorda: {eq}.',
    'dec.to-frac.hint.last':
      'Guarda l’ultima cifra dopo la virgola: sta ai decimi, ai centesimi o ai millesimi? Questo dà il denominatore.',
    'dec.to-frac.hint.read-whole':
      'Leggi il numero: {x} sono {w, plural, one {# intero} other {# interi}} e {unit, select, tenths {{D, plural, one {# decimo} other {# decimi}}} hundredths {{D, plural, one {# centesimo} other {# centesimi}}} other {{D, plural, one {# millesimo} other {# millesimi}}}}.',
    'dec.to-frac.hint.read':
      'Leggi il numero: {x} sono {unit, select, tenths {{D, plural, one {# decimo} other {# decimi}}} hundredths {{D, plural, one {# centesimo} other {# centesimi}}} other {{D, plural, one {# millesimo} other {# millesimi}}}}.',
    'dec.to-frac.hint.reduce': 'Poi semplifica la frazione il più possibile.',
    'dec.to-frac.feedback.digits-as-den-choice':
      '{wrong} è molto più piccolo di {x}. Le cifre dopo la virgola non vanno al denominatore.',
    'dec.to-frac.feedback.zeros-ignored':
      'Gli zeri dopo la virgola contano. L’ultima cifra di {x} sta ai {unit, select, tenths {decimi} hundredths {centesimi} other {millesimi}}: questo dà il denominatore.',
    'dec.to-frac.feedback.digits-as-den':
      '{wrong} è un altro valore. Le cifre dopo la virgola danno il numeratore, non il denominatore: {x} sono {unit, select, tenths {{D, plural, one {# decimo} other {# decimi}}} hundredths {{D, plural, one {# centesimo} other {# centesimi}}} other {{D, plural, one {# millesimo} other {# millesimi}}}}.',
    'dec.to-frac.feedback.whole-dropped':
      'Non dimenticare gli interi: {x} è maggiore di {w}. Scrivi gli interi davanti alla frazione.',
    'dec.to-frac.lesson.places':
      'Leggi il numero: {x} sono 35 centesimi. L’ultima cifra dà quindi il denominatore 100. Poi semplifica: {eq}.',
    'pct.idea.percent': '{p}%',
    'pct.idea.percent.spoken': '{p} per cento',
    'pct.idea.prompt.to-dec': 'Scrivi {pct} come numero decimale.',
    'pct.idea.prompt.to-frac': 'Scrivi {pct} come frazione ridotta ai minimi termini.',
    'pct.idea.prompt.to-pct': 'A quale percentuale corrisponde {x}?',
    'pct.idea.prompt.to-pct-round': 'A quale percentuale corrisponde {x}? Arrotonda ai decimi.',
    'pct.idea.prompt.largest': 'Quale valore è il più grande?',
    'pct.idea.step.item': '{x} corrisponde a {pct}.',
    'pct.idea.step.largest': 'Il valore più grande è {x}.',
    'pct.idea.step.hundredths': 'Percento vuol dire centesimi: {pct} sono {h}.',
    'pct.idea.step.divide': 'Dividi per 100: {eq}.',
    'pct.idea.step.result-dec': '{pct} sono quindi {x}.',
    'pct.idea.step.times': 'Moltiplica per 100: {eq}.',
    'pct.idea.step.result-pct': '{x} corrisponde quindi a {pct}.',
    'pct.idea.step.reduce': 'Semplifica: {eq}.',
    'pct.idea.step.expand': 'Amplifica in centesimi: {eq}.',
    'pct.idea.step.to-dec': 'Scrivi la frazione come numero decimale: {eq}.',
    'pct.idea.step.to-dec-round': 'Dividi e arrotonda ai millesimi: {approx}.',
    'pct.idea.step.result-approx': '{x} corrisponde quindi a circa {pct}.',
    'pct.idea.hint.same-form':
      'Scrivi tutti i valori nello stesso modo, per esempio tutti in percentuale.',
    'pct.idea.hint.hundredths': '1% è un centesimo: {h} o {d}.',
    'pct.idea.hint.divide': 'Dividi {p} per 100.',
    'pct.idea.hint.times': 'Moltiplica {x} per 100.',
    'pct.idea.hint.over100': 'Scrivi in centesimi: {h}.',
    'pct.idea.hint.reduce': 'Poi semplifica il più possibile.',
    'pct.idea.hint.via-decimal':
      'Dividi il numeratore per il denominatore, fino a tre cifre decimali.',
    'pct.idea.hint.round': 'Moltiplica per 100 e arrotonda ai decimi.',
    'pct.idea.hint.expand':
      'Amplifica la frazione in centesimi. Se non è possibile, dividi il numeratore per il denominatore.',
    'pct.idea.feedback.one-place-dec':
      'Le percentuali sono centesimi, non decimi. Per {pct} dividi per 100, non per 10.',
    'pct.idea.feedback.one-place-pct':
      'Le percentuali sono centesimi, non decimi. Moltiplica per 100, non per 10: {eq}.',
    'pct.idea.feedback.sign-only-dec':
      'Il segno % vuol dire «centesimi». Senza il segno il valore diventa 100 volte più grande. Per {pct} dividi il numero per 100.',
    'pct.idea.feedback.sign-only-pct':
      'Aggiungere solo il segno % non basta: le percentuali contano centesimi. Moltiplica {x} per 100.',
    'pct.idea.feedback.decimal-digits':
      'Le cifre dopo la virgola non sono direttamente la percentuale. Moltiplica per 100: {eq}.',
    'pct.idea.lesson.hundredths':
      'Tutto il quadrato del cento è {whole}. Ogni quadratino è un centesimo, cioè {one}. Colora un quarto: 25 quadratini, cioè {pct}. Vale {eq}.',
    'frac.convert.summary.to-dec': 'Da frazione a numero decimale',
    'frac.convert.summary.to-dec-rule':
      'Amplifica a 10, 100 o 1000. Oppure dividi il numeratore per il denominatore: funziona sempre.',
    'frac.convert.summary.repeating': 'Numeri decimali periodici',
    'frac.convert.summary.repeating-rule':
      'Con i terzi e i sesti la divisione non finisce mai. Le cifre che si ripetono ricevono un trattino: il periodo.',
    'frac.convert.summary.rounded': 'Un valore arrotondato non è esattamente uguale: {approx}.',
    'frac.convert.summary.to-frac': 'Da numero decimale a frazione',
    'frac.convert.summary.to-frac-rule':
      'L’ultima cifra decimale dà il denominatore: decimi, centesimi o millesimi. Poi semplifica.',
    'frac.convert.summary.percent': 'Percentuale',
    'frac.convert.summary.percent-rule': 'Percento vuol dire centesimi. Il 100% è il tutto.',
    'frac.convert.summary.percent-picture':
      'Un quarto del quadrato del cento: 25 quadratini su 100.',
    'frac.convert.summary.benchmarks': 'Vale la pena ricordare questi valori.',
    'frac.convert.word.decimal': 'numero decimale',
    'frac.convert.word.decimal.meaning': 'Un numero con cifre dopo la virgola, per esempio 0,75.',
    'frac.convert.word.percent': 'percento',
    'frac.convert.word.percent.meaning': 'Centesimi: il 25 percento è 25 su 100.',
    'frac.convert.word.hundredth': 'centesimo',
    'frac.convert.word.hundredth.meaning':
      'Una parte di 100 parti uguali. Il secondo posto dopo la virgola.',
    'frac.convert.word.period': 'periodo',
    'frac.convert.word.period.meaning': 'Cifre che si ripetono senza fine. Ricevono un trattino.',
    'frac.convert.word.rounded': 'arrotondato',
    'frac.convert.word.rounded.meaning': 'Non esatto, ma circa uguale. Il segno è ≈.',
    'frac.convert.use.everyday': 'Vita quotidiana',
    'frac.convert.use.sale':
      'Una giacca costa 80 franchi. Durante i saldi c’è uno sconto del {pct}. Il {pct} è {f} del prezzo: risparmi 20 franchi. Su un altro cartellino c’è scritto «metà prezzo»: è {half}, cioè il {fifty}, uno sconto più grande.',
    'frac.convert.use.rain':
      'L’app meteo indica una probabilità di pioggia del {pct}. Vuol dire: in 30 giorni simili su 100 piove, cioè in {f} dei giorni. Come numero decimale: {x}.',
    'frac.convert.use.saline.who': 'Operatrice sociosanitaria AFC',
    'frac.convert.use.saline':
      'Una soluzione fisiologica per infusioni contiene lo {pct} di sale. Sono {f}: in 1000 millilitri di soluzione ci sono 9 grammi di sale.',
    'frac.convert.use.saline.slider': 'Soluzione in millilitri',
    'frac.convert.use.saline.salt': 'Sale contenuto',
    'frac.convert.use.milk.who': 'Tecnologo del latte AFC',
    'frac.convert.use.milk':
      'Il latte intero contiene il {pct} di grassi. Sono {f} o {x}: in 1000 chilogrammi di latte ci sono 35 chilogrammi di grassi. Così il caseificio calcola quanta panna e quanto burro può produrre.',
    'frac.convert.use.milk.slider': 'Latte in chilogrammi',
    'frac.convert.use.milk.fat': 'Grassi contenuti',
  },
  en: {
    'pct.idea.step.result-frac': 'So {pct} is {f}.',

    'frac.to-dec.repeating': '{start}{bare, select, yes { point} other {}} {digits} recurring',
    'frac.to-dec.equals': '{f} equals {rep}',
    'frac.to-dec.approx': '{x} is approximately {r}',
    'frac.to-dec.prompt.exact': 'Write {f} as a decimal.',
    'frac.to-dec.prompt.round':
      'Write {f} as a decimal, rounded to the nearest {unit, select, tenths {tenth} hundredths {hundredth} other {thousandth}}.',
    'frac.to-dec.prompt.choice': 'Which decimal is exactly equal to {f}?',
    'frac.to-dec.step.whole': 'Split into wholes and a fraction: {eq}.',
    'frac.to-dec.step.no-power':
      'The denominator {d} cannot be expanded to 10, 100 or 1000. So divide: {expr}.',
    'frac.to-dec.step.repeat':
      'In the division the remainder {r} keeps coming back. So the digit {digits} repeats for ever. We write a bar over it: {eq}.',
    'frac.to-dec.step.round':
      'Round to the nearest {unit, select, tenths {tenth} hundredths {hundredth} other {thousandth}}: the next digit is {next}, so round {dir, select, up {up} other {down}}. {approx}.',
    'frac.to-dec.step.exact':
      'Only {rep} is exactly equal. {cut} stops after two places, so it is only approximately equal.',
    'frac.to-dec.step.reduce-first': 'Reduce first: {eq}.',
    'frac.to-dec.step.expand': 'We have {prod}. So expand by {k}: {eq}.',
    'frac.to-dec.step.place':
      '{f} is {unit, select, tenths {{m, plural, one {# tenth} other {# tenths}}} hundredths {{m, plural, one {# hundredth} other {# hundredths}}} other {{m, plural, one {# thousandth} other {# thousandths}}}}. The last digit goes in the {unit, select, tenths {first} hundredths {second} other {third}} place after the point: {eq}.',
    'frac.to-dec.step.check-divide': 'Check with division: {eq}.',
    'frac.to-dec.step.add-whole': 'Add the wholes: {eq}.',
    'frac.to-dec.hint.divide': 'A fraction is a division. Work out {expr}.',
    'frac.to-dec.hint.round':
      'Work out one place more than you need. Then round to the nearest {unit, select, tenths {tenth} hundredths {hundredth} other {thousandth}}.',
    'frac.to-dec.hint.period': 'If a remainder comes back in the division, the digits repeat too.',
    'frac.to-dec.hint.whole': 'Split first: {eq}.',
    'frac.to-dec.hint.reduce-first':
      'Reduce first. Then the denominator can be expanded to 10, 100 or 1000.',
    'frac.to-dec.hint.expand': 'What do you multiply {d} by to get 10, 100 or 1000?',
    'frac.to-dec.hint.target': 'We have {eq}. Expand by this number.',
    'frac.to-dec.hint.unit':
      'The denominator is {d}. So these are {unit, select, tenths {tenths} hundredths {hundredths} other {thousandths}}.',
    'frac.to-dec.hint.places':
      'After the point come the tenths first, then the hundredths, then the thousandths.',
    'frac.to-dec.feedback.digits-joined':
      'The fraction bar is not a decimal point. {f} means {expr}.',
    'frac.to-dec.feedback.unit-den-choice':
      'The digits of the denominator after the point give a different fraction: {ten}. For {f}, divide 1 by the denominator: {rep}.',
    'frac.to-dec.feedback.unit-den-digits':
      'The digits of the denominator after the point give {wrong}, which is a different value. Expand {f} to 10, 100 or 1000: {eq}.',
    'frac.to-dec.feedback.zeros-ignored':
      'Watch the places: {f} is about {unit, select, tenths {tenths} hundredths {hundredths} other {thousandths}}. The last digit goes in the {unit, select, tenths {first} hundredths {second} other {third}} place after the point, with zeros in front: {eq}.',
    'frac.to-dec.feedback.cut-off-choice':
      '{cut} stops after two places. But for {f} the division goes on for ever: {rep}.',
    'frac.to-dec.feedback.cut-off':
      'You cut the digits off. To round, look at the next digit: it is {next}, so round up. {approx}.',
    'frac.to-dec.lesson.hundredths':
      'Expand the fraction to hundredths. We have {prod}, so expand by 25: {eq}. 75 hundredths are written as 7 tenths and 5 hundredths after the point.',
    'frac.to-dec.lesson.divide':
      'A fraction is a division: {eq}. That always works. With thirds the division never stops, because the remainder keeps coming back: {third}.',
    'dec.to-frac.prompt.repeating': 'Which fraction is exactly equal to {rep}?',
    'dec.to-frac.prompt.rounded': 'Which fraction, rounded to the nearest hundredth, gives {r}?',
    'dec.to-frac.prompt.any': 'Write {x} as a fraction.',
    'dec.to-frac.prompt.reduced': 'Write {x} as a fraction in lowest terms.',
    'dec.to-frac.prompt.mixed': 'Write {x} as a mixed number in lowest terms.',
    'dec.to-frac.step.known': 'Work out the division {expr}: {eq}.',
    'dec.to-frac.step.rounded': 'Rounded to the nearest hundredth: {approx}.',
    'dec.to-frac.step.answer': 'The fraction is {f}.',
    'dec.to-frac.step.place':
      'The last digit of {x} is in the {unit, select, tenths {tenths} hundredths {hundredths} other {thousandths}} place: {eq}.',
    'dec.to-frac.step.reduce': 'Reduce: {eq}.',
    'dec.to-frac.hint.divide':
      'A fraction is a division. Work out the fractions on offer and compare.',
    'dec.to-frac.hint.thirds': 'Remember: {eq}.',
    'dec.to-frac.hint.last':
      'Look at the last digit after the point: is it in the tenths, hundredths or thousandths place? That gives the denominator.',
    'dec.to-frac.hint.read-whole':
      'Read the number: {x} is {w, plural, one {# whole} other {# wholes}} and {unit, select, tenths {{D, plural, one {# tenth} other {# tenths}}} hundredths {{D, plural, one {# hundredth} other {# hundredths}}} other {{D, plural, one {# thousandth} other {# thousandths}}}}.',
    'dec.to-frac.hint.read':
      'Read the number: {x} is {unit, select, tenths {{D, plural, one {# tenth} other {# tenths}}} hundredths {{D, plural, one {# hundredth} other {# hundredths}}} other {{D, plural, one {# thousandth} other {# thousandths}}}}.',
    'dec.to-frac.hint.reduce': 'Then reduce the fraction as far as you can.',
    'dec.to-frac.feedback.digits-as-den-choice':
      '{wrong} is much smaller than {x}. The digits after the point do not go in the denominator.',
    'dec.to-frac.feedback.zeros-ignored':
      'The zeros after the point count. The last digit of {x} is in the {unit, select, tenths {tenths} hundredths {hundredths} other {thousandths}} place: that gives the denominator.',
    'dec.to-frac.feedback.digits-as-den':
      '{wrong} is a different value. The digits after the point give the numerator, not the denominator: {x} is {unit, select, tenths {{D, plural, one {# tenth} other {# tenths}}} hundredths {{D, plural, one {# hundredth} other {# hundredths}}} other {{D, plural, one {# thousandth} other {# thousandths}}}}.',
    'dec.to-frac.feedback.whole-dropped':
      'Do not forget the wholes: {x} is more than {w}. Write the wholes in front of the fraction.',
    'dec.to-frac.lesson.places':
      'Read the number: {x} is 35 hundredths. So the last place gives the denominator 100. Then reduce: {eq}.',
    'pct.idea.percent': '{p}%',
    'pct.idea.percent.spoken': '{p} percent',
    'pct.idea.prompt.to-dec': 'Write {pct} as a decimal.',
    'pct.idea.prompt.to-frac': 'Write {pct} as a fraction in lowest terms.',
    'pct.idea.prompt.to-pct': 'What percent is {x}?',
    'pct.idea.prompt.to-pct-round': 'What percent is {x}? Round to one decimal place.',
    'pct.idea.prompt.largest': 'Which value is the largest?',
    'pct.idea.step.item': '{x} is {pct}.',
    'pct.idea.step.largest': 'The largest is {x}.',
    'pct.idea.step.hundredths': 'Percent means hundredths: {pct} is {h}.',
    'pct.idea.step.divide': 'Divide by 100: {eq}.',
    'pct.idea.step.result-dec': 'So {pct} is {x}.',
    'pct.idea.step.times': 'Multiply by 100: {eq}.',
    'pct.idea.step.result-pct': 'So {x} is {pct}.',
    'pct.idea.step.reduce': 'Reduce: {eq}.',
    'pct.idea.step.expand': 'Expand to hundredths: {eq}.',
    'pct.idea.step.to-dec': 'Write the fraction as a decimal: {eq}.',
    'pct.idea.step.to-dec-round': 'Divide and round to the nearest thousandth: {approx}.',
    'pct.idea.step.result-approx': 'So {x} is about {pct}.',
    'pct.idea.hint.same-form': 'Write all the values the same way, for example all as percent.',
    'pct.idea.hint.hundredths': '1% is one hundredth: {h} or {d}.',
    'pct.idea.hint.divide': 'Divide {p} by 100.',
    'pct.idea.hint.times': 'Multiply {x} by 100.',
    'pct.idea.hint.over100': 'Write it as hundredths: {h}.',
    'pct.idea.hint.reduce': 'Then reduce as far as you can.',
    'pct.idea.hint.via-decimal':
      'Divide the numerator by the denominator, to three decimal places.',
    'pct.idea.hint.round': 'Multiply by 100 and round to one decimal place.',
    'pct.idea.hint.expand':
      'Expand the fraction to hundredths. If that does not work, divide the numerator by the denominator.',
    'pct.idea.feedback.one-place-dec':
      'Percent are hundredths, not tenths. For {pct}, divide by 100, not by 10.',
    'pct.idea.feedback.one-place-pct':
      'Percent are hundredths, not tenths. Multiply by 100, not by 10: {eq}.',
    'pct.idea.feedback.sign-only-dec':
      'The sign % means “hundredths”. Without the sign, the value becomes 100 times as large. For {pct}, divide the number by 100.',
    'pct.idea.feedback.sign-only-pct':
      'Just adding the sign % is not enough: percent count hundredths. Multiply {x} by 100.',
    'pct.idea.feedback.decimal-digits':
      'The digits after the point are not simply the percent. Multiply by 100: {eq}.',
    'pct.idea.lesson.hundredths':
      'The whole hundred square is {whole}. Each small square is one hundredth, so {one}. Shade a quarter: 25 squares, that is {pct}. We have {eq}.',
    'frac.convert.summary.to-dec': 'Fraction to decimal',
    'frac.convert.summary.to-dec-rule':
      'Expand to 10, 100 or 1000. Or divide the numerator by the denominator: that always works.',
    'frac.convert.summary.repeating': 'Repeating decimals',
    'frac.convert.summary.repeating-rule':
      'With thirds and sixths the division never ends. The digits that repeat get a bar: the repeating part.',
    'frac.convert.summary.rounded': 'A rounded value is not exactly equal: {approx}.',
    'frac.convert.summary.to-frac': 'Decimal to fraction',
    'frac.convert.summary.to-frac-rule':
      'The last place after the point gives the denominator: tenths, hundredths or thousandths. Then reduce.',
    'frac.convert.summary.percent': 'Percent',
    'frac.convert.summary.percent-rule': 'Percent means hundredths. 100% is the whole.',
    'frac.convert.summary.percent-picture': 'A quarter of the hundred square: 25 of 100 squares.',
    'frac.convert.summary.benchmarks': 'These values are worth remembering.',
    'frac.convert.word.decimal': 'decimal',
    'frac.convert.word.decimal.meaning': 'A number with digits after the point, for example 0.75.',
    'frac.convert.word.percent': 'percent',
    'frac.convert.word.percent.meaning': 'Hundredths: 25 percent is 25 out of 100.',
    'frac.convert.word.hundredth': 'hundredth',
    'frac.convert.word.hundredth.meaning':
      'One of 100 equal parts. The second place after the point.',
    'frac.convert.word.period': 'repeating part',
    'frac.convert.word.period.meaning': 'Digits that repeat for ever. They get a bar.',
    'frac.convert.word.rounded': 'rounded',
    'frac.convert.word.rounded.meaning': 'Not exact, but approximately equal. The sign is ≈.',
    'frac.convert.use.everyday': 'Everyday life',
    'frac.convert.use.sale':
      'A jacket costs 80 francs. In the sale there is {pct} off. {pct} is {f} of the price: you save 20 francs. Another sign says “half price”: that is {half}, so {fifty}, a bigger discount.',
    'frac.convert.use.rain':
      'The weather app shows a {pct} chance of rain. That means: on 30 of 100 days like this, it rains, so on {f} of the days. As a decimal: {x}.',
    'frac.convert.use.saline.who': 'Healthcare assistant (EFZ)',
    'frac.convert.use.saline':
      'A saline solution for drips contains {pct} salt. That is {f}: 1000 millilitres of solution contain 9 grams of salt.',
    'frac.convert.use.saline.slider': 'Solution in millilitres',
    'frac.convert.use.saline.salt': 'Salt in it',
    'frac.convert.use.milk.who': 'Dairy technologist (EFZ)',
    'frac.convert.use.milk':
      'Whole milk contains {pct} fat. That is {f} or {x}: 1000 kilograms of milk contain 35 kilograms of fat. The dairy uses this to work out how much cream and butter it can make.',
    'frac.convert.use.milk.slider': 'Milk in kilograms',
    'frac.convert.use.milk.fat': 'Fat in it',
  },
  rm: {
    'pct.idea.step.result-frac': '{pct} èn pia {f}.',

    'frac.to-dec.repeating': '{start}{bare, select, yes { comma} other {}} perioda {digits}',
    'frac.to-dec.equals': '{f} egual {rep}',
    'frac.to-dec.approx': '{x} circa egual {r}',
    'frac.to-dec.prompt.exact': 'Scriva {f} sco dumber decimal.',
    'frac.to-dec.prompt.round':
      'Scriva {f} sco dumber decimal, arrundà sin {unit, select, tenths {decimals} hundredths {tschientavels} other {millavels}}.',
    'frac.to-dec.prompt.choice': 'Tge dumber decimal è exactamain egual a {f}?',
    'frac.to-dec.step.whole': 'Parta en entirs ed ina fracziun: {eq}.',
    'frac.to-dec.step.no-power':
      'Il numnader {d} na sa lascha betg extender sin 10, 100 u 1000. Perquai dividescha: {expr}.',
    'frac.to-dec.step.repeat':
      'En la divisiun returna il rest {r} adina puspè. Perquai sa repeta la cifra {digits} senza fin. Ins scriva ina lingia survart: {eq}.',
    'frac.to-dec.step.round':
      'Arrunda sin {unit, select, tenths {decimals} hundredths {tschientavels} other {millavels}}: la proxima cifra è {next}, pia arrunda {dir, select, up {ensi} other {engiu}}. {approx}.',
    'frac.to-dec.step.exact':
      'Mo {rep} è exactamain egual. {cut} chala suenter dus posts ed è mo circa egual.',
    'frac.to-dec.step.reduce-first': 'Scursanescha l’emprim: {eq}.',
    'frac.to-dec.step.expand': 'I vala {prod}. Perquai extenda cun {k}: {eq}.',
    'frac.to-dec.step.place':
      '{f} èn {unit, select, tenths {{m, plural, one {# decimal} other {# decimals}}} hundredths {{m, plural, one {# tschientavel} other {# tschientavels}}} other {{m, plural, one {# millavel} other {# millavels}}}}. L’ultima cifra stat al {unit, select, tenths {emprim} hundredths {segund} other {terz}} post suenter il punct: {eq}.',
    'frac.to-dec.step.check-divide': 'Controlla cun la divisiun: {eq}.',
    'frac.to-dec.step.add-whole': 'Agiunta ils entirs: {eq}.',
    'frac.to-dec.hint.divide': 'Ina fracziun è ina divisiun. Quinta {expr}.',
    'frac.to-dec.hint.round':
      'Quinta in post dapli che necessari. Arrunda lura sin {unit, select, tenths {decimals} hundredths {tschientavels} other {millavels}}.',
    'frac.to-dec.hint.period': 'Sch’in rest returna en la divisiun, sa repetan er las cifras.',
    'frac.to-dec.hint.whole': 'Parta l’emprim: {eq}.',
    'frac.to-dec.hint.reduce-first':
      'Scursanescha l’emprim. Lura sa lascha il numnader extender sin 10, 100 u 1000.',
    'frac.to-dec.hint.expand': 'Cun tge dumber daventa {d} 10, 100 u 1000?',
    'frac.to-dec.hint.target': 'I vala {eq}. Extenda cun quest dumber.',
    'frac.to-dec.hint.unit':
      'Il numnader è {d}. I sa tracta pia da {unit, select, tenths {decimals} hundredths {tschientavels} other {millavels}}.',
    'frac.to-dec.hint.places':
      'Suenter il punct vegnan l’emprim ils decimals, lura ils tschientavels, lura ils millavels.',
    'frac.to-dec.feedback.digits-joined':
      'La lingia da fracziun n’è betg in punct decimal. {f} munta {expr}.',
    'frac.to-dec.feedback.unit-den-choice':
      'Las cifras dal numnader suenter il punct dattan in’autra fracziun: {ten}. Per {f} dividescha 1 tras il numnader: {rep}.',
    'frac.to-dec.feedback.unit-den-digits':
      'Las cifras dal numnader suenter il punct dattan {wrong}, e quai è in’autra valur. Extenda {f} sin 10, 100 u 1000: {eq}.',
    'frac.to-dec.feedback.zeros-ignored':
      'Fa attenziun als posts: tar {f} sa tracti da {unit, select, tenths {decimals} hundredths {tschientavels} other {millavels}}. L’ultima cifra stat al {unit, select, tenths {emprim} hundredths {segund} other {terz}} post suenter il punct, cun nullas davant: {eq}.',
    'frac.to-dec.feedback.cut-off-choice':
      '{cut} chala suenter dus posts. Per {f} cuntinuescha la divisiun dentant senza fin: {rep}.',
    'frac.to-dec.feedback.cut-off':
      'Ti has taglià giu las cifras. Per arrundar guarda la proxima cifra: quai è {next}, pia arrunda ensi. {approx}.',
    'frac.to-dec.lesson.hundredths':
      'Extenda la fracziun sin tschientavels. I vala {prod}, pia extenda cun 25: {eq}. 75 tschientavels sa scrivan sco 7 decimals e 5 tschientavels suenter il punct.',
    'frac.to-dec.lesson.divide':
      'Ina fracziun è ina divisiun: {eq}. Quai funcziuna adina. Tar ils terzs na chala la divisiun mai, perquai ch’il rest returna adina: {third}.',
    'dec.to-frac.prompt.repeating': 'Tge fracziun è exactamain egual a {rep}?',
    'dec.to-frac.prompt.rounded': 'Tge fracziun dat, arrundada sin tschientavels, {r}?',
    'dec.to-frac.prompt.any': 'Scriva {x} sco fracziun.',
    'dec.to-frac.prompt.reduced': 'Scriva {x} sco fracziun e scursanescha dal tuttafatg.',
    'dec.to-frac.prompt.mixed': 'Scriva {x} sco dumber maschadà e scursanescha dal tuttafatg.',
    'dec.to-frac.step.known': 'Quinta la divisiun {expr}: {eq}.',
    'dec.to-frac.step.rounded': 'Arrundà sin tschientavels: {approx}.',
    'dec.to-frac.step.answer': 'La fracziun tschertgada è {f}.',
    'dec.to-frac.step.place':
      'L’ultima cifra da {x} stat tar ils {unit, select, tenths {decimals} hundredths {tschientavels} other {millavels}}: {eq}.',
    'dec.to-frac.step.reduce': 'Scursanescha: {eq}.',
    'dec.to-frac.hint.divide':
      'Ina fracziun è ina divisiun. Quinta las fracziuns da la tscherna e cumpareglia.',
    'dec.to-frac.hint.thirds': 'Tegna endament: {eq}.',
    'dec.to-frac.hint.last':
      'Guarda l’ultima cifra suenter il punct: stat ella tar ils decimals, tschientavels u millavels? Quai dat il numnader.',
    'dec.to-frac.hint.read-whole':
      'Legia il dumber: {x} èn {w, plural, one {# entir} other {# entirs}} e {unit, select, tenths {{D, plural, one {# decimal} other {# decimals}}} hundredths {{D, plural, one {# tschientavel} other {# tschientavels}}} other {{D, plural, one {# millavel} other {# millavels}}}}.',
    'dec.to-frac.hint.read':
      'Legia il dumber: {x} èn {unit, select, tenths {{D, plural, one {# decimal} other {# decimals}}} hundredths {{D, plural, one {# tschientavel} other {# tschientavels}}} other {{D, plural, one {# millavel} other {# millavels}}}}.',
    'dec.to-frac.hint.reduce': 'Scursanescha lura la fracziun uschè lunsch sco pussaivel.',
    'dec.to-frac.feedback.digits-as-den-choice':
      '{wrong} è bler pli pitschen che {x}. Las cifras suenter il punct na van betg en il numnader.',
    'dec.to-frac.feedback.zeros-ignored':
      'Las nullas suenter il punct dumbran. L’ultima cifra da {x} stat tar ils {unit, select, tenths {decimals} hundredths {tschientavels} other {millavels}}: quai dat il numnader.',
    'dec.to-frac.feedback.digits-as-den':
      '{wrong} è in’autra valur. Las cifras suenter il punct dattan il dumbrader, betg il numnader: {x} èn {unit, select, tenths {{D, plural, one {# decimal} other {# decimals}}} hundredths {{D, plural, one {# tschientavel} other {# tschientavels}}} other {{D, plural, one {# millavel} other {# millavels}}}}.',
    'dec.to-frac.feedback.whole-dropped':
      'N’emblida betg ils entirs: {x} è pli grond che {w}. Scriva ils entirs davant la fracziun.',
    'dec.to-frac.lesson.places':
      'Legia il dumber: {x} èn 35 tschientavels. L’ultim post dat pia il numnader 100. Lura scursanir: {eq}.',
    'pct.idea.percent': `{p}${NNBSP}%`,
    'pct.idea.percent.spoken': '{p} pertschient',
    'pct.idea.prompt.to-dec': 'Scriva {pct} sco dumber decimal.',
    'pct.idea.prompt.to-frac': 'Scriva {pct} sco fracziun e scursanescha dal tuttafatg.',
    'pct.idea.prompt.to-pct': 'Quants pertschient èn {x}?',
    'pct.idea.prompt.to-pct-round': 'Quants pertschient èn {x}? Arrunda sin decimals.',
    'pct.idea.prompt.largest': 'Tge valur è la pli gronda?',
    'pct.idea.step.item': '{x} èn {pct}.',
    'pct.idea.step.largest': 'La pli gronda è {x}.',
    'pct.idea.step.hundredths': 'Pertschient munta tschientavels: {pct} èn {h}.',
    'pct.idea.step.divide': 'Dividescha tras 100: {eq}.',
    'pct.idea.step.result-dec': '{pct} èn pia {x}.',
    'pct.idea.step.times': 'Multiplitgescha cun 100: {eq}.',
    'pct.idea.step.result-pct': '{x} èn pia {pct}.',
    'pct.idea.step.reduce': 'Scursanescha: {eq}.',
    'pct.idea.step.expand': 'Extenda sin tschientavels: {eq}.',
    'pct.idea.step.to-dec': 'Scriva la fracziun sco dumber decimal: {eq}.',
    'pct.idea.step.to-dec-round': 'Dividescha ed arrunda sin millavels: {approx}.',
    'pct.idea.step.result-approx': '{x} èn pia circa {pct}.',
    'pct.idea.hint.same-form':
      'Scriva tut las valurs a la medema moda, per exempel tut en pertschient.',
    'pct.idea.hint.hundredths': `1${NNBSP}% è in tschientavel: {h} u {d}.`,
    'pct.idea.hint.divide': 'Dividescha {p} tras 100.',
    'pct.idea.hint.times': 'Multiplitgescha {x} cun 100.',
    'pct.idea.hint.over100': 'Scriva sco tschientavels: {h}.',
    'pct.idea.hint.reduce': 'Scursanescha lura uschè lunsch sco pussaivel.',
    'pct.idea.hint.via-decimal':
      'Dividescha il dumbrader tras il numnader, fin trais posts suenter il punct.',
    'pct.idea.hint.round': 'Multiplitgescha cun 100 ed arrunda sin decimals.',
    'pct.idea.hint.expand':
      'Extenda la fracziun sin tschientavels. Sche quai na va betg, dividescha il dumbrader tras il numnader.',
    'pct.idea.feedback.one-place-dec':
      'Pertschient èn tschientavels, betg decimals. Per {pct} dividescha tras 100, betg tras 10.',
    'pct.idea.feedback.one-place-pct':
      'Pertschient èn tschientavels, betg decimals. Multiplitgescha cun 100, betg cun 10: {eq}.',
    'pct.idea.feedback.sign-only-dec':
      'Il segn % munta «tschientavels». Senza il segn daventa la valur 100 giadas pli gronda. Per {pct} dividescha il dumber tras 100.',
    'pct.idea.feedback.sign-only-pct':
      'Mo agiuntar il segn % na tanscha betg: pertschient dumbran tschientavels. Multiplitgescha {x} cun 100.',
    'pct.idea.feedback.decimal-digits':
      'Las cifras suenter il punct n’èn betg simplamain ils pertschient. Multiplitgescha cun 100: {eq}.',
    'pct.idea.lesson.hundredths':
      'L’entir champ da tschient èn {whole}. Mintga quadrat pitschen è in tschientavel, pia {one}. Colurescha in quart: 25 quadrats, quai èn {pct}. I vala {eq}.',
    'frac.convert.summary.to-dec': 'Fracziun sco dumber decimal',
    'frac.convert.summary.to-dec-rule':
      'Extenda sin 10, 100 u 1000. U dividescha il dumbrader tras il numnader: quai funcziuna adina.',
    'frac.convert.summary.repeating': 'Dumbers decimals periodics',
    'frac.convert.summary.repeating-rule':
      'Tar terzs e sisavels na chala la divisiun mai. Las cifras che sa repetan survegnan ina lingia: la perioda.',
    'frac.convert.summary.rounded': 'Ina valur arrundada n’è betg exactamain eguala: {approx}.',
    'frac.convert.summary.to-frac': 'Dumber decimal sco fracziun',
    'frac.convert.summary.to-frac-rule':
      'L’ultim post suenter il punct dat il numnader: decimals, tschientavels u millavels. Lura scursanir.',
    'frac.convert.summary.percent': 'Pertschient',
    'frac.convert.summary.percent-rule': `Pertschient munta tschientavels. 100${NNBSP}% èn l’entir.`,
    'frac.convert.summary.percent-picture': 'In quart dal champ da tschient: 25 da 100 quadrats.',
    'frac.convert.summary.benchmarks': 'Questas valurs valan la paina da tegnair endament.',
    'frac.convert.word.decimal': 'dumber decimal',
    'frac.convert.word.decimal.meaning': 'In dumber cun cifras suenter il punct, per exempel 0.75.',
    'frac.convert.word.percent': 'pertschient',
    'frac.convert.word.percent.meaning': 'Tschientavels: 25 pertschient èn 25 da 100.',
    'frac.convert.word.hundredth': 'tschientavel',
    'frac.convert.word.hundredth.meaning':
      'Ina part da 100 parts tuttina grondas. Il segund post suenter il punct.',
    'frac.convert.word.period': 'perioda',
    'frac.convert.word.period.meaning':
      'Cifras che sa repetan senza fin. Ellas survegnan ina lingia.',
    'frac.convert.word.rounded': 'arrundà',
    'frac.convert.word.rounded.meaning': 'Betg exact, mabain circa egual. Il segn è ≈.',
    'frac.convert.use.everyday': 'Vita da mintgadi',
    'frac.convert.use.sale':
      'Ina giacca custa 80 francs. En la liquidaziun datti {pct} rabat. {pct} èn {f} dal pretsch: ti spargnas 20 francs. Sin in’autra etichetta stat «mez pretsch»: quai è {half}, pia {fifty}, in rabat pli grond.',
    'frac.convert.use.rain':
      'L’app da l’aura mussa in privel da plievgia da {pct}. Quai munta: en 30 da 100 dis sumegliants plova i, pia en {f} dals dis. Sco dumber decimal: {x}.',
    'frac.convert.use.saline.who': 'Spezialista da sanadad EFZ',
    'frac.convert.use.saline':
      'Ina soluziun da sal per infusiuns cuntegna {pct} sal. Quai èn {f}: en 1000 millilitras soluziun èn 9 grams sal.',
    'frac.convert.use.saline.slider': 'Soluziun en millilitras',
    'frac.convert.use.saline.salt': 'Sal en quella',
    'frac.convert.use.milk.who': 'Tecnolog da latg EFZ',
    'frac.convert.use.milk':
      'Il latg entir cuntegna {pct} grass. Quai èn {f} u {x}: en 1000 kilograms latg èn 35 kilograms grass. Uschia quinta la latgaria quant groma e paintg ch’ella po producir.',
    'frac.convert.use.milk.slider': 'Latg en kilograms',
    'frac.convert.use.milk.fat': 'Grass en quel',
  },
}
