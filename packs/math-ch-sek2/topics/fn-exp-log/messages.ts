/**
 * Messages of fn.exp-log (theory.md sections 6, 8, 9 and 11) in all five
 * locales (CLAUDE.md, never ß; French NNBSP before ? ! ; and NBSP before :).
 * Romansh is AI-written and goes to the native review (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'fn.exp-log.sp.log': 'Logarithmus zur Basis {b} von {a}',
    'fn.exp.growth.prompt.to-factor':
      'Ein Bestand {dir, select, up {wächst} other {nimmt}} pro Schritt um {p} % {dir, select, up {zu} other {ab}}. Wie gross ist der Wachstumsfaktor b?',
    'fn.exp.growth.prompt.to-rate':
      'Ein Bestand wird bei jedem Schritt mit dem Faktor {b} multipliziert. Um wie viel Prozent ändert er sich pro Schritt?',
    'fn.exp.growth.details.to-rate': 'Gib eine Zunahme positiv und eine Abnahme negativ an.',
    'fn.exp.growth.prompt.after.money':
      'Auf einem Sparkonto liegen {a} Fr. Der Zins beträgt {p} % pro Jahr, und der Zins bleibt auf dem Konto. Wie viel Geld ist nach {n} Jahren auf dem Konto?',
    'fn.exp.growth.prompt.after.town':
      'Eine Gemeinde hat {a} Einwohnerinnen und Einwohner. Die Zahl {dir, select, up {wächst pro Jahr um {p} %} other {nimmt pro Jahr um {p} % ab}}. Wie viele sind es nach {n} Jahren? Runde auf ganze Personen.',
    'fn.exp.growth.prompt.after.drug':
      'Im Blut sind {a} mg eines Medikaments. Der Körper baut pro Stunde {p} % davon ab. Wie viel ist nach {n} Stunden noch im Blut? Runde auf zwei Dezimalen.',
    'fn.exp.growth.prompt.term-rate':
      'Eine Tierpopulation hat zu Beginn {a} Tiere und {dir, select, up {wächst pro Jahr um {p} %} other {nimmt pro Jahr um {p} % ab}}. Bestimme den Term f(x) für die Anzahl nach x Jahren.',
    'fn.exp.growth.prompt.term-two':
      'Die Exponentialfunktion {f} hat die Werte {v1} und {v2}. Bestimme den Term.',
    'fn.exp.growth.prompt.months':
      'Auf einem Konto liegen {a} Fr. zu {p} % Zins pro Jahr, mit Zinseszins. Wie viel ist nach {m} Monaten auf dem Konto?',
    'fn.exp.growth.prompt.euler': 'Gegeben ist {f}. Berechne {at}, auf zwei Dezimalen gerundet.',
    'fn.exp.growth.prompt.table': 'Wie ändern sich die Werte in der Tabelle?',
    'fn.exp.growth.option.table':
      '{kind, select, lin {linear: immer die gleiche Differenz} exp {exponentiell: immer der gleiche Faktor} other {weder linear noch exponentiell}}',
    'fn.exp.growth.step.factor':
      '{dir, select, up {Wachstum um {p} %: Aus 100 % werden {pct} %.} other {Abnahme um {p} %: Von 100 % bleiben {pct} %.}}',
    'fn.exp.growth.step.factor-check':
      '{dir, select, up {Kontrolle: Der Faktor ist grösser als 1, also Wachstum.} other {Kontrolle: Der Faktor liegt zwischen 0 und 1, also Abnahme.}}',
    'fn.exp.growth.step.rate':
      'Der Faktor {b} bedeutet: Der neue Wert ist {pct} % des alten Werts.',
    'fn.exp.growth.step.rate-diff':
      '{dir, select, up {Verglichen mit 100 % ist das eine Zunahme um {p} %.} other {Verglichen mit 100 % ist das eine Abnahme um {p} %.}}',
    'fn.exp.growth.step.after': 'Bei jedem der {n} Schritte wird mit b multipliziert:',
    'fn.exp.growth.step.after-result.money': 'Auf dem Konto sind dann {v} Fr.',
    'fn.exp.growth.step.after-result.town':
      'Die Gemeinde hat dann etwa {v} Einwohnerinnen und Einwohner.',
    'fn.exp.growth.step.after-result.drug': 'Im Blut sind dann noch etwa {v} mg.',
    'fn.exp.growth.step.start': 'Der Anfangswert ist {f0}.',
    'fn.exp.growth.step.divide':
      'Teile die beiden Werte. Dazwischen liegen {dx, plural, one {ein Schritt} other {# Schritte}}:',
    'fn.exp.growth.step.root': 'Ziehe die {dx, plural, =2 {Quadratwurzel} other {#. Wurzel}}:',
    'fn.exp.growth.step.one-step': 'Das ist genau ein Schritt, also ist b = {b}.',
    'fn.exp.growth.step.back': 'Rechne von f(1) einen Schritt zurück zum Anfangswert:',
    'fn.exp.growth.step.months': '{m} Monate sind ein Bruchteil von Jahren:',
    'fn.exp.growth.step.months-value': 'Setze diese Zeit in Jahren in die Hochzahl ein:',
    'fn.exp.growth.step.euler': 'Setze t = {at} ein:',
    'fn.exp.growth.step.euler-key':
      'e ist eine feste Zahl, etwa 2.71828. Den Wert der Potenz liefert die Taste eˣ des Rechners.',
    'fn.exp.growth.sp.approx': 'ungefähr',
    'fn.exp.growth.step.diffs': 'Differenzen aufeinanderfolgender Werte: {list}.',
    'fn.exp.growth.step.ratios': 'Quotienten aufeinanderfolgender Werte: {list}.',
    'fn.exp.growth.step.table-result':
      '{kind, select, lin {Die Differenzen sind gleich, also linear: Bei jedem Schritt ändert sich der Wert um {d}.} exp {Die Quotienten sind gleich, also exponentiell: Bei jedem Schritt wird mit {b} multipliziert.} other {Weder die Differenzen noch die Quotienten sind gleich: weder linear noch exponentiell.}}',
    'fn.exp.growth.hint.hundred':
      'Der alte Wert ist 100 %. Wie viele Prozent sind es nach einem Schritt?',
    'fn.exp.growth.hint.factor': 'Der Faktor ist dieser Prozentsatz als Dezimalzahl: 103 % = 1.03.',
    'fn.exp.growth.hint.factor-first':
      'Bestimme zuerst den Wachstumsfaktor b = 1 + p/100 oder 1 − p/100.',
    'fn.exp.growth.hint.power':
      'Nach {n} Schritten wurde {n}-mal mit b multipliziert: Anfangswert mal b hoch {n}.',
    'fn.exp.growth.hint.term': 'Der Term hat die Form f(x) = a · bˣ. a ist der Anfangswert.',
    'fn.exp.growth.hint.divide':
      'Teile den späteren Wert durch den früheren. Das gibt b hoch die Anzahl Schritte.',
    'fn.exp.growth.hint.root':
      'Zwischen den beiden Werten liegen {dx, plural, one {ein Schritt} other {# Schritte}}. Ziehe die passende Wurzel.',
    'fn.exp.growth.hint.months': 'Der Zins gilt pro Jahr. Wie viele Jahre sind die Monate?',
    'fn.exp.growth.hint.power-months': 'Rechne mit Anfangswert mal b hoch (Monate durch 12).',
    'fn.exp.growth.hint.euler': 'Setze die Zahl für t ein und rechne zuerst die Hochzahl aus.',
    'fn.exp.growth.hint.euler-key':
      'Den Wert von e hoch eine Zahl liefert die Taste eˣ des Rechners.',
    'fn.exp.growth.hint.table': 'Rechne die Differenzen aufeinanderfolgender Werte aus.',
    'fn.exp.growth.hint.table-ratio': 'Rechne auch die Quotienten aus: Welche sind immer gleich?',
    'fn.exp.growth.feedback.linear':
      '{dir, select, down {Du hast bei jedem Schritt den gleichen Betrag abgezählt. Exponentiell heisst: Bei jedem Schritt wird mit dem gleichen Faktor multipliziert. So wird auch die Abnahme kleiner, je weniger übrig ist.} other {Du hast bei jedem Schritt den gleichen Betrag dazugezählt. Exponentiell heisst: Bei jedem Schritt wird mit dem gleichen Faktor multipliziert. So wächst auch der Zuwachs, zum Beispiel der Zins auf dem Zins.}}',
    'fn.exp.growth.feedback.linear-table':
      'Schau die Differenzen genau an: Sie sind nicht gleich. Gleich sind die Quotienten, also wird immer mit demselben Faktor multipliziert.',
    'fn.exp.growth.feedback.decay-factor-is-rate':
      'Die {p} % fallen weg. Es bleiben 100 % − {p} % = {rest} %, also ist der Faktor {b}.',
    'fn.exp.growth.feedback.start-times-factor':
      'Zuerst die Potenz, dann mal den Anfangswert. Die Hochzahl gehört nur zur Basis, nicht zum ganzen Produkt.',
    'fn.exp.growth.feedback.factor-as-percent':
      'Der Faktor {b} heisst: Der neue Wert ist {pct} % des alten. Die Änderung ist der Unterschied zu 100 %.',
    'fn.exp.growth.feedback.root-skipped':
      'Zwischen den beiden Werten liegen {dx} Schritte. Der Quotient ist also b hoch {dx}, nicht b. Ziehe noch die Wurzel.',
    'fn.exp.growth.lesson.linear-vs-exp':
      'Linear heisst: Bei jedem Schritt kommt der gleiche Betrag dazu. Exponentiell heisst: Bei jedem Schritt wird mit dem gleichen Faktor multipliziert. Bei 1.5 % Zins ist das Geld nächstes Jahr 1.015-mal so viel wie dieses Jahr.',
    'fn.exp.growth.lesson.percent':
      'Aus Prozent wird der Faktor: Wachstum um 1.5 % gibt {up}, Abnahme um 20 % gibt {down}, denn es bleiben 80 %. Ist der Faktor grösser als 1, wächst der Bestand, sonst nimmt er ab.',
    'fn.exp.growth.lesson.term':
      'Mit dem Anfangswert a und dem Faktor b gilt {f}. Nach x Schritten wurde x-mal mit b multipliziert.',
    'fn.exp.growth.lesson.table':
      'In der Tabelle wachsen beide Zeilen von 8 auf 12. In der ersten kommt immer 4 dazu: linear. In der zweiten wird immer mit 1.5 multipliziert: exponentiell. Bald wächst die zweite viel schneller.',
    'fn.exp.growth.lesson.two-values':
      'Aus zwei Werten bestimmst du b: Teile die Werte. Liegen zwei Schritte dazwischen, ist der Quotient b mal b. Dann ziehst du die Wurzel.',
    'fn.exp.growth.lesson.practice': 'Jetzt du.',
    'fn.exp.halflife.prompt.amount.substance':
      'Ein radioaktiver Stoff hat eine Halbwertszeit von {T} Jahren. Zu Beginn sind es {a} g. Wie viel ist nach {t} Jahren noch da?',
    'fn.exp.halflife.prompt.amount.drug':
      'Ein Medikament hat im Körper eine Halbwertszeit von {T} Stunden. Zu Beginn sind {a} mg im Blut. Wie viel ist nach {t} Stunden noch da?',
    'fn.exp.halflife.prompt.amount.bacteria':
      'Eine Bakterienkultur verdoppelt sich alle {T} Minuten. Zu Beginn sind es {a} Bakterien. Wie viele sind es nach {t} Minuten?',
    'fn.exp.halflife.details.round':
      '{ctx, select, bacteria {Runde auf ganze Bakterien.} other {Runde auf zwei Dezimalen.}}',
    'fn.exp.halflife.details.two-places': 'Runde auf zwei Dezimalen.',
    'fn.exp.halflife.prompt.time.rate':
      'Ein Bestand {mode, select, double {wächst pro Jahr um {p} %} other {nimmt pro Jahr um {p} % ab}}. Wie gross ist die {mode, select, double {Verdoppelungszeit} other {Halbwertszeit}}?',
    'fn.exp.halflife.prompt.time.factor':
      'Ein Bestand wird durch {f} beschrieben, t in Jahren. Wie gross ist die {mode, select, double {Verdoppelungszeit} other {Halbwertszeit}}?',
    'fn.exp.halflife.unit.years': 'Jahre',
    'fn.exp.halflife.unit.hours': 'Stunden',
    'fn.exp.halflife.unit.minutes': 'Minuten',
    'fn.exp.halflife.prompt.rate.substance':
      'Ein radioaktiver Stoff hat eine Halbwertszeit von {T} Jahren. Um wie viel Prozent nimmt die Menge pro Jahr ab?',
    'fn.exp.halflife.prompt.rate.drug':
      'Ein Medikament hat im Körper eine Halbwertszeit von {T} Stunden. Um wie viel Prozent nimmt die Menge pro Stunde ab?',
    'fn.exp.halflife.prompt.rate.bacteria':
      'Eine Bakterienkultur verdoppelt sich alle {T} Minuten. Um wie viel Prozent wächst sie pro Minute?',
    'fn.exp.halflife.prompt.until.substance':
      'Ein radioaktiver Stoff hat eine Halbwertszeit von {T} Jahren. Nach wie vielen Jahren sind nur noch {q} % der Anfangsmenge da?',
    'fn.exp.halflife.prompt.until.drug':
      'Ein Medikament hat im Körper eine Halbwertszeit von {T} Stunden. Nach wie vielen Stunden sind nur noch {q} % der Anfangsmenge im Blut?',
    'fn.exp.halflife.prompt.until.bacteria':
      'Eine Bakterienkultur verdoppelt sich alle {T} Minuten. Nach wie vielen Minuten ist sie {q}-mal so gross wie zu Beginn?',
    'fn.exp.halflife.step.count':
      '{t} {unit, select, years {Jahre} hours {Stunden} other {Minuten}} sind {k}-mal die {mode, select, double {Verdoppelungszeit} other {Halbwertszeit}} von {T} {unit, select, years {Jahren} hours {Stunden} other {Minuten}}.',
    'fn.exp.halflife.step.chain':
      '{mode, select, double {Verdopple {k}-mal:} other {Halbiere {k}-mal:}}',
    'fn.exp.halflife.step.formula': 'Als Potenz geschrieben:',
    'fn.exp.halflife.step.factor':
      '{mode, select, double {Wachstum um {p} % pro Jahr gibt den Faktor} other {Abnahme um {p} % pro Jahr gibt den Faktor}}',
    'fn.exp.halflife.step.factor-read': 'Der Faktor pro Jahr ist b = {b}.',
    'fn.exp.halflife.step.equation':
      '{mode, select, double {Gesucht ist die Zeit T, nach der sich der Bestand verdoppelt hat:} other {Gesucht ist die Zeit T, nach der die Hälfte übrig ist:}}',
    'fn.exp.halflife.step.solve-log': 'Logarithmiere beide Seiten und löse nach T auf:',
    'fn.exp.halflife.step.rule70':
      'Kontrolle mit der Faustregel: 70 : {p} ≈ {est}. Das passt ungefähr.',
    'fn.exp.halflife.step.time-result':
      '{mode, select, double {Die Verdoppelungszeit ist etwa {T} Jahre.} other {Die Halbwertszeit ist etwa {T} Jahre.}}',
    'fn.exp.halflife.step.ratio':
      'Zähle, wie viele {mode, select, double {Verdoppelungszeiten} other {Halbwertszeiten}} vergangen sind:',
    'fn.exp.halflife.step.model':
      '{mode, select, double {Bei jeder Verdoppelungszeit wird mit 2 multipliziert:} other {Bei jeder Halbwertszeit wird mit 1/2 multipliziert:}}',
    'fn.exp.halflife.step.amount-result.substance': 'Es sind noch etwa {v} g da.',
    'fn.exp.halflife.step.amount-result.drug': 'Es sind noch etwa {v} mg im Blut.',
    'fn.exp.halflife.step.amount-result.bacteria': 'Es sind etwa {v} Bakterien.',
    'fn.exp.halflife.step.rate-eq':
      'Der Faktor b pro {unit, select, years {Jahr} hours {Stunde} other {Minute}}, {T}-mal angewendet, {mode, select, double {verdoppelt den Bestand:} other {halbiert den Bestand:}}',
    'fn.exp.halflife.step.rate-root': 'Ziehe die Wurzel:',
    'fn.exp.halflife.step.rate-result':
      '{mode, select, double {Der neue Wert ist {pct} % des alten, also ein Wachstum um etwa {p} %.} other {Es bleiben {pct} %, also eine Abnahme um etwa {p} %.}}',
    'fn.exp.halflife.step.until-eq':
      '{mode, select, double {Gesucht ist t mit dem {q}-Fachen:} other {Gesucht ist t, bei dem noch {q} % übrig sind:}}',
    'fn.exp.halflife.step.until-log':
      'Logarithmiere: Das gibt die Anzahl Halbwertszeiten oder Verdoppelungszeiten.',
    'fn.exp.halflife.step.until-times': 'Multipliziere mit {T}:',
    'fn.exp.halflife.step.until-result':
      'Das dauert etwa {v} {unit, select, years {Jahre} hours {Stunden} other {Minuten}}.',
    'fn.exp.halflife.hint.count':
      'Wie viele {mode, select, double {Verdoppelungszeiten} other {Halbwertszeiten}} passen in die Zeit?',
    'fn.exp.halflife.hint.repeat':
      '{mode, select, double {Verdopple so oft, Schritt für Schritt.} other {Halbiere so oft, Schritt für Schritt.}}',
    'fn.exp.halflife.hint.equation':
      '{mode, select, double {Setze b hoch T gleich 2.} other {Setze b hoch T gleich 1/2.}}',
    'fn.exp.halflife.hint.log':
      'Löse die Gleichung mit dem Logarithmus: Die Hochzahl ist ln(Ziel) : ln(Basis).',
    'fn.exp.halflife.hint.ratio':
      'Teile die Zeit durch die {mode, select, double {Verdoppelungszeit} other {Halbwertszeit}}. Das ist die Hochzahl.',
    'fn.exp.halflife.hint.model':
      '{mode, select, double {Rechne Anfangswert mal 2 hoch (t durch T).} other {Rechne Anfangswert mal (1/2) hoch (t durch T).}}',
    'fn.exp.halflife.hint.rate-eq':
      '{mode, select, double {Der Faktor pro Einheit, T-mal angewendet, gibt 2.} other {Der Faktor pro Einheit, T-mal angewendet, gibt 1/2.}}',
    'fn.exp.halflife.hint.rate-root': 'Ziehe die T-te Wurzel und vergleiche den Faktor mit 100 %.',
    'fn.exp.halflife.hint.until':
      '{mode, select, double {Setze 2 hoch (t durch T) gleich dem Vielfachen.} other {Setze (1/2) hoch (t durch T) gleich dem Anteil als Dezimalzahl.}}',
    'fn.exp.halflife.feedback.linear-halving':
      'Halbieren heisst durch 2 teilen, und das {k}-mal hintereinander. Das ist durch 2 hoch {k} teilen, nicht durch 2 mal {k}.',
    'fn.exp.halflife.feedback.time-not-scaled':
      'Die Hochzahl zählt die {mode, select, double {Verdoppelungszeiten} other {Halbwertszeiten}}, nicht die Zeiteinheiten. Teile die Zeit zuerst durch {T}.',
    'fn.exp.halflife.feedback.time-not-scaled-until':
      'Das ist die Anzahl Halbwertszeiten oder Verdoppelungszeiten. Multipliziere sie noch mit {T}.',
    'fn.exp.halflife.feedback.hundred-over-rate':
      '100 : p wäre richtig, wenn jedes Jahr derselbe Betrag dazukäme. Mit Zinseszins geht es schneller. Löse b hoch T = 2 mit dem Logarithmus.',
    'fn.exp.halflife.feedback.ln-inverted':
      '{case, select, double {Der Bruch ist umgekehrt. Aus b hoch T = 2 folgt T = ln 2 : ln b. Kontrolle: Passt die Zeit zum Prozentsatz?} half {Der Bruch ist umgekehrt. Aus b hoch T = 1/2 folgt T = ln(1/2) : ln b. Kontrolle: Passt die Zeit zum Prozentsatz?} other {Der Bruch ist umgekehrt. Die Anzahl Halbwertszeiten oder Verdoppelungszeiten ist ln(Ziel) : ln(Basis).}}',
    'fn.exp.halflife.feedback.rate-linear':
      '{mode, select, double {Die 100 % verteilen sich nicht gleichmässig.} other {Die 50 % verteilen sich nicht gleichmässig.}} In jeder Einheit wird mit demselben Faktor b multipliziert. Ziehe die Wurzel.',
    'fn.exp.halflife.lesson.halve':
      'Nach einer Halbwertszeit ist die Hälfte da, nach zwei ein Viertel, nach drei ein Achtel. Bei 80 g und 5 Jahren: 80, 40, 20, 10. Die Menge wird nie ganz null.',
    'fn.exp.halflife.lesson.formula':
      'In der Zeit t vergehen t : T Halbwertszeiten. Darum bleibt {half}. Bei einer Verdoppelungszeit T gilt {double}. Das stimmt auch für Zeiten dazwischen.',
    'fn.exp.halflife.lesson.time':
      'Die Verdoppelungszeit hängt nur vom Faktor b ab, nicht vom Anfangswert. Aus b hoch T = 2 folgt T = ln 2 : ln b. Faustregel: Bei p % Wachstum ungefähr 70 : p.',
    'fn.exp.halflife.lesson.practice': 'Jetzt du.',
    'fn.log.graph.sp.point': 'x gleich {x}, y gleich {y}',
    'fn.log.graph.prompt.point': 'Welcher Punkt liegt auf dem Graphen von {eq}?',
    'fn.log.graph.option.asymptote':
      '{a, select, x-axis {die x-Achse} y-axis {die y-Achse} y-one {die Gerade y = 1} other {die Gerade y = x}}',
    'fn.log.graph.option.set':
      '{s, select, all {alle reellen Zahlen} positive {nur {v} > 0} negative {nur {v} < 0} other {nur {v} ≥ 1}}',
    'fn.log.graph.prompt.property':
      '{ask, select, domain {Welchen Definitionsbereich hat {eq}?} range {Welchen Wertebereich hat {eq}?} other {Welche Asymptote hat der Graph von {eq}?}}',
    'fn.log.graph.prompt.inverse': 'Gegeben ist {f}. Bestimme die Umkehrfunktion.',
    'fn.log.graph.details.inverse':
      'Einen Logarithmus zu einer anderen Basis schreibst du mit ln: log zur Basis b von x ist ln(x) : ln(b).',
    'fn.log.graph.prompt.shifted.asymptote': 'Gegeben ist {f}. Wo liegt die senkrechte Asymptote?',
    'fn.log.graph.prompt.shifted.domain': 'Gegeben ist {f}. Für welche x ist f definiert?',
    'fn.log.graph.prompt.shifted.zero': 'Gegeben ist {f}. Bestimme die Nullstelle.',
    'fn.log.graph.prompt.match':
      'Der Graph einer Logarithmusfunktion hat die senkrechte Asymptote x = {h}, geht durch den Punkt {p} und ist {up, select, up {steigend} other {fallend}}. Welcher Term passt?',
    'fn.log.graph.step.point-exp': 'Setze x = {k} ein:',
    'fn.log.graph.step.point-result': 'Der Punkt {p} liegt auf dem Graphen.',
    'fn.log.graph.step.point-log':
      'Der Logarithmus macht die Potenz rückgängig: Auf dem Graphen gilt {eq}.',
    'fn.log.graph.step.point-log-k': 'Für y = {k}:',
    'fn.log.graph.step.exp-facts':
      'Bei y = bˣ ist jede Zahl als x erlaubt, und y ist immer positiv. Für x gegen minus unendlich kommt der Graph der x-Achse beliebig nahe.',
    'fn.log.graph.step.mirror':
      'Der Graph des Logarithmus zur Basis b ist das Spiegelbild an der Geraden y = x: x und y tauschen die Rollen.',
    'fn.log.graph.step.property-result':
      '{fn, select, exp {{ask, select, domain {Also: Definitionsbereich alle reellen Zahlen.} range {Also: Wertebereich nur y > 0.} other {Also: Asymptote ist die x-Achse.}}} other {{ask, select, domain {Also: Definitionsbereich nur x > 0.} range {Also: Wertebereich alle reellen Zahlen.} other {Also: Asymptote ist die y-Achse.}}}}',
    'fn.log.graph.step.inverse-start': 'Schreibe y für f(x):',
    'fn.log.graph.step.inverse-subtract':
      '{op, select, sub {Mache den letzten Schritt zuerst rückgängig: Ziehe {n} ab.} other {Mache den letzten Schritt zuerst rückgängig: Zähle {n} dazu.}}',
    'fn.log.graph.step.inverse-log': 'Der Logarithmus macht die Potenz rückgängig:',
    'fn.log.graph.step.inverse-swap': 'Vertausche x und y:',
    'fn.log.graph.step.domain': 'Logarithmieren kann man nur positive Zahlen:',
    'fn.log.graph.step.asymptote': 'An der Grenze liegt die senkrechte Asymptote: {eq}.',
    'fn.log.graph.step.domain-result': 'f ist für alle x > {h} definiert.',
    'fn.log.graph.step.zero-eq': 'Bei der Nullstelle ist f(x) = 0:',
    'fn.log.graph.step.zero-power': 'Schreibe die Gleichung als Potenz:',
    'fn.log.graph.step.zero-result': 'Die Nullstelle ist {eq}.',
    'fn.log.graph.step.match-asymptote':
      'Die Asymptote liegt dort, wo die Klammer 0 ist. Bei x = {h} ist das die Klammer {inner}.',
    'fn.log.graph.step.match-point':
      'Bei x = {h1} ist die Klammer 1, und der Logarithmus von 1 ist 0. Der Funktionswert {k} ist dort also genau die Zahl, die zum Logarithmus dazukommt.',
    'fn.log.graph.step.match-base':
      '{up, select, up {Steigend heisst: Die Basis ist grösser als 1.} other {Fallend heisst: Die Basis liegt zwischen 0 und 1.}}',
    'fn.log.graph.hint.insert': 'Setze die x-Koordinate jedes Punkts ein und vergleiche.',
    'fn.log.graph.hint.check-point': 'Prüfe jeden Punkt: Stimmt die Gleichung?',
    'fn.log.graph.hint.log-means':
      'y gleich Logarithmus zur Basis b von x heisst dasselbe wie x = b hoch y.',
    'fn.log.graph.hint.exp-graph':
      'Denk an den Graphen von y = bˣ: Wo liegt er, und wem kommt er nahe?',
    'fn.log.graph.hint.mirror': 'Der Logarithmus ist das Spiegelbild an y = x: x und y tauschen.',
    'fn.log.graph.hint.solve': 'Schreibe y = f(x) und löse nach x auf.',
    'fn.log.graph.hint.undo-order':
      'Mache den letzten Rechenschritt zuerst rückgängig, dann den Logarithmus. Am Schluss x und y tauschen.',
    'fn.log.graph.hint.zero': 'Setze f(x) = 0 und bringe k auf die andere Seite.',
    'fn.log.graph.hint.zero-power': 'Der Logarithmus zur Basis b von u ist c heisst: u = b hoch c.',
    'fn.log.graph.hint.positive': 'In der Klammer des Logarithmus muss eine positive Zahl stehen.',
    'fn.log.graph.hint.bracket-zero': 'Für welches x ist die Klammer 0?',
    'fn.log.graph.hint.match-asymptote':
      'Für welches x ist die Klammer im Term 0? Dort liegt die Asymptote.',
    'fn.log.graph.hint.match-base':
      'Steigend oder fallend hängt von der Basis ab: grösser als 1 oder kleiner als 1?',
    'fn.log.graph.feedback.zero-at-shift':
      'Bei x = {h} ist die Klammer 0, und den Logarithmus von 0 gibt es nicht. Dort ist die Asymptote, nicht die Nullstelle. Setze f(x) = 0.',
    'fn.log.graph.feedback.shift-sign':
      'Achtung beim Vorzeichen: Die Klammer {inner} ist 0 bei x = {h}.',
    'fn.log.graph.feedback.inverse-reciprocal':
      'f⁻¹ ist nicht 1 durch f. Die Umkehrfunktion macht f rückgängig: Sie führt den Funktionswert zurück zum x.',
    'fn.log.graph.feedback.inverse-order':
      '{op, select, sub {Mache den letzten Schritt zuerst rückgängig: zuerst {n} abziehen, dann logarithmieren.} other {Mache den letzten Schritt zuerst rückgängig: zuerst {n} dazuzählen, dann logarithmieren.}}',
    'fn.log.graph.lesson.mirror':
      'Der Logarithmus zur Basis 2 macht 2ˣ rückgängig. Jeder Punkt (x | y) von y = 2ˣ wird zum Punkt (y | x) von y = log₂ x. So wird A(0 | 1) zu A′(1 | 0) und B(2 | 4) zu B′(4 | 2). Die beiden Graphen sind Spiegelbilder an der Geraden y = x.',
    'fn.log.graph.lesson.properties':
      'Der Spiegel tauscht alles: 2ˣ ist für alle x definiert und immer positiv, log₂ x nur für x > 0 und nimmt alle Werte an. Die Asymptote von 2ˣ ist die x-Achse, die von log₂ x die y-Achse.',
    'fn.log.graph.lesson.shift':
      'Bei y = log₂(x − 3) + 1 ist alles um 3 nach rechts und 1 nach oben verschoben. Die Asymptote ist x = 3. Die Nullstelle: log₂(x − 3) = −1, also x − 3 = 0.5 und x = 3.5.',
    'fn.log.graph.lesson.practice': 'Jetzt du.',
    'fn.exp-log.summary.h-exp': 'Exponentialfunktionen',
    'fn.exp-log.summary.exp':
      'Bei einer Exponentialfunktion ist a der Anfangswert und b der Wachstumsfaktor. Jeder Schritt multipliziert mit b.',
    'fn.exp-log.summary.factor':
      'Wachstum um p % gibt den Faktor 1 + p/100, Abnahme um p % den Faktor 1 − p/100.',
    'fn.exp-log.summary.h-half': 'Verdoppelungszeit und Halbwertszeit',
    'fn.exp-log.summary.half':
      'Die Verdoppelungszeit löst b hoch T = 2, die Halbwertszeit b hoch T = 1/2. Beide hängen nicht vom Anfangswert ab.',
    'fn.exp-log.summary.half-formula': 'Mit der Halbwertszeit oder der Verdoppelungszeit:',
    'fn.exp-log.summary.h-log': 'Logarithmusfunktionen',
    'fn.exp-log.summary.mirror':
      'Der Logarithmus zur Basis b ist die Umkehrfunktion von y = bˣ: Sein Graph ist das Spiegelbild an y = x. Er ist für x > 0 definiert, die Asymptote ist die y-Achse, er geht durch (1 | 0) und (b | 1).',
    'fn.exp-log.summary.shifted': 'Verschoben: definiert für x > h, senkrechte Asymptote x = h.',
    'fn.exp-log.summary.word.exp': 'Exponentialfunktion',
    'fn.exp-log.summary.word.exp.meaning': 'f(x) = a · bˣ: Die Variable steht in der Hochzahl.',
    'fn.exp-log.summary.word.factor': 'Wachstumsfaktor',
    'fn.exp-log.summary.word.factor.meaning':
      'Die Zahl b, mit der bei jedem Schritt multipliziert wird.',
    'fn.exp-log.summary.word.decay': 'Zerfall, Abnahme',
    'fn.exp-log.summary.word.decay.meaning':
      'Exponentielle Abnahme: Der Faktor liegt zwischen 0 und 1.',
    'fn.exp-log.summary.word.doubling': 'Verdoppelungszeit',
    'fn.exp-log.summary.word.doubling.meaning':
      'Die Zeit, nach der sich ein wachsender Bestand verdoppelt hat.',
    'fn.exp-log.summary.word.half-life': 'Halbwertszeit',
    'fn.exp-log.summary.word.half-life.meaning': 'Die Zeit, nach der nur noch die Hälfte da ist.',
    'fn.exp-log.summary.word.log': 'Logarithmusfunktion',
    'fn.exp-log.summary.word.log.meaning':
      'Der Logarithmus zur Basis b als Funktion, die Umkehrfunktion von y = bˣ.',
    'fn.exp-log.summary.word.asymptote': 'Asymptote',
    'fn.exp-log.summary.word.asymptote.meaning': 'Eine Gerade, der der Graph beliebig nahe kommt.',
    'fn.exp-log.summary.word.inverse': 'Umkehrfunktion',
    'fn.exp-log.summary.word.inverse.meaning':
      'Die Funktion, die f rückgängig macht: f⁻¹(f(x)) = x.',
    'fn.exp-log.use.savings.who': 'Beim Sparen',
    'fn.exp-log.use.savings.said':
      'Wer Geld auf einem Sparkonto lässt, erhält Zins auf dem Zins. Mit 5000 Fr. zu 1.5 % sind es nach 10 Jahren etwa 5802.70 Fr., nicht nur 5750 Fr. Die Zinssätze sind ein Beispiel; echte Sätze ändern sich.',
    'fn.exp-log.use.bacteria.who': 'Eine Laborantin in Ausbildung, Fachrichtung Biologie',
    'fn.exp-log.use.bacteria.said':
      'Eine Bakterienkultur verdoppelt sich unter guten Bedingungen etwa alle 20 Minuten. Nach 3 Stunden sind das 9 Verdoppelungen, also 512-mal so viele Bakterien. Darum muss man Proben schnell kühlen.',
    'fn.exp-log.use.bacteria.time': 'Zeit in Minuten',
    'fn.exp-log.use.bacteria.count': 'Bakterien aus 1000',
    'fn.exp-log.use.nurse.who': 'Ein Pflegefachmann HF',
    'fn.exp-log.use.nurse.said':
      'Viele Medikamente werden im Körper ungefähr exponentiell abgebaut. Mit der Halbwertszeit schätzt man, wie viel nach einigen Stunden noch wirkt. Die genauen Werte stehen in der Fachinformation des Medikaments.',
    'fn.exp-log.use.nurse.halflives': 'Anzahl Halbwertszeiten',
    'fn.exp-log.use.nurse.left': 'Noch vorhanden',
    'fn.exp-log.use.later.who': 'Weiter in der Mathematik und den Naturwissenschaften',
    'fn.exp-log.use.later.said':
      'Mit Ableitungen lernst du, warum e die natürliche Basis ist: eˣ ist seine eigene Ableitung. Radioaktiver Zerfall, Abkühlung und Wachstum werden mit Differenzialgleichungen beschrieben, und viele Skalen wie Dezibel oder pH sind logarithmisch.',
  },
  'fr-CH': {
    'fn.exp-log.sp.log': 'logarithme en base {b} de {a}',
    'fn.exp.growth.prompt.to-factor': `Une quantité {dir, select, up {augmente} other {diminue}} de {p} % à chaque étape. Quel est le facteur de croissance b${NNBSP}?`,
    'fn.exp.growth.prompt.to-rate': `À chaque étape, une quantité est multipliée par le facteur {b}. De combien de pour cent change-t-elle à chaque étape${NNBSP}?`,
    'fn.exp.growth.details.to-rate':
      'Donne une augmentation en positif et une diminution en négatif.',
    'fn.exp.growth.prompt.after.money': `Un compte d’épargne contient {a} fr. Le taux d’intérêt est de {p} % par an, et les intérêts restent sur le compte. Combien d’argent y a-t-il sur le compte après {n} ans${NNBSP}?`,
    'fn.exp.growth.prompt.after.town': `Une commune compte {a} habitantes et habitants. Leur nombre {dir, select, up {augmente de {p} % par an} other {diminue de {p} % par an}}. Combien sont-ils après {n} ans${NNBSP}? Arrondis à des personnes entières.`,
    'fn.exp.growth.prompt.after.drug': `Le sang contient {a} mg d’un médicament. Le corps en élimine {p} % par heure. Combien en reste-t-il dans le sang après {n} heures${NNBSP}? Arrondis à deux chiffres après la virgule.`,
    'fn.exp.growth.prompt.term-rate': `Une population animale compte au départ {a} animaux et {dir, select, up {augmente de {p} % par an} other {diminue de {p} % par an}}. Détermine l’expression f(x) du nombre d’animaux après x ans.`,
    'fn.exp.growth.prompt.term-two':
      'La fonction exponentielle {f} prend les valeurs {v1} et {v2}. Détermine son expression.',
    'fn.exp.growth.prompt.months': `Un compte contient {a} fr. à {p} % d’intérêt par an, avec intérêts composés. Combien y a-t-il sur le compte après {m} mois${NNBSP}?`,
    'fn.exp.growth.prompt.euler':
      'Soit {f}. Calcule {at}, arrondi à deux chiffres après la virgule.',
    'fn.exp.growth.prompt.table': `Comment les valeurs du tableau changent-elles${NNBSP}?`,
    'fn.exp.growth.option.table': `{kind, select, lin {linéaire${NBSP}: toujours la même différence} exp {exponentielle${NBSP}: toujours le même facteur} other {ni linéaire ni exponentielle}}`,
    'fn.exp.growth.step.factor': `{dir, select, up {Augmentation de {p} %${NBSP}: 100 % deviennent {pct} %.} other {Diminution de {p} %${NBSP}: de 100 %, il reste {pct} %.}}`,
    'fn.exp.growth.step.factor-check': `{dir, select, up {Contrôle${NBSP}: le facteur est plus grand que 1, donc c’est une croissance.} other {Contrôle${NBSP}: le facteur est entre 0 et 1, donc c’est une diminution.}}`,
    'fn.exp.growth.step.rate': `Le facteur {b} veut dire${NBSP}: la nouvelle valeur est {pct} % de l’ancienne.`,
    'fn.exp.growth.step.rate-diff':
      '{dir, select, up {Par rapport à 100 %, c’est une augmentation de {p} %.} other {Par rapport à 100 %, c’est une diminution de {p} %.}}',
    'fn.exp.growth.step.after': `À chacune des {n} étapes, on multiplie par b${NBSP}:`,
    'fn.exp.growth.step.after-result.money': 'Le compte contient alors {v} fr.',
    'fn.exp.growth.step.after-result.town':
      'La commune compte alors environ {v} habitantes et habitants.',
    'fn.exp.growth.step.after-result.drug': 'Il reste alors environ {v} mg dans le sang.',
    'fn.exp.growth.step.start': 'La valeur initiale est {f0}.',
    'fn.exp.growth.step.divide': `Divise les deux valeurs. Entre elles, il y a {dx, plural, one {une étape} other {# étapes}}${NBSP}:`,
    'fn.exp.growth.step.root': `Prends {dx, plural, =2 {la racine carrée} other {la racine #-ième}}${NBSP}:`,
    'fn.exp.growth.step.one-step': 'C’est exactement une étape, donc b = {b}.',
    'fn.exp.growth.step.back': `Depuis f(1), reviens d’une étape en arrière jusqu’à la valeur initiale${NBSP}:`,
    'fn.exp.growth.step.months': `{m} mois sont une fraction d’année${NBSP}:`,
    'fn.exp.growth.step.months-value': `Mets ce temps en années dans l’exposant${NBSP}:`,
    'fn.exp.growth.step.euler': `Remplace t par {at}${NBSP}:`,
    'fn.exp.growth.step.euler-key':
      'e est un nombre fixe, environ 2,71828. La touche eˣ de la calculatrice donne la valeur de la puissance.',
    'fn.exp.growth.sp.approx': 'environ',
    'fn.exp.growth.step.diffs': `Différences des valeurs successives${NBSP}: {list}.`,
    'fn.exp.growth.step.ratios': `Quotients des valeurs successives${NBSP}: {list}.`,
    'fn.exp.growth.step.table-result': `{kind, select, lin {Les différences sont égales, donc c’est linéaire${NBSP}: à chaque étape, la valeur change de {d}.} exp {Les quotients sont égaux, donc c’est exponentiel${NBSP}: à chaque étape, on multiplie par {b}.} other {Ni les différences ni les quotients ne sont égaux${NBSP}: ni linéaire ni exponentiel.}}`,
    'fn.exp.growth.hint.hundred': `L’ancienne valeur vaut 100 %. Combien de pour cent après une étape${NNBSP}?`,
    'fn.exp.growth.hint.factor': `Le facteur est ce pourcentage écrit en nombre décimal${NBSP}: 103 % = 1,03.`,
    'fn.exp.growth.hint.factor-first':
      'Détermine d’abord le facteur de croissance b = 1 + p/100 ou 1 − p/100.',
    'fn.exp.growth.hint.power': `Après {n} étapes, on a multiplié {n} fois par b${NBSP}: valeur initiale fois b puissance {n}.`,
    'fn.exp.growth.hint.term': 'L’expression a la forme f(x) = a · bˣ. a est la valeur initiale.',
    'fn.exp.growth.hint.divide':
      'Divise la valeur la plus tardive par la plus précoce. Cela donne b puissance le nombre d’étapes.',
    'fn.exp.growth.hint.root':
      'Entre les deux valeurs, il y a {dx, plural, one {une étape} other {# étapes}}. Prends la racine qui convient.',
    'fn.exp.growth.hint.months': `Le taux vaut par an. Combien d’années font ces mois${NNBSP}?`,
    'fn.exp.growth.hint.power-months':
      'Calcule valeur initiale fois b puissance (mois divisés par 12).',
    'fn.exp.growth.hint.euler': 'Remplace t par le nombre et calcule d’abord l’exposant.',
    'fn.exp.growth.hint.euler-key':
      'La touche eˣ de la calculatrice donne la valeur de e puissance un nombre.',
    'fn.exp.growth.hint.table': 'Calcule les différences des valeurs successives.',
    'fn.exp.growth.hint.table-ratio': `Calcule aussi les quotients${NBSP}: lesquels sont toujours égaux${NNBSP}?`,
    'fn.exp.growth.feedback.linear': `{dir, select, down {Tu as enlevé le même montant à chaque étape. Exponentiel veut dire${NBSP}: à chaque étape, on multiplie par le même facteur. Ainsi, la diminution devient plus petite quand il reste moins.} other {Tu as ajouté le même montant à chaque étape. Exponentiel veut dire${NBSP}: à chaque étape, on multiplie par le même facteur. Ainsi, l’augmentation grandit aussi, par exemple les intérêts sur les intérêts.}}`,
    'fn.exp.growth.feedback.linear-table': `Regarde bien les différences${NBSP}: elles ne sont pas égales. Ce sont les quotients qui sont égaux, donc on multiplie toujours par le même facteur.`,
    'fn.exp.growth.feedback.decay-factor-is-rate':
      'Les {p} % disparaissent. Il reste 100 % − {p} % = {rest} %, donc le facteur est {b}.',
    'fn.exp.growth.feedback.start-times-factor':
      'D’abord la puissance, puis fois la valeur initiale. L’exposant ne concerne que la base, pas tout le produit.',
    'fn.exp.growth.feedback.factor-as-percent': `Le facteur {b} veut dire${NBSP}: la nouvelle valeur est {pct} % de l’ancienne. Le changement est l’écart par rapport à 100 %.`,
    'fn.exp.growth.feedback.root-skipped':
      'Entre les deux valeurs, il y a {dx} étapes. Le quotient est donc b puissance {dx}, pas b. Prends encore la racine.',
    'fn.exp.growth.lesson.linear-vs-exp': `Linéaire veut dire${NBSP}: à chaque étape, on ajoute le même montant. Exponentiel veut dire${NBSP}: à chaque étape, on multiplie par le même facteur. À 1,5 % d’intérêt, l’argent de l’an prochain vaut 1,015 fois celui de cette année.`,
    'fn.exp.growth.lesson.percent': `Du pourcentage au facteur${NBSP}: une augmentation de 1,5 % donne {up}, une diminution de 20 % donne {down}, car il reste 80 %. Si le facteur est plus grand que 1, la quantité augmente, sinon elle diminue.`,
    'fn.exp.growth.lesson.term':
      'Avec la valeur initiale a et le facteur b, on a {f}. Après x étapes, on a multiplié x fois par b.',
    'fn.exp.growth.lesson.table': `Dans le tableau, les deux lignes passent de 8 à 12. Dans la première, on ajoute toujours 4${NBSP}: linéaire. Dans la seconde, on multiplie toujours par 1,5${NBSP}: exponentiel. Bientôt, la seconde croît beaucoup plus vite.`,
    'fn.exp.growth.lesson.two-values': `Avec deux valeurs, tu trouves b${NBSP}: divise les valeurs. S’il y a deux étapes entre elles, le quotient est b fois b. Ensuite, prends la racine.`,
    'fn.exp.growth.lesson.practice': 'À toi.',
    'fn.exp.halflife.prompt.amount.substance': `Une substance radioactive a une demi-vie de {T} ans. Au départ, il y en a {a} g. Combien en reste-t-il après {t} ans${NNBSP}?`,
    'fn.exp.halflife.prompt.amount.drug': `Dans le corps, un médicament a une demi-vie de {T} heures. Au départ, il y en a {a} mg dans le sang. Combien en reste-t-il après {t} heures${NNBSP}?`,
    'fn.exp.halflife.prompt.amount.bacteria': `Une culture de bactéries double toutes les {T} minutes. Au départ, il y a {a} bactéries. Combien y en a-t-il après {t} minutes${NNBSP}?`,
    'fn.exp.halflife.details.round':
      '{ctx, select, bacteria {Arrondis à des bactéries entières.} other {Arrondis à deux chiffres après la virgule.}}',
    'fn.exp.halflife.details.two-places': 'Arrondis à deux chiffres après la virgule.',
    'fn.exp.halflife.prompt.time.rate': `Une quantité {mode, select, double {augmente de {p} % par an} other {diminue de {p} % par an}}. Quel est {mode, select, double {le temps de doublement} other {la demi-vie}}${NNBSP}?`,
    'fn.exp.halflife.prompt.time.factor': `Une quantité est décrite par {f}, t en années. Quel est {mode, select, double {le temps de doublement} other {la demi-vie}}${NNBSP}?`,
    'fn.exp.halflife.unit.years': 'années',
    'fn.exp.halflife.unit.hours': 'heures',
    'fn.exp.halflife.unit.minutes': 'minutes',
    'fn.exp.halflife.prompt.rate.substance': `Une substance radioactive a une demi-vie de {T} ans. De combien de pour cent la quantité diminue-t-elle par an${NNBSP}?`,
    'fn.exp.halflife.prompt.rate.drug': `Dans le corps, un médicament a une demi-vie de {T} heures. De combien de pour cent la quantité diminue-t-elle par heure${NNBSP}?`,
    'fn.exp.halflife.prompt.rate.bacteria': `Une culture de bactéries double toutes les {T} minutes. De combien de pour cent augmente-t-elle par minute${NNBSP}?`,
    'fn.exp.halflife.prompt.until.substance': `Une substance radioactive a une demi-vie de {T} ans. Après combien d’années ne reste-t-il que {q} % de la quantité initiale${NNBSP}?`,
    'fn.exp.halflife.prompt.until.drug': `Dans le corps, un médicament a une demi-vie de {T} heures. Après combien d’heures ne reste-t-il que {q} % de la quantité initiale dans le sang${NNBSP}?`,
    'fn.exp.halflife.prompt.until.bacteria': `Une culture de bactéries double toutes les {T} minutes. Après combien de minutes est-elle {q} fois plus grande qu’au départ${NNBSP}?`,
    'fn.exp.halflife.step.count':
      '{t} {unit, select, years {ans} hours {heures} other {minutes}}, c’est {k} fois {mode, select, double {le temps de doublement} other {la demi-vie}} de {T} {unit, select, years {ans} hours {heures} other {minutes}}.',
    'fn.exp.halflife.step.chain': `{mode, select, double {Double {k} fois${NBSP}:} other {Divise par deux {k} fois${NBSP}:}}`,
    'fn.exp.halflife.step.formula': `Écrit sous forme de puissance${NBSP}:`,
    'fn.exp.halflife.step.factor':
      '{mode, select, double {Une augmentation de {p} % par an donne le facteur} other {Une diminution de {p} % par an donne le facteur}}',
    'fn.exp.halflife.step.factor-read': 'Le facteur par an est b = {b}.',
    'fn.exp.halflife.step.equation': `{mode, select, double {On cherche le temps T après lequel la quantité a doublé${NBSP}:} other {On cherche le temps T après lequel il reste la moitié${NBSP}:}}`,
    'fn.exp.halflife.step.solve-log': `Prends le logarithme des deux côtés et isole T${NBSP}:`,
    'fn.exp.halflife.step.rule70': `Contrôle avec la règle empirique${NBSP}: 70${NBSP}: {p} ≈ {est}. Cela correspond à peu près.`,
    'fn.exp.halflife.step.time-result':
      '{mode, select, double {Le temps de doublement est d’environ {T} ans.} other {La demi-vie est d’environ {T} ans.}}',
    'fn.exp.halflife.step.ratio': `Compte combien {mode, select, double {de temps de doublement} other {de demi-vies}} se sont écoulés${NBSP}:`,
    'fn.exp.halflife.step.model': `{mode, select, double {À chaque temps de doublement, on multiplie par 2${NBSP}:} other {À chaque demi-vie, on multiplie par 1/2${NBSP}:}}`,
    'fn.exp.halflife.step.amount-result.substance': 'Il en reste environ {v} g.',
    'fn.exp.halflife.step.amount-result.drug': 'Il en reste environ {v} mg dans le sang.',
    'fn.exp.halflife.step.amount-result.bacteria': 'Il y a environ {v} bactéries.',
    'fn.exp.halflife.step.rate-eq': `Le facteur b par {unit, select, years {an} hours {heure} other {minute}}, appliqué {T} fois, {mode, select, double {double la quantité${NBSP}:} other {divise la quantité par deux${NBSP}:}}`,
    'fn.exp.halflife.step.rate-root': `Prends la racine${NBSP}:`,
    'fn.exp.halflife.step.rate-result':
      '{mode, select, double {La nouvelle valeur est {pct} % de l’ancienne, donc une augmentation d’environ {p} %.} other {Il reste {pct} %, donc une diminution d’environ {p} %.}}',
    'fn.exp.halflife.step.until-eq': `{mode, select, double {On cherche t pour {q} fois la quantité${NBSP}:} other {On cherche t pour lequel il reste {q} %${NBSP}:}}`,
    'fn.exp.halflife.step.until-log': `Prends le logarithme${NBSP}: cela donne le nombre de demi-vies ou de temps de doublement.`,
    'fn.exp.halflife.step.until-times': `Multiplie par {T}${NBSP}:`,
    'fn.exp.halflife.step.until-result':
      'Cela dure environ {v} {unit, select, years {ans} hours {heures} other {minutes}}.',
    'fn.exp.halflife.hint.count': `Combien {mode, select, double {de temps de doublement} other {de demi-vies}} tiennent dans ce temps${NNBSP}?`,
    'fn.exp.halflife.hint.repeat':
      '{mode, select, double {Double autant de fois, étape par étape.} other {Divise par deux autant de fois, étape par étape.}}',
    'fn.exp.halflife.hint.equation':
      '{mode, select, double {Pose b puissance T égal à 2.} other {Pose b puissance T égal à 1/2.}}',
    'fn.exp.halflife.hint.log': `Résous l’équation avec le logarithme${NBSP}: l’exposant est ln(but)${NBSP}: ln(base).`,
    'fn.exp.halflife.hint.ratio':
      'Divise le temps par {mode, select, double {le temps de doublement} other {la demi-vie}}. C’est l’exposant.',
    'fn.exp.halflife.hint.model':
      '{mode, select, double {Calcule valeur initiale fois 2 puissance (t divisé par T).} other {Calcule valeur initiale fois (1/2) puissance (t divisé par T).}}',
    'fn.exp.halflife.hint.rate-eq':
      '{mode, select, double {Le facteur par unité, appliqué T fois, donne 2.} other {Le facteur par unité, appliqué T fois, donne 1/2.}}',
    'fn.exp.halflife.hint.rate-root': 'Prends la racine T-ième et compare le facteur à 100 %.',
    'fn.exp.halflife.hint.until':
      '{mode, select, double {Pose 2 puissance (t divisé par T) égal au multiple.} other {Pose (1/2) puissance (t divisé par T) égal à la part en nombre décimal.}}',
    'fn.exp.halflife.feedback.linear-halving':
      'Diviser par deux, c’est diviser par 2, et cela {k} fois de suite. C’est diviser par 2 puissance {k}, pas par 2 fois {k}.',
    'fn.exp.halflife.feedback.time-not-scaled':
      'L’exposant compte {mode, select, double {les temps de doublement} other {les demi-vies}}, pas les unités de temps. Divise d’abord le temps par {T}.',
    'fn.exp.halflife.feedback.time-not-scaled-until':
      'C’est le nombre de demi-vies ou de temps de doublement. Multiplie-le encore par {T}.',
    'fn.exp.halflife.feedback.hundred-over-rate': `100${NBSP}: p serait juste si le même montant s’ajoutait chaque année. Avec les intérêts composés, cela va plus vite. Résous b puissance T = 2 avec le logarithme.`,
    'fn.exp.halflife.feedback.ln-inverted': `{case, select, double {La fraction est à l’envers. De b puissance T = 2, on tire T = ln 2${NBSP}: ln b. Contrôle${NBSP}: le temps correspond-il au pourcentage${NNBSP}?} half {La fraction est à l’envers. De b puissance T = 1/2, on tire T = ln(1/2)${NBSP}: ln b. Contrôle${NBSP}: le temps correspond-il au pourcentage${NNBSP}?} other {La fraction est à l’envers. Le nombre de demi-vies ou de temps de doublement est ln(but)${NBSP}: ln(base).}}`,
    'fn.exp.halflife.feedback.rate-linear':
      '{mode, select, double {Les 100 % ne se répartissent pas régulièrement.} other {Les 50 % ne se répartissent pas régulièrement.}} À chaque unité, on multiplie par le même facteur b. Prends la racine.',
    'fn.exp.halflife.lesson.halve': `Après une demi-vie, il reste la moitié, après deux un quart, après trois un huitième. Avec 80 g et 5 ans${NBSP}: 80, 40, 20, 10. La quantité n’atteint jamais tout à fait zéro.`,
    'fn.exp.halflife.lesson.formula': `Pendant le temps t, il s’écoule t${NBSP}: T demi-vies. Il reste donc {half}. Avec un temps de doublement T, on a {double}. C’est vrai aussi pour les temps intermédiaires.`,
    'fn.exp.halflife.lesson.time': `Le temps de doublement ne dépend que du facteur b, pas de la valeur initiale. De b puissance T = 2, on tire T = ln 2${NBSP}: ln b. Règle empirique${NBSP}: pour une croissance de p %, environ 70${NBSP}: p.`,
    'fn.exp.halflife.lesson.practice': 'À toi.',
    'fn.log.graph.sp.point': 'x égale {x}, y égale {y}',
    'fn.log.graph.prompt.point': `Quel point est sur le graphique de {eq}${NNBSP}?`,
    'fn.log.graph.option.asymptote':
      '{a, select, x-axis {l’axe des x} y-axis {l’axe des y} y-one {la droite y = 1} other {la droite y = x}}',
    'fn.log.graph.option.set':
      '{s, select, all {tous les nombres réels} positive {seulement {v} > 0} negative {seulement {v} < 0} other {seulement {v} ≥ 1}}',
    'fn.log.graph.prompt.property': `{ask, select, domain {Quel est l’ensemble de définition de {eq}${NNBSP}?} range {Quel est l’ensemble image de {eq}${NNBSP}?} other {Quelle asymptote le graphique de {eq} a-t-il${NNBSP}?}}`,
    'fn.log.graph.prompt.inverse': 'Soit {f}. Détermine la fonction réciproque.',
    'fn.log.graph.details.inverse': `Un logarithme dans une autre base s’écrit avec ln${NBSP}: le logarithme en base b de x est ln(x)${NBSP}: ln(b).`,
    'fn.log.graph.prompt.shifted.asymptote': `Soit {f}. Où se trouve l’asymptote verticale${NNBSP}?`,
    'fn.log.graph.prompt.shifted.domain': `Soit {f}. Pour quels x f est-elle définie${NNBSP}?`,
    'fn.log.graph.prompt.shifted.zero': 'Soit {f}. Détermine le zéro.',
    'fn.log.graph.prompt.match': `Le graphique d’une fonction logarithme a l’asymptote verticale x = {h}, passe par le point {p} et est {up, select, up {croissant} other {décroissant}}. Quelle expression convient${NNBSP}?`,
    'fn.log.graph.step.point-exp': `Remplace x par {k}${NBSP}:`,
    'fn.log.graph.step.point-result': 'Le point {p} est sur le graphique.',
    'fn.log.graph.step.point-log': `Le logarithme annule la puissance${NBSP}: sur le graphique, on a {eq}.`,
    'fn.log.graph.step.point-log-k': `Pour y = {k}${NBSP}:`,
    'fn.log.graph.step.exp-facts':
      'Pour y = bˣ, tout nombre est permis pour x, et y est toujours positif. Quand x tend vers moins l’infini, le graphique s’approche autant qu’on veut de l’axe des x.',
    'fn.log.graph.step.mirror': `Le graphique du logarithme en base b est l’image miroir par rapport à la droite y = x${NBSP}: x et y échangent leurs rôles.`,
    'fn.log.graph.step.property-result': `{fn, select, exp {{ask, select, domain {Donc${NBSP}: ensemble de définition, tous les nombres réels.} range {Donc${NBSP}: ensemble image, seulement y > 0.} other {Donc${NBSP}: l’asymptote est l’axe des x.}}} other {{ask, select, domain {Donc${NBSP}: ensemble de définition, seulement x > 0.} range {Donc${NBSP}: ensemble image, tous les nombres réels.} other {Donc${NBSP}: l’asymptote est l’axe des y.}}}}`,
    'fn.log.graph.step.inverse-start': `Écris y à la place de f(x)${NBSP}:`,
    'fn.log.graph.step.inverse-subtract': `{op, select, sub {Annule d’abord la dernière étape${NBSP}: soustrais {n}.} other {Annule d’abord la dernière étape${NBSP}: ajoute {n}.}}`,
    'fn.log.graph.step.inverse-log': `Le logarithme annule la puissance${NBSP}:`,
    'fn.log.graph.step.inverse-swap': `Échange x et y${NBSP}:`,
    'fn.log.graph.step.domain': `On ne peut prendre le logarithme que de nombres positifs${NBSP}:`,
    'fn.log.graph.step.asymptote': `À la limite se trouve l’asymptote verticale${NBSP}: {eq}.`,
    'fn.log.graph.step.domain-result': 'f est définie pour tous les x > {h}.',
    'fn.log.graph.step.zero-eq': `Au zéro, f(x) = 0${NBSP}:`,
    'fn.log.graph.step.zero-power': `Écris l’équation sous forme de puissance${NBSP}:`,
    'fn.log.graph.step.zero-result': 'Le zéro est {eq}.',
    'fn.log.graph.step.match-asymptote':
      'L’asymptote se trouve là où la parenthèse vaut 0. En x = {h}, c’est la parenthèse {inner}.',
    'fn.log.graph.step.match-point':
      'En x = {h1}, la parenthèse vaut 1, et le logarithme de 1 vaut 0. La valeur {k} en ce point est donc exactement le nombre ajouté au logarithme.',
    'fn.log.graph.step.match-base': `{up, select, up {Croissant veut dire${NBSP}: la base est plus grande que 1.} other {Décroissant veut dire${NBSP}: la base est entre 0 et 1.}}`,
    'fn.log.graph.hint.insert': 'Remplace x par l’abscisse de chaque point et compare.',
    'fn.log.graph.hint.check-point': `Vérifie chaque point${NBSP}: l’équation est-elle juste${NNBSP}?`,
    'fn.log.graph.hint.log-means':
      'y égale logarithme en base b de x veut dire la même chose que x = b puissance y.',
    'fn.log.graph.hint.exp-graph': `Pense au graphique de y = bˣ${NBSP}: où se trouve-t-il, et de quoi s’approche-t-il${NNBSP}?`,
    'fn.log.graph.hint.mirror': `Le logarithme est l’image miroir par rapport à y = x${NBSP}: x et y s’échangent.`,
    'fn.log.graph.hint.solve': 'Écris y = f(x) et isole x.',
    'fn.log.graph.hint.undo-order':
      'Annule d’abord la dernière étape de calcul, puis le logarithme. À la fin, échange x et y.',
    'fn.log.graph.hint.zero': 'Pose f(x) = 0 et fais passer k de l’autre côté.',
    'fn.log.graph.hint.zero-power': `Le logarithme en base b de u vaut c veut dire${NBSP}: u = b puissance c.`,
    'fn.log.graph.hint.positive':
      'Dans la parenthèse du logarithme, il doit y avoir un nombre positif.',
    'fn.log.graph.hint.bracket-zero': `Pour quel x la parenthèse vaut-elle 0${NNBSP}?`,
    'fn.log.graph.hint.match-asymptote': `Pour quel x la parenthèse de l’expression vaut-elle 0${NNBSP}? C’est là que se trouve l’asymptote.`,
    'fn.log.graph.hint.match-base': `Croissant ou décroissant dépend de la base${NBSP}: plus grande que 1 ou plus petite que 1${NNBSP}?`,
    'fn.log.graph.feedback.zero-at-shift':
      'En x = {h}, la parenthèse vaut 0, et le logarithme de 0 n’existe pas. C’est là que se trouve l’asymptote, pas le zéro. Pose f(x) = 0.',
    'fn.log.graph.feedback.shift-sign': `Attention au signe${NBSP}: la parenthèse {inner} vaut 0 en x = {h}.`,
    'fn.log.graph.feedback.inverse-reciprocal': `f⁻¹ n’est pas 1 divisé par f. La fonction réciproque annule f${NBSP}: elle ramène la valeur de la fonction au x.`,
    'fn.log.graph.feedback.inverse-order': `{op, select, sub {Annule d’abord la dernière étape${NBSP}: d’abord soustraire {n}, puis prendre le logarithme.} other {Annule d’abord la dernière étape${NBSP}: d’abord ajouter {n}, puis prendre le logarithme.}}`,
    'fn.log.graph.lesson.mirror':
      'Le logarithme en base 2 annule 2ˣ. Chaque point (x | y) de y = 2ˣ devient le point (y | x) de y = log₂ x. Ainsi, A(0 | 1) devient A′(1 | 0) et B(2 | 4) devient B′(4 | 2). Les deux graphiques sont images miroirs l’un de l’autre par rapport à la droite y = x.',
    'fn.log.graph.lesson.properties': `Le miroir échange tout${NBSP}: 2ˣ est défini pour tout x et toujours positif, log₂ x seulement pour x > 0 et prend toutes les valeurs. L’asymptote de 2ˣ est l’axe des x, celle de log₂ x l’axe des y.`,
    'fn.log.graph.lesson.shift': `Pour y = log₂(x − 3) + 1, tout est décalé de 3 vers la droite et de 1 vers le haut. L’asymptote est x = 3. Le zéro${NBSP}: log₂(x − 3) = −1, donc x − 3 = 0,5 et x = 3,5.`,
    'fn.log.graph.lesson.practice': 'À toi.',
    'fn.exp-log.summary.h-exp': 'Fonctions exponentielles',
    'fn.exp-log.summary.exp':
      'Dans une fonction exponentielle, a est la valeur initiale et b le facteur de croissance. Chaque étape multiplie par b.',
    'fn.exp-log.summary.factor':
      'Une augmentation de p % donne le facteur 1 + p/100, une diminution de p % le facteur 1 − p/100.',
    'fn.exp-log.summary.h-half': 'Temps de doublement et demi-vie',
    'fn.exp-log.summary.half':
      'Le temps de doublement résout b puissance T = 2, la demi-vie b puissance T = 1/2. Aucun des deux ne dépend de la valeur initiale.',
    'fn.exp-log.summary.half-formula': `Avec la demi-vie ou le temps de doublement${NBSP}:`,
    'fn.exp-log.summary.h-log': 'Fonctions logarithmes',
    'fn.exp-log.summary.mirror': `Le logarithme en base b est la fonction réciproque de y = bˣ${NBSP}: son graphique est l’image miroir par rapport à y = x. Il est défini pour x > 0, son asymptote est l’axe des y, il passe par (1 | 0) et (b | 1).`,
    'fn.exp-log.summary.shifted': `Décalé${NBSP}: défini pour x > h, asymptote verticale x = h.`,
    'fn.exp-log.summary.word.exp': 'fonction exponentielle',
    'fn.exp-log.summary.word.exp.meaning': `f(x) = a · bˣ${NBSP}: la variable est dans l’exposant.`,
    'fn.exp-log.summary.word.factor': 'facteur de croissance',
    'fn.exp-log.summary.word.factor.meaning': 'Le nombre b par lequel on multiplie à chaque étape.',
    'fn.exp-log.summary.word.decay': 'décroissance, diminution',
    'fn.exp-log.summary.word.decay.meaning': `Diminution exponentielle${NBSP}: le facteur est entre 0 et 1.`,
    'fn.exp-log.summary.word.doubling': 'temps de doublement',
    'fn.exp-log.summary.word.doubling.meaning':
      'Le temps après lequel une quantité qui augmente a doublé.',
    'fn.exp-log.summary.word.half-life': 'demi-vie',
    'fn.exp-log.summary.word.half-life.meaning': 'Le temps après lequel il ne reste que la moitié.',
    'fn.exp-log.summary.word.log': 'fonction logarithme',
    'fn.exp-log.summary.word.log.meaning':
      'Le logarithme en base b vu comme fonction, la réciproque de y = bˣ.',
    'fn.exp-log.summary.word.asymptote': 'asymptote',
    'fn.exp-log.summary.word.asymptote.meaning':
      'Une droite dont le graphique s’approche autant qu’on veut.',
    'fn.exp-log.summary.word.inverse': 'fonction réciproque',
    'fn.exp-log.summary.word.inverse.meaning': `La fonction qui annule f${NBSP}: f⁻¹(f(x)) = x.`,
    'fn.exp-log.use.savings.who': 'Pour épargner',
    'fn.exp-log.use.savings.said': `Qui laisse son argent sur un compte d’épargne reçoit des intérêts sur les intérêts. Avec 5000 fr. à 1,5 %, on a environ 5802,70 fr. après 10 ans, et pas seulement 5750 fr. Les taux sont un exemple${NNBSP}; les vrais taux changent.`,
    'fn.exp-log.use.bacteria.who': 'Une apprentie laborantine CFC, orientation biologie',
    'fn.exp-log.use.bacteria.said':
      'Dans de bonnes conditions, une culture de bactéries double environ toutes les 20 minutes. En 3 heures, cela fait 9 doublements, donc 512 fois plus de bactéries. C’est pourquoi il faut vite mettre les échantillons au froid.',
    'fn.exp-log.use.bacteria.time': 'Temps en minutes',
    'fn.exp-log.use.bacteria.count': 'Bactéries à partir de 1000',
    'fn.exp-log.use.nurse.who': 'Un infirmier ES',
    'fn.exp-log.use.nurse.said':
      'Beaucoup de médicaments sont éliminés par le corps de manière à peu près exponentielle. Avec la demi-vie, on estime combien agit encore après quelques heures. Les valeurs exactes figurent dans l’information professionnelle du médicament.',
    'fn.exp-log.use.nurse.halflives': 'Nombre de demi-vies',
    'fn.exp-log.use.nurse.left': 'Encore présent',
    'fn.exp-log.use.later.who': 'Plus loin en mathématiques et en sciences',
    'fn.exp-log.use.later.said': `Avec les dérivées, tu apprends pourquoi e est la base naturelle${NBSP}: eˣ est sa propre dérivée. La désintégration radioactive, le refroidissement et la croissance sont décrits par des équations différentielles, et beaucoup d’échelles comme les décibels ou le pH sont logarithmiques.`,
  },
  'it-CH': {
    'fn.exp-log.sp.log': 'logaritmo in base {b} di {a}',
    'fn.exp.growth.prompt.to-factor':
      'Una quantità {dir, select, up {aumenta} other {diminuisce}} del {p} % a ogni passo. Quanto vale il fattore di crescita b?',
    'fn.exp.growth.prompt.to-rate':
      'A ogni passo una quantità viene moltiplicata per il fattore {b}. Di quanto percento cambia a ogni passo?',
    'fn.exp.growth.details.to-rate':
      'Indica un aumento come positivo e una diminuzione come negativa.',
    'fn.exp.growth.prompt.after.money':
      'Su un conto di risparmio ci sono {a} fr. L’interesse è del {p} % annuo e resta sul conto. Quanto denaro c’è sul conto dopo {n} anni?',
    'fn.exp.growth.prompt.after.town':
      'Un comune ha {a} abitanti. Il loro numero {dir, select, up {aumenta del {p} % all’anno} other {diminuisce del {p} % all’anno}}. Quanti sono dopo {n} anni? Arrotonda a persone intere.',
    'fn.exp.growth.prompt.after.drug':
      'Nel sangue ci sono {a} mg di un farmaco. Il corpo ne elimina il {p} % all’ora. Quanto ne resta nel sangue dopo {n} ore? Arrotonda a due decimali.',
    'fn.exp.growth.prompt.term-rate':
      'Una popolazione animale conta all’inizio {a} animali e {dir, select, up {aumenta del {p} % all’anno} other {diminuisce del {p} % all’anno}}. Determina l’espressione f(x) del numero di animali dopo x anni.',
    'fn.exp.growth.prompt.term-two':
      'La funzione esponenziale {f} assume i valori {v1} e {v2}. Determina l’espressione.',
    'fn.exp.growth.prompt.months':
      'Su un conto ci sono {a} fr. al {p} % di interesse annuo, con interesse composto. Quanto c’è sul conto dopo {m} mesi?',
    'fn.exp.growth.prompt.euler': 'Sia {f}. Calcola {at}, arrotondato a due decimali.',
    'fn.exp.growth.prompt.table': 'Come cambiano i valori nella tabella?',
    'fn.exp.growth.option.table':
      '{kind, select, lin {lineare: sempre la stessa differenza} exp {esponenziale: sempre lo stesso fattore} other {né lineare né esponenziale}}',
    'fn.exp.growth.step.factor':
      '{dir, select, up {Aumento del {p} %: 100 % diventano {pct} %.} other {Diminuzione del {p} %: di 100 % restano {pct} %.}}',
    'fn.exp.growth.step.factor-check':
      '{dir, select, up {Controllo: il fattore è maggiore di 1, quindi crescita.} other {Controllo: il fattore è tra 0 e 1, quindi diminuzione.}}',
    'fn.exp.growth.step.rate':
      'Il fattore {b} significa: il nuovo valore è il {pct} % del valore precedente.',
    'fn.exp.growth.step.rate-diff':
      '{dir, select, up {Rispetto al 100 % è un aumento del {p} %.} other {Rispetto al 100 % è una diminuzione del {p} %.}}',
    'fn.exp.growth.step.after': 'A ciascuno degli {n} passi si moltiplica per b:',
    'fn.exp.growth.step.after-result.money': 'Sul conto ci sono allora {v} fr.',
    'fn.exp.growth.step.after-result.town': 'Il comune ha allora circa {v} abitanti.',
    'fn.exp.growth.step.after-result.drug': 'Nel sangue restano allora circa {v} mg.',
    'fn.exp.growth.step.start': 'Il valore iniziale è {f0}.',
    'fn.exp.growth.step.divide':
      'Dividi i due valori. Tra di loro {dx, plural, one {c’è un passo} other {ci sono # passi}}:',
    'fn.exp.growth.step.root':
      'Estrai {dx, plural, =2 {la radice quadrata} other {la radice #-esima}}:',
    'fn.exp.growth.step.one-step': 'È esattamente un passo, quindi b = {b}.',
    'fn.exp.growth.step.back': 'Da f(1) torna indietro di un passo fino al valore iniziale:',
    'fn.exp.growth.step.months': '{m} mesi sono una frazione di anno:',
    'fn.exp.growth.step.months-value': 'Inserisci questo tempo in anni nell’esponente:',
    'fn.exp.growth.step.euler': 'Sostituisci t = {at}:',
    'fn.exp.growth.step.euler-key':
      'e è un numero fisso, circa 2,71828. Il valore della potenza lo dà il tasto eˣ della calcolatrice.',
    'fn.exp.growth.sp.approx': 'circa',
    'fn.exp.growth.step.diffs': 'Differenze tra valori consecutivi: {list}.',
    'fn.exp.growth.step.ratios': 'Quozienti tra valori consecutivi: {list}.',
    'fn.exp.growth.step.table-result':
      '{kind, select, lin {Le differenze sono uguali, quindi è lineare: a ogni passo il valore cambia di {d}.} exp {I quozienti sono uguali, quindi è esponenziale: a ogni passo si moltiplica per {b}.} other {Né le differenze né i quozienti sono uguali: né lineare né esponenziale.}}',
    'fn.exp.growth.hint.hundred':
      'Il valore precedente è il 100 %. Quanto percento è dopo un passo?',
    'fn.exp.growth.hint.factor':
      'Il fattore è questa percentuale scritta come numero decimale: 103 % = 1,03.',
    'fn.exp.growth.hint.factor-first':
      'Determina prima il fattore di crescita b = 1 + p/100 oppure 1 − p/100.',
    'fn.exp.growth.hint.power':
      'Dopo {n} passi si è moltiplicato {n} volte per b: valore iniziale per b elevato a {n}.',
    'fn.exp.growth.hint.term': 'L’espressione ha la forma f(x) = a · bˣ. a è il valore iniziale.',
    'fn.exp.growth.hint.divide':
      'Dividi il valore successivo per quello precedente. Ottieni b elevato al numero di passi.',
    'fn.exp.growth.hint.root':
      'Tra i due valori {dx, plural, one {c’è un passo} other {ci sono # passi}}. Estrai la radice adatta.',
    'fn.exp.growth.hint.months': 'L’interesse vale per anno. Quanti anni sono questi mesi?',
    'fn.exp.growth.hint.power-months': 'Calcola valore iniziale per b elevato a (mesi diviso 12).',
    'fn.exp.growth.hint.euler': 'Sostituisci il numero a t e calcola prima l’esponente.',
    'fn.exp.growth.hint.euler-key':
      'Il valore di e elevato a un numero lo dà il tasto eˣ della calcolatrice.',
    'fn.exp.growth.hint.table': 'Calcola le differenze tra valori consecutivi.',
    'fn.exp.growth.hint.table-ratio': 'Calcola anche i quozienti: quali sono sempre uguali?',
    'fn.exp.growth.feedback.linear':
      '{dir, select, down {A ogni passo hai tolto lo stesso importo. Esponenziale significa: a ogni passo si moltiplica per lo stesso fattore. Così anche la diminuzione diventa più piccola man mano che resta meno.} other {A ogni passo hai aggiunto lo stesso importo. Esponenziale significa: a ogni passo si moltiplica per lo stesso fattore. Così cresce anche l’aumento, per esempio l’interesse sull’interesse.}}',
    'fn.exp.growth.feedback.linear-table':
      'Guarda bene le differenze: non sono uguali. Uguali sono i quozienti, quindi si moltiplica sempre per lo stesso fattore.',
    'fn.exp.growth.feedback.decay-factor-is-rate':
      'Il {p} % viene a mancare. Resta 100 % − {p} % = {rest} %, quindi il fattore è {b}.',
    'fn.exp.growth.feedback.start-times-factor':
      'Prima la potenza, poi per il valore iniziale. L’esponente riguarda solo la base, non tutto il prodotto.',
    'fn.exp.growth.feedback.factor-as-percent':
      'Il fattore {b} significa: il nuovo valore è il {pct} % del precedente. La variazione è la differenza rispetto al 100 %.',
    'fn.exp.growth.feedback.root-skipped':
      'Tra i due valori ci sono {dx} passi. Il quoziente è quindi b elevato a {dx}, non b. Estrai ancora la radice.',
    'fn.exp.growth.lesson.linear-vs-exp':
      'Lineare significa: a ogni passo si aggiunge lo stesso importo. Esponenziale significa: a ogni passo si moltiplica per lo stesso fattore. Con un interesse dell’1,5 %, il denaro dell’anno prossimo è 1,015 volte quello di quest’anno.',
    'fn.exp.growth.lesson.percent':
      'Dalla percentuale al fattore: un aumento dell’1,5 % dà {up}, una diminuzione del 20 % dà {down}, perché resta l’80 %. Se il fattore è maggiore di 1, la quantità cresce, altrimenti diminuisce.',
    'fn.exp.growth.lesson.term':
      'Con il valore iniziale a e il fattore b vale {f}. Dopo x passi si è moltiplicato x volte per b.',
    'fn.exp.growth.lesson.table':
      'Nella tabella entrambe le righe crescono da 8 a 12. Nella prima si aggiunge sempre 4: lineare. Nella seconda si moltiplica sempre per 1,5: esponenziale. Presto la seconda cresce molto più in fretta.',
    'fn.exp.growth.lesson.two-values':
      'Da due valori trovi b: dividi i valori. Se tra di loro ci sono due passi, il quoziente è b per b. Poi estrai la radice.',
    'fn.exp.growth.lesson.practice': 'Ora tocca a te.',
    'fn.exp.halflife.prompt.amount.substance':
      'Una sostanza radioattiva ha un tempo di dimezzamento di {T} anni. All’inizio ce ne sono {a} g. Quanto ne resta dopo {t} anni?',
    'fn.exp.halflife.prompt.amount.drug':
      'Nel corpo un farmaco ha un tempo di dimezzamento di {T} ore. All’inizio nel sangue ce ne sono {a} mg. Quanto ne resta dopo {t} ore?',
    'fn.exp.halflife.prompt.amount.bacteria':
      'Una coltura batterica raddoppia ogni {T} minuti. All’inizio ci sono {a} batteri. Quanti sono dopo {t} minuti?',
    'fn.exp.halflife.details.round':
      '{ctx, select, bacteria {Arrotonda a batteri interi.} other {Arrotonda a due decimali.}}',
    'fn.exp.halflife.details.two-places': 'Arrotonda a due decimali.',
    'fn.exp.halflife.prompt.time.rate':
      'Una quantità {mode, select, double {aumenta del {p} % all’anno} other {diminuisce del {p} % all’anno}}. Quanto vale il {mode, select, double {tempo di raddoppio} other {tempo di dimezzamento}}?',
    'fn.exp.halflife.prompt.time.factor':
      'Una quantità è descritta da {f}, con t in anni. Quanto vale il {mode, select, double {tempo di raddoppio} other {tempo di dimezzamento}}?',
    'fn.exp.halflife.unit.years': 'anni',
    'fn.exp.halflife.unit.hours': 'ore',
    'fn.exp.halflife.unit.minutes': 'minuti',
    'fn.exp.halflife.prompt.rate.substance':
      'Una sostanza radioattiva ha un tempo di dimezzamento di {T} anni. Di quanto percento diminuisce la quantità all’anno?',
    'fn.exp.halflife.prompt.rate.drug':
      'Nel corpo un farmaco ha un tempo di dimezzamento di {T} ore. Di quanto percento diminuisce la quantità all’ora?',
    'fn.exp.halflife.prompt.rate.bacteria':
      'Una coltura batterica raddoppia ogni {T} minuti. Di quanto percento cresce al minuto?',
    'fn.exp.halflife.prompt.until.substance':
      'Una sostanza radioattiva ha un tempo di dimezzamento di {T} anni. Dopo quanti anni resta solo il {q} % della quantità iniziale?',
    'fn.exp.halflife.prompt.until.drug':
      'Nel corpo un farmaco ha un tempo di dimezzamento di {T} ore. Dopo quante ore resta nel sangue solo il {q} % della quantità iniziale?',
    'fn.exp.halflife.prompt.until.bacteria':
      'Una coltura batterica raddoppia ogni {T} minuti. Dopo quanti minuti è {q} volte più grande che all’inizio?',
    'fn.exp.halflife.step.count':
      '{t} {unit, select, years {anni} hours {ore} other {minuti}} sono {k} volte il {mode, select, double {tempo di raddoppio} other {tempo di dimezzamento}} di {T} {unit, select, years {anni} hours {ore} other {minuti}}.',
    'fn.exp.halflife.step.chain':
      '{mode, select, double {Raddoppia {k} volte:} other {Dimezza {k} volte:}}',
    'fn.exp.halflife.step.formula': 'Scritto come potenza:',
    'fn.exp.halflife.step.factor':
      '{mode, select, double {Un aumento del {p} % all’anno dà il fattore} other {Una diminuzione del {p} % all’anno dà il fattore}}',
    'fn.exp.halflife.step.factor-read': 'Il fattore annuo è b = {b}.',
    'fn.exp.halflife.step.equation':
      '{mode, select, double {Si cerca il tempo T dopo il quale la quantità è raddoppiata:} other {Si cerca il tempo T dopo il quale resta la metà:}}',
    'fn.exp.halflife.step.solve-log':
      'Applica il logaritmo a entrambi i membri e risolvi rispetto a T:',
    'fn.exp.halflife.step.rule70':
      'Controllo con la regola pratica: 70 : {p} ≈ {est}. Corrisponde più o meno.',
    'fn.exp.halflife.step.time-result':
      '{mode, select, double {Il tempo di raddoppio è di circa {T} anni.} other {Il tempo di dimezzamento è di circa {T} anni.}}',
    'fn.exp.halflife.step.ratio':
      'Conta quanti {mode, select, double {tempi di raddoppio} other {tempi di dimezzamento}} sono trascorsi:',
    'fn.exp.halflife.step.model':
      '{mode, select, double {A ogni tempo di raddoppio si moltiplica per 2:} other {A ogni tempo di dimezzamento si moltiplica per 1/2:}}',
    'fn.exp.halflife.step.amount-result.substance': 'Ne restano circa {v} g.',
    'fn.exp.halflife.step.amount-result.drug': 'Nel sangue ne restano circa {v} mg.',
    'fn.exp.halflife.step.amount-result.bacteria': 'Ci sono circa {v} batteri.',
    'fn.exp.halflife.step.rate-eq':
      'Il fattore b per {unit, select, years {anno} hours {ora} other {minuto}}, applicato {T} volte, {mode, select, double {raddoppia la quantità:} other {dimezza la quantità:}}',
    'fn.exp.halflife.step.rate-root': 'Estrai la radice:',
    'fn.exp.halflife.step.rate-result':
      '{mode, select, double {Il nuovo valore è il {pct} % del precedente, quindi un aumento di circa il {p} %.} other {Resta il {pct} %, quindi una diminuzione di circa il {p} %.}}',
    'fn.exp.halflife.step.until-eq':
      '{mode, select, double {Si cerca t per {q} volte la quantità:} other {Si cerca t per cui resta il {q} %:}}',
    'fn.exp.halflife.step.until-log':
      'Applica il logaritmo: ottieni il numero di tempi di dimezzamento o di raddoppio.',
    'fn.exp.halflife.step.until-times': 'Moltiplica per {T}:',
    'fn.exp.halflife.step.until-result':
      'Ci vogliono circa {v} {unit, select, years {anni} hours {ore} other {minuti}}.',
    'fn.exp.halflife.hint.count':
      'Quanti {mode, select, double {tempi di raddoppio} other {tempi di dimezzamento}} stanno in questo tempo?',
    'fn.exp.halflife.hint.repeat':
      '{mode, select, double {Raddoppia altrettante volte, passo dopo passo.} other {Dimezza altrettante volte, passo dopo passo.}}',
    'fn.exp.halflife.hint.equation':
      '{mode, select, double {Poni b elevato a T uguale a 2.} other {Poni b elevato a T uguale a 1/2.}}',
    'fn.exp.halflife.hint.log':
      'Risolvi l’equazione con il logaritmo: l’esponente è ln(obiettivo) : ln(base).',
    'fn.exp.halflife.hint.ratio':
      'Dividi il tempo per il {mode, select, double {tempo di raddoppio} other {tempo di dimezzamento}}. Questo è l’esponente.',
    'fn.exp.halflife.hint.model':
      '{mode, select, double {Calcola valore iniziale per 2 elevato a (t diviso T).} other {Calcola valore iniziale per (1/2) elevato a (t diviso T).}}',
    'fn.exp.halflife.hint.rate-eq':
      '{mode, select, double {Il fattore per unità, applicato T volte, dà 2.} other {Il fattore per unità, applicato T volte, dà 1/2.}}',
    'fn.exp.halflife.hint.rate-root':
      'Estrai la radice T-esima e confronta il fattore con il 100 %.',
    'fn.exp.halflife.hint.until':
      '{mode, select, double {Poni 2 elevato a (t diviso T) uguale al multiplo.} other {Poni (1/2) elevato a (t diviso T) uguale alla parte come numero decimale.}}',
    'fn.exp.halflife.feedback.linear-halving':
      'Dimezzare vuol dire dividere per 2, e questo {k} volte di seguito. È dividere per 2 elevato a {k}, non per 2 per {k}.',
    'fn.exp.halflife.feedback.time-not-scaled':
      'L’esponente conta i {mode, select, double {tempi di raddoppio} other {tempi di dimezzamento}}, non le unità di tempo. Dividi prima il tempo per {T}.',
    'fn.exp.halflife.feedback.time-not-scaled-until':
      'Questo è il numero di tempi di dimezzamento o di raddoppio. Moltiplicalo ancora per {T}.',
    'fn.exp.halflife.feedback.hundred-over-rate':
      '100 : p sarebbe giusto se ogni anno si aggiungesse lo stesso importo. Con l’interesse composto va più in fretta. Risolvi b elevato a T = 2 con il logaritmo.',
    'fn.exp.halflife.feedback.ln-inverted':
      '{case, select, double {La frazione è capovolta. Da b elevato a T = 2 segue T = ln 2 : ln b. Controllo: il tempo corrisponde alla percentuale?} half {La frazione è capovolta. Da b elevato a T = 1/2 segue T = ln(1/2) : ln b. Controllo: il tempo corrisponde alla percentuale?} other {La frazione è capovolta. Il numero di tempi di dimezzamento o di raddoppio è ln(obiettivo) : ln(base).}}',
    'fn.exp.halflife.feedback.rate-linear':
      '{mode, select, double {Il 100 % non si distribuisce in modo uniforme.} other {Il 50 % non si distribuisce in modo uniforme.}} In ogni unità si moltiplica per lo stesso fattore b. Estrai la radice.',
    'fn.exp.halflife.lesson.halve':
      'Dopo un tempo di dimezzamento resta la metà, dopo due un quarto, dopo tre un ottavo. Con 80 g e 5 anni: 80, 40, 20, 10. La quantità non arriva mai del tutto a zero.',
    'fn.exp.halflife.lesson.formula':
      'Nel tempo t trascorrono t : T tempi di dimezzamento. Per questo resta {half}. Con un tempo di raddoppio T vale {double}. Questo vale anche per i tempi intermedi.',
    'fn.exp.halflife.lesson.time':
      'Il tempo di raddoppio dipende solo dal fattore b, non dal valore iniziale. Da b elevato a T = 2 segue T = ln 2 : ln b. Regola pratica: con una crescita del p %, circa 70 : p.',
    'fn.exp.halflife.lesson.practice': 'Ora tocca a te.',
    'fn.log.graph.sp.point': 'x uguale {x}, y uguale {y}',
    'fn.log.graph.prompt.point': 'Quale punto sta sul grafico di {eq}?',
    'fn.log.graph.option.asymptote':
      '{a, select, x-axis {l’asse x} y-axis {l’asse y} y-one {la retta y = 1} other {la retta y = x}}',
    'fn.log.graph.option.set':
      '{s, select, all {tutti i numeri reali} positive {solo {v} > 0} negative {solo {v} < 0} other {solo {v} ≥ 1}}',
    'fn.log.graph.prompt.property':
      '{ask, select, domain {Qual è il dominio di {eq}?} range {Qual è l’insieme immagine di {eq}?} other {Quale asintoto ha il grafico di {eq}?}}',
    'fn.log.graph.prompt.inverse': 'Sia {f}. Determina la funzione inversa.',
    'fn.log.graph.details.inverse':
      'Un logaritmo in un’altra base si scrive con ln: il logaritmo in base b di x è ln(x) : ln(b).',
    'fn.log.graph.prompt.shifted.asymptote': 'Sia {f}. Dove si trova l’asintoto verticale?',
    'fn.log.graph.prompt.shifted.domain': 'Sia {f}. Per quali x è definita f?',
    'fn.log.graph.prompt.shifted.zero': 'Sia {f}. Determina lo zero.',
    'fn.log.graph.prompt.match':
      'Il grafico di una funzione logaritmica ha l’asintoto verticale x = {h}, passa per il punto {p} ed è {up, select, up {crescente} other {decrescente}}. Quale espressione è adatta?',
    'fn.log.graph.step.point-exp': 'Sostituisci x = {k}:',
    'fn.log.graph.step.point-result': 'Il punto {p} sta sul grafico.',
    'fn.log.graph.step.point-log': 'Il logaritmo annulla la potenza: sul grafico vale {eq}.',
    'fn.log.graph.step.point-log-k': 'Per y = {k}:',
    'fn.log.graph.step.exp-facts':
      'Per y = bˣ ogni numero è ammesso come x, e y è sempre positivo. Per x che tende a meno infinito, il grafico si avvicina quanto si vuole all’asse x.',
    'fn.log.graph.step.mirror':
      'Il grafico del logaritmo in base b è l’immagine speculare rispetto alla retta y = x: x e y si scambiano i ruoli.',
    'fn.log.graph.step.property-result':
      '{fn, select, exp {{ask, select, domain {Quindi: dominio tutti i numeri reali.} range {Quindi: insieme immagine solo y > 0.} other {Quindi: l’asintoto è l’asse x.}}} other {{ask, select, domain {Quindi: dominio solo x > 0.} range {Quindi: insieme immagine tutti i numeri reali.} other {Quindi: l’asintoto è l’asse y.}}}}',
    'fn.log.graph.step.inverse-start': 'Scrivi y al posto di f(x):',
    'fn.log.graph.step.inverse-subtract':
      '{op, select, sub {Annulla prima l’ultimo passo: sottrai {n}.} other {Annulla prima l’ultimo passo: aggiungi {n}.}}',
    'fn.log.graph.step.inverse-log': 'Il logaritmo annulla la potenza:',
    'fn.log.graph.step.inverse-swap': 'Scambia x e y:',
    'fn.log.graph.step.domain': 'Il logaritmo si può applicare solo a numeri positivi:',
    'fn.log.graph.step.asymptote': 'Al limite si trova l’asintoto verticale: {eq}.',
    'fn.log.graph.step.domain-result': 'f è definita per tutte le x > {h}.',
    'fn.log.graph.step.zero-eq': 'Nello zero vale f(x) = 0:',
    'fn.log.graph.step.zero-power': 'Scrivi l’equazione come potenza:',
    'fn.log.graph.step.zero-result': 'Lo zero è {eq}.',
    'fn.log.graph.step.match-asymptote':
      'L’asintoto si trova dove la parentesi vale 0. Per x = {h} è la parentesi {inner}.',
    'fn.log.graph.step.match-point':
      'Per x = {h1} la parentesi vale 1, e il logaritmo di 1 è 0. Il valore {k} in quel punto è quindi esattamente il numero che si aggiunge al logaritmo.',
    'fn.log.graph.step.match-base':
      '{up, select, up {Crescente significa: la base è maggiore di 1.} other {Decrescente significa: la base è tra 0 e 1.}}',
    'fn.log.graph.hint.insert': 'Sostituisci la coordinata x di ogni punto e confronta.',
    'fn.log.graph.hint.check-point': 'Verifica ogni punto: l’equazione è giusta?',
    'fn.log.graph.hint.log-means':
      'y uguale logaritmo in base b di x significa lo stesso che x = b elevato a y.',
    'fn.log.graph.hint.exp-graph':
      'Pensa al grafico di y = bˣ: dove si trova, e a che cosa si avvicina?',
    'fn.log.graph.hint.mirror':
      'Il logaritmo è l’immagine speculare rispetto a y = x: x e y si scambiano.',
    'fn.log.graph.hint.solve': 'Scrivi y = f(x) e risolvi rispetto a x.',
    'fn.log.graph.hint.undo-order':
      'Annulla prima l’ultimo passo di calcolo, poi il logaritmo. Alla fine scambia x e y.',
    'fn.log.graph.hint.zero': 'Poni f(x) = 0 e porta k dall’altra parte.',
    'fn.log.graph.hint.zero-power': 'Il logaritmo in base b di u è c significa: u = b elevato a c.',
    'fn.log.graph.hint.positive': 'Nella parentesi del logaritmo deve esserci un numero positivo.',
    'fn.log.graph.hint.bracket-zero': 'Per quale x la parentesi vale 0?',
    'fn.log.graph.hint.match-asymptote':
      'Per quale x la parentesi nell’espressione vale 0? Lì si trova l’asintoto.',
    'fn.log.graph.hint.match-base':
      'Crescente o decrescente dipende dalla base: maggiore di 1 o minore di 1?',
    'fn.log.graph.feedback.zero-at-shift':
      'Per x = {h} la parentesi vale 0, e il logaritmo di 0 non esiste. Lì si trova l’asintoto, non lo zero. Poni f(x) = 0.',
    'fn.log.graph.feedback.shift-sign':
      'Attenzione al segno: la parentesi {inner} vale 0 per x = {h}.',
    'fn.log.graph.feedback.inverse-reciprocal':
      'f⁻¹ non è 1 diviso f. La funzione inversa annulla f: riporta il valore della funzione alla x.',
    'fn.log.graph.feedback.inverse-order':
      '{op, select, sub {Annulla prima l’ultimo passo: prima sottrarre {n}, poi applicare il logaritmo.} other {Annulla prima l’ultimo passo: prima aggiungere {n}, poi applicare il logaritmo.}}',
    'fn.log.graph.lesson.mirror':
      'Il logaritmo in base 2 annulla 2ˣ. Ogni punto (x | y) di y = 2ˣ diventa il punto (y | x) di y = log₂ x. Così A(0 | 1) diventa A′(1 | 0) e B(2 | 4) diventa B′(4 | 2). I due grafici sono speculari rispetto alla retta y = x.',
    'fn.log.graph.lesson.properties':
      'Lo specchio scambia tutto: 2ˣ è definita per tutte le x e sempre positiva, log₂ x solo per x > 0 e assume tutti i valori. L’asintoto di 2ˣ è l’asse x, quello di log₂ x l’asse y.',
    'fn.log.graph.lesson.shift':
      'Per y = log₂(x − 3) + 1 tutto è traslato di 3 verso destra e di 1 verso l’alto. L’asintoto è x = 3. Lo zero: log₂(x − 3) = −1, quindi x − 3 = 0,5 e x = 3,5.',
    'fn.log.graph.lesson.practice': 'Ora tocca a te.',
    'fn.exp-log.summary.h-exp': 'Funzioni esponenziali',
    'fn.exp-log.summary.exp':
      'In una funzione esponenziale a è il valore iniziale e b il fattore di crescita. Ogni passo moltiplica per b.',
    'fn.exp-log.summary.factor':
      'Un aumento del p % dà il fattore 1 + p/100, una diminuzione del p % il fattore 1 − p/100.',
    'fn.exp-log.summary.h-half': 'Tempo di raddoppio e tempo di dimezzamento',
    'fn.exp-log.summary.half':
      'Il tempo di raddoppio risolve b elevato a T = 2, il tempo di dimezzamento b elevato a T = 1/2. Nessuno dei due dipende dal valore iniziale.',
    'fn.exp-log.summary.half-formula': 'Con il tempo di dimezzamento o il tempo di raddoppio:',
    'fn.exp-log.summary.h-log': 'Funzioni logaritmiche',
    'fn.exp-log.summary.mirror':
      'Il logaritmo in base b è la funzione inversa di y = bˣ: il suo grafico è l’immagine speculare rispetto a y = x. È definito per x > 0, l’asintoto è l’asse y, passa per (1 | 0) e (b | 1).',
    'fn.exp-log.summary.shifted': 'Traslato: definito per x > h, asintoto verticale x = h.',
    'fn.exp-log.summary.word.exp': 'funzione esponenziale',
    'fn.exp-log.summary.word.exp.meaning': 'f(x) = a · bˣ: la variabile sta nell’esponente.',
    'fn.exp-log.summary.word.factor': 'fattore di crescita',
    'fn.exp-log.summary.word.factor.meaning': 'Il numero b per cui si moltiplica a ogni passo.',
    'fn.exp-log.summary.word.decay': 'decadimento, diminuzione',
    'fn.exp-log.summary.word.decay.meaning': 'Diminuzione esponenziale: il fattore è tra 0 e 1.',
    'fn.exp-log.summary.word.doubling': 'tempo di raddoppio',
    'fn.exp-log.summary.word.doubling.meaning':
      'Il tempo dopo il quale una quantità che cresce è raddoppiata.',
    'fn.exp-log.summary.word.half-life': 'tempo di dimezzamento',
    'fn.exp-log.summary.word.half-life.meaning': 'Il tempo dopo il quale resta solo la metà.',
    'fn.exp-log.summary.word.log': 'funzione logaritmica',
    'fn.exp-log.summary.word.log.meaning':
      'Il logaritmo in base b come funzione, la funzione inversa di y = bˣ.',
    'fn.exp-log.summary.word.asymptote': 'asintoto',
    'fn.exp-log.summary.word.asymptote.meaning':
      'Una retta a cui il grafico si avvicina quanto si vuole.',
    'fn.exp-log.summary.word.inverse': 'funzione inversa',
    'fn.exp-log.summary.word.inverse.meaning': 'La funzione che annulla f: f⁻¹(f(x)) = x.',
    'fn.exp-log.use.savings.who': 'Quando si risparmia',
    'fn.exp-log.use.savings.said':
      'Chi lascia il denaro su un conto di risparmio riceve l’interesse sull’interesse. Con 5000 fr. all’1,5 %, dopo 10 anni si hanno circa 5802,70 fr., non solo 5750 fr. I tassi sono un esempio; i tassi reali cambiano.',
    'fn.exp-log.use.bacteria.who': 'Un’apprendista laboratorista AFC, indirizzo biologia',
    'fn.exp-log.use.bacteria.said':
      'In buone condizioni una coltura batterica raddoppia circa ogni 20 minuti. In 3 ore sono 9 raddoppi, quindi 512 volte più batteri. Per questo bisogna raffreddare in fretta i campioni.',
    'fn.exp-log.use.bacteria.time': 'Tempo in minuti',
    'fn.exp-log.use.bacteria.count': 'Batteri a partire da 1000',
    'fn.exp-log.use.nurse.who': 'Un infermiere SSS',
    'fn.exp-log.use.nurse.said':
      'Molti farmaci vengono eliminati dal corpo in modo più o meno esponenziale. Con il tempo di dimezzamento si stima quanto agisce ancora dopo alcune ore. I valori esatti si trovano nell’informazione professionale del farmaco.',
    'fn.exp-log.use.nurse.halflives': 'Numero di tempi di dimezzamento',
    'fn.exp-log.use.nurse.left': 'Ancora presente',
    'fn.exp-log.use.later.who': 'Più avanti in matematica e nelle scienze',
    'fn.exp-log.use.later.said':
      'Con le derivate impari perché e è la base naturale: eˣ è la derivata di sé stessa. Il decadimento radioattivo, il raffreddamento e la crescita si descrivono con equazioni differenziali, e molte scale come i decibel o il pH sono logaritmiche.',
  },
  en: {
    'fn.exp-log.sp.log': 'log base {b} of {a}',
    'fn.exp.growth.prompt.to-factor':
      'An amount {dir, select, up {grows} other {decreases}} by {p} % per step. What is the growth factor b?',
    'fn.exp.growth.prompt.to-rate':
      'An amount is multiplied by the factor {b} at each step. By what percentage does it change per step?',
    'fn.exp.growth.details.to-rate':
      'Give an increase as a positive number and a decrease as a negative number.',
    'fn.exp.growth.prompt.after.money':
      'A savings account holds CHF {a}. The interest is {p} % per year, and the interest stays in the account. How much money is in the account after {n} years?',
    'fn.exp.growth.prompt.after.town':
      'A town has {a} inhabitants. The number {dir, select, up {grows by {p} % per year} other {decreases by {p} % per year}}. How many are there after {n} years? Round to whole people.',
    'fn.exp.growth.prompt.after.drug':
      'There are {a} mg of a drug in the blood. The body breaks down {p} % of it per hour. How much is still in the blood after {n} hours? Round to two decimal places.',
    'fn.exp.growth.prompt.term-rate':
      'An animal population starts with {a} animals and {dir, select, up {grows by {p} % per year} other {decreases by {p} % per year}}. Find the term f(x) for the number after x years.',
    'fn.exp.growth.prompt.term-two':
      'The exponential function {f} has the values {v1} and {v2}. Find the term.',
    'fn.exp.growth.prompt.months':
      'An account holds CHF {a} at {p} % interest per year, with compound interest. How much is in the account after {m} months?',
    'fn.exp.growth.prompt.euler': 'Given {f}. Work out {at}, rounded to two decimal places.',
    'fn.exp.growth.prompt.table': 'How do the values in the table change?',
    'fn.exp.growth.option.table':
      '{kind, select, lin {linear: always the same difference} exp {exponential: always the same factor} other {neither linear nor exponential}}',
    'fn.exp.growth.step.factor':
      '{dir, select, up {Growth by {p} %: 100 % becomes {pct} %.} other {Decrease by {p} %: of 100 %, {pct} % is left.}}',
    'fn.exp.growth.step.factor-check':
      '{dir, select, up {Check: the factor is greater than 1, so it grows.} other {Check: the factor is between 0 and 1, so it decreases.}}',
    'fn.exp.growth.step.rate': 'The factor {b} means: the new value is {pct} % of the old value.',
    'fn.exp.growth.step.rate-diff':
      '{dir, select, up {Compared with 100 %, that is an increase of {p} %.} other {Compared with 100 %, that is a decrease of {p} %.}}',
    'fn.exp.growth.step.after': 'At each of the {n} steps you multiply by b:',
    'fn.exp.growth.step.after-result.money': 'The account then holds CHF {v}.',
    'fn.exp.growth.step.after-result.town': 'The town then has about {v} inhabitants.',
    'fn.exp.growth.step.after-result.drug': 'About {v} mg is still in the blood.',
    'fn.exp.growth.step.start': 'The start value is {f0}.',
    'fn.exp.growth.step.divide':
      'Divide the two values. There {dx, plural, one {is one step} other {are # steps}} between them:',
    'fn.exp.growth.step.root':
      'Take the {dx, plural, =2 {square root} =3 {cube root} other {#th root}}:',
    'fn.exp.growth.step.one-step': 'That is exactly one step, so b = {b}.',
    'fn.exp.growth.step.back': 'Go back one step from f(1) to the start value:',
    'fn.exp.growth.step.months': '{m} months are a fraction of a year:',
    'fn.exp.growth.step.months-value': 'Put this time in years into the exponent:',
    'fn.exp.growth.step.euler': 'Put in t = {at}:',
    'fn.exp.growth.step.euler-key':
      'e is a fixed number, about 2.71828. The eˣ key of the calculator gives the value of the power.',
    'fn.exp.growth.sp.approx': 'approximately',
    'fn.exp.growth.step.diffs': 'Differences of consecutive values: {list}.',
    'fn.exp.growth.step.ratios': 'Ratios of consecutive values: {list}.',
    'fn.exp.growth.step.table-result':
      '{kind, select, lin {The differences are equal, so it is linear: each step changes the value by {d}.} exp {The ratios are equal, so it is exponential: each step multiplies by {b}.} other {Neither the differences nor the ratios are equal: neither linear nor exponential.}}',
    'fn.exp.growth.hint.hundred': 'The old value is 100 %. How many percent is it after one step?',
    'fn.exp.growth.hint.factor': 'The factor is this percentage as a decimal: 103 % = 1.03.',
    'fn.exp.growth.hint.factor-first': 'First find the growth factor b = 1 + p/100 or 1 − p/100.',
    'fn.exp.growth.hint.power':
      'After {n} steps you have multiplied by b {n} times: start value times b to the power of {n}.',
    'fn.exp.growth.hint.term': 'The term has the form f(x) = a · bˣ. a is the start value.',
    'fn.exp.growth.hint.divide':
      'Divide the later value by the earlier one. That gives b to the power of the number of steps.',
    'fn.exp.growth.hint.root':
      'There {dx, plural, one {is one step} other {are # steps}} between the two values. Take the matching root.',
    'fn.exp.growth.hint.months': 'The interest rate is per year. How many years are the months?',
    'fn.exp.growth.hint.power-months':
      'Work out start value times b to the power of (months over 12).',
    'fn.exp.growth.hint.euler': 'Put the number in for t and work out the exponent first.',
    'fn.exp.growth.hint.euler-key':
      'The eˣ key of the calculator gives e to the power of a number.',
    'fn.exp.growth.hint.table': 'Work out the differences of consecutive values.',
    'fn.exp.growth.hint.table-ratio': 'Also work out the ratios: which ones are always the same?',
    'fn.exp.growth.feedback.linear':
      '{dir, select, down {You took away the same amount at each step. Exponential means: at each step you multiply by the same factor. So the decrease gets smaller as less is left.} other {You added the same amount at each step. Exponential means: at each step you multiply by the same factor. That way the increase grows too, for example the interest on the interest.}}',
    'fn.exp.growth.feedback.linear-table':
      'Look closely at the differences: they are not equal. The ratios are equal, so you always multiply by the same factor.',
    'fn.exp.growth.feedback.decay-factor-is-rate':
      'The {p} % disappear. What is left is 100 % − {p} % = {rest} %, so the factor is {b}.',
    'fn.exp.growth.feedback.start-times-factor':
      'Power first, then times the start value. The exponent belongs to the base only, not to the whole product.',
    'fn.exp.growth.feedback.factor-as-percent':
      'The factor {b} means: the new value is {pct} % of the old one. The change is the difference from 100 %.',
    'fn.exp.growth.feedback.root-skipped':
      'There are {dx} steps between the two values. So the ratio is b to the power of {dx}, not b. You still need to take the root.',
    'fn.exp.growth.lesson.linear-vs-exp':
      'Linear means: each step adds the same amount. Exponential means: each step multiplies by the same factor. With 1.5 % interest, next year the money is 1.015 times as much as this year.',
    'fn.exp.growth.lesson.percent':
      'From percent to factor: growth by 1.5 % gives {up}, a decrease by 20 % gives {down}, because 80 % is left. If the factor is greater than 1 the amount grows, otherwise it decreases.',
    'fn.exp.growth.lesson.term':
      'With the start value a and the factor b, {f}. After x steps you have multiplied by b x times.',
    'fn.exp.growth.lesson.table':
      'In the table both rows grow from 8 to 12. In the first, 4 is always added: linear. In the second, you always multiply by 1.5: exponential. Soon the second grows much faster.',
    'fn.exp.growth.lesson.two-values':
      'From two values you find b: divide the values. If there are two steps between them, the ratio is b times b. Then take the root.',
    'fn.exp.growth.lesson.practice': 'Your turn.',
    'fn.exp.halflife.prompt.amount.substance':
      'A radioactive substance has a half-life of {T} years. At the start there are {a} g. How much is left after {t} years?',
    'fn.exp.halflife.prompt.amount.drug':
      'A drug has a half-life of {T} hours in the body. At the start there are {a} mg in the blood. How much is left after {t} hours?',
    'fn.exp.halflife.prompt.amount.bacteria':
      'A bacteria culture doubles every {T} minutes. At the start there are {a} bacteria. How many are there after {t} minutes?',
    'fn.exp.halflife.details.round':
      '{ctx, select, bacteria {Round to whole bacteria.} other {Round to two decimal places.}}',
    'fn.exp.halflife.details.two-places': 'Round to two decimal places.',
    'fn.exp.halflife.prompt.time.rate':
      'An amount {mode, select, double {grows by {p} % per year} other {decreases by {p} % per year}}. What is the {mode, select, double {doubling time} other {half-life}}?',
    'fn.exp.halflife.prompt.time.factor':
      'An amount is described by {f}, t in years. What is the {mode, select, double {doubling time} other {half-life}}?',
    'fn.exp.halflife.unit.years': 'years',
    'fn.exp.halflife.unit.hours': 'hours',
    'fn.exp.halflife.unit.minutes': 'minutes',
    'fn.exp.halflife.prompt.rate.substance':
      'A radioactive substance has a half-life of {T} years. By what percentage does the amount decrease per year?',
    'fn.exp.halflife.prompt.rate.drug':
      'A drug has a half-life of {T} hours in the body. By what percentage does the amount decrease per hour?',
    'fn.exp.halflife.prompt.rate.bacteria':
      'A bacteria culture doubles every {T} minutes. By what percentage does it grow per minute?',
    'fn.exp.halflife.prompt.until.substance':
      'A radioactive substance has a half-life of {T} years. After how many years is only {q} % of the start amount left?',
    'fn.exp.halflife.prompt.until.drug':
      'A drug has a half-life of {T} hours in the body. After how many hours is only {q} % of the start amount left in the blood?',
    'fn.exp.halflife.prompt.until.bacteria':
      'A bacteria culture doubles every {T} minutes. After how many minutes is it {q} times as large as at the start?',
    'fn.exp.halflife.step.count':
      '{t} {unit, select, years {years} hours {hours} other {minutes}} are {k} times the {mode, select, double {doubling time} other {half-life}} of {T} {unit, select, years {years} hours {hours} other {minutes}}.',
    'fn.exp.halflife.step.chain':
      '{mode, select, double {Double {k} times:} other {Halve {k} times:}}',
    'fn.exp.halflife.step.formula': 'Written as a power:',
    'fn.exp.halflife.step.factor':
      '{mode, select, double {Growth by {p} % per year gives the factor} other {A decrease by {p} % per year gives the factor}}',
    'fn.exp.halflife.step.factor-read': 'The factor per year is b = {b}.',
    'fn.exp.halflife.step.equation':
      '{mode, select, double {You are looking for the time T after which the amount has doubled:} other {You are looking for the time T after which half is left:}}',
    'fn.exp.halflife.step.solve-log': 'Take the log of both sides and solve for T:',
    'fn.exp.halflife.step.rule70':
      'Check with the rule of thumb: 70 : {p} ≈ {est}. That fits roughly.',
    'fn.exp.halflife.step.time-result':
      '{mode, select, double {The doubling time is about {T} years.} other {The half-life is about {T} years.}}',
    'fn.exp.halflife.step.ratio':
      'Count how many {mode, select, double {doubling times} other {half-lives}} have passed:',
    'fn.exp.halflife.step.model':
      '{mode, select, double {Each doubling time multiplies by 2:} other {Each half-life multiplies by 1/2:}}',
    'fn.exp.halflife.step.amount-result.substance': 'About {v} g is left.',
    'fn.exp.halflife.step.amount-result.drug': 'About {v} mg is left in the blood.',
    'fn.exp.halflife.step.amount-result.bacteria': 'There are about {v} bacteria.',
    'fn.exp.halflife.step.rate-eq':
      'The factor b per {unit, select, years {year} hours {hour} other {minute}}, applied {T} times, {mode, select, double {doubles the amount:} other {halves the amount:}}',
    'fn.exp.halflife.step.rate-root': 'Take the root:',
    'fn.exp.halflife.step.rate-result':
      '{mode, select, double {The new value is {pct} % of the old one, so a growth of about {p} %.} other {{pct} % is left, so a decrease of about {p} %.}}',
    'fn.exp.halflife.step.until-eq':
      '{mode, select, double {You are looking for t with {q} times the amount:} other {You are looking for t when {q} % is left:}}',
    'fn.exp.halflife.step.until-log':
      'Take the log: that gives the number of half-lives or doubling times.',
    'fn.exp.halflife.step.until-times': 'Multiply by {T}:',
    'fn.exp.halflife.step.until-result':
      'That takes about {v} {unit, select, years {years} hours {hours} other {minutes}}.',
    'fn.exp.halflife.hint.count':
      'How many {mode, select, double {doubling times} other {half-lives}} fit into the time?',
    'fn.exp.halflife.hint.repeat':
      '{mode, select, double {Double that many times, step by step.} other {Halve that many times, step by step.}}',
    'fn.exp.halflife.hint.equation':
      '{mode, select, double {Set b to the power of T equal to 2.} other {Set b to the power of T equal to 1/2.}}',
    'fn.exp.halflife.hint.log':
      'Solve the equation with logs: the exponent is ln(target) : ln(base).',
    'fn.exp.halflife.hint.ratio':
      'Divide the time by the {mode, select, double {doubling time} other {half-life}}. That is the exponent.',
    'fn.exp.halflife.hint.model':
      '{mode, select, double {Work out start value times 2 to the power of (t over T).} other {Work out start value times (1/2) to the power of (t over T).}}',
    'fn.exp.halflife.hint.rate-eq':
      '{mode, select, double {The factor per unit, applied T times, gives 2.} other {The factor per unit, applied T times, gives 1/2.}}',
    'fn.exp.halflife.hint.rate-root': 'Take the T-th root and compare the factor with 100 %.',
    'fn.exp.halflife.hint.until':
      '{mode, select, double {Set 2 to the power of (t over T) equal to the multiple.} other {Set (1/2) to the power of (t over T) equal to the share as a decimal.}}',
    'fn.exp.halflife.feedback.linear-halving':
      'Halving means dividing by 2, and doing that {k} times in a row. That is dividing by 2 to the power of {k}, not by 2 times {k}.',
    'fn.exp.halflife.feedback.time-not-scaled':
      'The exponent counts the {mode, select, double {doubling times} other {half-lives}}, not the time units. First divide the time by {T}.',
    'fn.exp.halflife.feedback.time-not-scaled-until':
      'That is the number of half-lives or doubling times. Multiply it by {T}.',
    'fn.exp.halflife.feedback.hundred-over-rate':
      '100 : p would be right if the same amount were added every year. With compound growth it is faster. Solve b to the power of T = 2 with logs.',
    'fn.exp.halflife.feedback.ln-inverted':
      '{case, select, double {The fraction is upside down. From b to the power of T = 2 you get T = ln 2 : ln b. Check: does the time fit the percentage?} half {The fraction is upside down. From b to the power of T = 1/2 you get T = ln(1/2) : ln b. Check: does the time fit the percentage?} other {The fraction is upside down. The number of half-lives or doubling times is ln(target) : ln(base).}}',
    'fn.exp.halflife.feedback.rate-linear':
      '{mode, select, double {The 100 % is not shared out evenly.} other {The 50 % is not shared out evenly.}} In each unit you multiply by the same factor b. Take the root.',
    'fn.exp.halflife.lesson.halve':
      'After one half-life, half is left; after two, a quarter; after three, an eighth. With 80 g and 5 years: 80, 40, 20, 10. The amount never quite reaches zero.',
    'fn.exp.halflife.lesson.formula':
      'In the time t, t : T half-lives pass. So {half} is left. With a doubling time T, the amount is {double}. This also works for times in between.',
    'fn.exp.halflife.lesson.time':
      'The doubling time depends only on the factor b, not on the start value. From b to the power of T = 2 you get T = ln 2 : ln b. Rule of thumb: with p % growth, about 70 : p.',
    'fn.exp.halflife.lesson.practice': 'Your turn.',
    'fn.log.graph.sp.point': 'x equals {x}, y equals {y}',
    'fn.log.graph.prompt.point': 'Which point lies on the graph of {eq}?',
    'fn.log.graph.option.asymptote':
      '{a, select, x-axis {the x-axis} y-axis {the y-axis} y-one {the line y = 1} other {the line y = x}}',
    'fn.log.graph.option.set':
      '{s, select, all {all real numbers} positive {only {v} > 0} negative {only {v} < 0} other {only {v} ≥ 1}}',
    'fn.log.graph.prompt.property':
      '{ask, select, domain {What is the domain of {eq}?} range {What is the range of {eq}?} other {What is the asymptote of the graph of {eq}?}}',
    'fn.log.graph.prompt.inverse': 'Given {f}. Find the inverse function.',
    'fn.log.graph.details.inverse':
      'Write a log to another base with ln: log base b of x is ln(x) : ln(b).',
    'fn.log.graph.prompt.shifted.asymptote': 'Given {f}. Where is the vertical asymptote?',
    'fn.log.graph.prompt.shifted.domain': 'Given {f}. For which x is f defined?',
    'fn.log.graph.prompt.shifted.zero': 'Given {f}. Find the zero.',
    'fn.log.graph.prompt.match':
      'The graph of a logarithm function has the vertical asymptote x = {h}, passes through the point {p} and is {up, select, up {increasing} other {decreasing}}. Which term fits?',
    'fn.log.graph.step.point-exp': 'Put in x = {k}:',
    'fn.log.graph.step.point-result': 'The point {p} lies on the graph.',
    'fn.log.graph.step.point-log': 'The log undoes the power: on the graph, {eq}.',
    'fn.log.graph.step.point-log-k': 'For y = {k}:',
    'fn.log.graph.step.exp-facts':
      'For y = bˣ every number is allowed as x, and y is always positive. As x goes to minus infinity, the graph comes as close to the x-axis as you like.',
    'fn.log.graph.step.mirror':
      'The graph of the log to base b is the mirror image at the line y = x: x and y swap roles.',
    'fn.log.graph.step.property-result':
      '{fn, select, exp {{ask, select, domain {So: the domain is all real numbers.} range {So: the range is only y > 0.} other {So: the asymptote is the x-axis.}}} other {{ask, select, domain {So: the domain is only x > 0.} range {So: the range is all real numbers.} other {So: the asymptote is the y-axis.}}}}',
    'fn.log.graph.step.inverse-start': 'Write y for f(x):',
    'fn.log.graph.step.inverse-subtract':
      '{op, select, sub {Undo the last step first: subtract {n}.} other {Undo the last step first: add {n}.}}',
    'fn.log.graph.step.inverse-log': 'The log undoes the power:',
    'fn.log.graph.step.inverse-swap': 'Swap x and y:',
    'fn.log.graph.step.domain': 'You can only take the log of positive numbers:',
    'fn.log.graph.step.asymptote': 'At the boundary is the vertical asymptote: {eq}.',
    'fn.log.graph.step.domain-result': 'f is defined for all x > {h}.',
    'fn.log.graph.step.zero-eq': 'At the zero, f(x) = 0:',
    'fn.log.graph.step.zero-power': 'Write the equation as a power:',
    'fn.log.graph.step.zero-result': 'The zero is {eq}.',
    'fn.log.graph.step.match-asymptote':
      'The asymptote is where the bracket is 0. At x = {h} that is the bracket {inner}.',
    'fn.log.graph.step.match-point':
      'At x = {h1} the bracket is 1, and the log of 1 is 0. So the function value {k} there is exactly the number added to the log.',
    'fn.log.graph.step.match-base':
      '{up, select, up {Increasing means: the base is greater than 1.} other {Decreasing means: the base is between 0 and 1.}}',
    'fn.log.graph.hint.insert': 'Put in the x-coordinate of each point and compare.',
    'fn.log.graph.hint.check-point': 'Check each point: does the equation hold?',
    'fn.log.graph.hint.log-means':
      'y equals log base b of x means the same as x = b to the power of y.',
    'fn.log.graph.hint.exp-graph':
      'Think of the graph of y = bˣ: where does it lie, and what does it come close to?',
    'fn.log.graph.hint.mirror': 'The log is the mirror image at y = x: x and y swap.',
    'fn.log.graph.hint.solve': 'Write y = f(x) and solve for x.',
    'fn.log.graph.hint.undo-order':
      'Undo the last step of the calculation first, then take the log. Finally swap x and y.',
    'fn.log.graph.hint.zero': 'Set f(x) = 0 and move k to the other side.',
    'fn.log.graph.hint.zero-power': 'Log base b of u equals c means: u = b to the power of c.',
    'fn.log.graph.hint.positive': 'The bracket of the log must hold a positive number.',
    'fn.log.graph.hint.bracket-zero': 'For which x is the bracket 0?',
    'fn.log.graph.hint.match-asymptote':
      'For which x is the bracket in the term 0? That is where the asymptote is.',
    'fn.log.graph.hint.match-base':
      'Increasing or decreasing depends on the base: greater than 1 or less than 1?',
    'fn.log.graph.feedback.zero-at-shift':
      'At x = {h} the bracket is 0, and there is no log of 0. That is the asymptote, not the zero. Set f(x) = 0.',
    'fn.log.graph.feedback.shift-sign': 'Watch the sign: the bracket {inner} is 0 at x = {h}.',
    'fn.log.graph.feedback.inverse-reciprocal':
      'f⁻¹ is not 1 over f. The inverse function undoes f: it takes the function value back to x.',
    'fn.log.graph.feedback.inverse-order':
      '{op, select, sub {Undo the last step first: subtract {n} first, then take the log.} other {Undo the last step first: add {n} first, then take the log.}}',
    'fn.log.graph.lesson.mirror':
      'The log to base 2 undoes 2ˣ. Every point (x | y) of y = 2ˣ becomes the point (y | x) of y = log₂ x. So A(0 | 1) becomes A′(1 | 0) and B(2 | 4) becomes B′(4 | 2). The two graphs are mirror images at the line y = x.',
    'fn.log.graph.lesson.properties':
      'The mirror swaps everything: 2ˣ is defined for all x and always positive; log₂ x only for x > 0, and it takes every value. The asymptote of 2ˣ is the x-axis, that of log₂ x the y-axis.',
    'fn.log.graph.lesson.shift':
      'For y = log₂(x − 3) + 1 everything is moved 3 to the right and 1 up. The asymptote is x = 3. The zero: log₂(x − 3) = −1, so x − 3 = 0.5 and x = 3.5.',
    'fn.log.graph.lesson.practice': 'Your turn.',
    'fn.exp-log.summary.h-exp': 'Exponential functions',
    'fn.exp-log.summary.exp':
      'In an exponential function, a is the start value and b the growth factor. Each step multiplies by b.',
    'fn.exp-log.summary.factor':
      'Growth by p % gives the factor 1 + p/100, a decrease by p % the factor 1 − p/100.',
    'fn.exp-log.summary.h-half': 'Doubling time and half-life',
    'fn.exp-log.summary.half':
      'The doubling time solves b to the power of T = 2, the half-life b to the power of T = 1/2. Neither depends on the start value.',
    'fn.exp-log.summary.half-formula': 'With the half-life or the doubling time:',
    'fn.exp-log.summary.h-log': 'Logarithm functions',
    'fn.exp-log.summary.mirror':
      'The log to base b is the inverse function of y = bˣ: its graph is the mirror image at y = x. It is defined for x > 0, its asymptote is the y-axis, and it passes through (1 | 0) and (b | 1).',
    'fn.exp-log.summary.shifted': 'Shifted: defined for x > h, vertical asymptote x = h.',
    'fn.exp-log.summary.word.exp': 'exponential function',
    'fn.exp-log.summary.word.exp.meaning': 'f(x) = a · bˣ: the variable is in the exponent.',
    'fn.exp-log.summary.word.factor': 'growth factor',
    'fn.exp-log.summary.word.factor.meaning': 'The number b you multiply by at each step.',
    'fn.exp-log.summary.word.decay': 'decay, decrease',
    'fn.exp-log.summary.word.decay.meaning': 'Exponential decrease: the factor is between 0 and 1.',
    'fn.exp-log.summary.word.doubling': 'doubling time',
    'fn.exp-log.summary.word.doubling.meaning':
      'The time after which a growing amount has doubled.',
    'fn.exp-log.summary.word.half-life': 'half-life',
    'fn.exp-log.summary.word.half-life.meaning': 'The time after which only half is left.',
    'fn.exp-log.summary.word.log': 'logarithm function',
    'fn.exp-log.summary.word.log.meaning':
      'The log to base b as a function, the inverse of y = bˣ.',
    'fn.exp-log.summary.word.asymptote': 'asymptote',
    'fn.exp-log.summary.word.asymptote.meaning': 'A line the graph comes as close to as you like.',
    'fn.exp-log.summary.word.inverse': 'inverse function',
    'fn.exp-log.summary.word.inverse.meaning': 'The function that undoes f: f⁻¹(f(x)) = x.',
    'fn.exp-log.use.savings.who': 'Saving money',
    'fn.exp-log.use.savings.said':
      'If you leave money in a savings account, you get interest on the interest. CHF 5000 at 1.5 % becomes about CHF 5802.70 after 10 years, not just CHF 5750. The rate is an example; real rates change.',
    'fn.exp-log.use.bacteria.who': 'A laboratory technician in training, biology',
    'fn.exp-log.use.bacteria.said':
      'Under good conditions a bacteria culture doubles about every 20 minutes. After 3 hours that is 9 doublings, so 512 times as many bacteria. That is why samples must be cooled quickly.',
    'fn.exp-log.use.bacteria.time': 'Time in minutes',
    'fn.exp-log.use.bacteria.count': 'Bacteria from 1000',
    'fn.exp-log.use.nurse.who': 'A registered nurse (HF)',
    'fn.exp-log.use.nurse.said':
      'Many drugs are broken down in the body roughly exponentially. With the half-life you estimate how much is still active after a few hours. The exact values are in the drug information.',
    'fn.exp-log.use.nurse.halflives': 'Number of half-lives',
    'fn.exp-log.use.nurse.left': 'Still present',
    'fn.exp-log.use.later.who': 'Further on in mathematics and the sciences',
    'fn.exp-log.use.later.said':
      'With derivatives you learn why e is the natural base: eˣ is its own derivative. Radioactive decay, cooling and growth are described by differential equations, and many scales such as decibels or pH are logarithmic.',
  },
  rm: {
    'fn.exp-log.sp.log': 'logaritmus a basa {b} da {a}',
    'fn.exp.growth.prompt.to-factor':
      'Ina quantitad {dir, select, up {crescha} other {sa diminuescha}} per {p} % per pass. Quant grond è il factur da creschientscha b?',
    'fn.exp.growth.prompt.to-rate':
      'Ina quantitad vegn multiplitgada mintga pass cun il factur {b}. Per quants procents sa mida ella per pass?',
    'fn.exp.growth.details.to-rate':
      'Inditgescha ina creschientscha positiva ed ina diminuziun negativa.',
    'fn.exp.growth.prompt.after.money':
      'Sin in conto da spargn èn {a} fr. Il tschains è {p} % per onn, ed il tschains resta sin il conto. Quants daners èn sin il conto suenter {n} onns?',
    'fn.exp.growth.prompt.after.town':
      'Ina vischnanca ha {a} abitantas ed abitants. Il dumber {dir, select, up {crescha per {p} % per onn} other {sa diminuescha per {p} % per onn}}. Quants èn quai suenter {n} onns? Arunda sin persunas entiras.',
    'fn.exp.growth.prompt.after.drug':
      'En il sang èn {a} mg d’in medicament. Il corp eliminescha {p} % da quai per ura. Quant è anc en il sang suenter {n} uras? Arunda sin duas decimalas.',
    'fn.exp.growth.prompt.term-rate':
      'Ina populaziun d’animals ha il cumenzament {a} animals e {dir, select, up {crescha per {p} % per onn} other {sa diminuescha per {p} % per onn}}. Determinescha il term f(x) per il dumber suenter x onns.',
    'fn.exp.growth.prompt.term-two':
      'La funcziun exponenziala {f} ha las valurs {v1} e {v2}. Determinescha il term.',
    'fn.exp.growth.prompt.months':
      'Sin in conto èn {a} fr. cun {p} % tschains per onn, cun tschains da tschains. Quant è sin il conto suenter {m} mais?',
    'fn.exp.growth.prompt.euler': 'Nus avain {f}. Quinta {at}, arundà sin duas decimalas.',
    'fn.exp.growth.prompt.table': 'Co sa midan las valurs en la tabella?',
    'fn.exp.growth.option.table':
      '{kind, select, lin {linear: adina la medema differenza} exp {exponenzial: adina il medem factur} other {ni linear ni exponenzial}}',
    'fn.exp.growth.step.factor':
      '{dir, select, up {Creschientscha per {p} %: Ord 100 % vegnan {pct} %.} other {Diminuziun per {p} %: Da 100 % restan {pct} %.}}',
    'fn.exp.growth.step.factor-check':
      '{dir, select, up {Controlla: Il factur è pli grond che 1, pia creschientscha.} other {Controlla: Il factur è tranter 0 ed 1, pia diminuziun.}}',
    'fn.exp.growth.step.rate': 'Il factur {b} vul dir: La nova valur è {pct} % da la valur veglia.',
    'fn.exp.growth.step.rate-diff':
      '{dir, select, up {Cumpareglià cun 100 % è quai ina creschientscha per {p} %.} other {Cumpareglià cun 100 % è quai ina diminuziun per {p} %.}}',
    'fn.exp.growth.step.after': 'Tar mintga da las {n} pass vegn multiplitgà cun b:',
    'fn.exp.growth.step.after-result.money': 'Sin il conto èn lura {v} fr.',
    'fn.exp.growth.step.after-result.town': 'La vischnanca ha lura var {v} abitantas ed abitants.',
    'fn.exp.growth.step.after-result.drug': 'En il sang èn lura anc var {v} mg.',
    'fn.exp.growth.step.start': 'La valur da partenza è {f0}.',
    'fn.exp.growth.step.divide':
      'Parta las duas valurs. Tranter ellas {dx, plural, one {è in pass} other {èn # pass}}:',
    'fn.exp.growth.step.root':
      'Prenda {dx, plural, =2 {la ragisch quadrata} other {la #-avla ragisch}}:',
    'fn.exp.growth.step.one-step': 'Quai è exactamain in pass, pia è b = {b}.',
    'fn.exp.growth.step.back': 'Quinta da f(1) in pass enavos a la valur da partenza:',
    'fn.exp.growth.step.months': '{m} mais èn ina part d’onns:',
    'fn.exp.growth.step.months-value': 'Mett quest temp en onns en l’exponent:',
    'fn.exp.growth.step.euler': 'Mett en t = {at}:',
    'fn.exp.growth.step.euler-key':
      'e è in dumber fix, var 2.71828. La valur da la potenza dat la tasta eˣ dal calculatur.',
    'fn.exp.growth.sp.approx': 'var',
    'fn.exp.growth.step.diffs': 'Differenzas da valurs consecutivas: {list}.',
    'fn.exp.growth.step.ratios': 'Quozients da valurs consecutivas: {list}.',
    'fn.exp.growth.step.table-result':
      '{kind, select, lin {Las differenzas èn las medemas, pia linear: Mintga pass sa mida la valur per {d}.} exp {Ils quozients èn ils medems, pia exponenzial: Mintga pass vegn multiplitgà cun {b}.} other {Ni las differenzas ni ils quozients èn ils medems: ni linear ni exponenzial.}}',
    'fn.exp.growth.hint.hundred':
      'La valur veglia è 100 %. Quants procents èn quai suenter in pass?',
    'fn.exp.growth.hint.factor': 'Il factur è quest procentual sco dumber decimal: 103 % = 1.03.',
    'fn.exp.growth.hint.factor-first':
      'Determinescha l’emprim il factur da creschientscha b = 1 + p/100 u 1 − p/100.',
    'fn.exp.growth.hint.power':
      'Suenter {n} pass è vegnì multiplitgà {n} giadas cun b: valur da partenza giada b a la potenza {n}.',
    'fn.exp.growth.hint.term': 'Il term ha la furma f(x) = a · bˣ. a è la valur da partenza.',
    'fn.exp.growth.hint.divide':
      'Parta la valur pli tardiva tras la pli baud. Quai dat b a la potenza dal dumber da pass.',
    'fn.exp.growth.hint.root':
      'Tranter las duas valurs {dx, plural, one {è in pass} other {èn # pass}}. Prenda la ragisch adattada.',
    'fn.exp.growth.hint.months': 'Il tschains vala per onn. Quants onns èn ils mais?',
    'fn.exp.growth.hint.power-months':
      'Quinta valur da partenza giada b a la potenza (mais tras 12).',
    'fn.exp.growth.hint.euler': 'Mett en il dumber per t e quinta l’emprim l’exponent.',
    'fn.exp.growth.hint.euler-key':
      'La valur dad e a la potenza d’in dumber dat la tasta eˣ dal calculatur.',
    'fn.exp.growth.hint.table': 'Quinta las differenzas da valurs consecutivas.',
    'fn.exp.growth.hint.table-ratio': 'Quinta er ils quozients: Tgenins èn adina ils medems?',
    'fn.exp.growth.feedback.linear':
      '{dir, select, down {Ti has prendì davent mintga pass il medem import. Exponenzial vul dir: Mintga pass vegn multiplitgà cun il medem factur. Uschia daventa er la diminuziun pli pitschna, uschè pli pauc che resta.} other {Ti has agiuntà mintga pass il medem import. Exponenzial vul dir: Mintga pass vegn multiplitgà cun il medem factur. Uschia crescha er l’augment, per exempel il tschains sin il tschains.}}',
    'fn.exp.growth.feedback.linear-table':
      'Guarda exactamain las differenzas: Ellas n’èn betg las medemas. Ils medems èn ils quozients, pia vegni adina multiplitgà cun il medem factur.',
    'fn.exp.growth.feedback.decay-factor-is-rate':
      'Ils {p} % crodan davent. I restan 100 % − {p} % = {rest} %, pia è il factur {b}.',
    'fn.exp.growth.feedback.start-times-factor':
      'L’emprim la potenza, lura giada la valur da partenza. L’exponent tutga mo tar la basa, betg tar l’entir product.',
    'fn.exp.growth.feedback.factor-as-percent':
      'Il factur {b} vul dir: La nova valur è {pct} % da la veglia. La midada è la differenza tar 100 %.',
    'fn.exp.growth.feedback.root-skipped':
      'Tranter las duas valurs èn {dx} pass. Il quozient è pia b a la potenza {dx}, betg b. Prenda anc la ragisch.',
    'fn.exp.growth.lesson.linear-vs-exp':
      'Linear vul dir: Mintga pass vegn agiuntà il medem import. Exponenzial vul dir: Mintga pass vegn multiplitgà cun il medem factur. Cun 1.5 % tschains èn ils daners l’onn proxim 1.015 giadas uschè blers sco quest onn.',
    'fn.exp.growth.lesson.percent':
      'Ord il procent vegn il factur: Creschientscha per 1.5 % dat {up}, diminuziun per 20 % dat {down}, perquai ch’i restan 80 %. Sch’il factur è pli grond che 1, crescha la quantitad, uschiglio sa diminuescha ella.',
    'fn.exp.growth.lesson.term':
      'Cun la valur da partenza a ed il factur b vala {f}. Suenter x pass è vegnì multiplitgà x giadas cun b.',
    'fn.exp.growth.lesson.table':
      'En la tabella creschan omaduas lingias da 8 sin 12. En l’emprima vegn adina agiuntà 4: linear. En la segunda vegn adina multiplitgà cun 1.5: exponenzial. Bainbaud crescha la segunda bler pli spert.',
    'fn.exp.growth.lesson.two-values':
      'Ord duas valurs determineschas ti b: Parta las valurs. Sche dus pass èn tranter ellas, è il quozient b giada b. Lura prendas ti la ragisch.',
    'fn.exp.growth.lesson.practice': 'Ussa ti.',
    'fn.exp.halflife.prompt.amount.substance':
      'Ina substanza radioactiva ha in temp da mesa valur da {T} onns. Il cumenzament èn quai {a} g. Quant è anc qua suenter {t} onns?',
    'fn.exp.halflife.prompt.amount.drug':
      'In medicament ha en il corp in temp da mesa valur da {T} uras. Il cumenzament èn {a} mg en il sang. Quant è anc qua suenter {t} uras?',
    'fn.exp.halflife.prompt.amount.bacteria':
      'Ina cultura da bacterias sa dubla mintga {T} minutas. Il cumenzament èn quai {a} bacterias. Quantas èn quai suenter {t} minutas?',
    'fn.exp.halflife.details.round':
      '{ctx, select, bacteria {Arunda sin bacterias entiras.} other {Arunda sin duas decimalas.}}',
    'fn.exp.halflife.details.two-places': 'Arunda sin duas decimalas.',
    'fn.exp.halflife.prompt.time.rate':
      'Ina quantitad {mode, select, double {crescha per {p} % per onn} other {sa diminuescha per {p} % per onn}}. Quant grond è il {mode, select, double {temp da dublaziun} other {temp da mesa valur}}?',
    'fn.exp.halflife.prompt.time.factor':
      'Ina quantitad vegn descritta cun {f}, t en onns. Quant grond è il {mode, select, double {temp da dublaziun} other {temp da mesa valur}}?',
    'fn.exp.halflife.unit.years': 'onns',
    'fn.exp.halflife.unit.hours': 'uras',
    'fn.exp.halflife.unit.minutes': 'minutas',
    'fn.exp.halflife.prompt.rate.substance':
      'Ina substanza radioactiva ha in temp da mesa valur da {T} onns. Per quants procents sa diminuescha la quantitad per onn?',
    'fn.exp.halflife.prompt.rate.drug':
      'In medicament ha en il corp in temp da mesa valur da {T} uras. Per quants procents sa diminuescha la quantitad per ura?',
    'fn.exp.halflife.prompt.rate.bacteria':
      'Ina cultura da bacterias sa dubla mintga {T} minutas. Per quants procents crescha ella per minuta?',
    'fn.exp.halflife.prompt.until.substance':
      'Ina substanza radioactiva ha in temp da mesa valur da {T} onns. Suenter quants onns èn mo pli {q} % da la quantitad da partenza qua?',
    'fn.exp.halflife.prompt.until.drug':
      'In medicament ha en il corp in temp da mesa valur da {T} uras. Suenter quantas uras èn mo pli {q} % da la quantitad da partenza en il sang?',
    'fn.exp.halflife.prompt.until.bacteria':
      'Ina cultura da bacterias sa dubla mintga {T} minutas. Suenter quantas minutas è ella {q} giadas uschè gronda sco il cumenzament?',
    'fn.exp.halflife.step.count':
      '{t} {unit, select, years {onns} hours {uras} other {minutas}} èn {k} giadas il {mode, select, double {temp da dublaziun} other {temp da mesa valur}} da {T} {unit, select, years {onns} hours {uras} other {minutas}}.',
    'fn.exp.halflife.step.chain':
      '{mode, select, double {Dubla {k} giadas:} other {Parta {k} giadas tras 2:}}',
    'fn.exp.halflife.step.formula': 'Scrit sco potenza:',
    'fn.exp.halflife.step.factor':
      '{mode, select, double {Creschientscha per {p} % per onn dat il factur} other {Diminuziun per {p} % per onn dat il factur}}',
    'fn.exp.halflife.step.factor-read': 'Il factur per onn è b = {b}.',
    'fn.exp.halflife.step.equation':
      '{mode, select, double {Tschertgà è il temp T, suenter il qual la quantitad è sa dublada:} other {Tschertgà è il temp T, suenter il qual la mesadad resta:}}',
    'fn.exp.halflife.step.solve-log': 'Prenda il logaritmus da omaduas varts e schlia tenor T:',
    'fn.exp.halflife.step.rule70':
      'Controlla cun la regla practica: 70 : {p} ≈ {est}. Quai correspunda pressapauc.',
    'fn.exp.halflife.step.time-result':
      '{mode, select, double {Il temp da dublaziun è var {T} onns.} other {Il temp da mesa valur è var {T} onns.}}',
    'fn.exp.halflife.step.ratio':
      'Dumbra quants {mode, select, double {temps da dublaziun} other {temps da mesa valur}} èn passads:',
    'fn.exp.halflife.step.model':
      '{mode, select, double {Tar mintga temp da dublaziun vegn multiplitgà cun 2:} other {Tar mintga temp da mesa valur vegn multiplitgà cun 1/2:}}',
    'fn.exp.halflife.step.amount-result.substance': 'I èn anc var {v} g qua.',
    'fn.exp.halflife.step.amount-result.drug': 'I èn anc var {v} mg en il sang.',
    'fn.exp.halflife.step.amount-result.bacteria': 'I èn var {v} bacterias.',
    'fn.exp.halflife.step.rate-eq':
      'Il factur b per {unit, select, years {onn} hours {ura} other {minuta}}, applitgà {T} giadas, {mode, select, double {dubla la quantitad:} other {parta la quantitad tras 2:}}',
    'fn.exp.halflife.step.rate-root': 'Prenda la ragisch:',
    'fn.exp.halflife.step.rate-result':
      '{mode, select, double {La nova valur è {pct} % da la veglia, pia ina creschientscha per var {p} %.} other {I restan {pct} %, pia ina diminuziun per var {p} %.}}',
    'fn.exp.halflife.step.until-eq':
      '{mode, select, double {Tschertgà è t cun {q} giadas la quantitad:} other {Tschertgà è t, tar il qual restan anc {q} %:}}',
    'fn.exp.halflife.step.until-log':
      'Prenda il logaritmus: Quai dat il dumber da temps da mesa valur u da temps da dublaziun.',
    'fn.exp.halflife.step.until-times': 'Multiplitgescha cun {T}:',
    'fn.exp.halflife.step.until-result':
      'Quai dura var {v} {unit, select, years {onns} hours {uras} other {minutas}}.',
    'fn.exp.halflife.hint.count':
      'Quants {mode, select, double {temps da dublaziun} other {temps da mesa valur}} han plaz en il temp?',
    'fn.exp.halflife.hint.repeat':
      '{mode, select, double {Dubla uschè savens, pass per pass.} other {Parta uschè savens tras 2, pass per pass.}}',
    'fn.exp.halflife.hint.equation':
      '{mode, select, double {Mett b a la potenza T egual a 2.} other {Mett b a la potenza T egual a 1/2.}}',
    'fn.exp.halflife.hint.log':
      'Schlia l’equaziun cun il logaritmus: L’exponent è ln(finamira) : ln(basa).',
    'fn.exp.halflife.hint.ratio':
      'Parta il temp tras il {mode, select, double {temp da dublaziun} other {temp da mesa valur}}. Quai è l’exponent.',
    'fn.exp.halflife.hint.model':
      '{mode, select, double {Quinta valur da partenza giada 2 a la potenza (t tras T).} other {Quinta valur da partenza giada (1/2) a la potenza (t tras T).}}',
    'fn.exp.halflife.hint.rate-eq':
      '{mode, select, double {Il factur per unitad, applitgà T giadas, dat 2.} other {Il factur per unitad, applitgà T giadas, dat 1/2.}}',
    'fn.exp.halflife.hint.rate-root': 'Prenda la T-avla ragisch e cumpareglia il factur cun 100 %.',
    'fn.exp.halflife.hint.until':
      '{mode, select, double {Mett 2 a la potenza (t tras T) egual al multipel.} other {Mett (1/2) a la potenza (t tras T) egual a la part sco dumber decimal.}}',
    'fn.exp.halflife.feedback.linear-halving':
      'Far la mesadad vul dir parter tras 2, e quai {k} giadas ina suenter l’autra. Quai è parter tras 2 a la potenza {k}, betg tras 2 giada {k}.',
    'fn.exp.halflife.feedback.time-not-scaled':
      'L’exponent dumbra ils {mode, select, double {temps da dublaziun} other {temps da mesa valur}}, betg las unitads da temp. Parta l’emprim il temp tras {T}.',
    'fn.exp.halflife.feedback.time-not-scaled-until':
      'Quai è il dumber da temps da mesa valur u da temps da dublaziun. Multiplitgescha el anc cun {T}.',
    'fn.exp.halflife.feedback.hundred-over-rate':
      '100 : p fiss endretg, sch’il medem import vegniss agiuntà mintga onn. Cun tschains da tschains va quai pli spert. Schlia b a la potenza T = 2 cun il logaritmus.',
    'fn.exp.halflife.feedback.ln-inverted':
      '{case, select, double {La fracziun è d’enviers. Da b a la potenza T = 2 resulta T = ln 2 : ln b. Controlla: Correspunda il temp al procentual?} half {La fracziun è d’enviers. Da b a la potenza T = 1/2 resulta T = ln(1/2) : ln b. Controlla: Correspunda il temp al procentual?} other {La fracziun è d’enviers. Il dumber da temps da mesa valur u da temps da dublaziun è ln(finamira) : ln(basa).}}',
    'fn.exp.halflife.feedback.rate-linear':
      '{mode, select, double {Ils 100 % na sa repartan betg regularmain.} other {Ils 50 % na sa repartan betg regularmain.}} En mintga unitad vegn multiplitgà cun il medem factur b. Prenda la ragisch.',
    'fn.exp.halflife.lesson.halve':
      'Suenter in temp da mesa valur è la mesadad qua, suenter dus in quart, suenter trais in otgavel. Cun 80 g e 5 onns: 80, 40, 20, 10. La quantitad na daventa mai dal tut zero.',
    'fn.exp.halflife.lesson.formula':
      'En il temp t passan t : T temps da mesa valur. Perquai resta {half}. Cun in temp da dublaziun T vala {double}. Quai vala er per temps tranteren.',
    'fn.exp.halflife.lesson.time':
      'Il temp da dublaziun dependa mo dal factur b, betg da la valur da partenza. Da b a la potenza T = 2 resulta T = ln 2 : ln b. Regla practica: Tar p % creschientscha var 70 : p.',
    'fn.exp.halflife.lesson.practice': 'Ussa ti.',
    'fn.log.graph.sp.point': 'x è {x}, y è {y}',
    'fn.log.graph.prompt.point': 'Tge punct è sin il grafic da {eq}?',
    'fn.log.graph.option.asymptote':
      '{a, select, x-axis {l’axa x} y-axis {l’axa y} y-one {la lingia y = 1} other {la lingia y = x}}',
    'fn.log.graph.option.set':
      '{s, select, all {tut ils dumbers reals} positive {mo {v} > 0} negative {mo {v} < 0} other {mo {v} ≥ 1}}',
    'fn.log.graph.prompt.property':
      '{ask, select, domain {Tge quantitad da definiziun ha {eq}?} range {Tge quantitad da valurs ha {eq}?} other {Tge asimptota ha il grafic da {eq}?}}',
    'fn.log.graph.prompt.inverse': 'Nus avain {f}. Chatta la funcziun inversa.',
    'fn.log.graph.details.inverse':
      'In logaritmus a in’autra basa scrivas ti cun ln: logaritmus a basa b da x è ln(x) : ln(b).',
    'fn.log.graph.prompt.shifted.asymptote': 'Nus avain {f}. Nua è l’asimptota verticala?',
    'fn.log.graph.prompt.shifted.domain': 'Nus avain {f}. Per tge x è f definida?',
    'fn.log.graph.prompt.shifted.zero': 'Nus avain {f}. Determinescha il punct zero.',
    'fn.log.graph.prompt.match':
      'Il grafic d’ina funcziun logaritmica ha l’asimptota verticala x = {h}, va tras il punct {p} ed è {up, select, up {creschenta} other {sbassanta}}. Tge term correspunda?',
    'fn.log.graph.step.point-exp': 'Mett en x = {k}:',
    'fn.log.graph.step.point-result': 'Il punct {p} è sin il grafic.',
    'fn.log.graph.step.point-log': 'Il logaritmus annullescha la potenza: Sin il grafic vala {eq}.',
    'fn.log.graph.step.point-log-k': 'Per y = {k}:',
    'fn.log.graph.step.exp-facts':
      'Tar y = bˣ è mintga dumber permess sco x, ed y è adina positiv. Per x vers minus nunfinì vegn il grafic tant datiers da l’axa x sco ch’ins vul.',
    'fn.log.graph.step.mirror':
      'Il grafic dal logaritmus a basa b è il maletg spievlà vi da la lingia y = x: x ed y baratan las rollas.',
    'fn.log.graph.step.property-result':
      '{fn, select, exp {{ask, select, domain {Pia: quantitad da definiziun tut ils dumbers reals.} range {Pia: quantitad da valurs mo y > 0.} other {Pia: L’asimptota è l’axa x.}}} other {{ask, select, domain {Pia: quantitad da definiziun mo x > 0.} range {Pia: quantitad da valurs tut ils dumbers reals.} other {Pia: L’asimptota è l’axa y.}}}}',
    'fn.log.graph.step.inverse-start': 'Scriva y per f(x):',
    'fn.log.graph.step.inverse-subtract':
      '{op, select, sub {Annullescha l’emprim il davos pass: Subtrai {n}.} other {Annullescha l’emprim il davos pass: Agiunta {n}.}}',
    'fn.log.graph.step.inverse-log': 'Il logaritmus annullescha la potenza:',
    'fn.log.graph.step.inverse-swap': 'Barata x ed y:',
    'fn.log.graph.step.domain': 'Il logaritmus po ins mo prender da dumbers positivs:',
    'fn.log.graph.step.asymptote': 'Al cunfin è l’asimptota verticala: {eq}.',
    'fn.log.graph.step.domain-result': 'f è definida per tut ils x > {h}.',
    'fn.log.graph.step.zero-eq': 'Tar il punct zero è f(x) = 0:',
    'fn.log.graph.step.zero-power': 'Scriva l’equaziun sco potenza:',
    'fn.log.graph.step.zero-result': 'Il punct zero è {eq}.',
    'fn.log.graph.step.match-asymptote':
      'L’asimptota è là, nua che la parantesa è 0. Tar x = {h} è quai la parantesa {inner}.',
    'fn.log.graph.step.match-point':
      'Tar x = {h1} è la parantesa 1, ed il logaritmus da 1 è 0. La valur da la funcziun {k} è là pia exactamain il dumber che vegn agiuntà al logaritmus.',
    'fn.log.graph.step.match-base':
      '{up, select, up {Creschenta vul dir: La basa è pli gronda che 1.} other {Sbassanta vul dir: La basa è tranter 0 ed 1.}}',
    'fn.log.graph.hint.insert': 'Mett en la coordinata x da mintga punct e cumpareglia.',
    'fn.log.graph.hint.check-point': 'Examinescha mintga punct: Va l’equaziun si?',
    'fn.log.graph.hint.log-means':
      'y è logaritmus a basa b da x vul dir il medem sco x = b a la potenza y.',
    'fn.log.graph.hint.exp-graph': 'Pensa al grafic da y = bˣ: Nua è el, e da tge vegn el datiers?',
    'fn.log.graph.hint.mirror': 'Il logaritmus è il maletg spievlà vi da y = x: x ed y baratan.',
    'fn.log.graph.hint.solve': 'Scriva y = f(x) e schlia tenor x.',
    'fn.log.graph.hint.undo-order':
      'Annullescha l’emprim il davos pass da quint, lura il logaritmus. A la fin barata x ed y.',
    'fn.log.graph.hint.zero': 'Mett f(x) = 0 e porta k sin l’autra vart.',
    'fn.log.graph.hint.zero-power':
      'Il logaritmus a basa b da u è c vul dir: u = b a la potenza c.',
    'fn.log.graph.hint.positive': 'En la parantesa dal logaritmus sto star in dumber positiv.',
    'fn.log.graph.hint.bracket-zero': 'Per tge x è la parantesa 0?',
    'fn.log.graph.hint.match-asymptote': 'Per tge x è la parantesa en il term 0? Là è l’asimptota.',
    'fn.log.graph.hint.match-base':
      'Creschenta u sbassanta dependa da la basa: pli gronda che 1 u pli pitschna che 1?',
    'fn.log.graph.feedback.zero-at-shift':
      'Tar x = {h} è la parantesa 0, ed il logaritmus da 0 na datti betg. Là è l’asimptota, betg il punct zero. Mett f(x) = 0.',
    'fn.log.graph.feedback.shift-sign': 'Attenziun al segn: La parantesa {inner} è 0 tar x = {h}.',
    'fn.log.graph.feedback.inverse-reciprocal':
      'f⁻¹ n’è betg 1 tras f. La funcziun inversa annullescha f: Ella maina la valur da la funcziun enavos tar il x.',
    'fn.log.graph.feedback.inverse-order':
      '{op, select, sub {Annullescha l’emprim il davos pass: l’emprim subtrair {n}, lura prender il logaritmus.} other {Annullescha l’emprim il davos pass: l’emprim agiuntar {n}, lura prender il logaritmus.}}',
    'fn.log.graph.lesson.mirror':
      'Il logaritmus a basa 2 annullescha 2ˣ. Mintga punct (x | y) da y = 2ˣ daventa il punct (y | x) da y = log₂ x. Uschia daventa A(0 | 1) A′(1 | 0) e B(2 | 4) B′(4 | 2). Ils dus grafics èn maletgs spievlads vi da la lingia y = x.',
    'fn.log.graph.lesson.properties':
      'Il spievel barata tut: 2ˣ è definì per tut ils x e adina positiv, log₂ x mo per x > 0 e prenda tut las valurs. L’asimptota da 2ˣ è l’axa x, quella da log₂ x l’axa y.',
    'fn.log.graph.lesson.shift':
      'Tar y = log₂(x − 3) + 1 è tut spustà per 3 a dretga e per 1 ensi. L’asimptota è x = 3. Il punct zero: log₂(x − 3) = −1, pia x − 3 = 0.5 ed x = 3.5.',
    'fn.log.graph.lesson.practice': 'Ussa ti.',
    'fn.exp-log.summary.h-exp': 'Funcziuns exponenzialas',
    'fn.exp-log.summary.exp':
      'Tar ina funcziun exponenziala è a la valur da partenza e b il factur da creschientscha. Mintga pass multiplitgescha cun b.',
    'fn.exp-log.summary.factor':
      'Creschientscha per p % dat il factur 1 + p/100, diminuziun per p % il factur 1 − p/100.',
    'fn.exp-log.summary.h-half': 'Temp da dublaziun e temp da mesa valur',
    'fn.exp-log.summary.half':
      'Il temp da dublaziun schlia b a la potenza T = 2, il temp da mesa valur b a la potenza T = 1/2. Omadus na dependan betg da la valur da partenza.',
    'fn.exp-log.summary.half-formula': 'Cun il temp da mesa valur u il temp da dublaziun:',
    'fn.exp-log.summary.h-log': 'Funcziuns logaritmicas',
    'fn.exp-log.summary.mirror':
      'Il logaritmus a basa b è la funcziun inversa da y = bˣ: Ses grafic è il maletg spievlà vi da y = x. El è definì per x > 0, l’asimptota è l’axa y, el va tras (1 | 0) e (b | 1).',
    'fn.exp-log.summary.shifted': 'Spustà: definì per x > h, asimptota verticala x = h.',
    'fn.exp-log.summary.word.exp': 'funcziun exponenziala',
    'fn.exp-log.summary.word.exp.meaning': 'f(x) = a · bˣ: La variabla stat en l’exponent.',
    'fn.exp-log.summary.word.factor': 'factur da creschientscha',
    'fn.exp-log.summary.word.factor.meaning':
      'Il dumber b, cun il qual vegn multiplitgà mintga pass.',
    'fn.exp-log.summary.word.decay': 'decadenza, diminuziun',
    'fn.exp-log.summary.word.decay.meaning': 'Diminuziun exponenziala: Il factur è tranter 0 ed 1.',
    'fn.exp-log.summary.word.doubling': 'temp da dublaziun',
    'fn.exp-log.summary.word.doubling.meaning':
      'Il temp, suenter il qual ina quantitad che crescha è sa dublada.',
    'fn.exp-log.summary.word.half-life': 'temp da mesa valur',
    'fn.exp-log.summary.word.half-life.meaning':
      'Il temp, suenter il qual è mo pli la mesadad qua.',
    'fn.exp-log.summary.word.log': 'funcziun logaritmica',
    'fn.exp-log.summary.word.log.meaning':
      'Il logaritmus a basa b sco funcziun, la funcziun inversa da y = bˣ.',
    'fn.exp-log.summary.word.asymptote': 'asimptota',
    'fn.exp-log.summary.word.asymptote.meaning':
      'Ina lingia, a la quala il grafic vegn tant datiers sco ch’ins vul.',
    'fn.exp-log.summary.word.inverse': 'funcziun inversa',
    'fn.exp-log.summary.word.inverse.meaning': 'La funcziun che annullescha f: f⁻¹(f(x)) = x.',
    'fn.exp-log.use.savings.who': 'Cun spargnar',
    'fn.exp-log.use.savings.said':
      'Tgi che lascha daners sin in conto da spargn, survegn tschains sin il tschains. Cun 5000 fr. a 1.5 % èn quai suenter 10 onns var 5802.70 fr., betg mo 5750 fr. Las taxas da tschains èn in exempel; las taxas veras sa midan.',
    'fn.exp-log.use.bacteria.who': 'Ina emprendista laboranta AFQ, direcziun biologia',
    'fn.exp-log.use.bacteria.said':
      'Ina cultura da bacterias sa dubla en bunas cundiziuns var mintga 20 minutas. En 3 uras èn quai 9 dublaziuns, pia 512 giadas uschè bleras bacterias. Perquai ston ins sfradentar spert las provas.',
    'fn.exp-log.use.bacteria.time': 'Temp en minutas',
    'fn.exp-log.use.bacteria.count': 'Bacterias ord 1000',
    'fn.exp-log.use.nurse.who': 'In tgirunz diplomà SSS',
    'fn.exp-log.use.nurse.said':
      'Blers medicaments vegnan eliminads en il corp pressapauc exponenzialmain. Cun il temp da mesa valur stima ins, quant che fa anc effect suenter intginas uras. Las valurs exactas stattan en l’infurmaziun professiunala dal medicament.',
    'fn.exp-log.use.nurse.halflives': 'Dumber da temps da mesa valur',
    'fn.exp-log.use.nurse.left': 'Anc avant maun',
    'fn.exp-log.use.later.who': 'Vinavant en la matematica ed en las scienzas natiralas',
    'fn.exp-log.use.later.said':
      'Cun derivaziuns emprendas ti, pertge ch’e è la basa natirala: eˣ è sia atgna derivaziun. Decadenza radioactiva, sfradentament e creschientscha vegnan descrits cun equaziuns differenzialas, e bleras scalas sco decibel u pH èn logaritmicas.',
  },
}
