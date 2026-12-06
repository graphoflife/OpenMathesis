/**
 * Messages of calc.derivative (theory.md sections 6, 8, 9 and 11) in all five locales
 * (CLAUDE.md, never ß). Romansh goes
 * to the native review (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'calc.derivative.sp.prime': '{f} Strich von {at}',
    'calc.diff.rate.prompt.table.bike':
      'Eine Velofahrerin fährt los. Die Tabelle zeigt, wie weit sie gefahren ist. Wie gross ist ihre mittlere Geschwindigkeit zwischen {t1} s und {t2} s?',
    'calc.diff.rate.prompt.table.tank':
      'Ein Tank wird mit Wasser gefüllt. Die Tabelle zeigt, wie viel Wasser im Tank ist. Wie viele Liter fliessen zwischen Minute {t1} und Minute {t2} im Mittel pro Minute zu?',
    'calc.diff.rate.table.bike.x': 't in s',
    'calc.diff.rate.table.bike.y': 's in m',
    'calc.diff.rate.table.tank.x': 't in min',
    'calc.diff.rate.table.tank.y': 'V in l',
    'calc.diff.rate.prompt.term':
      'Gegeben ist {f}. Berechne die mittlere Änderungsrate von f zwischen x = {a} und x = {b}.',
    'calc.diff.rate.prompt.quotient':
      'Gegeben ist {f}. Vereinfache den Differenzenquotienten an der Stelle a = {a} zu einem Term in h.',
    'calc.diff.rate.details.quotient':
      'Setze a + h in f ein, subtrahiere f(a) und kürze durch h. Im Ergebnis kommt h noch vor.',
    'calc.diff.rate.prompt.limit':
      'Gegeben ist {f}. Bestimme die Ableitung an der Stelle {a} als Grenzwert des Differenzenquotienten für h → 0.',
    'calc.diff.rate.prompt.small':
      'Gegeben ist {f}. Berechne den Differenzenquotienten (f(a + h) − f(a)) / h für a = {a} und h = {h}.',
    'calc.diff.rate.prompt.meaning.position':
      'Ein Wagen fährt auf einer Schiene. s(t) ist sein Weg in m nach t Sekunden. Es gilt {d}. Was bedeutet das?',
    'calc.diff.rate.prompt.meaning.tank':
      'Ein Tank wird gefüllt. V(t) ist das Wasser im Tank in Litern nach t Minuten. Es gilt {d}. Was bedeutet das?',
    'calc.diff.rate.prompt.meaning.temperature':
      'T(t) ist die Temperatur in °C, t Stunden nach Sonnenaufgang. Es gilt {d}. Was bedeutet das?',
    'calc.diff.rate.option.position':
      '{o, select, rate {Nach {at} s fährt der Wagen gerade mit {m} m/s.} value {Nach {at} s ist der Wagen {m} m vom Start entfernt.} average {In den ersten {at} s fährt der Wagen im Mittel {m} m/s.} other {Nach {m} s fährt der Wagen gerade mit {at} m/s.}}',
    'calc.diff.rate.option.tank':
      '{o, select, rate {Nach {at} min fliessen gerade {m} Liter pro Minute zu.} value {Nach {at} min sind {m} Liter im Tank.} average {In den ersten {at} min fliessen im Mittel {m} Liter pro Minute zu.} other {Nach {m} min fliessen gerade {at} Liter pro Minute zu.}}',
    'calc.diff.rate.option.temperature':
      '{o, select, rate {Nach {at} h steigt die Temperatur gerade um {m} °C pro Stunde.} value {Nach {at} h ist es {m} °C warm.} average {In den ersten {at} h steigt die Temperatur im Mittel um {m} °C pro Stunde.} other {Nach {m} h steigt die Temperatur gerade um {at} °C pro Stunde.}}',
    'calc.diff.rate.step.table-rule.bike':
      'Mittlere Geschwindigkeit = Änderung der Strecke durch Änderung der Zeit.',
    'calc.diff.rate.step.table-rule.tank':
      'Mittlerer Zufluss = Änderung der Wassermenge durch Änderung der Zeit.',
    'calc.diff.rate.step.table-calc': 'Rechne mit den Werten aus der Tabelle:',
    'calc.diff.rate.step.table-result.bike':
      'Zwischen {t1} s und {t2} s fährt sie im Mittel {r} m/s.',
    'calc.diff.rate.step.table-result.tank':
      'Zwischen Minute {t1} und Minute {t2} fliessen im Mittel {r} Liter pro Minute zu.',
    'calc.diff.rate.step.values': 'Berechne die Funktionswerte an den beiden Stellen:',
    'calc.diff.rate.step.secant':
      'Teile die Änderung der Werte durch die Änderung von x. Das ist die Steigung der Sekante:',
    'calc.diff.rate.step.insert-h': 'Setze {a} + h für x ein und multipliziere aus:',
    'calc.diff.rate.step.subtract':
      'Subtrahiere den Funktionswert {fa}. Übrig bleiben die Summanden mit h:',
    'calc.diff.rate.step.divide-h': 'Teile durch h:',
    'calc.diff.rate.step.limit':
      'Für h → 0 fällt der Summand mit h weg. Der Grenzwert ist die Ableitung:',
    'calc.diff.rate.step.small-values': 'Berechne die beiden Funktionswerte genau:',
    'calc.diff.rate.step.small-divide': 'Teile ihre Differenz durch h:',
    'calc.diff.rate.step.small-near':
      'Der Differenzenquotient ist {r}. Je kleiner h ist, desto näher liegt er bei {slope}, der Steigung der Tangente.',
    'calc.diff.rate.step.meaning-rate.position':
      'Die Ableitung ist die momentane Änderungsrate: Sie sagt, wie schnell sich der Weg gerade ändert, in m pro s.',
    'calc.diff.rate.step.meaning-rate.tank':
      'Die Ableitung ist die momentane Änderungsrate: Sie sagt, wie viele Liter pro Minute gerade zufliessen.',
    'calc.diff.rate.step.meaning-rate.temperature':
      'Die Ableitung ist die momentane Änderungsrate: Sie sagt, um wie viele °C pro Stunde die Temperatur gerade steigt.',
    'calc.diff.rate.hint.secant':
      'Mittlere Änderungsrate = (späterer Wert − früherer Wert) durch (Ende − Anfang).',
    'calc.diff.rate.hint.order':
      'Nimm oben und unten die gleiche Reihenfolge: zuerst der spätere Wert.',
    'calc.diff.rate.hint.insert-h': 'Setze a + h in f ein und multipliziere die Klammer aus.',
    'calc.diff.rate.hint.divide-h': 'Nach dem Subtrahieren hat jeder Summand ein h. Kürze durch h.',
    'calc.diff.rate.hint.limit': 'Vereinfache zuerst den Quotienten. Setze dann h = 0 ein.',
    'calc.diff.rate.hint.small': 'Berechne f(a + h) und f(a) genau, ohne zu runden.',
    'calc.diff.rate.hint.divide-small':
      'Teile die Differenz durch h. Durch 0.1 teilen heisst mal 10 rechnen.',
    'calc.diff.rate.hint.meaning':
      'Die Ableitung ist eine momentane Änderungsrate, kein Funktionswert und kein Mittelwert.',
    'calc.diff.rate.hint.meaning-unit':
      'Achte auf die Einheit: Eine Änderungsrate hat eine Einheit wie m/s oder Liter pro Minute.',
    'calc.diff.rate.feedback.no-division':
      'Das ist nur die Änderung der Werte. Die Änderungsrate ist die Änderung pro Einheit: Teile noch durch die Länge des Intervalls.',
    'calc.diff.rate.feedback.no-division-h':
      'Du hast noch nicht durch h geteilt. Der Differenzenquotient ist die Differenz geteilt durch h.',
    'calc.diff.rate.feedback.reversed':
      'Das Vorzeichen stimmt nicht. Nimm oben und unten die gleiche Reihenfolge: zuerst der spätere Wert, dann der frühere.',
    'calc.diff.rate.feedback.average':
      'Das ist der Mittelwert der beiden Funktionswerte. Die Änderungsrate ist eine Steigung: Differenz der Werte durch Differenz der x-Werte.',
    'calc.diff.rate.lesson.secant':
      'Zwischen zwei Punkten einer Kurve ersetzt du die Kurve durch eine Gerade, die Sekante. Ihre Steigung (f(b) − f(a)) / (b − a) ist die mittlere Änderungsrate.',
    'calc.diff.rate.lesson.zoom':
      'Schiebe b immer näher zu a: b = a + h mit kleinem h. Die Steigung der Sekante pendelt sich bei einer Zahl ein. Diese Zahl ist die Steigung an der Stelle a, die Ableitung f′(a).',
    'calc.diff.rate.lesson.average-speed':
      'Strecke durch Zeit ist die mittlere Geschwindigkeit. Sie sagt nicht, wie schnell du in einem bestimmten Moment bist.',
    'calc.diff.rate.lesson.speedometer':
      'Der Tacho zeigt die Geschwindigkeit im Moment: die mittlere Geschwindigkeit über eine immer kürzere Zeit. Die Ableitung des Wegs nach der Zeit ist die Geschwindigkeit.',
    'calc.diff.rate.lesson.practice': 'Jetzt du.',
    'calc.diff.power.prompt.term': 'Leite ab: {f}',
    'calc.diff.power.prompt.value': 'Gegeben ist {f}. Berechne {at}.',
    'calc.diff.power.step.rewrite': 'Schreibe Wurzeln und Brüche als Potenzen:',
    'calc.diff.power.step.rule':
      'Potenzregel: Die Hochzahl kommt als Faktor nach vorne, die neue Hochzahl ist um 1 kleiner.',
    'calc.diff.power.step.constant': 'Ein konstanter Summand hat die Steigung 0 und fällt weg.',
    'calc.diff.power.step.collect': 'Rechne die Faktoren aus:',
    'calc.diff.power.step.back': 'Rechne aus und schreibe wieder mit Wurzeln und Brüchen:',
    'calc.diff.power.step.insert': 'Setze jetzt x = {a} in die Ableitung ein:',
    'calc.diff.power.hint.first-derive': 'Leite zuerst ab und setze dann die Zahl ein.',
    'calc.diff.power.hint.insert': 'Setze die Zahl in f′(x) ein, nicht in f(x).',
    'calc.diff.power.hint.rewrite': 'Schreibe zuerst als Potenz: √x = x^(1/2) und 1/x³ = x^(−3).',
    'calc.diff.power.hint.rule': 'Potenzregel: Die Ableitung von xⁿ ist n · xⁿ⁻¹.',
    'calc.diff.power.hint.terms':
      'Leite jeden Summanden einzeln ab. Ein Faktor vor x bleibt stehen.',
    'calc.diff.power.feedback.exponent-kept':
      'Die Hochzahl muss um 1 kleiner werden: Aus der Hochzahl {n} wird {n1}.',
    'calc.diff.power.feedback.factor-forgotten':
      'Die Hochzahl {n} kommt als Faktor nach vorne. Diesen Faktor hast du vergessen.',
    'calc.diff.power.feedback.constant-kept':
      'Ein konstanter Summand ändert sich nicht. Seine Steigung ist 0, er fällt beim Ableiten weg.',
    'calc.diff.power.feedback.exponent-up': 'Auch eine negative Hochzahl wird um 1 kleiner: {e}.',
    'calc.diff.power.feedback.root-exponent': 'Die Hochzahl wird um 1 kleiner, nicht grösser: {e}.',
    'calc.diff.power.lesson.rule':
      'Potenzregel: Die Ableitung von xⁿ ist n · xⁿ⁻¹. Die Hochzahl kommt nach vorne, dann wird sie um 1 kleiner. Faktoren bleiben stehen, Summen leitest du Summand für Summand ab.',
    'calc.diff.power.lesson.rewrite':
      'Wurzeln und Brüche schreibst du zuerst als Potenzen: √x = x^(1/2), 1/x = x^(−1), 1/x³ = x^(−3). Dann gilt die gleiche Regel.',
    'calc.diff.power.lesson.practice': 'Jetzt du.',
    'calc.diff.tangent.sp.point': 'Punkt mit x gleich {x} und y gleich {y}',
    'calc.diff.tangent.prompt.slope':
      'Gegeben ist {f}. Wie gross ist die Steigung m der Tangente an der Stelle x = {a}?',
    'calc.diff.tangent.prompt.intercept':
      'Gegeben ist {f}. Die Tangente an der Stelle x = {a} hat die Gleichung y = m · x + q. Bestimme q.',
    'calc.diff.tangent.details.intercept':
      'Bestimme zuerst f(a) und m = f′(a). Die Tangente geht durch den Punkt (a | f(a)), also gilt f(a) = m · a + q.',
    'calc.diff.tangent.prompt.line':
      'Gegeben ist {f}. Bestimme die Gleichung der Tangente im Punkt {p}.',
    'calc.diff.tangent.prompt.zero':
      'Gegeben ist {f}. Wo schneidet die Tangente an der Stelle x = {a} die x-Achse?',
    'calc.diff.tangent.step.value': 'Berechne den Funktionswert an der Stelle {a}:',
    'calc.diff.tangent.step.derivative': 'Leite ab:',
    'calc.diff.tangent.step.slope':
      'Die Steigung der Tangente ist die Ableitung an der Stelle {a}:',
    'calc.diff.tangent.step.intercept':
      'Die Tangente geht durch den Punkt, also gilt f(a) = m · a + q. Löse nach q auf:',
    'calc.diff.tangent.step.line': 'Setze m und q ein:',
    'calc.diff.tangent.step.check':
      'Probe: Setze x = {a} in die Tangente ein. Es kommt {fa} heraus, wie bei f.',
    'calc.diff.tangent.step.zero': 'Setze y = 0 und löse nach x auf:',
    'calc.diff.tangent.hint.slope':
      'Die Steigung der Tangente ist f′(a), die Ableitung an der Stelle a.',
    'calc.diff.tangent.hint.derive-first': 'Leite f ab und setze dann a ein.',
    'calc.diff.tangent.hint.point': 'Die Tangente und f haben bei x = a den gleichen Wert f(a).',
    'calc.diff.tangent.hint.intercept': 'Aus f(a) = m · a + q folgt q = f(a) − m · a.',
    'calc.diff.tangent.hint.three-steps':
      'Drei Schritte: f(a), dann m = f′(a), dann q = f(a) − m · a.',
    'calc.diff.tangent.hint.zero': 'Die Tangente schneidet die x-Achse, wo m · x + q = 0 ist.',
    'calc.diff.tangent.feedback.slope-is-value':
      'Du hast den Funktionswert {fa} als Steigung genommen. Die Steigung ist die Ableitung: m = {m}.',
    'calc.diff.tangent.feedback.q-is-value':
      'q ist der Wert der Tangente bei x = 0, nicht bei x = {a}. Rechne q = f(a) − m · a.',
    'calc.diff.tangent.feedback.no-intercept':
      'Die Tangente muss durch den Punkt mit x = {a} und y = {fa} gehen. Dafür fehlt noch der Summand q.',
    'calc.diff.tangent.feedback.point-form-no-value':
      'Bei x = {a} muss die Tangente den Wert {fa} haben. Zu m · (x − a) gehört noch + f(a).',
    'calc.diff.tangent.lesson.idea':
      'Die Tangente berührt die Kurve in einem Punkt und hat dort die gleiche Steigung. Ihre Steigung ist die Ableitung m = f′(a).',
    'calc.diff.tangent.lesson.steps':
      'Drei Schritte: Berechne f(a). Berechne m = f′(a). Dann q = f(a) − m · a. Die Tangente ist y = m · x + q. Probe: Bei x = a gibt sie f(a).',
    'calc.diff.tangent.lesson.practice': 'Jetzt du.',
    'calc.diff.functions.prompt.term': 'Leite ab (x im Bogenmass): {f}',
    'calc.diff.functions.prompt.value':
      'Gegeben ist {f}, x im Bogenmass. Berechne {at}.{exact, select, yes {} other { Runde auf zwei Dezimalen.}}',
    'calc.diff.functions.step.rule.sin': 'Die Ableitung von sin x ist cos x.',
    'calc.diff.functions.step.rule.cos': 'Die Ableitung von cos x ist −sin x.',
    'calc.diff.functions.step.rule.exp': 'Die Ableitung von eˣ ist eˣ selbst.',
    'calc.diff.functions.step.rule.ln': 'Die Ableitung von ln x ist 1/x.',
    'calc.diff.functions.step.rule.pow': 'Potenzregel: Die Ableitung von xⁿ ist n · xⁿ⁻¹.',
    'calc.diff.functions.step.rule.const': 'Ein konstanter Summand fällt weg.',
    'calc.diff.functions.step.result': 'Faktoren bleiben stehen. Leite Summand für Summand ab:',
    'calc.diff.functions.step.derive': 'Leite zuerst ab. Faktoren bleiben stehen:',
    'calc.diff.functions.step.insert': 'Setze x = {a} ein:',
    'calc.diff.functions.hint.first-derive': 'Leite zuerst ab und setze dann die Zahl ein.',
    'calc.diff.functions.hint.radians':
      'Rechne im Bogenmass: sin 0 = 0, cos 0 = 1, sin(π/2) = 1, cos π = −1.',
    'calc.diff.functions.hint.table':
      'sin wird zu cos, cos wird zu −sin, eˣ bleibt eˣ, ln x wird zu 1/x.',
    'calc.diff.functions.hint.factors': 'Ein Faktor vor der Funktion bleibt stehen.',
    'calc.diff.functions.feedback.cos-sign':
      'Achte auf das Vorzeichen: Die Ableitung von cos x ist −sin x. Kurz nach x = 0 fällt cos, die Steigung ist dort negativ.',
    'calc.diff.functions.feedback.exp-power-rule':
      'Bei eˣ steht x in der Hochzahl. Die Potenzregel gilt hier nicht: Die Ableitung von eˣ ist eˣ.',
    'calc.diff.functions.feedback.ln-as-exp':
      'Nur eˣ ist seine eigene Ableitung. Die Ableitung von ln x ist 1/x.',
    'calc.diff.functions.lesson.table':
      'Vier neue Ableitungen: sin x wird zu cos x, cos x wird zu −sin x, eˣ bleibt eˣ, ln x wird zu 1/x. Für sin und cos rechnest du im Bogenmass.',
    'calc.diff.functions.lesson.why-e':
      'Die Zahl e ≈ 2.718 ist die Basis, bei der die Kurve bˣ im Punkt (0 | 1) genau die Steigung 1 hat. Darum ist eˣ seine eigene Ableitung.',
    'calc.diff.functions.lesson.practice': 'Jetzt du.',
    'calc.diff.rules.prompt.parts': 'Gegeben ist {f}. Welche Beschreibung passt?',
    'calc.diff.rules.option.parts': 'äussere Funktion {outer}, innere Funktion {inner}',
    'calc.diff.rules.option.product': 'ein Produkt von {a} und {b}',
    'calc.diff.rules.prompt.term': 'Leite ab: {f}',
    'calc.diff.rules.prompt.value':
      'Gegeben ist {f}. Berechne {at}.{exact, select, yes {} other { Runde auf zwei Dezimalen.}}',
    'calc.diff.rules.step.last':
      'Was rechnest du zuletzt? Zuerst berechnest du {g}. Darauf wendest du die äussere Funktion an.',
    'calc.diff.rules.step.parts': 'Äussere Funktion: {outer}. Innere Funktion: {inner}.',
    'calc.diff.rules.step.outer':
      'Leite die äussere Funktion ab und setze die innere Funktion für u ein:',
    'calc.diff.rules.step.inner': 'Leite die innere Funktion ab:',
    'calc.diff.rules.step.chain-multiply': 'Kettenregel: äussere Ableitung mal innere Ableitung.',
    'calc.diff.rules.step.uv': 'Die beiden Teile: {u} und {v}.',
    'calc.diff.rules.step.uv-prime': 'Ihre Ableitungen: {u} und {v}.',
    'calc.diff.rules.step.product-rule': 'Produktregel:',
    'calc.diff.rules.step.quotient-rule': 'Quotientenregel:',
    'calc.diff.rules.step.result': 'Setze ein und vereinfache:',
    'calc.diff.rules.step.v-chain':
      'v leitest du mit der Kettenregel ab. Die innere Ableitung ist {k}: {v}.',
    'calc.diff.rules.step.value-rule.xexp': 'Produktregel, dann eˣ ausklammern:',
    'calc.diff.rules.step.value-rule.linpow':
      'Kettenregel: äussere Ableitung mal innere Ableitung.',
    'calc.diff.rules.step.value-rule.xln': 'Produktregel mit u = x und v = ln x:',
    'calc.diff.rules.step.insert': 'Setze x = {a} ein:',
    'calc.diff.rules.hint.last':
      'Frage dich: Was rechnest du zuletzt, wenn du eine Zahl für x einsetzt?',
    'calc.diff.rules.hint.inside':
      'Die innere Funktion ist der Term, der in der äusseren Funktion steht.',
    'calc.diff.rules.hint.product': 'Produktregel: (u · v)′ = u′ · v + u · v′.',
    'calc.diff.rules.hint.uv': 'Schreibe zuerst u, v, u′ und v′ einzeln auf.',
    'calc.diff.rules.hint.chain': 'Kettenregel: äussere Ableitung mal innere Ableitung.',
    'calc.diff.rules.hint.inner': 'Vergiss die innere Ableitung nicht.',
    'calc.diff.rules.hint.quotient': 'Quotientenregel: (u / v)′ = (u′ · v − u · v′) / v².',
    'calc.diff.rules.hint.which-rule':
      'Welche Regel brauchst du zuerst: ein Produkt oder eine Verkettung?',
    'calc.diff.rules.feedback.product-factorwise':
      'Bei einem Produkt ändert sich immer nur ein Faktor aufs Mal: u′ · v + u · v′, nicht u′ · v′.',
    'calc.diff.rules.feedback.quotient-factorwise':
      'Einen Quotienten leitest du nicht Teil für Teil ab. Nimm die Quotientenregel.',
    'calc.diff.rules.feedback.quotient-sign':
      'Die Reihenfolge im Zähler stimmt nicht: zuerst u′ · v, dann minus u · v′.',
    'calc.diff.rules.feedback.quotient-no-square': 'Im Nenner steht v², nicht v.',
    'calc.diff.rules.feedback.chain-outer-only':
      'Die innere Ableitung fehlt. Multipliziere die äussere Ableitung noch mit der Ableitung der inneren Funktion.',
    'calc.diff.rules.lesson.product':
      'Produktregel: (u · v)′ = u′ · v + u · v′. Es ändert sich immer nur ein Faktor aufs Mal.',
    'calc.diff.rules.lesson.chain':
      'Kettenregel: Schäle von aussen nach innen. Die Ableitung ist äussere Ableitung mal innere Ableitung. Frage: Was rechne ich zuletzt? Das ist die äussere Funktion.',
    'calc.diff.rules.lesson.quotient':
      'Quotientenregel: (u / v)′ = (u′ · v − u · v′) / v². Oft geht es einfacher: Schreibe den Bruch zuerst als Summe von Potenzen.',
    'calc.diff.rules.lesson.practice': 'Jetzt du.',
    'calc.derivative.summary.h-rate': 'Von der Sekante zur Tangente',
    'calc.derivative.summary.rate':
      'Die mittlere Änderungsrate zwischen a und b ist die Steigung der Sekante.',
    'calc.derivative.summary.limit':
      'Die Ableitung ist der Grenzwert des Differenzenquotienten: die Steigung der Tangente und die momentane Änderungsrate.',
    'calc.derivative.summary.h-power': 'Potenzregel und Tangente',
    'calc.derivative.summary.power':
      'Potenzregel. Wurzeln und Brüche zuerst als Potenzen schreiben. Faktoren bleiben, Summen Summand für Summand, Konstanten fallen weg.',
    'calc.derivative.summary.tangent':
      'Tangente an der Stelle a: Steigung m = f′(a), dann q = f(a) − m · a.',
    'calc.derivative.summary.h-rules': 'Weitere Funktionen und Regeln',
    'calc.derivative.summary.functions':
      'Die Ableitungen von sin, cos (im Bogenmass), eˣ und ln x.',
    'calc.derivative.summary.rules':
      'Produkt-, Quotienten- und Kettenregel. Kette: äussere Ableitung mal innere Ableitung.',
    'calc.derivative.summary.word.derivative': 'Ableitung',
    'calc.derivative.summary.word.derivative.meaning':
      'Die Steigung einer Funktion an einer Stelle: f′(a).',
    'calc.derivative.summary.word.quotient': 'Differenzenquotient',
    'calc.derivative.summary.word.quotient.meaning':
      '(f(a + h) − f(a)) / h, die Steigung der Sekante.',
    'calc.derivative.summary.word.secant': 'Sekante',
    'calc.derivative.summary.word.secant.meaning': 'Die Gerade durch zwei Punkte einer Kurve.',
    'calc.derivative.summary.word.tangent': 'Tangente',
    'calc.derivative.summary.word.tangent.meaning':
      'Die Gerade, die die Kurve in einem Punkt berührt und dort die gleiche Steigung hat.',
    'calc.derivative.summary.word.power': 'Potenzregel',
    'calc.derivative.summary.word.power.meaning': 'Die Ableitung von xⁿ ist n · xⁿ⁻¹.',
    'calc.derivative.summary.word.product': 'Produktregel',
    'calc.derivative.summary.word.product.meaning': '(u · v)′ = u′ · v + u · v′.',
    'calc.derivative.summary.word.chain': 'Kettenregel',
    'calc.derivative.summary.word.chain.meaning': 'Äussere Ableitung mal innere Ableitung.',
    'calc.derivative.summary.word.outer': 'äussere und innere Funktion',
    'calc.derivative.summary.word.outer.meaning':
      'Bei sin(3x) ist sin die äussere und 3x die innere Funktion.',
    'calc.derivative.use.car.who': 'Eine Autofahrerin',
    'calc.derivative.use.car.said':
      'Nach 10 Minuten ist sie 12 km gefahren, nach 25 Minuten 30 km. Auf diesem Stück fuhr sie im Mittel 18 km in 15 Minuten, also 72 km/h. Der Tacho zeigt dagegen die Geschwindigkeit im Moment: die Ableitung des Wegs nach der Zeit.',
    'calc.derivative.use.gradient.who': 'Ein Velofahrer am Pass',
    'calc.derivative.use.gradient.said':
      'Ein Schild zeigt 8 % Steigung: 8 m höher auf 100 m. Das ist die Steigung der Tangente an das Strassenprofil an dieser Stelle. Weiter oben kann die Strasse steiler oder flacher sein.',
    'calc.derivative.use.slide.who': 'Eine Polymechanikerin in Ausbildung',
    'calc.derivative.use.slide.said':
      'Ein Schlitten auf einer Schiene fährt aus dem Stand an. Sein Weg ist s(t) = 0.5 · t² in Metern nach t Sekunden. Die Ableitung s′(t) = t ist seine Geschwindigkeit: nach 4 s sind es 4 m/s.',
    'calc.derivative.use.slide.time': 'Zeit t in s',
    'calc.derivative.use.slide.position': 'Weg s(t)',
    'calc.derivative.use.slide.speed': 'Geschwindigkeit s′(t)',
    'calc.derivative.use.marginal.who': 'Ein Kaufmann in Ausbildung',
    'calc.derivative.use.marginal.said':
      'Ein Betrieb rechnet mit den Kosten K(x) = 0.02x² + 5x + 800 Franken für x Stück (ein Beispiel). Die Ableitung K′(x) heisst Grenzkosten: etwa so viel kostet ein Stück mehr. Bei 100 Stück sind es 9 Franken.',
    'calc.derivative.use.marginal.units': 'Stückzahl x',
    'calc.derivative.use.marginal.cost': 'Kosten K(x)',
    'calc.derivative.use.marginal.rate': 'Grenzkosten K′(x)',
    'calc.derivative.use.later.who': 'Eine Physikstudentin',
    'calc.derivative.use.later.said':
      'Die Ableitung ist ein Werkzeug für vieles, was später kommt: Geschwindigkeit und Beschleunigung in der Physik, Hoch- und Tiefpunkte von Kurven, Differenzialgleichungen. Wer sie sicher beherrscht, hat es in Physik und Technik leichter.',
  },
  'fr-CH': {
    'calc.derivative.sp.prime': '{f} prime de {at}',
    'calc.diff.rate.prompt.table.bike':
      'Une cycliste démarre. Le tableau montre quelle distance elle a parcourue. Quelle est sa vitesse moyenne entre {t1} s et {t2} s ?',
    'calc.diff.rate.prompt.table.tank':
      'Un réservoir se remplit d’eau. Le tableau montre combien d’eau il contient. En moyenne, combien de litres arrivent par minute entre la minute {t1} et la minute {t2} ?',
    'calc.diff.rate.table.bike.x': 't en s',
    'calc.diff.rate.table.bike.y': 's en m',
    'calc.diff.rate.table.tank.x': 't en min',
    'calc.diff.rate.table.tank.y': 'V en l',
    'calc.diff.rate.prompt.term':
      'On donne {f}. Calcule le taux de variation moyen de f entre x = {a} et x = {b}.',
    'calc.diff.rate.prompt.quotient':
      'On donne {f}. Simplifie le taux d’accroissement en a = {a} pour obtenir une expression en h.',
    'calc.diff.rate.details.quotient':
      'Remplace x par a + h dans f, soustrais f(a) et simplifie par h. Le résultat contient encore h.',
    'calc.diff.rate.prompt.limit':
      'On donne {f}. Détermine la dérivée en {a} comme limite du taux d’accroissement quand h → 0.',
    'calc.diff.rate.prompt.small':
      'On donne {f}. Calcule le taux d’accroissement (f(a + h) − f(a)) / h pour a = {a} et h = {h}.',
    'calc.diff.rate.prompt.meaning.position':
      'Un chariot roule sur un rail. s(t) est sa distance en m après t secondes. On a {d}. Que signifie cela ?',
    'calc.diff.rate.prompt.meaning.tank':
      'Un réservoir se remplit. V(t) est l’eau dans le réservoir en litres après t minutes. On a {d}. Que signifie cela ?',
    'calc.diff.rate.prompt.meaning.temperature':
      'T(t) est la température en °C, t heures après le lever du soleil. On a {d}. Que signifie cela ?',
    'calc.diff.rate.option.position':
      '{o, select, rate {Après {at} s, le chariot roule à cet instant à {m} m/s.} value {Après {at} s, le chariot est à {m} m du départ.} average {Pendant les {at} premières s, le chariot roule en moyenne à {m} m/s.} other {Après {m} s, le chariot roule à cet instant à {at} m/s.}}',
    'calc.diff.rate.option.tank':
      '{o, select, rate {Après {at} min, il arrive à cet instant {m} litres par minute.} value {Après {at} min, il y a {m} litres dans le réservoir.} average {Pendant les {at} premières min, il arrive en moyenne {m} litres par minute.} other {Après {m} min, il arrive à cet instant {at} litres par minute.}}',
    'calc.diff.rate.option.temperature':
      '{o, select, rate {Après {at} h, la température monte à cet instant de {m} °C par heure.} value {Après {at} h, il fait {m} °C.} average {Pendant les {at} premières h, la température monte en moyenne de {m} °C par heure.} other {Après {m} h, la température monte à cet instant de {at} °C par heure.}}',
    'calc.diff.rate.step.table-rule.bike':
      'Vitesse moyenne = variation de la distance divisée par variation du temps.',
    'calc.diff.rate.step.table-rule.tank':
      'Débit moyen = variation de la quantité d’eau divisée par variation du temps.',
    'calc.diff.rate.step.table-calc': 'Calcule avec les valeurs du tableau :',
    'calc.diff.rate.step.table-result.bike':
      'Entre {t1} s et {t2} s, elle roule en moyenne à {r} m/s.',
    'calc.diff.rate.step.table-result.tank':
      'Entre la minute {t1} et la minute {t2}, il arrive en moyenne {r} litres par minute.',
    'calc.diff.rate.step.values': 'Calcule les valeurs de la fonction aux deux points :',
    'calc.diff.rate.step.secant':
      'Divise la variation des valeurs par la variation de x. C’est la pente de la sécante :',
    'calc.diff.rate.step.insert-h': 'Remplace x par {a} + h et développe :',
    'calc.diff.rate.step.subtract': 'Soustrais la valeur {fa}. Il reste les termes avec h :',
    'calc.diff.rate.step.divide-h': 'Divise par h :',
    'calc.diff.rate.step.limit':
      'Quand h → 0, le terme avec h disparaît. La limite est la dérivée :',
    'calc.diff.rate.step.small-values': 'Calcule exactement les deux valeurs de la fonction :',
    'calc.diff.rate.step.small-divide': 'Divise leur différence par h :',
    'calc.diff.rate.step.small-near':
      'Le taux d’accroissement vaut {r}. Plus h est petit, plus il est proche de {slope}, la pente de la tangente.',
    'calc.diff.rate.step.meaning-rate.position':
      'La dérivée est le taux de variation instantané : elle dit à quelle vitesse la distance change à cet instant, en m par s.',
    'calc.diff.rate.step.meaning-rate.tank':
      'La dérivée est le taux de variation instantané : elle dit combien de litres par minute arrivent à cet instant.',
    'calc.diff.rate.step.meaning-rate.temperature':
      'La dérivée est le taux de variation instantané : elle dit de combien de °C par heure la température monte à cet instant.',
    'calc.diff.rate.hint.secant':
      'Taux de variation moyen = (valeur finale − valeur initiale) divisé par (fin − début).',
    'calc.diff.rate.hint.order':
      'Garde le même ordre en haut et en bas : d’abord la valeur la plus tardive.',
    'calc.diff.rate.hint.insert-h': 'Remplace x par a + h dans f et développe la parenthèse.',
    'calc.diff.rate.hint.divide-h':
      'Après la soustraction, chaque terme contient h. Simplifie par h.',
    'calc.diff.rate.hint.limit': 'Simplifie d’abord le quotient. Pose ensuite h = 0.',
    'calc.diff.rate.hint.small': 'Calcule f(a + h) et f(a) exactement, sans arrondir.',
    'calc.diff.rate.hint.divide-small':
      'Divise la différence par h. Diviser par 0,1 revient à multiplier par 10.',
    'calc.diff.rate.hint.meaning':
      'La dérivée est un taux de variation instantané, ni une valeur de la fonction ni une moyenne.',
    'calc.diff.rate.hint.meaning-unit':
      'Fais attention à l’unité : un taux de variation a une unité comme m/s ou litres par minute.',
    'calc.diff.rate.feedback.no-division':
      'Ce n’est que la variation des valeurs. Le taux de variation est la variation par unité : divise encore par la longueur de l’intervalle.',
    'calc.diff.rate.feedback.no-division-h':
      'Tu n’as pas encore divisé par h. Le taux d’accroissement est la différence divisée par h.',
    'calc.diff.rate.feedback.reversed':
      'Le signe n’est pas correct. Garde le même ordre en haut et en bas : d’abord la valeur la plus tardive, puis la plus précoce.',
    'calc.diff.rate.feedback.average':
      'C’est la moyenne des deux valeurs de la fonction. Le taux de variation est une pente : différence des valeurs divisée par différence des x.',
    'calc.diff.rate.lesson.secant':
      'Entre deux points d’une courbe, tu remplaces la courbe par une droite, la sécante. Sa pente (f(b) − f(a)) / (b − a) est le taux de variation moyen.',
    'calc.diff.rate.lesson.zoom':
      'Rapproche b de plus en plus de a : b = a + h avec un petit h. La pente de la sécante se stabilise autour d’un nombre. Ce nombre est la pente en a, la dérivée f′(a).',
    'calc.diff.rate.lesson.average-speed':
      'Distance divisée par temps, c’est la vitesse moyenne. Elle ne dit pas à quelle vitesse tu roules à un instant précis.',
    'calc.diff.rate.lesson.speedometer':
      'Le compteur indique la vitesse à cet instant : la vitesse moyenne sur un temps de plus en plus court. La dérivée de la distance par rapport au temps est la vitesse.',
    'calc.diff.rate.lesson.practice': 'À toi.',
    'calc.diff.power.prompt.term': 'Dérive : {f}',
    'calc.diff.power.prompt.value': 'On donne {f}. Calcule {at}.',
    'calc.diff.power.step.rewrite': 'Écris les racines et les fractions comme des puissances :',
    'calc.diff.power.step.rule':
      'Règle de la puissance : l’exposant passe devant comme facteur, le nouvel exposant est plus petit de 1.',
    'calc.diff.power.step.constant': 'Un terme constant a une pente de 0 et disparaît.',
    'calc.diff.power.step.collect': 'Calcule les facteurs :',
    'calc.diff.power.step.back': 'Calcule et écris à nouveau avec des racines et des fractions :',
    'calc.diff.power.step.insert': 'Remplace maintenant x par {a} dans la dérivée :',
    'calc.diff.power.hint.first-derive': 'Dérive d’abord, puis remplace par le nombre.',
    'calc.diff.power.hint.insert': 'Remplace par le nombre dans f′(x), pas dans f(x).',
    'calc.diff.power.hint.rewrite':
      'Écris d’abord comme une puissance : √x = x^(1/2) et 1/x³ = x^(−3).',
    'calc.diff.power.hint.rule': 'Règle de la puissance : la dérivée de xⁿ est n · xⁿ⁻¹.',
    'calc.diff.power.hint.terms':
      'Dérive chaque terme séparément. Un facteur devant x reste en place.',
    'calc.diff.power.feedback.exponent-kept':
      'L’exposant doit diminuer de 1 : l’exposant {n} devient {n1}.',
    'calc.diff.power.feedback.factor-forgotten':
      'L’exposant {n} passe devant comme facteur. Tu as oublié ce facteur.',
    'calc.diff.power.feedback.constant-kept':
      'Un terme constant ne change pas. Sa pente est 0, il disparaît quand on dérive.',
    'calc.diff.power.feedback.exponent-up': 'Un exposant négatif aussi diminue de 1 : {e}.',
    'calc.diff.power.feedback.root-exponent': 'L’exposant diminue de 1, il n’augmente pas : {e}.',
    'calc.diff.power.lesson.rule':
      'Règle de la puissance : la dérivée de xⁿ est n · xⁿ⁻¹. L’exposant passe devant, puis il diminue de 1. Les facteurs restent, les sommes se dérivent terme par terme.',
    'calc.diff.power.lesson.rewrite':
      'Les racines et les fractions s’écrivent d’abord comme des puissances : √x = x^(1/2), 1/x = x^(−1), 1/x³ = x^(−3). Ensuite, la même règle s’applique.',
    'calc.diff.power.lesson.practice': 'À toi.',
    'calc.diff.tangent.sp.point': 'Point avec x égal à {x} et y égal à {y}',
    'calc.diff.tangent.prompt.slope':
      'On donne {f}. Quelle est la pente m de la tangente en x = {a} ?',
    'calc.diff.tangent.prompt.intercept':
      'On donne {f}. La tangente en x = {a} a pour équation y = m · x + q. Détermine q.',
    'calc.diff.tangent.details.intercept':
      'Détermine d’abord f(a) et m = f′(a). La tangente passe par le point (a | f(a)), donc f(a) = m · a + q.',
    'calc.diff.tangent.prompt.line':
      'On donne {f}. Détermine l’équation de la tangente au point {p}.',
    'calc.diff.tangent.prompt.zero':
      'On donne {f}. Où la tangente en x = {a} coupe-t-elle l’axe des x ?',
    'calc.diff.tangent.step.value': 'Calcule la valeur de la fonction en {a} :',
    'calc.diff.tangent.step.derivative': 'Dérive :',
    'calc.diff.tangent.step.slope': 'La pente de la tangente est la dérivée en {a} :',
    'calc.diff.tangent.step.intercept':
      'La tangente passe par le point, donc f(a) = m · a + q. Résous par rapport à q :',
    'calc.diff.tangent.step.line': 'Remplace m et q :',
    'calc.diff.tangent.step.check':
      'Vérification : remplace x = {a} dans la tangente. Tu obtiens {fa}, comme pour f.',
    'calc.diff.tangent.step.zero': 'Pose y = 0 et résous par rapport à x :',
    'calc.diff.tangent.hint.slope': 'La pente de la tangente est f′(a), la dérivée en a.',
    'calc.diff.tangent.hint.derive-first': 'Dérive f, puis remplace a.',
    'calc.diff.tangent.hint.point': 'La tangente et f ont la même valeur f(a) en x = a.',
    'calc.diff.tangent.hint.intercept': 'De f(a) = m · a + q, on tire q = f(a) − m · a.',
    'calc.diff.tangent.hint.three-steps':
      'Trois étapes : f(a), puis m = f′(a), puis q = f(a) − m · a.',
    'calc.diff.tangent.hint.zero': 'La tangente coupe l’axe des x là où m · x + q = 0.',
    'calc.diff.tangent.feedback.slope-is-value':
      'Tu as pris la valeur de la fonction {fa} comme pente. La pente est la dérivée : m = {m}.',
    'calc.diff.tangent.feedback.q-is-value':
      'q est la valeur de la tangente en x = 0, pas en x = {a}. Calcule q = f(a) − m · a.',
    'calc.diff.tangent.feedback.no-intercept':
      'La tangente doit passer par le point avec x = {a} et y = {fa}. Pour cela, il manque encore le terme q.',
    'calc.diff.tangent.feedback.point-form-no-value':
      'En x = {a}, la tangente doit avoir la valeur {fa}. Il faut encore ajouter + f(a) à m · (x − a).',
    'calc.diff.tangent.lesson.idea':
      'La tangente touche la courbe en un point et y a la même pente. Sa pente est la dérivée m = f′(a).',
    'calc.diff.tangent.lesson.steps':
      'Trois étapes : calcule f(a). Calcule m = f′(a). Puis q = f(a) − m · a. La tangente est y = m · x + q. Vérification : en x = a, elle donne f(a).',
    'calc.diff.tangent.lesson.practice': 'À toi.',
    'calc.diff.functions.prompt.term': 'Dérive (x en radians) : {f}',
    'calc.diff.functions.prompt.value':
      'On donne {f}, x en radians. Calcule {at}.{exact, select, yes {} other { Arrondis à deux décimales.}}',
    'calc.diff.functions.step.rule.sin': 'La dérivée de sin x est cos x.',
    'calc.diff.functions.step.rule.cos': 'La dérivée de cos x est −sin x.',
    'calc.diff.functions.step.rule.exp': 'La dérivée de eˣ est eˣ elle-même.',
    'calc.diff.functions.step.rule.ln': 'La dérivée de ln x est 1/x.',
    'calc.diff.functions.step.rule.pow': 'Règle de la puissance : la dérivée de xⁿ est n · xⁿ⁻¹.',
    'calc.diff.functions.step.rule.const': 'Un terme constant disparaît.',
    'calc.diff.functions.step.result': 'Les facteurs restent. Dérive terme par terme :',
    'calc.diff.functions.step.derive': 'Dérive d’abord. Les facteurs restent :',
    'calc.diff.functions.step.insert': 'Remplace x par {a} :',
    'calc.diff.functions.hint.first-derive': 'Dérive d’abord, puis remplace par le nombre.',
    'calc.diff.functions.hint.radians':
      'Calcule en radians : sin 0 = 0, cos 0 = 1, sin(π/2) = 1, cos π = −1.',
    'calc.diff.functions.hint.table':
      'sin devient cos, cos devient −sin, eˣ reste eˣ, ln x devient 1/x.',
    'calc.diff.functions.hint.factors': 'Un facteur devant la fonction reste en place.',
    'calc.diff.functions.feedback.cos-sign':
      'Attention au signe : la dérivée de cos x est −sin x. Juste après x = 0, cos diminue, la pente y est négative.',
    'calc.diff.functions.feedback.exp-power-rule':
      'Dans eˣ, x est dans l’exposant. La règle de la puissance ne s’applique pas ici : la dérivée de eˣ est eˣ.',
    'calc.diff.functions.feedback.ln-as-exp':
      'Seule eˣ est sa propre dérivée. La dérivée de ln x est 1/x.',
    'calc.diff.functions.lesson.table':
      'Quatre nouvelles dérivées : sin x devient cos x, cos x devient −sin x, eˣ reste eˣ, ln x devient 1/x. Pour sin et cos, tu calcules en radians.',
    'calc.diff.functions.lesson.why-e':
      'Le nombre e ≈ 2,718 est la base pour laquelle la courbe bˣ a exactement la pente 1 au point (0 | 1). C’est pourquoi eˣ est sa propre dérivée.',
    'calc.diff.functions.lesson.practice': 'À toi.',
    'calc.diff.rules.prompt.parts': 'On donne {f}. Quelle description convient ?',
    'calc.diff.rules.option.parts': 'fonction extérieure {outer}, fonction intérieure {inner}',
    'calc.diff.rules.option.product': 'un produit de {a} et {b}',
    'calc.diff.rules.prompt.term': 'Dérive : {f}',
    'calc.diff.rules.prompt.value':
      'On donne {f}. Calcule {at}.{exact, select, yes {} other { Arrondis à deux décimales.}}',
    'calc.diff.rules.step.last':
      'Que calcules-tu en dernier ? Tu calcules d’abord {g}. Ensuite, tu appliques la fonction extérieure.',
    'calc.diff.rules.step.parts': 'Fonction extérieure : {outer}. Fonction intérieure : {inner}.',
    'calc.diff.rules.step.outer':
      'Dérive la fonction extérieure et remplace u par la fonction intérieure :',
    'calc.diff.rules.step.inner': 'Dérive la fonction intérieure :',
    'calc.diff.rules.step.chain-multiply':
      'Dérivée d’une composée : dérivée extérieure fois dérivée intérieure.',
    'calc.diff.rules.step.uv': 'Les deux parties : {u} et {v}.',
    'calc.diff.rules.step.uv-prime': 'Leurs dérivées : {u} et {v}.',
    'calc.diff.rules.step.product-rule': 'Règle du produit :',
    'calc.diff.rules.step.quotient-rule': 'Règle du quotient :',
    'calc.diff.rules.step.result': 'Remplace et simplifie :',
    'calc.diff.rules.step.v-chain':
      'Tu dérives v avec la dérivée d’une composée. La dérivée intérieure est {k} : {v}.',
    'calc.diff.rules.step.value-rule.xexp': 'Règle du produit, puis mets eˣ en évidence :',
    'calc.diff.rules.step.value-rule.linpow':
      'Dérivée d’une composée : dérivée extérieure fois dérivée intérieure.',
    'calc.diff.rules.step.value-rule.xln': 'Règle du produit avec u = x et v = ln x :',
    'calc.diff.rules.step.insert': 'Remplace x par {a} :',
    'calc.diff.rules.hint.last':
      'Demande-toi : que calcules-tu en dernier quand tu remplaces x par un nombre ?',
    'calc.diff.rules.hint.inside':
      'La fonction intérieure est l’expression qui se trouve dans la fonction extérieure.',
    'calc.diff.rules.hint.product': 'Règle du produit : (u · v)′ = u′ · v + u · v′.',
    'calc.diff.rules.hint.uv': 'Écris d’abord u, v, u′ et v′ séparément.',
    'calc.diff.rules.hint.chain':
      'Dérivée d’une composée : dérivée extérieure fois dérivée intérieure.',
    'calc.diff.rules.hint.inner': 'N’oublie pas la dérivée intérieure.',
    'calc.diff.rules.hint.quotient': 'Règle du quotient : (u / v)′ = (u′ · v − u · v′) / v².',
    'calc.diff.rules.hint.which-rule':
      'De quelle règle as-tu besoin en premier : un produit ou une composée ?',
    'calc.diff.rules.feedback.product-factorwise':
      'Dans un produit, un seul facteur change à la fois : u′ · v + u · v′, pas u′ · v′.',
    'calc.diff.rules.feedback.quotient-factorwise':
      'Un quotient ne se dérive pas terme à terme. Utilise la règle du quotient.',
    'calc.diff.rules.feedback.quotient-sign':
      'L’ordre au numérateur n’est pas correct : d’abord u′ · v, puis moins u · v′.',
    'calc.diff.rules.feedback.quotient-no-square': 'Au dénominateur, il y a v², pas v.',
    'calc.diff.rules.feedback.chain-outer-only':
      'La dérivée intérieure manque. Multiplie encore la dérivée extérieure par la dérivée de la fonction intérieure.',
    'calc.diff.rules.lesson.product':
      'Règle du produit : (u · v)′ = u′ · v + u · v′. Un seul facteur change à la fois.',
    'calc.diff.rules.lesson.chain':
      'Dérivée d’une composée : épluche de l’extérieur vers l’intérieur. La dérivée est dérivée extérieure fois dérivée intérieure. Demande-toi : que calcules-tu en dernier ? C’est la fonction extérieure.',
    'calc.diff.rules.lesson.quotient':
      'Règle du quotient : (u / v)′ = (u′ · v − u · v′) / v². Souvent, c’est plus simple : écris d’abord la fraction comme une somme de puissances.',
    'calc.diff.rules.lesson.practice': 'À toi.',
    'calc.derivative.summary.h-rate': 'De la sécante à la tangente',
    'calc.derivative.summary.rate':
      'Le taux de variation moyen entre a et b est la pente de la sécante.',
    'calc.derivative.summary.limit':
      'La dérivée est la limite du taux d’accroissement : la pente de la tangente et le taux de variation instantané.',
    'calc.derivative.summary.h-power': 'Règle de la puissance et tangente',
    'calc.derivative.summary.power':
      'Règle de la puissance. Écrire d’abord les racines et les fractions comme des puissances. Les facteurs restent, les sommes se dérivent terme par terme, les constantes disparaissent.',
    'calc.derivative.summary.tangent': 'Tangente en a : pente m = f′(a), puis q = f(a) − m · a.',
    'calc.derivative.summary.h-rules': 'Autres fonctions et règles',
    'calc.derivative.summary.functions': 'Les dérivées de sin, cos (en radians), eˣ et ln x.',
    'calc.derivative.summary.rules':
      'Règles du produit, du quotient et de la composée. Composée : dérivée extérieure fois dérivée intérieure.',
    'calc.derivative.summary.word.derivative': 'dérivée',
    'calc.derivative.summary.word.derivative.meaning':
      'La pente d’une fonction en un point : f′(a).',
    'calc.derivative.summary.word.quotient': 'taux d’accroissement',
    'calc.derivative.summary.word.quotient.meaning':
      '(f(a + h) − f(a)) / h, la pente de la sécante.',
    'calc.derivative.summary.word.secant': 'sécante',
    'calc.derivative.summary.word.secant.meaning':
      'La droite passant par deux points d’une courbe.',
    'calc.derivative.summary.word.tangent': 'tangente',
    'calc.derivative.summary.word.tangent.meaning':
      'La droite qui touche la courbe en un point et y a la même pente.',
    'calc.derivative.summary.word.power': 'règle de la puissance',
    'calc.derivative.summary.word.power.meaning': 'La dérivée de xⁿ est n · xⁿ⁻¹.',
    'calc.derivative.summary.word.product': 'règle du produit',
    'calc.derivative.summary.word.product.meaning': '(u · v)′ = u′ · v + u · v′.',
    'calc.derivative.summary.word.chain': 'dérivée d’une composée',
    'calc.derivative.summary.word.chain.meaning': 'Dérivée extérieure fois dérivée intérieure.',
    'calc.derivative.summary.word.outer': 'fonction extérieure et intérieure',
    'calc.derivative.summary.word.outer.meaning':
      'Dans sin(3x), sin est la fonction extérieure et 3x la fonction intérieure.',
    'calc.derivative.use.car.who': 'Une automobiliste',
    'calc.derivative.use.car.said':
      'Après 10 minutes, elle a parcouru 12 km, après 25 minutes 30 km. Sur ce tronçon, elle a roulé en moyenne 18 km en 15 minutes, soit 72 km/h. Le compteur, lui, indique la vitesse à cet instant : la dérivée de la distance par rapport au temps.',
    'calc.derivative.use.gradient.who': 'Un cycliste au col',
    'calc.derivative.use.gradient.said':
      'Un panneau indique 8 % de pente : 8 m de plus en altitude sur 100 m. C’est la pente de la tangente au profil de la route à cet endroit. Plus haut, la route peut être plus raide ou plus plate.',
    'calc.derivative.use.slide.who': 'Une polymécanicienne en formation',
    'calc.derivative.use.slide.said':
      'Un chariot sur un rail démarre à l’arrêt. Sa distance est s(t) = 0,5 · t² en mètres après t secondes. La dérivée s′(t) = t est sa vitesse : après 4 s, elle est de 4 m/s.',
    'calc.derivative.use.slide.time': 'Temps t en s',
    'calc.derivative.use.slide.position': 'Distance s(t)',
    'calc.derivative.use.slide.speed': 'Vitesse s′(t)',
    'calc.derivative.use.marginal.who': 'Un employé de commerce en formation',
    'calc.derivative.use.marginal.said':
      'Une entreprise calcule avec les coûts K(x) = 0,02x² + 5x + 800 francs pour x pièces (un exemple). La dérivée K′(x) s’appelle coût marginal : c’est à peu près ce que coûte une pièce de plus. À 100 pièces, cela fait 9 francs.',
    'calc.derivative.use.marginal.units': 'Nombre de pièces x',
    'calc.derivative.use.marginal.cost': 'Coûts K(x)',
    'calc.derivative.use.marginal.rate': 'Coût marginal K′(x)',
    'calc.derivative.use.later.who': 'Une étudiante en physique',
    'calc.derivative.use.later.said':
      'La dérivée est un outil pour beaucoup de choses à venir : vitesse et accélération en physique, maxima et minima de courbes, équations différentielles. Qui la maîtrise bien a la vie plus facile en physique et en technique.',
  },
  'it-CH': {
    'calc.derivative.sp.prime': '{f} primo di {at}',
    'calc.diff.rate.prompt.table.bike':
      'Una ciclista parte. La tabella mostra quanta strada ha percorso. Qual è la sua velocità media tra {t1} s e {t2} s?',
    'calc.diff.rate.prompt.table.tank':
      'Un serbatoio viene riempito d’acqua. La tabella mostra quanta acqua c’è nel serbatoio. In media, quanti litri al minuto affluiscono tra il minuto {t1} e il minuto {t2}?',
    'calc.diff.rate.table.bike.x': 't in s',
    'calc.diff.rate.table.bike.y': 's in m',
    'calc.diff.rate.table.tank.x': 't in min',
    'calc.diff.rate.table.tank.y': 'V in l',
    'calc.diff.rate.prompt.term':
      'È data {f}. Calcola il tasso di variazione medio di f tra x = {a} e x = {b}.',
    'calc.diff.rate.prompt.quotient':
      'È data {f}. Semplifica il rapporto incrementale nel punto a = {a} in un’espressione in h.',
    'calc.diff.rate.details.quotient':
      'Sostituisci a + h in f, sottrai f(a) e semplifica per h. Nel risultato compare ancora h.',
    'calc.diff.rate.prompt.limit':
      'È data {f}. Determina la derivata nel punto {a} come limite del rapporto incrementale per h → 0.',
    'calc.diff.rate.prompt.small':
      'È data {f}. Calcola il rapporto incrementale (f(a + h) − f(a)) / h per a = {a} e h = {h}.',
    'calc.diff.rate.prompt.meaning.position':
      'Un carrello corre su una rotaia. s(t) è la sua distanza in m dopo t secondi. Vale {d}. Che cosa significa?',
    'calc.diff.rate.prompt.meaning.tank':
      'Un serbatoio viene riempito. V(t) è l’acqua nel serbatoio in litri dopo t minuti. Vale {d}. Che cosa significa?',
    'calc.diff.rate.prompt.meaning.temperature':
      'T(t) è la temperatura in °C, t ore dopo l’alba. Vale {d}. Che cosa significa?',
    'calc.diff.rate.option.position':
      '{o, select, rate {Dopo {at} s il carrello corre in quell’istante a {m} m/s.} value {Dopo {at} s il carrello è a {m} m dalla partenza.} average {Nei primi {at} s il carrello corre in media a {m} m/s.} other {Dopo {m} s il carrello corre in quell’istante a {at} m/s.}}',
    'calc.diff.rate.option.tank':
      '{o, select, rate {Dopo {at} min affluiscono in quell’istante {m} litri al minuto.} value {Dopo {at} min nel serbatoio ci sono {m} litri.} average {Nei primi {at} min affluiscono in media {m} litri al minuto.} other {Dopo {m} min affluiscono in quell’istante {at} litri al minuto.}}',
    'calc.diff.rate.option.temperature':
      '{o, select, rate {Dopo {at} h la temperatura sale in quell’istante di {m} °C all’ora.} value {Dopo {at} h ci sono {m} °C.} average {Nelle prime {at} h la temperatura sale in media di {m} °C all’ora.} other {Dopo {m} h la temperatura sale in quell’istante di {at} °C all’ora.}}',
    'calc.diff.rate.step.table-rule.bike':
      'Velocità media = variazione della distanza diviso variazione del tempo.',
    'calc.diff.rate.step.table-rule.tank':
      'Afflusso medio = variazione della quantità d’acqua diviso variazione del tempo.',
    'calc.diff.rate.step.table-calc': 'Calcola con i valori della tabella:',
    'calc.diff.rate.step.table-result.bike': 'Tra {t1} s e {t2} s va in media a {r} m/s.',
    'calc.diff.rate.step.table-result.tank':
      'Tra il minuto {t1} e il minuto {t2} affluiscono in media {r} litri al minuto.',
    'calc.diff.rate.step.values': 'Calcola i valori della funzione nei due punti:',
    'calc.diff.rate.step.secant':
      'Dividi la variazione dei valori per la variazione di x. È la pendenza della secante:',
    'calc.diff.rate.step.insert-h': 'Sostituisci x con {a} + h e sviluppa:',
    'calc.diff.rate.step.subtract': 'Sottrai il valore {fa}. Restano i termini con h:',
    'calc.diff.rate.step.divide-h': 'Dividi per h:',
    'calc.diff.rate.step.limit': 'Per h → 0 il termine con h scompare. Il limite è la derivata:',
    'calc.diff.rate.step.small-values': 'Calcola esattamente i due valori della funzione:',
    'calc.diff.rate.step.small-divide': 'Dividi la loro differenza per h:',
    'calc.diff.rate.step.small-near':
      'Il rapporto incrementale è {r}. Quanto più piccolo è h, tanto più si avvicina a {slope}, la pendenza della tangente.',
    'calc.diff.rate.step.meaning-rate.position':
      'La derivata è il tasso di variazione istantaneo: dice quanto velocemente cambia la distanza in quell’istante, in m al s.',
    'calc.diff.rate.step.meaning-rate.tank':
      'La derivata è il tasso di variazione istantaneo: dice quanti litri al minuto affluiscono in quell’istante.',
    'calc.diff.rate.step.meaning-rate.temperature':
      'La derivata è il tasso di variazione istantaneo: dice di quanti °C all’ora sale la temperatura in quell’istante.',
    'calc.diff.rate.hint.secant':
      'Tasso di variazione medio = (valore finale − valore iniziale) diviso (fine − inizio).',
    'calc.diff.rate.hint.order': 'Sopra e sotto usa lo stesso ordine: prima il valore successivo.',
    'calc.diff.rate.hint.insert-h': 'Sostituisci a + h in f e sviluppa la parentesi.',
    'calc.diff.rate.hint.divide-h': 'Dopo la sottrazione ogni termine ha un h. Semplifica per h.',
    'calc.diff.rate.hint.limit': 'Semplifica prima il quoziente. Poi poni h = 0.',
    'calc.diff.rate.hint.small': 'Calcola f(a + h) e f(a) esattamente, senza arrotondare.',
    'calc.diff.rate.hint.divide-small':
      'Dividi la differenza per h. Dividere per 0,1 significa moltiplicare per 10.',
    'calc.diff.rate.hint.meaning':
      'La derivata è un tasso di variazione istantaneo, non un valore della funzione e non una media.',
    'calc.diff.rate.hint.meaning-unit':
      'Fai attenzione all’unità: un tasso di variazione ha un’unità come m/s o litri al minuto.',
    'calc.diff.rate.feedback.no-division':
      'Questa è solo la variazione dei valori. Il tasso di variazione è la variazione per unità: dividi ancora per la lunghezza dell’intervallo.',
    'calc.diff.rate.feedback.no-division-h':
      'Non hai ancora diviso per h. Il rapporto incrementale è la differenza divisa per h.',
    'calc.diff.rate.feedback.reversed':
      'Il segno non è corretto. Sopra e sotto usa lo stesso ordine: prima il valore successivo, poi quello precedente.',
    'calc.diff.rate.feedback.average':
      'Questa è la media dei due valori della funzione. Il tasso di variazione è una pendenza: differenza dei valori diviso differenza delle x.',
    'calc.diff.rate.lesson.secant':
      'Tra due punti di una curva sostituisci la curva con una retta, la secante. La sua pendenza (f(b) − f(a)) / (b − a) è il tasso di variazione medio.',
    'calc.diff.rate.lesson.zoom':
      'Avvicina b sempre più ad a: b = a + h con h piccolo. La pendenza della secante si stabilizza intorno a un numero. Questo numero è la pendenza nel punto a, la derivata f′(a).',
    'calc.diff.rate.lesson.average-speed':
      'Distanza diviso tempo è la velocità media. Non dice quanto vai veloce in un momento preciso.',
    'calc.diff.rate.lesson.speedometer':
      'Il tachimetro mostra la velocità nell’istante: la velocità media su un tempo sempre più breve. La derivata della distanza rispetto al tempo è la velocità.',
    'calc.diff.rate.lesson.practice': 'Ora tocca a te.',
    'calc.diff.power.prompt.term': 'Deriva: {f}',
    'calc.diff.power.prompt.value': 'È data {f}. Calcola {at}.',
    'calc.diff.power.step.rewrite': 'Scrivi radici e frazioni come potenze:',
    'calc.diff.power.step.rule':
      'Regola della potenza: l’esponente passa davanti come fattore, il nuovo esponente è più piccolo di 1.',
    'calc.diff.power.step.constant': 'Un addendo costante ha pendenza 0 e scompare.',
    'calc.diff.power.step.collect': 'Calcola i fattori:',
    'calc.diff.power.step.back': 'Calcola e scrivi di nuovo con radici e frazioni:',
    'calc.diff.power.step.insert': 'Ora sostituisci x = {a} nella derivata:',
    'calc.diff.power.hint.first-derive': 'Deriva prima e poi sostituisci il numero.',
    'calc.diff.power.hint.insert': 'Sostituisci il numero in f′(x), non in f(x).',
    'calc.diff.power.hint.rewrite': 'Scrivi prima come potenza: √x = x^(1/2) e 1/x³ = x^(−3).',
    'calc.diff.power.hint.rule': 'Regola della potenza: la derivata di xⁿ è n · xⁿ⁻¹.',
    'calc.diff.power.hint.terms':
      'Deriva ogni addendo separatamente. Un fattore davanti a x resta.',
    'calc.diff.power.feedback.exponent-kept':
      'L’esponente deve diminuire di 1: dall’esponente {n} si passa a {n1}.',
    'calc.diff.power.feedback.factor-forgotten':
      'L’esponente {n} passa davanti come fattore. Hai dimenticato questo fattore.',
    'calc.diff.power.feedback.constant-kept':
      'Un addendo costante non cambia. La sua pendenza è 0, nella derivata scompare.',
    'calc.diff.power.feedback.exponent-up': 'Anche un esponente negativo diminuisce di 1: {e}.',
    'calc.diff.power.feedback.root-exponent': 'L’esponente diminuisce di 1, non aumenta: {e}.',
    'calc.diff.power.lesson.rule':
      'Regola della potenza: la derivata di xⁿ è n · xⁿ⁻¹. L’esponente passa davanti, poi diminuisce di 1. I fattori restano, le somme si derivano addendo per addendo.',
    'calc.diff.power.lesson.rewrite':
      'Radici e frazioni si scrivono prima come potenze: √x = x^(1/2), 1/x = x^(−1), 1/x³ = x^(−3). Poi vale la stessa regola.',
    'calc.diff.power.lesson.practice': 'Ora tocca a te.',
    'calc.diff.tangent.sp.point': 'Punto con x uguale a {x} e y uguale a {y}',
    'calc.diff.tangent.prompt.slope':
      'È data {f}. Qual è la pendenza m della tangente nel punto x = {a}?',
    'calc.diff.tangent.prompt.intercept':
      'È data {f}. La tangente nel punto x = {a} ha l’equazione y = m · x + q. Determina q.',
    'calc.diff.tangent.details.intercept':
      'Determina prima f(a) e m = f′(a). La tangente passa per il punto (a | f(a)), quindi vale f(a) = m · a + q.',
    'calc.diff.tangent.prompt.line':
      'È data {f}. Determina l’equazione della tangente nel punto {p}.',
    'calc.diff.tangent.prompt.zero':
      'È data {f}. Dove la tangente nel punto x = {a} taglia l’asse x?',
    'calc.diff.tangent.step.value': 'Calcola il valore della funzione nel punto {a}:',
    'calc.diff.tangent.step.derivative': 'Deriva:',
    'calc.diff.tangent.step.slope': 'La pendenza della tangente è la derivata nel punto {a}:',
    'calc.diff.tangent.step.intercept':
      'La tangente passa per il punto, quindi vale f(a) = m · a + q. Risolvi rispetto a q:',
    'calc.diff.tangent.step.line': 'Sostituisci m e q:',
    'calc.diff.tangent.step.check':
      'Verifica: sostituisci x = {a} nella tangente. Esce {fa}, come per f.',
    'calc.diff.tangent.step.zero': 'Poni y = 0 e risolvi rispetto a x:',
    'calc.diff.tangent.hint.slope': 'La pendenza della tangente è f′(a), la derivata nel punto a.',
    'calc.diff.tangent.hint.derive-first': 'Deriva f e poi sostituisci a.',
    'calc.diff.tangent.hint.point': 'La tangente e f hanno in x = a lo stesso valore f(a).',
    'calc.diff.tangent.hint.intercept': 'Da f(a) = m · a + q segue q = f(a) − m · a.',
    'calc.diff.tangent.hint.three-steps': 'Tre passi: f(a), poi m = f′(a), poi q = f(a) − m · a.',
    'calc.diff.tangent.hint.zero': 'La tangente taglia l’asse x dove m · x + q = 0.',
    'calc.diff.tangent.feedback.slope-is-value':
      'Hai preso il valore della funzione {fa} come pendenza. La pendenza è la derivata: m = {m}.',
    'calc.diff.tangent.feedback.q-is-value':
      'q è il valore della tangente in x = 0, non in x = {a}. Calcola q = f(a) − m · a.',
    'calc.diff.tangent.feedback.no-intercept':
      'La tangente deve passare per il punto con x = {a} e y = {fa}. Per questo manca ancora l’addendo q.',
    'calc.diff.tangent.feedback.point-form-no-value':
      'In x = {a} la tangente deve avere il valore {fa}. A m · (x − a) manca ancora + f(a).',
    'calc.diff.tangent.lesson.idea':
      'La tangente tocca la curva in un punto e lì ha la stessa pendenza. La sua pendenza è la derivata m = f′(a).',
    'calc.diff.tangent.lesson.steps':
      'Tre passi: calcola f(a). Calcola m = f′(a). Poi q = f(a) − m · a. La tangente è y = m · x + q. Verifica: in x = a dà f(a).',
    'calc.diff.tangent.lesson.practice': 'Ora tocca a te.',
    'calc.diff.functions.prompt.term': 'Deriva (x in radianti): {f}',
    'calc.diff.functions.prompt.value':
      'È data {f}, x in radianti. Calcola {at}.{exact, select, yes {} other { Arrotonda a due decimali.}}',
    'calc.diff.functions.step.rule.sin': 'La derivata di sin x è cos x.',
    'calc.diff.functions.step.rule.cos': 'La derivata di cos x è −sin x.',
    'calc.diff.functions.step.rule.exp': 'La derivata di eˣ è eˣ stessa.',
    'calc.diff.functions.step.rule.ln': 'La derivata di ln x è 1/x.',
    'calc.diff.functions.step.rule.pow': 'Regola della potenza: la derivata di xⁿ è n · xⁿ⁻¹.',
    'calc.diff.functions.step.rule.const': 'Un addendo costante scompare.',
    'calc.diff.functions.step.result': 'I fattori restano. Deriva addendo per addendo:',
    'calc.diff.functions.step.derive': 'Deriva prima. I fattori restano:',
    'calc.diff.functions.step.insert': 'Sostituisci x = {a}:',
    'calc.diff.functions.hint.first-derive': 'Deriva prima e poi sostituisci il numero.',
    'calc.diff.functions.hint.radians':
      'Calcola in radianti: sin 0 = 0, cos 0 = 1, sin(π/2) = 1, cos π = −1.',
    'calc.diff.functions.hint.table':
      'sin diventa cos, cos diventa −sin, eˣ resta eˣ, ln x diventa 1/x.',
    'calc.diff.functions.hint.factors': 'Un fattore davanti alla funzione resta.',
    'calc.diff.functions.feedback.cos-sign':
      'Attenzione al segno: la derivata di cos x è −sin x. Subito dopo x = 0 cos scende, la pendenza lì è negativa.',
    'calc.diff.functions.feedback.exp-power-rule':
      'In eˣ la x sta nell’esponente. La regola della potenza qui non vale: la derivata di eˣ è eˣ.',
    'calc.diff.functions.feedback.ln-as-exp':
      'Solo eˣ è la propria derivata. La derivata di ln x è 1/x.',
    'calc.diff.functions.lesson.table':
      'Quattro nuove derivate: sin x diventa cos x, cos x diventa −sin x, eˣ resta eˣ, ln x diventa 1/x. Per sin e cos calcoli in radianti.',
    'calc.diff.functions.lesson.why-e':
      'Il numero e ≈ 2,718 è la base per cui la curva bˣ ha esattamente pendenza 1 nel punto (0 | 1). Per questo eˣ è la propria derivata.',
    'calc.diff.functions.lesson.practice': 'Ora tocca a te.',
    'calc.diff.rules.prompt.parts': 'È data {f}. Quale descrizione è corretta?',
    'calc.diff.rules.option.parts': 'funzione esterna {outer}, funzione interna {inner}',
    'calc.diff.rules.option.product': 'un prodotto di {a} e {b}',
    'calc.diff.rules.prompt.term': 'Deriva: {f}',
    'calc.diff.rules.prompt.value':
      'È data {f}. Calcola {at}.{exact, select, yes {} other { Arrotonda a due decimali.}}',
    'calc.diff.rules.step.last':
      'Che cosa calcoli per ultimo? Prima calcoli {g}. Poi applichi la funzione esterna.',
    'calc.diff.rules.step.parts': 'Funzione esterna: {outer}. Funzione interna: {inner}.',
    'calc.diff.rules.step.outer':
      'Deriva la funzione esterna e sostituisci u con la funzione interna:',
    'calc.diff.rules.step.inner': 'Deriva la funzione interna:',
    'calc.diff.rules.step.chain-multiply':
      'Derivata della funzione composta: derivata esterna per derivata interna.',
    'calc.diff.rules.step.uv': 'Le due parti: {u} e {v}.',
    'calc.diff.rules.step.uv-prime': 'Le loro derivate: {u} e {v}.',
    'calc.diff.rules.step.product-rule': 'Regola del prodotto:',
    'calc.diff.rules.step.quotient-rule': 'Regola del quoziente:',
    'calc.diff.rules.step.result': 'Sostituisci e semplifica:',
    'calc.diff.rules.step.v-chain':
      'Derivi v con la regola della funzione composta. La derivata interna è {k}: {v}.',
    'calc.diff.rules.step.value-rule.xexp': 'Regola del prodotto, poi raccogli eˣ:',
    'calc.diff.rules.step.value-rule.linpow':
      'Derivata della funzione composta: derivata esterna per derivata interna.',
    'calc.diff.rules.step.value-rule.xln': 'Regola del prodotto con u = x e v = ln x:',
    'calc.diff.rules.step.insert': 'Sostituisci x = {a}:',
    'calc.diff.rules.hint.last':
      'Chiediti: che cosa calcoli per ultimo quando sostituisci un numero al posto di x?',
    'calc.diff.rules.hint.inside':
      'La funzione interna è l’espressione che sta dentro la funzione esterna.',
    'calc.diff.rules.hint.product': 'Regola del prodotto: (u · v)′ = u′ · v + u · v′.',
    'calc.diff.rules.hint.uv': 'Scrivi prima u, v, u′ e v′ separatamente.',
    'calc.diff.rules.hint.chain':
      'Derivata della funzione composta: derivata esterna per derivata interna.',
    'calc.diff.rules.hint.inner': 'Non dimenticare la derivata interna.',
    'calc.diff.rules.hint.quotient': 'Regola del quoziente: (u / v)′ = (u′ · v − u · v′) / v².',
    'calc.diff.rules.hint.which-rule':
      'Quale regola ti serve per prima: un prodotto o una composizione?',
    'calc.diff.rules.feedback.product-factorwise':
      'In un prodotto cambia sempre un solo fattore alla volta: u′ · v + u · v′, non u′ · v′.',
    'calc.diff.rules.feedback.quotient-factorwise':
      'Un quoziente non si deriva pezzo per pezzo. Usa la regola del quoziente.',
    'calc.diff.rules.feedback.quotient-sign':
      'L’ordine al numeratore non è corretto: prima u′ · v, poi meno u · v′.',
    'calc.diff.rules.feedback.quotient-no-square': 'Al denominatore c’è v², non v.',
    'calc.diff.rules.feedback.chain-outer-only':
      'Manca la derivata interna. Moltiplica ancora la derivata esterna per la derivata della funzione interna.',
    'calc.diff.rules.lesson.product':
      'Regola del prodotto: (u · v)′ = u′ · v + u · v′. Cambia sempre un solo fattore alla volta.',
    'calc.diff.rules.lesson.chain':
      'Derivata della funzione composta: sbuccia da fuori verso dentro. La derivata è derivata esterna per derivata interna. Chiediti: che cosa calcolo per ultimo? Quella è la funzione esterna.',
    'calc.diff.rules.lesson.quotient':
      'Regola del quoziente: (u / v)′ = (u′ · v − u · v′) / v². Spesso è più semplice: scrivi prima la frazione come somma di potenze.',
    'calc.diff.rules.lesson.practice': 'Ora tocca a te.',
    'calc.derivative.summary.h-rate': 'Dalla secante alla tangente',
    'calc.derivative.summary.rate':
      'Il tasso di variazione medio tra a e b è la pendenza della secante.',
    'calc.derivative.summary.limit':
      'La derivata è il limite del rapporto incrementale: la pendenza della tangente e il tasso di variazione istantaneo.',
    'calc.derivative.summary.h-power': 'Regola della potenza e tangente',
    'calc.derivative.summary.power':
      'Regola della potenza. Scrivere prima radici e frazioni come potenze. I fattori restano, le somme si derivano addendo per addendo, le costanti scompaiono.',
    'calc.derivative.summary.tangent':
      'Tangente nel punto a: pendenza m = f′(a), poi q = f(a) − m · a.',
    'calc.derivative.summary.h-rules': 'Altre funzioni e regole',
    'calc.derivative.summary.functions': 'Le derivate di sin, cos (in radianti), eˣ e ln x.',
    'calc.derivative.summary.rules':
      'Regole del prodotto, del quoziente e della funzione composta. Composta: derivata esterna per derivata interna.',
    'calc.derivative.summary.word.derivative': 'derivata',
    'calc.derivative.summary.word.derivative.meaning':
      'La pendenza di una funzione in un punto: f′(a).',
    'calc.derivative.summary.word.quotient': 'rapporto incrementale',
    'calc.derivative.summary.word.quotient.meaning':
      '(f(a + h) − f(a)) / h, la pendenza della secante.',
    'calc.derivative.summary.word.secant': 'secante',
    'calc.derivative.summary.word.secant.meaning': 'La retta per due punti di una curva.',
    'calc.derivative.summary.word.tangent': 'tangente',
    'calc.derivative.summary.word.tangent.meaning':
      'La retta che tocca la curva in un punto e lì ha la stessa pendenza.',
    'calc.derivative.summary.word.power': 'regola della potenza',
    'calc.derivative.summary.word.power.meaning': 'La derivata di xⁿ è n · xⁿ⁻¹.',
    'calc.derivative.summary.word.product': 'regola del prodotto',
    'calc.derivative.summary.word.product.meaning': '(u · v)′ = u′ · v + u · v′.',
    'calc.derivative.summary.word.chain': 'derivata della funzione composta',
    'calc.derivative.summary.word.chain.meaning': 'Derivata esterna per derivata interna.',
    'calc.derivative.summary.word.outer': 'funzione esterna e interna',
    'calc.derivative.summary.word.outer.meaning':
      'In sin(3x) sin è la funzione esterna e 3x la funzione interna.',
    'calc.derivative.use.car.who': 'Un’automobilista',
    'calc.derivative.use.car.said':
      'Dopo 10 minuti ha percorso 12 km, dopo 25 minuti 30 km. In questo tratto ha viaggiato in media 18 km in 15 minuti, cioè a 72 km/h. Il tachimetro invece mostra la velocità nell’istante: la derivata della distanza rispetto al tempo.',
    'calc.derivative.use.gradient.who': 'Un ciclista al passo',
    'calc.derivative.use.gradient.said':
      'Un cartello indica l’8 % di pendenza: 8 m più in alto su 100 m. È la pendenza della tangente al profilo della strada in quel punto. Più in alto la strada può essere più ripida o più piatta.',
    'calc.derivative.use.slide.who': 'Una polimeccanica in formazione',
    'calc.derivative.use.slide.said':
      'Un carrello su una rotaia parte da fermo. La sua distanza è s(t) = 0,5 · t² in metri dopo t secondi. La derivata s′(t) = t è la sua velocità: dopo 4 s è di 4 m/s.',
    'calc.derivative.use.slide.time': 'Tempo t in s',
    'calc.derivative.use.slide.position': 'Distanza s(t)',
    'calc.derivative.use.slide.speed': 'Velocità s′(t)',
    'calc.derivative.use.marginal.who': 'Un impiegato di commercio in formazione',
    'calc.derivative.use.marginal.said':
      'Un’azienda calcola con i costi K(x) = 0,02x² + 5x + 800 franchi per x pezzi (un esempio). La derivata K′(x) si chiama costo marginale: è circa quanto costa un pezzo in più. A 100 pezzi sono 9 franchi.',
    'calc.derivative.use.marginal.units': 'Numero di pezzi x',
    'calc.derivative.use.marginal.cost': 'Costi K(x)',
    'calc.derivative.use.marginal.rate': 'Costo marginale K′(x)',
    'calc.derivative.use.later.who': 'Una studentessa di fisica',
    'calc.derivative.use.later.said':
      'La derivata è uno strumento per molte cose che verranno: velocità e accelerazione in fisica, massimi e minimi delle curve, equazioni differenziali. Chi la padroneggia ha la strada più facile in fisica e in tecnica.',
  },
  en: {
    'calc.derivative.sp.prime': '{f} prime of {at}',
    'calc.diff.rate.prompt.table.bike':
      'A cyclist sets off. The table shows how far she has ridden. What is her average speed between {t1} s and {t2} s?',
    'calc.diff.rate.prompt.table.tank':
      'A tank is being filled with water. The table shows how much water is in the tank. On average, how many litres flow in per minute between minute {t1} and minute {t2}?',
    'calc.diff.rate.table.bike.x': 't in s',
    'calc.diff.rate.table.bike.y': 's in m',
    'calc.diff.rate.table.tank.x': 't in min',
    'calc.diff.rate.table.tank.y': 'V in l',
    'calc.diff.rate.prompt.term':
      'You have {f}. Work out the average rate of change of f between x = {a} and x = {b}.',
    'calc.diff.rate.prompt.quotient':
      'You have {f}. Simplify the difference quotient at a = {a} to a term in h.',
    'calc.diff.rate.details.quotient':
      'Put a + h into f, subtract f(a) and cancel h. The result still contains h.',
    'calc.diff.rate.prompt.limit':
      'You have {f}. Find the derivative at {a} as the limit of the difference quotient for h → 0.',
    'calc.diff.rate.prompt.small':
      'You have {f}. Work out the difference quotient (f(a + h) − f(a)) / h for a = {a} and h = {h}.',
    'calc.diff.rate.prompt.meaning.position':
      'A cart moves along a rail. s(t) is its distance in m after t seconds. You know that {d}. What does this mean?',
    'calc.diff.rate.prompt.meaning.tank':
      'A tank is being filled. V(t) is the water in the tank in litres after t minutes. You know that {d}. What does this mean?',
    'calc.diff.rate.prompt.meaning.temperature':
      'T(t) is the temperature in °C, t hours after sunrise. You know that {d}. What does this mean?',
    'calc.diff.rate.option.position':
      '{o, select, rate {After {at} s the cart is moving at {m} m/s right now.} value {After {at} s the cart is {m} m from the start.} average {In the first {at} s the cart moves at {m} m/s on average.} other {After {m} s the cart is moving at {at} m/s right now.}}',
    'calc.diff.rate.option.tank':
      '{o, select, rate {After {at} min, {m} litres per minute are flowing in right now.} value {After {at} min there are {m} litres in the tank.} average {In the first {at} min, {m} litres per minute flow in on average.} other {After {m} min, {at} litres per minute are flowing in right now.}}',
    'calc.diff.rate.option.temperature':
      '{o, select, rate {After {at} h the temperature is rising by {m} °C per hour right now.} value {After {at} h it is {m} °C.} average {In the first {at} h the temperature rises by {m} °C per hour on average.} other {After {m} h the temperature is rising by {at} °C per hour right now.}}',
    'calc.diff.rate.step.table-rule.bike':
      'Average speed = change in distance divided by change in time.',
    'calc.diff.rate.step.table-rule.tank':
      'Average inflow = change in the amount of water divided by change in time.',
    'calc.diff.rate.step.table-calc': 'Use the values from the table:',
    'calc.diff.rate.step.table-result.bike':
      'Between {t1} s and {t2} s she rides at {r} m/s on average.',
    'calc.diff.rate.step.table-result.tank':
      'Between minute {t1} and minute {t2}, {r} litres per minute flow in on average.',
    'calc.diff.rate.step.values': 'Work out the function values at the two points:',
    'calc.diff.rate.step.secant':
      'Divide the change in the values by the change in x. This is the slope of the secant:',
    'calc.diff.rate.step.insert-h': 'Put {a} + h in place of x and expand:',
    'calc.diff.rate.step.subtract': 'Subtract the function value {fa}. The terms with h are left:',
    'calc.diff.rate.step.divide-h': 'Divide by h:',
    'calc.diff.rate.step.limit':
      'For h → 0 the term with h disappears. The limit is the derivative:',
    'calc.diff.rate.step.small-values': 'Work out both function values exactly:',
    'calc.diff.rate.step.small-divide': 'Divide their difference by h:',
    'calc.diff.rate.step.small-near':
      'The difference quotient is {r}. The smaller h is, the closer it gets to {slope}, the slope of the tangent.',
    'calc.diff.rate.step.meaning-rate.position':
      'The derivative is the instantaneous rate of change: it says how fast the distance is changing right now, in m per s.',
    'calc.diff.rate.step.meaning-rate.tank':
      'The derivative is the instantaneous rate of change: it says how many litres per minute are flowing in right now.',
    'calc.diff.rate.step.meaning-rate.temperature':
      'The derivative is the instantaneous rate of change: it says by how many °C per hour the temperature is rising right now.',
    'calc.diff.rate.hint.secant':
      'Average rate of change = (later value − earlier value) divided by (end − start).',
    'calc.diff.rate.hint.order':
      'Use the same order on top and at the bottom: the later value first.',
    'calc.diff.rate.hint.insert-h': 'Put a + h into f and expand the bracket.',
    'calc.diff.rate.hint.divide-h': 'After subtracting, every term has an h. Cancel h.',
    'calc.diff.rate.hint.limit': 'First simplify the quotient. Then put in h = 0.',
    'calc.diff.rate.hint.small': 'Work out f(a + h) and f(a) exactly, without rounding.',
    'calc.diff.rate.hint.divide-small':
      'Divide the difference by h. Dividing by 0.1 means multiplying by 10.',
    'calc.diff.rate.hint.meaning':
      'The derivative is an instantaneous rate of change, not a function value and not an average.',
    'calc.diff.rate.hint.meaning-unit':
      'Look at the unit: a rate of change has a unit like m/s or litres per minute.',
    'calc.diff.rate.feedback.no-division':
      'That is only the change in the values. The rate of change is the change per unit: divide by the length of the interval as well.',
    'calc.diff.rate.feedback.no-division-h':
      'You have not divided by h yet. The difference quotient is the difference divided by h.',
    'calc.diff.rate.feedback.reversed':
      'The sign is wrong. Use the same order on top and at the bottom: the later value first, then the earlier one.',
    'calc.diff.rate.feedback.average':
      'That is the mean of the two function values. The rate of change is a slope: difference of the values divided by difference of the x-values.',
    'calc.diff.rate.lesson.secant':
      'Between two points of a curve, replace the curve by a straight line, the secant. Its slope (f(b) − f(a)) / (b − a) is the average rate of change.',
    'calc.diff.rate.lesson.zoom':
      'Move b closer and closer to a: b = a + h with a small h. The slope of the secant settles at one number. That number is the slope at a, the derivative f′(a).',
    'calc.diff.rate.lesson.average-speed':
      'Distance divided by time is the average speed. It does not tell you how fast you are at one moment.',
    'calc.diff.rate.lesson.speedometer':
      'The speedometer shows the speed right now: the average speed over a shorter and shorter time. The derivative of distance with respect to time is the speed.',
    'calc.diff.rate.lesson.practice': 'Now you.',
    'calc.diff.power.prompt.term': 'Differentiate: {f}',
    'calc.diff.power.prompt.value': 'You have {f}. Work out {at}.',
    'calc.diff.power.step.rewrite': 'Write roots and fractions as powers:',
    'calc.diff.power.step.rule':
      'Power rule: the exponent comes down as a factor, and the new exponent is 1 smaller.',
    'calc.diff.power.step.constant': 'A constant term has slope 0 and disappears.',
    'calc.diff.power.step.collect': 'Multiply out the factors:',
    'calc.diff.power.step.back': 'Multiply out and write with roots and fractions again:',
    'calc.diff.power.step.insert': 'Now put x = {a} into the derivative:',
    'calc.diff.power.hint.first-derive': 'Differentiate first, then put in the number.',
    'calc.diff.power.hint.insert': 'Put the number into f′(x), not into f(x).',
    'calc.diff.power.hint.rewrite': 'First write it as a power: √x = x^(1/2) and 1/x³ = x^(−3).',
    'calc.diff.power.hint.rule': 'Power rule: the derivative of xⁿ is n · xⁿ⁻¹.',
    'calc.diff.power.hint.terms':
      'Differentiate each term on its own. A factor in front of x stays.',
    'calc.diff.power.feedback.exponent-kept':
      'The exponent has to go down by 1: the exponent {n} becomes {n1}.',
    'calc.diff.power.feedback.factor-forgotten':
      'The exponent {n} comes down in front as a factor. You forgot this factor.',
    'calc.diff.power.feedback.constant-kept':
      'A constant term does not change. Its slope is 0, so it disappears when you differentiate.',
    'calc.diff.power.feedback.exponent-up': 'A negative exponent also goes down by 1: {e}.',
    'calc.diff.power.feedback.root-exponent': 'The exponent goes down by 1, not up: {e}.',
    'calc.diff.power.lesson.rule':
      'Power rule: the derivative of xⁿ is n · xⁿ⁻¹. The exponent comes down in front, then it goes down by 1. Factors stay, and sums are differentiated term by term.',
    'calc.diff.power.lesson.rewrite':
      'Write roots and fractions as powers first: √x = x^(1/2), 1/x = x^(−1), 1/x³ = x^(−3). Then the same rule works.',
    'calc.diff.power.lesson.practice': 'Now you.',
    'calc.diff.tangent.sp.point': 'point with x equal to {x} and y equal to {y}',
    'calc.diff.tangent.prompt.slope':
      'You have {f}. What is the slope m of the tangent at x = {a}?',
    'calc.diff.tangent.prompt.intercept':
      'You have {f}. The tangent at x = {a} has the equation y = m · x + q. Find q.',
    'calc.diff.tangent.details.intercept':
      'First find f(a) and m = f′(a). The tangent passes through the point (a | f(a)), so f(a) = m · a + q.',
    'calc.diff.tangent.prompt.line':
      'You have {f}. Find the equation of the tangent at the point {p}.',
    'calc.diff.tangent.prompt.zero':
      'You have {f}. Where does the tangent at x = {a} cross the x-axis?',
    'calc.diff.tangent.step.value': 'Work out the function value at {a}:',
    'calc.diff.tangent.step.derivative': 'Differentiate:',
    'calc.diff.tangent.step.slope': 'The slope of the tangent is the derivative at {a}:',
    'calc.diff.tangent.step.intercept':
      'The tangent passes through the point, so f(a) = m · a + q. Solve for q:',
    'calc.diff.tangent.step.line': 'Put in m and q:',
    'calc.diff.tangent.step.check':
      'Check: put x = {a} into the tangent. You get {fa}, the same as for f.',
    'calc.diff.tangent.step.zero': 'Set y = 0 and solve for x:',
    'calc.diff.tangent.hint.slope': 'The slope of the tangent is f′(a), the derivative at a.',
    'calc.diff.tangent.hint.derive-first': 'Differentiate f, then put in a.',
    'calc.diff.tangent.hint.point': 'At x = a the tangent and f have the same value f(a).',
    'calc.diff.tangent.hint.intercept': 'From f(a) = m · a + q you get q = f(a) − m · a.',
    'calc.diff.tangent.hint.three-steps':
      'Three steps: f(a), then m = f′(a), then q = f(a) − m · a.',
    'calc.diff.tangent.hint.zero': 'The tangent crosses the x-axis where m · x + q = 0.',
    'calc.diff.tangent.feedback.slope-is-value':
      'You took the function value {fa} as the slope. The slope is the derivative: m = {m}.',
    'calc.diff.tangent.feedback.q-is-value':
      'q is the value of the tangent at x = 0, not at x = {a}. Work out q = f(a) − m · a.',
    'calc.diff.tangent.feedback.no-intercept':
      'The tangent has to pass through the point with x = {a} and y = {fa}. For that you still need the term q.',
    'calc.diff.tangent.feedback.point-form-no-value':
      'At x = {a} the tangent must have the value {fa}. m · (x − a) still needs + f(a).',
    'calc.diff.tangent.lesson.idea':
      'The tangent touches the curve at one point and has the same slope there. Its slope is the derivative m = f′(a).',
    'calc.diff.tangent.lesson.steps':
      'Three steps: work out f(a). Work out m = f′(a). Then q = f(a) − m · a. The tangent is y = m · x + q. Check: at x = a it gives f(a).',
    'calc.diff.tangent.lesson.practice': 'Now you.',
    'calc.diff.functions.prompt.term': 'Differentiate (x in radians): {f}',
    'calc.diff.functions.prompt.value':
      'You have {f}, x in radians. Work out {at}.{exact, select, yes {} other { Round to two decimal places.}}',
    'calc.diff.functions.step.rule.sin': 'The derivative of sin x is cos x.',
    'calc.diff.functions.step.rule.cos': 'The derivative of cos x is −sin x.',
    'calc.diff.functions.step.rule.exp': 'The derivative of eˣ is eˣ itself.',
    'calc.diff.functions.step.rule.ln': 'The derivative of ln x is 1/x.',
    'calc.diff.functions.step.rule.pow': 'Power rule: the derivative of xⁿ is n · xⁿ⁻¹.',
    'calc.diff.functions.step.rule.const': 'A constant term disappears.',
    'calc.diff.functions.step.result': 'Factors stay. Differentiate term by term:',
    'calc.diff.functions.step.derive': 'Differentiate first. Factors stay:',
    'calc.diff.functions.step.insert': 'Put in x = {a}:',
    'calc.diff.functions.hint.first-derive': 'Differentiate first, then put in the number.',
    'calc.diff.functions.hint.radians':
      'Work in radians: sin 0 = 0, cos 0 = 1, sin(π/2) = 1, cos π = −1.',
    'calc.diff.functions.hint.table':
      'sin becomes cos, cos becomes −sin, eˣ stays eˣ, ln x becomes 1/x.',
    'calc.diff.functions.hint.factors': 'A factor in front of the function stays.',
    'calc.diff.functions.feedback.cos-sign':
      'Watch the sign: the derivative of cos x is −sin x. Just after x = 0, cos falls, so its slope there is negative.',
    'calc.diff.functions.feedback.exp-power-rule':
      'In eˣ the x is in the exponent. The power rule does not apply: the derivative of eˣ is eˣ.',
    'calc.diff.functions.feedback.ln-as-exp':
      'Only eˣ is its own derivative. The derivative of ln x is 1/x.',
    'calc.diff.functions.lesson.table':
      'Four new derivatives: sin x becomes cos x, cos x becomes −sin x, eˣ stays eˣ, ln x becomes 1/x. For sin and cos you work in radians.',
    'calc.diff.functions.lesson.why-e':
      'The number e ≈ 2.718 is the base for which the curve bˣ has slope exactly 1 at the point (0 | 1). That is why eˣ is its own derivative.',
    'calc.diff.functions.lesson.practice': 'Now you.',
    'calc.diff.rules.prompt.parts': 'You have {f}. Which description fits?',
    'calc.diff.rules.option.parts': 'outer function {outer}, inner function {inner}',
    'calc.diff.rules.option.product': 'a product of {a} and {b}',
    'calc.diff.rules.prompt.term': 'Differentiate: {f}',
    'calc.diff.rules.prompt.value':
      'You have {f}. Work out {at}.{exact, select, yes {} other { Round to two decimal places.}}',
    'calc.diff.rules.step.last':
      'What do you work out last? First you work out {g}. Then you apply the outer function to it.',
    'calc.diff.rules.step.parts': 'Outer function: {outer}. Inner function: {inner}.',
    'calc.diff.rules.step.outer':
      'Differentiate the outer function and put the inner function in place of u:',
    'calc.diff.rules.step.inner': 'Differentiate the inner function:',
    'calc.diff.rules.step.chain-multiply': 'Chain rule: outer derivative times inner derivative.',
    'calc.diff.rules.step.uv': 'The two parts: {u} and {v}.',
    'calc.diff.rules.step.uv-prime': 'Their derivatives: {u} and {v}.',
    'calc.diff.rules.step.product-rule': 'Product rule:',
    'calc.diff.rules.step.quotient-rule': 'Quotient rule:',
    'calc.diff.rules.step.result': 'Put them in and simplify:',
    'calc.diff.rules.step.v-chain':
      'Differentiate v with the chain rule. The inner derivative is {k}: {v}.',
    'calc.diff.rules.step.value-rule.xexp': 'Product rule, then take eˣ out as a factor:',
    'calc.diff.rules.step.value-rule.linpow':
      'Chain rule: outer derivative times inner derivative.',
    'calc.diff.rules.step.value-rule.xln': 'Product rule with u = x and v = ln x:',
    'calc.diff.rules.step.insert': 'Put in x = {a}:',
    'calc.diff.rules.hint.last':
      'Ask yourself: what do you work out last when you put in a number for x?',
    'calc.diff.rules.hint.inside':
      'The inner function is the term that sits inside the outer function.',
    'calc.diff.rules.hint.product': 'Product rule: (u · v)′ = u′ · v + u · v′.',
    'calc.diff.rules.hint.uv': 'First write down u, v, u′ and v′ one by one.',
    'calc.diff.rules.hint.chain': 'Chain rule: outer derivative times inner derivative.',
    'calc.diff.rules.hint.inner': 'Do not forget the inner derivative.',
    'calc.diff.rules.hint.quotient': 'Quotient rule: (u / v)′ = (u′ · v − u · v′) / v².',
    'calc.diff.rules.hint.which-rule': 'Which rule do you need first: a product or a composition?',
    'calc.diff.rules.feedback.product-factorwise':
      'In a product only one factor changes at a time: u′ · v + u · v′, not u′ · v′.',
    'calc.diff.rules.feedback.quotient-factorwise':
      'You cannot differentiate a quotient part by part. Use the quotient rule.',
    'calc.diff.rules.feedback.quotient-sign':
      'The order in the numerator is wrong: first u′ · v, then minus u · v′.',
    'calc.diff.rules.feedback.quotient-no-square': 'The denominator is v², not v.',
    'calc.diff.rules.feedback.chain-outer-only':
      'The inner derivative is missing. Multiply the outer derivative by the derivative of the inner function.',
    'calc.diff.rules.lesson.product':
      'Product rule: (u · v)′ = u′ · v + u · v′. Only one factor changes at a time.',
    'calc.diff.rules.lesson.chain':
      'Chain rule: peel from the outside in. The derivative is the outer derivative times the inner derivative. Ask: what do I work out last? That is the outer function.',
    'calc.diff.rules.lesson.quotient':
      'Quotient rule: (u / v)′ = (u′ · v − u · v′) / v². Often there is an easier way: first write the fraction as a sum of powers.',
    'calc.diff.rules.lesson.practice': 'Now you.',
    'calc.derivative.summary.h-rate': 'From the secant to the tangent',
    'calc.derivative.summary.rate':
      'The average rate of change between a and b is the slope of the secant.',
    'calc.derivative.summary.limit':
      'The derivative is the limit of the difference quotient: the slope of the tangent and the instantaneous rate of change.',
    'calc.derivative.summary.h-power': 'Power rule and tangent',
    'calc.derivative.summary.power':
      'Power rule. Write roots and fractions as powers first. Factors stay, sums go term by term, constants disappear.',
    'calc.derivative.summary.tangent': 'Tangent at a: slope m = f′(a), then q = f(a) − m · a.',
    'calc.derivative.summary.h-rules': 'More functions and rules',
    'calc.derivative.summary.functions': 'The derivatives of sin, cos (in radians), eˣ and ln x.',
    'calc.derivative.summary.rules':
      'Product, quotient and chain rule. Chain: outer derivative times inner derivative.',
    'calc.derivative.summary.word.derivative': 'derivative',
    'calc.derivative.summary.word.derivative.meaning': 'The slope of a function at a point: f′(a).',
    'calc.derivative.summary.word.quotient': 'difference quotient',
    'calc.derivative.summary.word.quotient.meaning':
      '(f(a + h) − f(a)) / h, the slope of the secant.',
    'calc.derivative.summary.word.secant': 'secant',
    'calc.derivative.summary.word.secant.meaning':
      'The straight line through two points of a curve.',
    'calc.derivative.summary.word.tangent': 'tangent',
    'calc.derivative.summary.word.tangent.meaning':
      'The straight line that touches the curve at one point and has the same slope there.',
    'calc.derivative.summary.word.power': 'power rule',
    'calc.derivative.summary.word.power.meaning': 'The derivative of xⁿ is n · xⁿ⁻¹.',
    'calc.derivative.summary.word.product': 'product rule',
    'calc.derivative.summary.word.product.meaning': '(u · v)′ = u′ · v + u · v′.',
    'calc.derivative.summary.word.chain': 'chain rule',
    'calc.derivative.summary.word.chain.meaning': 'Outer derivative times inner derivative.',
    'calc.derivative.summary.word.outer': 'outer and inner function',
    'calc.derivative.summary.word.outer.meaning':
      'In sin(3x), sin is the outer and 3x the inner function.',
    'calc.derivative.use.car.who': 'A driver',
    'calc.derivative.use.car.said':
      'After 10 minutes she has driven 12 km, after 25 minutes 30 km. On this stretch she drove 18 km in 15 minutes on average, that is 72 km/h. The speedometer, though, shows the speed at this moment: the derivative of distance with respect to time.',
    'calc.derivative.use.gradient.who': 'A cyclist on a mountain pass',
    'calc.derivative.use.gradient.said':
      'A sign shows an 8 % gradient: 8 m higher per 100 m. That is the slope of the tangent to the road profile at this point. Further up the road can be steeper or flatter.',
    'calc.derivative.use.slide.who': 'A trainee production mechanic',
    'calc.derivative.use.slide.said':
      'A slide on a rail starts from rest. Its distance is s(t) = 0.5 · t² in metres after t seconds. The derivative s′(t) = t is its speed: after 4 s it is 4 m/s.',
    'calc.derivative.use.slide.time': 'Time t in s',
    'calc.derivative.use.slide.position': 'Distance s(t)',
    'calc.derivative.use.slide.speed': 'Speed s′(t)',
    'calc.derivative.use.marginal.who': 'A trainee in business administration',
    'calc.derivative.use.marginal.said':
      'A company works with the cost K(x) = 0.02x² + 5x + 800 francs for x items (an example). The derivative K′(x) is called the marginal cost: roughly what one more item costs. At 100 items it is 9 francs.',
    'calc.derivative.use.marginal.units': 'Number of items x',
    'calc.derivative.use.marginal.cost': 'Cost K(x)',
    'calc.derivative.use.marginal.rate': 'Marginal cost K′(x)',
    'calc.derivative.use.later.who': 'A physics student',
    'calc.derivative.use.later.said':
      'The derivative is a tool for much of what comes later: velocity and acceleration in physics, maxima and minima of curves, differential equations. If you handle it confidently, physics and engineering get easier.',
  },
  rm: {
    'calc.derivative.sp.prime': '{f} prim da {at}',
    'calc.diff.rate.prompt.table.bike':
      'Ina ciclista parta. La tabella mussa quant lunsch ch’ella è ida. Tge è sia sveltezza media tranter {t1} s e {t2} s?',
    'calc.diff.rate.prompt.table.tank':
      'In serbatoi vegn emplenì cun aua. La tabella mussa quanta aua che igl è en il serbatoi. Quants liters per minuta curran en media tranter la minuta {t1} e la minuta {t2}?',
    'calc.diff.rate.table.bike.x': 't en s',
    'calc.diff.rate.table.bike.y': 's en m',
    'calc.diff.rate.table.tank.x': 't en min',
    'calc.diff.rate.table.tank.y': 'V en l',
    'calc.diff.rate.prompt.term':
      'Dà è {f}. Calcula la rata da midada media da f tranter x = {a} e x = {b}.',
    'calc.diff.rate.prompt.quotient':
      'Dà è {f}. Simplifitgescha il quozient da differenza al punct a = {a} ad in term en h.',
    'calc.diff.rate.details.quotient':
      'Metta a + h en f, subtrahescha f(a) e scursanescha tras h. En il resultat cumpara anc h.',
    'calc.diff.rate.prompt.limit':
      'Dà è {f}. Determinescha la derivaziun al punct {a} sco limit dal quozient da differenza per h → 0.',
    'calc.diff.rate.prompt.small':
      'Dà è {f}. Calcula il quozient da differenza (f(a + h) − f(a)) / h per a = {a} e h = {h}.',
    'calc.diff.rate.prompt.meaning.position':
      'In vagun va sin ina rotaia. s(t) è sia via en m suenter t secundas. I vala {d}. Tge munta quai?',
    'calc.diff.rate.prompt.meaning.tank':
      'In serbatoi vegn emplenì. V(t) è l’aua en il serbatoi en liters suenter t minutas. I vala {d}. Tge munta quai?',
    'calc.diff.rate.prompt.meaning.temperature':
      'T(t) è la temperatura en °C, t uras suenter la levada dal sulegl. I vala {d}. Tge munta quai?',
    'calc.diff.rate.option.position':
      '{o, select, rate {Suenter {at} s va il vagun precis cun {m} m/s.} value {Suenter {at} s è il vagun {m} m davent da la partenza.} average {Ils emprims {at} s va il vagun en media cun {m} m/s.} other {Suenter {m} s va il vagun precis cun {at} m/s.}}',
    'calc.diff.rate.option.tank':
      '{o, select, rate {Suenter {at} min curran precis {m} liters per minuta en.} value {Suenter {at} min èn {m} liters en il serbatoi.} average {Ils emprims {at} min curran en media {m} liters per minuta en.} other {Suenter {m} min curran precis {at} liters per minuta en.}}',
    'calc.diff.rate.option.temperature':
      '{o, select, rate {Suenter {at} h creschi la temperatura precis per {m} °C per ura.} value {Suenter {at} h èsi {m} °C chaud.} average {Las emprimas {at} h creschi la temperatura en media per {m} °C per ura.} other {Suenter {m} h creschi la temperatura precis per {at} °C per ura.}}',
    'calc.diff.rate.step.table-rule.bike':
      'Sveltezza media = midada da la via divisa tras la midada dal temp.',
    'calc.diff.rate.step.table-rule.tank':
      'Influss mesaun = midada da la quantitad d’aua divisa tras la midada dal temp.',
    'calc.diff.rate.step.table-calc': 'Calcula cun las valurs da la tabella:',
    'calc.diff.rate.step.table-result.bike':
      'Tranter {t1} s e {t2} s va ella en media cun {r} m/s.',
    'calc.diff.rate.step.table-result.tank':
      'Tranter la minuta {t1} e la minuta {t2} curran en media {r} liters per minuta en.',
    'calc.diff.rate.step.values': 'Calcula las valurs da la funcziun als dus puncts:',
    'calc.diff.rate.step.secant':
      'Parta la midada da las valurs tras la midada da x. Quai è la pendenza da la secanta:',
    'calc.diff.rate.step.insert-h': 'Metta {a} + h per x e multiplitgescha:',
    'calc.diff.rate.step.subtract': 'Subtrahescha la valur {fa}. Restan ils summands cun h:',
    'calc.diff.rate.step.divide-h': 'Parta tras h:',
    'calc.diff.rate.step.limit':
      'Per h → 0 croda il summand cun h davent. Il limit è la derivaziun:',
    'calc.diff.rate.step.small-values': 'Calcula las duas valurs da la funcziun exactamain:',
    'calc.diff.rate.step.small-divide': 'Parta lur differenza tras h:',
    'calc.diff.rate.step.small-near':
      'Il quozient da differenza è {r}. Cun pli pitschen che h è, cun pli datiers è el da {slope}, la pendenza da la tangenta.',
    'calc.diff.rate.step.meaning-rate.position':
      'La derivaziun è la rata da midada momentana: ella di, quant svelt che la via sa mida precis, en m per s.',
    'calc.diff.rate.step.meaning-rate.tank':
      'La derivaziun è la rata da midada momentana: ella di, quants liters per minuta che curran precis en.',
    'calc.diff.rate.step.meaning-rate.temperature':
      'La derivaziun è la rata da midada momentana: ella di, per quants °C per ura che la temperatura creschi precis.',
    'calc.diff.rate.hint.secant':
      'Rata da midada media = (valur pli tardiva − valur pli aboda) divisa tras (fin − entschatta).',
    'calc.diff.rate.hint.order':
      'Prenda survart e sutvart la medema successiun: l’emprim la valur pli tardiva.',
    'calc.diff.rate.hint.insert-h': 'Metta a + h en f e multiplitgescha la parenthesa.',
    'calc.diff.rate.hint.divide-h':
      'Suenter il subtrahar ha mintga summand in h. Scursanescha tras h.',
    'calc.diff.rate.hint.limit': 'Simplifitgescha l’emprim il quozient. Metta lura h = 0.',
    'calc.diff.rate.hint.small': 'Calcula f(a + h) e f(a) exactamain, senza arrundar.',
    'calc.diff.rate.hint.divide-small':
      'Parta la differenza tras h. Partir tras 0,1 vul dir multiplitgar cun 10.',
    'calc.diff.rate.hint.meaning':
      'La derivaziun è ina rata da midada momentana, nagina valur da la funcziun e nagina media.',
    'calc.diff.rate.hint.meaning-unit':
      'Bada l’unitad: ina rata da midada ha ina unitad sco m/s u liters per minuta.',
    'calc.diff.rate.feedback.no-division':
      'Quai è mo la midada da las valurs. La rata da midada è la midada per unitad: parta anc tras la lunghezza da l’interval.',
    'calc.diff.rate.feedback.no-division-h':
      'Ti n’has anc betg partì tras h. Il quozient da differenza è la differenza partida tras h.',
    'calc.diff.rate.feedback.reversed':
      'Il segn n’è betg correct. Prenda survart e sutvart la medema successiun: l’emprim la valur pli tardiva, lura la pli aboda.',
    'calc.diff.rate.feedback.average':
      'Quai è la media da las duas valurs da la funcziun. La rata da midada è ina pendenza: differenza da las valurs divisa tras differenza dals x.',
    'calc.diff.rate.lesson.secant':
      'Tranter dus puncts d’ina curva remplazzas ti la curva tras ina dretga, la secanta. Sia pendenza (f(b) − f(a)) / (b − a) è la rata da midada media.',
    'calc.diff.rate.lesson.zoom':
      'Mova b adina pli datiers da a: b = a + h cun in pitschen h. La pendenza da la secanta s’endrizza tar in dumber. Quest dumber è la pendenza al punct a, la derivaziun f′(a).',
    'calc.diff.rate.lesson.average-speed':
      'Via divisa tras temp è la sveltezza media. Ella na di betg, quant svelt che ti es en in mument precis.',
    'calc.diff.rate.lesson.speedometer':
      'Il tachometer mussa la sveltezza en il mument: la sveltezza media sur in temp adina pli curt. La derivaziun da la via tenor il temp è la sveltezza.',
    'calc.diff.rate.lesson.practice': 'Ussa ti.',
    'calc.diff.power.prompt.term': 'Deriva: {f}',
    'calc.diff.power.prompt.value': 'Dà è {f}. Calcula {at}.',
    'calc.diff.power.step.rewrite': 'Scriva ragischs e fracziuns sco potenzas:',
    'calc.diff.power.step.rule':
      'Regla da la potenza: l’exponent vegn sco factur davant, il nov exponent è per 1 pli pitschen.',
    'calc.diff.power.step.constant': 'In summand constant ha la pendenza 0 e croda davent.',
    'calc.diff.power.step.collect': 'Calcula ils facturs:',
    'calc.diff.power.step.back': 'Calcula e scriva puspè cun ragischs e fracziuns:',
    'calc.diff.power.step.insert': 'Metta ussa x = {a} en la derivaziun:',
    'calc.diff.power.hint.first-derive': 'Deriva l’emprim e metta lura il dumber.',
    'calc.diff.power.hint.insert': 'Metta il dumber en f′(x), betg en f(x).',
    'calc.diff.power.hint.rewrite': 'Scriva l’emprim sco potenza: √x = x^(1/2) e 1/x³ = x^(−3).',
    'calc.diff.power.hint.rule': 'Regla da la potenza: la derivaziun da xⁿ è n · xⁿ⁻¹.',
    'calc.diff.power.hint.terms': 'Deriva mintga summand sulet. In factur davant x resta.',
    'calc.diff.power.feedback.exponent-kept':
      'L’exponent sto daventar per 1 pli pitschen: da l’exponent {n} daventa {n1}.',
    'calc.diff.power.feedback.factor-forgotten':
      'L’exponent {n} vegn sco factur davant. Quest factur has ti emblidà.',
    'calc.diff.power.feedback.constant-kept':
      'In summand constant na sa mida betg. Sia pendenza è 0, el croda davent cun derivar.',
    'calc.diff.power.feedback.exponent-up':
      'Era in exponent negativ daventa per 1 pli pitschen: {e}.',
    'calc.diff.power.feedback.root-exponent':
      'L’exponent daventa per 1 pli pitschen, betg pli grond: {e}.',
    'calc.diff.power.lesson.rule':
      'Regla da la potenza: la derivaziun da xⁿ è n · xⁿ⁻¹. L’exponent vegn davant, lura daventa el per 1 pli pitschen. Ils facturs restan, las summas derivas ti summand per summand.',
    'calc.diff.power.lesson.rewrite':
      'Ragischs e fracziuns scrivas ti l’emprim sco potenzas: √x = x^(1/2), 1/x = x^(−1), 1/x³ = x^(−3). Lura vala la medema regla.',
    'calc.diff.power.lesson.practice': 'Ussa ti.',
    'calc.diff.tangent.sp.point': 'Punct cun x ugual a {x} ed y ugual a {y}',
    'calc.diff.tangent.prompt.slope':
      'Dà è {f}. Tge gronda è la pendenza m da la tangenta al punct x = {a}?',
    'calc.diff.tangent.prompt.intercept':
      'Dà è {f}. La tangenta al punct x = {a} ha l’equaziun y = m · x + q. Determinescha q.',
    'calc.diff.tangent.details.intercept':
      'Determinescha l’emprim f(a) e m = f′(a). La tangenta passa tras il punct (a | f(a)), uschia vala f(a) = m · a + q.',
    'calc.diff.tangent.prompt.line':
      'Dà è {f}. Determinescha l’equaziun da la tangenta en il punct {p}.',
    'calc.diff.tangent.prompt.zero': 'Dà è {f}. Nua taglia la tangenta al punct x = {a} l’axa x?',
    'calc.diff.tangent.step.value': 'Calcula la valur da la funcziun al punct {a}:',
    'calc.diff.tangent.step.derivative': 'Deriva:',
    'calc.diff.tangent.step.slope': 'La pendenza da la tangenta è la derivaziun al punct {a}:',
    'calc.diff.tangent.step.intercept':
      'La tangenta passa tras il punct, uschia vala f(a) = m · a + q. Schliaja suenter q:',
    'calc.diff.tangent.step.line': 'Metta m e q:',
    'calc.diff.tangent.step.check':
      'Empruvada: metta x = {a} en la tangenta. I resulta {fa}, sco tar f.',
    'calc.diff.tangent.step.zero': 'Metta y = 0 e schliaja suenter x:',
    'calc.diff.tangent.hint.slope': 'La pendenza da la tangenta è f′(a), la derivaziun al punct a.',
    'calc.diff.tangent.hint.derive-first': 'Deriva f e metta lura a.',
    'calc.diff.tangent.hint.point': 'La tangenta e f han tar x = a la medema valur f(a).',
    'calc.diff.tangent.hint.intercept': 'Or da f(a) = m · a + q suonda q = f(a) − m · a.',
    'calc.diff.tangent.hint.three-steps':
      'Trais pass: f(a), lura m = f′(a), lura q = f(a) − m · a.',
    'calc.diff.tangent.hint.zero': 'La tangenta taglia l’axa x, nua che m · x + q = 0.',
    'calc.diff.tangent.feedback.slope-is-value':
      'Ti has prendì la valur da la funcziun {fa} sco pendenza. La pendenza è la derivaziun: m = {m}.',
    'calc.diff.tangent.feedback.q-is-value':
      'q è la valur da la tangenta tar x = 0, betg tar x = {a}. Calcula q = f(a) − m · a.',
    'calc.diff.tangent.feedback.no-intercept':
      'La tangenta sto passar tras il punct cun x = {a} ed y = {fa}. Per quai manca anc il summand q.',
    'calc.diff.tangent.feedback.point-form-no-value':
      'Tar x = {a} sto la tangenta avair la valur {fa}. Tar m · (x − a) tutga anc + f(a).',
    'calc.diff.tangent.lesson.idea':
      'La tangenta tutga la curva en in punct e ha là la medema pendenza. Sia pendenza è la derivaziun m = f′(a).',
    'calc.diff.tangent.lesson.steps':
      'Trais pass: Calcula f(a). Calcula m = f′(a). Lura q = f(a) − m · a. La tangenta è y = m · x + q. Empruvada: tar x = a dat ella f(a).',
    'calc.diff.tangent.lesson.practice': 'Ussa ti.',
    'calc.diff.functions.prompt.term': 'Deriva (x en radiants): {f}',
    'calc.diff.functions.prompt.value':
      'Dà è {f}, x en radiants. Calcula {at}.{exact, select, yes {} other { Arrundescha sin duas decimalas.}}',
    'calc.diff.functions.step.rule.sin': 'La derivaziun da sin x è cos x.',
    'calc.diff.functions.step.rule.cos': 'La derivaziun da cos x è −sin x.',
    'calc.diff.functions.step.rule.exp': 'La derivaziun da eˣ è eˣ sez.',
    'calc.diff.functions.step.rule.ln': 'La derivaziun da ln x è 1/x.',
    'calc.diff.functions.step.rule.pow': 'Regla da la potenza: la derivaziun da xⁿ è n · xⁿ⁻¹.',
    'calc.diff.functions.step.rule.const': 'In summand constant croda davent.',
    'calc.diff.functions.step.result': 'Ils facturs restan. Deriva summand per summand:',
    'calc.diff.functions.step.derive': 'Deriva l’emprim. Ils facturs restan:',
    'calc.diff.functions.step.insert': 'Metta x = {a}:',
    'calc.diff.functions.hint.first-derive': 'Deriva l’emprim e metta lura il dumber.',
    'calc.diff.functions.hint.radians':
      'Calcula en radiants: sin 0 = 0, cos 0 = 1, sin(π/2) = 1, cos π = −1.',
    'calc.diff.functions.hint.table':
      'sin daventa cos, cos daventa −sin, eˣ resta eˣ, ln x daventa 1/x.',
    'calc.diff.functions.hint.factors': 'In factur davant la funcziun resta.',
    'calc.diff.functions.feedback.cos-sign':
      'Bada il segn: la derivaziun da cos x è −sin x. Curt suenter x = 0 croda cos, la pendenza è là negativa.',
    'calc.diff.functions.feedback.exp-power-rule':
      'Tar eˣ stat x en l’exponent. La regla da la potenza na vala qua betg: la derivaziun da eˣ è eˣ.',
    'calc.diff.functions.feedback.ln-as-exp':
      'Be eˣ è sia atgna derivaziun. La derivaziun da ln x è 1/x.',
    'calc.diff.functions.lesson.table':
      'Quatter novas derivaziuns: sin x daventa cos x, cos x daventa −sin x, eˣ resta eˣ, ln x daventa 1/x. Per sin e cos calculas ti en radiants.',
    'calc.diff.functions.lesson.why-e':
      'Il dumber e ≈ 2,718 è la basa, tar la quala la curva bˣ ha egl punct (0 | 1) exactamain la pendenza 1. Perquai è eˣ sia atgna derivaziun.',
    'calc.diff.functions.lesson.practice': 'Ussa ti.',
    'calc.diff.rules.prompt.parts': 'Dà è {f}. Tge descripziun para?',
    'calc.diff.rules.option.parts': 'funcziun exteriura {outer}, funcziun interna {inner}',
    'calc.diff.rules.option.product': 'in product da {a} e {b}',
    'calc.diff.rules.prompt.term': 'Deriva: {f}',
    'calc.diff.rules.prompt.value':
      'Dà è {f}. Calcula {at}.{exact, select, yes {} other { Arrundescha sin duas decimalas.}}',
    'calc.diff.rules.step.last':
      'Tge calculas ti il davos? L’emprim calculas ti {g}. Sin quai applitgeschas ti la funcziun exteriura.',
    'calc.diff.rules.step.parts': 'Funcziun exteriura: {outer}. Funcziun interna: {inner}.',
    'calc.diff.rules.step.outer': 'Deriva la funcziun exteriura e metta la funcziun interna per u:',
    'calc.diff.rules.step.inner': 'Deriva la funcziun interna:',
    'calc.diff.rules.step.chain-multiply':
      'Regla da la chadaina: derivaziun exteriura per derivaziun interna.',
    'calc.diff.rules.step.uv': 'Las duas parts: {u} e {v}.',
    'calc.diff.rules.step.uv-prime': 'Lur derivaziuns: {u} e {v}.',
    'calc.diff.rules.step.product-rule': 'Regla dal product:',
    'calc.diff.rules.step.quotient-rule': 'Regla dal quozient:',
    'calc.diff.rules.step.result': 'Metta en e simplifitgescha:',
    'calc.diff.rules.step.v-chain':
      'v derivas ti cun la regla da la chadaina. La derivaziun interna è {k}: {v}.',
    'calc.diff.rules.step.value-rule.xexp':
      'Regla dal product, lura metta eˣ davant la parenthesa:',
    'calc.diff.rules.step.value-rule.linpow':
      'Regla da la chadaina: derivaziun exteriura per derivaziun interna.',
    'calc.diff.rules.step.value-rule.xln': 'Regla dal product cun u = x e v = ln x:',
    'calc.diff.rules.step.insert': 'Metta x = {a}:',
    'calc.diff.rules.hint.last':
      'Dumonda ad ti sez: Tge calculas ti il davos, cur che ti metas in dumber per x?',
    'calc.diff.rules.hint.inside':
      'La funcziun interna è il term che stat en la funcziun exteriura.',
    'calc.diff.rules.hint.product': 'Regla dal product: (u · v)′ = u′ · v + u · v′.',
    'calc.diff.rules.hint.uv': 'Scriva l’emprim u, v, u′ e v′ sin sai.',
    'calc.diff.rules.hint.chain':
      'Regla da la chadaina: derivaziun exteriura per derivaziun interna.',
    'calc.diff.rules.hint.inner': 'Emblida betg la derivaziun interna.',
    'calc.diff.rules.hint.quotient': 'Regla dal quozient: (u / v)′ = (u′ · v − u · v′) / v².',
    'calc.diff.rules.hint.which-rule': 'Tge regla dovras ti l’emprim: in product u ina chadaina?',
    'calc.diff.rules.feedback.product-factorwise':
      'En in product sa mida mintga giada be in factur: u′ · v + u · v′, betg u′ · v′.',
    'calc.diff.rules.feedback.quotient-factorwise':
      'In quozient na derivas ti betg part per part. Prenda la regla dal quozient.',
    'calc.diff.rules.feedback.quotient-sign':
      'La successiun en il numerader n’è betg correcta: l’emprim u′ · v, lura meins u · v′.',
    'calc.diff.rules.feedback.quotient-no-square': 'Il numnader è v², betg v.',
    'calc.diff.rules.feedback.chain-outer-only':
      'La derivaziun interna manca. Multiplitgescha anc la derivaziun exteriura cun la derivaziun da la funcziun interna.',
    'calc.diff.rules.lesson.product':
      'Regla dal product: (u · v)′ = u′ · v + u · v′. Mintga giada sa mida be in factur.',
    'calc.diff.rules.lesson.chain':
      'Regla da la chadaina: curtgina d’ordaifer vers endadens. La derivaziun è derivaziun exteriura per derivaziun interna. Dumonda: Tge calculesch jau il davos? Quai è la funcziun exteriura.',
    'calc.diff.rules.lesson.quotient':
      'Regla dal quozient: (u / v)′ = (u′ · v − u · v′) / v². Savens è quai pli simpel: scriva l’emprim la fracziun sco summa da potenzas.',
    'calc.diff.rules.lesson.practice': 'Ussa ti.',
    'calc.derivative.summary.h-rate': 'Da la secanta a la tangenta',
    'calc.derivative.summary.rate':
      'La rata da midada media tranter a e b è la pendenza da la secanta.',
    'calc.derivative.summary.limit':
      'La derivaziun è il limit dal quozient da differenza: la pendenza da la tangenta e la rata da midada momentana.',
    'calc.derivative.summary.h-power': 'Regla da la potenza e tangenta',
    'calc.derivative.summary.power':
      'Regla da la potenza. Scriver l’emprim ragischs e fracziuns sco potenzas. Ils facturs restan, las summas summand per summand, las constantas croddan davent.',
    'calc.derivative.summary.tangent':
      'Tangenta al punct a: pendenza m = f′(a), lura q = f(a) − m · a.',
    'calc.derivative.summary.h-rules': 'Ulteriuras funcziuns e reglas',
    'calc.derivative.summary.functions': 'Las derivaziuns da sin, cos (en radiants), eˣ e ln x.',
    'calc.derivative.summary.rules':
      'Reglas dal product, dal quozient e da la chadaina. Chadaina: derivaziun exteriura per derivaziun interna.',
    'calc.derivative.summary.word.derivative': 'derivaziun',
    'calc.derivative.summary.word.derivative.meaning':
      'La pendenza d’ina funcziun a in punct: f′(a).',
    'calc.derivative.summary.word.quotient': 'quozient da differenza',
    'calc.derivative.summary.word.quotient.meaning':
      '(f(a + h) − f(a)) / h, la pendenza da la secanta.',
    'calc.derivative.summary.word.secant': 'secanta',
    'calc.derivative.summary.word.secant.meaning': 'La dretga tras dus puncts d’ina curva.',
    'calc.derivative.summary.word.tangent': 'tangenta',
    'calc.derivative.summary.word.tangent.meaning':
      'La dretga che tutga la curva en in punct e ha là la medema pendenza.',
    'calc.derivative.summary.word.power': 'regla da la potenza',
    'calc.derivative.summary.word.power.meaning': 'La derivaziun da xⁿ è n · xⁿ⁻¹.',
    'calc.derivative.summary.word.product': 'regla dal product',
    'calc.derivative.summary.word.product.meaning': '(u · v)′ = u′ · v + u · v′.',
    'calc.derivative.summary.word.chain': 'regla da la chadaina',
    'calc.derivative.summary.word.chain.meaning': 'Derivaziun exteriura per derivaziun interna.',
    'calc.derivative.summary.word.outer': 'funcziun exteriura ed interna',
    'calc.derivative.summary.word.outer.meaning':
      'Tar sin(3x) è sin la funcziun exteriura e 3x la funcziun interna.',
    'calc.derivative.use.car.who': 'Ina automobilista',
    'calc.derivative.use.car.said':
      'Suenter 10 minutas è ella ida 12 km, suenter 25 minutas 30 km. Sin questa part è ella ida en media 18 km en 15 minutas, damai 72 km/h. Il tachometer mussa encunter la sveltezza en il mument: la derivaziun da la via tenor il temp.',
    'calc.derivative.use.gradient.who': 'In ciclist sin il pass',
    'calc.derivative.use.gradient.said':
      'In scut mussa 8 % pendenza: 8 m pli ensi sin 100 m. Quai è la pendenza da la tangenta al profil da la via en quest lieu. Pli ensi po la via esser pli stipa u pli plana.',
    'calc.derivative.use.slide.who': 'Ina polimecanica en scolaziun',
    'calc.derivative.use.slide.said':
      'In vagun sin ina rotaia parta da l’ur. Sia via è s(t) = 0,5 · t² en meters suenter t secundas. La derivaziun s′(t) = t è sia sveltezza: suenter 4 s èn quai 4 m/s.',
    'calc.derivative.use.slide.time': 'Temp t en s',
    'calc.derivative.use.slide.position': 'Via s(t)',
    'calc.derivative.use.slide.speed': 'Sveltezza s′(t)',
    'calc.derivative.use.marginal.who': 'In commerziant en scolaziun',
    'calc.derivative.use.marginal.said':
      'In manaschi calculescha cun ils custs K(x) = 0,02x² + 5x + 800 francs per x toc (in exempel). La derivaziun K′(x) sa numna custs marginals: var uschè bler custa in toc dapli. Tar 100 toc èn quai 9 francs.',
    'calc.derivative.use.marginal.units': 'Dumber da tocs x',
    'calc.derivative.use.marginal.cost': 'Custs K(x)',
    'calc.derivative.use.marginal.rate': 'Custs marginals K′(x)',
    'calc.derivative.use.later.who': 'Ina studenta da fisica',
    'calc.derivative.use.later.said':
      'La derivaziun è in utensil per bler che vegn pli tard: sveltezza ed acceleraziun en la fisica, puncts auts e bass da curvas, equaziuns differenzialas. Tgi che la domina segir, ha pli simpel en la fisica e en la tecnica.',
  },
}
