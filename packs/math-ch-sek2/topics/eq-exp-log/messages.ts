/**
 * Messages of eq.exp-log (vocabulary: theory.md section 9). German says
 * "Hochzahl" for the exponent and "Numerus" for the argument of a logarithm,
 * as in alg-powers-logs. fr-CH says argument, it-CH argomento and rm
 * numerus. Romansh is AI-written and goes to the native review (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'eq.exp-log.sp.approx': 'ungefähr',
    'eq.exp-log.sp.greater': '{a} grösser als {b}',
    'eq.exp-log.sp.ln': 'natürlicher Logarithmus von {a}',
    'eq.exp-log.sp.log': 'Logarithmus zur Basis {b} von {a}',
    'eq.exp-log.sp.log10': 'Zehnerlogarithmus von {a}',
    'eq.exp-log.sp.power': '{b} hoch {e}',
    'eq.exp-log.set.letter': 'L',
    'eq.exp-log.set.read':
      '{size, select, none {L ist die leere Menge} one {L enthält nur {a}} other {L enthält {a} und {b}}}',
    'eq.exp-log.step.set': 'Die Lösungsmenge ist {set}.',

    'eq.exp.same-base.prompt.solve': 'Löse ohne Taschenrechner: {eq}',
    'eq.exp.same-base.prompt.fraction': 'Löse ohne Taschenrechner und gib x als Bruch an: {eq}',
    'eq.exp.same-base.prompt.set': 'Löse die Gleichung {eq}. Welche Lösungsmenge stimmt?',
    'eq.exp.same-base.step.as-power': 'Schreibe die Zahl rechts als Potenz von {b}: {eq}',
    'eq.exp.same-base.step.as-power-reciprocal':
      'Ein Kehrwert heisst negative Hochzahl. Schreibe die Zahl rechts als Potenz von {b}: {eq}',
    'eq.exp.same-base.step.compare':
      '{eq}: Die Basis ist gleich, also sind auch die Hochzahlen gleich. {lin}',
    'eq.exp.same-base.step.solve': 'Löse nach x auf: {eq}',
    'eq.exp.same-base.step.common-base':
      'Schreibe beide Seiten mit der gemeinsamen Basis {g}: {eq1} und {eq2}.',
    'eq.exp.same-base.step.power-of-power':
      'Potenz einer Potenz: Die Hochzahlen werden multipliziert. {eq}',
    'eq.exp.same-base.step.both-base':
      'Schreibe beide Basen als Potenz von {g}. Die ganze Hochzahl kommt in die Klammer: {eq}',
    'eq.exp.same-base.step.brackets':
      'Die Basis ist gleich, also sind die Hochzahlen gleich. Klammern auflösen: {eq}',
    'eq.exp.same-base.step.collect': 'Bringe alle x auf die linke Seite: {eq}',
    'eq.exp.same-base.step.quadratic':
      'Bringe alles auf eine Seite: {eq}. Zerlegen: {factored}, also x = {a} oder x = {b}.',
    'eq.exp.same-base.hint.idea':
      'Schreibe beide Seiten als Potenz mit derselben Basis. Dann müssen die Hochzahlen gleich sein.',
    'eq.exp.same-base.hint.count':
      'Multipliziere {b} so lange mit sich selbst, bis die Zahl rechts erreicht ist. Zähle die Faktoren.',
    'eq.exp.same-base.hint.reciprocal':
      'Eine Zahl unter 1 ist eine Potenz von {b} mit negativer Hochzahl: Ein Kehrwert heisst Minus in der Hochzahl.',
    'eq.exp.same-base.hint.common':
      'Die Zahl rechts ist keine Potenz von {b}. Schreibe {b} und die Zahl rechts als Potenzen von {g}.',
    'eq.exp.same-base.hint.power-of-power':
      'Bei einer Potenz einer Potenz werden die Hochzahlen multipliziert. Vergleiche danach die Hochzahlen.',
    'eq.exp.same-base.hint.common-both': 'Schreibe beide Basen als Potenz von {g}.',
    'eq.exp.same-base.hint.brackets':
      'Die ganze alte Hochzahl wird mit der neuen Hochzahl multipliziert. Setze sie in Klammern, auch die Zahl ohne x.',
    'eq.exp.same-base.hint.quadratic':
      'Die Hochzahlen sind gleich: Das gibt eine quadratische Gleichung. Bringe alles auf eine Seite und zerlege.',
    'eq.exp.same-base.feedback.divide-values':
      'Eine Hochzahl ist kein Faktor, darum teilst du nicht durch {b}. Frage: {b} hoch wie viel ergibt die Zahl rechts?',
    'eq.exp.same-base.feedback.exponent-of-value-only':
      'Auch die Basis links muss eine Potenz von {g} werden: {eq}. Vergleiche erst dann die Hochzahlen.',
    'eq.exp.same-base.feedback.bracket-dropped':
      'Die ganze Hochzahl gehört in Klammern. Bei einer Potenz einer Potenz wird die ganze Hochzahl multipliziert, auch die Zahl ohne x.',
    'eq.exp.same-base.feedback.sign-lost':
      'Achte auf das Vorzeichen: Eine Zahl unter 1 braucht eine negative Hochzahl.',
    'eq.exp.same-base.lesson.idea':
      '{eq1} fragt nach einer Hochzahl. 32 ist eine Potenz von 2, also {eq2}. Zwei Potenzen mit derselben Basis sind nur gleich, wenn die Hochzahlen gleich sind: x = 5.',
    'eq.exp.same-base.lesson.common':
      'Bei {eq1} ist 8 keine Potenz von 4. Beide sind aber Potenzen von 2: {eq2}. Also {lin}.',

    'eq.exp.log.prompt.exact': 'Löse {eq}. Gib x exakt an, zum Beispiel mit ln.',
    'eq.exp.log.prompt.round': 'Löse {eq} mit dem Taschenrechner. Runde x auf 2 Dezimalstellen.',
    'eq.exp.log.prompt.savings':
      'Auf einem Sparkonto liegen {k} Fr. Es gibt {p} % Zins pro Jahr. Nach wie vielen Jahren sind es {target} Fr.? Runde auf 2 Dezimalstellen.',
    'eq.exp.log.prompt.subst': 'Löse ohne Taschenrechner: {eq}',
    'eq.exp.log.unit.years': 'Jahre',
    'eq.exp.log.step.take-logs': 'Logarithmiere beide Seiten: {eq}',
    'eq.exp.log.step.take-logs-both':
      'Logarithmiere beide Seiten. Die Hochzahlen kommen als Faktoren nach vorn: {eq}',
    'eq.exp.log.step.bring-down': 'Die Hochzahl kommt als Faktor nach vorn: {eq}',
    'eq.exp.log.step.divide': 'Teile durch {b}: {eq}',
    'eq.exp.log.step.ln-e':
      'Logarithmiere mit ln: {eq}. ln ist der Logarithmus zur Basis e und hebt e hoch x auf: {lin}',
    'eq.exp.log.step.isolate': 'Stelle zuerst die Potenz allein: Teile durch {a}. {eq}',
    'eq.exp.log.step.savings-model':
      'Bei {p} % Zins wird das Guthaben jedes Jahr mit {b} multipliziert. Nach x Jahren: {eq}',
    'eq.exp.log.step.divide-exponent': 'Teile durch {b}: {eq}',
    'eq.exp.log.step.solve-linear': 'Löse die lineare Gleichung nach x auf: {eq}',
    'eq.exp.log.step.expand': 'Multipliziere rechts aus: {eq}',
    'eq.exp.log.step.collect-x':
      'Bringe alle Terme mit x nach links und klammere x aus: {eq}. Teile dann durch die Klammer.',
    'eq.exp.log.step.substitute': 'Setze {u}. Dann ist {sq}, und die Gleichung wird {eq}.',
    'eq.exp.log.step.u-roots': 'Zerlegen: {eq}, also u = {a} oder u = {b}.',
    'eq.exp.log.step.u-negative': '{eq} hat keine Lösung: Eine Potenz von {b} ist immer positiv.',
    'eq.exp.log.step.u-back': 'Es bleibt {eq}, und {pow}.',
    'eq.exp.log.hint.no-base':
      'Hier gibt es keine gemeinsame Basis. Logarithmiere beide Seiten, zum Beispiel mit ln.',
    'eq.exp.log.hint.bring-down':
      'Beim Logarithmus einer Potenz kommt die Hochzahl als Faktor nach vorn. Teile dann durch den Logarithmus der Basis.',
    'eq.exp.log.hint.ln-e': 'ln ist der Logarithmus zur Basis e: Er hebt e hoch x auf.',
    'eq.exp.log.hint.isolate':
      'Stelle zuerst die Potenz allein: Teile beide Seiten durch {a}. Erst dann logarithmierst du.',
    'eq.exp.log.hint.linear':
      'Nach dem Logarithmieren steht die ganze Hochzahl als Faktor vorn. Löse danach die lineare Gleichung nach x auf.',
    'eq.exp.log.hint.both-sides':
      'Logarithmiere beide Seiten. Beide Hochzahlen kommen als Faktoren nach vorn.',
    'eq.exp.log.hint.collect-x':
      'Multipliziere aus, bringe alle Terme mit x auf eine Seite und klammere x aus.',
    'eq.exp.log.hint.square': 'Die grössere Potenz ist ein Quadrat: {eq}',
    'eq.exp.log.hint.substitute':
      'Setze {u}. Dann hast du eine quadratische Gleichung für u. Eine Potenz ist nie negativ.',
    'eq.exp.log.feedback.coefficient-into-base':
      'Zuerst die Potenz, dann mal: In {left} gehört nur die Basis zur Potenz. Teile zuerst durch {a}.',
    'eq.exp.log.feedback.coefficient-subtracted':
      'Der Faktor {a} ist mit der Potenz multipliziert. Du bringst ihn mit Teilen weg, nicht mit Subtrahieren.',
    'eq.exp.log.feedback.quotient-merged':
      'Ein Bruch aus zwei Logarithmen ist nicht der Logarithmus eines Bruchs. Rechne den Logarithmus der Zahl durch den Logarithmus der Basis.',
    'eq.exp.log.feedback.exponent-not-solved':
      'Das ist der Wert der ganzen Hochzahl {lin}. Löse noch nach x auf.',
    'eq.exp.log.lesson.no-base':
      '{eq} hat keine schöne Hochzahl: {low} und {high}. x liegt also zwischen 3 und 4.',
    'eq.exp.log.lesson.bring-down':
      'Der Logarithmus macht aus einer Hochzahl einen Faktor. Logarithmiere beide Seiten und teile: {eq}',
    'eq.exp.log.lesson.check': 'Probe: {eq}. Runde erst am Schluss.',
    'eq.exp.log.lesson.table':
      'Die Zweierpotenzen in einer Reihe: {row}. 10 liegt zwischen 8 und 16, also liegt x bei {eq} zwischen 3 und 4.',
    'eq.exp.log.lesson.nesting':
      'Probiere Dezimalzahlen: {a} ist zu klein, {b} zu gross. x liegt zwischen 3.3 und 3.4.',
    'eq.exp.log.lesson.exact':
      'So geht es schneller und genau: Der Logarithmus holt die Hochzahl nach vorn. {eq}',

    'eq.log.prompt.solve': 'Löse die Gleichung {eq}.',
    'eq.log.prompt.valid': 'Löse {eq}. Die Gleichung hat genau eine Lösung. Mache die Probe.',
    'eq.log.prompt.round': 'Löse {eq}. Runde x auf 2 Dezimalstellen.',
    'eq.log.prompt.set': 'Löse {eq}. Welche Lösungsmenge stimmt?',
    'eq.log.step.definition': '{eq1} heisst {eq2}.',
    'eq.log.step.calculate': 'Rechne: {eq}',
    'eq.log.step.linear': 'Löse nach x auf: {eq}',
    'eq.log.step.check': 'Probe: {eq}.',
    'eq.log.step.equal':
      'Zwei Logarithmen zur gleichen Basis sind nur gleich, wenn die Numeri gleich sind: {eq}',
    'eq.log.step.check-numerus': 'Probe: Für x = {x} sind beide Numeri {u}, also positiv.',
    'eq.log.step.domain':
      'Zuerst die Definitionsmenge: Jeder Numerus muss positiv sein. Das gilt für {cond}.',
    'eq.log.step.domain-square':
      'Zuerst die Definitionsmenge: Der Numerus muss positiv sein, also {cond}.',
    'eq.log.step.product':
      'Produktgesetz: Die Summe der Logarithmen ist der Logarithmus des Produkts. {eq}',
    'eq.log.step.quadratic':
      'Ausmultiplizieren und ordnen: {eq}. Die Lösungen dieser Gleichung sind {a} und {b}.',
    'eq.log.step.false':
      'Prüfe die Definitionsmenge: Für x = {x} ist {u}, kein positiver Numerus. {x} ist eine Scheinlösung.',
    'eq.log.step.power': 'Potenzgesetz: Der Faktor 2 wird zur Hochzahl im Numerus. {eq}',
    'eq.log.step.factor': 'Ausklammern: {eq}, also x = {a} oder x = {b}.',
    'eq.log.step.false-zero':
      'x = 0 liegt nicht in der Definitionsmenge, denn vom Logarithmus von 0 gibt es keinen Wert. 0 ist eine Scheinlösung.',
    'eq.log.step.square': '{eq}, also x = {a} oder x = {b}.',
    'eq.log.step.both-valid':
      'Probe mit der negativen Lösung: {eq} ist positiv. Beide Lösungen liegen in der Definitionsmenge.',
    'eq.log.hint.definition':
      'Ein Logarithmus ist eine Hochzahl: Der Logarithmus zur Basis b von u ist k heisst u = b hoch k.',
    'eq.log.hint.power': 'Rechne zuerst {eq} aus.',
    'eq.log.hint.equal':
      'Haben zwei Logarithmen mit derselben Basis den gleichen Wert, sind ihre Numeri gleich.',
    'eq.log.hint.product':
      'Fasse die Summe mit dem Produktgesetz zu einem einzigen Logarithmus zusammen.',
    'eq.log.hint.power-law':
      'Schreibe 2 mal den Logarithmus von x als einen Logarithmus: Die 2 wird zur Hochzahl.',
    'eq.log.hint.gate':
      'Nur positive Zahlen dürfen in einen Logarithmus. Setze jede Lösung am Schluss in jeden Numerus ein.',
    'eq.log.hint.negative':
      'Setze jede Lösung in den Numerus ein. Auch eine negative Zahl kann eine Lösung sein.',
    'eq.log.feedback.log-dropped':
      'Das log darfst du nicht einfach weglassen. Der Logarithmus zur Basis b von u ist k heisst u = b hoch k.',
    'eq.log.feedback.base-times': 'Hier gehört eine Potenz hin, kein Produkt: {eq}, aber {wrong}.',
    'eq.log.feedback.sum-merged':
      'Eine Summe von Logarithmen ist der Logarithmus des Produkts, nicht der Summe.',
    'eq.log.feedback.false-solution-kept':
      '{x} liegt nicht in der Definitionsmenge: Der Numerus {u} wäre {v}. Das ist eine Scheinlösung.',
    'eq.log.feedback.negative-dropped':
      'Auch die negative Zahl ist eine Lösung. Prüfe den Numerus, nicht das Vorzeichen von x: {eq} ist positiv.',
    'eq.log.lesson.gate':
      'In einen Logarithmus dürfen nur positive Zahlen. Schreibe vor dem Rechnen auf, welche x durch dieses Tor dürfen. Nach dem Rechnen schickst du jede Lösung noch einmal hindurch.',
    'eq.log.lesson.steps':
      'So gehst du vor: Definitionsmenge bestimmen, auf einen Logarithmus bringen, den Logarithmus mit der Definition auflösen, die Gleichung lösen, jede Lösung prüfen.',
    'eq.log.lesson.why':
      'Das Produktgesetz gilt nur für positive Numeri. Darum kann beim Zusammenfassen eine Scheinlösung entstehen: {eq} hat die Lösungen 5 und −2, aber nur 5 besteht die Probe.',

    'eq.exp-log.summary.h-same': 'Gleiche Basis',
    'eq.exp-log.summary.same':
      'Zwei Potenzen mit derselben Basis sind nur gleich, wenn die Hochzahlen gleich sind. Suche eine gemeinsame Basis und vergleiche die Hochzahlen.',
    'eq.exp-log.summary.h-log': 'Logarithmieren',
    'eq.exp-log.summary.log':
      'Gibt es keine gemeinsame Basis, logarithmierst du beide Seiten. Die Hochzahl kommt als Faktor nach vorn.',
    'eq.exp-log.summary.isolate':
      'Stelle zuerst die Potenz allein, dann logarithmiere. Runde erst am Schluss. Eine Potenz ist immer positiv: bˣ = c hat für c ≤ 0 keine Lösung.',
    'eq.exp-log.summary.h-logeq': 'Logarithmusgleichungen',
    'eq.exp-log.summary.logeq':
      'Ein Logarithmus ist eine Hochzahl. Zwei Logarithmen zur gleichen Basis sind gleich, wenn die Numeri gleich sind.',
    'eq.exp-log.summary.gate':
      'Zuerst die Definitionsmenge: Jeder Numerus muss positiv sein. Am Schluss jede Lösung prüfen. Was nicht in der Definitionsmenge liegt, ist eine Scheinlösung.',
    'eq.exp-log.summary.word.exp': 'Exponentialgleichung',
    'eq.exp-log.summary.word.exp.meaning': 'Eine Gleichung mit der Unbekannten in der Hochzahl.',
    'eq.exp-log.summary.word.log': 'Logarithmusgleichung',
    'eq.exp-log.summary.word.log.meaning': 'Eine Gleichung mit der Unbekannten im Numerus.',
    'eq.exp-log.summary.word.take': 'logarithmieren',
    'eq.exp-log.summary.word.take.meaning':
      'Auf beide Seiten einer Gleichung log oder ln anwenden.',
    'eq.exp-log.summary.word.domain': 'Definitionsmenge',
    'eq.exp-log.summary.word.domain.meaning': 'Alle x, für die jeder Numerus positiv ist.',
    'eq.exp-log.summary.word.false': 'Scheinlösung',
    'eq.exp-log.summary.word.false.meaning':
      'Eine Lösung der umgeformten Gleichung, die nicht in der Definitionsmenge liegt.',

    'eq.exp-log.use.savings.who': 'Beim Sparen',
    'eq.exp-log.use.savings.said':
      'Wie lange dauert es, bis 8000 Fr. bei 1 % Zins auf 10’000 Fr. wachsen? Aus {start} folgt {eq}. Nach 23 Jahren ist das Ziel erreicht.',
    'eq.exp-log.use.savings.slider': 'Jahre',
    'eq.exp-log.use.savings.line': 'Guthaben',
    'eq.exp-log.use.bank.who': 'Eine Kauffrau EFZ in einer Bank',
    'eq.exp-log.use.bank.said':
      'Ein Kunde fragt: Wann hat sich mein Geld verdoppelt, wenn es zum Beispiel 8 % pro Jahr bringt? Aus {eq} folgt {n}, also etwa 9 Jahre. Die Faustregel «72 durch den Zinssatz» gibt dasselbe.',
    'eq.exp-log.use.lab.who': 'Eine Laborantin EFZ, Fachrichtung Chemie',
    'eq.exp-log.use.lab.said':
      'Sie misst pH 4.5 und braucht die Konzentration c der H⁺-Ionen in mol pro Liter. Aus pH = −log c folgt {eq}, also {c} mol/l.',
    'eq.exp-log.use.carbon.who': 'Eine Archäologin nach dem Studium',
    'eq.exp-log.use.carbon.said':
      'Sie bestimmt das Alter eines Holzstücks mit der C-14-Methode. Die Hälfte des C-14 zerfällt in 5730 Jahren. Sind noch 60 % da, gilt {eq}, also {t}. Das Holz ist etwa 4220 Jahre alt.',
  },
  'fr-CH': {
    'eq.exp-log.sp.approx': 'environ',
    'eq.exp-log.sp.greater': '{a} plus grand que {b}',
    'eq.exp-log.sp.ln': 'logarithme naturel de {a}',
    'eq.exp-log.sp.log': 'logarithme en base {b} de {a}',
    'eq.exp-log.sp.log10': 'logarithme décimal de {a}',
    'eq.exp-log.sp.power': '{b} puissance {e}',
    'eq.exp-log.set.letter': 'S',
    'eq.exp-log.set.read':
      '{size, select, none {S est l’ensemble vide} one {S contient seulement {a}} other {S contient {a} et {b}}}',
    'eq.exp-log.step.set': 'L’ensemble des solutions est {set}.',

    'eq.exp.same-base.prompt.solve': `Résous sans calculatrice${NBSP}: {eq}`,
    'eq.exp.same-base.prompt.fraction': `Résous sans calculatrice et donne x sous forme de fraction${NBSP}: {eq}`,
    'eq.exp.same-base.prompt.set': `Résous l’équation {eq}. Quel ensemble des solutions est juste${NNBSP}?`,
    'eq.exp.same-base.step.as-power': `Écris le nombre de droite comme puissance de {b}${NBSP}: {eq}`,
    'eq.exp.same-base.step.as-power-reciprocal': `Un inverse veut dire un exposant négatif. Écris le nombre de droite comme puissance de {b}${NBSP}: {eq}`,
    'eq.exp.same-base.step.compare': `{eq}${NBSP}: la base est la même, donc les exposants sont égaux aussi. {lin}`,
    'eq.exp.same-base.step.solve': `Résous pour x${NBSP}: {eq}`,
    'eq.exp.same-base.step.common-base': `Écris les deux membres avec la base commune {g}${NBSP}: {eq1} et {eq2}.`,
    'eq.exp.same-base.step.power-of-power': `Puissance d’une puissance${NBSP}: on multiplie les exposants. {eq}`,
    'eq.exp.same-base.step.both-base': `Écris les deux bases comme puissances de {g}. Tout l’exposant va dans la parenthèse${NBSP}: {eq}`,
    'eq.exp.same-base.step.brackets': `La base est la même, donc les exposants sont égaux. Développe les parenthèses${NBSP}: {eq}`,
    'eq.exp.same-base.step.collect': `Mets tous les x à gauche${NBSP}: {eq}`,
    'eq.exp.same-base.step.quadratic': `Mets tout d’un côté${NBSP}: {eq}. Factorise${NBSP}: {factored}, donc x = {a} ou x = {b}.`,
    'eq.exp.same-base.hint.idea':
      'Écris les deux membres comme puissances de la même base. Alors les exposants doivent être égaux.',
    'eq.exp.same-base.hint.count':
      'Multiplie {b} par lui-même jusqu’à atteindre le nombre de droite. Compte les facteurs.',
    'eq.exp.same-base.hint.reciprocal': `Un nombre plus petit que 1 est une puissance de {b} avec un exposant négatif${NBSP}: un inverse veut dire un moins dans l’exposant.`,
    'eq.exp.same-base.hint.common':
      'Le nombre de droite n’est pas une puissance de {b}. Écris {b} et le nombre de droite comme puissances de {g}.',
    'eq.exp.same-base.hint.power-of-power':
      'Pour une puissance d’une puissance, on multiplie les exposants. Compare ensuite les exposants.',
    'eq.exp.same-base.hint.common-both': 'Écris les deux bases comme puissances de {g}.',
    'eq.exp.same-base.hint.brackets':
      'Tout l’ancien exposant est multiplié par le nouvel exposant. Mets-le entre parenthèses, le nombre sans x aussi.',
    'eq.exp.same-base.hint.quadratic': `Les exposants sont égaux${NBSP}: cela donne une équation du second degré. Mets tout d’un côté et factorise.`,
    'eq.exp.same-base.feedback.divide-values': `Un exposant n’est pas un facteur, donc tu ne divises pas par {b}. Demande-toi${NBSP}: {b} puissance combien donne le nombre de droite${NNBSP}?`,
    'eq.exp.same-base.feedback.exponent-of-value-only': `La base de gauche doit aussi devenir une puissance de {g}${NBSP}: {eq}. Compare seulement ensuite les exposants.`,
    'eq.exp.same-base.feedback.bracket-dropped':
      'Tout l’exposant va entre parenthèses. Pour une puissance d’une puissance, on multiplie tout l’exposant, le nombre sans x aussi.',
    'eq.exp.same-base.feedback.sign-lost': `Attention au signe${NBSP}: un nombre plus petit que 1 a besoin d’un exposant négatif.`,
    'eq.exp.same-base.lesson.idea': `{eq1} demande un exposant. 32 est une puissance de 2, donc {eq2}. Deux puissances de même base ne sont égales que si les exposants sont égaux${NBSP}: x = 5.`,
    'eq.exp.same-base.lesson.common': `Dans {eq1}, 8 n’est pas une puissance de 4. Mais les deux sont des puissances de 2${NBSP}: {eq2}. Donc {lin}.`,

    'eq.exp.log.prompt.exact': 'Résous {eq}. Donne x de manière exacte, par exemple avec ln.',
    'eq.exp.log.prompt.round': 'Résous {eq} avec la calculatrice. Arrondis x à 2 décimales.',
    'eq.exp.log.prompt.savings': `Un compte d’épargne contient {k} francs. L’intérêt est de {p} % par an. Après combien d’années y aura-t-il {target} francs${NNBSP}? Arrondis à 2 décimales.`,
    'eq.exp.log.prompt.subst': `Résous sans calculatrice${NBSP}: {eq}`,
    'eq.exp.log.unit.years': 'ans',
    'eq.exp.log.step.take-logs': `Prends le logarithme des deux membres${NBSP}: {eq}`,
    'eq.exp.log.step.take-logs-both': `Prends le logarithme des deux membres. Les exposants passent devant comme facteurs${NBSP}: {eq}`,
    'eq.exp.log.step.bring-down': `L’exposant passe devant comme facteur${NBSP}: {eq}`,
    'eq.exp.log.step.divide': `Divise par {b}${NBSP}: {eq}`,
    'eq.exp.log.step.ln-e': `Prends ln des deux membres${NBSP}: {eq}. ln est le logarithme en base e et annule e puissance x${NBSP}: {lin}`,
    'eq.exp.log.step.isolate': `Isole d’abord la puissance${NBSP}: divise par {a}. {eq}`,
    'eq.exp.log.step.savings-model': `Avec {p} % d’intérêt, l’avoir est multiplié par {b} chaque année. Après x années${NBSP}: {eq}`,
    'eq.exp.log.step.divide-exponent': `Divise par {b}${NBSP}: {eq}`,
    'eq.exp.log.step.solve-linear': `Résous l’équation du premier degré pour x${NBSP}: {eq}`,
    'eq.exp.log.step.expand': `Développe à droite${NBSP}: {eq}`,
    'eq.exp.log.step.collect-x': `Mets tous les termes avec x à gauche et mets x en évidence${NBSP}: {eq}. Divise ensuite par la parenthèse.`,
    'eq.exp.log.step.substitute': 'Pose {u}. Alors {sq}, et l’équation devient {eq}.',
    'eq.exp.log.step.u-roots': `Factorise${NBSP}: {eq}, donc u = {a} ou u = {b}.`,
    'eq.exp.log.step.u-negative': `{eq} n’a pas de solution${NBSP}: une puissance de {b} est toujours positive.`,
    'eq.exp.log.step.u-back': 'Il reste {eq}, et {pow}.',
    'eq.exp.log.hint.no-base':
      'Il n’y a pas de base commune ici. Prends le logarithme des deux membres, par exemple avec ln.',
    'eq.exp.log.hint.bring-down':
      'Dans le logarithme d’une puissance, l’exposant passe devant comme facteur. Divise ensuite par le logarithme de la base.',
    'eq.exp.log.hint.ln-e': `ln est le logarithme en base e${NBSP}: il annule e puissance x.`,
    'eq.exp.log.hint.isolate': `Isole d’abord la puissance${NBSP}: divise les deux membres par {a}. Seulement ensuite, prends le logarithme.`,
    'eq.exp.log.hint.linear':
      'Après le logarithme, tout l’exposant est un facteur devant. Résous ensuite l’équation du premier degré pour x.',
    'eq.exp.log.hint.both-sides':
      'Prends le logarithme des deux membres. Les deux exposants passent devant comme facteurs.',
    'eq.exp.log.hint.collect-x':
      'Développe, mets tous les termes avec x d’un côté et mets x en évidence.',
    'eq.exp.log.hint.square': `La plus grande puissance est un carré${NBSP}: {eq}`,
    'eq.exp.log.hint.substitute':
      'Pose {u}. Tu obtiens une équation du second degré en u. Une puissance n’est jamais négative.',
    'eq.exp.log.feedback.coefficient-into-base': `D’abord la puissance, puis la multiplication${NBSP}: dans {left}, seule la base appartient à la puissance. Divise d’abord par {a}.`,
    'eq.exp.log.feedback.coefficient-subtracted':
      'Le facteur {a} est multiplié par la puissance. Tu l’enlèves en divisant, pas en soustrayant.',
    'eq.exp.log.feedback.quotient-merged':
      'Un quotient de deux logarithmes n’est pas le logarithme d’un quotient. Divise le logarithme du nombre par le logarithme de la base.',
    'eq.exp.log.feedback.exponent-not-solved':
      'C’est la valeur de tout l’exposant {lin}. Résous encore pour x.',
    'eq.exp.log.lesson.no-base': `{eq} n’a pas d’exposant simple${NBSP}: {low} et {high}. x est donc entre 3 et 4.`,
    'eq.exp.log.lesson.bring-down': `Le logarithme transforme un exposant en facteur. Prends le logarithme des deux membres et divise${NBSP}: {eq}`,
    'eq.exp.log.lesson.check': `Vérification${NBSP}: {eq}. N’arrondis qu’à la fin.`,
    'eq.exp.log.lesson.table': `Les puissances de 2 à la suite${NBSP}: {row}. 10 est entre 8 et 16, donc x dans {eq} est entre 3 et 4.`,
    'eq.exp.log.lesson.nesting': `Essaie des nombres décimaux${NBSP}: {a} est trop petit, {b} trop grand. x est entre 3,3 et 3,4.`,
    'eq.exp.log.lesson.exact': `Ainsi, c’est plus rapide et exact${NBSP}: le logarithme fait passer l’exposant devant. {eq}`,

    'eq.log.prompt.solve': 'Résous l’équation {eq}.',
    'eq.log.prompt.valid':
      'Résous {eq}. L’équation a exactement une solution. Fais la vérification.',
    'eq.log.prompt.round': 'Résous {eq}. Arrondis x à 2 décimales.',
    'eq.log.prompt.set': `Résous {eq}. Quel ensemble des solutions est juste${NNBSP}?`,
    'eq.log.step.definition': '{eq1} veut dire {eq2}.',
    'eq.log.step.calculate': `Calcule${NBSP}: {eq}`,
    'eq.log.step.linear': `Résous pour x${NBSP}: {eq}`,
    'eq.log.step.check': `Vérification${NBSP}: {eq}.`,
    'eq.log.step.equal': `Deux logarithmes de même base ne sont égaux que si les arguments sont égaux${NBSP}: {eq}`,
    'eq.log.step.check-numerus': `Vérification${NBSP}: pour x = {x}, les deux arguments valent {u}, donc ils sont positifs.`,
    'eq.log.step.domain': `D’abord le domaine de définition${NBSP}: chaque argument doit être positif. C’est le cas pour {cond}.`,
    'eq.log.step.domain-square': `D’abord le domaine de définition${NBSP}: l’argument doit être positif, donc {cond}.`,
    'eq.log.step.product': `Règle du produit${NBSP}: la somme des logarithmes est le logarithme du produit. {eq}`,
    'eq.log.step.quadratic': `Développe et ordonne${NBSP}: {eq}. Les solutions de cette équation sont {a} et {b}.`,
    'eq.log.step.false': `Vérifie le domaine de définition${NBSP}: pour x = {x}, {u}, ce n’est pas un argument positif. {x} est une solution parasite.`,
    'eq.log.step.power': `Règle de la puissance${NBSP}: le facteur 2 devient l’exposant dans l’argument. {eq}`,
    'eq.log.step.factor': `Mets en évidence${NBSP}: {eq}, donc x = {a} ou x = {b}.`,
    'eq.log.step.false-zero':
      'x = 0 n’est pas dans le domaine de définition, car le logarithme de 0 n’existe pas. 0 est une solution parasite.',
    'eq.log.step.square': '{eq}, donc x = {a} ou x = {b}.',
    'eq.log.step.both-valid': `Vérification avec la solution négative${NBSP}: {eq} est positif. Les deux solutions sont dans le domaine de définition.`,
    'eq.log.hint.definition': `Un logarithme est un exposant${NBSP}: le logarithme en base b de u vaut k veut dire u = b puissance k.`,
    'eq.log.hint.power': 'Calcule d’abord {eq}.',
    'eq.log.hint.equal':
      'Si deux logarithmes de même base ont la même valeur, leurs arguments sont égaux.',
    'eq.log.hint.product': 'Réunis la somme en un seul logarithme avec la règle du produit.',
    'eq.log.hint.power-law': `Écris 2 fois le logarithme de x comme un seul logarithme${NBSP}: le 2 devient l’exposant.`,
    'eq.log.hint.gate':
      'Seuls les nombres positifs peuvent entrer dans un logarithme. À la fin, remplace chaque solution dans chaque argument.',
    'eq.log.hint.negative':
      'Remplace chaque solution dans l’argument. Un nombre négatif peut aussi être une solution.',
    'eq.log.feedback.log-dropped':
      'Tu ne peux pas simplement enlever le log. Le logarithme en base b de u vaut k veut dire u = b puissance k.',
    'eq.log.feedback.base-times': `Il faut ici une puissance, pas un produit${NBSP}: {eq}, mais {wrong}.`,
    'eq.log.feedback.sum-merged':
      'Une somme de logarithmes est le logarithme du produit, pas de la somme.',
    'eq.log.feedback.false-solution-kept': `{x} n’est pas dans le domaine de définition${NBSP}: l’argument {u} vaudrait {v}. C’est une solution parasite.`,
    'eq.log.feedback.negative-dropped': `Le nombre négatif est aussi une solution. Vérifie l’argument, pas le signe de x${NBSP}: {eq} est positif.`,
    'eq.log.lesson.gate':
      'Seuls les nombres positifs peuvent entrer dans un logarithme. Avant de calculer, note quels x peuvent passer cette porte. Après le calcul, fais repasser chaque solution par la porte.',
    'eq.log.lesson.steps': `Voici la marche à suivre${NBSP}: trouver le domaine de définition, se ramener à un seul logarithme, enlever le logarithme avec la définition, résoudre l’équation, vérifier chaque solution.`,
    'eq.log.lesson.why': `La règle du produit ne vaut que pour des arguments positifs. C’est pourquoi une solution parasite peut apparaître en regroupant${NBSP}: {eq} a les solutions 5 et −2, mais seul 5 passe la vérification.`,

    'eq.exp-log.summary.h-same': 'Même base',
    'eq.exp-log.summary.same':
      'Deux puissances de même base ne sont égales que si les exposants sont égaux. Cherche une base commune et compare les exposants.',
    'eq.exp-log.summary.h-log': 'Prendre le logarithme',
    'eq.exp-log.summary.log':
      'S’il n’y a pas de base commune, prends le logarithme des deux membres. L’exposant passe devant comme facteur.',
    'eq.exp-log.summary.isolate': `Isole d’abord la puissance, puis prends le logarithme. N’arrondis qu’à la fin. Une puissance est toujours positive${NBSP}: bˣ = c n’a pas de solution pour c ≤ 0.`,
    'eq.exp-log.summary.h-logeq': 'Équations logarithmiques',
    'eq.exp-log.summary.logeq':
      'Un logarithme est un exposant. Deux logarithmes de même base sont égaux si les arguments sont égaux.',
    'eq.exp-log.summary.gate': `D’abord le domaine de définition${NBSP}: chaque argument doit être positif. À la fin, vérifie chaque solution. Ce qui n’est pas dans le domaine de définition est une solution parasite.`,
    'eq.exp-log.summary.word.exp': 'équation exponentielle',
    'eq.exp-log.summary.word.exp.meaning': 'Une équation avec l’inconnue dans l’exposant.',
    'eq.exp-log.summary.word.log': 'équation logarithmique',
    'eq.exp-log.summary.word.log.meaning': 'Une équation avec l’inconnue dans l’argument.',
    'eq.exp-log.summary.word.take': 'prendre le logarithme',
    'eq.exp-log.summary.word.take.meaning': 'Appliquer log ou ln aux deux membres d’une équation.',
    'eq.exp-log.summary.word.domain': 'domaine de définition',
    'eq.exp-log.summary.word.domain.meaning':
      'Tous les x pour lesquels chaque argument est positif.',
    'eq.exp-log.summary.word.false': 'solution parasite',
    'eq.exp-log.summary.word.false.meaning':
      'Une solution de l’équation transformée qui n’est pas dans le domaine de définition.',

    'eq.exp-log.use.savings.who': 'Pour épargner',
    'eq.exp-log.use.savings.said': `Combien de temps faut-il pour que 8000 francs deviennent 10’000 francs à 1 % d’intérêt${NNBSP}? De {start}, on tire {eq}. Après 23 ans, le but est atteint.`,
    'eq.exp-log.use.savings.slider': 'Années',
    'eq.exp-log.use.savings.line': 'Avoir',
    'eq.exp-log.use.bank.who': 'Une employée de commerce CFC dans une banque',
    'eq.exp-log.use.bank.said': `Un client demande${NBSP}: quand mon argent aura-t-il doublé s’il rapporte, par exemple, 8 % par an${NNBSP}? De {eq}, on tire {n}, donc environ 9 ans. La règle «${NNBSP}72 divisé par le taux${NNBSP}» donne la même chose.`,
    'eq.exp-log.use.lab.who': 'Une laborantine CFC en chimie',
    'eq.exp-log.use.lab.said': `Elle mesure un pH de 4,5 et a besoin de la concentration c des ions H⁺ en mol par litre. De pH = −log c, on tire {eq}, donc {c} mol/l.`,
    'eq.exp-log.use.carbon.who': 'Une archéologue après ses études',
    'eq.exp-log.use.carbon.said': `Elle date un morceau de bois avec la méthode du carbone 14. La moitié du carbone 14 se désintègre en 5730 ans. S’il en reste 60 %, on a {eq}, donc {t}. Le bois a environ 4220 ans.`,
  },
  'it-CH': {
    'eq.exp-log.sp.approx': 'circa',
    'eq.exp-log.sp.greater': '{a} maggiore di {b}',
    'eq.exp-log.sp.ln': 'logaritmo naturale di {a}',
    'eq.exp-log.sp.log': 'logaritmo in base {b} di {a}',
    'eq.exp-log.sp.log10': 'logaritmo decimale di {a}',
    'eq.exp-log.sp.power': '{b} elevato a {e}',
    'eq.exp-log.set.letter': 'S',
    'eq.exp-log.set.read':
      '{size, select, none {S è l’insieme vuoto} one {S contiene solo {a}} other {S contiene {a} e {b}}}',
    'eq.exp-log.step.set': 'L’insieme delle soluzioni è {set}.',

    'eq.exp.same-base.prompt.solve': 'Risolvi senza calcolatrice: {eq}',
    'eq.exp.same-base.prompt.fraction': 'Risolvi senza calcolatrice e scrivi x come frazione: {eq}',
    'eq.exp.same-base.prompt.set':
      'Risolvi l’equazione {eq}. Quale insieme delle soluzioni è giusto?',
    'eq.exp.same-base.step.as-power': 'Scrivi il numero a destra come potenza di {b}: {eq}',
    'eq.exp.same-base.step.as-power-reciprocal':
      'Un reciproco vuol dire un esponente negativo. Scrivi il numero a destra come potenza di {b}: {eq}',
    'eq.exp.same-base.step.compare':
      '{eq}: la base è la stessa, quindi anche gli esponenti sono uguali. {lin}',
    'eq.exp.same-base.step.solve': 'Risolvi rispetto a x: {eq}',
    'eq.exp.same-base.step.common-base':
      'Scrivi i due membri con la base comune {g}: {eq1} e {eq2}.',
    'eq.exp.same-base.step.power-of-power':
      'Potenza di una potenza: gli esponenti si moltiplicano. {eq}',
    'eq.exp.same-base.step.both-base':
      'Scrivi le due basi come potenze di {g}. Tutto l’esponente va nella parentesi: {eq}',
    'eq.exp.same-base.step.brackets':
      'La base è la stessa, quindi gli esponenti sono uguali. Togli le parentesi: {eq}',
    'eq.exp.same-base.step.collect': 'Porta tutte le x a sinistra: {eq}',
    'eq.exp.same-base.step.quadratic':
      'Porta tutto da una parte: {eq}. Scomponi: {factored}, quindi x = {a} o x = {b}.',
    'eq.exp.same-base.hint.idea':
      'Scrivi i due membri come potenze con la stessa base. Allora gli esponenti devono essere uguali.',
    'eq.exp.same-base.hint.count':
      'Moltiplica {b} per sé stesso finché arrivi al numero a destra. Conta i fattori.',
    'eq.exp.same-base.hint.reciprocal':
      'Un numero minore di 1 è una potenza di {b} con esponente negativo: un reciproco vuol dire un meno nell’esponente.',
    'eq.exp.same-base.hint.common':
      'Il numero a destra non è una potenza di {b}. Scrivi {b} e il numero a destra come potenze di {g}.',
    'eq.exp.same-base.hint.power-of-power':
      'In una potenza di una potenza gli esponenti si moltiplicano. Poi confronta gli esponenti.',
    'eq.exp.same-base.hint.common-both': 'Scrivi le due basi come potenze di {g}.',
    'eq.exp.same-base.hint.brackets':
      'Tutto il vecchio esponente viene moltiplicato per il nuovo esponente. Mettilo tra parentesi, anche il numero senza x.',
    'eq.exp.same-base.hint.quadratic':
      'Gli esponenti sono uguali: ne viene un’equazione di secondo grado. Porta tutto da una parte e scomponi.',
    'eq.exp.same-base.feedback.divide-values':
      'Un esponente non è un fattore, quindi non dividi per {b}. Chiediti: {b} elevato a quanto dà il numero a destra?',
    'eq.exp.same-base.feedback.exponent-of-value-only':
      'Anche la base a sinistra deve diventare una potenza di {g}: {eq}. Solo dopo confronta gli esponenti.',
    'eq.exp.same-base.feedback.bracket-dropped':
      'Tutto l’esponente va tra parentesi. In una potenza di una potenza si moltiplica tutto l’esponente, anche il numero senza x.',
    'eq.exp.same-base.feedback.sign-lost':
      'Attento al segno: un numero minore di 1 ha bisogno di un esponente negativo.',
    'eq.exp.same-base.lesson.idea':
      '{eq1} chiede un esponente. 32 è una potenza di 2, quindi {eq2}. Due potenze con la stessa base sono uguali solo se gli esponenti sono uguali: x = 5.',
    'eq.exp.same-base.lesson.common':
      'In {eq1}, 8 non è una potenza di 4. Ma entrambi sono potenze di 2: {eq2}. Quindi {lin}.',

    'eq.exp.log.prompt.exact': 'Risolvi {eq}. Scrivi x in modo esatto, per esempio con ln.',
    'eq.exp.log.prompt.round': 'Risolvi {eq} con la calcolatrice. Arrotonda x a 2 cifre decimali.',
    'eq.exp.log.prompt.savings':
      'Su un conto di risparmio ci sono {k} franchi. L’interesse è del {p} % all’anno. Dopo quanti anni ci saranno {target} franchi? Arrotonda a 2 cifre decimali.',
    'eq.exp.log.prompt.subst': 'Risolvi senza calcolatrice: {eq}',
    'eq.exp.log.unit.years': 'anni',
    'eq.exp.log.step.take-logs': 'Applica il logaritmo ai due membri: {eq}',
    'eq.exp.log.step.take-logs-both':
      'Applica il logaritmo ai due membri. Gli esponenti passano davanti come fattori: {eq}',
    'eq.exp.log.step.bring-down': 'L’esponente passa davanti come fattore: {eq}',
    'eq.exp.log.step.divide': 'Dividi per {b}: {eq}',
    'eq.exp.log.step.ln-e':
      'Applica ln ai due membri: {eq}. ln è il logaritmo in base e e annulla e elevato a x: {lin}',
    'eq.exp.log.step.isolate': 'Isola prima la potenza: dividi per {a}. {eq}',
    'eq.exp.log.step.savings-model':
      'Con il {p} % di interesse, il saldo viene moltiplicato per {b} ogni anno. Dopo x anni: {eq}',
    'eq.exp.log.step.divide-exponent': 'Dividi per {b}: {eq}',
    'eq.exp.log.step.solve-linear': 'Risolvi l’equazione lineare rispetto a x: {eq}',
    'eq.exp.log.step.expand': 'Moltiplica a destra: {eq}',
    'eq.exp.log.step.collect-x':
      'Porta tutti i termini con x a sinistra e raccogli x: {eq}. Poi dividi per la parentesi.',
    'eq.exp.log.step.substitute': 'Poni {u}. Allora {sq}, e l’equazione diventa {eq}.',
    'eq.exp.log.step.u-roots': 'Scomponi: {eq}, quindi u = {a} o u = {b}.',
    'eq.exp.log.step.u-negative': '{eq} non ha soluzione: una potenza di {b} è sempre positiva.',
    'eq.exp.log.step.u-back': 'Resta {eq}, e {pow}.',
    'eq.exp.log.hint.no-base':
      'Qui non c’è una base comune. Applica il logaritmo ai due membri, per esempio ln.',
    'eq.exp.log.hint.bring-down':
      'Nel logaritmo di una potenza l’esponente passa davanti come fattore. Poi dividi per il logaritmo della base.',
    'eq.exp.log.hint.ln-e': 'ln è il logaritmo in base e: annulla e elevato a x.',
    'eq.exp.log.hint.isolate':
      'Isola prima la potenza: dividi i due membri per {a}. Solo dopo applichi il logaritmo.',
    'eq.exp.log.hint.linear':
      'Dopo il logaritmo, tutto l’esponente è un fattore davanti. Poi risolvi l’equazione lineare rispetto a x.',
    'eq.exp.log.hint.both-sides':
      'Applica il logaritmo ai due membri. Entrambi gli esponenti passano davanti come fattori.',
    'eq.exp.log.hint.collect-x':
      'Moltiplica, porta tutti i termini con x da una parte e raccogli x.',
    'eq.exp.log.hint.square': 'La potenza più grande è un quadrato: {eq}',
    'eq.exp.log.hint.substitute':
      'Poni {u}. Ottieni un’equazione di secondo grado in u. Una potenza non è mai negativa.',
    'eq.exp.log.feedback.coefficient-into-base':
      'Prima la potenza, poi la moltiplicazione: in {left} solo la base appartiene alla potenza. Dividi prima per {a}.',
    'eq.exp.log.feedback.coefficient-subtracted':
      'Il fattore {a} è moltiplicato per la potenza. Lo togli dividendo, non sottraendo.',
    'eq.exp.log.feedback.quotient-merged':
      'Un quoziente di due logaritmi non è il logaritmo di un quoziente. Dividi il logaritmo del numero per il logaritmo della base.',
    'eq.exp.log.feedback.exponent-not-solved':
      'Questo è il valore di tutto l’esponente {lin}. Risolvi ancora rispetto a x.',
    'eq.exp.log.lesson.no-base':
      '{eq} non ha un esponente semplice: {low} e {high}. Quindi x sta tra 3 e 4.',
    'eq.exp.log.lesson.bring-down':
      'Il logaritmo trasforma un esponente in un fattore. Applica il logaritmo ai due membri e dividi: {eq}',
    'eq.exp.log.lesson.check': 'Verifica: {eq}. Arrotonda solo alla fine.',
    'eq.exp.log.lesson.table':
      'Le potenze di 2 in fila: {row}. 10 sta tra 8 e 16, quindi x in {eq} sta tra 3 e 4.',
    'eq.exp.log.lesson.nesting':
      'Prova con numeri decimali: {a} è troppo piccolo, {b} troppo grande. x sta tra 3,3 e 3,4.',
    'eq.exp.log.lesson.exact':
      'Così è più veloce ed esatto: il logaritmo porta l’esponente davanti. {eq}',

    'eq.log.prompt.solve': 'Risolvi l’equazione {eq}.',
    'eq.log.prompt.valid':
      'Risolvi {eq}. L’equazione ha esattamente una soluzione. Fai la verifica.',
    'eq.log.prompt.round': 'Risolvi {eq}. Arrotonda x a 2 cifre decimali.',
    'eq.log.prompt.set': 'Risolvi {eq}. Quale insieme delle soluzioni è giusto?',
    'eq.log.step.definition': '{eq1} vuol dire {eq2}.',
    'eq.log.step.calculate': 'Calcola: {eq}',
    'eq.log.step.linear': 'Risolvi rispetto a x: {eq}',
    'eq.log.step.check': 'Verifica: {eq}.',
    'eq.log.step.equal':
      'Due logaritmi nella stessa base sono uguali solo se gli argomenti sono uguali: {eq}',
    'eq.log.step.check-numerus':
      'Verifica: per x = {x} entrambi gli argomenti valgono {u}, quindi sono positivi.',
    'eq.log.step.domain':
      'Prima il dominio: ogni argomento deve essere positivo. Questo vale per {cond}.',
    'eq.log.step.domain-square':
      'Prima il dominio: l’argomento deve essere positivo, quindi {cond}.',
    'eq.log.step.product':
      'Regola del prodotto: la somma dei logaritmi è il logaritmo del prodotto. {eq}',
    'eq.log.step.quadratic':
      'Moltiplica e ordina: {eq}. Le soluzioni di questa equazione sono {a} e {b}.',
    'eq.log.step.false':
      'Controlla il dominio: per x = {x}, {u}, non è un argomento positivo. {x} è una soluzione estranea.',
    'eq.log.step.power':
      'Regola della potenza: il fattore 2 diventa l’esponente nell’argomento. {eq}',
    'eq.log.step.factor': 'Raccogli: {eq}, quindi x = {a} o x = {b}.',
    'eq.log.step.false-zero':
      'x = 0 non è nel dominio, perché il logaritmo di 0 non esiste. 0 è una soluzione estranea.',
    'eq.log.step.square': '{eq}, quindi x = {a} o x = {b}.',
    'eq.log.step.both-valid':
      'Verifica con la soluzione negativa: {eq} è positivo. Entrambe le soluzioni sono nel dominio.',
    'eq.log.hint.definition':
      'Un logaritmo è un esponente: il logaritmo in base b di u è k vuol dire u = b elevato a k.',
    'eq.log.hint.power': 'Calcola prima {eq}.',
    'eq.log.hint.equal':
      'Se due logaritmi con la stessa base hanno lo stesso valore, i loro argomenti sono uguali.',
    'eq.log.hint.product': 'Riunisci la somma in un solo logaritmo con la regola del prodotto.',
    'eq.log.hint.power-law':
      'Scrivi 2 volte il logaritmo di x come un solo logaritmo: il 2 diventa l’esponente.',
    'eq.log.hint.gate':
      'In un logaritmo possono entrare solo numeri positivi. Alla fine sostituisci ogni soluzione in ogni argomento.',
    'eq.log.hint.negative':
      'Sostituisci ogni soluzione nell’argomento. Anche un numero negativo può essere una soluzione.',
    'eq.log.feedback.log-dropped':
      'Non puoi semplicemente togliere il log. Il logaritmo in base b di u è k vuol dire u = b elevato a k.',
    'eq.log.feedback.base-times': 'Qui ci vuole una potenza, non un prodotto: {eq}, ma {wrong}.',
    'eq.log.feedback.sum-merged':
      'Una somma di logaritmi è il logaritmo del prodotto, non della somma.',
    'eq.log.feedback.false-solution-kept':
      '{x} non è nel dominio: l’argomento {u} varrebbe {v}. È una soluzione estranea.',
    'eq.log.feedback.negative-dropped':
      'Anche il numero negativo è una soluzione. Controlla l’argomento, non il segno di x: {eq} è positivo.',
    'eq.log.lesson.gate':
      'In un logaritmo possono entrare solo numeri positivi. Prima di calcolare, scrivi quali x possono passare questa porta. Dopo il calcolo, fai passare di nuovo ogni soluzione dalla porta.',
    'eq.log.lesson.steps':
      'Ecco come procedere: trovare il dominio, ridursi a un solo logaritmo, togliere il logaritmo con la definizione, risolvere l’equazione, verificare ogni soluzione.',
    'eq.log.lesson.why':
      'La regola del prodotto vale solo per argomenti positivi. Perciò riunendo può nascere una soluzione estranea: {eq} ha le soluzioni 5 e −2, ma solo 5 supera la verifica.',

    'eq.exp-log.summary.h-same': 'Stessa base',
    'eq.exp-log.summary.same':
      'Due potenze con la stessa base sono uguali solo se gli esponenti sono uguali. Cerca una base comune e confronta gli esponenti.',
    'eq.exp-log.summary.h-log': 'Applicare il logaritmo',
    'eq.exp-log.summary.log':
      'Se non c’è una base comune, applica il logaritmo ai due membri. L’esponente passa davanti come fattore.',
    'eq.exp-log.summary.isolate':
      'Isola prima la potenza, poi applica il logaritmo. Arrotonda solo alla fine. Una potenza è sempre positiva: bˣ = c non ha soluzione per c ≤ 0.',
    'eq.exp-log.summary.h-logeq': 'Equazioni logaritmiche',
    'eq.exp-log.summary.logeq':
      'Un logaritmo è un esponente. Due logaritmi nella stessa base sono uguali se gli argomenti sono uguali.',
    'eq.exp-log.summary.gate':
      'Prima il dominio: ogni argomento deve essere positivo. Alla fine verifica ogni soluzione. Ciò che non è nel dominio è una soluzione estranea.',
    'eq.exp-log.summary.word.exp': 'equazione esponenziale',
    'eq.exp-log.summary.word.exp.meaning': 'Un’equazione con l’incognita nell’esponente.',
    'eq.exp-log.summary.word.log': 'equazione logaritmica',
    'eq.exp-log.summary.word.log.meaning': 'Un’equazione con l’incognita nell’argomento.',
    'eq.exp-log.summary.word.take': 'applicare il logaritmo',
    'eq.exp-log.summary.word.take.meaning': 'Applicare log o ln ai due membri di un’equazione.',
    'eq.exp-log.summary.word.domain': 'dominio',
    'eq.exp-log.summary.word.domain.meaning': 'Tutti gli x per cui ogni argomento è positivo.',
    'eq.exp-log.summary.word.false': 'soluzione estranea',
    'eq.exp-log.summary.word.false.meaning':
      'Una soluzione dell’equazione trasformata che non è nel dominio.',

    'eq.exp-log.use.savings.who': 'Nel risparmio',
    'eq.exp-log.use.savings.said':
      'Quanto tempo ci vuole perché 8000 franchi diventino 10’000 franchi all’1 % di interesse? Da {start} segue {eq}. Dopo 23 anni l’obiettivo è raggiunto.',
    'eq.exp-log.use.savings.slider': 'Anni',
    'eq.exp-log.use.savings.line': 'Saldo',
    'eq.exp-log.use.bank.who': 'Un’impiegata di commercio AFC in una banca',
    'eq.exp-log.use.bank.said':
      'Un cliente chiede: quando sarà raddoppiato il mio denaro se rende, per esempio, l’8 % all’anno? Da {eq} segue {n}, quindi circa 9 anni. La regola «72 diviso il tasso» dà lo stesso risultato.',
    'eq.exp-log.use.lab.who': 'Una laboratorista AFC in chimica',
    'eq.exp-log.use.lab.said':
      'Misura un pH di 4,5 e le serve la concentrazione c degli ioni H⁺ in mol per litro. Da pH = −log c segue {eq}, quindi {c} mol/l.',
    'eq.exp-log.use.carbon.who': 'Un’archeologa dopo l’università',
    'eq.exp-log.use.carbon.said':
      'Data un pezzo di legno con il metodo del carbonio 14. La metà del carbonio 14 decade in 5730 anni. Se ne resta il 60 %, vale {eq}, quindi {t}. Il legno ha circa 4220 anni.',
  },
  en: {
    'eq.exp-log.sp.approx': 'approximately',
    'eq.exp-log.sp.greater': '{a} greater than {b}',
    'eq.exp-log.sp.ln': 'natural log of {a}',
    'eq.exp-log.sp.log': 'log base {b} of {a}',
    'eq.exp-log.sp.log10': 'log of {a}',
    'eq.exp-log.sp.power': '{b} to the power of {e}',
    'eq.exp-log.set.letter': 'S',
    'eq.exp-log.set.read':
      '{size, select, none {S is the empty set} one {S contains only {a}} other {S contains {a} and {b}}}',
    'eq.exp-log.step.set': 'The solution set is {set}.',

    'eq.exp.same-base.prompt.solve': 'Solve without a calculator: {eq}',
    'eq.exp.same-base.prompt.fraction': 'Solve without a calculator and give x as a fraction: {eq}',
    'eq.exp.same-base.prompt.set': 'Solve the equation {eq}. Which solution set is right?',
    'eq.exp.same-base.step.as-power': 'Write the number on the right as a power of {b}: {eq}',
    'eq.exp.same-base.step.as-power-reciprocal':
      'A reciprocal means a negative exponent. Write the number on the right as a power of {b}: {eq}',
    'eq.exp.same-base.step.compare':
      '{eq}: the base is the same, so the exponents are equal too. {lin}',
    'eq.exp.same-base.step.solve': 'Solve for x: {eq}',
    'eq.exp.same-base.step.common-base':
      'Write both sides with the common base {g}: {eq1} and {eq2}.',
    'eq.exp.same-base.step.power-of-power':
      'A power of a power: the exponents are multiplied. {eq}',
    'eq.exp.same-base.step.both-base':
      'Write both bases as powers of {g}. The whole exponent goes into the bracket: {eq}',
    'eq.exp.same-base.step.brackets':
      'The base is the same, so the exponents are equal. Expand the brackets: {eq}',
    'eq.exp.same-base.step.collect': 'Bring all x to the left side: {eq}',
    'eq.exp.same-base.step.quadratic':
      'Bring everything to one side: {eq}. Factorise: {factored}, so x = {a} or x = {b}.',
    'eq.exp.same-base.hint.idea':
      'Write both sides as powers of the same base. Then the exponents must be equal.',
    'eq.exp.same-base.hint.count':
      'Multiply {b} by itself until you reach the number on the right. Count the factors.',
    'eq.exp.same-base.hint.reciprocal':
      'A number below 1 is a power of {b} with a negative exponent: a reciprocal means a minus in the exponent.',
    'eq.exp.same-base.hint.common':
      'The number on the right is not a power of {b}. Write {b} and the number on the right as powers of {g}.',
    'eq.exp.same-base.hint.power-of-power':
      'For a power of a power, the exponents are multiplied. Then compare the exponents.',
    'eq.exp.same-base.hint.common-both': 'Write both bases as powers of {g}.',
    'eq.exp.same-base.hint.brackets':
      'The whole old exponent is multiplied by the new one. Put it in brackets, the number without x too.',
    'eq.exp.same-base.hint.quadratic':
      'The exponents are equal: that gives a quadratic equation. Bring everything to one side and factorise.',
    'eq.exp.same-base.feedback.divide-values':
      'An exponent is not a factor, so you do not divide by {b}. Ask: {b} to the power of what gives the number on the right?',
    'eq.exp.same-base.feedback.exponent-of-value-only':
      'The base on the left must become a power of {g} too: {eq}. Only then compare the exponents.',
    'eq.exp.same-base.feedback.bracket-dropped':
      'The whole exponent belongs in brackets. For a power of a power the whole exponent is multiplied, the number without x too.',
    'eq.exp.same-base.feedback.sign-lost':
      'Watch the sign: a number below 1 needs a negative exponent.',
    'eq.exp.same-base.lesson.idea':
      '{eq1} asks for an exponent. 32 is a power of 2, so {eq2}. Two powers with the same base are equal only if the exponents are equal: x = 5.',
    'eq.exp.same-base.lesson.common':
      'In {eq1}, 8 is not a power of 4. But both are powers of 2: {eq2}. So {lin}.',

    'eq.exp.log.prompt.exact': 'Solve {eq}. Give x exactly, for example with ln.',
    'eq.exp.log.prompt.round': 'Solve {eq} with a calculator. Round x to 2 decimal places.',
    'eq.exp.log.prompt.savings':
      'A savings account holds CHF {k}. It pays {p} % interest per year. After how many years will it hold CHF {target}? Round to 2 decimal places.',
    'eq.exp.log.prompt.subst': 'Solve without a calculator: {eq}',
    'eq.exp.log.unit.years': 'years',
    'eq.exp.log.step.take-logs': 'Take logarithms of both sides: {eq}',
    'eq.exp.log.step.take-logs-both':
      'Take logarithms of both sides. The exponents come to the front as factors: {eq}',
    'eq.exp.log.step.bring-down': 'The exponent comes to the front as a factor: {eq}',
    'eq.exp.log.step.divide': 'Divide by {b}: {eq}',
    'eq.exp.log.step.ln-e':
      'Take ln of both sides: {eq}. ln is the logarithm to base e and undoes e to the power of x: {lin}',
    'eq.exp.log.step.isolate': 'First get the power on its own: divide by {a}. {eq}',
    'eq.exp.log.step.savings-model':
      'At {p} % interest the balance is multiplied by {b} every year. After x years: {eq}',
    'eq.exp.log.step.divide-exponent': 'Divide by {b}: {eq}',
    'eq.exp.log.step.solve-linear': 'Solve the linear equation for x: {eq}',
    'eq.exp.log.step.expand': 'Expand the right side: {eq}',
    'eq.exp.log.step.collect-x':
      'Bring all terms with x to the left and factor out x: {eq}. Then divide by the bracket.',
    'eq.exp.log.step.substitute': 'Let {u}. Then {sq}, and the equation becomes {eq}.',
    'eq.exp.log.step.u-roots': 'Factorise: {eq}, so u = {a} or u = {b}.',
    'eq.exp.log.step.u-negative': '{eq} has no solution: a power of {b} is always positive.',
    'eq.exp.log.step.u-back': 'That leaves {eq}, and {pow}.',
    'eq.exp.log.hint.no-base':
      'There is no common base here. Take logarithms of both sides, for example with ln.',
    'eq.exp.log.hint.bring-down':
      'In the logarithm of a power, the exponent comes to the front as a factor. Then divide by the logarithm of the base.',
    'eq.exp.log.hint.ln-e': 'ln is the logarithm to base e: it undoes e to the power of x.',
    'eq.exp.log.hint.isolate':
      'First get the power on its own: divide both sides by {a}. Only then take logarithms.',
    'eq.exp.log.hint.linear':
      'After taking logarithms, the whole exponent is a factor in front. Then solve the linear equation for x.',
    'eq.exp.log.hint.both-sides':
      'Take logarithms of both sides. Both exponents come to the front as factors.',
    'eq.exp.log.hint.collect-x': 'Expand, bring all terms with x to one side and factor out x.',
    'eq.exp.log.hint.square': 'The larger power is a square: {eq}',
    'eq.exp.log.hint.substitute':
      'Let {u}. Then you have a quadratic equation in u. A power is never negative.',
    'eq.exp.log.feedback.coefficient-into-base':
      'Power first, then multiply: in {left} only the base belongs to the power. Divide by {a} first.',
    'eq.exp.log.feedback.coefficient-subtracted':
      'The factor {a} is multiplied by the power. You remove it by dividing, not by subtracting.',
    'eq.exp.log.feedback.quotient-merged':
      'A fraction of two logarithms is not the logarithm of a fraction. Divide the logarithm of the number by the logarithm of the base.',
    'eq.exp.log.feedback.exponent-not-solved':
      'That is the value of the whole exponent {lin}. Now solve for x.',
    'eq.exp.log.lesson.no-base':
      '{eq} has no nice exponent: {low} and {high}. So x lies between 3 and 4.',
    'eq.exp.log.lesson.bring-down':
      'The logarithm turns an exponent into a factor. Take logarithms of both sides and divide: {eq}',
    'eq.exp.log.lesson.check': 'Check: {eq}. Round only at the end.',
    'eq.exp.log.lesson.table':
      'The powers of 2 in a row: {row}. 10 lies between 8 and 16, so x in {eq} lies between 3 and 4.',
    'eq.exp.log.lesson.nesting':
      'Try decimals: {a} is too small, {b} too large. x lies between 3.3 and 3.4.',
    'eq.exp.log.lesson.exact':
      'It is quicker and exact like this: the logarithm brings the exponent to the front. {eq}',

    'eq.log.prompt.solve': 'Solve the equation {eq}.',
    'eq.log.prompt.valid': 'Solve {eq}. The equation has exactly one solution. Check it.',
    'eq.log.prompt.round': 'Solve {eq}. Round x to 2 decimal places.',
    'eq.log.prompt.set': 'Solve {eq}. Which solution set is right?',
    'eq.log.step.definition': '{eq1} means {eq2}.',
    'eq.log.step.calculate': 'Work out: {eq}',
    'eq.log.step.linear': 'Solve for x: {eq}',
    'eq.log.step.check': 'Check: {eq}.',
    'eq.log.step.equal':
      'Two logarithms to the same base are equal only if their arguments are equal: {eq}',
    'eq.log.step.check-numerus': 'Check: for x = {x} both arguments are {u}, so positive.',
    'eq.log.step.domain':
      'First the domain: every argument must be positive. That holds for {cond}.',
    'eq.log.step.domain-square': 'First the domain: the argument must be positive, so {cond}.',
    'eq.log.step.product':
      'Product law: the sum of the logarithms is the logarithm of the product. {eq}',
    'eq.log.step.quadratic':
      'Expand and sort: {eq}. The solutions of this equation are {a} and {b}.',
    'eq.log.step.false':
      'Check the domain: for x = {x}, {u}, which is not a positive argument. {x} is a false solution.',
    'eq.log.step.power': 'Power law: the factor 2 becomes the exponent in the argument. {eq}',
    'eq.log.step.factor': 'Factor out: {eq}, so x = {a} or x = {b}.',
    'eq.log.step.false-zero':
      'x = 0 is not in the domain: the logarithm of 0 has no value. 0 is a false solution.',
    'eq.log.step.square': '{eq}, so x = {a} or x = {b}.',
    'eq.log.step.both-valid':
      'Check the negative solution: {eq} is positive. Both solutions are in the domain.',
    'eq.log.hint.definition':
      'A logarithm is an exponent: the log base b of u equals k means u = b to the power of k.',
    'eq.log.hint.power': 'First work out {eq}.',
    'eq.log.hint.equal':
      'If two logarithms with the same base have the same value, their arguments are equal.',
    'eq.log.hint.product': 'Combine the sum into a single logarithm with the product law.',
    'eq.log.hint.power-law':
      'Write 2 times the log of x as one logarithm: the 2 becomes the exponent.',
    'eq.log.hint.gate':
      'Only positive numbers may go into a logarithm. At the end, put each solution into every argument.',
    'eq.log.hint.negative':
      'Put each solution into the argument. A negative number can be a solution too.',
    'eq.log.feedback.log-dropped':
      'You cannot just leave out the log. The log base b of u equals k means u = b to the power of k.',
    'eq.log.feedback.base-times': 'This needs a power, not a product: {eq}, but {wrong}.',
    'eq.log.feedback.sum-merged':
      'A sum of logarithms is the logarithm of the product, not of the sum.',
    'eq.log.feedback.false-solution-kept':
      '{x} is not in the domain: the argument {u} would be {v}. That is a false solution.',
    'eq.log.feedback.negative-dropped':
      'The negative number is a solution too. Check the argument, not the sign of x: {eq} is positive.',
    'eq.log.lesson.gate':
      'Only positive numbers may go into a logarithm. Before you calculate, write down which x may pass this gate. After calculating, send each solution through it again.',
    'eq.log.lesson.steps':
      'The steps: find the domain, bring the equation to one logarithm, remove the logarithm with the definition, solve, check each solution.',
    'eq.log.lesson.why':
      'The product law holds only for positive arguments. So combining can create a false solution: {eq} has the solutions 5 and −2, but only 5 passes the check.',

    'eq.exp-log.summary.h-same': 'Same base',
    'eq.exp-log.summary.same':
      'Two powers with the same base are equal only if the exponents are equal. Find a common base and compare the exponents.',
    'eq.exp-log.summary.h-log': 'Taking logarithms',
    'eq.exp-log.summary.log':
      'If there is no common base, take logarithms of both sides. The exponent comes to the front as a factor.',
    'eq.exp-log.summary.isolate':
      'First get the power on its own, then take logarithms. Round only at the end. A power is always positive: bˣ = c has no solution for c ≤ 0.',
    'eq.exp-log.summary.h-logeq': 'Logarithmic equations',
    'eq.exp-log.summary.logeq':
      'A logarithm is an exponent. Two logarithms to the same base are equal if their arguments are equal.',
    'eq.exp-log.summary.gate':
      'First the domain: every argument must be positive. At the end, check each solution. Whatever is not in the domain is a false solution.',
    'eq.exp-log.summary.word.exp': 'exponential equation',
    'eq.exp-log.summary.word.exp.meaning': 'An equation with the unknown in the exponent.',
    'eq.exp-log.summary.word.log': 'logarithmic equation',
    'eq.exp-log.summary.word.log.meaning': 'An equation with the unknown inside a logarithm.',
    'eq.exp-log.summary.word.take': 'take logarithms',
    'eq.exp-log.summary.word.take.meaning': 'Apply log or ln to both sides of an equation.',
    'eq.exp-log.summary.word.domain': 'domain',
    'eq.exp-log.summary.word.domain.meaning': 'All x for which every argument is positive.',
    'eq.exp-log.summary.word.false': 'false solution',
    'eq.exp-log.summary.word.false.meaning':
      'A solution of the transformed equation that is not in the domain.',

    'eq.exp-log.use.savings.who': 'Saving money',
    'eq.exp-log.use.savings.said':
      'How long does it take for CHF 8000 to grow to CHF 10,000 at 1 % interest? From {start} follows {eq}. After 23 years the goal is reached.',
    'eq.exp-log.use.savings.slider': 'Years',
    'eq.exp-log.use.savings.line': 'Balance',
    'eq.exp-log.use.bank.who': 'A commercial employee (Kauffrau EFZ) at a bank',
    'eq.exp-log.use.bank.said':
      'A customer asks: when will my money have doubled if it earns, say, 8 % a year? From {eq} follows {n}, so about 9 years. The rule of thumb "72 divided by the rate" gives the same.',
    'eq.exp-log.use.lab.who': 'A laboratory technician (Laborantin EFZ), chemistry',
    'eq.exp-log.use.lab.said':
      'She measures pH 4.5 and needs the concentration c of H⁺ ions in mol per litre. From pH = −log c follows {eq}, so {c} mol/l.',
    'eq.exp-log.use.carbon.who': 'An archaeologist after university',
    'eq.exp-log.use.carbon.said':
      'She dates a piece of wood with the carbon-14 method. Half of the carbon-14 decays in 5730 years. If 60 % is left, {eq}, so {t}. The wood is about 4220 years old.',
  },
  rm: {
    'eq.exp-log.sp.approx': 'var',
    'eq.exp-log.sp.greater': '{a} pli grond che {b}',
    'eq.exp-log.sp.ln': 'logaritmus natiral da {a}',
    'eq.exp-log.sp.log': 'logaritmus a basa {b} da {a}',
    'eq.exp-log.sp.log10': 'logaritmus decimal da {a}',
    'eq.exp-log.sp.power': '{b} a la potenza {e}',
    'eq.exp-log.set.letter': 'L',
    'eq.exp-log.set.read':
      '{size, select, none {L è la quantitad vida} one {L cuntegna mo {a}} other {L cuntegna {a} e {b}}}',
    'eq.exp-log.step.set': 'La quantitad da soluziuns è {set}.',

    'eq.exp.same-base.prompt.solve': 'Schlia senza calculatur: {eq}',
    'eq.exp.same-base.prompt.fraction':
      'Schlia senza calculatur ed inditgescha x sco fracziun: {eq}',
    'eq.exp.same-base.prompt.set': 'Schlia l’equaziun {eq}. Tge quantitad da soluziuns è correcta?',
    'eq.exp.same-base.step.as-power': 'Scriva il dumber a dretga sco potenza da {b}: {eq}',
    'eq.exp.same-base.step.as-power-reciprocal':
      'Ina valur inversa munta in exponent negativ. Scriva il dumber a dretga sco potenza da {b}: {eq}',
    'eq.exp.same-base.step.compare':
      '{eq}: La basa è la medema, pia èn er ils exponents eguals. {lin}',
    'eq.exp.same-base.step.solve': 'Schlia tenor x: {eq}',
    'eq.exp.same-base.step.common-base':
      'Scriva omaduas varts cun la basa cuminaivla {g}: {eq1} e {eq2}.',
    'eq.exp.same-base.step.power-of-power':
      'Potenza d’ina potenza: Ils exponents vegnan multiplitgads. {eq}',
    'eq.exp.same-base.step.both-base':
      'Scriva omaduas basas sco potenza da {g}. L’entir exponent vegn en la parantesa: {eq}',
    'eq.exp.same-base.step.brackets':
      'La basa è la medema, pia èn ils exponents eguals. Multiplitgescha las parantesas: {eq}',
    'eq.exp.same-base.step.collect': 'Metta tut ils x sin la vart sanestra: {eq}',
    'eq.exp.same-base.step.quadratic':
      'Metta tut sin ina vart: {eq}. Decumpona: {factored}, pia x = {a} u x = {b}.',
    'eq.exp.same-base.hint.idea':
      'Scriva omaduas varts sco potenza cun la medema basa. Lura ston ils exponents esser eguals.',
    'eq.exp.same-base.hint.count':
      'Multiplitgescha {b} cun sasez, fin che ti arrivas al dumber a dretga. Dumbra ils facturs.',
    'eq.exp.same-base.hint.reciprocal':
      'In dumber sut 1 è ina potenza da {b} cun exponent negativ: Ina valur inversa munta in minus en l’exponent.',
    'eq.exp.same-base.hint.common':
      'Il dumber a dretga n’è betg ina potenza da {b}. Scriva {b} ed il dumber a dretga sco potenzas da {g}.',
    'eq.exp.same-base.hint.power-of-power':
      'Tar ina potenza d’ina potenza vegnan ils exponents multiplitgads. Cumpara lura ils exponents.',
    'eq.exp.same-base.hint.common-both': 'Scriva omaduas basas sco potenza da {g}.',
    'eq.exp.same-base.hint.brackets':
      'L’entir exponent vegl vegn multiplitgà cun il nov exponent. Metta el en parantesas, er il dumber senza x.',
    'eq.exp.same-base.hint.quadratic':
      'Ils exponents èn eguals: Quai dat ina equaziun quadratica. Metta tut sin ina vart e decumpona.',
    'eq.exp.same-base.feedback.divide-values':
      'In exponent n’è betg in factur, perquai na dividas ti betg tras {b}. Dumonda: {b} a la potenza da quant dat il dumber a dretga?',
    'eq.exp.same-base.feedback.exponent-of-value-only':
      'Er la basa a sanestra sto daventar ina potenza da {g}: {eq}. Cumpara pir lura ils exponents.',
    'eq.exp.same-base.feedback.bracket-dropped':
      'L’entir exponent tutga en parantesas. Tar ina potenza d’ina potenza vegn l’entir exponent multiplitgà, er il dumber senza x.',
    'eq.exp.same-base.feedback.sign-lost':
      'Fa attenziun al segn: In dumber sut 1 dovra in exponent negativ.',
    'eq.exp.same-base.lesson.idea':
      '{eq1} dumonda in exponent. 32 è ina potenza da 2, pia {eq2}. Duas potenzas cun la medema basa èn mo eguals, sche ils exponents èn eguals: x = 5.',
    'eq.exp.same-base.lesson.common':
      'Tar {eq1} n’è 8 betg ina potenza da 4. Omadus èn dentant potenzas da 2: {eq2}. Pia {lin}.',

    'eq.exp.log.prompt.exact': 'Schlia {eq}. Inditgescha x exactamain, per exempel cun ln.',
    'eq.exp.log.prompt.round':
      'Schlia {eq} cun il calculatur. Arrunda x sin 2 posiziuns suenter il punct.',
    'eq.exp.log.prompt.savings':
      'Sin in conto da spargn èn {k} francs. Il tschains è {p} % per onn. Suenter quants onns èn quai {target} francs? Arrunda sin 2 posiziuns suenter il punct.',
    'eq.exp.log.prompt.subst': 'Schlia senza calculatur: {eq}',
    'eq.exp.log.unit.years': 'onns',
    'eq.exp.log.step.take-logs': 'Applitgescha il logaritmus sin omaduas varts: {eq}',
    'eq.exp.log.step.take-logs-both':
      'Applitgescha il logaritmus sin omaduas varts. Ils exponents vegnan sco facturs davant: {eq}',
    'eq.exp.log.step.bring-down': 'L’exponent vegn sco factur davant: {eq}',
    'eq.exp.log.step.divide': 'Divida tras {b}: {eq}',
    'eq.exp.log.step.ln-e':
      'Applitgescha ln: {eq}. ln è il logaritmus a basa e e annullescha e a la potenza x: {lin}',
    'eq.exp.log.step.isolate': 'Metta l’emprim la potenza suletta: Divida tras {a}. {eq}',
    'eq.exp.log.step.savings-model':
      'Cun {p} % tschains vegn il conto multiplitgà mintga onn cun {b}. Suenter x onns: {eq}',
    'eq.exp.log.step.divide-exponent': 'Divida tras {b}: {eq}',
    'eq.exp.log.step.solve-linear': 'Schlia l’equaziun lineara tenor x: {eq}',
    'eq.exp.log.step.expand': 'Multiplitgescha a dretga: {eq}',
    'eq.exp.log.step.collect-x':
      'Metta tut ils terms cun x a sanestra e tira x ora da la parantesa: {eq}. Divida lura tras la parantesa.',
    'eq.exp.log.step.substitute': 'Metta {u}. Lura è {sq}, e l’equaziun daventa {eq}.',
    'eq.exp.log.step.u-roots': 'Decumpona: {eq}, pia u = {a} u u = {b}.',
    'eq.exp.log.step.u-negative': '{eq} n’ha nagina soluziun: Ina potenza da {b} è adina positiva.',
    'eq.exp.log.step.u-back': 'I resta {eq}, e {pow}.',
    'eq.exp.log.hint.no-base':
      'Qua na datti nagina basa cuminaivla. Applitgescha il logaritmus sin omaduas varts, per exempel ln.',
    'eq.exp.log.hint.bring-down':
      'Tar il logaritmus d’ina potenza vegn l’exponent sco factur davant. Divida lura tras il logaritmus da la basa.',
    'eq.exp.log.hint.ln-e': 'ln è il logaritmus a basa e: El annullescha e a la potenza x.',
    'eq.exp.log.hint.isolate':
      'Metta l’emprim la potenza suletta: Divida omaduas varts tras {a}. Pir lura applitgeschas ti il logaritmus.',
    'eq.exp.log.hint.linear':
      'Suenter il logaritmus stat l’entir exponent sco factur davant. Schlia lura l’equaziun lineara tenor x.',
    'eq.exp.log.hint.both-sides':
      'Applitgescha il logaritmus sin omaduas varts. Omadus exponents vegnan sco facturs davant.',
    'eq.exp.log.hint.collect-x':
      'Multiplitgescha, metta tut ils terms cun x sin ina vart e tira x ora da la parantesa.',
    'eq.exp.log.hint.square': 'La potenza pli gronda è in quadrat: {eq}',
    'eq.exp.log.hint.substitute':
      'Metta {u}. Lura has ti ina equaziun quadratica per u. Ina potenza n’è mai negativa.',
    'eq.exp.log.feedback.coefficient-into-base':
      'L’emprim la potenza, lura giada: En {left} tutga mo la basa tar la potenza. Divida l’emprim tras {a}.',
    'eq.exp.log.feedback.coefficient-subtracted':
      'Il factur {a} è multiplitgà cun la potenza. Ti al eliminas cun divider, betg cun subtrair.',
    'eq.exp.log.feedback.quotient-merged':
      'Ina fracziun da dus logaritmus n’è betg il logaritmus d’ina fracziun. Quinta il logaritmus dal dumber tras il logaritmus da la basa.',
    'eq.exp.log.feedback.exponent-not-solved':
      'Quai è la valur da l’entir exponent {lin}. Schlia anc tenor x.',
    'eq.exp.log.lesson.no-base':
      '{eq} n’ha nagin exponent simpel: {low} e {high}. x è pia tranter 3 e 4.',
    'eq.exp.log.lesson.bring-down':
      'Il logaritmus fa d’in exponent in factur. Applitgescha il logaritmus sin omaduas varts e divida: {eq}',
    'eq.exp.log.lesson.check': 'Prova: {eq}. Arrunda pir a la fin.',
    'eq.exp.log.lesson.table':
      'Las potenzas da 2 en ina retscha: {row}. 10 è tranter 8 e 16, pia è x en {eq} tranter 3 e 4.',
    'eq.exp.log.lesson.nesting':
      'Emprova dumbers decimals: {a} è memia pitschen, {b} memia grond. x è tranter 3.3 e 3.4.',
    'eq.exp.log.lesson.exact':
      'Uschia vai pli svelt ed exactamain: Il logaritmus metta l’exponent davant. {eq}',

    'eq.log.prompt.solve': 'Schlia l’equaziun {eq}.',
    'eq.log.prompt.valid': 'Schlia {eq}. L’equaziun ha exactamain ina soluziun. Fa la prova.',
    'eq.log.prompt.round': 'Schlia {eq}. Arrunda x sin 2 posiziuns suenter il punct.',
    'eq.log.prompt.set': 'Schlia {eq}. Tge quantitad da soluziuns è correcta?',
    'eq.log.step.definition': '{eq1} munta {eq2}.',
    'eq.log.step.calculate': 'Quinta: {eq}',
    'eq.log.step.linear': 'Schlia tenor x: {eq}',
    'eq.log.step.check': 'Prova: {eq}.',
    'eq.log.step.equal':
      'Dus logaritmus a la medema basa èn mo eguals, sche ils numerus èn eguals: {eq}',
    'eq.log.step.check-numerus': 'Prova: Per x = {x} èn omadus numerus {u}, pia positivs.',
    'eq.log.step.domain':
      'L’emprim la quantitad da definiziun: Mintga numerus sto esser positiv. Quai vala per {cond}.',
    'eq.log.step.domain-square':
      'L’emprim la quantitad da definiziun: Il numerus sto esser positiv, pia {cond}.',
    'eq.log.step.product':
      'Lescha dal product: La summa dals logaritmus è il logaritmus dal product. {eq}',
    'eq.log.step.quadratic':
      'Multiplitgescha ed urdina: {eq}. Las soluziuns da questa equaziun èn {a} e {b}.',
    'eq.log.step.false':
      'Controlla la quantitad da definiziun: Per x = {x} è {u}, nagin numerus positiv. {x} è ina soluziun apparenta.',
    'eq.log.step.power': 'Lescha da la potenza: Il factur 2 daventa l’exponent en il numerus. {eq}',
    'eq.log.step.factor': 'Tira ora da la parantesa: {eq}, pia x = {a} u x = {b}.',
    'eq.log.step.false-zero':
      'x = 0 n’è betg en la quantitad da definiziun, perquai ch’il logaritmus da 0 n’ha nagina valur. 0 è ina soluziun apparenta.',
    'eq.log.step.square': '{eq}, pia x = {a} u x = {b}.',
    'eq.log.step.both-valid':
      'Prova cun la soluziun negativa: {eq} è positiv. Omaduas soluziuns èn en la quantitad da definiziun.',
    'eq.log.hint.definition':
      'In logaritmus è in exponent: Il logaritmus a basa b da u è k munta u = b a la potenza k.',
    'eq.log.hint.power': 'Quinta l’emprim {eq}.',
    'eq.log.hint.equal':
      'Sche dus logaritmus cun la medema basa han la medema valur, èn lur numerus eguals.',
    'eq.log.hint.product': 'Cumbinescha la summa cun la lescha dal product en in sulet logaritmus.',
    'eq.log.hint.power-law':
      'Scriva 2 giadas il logaritmus da x sco in sulet logaritmus: Il 2 daventa l’exponent.',
    'eq.log.hint.gate':
      'Mo dumbers positivs dastgan ir en in logaritmus. Remplazza a la fin mintga soluziun en mintga numerus.',
    'eq.log.hint.negative':
      'Remplazza mintga soluziun en il numerus. Er in dumber negativ po esser ina soluziun.',
    'eq.log.feedback.log-dropped':
      'Ti na dastgas betg simplamain laschar davent il log. Il logaritmus a basa b da u è k munta u = b a la potenza k.',
    'eq.log.feedback.base-times': 'Qua tutga ina potenza, betg in product: {eq}, ma {wrong}.',
    'eq.log.feedback.sum-merged':
      'Ina summa da logaritmus è il logaritmus dal product, betg da la summa.',
    'eq.log.feedback.false-solution-kept':
      '{x} n’è betg en la quantitad da definiziun: Il numerus {u} fiss {v}. Quai è ina soluziun apparenta.',
    'eq.log.feedback.negative-dropped':
      'Er il dumber negativ è ina soluziun. Controlla il numerus, betg il segn da x: {eq} è positiv.',
    'eq.log.lesson.gate':
      'En in logaritmus dastgan mo dumbers positivs. Scriva avant che quintar, tge x che dastgan passar questa porta. Suenter il quint tramettas ti mintga soluziun anc ina giada tras ella.',
    'eq.log.lesson.steps':
      'Uschia procedas ti: Determinar la quantitad da definiziun, far in sulet logaritmus, schliar il logaritmus cun la definiziun, schliar l’equaziun, controllar mintga soluziun.',
    'eq.log.lesson.why':
      'La lescha dal product vala mo per numerus positivs. Perquai po cumbinar dar ina soluziun apparenta: {eq} ha las soluziuns 5 e −2, ma mo 5 passa la prova.',

    'eq.exp-log.summary.h-same': 'Medema basa',
    'eq.exp-log.summary.same':
      'Duas potenzas cun la medema basa èn mo eguals, sche ils exponents èn eguals. Tschertga ina basa cuminaivla e cumpara ils exponents.',
    'eq.exp-log.summary.h-log': 'Applitgar il logaritmus',
    'eq.exp-log.summary.log':
      'Sch’i na dat nagina basa cuminaivla, applitgeschas ti il logaritmus sin omaduas varts. L’exponent vegn sco factur davant.',
    'eq.exp-log.summary.isolate':
      'Metta l’emprim la potenza suletta, lura applitgescha il logaritmus. Arrunda pir a la fin. Ina potenza è adina positiva: bˣ = c n’ha nagina soluziun per c ≤ 0.',
    'eq.exp-log.summary.h-logeq': 'Equaziuns logaritmicas',
    'eq.exp-log.summary.logeq':
      'In logaritmus è in exponent. Dus logaritmus a la medema basa èn eguals, sche ils numerus èn eguals.',
    'eq.exp-log.summary.gate':
      'L’emprim la quantitad da definiziun: Mintga numerus sto esser positiv. A la fin controllar mintga soluziun. Tge che n’è betg en la quantitad da definiziun, è ina soluziun apparenta.',
    'eq.exp-log.summary.word.exp': 'equaziun exponenziala',
    'eq.exp-log.summary.word.exp.meaning': 'Ina equaziun cun l’incognita en l’exponent.',
    'eq.exp-log.summary.word.log': 'equaziun logaritmica',
    'eq.exp-log.summary.word.log.meaning': 'Ina equaziun cun l’incognita en il numerus.',
    'eq.exp-log.summary.word.take': 'applitgar il logaritmus',
    'eq.exp-log.summary.word.take.meaning': 'Applitgar log u ln sin omaduas varts d’ina equaziun.',
    'eq.exp-log.summary.word.domain': 'quantitad da definiziun',
    'eq.exp-log.summary.word.domain.meaning': 'Tut ils x, per ils quals mintga numerus è positiv.',
    'eq.exp-log.summary.word.false': 'soluziun apparenta',
    'eq.exp-log.summary.word.false.meaning':
      'Ina soluziun da l’equaziun transfurmada che n’è betg en la quantitad da definiziun.',

    'eq.exp-log.use.savings.who': 'Cun spargnar',
    'eq.exp-log.use.savings.said':
      'Quant ditg dura quai, fin che 8000 francs creschan cun 1 % tschains sin 10’000 francs? Ord {start} resulta {eq}. Suenter 23 onns è la finamira cuntanschida.',
    'eq.exp-log.use.savings.slider': 'Onns',
    'eq.exp-log.use.savings.line': 'Conto',
    'eq.exp-log.use.bank.who': 'Ina commerzianta AFQ en ina banca',
    'eq.exp-log.use.bank.said':
      'In client dumonda: Cura è mes daners dublads, sch’els portan per exempel 8 % per onn? Ord {eq} resulta {n}, pia var 9 onns. La regla «72 tras la rata da tschains» dat il medem.',
    'eq.exp-log.use.lab.who': 'Ina laboranta AFQ, chemia',
    'eq.exp-log.use.lab.said':
      'Ella mesira pH 4.5 e dovra la concentraziun c dals ions H⁺ en mol per liter. Ord pH = −log c resulta {eq}, pia {c} mol/l.',
    'eq.exp-log.use.carbon.who': 'Ina archeologa suenter il studi',
    'eq.exp-log.use.carbon.said':
      'Ella determinescha la vegliadetgna d’in toc lain cun la metoda C-14. La mesadad dal C-14 sa decumpona en 5730 onns. Sch’i ha anc 60 %, vala {eq}, pia {t}. Il lain è var 4220 onns vegl.',
  },
}
