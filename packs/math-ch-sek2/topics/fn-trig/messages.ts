/**
 * Messages of fn.trig (theory.md sections 6, 8, 9 and 11). A `.spoken` key reads π as "Pi" and
 * symbols as words. French NNBSP before ? ! ; and NBSP before :.
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'fn.trig.deg': '{v}°',
    'fn.trig.deg.spoken': '{v} Grad',
    'fn.trig.calculator': 'Taschenrechner erlaubt.',
    'fn.trig.radian.prompt.to-rad': 'Schreibe {deg} im Bogenmass, als Vielfaches von π.',
    'fn.trig.radian.prompt.to-rad.spoken': 'Schreibe {deg} im Bogenmass, als Vielfaches von Pi.',
    'fn.trig.radian.prompt.to-deg': 'Wie viele Grad sind {a}?',
    'fn.trig.radian.prompt.calc-rad': 'Rechne {deg} ins Bogenmass um.',
    'fn.trig.radian.prompt.calc-deg': 'Rechne α = {a} vom Bogenmass in Grad um.',
    'fn.trig.radian.prompt.calc-deg.spoken': 'Rechne Alpha = {a} vom Bogenmass in Grad um.',
    'fn.trig.radian.prompt.arc':
      'Ein Kreis hat den Radius {r} cm. Wie lang ist der Kreisbogen zum Mittelpunktswinkel α = {a}?',
    'fn.trig.radian.prompt.arc.spoken':
      'Ein Kreis hat den Radius {r} Zentimeter. Wie lang ist der Kreisbogen zum Mittelpunktswinkel Alpha = {a}?',
    'fn.trig.radian.round4': 'Runde auf vier Dezimalen.',
    'fn.trig.radian.round2': 'Runde auf zwei Dezimalen.',
    'fn.trig.radian.math': '{m}',
    'fn.trig.radian.prompt.equal': 'Welcher Winkel ist gleich gross wie {deg}?',
    'fn.trig.radian.prompt.mode':
      'Du tippst {key} in den Taschenrechner. Er zeigt {v}. Welcher Modus ist eingestellt?',
    'fn.trig.radian.mode.deg': 'Gradmass (DEG)',
    'fn.trig.radian.mode.rad': 'Bogenmass (RAD)',
    'fn.trig.radian.mode.any': 'Das spielt keine Rolle.',
    'fn.trig.radian.step.half-turn':
      'Ein halber Kreis ist 180° oder im Bogenmass π. Also gilt 180° = π.',
    'fn.trig.radian.step.half-turn.spoken':
      'Ein halber Kreis ist 180 Grad oder im Bogenmass Pi. Also gilt 180 Grad = Pi.',
    'fn.trig.radian.step.to-rad': 'Teile die Gradzahl durch 180 und multipliziere mit π:',
    'fn.trig.radian.step.to-rad.spoken': 'Teile die Gradzahl durch 180 und multipliziere mit Pi:',
    'fn.trig.radian.step.replace-pi': 'Setze für π den Winkel 180° ein:',
    'fn.trig.radian.step.replace-pi.spoken': 'Setze für Pi den Winkel 180 Grad ein:',
    'fn.trig.radian.step.check-size':
      'Schätze zuerst: 1 rad ist etwa 57.3°. Das Ergebnis ist also etwa {v}.',
    'fn.trig.radian.step.check-size.spoken':
      'Schätze zuerst: 1 Radiant ist etwa 57.3 Grad. Das Ergebnis ist also etwa {v}.',
    'fn.trig.radian.step.to-deg': 'Multipliziere mit 180° und teile durch π:',
    'fn.trig.radian.step.to-deg.spoken': 'Multipliziere mit 180 Grad und teile durch Pi:',
    'fn.trig.radian.step.arc-formula': 'Die Bogenlänge ist b = r · α, mit α im Bogenmass.',
    'fn.trig.radian.step.arc-formula.spoken':
      'Die Bogenlänge ist b = r mal Alpha, mit Alpha im Bogenmass.',
    'fn.trig.radian.step.arc-convert': 'Rechne α zuerst ins Bogenmass um:',
    'fn.trig.radian.step.arc-convert.spoken': 'Rechne Alpha zuerst ins Bogenmass um:',
    'fn.trig.radian.step.arc-rad': 'Setze in b = r · α ein:',
    'fn.trig.radian.step.arc-rad.spoken': 'Setze in b = r mal Alpha ein:',
    'fn.trig.radian.step.arc-result': 'Der Bogen ist etwa {b} cm lang.',
    'fn.trig.radian.step.arc-result.spoken': 'Der Bogen ist etwa {b} Zentimeter lang.',
    'fn.trig.radian.step.mode-deg': 'Im Modus DEG gibt {key} den Wert {v}.',
    'fn.trig.radian.step.mode-rad':
      'Im Modus RAD gibt {key} den Wert {v}. Die Zahl gilt dann als Bogenmass.',
    'fn.trig.radian.step.mode-result':
      '{mode, select, deg {Der Rechner zeigt den Wert für Grad: Er ist im Modus DEG.} other {Der Rechner zeigt den Wert für das Bogenmass: Er ist im Modus RAD.}}',
    'fn.trig.radian.hint.half-turn': 'Ein halber Kreis: 180° = π.',
    'fn.trig.radian.hint.half-turn.spoken': 'Ein halber Kreis: 180 Grad = Pi.',
    'fn.trig.radian.hint.to-rad': 'Teile die Gradzahl durch 180 und multipliziere mit π.',
    'fn.trig.radian.hint.to-rad.spoken': 'Teile die Gradzahl durch 180 und multipliziere mit Pi.',
    'fn.trig.radian.hint.replace-pi': 'Setze für π den Winkel 180° ein.',
    'fn.trig.radian.hint.replace-pi.spoken': 'Setze für Pi den Winkel 180 Grad ein.',
    'fn.trig.radian.hint.to-deg': 'Multipliziere mit 180 und teile durch π.',
    'fn.trig.radian.hint.to-deg.spoken': 'Multipliziere mit 180 und teile durch Pi.',
    'fn.trig.radian.hint.arc':
      'Der ganze Kreis hat den Umfang 2πr. Welcher Teil davon ist der Bogen?',
    'fn.trig.radian.hint.arc.spoken':
      'Der ganze Kreis hat den Umfang 2 Pi r. Welcher Teil davon ist der Bogen?',
    'fn.trig.radian.hint.arc-rad': 'Mit α im Bogenmass gilt einfach b = r · α.',
    'fn.trig.radian.hint.arc-rad.spoken': 'Mit Alpha im Bogenmass gilt einfach b = r mal Alpha.',
    'fn.trig.radian.hint.mode':
      'Welchen Wert hätte die Rechnung im Gradmass? Den kennst du ohne Rechner.',
    'fn.trig.radian.hint.mode-check': 'Vergleiche den angezeigten Wert mit dem Wert im Gradmass.',
    'fn.trig.radian.feedback.pi-is-full-turn':
      'π ist ein halber Kreis, nicht ein ganzer: 180° = π.',
    'fn.trig.radian.feedback.pi-is-full-turn.spoken':
      'Pi ist ein halber Kreis, nicht ein ganzer: 180 Grad = Pi.',
    'fn.trig.radian.feedback.factor-inverted':
      'Der Faktor ist umgedreht. Von Grad ins Bogenmass rechnest du mal π durch 180. 1 rad ist etwa 57°: Die Zahl im Bogenmass ist kleiner als die Gradzahl.',
    'fn.trig.radian.feedback.factor-inverted.spoken':
      'Der Faktor ist umgedreht. Von Grad ins Bogenmass rechnest du mal Pi durch 180. 1 Radiant ist etwa 57 Grad: Die Zahl im Bogenmass ist kleiner als die Gradzahl.',
    'fn.trig.radian.feedback.arc-degrees':
      'In b = r · α muss α im Bogenmass stehen, nicht in Grad. Rechne den Winkel zuerst um.',
    'fn.trig.radian.feedback.arc-degrees.spoken':
      'In b = r mal Alpha muss Alpha im Bogenmass stehen, nicht in Grad. Rechne den Winkel zuerst um.',
    'fn.trig.radian.feedback.arc-no-two': 'Der ganze Kreisumfang ist 2πr. Dir fehlt die 2.',
    'fn.trig.radian.feedback.arc-no-two.spoken':
      'Der ganze Kreisumfang ist 2 Pi r. Dir fehlt die 2.',
    'fn.trig.radian.lesson.arc':
      'Ein Winkel am Mittelpunkt schneidet aus dem Einheitskreis einen Bogen. Seine Länge ist das Bogenmass des Winkels. Für 60° ist der Bogen π/3 lang.',
    'fn.trig.radian.lesson.arc.spoken':
      'Ein Winkel am Mittelpunkt schneidet aus dem Einheitskreis einen Bogen. Seine Länge ist das Bogenmass des Winkels. Für 60 Grad ist der Bogen Pi Drittel lang.',
    'fn.trig.radian.lesson.half':
      'Der halbe Kreis hat die Bogenlänge π, der ganze 2π. Darum gilt 180° = π und 90° = π/2. Jeder Winkel im Bogenmass ist ein Teil einer halben Umdrehung.',
    'fn.trig.radian.lesson.half.spoken':
      'Der halbe Kreis hat die Bogenlänge Pi, der ganze 2 Pi. Darum gilt 180 Grad = Pi und 90 Grad = Pi halbe. Jeder Winkel im Bogenmass ist ein Teil einer halben Umdrehung.',
    'fn.trig.radian.lesson.radius':
      'Bei einem Kreis mit Radius r ist der Bogen r-mal so lang: b = r · α, mit α im Bogenmass.',
    'fn.trig.radian.lesson.radius.spoken':
      'Bei einem Kreis mit Radius r ist der Bogen r-mal so lang: b = r mal Alpha, mit Alpha im Bogenmass.',
    'fn.trig.radian.lesson.practice': 'Jetzt du.',
    'fn.trig.graph.all-reals': 'alle reellen Zahlen',
    'fn.trig.graph.prompt.value': 'Berechne {at} exakt, ohne Taschenrechner.',
    'fn.trig.graph.prompt.range': 'Welchen Wertebereich hat {f}?',
    'fn.trig.graph.prompt.period': 'Welche Periode hat {f}?',
    'fn.trig.graph.prompt.extreme':
      'Gegeben ist {f}. {ask, select, max {Was ist der grösste Wert von f?} min {Was ist der kleinste Wert von f?} amp {Wie gross ist die Amplitude?} other {Auf welcher Höhe liegt die Mittellinie?}}',
    'fn.trig.graph.prompt.period-of': 'Bestimme die Periode p von {f}.',
    'fn.trig.graph.prompt.b-of':
      'Eine Schwingung {f} hat die Periode {p} s. Bestimme b (mit b > 0).',
    'fn.trig.graph.prompt.b-of.spoken':
      'Eine Schwingung {f} hat die Periode {p} Sekunden. Bestimme b, mit b grösser als 0.',
    'fn.trig.graph.prompt.period-time':
      'Eine Schwingung ist gegeben durch {f}, t in Sekunden. Bestimme die Periode p.',
    'fn.trig.graph.prompt.shift':
      'Gegeben ist {f}. Um wie viel ist der Graph von f gegenüber dem Graphen von {g} nach rechts verschoben? Eine Verschiebung nach links gibst du negativ an.',
    'fn.trig.graph.prompt.read.plain':
      'Der Graph von {f} mit a > 0 hat bei x = {x1} einen Hochpunkt mit y = {max}. Der nächste Tiefpunkt liegt bei x = {x2} mit y = {min}. Bestimme a, d und die Periode p.',
    'fn.trig.graph.prompt.read.plain.spoken':
      'Der Graph von {f} mit a grösser als 0 hat bei x = {x1} einen Hochpunkt mit y = {max}. Der nächste Tiefpunkt liegt bei x = {x2} mit y = {min}. Bestimme a, d und die Periode p.',
    'fn.trig.graph.prompt.read.wheel':
      'Eine Gondel eines Riesenrads ist nach {x1} min am höchsten Punkt, {max} m über dem Boden. Nach {x2} min ist sie zum ersten Mal am tiefsten Punkt, {min} m über dem Boden. Ihre Höhe ist {f}, t in Minuten. Bestimme a, d und die Periode p in Minuten.',
    'fn.trig.graph.prompt.read.wheel.spoken':
      'Eine Gondel eines Riesenrads ist nach {x1} Minuten am höchsten Punkt, {max} Meter über dem Boden. Nach {x2} Minuten ist sie zum ersten Mal am tiefsten Punkt, {min} Meter über dem Boden. Ihre Höhe ist {f}, t in Minuten. Bestimme a, d und die Periode p in Minuten.',
    'fn.trig.graph.step.to-deg': 'Die Zahl {x} entspricht dem Winkel {deg}.',
    'fn.trig.graph.step.circle.sin':
      'Auf dem Einheitskreis ist der Sinus die y-Koordinate des Punktes P.',
    'fn.trig.graph.step.circle.cos':
      'Auf dem Einheitskreis ist der Kosinus die x-Koordinate des Punktes P.',
    'fn.trig.graph.step.value-result': 'Also gilt {eq}.',
    'fn.trig.graph.step.range-sin':
      'Der Sinus ist die y-Koordinate eines Punktes auf dem Einheitskreis. Er nimmt alle Werte von −1 bis 1 an, keine anderen.',
    'fn.trig.graph.step.range-cos':
      'Der Kosinus ist die x-Koordinate eines Punktes auf dem Einheitskreis. Er nimmt alle Werte von −1 bis 1 an, keine anderen.',
    'fn.trig.graph.step.period-sin':
      'Nach einer ganzen Umdrehung, also nach 2π, ist der Punkt wieder am selben Ort. Die Periode von sin x ist 2π.',
    'fn.trig.graph.step.period-sin.spoken':
      'Nach einer ganzen Umdrehung, also nach 2 Pi, ist der Punkt wieder am selben Ort. Die Periode von Sinus x ist 2 Pi.',
    'fn.trig.graph.step.period-cos':
      'Nach einer ganzen Umdrehung, also nach 2π, ist der Punkt wieder am selben Ort. Die Periode von cos x ist 2π.',
    'fn.trig.graph.step.period-cos.spoken':
      'Nach einer ganzen Umdrehung, also nach 2 Pi, ist der Punkt wieder am selben Ort. Die Periode von Kosinus x ist 2 Pi.',
    'fn.trig.graph.step.period-tan':
      'Es gilt tan x = sin x : cos x. Nach einer halben Umdrehung haben Sinus und Kosinus beide das Vorzeichen gewechselt, der Quotient bleibt gleich. Die Periode von tan x ist π.',
    'fn.trig.graph.step.period-tan.spoken':
      'Es gilt Tangens x = Sinus x durch Kosinus x. Nach einer halben Umdrehung haben Sinus und Kosinus beide das Vorzeichen gewechselt, der Quotient bleibt gleich. Die Periode von Tangens x ist Pi.',
    'fn.trig.graph.step.read-ad': 'Lies ab: a = {a} und d = {d}.',
    'fn.trig.graph.step.amp': 'Die Amplitude ist der Betrag von a, also {a}.',
    'fn.trig.graph.step.midline': 'Die Mittellinie ist die Gerade y = {d}.',
    'fn.trig.graph.step.max':
      'Der grösste Wert liegt um die Amplitude über der Mittellinie: {d} + {a} = {v}.',
    'fn.trig.graph.step.min':
      'Der kleinste Wert liegt um die Amplitude unter der Mittellinie: {d} − {a} = {v}.',
    'fn.trig.graph.step.period-idea':
      'Hier ist b = {b}. Eine ganze Periode ist durchlaufen, wenn b mal x um 2π gewachsen ist.',
    'fn.trig.graph.step.period-idea.spoken':
      'Hier ist b = {b}. Eine ganze Periode ist durchlaufen, wenn b mal x um 2 Pi gewachsen ist.',
    'fn.trig.graph.step.period-formula': 'Also gilt:',
    'fn.trig.graph.step.b-idea': 'Für die Periode gilt p = 2π : b, also auch b = 2π : p.',
    'fn.trig.graph.step.b-idea.spoken':
      'Für die Periode gilt p = 2 Pi durch b, also auch b = 2 Pi durch p.',
    'fn.trig.graph.step.b-formula': 'Setze die Periode ein:',
    'fn.trig.graph.step.factor-out': 'Klammere im Argument zuerst {b} aus: {eq}.',
    'fn.trig.graph.step.bracket-zero':
      'Die Klammer ist 0 bei {eq}, also bei {x}. Dort hat f das Argument 0, wie g bei x = 0.',
    'fn.trig.graph.step.shift-result':
      '{dir, select, right {Der Graph ist um {c} nach rechts verschoben: {eq}.} other {Der Graph ist um {c} nach links verschoben: {eq}.}}',
    'fn.trig.graph.step.read-a':
      'Die Amplitude ist die halbe Differenz von grösstem und kleinstem Wert:',
    'fn.trig.graph.step.read-d':
      'Die Mittellinie liegt genau zwischen grösstem und kleinstem Wert:',
    'fn.trig.graph.step.read-p': 'Vom Hochpunkt bis zum nächsten Tiefpunkt ist eine halbe Periode:',
    'fn.trig.graph.step.read-result': 'Also a = {a}, d = {d} und p = {p}.',
    'fn.trig.graph.step.read-entries': 'In die Felder: {a} a {d} d {p} p.',
    'fn.trig.graph.hint.to-deg': 'Rechne x zuerst in Grad um: π entspricht 180°.',
    'fn.trig.graph.hint.to-deg.spoken': 'Rechne x zuerst in Grad um: Pi entspricht 180 Grad.',
    'fn.trig.graph.hint.circle':
      'Suche den Punkt auf dem Einheitskreis. Der Sinus ist seine y-Koordinate, der Kosinus seine x-Koordinate.',
    'fn.trig.graph.hint.property': 'Denk an den Punkt, der auf dem Einheitskreis läuft.',
    'fn.trig.graph.hint.property-range':
      'Wie gross und wie klein kann eine Koordinate auf dem Einheitskreis werden?',
    'fn.trig.graph.hint.property-period': 'Nach welcher Strecke wiederholen sich die Werte?',
    'fn.trig.graph.hint.extreme':
      'Die Zahl vor dem Sinus streckt in y-Richtung. Die Zahl am Schluss verschiebt nach oben oder unten.',
    'fn.trig.graph.hint.extreme-max': 'Der grösste Wert ist Mittellinie plus Amplitude.',
    'fn.trig.graph.hint.extreme-min': 'Der kleinste Wert ist Mittellinie minus Amplitude.',
    'fn.trig.graph.hint.extreme-amp': 'Die Amplitude ist ein Abstand. Sie ist nie negativ.',
    'fn.trig.graph.hint.extreme-mid': 'Die Mittellinie verschiebt sich mit der Zahl am Schluss.',
    'fn.trig.graph.hint.period': 'Je grösser b ist, desto schneller schwingt die Funktion.',
    'fn.trig.graph.hint.period-formula': 'Es gilt p = 2π : b.',
    'fn.trig.graph.hint.period-formula.spoken': 'Es gilt p = 2 Pi durch b.',
    'fn.trig.graph.hint.shift': 'Für welches x ist die Klammer im Argument 0?',
    'fn.trig.graph.hint.factor-out': 'Klammere im Argument die Zahl vor x aus.',
    'fn.trig.graph.hint.bracket-zero':
      'Ist die Klammer bei einem positiven x gleich 0, ist der Graph nach rechts verschoben.',
    'fn.trig.graph.hint.read': 'a und d erhältst du aus dem grössten und dem kleinsten Wert.',
    'fn.trig.graph.hint.read-p': 'Vom Hochpunkt bis zum nächsten Tiefpunkt ist eine halbe Periode.',
    'fn.trig.graph.feedback.period-is-b':
      'b ist nicht die Periode. Je grösser b, desto kürzer die Periode: p = 2π : b.',
    'fn.trig.graph.feedback.period-is-b.spoken':
      'b ist nicht die Periode. Je grösser b, desto kürzer die Periode: p = 2 Pi durch b.',
    'fn.trig.graph.feedback.shift-unfactored':
      'Klammere zuerst die Zahl vor x aus. Erst dann siehst du die Verschiebung in der Klammer.',
    'fn.trig.graph.feedback.shift-sign':
      'Achte auf das Vorzeichen: Bei x − c ist die Klammer bei x = c gleich 0. Ein Minus in der Klammer heisst: nach rechts.',
    'fn.trig.graph.feedback.amplitude-sign':
      'Die Amplitude ist ein Abstand und darum nie negativ: Sie ist der Betrag von a. Ein negatives a spiegelt nur an der Mittellinie.',
    'fn.trig.graph.feedback.max-without-d':
      'Denk an die Verschiebung d. Die Mittellinie liegt bei y = d, der grösste und der kleinste Wert liegen um die Amplitude darüber und darunter.',
    'fn.trig.graph.feedback.period-from-half':
      'Vom Hochpunkt bis zum nächsten Tiefpunkt ist nur eine halbe Periode. Die ganze Periode ist doppelt so lang.',
    'fn.trig.graph.lesson.wheel':
      'Ein Riesenrad hat den Radius 3 m, die Achse ist 4 m hoch, eine Umdrehung dauert 6 Minuten. Die Höhe einer Gondel ist eine Sinuswelle.',
    'fn.trig.graph.lesson.wheel.spoken':
      'Ein Riesenrad hat den Radius 3 Meter, die Achse ist 4 Meter hoch, eine Umdrehung dauert 6 Minuten. Die Höhe einer Gondel ist eine Sinuswelle.',
    'fn.trig.graph.lesson.parts':
      'Der Radius ist die Amplitude a = 3, die Achshöhe die Mittellinie d = 4, eine Umdrehung die Periode p = 6. So entsteht {f}.',
    'fn.trig.graph.lesson.general':
      'Allgemein gilt für {f}: Amplitude |a|, Periode p = 2π : b, Verschiebung c nach rechts, Mittellinie y = d.',
    'fn.trig.graph.lesson.general.spoken':
      'Allgemein gilt für {f}: Amplitude Betrag von a, Periode p = 2 Pi durch b, Verschiebung c nach rechts, Mittellinie y = d.',
    'fn.trig.graph.lesson.practice': 'Jetzt du.',
    'fn.trig.equation.prompt.smallest': 'Bestimme die kleinste positive Lösung von {eq}.',
    'fn.trig.equation.prompt.count': 'Wie viele Lösungen hat {eq} mit 0 ≤ x < 2π?',
    'fn.trig.equation.prompt.count.spoken':
      'Wie viele Lösungen hat {eq} mit x von 0 bis unter 2 Pi?',
    'fn.trig.equation.prompt.set': 'Welches ist die Lösungsmenge von {eq} mit 0 ≤ x < 2π?',
    'fn.trig.equation.prompt.set.spoken':
      'Welches ist die Lösungsmenge von {eq} mit x von 0 bis unter 2 Pi?',
    'fn.trig.equation.prompt.degrees': 'Bestimme die kleinste positive Lösung von {eq} in Grad.',
    'fn.trig.equation.prompt.largest': 'Bestimme die grösste Lösung von {eq} mit 0 ≤ x < 2π.',
    'fn.trig.equation.prompt.largest.spoken':
      'Bestimme die grösste Lösung von {eq} mit x von 0 bis unter 2 Pi.',
    'fn.trig.equation.step.principal':
      'Eine erste Lösung gibt der Einheitskreis oder der Taschenrechner:',
    'fn.trig.equation.step.only-one':
      '{fn, select, sin {Der Punkt liegt ganz oben oder ganz unten auf dem Einheitskreis. In einer Umdrehung gibt es nur diese eine Lösung.} other {Der Punkt liegt ganz links oder ganz rechts auf dem Einheitskreis. In einer Umdrehung gibt es nur diese eine Lösung.}}',
    'fn.trig.equation.step.mirror.sin':
      'Den gleichen Sinus hat der Punkt, der an der y-Achse gespiegelt ist:',
    'fn.trig.equation.step.mirror.cos':
      'Den gleichen Kosinus hat der Punkt, der an der x-Achse gespiegelt ist:',
    'fn.trig.equation.step.mirror.tan':
      'Der Tangens hat die Periode π. Eine halbe Umdrehung weiter liegt die zweite Lösung:',
    'fn.trig.equation.step.mirror.tan.spoken':
      'Der Tangens hat die Periode Pi. Eine halbe Umdrehung weiter liegt die zweite Lösung:',
    'fn.trig.equation.step.add-turn':
      'Die erste Lösung ist negativ. Eine ganze Umdrehung dazu gibt eine positive Lösung:',
    'fn.trig.equation.step.all':
      '{unit, select, rad {Die Lösungen mit 0 ≤ x < 2π sind {set}.} u {Die Lösungen für u in der ersten Umdrehung sind {set}.} other {Die Lösungen zwischen 0° und 360° sind in Grad {set}.}}',
    'fn.trig.equation.step.all.spoken':
      '{unit, select, rad {Die Lösungen mit x von 0 bis unter 2 Pi sind {set}.} u {Die Lösungen für u in der ersten Umdrehung sind {set}.} other {Die Lösungen zwischen 0 und 360 Grad sind in Grad {set}.}}',
    'fn.trig.equation.step.smallest': 'Die kleinste positive Lösung ist {x}.',
    'fn.trig.equation.step.smallest-deg': 'Die kleinste positive Lösung ist {x}.',
    'fn.trig.equation.step.set-result': 'Die Lösungsmenge ist {set}.',
    'fn.trig.equation.step.count-range':
      '{fn, select, sin {Der Sinus} other {Der Kosinus}} nimmt nur Werte von −1 bis 1 an.',
    'fn.trig.equation.step.count-none': 'Der Wert {c} liegt nicht zwischen −1 und 1.',
    'fn.trig.equation.step.count-one':
      '{top, select, yes {Den Wert 1 hat nur ein einziger Punkt des Einheitskreises.} other {Den Wert −1 hat nur ein einziger Punkt des Einheitskreises.}}',
    'fn.trig.equation.step.count-two.sin':
      'Zwei Punkte des Einheitskreises haben die y-Koordinate {c}. Sie liegen gespiegelt an der y-Achse.',
    'fn.trig.equation.step.count-two.cos':
      'Zwei Punkte des Einheitskreises haben die x-Koordinate {c}. Sie liegen gespiegelt an der x-Achse.',
    'fn.trig.equation.step.count-tan':
      'Der Tangens nimmt jeden Wert an und hat die Periode π. In einer ganzen Umdrehung gibt es darum genau zwei Lösungen.',
    'fn.trig.equation.step.count-tan.spoken':
      'Der Tangens nimmt jeden Wert an und hat die Periode Pi. In einer ganzen Umdrehung gibt es darum genau zwei Lösungen.',
    'fn.trig.equation.step.count-result':
      '{n, plural, one {Es gibt genau # Lösung.} other {Es gibt # Lösungen.}}',
    'fn.trig.equation.step.isolate':
      'Isoliere zuerst wie bei einer linearen Gleichung: Bringe die Zahl auf die andere Seite und teile durch {k}.',
    'fn.trig.equation.step.double-sub':
      'Setze u = 2x. Läuft x von 0 bis 2π, so läuft u von 0 bis 4π: zwei ganze Umdrehungen. Löse zuerst für u.',
    'fn.trig.equation.step.double-sub.spoken':
      'Setze u = 2 x. Läuft x von 0 bis 2 Pi, so läuft u von 0 bis 4 Pi: zwei ganze Umdrehungen. Löse zuerst für u.',
    'fn.trig.equation.step.double-u':
      'In jeder Umdrehung gibt es {n, plural, one {eine Lösung} other {# Lösungen}} für u. Mit der zweiten Umdrehung, also plus 2π, ist u in {set}.',
    'fn.trig.equation.step.double-u.spoken':
      'In jeder Umdrehung gibt es {n, plural, one {eine Lösung} other {# Lösungen}} für u. Mit der zweiten Umdrehung, also plus 2 Pi, ist u in {set}.',
    'fn.trig.equation.step.double-halve': 'Teile durch 2, dann ist x in {set}.',
    'fn.trig.equation.step.largest': 'Die grösste Lösung ist {x}.',
    'fn.trig.equation.hint.tan':
      'Der Tangens hat die Periode π: Mit x₀ ist auch x₀ + π eine Lösung.',
    'fn.trig.equation.hint.tan.spoken':
      'Der Tangens hat die Periode Pi: Mit x null ist auch x null plus Pi eine Lösung.',
    'fn.trig.equation.hint.positive': 'Ist deine Lösung negativ, addiere 2π.',
    'fn.trig.equation.hint.positive.spoken': 'Ist deine Lösung negativ, addiere 2 Pi.',
    'fn.trig.equation.hint.principal.sin':
      'Welcher Winkel im ersten Quadranten hat diesen Sinus? Denk an die Tabelle der speziellen Werte.',
    'fn.trig.equation.hint.principal.cos':
      'Welcher Winkel im ersten Quadranten hat diesen Kosinus? Denk an die Tabelle der speziellen Werte.',
    'fn.trig.equation.hint.mirror.sin': 'Den gleichen Sinus haben x und π − x.',
    'fn.trig.equation.hint.mirror.sin.spoken': 'Den gleichen Sinus haben x und Pi minus x.',
    'fn.trig.equation.hint.mirror.cos': 'Den gleichen Kosinus haben x und 2π − x.',
    'fn.trig.equation.hint.mirror.cos.spoken': 'Den gleichen Kosinus haben x und 2 Pi minus x.',
    'fn.trig.equation.hint.count-range':
      'Kann der Sinus oder der Kosinus diesen Wert überhaupt haben?',
    'fn.trig.equation.hint.count-circle':
      'Wie viele Punkte auf dem Einheitskreis gehören zu diesem Wert?',
    'fn.trig.equation.hint.set-check': 'Prüfe jede Zahl der Menge: Stimmt die Gleichung?',
    'fn.trig.equation.hint.isolate':
      'Isoliere zuerst sin x oder cos x, wie bei einer linearen Gleichung.',
    'fn.trig.equation.hint.degrees':
      'In Grad: Den gleichen Sinus haben x und 180° − x, den gleichen Kosinus x und 360° − x.',
    'fn.trig.equation.hint.degrees.spoken':
      'In Grad: Den gleichen Sinus haben x und 180 Grad minus x, den gleichen Kosinus x und 360 Grad minus x.',
    'fn.trig.equation.hint.double-sub': 'Setze u = 2x und löse zuerst nach u.',
    'fn.trig.equation.hint.double-range':
      'Für 0 ≤ x < 2π läuft u = 2x von 0 bis 4π: zwei Umdrehungen.',
    'fn.trig.equation.hint.double-range.spoken':
      'Für x von 0 bis unter 2 Pi läuft u = 2 x von 0 bis 4 Pi: zwei Umdrehungen.',
    'fn.trig.equation.feedback.one-solution':
      'Der Taschenrechner gibt nur eine Lösung. Auf dem Einheitskreis haben meistens zwei Punkte denselben Wert.',
    'fn.trig.equation.feedback.negative-start':
      'Der Taschenrechner gibt einen negativen Winkel. Gesucht ist eine positive Lösung: Addiere eine ganze Umdrehung oder nimm die gespiegelte Lösung.',
    'fn.trig.equation.feedback.cos-sign-lost':
      'Achte auf das Minus: Der Kosinus ist im zweiten und dritten Quadranten negativ.',
    'fn.trig.equation.feedback.isolate-wrong':
      'Beim Isolieren ist ein Vorzeichen verloren gegangen. Bringe die Zahl mit dem umgekehrten Vorzeichen auf die andere Seite und teile dann durch den Faktor.',
    'fn.trig.equation.feedback.tan-count':
      'Der Tangens hat die Periode π. Von 0 bis 2π gibt es darum genau zwei Lösungen.',
    'fn.trig.equation.feedback.tan-count.spoken':
      'Der Tangens hat die Periode Pi. Von 0 bis 2 Pi gibt es darum genau zwei Lösungen.',
    'fn.trig.equation.lesson.mirror':
      'Die Gleichung sin x = 1/2 fragt: Welche Punkte auf dem Einheitskreis liegen auf der Höhe 1/2? Es sind zwei, gespiegelt an der y-Achse: π/6 und π − π/6 = 5π/6.',
    'fn.trig.equation.lesson.mirror.spoken':
      'Die Gleichung Sinus x = ein Halb fragt: Welche Punkte auf dem Einheitskreis liegen auf der Höhe ein Halb? Es sind zwei, gespiegelt an der y-Achse: Pi Sechstel und Pi minus Pi Sechstel = 5 Pi Sechstel.',
    'fn.trig.equation.lesson.rule':
      'Zum gleichen Sinus gehören x und π − x, zum gleichen Kosinus x und 2π − x. Für |c| < 1 gibt es in einer Umdrehung immer zwei Lösungen.',
    'fn.trig.equation.lesson.rule.spoken':
      'Zum gleichen Sinus gehören x und Pi minus x, zum gleichen Kosinus x und 2 Pi minus x. Ist der Betrag von c kleiner als 1, gibt es in einer Umdrehung immer zwei Lösungen.',
    'fn.trig.equation.lesson.table':
      'Die Wertetabelle zeigt sin x von 0 bis π. Der Wert 0.5 kommt zweimal vor: bei π/6 und bei 5π/6. Die Werte sind symmetrisch zu π/2.',
    'fn.trig.equation.lesson.table.spoken':
      'Die Wertetabelle zeigt Sinus x von 0 bis Pi. Der Wert 0.5 kommt zweimal vor: bei Pi Sechstel und bei 5 Pi Sechstel. Die Werte sind symmetrisch zu Pi halbe.',
    'fn.trig.equation.lesson.table-negative':
      'Von π bis 2π ist der Sinus negativ. Für sin x = −1/2 suchst du darum dort: 7π/6 und 11π/6.',
    'fn.trig.equation.lesson.table-negative.spoken':
      'Von Pi bis 2 Pi ist der Sinus negativ. Für Sinus x = minus ein Halb suchst du darum dort: 7 Pi Sechstel und 11 Pi Sechstel.',
    'fn.trig.equation.lesson.practice': 'Jetzt du.',
    'fn.trig.summary.h-radian': 'Das Bogenmass',
    'fn.trig.summary.radian':
      'Das Bogenmass eines Winkels ist die Länge seines Bogens auf dem Einheitskreis. 180° entsprechen π.',
    'fn.trig.summary.radian.spoken':
      'Das Bogenmass eines Winkels ist die Länge seines Bogens auf dem Einheitskreis. 180 Grad entsprechen Pi.',
    'fn.trig.summary.circle': 'Der Bogen zu 60° ist auf dem Einheitskreis π/3 lang.',
    'fn.trig.summary.circle.spoken':
      'Der Bogen zu 60 Grad ist auf dem Einheitskreis Pi Drittel lang.',
    'fn.trig.summary.h-graph': 'Sinus und Kosinus als Funktionen',
    'fn.trig.summary.graph':
      'sin x und cos x sind für alle x definiert, nehmen Werte von −1 bis 1 an und haben die Periode 2π. tan x hat die Periode π.',
    'fn.trig.summary.graph.spoken':
      'Sinus x und Kosinus x sind für alle x definiert, nehmen Werte von −1 bis 1 an und haben die Periode 2 Pi. Tangens x hat die Periode Pi.',
    'fn.trig.summary.general':
      'Die allgemeine Sinusfunktion: Amplitude |a|, Periode 2π : b, Verschiebung c nach rechts, Mittellinie y = d.',
    'fn.trig.summary.general.spoken':
      'Die allgemeine Sinusfunktion: Amplitude Betrag von a, Periode 2 Pi durch b, Verschiebung c nach rechts, Mittellinie y = d.',
    'fn.trig.summary.read':
      'Aus Hoch- und Tiefpunkt: a ist die halbe Differenz, d der Mittelwert, und vom Hoch- zum Tiefpunkt ist eine halbe Periode.',
    'fn.trig.summary.h-equation': 'Trigonometrische Gleichungen',
    'fn.trig.summary.equation':
      'Eine Lösung x₀ gibt der Einheitskreis oder der Rechner. Die zweite Lösung in [0, 2π) kommt aus der Spiegelung.',
    'fn.trig.summary.equation.spoken':
      'Eine Lösung x null gibt der Einheitskreis oder der Rechner. Die zweite Lösung zwischen 0 und 2 Pi kommt aus der Spiegelung.',
    'fn.trig.summary.count':
      'sin x = c und cos x = c haben von 0 bis 2π zwei Lösungen für |c| < 1, eine für |c| = 1 und keine für |c| > 1. tan x = c hat immer zwei.',
    'fn.trig.summary.count.spoken':
      'Sinus x = c und Kosinus x = c haben von 0 bis 2 Pi zwei Lösungen, wenn der Betrag von c kleiner als 1 ist, eine für Betrag 1 und keine für Betrag grösser als 1. Tangens x = c hat immer zwei.',
    'fn.trig.summary.word.radian': 'Bogenmass',
    'fn.trig.summary.word.radian.meaning':
      'Ein Winkel, gemessen als Bogenlänge auf dem Einheitskreis.',
    'fn.trig.summary.word.amplitude': 'Amplitude',
    'fn.trig.summary.word.amplitude.meaning': 'Der Abstand vom grössten Wert zur Mittellinie.',
    'fn.trig.summary.word.period': 'Periode',
    'fn.trig.summary.word.period.meaning': 'Die Länge, nach der sich die Werte wiederholen.',
    'fn.trig.summary.word.phase': 'Phasenverschiebung',
    'fn.trig.summary.word.phase.meaning':
      'Wie weit der Graph nach rechts oder links verschoben ist.',
    'fn.trig.summary.word.midline': 'Mittellinie',
    'fn.trig.summary.word.midline.meaning':
      'Die Gerade y = d genau zwischen Hoch- und Tiefpunkten.',
    'fn.trig.summary.word.solution-set': 'Lösungsmenge',
    'fn.trig.summary.word.solution-set.meaning': 'Alle Lösungen einer Gleichung zusammen.',
    'fn.trig.use.wheel.who': 'Auf dem Riesenrad',
    'fn.trig.use.wheel.said':
      'Ein Riesenrad mit 3 m Radius dreht sich alle 6 Minuten einmal, die Achse ist 4 m hoch. Die Höhe deiner Gondel steigt und fällt wie eine Sinuswelle, zwischen 1 m und 7 m.',
    'fn.trig.use.wheel.time': 'Zeit t in Minuten',
    'fn.trig.use.wheel.height': 'Höhe der Gondel',
    'fn.trig.use.mains.who': 'Elektronikerin EFZ oder Elektroniker EFZ',
    'fn.trig.use.mains.said':
      'Die Netzspannung in der Steckdose ist eine Sinusschwingung mit 50 Hz und einem Scheitelwert von etwa 325 V. Die 230 V sind der Effektivwert, nicht der grösste Wert.',
    'fn.trig.use.mains.time': 'Zeit t in Millisekunden',
    'fn.trig.use.mains.voltage': 'Spannung',
    'fn.trig.use.cam.who': 'Mechatronikerin EFZ oder Mechatroniker EFZ',
    'fn.trig.use.cam.said':
      'Ein Band läuft über eine Rolle mit 40 mm Radius. Wie lang ist das Stück, das die Rolle berührt? Mit dem Winkel im Bogenmass ist es einfach b = r · α.',
    'fn.trig.use.cam.angle': 'Winkel α im Bogenmass',
    'fn.trig.use.cam.length': 'Bogenlänge',
    'fn.trig.use.later.who': 'Weiter in Physik und Technik',
    'fn.trig.use.later.said':
      'Pendel, Federn, Schall und Licht schwingen. Amplitude, Periode und Phase beschreiben jede solche Schwingung. Ableitungen von sin und cos gibt es nur im Bogenmass so einfach.',
  },
  'fr-CH': {
    'fn.trig.deg': '{v}°',
    'fn.trig.deg.spoken': '{v} degrés',
    'fn.trig.calculator': 'Calculatrice autorisée.',
    'fn.trig.radian.prompt.to-rad': 'Écris {deg} en radians, comme multiple de π.',
    'fn.trig.radian.prompt.to-rad.spoken': 'Écris {deg} en radians, comme multiple de pi.',
    'fn.trig.radian.prompt.to-deg': 'Combien de degrés font {a} ?',
    'fn.trig.radian.prompt.calc-rad': 'Convertis {deg} en radians.',
    'fn.trig.radian.prompt.calc-deg': 'Convertis α = {a} des radians en degrés.',
    'fn.trig.radian.prompt.calc-deg.spoken': 'Convertis alpha = {a} des radians en degrés.',
    'fn.trig.radian.prompt.arc':
      'Un cercle a un rayon de {r} cm. Quelle est la longueur de l’arc pour l’angle au centre α = {a} ?',
    'fn.trig.radian.prompt.arc.spoken':
      'Un cercle a un rayon de {r} centimètres. Quelle est la longueur de l’arc pour l’angle au centre alpha = {a} ?',
    'fn.trig.radian.round4': 'Arrondis à quatre décimales.',
    'fn.trig.radian.round2': 'Arrondis à deux décimales.',
    'fn.trig.radian.math': '{m}',
    'fn.trig.radian.prompt.equal': 'Quel angle est égal à {deg} ?',
    'fn.trig.radian.prompt.mode':
      'Tu tapes {key} sur la calculatrice. Elle affiche {v}. Dans quel mode est-elle ?',
    'fn.trig.radian.mode.deg': 'Degrés (DEG)',
    'fn.trig.radian.mode.rad': 'Radians (RAD)',
    'fn.trig.radian.mode.any': 'Cela ne change rien.',
    'fn.trig.radian.step.half-turn': 'Un demi-cercle fait 180° ou π en radians. Donc 180° = π.',
    'fn.trig.radian.step.half-turn.spoken':
      'Un demi-cercle fait 180 degrés ou pi en radians. Donc 180 degrés = pi.',
    'fn.trig.radian.step.to-rad': 'Divise les degrés par 180 et multiplie par π :',
    'fn.trig.radian.step.to-rad.spoken': 'Divise les degrés par 180 et multiplie par pi :',
    'fn.trig.radian.step.replace-pi': 'Remplace π par l’angle 180° :',
    'fn.trig.radian.step.replace-pi.spoken': 'Remplace pi par l’angle 180 degrés :',
    'fn.trig.radian.step.check-size':
      'Estime d’abord : 1 rad vaut environ 57,3°. Le résultat est donc d’environ {v}.',
    'fn.trig.radian.step.check-size.spoken':
      'Estime d’abord : 1 radian vaut environ 57,3 degrés. Le résultat est donc d’environ {v}.',
    'fn.trig.radian.step.to-deg': 'Multiplie par 180° et divise par π :',
    'fn.trig.radian.step.to-deg.spoken': 'Multiplie par 180 degrés et divise par pi :',
    'fn.trig.radian.step.arc-formula': 'La longueur de l’arc est b = r · α, avec α en radians.',
    'fn.trig.radian.step.arc-formula.spoken':
      'La longueur de l’arc est b = r fois alpha, avec alpha en radians.',
    'fn.trig.radian.step.arc-convert': 'Convertis d’abord α en radians :',
    'fn.trig.radian.step.arc-convert.spoken': 'Convertis d’abord alpha en radians :',
    'fn.trig.radian.step.arc-rad': 'Remplace dans b = r · α :',
    'fn.trig.radian.step.arc-rad.spoken': 'Remplace dans b = r fois alpha :',
    'fn.trig.radian.step.arc-result': 'L’arc mesure environ {b} cm.',
    'fn.trig.radian.step.arc-result.spoken': 'L’arc mesure environ {b} centimètres.',
    'fn.trig.radian.step.mode-deg': 'En mode DEG, {key} donne {v}.',
    'fn.trig.radian.step.mode-rad':
      'En mode RAD, {key} donne {v}. Le nombre compte alors comme des radians.',
    'fn.trig.radian.step.mode-result':
      '{mode, select, deg {La calculatrice affiche la valeur pour les degrés : elle est en mode DEG.} other {La calculatrice affiche la valeur pour les radians : elle est en mode RAD.}}',
    'fn.trig.radian.hint.half-turn': 'Un demi-cercle : 180° = π.',
    'fn.trig.radian.hint.half-turn.spoken': 'Un demi-cercle : 180 degrés = pi.',
    'fn.trig.radian.hint.to-rad': 'Divise le nombre de degrés par 180 et multiplie par π.',
    'fn.trig.radian.hint.to-rad.spoken': 'Divise le nombre de degrés par 180 et multiplie par pi.',
    'fn.trig.radian.hint.replace-pi': 'Remplace π par l’angle 180°.',
    'fn.trig.radian.hint.replace-pi.spoken': 'Remplace pi par l’angle 180 degrés.',
    'fn.trig.radian.hint.to-deg': 'Multiplie par 180 et divise par π.',
    'fn.trig.radian.hint.to-deg.spoken': 'Multiplie par 180 et divise par pi.',
    'fn.trig.radian.hint.arc':
      'Le cercle entier a pour circonférence 2πr. Quelle partie en est l’arc ?',
    'fn.trig.radian.hint.arc.spoken':
      'Le cercle entier a pour circonférence 2 pi r. Quelle partie en est l’arc ?',
    'fn.trig.radian.hint.arc-rad': 'Avec α en radians, on a simplement b = r · α.',
    'fn.trig.radian.hint.arc-rad.spoken':
      'Avec alpha en radians, on a simplement b = r fois alpha.',
    'fn.trig.radian.hint.mode':
      'Quelle valeur donnerait le calcul en degrés ? Tu la connais sans calculatrice.',
    'fn.trig.radian.hint.mode-check': 'Compare la valeur affichée avec la valeur en degrés.',
    'fn.trig.radian.feedback.pi-is-full-turn':
      'π est un demi-cercle, pas un cercle entier : 180° = π.',
    'fn.trig.radian.feedback.pi-is-full-turn.spoken':
      'Pi est un demi-cercle, pas un cercle entier : 180 degrés = pi.',
    'fn.trig.radian.feedback.factor-inverted':
      'Le facteur est inversé. Des degrés aux radians, tu multiplies par π et tu divises par 180. 1 rad vaut environ 57° : le nombre en radians est plus petit que le nombre de degrés.',
    'fn.trig.radian.feedback.factor-inverted.spoken':
      'Le facteur est inversé. Des degrés aux radians, tu multiplies par pi et tu divises par 180. 1 radian vaut environ 57 degrés : le nombre en radians est plus petit que le nombre de degrés.',
    'fn.trig.radian.feedback.arc-degrees':
      'Dans b = r · α, α doit être en radians, pas en degrés. Convertis d’abord l’angle.',
    'fn.trig.radian.feedback.arc-degrees.spoken':
      'Dans b = r fois alpha, alpha doit être en radians, pas en degrés. Convertis d’abord l’angle.',
    'fn.trig.radian.feedback.arc-no-two': 'La circonférence entière est 2πr. Il te manque le 2.',
    'fn.trig.radian.feedback.arc-no-two.spoken':
      'La circonférence entière est 2 pi r. Il te manque le 2.',
    'fn.trig.radian.lesson.arc':
      'Un angle au centre découpe un arc dans le cercle unité. Sa longueur est la mesure en radians de l’angle. Pour 60°, l’arc mesure π/3.',
    'fn.trig.radian.lesson.arc.spoken':
      'Un angle au centre découpe un arc dans le cercle unité. Sa longueur est la mesure en radians de l’angle. Pour 60 degrés, l’arc mesure pi sur 3.',
    'fn.trig.radian.lesson.half':
      'Le demi-cercle a pour longueur d’arc π, le cercle entier 2π. Donc 180° = π et 90° = π/2. Tout angle en radians est une partie d’un demi-tour.',
    'fn.trig.radian.lesson.half.spoken':
      'Le demi-cercle a pour longueur d’arc pi, le cercle entier 2 pi. Donc 180 degrés = pi et 90 degrés = pi sur 2. Tout angle en radians est une partie d’un demi-tour.',
    'fn.trig.radian.lesson.radius':
      'Pour un cercle de rayon r, l’arc est r fois plus long : b = r · α, avec α en radians.',
    'fn.trig.radian.lesson.radius.spoken':
      'Pour un cercle de rayon r, l’arc est r fois plus long : b = r fois alpha, avec alpha en radians.',
    'fn.trig.radian.lesson.practice': 'À toi.',
    'fn.trig.graph.all-reals': 'tous les nombres réels',
    'fn.trig.graph.prompt.value': 'Calcule {at} exactement, sans calculatrice.',
    'fn.trig.graph.prompt.range': 'Quel est l’ensemble image de {f} ?',
    'fn.trig.graph.prompt.period': 'Quelle est la période de {f} ?',
    'fn.trig.graph.prompt.extreme':
      'On donne {f}. {ask, select, max {Quelle est la plus grande valeur de f ?} min {Quelle est la plus petite valeur de f ?} amp {Quelle est l’amplitude ?} other {À quelle hauteur se trouve l’axe médian ?}}',
    'fn.trig.graph.prompt.period-of': 'Détermine la période p de {f}.',
    'fn.trig.graph.prompt.b-of':
      'Une oscillation {f} a une période de {p} s. Détermine b (avec b > 0).',
    'fn.trig.graph.prompt.b-of.spoken':
      'Une oscillation {f} a une période de {p} secondes. Détermine b, avec b plus grand que 0.',
    'fn.trig.graph.prompt.period-time':
      'Une oscillation est donnée par {f}, t en secondes. Détermine la période p.',
    'fn.trig.graph.prompt.shift':
      'On donne {f}. De combien le graphe de f est-il décalé vers la droite par rapport au graphe de {g} ? Un décalage vers la gauche s’indique avec un signe négatif.',
    'fn.trig.graph.prompt.read.plain':
      'Le graphe de {f} avec a > 0 a un maximum en x = {x1} avec y = {max}. Le minimum suivant se trouve en x = {x2} avec y = {min}. Détermine a, d et la période p.',
    'fn.trig.graph.prompt.read.plain.spoken':
      'Le graphe de {f} avec a plus grand que 0 a un maximum en x = {x1} avec y = {max}. Le minimum suivant se trouve en x = {x2} avec y = {min}. Détermine a, d et la période p.',
    'fn.trig.graph.prompt.read.wheel':
      'Une nacelle de grande roue est au point le plus haut après {x1} min, à {max} m du sol. Après {x2} min, elle est pour la première fois au point le plus bas, à {min} m du sol. Sa hauteur est {f}, t en minutes. Détermine a, d et la période p en minutes.',
    'fn.trig.graph.prompt.read.wheel.spoken':
      'Une nacelle de grande roue est au point le plus haut après {x1} minutes, à {max} mètres du sol. Après {x2} minutes, elle est pour la première fois au point le plus bas, à {min} mètres du sol. Sa hauteur est {f}, t en minutes. Détermine a, d et la période p en minutes.',
    'fn.trig.graph.step.to-deg': 'Le nombre {x} correspond à l’angle {deg}.',
    'fn.trig.graph.step.circle.sin': 'Sur le cercle unité, le sinus est l’ordonnée du point P.',
    'fn.trig.graph.step.circle.cos': 'Sur le cercle unité, le cosinus est l’abscisse du point P.',
    'fn.trig.graph.step.value-result': 'Donc {eq}.',
    'fn.trig.graph.step.range-sin':
      'Le sinus est l’ordonnée d’un point du cercle unité. Il prend toutes les valeurs de −1 à 1, et aucune autre.',
    'fn.trig.graph.step.range-cos':
      'Le cosinus est l’abscisse d’un point du cercle unité. Il prend toutes les valeurs de −1 à 1, et aucune autre.',
    'fn.trig.graph.step.period-sin':
      'Après un tour complet, soit après 2π, le point est de nouveau au même endroit. La période de sin x est 2π.',
    'fn.trig.graph.step.period-sin.spoken':
      'Après un tour complet, soit après 2 pi, le point est de nouveau au même endroit. La période de sinus x est 2 pi.',
    'fn.trig.graph.step.period-cos':
      'Après un tour complet, soit après 2π, le point est de nouveau au même endroit. La période de cos x est 2π.',
    'fn.trig.graph.step.period-cos.spoken':
      'Après un tour complet, soit après 2 pi, le point est de nouveau au même endroit. La période de cosinus x est 2 pi.',
    'fn.trig.graph.step.period-tan':
      'On a tan x = sin x : cos x. Après un demi-tour, le sinus et le cosinus ont tous deux changé de signe, le quotient reste le même. La période de tan x est π.',
    'fn.trig.graph.step.period-tan.spoken':
      'On a tangente x = sinus x divisé par cosinus x. Après un demi-tour, le sinus et le cosinus ont tous deux changé de signe, le quotient reste le même. La période de tangente x est pi.',
    'fn.trig.graph.step.read-ad': 'Lis : a = {a} et d = {d}.',
    'fn.trig.graph.step.amp': 'L’amplitude est la valeur absolue de a, donc {a}.',
    'fn.trig.graph.step.midline': 'L’axe médian est la droite y = {d}.',
    'fn.trig.graph.step.max':
      'La plus grande valeur se trouve à une amplitude au-dessus de l’axe médian : {d} + {a} = {v}.',
    'fn.trig.graph.step.min':
      'La plus petite valeur se trouve à une amplitude au-dessous de l’axe médian : {d} − {a} = {v}.',
    'fn.trig.graph.step.period-idea':
      'Ici, b = {b}. Une période entière est parcourue quand b fois x a augmenté de 2π.',
    'fn.trig.graph.step.period-idea.spoken':
      'Ici, b = {b}. Une période entière est parcourue quand b fois x a augmenté de 2 pi.',
    'fn.trig.graph.step.period-formula': 'Donc :',
    'fn.trig.graph.step.b-idea': 'Pour la période, on a p = 2π : b, donc aussi b = 2π : p.',
    'fn.trig.graph.step.b-idea.spoken':
      'Pour la période, on a p = 2 pi divisé par b, donc aussi b = 2 pi divisé par p.',
    'fn.trig.graph.step.b-formula': 'Remplace la période :',
    'fn.trig.graph.step.factor-out': 'Mets d’abord {b} en évidence dans l’argument : {eq}.',
    'fn.trig.graph.step.bracket-zero':
      'La parenthèse vaut 0 pour {eq}, donc en {x}. Là, f a l’argument 0, comme g en x = 0.',
    'fn.trig.graph.step.shift-result':
      '{dir, select, right {Le graphe est décalé de {c} vers la droite : {eq}.} other {Le graphe est décalé de {c} vers la gauche : {eq}.}}',
    'fn.trig.graph.step.read-a':
      'L’amplitude est la moitié de la différence entre la plus grande et la plus petite valeur :',
    'fn.trig.graph.step.read-d':
      'L’axe médian se trouve exactement entre la plus grande et la plus petite valeur :',
    'fn.trig.graph.step.read-p': 'Du maximum au minimum suivant, il y a une demi-période :',
    'fn.trig.graph.step.read-result': 'Donc a = {a}, d = {d} et p = {p}.',
    'fn.trig.graph.step.read-entries': 'Dans les champs : {a} a {d} d {p} p.',
    'fn.trig.graph.hint.to-deg': 'Convertis d’abord x en degrés : π correspond à 180°.',
    'fn.trig.graph.hint.to-deg.spoken':
      'Convertis d’abord x en degrés : pi correspond à 180 degrés.',
    'fn.trig.graph.hint.circle':
      'Cherche le point sur le cercle unité. Le sinus est son ordonnée, le cosinus son abscisse.',
    'fn.trig.graph.hint.property': 'Pense au point qui parcourt le cercle unité.',
    'fn.trig.graph.hint.property-range':
      'Quelle peut être la plus grande et la plus petite valeur d’une coordonnée sur le cercle unité ?',
    'fn.trig.graph.hint.property-period': 'Après quelle distance les valeurs se répètent-elles ?',
    'fn.trig.graph.hint.extreme':
      'Le nombre devant le sinus étire dans la direction y. Le nombre à la fin décale vers le haut ou vers le bas.',
    'fn.trig.graph.hint.extreme-max': 'La plus grande valeur est l’axe médian plus l’amplitude.',
    'fn.trig.graph.hint.extreme-min': 'La plus petite valeur est l’axe médian moins l’amplitude.',
    'fn.trig.graph.hint.extreme-amp': 'L’amplitude est une distance. Elle n’est jamais négative.',
    'fn.trig.graph.hint.extreme-mid': 'L’axe médian se décale avec le nombre à la fin.',
    'fn.trig.graph.hint.period': 'Plus b est grand, plus la fonction oscille vite.',
    'fn.trig.graph.hint.period-formula': 'On a p = 2π : b.',
    'fn.trig.graph.hint.period-formula.spoken': 'On a p = 2 pi divisé par b.',
    'fn.trig.graph.hint.shift': 'Pour quel x la parenthèse de l’argument vaut-elle 0 ?',
    'fn.trig.graph.hint.factor-out': 'Mets en évidence, dans l’argument, le nombre devant x.',
    'fn.trig.graph.hint.bracket-zero':
      'Si la parenthèse vaut 0 pour un x positif, le graphe est décalé vers la droite.',
    'fn.trig.graph.hint.read':
      'Tu obtiens a et d à partir de la plus grande et de la plus petite valeur.',
    'fn.trig.graph.hint.read-p': 'Du maximum au minimum suivant, il y a une demi-période.',
    'fn.trig.graph.feedback.period-is-b':
      'b n’est pas la période. Plus b est grand, plus la période est courte : p = 2π : b.',
    'fn.trig.graph.feedback.period-is-b.spoken':
      'b n’est pas la période. Plus b est grand, plus la période est courte : p = 2 pi divisé par b.',
    'fn.trig.graph.feedback.shift-unfactored':
      'Mets d’abord en évidence le nombre devant x. Ce n’est qu’ensuite que tu vois le décalage dans la parenthèse.',
    'fn.trig.graph.feedback.shift-sign':
      'Attention au signe : avec x − c, la parenthèse vaut 0 en x = c. Un moins dans la parenthèse signifie : vers la droite.',
    'fn.trig.graph.feedback.amplitude-sign':
      'L’amplitude est une distance, donc jamais négative : c’est la valeur absolue de a. Un a négatif ne fait que réfléchir par rapport à l’axe médian.',
    'fn.trig.graph.feedback.max-without-d':
      'Pense au décalage d. L’axe médian est en y = d, la plus grande et la plus petite valeur se trouvent à une amplitude au-dessus et au-dessous.',
    'fn.trig.graph.feedback.period-from-half':
      'Du maximum au minimum suivant, il n’y a qu’une demi-période. La période entière est deux fois plus longue.',
    'fn.trig.graph.lesson.wheel':
      'Une grande roue a un rayon de 3 m, son axe est à 4 m de hauteur, un tour dure 6 minutes. La hauteur d’une nacelle est une onde sinusoïdale.',
    'fn.trig.graph.lesson.wheel.spoken':
      'Une grande roue a un rayon de 3 mètres, son axe est à 4 mètres de hauteur, un tour dure 6 minutes. La hauteur d’une nacelle est une onde sinusoïdale.',
    'fn.trig.graph.lesson.parts':
      'Le rayon est l’amplitude a = 3, la hauteur de l’axe l’axe médian d = 4, un tour la période p = 6. On obtient {f}.',
    'fn.trig.graph.lesson.general':
      'En général, pour {f} : amplitude |a|, période p = 2π : b, décalage c vers la droite, axe médian y = d.',
    'fn.trig.graph.lesson.general.spoken':
      'En général, pour {f} : amplitude valeur absolue de a, période p = 2 pi divisé par b, décalage c vers la droite, axe médian y = d.',
    'fn.trig.graph.lesson.practice': 'À toi.',
    'fn.trig.equation.prompt.smallest': 'Détermine la plus petite solution positive de {eq}.',
    'fn.trig.equation.prompt.count': 'Combien de solutions {eq} a-t-elle avec 0 ≤ x < 2π ?',
    'fn.trig.equation.prompt.count.spoken':
      'Combien de solutions {eq} a-t-elle avec x de 0 jusqu’à moins de 2 pi ?',
    'fn.trig.equation.prompt.set': 'Quel est l’ensemble des solutions de {eq} avec 0 ≤ x < 2π ?',
    'fn.trig.equation.prompt.set.spoken':
      'Quel est l’ensemble des solutions de {eq} avec x de 0 jusqu’à moins de 2 pi ?',
    'fn.trig.equation.prompt.degrees':
      'Détermine la plus petite solution positive de {eq} en degrés.',
    'fn.trig.equation.prompt.largest': 'Détermine la plus grande solution de {eq} avec 0 ≤ x < 2π.',
    'fn.trig.equation.prompt.largest.spoken':
      'Détermine la plus grande solution de {eq} avec x de 0 jusqu’à moins de 2 pi.',
    'fn.trig.equation.step.principal':
      'Une première solution est donnée par le cercle unité ou la calculatrice :',
    'fn.trig.equation.step.only-one':
      '{fn, select, sin {Le point est tout en haut ou tout en bas du cercle unité. En un tour, il n’y a que cette solution.} other {Le point est tout à gauche ou tout à droite du cercle unité. En un tour, il n’y a que cette solution.}}',
    'fn.trig.equation.step.mirror.sin':
      'Le point symétrique par rapport à l’axe des y a le même sinus :',
    'fn.trig.equation.step.mirror.cos':
      'Le point symétrique par rapport à l’axe des x a le même cosinus :',
    'fn.trig.equation.step.mirror.tan':
      'La tangente a la période π. Un demi-tour plus loin se trouve la deuxième solution :',
    'fn.trig.equation.step.mirror.tan.spoken':
      'La tangente a la période pi. Un demi-tour plus loin se trouve la deuxième solution :',
    'fn.trig.equation.step.add-turn':
      'La première solution est négative. En ajoutant un tour complet, on obtient une solution positive :',
    'fn.trig.equation.step.all':
      '{unit, select, rad {Les solutions avec 0 ≤ x < 2π sont {set}.} u {Les solutions pour u dans le premier tour sont {set}.} other {Les solutions entre 0° et 360° sont, en degrés, {set}.}}',
    'fn.trig.equation.step.all.spoken':
      '{unit, select, rad {Les solutions avec x de 0 jusqu’à moins de 2 pi sont {set}.} u {Les solutions pour u dans le premier tour sont {set}.} other {Les solutions entre 0 et 360 degrés sont, en degrés, {set}.}}',
    'fn.trig.equation.step.smallest': 'La plus petite solution positive est {x}.',
    'fn.trig.equation.step.smallest-deg': 'La plus petite solution positive est {x}.',
    'fn.trig.equation.step.set-result': 'L’ensemble des solutions est {set}.',
    'fn.trig.equation.step.count-range':
      '{fn, select, sin {Le sinus} other {Le cosinus}} ne prend que des valeurs de −1 à 1.',
    'fn.trig.equation.step.count-none': 'La valeur {c} n’est pas comprise entre −1 et 1.',
    'fn.trig.equation.step.count-one':
      '{top, select, yes {Un seul point du cercle unité a la valeur 1.} other {Un seul point du cercle unité a la valeur −1.}}',
    'fn.trig.equation.step.count-two.sin':
      'Deux points du cercle unité ont l’ordonnée {c}. Ils sont symétriques par rapport à l’axe des y.',
    'fn.trig.equation.step.count-two.cos':
      'Deux points du cercle unité ont l’abscisse {c}. Ils sont symétriques par rapport à l’axe des x.',
    'fn.trig.equation.step.count-tan':
      'La tangente prend toutes les valeurs et a la période π. En un tour complet, il y a donc exactement deux solutions.',
    'fn.trig.equation.step.count-tan.spoken':
      'La tangente prend toutes les valeurs et a la période pi. En un tour complet, il y a donc exactement deux solutions.',
    'fn.trig.equation.step.count-result':
      '{n, plural, one {Il y a exactement # solution.} other {Il y a # solutions.}}',
    'fn.trig.equation.step.isolate':
      'Isole d’abord comme dans une équation linéaire : passe le nombre de l’autre côté et divise par {k}.',
    'fn.trig.equation.step.double-sub':
      'Pose u = 2x. Quand x va de 0 à 2π, u va de 0 à 4π : deux tours complets. Résous d’abord pour u.',
    'fn.trig.equation.step.double-sub.spoken':
      'Pose u = 2 x. Quand x va de 0 à 2 pi, u va de 0 à 4 pi : deux tours complets. Résous d’abord pour u.',
    'fn.trig.equation.step.double-u':
      'À chaque tour, il y a {n, plural, one {une solution} other {# solutions}} pour u. Avec le deuxième tour, c’est-à-dire plus 2π, u est dans {set}.',
    'fn.trig.equation.step.double-u.spoken':
      'À chaque tour, il y a {n, plural, one {une solution} other {# solutions}} pour u. Avec le deuxième tour, c’est-à-dire plus 2 pi, u est dans {set}.',
    'fn.trig.equation.step.double-halve': 'Divise par 2, alors x est dans {set}.',
    'fn.trig.equation.step.largest': 'La plus grande solution est {x}.',
    'fn.trig.equation.hint.tan':
      'La tangente a la période π : avec x₀, x₀ + π est aussi une solution.',
    'fn.trig.equation.hint.tan.spoken':
      'La tangente a la période pi : avec x zéro, x zéro plus pi est aussi une solution.',
    'fn.trig.equation.hint.positive': 'Si ta solution est négative, ajoute 2π.',
    'fn.trig.equation.hint.positive.spoken': 'Si ta solution est négative, ajoute 2 pi.',
    'fn.trig.equation.hint.principal.sin':
      'Quel angle du premier quadrant a ce sinus ? Pense au tableau des valeurs particulières.',
    'fn.trig.equation.hint.principal.cos':
      'Quel angle du premier quadrant a ce cosinus ? Pense au tableau des valeurs particulières.',
    'fn.trig.equation.hint.mirror.sin': 'x et π − x ont le même sinus.',
    'fn.trig.equation.hint.mirror.sin.spoken': 'x et pi moins x ont le même sinus.',
    'fn.trig.equation.hint.mirror.cos': 'x et 2π − x ont le même cosinus.',
    'fn.trig.equation.hint.mirror.cos.spoken': 'x et 2 pi moins x ont le même cosinus.',
    'fn.trig.equation.hint.count-range':
      'Le sinus ou le cosinus peut-il seulement avoir cette valeur ?',
    'fn.trig.equation.hint.count-circle':
      'Combien de points du cercle unité correspondent à cette valeur ?',
    'fn.trig.equation.hint.set-check':
      'Vérifie chaque nombre de l’ensemble : l’équation est-elle vraie ?',
    'fn.trig.equation.hint.isolate':
      'Isole d’abord sin x ou cos x, comme dans une équation linéaire.',
    'fn.trig.equation.hint.degrees':
      'En degrés : x et 180° − x ont le même sinus, x et 360° − x le même cosinus.',
    'fn.trig.equation.hint.degrees.spoken':
      'En degrés : x et 180 degrés moins x ont le même sinus, x et 360 degrés moins x le même cosinus.',
    'fn.trig.equation.hint.double-sub': 'Pose u = 2x et résous d’abord pour u.',
    'fn.trig.equation.hint.double-range': 'Pour 0 ≤ x < 2π, u = 2x va de 0 à 4π : deux tours.',
    'fn.trig.equation.hint.double-range.spoken':
      'Pour x de 0 jusqu’à moins de 2 pi, u = 2 x va de 0 à 4 pi : deux tours.',
    'fn.trig.equation.feedback.one-solution':
      'La calculatrice ne donne qu’une solution. Sur le cercle unité, deux points ont le plus souvent la même valeur.',
    'fn.trig.equation.feedback.negative-start':
      'La calculatrice donne un angle négatif. On cherche une solution positive : ajoute un tour complet ou prends la solution symétrique.',
    'fn.trig.equation.feedback.cos-sign-lost':
      'Attention au moins : le cosinus est négatif dans le deuxième et le troisième quadrant.',
    'fn.trig.equation.feedback.isolate-wrong':
      'En isolant, un signe s’est perdu. Passe le nombre de l’autre côté avec le signe opposé, puis divise par le facteur.',
    'fn.trig.equation.feedback.tan-count':
      'La tangente a la période π. De 0 à 2π, il y a donc exactement deux solutions.',
    'fn.trig.equation.feedback.tan-count.spoken':
      'La tangente a la période pi. De 0 à 2 pi, il y a donc exactement deux solutions.',
    'fn.trig.equation.lesson.mirror':
      'L’équation sin x = 1/2 demande : quels points du cercle unité sont à la hauteur 1/2 ? Il y en a deux, symétriques par rapport à l’axe des y : π/6 et π − π/6 = 5π/6.',
    'fn.trig.equation.lesson.mirror.spoken':
      'L’équation sinus x = un demi demande : quels points du cercle unité sont à la hauteur un demi ? Il y en a deux, symétriques par rapport à l’axe des y : pi sur 6 et pi moins pi sur 6 = 5 pi sur 6.',
    'fn.trig.equation.lesson.rule':
      'Le même sinus correspond à x et π − x, le même cosinus à x et 2π − x. Pour |c| < 1, il y a toujours deux solutions en un tour.',
    'fn.trig.equation.lesson.rule.spoken':
      'Le même sinus correspond à x et pi moins x, le même cosinus à x et 2 pi moins x. Si la valeur absolue de c est inférieure à 1, il y a toujours deux solutions en un tour.',
    'fn.trig.equation.lesson.table':
      'Le tableau de valeurs montre sin x de 0 à π. La valeur 0,5 apparaît deux fois : en π/6 et en 5π/6. Les valeurs sont symétriques par rapport à π/2.',
    'fn.trig.equation.lesson.table.spoken':
      'Le tableau de valeurs montre sinus x de 0 à pi. La valeur 0,5 apparaît deux fois : en pi sur 6 et en 5 pi sur 6. Les valeurs sont symétriques par rapport à pi sur 2.',
    'fn.trig.equation.lesson.table-negative':
      'De π à 2π, le sinus est négatif. Pour sin x = −1/2, tu cherches donc là : 7π/6 et 11π/6.',
    'fn.trig.equation.lesson.table-negative.spoken':
      'De pi à 2 pi, le sinus est négatif. Pour sinus x = moins un demi, tu cherches donc là : 7 pi sur 6 et 11 pi sur 6.',
    'fn.trig.equation.lesson.practice': 'À toi.',
    'fn.trig.summary.h-radian': 'La mesure en radians',
    'fn.trig.summary.radian':
      'La mesure en radians d’un angle est la longueur de son arc sur le cercle unité. 180° correspondent à π.',
    'fn.trig.summary.radian.spoken':
      'La mesure en radians d’un angle est la longueur de son arc sur le cercle unité. 180 degrés correspondent à pi.',
    'fn.trig.summary.circle': 'L’arc de 60° mesure π/3 sur le cercle unité.',
    'fn.trig.summary.circle.spoken': 'L’arc de 60 degrés mesure pi sur 3 sur le cercle unité.',
    'fn.trig.summary.h-graph': 'Sinus et cosinus comme fonctions',
    'fn.trig.summary.graph':
      'sin x et cos x sont définis pour tout x, prennent des valeurs de −1 à 1 et ont la période 2π. tan x a la période π.',
    'fn.trig.summary.graph.spoken':
      'Sinus x et cosinus x sont définis pour tout x, prennent des valeurs de −1 à 1 et ont la période 2 pi. Tangente x a la période pi.',
    'fn.trig.summary.general':
      'La fonction sinus générale : amplitude |a|, période 2π : b, décalage c vers la droite, axe médian y = d.',
    'fn.trig.summary.general.spoken':
      'La fonction sinus générale : amplitude valeur absolue de a, période 2 pi divisé par b, décalage c vers la droite, axe médian y = d.',
    'fn.trig.summary.read':
      'À partir du maximum et du minimum : a est la demi-différence, d la valeur moyenne, et du maximum au minimum il y a une demi-période.',
    'fn.trig.summary.h-equation': 'Équations trigonométriques',
    'fn.trig.summary.equation':
      'Une solution x₀ est donnée par le cercle unité ou la calculatrice. La deuxième solution dans [0, 2π) vient de la symétrie.',
    'fn.trig.summary.equation.spoken':
      'Une solution x zéro est donnée par le cercle unité ou la calculatrice. La deuxième solution entre 0 et 2 pi vient de la symétrie.',
    'fn.trig.summary.count':
      'sin x = c et cos x = c ont, de 0 à 2π, deux solutions pour |c| < 1, une pour |c| = 1 et aucune pour |c| > 1. tan x = c en a toujours deux.',
    'fn.trig.summary.count.spoken':
      'Sinus x = c et cosinus x = c ont, de 0 à 2 pi, deux solutions si la valeur absolue de c est inférieure à 1, une pour la valeur absolue 1 et aucune si elle est supérieure à 1. Tangente x = c en a toujours deux.',
    'fn.trig.summary.word.radian': 'Mesure en radians',
    'fn.trig.summary.word.radian.meaning':
      'Un angle, mesuré comme longueur d’arc sur le cercle unité.',
    'fn.trig.summary.word.amplitude': 'Amplitude',
    'fn.trig.summary.word.amplitude.meaning':
      'La distance entre la plus grande valeur et l’axe médian.',
    'fn.trig.summary.word.period': 'Période',
    'fn.trig.summary.word.period.meaning':
      'La longueur au bout de laquelle les valeurs se répètent.',
    'fn.trig.summary.word.phase': 'Déphasage',
    'fn.trig.summary.word.phase.meaning':
      'De combien le graphe est décalé vers la droite ou vers la gauche.',
    'fn.trig.summary.word.midline': 'Axe médian',
    'fn.trig.summary.word.midline.meaning':
      'La droite y = d exactement entre les maximums et les minimums.',
    'fn.trig.summary.word.solution-set': 'Ensemble des solutions',
    'fn.trig.summary.word.solution-set.meaning': 'Toutes les solutions d’une équation ensemble.',
    'fn.trig.use.wheel.who': 'Sur la grande roue',
    'fn.trig.use.wheel.said':
      'Une grande roue de 3 m de rayon fait un tour toutes les 6 minutes, son axe est à 4 m de hauteur. La hauteur de ta nacelle monte et descend comme une onde sinusoïdale, entre 1 m et 7 m.',
    'fn.trig.use.wheel.time': 'Temps t en minutes',
    'fn.trig.use.wheel.height': 'Hauteur de la nacelle',
    'fn.trig.use.mains.who': 'Électronicienne CFC ou électronicien CFC',
    'fn.trig.use.mains.said':
      'La tension du secteur à la prise est une oscillation sinusoïdale de 50 Hz avec une valeur de crête d’environ 325 V. Les 230 V sont la valeur efficace, pas la plus grande valeur.',
    'fn.trig.use.mains.time': 'Temps t en millisecondes',
    'fn.trig.use.mains.voltage': 'Tension',
    'fn.trig.use.cam.who': 'Mécatronicienne CFC ou mécatronicien CFC',
    'fn.trig.use.cam.said':
      'Une courroie passe sur une poulie de 40 mm de rayon. Quelle est la longueur de la partie en contact avec la poulie ? Avec l’angle en radians, c’est simplement b = r · α.',
    'fn.trig.use.cam.angle': 'Angle α en radians',
    'fn.trig.use.cam.length': 'Longueur de l’arc',
    'fn.trig.use.later.who': 'Plus loin en physique et en technique',
    'fn.trig.use.later.said':
      'Pendules, ressorts, son et lumière oscillent. Amplitude, période et phase décrivent chacune de ces oscillations. Les dérivées de sin et de cos ne sont aussi simples qu’en radians.',
  },
  'it-CH': {
    'fn.trig.deg': '{v}°',
    'fn.trig.deg.spoken': '{v} gradi',
    'fn.trig.calculator': 'Calcolatrice consentita.',
    'fn.trig.radian.prompt.to-rad': 'Scrivi {deg} in radianti, come multiplo di π.',
    'fn.trig.radian.prompt.to-rad.spoken': 'Scrivi {deg} in radianti, come multiplo di pi.',
    'fn.trig.radian.prompt.to-deg': 'Quanti gradi sono {a}?',
    'fn.trig.radian.prompt.calc-rad': 'Converti {deg} in radianti.',
    'fn.trig.radian.prompt.calc-deg': 'Converti α = {a} da radianti in gradi.',
    'fn.trig.radian.prompt.calc-deg.spoken': 'Converti alpha = {a} da radianti in gradi.',
    'fn.trig.radian.prompt.arc':
      'Un cerchio ha raggio {r} cm. Quanto è lungo l’arco corrispondente all’angolo al centro α = {a}?',
    'fn.trig.radian.prompt.arc.spoken':
      'Un cerchio ha raggio {r} centimetri. Quanto è lungo l’arco corrispondente all’angolo al centro alpha = {a}?',
    'fn.trig.radian.round4': 'Arrotonda a quattro decimali.',
    'fn.trig.radian.round2': 'Arrotonda a due decimali.',
    'fn.trig.radian.math': '{m}',
    'fn.trig.radian.prompt.equal': 'Quale angolo è uguale a {deg}?',
    'fn.trig.radian.prompt.mode':
      'Digiti {key} sulla calcolatrice. Mostra {v}. In quale modalità si trova?',
    'fn.trig.radian.mode.deg': 'Gradi (DEG)',
    'fn.trig.radian.mode.rad': 'Radianti (RAD)',
    'fn.trig.radian.mode.any': 'Non fa differenza.',
    'fn.trig.radian.step.half-turn':
      'Una semicirconferenza misura 180° o π in radianti. Quindi 180° = π.',
    'fn.trig.radian.step.half-turn.spoken':
      'Una semicirconferenza misura 180 gradi o pi in radianti. Quindi 180 gradi = pi.',
    'fn.trig.radian.step.to-rad': 'Dividi i gradi per 180 e moltiplica per π:',
    'fn.trig.radian.step.to-rad.spoken': 'Dividi i gradi per 180 e moltiplica per pi:',
    'fn.trig.radian.step.replace-pi': 'Sostituisci π con l’angolo 180°:',
    'fn.trig.radian.step.replace-pi.spoken': 'Sostituisci pi con l’angolo 180 gradi:',
    'fn.trig.radian.step.check-size':
      'Stima prima: 1 rad vale circa 57,3°. Il risultato è quindi circa {v}.',
    'fn.trig.radian.step.check-size.spoken':
      'Stima prima: 1 radiante vale circa 57,3 gradi. Il risultato è quindi circa {v}.',
    'fn.trig.radian.step.to-deg': 'Moltiplica per 180° e dividi per π:',
    'fn.trig.radian.step.to-deg.spoken': 'Moltiplica per 180 gradi e dividi per pi:',
    'fn.trig.radian.step.arc-formula': 'La lunghezza dell’arco è b = r · α, con α in radianti.',
    'fn.trig.radian.step.arc-formula.spoken':
      'La lunghezza dell’arco è b = r per alpha, con alpha in radianti.',
    'fn.trig.radian.step.arc-convert': 'Converti prima α in radianti:',
    'fn.trig.radian.step.arc-convert.spoken': 'Converti prima alpha in radianti:',
    'fn.trig.radian.step.arc-rad': 'Sostituisci in b = r · α:',
    'fn.trig.radian.step.arc-rad.spoken': 'Sostituisci in b = r per alpha:',
    'fn.trig.radian.step.arc-result': 'L’arco è lungo circa {b} cm.',
    'fn.trig.radian.step.arc-result.spoken': 'L’arco è lungo circa {b} centimetri.',
    'fn.trig.radian.step.mode-deg': 'In modalità DEG, {key} dà {v}.',
    'fn.trig.radian.step.mode-rad':
      'In modalità RAD, {key} dà {v}. Il numero vale allora come radianti.',
    'fn.trig.radian.step.mode-result':
      '{mode, select, deg {La calcolatrice mostra il valore per i gradi: è in modalità DEG.} other {La calcolatrice mostra il valore per i radianti: è in modalità RAD.}}',
    'fn.trig.radian.hint.half-turn': 'Una semicirconferenza: 180° = π.',
    'fn.trig.radian.hint.half-turn.spoken': 'Una semicirconferenza: 180 gradi = pi.',
    'fn.trig.radian.hint.to-rad': 'Dividi il numero di gradi per 180 e moltiplica per π.',
    'fn.trig.radian.hint.to-rad.spoken': 'Dividi il numero di gradi per 180 e moltiplica per pi.',
    'fn.trig.radian.hint.replace-pi': 'Sostituisci π con l’angolo 180°.',
    'fn.trig.radian.hint.replace-pi.spoken': 'Sostituisci pi con l’angolo 180 gradi.',
    'fn.trig.radian.hint.to-deg': 'Moltiplica per 180 e dividi per π.',
    'fn.trig.radian.hint.to-deg.spoken': 'Moltiplica per 180 e dividi per pi.',
    'fn.trig.radian.hint.arc': 'L’intera circonferenza misura 2πr. Quale parte di essa è l’arco?',
    'fn.trig.radian.hint.arc.spoken':
      'L’intera circonferenza misura 2 pi r. Quale parte di essa è l’arco?',
    'fn.trig.radian.hint.arc-rad': 'Con α in radianti vale semplicemente b = r · α.',
    'fn.trig.radian.hint.arc-rad.spoken':
      'Con alpha in radianti vale semplicemente b = r per alpha.',
    'fn.trig.radian.hint.mode':
      'Quale valore darebbe il calcolo in gradi? Lo conosci senza calcolatrice.',
    'fn.trig.radian.hint.mode-check': 'Confronta il valore mostrato con il valore in gradi.',
    'fn.trig.radian.feedback.pi-is-full-turn':
      'π è una semicirconferenza, non un’intera: 180° = π.',
    'fn.trig.radian.feedback.pi-is-full-turn.spoken':
      'Pi è una semicirconferenza, non un’intera: 180 gradi = pi.',
    'fn.trig.radian.feedback.factor-inverted':
      'Il fattore è capovolto. Da gradi a radianti moltiplichi per π e dividi per 180. 1 rad vale circa 57°: il numero in radianti è più piccolo del numero di gradi.',
    'fn.trig.radian.feedback.factor-inverted.spoken':
      'Il fattore è capovolto. Da gradi a radianti moltiplichi per pi e dividi per 180. 1 radiante vale circa 57 gradi: il numero in radianti è più piccolo del numero di gradi.',
    'fn.trig.radian.feedback.arc-degrees':
      'In b = r · α, α deve essere in radianti, non in gradi. Converti prima l’angolo.',
    'fn.trig.radian.feedback.arc-degrees.spoken':
      'In b = r per alpha, alpha deve essere in radianti, non in gradi. Converti prima l’angolo.',
    'fn.trig.radian.feedback.arc-no-two': 'L’intera circonferenza è 2πr. Ti manca il 2.',
    'fn.trig.radian.feedback.arc-no-two.spoken': 'L’intera circonferenza è 2 pi r. Ti manca il 2.',
    'fn.trig.radian.lesson.arc':
      'Un angolo al centro ritaglia un arco dal cerchio unitario. La sua lunghezza è la misura in radianti dell’angolo. Per 60° l’arco è lungo π/3.',
    'fn.trig.radian.lesson.arc.spoken':
      'Un angolo al centro ritaglia un arco dal cerchio unitario. La sua lunghezza è la misura in radianti dell’angolo. Per 60 gradi l’arco è lungo pi terzi.',
    'fn.trig.radian.lesson.half':
      'La semicirconferenza ha lunghezza d’arco π, quella intera 2π. Quindi 180° = π e 90° = π/2. Ogni angolo in radianti è una parte di un mezzo giro.',
    'fn.trig.radian.lesson.half.spoken':
      'La semicirconferenza ha lunghezza d’arco pi, quella intera 2 pi. Quindi 180 gradi = pi e 90 gradi = pi mezzi. Ogni angolo in radianti è una parte di un mezzo giro.',
    'fn.trig.radian.lesson.radius':
      'In un cerchio di raggio r l’arco è r volte più lungo: b = r · α, con α in radianti.',
    'fn.trig.radian.lesson.radius.spoken':
      'In un cerchio di raggio r l’arco è r volte più lungo: b = r per alpha, con alpha in radianti.',
    'fn.trig.radian.lesson.practice': 'Ora tocca a te.',
    'fn.trig.graph.all-reals': 'tutti i numeri reali',
    'fn.trig.graph.prompt.value': 'Calcola {at} esattamente, senza calcolatrice.',
    'fn.trig.graph.prompt.range': 'Qual è l’insieme immagine di {f}?',
    'fn.trig.graph.prompt.period': 'Qual è il periodo di {f}?',
    'fn.trig.graph.prompt.extreme':
      'È data {f}. {ask, select, max {Qual è il valore massimo di f?} min {Qual è il valore minimo di f?} amp {Quanto è grande l’ampiezza?} other {A quale altezza si trova la retta di equilibrio?}}',
    'fn.trig.graph.prompt.period-of': 'Determina il periodo p di {f}.',
    'fn.trig.graph.prompt.b-of': 'Un’oscillazione {f} ha periodo {p} s. Determina b (con b > 0).',
    'fn.trig.graph.prompt.b-of.spoken':
      'Un’oscillazione {f} ha periodo {p} secondi. Determina b, con b maggiore di 0.',
    'fn.trig.graph.prompt.period-time':
      'Un’oscillazione è data da {f}, t in secondi. Determina il periodo p.',
    'fn.trig.graph.prompt.shift':
      'È data {f}. Di quanto è spostato verso destra il grafico di f rispetto al grafico di {g}? Uno spostamento verso sinistra si indica con un numero negativo.',
    'fn.trig.graph.prompt.read.plain':
      'Il grafico di {f} con a > 0 ha un massimo in x = {x1} con y = {max}. Il minimo successivo si trova in x = {x2} con y = {min}. Determina a, d e il periodo p.',
    'fn.trig.graph.prompt.read.plain.spoken':
      'Il grafico di {f} con a maggiore di 0 ha un massimo in x = {x1} con y = {max}. Il minimo successivo si trova in x = {x2} con y = {min}. Determina a, d e il periodo p.',
    'fn.trig.graph.prompt.read.wheel':
      'Una cabina della ruota panoramica è al punto più alto dopo {x1} min, a {max} m da terra. Dopo {x2} min è per la prima volta al punto più basso, a {min} m da terra. La sua altezza è {f}, t in minuti. Determina a, d e il periodo p in minuti.',
    'fn.trig.graph.prompt.read.wheel.spoken':
      'Una cabina della ruota panoramica è al punto più alto dopo {x1} minuti, a {max} metri da terra. Dopo {x2} minuti è per la prima volta al punto più basso, a {min} metri da terra. La sua altezza è {f}, t in minuti. Determina a, d e il periodo p in minuti.',
    'fn.trig.graph.step.to-deg': 'Il numero {x} corrisponde all’angolo {deg}.',
    'fn.trig.graph.step.circle.sin': 'Sul cerchio unitario il seno è la coordinata y del punto P.',
    'fn.trig.graph.step.circle.cos':
      'Sul cerchio unitario il coseno è la coordinata x del punto P.',
    'fn.trig.graph.step.value-result': 'Quindi vale {eq}.',
    'fn.trig.graph.step.range-sin':
      'Il seno è la coordinata y di un punto del cerchio unitario. Assume tutti i valori da −1 a 1, e nessun altro.',
    'fn.trig.graph.step.range-cos':
      'Il coseno è la coordinata x di un punto del cerchio unitario. Assume tutti i valori da −1 a 1, e nessun altro.',
    'fn.trig.graph.step.period-sin':
      'Dopo un giro completo, cioè dopo 2π, il punto è di nuovo nello stesso posto. Il periodo di sin x è 2π.',
    'fn.trig.graph.step.period-sin.spoken':
      'Dopo un giro completo, cioè dopo 2 pi, il punto è di nuovo nello stesso posto. Il periodo di seno x è 2 pi.',
    'fn.trig.graph.step.period-cos':
      'Dopo un giro completo, cioè dopo 2π, il punto è di nuovo nello stesso posto. Il periodo di cos x è 2π.',
    'fn.trig.graph.step.period-cos.spoken':
      'Dopo un giro completo, cioè dopo 2 pi, il punto è di nuovo nello stesso posto. Il periodo di coseno x è 2 pi.',
    'fn.trig.graph.step.period-tan':
      'Vale tan x = sin x : cos x. Dopo un mezzo giro seno e coseno hanno entrambi cambiato segno, il quoziente resta uguale. Il periodo di tan x è π.',
    'fn.trig.graph.step.period-tan.spoken':
      'Vale tangente x = seno x diviso coseno x. Dopo un mezzo giro seno e coseno hanno entrambi cambiato segno, il quoziente resta uguale. Il periodo di tangente x è pi.',
    'fn.trig.graph.step.read-ad': 'Leggi: a = {a} e d = {d}.',
    'fn.trig.graph.step.amp': 'L’ampiezza è il valore assoluto di a, cioè {a}.',
    'fn.trig.graph.step.midline': 'La retta di equilibrio è la retta y = {d}.',
    'fn.trig.graph.step.max':
      'Il valore massimo si trova a un’ampiezza sopra la retta di equilibrio: {d} + {a} = {v}.',
    'fn.trig.graph.step.min':
      'Il valore minimo si trova a un’ampiezza sotto la retta di equilibrio: {d} − {a} = {v}.',
    'fn.trig.graph.step.period-idea':
      'Qui b = {b}. Un periodo intero è percorso quando b per x è cresciuto di 2π.',
    'fn.trig.graph.step.period-idea.spoken':
      'Qui b = {b}. Un periodo intero è percorso quando b per x è cresciuto di 2 pi.',
    'fn.trig.graph.step.period-formula': 'Quindi:',
    'fn.trig.graph.step.b-idea': 'Per il periodo vale p = 2π : b, quindi anche b = 2π : p.',
    'fn.trig.graph.step.b-idea.spoken':
      'Per il periodo vale p = 2 pi diviso b, quindi anche b = 2 pi diviso p.',
    'fn.trig.graph.step.b-formula': 'Sostituisci il periodo:',
    'fn.trig.graph.step.factor-out': 'Raccogli prima {b} nell’argomento: {eq}.',
    'fn.trig.graph.step.bracket-zero':
      'La parentesi vale 0 per {eq}, quindi in {x}. Lì f ha argument 0, come g in x = 0.',
    'fn.trig.graph.step.shift-result':
      '{dir, select, right {Il grafico è spostato di {c} verso destra: {eq}.} other {Il grafico è spostato di {c} verso sinistra: {eq}.}}',
    'fn.trig.graph.step.read-a':
      'L’ampiezza è la metà della differenza tra il valore massimo e il minimo:',
    'fn.trig.graph.step.read-d':
      'La retta di equilibrio si trova esattamente tra il valore massimo e il minimo:',
    'fn.trig.graph.step.read-p': 'Dal massimo al minimo successivo c’è mezzo periodo:',
    'fn.trig.graph.step.read-result': 'Quindi a = {a}, d = {d} e p = {p}.',
    'fn.trig.graph.step.read-entries': 'Nei campi: {a} a {d} d {p} p.',
    'fn.trig.graph.hint.to-deg': 'Converti prima x in gradi: π corrisponde a 180°.',
    'fn.trig.graph.hint.to-deg.spoken': 'Converti prima x in gradi: pi corrisponde a 180 gradi.',
    'fn.trig.graph.hint.circle':
      'Cerca il punto sul cerchio unitario. Il seno è la sua coordinata y, il coseno la sua coordinata x.',
    'fn.trig.graph.hint.property': 'Pensa al punto che percorre il cerchio unitario.',
    'fn.trig.graph.hint.property-range':
      'Quanto grande e quanto piccola può diventare una coordinata sul cerchio unitario?',
    'fn.trig.graph.hint.property-period': 'Dopo quale distanza i valori si ripetono?',
    'fn.trig.graph.hint.extreme':
      'Il numero davanti al seno allunga in direzione y. Il numero alla fine sposta verso l’alto o verso il basso.',
    'fn.trig.graph.hint.extreme-max': 'Il valore massimo è la retta di equilibrio più l’ampiezza.',
    'fn.trig.graph.hint.extreme-min': 'Il valore minimo è la retta di equilibrio meno l’ampiezza.',
    'fn.trig.graph.hint.extreme-amp': 'L’ampiezza è una distanza. Non è mai negativa.',
    'fn.trig.graph.hint.extreme-mid': 'La retta di equilibrio si sposta con il numero alla fine.',
    'fn.trig.graph.hint.period': 'Più b è grande, più velocemente oscilla la funzione.',
    'fn.trig.graph.hint.period-formula': 'Vale p = 2π : b.',
    'fn.trig.graph.hint.period-formula.spoken': 'Vale p = 2 pi diviso b.',
    'fn.trig.graph.hint.shift': 'Per quale x la parentesi nell’argomento vale 0?',
    'fn.trig.graph.hint.factor-out': 'Raccogli nell’argomento il numero davanti a x.',
    'fn.trig.graph.hint.bracket-zero':
      'Se la parentesi vale 0 per una x positiva, il grafico è spostato verso destra.',
    'fn.trig.graph.hint.read': 'Ottieni a e d dal valore massimo e dal valore minimo.',
    'fn.trig.graph.hint.read-p': 'Dal massimo al minimo successivo c’è mezzo periodo.',
    'fn.trig.graph.feedback.period-is-b':
      'b non è il periodo. Più b è grande, più il periodo è breve: p = 2π : b.',
    'fn.trig.graph.feedback.period-is-b.spoken':
      'b non è il periodo. Più b è grande, più il periodo è breve: p = 2 pi diviso b.',
    'fn.trig.graph.feedback.shift-unfactored':
      'Raccogli prima il numero davanti a x. Solo allora vedi lo spostamento nella parentesi.',
    'fn.trig.graph.feedback.shift-sign':
      'Attenzione al segno: con x − c la parentesi vale 0 in x = c. Un meno nella parentesi significa: verso destra.',
    'fn.trig.graph.feedback.amplitude-sign':
      'L’ampiezza è una distanza e quindi mai negativa: è il valore assoluto di a. Un a negativo riflette soltanto rispetto alla retta di equilibrio.',
    'fn.trig.graph.feedback.max-without-d':
      'Pensa allo spostamento d. La retta di equilibrio è in y = d, il valore massimo e il valore minimo si trovano a un’ampiezza sopra e sotto.',
    'fn.trig.graph.feedback.period-from-half':
      'Dal massimo al minimo successivo c’è solo mezzo periodo. Il periodo intero è il doppio.',
    'fn.trig.graph.lesson.wheel':
      'Una ruota panoramica ha raggio 3 m, l’asse è a 4 m di altezza, un giro dura 6 minuti. L’altezza di una cabina è un’onda sinusoidale.',
    'fn.trig.graph.lesson.wheel.spoken':
      'Una ruota panoramica ha raggio 3 metri, l’asse è a 4 metri di altezza, un giro dura 6 minuti. L’altezza di una cabina è un’onda sinusoidale.',
    'fn.trig.graph.lesson.parts':
      'Il raggio è l’ampiezza a = 3, l’altezza dell’asse la retta di equilibrio d = 4, un giro il periodo p = 6. Così nasce {f}.',
    'fn.trig.graph.lesson.general':
      'In generale, per {f} valgono: ampiezza |a|, periodo p = 2π : b, spostamento c verso destra, retta di equilibrio y = d.',
    'fn.trig.graph.lesson.general.spoken':
      'In generale, per {f} valgono: ampiezza valore assoluto di a, periodo p = 2 pi diviso b, spostamento c verso destra, retta di equilibrio y = d.',
    'fn.trig.graph.lesson.practice': 'Ora tocca a te.',
    'fn.trig.equation.prompt.smallest': 'Determina la più piccola soluzione positiva di {eq}.',
    'fn.trig.equation.prompt.count': 'Quante soluzioni ha {eq} con 0 ≤ x < 2π?',
    'fn.trig.equation.prompt.count.spoken':
      'Quante soluzioni ha {eq} con x da 0 fino a meno di 2 pi?',
    'fn.trig.equation.prompt.set': 'Qual è l’insieme delle soluzioni di {eq} con 0 ≤ x < 2π?',
    'fn.trig.equation.prompt.set.spoken':
      'Qual è l’insieme delle soluzioni di {eq} con x da 0 fino a meno di 2 pi?',
    'fn.trig.equation.prompt.degrees':
      'Determina la più piccola soluzione positiva di {eq} in gradi.',
    'fn.trig.equation.prompt.largest': 'Determina la più grande soluzione di {eq} con 0 ≤ x < 2π.',
    'fn.trig.equation.prompt.largest.spoken':
      'Determina la più grande soluzione di {eq} con x da 0 fino a meno di 2 pi.',
    'fn.trig.equation.step.principal':
      'Una prima soluzione la danno il cerchio unitario o la calcolatrice:',
    'fn.trig.equation.step.only-one':
      '{fn, select, sin {Il punto è in cima o in fondo al cerchio unitario. In un giro c’è solo questa soluzione.} other {Il punto è all’estrema sinistra o all’estrema destra del cerchio unitario. In un giro c’è solo questa soluzione.}}',
    'fn.trig.equation.step.mirror.sin':
      'Lo stesso seno ce l’ha il punto simmetrico rispetto all’asse y:',
    'fn.trig.equation.step.mirror.cos':
      'Lo stesso coseno ce l’ha il punto simmetrico rispetto all’asse x:',
    'fn.trig.equation.step.mirror.tan':
      'La tangente ha periodo π. Mezzo giro più avanti si trova la seconda soluzione:',
    'fn.trig.equation.step.mirror.tan.spoken':
      'La tangente ha periodo pi. Mezzo giro più avanti si trova la seconda soluzione:',
    'fn.trig.equation.step.add-turn':
      'La prima soluzione è negativa. Aggiungendo un giro completo si ottiene una soluzione positiva:',
    'fn.trig.equation.step.all':
      '{unit, select, rad {Le soluzioni con 0 ≤ x < 2π sono {set}.} u {Le soluzioni per u nel primo giro sono {set}.} other {Le soluzioni tra 0° e 360° sono, in gradi, {set}.}}',
    'fn.trig.equation.step.all.spoken':
      '{unit, select, rad {Le soluzioni con x da 0 fino a meno di 2 pi sono {set}.} u {Le soluzioni per u nel primo giro sono {set}.} other {Le soluzioni tra 0 e 360 gradi sono, in gradi, {set}.}}',
    'fn.trig.equation.step.smallest': 'La più piccola soluzione positiva è {x}.',
    'fn.trig.equation.step.smallest-deg': 'La più piccola soluzione positiva è {x}.',
    'fn.trig.equation.step.set-result': 'L’insieme delle soluzioni è {set}.',
    'fn.trig.equation.step.count-range':
      '{fn, select, sin {Il seno} other {Il coseno}} assume soltanto valori da −1 a 1.',
    'fn.trig.equation.step.count-none': 'Il valore {c} non è compreso tra −1 e 1.',
    'fn.trig.equation.step.count-one':
      '{top, select, yes {Solo un punto del cerchio unitario ha il valore 1.} other {Solo un punto del cerchio unitario ha il valore −1.}}',
    'fn.trig.equation.step.count-two.sin':
      'Due punti del cerchio unitario hanno la coordinata y {c}. Sono simmetrici rispetto all’asse y.',
    'fn.trig.equation.step.count-two.cos':
      'Due punti del cerchio unitario hanno la coordinata x {c}. Sono simmetrici rispetto all’asse x.',
    'fn.trig.equation.step.count-tan':
      'La tangente assume ogni valore e ha periodo π. In un giro completo ci sono quindi esattamente due soluzioni.',
    'fn.trig.equation.step.count-tan.spoken':
      'La tangente assume ogni valore e ha periodo pi. In un giro completo ci sono quindi esattamente due soluzioni.',
    'fn.trig.equation.step.count-result':
      '{n, plural, one {C’è esattamente # soluzione.} other {Ci sono # soluzioni.}}',
    'fn.trig.equation.step.isolate':
      'Isola prima come in un’equazione lineare: porta il numero dall’altra parte e dividi per {k}.',
    'fn.trig.equation.step.double-sub':
      'Poni u = 2x. Quando x va da 0 a 2π, u va da 0 a 4π: due giri completi. Risolvi prima per u.',
    'fn.trig.equation.step.double-sub.spoken':
      'Poni u = 2 x. Quando x va da 0 a 2 pi, u va da 0 a 4 pi: due giri completi. Risolvi prima per u.',
    'fn.trig.equation.step.double-u':
      'In ogni giro c’è {n, plural, one {una soluzione} other {# soluzioni}} per u. Con il secondo giro, cioè più 2π, u è in {set}.',
    'fn.trig.equation.step.double-u.spoken':
      'In ogni giro c’è {n, plural, one {una soluzione} other {# soluzioni}} per u. Con il secondo giro, cioè più 2 pi, u è in {set}.',
    'fn.trig.equation.step.double-halve': 'Dividi per 2, allora x è in {set}.',
    'fn.trig.equation.step.largest': 'La soluzione più grande è {x}.',
    'fn.trig.equation.hint.tan': 'La tangente ha periodo π: con x₀ è soluzione anche x₀ + π.',
    'fn.trig.equation.hint.tan.spoken':
      'La tangente ha periodo pi: con x zero è soluzione anche x zero più pi.',
    'fn.trig.equation.hint.positive': 'Se la tua soluzione è negativa, aggiungi 2π.',
    'fn.trig.equation.hint.positive.spoken': 'Se la tua soluzione è negativa, aggiungi 2 pi.',
    'fn.trig.equation.hint.principal.sin':
      'Quale angolo del primo quadrante ha questo seno? Pensa alla tabella dei valori speciali.',
    'fn.trig.equation.hint.principal.cos':
      'Quale angolo del primo quadrante ha questo coseno? Pensa alla tabella dei valori speciali.',
    'fn.trig.equation.hint.mirror.sin': 'x e π − x hanno lo stesso seno.',
    'fn.trig.equation.hint.mirror.sin.spoken': 'x e pi meno x hanno lo stesso seno.',
    'fn.trig.equation.hint.mirror.cos': 'x e 2π − x hanno lo stesso coseno.',
    'fn.trig.equation.hint.mirror.cos.spoken': 'x e 2 pi meno x hanno lo stesso coseno.',
    'fn.trig.equation.hint.count-range': 'Il seno o il coseno può avere questo valore?',
    'fn.trig.equation.hint.count-circle':
      'Quanti punti del cerchio unitario corrispondono a questo valore?',
    'fn.trig.equation.hint.set-check': 'Controlla ogni numero dell’insieme: l’equazione è vera?',
    'fn.trig.equation.hint.isolate': 'Isola prima sin x o cos x, come in un’equazione lineare.',
    'fn.trig.equation.hint.degrees':
      'In gradi: x e 180° − x hanno lo stesso seno, x e 360° − x lo stesso coseno.',
    'fn.trig.equation.hint.degrees.spoken':
      'In gradi: x e 180 gradi meno x hanno lo stesso seno, x e 360 gradi meno x lo stesso coseno.',
    'fn.trig.equation.hint.double-sub': 'Poni u = 2x e risolvi prima per u.',
    'fn.trig.equation.hint.double-range': 'Per 0 ≤ x < 2π, u = 2x va da 0 a 4π: due giri.',
    'fn.trig.equation.hint.double-range.spoken':
      'Per x da 0 fino a meno di 2 pi, u = 2 x va da 0 a 4 pi: due giri.',
    'fn.trig.equation.feedback.one-solution':
      'La calcolatrice dà una sola soluzione. Sul cerchio unitario di solito due punti hanno lo stesso valore.',
    'fn.trig.equation.feedback.negative-start':
      'La calcolatrice dà un angolo negativo. Si cerca una soluzione positiva: aggiungi un giro completo o prendi la soluzione simmetrica.',
    'fn.trig.equation.feedback.cos-sign-lost':
      'Attenzione al meno: il coseno è negativo nel secondo e nel terzo quadrante.',
    'fn.trig.equation.feedback.isolate-wrong':
      'Isolando si è perso un segno. Porta il numero dall’altra parte con il segno opposto e poi dividi per il fattore.',
    'fn.trig.equation.feedback.tan-count':
      'La tangente ha periodo π. Da 0 a 2π ci sono quindi esattamente due soluzioni.',
    'fn.trig.equation.feedback.tan-count.spoken':
      'La tangente ha periodo pi. Da 0 a 2 pi ci sono quindi esattamente due soluzioni.',
    'fn.trig.equation.lesson.mirror':
      'L’equazione sin x = 1/2 chiede: quali punti del cerchio unitario si trovano all’altezza 1/2? Sono due, simmetrici rispetto all’asse y: π/6 e π − π/6 = 5π/6.',
    'fn.trig.equation.lesson.mirror.spoken':
      'L’equazione seno x = un mezzo chiede: quali punti del cerchio unitario si trovano all’altezza un mezzo? Sono due, simmetrici rispetto all’asse y: pi sesti e pi meno pi sesti = 5 pi sesti.',
    'fn.trig.equation.lesson.rule':
      'Allo stesso seno appartengono x e π − x, allo stesso coseno x e 2π − x. Per |c| < 1 ci sono sempre due soluzioni in un giro.',
    'fn.trig.equation.lesson.rule.spoken':
      'Allo stesso seno appartengono x e pi meno x, allo stesso coseno x e 2 pi meno x. Se il valore assoluto di c è minore di 1, ci sono sempre due soluzioni in un giro.',
    'fn.trig.equation.lesson.table':
      'La tabella dei valori mostra sin x da 0 a π. Il valore 0,5 compare due volte: in π/6 e in 5π/6. I valori sono simmetrici rispetto a π/2.',
    'fn.trig.equation.lesson.table.spoken':
      'La tabella dei valori mostra seno x da 0 a pi. Il valore 0,5 compare due volte: in pi sesti e in 5 pi sesti. I valori sono simmetrici rispetto a pi mezzi.',
    'fn.trig.equation.lesson.table-negative':
      'Da π a 2π il seno è negativo. Per sin x = −1/2 cerchi quindi lì: 7π/6 e 11π/6.',
    'fn.trig.equation.lesson.table-negative.spoken':
      'Da pi a 2 pi il seno è negativo. Per seno x = meno un mezzo cerchi quindi lì: 7 pi sesti e 11 pi sesti.',
    'fn.trig.equation.lesson.practice': 'Ora tocca a te.',
    'fn.trig.summary.h-radian': 'La misura in radianti',
    'fn.trig.summary.radian':
      'La misura in radianti di un angolo è la lunghezza del suo arco sul cerchio unitario. 180° corrispondono a π.',
    'fn.trig.summary.radian.spoken':
      'La misura in radianti di un angolo è la lunghezza del suo arco sul cerchio unitario. 180 gradi corrispondono a pi.',
    'fn.trig.summary.circle': 'L’arco di 60° è lungo π/3 sul cerchio unitario.',
    'fn.trig.summary.circle.spoken': 'L’arco di 60 gradi è lungo pi terzi sul cerchio unitario.',
    'fn.trig.summary.h-graph': 'Seno e coseno come funzioni',
    'fn.trig.summary.graph':
      'sin x e cos x sono definiti per ogni x, assumono valori da −1 a 1 e hanno periodo 2π. tan x ha periodo π.',
    'fn.trig.summary.graph.spoken':
      'Seno x e coseno x sono definiti per ogni x, assumono valori da −1 a 1 e hanno periodo 2 pi. Tangente x ha periodo pi.',
    'fn.trig.summary.general':
      'La funzione seno generale: ampiezza |a|, periodo 2π : b, spostamento c verso destra, retta di equilibrio y = d.',
    'fn.trig.summary.general.spoken':
      'La funzione seno generale: ampiezza valore assoluto di a, periodo 2 pi diviso b, spostamento c verso destra, retta di equilibrio y = d.',
    'fn.trig.summary.read':
      'Da massimo e minimo: a è la semidifferenza, d il valore medio, e dal massimo al minimo c’è mezzo periodo.',
    'fn.trig.summary.h-equation': 'Equazioni trigonometriche',
    'fn.trig.summary.equation':
      'Una soluzione x₀ la danno il cerchio unitario o la calcolatrice. La seconda soluzione in [0, 2π) nasce dalla simmetria.',
    'fn.trig.summary.equation.spoken':
      'Una soluzione x zero la danno il cerchio unitario o la calcolatrice. La seconda soluzione tra 0 e 2 pi nasce dalla simmetria.',
    'fn.trig.summary.count':
      'sin x = c e cos x = c hanno, da 0 a 2π, due soluzioni per |c| < 1, una per |c| = 1 e nessuna per |c| > 1. tan x = c ne ha sempre due.',
    'fn.trig.summary.count.spoken':
      'Seno x = c e coseno x = c hanno, da 0 a 2 pi, due soluzioni se il valore assoluto di c è minore di 1, una per valore assoluto 1 e nessuna se è maggiore di 1. Tangente x = c ne ha sempre due.',
    'fn.trig.summary.word.radian': 'Misura in radianti',
    'fn.trig.summary.word.radian.meaning':
      'Un angolo misurato come lunghezza d’arco sul cerchio unitario.',
    'fn.trig.summary.word.amplitude': 'Ampiezza',
    'fn.trig.summary.word.amplitude.meaning':
      'La distanza tra il valore massimo e la retta di equilibrio.',
    'fn.trig.summary.word.period': 'Periodo',
    'fn.trig.summary.word.period.meaning': 'La lunghezza dopo la quale i valori si ripetono.',
    'fn.trig.summary.word.phase': 'Sfasamento',
    'fn.trig.summary.word.phase.meaning':
      'Di quanto il grafico è spostato verso destra o verso sinistra.',
    'fn.trig.summary.word.midline': 'Retta di equilibrio',
    'fn.trig.summary.word.midline.meaning': 'La retta y = d esattamente tra i massimi e i minimi.',
    'fn.trig.summary.word.solution-set': 'Insieme delle soluzioni',
    'fn.trig.summary.word.solution-set.meaning': 'Tutte le soluzioni di un’equazione insieme.',
    'fn.trig.use.wheel.who': 'Sulla ruota panoramica',
    'fn.trig.use.wheel.said':
      'Una ruota panoramica di raggio 3 m compie un giro ogni 6 minuti, l’asse è a 4 m di altezza. L’altezza della tua cabina sale e scende come un’onda sinusoidale, tra 1 m e 7 m.',
    'fn.trig.use.wheel.time': 'Tempo t in minuti',
    'fn.trig.use.wheel.height': 'Altezza della cabina',
    'fn.trig.use.mains.who': 'Elettronica AFC o elettronico AFC',
    'fn.trig.use.mains.said':
      'La tensione di rete alla presa è un’oscillazione sinusoidale a 50 Hz con un valore di picco di circa 325 V. I 230 V sono il valore efficace, non il valore massimo.',
    'fn.trig.use.mains.time': 'Tempo t in millisecondi',
    'fn.trig.use.mains.voltage': 'Tensione',
    'fn.trig.use.cam.who': 'Meccatronica AFC o meccatronico AFC',
    'fn.trig.use.cam.said':
      'Un nastro passa su una puleggia di raggio 40 mm. Quanto è lungo il tratto che tocca la puleggia? Con l’angolo in radianti è semplicemente b = r · α.',
    'fn.trig.use.cam.angle': 'Angolo α in radianti',
    'fn.trig.use.cam.length': 'Lunghezza dell’arco',
    'fn.trig.use.later.who': 'Più avanti in fisica e in tecnica',
    'fn.trig.use.later.said':
      'Pendoli, molle, suono e luce oscillano. Ampiezza, periodo e fase descrivono ogni oscillazione di questo tipo. Le derivate di sin e cos sono così semplici solo in radianti.',
  },
  en: {
    'fn.trig.deg': '{v}°',
    'fn.trig.deg.spoken': '{v} degrees',
    'fn.trig.calculator': 'Calculator allowed.',
    'fn.trig.radian.prompt.to-rad': 'Write {deg} in radians, as a multiple of π.',
    'fn.trig.radian.prompt.to-rad.spoken': 'Write {deg} in radians, as a multiple of pi.',
    'fn.trig.radian.prompt.to-deg': 'How many degrees is {a}?',
    'fn.trig.radian.prompt.calc-rad': 'Convert {deg} into radians.',
    'fn.trig.radian.prompt.calc-deg': 'Convert α = {a} from radians into degrees.',
    'fn.trig.radian.prompt.calc-deg.spoken': 'Convert alpha = {a} from radians into degrees.',
    'fn.trig.radian.prompt.arc':
      'A circle has radius {r} cm. How long is the arc for the central angle α = {a}?',
    'fn.trig.radian.prompt.arc.spoken':
      'A circle has radius {r} centimetres. How long is the arc for the central angle alpha = {a}?',
    'fn.trig.radian.round4': 'Round to four decimal places.',
    'fn.trig.radian.round2': 'Round to two decimal places.',
    'fn.trig.radian.math': '{m}',
    'fn.trig.radian.prompt.equal': 'Which angle is the same size as {deg}?',
    'fn.trig.radian.prompt.mode':
      'You type {key} into your calculator. It shows {v}. Which mode is it in?',
    'fn.trig.radian.mode.deg': 'Degrees (DEG)',
    'fn.trig.radian.mode.rad': 'Radians (RAD)',
    'fn.trig.radian.mode.any': 'It does not matter.',
    'fn.trig.radian.step.half-turn': 'Half a circle is 180°, or π in radians. So 180° = π.',
    'fn.trig.radian.step.half-turn.spoken':
      'Half a circle is 180 degrees, or pi in radians. So 180 degrees = pi.',
    'fn.trig.radian.step.to-rad': 'Divide the degrees by 180 and multiply by π:',
    'fn.trig.radian.step.to-rad.spoken': 'Divide the degrees by 180 and multiply by pi:',
    'fn.trig.radian.step.replace-pi': 'Put the angle 180° in place of π:',
    'fn.trig.radian.step.replace-pi.spoken': 'Put the angle 180 degrees in place of pi:',
    'fn.trig.radian.step.check-size':
      'Estimate first: 1 rad is about 57.3°. So the result is about {v}.',
    'fn.trig.radian.step.check-size.spoken':
      'Estimate first: 1 radian is about 57.3 degrees. So the result is about {v}.',
    'fn.trig.radian.step.to-deg': 'Multiply by 180° and divide by π:',
    'fn.trig.radian.step.to-deg.spoken': 'Multiply by 180 degrees and divide by pi:',
    'fn.trig.radian.step.arc-formula': 'The arc length is b = r · α, with α in radians.',
    'fn.trig.radian.step.arc-formula.spoken':
      'The arc length is b = r times alpha, with alpha in radians.',
    'fn.trig.radian.step.arc-convert': 'First convert α into radians:',
    'fn.trig.radian.step.arc-convert.spoken': 'First convert alpha into radians:',
    'fn.trig.radian.step.arc-rad': 'Substitute into b = r · α:',
    'fn.trig.radian.step.arc-rad.spoken': 'Substitute into b = r times alpha:',
    'fn.trig.radian.step.arc-result': 'The arc is about {b} cm long.',
    'fn.trig.radian.step.arc-result.spoken': 'The arc is about {b} centimetres long.',
    'fn.trig.radian.step.mode-deg': 'In DEG mode, {key} gives {v}.',
    'fn.trig.radian.step.mode-rad':
      'In RAD mode, {key} gives {v}. The number then counts as radians.',
    'fn.trig.radian.step.mode-result':
      '{mode, select, deg {The calculator shows the value for degrees: it is in DEG mode.} other {The calculator shows the value for radians: it is in RAD mode.}}',
    'fn.trig.radian.hint.half-turn': 'Half a circle: 180° = π.',
    'fn.trig.radian.hint.half-turn.spoken': 'Half a circle: 180 degrees = pi.',
    'fn.trig.radian.hint.to-rad': 'Divide the degrees by 180 and multiply by π.',
    'fn.trig.radian.hint.to-rad.spoken': 'Divide the degrees by 180 and multiply by pi.',
    'fn.trig.radian.hint.replace-pi': 'Put the angle 180° in place of π.',
    'fn.trig.radian.hint.replace-pi.spoken': 'Put the angle 180 degrees in place of pi.',
    'fn.trig.radian.hint.to-deg': 'Multiply by 180 and divide by π.',
    'fn.trig.radian.hint.to-deg.spoken': 'Multiply by 180 and divide by pi.',
    'fn.trig.radian.hint.arc':
      'The whole circle has circumference 2πr. Which part of it is the arc?',
    'fn.trig.radian.hint.arc.spoken':
      'The whole circle has circumference 2 pi r. Which part of it is the arc?',
    'fn.trig.radian.hint.arc-rad': 'With α in radians, simply b = r · α.',
    'fn.trig.radian.hint.arc-rad.spoken': 'With alpha in radians, simply b = r times alpha.',
    'fn.trig.radian.hint.mode':
      'What would the calculation give in degrees? You know that value without a calculator.',
    'fn.trig.radian.hint.mode-check': 'Compare the value shown with the value in degrees.',
    'fn.trig.radian.feedback.pi-is-full-turn': 'π is half a circle, not a whole one: 180° = π.',
    'fn.trig.radian.feedback.pi-is-full-turn.spoken':
      'Pi is half a circle, not a whole one: 180 degrees = pi.',
    'fn.trig.radian.feedback.factor-inverted':
      'The factor is the wrong way round. From degrees to radians you multiply by π over 180. 1 rad is about 57°, so the number in radians is smaller than the degrees.',
    'fn.trig.radian.feedback.factor-inverted.spoken':
      'The factor is the wrong way round. From degrees to radians you multiply by pi over 180. 1 radian is about 57 degrees, so the number in radians is smaller than the degrees.',
    'fn.trig.radian.feedback.arc-degrees':
      'In b = r · α, α must be in radians, not degrees. Convert the angle first.',
    'fn.trig.radian.feedback.arc-degrees.spoken':
      'In b = r times alpha, alpha must be in radians, not degrees. Convert the angle first.',
    'fn.trig.radian.feedback.arc-no-two': 'The whole circumference is 2πr. You left out the 2.',
    'fn.trig.radian.feedback.arc-no-two.spoken':
      'The whole circumference is 2 pi r. You left out the 2.',
    'fn.trig.radian.lesson.arc':
      'An angle at the centre cuts an arc out of the unit circle. The length of that arc is the angle in radians. For 60°, the arc is π/3 long.',
    'fn.trig.radian.lesson.arc.spoken':
      'An angle at the centre cuts an arc out of the unit circle. The length of that arc is the angle in radians. For 60 degrees, the arc is pi over 3 long.',
    'fn.trig.radian.lesson.half':
      'Half the circle has arc length π, the whole circle 2π. So 180° = π and 90° = π/2. Every angle in radians is a part of a half-turn.',
    'fn.trig.radian.lesson.half.spoken':
      'Half the circle has arc length pi, the whole circle 2 pi. So 180 degrees = pi and 90 degrees = pi over 2. Every angle in radians is a part of a half-turn.',
    'fn.trig.radian.lesson.radius':
      'On a circle with radius r, the arc is r times as long: b = r · α, with α in radians.',
    'fn.trig.radian.lesson.radius.spoken':
      'On a circle with radius r, the arc is r times as long: b = r times alpha, with alpha in radians.',
    'fn.trig.radian.lesson.practice': 'Your turn.',
    'fn.trig.graph.all-reals': 'all real numbers',
    'fn.trig.graph.prompt.value': 'Work out {at} exactly, without a calculator.',
    'fn.trig.graph.prompt.range': 'What is the range of {f}?',
    'fn.trig.graph.prompt.period': 'What is the period of {f}?',
    'fn.trig.graph.prompt.extreme':
      'Here is {f}. {ask, select, max {What is the largest value of f?} min {What is the smallest value of f?} amp {What is the amplitude?} other {At what height is the midline?}}',
    'fn.trig.graph.prompt.period-of': 'Find the period p of {f}.',
    'fn.trig.graph.prompt.b-of': 'An oscillation {f} has period {p} s. Find b (with b > 0).',
    'fn.trig.graph.prompt.b-of.spoken':
      'An oscillation {f} has period {p} seconds. Find b, with b greater than 0.',
    'fn.trig.graph.prompt.period-time':
      'An oscillation is given by {f}, with t in seconds. Find the period p.',
    'fn.trig.graph.prompt.shift':
      'Here is {f}. How far is the graph of f shifted to the right compared with the graph of {g}? Give a shift to the left as a negative number.',
    'fn.trig.graph.prompt.read.plain':
      'The graph of {f} with a > 0 has a high point at x = {x1} with y = {max}. The next low point is at x = {x2} with y = {min}. Find a, d and the period p.',
    'fn.trig.graph.prompt.read.plain.spoken':
      'The graph of {f} with a greater than 0 has a high point at x = {x1} with y = {max}. The next low point is at x = {x2} with y = {min}. Find a, d and the period p.',
    'fn.trig.graph.prompt.read.wheel':
      'A Ferris wheel car is at its highest point after {x1} min, {max} m above the ground. After {x2} min it is at its lowest point for the first time, {min} m above the ground. Its height is {f}, with t in minutes. Find a, d and the period p in minutes.',
    'fn.trig.graph.prompt.read.wheel.spoken':
      'A Ferris wheel car is at its highest point after {x1} minutes, {max} metres above the ground. After {x2} minutes it is at its lowest point for the first time, {min} metres above the ground. Its height is {f}, with t in minutes. Find a, d and the period p in minutes.',
    'fn.trig.graph.step.to-deg': 'The number {x} belongs to the angle {deg}.',
    'fn.trig.graph.step.circle.sin':
      'On the unit circle, the sine is the y-coordinate of the point P.',
    'fn.trig.graph.step.circle.cos':
      'On the unit circle, the cosine is the x-coordinate of the point P.',
    'fn.trig.graph.step.value-result': 'So {eq}.',
    'fn.trig.graph.step.range-sin':
      'The sine is the y-coordinate of a point on the unit circle. It takes every value from −1 to 1, and no others.',
    'fn.trig.graph.step.range-cos':
      'The cosine is the x-coordinate of a point on the unit circle. It takes every value from −1 to 1, and no others.',
    'fn.trig.graph.step.period-sin':
      'After a whole turn, so after 2π, the point is back in the same place. The period of sin x is 2π.',
    'fn.trig.graph.step.period-sin.spoken':
      'After a whole turn, so after 2 pi, the point is back in the same place. The period of sine x is 2 pi.',
    'fn.trig.graph.step.period-cos':
      'After a whole turn, so after 2π, the point is back in the same place. The period of cos x is 2π.',
    'fn.trig.graph.step.period-cos.spoken':
      'After a whole turn, so after 2 pi, the point is back in the same place. The period of cosine x is 2 pi.',
    'fn.trig.graph.step.period-tan':
      'tan x = sin x : cos x. After half a turn, sine and cosine have both changed sign, so the quotient is the same. The period of tan x is π.',
    'fn.trig.graph.step.period-tan.spoken':
      'Tangent x = sine x divided by cosine x. After half a turn, sine and cosine have both changed sign, so the quotient is the same. The period of tangent x is pi.',
    'fn.trig.graph.step.read-ad': 'Read off: a = {a} and d = {d}.',
    'fn.trig.graph.step.amp': 'The amplitude is the absolute value of a, so {a}.',
    'fn.trig.graph.step.midline': 'The midline is the line y = {d}.',
    'fn.trig.graph.step.max':
      'The largest value is one amplitude above the midline: {d} + {a} = {v}.',
    'fn.trig.graph.step.min':
      'The smallest value is one amplitude below the midline: {d} − {a} = {v}.',
    'fn.trig.graph.step.period-idea':
      'Here b = {b}. One whole period has passed when b times x has grown by 2π.',
    'fn.trig.graph.step.period-idea.spoken':
      'Here b = {b}. One whole period has passed when b times x has grown by 2 pi.',
    'fn.trig.graph.step.period-formula': 'So:',
    'fn.trig.graph.step.b-idea': 'The period is p = 2π : b, so also b = 2π : p.',
    'fn.trig.graph.step.b-idea.spoken': 'The period is p = 2 pi over b, so also b = 2 pi over p.',
    'fn.trig.graph.step.b-formula': 'Put in the period:',
    'fn.trig.graph.step.factor-out': 'First factor {b} out of the argument: {eq}.',
    'fn.trig.graph.step.bracket-zero':
      'The bracket is 0 for {eq}, so at {x}. There f has the argument 0, as g has at x = 0.',
    'fn.trig.graph.step.shift-result':
      '{dir, select, right {The graph is shifted {c} to the right: {eq}.} other {The graph is shifted {c} to the left: {eq}.}}',
    'fn.trig.graph.step.read-a':
      'The amplitude is half the difference between the largest and the smallest value:',
    'fn.trig.graph.step.read-d':
      'The midline lies exactly between the largest and the smallest value:',
    'fn.trig.graph.step.read-p': 'From a high point to the next low point is half a period:',
    'fn.trig.graph.step.read-result': 'So a = {a}, d = {d} and p = {p}.',
    'fn.trig.graph.step.read-entries': 'In the boxes: {a} a {d} d {p} p.',
    'fn.trig.graph.hint.to-deg': 'First convert x into degrees: π belongs to 180°.',
    'fn.trig.graph.hint.to-deg.spoken': 'First convert x into degrees: pi belongs to 180 degrees.',
    'fn.trig.graph.hint.circle':
      'Find the point on the unit circle. The sine is its y-coordinate, the cosine its x-coordinate.',
    'fn.trig.graph.hint.property': 'Think of the point moving around the unit circle.',
    'fn.trig.graph.hint.property-range':
      'How large and how small can a coordinate on the unit circle be?',
    'fn.trig.graph.hint.property-period': 'After what distance do the values repeat?',
    'fn.trig.graph.hint.extreme':
      'The number in front of the sine stretches in the y-direction. The number at the end moves the graph up or down.',
    'fn.trig.graph.hint.extreme-max': 'The largest value is the midline plus the amplitude.',
    'fn.trig.graph.hint.extreme-min': 'The smallest value is the midline minus the amplitude.',
    'fn.trig.graph.hint.extreme-amp': 'The amplitude is a distance. It is never negative.',
    'fn.trig.graph.hint.extreme-mid': 'The midline moves with the number at the end.',
    'fn.trig.graph.hint.period': 'The larger b is, the faster the function oscillates.',
    'fn.trig.graph.hint.period-formula': 'The period is p = 2π : b.',
    'fn.trig.graph.hint.period-formula.spoken': 'The period is p = 2 pi over b.',
    'fn.trig.graph.hint.shift': 'For which x is the bracket in the argument 0?',
    'fn.trig.graph.hint.factor-out': 'Factor the number in front of x out of the argument.',
    'fn.trig.graph.hint.bracket-zero':
      'If the bracket is 0 at a positive x, the graph is shifted to the right.',
    'fn.trig.graph.hint.read': 'You get a and d from the largest and the smallest value.',
    'fn.trig.graph.hint.read-p': 'From a high point to the next low point is half a period.',
    'fn.trig.graph.feedback.period-is-b':
      'b is not the period. The larger b, the shorter the period: p = 2π : b.',
    'fn.trig.graph.feedback.period-is-b.spoken':
      'b is not the period. The larger b, the shorter the period: p = 2 pi over b.',
    'fn.trig.graph.feedback.shift-unfactored':
      'First factor out the number in front of x. Only then can you see the shift in the bracket.',
    'fn.trig.graph.feedback.shift-sign':
      'Watch the sign: with x − c the bracket is 0 at x = c. A minus in the bracket means to the right.',
    'fn.trig.graph.feedback.amplitude-sign':
      'The amplitude is a distance, so it is never negative: it is the absolute value of a. A negative a only reflects the graph in the midline.',
    'fn.trig.graph.feedback.max-without-d':
      'Remember the shift d. The midline is y = d, and the largest and smallest values are one amplitude above and below it.',
    'fn.trig.graph.feedback.period-from-half':
      'From a high point to the next low point is only half a period. The whole period is twice as long.',
    'fn.trig.graph.lesson.wheel':
      'A Ferris wheel has radius 3 m, its axle is 4 m high, and one turn takes 6 minutes. The height of a car is a sine wave.',
    'fn.trig.graph.lesson.wheel.spoken':
      'A Ferris wheel has radius 3 metres, its axle is 4 metres high, and one turn takes 6 minutes. The height of a car is a sine wave.',
    'fn.trig.graph.lesson.parts':
      'The radius is the amplitude a = 3, the axle height is the midline d = 4, one turn is the period p = 6. This gives {f}.',
    'fn.trig.graph.lesson.general':
      'In general, for {f}: amplitude |a|, period p = 2π : b, shift c to the right, midline y = d.',
    'fn.trig.graph.lesson.general.spoken':
      'In general, for {f}: amplitude the absolute value of a, period p = 2 pi over b, shift c to the right, midline y = d.',
    'fn.trig.graph.lesson.practice': 'Your turn.',
    'fn.trig.equation.prompt.smallest': 'Find the smallest positive solution of {eq}.',
    'fn.trig.equation.prompt.count': 'How many solutions does {eq} have with 0 ≤ x < 2π?',
    'fn.trig.equation.prompt.count.spoken':
      'How many solutions does {eq} have with x from 0 to less than 2 pi?',
    'fn.trig.equation.prompt.set': 'Which is the solution set of {eq} with 0 ≤ x < 2π?',
    'fn.trig.equation.prompt.set.spoken':
      'Which is the solution set of {eq} with x from 0 to less than 2 pi?',
    'fn.trig.equation.prompt.degrees': 'Find the smallest positive solution of {eq} in degrees.',
    'fn.trig.equation.prompt.largest': 'Find the largest solution of {eq} with 0 ≤ x < 2π.',
    'fn.trig.equation.prompt.largest.spoken':
      'Find the largest solution of {eq} with x from 0 to less than 2 pi.',
    'fn.trig.equation.step.principal': 'The unit circle or the calculator gives a first solution:',
    'fn.trig.equation.step.only-one':
      '{fn, select, sin {The point is at the very top or bottom of the unit circle. In one turn there is only this one solution.} other {The point is at the far left or right of the unit circle. In one turn there is only this one solution.}}',
    'fn.trig.equation.step.mirror.sin': 'The point reflected in the y-axis has the same sine:',
    'fn.trig.equation.step.mirror.cos': 'The point reflected in the x-axis has the same cosine:',
    'fn.trig.equation.step.mirror.tan':
      'The tangent has period π. The second solution is half a turn further on:',
    'fn.trig.equation.step.mirror.tan.spoken':
      'The tangent has period pi. The second solution is half a turn further on:',
    'fn.trig.equation.step.add-turn':
      'The first solution is negative. Adding a whole turn gives a positive solution:',
    'fn.trig.equation.step.all':
      '{unit, select, rad {The solutions with 0 ≤ x < 2π are {set}.} u {The solutions for u in the first turn are {set}.} other {The solutions between 0° and 360° are, in degrees, {set}.}}',
    'fn.trig.equation.step.all.spoken':
      '{unit, select, rad {The solutions with x from 0 to less than 2 pi are {set}.} u {The solutions for u in the first turn are {set}.} other {The solutions between 0 and 360 degrees are, in degrees, {set}.}}',
    'fn.trig.equation.step.smallest': 'The smallest positive solution is {x}.',
    'fn.trig.equation.step.smallest-deg': 'The smallest positive solution is {x}.',
    'fn.trig.equation.step.set-result': 'The solution set is {set}.',
    'fn.trig.equation.step.count-range':
      '{fn, select, sin {The sine} other {The cosine}} only takes values from −1 to 1.',
    'fn.trig.equation.step.count-none': 'The value {c} is not between −1 and 1.',
    'fn.trig.equation.step.count-one':
      '{top, select, yes {Only a single point of the unit circle has the value 1.} other {Only a single point of the unit circle has the value −1.}}',
    'fn.trig.equation.step.count-two.sin':
      'Two points of the unit circle have the y-coordinate {c}. They are reflections of each other in the y-axis.',
    'fn.trig.equation.step.count-two.cos':
      'Two points of the unit circle have the x-coordinate {c}. They are reflections of each other in the x-axis.',
    'fn.trig.equation.step.count-tan':
      'The tangent takes every value and has period π. So in one whole turn there are exactly two solutions.',
    'fn.trig.equation.step.count-tan.spoken':
      'The tangent takes every value and has period pi. So in one whole turn there are exactly two solutions.',
    'fn.trig.equation.step.count-result':
      '{n, plural, one {There is exactly # solution.} other {There are # solutions.}}',
    'fn.trig.equation.step.isolate':
      'First isolate, as in a linear equation: move the number to the other side and divide by {k}.',
    'fn.trig.equation.step.double-sub':
      'Put u = 2x. When x runs from 0 to 2π, u runs from 0 to 4π: two whole turns. Solve for u first.',
    'fn.trig.equation.step.double-sub.spoken':
      'Put u = 2 x. When x runs from 0 to 2 pi, u runs from 0 to 4 pi: two whole turns. Solve for u first.',
    'fn.trig.equation.step.double-u':
      'Each turn gives {n, plural, one {one solution} other {# solutions}} for u. With the second turn, so plus 2π, u is in {set}.',
    'fn.trig.equation.step.double-u.spoken':
      'Each turn gives {n, plural, one {one solution} other {# solutions}} for u. With the second turn, so plus 2 pi, u is in {set}.',
    'fn.trig.equation.step.double-halve': 'Divide by 2: x is in {set}.',
    'fn.trig.equation.step.largest': 'The largest solution is {x}.',
    'fn.trig.equation.hint.tan': 'The tangent has period π: with x₀, x₀ + π is a solution too.',
    'fn.trig.equation.hint.tan.spoken':
      'The tangent has period pi: with x nought, x nought plus pi is a solution too.',
    'fn.trig.equation.hint.positive': 'If your solution is negative, add 2π.',
    'fn.trig.equation.hint.positive.spoken': 'If your solution is negative, add 2 pi.',
    'fn.trig.equation.hint.principal.sin':
      'Which angle in the first quadrant has this sine? Think of the table of special values.',
    'fn.trig.equation.hint.principal.cos':
      'Which angle in the first quadrant has this cosine? Think of the table of special values.',
    'fn.trig.equation.hint.mirror.sin': 'x and π − x have the same sine.',
    'fn.trig.equation.hint.mirror.sin.spoken': 'x and pi minus x have the same sine.',
    'fn.trig.equation.hint.mirror.cos': 'x and 2π − x have the same cosine.',
    'fn.trig.equation.hint.mirror.cos.spoken': 'x and 2 pi minus x have the same cosine.',
    'fn.trig.equation.hint.count-range': 'Can the sine or the cosine have this value at all?',
    'fn.trig.equation.hint.count-circle':
      'How many points on the unit circle belong to this value?',
    'fn.trig.equation.hint.set-check': 'Check each number in the set: does the equation hold?',
    'fn.trig.equation.hint.isolate': 'First isolate sin x or cos x, as in a linear equation.',
    'fn.trig.equation.hint.degrees':
      'In degrees: x and 180° − x have the same sine, x and 360° − x the same cosine.',
    'fn.trig.equation.hint.degrees.spoken':
      'In degrees: x and 180 degrees minus x have the same sine, x and 360 degrees minus x the same cosine.',
    'fn.trig.equation.hint.double-sub': 'Put u = 2x and solve for u first.',
    'fn.trig.equation.hint.double-range': 'For 0 ≤ x < 2π, u = 2x runs from 0 to 4π: two turns.',
    'fn.trig.equation.hint.double-range.spoken':
      'For x from 0 to less than 2 pi, u = 2 x runs from 0 to 4 pi: two turns.',
    'fn.trig.equation.feedback.one-solution':
      'The calculator gives only one solution. On the unit circle, usually two points have the same value.',
    'fn.trig.equation.feedback.negative-start':
      'The calculator gives a negative angle. You need a positive solution: add a whole turn, or take the reflected solution.',
    'fn.trig.equation.feedback.cos-sign-lost':
      'Watch the minus sign: the cosine is negative in the second and third quadrants.',
    'fn.trig.equation.feedback.isolate-wrong':
      'A sign got lost while isolating. Move the number to the other side with the opposite sign, then divide by the factor.',
    'fn.trig.equation.feedback.tan-count':
      'The tangent has period π. So from 0 to 2π there are exactly two solutions.',
    'fn.trig.equation.feedback.tan-count.spoken':
      'The tangent has period pi. So from 0 to 2 pi there are exactly two solutions.',
    'fn.trig.equation.lesson.mirror':
      'The equation sin x = 1/2 asks: which points on the unit circle are at height 1/2? There are two, reflections of each other in the y-axis: π/6 and π − π/6 = 5π/6.',
    'fn.trig.equation.lesson.mirror.spoken':
      'The equation sine x = one half asks: which points on the unit circle are at height one half? There are two, reflections of each other in the y-axis: pi over 6 and pi minus pi over 6 = 5 pi over 6.',
    'fn.trig.equation.lesson.rule':
      'x and π − x have the same sine, x and 2π − x the same cosine. For |c| < 1 there are always two solutions in one turn.',
    'fn.trig.equation.lesson.rule.spoken':
      'x and pi minus x have the same sine, x and 2 pi minus x the same cosine. If the absolute value of c is less than 1, there are always two solutions in one turn.',
    'fn.trig.equation.lesson.table':
      'The table shows sin x from 0 to π. The value 0.5 appears twice: at π/6 and at 5π/6. The values are symmetric about π/2.',
    'fn.trig.equation.lesson.table.spoken':
      'The table shows sine x from 0 to pi. The value 0.5 appears twice: at pi over 6 and at 5 pi over 6. The values are symmetric about pi over 2.',
    'fn.trig.equation.lesson.table-negative':
      'From π to 2π the sine is negative. So for sin x = −1/2 you look there: 7π/6 and 11π/6.',
    'fn.trig.equation.lesson.table-negative.spoken':
      'From pi to 2 pi the sine is negative. So for sine x = minus one half you look there: 7 pi over 6 and 11 pi over 6.',
    'fn.trig.equation.lesson.practice': 'Your turn.',
    'fn.trig.summary.h-radian': 'Radians',
    'fn.trig.summary.radian':
      'The radian measure of an angle is the length of its arc on the unit circle. 180° corresponds to π.',
    'fn.trig.summary.radian.spoken':
      'The radian measure of an angle is the length of its arc on the unit circle. 180 degrees corresponds to pi.',
    'fn.trig.summary.circle': 'On the unit circle, the arc for 60° is π/3 long.',
    'fn.trig.summary.circle.spoken':
      'On the unit circle, the arc for 60 degrees is pi over 3 long.',
    'fn.trig.summary.h-graph': 'Sine and cosine as functions',
    'fn.trig.summary.graph':
      'sin x and cos x are defined for every x, take values from −1 to 1 and have period 2π. tan x has period π.',
    'fn.trig.summary.graph.spoken':
      'Sine x and cosine x are defined for every x, take values from −1 to 1 and have period 2 pi. Tangent x has period pi.',
    'fn.trig.summary.general':
      'The general sine function: amplitude |a|, period 2π : b, shift c to the right, midline y = d.',
    'fn.trig.summary.general.spoken':
      'The general sine function: amplitude the absolute value of a, period 2 pi over b, shift c to the right, midline y = d.',
    'fn.trig.summary.read':
      'From a high and a low point: a is half the difference, d the mean, and from high to low is half a period.',
    'fn.trig.summary.h-equation': 'Trigonometric equations',
    'fn.trig.summary.equation':
      'The unit circle or the calculator gives one solution x₀. The second solution in [0, 2π) comes from the reflection.',
    'fn.trig.summary.equation.spoken':
      'The unit circle or the calculator gives one solution x nought. The second solution between 0 and 2 pi comes from the reflection.',
    'fn.trig.summary.count':
      'sin x = c and cos x = c have two solutions from 0 to 2π for |c| < 1, one for |c| = 1 and none for |c| > 1. tan x = c always has two.',
    'fn.trig.summary.count.spoken':
      'Sine x = c and cosine x = c have two solutions from 0 to 2 pi if the absolute value of c is less than 1, one if it is 1, and none if it is greater than 1. Tangent x = c always has two.',
    'fn.trig.summary.word.radian': 'radian',
    'fn.trig.summary.word.radian.meaning': 'An angle measured as an arc length on the unit circle.',
    'fn.trig.summary.word.amplitude': 'amplitude',
    'fn.trig.summary.word.amplitude.meaning': 'The distance from the largest value to the midline.',
    'fn.trig.summary.word.period': 'period',
    'fn.trig.summary.word.period.meaning': 'The length after which the values repeat.',
    'fn.trig.summary.word.phase': 'phase shift',
    'fn.trig.summary.word.phase.meaning': 'How far the graph is shifted to the right or left.',
    'fn.trig.summary.word.midline': 'midline',
    'fn.trig.summary.word.midline.meaning':
      'The line y = d exactly between the high and low points.',
    'fn.trig.summary.word.solution-set': 'solution set',
    'fn.trig.summary.word.solution-set.meaning': 'All the solutions of an equation together.',
    'fn.trig.use.wheel.who': 'On the Ferris wheel',
    'fn.trig.use.wheel.said':
      'A Ferris wheel with radius 3 m turns once every 6 minutes; its axle is 4 m high. The height of your car rises and falls like a sine wave, between 1 m and 7 m.',
    'fn.trig.use.wheel.time': 'Time t in minutes',
    'fn.trig.use.wheel.height': 'Height of the car',
    'fn.trig.use.mains.who': 'Electronics technician EFZ',
    'fn.trig.use.mains.said':
      'The mains voltage in a socket is a sine wave at 50 Hz with a peak of about 325 V. The 230 V is the effective (RMS) value, not the largest value.',
    'fn.trig.use.mains.time': 'Time t in milliseconds',
    'fn.trig.use.mains.voltage': 'Voltage',
    'fn.trig.use.cam.who': 'Mechatronics technician EFZ',
    'fn.trig.use.cam.said':
      'A belt runs over a roller with radius 40 mm. How long is the piece that touches the roller? With the angle in radians it is simply b = r · α.',
    'fn.trig.use.cam.angle': 'Angle α in radians',
    'fn.trig.use.cam.length': 'Arc length',
    'fn.trig.use.later.who': 'Further on in physics and engineering',
    'fn.trig.use.later.said':
      'Pendulums, springs, sound and light oscillate. Amplitude, period and phase describe every such oscillation. The derivatives of sin and cos are this simple only in radians.',
  },
  rm: {
    'fn.trig.deg': '{v}°',
    'fn.trig.deg.spoken': '{v} grads',
    'fn.trig.calculator': 'Calculatur lubì.',
    'fn.trig.radian.prompt.to-rad': 'Scriva {deg} en radiants, sco multipel da π.',
    'fn.trig.radian.prompt.to-rad.spoken': 'Scriva {deg} en radiants, sco multipel da pi.',
    'fn.trig.radian.prompt.to-deg': 'Quants grads èn {a}?',
    'fn.trig.radian.prompt.calc-rad': 'Cunvertescha {deg} en radiants.',
    'fn.trig.radian.prompt.calc-deg': 'Cunvertescha α = {a} da radiants en grads.',
    'fn.trig.radian.prompt.calc-deg.spoken': 'Cunvertescha alpha = {a} da radiants en grads.',
    'fn.trig.radian.prompt.arc':
      'In tschertgel ha in radius da {r} cm. Quant lung è l’artg tar l’angul al center α = {a}?',
    'fn.trig.radian.prompt.arc.spoken':
      'In tschertgel ha in radius da {r} centimeters. Quant lung è l’artg tar l’angul al center alpha = {a}?',
    'fn.trig.radian.round4': 'Arrundescha sin quatter decimalas.',
    'fn.trig.radian.round2': 'Arrundescha sin duas decimalas.',
    'fn.trig.radian.math': '{m}',
    'fn.trig.radian.prompt.equal': 'Tge angul è ugual sco {deg}?',
    'fn.trig.radian.prompt.mode':
      'Ti tippas {key} en il calculatur. El mussa {v}. En tge modus è el?',
    'fn.trig.radian.mode.deg': 'Grads (DEG)',
    'fn.trig.radian.mode.rad': 'Radiants (RAD)',
    'fn.trig.radian.mode.any': 'Quai n’ha nagina impurtanza.',
    'fn.trig.radian.step.half-turn': 'In mez tschertgel è 180° u π en radiants. Pia vala 180° = π.',
    'fn.trig.radian.step.half-turn.spoken':
      'In mez tschertgel è 180 grads u pi en radiants. Pia vala 180 grads = pi.',
    'fn.trig.radian.step.to-rad': 'Divida ils grads tras 180 e multiplitgescha cun π:',
    'fn.trig.radian.step.to-rad.spoken': 'Divida ils grads tras 180 e multiplitgescha cun pi:',
    'fn.trig.radian.step.replace-pi': 'Remplazza π tras l’angul 180°:',
    'fn.trig.radian.step.replace-pi.spoken': 'Remplazza pi tras l’angul 180 grads:',
    'fn.trig.radian.step.check-size':
      'Stima l’emprim: 1 rad vala var 57.3°. Il resultat è pia var {v}.',
    'fn.trig.radian.step.check-size.spoken':
      'Stima l’emprim: 1 radiant vala var 57.3 grads. Il resultat è pia var {v}.',
    'fn.trig.radian.step.to-deg': 'Multiplitgescha cun 180° e divida tras π:',
    'fn.trig.radian.step.to-deg.spoken': 'Multiplitgescha cun 180 grads e divida tras pi:',
    'fn.trig.radian.step.arc-formula': 'La lunghezza da l’artg è b = r · α, cun α en radiants.',
    'fn.trig.radian.step.arc-formula.spoken':
      'La lunghezza da l’artg è b = r giadas alpha, cun alpha en radiants.',
    'fn.trig.radian.step.arc-convert': 'Cunvertescha l’emprim α en radiants:',
    'fn.trig.radian.step.arc-convert.spoken': 'Cunvertescha l’emprim alpha en radiants:',
    'fn.trig.radian.step.arc-rad': 'Mett en b = r · α:',
    'fn.trig.radian.step.arc-rad.spoken': 'Mett en b = r giadas alpha:',
    'fn.trig.radian.step.arc-result': 'L’artg è lung var {b} cm.',
    'fn.trig.radian.step.arc-result.spoken': 'L’artg è lung var {b} centimeters.',
    'fn.trig.radian.step.mode-deg': 'Er modus DEG dat {key} la valur {v}.',
    'fn.trig.radian.step.mode-rad':
      'Er modus RAD dat {key} la valur {v}. Il dumber vala lura sco radiants.',
    'fn.trig.radian.step.mode-result':
      '{mode, select, deg {Il calculatur mussa la valur per grads: el è en modus DEG.} other {Il calculatur mussa la valur per radiants: el è en modus RAD.}}',
    'fn.trig.radian.hint.half-turn': 'In mez tschertgel: 180° = π.',
    'fn.trig.radian.hint.half-turn.spoken': 'In mez tschertgel: 180 grads = pi.',
    'fn.trig.radian.hint.to-rad': 'Divida il dumber da grads tras 180 e multiplitgescha cun π.',
    'fn.trig.radian.hint.to-rad.spoken':
      'Divida il dumber da grads tras 180 e multiplitgescha cun pi.',
    'fn.trig.radian.hint.replace-pi': 'Remplazza π tras l’angul 180°.',
    'fn.trig.radian.hint.replace-pi.spoken': 'Remplazza pi tras l’angul 180 grads.',
    'fn.trig.radian.hint.to-deg': 'Multiplitgescha cun 180 e divida tras π.',
    'fn.trig.radian.hint.to-deg.spoken': 'Multiplitgescha cun 180 e divida tras pi.',
    'fn.trig.radian.hint.arc':
      'Il tschertgel entir ha la circumferenza 2πr. Tge part da quella è l’artg?',
    'fn.trig.radian.hint.arc.spoken':
      'Il tschertgel entir ha la circumferenza 2 pi r. Tge part da quella è l’artg?',
    'fn.trig.radian.hint.arc-rad': 'Cun α en radiants vala simplamain b = r · α.',
    'fn.trig.radian.hint.arc-rad.spoken':
      'Cun alpha en radiants vala simplamain b = r giadas alpha.',
    'fn.trig.radian.hint.mode':
      'Tge valur dess il quint en grads? Quella conuschas ti senza calculatur.',
    'fn.trig.radian.hint.mode-check': 'Cumpareglia la valur mussada cun la valur en grads.',
    'fn.trig.radian.feedback.pi-is-full-turn': 'π è in mez tschertgel, betg in entir: 180° = π.',
    'fn.trig.radian.feedback.pi-is-full-turn.spoken':
      'Pi è in mez tschertgel, betg in entir: 180 grads = pi.',
    'fn.trig.radian.feedback.factor-inverted':
      'Il factur è arvieu enturn. Da grads a radiants multiplitgeschas ti cun π e dividas tras 180. 1 rad vala var 57°: il dumber en radiants è pli pitschen che il dumber da grads.',
    'fn.trig.radian.feedback.factor-inverted.spoken':
      'Il factur è arvieu enturn. Da grads a radiants multiplitgeschas ti cun pi e dividas tras 180. 1 radiant vala var 57 grads: il dumber en radiants è pli pitschen che il dumber da grads.',
    'fn.trig.radian.feedback.arc-degrees':
      'En b = r · α sto α star en radiants, betg en grads. Cunvertescha l’emprim l’angul.',
    'fn.trig.radian.feedback.arc-degrees.spoken':
      'En b = r giadas alpha sto alpha star en radiants, betg en grads. Cunvertescha l’emprim l’angul.',
    'fn.trig.radian.feedback.arc-no-two': 'La circumferenza entira è 2πr. Ti mancha il 2.',
    'fn.trig.radian.feedback.arc-no-two.spoken':
      'La circumferenza entira è 2 pi r. Ti mancha il 2.',
    'fn.trig.radian.lesson.arc':
      'In angul al center sclauda or dal tschertgel unitar in artg. Sia lunghezza è la mesira en radiants da l’angul. Per 60° è l’artg lung π/3.',
    'fn.trig.radian.lesson.arc.spoken':
      'In angul al center sclauda or dal tschertgel unitar in artg. Sia lunghezza è la mesira en radiants da l’angul. Per 60 grads è l’artg lung pi tiers.',
    'fn.trig.radian.lesson.half':
      'Il mez tschertgel ha la lunghezza d’artg π, il tschertgel entir 2π. Pia vala 180° = π e 90° = π/2. Mintga angul en radiants è ina part d’ina mesa rotaziun.',
    'fn.trig.radian.lesson.half.spoken':
      'Il mez tschertgel ha la lunghezza d’artg pi, il tschertgel entir 2 pi. Pia vala 180 grads = pi e 90 grads = pi mez. Mintga angul en radiants è ina part d’ina mesa rotaziun.',
    'fn.trig.radian.lesson.radius':
      'En in tschertgel cun radius r è l’artg r giadas pli lung: b = r · α, cun α en radiants.',
    'fn.trig.radian.lesson.radius.spoken':
      'En in tschertgel cun radius r è l’artg r giadas pli lung: b = r giadas alpha, cun alpha en radiants.',
    'fn.trig.radian.lesson.practice': 'Ussa ti.',
    'fn.trig.graph.all-reals': 'tut ils dumbers reals',
    'fn.trig.graph.prompt.value': 'Quinta {at} exactamain, senza calculatur.',
    'fn.trig.graph.prompt.range': 'Tge champ da valurs ha {f}?',
    'fn.trig.graph.prompt.period': 'Tge perioda ha {f}?',
    'fn.trig.graph.prompt.extreme':
      'Dà è {f}. {ask, select, max {Tge è la pli gronda valur da f?} min {Tge è la pli pitschna valur da f?} amp {Quant gronda è l’amplituda?} other {A tge autezza sa chatta la lingia mesauna?}}',
    'fn.trig.graph.prompt.period-of': 'Determinescha la perioda p da {f}.',
    'fn.trig.graph.prompt.b-of':
      'In’oscillaziun {f} ha la perioda {p} s. Determinescha b (cun b > 0).',
    'fn.trig.graph.prompt.b-of.spoken':
      'In’oscillaziun {f} ha la perioda {p} secundas. Determinescha b, cun b pli grond che 0.',
    'fn.trig.graph.prompt.period-time':
      'In’oscillaziun è dada da {f}, t en secundas. Determinescha la perioda p.',
    'fn.trig.graph.prompt.shift':
      'Dà è {f}. Per quant è il graf da f spustà a dretga cumpareglià cun il graf da {g}? In spustament a sanestra inditgeschas ti negativ.',
    'fn.trig.graph.prompt.read.plain':
      'Il graf da {f} cun a > 0 ha in maximum tar x = {x1} cun y = {max}. Il proxim minimum sa chatta tar x = {x2} cun y = {min}. Determinescha a, d e la perioda p.',
    'fn.trig.graph.prompt.read.plain.spoken':
      'Il graf da {f} cun a pli grond che 0 ha in maximum tar x = {x1} cun y = {max}. Il proxim minimum sa chatta tar x = {x2} cun y = {min}. Determinescha a, d e la perioda p.',
    'fn.trig.graph.prompt.read.wheel':
      'Ina gondola da la roda gigantica è suenter {x1} min al punct il pli aut, {max} m sur la terra. Suenter {x2} min è ella per l’emprima giada al punct il pli bass, {min} m sur la terra. Sia autezza è {f}, t en minutas. Determinescha a, d e la perioda p en minutas.',
    'fn.trig.graph.prompt.read.wheel.spoken':
      'Ina gondola da la roda gigantica è suenter {x1} minutas al punct il pli aut, {max} meters sur la terra. Suenter {x2} minutas è ella per l’emprima giada al punct il pli bass, {min} meters sur la terra. Sia autezza è {f}, t en minutas. Determinescha a, d e la perioda p en minutas.',
    'fn.trig.graph.step.to-deg': 'Il dumber {x} correspunda a l’angul {deg}.',
    'fn.trig.graph.step.circle.sin':
      'Sin il tschertgel unitar è il sinus la coordinata y dal punct P.',
    'fn.trig.graph.step.circle.cos':
      'Sin il tschertgel unitar è il cosinus la coordinata x dal punct P.',
    'fn.trig.graph.step.value-result': 'Pia vala {eq}.',
    'fn.trig.graph.step.range-sin':
      'Il sinus è la coordinata y d’in punct dal tschertgel unitar. El prenda tut las valurs da −1 fin 1, e nagina autra.',
    'fn.trig.graph.step.range-cos':
      'Il cosinus è la coordinata x d’in punct dal tschertgel unitar. El prenda tut las valurs da −1 fin 1, e nagina autra.',
    'fn.trig.graph.step.period-sin':
      'Suenter ina rotaziun cumpletta, pia suenter 2π, è il punct puspè en il medem lieu. La perioda da sin x è 2π.',
    'fn.trig.graph.step.period-sin.spoken':
      'Suenter ina rotaziun cumpletta, pia suenter 2 pi, è il punct puspè en il medem lieu. La perioda da sinus x è 2 pi.',
    'fn.trig.graph.step.period-cos':
      'Suenter ina rotaziun cumpletta, pia suenter 2π, è il punct puspè en il medem lieu. La perioda da cos x è 2π.',
    'fn.trig.graph.step.period-cos.spoken':
      'Suenter ina rotaziun cumpletta, pia suenter 2 pi, è il punct puspè en il medem lieu. La perioda da cosinus x è 2 pi.',
    'fn.trig.graph.step.period-tan':
      'Vala tan x = sin x : cos x. Suenter ina mesa rotaziun han sinus e cosinus ils dus midà il signal, il quozient resta il medem. La perioda da tan x è π.',
    'fn.trig.graph.step.period-tan.spoken':
      'Vala tangens x = sinus x divis tras cosinus x. Suenter ina mesa rotaziun han sinus e cosinus ils dus midà il signal, il quozient resta il medem. La perioda da tangens x è pi.',
    'fn.trig.graph.step.read-ad': 'Legia: a = {a} e d = {d}.',
    'fn.trig.graph.step.amp': 'L’amplituda è la valur absoluta da a, pia {a}.',
    'fn.trig.graph.step.midline': 'La lingia mesauna è la retta y = {d}.',
    'fn.trig.graph.step.max':
      'La pli gronda valur sa chatta ina amplituda sur la lingia mesauna: {d} + {a} = {v}.',
    'fn.trig.graph.step.min':
      'La pli pitschna valur sa chatta ina amplituda sut la lingia mesauna: {d} − {a} = {v}.',
    'fn.trig.graph.step.period-idea':
      'Qua è b = {b}. Ina perioda entira è passada, cur che b giadas x è creschì per 2π.',
    'fn.trig.graph.step.period-idea.spoken':
      'Qua è b = {b}. Ina perioda entira è passada, cur che b giadas x è creschì per 2 pi.',
    'fn.trig.graph.step.period-formula': 'Pia:',
    'fn.trig.graph.step.b-idea': 'Per la perioda vala p = 2π : b, pia er b = 2π : p.',
    'fn.trig.graph.step.b-idea.spoken':
      'Per la perioda vala p = 2 pi divis tras b, pia er b = 2 pi divis tras p.',
    'fn.trig.graph.step.b-formula': 'Mett la perioda:',
    'fn.trig.graph.step.factor-out': 'Metta l’emprim {b} avant parentesa en l’argument: {eq}.',
    'fn.trig.graph.step.bracket-zero':
      'La parentesa è 0 tar {eq}, pia tar {x}. Là ha f l’argument 0, sco g tar x = 0.',
    'fn.trig.graph.step.shift-result':
      '{dir, select, right {Il graf è spustà per {c} a dretga: {eq}.} other {Il graf è spustà per {c} a sanestra: {eq}.}}',
    'fn.trig.graph.step.read-a':
      'L’amplituda è la mesadad da la differenza tranter la pli gronda e la pli pitschna valur:',
    'fn.trig.graph.step.read-d':
      'La lingia mesauna sa chatta exactamain tranter la pli gronda e la pli pitschna valur:',
    'fn.trig.graph.step.read-p': 'Dal maximum fin al proxim minimum è ina mesa perioda:',
    'fn.trig.graph.step.read-result': 'Pia a = {a}, d = {d} e p = {p}.',
    'fn.trig.graph.step.read-entries': 'Ils champs: {a} a {d} d {p} p.',
    'fn.trig.graph.hint.to-deg': 'Cunvertescha l’emprim x en grads: π correspunda a 180°.',
    'fn.trig.graph.hint.to-deg.spoken':
      'Cunvertescha l’emprim x en grads: pi correspunda a 180 grads.',
    'fn.trig.graph.hint.circle':
      'Tschertga il punct sin il tschertgel unitar. Il sinus è sia coordinata y, il cosinus sia coordinata x.',
    'fn.trig.graph.hint.property': 'Pensa al punct che currenta sin il tschertgel unitar.',
    'fn.trig.graph.hint.property-range':
      'Quant gronda e quant pitschna po daventar ina coordinata sin il tschertgel unitar?',
    'fn.trig.graph.hint.property-period': 'Suenter tge distanza as repetan las valurs?',
    'fn.trig.graph.hint.extreme':
      'Il dumber davant il sinus stendi en direcziun y. Il dumber a la fin spusta si u engiu.',
    'fn.trig.graph.hint.extreme-max': 'La pli gronda valur è la lingia mesauna plus l’amplituda.',
    'fn.trig.graph.hint.extreme-min': 'La pli pitschna valur è la lingia mesauna main l’amplituda.',
    'fn.trig.graph.hint.extreme-amp': 'L’amplituda è ina distanza. Ella n’è mai negativa.',
    'fn.trig.graph.hint.extreme-mid': 'La lingia mesauna sa spusta cun il dumber a la fin.',
    'fn.trig.graph.hint.period': 'Pli grond che b è, pli svelt che la funcziun oscilla.',
    'fn.trig.graph.hint.period-formula': 'Vala p = 2π : b.',
    'fn.trig.graph.hint.period-formula.spoken': 'Vala p = 2 pi divis tras b.',
    'fn.trig.graph.hint.shift': 'Per tge x è la parentesa en l’argument 0?',
    'fn.trig.graph.hint.factor-out': 'Metta en l’argument il dumber davant x avant parentesa.',
    'fn.trig.graph.hint.bracket-zero':
      'Sch’ina parentesa è 0 tar in x positiv, è il graf spustà a dretga.',
    'fn.trig.graph.hint.read': 'Ti survegnas a e d da la pli gronda e da la pli pitschna valur.',
    'fn.trig.graph.hint.read-p': 'Dal maximum fin al proxim minimum è ina mesa perioda.',
    'fn.trig.graph.feedback.period-is-b':
      'b n’è betg la perioda. Pli grond che b è, pli curta è la perioda: p = 2π : b.',
    'fn.trig.graph.feedback.period-is-b.spoken':
      'b n’è betg la perioda. Pli grond che b è, pli curta è la perioda: p = 2 pi divis tras b.',
    'fn.trig.graph.feedback.shift-unfactored':
      'Metta l’emprim il dumber davant x avant parentesa. Be lura vesas ti il spustament en la parentesa.',
    'fn.trig.graph.feedback.shift-sign':
      'Fa attenziun al signal: tar x − c è la parentesa 0 tar x = c. In main en la parentesa vul dir: a dretga.',
    'fn.trig.graph.feedback.amplitude-sign':
      'L’amplituda è ina distanza e perquai mai negativa: ella è la valur absoluta da a. In a negativ spievla be vi da la lingia mesauna.',
    'fn.trig.graph.feedback.max-without-d':
      'Pensa al spustament d. La lingia mesauna è tar y = d, la pli gronda e la pli pitschna valur sa chattan ina amplituda sur e sut.',
    'fn.trig.graph.feedback.period-from-half':
      'Dal maximum fin al proxim minimum è be ina mesa perioda. La perioda entira è dubla uschè lunga.',
    'fn.trig.graph.lesson.wheel':
      'Ina roda gigantica ha il radius 3 m, l’ass è 4 m aut, ina rotaziun dura 6 minutas. L’autezza d’ina gondola è ina unda sinusoidala.',
    'fn.trig.graph.lesson.wheel.spoken':
      'Ina roda gigantica ha il radius 3 meters, l’ass è 4 meters aut, ina rotaziun dura 6 minutas. L’autezza d’ina gondola è ina unda sinusoidala.',
    'fn.trig.graph.lesson.parts':
      'Il radius è l’amplituda a = 3, l’autezza da l’ass la lingia mesauna d = 4, ina rotaziun la perioda p = 6. Uschia resulta {f}.',
    'fn.trig.graph.lesson.general':
      'En general vala per {f}: amplituda |a|, perioda p = 2π : b, spustament c a dretga, lingia mesauna y = d.',
    'fn.trig.graph.lesson.general.spoken':
      'En general vala per {f}: amplituda valur absoluta da a, perioda p = 2 pi divis tras b, spustament c a dretga, lingia mesauna y = d.',
    'fn.trig.graph.lesson.practice': 'Ussa ti.',
    'fn.trig.equation.prompt.smallest': 'Determinescha la pli pitschna soluziun positiva da {eq}.',
    'fn.trig.equation.prompt.count': 'Quantas soluziuns ha {eq} cun 0 ≤ x < 2π?',
    'fn.trig.equation.prompt.count.spoken': 'Quantas soluziuns ha {eq} cun x da 0 fin sut 2 pi?',
    'fn.trig.equation.prompt.set': 'Tge è la multiplicitad da soluziuns da {eq} cun 0 ≤ x < 2π?',
    'fn.trig.equation.prompt.set.spoken':
      'Tge è la multiplicitad da soluziuns da {eq} cun x da 0 fin sut 2 pi?',
    'fn.trig.equation.prompt.degrees':
      'Determinescha la pli pitschna soluziun positiva da {eq} en grads.',
    'fn.trig.equation.prompt.largest':
      'Determinescha la pli gronda soluziun da {eq} cun 0 ≤ x < 2π.',
    'fn.trig.equation.prompt.largest.spoken':
      'Determinescha la pli gronda soluziun da {eq} cun x da 0 fin sut 2 pi.',
    'fn.trig.equation.step.principal':
      'Ina emprima soluziun dat il tschertgel unitar u il calculatur:',
    'fn.trig.equation.step.only-one':
      '{fn, select, sin {Il punct è tut sisum u tut sut sin il tschertgel unitar. En ina rotaziun dat i be questa soluziun.} other {Il punct è tut a sanestra u tut a dretga sin il tschertgel unitar. En ina rotaziun dat i be questa soluziun.}}',
    'fn.trig.equation.step.mirror.sin': 'Il medem sinus ha il punct spievlà vi da l’ass y:',
    'fn.trig.equation.step.mirror.cos': 'Il medem cosinus ha il punct spievlà vi da l’ass x:',
    'fn.trig.equation.step.mirror.tan':
      'La tangens ha la perioda π. Ina mesa rotaziun pli lunsch sa chatta la segunda soluziun:',
    'fn.trig.equation.step.mirror.tan.spoken':
      'La tangens ha la perioda pi. Ina mesa rotaziun pli lunsch sa chatta la segunda soluziun:',
    'fn.trig.equation.step.add-turn':
      'L’emprima soluziun è negativa. Cun ina rotaziun entira dapli resulta ina soluziun positiva:',
    'fn.trig.equation.step.all':
      '{unit, select, rad {Las soluziuns cun 0 ≤ x < 2π èn {set}.} u {Las soluziuns per u en l’emprima rotaziun èn {set}.} other {Las soluziuns tranter 0° e 360° èn, en grads, {set}.}}',
    'fn.trig.equation.step.all.spoken':
      '{unit, select, rad {Las soluziuns cun x da 0 fin sut 2 pi èn {set}.} u {Las soluziuns per u en l’emprima rotaziun èn {set}.} other {Las soluziuns tranter 0 e 360 grads èn, en grads, {set}.}}',
    'fn.trig.equation.step.smallest': 'La pli pitschna soluziun positiva è {x}.',
    'fn.trig.equation.step.smallest-deg': 'La pli pitschna soluziun positiva è {x}.',
    'fn.trig.equation.step.set-result': 'La multiplicitad da soluziuns è {set}.',
    'fn.trig.equation.step.count-range':
      '{fn, select, sin {Il sinus} other {Il cosinus}} prenda be valurs da −1 fin 1.',
    'fn.trig.equation.step.count-none': 'La valur {c} n’è betg tranter −1 e 1.',
    'fn.trig.equation.step.count-one':
      '{top, select, yes {Be in sulet punct dal tschertgel unitar ha la valur 1.} other {Be in sulet punct dal tschertgel unitar ha la valur −1.}}',
    'fn.trig.equation.step.count-two.sin':
      'Dus puncts dal tschertgel unitar han la coordinata y {c}. Els èn spievlads vi da l’ass y.',
    'fn.trig.equation.step.count-two.cos':
      'Dus puncts dal tschertgel unitar han la coordinata x {c}. Els èn spievlads vi da l’ass x.',
    'fn.trig.equation.step.count-tan':
      'La tangens prenda mintga valur ed ha la perioda π. En ina rotaziun entira dat i pia exactamain duas soluziuns.',
    'fn.trig.equation.step.count-tan.spoken':
      'La tangens prenda mintga valur ed ha la perioda pi. En ina rotaziun entira dat i pia exactamain duas soluziuns.',
    'fn.trig.equation.step.count-result':
      '{n, plural, one {I dat exactamain # soluziun.} other {I dat # soluziuns.}}',
    'fn.trig.equation.step.isolate':
      'Isolescha l’emprim sco tar ina equaziun lineara: Porta il dumber sin l’autra vart e divida tras {k}.',
    'fn.trig.equation.step.double-sub':
      'Mett u = 2x. Cur che x va da 0 fin 2π, va u da 0 fin 4π: duas rotaziuns entiras. Schlia l’emprim per u.',
    'fn.trig.equation.step.double-sub.spoken':
      'Mett u = 2 x. Cur che x va da 0 fin 2 pi, va u da 0 fin 4 pi: duas rotaziuns entiras. Schlia l’emprim per u.',
    'fn.trig.equation.step.double-u':
      'En mintga rotaziun dat i {n, plural, one {ina soluziun} other {# soluziuns}} per u. Cun la segunda rotaziun, pia plus 2π, è u en {set}.',
    'fn.trig.equation.step.double-u.spoken':
      'En mintga rotaziun dat i {n, plural, one {ina soluziun} other {# soluziuns}} per u. Cun la segunda rotaziun, pia plus 2 pi, è u en {set}.',
    'fn.trig.equation.step.double-halve': 'Divida tras 2, lura è x en {set}.',
    'fn.trig.equation.step.largest': 'La pli gronda soluziun è {x}.',
    'fn.trig.equation.hint.tan': 'La tangens ha la perioda π: Cun x₀ è er x₀ + π ina soluziun.',
    'fn.trig.equation.hint.tan.spoken':
      'La tangens ha la perioda pi: Cun x nul è er x nul plus pi ina soluziun.',
    'fn.trig.equation.hint.positive': 'Sche tia soluziun è negativa, adda 2π.',
    'fn.trig.equation.hint.positive.spoken': 'Sche tia soluziun è negativa, adda 2 pi.',
    'fn.trig.equation.hint.principal.sin':
      'Tge angul dal emprim quadrant ha quest sinus? Pensa a la tabella da las valurs spezialas.',
    'fn.trig.equation.hint.principal.cos':
      'Tge angul dal emprim quadrant ha quest cosinus? Pensa a la tabella da las valurs spezialas.',
    'fn.trig.equation.hint.mirror.sin': 'x e π − x han il medem sinus.',
    'fn.trig.equation.hint.mirror.sin.spoken': 'x e pi main x han il medem sinus.',
    'fn.trig.equation.hint.mirror.cos': 'x e 2π − x han il medem cosinus.',
    'fn.trig.equation.hint.mirror.cos.spoken': 'x e 2 pi main x han il medem cosinus.',
    'fn.trig.equation.hint.count-range': 'Po il sinus u il cosinus insumma avair questa valur?',
    'fn.trig.equation.hint.count-circle':
      'Quants puncts dal tschertgel unitar tutgan tar questa valur?',
    'fn.trig.equation.hint.set-check':
      'Cuntrolla mintga dumber da la multiplicitad: Stat l’equaziun?',
    'fn.trig.equation.hint.isolate':
      'Isolescha l’emprim sin x u cos x, sco tar ina equaziun lineara.',
    'fn.trig.equation.hint.degrees':
      'En grads: x e 180° − x han il medem sinus, x e 360° − x il medem cosinus.',
    'fn.trig.equation.hint.degrees.spoken':
      'En grads: x e 180 grads main x han il medem sinus, x e 360 grads main x il medem cosinus.',
    'fn.trig.equation.hint.double-sub': 'Mett u = 2x e schlia l’emprim per u.',
    'fn.trig.equation.hint.double-range': 'Per 0 ≤ x < 2π va u = 2x da 0 fin 4π: duas rotaziuns.',
    'fn.trig.equation.hint.double-range.spoken':
      'Per x da 0 fin sut 2 pi va u = 2 x da 0 fin 4 pi: duas rotaziuns.',
    'fn.trig.equation.feedback.one-solution':
      'Il calculatur dat be ina soluziun. Sin il tschertgel unitar han per il pli dus puncts la medema valur.',
    'fn.trig.equation.feedback.negative-start':
      'Il calculatur dat in angul negativ. Tschertgada è ina soluziun positiva: Adda ina rotaziun entira u prenda la soluziun spievlada.',
    'fn.trig.equation.feedback.cos-sign-lost':
      'Fa attenziun al main: Il cosinus è negativ en il segund e en il terz quadrant.',
    'fn.trig.equation.feedback.isolate-wrong':
      'Cun isolar è ì a perder in signal. Porta il dumber cun il signal cuntrar sin l’autra vart e divida lura tras il factur.',
    'fn.trig.equation.feedback.tan-count':
      'La tangens ha la perioda π. Da 0 fin 2π dat i pia exactamain duas soluziuns.',
    'fn.trig.equation.feedback.tan-count.spoken':
      'La tangens ha la perioda pi. Da 0 fin 2 pi dat i pia exactamain duas soluziuns.',
    'fn.trig.equation.lesson.mirror':
      'L’equaziun sin x = 1/2 dumonda: Tge puncts dal tschertgel unitar èn a l’autezza 1/2? I dat dus, spievlads vi da l’ass y: π/6 e π − π/6 = 5π/6.',
    'fn.trig.equation.lesson.mirror.spoken':
      'L’equaziun sinus x = in mez dumonda: Tge puncts dal tschertgel unitar èn a l’autezza in mez? I dat dus, spievlads vi da l’ass y: pi sisavel e pi main pi sisavel = 5 pi sisavels.',
    'fn.trig.equation.lesson.rule':
      'Al medem sinus tutgan x e π − x, al medem cosinus x e 2π − x. Per |c| < 1 dat i mintga giada duas soluziuns en ina rotaziun.',
    'fn.trig.equation.lesson.rule.spoken':
      'Al medem sinus tutgan x e pi main x, al medem cosinus x e 2 pi main x. Sche la valur absoluta da c è pli pitschna che 1, dat i mintga giada duas soluziuns en ina rotaziun.',
    'fn.trig.equation.lesson.table':
      'La tabella da valurs mussa sin x da 0 fin π. La valur 0.5 cumpara dus giadas: tar π/6 e tar 5π/6. Las valurs èn simetricas a π/2.',
    'fn.trig.equation.lesson.table.spoken':
      'La tabella da valurs mussa sinus x da 0 fin pi. La valur 0.5 cumpara dus giadas: tar pi sisavel e tar 5 pi sisavels. Las valurs èn simetricas a pi mez.',
    'fn.trig.equation.lesson.table-negative':
      'Da π fin 2π è il sinus negativ. Per sin x = −1/2 tschertgas ti pia là: 7π/6 e 11π/6.',
    'fn.trig.equation.lesson.table-negative.spoken':
      'Da pi fin 2 pi è il sinus negativ. Per sinus x = main in mez tschertgas ti pia là: 7 pi sisavels e 11 pi sisavels.',
    'fn.trig.equation.lesson.practice': 'Ussa ti.',
    'fn.trig.summary.h-radian': 'La mesira en radiants',
    'fn.trig.summary.radian':
      'La mesira en radiants d’in angul è la lunghezza da si’artg sin il tschertgel unitar. 180° correspundan a π.',
    'fn.trig.summary.radian.spoken':
      'La mesira en radiants d’in angul è la lunghezza da si’artg sin il tschertgel unitar. 180 grads correspundan a pi.',
    'fn.trig.summary.circle': 'L’artg da 60° è lung π/3 sin il tschertgel unitar.',
    'fn.trig.summary.circle.spoken': 'L’artg da 60 grads è lung pi tiers sin il tschertgel unitar.',
    'fn.trig.summary.h-graph': 'Sinus e cosinus sco funcziuns',
    'fn.trig.summary.graph':
      'sin x e cos x èn definids per mintga x, prendan valurs da −1 fin 1 ed han la perioda 2π. tan x ha la perioda π.',
    'fn.trig.summary.graph.spoken':
      'Sinus x e cosinus x èn definids per mintga x, prendan valurs da −1 fin 1 ed han la perioda 2 pi. Tangens x ha la perioda pi.',
    'fn.trig.summary.general':
      'La funcziun sinus generala: amplituda |a|, perioda 2π : b, spustament c a dretga, lingia mesauna y = d.',
    'fn.trig.summary.general.spoken':
      'La funcziun sinus generala: amplituda valur absoluta da a, perioda 2 pi divis tras b, spustament c a dretga, lingia mesauna y = d.',
    'fn.trig.summary.read':
      'Dal maximum e dal minimum: a è la mesadad da la differenza, d la valur media e dal maximum fin al minimum è ina mesa perioda.',
    'fn.trig.summary.h-equation': 'Equaziuns trigonometricas',
    'fn.trig.summary.equation':
      'Ina soluziun x₀ dat il tschertgel unitar u il calculatur. La segunda soluziun en [0, 2π) resulta da la spievlaziun.',
    'fn.trig.summary.equation.spoken':
      'Ina soluziun x nul dat il tschertgel unitar u il calculatur. La segunda soluziun tranter 0 e 2 pi resulta da la spievlaziun.',
    'fn.trig.summary.count':
      'sin x = c e cos x = c han, da 0 fin 2π, duas soluziuns per |c| < 1, ina per |c| = 1 e nagina per |c| > 1. tan x = c ha adina duas.',
    'fn.trig.summary.count.spoken':
      'Sinus x = c e cosinus x = c han, da 0 fin 2 pi, duas soluziuns, sche la valur absoluta da c è pli pitschna che 1, ina per la valur absoluta 1 e nagina sch’ella è pli gronda che 1. Tangens x = c ha adina duas.',
    'fn.trig.summary.word.radian': 'Mesira en radiants',
    'fn.trig.summary.word.radian.meaning':
      'In angul, mesurà sco lunghezza d’artg sin il tschertgel unitar.',
    'fn.trig.summary.word.amplitude': 'Amplituda',
    'fn.trig.summary.word.amplitude.meaning':
      'La distanza tranter la pli gronda valur e la lingia mesauna.',
    'fn.trig.summary.word.period': 'Perioda',
    'fn.trig.summary.word.period.meaning': 'La lunghezza suenter la quala las valurs as repetan.',
    'fn.trig.summary.word.phase': 'Spustament da fasa',
    'fn.trig.summary.word.phase.meaning': 'Per quant che il graf è spustà a dretga u a sanestra.',
    'fn.trig.summary.word.midline': 'Lingia mesauna',
    'fn.trig.summary.word.midline.meaning':
      'La retta y = d exactamain tranter ils maximums e ils minimums.',
    'fn.trig.summary.word.solution-set': 'Multiplicitad da soluziuns',
    'fn.trig.summary.word.solution-set.meaning': 'Tut las soluziuns d’ina equaziun ensemen.',
    'fn.trig.use.wheel.who': 'Sin la roda gigantica',
    'fn.trig.use.wheel.said':
      'Ina roda gigantica cun in radius da 3 m fa ina rotaziun mintga 6 minutas, l’ass è 4 m aut. L’autezza da tia gondola sa auza e croda sco ina unda sinusoidala, tranter 1 m e 7 m.',
    'fn.trig.use.wheel.time': 'Temp t en minutas',
    'fn.trig.use.wheel.height': 'Autezza da la gondola',
    'fn.trig.use.mains.who': 'Electronicra AFQ u electronicher AFQ',
    'fn.trig.use.mains.said':
      'La tensiun da la rait en la preisa è ina oscillaziun sinusoidala cun 50 Hz ed ina valur da culmaziun da var 325 V. Ils 230 V èn la valur efficaziva, betg la pli gronda valur.',
    'fn.trig.use.mains.time': 'Temp t en millisecundas',
    'fn.trig.use.mains.voltage': 'Tensiun',
    'fn.trig.use.cam.who': 'Mecatronicra AFQ u mecatronicher AFQ',
    'fn.trig.use.cam.said':
      'In band va sur ina rolla cun in radius da 40 mm. Quant lung è il toc che tutga la rolla? Cun l’angul en radiants è quai simplamain b = r · α.',
    'fn.trig.use.cam.angle': 'Angul α en radiants',
    'fn.trig.use.cam.length': 'Lunghezza da l’artg',
    'fn.trig.use.later.who': 'Pli tard en fisica e en tecnica',
    'fn.trig.use.later.said':
      'Pendels, fnaus, tun e glisch oscillan. Amplituda, perioda e fasa descrivan mintga tala oscillaziun. Las derivadas da sin e cos èn uschè simplas be en radiants.',
  },
}
