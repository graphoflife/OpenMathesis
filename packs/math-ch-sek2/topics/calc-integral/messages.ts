/**
 * Messages of calc.integral (theory.md sections 6, 8, 9 and 11). de-CH and en are written;
 * fr-CH (NNBSP before ? ! ; and NBSP before :), it-CH and rm are translations of de-CH.
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'calc.integral.sp.definite': 'Integral von {a} bis {b} über {f} d{v}',
    'calc.integral.sp.indefinite': 'Integral über {f} dx',

    'calc.int.antiderivative.prompt.check':
      'Gegeben ist {f}. Welche Funktion ist eine Stammfunktion von f?',
    'calc.int.antiderivative.prompt.find': 'Bestimme eine Stammfunktion: {int}',
    'calc.int.antiderivative.details.find':
      'Gib eine Stammfunktion F an. Die Konstante + C kannst du weglassen.',
    'calc.int.antiderivative.prompt.point':
      'Gegeben ist {f}. Bestimme die Stammfunktion F mit {cond}.',
    'calc.int.antiderivative.step.rewrite': 'Schreibe Wurzeln und Brüche zuerst als Potenzen:',
    'calc.int.antiderivative.step.rule.power':
      'Potenzregel: Erhöhe die Hochzahl um 1 und teile durch die neue Hochzahl.',
    'calc.int.antiderivative.step.rule.constant': 'Eine Konstante c hat die Stammfunktion c · x.',
    'calc.int.antiderivative.step.rule.sin': 'Eine Stammfunktion von sin x ist −cos x.',
    'calc.int.antiderivative.step.rule.cos': 'Eine Stammfunktion von cos x ist sin x.',
    'calc.int.antiderivative.step.rule.exp': 'eˣ ist seine eigene Stammfunktion.',
    'calc.int.antiderivative.step.rule.inv': 'Eine Stammfunktion von 1/x ist ln|x|.',
    'calc.int.antiderivative.step.rule.inner':
      'Die innere Funktion ist {u}. Integriere die äussere Funktion und teile durch die innere Ableitung {a}.',
    'calc.int.antiderivative.step.check-idea':
      'F ist eine Stammfunktion von f, wenn F abgeleitet wieder f gibt. Leite die Möglichkeiten ab.',
    'calc.int.antiderivative.step.check-derive': 'Nur diese Funktion gibt abgeleitet wieder f:',
    'calc.int.antiderivative.step.check': 'Kontrolle: Leite F ab. Das gibt wieder f.',
    'calc.int.antiderivative.step.family':
      'Alle Stammfunktionen unterscheiden sich nur um eine Konstante C:',
    'calc.int.antiderivative.step.insert': 'Setze x = {x0} ein und bestimme C:',
    'calc.int.antiderivative.hint.derive':
      'Frag dich: Welche Funktion gibt abgeleitet genau f? Kontrolliere am Schluss durch Ableiten.',
    'calc.int.antiderivative.hint.check': 'Leite jede Möglichkeit ab und vergleiche mit f.',
    'calc.int.antiderivative.hint.powers':
      'Integriere jeden Summanden einzeln: Hochzahl plus 1, dann durch die neue Hochzahl teilen.',
    'calc.int.antiderivative.hint.functions':
      'Lies die Ableitungsregeln rückwärts: (sin x)′ = cos x, (cos x)′ = −sin x, (eˣ)′ = eˣ, (ln|x|)′ = 1/x.',
    'calc.int.antiderivative.hint.rewrite':
      'Schreibe zuerst als Potenz: 1/x² = x⁻², √x = x^(1/2). Nur 1/x ist eine Ausnahme: ln|x|.',
    'calc.int.antiderivative.hint.inner':
      'Integriere die äussere Funktion und teile durch die innere Ableitung a.',
    'calc.int.antiderivative.hint.family':
      'Bestimme zuerst eine Stammfunktion und schreibe + C dazu.',
    'calc.int.antiderivative.hint.insert':
      'Setze x = {x0} ein. Die Bedingung gibt dir den Wert von C.',
    'calc.int.antiderivative.feedback.derive-instead':
      'Du hast abgeleitet statt integriert. Leite dein Ergebnis ab: Es muss wieder f geben.',
    'calc.int.antiderivative.feedback.no-division':
      'Die Hochzahl hast du richtig um 1 erhöht. Teile jetzt noch durch die neue Hochzahl: (x⁴)′ = 4x³, nicht x³.',
    'calc.int.antiderivative.feedback.divide-by-old':
      'Teile durch die neue Hochzahl, nicht durch die alte. Leite zur Kontrolle ab.',
    'calc.int.antiderivative.feedback.sin-sign':
      'Achte auf das Vorzeichen: (cos x)′ = −sin x. Darum ist −cos x eine Stammfunktion von sin x.',
    'calc.int.antiderivative.feedback.cos-sign':
      'Achte auf das Vorzeichen: (sin x)′ = cos x, ohne Minus. Darum ist sin x eine Stammfunktion von cos x.',
    'calc.int.antiderivative.feedback.constant-dropped':
      'Eine Konstante abgeleitet gibt 0. Eine Stammfunktion von 5 ist 5x, denn (5x)′ = 5.',
    'calc.int.antiderivative.feedback.inner-forgotten':
      'Leite dein Ergebnis mit der Kettenregel ab: Die innere Ableitung {a} kommt als Faktor dazu. Teile darum durch {a}.',
    'calc.int.antiderivative.feedback.inner-multiplied':
      'Beim Ableiten liefert die Kettenregel den Faktor {a}. Beim Integrieren musst du durch {a} teilen, nicht mit {a} multiplizieren.',
    'calc.int.antiderivative.feedback.power-of-minus-one':
      'Für 1/x = x⁻¹ geht die Potenzregel nicht: Du müsstest durch 0 teilen. Eine Stammfunktion von 1/x ist ln|x|.',
    'calc.int.antiderivative.lesson.undo':
      'Ableiten macht aus x³ den Term 3x². Integrieren geht den Weg zurück: Gesucht ist eine Funktion F, deren Ableitung f ist. F heisst Stammfunktion von f.',
    'calc.int.antiderivative.lesson.rules':
      'Für Potenzen: Erhöhe die Hochzahl um 1 und teile durch die neue Hochzahl. Summen und Faktoren bleiben stehen. Mit F ist auch F + C eine Stammfunktion, denn eine Konstante gibt abgeleitet 0.',
    'calc.int.antiderivative.lesson.functions':
      'Auch die anderen Regeln liest du rückwärts: sin x hat die Stammfunktion −cos x, cos x hat sin x, eˣ hat eˣ, und 1/x hat ln|x|.',
    'calc.int.antiderivative.lesson.check':
      'Kontrolliere immer durch Ableiten. Gibt deine Funktion abgeleitet wieder f, stimmt sie.',

    'calc.int.definite.prompt.eval': '{F} ist eine Stammfunktion von {f}. Berechne {int}.',
    'calc.int.definite.prompt.compute': 'Berechne {int}.',
    'calc.int.definite.details.exact': 'Gib den exakten Wert an. Du kannst π, e und ln verwenden.',
    'calc.int.definite.prompt.split':
      '{count, plural, one {Es gilt {g1}.} other {Es gilt {g1} und {g2}.}} Bestimme {int}.',
    'calc.int.definite.prompt.bound': 'Bestimme die obere Grenze b > 0 so, dass {eq} gilt.',
    'calc.int.definite.sp.bound': 'Integral von 0 bis b über {f} dx',
    'calc.int.definite.step.given':
      'F ist gegeben. Nach dem Hauptsatz ist das Integral F(b) − F(a).',
    'calc.int.definite.step.anti':
      'Bestimme eine Stammfunktion. Die Konstante C brauchst du nicht.',
    'calc.int.definite.step.anti-inner':
      'Bestimme eine Stammfunktion. Teile dabei durch die innere Ableitung {a}.',
    'calc.int.definite.step.reversed':
      'Die obere Grenze ist hier kleiner als die untere. Rechne trotzdem F(obere Grenze) − F(untere Grenze).',
    'calc.int.definite.step.insert':
      'Setze die obere Grenze ein und ziehe den Wert an der unteren Grenze ab:',
    'calc.int.definite.step.values.trig': 'Merke: sin 0 = 0, cos 0 = 1, sin(π/2) = 1, cos π = −1.',
    'calc.int.definite.step.values.ln': 'Merke: ln 1 = 0 und ln eᵏ = k.',
    'calc.int.definite.step.values.exp': 'Merke: e⁰ = 1. Den exakten Wert lässt du mit e stehen.',
    'calc.int.definite.step.split.sum':
      'Zwei Integrale, die aneinander anschliessen, kannst du addieren:',
    'calc.int.definite.step.split.diff':
      'Das ganze Integral ist die Summe der beiden Teile. Ziehe den bekannten Teil ab:',
    'calc.int.definite.step.split.flip':
      'Vertauschst du die Grenzen, ändert das Integral sein Vorzeichen:',
    'calc.int.definite.step.split.calc': 'Setze die Werte ein:',
    'calc.int.definite.step.bound.anti': 'Berechne das Integral mit der unbekannten Grenze b:',
    'calc.int.definite.step.bound.solve':
      'Löse nach b auf. Ziehe die {n, plural, =2 {Quadratwurzel} other {#. Wurzel}}:',
    'calc.int.definite.hint.theorem': 'Hauptsatz: Das Integral von a bis b ist F(b) − F(a).',
    'calc.int.definite.hint.upper-first':
      'Setze zuerst die obere Grenze ein. Den Wert an der unteren Grenze ziehst du in Klammern ab.',
    'calc.int.definite.hint.anti': 'Bestimme zuerst eine Stammfunktion F.',
    'calc.int.definite.hint.inner':
      'Die innere Ableitung ist {a}. Teile beim Integrieren durch {a}.',
    'calc.int.definite.hint.reversed':
      'Rechne wie immer F(obere Grenze) − F(untere Grenze). Das Ergebnis darf negativ sein.',
    'calc.int.definite.hint.split':
      'Integrale über aneinanderliegende Intervalle kannst du addieren.',
    'calc.int.definite.hint.split-add':
      'Zeichne die Grenzen auf einem Zahlenstrahl ein: Welcher Teil fehlt?',
    'calc.int.definite.hint.split-flip':
      'Vertauschte Grenzen geben das Integral mit dem anderen Vorzeichen.',
    'calc.int.definite.hint.bound':
      'Rechne das Integral mit der Grenze b aus. Das gibt einen Term in b.',
    'calc.int.definite.hint.bound-solve': 'Setze den Term gleich dem Wert und löse nach b auf.',
    'calc.int.definite.feedback.bounds-swapped':
      'Du hast die Grenzen vertauscht. Rechne obere Grenze minus untere Grenze: F(b) − F(a).',
    'calc.int.definite.feedback.flip':
      'Mit vertauschten Grenzen ändert sich das Vorzeichen des Integrals.',
    'calc.int.definite.feedback.upper-only':
      'Das Integral ist eine Differenz. Ziehe noch F(a) ab, den Wert an der unteren Grenze.',
    'calc.int.definite.feedback.integrand-at-bounds':
      'Du hast die Grenzen in f eingesetzt. Setze sie in die Stammfunktion F ein.',
    'calc.int.definite.feedback.no-inner-division':
      'Die Stammfunktion braucht den Faktor 1/{a}. Leite sie zur Kontrolle ab.',
    'calc.int.definite.lesson.strips':
      'Zerlege die Fläche unter dem Graphen in schmale Streifen. Jeder Streifen ist ungefähr f(x) hoch und Δx breit. Je schmaler die Streifen, desto genauer ist ihre Summe. Der Grenzwert heisst bestimmtes Integral.',
    'calc.int.definite.lesson.theorem':
      'Hauptsatz: Ist F eine Stammfunktion von f, dann ist das Integral von a bis b gleich F(b) − F(a). Du rechnest also mit der Stammfunktion statt mit Streifen.',
    'calc.int.definite.lesson.tap':
      'Ein Hahn liefert r(t) Liter pro Minute. In einer kurzen Zeit Δt kommen etwa r(t) · Δt Liter dazu. Das Integral addiert alle diese kleinen Mengen von a bis b.',
    'calc.int.definite.lesson.no-c':
      'Kennst du eine Funktion F, die die Gesamtmenge angibt, so kommen zwischen a und b genau F(b) − F(a) dazu. Die Konstante C fällt dabei weg. Liegt der Graph unter der x-Achse, zählt das Integral negativ.',

    'calc.int.area.prompt.interval':
      'Gegeben ist {f}. Berechne die Fläche zwischen dem Graphen von f und der x-Achse von x = {a} bis x = {b}.',
    'calc.int.area.prompt.closed':
      'Der Graph von {f} und die x-Achse schliessen eine Fläche ein. Berechne ihren Inhalt.',
    'calc.int.area.prompt.between':
      'Die Graphen von {f} und {g} schliessen eine Fläche ein. Berechne ihren Inhalt.',
    'calc.int.area.step.above':
      'Der Graph liegt von x = {a} bis x = {b} über der x-Achse. Die Fläche ist also das Integral.',
    'calc.int.area.step.zeros-limits': 'Die Grenzen sind die Nullstellen von f:',
    'calc.int.area.step.zeros-inside':
      'Suche die Nullstellen von f. Dort kann f das Vorzeichen wechseln:',
    'calc.int.area.step.intersections': 'Die Grenzen sind die Schnittstellen. Setze f(x) = g(x):',
    'calc.int.area.step.anti': 'Bestimme eine Stammfunktion:',
    'calc.int.area.step.anti-diff': 'Integriere die Differenz der beiden Funktionen:',
    'calc.int.area.step.one-piece': 'Berechne das Integral zwischen den Grenzen:',
    'calc.int.area.step.pieces': 'Berechne das Integral für jedes Stück zwischen zwei Grenzen:',
    'calc.int.area.step.add': 'Nimm jedes Stück positiv und addiere:',
    'calc.int.area.step.negative':
      'Das Integral ist negativ, weil die Fläche unter der x-Achse liegt. Die Fläche ist der Betrag:',
    'calc.int.area.step.negative-between':
      'Das Integral ist negativ, weil g hier über f liegt. Die Fläche ist der Betrag:',
    'calc.int.area.feedback.net-instead-of-area-between':
      'Die Graphen kreuzen sich in der Mitte, und die Stücke heben sich teilweise auf. Teile bei jeder Schnittstelle und nimm jedes Stück positiv.',
    'calc.int.area.hint.above':
      'Liegt der Graph über der x-Achse, ist die Fläche gleich dem Integral.',
    'calc.int.area.hint.integral': 'Bestimme eine Stammfunktion und rechne F(b) − F(a).',
    'calc.int.area.hint.zeros': 'Die Grenzen sind die Nullstellen. Setze f(x) = 0.',
    'calc.int.area.hint.positive':
      'Ist das Integral negativ, liegt die Fläche unter der x-Achse. Eine Fläche ist positiv.',
    'calc.int.area.hint.zeros-inside': 'Suche die Nullstellen von f zwischen den Grenzen.',
    'calc.int.area.hint.pieces':
      'Teile bei jeder Nullstelle. Integriere jedes Stück einzeln und addiere die Beträge.',
    'calc.int.area.hint.intersect': 'Die Grenzen sind die Schnittstellen: Löse f(x) = g(x).',
    'calc.int.area.hint.top': 'Integriere obere Kurve minus untere Kurve.',
    'calc.int.area.feedback.net-instead-of-area':
      'f wechselt das Vorzeichen, und die Stücke heben sich teilweise auf. Teile bei den Nullstellen und nimm jedes Stück positiv.',
    'calc.int.area.feedback.negative-area':
      'Das Integral ist negativ, weil der Graph unter der x-Achse liegt. Eine Fläche ist aber positiv: Nimm den Betrag.',
    'calc.int.area.feedback.swapped-graphs':
      'Du hast untere minus obere Kurve gerechnet. Rechne obere minus untere Kurve, dann ist die Fläche positiv.',
    'calc.int.area.feedback.one-limit-missing':
      'Die Grenzen sind die beiden Schnittstellen, nicht 0. Löse die Gleichung ganz: Sie hat zwei Lösungen.',
    'calc.int.area.feedback.areas-added-wrong':
      'Du hast die beiden Funktionen addiert. Die Fläche dazwischen ist die Differenz: obere minus untere Kurve.',
    'calc.int.area.lesson.signed':
      'Das Integral zählt Flächen über der x-Achse positiv und unter der x-Achse negativ. Bei x³ − x von −1 bis 1 heben sich die beiden Stücke auf: Das Integral ist 0, die Fläche aber 1/2.',
    'calc.int.area.lesson.method':
      'So findest du eine Fläche: Suche die Nullstellen im Intervall. Integriere jedes Stück zwischen zwei Grenzen. Nimm jedes Ergebnis positiv und addiere.',
    'calc.int.area.lesson.between':
      'Zwischen zwei Graphen rechnest du obere minus untere Kurve. Die Grenzen sind die Schnittstellen: Löse f(x) = g(x).',

    'calc.int.apply.prompt.stock.tank':
      'In einem Tank sind zu Beginn {s0} Liter Wasser. Ein Zufluss liefert {r} Liter pro Minute, t in Minuten. Wie viel Wasser ist nach {T} Minuten im Tank?',
    'calc.int.apply.prompt.stock.path':
      'Ein Velo ist zu Beginn {s0} m vom Start entfernt. Es fährt mit der Geschwindigkeit {r} in m/s, t in Sekunden. Wie weit ist es nach {T} Sekunden vom Start entfernt?',
    'calc.int.apply.prompt.mean': 'Berechne den Mittelwert von {f} im Intervall von {a} bis {b}.',
    'calc.int.apply.prompt.volume':
      'Der Graph von {f} dreht sich von x = {a} bis x = {b} um die x-Achse. Berechne das Volumen des Rotationskörpers.',
    'calc.int.apply.details.volume': 'Gib den exakten Wert mit π an.',
    'calc.int.apply.prompt.meaning':
      'In einen Tank fliesst Wasser mit r(t) Litern pro Minute, t in Minuten. Was gibt {int} an?',
    'calc.int.apply.option.meaning':
      '{m, select, change {um wie viele Liter die Wassermenge in den ersten {T} Minuten zunimmt} stock {wie viele Liter nach {T} Minuten im Tank sind} mean {wie viele Liter pro Minute im Mittel zufliessen} other {wie viele Liter pro Minute nach {T} Minuten zufliessen}}',
    'calc.int.apply.prompt.mean-rate':
      'In einen Tank fliessen {r} Liter pro Minute, t in Minuten. Wie viele Liter pro Minute fliessen in den ersten {T} Minuten im Mittel zu?',
    'calc.int.apply.step.change.tank': 'Das Integral der Rate ist die Wassermenge, die dazukommt:',
    'calc.int.apply.step.change.path':
      'Das Integral der Geschwindigkeit ist der zurückgelegte Weg:',
    'calc.int.apply.step.stock.tank': 'Menge am Ende = Menge am Anfang + Zufluss:',
    'calc.int.apply.step.stock.path': 'Abstand am Ende = Abstand am Anfang + zurückgelegter Weg:',
    'calc.int.apply.step.stock-result.tank': 'Im Tank sind dann {v} Liter.',
    'calc.int.apply.step.stock-result.path': 'Das Velo ist dann {v} m vom Start entfernt.',
    'calc.int.apply.step.mean-integral': 'Berechne zuerst das Integral über das Intervall:',
    'calc.int.apply.step.mean-divide': 'Teile durch die Länge des Intervalls, {len}:',
    'calc.int.apply.step.mean-divide-pi': 'Teile durch die Länge des Intervalls:',
    'calc.int.apply.step.mean-rate-result': 'Im Mittel fliessen {v} Liter pro Minute zu.',
    'calc.int.apply.step.discs':
      'Zerlege den Körper in dünne Scheiben. Eine Scheibe hat den Radius f(x), also das Volumen π · f(x)² · dx.',
    'calc.int.apply.step.square': 'Quadriere zuerst die Funktion:',
    'calc.int.apply.step.volume-integral': 'Integriere das Quadrat über das Intervall:',
    'calc.int.apply.step.times-pi': 'Multipliziere mit π:',
    'calc.int.apply.step.meaning-sum':
      'r(t) · Δt ist die Wassermenge, die in einer kurzen Zeit Δt dazukommt. Das Integral addiert alle diese Mengen.',
    'calc.int.apply.step.meaning-units':
      'Einheiten: Liter pro Minute mal Minuten gibt Liter. Das Integral ist eine Menge, keine Rate.',
    'calc.int.apply.step.meaning-result':
      'Das Integral gibt an, um wie viele Liter die Wassermenge in den ersten {T} Minuten zunimmt. Was am Anfang schon im Tank war, zählt nicht mit.',
    'calc.int.apply.hint.change':
      'Das Integral der Rate von 0 bis T gibt die Änderung des Bestands.',
    'calc.int.apply.hint.stock': 'Zähle den Anfangsbestand zur Änderung dazu.',
    'calc.int.apply.hint.mean': 'Mittelwert = Integral geteilt durch die Länge des Intervalls.',
    'calc.int.apply.hint.mean-check':
      'Kontrolle: Der Mittelwert liegt zwischen dem kleinsten und dem grössten Funktionswert.',
    'calc.int.apply.hint.volume': 'Rotationsvolumen: V = π mal das Integral von f(x)².',
    'calc.int.apply.hint.square-first':
      'Quadriere f(x) zuerst, dann integriere, dann multipliziere mit π.',
    'calc.int.apply.hint.meaning':
      'Denk an kleine Schritte: r(t) · Δt ist die Menge in einer kurzen Zeit.',
    'calc.int.apply.hint.units':
      'Rechne mit den Einheiten: Liter pro Minute mal Minuten gibt Liter.',
    'calc.int.apply.feedback.volume-no-pi':
      'Jede Scheibe ist ein Kreis mit der Fläche π · r². Multipliziere noch mit π.',
    'calc.int.apply.feedback.volume-not-squared':
      'Der Radius einer Scheibe ist f(x), ihre Fläche π · f(x)². Quadriere f(x) vor dem Integrieren.',
    'calc.int.apply.feedback.volume-square-of-integral':
      'Quadriere f(x) vor dem Integrieren, nicht das Ergebnis des Integrals.',
    'calc.int.apply.feedback.stock-without-initial':
      'Das Integral gibt nur die Änderung an. Zähle den Anfangsbestand dazu.',
    'calc.int.apply.feedback.rate-times-time':
      'Die Rate ändert sich mit der Zeit. Rate mal Zeit stimmt nur bei einer konstanten Rate. Integriere die Rate.',
    'calc.int.apply.feedback.mean-no-division':
      'Das Integral ist die Gesamtmenge. Für den Mittelwert teilst du noch durch die Länge des Intervalls.',
    'calc.int.apply.feedback.mean-of-endpoints':
      'Der Mittelwert der beiden Randwerte stimmt nur bei linearen Funktionen. Rechne mit dem Integral.',
    'calc.int.apply.lesson.stock':
      'Kennst du die Änderungsrate, gibt das Integral die Änderung des Bestands. Bestand am Ende = Anfangsbestand + Integral der Rate. Einheiten: Liter pro Minute mal Minuten gibt Liter.',
    'calc.int.apply.lesson.mean':
      'Der Mittelwert einer Funktion auf einem Intervall ist die Höhe des Rechtecks mit derselben Fläche: Integral geteilt durch die Intervalllänge.',
    'calc.int.apply.lesson.discs':
      'Dreht sich ein Graph um die x-Achse, entsteht ein Rotationskörper. Er besteht aus dünnen Scheiben mit dem Radius f(x). Darum ist das Volumen π mal das Integral von f(x)².',

    'calc.integral.summary.h-anti': 'Stammfunktionen',
    'calc.integral.summary.anti':
      'F ist eine Stammfunktion von f, wenn F′ = f. Mit F ist auch F + C eine Stammfunktion.',
    'calc.integral.summary.functions': 'Die Ableitungsregeln rückwärts gelesen:',
    'calc.integral.summary.inner':
      'Bei einer linearen inneren Funktion teilst du durch die innere Ableitung a:',
    'calc.integral.summary.h-definite': 'Das bestimmte Integral',
    'calc.integral.summary.theorem':
      'Hauptsatz: Das Integral von a bis b ist F(b) − F(a). Über der x-Achse zählt es positiv, darunter negativ.',
    'calc.integral.summary.h-area': 'Flächen',
    'calc.integral.summary.signed':
      'Das Integral von x³ − x von −1 bis 1 ist 0, die Fläche aber 1/2. Teile bei den Nullstellen und nimm jedes Stück positiv.',
    'calc.integral.summary.between':
      'Zwischen zwei Kurven: obere minus untere Kurve, die Grenzen sind die Schnittstellen.',
    'calc.integral.summary.h-apply': 'Anwendungen',
    'calc.integral.summary.apply':
      'Bestand = Anfangsbestand + Integral der Rate. Mittelwert und Rotationsvolumen:',
    'calc.integral.summary.word.antiderivative': 'Stammfunktion',
    'calc.integral.summary.word.antiderivative.meaning': 'eine Funktion F mit F′ = f',
    'calc.integral.summary.word.indefinite': 'unbestimmtes Integral',
    'calc.integral.summary.word.indefinite.meaning': 'alle Stammfunktionen F + C',
    'calc.integral.summary.word.definite': 'bestimmtes Integral',
    'calc.integral.summary.word.definite.meaning':
      'die Zahl F(b) − F(a), eine Fläche mit Vorzeichen',
    'calc.integral.summary.word.limits': 'Integrationsgrenzen',
    'calc.integral.summary.word.limits.meaning':
      'die Zahlen a und b unten und oben am Integralzeichen',
    'calc.integral.summary.word.theorem': 'Hauptsatz',
    'calc.integral.summary.word.theorem.meaning': 'Integrieren und Ableiten sind Umkehrungen',
    'calc.integral.summary.word.mean': 'Mittelwert',
    'calc.integral.summary.word.mean.meaning': 'Integral geteilt durch die Intervalllänge',
    'calc.integral.summary.word.solid': 'Rotationskörper',
    'calc.integral.summary.word.solid.meaning':
      'ein Körper, der entsteht, wenn sich ein Graph um die x-Achse dreht',
    'calc.integral.summary.word.rate': 'Änderungsrate',
    'calc.integral.summary.word.rate.meaning':
      'wie schnell sich ein Bestand ändert, zum Beispiel Liter pro Minute',

    'calc.integral.use.tank.who': 'Eine Hauswartin füllt ein Schwimmbecken',
    'calc.integral.use.tank.said':
      'Der Zufluss in ein Becken ist nicht immer gleich stark. Kennt man die Rate in Litern pro Minute, gibt das Integral die Wassermenge, die dazukommt. Mit r(t) = 0.3t² + 2 kommen in 10 Minuten 120 Liter dazu.',
    'calc.integral.use.tank.time': 'Zeit in Minuten',
    'calc.integral.use.tank.added': 'Zugeflossene Menge',
    'calc.integral.use.energy.who': 'Ein Haushalt mit einem Stromzähler',
    'calc.integral.use.energy.said':
      'Der Zähler misst die Leistung in Kilowatt, die sich laufend ändert. Die Energie in Kilowattstunden ist das Integral der Leistung über die Zeit. Bezahlt wird die Energie, nicht die Leistung.',
    'calc.integral.use.turned.who': 'Ein Polymechaniker',
    'calc.integral.use.turned.said':
      'Ein Drehteil hat ein gebogenes Profil. Dreht sich die Profilkurve um die Achse, ist das Volumen π mal das Integral der quadrierten Kurve. Daraus folgen Masse und Materialbedarf.',
    'calc.integral.use.embankment.who': 'Eine Bauingenieurin',
    'calc.integral.use.embankment.said':
      'Für einen Damm oder ein Flussbett braucht sie die Querschnittsfläche. Das Profil ist eine Kurve, die Fläche darunter ein Integral. Mal die Länge gibt das Volumen der Erde.',
    'calc.integral.use.physics.who': 'Wer Physik oder Technik studiert',
    'calc.integral.use.physics.said':
      'Der Weg ist das Integral der Geschwindigkeit, die Arbeit das Integral der Kraft. Später kommen Differenzialgleichungen und Wahrscheinlichkeitsdichten dazu: Überall ist ein Integral eine aufsummierte Menge.',
  },
  'fr-CH': {
    'calc.integral.sp.definite': 'intégrale de {a} à {b} de {f} d{v}',
    'calc.integral.sp.indefinite': 'intégrale de {f} dx',
    'calc.int.antiderivative.prompt.check':
      'On donne {f}. Quelle fonction est une primitive de f ?',
    'calc.int.antiderivative.prompt.find': 'Détermine une primitive : {int}',
    'calc.int.antiderivative.details.find':
      'Donne une primitive F. Tu peux omettre la constante + C.',
    'calc.int.antiderivative.prompt.point': 'On donne {f}. Détermine la primitive F avec {cond}.',
    'calc.int.antiderivative.step.rewrite':
      'Écris d’abord les racines et les fractions sous forme de puissances :',
    'calc.int.antiderivative.step.rule.power':
      'Règle des puissances : augmente l’exposant de 1 et divise par le nouvel exposant.',
    'calc.int.antiderivative.step.rule.constant': 'Une constante c a pour primitive c · x.',
    'calc.int.antiderivative.step.rule.sin': 'Une primitive de sin x est −cos x.',
    'calc.int.antiderivative.step.rule.cos': 'Une primitive de cos x est sin x.',
    'calc.int.antiderivative.step.rule.exp': 'eˣ est sa propre primitive.',
    'calc.int.antiderivative.step.rule.inv': 'Une primitive de 1/x est ln|x|.',
    'calc.int.antiderivative.step.rule.inner':
      'La fonction intérieure est {u}. Intègre la fonction extérieure et divise par la dérivée intérieure {a}.',
    'calc.int.antiderivative.step.check-idea':
      'F est une primitive de f si la dérivée de F est f. Dérive les possibilités.',
    'calc.int.antiderivative.step.check-derive':
      'Seule cette fonction redonne f quand on la dérive :',
    'calc.int.antiderivative.step.check': 'Contrôle : dérive F. Tu obtiens de nouveau f.',
    'calc.int.antiderivative.step.family':
      'Toutes les primitives ne diffèrent que d’une constante C :',
    'calc.int.antiderivative.step.insert': 'Remplace x par {x0} et détermine C :',
    'calc.int.antiderivative.hint.derive':
      'Demande-toi : quelle fonction a exactement f pour dérivée ? À la fin, contrôle en dérivant.',
    'calc.int.antiderivative.hint.check': 'Dérive chaque possibilité et compare avec f.',
    'calc.int.antiderivative.hint.powers':
      'Intègre chaque terme séparément : exposant plus 1, puis divise par le nouvel exposant.',
    'calc.int.antiderivative.hint.functions':
      'Lis les règles de dérivation à l’envers : (sin x)′ = cos x, (cos x)′ = −sin x, (eˣ)′ = eˣ, (ln|x|)′ = 1/x.',
    'calc.int.antiderivative.hint.rewrite':
      'Écris d’abord sous forme de puissance : 1/x² = x⁻², √x = x^(1/2). Seul 1/x fait exception : ln|x|.',
    'calc.int.antiderivative.hint.inner':
      'Intègre la fonction extérieure et divise par la dérivée intérieure a.',
    'calc.int.antiderivative.hint.family': 'Détermine d’abord une primitive et ajoute + C.',
    'calc.int.antiderivative.hint.insert':
      'Remplace x par {x0}. La condition te donne la valeur de C.',
    'calc.int.antiderivative.feedback.derive-instead':
      'Tu as dérivé au lieu d’intégrer. Dérive ton résultat : tu dois retrouver f.',
    'calc.int.antiderivative.feedback.no-division':
      'Tu as bien augmenté l’exposant de 1. Divise maintenant par le nouvel exposant : (x⁴)′ = 4x³, pas x³.',
    'calc.int.antiderivative.feedback.divide-by-old':
      'Divise par le nouvel exposant, pas par l’ancien. Dérive pour contrôler.',
    'calc.int.antiderivative.feedback.sin-sign':
      'Attention au signe : (cos x)′ = −sin x. C’est pourquoi −cos x est une primitive de sin x.',
    'calc.int.antiderivative.feedback.cos-sign':
      'Attention au signe : (sin x)′ = cos x, sans moins. C’est pourquoi sin x est une primitive de cos x.',
    'calc.int.antiderivative.feedback.constant-dropped':
      'La dérivée d’une constante est 0. Une primitive de 5 est 5x, car (5x)′ = 5.',
    'calc.int.antiderivative.feedback.inner-forgotten':
      'Dérive ton résultat avec la règle de la chaîne : la dérivée intérieure {a} apparaît comme facteur. Divise donc par {a}.',
    'calc.int.antiderivative.feedback.inner-multiplied':
      'En dérivant, la règle de la chaîne donne le facteur {a}. En intégrant, tu dois diviser par {a}, pas multiplier par {a}.',
    'calc.int.antiderivative.feedback.power-of-minus-one':
      'Pour 1/x = x⁻¹, la règle des puissances ne marche pas : tu devrais diviser par 0. Une primitive de 1/x est ln|x|.',
    'calc.int.antiderivative.lesson.undo':
      'Dériver transforme x³ en 3x². Intégrer fait le chemin inverse : on cherche une fonction F dont la dérivée est f. F s’appelle une primitive de f.',
    'calc.int.antiderivative.lesson.rules':
      'Pour les puissances : augmente l’exposant de 1 et divise par le nouvel exposant. Les sommes et les facteurs restent. Avec F, F + C est aussi une primitive, car la dérivée d’une constante est 0.',
    'calc.int.antiderivative.lesson.functions':
      'Tu lis aussi les autres règles à l’envers : sin x a pour primitive −cos x, cos x a sin x, eˣ a eˣ, et 1/x a ln|x|.',
    'calc.int.antiderivative.lesson.check':
      'Contrôle toujours en dérivant. Si ta fonction redonne f, elle est juste.',
    'calc.int.definite.prompt.eval': '{F} est une primitive de {f}. Calcule {int}.',
    'calc.int.definite.prompt.compute': 'Calcule {int}.',
    'calc.int.definite.details.exact': 'Donne la valeur exacte. Tu peux utiliser π, e et ln.',
    'calc.int.definite.prompt.split':
      '{count, plural, one {On a {g1}.} other {On a {g1} et {g2}.}} Détermine {int}.',
    'calc.int.definite.prompt.bound': 'Détermine la borne supérieure b > 0 telle que {eq}.',
    'calc.int.definite.sp.bound': 'intégrale de 0 à b de {f} dx',
    'calc.int.definite.step.given':
      'F est donnée. Selon le théorème fondamental, l’intégrale vaut F(b) − F(a).',
    'calc.int.definite.step.anti': 'Détermine une primitive. Tu n’as pas besoin de la constante C.',
    'calc.int.definite.step.anti-inner':
      'Détermine une primitive. Divise par la dérivée intérieure {a}.',
    'calc.int.definite.step.reversed':
      'La borne supérieure est ici plus petite que la borne inférieure. Calcule quand même F(borne supérieure) − F(borne inférieure).',
    'calc.int.definite.step.insert':
      'Remplace x par la borne supérieure et soustrais la valeur à la borne inférieure :',
    'calc.int.definite.step.values.trig':
      'À retenir : sin 0 = 0, cos 0 = 1, sin(π/2) = 1, cos π = −1.',
    'calc.int.definite.step.values.ln': 'À retenir : ln 1 = 0 et ln eᵏ = k.',
    'calc.int.definite.step.values.exp': 'À retenir : e⁰ = 1. Laisse la valeur exacte avec e.',
    'calc.int.definite.step.split.sum': 'Deux intégrales qui se suivent peuvent s’additionner :',
    'calc.int.definite.step.split.diff':
      'L’intégrale entière est la somme des deux parties. Soustrais la partie connue :',
    'calc.int.definite.step.split.flip': 'Si tu échanges les bornes, l’intégrale change de signe :',
    'calc.int.definite.step.split.calc': 'Remplace par les valeurs :',
    'calc.int.definite.step.bound.anti': 'Calcule l’intégrale avec la borne inconnue b :',
    'calc.int.definite.step.bound.solve':
      'Résous en b. Extrais la {n, plural, =2 {racine carrée} other {racine #-ième}} :',
    'calc.int.definite.hint.theorem':
      'Théorème fondamental : l’intégrale de a à b vaut F(b) − F(a).',
    'calc.int.definite.hint.upper-first':
      'Remplace d’abord par la borne supérieure. Soustrais entre parenthèses la valeur à la borne inférieure.',
    'calc.int.definite.hint.anti': 'Détermine d’abord une primitive F.',
    'calc.int.definite.hint.inner': 'La dérivée intérieure est {a}. En intégrant, divise par {a}.',
    'calc.int.definite.hint.reversed':
      'Calcule comme toujours F(borne supérieure) − F(borne inférieure). Le résultat peut être négatif.',
    'calc.int.definite.hint.split':
      'Les intégrales sur des intervalles adjacents peuvent s’additionner.',
    'calc.int.definite.hint.split-add':
      'Place les bornes sur une droite numérique : quelle partie manque ?',
    'calc.int.definite.hint.split-flip':
      'Des bornes échangées donnent l’intégrale de signe opposé.',
    'calc.int.definite.hint.bound':
      'Calcule l’intégrale avec la borne b. Tu obtiens un terme en b.',
    'calc.int.definite.hint.bound-solve': 'Pose le terme égal à la valeur et résous en b.',
    'calc.int.definite.feedback.bounds-swapped':
      'Tu as échangé les bornes. Calcule borne supérieure moins borne inférieure : F(b) − F(a).',
    'calc.int.definite.feedback.flip': 'Avec des bornes échangées, le signe de l’intégrale change.',
    'calc.int.definite.feedback.upper-only':
      'L’intégrale est une différence. Soustrais encore F(a), la valeur à la borne inférieure.',
    'calc.int.definite.feedback.integrand-at-bounds':
      'Tu as remplacé les bornes dans f. Remplace-les dans la primitive F.',
    'calc.int.definite.feedback.no-inner-division':
      'La primitive a besoin du facteur 1/{a}. Dérive-la pour contrôler.',
    'calc.int.definite.lesson.strips':
      'Découpe la surface sous le graphe en bandes étroites. Chaque bande mesure environ f(x) de haut et Δx de large. Plus les bandes sont étroites, plus leur somme est précise. La limite s’appelle l’intégrale définie.',
    'calc.int.definite.lesson.theorem':
      'Théorème fondamental : si F est une primitive de f, l’intégrale de a à b vaut F(b) − F(a). Tu calcules donc avec la primitive au lieu des bandes.',
    'calc.int.definite.lesson.tap':
      'Un robinet débite r(t) litres par minute. Pendant un court instant Δt, il arrive environ r(t) · Δt litres. L’intégrale additionne toutes ces petites quantités de a à b.',
    'calc.int.definite.lesson.no-c':
      'Si tu connais une fonction F qui donne la quantité totale, il arrive exactement F(b) − F(a) entre a et b. La constante C disparaît. Si le graphe est sous l’axe des x, l’intégrale compte négativement.',
    'calc.int.area.prompt.interval':
      'On donne {f}. Calcule l’aire entre le graphe de f et l’axe des x, de x = {a} à x = {b}.',
    'calc.int.area.prompt.closed':
      'Le graphe de {f} et l’axe des x délimitent une surface. Calcule son aire.',
    'calc.int.area.prompt.between':
      'Les graphes de {f} et {g} délimitent une surface. Calcule son aire.',
    'calc.int.area.step.above':
      'Le graphe est au-dessus de l’axe des x de x = {a} à x = {b}. L’aire est donc l’intégrale.',
    'calc.int.area.step.zeros-limits': 'Les bornes sont les zéros de f :',
    'calc.int.area.step.zeros-inside':
      'Cherche les zéros de f. C’est là que f peut changer de signe :',
    'calc.int.area.step.intersections':
      'Les bornes sont les abscisses des points d’intersection. Pose f(x) = g(x) :',
    'calc.int.area.step.anti': 'Détermine une primitive :',
    'calc.int.area.step.anti-diff': 'Intègre la différence des deux fonctions :',
    'calc.int.area.step.one-piece': 'Calcule l’intégrale entre les bornes :',
    'calc.int.area.step.pieces': 'Calcule l’intégrale de chaque morceau entre deux bornes :',
    'calc.int.area.step.add': 'Prends chaque morceau en positif et additionne :',
    'calc.int.area.step.negative':
      'L’intégrale est négative, car la surface est sous l’axe des x. L’aire est la valeur absolue :',
    'calc.int.area.step.negative-between':
      'L’intégrale est négative, car g est ici au-dessus de f. L’aire est la valeur absolue :',
    'calc.int.area.feedback.net-instead-of-area-between':
      'Les graphes se croisent au milieu et les morceaux se compensent en partie. Sépare à chaque point d’intersection et prends chaque morceau en positif.',
    'calc.int.area.hint.above':
      'Si le graphe est au-dessus de l’axe des x, l’aire est égale à l’intégrale.',
    'calc.int.area.hint.integral': 'Détermine une primitive et calcule F(b) − F(a).',
    'calc.int.area.hint.zeros': 'Les bornes sont les zéros. Pose f(x) = 0.',
    'calc.int.area.hint.positive':
      'Si l’intégrale est négative, la surface est sous l’axe des x. Une aire est positive.',
    'calc.int.area.hint.zeros-inside': 'Cherche les zéros de f entre les bornes.',
    'calc.int.area.hint.pieces':
      'Sépare à chaque zéro. Intègre chaque morceau séparément et additionne les valeurs absolues.',
    'calc.int.area.hint.intersect':
      'Les bornes sont les abscisses des points d’intersection : résous f(x) = g(x).',
    'calc.int.area.hint.top': 'Intègre la courbe supérieure moins la courbe inférieure.',
    'calc.int.area.feedback.net-instead-of-area':
      'f change de signe et les morceaux se compensent en partie. Sépare aux zéros et prends chaque morceau en positif.',
    'calc.int.area.feedback.negative-area':
      'L’intégrale est négative, car le graphe est sous l’axe des x. Mais une aire est positive : prends la valeur absolue.',
    'calc.int.area.feedback.swapped-graphs':
      'Tu as calculé courbe inférieure moins courbe supérieure. Calcule courbe supérieure moins courbe inférieure, l’aire sera alors positive.',
    'calc.int.area.feedback.one-limit-missing':
      'Les bornes sont les deux abscisses d’intersection, pas 0. Résous toute l’équation : elle a deux solutions.',
    'calc.int.area.feedback.areas-added-wrong':
      'Tu as additionné les deux fonctions. L’aire entre elles est la différence : courbe supérieure moins courbe inférieure.',
    'calc.int.area.lesson.signed':
      'L’intégrale compte positivement les surfaces au-dessus de l’axe des x et négativement celles en dessous. Pour x³ − x de −1 à 1, les deux morceaux se compensent : l’intégrale vaut 0, mais l’aire vaut 1/2.',
    'calc.int.area.lesson.method':
      'Voici comment trouver une aire : cherche les zéros dans l’intervalle. Intègre chaque morceau entre deux bornes. Prends chaque résultat en positif et additionne.',
    'calc.int.area.lesson.between':
      'Entre deux graphes, tu calcules courbe supérieure moins courbe inférieure. Les bornes sont les abscisses des points d’intersection : résous f(x) = g(x).',
    'calc.int.apply.prompt.stock.tank':
      'Un réservoir contient au début {s0} litres d’eau. Une arrivée débite {r} litres par minute, t en minutes. Combien d’eau y a-t-il dans le réservoir après {T} minutes ?',
    'calc.int.apply.prompt.stock.path':
      'Un vélo est au début à {s0} m du départ. Il roule à la vitesse {r} en m/s, t en secondes. À quelle distance du départ est-il après {T} secondes ?',
    'calc.int.apply.prompt.mean': 'Calcule la valeur moyenne de {f} sur l’intervalle de {a} à {b}.',
    'calc.int.apply.prompt.volume':
      'Le graphe de {f} tourne autour de l’axe des x de x = {a} à x = {b}. Calcule le volume du solide de révolution.',
    'calc.int.apply.details.volume': 'Donne la valeur exacte avec π.',
    'calc.int.apply.prompt.meaning':
      'De l’eau coule dans un réservoir à raison de r(t) litres par minute, t en minutes. Qu’indique {int} ?',
    'calc.int.apply.option.meaning':
      '{m, select, change {de combien de litres la quantité d’eau augmente pendant les {T} premières minutes} stock {combien de litres il y a dans le réservoir après {T} minutes} mean {combien de litres par minute arrivent en moyenne} other {combien de litres par minute arrivent après {T} minutes}}',
    'calc.int.apply.prompt.mean-rate':
      'Dans un réservoir arrivent {r} litres par minute, t en minutes. Combien de litres par minute arrivent en moyenne pendant les {T} premières minutes ?',
    'calc.int.apply.step.change.tank': 'L’intégrale du débit est la quantité d’eau qui s’ajoute :',
    'calc.int.apply.step.change.path': 'L’intégrale de la vitesse est la distance parcourue :',
    'calc.int.apply.step.stock.tank': 'Quantité finale = quantité initiale + apport :',
    'calc.int.apply.step.stock.path': 'Distance finale = distance initiale + distance parcourue :',
    'calc.int.apply.step.stock-result.tank': 'Il y a alors {v} litres dans le réservoir.',
    'calc.int.apply.step.stock-result.path': 'Le vélo est alors à {v} m du départ.',
    'calc.int.apply.step.mean-integral': 'Calcule d’abord l’intégrale sur l’intervalle :',
    'calc.int.apply.step.mean-divide': 'Divise par la longueur de l’intervalle, {len} :',
    'calc.int.apply.step.mean-divide-pi': 'Divise par la longueur de l’intervalle :',
    'calc.int.apply.step.mean-rate-result': 'En moyenne, {v} litres par minute arrivent.',
    'calc.int.apply.step.discs':
      'Découpe le solide en disques minces. Un disque a pour rayon f(x), donc pour volume π · f(x)² · dx.',
    'calc.int.apply.step.square': 'Élève d’abord la fonction au carré :',
    'calc.int.apply.step.volume-integral': 'Intègre le carré sur l’intervalle :',
    'calc.int.apply.step.times-pi': 'Multiplie par π :',
    'calc.int.apply.step.meaning-sum':
      'r(t) · Δt est la quantité d’eau qui s’ajoute pendant un court instant Δt. L’intégrale additionne toutes ces quantités.',
    'calc.int.apply.step.meaning-units':
      'Unités : litres par minute fois minutes donne des litres. L’intégrale est une quantité, pas un débit.',
    'calc.int.apply.step.meaning-result':
      'L’intégrale indique de combien de litres la quantité d’eau augmente pendant les {T} premières minutes. Ce qui était déjà dans le réservoir au début ne compte pas.',
    'calc.int.apply.hint.change': 'L’intégrale du débit de 0 à T donne la variation du stock.',
    'calc.int.apply.hint.stock': 'Ajoute le stock initial à la variation.',
    'calc.int.apply.hint.mean':
      'Valeur moyenne = intégrale divisée par la longueur de l’intervalle.',
    'calc.int.apply.hint.mean-check':
      'Contrôle : la valeur moyenne se situe entre la plus petite et la plus grande valeur de la fonction.',
    'calc.int.apply.hint.volume': 'Volume de révolution : V = π fois l’intégrale de f(x)².',
    'calc.int.apply.hint.square-first':
      'Élève d’abord f(x) au carré, puis intègre, puis multiplie par π.',
    'calc.int.apply.hint.meaning':
      'Pense à de petits pas : r(t) · Δt est la quantité pendant un court instant.',
    'calc.int.apply.hint.units':
      'Calcule avec les unités : litres par minute fois minutes donne des litres.',
    'calc.int.apply.feedback.volume-no-pi':
      'Chaque disque est un cercle d’aire π · r². Multiplie encore par π.',
    'calc.int.apply.feedback.volume-not-squared':
      'Le rayon d’un disque est f(x), son aire π · f(x)². Élève f(x) au carré avant d’intégrer.',
    'calc.int.apply.feedback.volume-square-of-integral':
      'Élève f(x) au carré avant d’intégrer, pas le résultat de l’intégrale.',
    'calc.int.apply.feedback.stock-without-initial':
      'L’intégrale n’indique que la variation. Ajoute le stock initial.',
    'calc.int.apply.feedback.rate-times-time':
      'Le débit change avec le temps. Débit fois temps ne vaut que pour un débit constant. Intègre le débit.',
    'calc.int.apply.feedback.mean-no-division':
      'L’intégrale est la quantité totale. Pour la valeur moyenne, divise encore par la longueur de l’intervalle.',
    'calc.int.apply.feedback.mean-of-endpoints':
      'La moyenne des deux valeurs aux bords n’est juste que pour les fonctions linéaires. Calcule avec l’intégrale.',
    'calc.int.apply.lesson.stock':
      'Si tu connais le taux de variation, l’intégrale donne la variation du stock. Stock final = stock initial + intégrale du taux. Unités : litres par minute fois minutes donne des litres.',
    'calc.int.apply.lesson.mean':
      'La valeur moyenne d’une fonction sur un intervalle est la hauteur du rectangle de même aire : intégrale divisée par la longueur de l’intervalle.',
    'calc.int.apply.lesson.discs':
      'Quand un graphe tourne autour de l’axe des x, il engendre un solide de révolution. Il est formé de disques minces de rayon f(x). Son volume est donc π fois l’intégrale de f(x)².',
    'calc.integral.summary.h-anti': 'Primitives',
    'calc.integral.summary.anti':
      'F est une primitive de f si F′ = f. Avec F, F + C est aussi une primitive.',
    'calc.integral.summary.functions': 'Les règles de dérivation lues à l’envers :',
    'calc.integral.summary.inner':
      'Avec une fonction intérieure linéaire, tu divises par la dérivée intérieure a :',
    'calc.integral.summary.h-definite': 'L’intégrale définie',
    'calc.integral.summary.theorem':
      'Théorème fondamental : l’intégrale de a à b vaut F(b) − F(a). Au-dessus de l’axe des x elle compte positivement, en dessous négativement.',
    'calc.integral.summary.h-area': 'Aires',
    'calc.integral.summary.signed':
      'L’intégrale de x³ − x de −1 à 1 vaut 0, mais l’aire vaut 1/2. Sépare aux zéros et prends chaque morceau en positif.',
    'calc.integral.summary.between':
      'Entre deux courbes : courbe supérieure moins courbe inférieure, les bornes sont les abscisses des points d’intersection.',
    'calc.integral.summary.h-apply': 'Applications',
    'calc.integral.summary.apply':
      'Stock = stock initial + intégrale du taux. Valeur moyenne et volume de révolution :',
    'calc.integral.summary.word.antiderivative': 'primitive',
    'calc.integral.summary.word.antiderivative.meaning': 'une fonction F avec F′ = f',
    'calc.integral.summary.word.indefinite': 'intégrale indéfinie',
    'calc.integral.summary.word.indefinite.meaning': 'toutes les primitives F + C',
    'calc.integral.summary.word.definite': 'intégrale définie',
    'calc.integral.summary.word.definite.meaning': 'le nombre F(b) − F(a), une aire avec signe',
    'calc.integral.summary.word.limits': 'bornes d’intégration',
    'calc.integral.summary.word.limits.meaning':
      'les nombres a et b en bas et en haut du signe intégral',
    'calc.integral.summary.word.theorem': 'théorème fondamental',
    'calc.integral.summary.word.theorem.meaning':
      'intégrer et dériver sont des opérations inverses',
    'calc.integral.summary.word.mean': 'valeur moyenne',
    'calc.integral.summary.word.mean.meaning': 'intégrale divisée par la longueur de l’intervalle',
    'calc.integral.summary.word.solid': 'solide de révolution',
    'calc.integral.summary.word.solid.meaning':
      'un solide engendré quand un graphe tourne autour de l’axe des x',
    'calc.integral.summary.word.rate': 'taux de variation',
    'calc.integral.summary.word.rate.meaning':
      'la rapidité avec laquelle un stock change, par exemple en litres par minute',
    'calc.integral.use.tank.who': 'Une concierge remplit une piscine',
    'calc.integral.use.tank.said':
      'L’arrivée d’eau dans un bassin n’est pas toujours aussi forte. Si on connaît le débit en litres par minute, l’intégrale donne la quantité d’eau qui s’ajoute. Avec r(t) = 0,3t² + 2, il arrive 120 litres en 10 minutes.',
    'calc.integral.use.tank.time': 'Temps en minutes',
    'calc.integral.use.tank.added': 'Quantité arrivée',
    'calc.integral.use.energy.who': 'Un ménage avec un compteur électrique',
    'calc.integral.use.energy.said':
      'Le compteur mesure la puissance en kilowatts, qui change en permanence. L’énergie en kilowattheures est l’intégrale de la puissance sur le temps. On paie l’énergie, pas la puissance.',
    'calc.integral.use.turned.who': 'Un polymécanicien CFC',
    'calc.integral.use.turned.said':
      'Une pièce tournée a un profil courbe. Si la courbe du profil tourne autour de l’axe, le volume vaut π fois l’intégrale de la courbe au carré. On en déduit la masse et le besoin en matériau.',
    'calc.integral.use.embankment.who': 'Une ingénieure civile',
    'calc.integral.use.embankment.said':
      'Pour une digue ou un lit de rivière, elle a besoin de l’aire de la section. Le profil est une courbe, l’aire en dessous est une intégrale. Multipliée par la longueur, elle donne le volume de terre.',
    'calc.integral.use.physics.who': 'Qui étudie la physique ou la technique',
    'calc.integral.use.physics.said':
      'La distance est l’intégrale de la vitesse, le travail l’intégrale de la force. Plus tard viennent les équations différentielles et les densités de probabilité : partout, une intégrale est une quantité additionnée.',
  },
  'it-CH': {
    'calc.integral.sp.definite': 'integrale da {a} a {b} di {f} d{v}',
    'calc.integral.sp.indefinite': 'integrale di {f} dx',
    'calc.int.antiderivative.prompt.check': 'È data {f}. Quale funzione è una primitiva di f?',
    'calc.int.antiderivative.prompt.find': 'Determina una primitiva: {int}',
    'calc.int.antiderivative.details.find':
      'Indica una primitiva F. Puoi omettere la costante + C.',
    'calc.int.antiderivative.prompt.point': 'È data {f}. Determina la primitiva F con {cond}.',
    'calc.int.antiderivative.step.rewrite': 'Scrivi prima radici e frazioni come potenze:',
    'calc.int.antiderivative.step.rule.power':
      'Regola delle potenze: aumenta l’esponente di 1 e dividi per il nuovo esponente.',
    'calc.int.antiderivative.step.rule.constant': 'Una costante c ha come primitiva c · x.',
    'calc.int.antiderivative.step.rule.sin': 'Una primitiva di sin x è −cos x.',
    'calc.int.antiderivative.step.rule.cos': 'Una primitiva di cos x è sin x.',
    'calc.int.antiderivative.step.rule.exp': 'eˣ è la propria primitiva.',
    'calc.int.antiderivative.step.rule.inv': 'Una primitiva di 1/x è ln|x|.',
    'calc.int.antiderivative.step.rule.inner':
      'La funzione interna è {u}. Integra la funzione esterna e dividi per la derivata interna {a}.',
    'calc.int.antiderivative.step.check-idea':
      'F è una primitiva di f se la derivata di F è f. Deriva le possibilità.',
    'calc.int.antiderivative.step.check-derive': 'Solo questa funzione, derivata, dà di nuovo f:',
    'calc.int.antiderivative.step.check': 'Controllo: deriva F. Ottieni di nuovo f.',
    'calc.int.antiderivative.step.family':
      'Tutte le primitive differiscono solo per una costante C:',
    'calc.int.antiderivative.step.insert': 'Sostituisci x = {x0} e determina C:',
    'calc.int.antiderivative.hint.derive':
      'Chiediti: quale funzione ha come derivata esattamente f? Alla fine controlla derivando.',
    'calc.int.antiderivative.hint.check': 'Deriva ogni possibilità e confrontala con f.',
    'calc.int.antiderivative.hint.powers':
      'Integra ogni addendo da solo: esponente più 1, poi dividi per il nuovo esponente.',
    'calc.int.antiderivative.hint.functions':
      'Leggi le regole di derivazione al contrario: (sin x)′ = cos x, (cos x)′ = −sin x, (eˣ)′ = eˣ, (ln|x|)′ = 1/x.',
    'calc.int.antiderivative.hint.rewrite':
      'Scrivi prima come potenza: 1/x² = x⁻², √x = x^(1/2). Solo 1/x fa eccezione: ln|x|.',
    'calc.int.antiderivative.hint.inner':
      'Integra la funzione esterna e dividi per la derivata interna a.',
    'calc.int.antiderivative.hint.family': 'Determina prima una primitiva e aggiungi + C.',
    'calc.int.antiderivative.hint.insert':
      'Sostituisci x = {x0}. La condizione ti dà il valore di C.',
    'calc.int.antiderivative.feedback.derive-instead':
      'Hai derivato invece di integrare. Deriva il tuo risultato: deve dare di nuovo f.',
    'calc.int.antiderivative.feedback.no-division':
      'Hai aumentato correttamente l’esponente di 1. Ora dividi anche per il nuovo esponente: (x⁴)′ = 4x³, non x³.',
    'calc.int.antiderivative.feedback.divide-by-old':
      'Dividi per il nuovo esponente, non per il vecchio. Per controllare, deriva.',
    'calc.int.antiderivative.feedback.sin-sign':
      'Attenzione al segno: (cos x)′ = −sin x. Per questo −cos x è una primitiva di sin x.',
    'calc.int.antiderivative.feedback.cos-sign':
      'Attenzione al segno: (sin x)′ = cos x, senza meno. Per questo sin x è una primitiva di cos x.',
    'calc.int.antiderivative.feedback.constant-dropped':
      'La derivata di una costante è 0. Una primitiva di 5 è 5x, perché (5x)′ = 5.',
    'calc.int.antiderivative.feedback.inner-forgotten':
      'Deriva il tuo risultato con la regola della catena: la derivata interna {a} compare come fattore. Quindi dividi per {a}.',
    'calc.int.antiderivative.feedback.inner-multiplied':
      'Derivando, la regola della catena dà il fattore {a}. Integrando devi dividere per {a}, non moltiplicare per {a}.',
    'calc.int.antiderivative.feedback.power-of-minus-one':
      'Per 1/x = x⁻¹ la regola delle potenze non funziona: dovresti dividere per 0. Una primitiva di 1/x è ln|x|.',
    'calc.int.antiderivative.lesson.undo':
      'Derivando, x³ diventa 3x². Integrare fa il percorso inverso: si cerca una funzione F la cui derivata è f. F si chiama primitiva di f.',
    'calc.int.antiderivative.lesson.rules':
      'Per le potenze: aumenta l’esponente di 1 e dividi per il nuovo esponente. Somme e fattori restano. Con F anche F + C è una primitiva, perché la derivata di una costante è 0.',
    'calc.int.antiderivative.lesson.functions':
      'Leggi al contrario anche le altre regole: sin x ha la primitiva −cos x, cos x ha sin x, eˣ ha eˣ, e 1/x ha ln|x|.',
    'calc.int.antiderivative.lesson.check':
      'Controlla sempre derivando. Se la tua funzione derivata dà di nuovo f, è giusta.',
    'calc.int.definite.prompt.eval': '{F} è una primitiva di {f}. Calcola {int}.',
    'calc.int.definite.prompt.compute': 'Calcola {int}.',
    'calc.int.definite.details.exact': 'Indica il valore esatto. Puoi usare π, e e ln.',
    'calc.int.definite.prompt.split':
      '{count, plural, one {Vale {g1}.} other {Valgono {g1} e {g2}.}} Determina {int}.',
    'calc.int.definite.prompt.bound': 'Determina l’estremo superiore b > 0 in modo che valga {eq}.',
    'calc.int.definite.sp.bound': 'integrale da 0 a b di {f} dx',
    'calc.int.definite.step.given':
      'F è data. Per il teorema fondamentale l’integrale è F(b) − F(a).',
    'calc.int.definite.step.anti': 'Determina una primitiva. Non ti serve la costante C.',
    'calc.int.definite.step.anti-inner':
      'Determina una primitiva. Dividi per la derivata interna {a}.',
    'calc.int.definite.step.reversed':
      'Qui l’estremo superiore è minore di quello inferiore. Calcola comunque F(estremo superiore) − F(estremo inferiore).',
    'calc.int.definite.step.insert':
      'Sostituisci l’estremo superiore e sottrai il valore all’estremo inferiore:',
    'calc.int.definite.step.values.trig':
      'Ricorda: sin 0 = 0, cos 0 = 1, sin(π/2) = 1, cos π = −1.',
    'calc.int.definite.step.values.ln': 'Ricorda: ln 1 = 0 e ln eᵏ = k.',
    'calc.int.definite.step.values.exp': 'Ricorda: e⁰ = 1. Lascia il valore esatto con e.',
    'calc.int.definite.step.split.sum': 'Due integrali consecutivi si possono sommare:',
    'calc.int.definite.step.split.diff':
      'L’intero integrale è la somma delle due parti. Sottrai la parte nota:',
    'calc.int.definite.step.split.flip': 'Se scambi gli estremi, l’integrale cambia segno:',
    'calc.int.definite.step.split.calc': 'Sostituisci i valori:',
    'calc.int.definite.step.bound.anti': 'Calcola l’integrale con l’estremo incognito b:',
    'calc.int.definite.step.bound.solve':
      'Risolvi rispetto a b. Estrai la {n, plural, =2 {radice quadrata} other {radice #-esima}}:',
    'calc.int.definite.hint.theorem': 'Teorema fondamentale: l’integrale da a a b è F(b) − F(a).',
    'calc.int.definite.hint.upper-first':
      'Sostituisci prima l’estremo superiore. Il valore all’estremo inferiore lo sottrai tra parentesi.',
    'calc.int.definite.hint.anti': 'Determina prima una primitiva F.',
    'calc.int.definite.hint.inner': 'La derivata interna è {a}. Integrando, dividi per {a}.',
    'calc.int.definite.hint.reversed':
      'Calcola come sempre F(estremo superiore) − F(estremo inferiore). Il risultato può essere negativo.',
    'calc.int.definite.hint.split': 'Gli integrali su intervalli adiacenti si possono sommare.',
    'calc.int.definite.hint.split-add':
      'Disegna gli estremi su una retta numerica: quale parte manca?',
    'calc.int.definite.hint.split-flip':
      'Estremi scambiati danno l’integrale con il segno opposto.',
    'calc.int.definite.hint.bound': 'Calcola l’integrale con l’estremo b. Ottieni un termine in b.',
    'calc.int.definite.hint.bound-solve':
      'Poni il termine uguale al valore e risolvi rispetto a b.',
    'calc.int.definite.feedback.bounds-swapped':
      'Hai scambiato gli estremi. Calcola estremo superiore meno estremo inferiore: F(b) − F(a).',
    'calc.int.definite.feedback.flip': 'Con gli estremi scambiati cambia il segno dell’integrale.',
    'calc.int.definite.feedback.upper-only':
      'L’integrale è una differenza. Sottrai anche F(a), il valore all’estremo inferiore.',
    'calc.int.definite.feedback.integrand-at-bounds':
      'Hai sostituito gli estremi in f. Sostituiscili nella primitiva F.',
    'calc.int.definite.feedback.no-inner-division':
      'La primitiva ha bisogno del fattore 1/{a}. Per controllare, derivala.',
    'calc.int.definite.lesson.strips':
      'Dividi la superficie sotto il grafico in strisce strette. Ogni striscia è alta circa f(x) e larga Δx. Più le strisce sono strette, più la loro somma è precisa. Il limite si chiama integrale definito.',
    'calc.int.definite.lesson.theorem':
      'Teorema fondamentale: se F è una primitiva di f, l’integrale da a a b è uguale a F(b) − F(a). Calcoli quindi con la primitiva invece che con le strisce.',
    'calc.int.definite.lesson.tap':
      'Un rubinetto eroga r(t) litri al minuto. In un breve tempo Δt arrivano circa r(t) · Δt litri. L’integrale somma tutte queste piccole quantità da a a b.',
    'calc.int.definite.lesson.no-c':
      'Se conosci una funzione F che dà la quantità totale, tra a e b arrivano esattamente F(b) − F(a). La costante C si elimina. Se il grafico è sotto l’asse x, l’integrale conta negativo.',
    'calc.int.area.prompt.interval':
      'È data {f}. Calcola l’area tra il grafico di f e l’asse x da x = {a} a x = {b}.',
    'calc.int.area.prompt.closed':
      'Il grafico di {f} e l’asse x racchiudono una superficie. Calcola la sua area.',
    'calc.int.area.prompt.between':
      'I grafici di {f} e {g} racchiudono una superficie. Calcola la sua area.',
    'calc.int.area.step.above':
      'Il grafico sta sopra l’asse x da x = {a} a x = {b}. L’area è quindi l’integrale.',
    'calc.int.area.step.zeros-limits': 'Gli estremi sono gli zeri di f:',
    'calc.int.area.step.zeros-inside': 'Cerca gli zeri di f. Lì f può cambiare segno:',
    'calc.int.area.step.intersections':
      'Gli estremi sono le ascisse delle intersezioni. Poni f(x) = g(x):',
    'calc.int.area.step.anti': 'Determina una primitiva:',
    'calc.int.area.step.anti-diff': 'Integra la differenza delle due funzioni:',
    'calc.int.area.step.one-piece': 'Calcola l’integrale tra gli estremi:',
    'calc.int.area.step.pieces': 'Calcola l’integrale di ogni pezzo tra due estremi:',
    'calc.int.area.step.add': 'Prendi ogni pezzo positivo e somma:',
    'calc.int.area.step.negative':
      'L’integrale è negativo perché la superficie sta sotto l’asse x. L’area è il valore assoluto:',
    'calc.int.area.step.negative-between':
      'L’integrale è negativo perché qui g sta sopra f. L’area è il valore assoluto:',
    'calc.int.area.feedback.net-instead-of-area-between':
      'I grafici si incrociano a metà e i pezzi si compensano in parte. Dividi a ogni intersezione e prendi ogni pezzo positivo.',
    'calc.int.area.hint.above': 'Se il grafico sta sopra l’asse x, l’area è uguale all’integrale.',
    'calc.int.area.hint.integral': 'Determina una primitiva e calcola F(b) − F(a).',
    'calc.int.area.hint.zeros': 'Gli estremi sono gli zeri. Poni f(x) = 0.',
    'calc.int.area.hint.positive':
      'Se l’integrale è negativo, la superficie sta sotto l’asse x. Un’area è positiva.',
    'calc.int.area.hint.zeros-inside': 'Cerca gli zeri di f tra gli estremi.',
    'calc.int.area.hint.pieces':
      'Dividi a ogni zero. Integra ogni pezzo da solo e somma i valori assoluti.',
    'calc.int.area.hint.intersect':
      'Gli estremi sono le ascisse delle intersezioni: risolvi f(x) = g(x).',
    'calc.int.area.hint.top': 'Integra la curva superiore meno la curva inferiore.',
    'calc.int.area.feedback.net-instead-of-area':
      'f cambia segno e i pezzi si compensano in parte. Dividi agli zeri e prendi ogni pezzo positivo.',
    'calc.int.area.feedback.negative-area':
      'L’integrale è negativo perché il grafico sta sotto l’asse x. Ma un’area è positiva: prendi il valore assoluto.',
    'calc.int.area.feedback.swapped-graphs':
      'Hai calcolato curva inferiore meno curva superiore. Calcola curva superiore meno curva inferiore, così l’area è positiva.',
    'calc.int.area.feedback.one-limit-missing':
      'Gli estremi sono le due ascisse delle intersezioni, non 0. Risolvi l’equazione per intero: ha due soluzioni.',
    'calc.int.area.feedback.areas-added-wrong':
      'Hai sommato le due funzioni. L’area tra di esse è la differenza: curva superiore meno curva inferiore.',
    'calc.int.area.lesson.signed':
      'L’integrale conta positive le superfici sopra l’asse x e negative quelle sotto. Per x³ − x da −1 a 1 i due pezzi si compensano: l’integrale è 0, ma l’area è 1/2.',
    'calc.int.area.lesson.method':
      'Così trovi un’area: cerca gli zeri nell’intervallo. Integra ogni pezzo tra due estremi. Prendi ogni risultato positivo e somma.',
    'calc.int.area.lesson.between':
      'Tra due grafici calcoli curva superiore meno curva inferiore. Gli estremi sono le ascisse delle intersezioni: risolvi f(x) = g(x).',
    'calc.int.apply.prompt.stock.tank':
      'In un serbatoio ci sono all’inizio {s0} litri d’acqua. Un afflusso eroga {r} litri al minuto, t in minuti. Quanta acqua c’è nel serbatoio dopo {T} minuti?',
    'calc.int.apply.prompt.stock.path':
      'Una bicicletta è all’inizio a {s0} m dalla partenza. Va con la velocità {r} in m/s, t in secondi. A che distanza dalla partenza si trova dopo {T} secondi?',
    'calc.int.apply.prompt.mean': 'Calcola il valore medio di {f} nell’intervallo da {a} a {b}.',
    'calc.int.apply.prompt.volume':
      'Il grafico di {f} ruota attorno all’asse x da x = {a} a x = {b}. Calcola il volume del solido di rotazione.',
    'calc.int.apply.details.volume': 'Indica il valore esatto con π.',
    'calc.int.apply.prompt.meaning':
      'In un serbatoio scorre acqua con r(t) litri al minuto, t in minuti. Che cosa indica {int}?',
    'calc.int.apply.option.meaning':
      '{m, select, change {di quanti litri aumenta la quantità d’acqua nei primi {T} minuti} stock {quanti litri ci sono nel serbatoio dopo {T} minuti} mean {quanti litri al minuto affluiscono in media} other {quanti litri al minuto affluiscono dopo {T} minuti}}',
    'calc.int.apply.prompt.mean-rate':
      'In un serbatoio affluiscono {r} litri al minuto, t in minuti. Quanti litri al minuto affluiscono in media nei primi {T} minuti?',
    'calc.int.apply.step.change.tank':
      'L’integrale della portata è la quantità d’acqua che si aggiunge:',
    'calc.int.apply.step.change.path': 'L’integrale della velocità è lo spazio percorso:',
    'calc.int.apply.step.stock.tank': 'Quantità finale = quantità iniziale + afflusso:',
    'calc.int.apply.step.stock.path': 'Distanza finale = distanza iniziale + spazio percorso:',
    'calc.int.apply.step.stock-result.tank': 'Nel serbatoio ci sono allora {v} litri.',
    'calc.int.apply.step.stock-result.path': 'La bicicletta è allora a {v} m dalla partenza.',
    'calc.int.apply.step.mean-integral': 'Calcola prima l’integrale sull’intervallo:',
    'calc.int.apply.step.mean-divide': 'Dividi per la lunghezza dell’intervallo, {len}:',
    'calc.int.apply.step.mean-divide-pi': 'Dividi per la lunghezza dell’intervallo:',
    'calc.int.apply.step.mean-rate-result': 'In media affluiscono {v} litri al minuto.',
    'calc.int.apply.step.discs':
      'Dividi il solido in dischi sottili. Un disco ha raggio f(x), quindi volume π · f(x)² · dx.',
    'calc.int.apply.step.square': 'Eleva prima al quadrato la funzione:',
    'calc.int.apply.step.volume-integral': 'Integra il quadrato sull’intervallo:',
    'calc.int.apply.step.times-pi': 'Moltiplica per π:',
    'calc.int.apply.step.meaning-sum':
      'r(t) · Δt è la quantità d’acqua che si aggiunge in un breve tempo Δt. L’integrale somma tutte queste quantità.',
    'calc.int.apply.step.meaning-units':
      'Unità: litri al minuto per minuti dà litri. L’integrale è una quantità, non una portata.',
    'calc.int.apply.step.meaning-result':
      'L’integrale indica di quanti litri aumenta la quantità d’acqua nei primi {T} minuti. Quello che c’era già all’inizio nel serbatoio non conta.',
    'calc.int.apply.hint.change':
      'L’integrale della portata da 0 a T dà la variazione della quantità.',
    'calc.int.apply.hint.stock': 'Aggiungi la quantità iniziale alla variazione.',
    'calc.int.apply.hint.mean': 'Valore medio = integrale diviso per la lunghezza dell’intervallo.',
    'calc.int.apply.hint.mean-check':
      'Controllo: il valore medio sta tra il valore più piccolo e quello più grande della funzione.',
    'calc.int.apply.hint.volume': 'Volume di rotazione: V = π per l’integrale di f(x)².',
    'calc.int.apply.hint.square-first':
      'Eleva prima al quadrato f(x), poi integra, poi moltiplica per π.',
    'calc.int.apply.hint.meaning':
      'Pensa a piccoli passi: r(t) · Δt è la quantità in un breve tempo.',
    'calc.int.apply.hint.units': 'Calcola con le unità: litri al minuto per minuti dà litri.',
    'calc.int.apply.feedback.volume-no-pi':
      'Ogni disco è un cerchio di area π · r². Moltiplica ancora per π.',
    'calc.int.apply.feedback.volume-not-squared':
      'Il raggio di un disco è f(x), la sua area π · f(x)². Eleva al quadrato f(x) prima di integrare.',
    'calc.int.apply.feedback.volume-square-of-integral':
      'Eleva al quadrato f(x) prima di integrare, non il risultato dell’integrale.',
    'calc.int.apply.feedback.stock-without-initial':
      'L’integrale indica solo la variazione. Aggiungi la quantità iniziale.',
    'calc.int.apply.feedback.rate-times-time':
      'La portata cambia con il tempo. Portata per tempo vale solo per una portata costante. Integra la portata.',
    'calc.int.apply.feedback.mean-no-division':
      'L’integrale è la quantità totale. Per il valore medio dividi ancora per la lunghezza dell’intervallo.',
    'calc.int.apply.feedback.mean-of-endpoints':
      'La media dei due valori agli estremi vale solo per le funzioni lineari. Calcola con l’integrale.',
    'calc.int.apply.lesson.stock':
      'Se conosci il tasso di variazione, l’integrale dà la variazione della quantità. Quantità finale = quantità iniziale + integrale del tasso. Unità: litri al minuto per minuti dà litri.',
    'calc.int.apply.lesson.mean':
      'Il valore medio di una funzione su un intervallo è l’altezza del rettangolo con la stessa area: integrale diviso per la lunghezza dell’intervallo.',
    'calc.int.apply.lesson.discs':
      'Se un grafico ruota attorno all’asse x, nasce un solido di rotazione. È formato da dischi sottili di raggio f(x). Per questo il volume è π per l’integrale di f(x)².',
    'calc.integral.summary.h-anti': 'Primitive',
    'calc.integral.summary.anti':
      'F è una primitiva di f se F′ = f. Con F anche F + C è una primitiva.',
    'calc.integral.summary.functions': 'Le regole di derivazione lette al contrario:',
    'calc.integral.summary.inner':
      'Con una funzione interna lineare dividi per la derivata interna a:',
    'calc.integral.summary.h-definite': 'L’integrale definito',
    'calc.integral.summary.theorem':
      'Teorema fondamentale: l’integrale da a a b è F(b) − F(a). Sopra l’asse x conta positivo, sotto negativo.',
    'calc.integral.summary.h-area': 'Aree',
    'calc.integral.summary.signed':
      'L’integrale di x³ − x da −1 a 1 è 0, ma l’area è 1/2. Dividi agli zeri e prendi ogni pezzo positivo.',
    'calc.integral.summary.between':
      'Tra due curve: curva superiore meno curva inferiore, gli estremi sono le ascisse delle intersezioni.',
    'calc.integral.summary.h-apply': 'Applicazioni',
    'calc.integral.summary.apply':
      'Quantità = quantità iniziale + integrale del tasso. Valore medio e volume di rotazione:',
    'calc.integral.summary.word.antiderivative': 'primitiva',
    'calc.integral.summary.word.antiderivative.meaning': 'una funzione F con F′ = f',
    'calc.integral.summary.word.indefinite': 'integrale indefinito',
    'calc.integral.summary.word.indefinite.meaning': 'tutte le primitive F + C',
    'calc.integral.summary.word.definite': 'integrale definito',
    'calc.integral.summary.word.definite.meaning': 'il numero F(b) − F(a), un’area con segno',
    'calc.integral.summary.word.limits': 'estremi di integrazione',
    'calc.integral.summary.word.limits.meaning':
      'i numeri a e b in basso e in alto accanto al segno di integrale',
    'calc.integral.summary.word.theorem': 'teorema fondamentale',
    'calc.integral.summary.word.theorem.meaning': 'integrare e derivare sono operazioni inverse',
    'calc.integral.summary.word.mean': 'valore medio',
    'calc.integral.summary.word.mean.meaning': 'integrale diviso per la lunghezza dell’intervallo',
    'calc.integral.summary.word.solid': 'solido di rotazione',
    'calc.integral.summary.word.solid.meaning':
      'un solido che nasce quando un grafico ruota attorno all’asse x',
    'calc.integral.summary.word.rate': 'tasso di variazione',
    'calc.integral.summary.word.rate.meaning':
      'quanto velocemente cambia una quantità, per esempio litri al minuto',
    'calc.integral.use.tank.who': 'Una custode riempie una piscina',
    'calc.integral.use.tank.said':
      'L’afflusso in una vasca non è sempre ugualmente forte. Se si conosce la portata in litri al minuto, l’integrale dà la quantità d’acqua che si aggiunge. Con r(t) = 0,3t² + 2 in 10 minuti arrivano 120 litri.',
    'calc.integral.use.tank.time': 'Tempo in minuti',
    'calc.integral.use.tank.added': 'Quantità affluita',
    'calc.integral.use.energy.who': 'Una famiglia con un contatore elettrico',
    'calc.integral.use.energy.said':
      'Il contatore misura la potenza in kilowatt, che cambia di continuo. L’energia in kilowattora è l’integrale della potenza nel tempo. Si paga l’energia, non la potenza.',
    'calc.integral.use.turned.who': 'Un polimeccanico AFC',
    'calc.integral.use.turned.said':
      'Un pezzo tornito ha un profilo curvo. Se la curva del profilo ruota attorno all’asse, il volume è π per l’integrale della curva al quadrato. Da qui si ricavano la massa e il fabbisogno di materiale.',
    'calc.integral.use.embankment.who': 'Un’ingegnera civile',
    'calc.integral.use.embankment.said':
      'Per una diga o un letto di fiume le serve l’area della sezione. Il profilo è una curva, l’area sotto è un integrale. Moltiplicata per la lunghezza dà il volume della terra.',
    'calc.integral.use.physics.who': 'Chi studia fisica o tecnica',
    'calc.integral.use.physics.said':
      'Lo spazio è l’integrale della velocità, il lavoro è l’integrale della forza. Più avanti arrivano le equazioni differenziali e le densità di probabilità: ovunque un integrale è una quantità sommata.',
  },
  en: {
    'calc.integral.sp.definite': 'integral from {a} to {b} of {f} d{v}',
    'calc.integral.sp.indefinite': 'integral of {f} dx',

    'calc.int.antiderivative.prompt.check':
      'Here is {f}. Which function is an antiderivative of f?',
    'calc.int.antiderivative.prompt.find': 'Find an antiderivative: {int}',
    'calc.int.antiderivative.details.find':
      'Give one antiderivative F. You may leave out the constant + C.',
    'calc.int.antiderivative.prompt.point': 'Here is {f}. Find the antiderivative F with {cond}.',
    'calc.int.antiderivative.step.rewrite': 'First write roots and fractions as powers:',
    'calc.int.antiderivative.step.rule.power':
      'Power rule: add 1 to the exponent and divide by the new exponent.',
    'calc.int.antiderivative.step.rule.constant': 'A constant c has the antiderivative c · x.',
    'calc.int.antiderivative.step.rule.sin': 'An antiderivative of sin x is −cos x.',
    'calc.int.antiderivative.step.rule.cos': 'An antiderivative of cos x is sin x.',
    'calc.int.antiderivative.step.rule.exp': 'eˣ is its own antiderivative.',
    'calc.int.antiderivative.step.rule.inv': 'An antiderivative of 1/x is ln|x|.',
    'calc.int.antiderivative.step.rule.inner':
      'The inner function is {u}. Integrate the outer function and divide by the inner derivative {a}.',
    'calc.int.antiderivative.step.check-idea':
      'F is an antiderivative of f if differentiating F gives f again. Differentiate the options.',
    'calc.int.antiderivative.step.check-derive':
      'Only this function gives f when you differentiate it:',
    'calc.int.antiderivative.step.check': 'Check: differentiate F. You get f again.',
    'calc.int.antiderivative.step.family': 'All antiderivatives differ only by a constant C:',
    'calc.int.antiderivative.step.insert': 'Put in x = {x0} and find C:',
    'calc.int.antiderivative.hint.derive':
      'Ask yourself: which function gives exactly f when you differentiate it? Check at the end by differentiating.',
    'calc.int.antiderivative.hint.check': 'Differentiate each option and compare it with f.',
    'calc.int.antiderivative.hint.powers':
      'Integrate each term on its own: exponent plus 1, then divide by the new exponent.',
    'calc.int.antiderivative.hint.functions':
      'Read the derivative rules backwards: (sin x)′ = cos x, (cos x)′ = −sin x, (eˣ)′ = eˣ, (ln|x|)′ = 1/x.',
    'calc.int.antiderivative.hint.rewrite':
      'First write it as a power: 1/x² = x⁻², √x = x^(1/2). Only 1/x is an exception: ln|x|.',
    'calc.int.antiderivative.hint.inner':
      'Integrate the outer function and divide by the inner derivative a.',
    'calc.int.antiderivative.hint.family': 'First find one antiderivative and add + C.',
    'calc.int.antiderivative.hint.insert':
      'Put in x = {x0}. The condition gives you the value of C.',
    'calc.int.antiderivative.feedback.derive-instead':
      'You differentiated instead of integrating. Differentiate your result: it must give f again.',
    'calc.int.antiderivative.feedback.no-division':
      'You raised the exponent by 1, which is right. Now also divide by the new exponent: (x⁴)′ = 4x³, not x³.',
    'calc.int.antiderivative.feedback.divide-by-old':
      'Divide by the new exponent, not by the old one. Differentiate to check.',
    'calc.int.antiderivative.feedback.sin-sign':
      'Watch the sign: (cos x)′ = −sin x. So −cos x is an antiderivative of sin x.',
    'calc.int.antiderivative.feedback.cos-sign':
      'Watch the sign: (sin x)′ = cos x, without a minus. So sin x is an antiderivative of cos x.',
    'calc.int.antiderivative.feedback.constant-dropped':
      'A constant differentiates to 0. An antiderivative of 5 is 5x, because (5x)′ = 5.',
    'calc.int.antiderivative.feedback.inner-forgotten':
      'Differentiate your result with the chain rule: the inner derivative {a} appears as a factor. So divide by {a}.',
    'calc.int.antiderivative.feedback.inner-multiplied':
      'When you differentiate, the chain rule gives the factor {a}. When you integrate, divide by {a} instead of multiplying.',
    'calc.int.antiderivative.feedback.power-of-minus-one':
      'The power rule does not work for 1/x = x⁻¹: you would divide by 0. An antiderivative of 1/x is ln|x|.',
    'calc.int.antiderivative.lesson.undo':
      'Differentiating turns x³ into 3x². Integrating goes back: you look for a function F whose derivative is f. F is called an antiderivative of f.',
    'calc.int.antiderivative.lesson.rules':
      'For powers: add 1 to the exponent and divide by the new exponent. Sums and factors stay. If F is an antiderivative, so is F + C, because a constant differentiates to 0.',
    'calc.int.antiderivative.lesson.functions':
      'Read the other rules backwards too: sin x has the antiderivative −cos x, cos x has sin x, eˣ has eˣ, and 1/x has ln|x|.',
    'calc.int.antiderivative.lesson.check':
      'Always check by differentiating. If your function gives f again, it is right.',

    'calc.int.definite.prompt.eval': '{F} is an antiderivative of {f}. Compute {int}.',
    'calc.int.definite.prompt.compute': 'Compute {int}.',
    'calc.int.definite.details.exact': 'Give the exact value. You can use π, e and ln.',
    'calc.int.definite.prompt.split':
      '{count, plural, one {You know that {g1}.} other {You know that {g1} and {g2}.}} Find {int}.',
    'calc.int.definite.prompt.bound': 'Find the upper limit b > 0 such that {eq}.',
    'calc.int.definite.sp.bound': 'integral from 0 to b of {f} dx',
    'calc.int.definite.step.given':
      'F is given. By the fundamental theorem the integral is F(b) − F(a).',
    'calc.int.definite.step.anti': 'Find an antiderivative. You do not need the constant C.',
    'calc.int.definite.step.anti-inner':
      'Find an antiderivative. Divide by the inner derivative {a}.',
    'calc.int.definite.step.reversed':
      'Here the upper limit is smaller than the lower one. Still compute F(upper limit) − F(lower limit).',
    'calc.int.definite.step.insert':
      'Put in the upper limit and subtract the value at the lower limit:',
    'calc.int.definite.step.values.trig':
      'Remember: sin 0 = 0, cos 0 = 1, sin(π/2) = 1, cos π = −1.',
    'calc.int.definite.step.values.ln': 'Remember: ln 1 = 0 and ln eᵏ = k.',
    'calc.int.definite.step.values.exp': 'Remember: e⁰ = 1. Leave the exact value with e.',
    'calc.int.definite.step.split.sum': 'Two integrals that join up can be added:',
    'calc.int.definite.step.split.diff':
      'The whole integral is the sum of the two parts. Subtract the known part:',
    'calc.int.definite.step.split.flip': 'Swapping the limits changes the sign of the integral:',
    'calc.int.definite.step.split.calc': 'Put in the values:',
    'calc.int.definite.step.bound.anti': 'Compute the integral with the unknown limit b:',
    'calc.int.definite.step.bound.solve':
      'Solve for b. Take the {n, plural, =2 {square root} =3 {cube root} other {fourth root}}:',
    'calc.int.definite.hint.theorem':
      'Fundamental theorem: the integral from a to b is F(b) − F(a).',
    'calc.int.definite.hint.upper-first':
      'Put in the upper limit first. Subtract the value at the lower limit in brackets.',
    'calc.int.definite.hint.anti': 'First find an antiderivative F.',
    'calc.int.definite.hint.inner':
      'The inner derivative is {a}. Divide by {a} when you integrate.',
    'calc.int.definite.hint.reversed':
      'As always, compute F(upper limit) − F(lower limit). The result may be negative.',
    'calc.int.definite.hint.split': 'Integrals over intervals that join up can be added.',
    'calc.int.definite.hint.split-add': 'Mark the limits on a number line: which part is missing?',
    'calc.int.definite.hint.split-flip': 'Swapped limits give the integral with the other sign.',
    'calc.int.definite.hint.bound':
      'Compute the integral with the limit b. This gives a term in b.',
    'calc.int.definite.hint.bound-solve': 'Set the term equal to the value and solve for b.',
    'calc.int.definite.feedback.bounds-swapped':
      'You swapped the limits. Compute upper limit minus lower limit: F(b) − F(a).',
    'calc.int.definite.feedback.flip': 'Swapping the limits changes the sign of the integral.',
    'calc.int.definite.feedback.upper-only':
      'The integral is a difference. Also subtract F(a), the value at the lower limit.',
    'calc.int.definite.feedback.integrand-at-bounds':
      'You put the limits into f. Put them into the antiderivative F.',
    'calc.int.definite.feedback.no-inner-division':
      'The antiderivative needs the factor 1/{a}. Differentiate it to check.',
    'calc.int.definite.lesson.strips':
      'Cut the region under the graph into thin strips. Each strip is about f(x) high and Δx wide. The thinner the strips, the closer their sum. The limit is called the definite integral.',
    'calc.int.definite.lesson.theorem':
      'Fundamental theorem: if F is an antiderivative of f, the integral from a to b equals F(b) − F(a). So you compute with the antiderivative instead of strips.',
    'calc.int.definite.lesson.tap':
      'A tap delivers r(t) litres per minute. In a short time Δt, about r(t) · Δt litres are added. The integral adds up all these small amounts from a to b.',
    'calc.int.definite.lesson.no-c':
      'If a function F tells you the total so far, exactly F(b) − F(a) is added between a and b. The constant C cancels. Where the graph is below the x-axis, the integral counts negative.',

    'calc.int.area.prompt.interval':
      'Here is {f}. Find the area between the graph of f and the x-axis from x = {a} to x = {b}.',
    'calc.int.area.prompt.closed':
      'The graph of {f} and the x-axis enclose a region. Find its area.',
    'calc.int.area.prompt.between': 'The graphs of {f} and {g} enclose a region. Find its area.',
    'calc.int.area.step.above':
      'From x = {a} to x = {b} the graph lies above the x-axis. So the area is the integral.',
    'calc.int.area.step.zeros-limits': 'The limits are the zeros of f:',
    'calc.int.area.step.zeros-inside': 'Find the zeros of f. There f can change its sign:',
    'calc.int.area.step.intersections': 'The limits are the intersections. Set f(x) = g(x):',
    'calc.int.area.step.anti': 'Find an antiderivative:',
    'calc.int.area.step.anti-diff': 'Integrate the difference of the two functions:',
    'calc.int.area.step.one-piece': 'Compute the integral between the limits:',
    'calc.int.area.step.pieces': 'Compute the integral of each piece between two limits:',
    'calc.int.area.step.add': 'Take each piece as positive and add:',
    'calc.int.area.step.negative':
      'The integral is negative because the region lies below the x-axis. The area is the absolute value:',
    'calc.int.area.step.negative-between':
      'The integral is negative because g lies above f here. The area is the absolute value:',
    'calc.int.area.feedback.net-instead-of-area-between':
      'The graphs cross in the middle, and the pieces partly cancel. Split at every intersection and take each piece as positive.',
    'calc.int.area.hint.above': 'If the graph is above the x-axis, the area equals the integral.',
    'calc.int.area.hint.integral': 'Find an antiderivative and compute F(b) − F(a).',
    'calc.int.area.hint.zeros': 'The limits are the zeros. Set f(x) = 0.',
    'calc.int.area.hint.positive':
      'If the integral is negative, the region is below the x-axis. An area is positive.',
    'calc.int.area.hint.zeros-inside': 'Look for zeros of f between the limits.',
    'calc.int.area.hint.pieces':
      'Split at every zero. Integrate each piece on its own and add the absolute values.',
    'calc.int.area.hint.intersect': 'The limits are the intersections: solve f(x) = g(x).',
    'calc.int.area.hint.top': 'Integrate the upper curve minus the lower curve.',
    'calc.int.area.feedback.net-instead-of-area':
      'f changes sign, and the pieces partly cancel. Split at the zeros and take each piece as positive.',
    'calc.int.area.feedback.negative-area':
      'The integral is negative because the graph lies below the x-axis. But an area is positive: take the absolute value.',
    'calc.int.area.feedback.swapped-graphs':
      'You computed lower minus upper curve. Compute upper minus lower curve, then the area is positive.',
    'calc.int.area.feedback.one-limit-missing':
      'The limits are both intersections, not 0. Solve the equation completely: it has two solutions.',
    'calc.int.area.feedback.areas-added-wrong':
      'You added the two functions. The area between them is the difference: upper minus lower curve.',
    'calc.int.area.lesson.signed':
      'The integral counts areas above the x-axis as positive and below as negative. For x³ − x from −1 to 1 the two pieces cancel: the integral is 0, but the area is 1/2.',
    'calc.int.area.lesson.method':
      'To find an area: look for the zeros in the interval. Integrate each piece between two limits. Take each result as positive and add.',
    'calc.int.area.lesson.between':
      'Between two graphs, compute upper minus lower curve. The limits are the intersections: solve f(x) = g(x).',

    'calc.int.apply.prompt.stock.tank':
      'A tank holds {s0} litres of water at the start. An inflow delivers {r} litres per minute, t in minutes. How much water is in the tank after {T} minutes?',
    'calc.int.apply.prompt.stock.path':
      'A bike is {s0} m from the start at the beginning. It rides at the speed {r} in m/s, t in seconds. How far from the start is it after {T} seconds?',
    'calc.int.apply.prompt.mean': 'Find the mean value of {f} on the interval from {a} to {b}.',
    'calc.int.apply.prompt.volume':
      'The graph of {f} from x = {a} to x = {b} turns about the x-axis. Find the volume of the solid of revolution.',
    'calc.int.apply.details.volume': 'Give the exact value with π.',
    'calc.int.apply.prompt.meaning':
      'Water flows into a tank at r(t) litres per minute, t in minutes. What does {int} tell you?',
    'calc.int.apply.option.meaning':
      '{m, select, change {by how many litres the amount of water grows in the first {T} minutes} stock {how many litres are in the tank after {T} minutes} mean {how many litres per minute flow in on average} other {how many litres per minute flow in after {T} minutes}}',
    'calc.int.apply.prompt.mean-rate':
      'Water flows into a tank at {r} litres per minute, t in minutes. How many litres per minute flow in on average during the first {T} minutes?',
    'calc.int.apply.step.change.tank':
      'The integral of the rate is the amount of water that is added:',
    'calc.int.apply.step.change.path': 'The integral of the speed is the distance travelled:',
    'calc.int.apply.step.stock.tank': 'Amount at the end = amount at the start + inflow:',
    'calc.int.apply.step.stock.path':
      'Distance at the end = distance at the start + distance travelled:',
    'calc.int.apply.step.stock-result.tank': 'The tank then holds {v} litres.',
    'calc.int.apply.step.stock-result.path': 'The bike is then {v} m from the start.',
    'calc.int.apply.step.mean-integral': 'First compute the integral over the interval:',
    'calc.int.apply.step.mean-divide': 'Divide by the length of the interval, {len}:',
    'calc.int.apply.step.mean-divide-pi': 'Divide by the length of the interval:',
    'calc.int.apply.step.mean-rate-result': 'On average {v} litres per minute flow in.',
    'calc.int.apply.step.discs':
      'Cut the solid into thin discs. A disc has the radius f(x), so its volume is π · f(x)² · dx.',
    'calc.int.apply.step.square': 'First square the function:',
    'calc.int.apply.step.volume-integral': 'Integrate the square over the interval:',
    'calc.int.apply.step.times-pi': 'Multiply by π:',
    'calc.int.apply.step.meaning-sum':
      'r(t) · Δt is the amount of water added in a short time Δt. The integral adds up all these amounts.',
    'calc.int.apply.step.meaning-units':
      'Units: litres per minute times minutes gives litres. The integral is an amount, not a rate.',
    'calc.int.apply.step.meaning-result':
      'The integral tells you by how many litres the amount of water grows in the first {T} minutes. What was in the tank at the start does not count.',
    'calc.int.apply.hint.change':
      'The integral of the rate from 0 to T gives the change of the stock.',
    'calc.int.apply.hint.stock': 'Add the stock at the start to the change.',
    'calc.int.apply.hint.mean': 'Mean value = integral divided by the length of the interval.',
    'calc.int.apply.hint.mean-check':
      'Check: the mean lies between the smallest and the largest value of the function.',
    'calc.int.apply.hint.volume': 'Volume of revolution: V = π times the integral of f(x)².',
    'calc.int.apply.hint.square-first': 'Square f(x) first, then integrate, then multiply by π.',
    'calc.int.apply.hint.meaning': 'Think in small steps: r(t) · Δt is the amount in a short time.',
    'calc.int.apply.hint.units':
      'Work with the units: litres per minute times minutes gives litres.',
    'calc.int.apply.feedback.volume-no-pi':
      'Each disc is a circle with the area π · r². Also multiply by π.',
    'calc.int.apply.feedback.volume-not-squared':
      'The radius of a disc is f(x), its area π · f(x)². Square f(x) before you integrate.',
    'calc.int.apply.feedback.volume-square-of-integral':
      'Square f(x) before integrating, not the result of the integral.',
    'calc.int.apply.feedback.stock-without-initial':
      'The integral only gives the change. Add the stock at the start.',
    'calc.int.apply.feedback.rate-times-time':
      'The rate changes over time. Rate times time only works for a constant rate. Integrate the rate.',
    'calc.int.apply.feedback.mean-no-division':
      'The integral is the total. For the mean, also divide by the length of the interval.',
    'calc.int.apply.feedback.mean-of-endpoints':
      'The mean of the two end values only works for linear functions. Use the integral.',
    'calc.int.apply.lesson.stock':
      'If you know the rate of change, the integral gives the change of the stock. Stock at the end = stock at the start + integral of the rate. Units: litres per minute times minutes gives litres.',
    'calc.int.apply.lesson.mean':
      'The mean value of a function on an interval is the height of the rectangle with the same area: the integral divided by the length of the interval.',
    'calc.int.apply.lesson.discs':
      'When a graph turns about the x-axis, it makes a solid of revolution. It consists of thin discs with radius f(x). So the volume is π times the integral of f(x)².',

    'calc.integral.summary.h-anti': 'Antiderivatives',
    'calc.integral.summary.anti':
      'F is an antiderivative of f if F′ = f. If F is one, so is F + C.',
    'calc.integral.summary.functions': 'The derivative rules read backwards:',
    'calc.integral.summary.inner':
      'With a linear inner function, divide by the inner derivative a:',
    'calc.integral.summary.h-definite': 'The definite integral',
    'calc.integral.summary.theorem':
      'Fundamental theorem: the integral from a to b is F(b) − F(a). Above the x-axis it counts positive, below negative.',
    'calc.integral.summary.h-area': 'Areas',
    'calc.integral.summary.signed':
      'The integral of x³ − x from −1 to 1 is 0, but the area is 1/2. Split at the zeros and take each piece as positive.',
    'calc.integral.summary.between':
      'Between two curves: upper minus lower curve, the limits are the intersections.',
    'calc.integral.summary.h-apply': 'Applications',
    'calc.integral.summary.apply':
      'Stock = stock at the start + integral of the rate. Mean value and volume of revolution:',
    'calc.integral.summary.word.antiderivative': 'antiderivative',
    'calc.integral.summary.word.antiderivative.meaning': 'a function F with F′ = f',
    'calc.integral.summary.word.indefinite': 'indefinite integral',
    'calc.integral.summary.word.indefinite.meaning': 'all antiderivatives F + C',
    'calc.integral.summary.word.definite': 'definite integral',
    'calc.integral.summary.word.definite.meaning': 'the number F(b) − F(a), an area with a sign',
    'calc.integral.summary.word.limits': 'limits of integration',
    'calc.integral.summary.word.limits.meaning':
      'the numbers a and b at the bottom and top of the integral sign',
    'calc.integral.summary.word.theorem': 'fundamental theorem',
    'calc.integral.summary.word.theorem.meaning': 'integrating and differentiating undo each other',
    'calc.integral.summary.word.mean': 'mean value',
    'calc.integral.summary.word.mean.meaning': 'the integral divided by the length of the interval',
    'calc.integral.summary.word.solid': 'solid of revolution',
    'calc.integral.summary.word.solid.meaning': 'a solid made by turning a graph about the x-axis',
    'calc.integral.summary.word.rate': 'rate of change',
    'calc.integral.summary.word.rate.meaning':
      'how fast a stock changes, for example litres per minute',

    'calc.integral.use.tank.who': 'A caretaker filling a swimming pool',
    'calc.integral.use.tank.said':
      'The inflow into a pool is not always the same. If you know the rate in litres per minute, the integral gives the amount of water added. With r(t) = 0.3t² + 2, 120 litres are added in 10 minutes.',
    'calc.integral.use.tank.time': 'Time in minutes',
    'calc.integral.use.tank.added': 'Amount added',
    'calc.integral.use.energy.who': 'A household with an electricity meter',
    'calc.integral.use.energy.said':
      'The meter measures the power in kilowatts, which changes all the time. The energy in kilowatt hours is the integral of the power over time. You pay for the energy, not for the power.',
    'calc.integral.use.turned.who': 'A polymechanic',
    'calc.integral.use.turned.said':
      'A turned part has a curved profile. When the profile curve turns about the axis, the volume is π times the integral of the squared curve. From this follow the mass and the material needed.',
    'calc.integral.use.embankment.who': 'A civil engineer',
    'calc.integral.use.embankment.said':
      'For a dam or a river bed she needs the area of the cross-section. The profile is a curve, the area under it an integral. Times the length, this gives the volume of earth.',
    'calc.integral.use.physics.who': 'Students of physics or engineering',
    'calc.integral.use.physics.said':
      'Distance is the integral of speed, work the integral of force. Later come differential equations and probability densities: an integral is always an amount added up.',
  },
  rm: {
    'calc.integral.sp.definite': 'integral da {a} fin {b} da {f} d{v}',
    'calc.integral.sp.indefinite': 'integral da {f} dx',
    'calc.int.antiderivative.prompt.check':
      'Dada è {f}. Tge funcziun è ina funcziun primitiva da f?',
    'calc.int.antiderivative.prompt.find': 'Determinescha ina funcziun primitiva: {int}',
    'calc.int.antiderivative.details.find':
      'Dai ina funcziun primitiva F. La constanta + C chapitschas ti laschar davent.',
    'calc.int.antiderivative.prompt.point':
      'Dada è {f}. Determinescha la funcziun primitiva F cun {cond}.',
    'calc.int.antiderivative.step.rewrite': 'Scriva l’emprim ragischs e frazs sco potenzas:',
    'calc.int.antiderivative.step.rule.power':
      'Regla da las potenzas: augmentescha l’exponent per 1 e dividescha tras il nov exponent.',
    'calc.int.antiderivative.step.rule.constant': 'Ina constanta c ha la funcziun primitiva c · x.',
    'calc.int.antiderivative.step.rule.sin': 'Ina funcziun primitiva da sin x è −cos x.',
    'calc.int.antiderivative.step.rule.cos': 'Ina funcziun primitiva da cos x è sin x.',
    'calc.int.antiderivative.step.rule.exp': 'eˣ è sia atgna funcziun primitiva.',
    'calc.int.antiderivative.step.rule.inv': 'Ina funcziun primitiva da 1/x è ln|x|.',
    'calc.int.antiderivative.step.rule.inner':
      'La funcziun interna è {u}. Integrescha la funcziun externa e dividescha tras la derivaziun interna {a}.',
    'calc.int.antiderivative.step.check-idea':
      'F è ina funcziun primitiva da f, sch’ins derivescha F e survegn puspè f. Deriva las pussaivladads.',
    'calc.int.antiderivative.step.check-derive':
      'Mo questa funcziun dat puspè f, sch’ins la derivescha:',
    'calc.int.antiderivative.step.check': 'Cuntrolla: deriva F. Quai dat puspè f.',
    'calc.int.antiderivative.step.family':
      'Tut las funcziuns primitivas sa differenzieschan mo per ina constanta C:',
    'calc.int.antiderivative.step.insert': 'Mett x = {x0} e determinescha C:',
    'calc.int.antiderivative.hint.derive':
      'Dumonda tai: tge funcziun dat exactamain f, sch’ins la derivescha? A la fin cuntrolleschas ti cun derivar.',
    'calc.int.antiderivative.hint.check': 'Deriva mintga pussaivladad e cumpareglia cun f.',
    'calc.int.antiderivative.hint.powers':
      'Integrescha mintga summand sulet: exponent plus 1, lura dividescha tras il nov exponent.',
    'calc.int.antiderivative.hint.functions':
      'Leg las reglas da derivar a l’enclegna: (sin x)′ = cos x, (cos x)′ = −sin x, (eˣ)′ = eˣ, (ln|x|)′ = 1/x.',
    'calc.int.antiderivative.hint.rewrite':
      'Scriva l’emprim sco potenza: 1/x² = x⁻², √x = x^(1/2). Mo 1/x è ina excepziun: ln|x|.',
    'calc.int.antiderivative.hint.inner':
      'Integrescha la funcziun externa e dividescha tras la derivaziun interna a.',
    'calc.int.antiderivative.hint.family':
      'Determinescha l’emprim ina funcziun primitiva e scriva + C.',
    'calc.int.antiderivative.hint.insert': 'Mett x = {x0}. La cundiziun dat a ti la valur da C.',
    'calc.int.antiderivative.feedback.derive-instead':
      'Ti has derivà empè dad integrà. Deriva tes resultat: el sto dar puspè f.',
    'calc.int.antiderivative.feedback.no-division':
      'Ti has augmentà correct l’exponent per 1. Dividescha ussa anc tras il nov exponent: (x⁴)′ = 4x³, betg x³.',
    'calc.int.antiderivative.feedback.divide-by-old':
      'Dividescha tras il nov exponent, betg tras il vegl. Deriva per cuntrollar.',
    'calc.int.antiderivative.feedback.sin-sign':
      'Bada il segn: (cos x)′ = −sin x. Perquai è −cos x ina funcziun primitiva da sin x.',
    'calc.int.antiderivative.feedback.cos-sign':
      'Bada il segn: (sin x)′ = cos x, senza minus. Perquai è sin x ina funcziun primitiva da cos x.',
    'calc.int.antiderivative.feedback.constant-dropped':
      'Ina constanta derivada dat 0. Ina funcziun primitiva da 5 è 5x, perquai che (5x)′ = 5.',
    'calc.int.antiderivative.feedback.inner-forgotten':
      'Deriva tes resultat cun la regla da la chadaina: la derivaziun interna {a} vegn sco factur. Dividescha perquai tras {a}.',
    'calc.int.antiderivative.feedback.inner-multiplied':
      'Cun derivar dat la regla da la chadaina il factur {a}. Cun integrar sto ti dividir tras {a}, betg multiplitgar cun {a}.',
    'calc.int.antiderivative.feedback.power-of-minus-one':
      'Per 1/x = x⁻¹ na funcziunescha la regla da las potenzas betg: ti stuessas dividir tras 0. Ina funcziun primitiva da 1/x è ln|x|.',
    'calc.int.antiderivative.lesson.undo':
      'Cun derivar daventa x³ il term 3x². Integrar va la via enavos: tschertgà vegn ina funcziun F, da la quala la derivaziun è f. F sa numna funcziun primitiva da f.',
    'calc.int.antiderivative.lesson.rules':
      'Per potenzas: augmentescha l’exponent per 1 e dividescha tras il nov exponent. Summas e facturs restan. Cun F è era F + C ina funcziun primitiva, perquai che ina constanta derivada dat 0.',
    'calc.int.antiderivative.lesson.functions':
      'Ti legls era las autras reglas a l’enclegna: sin x ha la funcziun primitiva −cos x, cos x ha sin x, eˣ ha eˣ, ed 1/x ha ln|x|.',
    'calc.int.antiderivative.lesson.check':
      'Cuntrolla adina cun derivar. Sch’ina funcziun derivada dat puspè f, èsi endretg.',
    'calc.int.definite.prompt.eval': '{F} è ina funcziun primitiva da {f}. Quinta {int}.',
    'calc.int.definite.prompt.compute': 'Quinta {int}.',
    'calc.int.definite.details.exact': 'Dai la valur exacta. Ti pos duvrar π, e ed ln.',
    'calc.int.definite.prompt.split':
      '{count, plural, one {I vala {g1}.} other {I valan {g1} e {g2}.}} Determinescha {int}.',
    'calc.int.definite.prompt.bound': 'Determinescha la limita survart b > 0 uschia che {eq} vala.',
    'calc.int.definite.sp.bound': 'integral da 0 fin b da {f} dx',
    'calc.int.definite.step.given':
      'F è dada. Tenor la tesa fundamentala è l’integral F(b) − F(a).',
    'calc.int.definite.step.anti':
      'Determinescha ina funcziun primitiva. La constanta C n’as dovras betg.',
    'calc.int.definite.step.anti-inner':
      'Determinescha ina funcziun primitiva. Dividescha tras la derivaziun interna {a}.',
    'calc.int.definite.step.reversed':
      'La limita survart è qua pli pitschna che la limita sut. Quinta tuttina F(limita survart) − F(limita sut).',
    'calc.int.definite.step.insert':
      'Mett la limita survart e prenda davent la valur tar la limita sut:',
    'calc.int.definite.step.values.trig':
      'Memorisescha: sin 0 = 0, cos 0 = 1, sin(π/2) = 1, cos π = −1.',
    'calc.int.definite.step.values.ln': 'Memorisescha: ln 1 = 0 ed ln eᵏ = k.',
    'calc.int.definite.step.values.exp':
      'Memorisescha: e⁰ = 1. La valur exacta laschas ti star cun e.',
    'calc.int.definite.step.split.sum': 'Duas integrals che suondan in l’auter, pos ti sumar:',
    'calc.int.definite.step.split.diff':
      'Tut l’integral è la summa da las duas parts. Prenda davent la part enconuschenta:',
    'calc.int.definite.step.split.flip': 'Sch’ti barattas las limitas, mida l’integral siu segn:',
    'calc.int.definite.step.split.calc': 'Mett las valurs:',
    'calc.int.definite.step.bound.anti': 'Quinta l’integral cun la limita nunenconuschenta b:',
    'calc.int.definite.step.bound.solve':
      'Schlia tenor b. Prenda la {n, plural, =2 {ragisch quadrata} other {#-avla ragisch}}:',
    'calc.int.definite.hint.theorem': 'Tesa fundamentala: l’integral da a fin b è F(b) − F(a).',
    'calc.int.definite.hint.upper-first':
      'Mett l’emprim la limita survart. La valur tar la limita sut prendas ti davent en parantesa.',
    'calc.int.definite.hint.anti': 'Determinescha l’emprim ina funcziun primitiva F.',
    'calc.int.definite.hint.inner':
      'La derivaziun interna è {a}. Cun integrar dividescha tras {a}.',
    'calc.int.definite.hint.reversed':
      'Quinta sco adina F(limita survart) − F(limita sut). Il resultat po esser negativ.',
    'calc.int.definite.hint.split': 'Integrals sur intervals che suondan in l’auter, pos ti sumar.',
    'calc.int.definite.hint.split-add':
      'Dissegna las limitas sin ina retga da dumbers: tge part manca?',
    'calc.int.definite.hint.split-flip': 'Limitas barattadas dattan l’integral cun l’auter segn.',
    'calc.int.definite.hint.bound': 'Quinta l’integral cun la limita b. Quai dat in term en b.',
    'calc.int.definite.hint.bound-solve': 'Metta il term egual a la valur e schlia tenor b.',
    'calc.int.definite.feedback.bounds-swapped':
      'Ti has barattà las limitas. Quinta limita survart main limita sut: F(b) − F(a).',
    'calc.int.definite.feedback.flip': 'Cun limitas barattadas sa mida il segn da l’integral.',
    'calc.int.definite.feedback.upper-only':
      'L’integral è ina differenza. Prenda davent anc F(a), la valur tar la limita sut.',
    'calc.int.definite.feedback.integrand-at-bounds':
      'Ti has mess las limitas en f. Mett las en la funcziun primitiva F.',
    'calc.int.definite.feedback.no-inner-division':
      'La funcziun primitiva ha basegn dal factur 1/{a}. Deriva ella per cuntrollar.',
    'calc.int.definite.lesson.strips':
      'Divida la surfatscha sut il grafic en strivlas stretgas. Mintga strivla è var f(x) auta e Δx ladina. Pli stretgas che las strivlas èn, pli exacta è lur summa. Il cunfin sa numna integral determinà.',
    'calc.int.definite.lesson.theorem':
      'Tesa fundamentala: sche F è ina funcziun primitiva da f, lura è l’integral da a fin b ugual a F(b) − F(a). Ti quintas pia cun la funcziun primitiva empè da strivlas.',
    'calc.int.definite.lesson.tap':
      'In sguilet furnescha r(t) liters per minuta. En in curt temp Δt vegnan var r(t) · Δt liters tar. L’integral suma tut questas pitschnas quantitads da a fin b.',
    'calc.int.definite.lesson.no-c':
      'Sche ti enconuschas ina funcziun F che dat la quantitad totala, vegnan exactamain F(b) − F(a) tar tranter a e b. La constanta C croda davent. Sch’il grafic è sut l’axa x, vala l’integral negativ.',
    'calc.int.area.prompt.interval':
      'Dada è {f}. Quinta la surfatscha tranter il grafic da f e l’axa x da x = {a} fin x = {b}.',
    'calc.int.area.prompt.closed':
      'Il grafic da {f} e l’axa x cloman en ina surfatscha. Quinta ses cuntegn.',
    'calc.int.area.prompt.between':
      'Ils grafics da {f} e {g} cloman en ina surfatscha. Quinta ses cuntegn.',
    'calc.int.area.step.above':
      'Il grafic è sur l’axa x da x = {a} fin x = {b}. La surfatscha è pia l’integral.',
    'calc.int.area.step.zeros-limits': 'Las limitas èn ils puncts zero da f:',
    'calc.int.area.step.zeros-inside': 'Tschertga ils puncts zero da f. Là po f midar il segn:',
    'calc.int.area.step.intersections':
      'Las limitas èn ils puncts d’intersecziun. Metta f(x) = g(x):',
    'calc.int.area.step.anti': 'Determinescha ina funcziun primitiva:',
    'calc.int.area.step.anti-diff': 'Integrescha la differenza da las duas funcziuns:',
    'calc.int.area.step.one-piece': 'Quinta l’integral tranter las limitas:',
    'calc.int.area.step.pieces': 'Quinta l’integral per mintga toc tranter duas limitas:',
    'calc.int.area.step.add': 'Prenda mintga toc positiv e suma:',
    'calc.int.area.step.negative':
      'L’integral è negativ, perquai che la surfatscha è sut l’axa x. La surfatscha è la valur absoluta:',
    'calc.int.area.step.negative-between':
      'L’integral è negativ, perquai che g è qua sur f. La surfatscha è la valur absoluta:',
    'calc.int.area.feedback.net-instead-of-area-between':
      'Ils grafics sa chrisan en il center, e ils tocs sa cumpenseschan per part. Divida tar mintga punct d’intersecziun e prenda mintga toc positiv.',
    'calc.int.area.hint.above': 'Sch’il grafic è sur l’axa x, è la surfatscha ugual a l’integral.',
    'calc.int.area.hint.integral': 'Determinescha ina funcziun primitiva e quinta F(b) − F(a).',
    'calc.int.area.hint.zeros': 'Las limitas èn ils puncts zero. Metta f(x) = 0.',
    'calc.int.area.hint.positive':
      'Sch’l’integral è negativ, è la surfatscha sut l’axa x. Ina surfatscha è positiva.',
    'calc.int.area.hint.zeros-inside': 'Tschertga ils puncts zero da f tranter las limitas.',
    'calc.int.area.hint.pieces':
      'Divida tar mintga punct zero. Integrescha mintga toc sulet e suma las valurs absolutas.',
    'calc.int.area.hint.intersect': 'Las limitas èn ils puncts d’intersecziun: schlia f(x) = g(x).',
    'calc.int.area.hint.top': 'Integrescha la curva survart main la curva sut.',
    'calc.int.area.feedback.net-instead-of-area':
      'f mida il segn, e ils tocs sa cumpenseschan per part. Divida tar ils puncts zero e prenda mintga toc positiv.',
    'calc.int.area.feedback.negative-area':
      'L’integral è negativ, perquai che il grafic è sut l’axa x. Ma ina surfatscha è positiva: prenda la valur absoluta.',
    'calc.int.area.feedback.swapped-graphs':
      'Ti has quintà curva sut main curva survart. Quinta curva survart main curva sut, lura è la surfatscha positiva.',
    'calc.int.area.feedback.one-limit-missing':
      'Las limitas èn omadus puncts d’intersecziun, betg 0. Schlia l’equaziun dal tut: ella ha duas schliaziuns.',
    'calc.int.area.feedback.areas-added-wrong':
      'Ti has summà las duas funcziuns. La surfatscha tranter ellas è la differenza: curva survart main curva sut.',
    'calc.int.area.lesson.signed':
      'L’integral dumbra surfatschas sur l’axa x positivas e sut l’axa x negativas. Tar x³ − x da −1 fin 1 sa cumpenseschan ils dus tocs: l’integral è 0, ma la surfatscha è 1/2.',
    'calc.int.area.lesson.method':
      'Uschia chattas ti ina surfatscha: tschertga ils puncts zero en l’interval. Integrescha mintga toc tranter duas limitas. Prenda mintga resultat positiv e suma.',
    'calc.int.area.lesson.between':
      'Tranter dus grafics quintas ti curva survart main curva sut. Las limitas èn ils puncts d’intersecziun: schlia f(x) = g(x).',
    'calc.int.apply.prompt.stock.tank':
      'En in tank èn al cumenzament {s0} liters aua. In influss furnescha {r} liters per minuta, t en minutas. Quant aua è en il tank suenter {T} minutas?',
    'calc.int.apply.prompt.stock.path':
      'In velo è al cumenzament {s0} m davent dal start. El va cun la velocitad {r} en m/s, t en secundas. Quant lunsch davent dal start è el suenter {T} secundas?',
    'calc.int.apply.prompt.mean': 'Quinta la valur media da {f} en l’interval da {a} fin {b}.',
    'calc.int.apply.prompt.volume':
      'Il grafic da {f} sa gira da x = {a} fin x = {b} enturn l’axa x. Quinta il volumen dal corp da rotaziun.',
    'calc.int.apply.details.volume': 'Dai la valur exacta cun π.',
    'calc.int.apply.prompt.meaning':
      'En in tank cula aua cun r(t) liters per minuta, t en minutas. Tge di {int}?',
    'calc.int.apply.option.meaning':
      '{m, select, change {per quants liters che la quantitad d’aua crescha en las emprimas {T} minutas} stock {quants liters che èn en il tank suenter {T} minutas} mean {quants liters per minuta che curran en media tar} other {quants liters per minuta che curran tar suenter {T} minutas}}',
    'calc.int.apply.prompt.mean-rate':
      'En in tank curran {r} liters per minuta, t en minutas. Quants liters per minuta curran en las emprimas {T} minutas en media tar?',
    'calc.int.apply.step.change.tank': 'L’integral da la rata è la quantitad d’aua che vegn tar:',
    'calc.int.apply.step.change.path': 'L’integral da la velocitad è la via fatga:',
    'calc.int.apply.step.stock.tank': 'Quantitad a la fin = quantitad al cumenzament + influss:',
    'calc.int.apply.step.stock.path': 'Distanza a la fin = distanza al cumenzament + via fatga:',
    'calc.int.apply.step.stock-result.tank': 'En il tank èn lura {v} liters.',
    'calc.int.apply.step.stock-result.path': 'Il velo è lura {v} m davent dal start.',
    'calc.int.apply.step.mean-integral': 'Quinta l’emprim l’integral sur l’interval:',
    'calc.int.apply.step.mean-divide': 'Dividescha tras la lunghezza da l’interval, {len}:',
    'calc.int.apply.step.mean-divide-pi': 'Dividescha tras la lunghezza da l’interval:',
    'calc.int.apply.step.mean-rate-result': 'En media curran {v} liters per minuta tar.',
    'calc.int.apply.step.discs':
      'Divida il corp en discas finas. Ina disca ha il radius f(x), pia il volumen π · f(x)² · dx.',
    'calc.int.apply.step.square': 'Quadrescha l’emprim la funcziun:',
    'calc.int.apply.step.volume-integral': 'Integrescha il quadrat sur l’interval:',
    'calc.int.apply.step.times-pi': 'Multiplitgescha cun π:',
    'calc.int.apply.step.meaning-sum':
      'r(t) · Δt è la quantitad d’aua che vegn tar en in curt temp Δt. L’integral suma tut questas quantitads.',
    'calc.int.apply.step.meaning-units':
      'Unitads: liters per minuta giada minutas dat liters. L’integral è ina quantitad, nagina rata.',
    'calc.int.apply.step.meaning-result':
      'L’integral di per quants liters che la quantitad d’aua crescha en las emprimas {T} minutas. Quai che era gia en il tank al cumenzament, na dumbra betg.',
    'calc.int.apply.hint.change': 'L’integral da la rata da 0 fin T dat la midada dal stock.',
    'calc.int.apply.hint.stock': 'Suma il stock dal cumenzament a la midada.',
    'calc.int.apply.hint.mean': 'Valur media = integral divià tras la lunghezza da l’interval.',
    'calc.int.apply.hint.mean-check':
      'Cuntrolla: la valur media è tranter la pli pitschna e la pli gronda valur da la funcziun.',
    'calc.int.apply.hint.volume': 'Volumen da rotaziun: V = π giada l’integral da f(x)².',
    'calc.int.apply.hint.square-first':
      'Quadrescha l’emprim f(x), lura integrescha, lura multiplitgescha cun π.',
    'calc.int.apply.hint.meaning':
      'Pensa a pitschens pass: r(t) · Δt è la quantitad en in curt temp.',
    'calc.int.apply.hint.units':
      'Quinta cun las unitads: liters per minuta giada minutas dat liters.',
    'calc.int.apply.feedback.volume-no-pi':
      'Mintga disca è in rintg cun la surfatscha π · r². Multiplitgescha anc cun π.',
    'calc.int.apply.feedback.volume-not-squared':
      'Il radius d’ina disca è f(x), sia surfatscha π · f(x)². Quadrescha f(x) avant che integrar.',
    'calc.int.apply.feedback.volume-square-of-integral':
      'Quadrescha f(x) avant che integrar, betg il resultat da l’integral.',
    'calc.int.apply.feedback.stock-without-initial':
      'L’integral di mo la midada. Suma il stock dal cumenzament.',
    'calc.int.apply.feedback.rate-times-time':
      'La rata sa mida cun il temp. Rata giada temp vala mo tar ina rata constanta. Integrescha la rata.',
    'calc.int.apply.feedback.mean-no-division':
      'L’integral è la quantitad totala. Per la valur media dividas ti anc tras la lunghezza da l’interval.',
    'calc.int.apply.feedback.mean-of-endpoints':
      'La media da las duas valurs a la riva vala mo tar funcziuns linearas. Quinta cun l’integral.',
    'calc.int.apply.lesson.stock':
      'Sche ti enconuschas la rata da midada, dat l’integral la midada dal stock. Stock a la fin = stock al cumenzament + integral da la rata. Unitads: liters per minuta giada minutas dat liters.',
    'calc.int.apply.lesson.mean':
      'La valur media d’ina funcziun sin in interval è l’autezza dal rectangul cun la medema surfatscha: integral divià tras la lunghezza da l’interval.',
    'calc.int.apply.lesson.discs':
      'Sch’in grafic sa gira enturn l’axa x, resulta in corp da rotaziun. El consista or da discas finas cun il radius f(x). Perquai è il volumen π giada l’integral da f(x)².',
    'calc.integral.summary.h-anti': 'Funcziuns primitivas',
    'calc.integral.summary.anti':
      'F è ina funcziun primitiva da f, sche F′ = f. Cun F è era F + C ina funcziun primitiva.',
    'calc.integral.summary.functions': 'Las reglas da derivar legidas a l’enclegna:',
    'calc.integral.summary.inner':
      'Tar ina funcziun interna linear dividas ti tras la derivaziun interna a:',
    'calc.integral.summary.h-definite': 'L’integral determinà',
    'calc.integral.summary.theorem':
      'Tesa fundamentala: l’integral da a fin b è F(b) − F(a). Sur l’axa x dumbra el positiv, sut negativ.',
    'calc.integral.summary.h-area': 'Surfatschas',
    'calc.integral.summary.signed':
      'L’integral da x³ − x da −1 fin 1 è 0, ma la surfatscha è 1/2. Divida tar ils puncts zero e prenda mintga toc positiv.',
    'calc.integral.summary.between':
      'Tranter duas curvas: curva survart main curva sut, las limitas èn ils puncts d’intersecziun.',
    'calc.integral.summary.h-apply': 'Applicaziuns',
    'calc.integral.summary.apply':
      'Stock = stock al cumenzament + integral da la rata. Valur media e volumen da rotaziun:',
    'calc.integral.summary.word.antiderivative': 'funcziun primitiva',
    'calc.integral.summary.word.antiderivative.meaning': 'ina funcziun F cun F′ = f',
    'calc.integral.summary.word.indefinite': 'integral nundeterminà',
    'calc.integral.summary.word.indefinite.meaning': 'tut las funcziuns primitivas F + C',
    'calc.integral.summary.word.definite': 'integral determinà',
    'calc.integral.summary.word.definite.meaning': 'il dumber F(b) − F(a), ina surfatscha cun segn',
    'calc.integral.summary.word.limits': 'limitas d’integraziun',
    'calc.integral.summary.word.limits.meaning': 'ils dumbers a e b sut e sur il segn d’integral',
    'calc.integral.summary.word.theorem': 'tesa fundamentala',
    'calc.integral.summary.word.theorem.meaning': 'integrar e derivar èn operaziuns contraras',
    'calc.integral.summary.word.mean': 'valur media',
    'calc.integral.summary.word.mean.meaning': 'integral divià tras la lunghezza da l’interval',
    'calc.integral.summary.word.solid': 'corp da rotaziun',
    'calc.integral.summary.word.solid.meaning':
      'in corp che resulta, sch’in grafic sa gira enturn l’axa x',
    'calc.integral.summary.word.rate': 'rata da midada',
    'calc.integral.summary.word.rate.meaning':
      'quant spert che in stock sa mida, per exempel liters per minuta',
    'calc.integral.use.tank.who': 'In purtinari emplenescha ina piscina',
    'calc.integral.use.tank.said':
      'L’influss en ina bassa n’è betg adina memia ferm. Sch’ins enconuscha la rata en liters per minuta, dat l’integral la quantitad d’aua che vegn tar. Cun r(t) = 0.3t² + 2 vegnan 120 liters tar en 10 minutas.',
    'calc.integral.use.tank.time': 'Temp en minutas',
    'calc.integral.use.tank.added': 'Quantitad arrivada',
    'calc.integral.use.energy.who': 'In tegnairi cun in dumbradur d’electricitad',
    'calc.integral.use.energy.said':
      'Il dumbradur mesira la prestaziun en kilowatts che sa mida cuntinuadamain. L’energia en kilowattoras è l’integral da la prestaziun sur il temp. Pajà vegn l’energia, betg la prestaziun.',
    'calc.integral.use.turned.who': 'In polimecanicher AFC',
    'calc.integral.use.turned.said':
      'Ina part tornida ha in profil curvà. Sch’ins gira la curva dal profil enturn l’axa, è il volumen π giada l’integral da la curva quadrada. Or da quai resultan la massa ed il basegn da material.',
    'calc.integral.use.embankment.who': 'Ina inschigniera civila',
    'calc.integral.use.embankment.said':
      'Per ina serra u in letg da flum drova ella la surfatscha dal tagl transversal. Il profil è ina curva, la surfatscha sut in integral. Giada la lunghezza dat il volumen da la terra.',
    'calc.integral.use.physics.who': 'Tgi che studegia fisica u tecnica',
    'calc.integral.use.physics.said':
      'La via è l’integral da la velocitad, la lavur l’integral da la forza. Pli tard vegnan equaziuns differenzialas e densitads da probabilitad: Per tut è in integral ina quantitad summada.',
  },
}
