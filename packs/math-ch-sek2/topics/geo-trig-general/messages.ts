/** Messages of geo.trig-general (vocabulary: theory.md section 9) in all five locales. */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'geo.trig-general.unit.cm2': 'cm²',
    'geo.trig-general.unit.cm2.spoken': 'Quadratzentimeter',
    'geo.trig-general.squared': 'hoch 2',
    'geo.trig-general.root': 'Wurzel aus',
    'geo.trig-general.no-calculator': 'Rechne exakt, ohne Taschenrechner.',
    'geo.trig-general.uc.prompt.sign': 'Ist {fn} positiv, negativ oder null?',
    'geo.trig-general.uc.sign.pos': 'positiv',
    'geo.trig-general.uc.sign.neg': 'negativ',
    'geo.trig-general.uc.sign.zero': 'null',
    'geo.trig-general.uc.prompt.point':
      'Der Punkt P liegt auf dem Einheitskreis beim Winkel {phi}. Welche Koordinaten hat P?',
    'geo.trig-general.uc.point-spoken': 'P mit x gleich {x} und y gleich {y}',
    'geo.trig-general.uc.prompt.exact': 'Gib den exakten Wert von {fn} an, ohne Taschenrechner.',
    'geo.trig-general.uc.prompt.reference': 'Finde den Winkel x zwischen 0° und 90° mit {eq}.',
    'geo.trig-general.uc.prompt.both':
      'Finde beide Winkel φ von 0° bis 360° mit {eq}. Gib zuerst den kleineren an.',
    'geo.trig-general.uc.prompt.calc':
      '{eq} hat zwei Lösungen φ von 0° bis 360°. Gib die grössere an.',
    'geo.trig-general.uc.and-unit': '° und',
    'geo.trig-general.uc.quadrant': '{q}. Quadranten',
    'geo.trig-general.uc.step.where': 'Bei {phi} liegt P im {q}.',
    'geo.trig-general.uc.step.on-axis': 'Bei {phi} liegt P auf einer Achse.',
    'geo.trig-general.uc.step.meaning.sin':
      'Der Sinus ist die y-Koordinate von P: oberhalb der x-Achse positiv, unterhalb negativ.',
    'geo.trig-general.uc.step.meaning.cos':
      'Der Kosinus ist die x-Koordinate von P: rechts der y-Achse positiv, links negativ.',
    'geo.trig-general.uc.step.meaning.tan':
      'Der Tangens ist sin φ durch cos φ: positiv, wenn beide dasselbe Vorzeichen haben, sonst negativ.',
    'geo.trig-general.uc.step.sign-result': 'Also ist {fn} {sign}.',
    'geo.trig-general.uc.step.coordinates':
      'Auf dem Einheitskreis hat P die Koordinaten (cos φ | sin φ): zuerst nach rechts oder links, dann nach oben oder unten.',
    'geo.trig-general.uc.step.ref.q2': 'Spiegle P an der y-Achse. Der Bezugswinkel ist {eq}.',
    'geo.trig-general.uc.step.ref.q3': 'Drehe P um 180° zurück. Der Bezugswinkel ist {eq}.',
    'geo.trig-general.uc.step.ref.q4': 'Spiegle P an der x-Achse. Der Bezugswinkel ist {eq}.',
    'geo.trig-general.uc.step.ref-values': 'Beim Bezugswinkel gilt {cos} und {sin}.',
    'geo.trig-general.uc.step.signs': 'Im {q} ist die x-Koordinate {x} und die y-Koordinate {y}.',
    'geo.trig-general.uc.step.point-result': 'Also ist {p}.',
    'geo.trig-general.uc.step.exact-ref':
      'Ohne Vorzeichen ist der Wert derselbe wie beim Bezugswinkel: {eq}.',
    'geo.trig-general.uc.step.exact-result': 'Im {q} ist der Wert {sign}: {eq}.',
    'geo.trig-general.uc.step.reference-result': 'Der {fn} ist dort {sign}. Also gilt {eq}.',
    'geo.trig-general.uc.step.both-ref': 'Ohne Vorzeichen gilt {eq}. Der Bezugswinkel ist {ref}.',
    'geo.trig-general.uc.step.both-where.sin.pos':
      'Der Sinus ist positiv, wo P oberhalb der x-Achse liegt: im I. und II. Quadranten.',
    'geo.trig-general.uc.step.both-where.sin.neg':
      'Der Sinus ist negativ, wo P unterhalb der x-Achse liegt: im III. und IV. Quadranten.',
    'geo.trig-general.uc.step.both-where.cos.pos':
      'Der Kosinus ist positiv, wo P rechts der y-Achse liegt: im I. und IV. Quadranten.',
    'geo.trig-general.uc.step.both-where.cos.neg':
      'Der Kosinus ist negativ, wo P links der y-Achse liegt: im II. und III. Quadranten.',
    'geo.trig-general.uc.step.both-result':
      'In diesen Quadranten liegen die beiden Winkel {p} und {q}.',
    'geo.trig-general.uc.step.calc-first': 'Der Taschenrechner gibt einen Winkel: {eq}.',
    'geo.trig-general.uc.step.calc-mirror.sin':
      'Den zweiten gibt die Spiegelung an der y-Achse, sie hat denselben Sinus: {eq}.',
    'geo.trig-general.uc.step.calc-mirror.cos':
      'Den zweiten gibt die Spiegelung an der x-Achse, sie hat denselben Kosinus: {eq}.',
    'geo.trig-general.uc.step.calc-result': 'Die grössere Lösung ist {phi}.',
    'geo.trig-general.uc.hint.where':
      'Zeichne den Punkt P auf dem Einheitskreis ein. In welchem Quadranten liegt er?',
    'geo.trig-general.uc.hint.coordinates':
      'P hat die Koordinaten (cos φ | sin φ): Die x-Koordinate ist der Kosinus, die y-Koordinate der Sinus.',
    'geo.trig-general.uc.hint.reference':
      'Suche den Bezugswinkel zwischen 0° und 90°: Spiegle P an einer Achse.',
    'geo.trig-general.uc.hint.sign': 'Das Vorzeichen kommt vom Quadranten, nicht vom Bezugswinkel.',
    'geo.trig-general.uc.hint.both': 'Zu einem Wert gehören zwei Punkte auf dem Kreis.',
    'geo.trig-general.uc.hint.mirror.sin':
      'Gleicher Sinus heisst gleiche Höhe: Spiegle an der y-Achse, also φ und 180° − φ.',
    'geo.trig-general.uc.hint.mirror.cos':
      'Gleicher Kosinus heisst gleich weit rechts oder links: Spiegle an der x-Achse, also φ und 360° − φ.',
    'geo.trig-general.uc.feedback.sin-cos-swapped':
      'Sinus und Kosinus sind vertauscht. Die x-Koordinate ist der Kosinus, die y-Koordinate der Sinus: zuerst nach rechts oder links, dann nach oben oder unten.',
    'geo.trig-general.uc.feedback.sign-lost':
      'Der Betrag stimmt, das Vorzeichen fehlt. Wo liegt P? Links der y-Achse ist der Kosinus negativ, unterhalb der x-Achse der Sinus.',
    'geo.trig-general.uc.feedback.minus-90':
      'Der Bezugswinkel ist nicht φ − 90°. Spiegle P an der y-Achse: Der Bezugswinkel ist 180° − φ.',
    'geo.trig-general.uc.feedback.wrong-mirror.sin':
      'Bei 360° − φ liegt P auf der anderen Seite der x-Achse: Der Sinus wechselt das Vorzeichen. Denselben Sinus hat 180° − φ, die Spiegelung an der y-Achse.',
    'geo.trig-general.uc.feedback.wrong-mirror.cos':
      'Bei 180° − φ liegt P auf der anderen Seite der y-Achse: Der Kosinus wechselt das Vorzeichen. Denselben Kosinus hat 360° − φ, die Spiegelung an der x-Achse.',
    'geo.trig-general.sine.prompt.side': 'Im Dreieck ABC ist {g1}, {g2} und {g3}. Berechne {x}.',
    'geo.trig-general.sine.prompt.angle':
      'Im Dreieck ABC ist {g1}, {g2} und {g3}. Berechne den Winkel β.',
    'geo.trig-general.sine.prompt.ambiguous':
      'Im Dreieck ABC ist {g1}, {g2} und {g3}. Dazu passen zwei Dreiecke.',
    'geo.trig-general.sine.prompt.beta-obtuse':
      'Im gesuchten Dreieck ist β stumpf, wie im Bild. Berechne β.',
    'geo.trig-general.sine.prompt.beta-acute':
      'Im gesuchten Dreieck ist β spitz, wie im Bild. Berechne β.',
    'geo.trig-general.sine.prompt.count':
      'Gegeben sind {g1}, {g2} und {g3}. Wie viele Dreiecke ABC gibt es dazu?',
    'geo.trig-general.sine.step.pair-pair':
      'Die Seite a liegt dem Winkel α gegenüber: Dieses Paar kennst du ganz.',
    'geo.trig-general.sine.step.pair-unpaired':
      'Der Seite c liegt der Winkel γ gegenüber. Den kennst du noch nicht.',
    'geo.trig-general.sine.step.angle-sum': 'Die Winkelsumme gibt ihn: {chain}.',
    'geo.trig-general.sine.step.rule': 'Sinussatz mit dem bekannten Paar: {rule}.',
    'geo.trig-general.sine.step.solve': 'Löse nach der gesuchten Seite auf: {chain}.',
    'geo.trig-general.sine.step.check-side':
      'Gerundet ist {res}. Probe: Dem grösseren Winkel liegt die längere Seite gegenüber.',
    'geo.trig-general.sine.step.exact-values': 'Die exakten Werte sind {v1} und {v2}.',
    'geo.trig-general.sine.step.ssw-given':
      'Gegeben sind zwei Seiten und ein Winkel, der nicht zwischen ihnen liegt. Das Paar a und α kennst du ganz.',
    'geo.trig-general.sine.step.ssw-rule': 'Sinussatz: {rule}.',
    'geo.trig-general.sine.step.ssw-sin': 'Nach sin β aufgelöst: {chain}.',
    'geo.trig-general.sine.step.ssw-inverse':
      'Der Taschenrechner gibt den spitzen Winkel: {chain}.',
    'geo.trig-general.sine.step.unique':
      'Den gleichen Sinus hat auch der stumpfe Winkel {other}. Zusammen mit α = {alpha} gäbe das aber 180° oder mehr. Es gibt nur ein Dreieck.',
    'geo.trig-general.sine.step.check-angle':
      'Also ist β ≈ {beta}. Probe: Für γ bleiben etwa {gamma}, und dem grösseren Winkel liegt die längere Seite gegenüber.',
    'geo.trig-general.sine.step.second':
      'Den gleichen Sinus hat der stumpfe Winkel {chain}. Auch er passt, denn α + β₂ ist kleiner als 180°.',
    'geo.trig-general.sine.step.ambiguous-result.obtuse':
      'Gesucht ist das Dreieck mit stumpfem β: β ≈ {beta}.',
    'geo.trig-general.sine.step.ambiguous-result.acute':
      'Gesucht ist das Dreieck mit spitzem β: β ≈ {beta}.',
    'geo.trig-general.sine.step.count-try': 'Versuche, β mit dem Sinussatz zu berechnen.',
    'geo.trig-general.sine.step.count-none':
      'Ein Sinus ist nie grösser als 1. Es gibt kein solches Dreieck: Die Seite a ist zu kurz und erreicht die andere Seite nicht.',
    'geo.trig-general.sine.step.count-right':
      'sin β = 1 gibt genau einen Winkel, β = 90°. Es gibt genau ein Dreieck, ein rechtwinkliges.',
    'geo.trig-general.sine.step.count-one':
      'Der stumpfe Winkel {b2} passt nicht: Mit α = {alpha} wäre die Summe 180° oder mehr. Es gibt genau ein Dreieck.',
    'geo.trig-general.sine.step.count-two':
      'Beide Winkel passen, {b1} und {b2}: Auch α = {alpha} und {b2} ergeben zusammen weniger als 180°. Es gibt zwei Dreiecke.',
    'geo.trig-general.sine.hint.pair':
      'Suche ein Paar aus einer Seite und dem Winkel gegenüber, das du ganz kennst.',
    'geo.trig-general.sine.hint.rule': 'Sinussatz: a / sin α = b / sin β = c / sin γ.',
    'geo.trig-general.sine.hint.two-angles':
      'Zu einem Sinuswert gehören zwei Winkel, β und 180° − β. Passen beide ins Dreieck?',
    'geo.trig-general.sine.hint.count':
      'Berechne sin β. Ist der Wert grösser als 1, gleich 1 oder kleiner?',
    'geo.trig-general.sine.feedback.inverted':
      'Seiten und Sinuswerte stehen über Kreuz. Im Sinussatz steht jede Seite über dem Sinus ihres Gegenwinkels. Probe: Dem grösseren Winkel liegt die längere Seite gegenüber.',
    'geo.trig-general.sine.feedback.angles-proportional':
      'Die Seiten verhalten sich nicht wie die Winkel, sondern wie die Sinuswerte der Winkel. Nimm sin α und sin β, nicht α und β.',
    'geo.trig-general.sine.feedback.unpaired':
      'Die Seite c gehört zum Winkel γ gegenüber, nicht zu β. Berechne zuerst γ mit der Winkelsumme.',
    'geo.trig-general.sine.feedback.acute-only':
      'sin⁻¹ gibt immer den spitzen Winkel. Hier ist β stumpf: Nimm 180° minus diesen Winkel.',
    'geo.trig-general.sine.feedback.second-unchecked':
      'Zum Sinus gehören zwar zwei Winkel, aber der stumpfe passt hier nicht: α + β₂ ist 180° oder mehr. Prüfe die Winkelsumme.',
    'geo.trig-general.sine.feedback.always-one':
      'Hier ist ein Dreieck nicht immer eindeutig. Zeichne um C einen Kreis mit Radius a: Er kann die andere Seite zweimal, einmal oder gar nicht treffen. Berechne sin β.',
    'geo.trig-general.cos.prompt.side':
      'Im Dreieck ABC ist {g1}, {g2} und {g3}. Berechne die Seite c.',
    'geo.trig-general.cos.prompt.angle':
      'Ein Dreieck ABC hat die Seiten {g1}, {g2} und {g3}. Berechne den Winkel γ.',
    'geo.trig-general.cos.prompt.which':
      'Im Dreieck ABC sind {g1}, {g2} und {g3} gegeben. Gesucht ist {x}. Womit beginnst du am einfachsten?',
    'geo.trig-general.cos.which.sine': 'Sinussatz',
    'geo.trig-general.cos.which.cosine': 'Kosinussatz',
    'geo.trig-general.cos.which.angle-sum': 'Winkelsumme',
    'geo.trig-general.cos.which.pythagoras': 'Satz des Pythagoras',
    'geo.trig-general.cos.prompt.two-step':
      'Im Dreieck ABC ist {g1}, {g2} und {g3}. Berechne den Winkel α. Rechne mit ungerundeten Zwischenresultaten weiter.',
    'geo.trig-general.cos.step.rule':
      'Kosinussatz, links steht die Seite gegenüber dem Winkel: {rule}.',
    'geo.trig-general.cos.step.insert': 'Setze ein: {chain}.',
    'geo.trig-general.cos.step.root': 'Ziehe die Wurzel: {chain}.',
    'geo.trig-general.cos.step.check-acute':
      'Probe: γ ist spitz, also ist c = {c} kürzer als bei einem rechten Winkel ({p}).',
    'geo.trig-general.cos.step.check-obtuse':
      'Probe: γ ist stumpf, also ist c = {c} länger als bei einem rechten Winkel ({p}).',
    'geo.trig-general.cos.step.facing':
      'Der Winkel γ liegt der Seite c gegenüber: c steht im Kosinussatz links.',
    'geo.trig-general.cos.step.largest': 'Der grösste Winkel liegt der längsten Seite c gegenüber.',
    'geo.trig-general.cos.step.solve-cos': 'Löse den Kosinussatz nach dem Kosinus auf: {chain}.',
    'geo.trig-general.cos.step.sign-obtuse': 'Der Kosinus ist negativ: Der Winkel ist stumpf.',
    'geo.trig-general.cos.step.sign-acute': 'Der Kosinus ist positiv: Der Winkel ist spitz.',
    'geo.trig-general.cos.step.inverse': 'Mit cos⁻¹: {chain}.',
    'geo.trig-general.cos.step.which.sss': 'Gegeben sind drei Seiten (SSS).',
    'geo.trig-general.cos.step.which-result.sss':
      'Dann gibt der Kosinussatz einen Winkel. Für den Sinussatz fehlt ein ganzes Paar aus Seite und Gegenwinkel.',
    'geo.trig-general.cos.step.which.sws':
      'Gegeben sind zwei Seiten und der Winkel dazwischen (SWS).',
    'geo.trig-general.cos.step.which-result.sws': 'Dann gibt der Kosinussatz die dritte Seite.',
    'geo.trig-general.cos.step.which.pair':
      'Gegeben sind zwei Winkel und eine Seite. Die Seite a liegt dem Winkel α gegenüber.',
    'geo.trig-general.cos.step.which-result.pair':
      'Das Paar a und α ist bekannt: Der Sinussatz gibt b direkt.',
    'geo.trig-general.cos.step.which.unpaired':
      'Gegeben sind zwei Winkel und die Seite c zwischen ihnen.',
    'geo.trig-general.cos.step.which-result.unpaired':
      'Zu c fehlt der Gegenwinkel γ. Zuerst gibt die Winkelsumme γ, dann der Sinussatz die Seite a.',
    'geo.trig-general.cos.step.which.ssw':
      'Gegeben sind zwei Seiten und ein Winkel, der einer von ihnen gegenüberliegt (SsW).',
    'geo.trig-general.cos.step.which-result.ssw':
      'Das Paar a und α ist bekannt: Der Sinussatz gibt sin β.',
    'geo.trig-general.cos.step.which.right':
      'Gegeben sind zwei Seiten und der rechte Winkel dazwischen.',
    'geo.trig-general.cos.step.which-result.right':
      'Im rechtwinkligen Dreieck ist der Satz des Pythagoras am einfachsten. Der Kosinussatz gibt dasselbe, denn cos 90° = 0.',
    'geo.trig-general.cos.step.two-step-plan':
      'Zuerst die dritte Seite c mit dem Kosinussatz, dann den Winkel α.',
    'geo.trig-general.cos.step.second-angle':
      'Jetzt kennst du alle drei Seiten, c ≈ {c}. Kosinussatz für α: {chain}.',
    'geo.trig-general.cos.step.check-two-step':
      'Also ist α ≈ {alpha}. Probe: α liegt der kürzeren Seite a gegenüber und ist kleiner als β.',
    'geo.trig-general.cos.hint.which-side':
      'Welche Seite liegt dem Winkel gegenüber? Sie steht im Kosinussatz links.',
    'geo.trig-general.cos.hint.rule': 'Kosinussatz: c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.cos.hint.solve-cos':
      'Löse nach dem Kosinus auf: cos γ = (a² + b² − c²) / (2ab).',
    'geo.trig-general.cos.hint.sort':
      'Was ist gegeben: drei Seiten, zwei Seiten und ein Winkel, oder zwei Winkel und eine Seite?',
    'geo.trig-general.cos.hint.pair':
      'Für den Sinussatz brauchst du ein ganzes Paar: eine Seite und den Winkel gegenüber.',
    'geo.trig-general.cos.hint.two-step': 'Berechne zuerst die dritte Seite.',
    'geo.trig-general.cos.feedback.plus-sign':
      'Im Kosinussatz steht ein Minus: c² = a² + b² − 2ab · cos γ. Bei einem spitzen Winkel wird c kürzer als bei einem rechten, bei einem stumpfen länger.',
    'geo.trig-general.cos.feedback.pythagoras':
      'Das ist Pythagoras. Er gilt nur bei einem rechten Winkel. Sonst kommt der Korrekturterm − 2ab · cos γ dazu.',
    'geo.trig-general.cos.feedback.no-root':
      'Das ist c², noch nicht c. Ziehe noch die Wurzel. Vergleiche mit a und b: Eine Seite ist nicht viel länger als die zwei anderen zusammen.',
    'geo.trig-general.cos.feedback.left-to-right':
      'Punkt vor Strich: Rechne zuerst 2ab · cos γ, dann ziehe es von a² + b² ab.',
    'geo.trig-general.cos.feedback.sign-flipped-angle':
      'Im Zähler steht a² + b² − c², mit c gegenüber dem Winkel. Probe: Der grösste Winkel liegt der längsten Seite gegenüber.',
    'geo.trig-general.cos.feedback.wrong-opposite':
      'Das ist der Winkel gegenüber einer anderen Seite. Im Kosinussatz steht links die Seite, die dem gesuchten Winkel gegenüberliegt.',
    'geo.trig-general.area.prompt.sws':
      'Ein Dreieck hat die Seiten {g1} und {g2}. Sie schliessen den Winkel {g3} ein. Berechne die Fläche.',
    'geo.trig-general.area.prompt.back':
      'Ein Dreieck hat die Seiten {g1} und {g2} und die Fläche {area}. Der Winkel γ zwischen a und b ist stumpf. Berechne γ.',
    'geo.trig-general.area.prompt.para':
      'Ein Parallelogramm hat die Seiten {g1} und {g2} und zwischen ihnen den Winkel {g3}. Berechne die Fläche.',
    'geo.trig-general.area.prompt.sss':
      'Ein Dreieck hat die Seiten {g1}, {g2} und {g3}. Berechne seine Fläche.',
    'geo.trig-general.area.prompt.unrounded': 'Rechne mit ungerundeten Zwischenresultaten weiter.',
    'geo.trig-general.area.prompt.ngon':
      'Ein regelmässiges {n}-Eck hat den Umkreisradius {r}. Berechne seine Fläche.',
    'geo.trig-general.area.step.height':
      'Die Höhe auf die Seite a ist h = {h}: Im rechtwinkligen Dreieck mit der Hypotenuse b ist sie die Gegenkathete von γ.',
    'geo.trig-general.area.step.formula': 'Fläche gleich halbe Grundseite mal Höhe: {formula}.',
    'geo.trig-general.area.step.insert': 'Setze ein: {chain}.',
    'geo.trig-general.area.step.obtuse':
      'Bei stumpfem γ liegt die Höhe ausserhalb. Die Formel gilt trotzdem, denn sin {g} = sin {other}.',
    'geo.trig-general.area.step.exact-value': 'Der exakte Wert ist {eq}.',
    'geo.trig-general.area.step.back-solve': 'Löse die Flächenformel nach sin γ auf: {chain}.',
    'geo.trig-general.area.step.back-acute': 'Der Taschenrechner gibt den spitzen Winkel: {chain}.',
    'geo.trig-general.area.step.back-obtuse':
      'Denselben Sinus hat der stumpfe Winkel: {chain}. Gesucht ist dieser.',
    'geo.trig-general.area.step.para-split':
      'Eine Diagonale teilt das Parallelogramm in zwei gleiche Dreiecke. Darum fällt das ½ weg: A = a · b · sin α.',
    'geo.trig-general.area.step.sss-angle':
      'Zuerst ein Winkel mit dem Kosinussatz: {chain}, also γ ≈ {gamma}.',
    'geo.trig-general.area.step.ngon-split':
      'Die Radien zu den Ecken teilen das Vieleck in {n} gleiche Dreiecke. Jedes hat zwei Seiten r und in der Mitte den Winkel 360° / {n} = {phi}.',
    'geo.trig-general.area.step.ngon-one': 'Fläche eines Dreiecks: {chain}.',
    'geo.trig-general.area.step.ngon-all': 'Das ganze Vieleck: {chain}.',
    'geo.trig-general.area.hint.height': 'Die Höhe auf die Seite a ist b · sin γ.',
    'geo.trig-general.area.hint.formula':
      'A = ½ · a · b · sin γ, mit dem Winkel zwischen den zwei Seiten.',
    'geo.trig-general.area.hint.two-angles':
      'Zu einem Sinuswert gehören ein spitzer und ein stumpfer Winkel.',
    'geo.trig-general.area.hint.para': 'Ein Parallelogramm besteht aus zwei gleichen Dreiecken.',
    'geo.trig-general.area.hint.sss': 'Berechne zuerst einen Winkel mit dem Kosinussatz.',
    'geo.trig-general.area.hint.ngon': 'Teile das Vieleck vom Mittelpunkt aus in gleiche Dreiecke.',
    'geo.trig-general.area.feedback.no-half':
      'Das ist die Fläche eines Parallelogramms. Ein Dreieck ist die Hälfte davon: A = ½ · a · b · sin γ.',
    'geo.trig-general.area.feedback.cos':
      'Die Höhe ist b mal Sinus des Winkels, nicht Kosinus: Im rechtwinkligen Dreieck mit der Hypotenuse b liegt sie dem Winkel gegenüber.',
    'geo.trig-general.area.feedback.no-half-ngon':
      'Das ist doppelt so viel. Jedes Teildreieck hat die Fläche ½ · r · r · sin(360° / n): Das ½ gehört dazu.',
    'geo.trig-general.area.feedback.acute-only':
      'sin⁻¹ gibt den spitzen Winkel. Derselbe Sinus gehört auch zu 180° minus diesem Winkel, und hier ist γ stumpf.',
    'geo.trig-general.lesson.practice': 'Jetzt du.',
    'geo.trig-general.lesson.uc.point':
      'Lege einen Winkel φ in die Mitte eines Kreises mit Radius 1. Der Punkt P auf dem Kreis hat die Koordinaten (cos φ | sin φ). Bis 90° ist das das rechtwinklige Dreieck mit Hypotenuse 1.',
    'geo.trig-general.lesson.uc.beyond':
      'Drehe weiter als 90°: P wandert nach links, der Kosinus wird negativ, der Sinus bleibt positiv. P bei 140° ist das Spiegelbild von Q bei 40°: sin 140° = sin 40° und cos 140° = −cos 40°.',
    'geo.trig-general.lesson.uc.signs':
      'Das Vorzeichen zeigt der Quadrant. I: sin und cos positiv. II: sin positiv, cos negativ. III: beide negativ. IV: sin negativ, cos positiv. Den Betrag gibt der Bezugswinkel zwischen 0° und 90°.',
    'geo.trig-general.lesson.sine.height':
      'Zeichne die Höhe h von C aus. Sie teilt das Dreieck in zwei rechtwinklige Dreiecke. Links ist h = b · sin α, rechts ist h = a · sin β. Also b · sin α = a · sin β.',
    'geo.trig-general.lesson.sine.pairs':
      'Geteilt ergibt das den Sinussatz: a / sin α = b / sin β = c / sin γ. Jede Seite steht mit ihrem Gegenwinkel. Du brauchst ein Paar, das du ganz kennst, und vom zweiten Paar einen Teil.',
    'geo.trig-general.lesson.sine.two-angles':
      'Im Dreieck liegen die Winkel zwischen 0° und 180°. Dort gehört jeder Sinuswert zu zwei Winkeln, φ und 180° − φ. Der Taschenrechner zeigt nur den spitzen.',
    'geo.trig-general.lesson.sine.circle':
      'Gegeben sind b, α und die Seite a gegenüber α. Zeichne um C einen Kreis mit Radius a. Ist a kürzer als b, trifft er den Schenkel von α zweimal, in B₁ und in B₂: zwei Dreiecke.',
    'geo.trig-general.lesson.sine.test':
      'So prüfst du: Berechne sin β. Grösser als 1: kein Dreieck. Gleich 1: ein rechtwinkliges. Sonst gibt es β₁ und β₂ = 180° − β₁. Ist α + β₂ kleiner als 180°, gibt es zwei Dreiecke, sonst eines.',
    'geo.trig-general.lesson.cos.closed':
      'Bei 90° gilt c² = a² + b², das ist Pythagoras. Schliesst du den Winkel auf 60°, wird c kürzer: Mit a = 8 und b = 5 ist c = 7, nicht 9.43.',
    'geo.trig-general.lesson.cos.opened':
      'Öffnest du den Winkel auf 120°, wird c länger als bei 90°: etwa 11.36.',
    'geo.trig-general.lesson.cos.rule':
      'Die Korrektur ist − 2ab · cos γ: c² = a² + b² − 2ab · cos γ. Bei spitzem γ ist cos γ positiv und c wird kürzer. Bei stumpfem γ ist cos γ negativ und die Korrektur kommt dazu.',
    'geo.trig-general.lesson.cos.split':
      'Zeichne die Höhe h von B aus auf die Seite b. Sie teilt b in zwei Stücke: a · cos γ bei C und b − a · cos γ bei A.',
    'geo.trig-general.lesson.cos.derive':
      'Pythagoras rechts: h² = a² − (a · cos γ)². Pythagoras links: c² = h² + (b − a · cos γ)². Setze h² ein und multipliziere aus: c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.lesson.cos.angle':
      'Für einen Winkel löst du nach dem Kosinus auf: cos γ = (a² + b² − c²) / (2ab). Ist der Wert negativ, ist γ stumpf. cos⁻¹ zeigt das richtig an.',
    'geo.trig-general.lesson.cos.which':
      'Welcher Satz? Drei Seiten oder zwei Seiten mit dem Winkel dazwischen: Kosinussatz. Ein ganzes Paar aus Seite und Gegenwinkel: Sinussatz. Zwei Winkel: zuerst die Winkelsumme.',
    'geo.trig-general.lesson.area.height':
      'Nimm a als Grundseite. Die Höhe darauf ist h = b · sin γ. Also ist die Fläche A = ½ · a · b · sin γ, mit dem Winkel zwischen den beiden Seiten.',
    'geo.trig-general.lesson.area.obtuse':
      'Ist γ stumpf, liegt die Höhe ausserhalb des Dreiecks. Die Formel stimmt trotzdem, denn sin γ = sin(180° − γ).',
    'geo.trig-general.summary.h-circle': 'Der Einheitskreis',
    'geo.trig-general.summary.circle':
      'Ein Punkt P beim Winkel φ auf dem Kreis mit Radius 1 hat die Koordinaten (cos φ | sin φ).',
    'geo.trig-general.summary.mirror':
      'Spiegeln an der y-Achse: gleicher Sinus, Kosinus mit anderem Vorzeichen.',
    'geo.trig-general.summary.signs':
      'Vorzeichen nach Quadrant: Rechts ist cos positiv, oben ist sin positiv. Im Dreieck ist sin immer positiv, cos nur bei spitzen Winkeln.',
    'geo.trig-general.summary.h-sine': 'Der Sinussatz',
    'geo.trig-general.summary.sine':
      'Jede Seite steht mit ihrem Gegenwinkel. Du brauchst ein ganz bekanntes Paar.',
    'geo.trig-general.summary.ambiguous':
      'Zweideutiger Fall: Gegeben sind a, b und α. Ist a kürzer als b, gibt es zwei, ein oder kein Dreieck. Prüfe sin β und α + β₂ < 180°.',
    'geo.trig-general.summary.h-cosine': 'Der Kosinussatz',
    'geo.trig-general.summary.cosine':
      'Pythagoras mit Korrektur. Links steht die Seite gegenüber dem Winkel rechts. Ein negativer Kosinus heisst: stumpfer Winkel.',
    'geo.trig-general.summary.which':
      'Drei Seiten oder zwei Seiten mit dem Winkel dazwischen: Kosinussatz. Sonst Winkelsumme und Sinussatz.',
    'geo.trig-general.summary.h-area': 'Die Dreiecksfläche',
    'geo.trig-general.summary.area': 'Die Höhe auf a ist b · sin γ.',
    'geo.trig-general.summary.area-rule':
      'Zwei Seiten und der eingeschlossene Winkel geben die Fläche:',
    'geo.trig-general.word.unit-circle': 'Einheitskreis',
    'geo.trig-general.word.unit-circle.meaning': 'Kreis mit Radius 1 um den Ursprung.',
    'geo.trig-general.word.quadrant': 'Quadrant',
    'geo.trig-general.word.quadrant.meaning':
      'Eines der vier Viertel des Koordinatensystems, I bis IV im Gegenuhrzeigersinn.',
    'geo.trig-general.word.sine-rule': 'Sinussatz',
    'geo.trig-general.word.sine-rule.meaning': 'a / sin α = b / sin β = c / sin γ.',
    'geo.trig-general.word.cosine-rule': 'Kosinussatz',
    'geo.trig-general.word.cosine-rule.meaning': 'c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.word.included': 'eingeschlossener Winkel',
    'geo.trig-general.word.included.meaning': 'Der Winkel zwischen zwei gegebenen Seiten.',
    'geo.trig-general.word.ambiguous': 'zweideutiger Fall',
    'geo.trig-general.word.ambiguous.meaning':
      'Zwei Seiten und ein Gegenwinkel, zu denen zwei Dreiecke passen können.',
    'geo.trig-general.use.hikers.who': 'Zwei Wandergruppen an einer Weggabelung',
    'geo.trig-general.use.hikers':
      'Zwei Wege von 3.2 km und 4.5 km führen von einer Hütte weg, im Winkel von 48°. Wie weit liegen ihre Enden auseinander? Der Kosinussatz gibt etwa 3.35 km Luftlinie.',
    'geo.trig-general.use.garden.who': 'Eine Familie kauft ein Stück Garten',
    'geo.trig-general.use.garden':
      'Das dreieckige Grundstück hat zwei Seiten von 24 m und 31 m, die sich unter 72° treffen. Seine Fläche ist ½ · 24 · 31 · sin 72°, etwa 353.8 m².',
    'geo.trig-general.use.survey.who': 'Eine Geomatikerin EFZ',
    'geo.trig-general.use.survey':
      'Ein Punkt liegt jenseits eines Flusses. Sie steckt eine Standlinie von 50 m ab und misst an ihren Enden die Winkel 62° und 71°. Mit Winkelsumme und Sinussatz ist der Punkt etwa 60.4 m vom näheren Ende entfernt.',
    'geo.trig-general.use.brace.who': 'Ein Metallbauer EFZ',
    'geo.trig-general.use.brace':
      'Zwei Arme eines Rahmens, 1.2 m und 0.8 m lang, stehen im Winkel von 110°. Die schräge Strebe zwischen ihren Enden ist nach dem Kosinussatz etwa 1.65 m lang.',
    'geo.trig-general.use.sailing.who': 'Eine Segellehrerin',
    'geo.trig-general.use.sailing':
      'Ein Boot segelt 2 km, dreht um 35° und segelt 1.5 km weiter. Zwischen den beiden Strecken liegt ein Winkel von 145°. Vom Start ist es jetzt etwa 3.34 km entfernt.',
  },
  'fr-CH': {
    'geo.trig-general.unit.cm2': 'cm²',
    'geo.trig-general.unit.cm2.spoken': 'centimètres carrés',
    'geo.trig-general.squared': 'au carré',
    'geo.trig-general.root': 'racine carrée de',
    'geo.trig-general.no-calculator': 'Calcule de manière exacte, sans calculatrice.',
    'geo.trig-general.uc.prompt.sign': '{fn} est-il positif, négatif ou nul ?',
    'geo.trig-general.uc.sign.pos': 'positif',
    'geo.trig-general.uc.sign.neg': 'négatif',
    'geo.trig-general.uc.sign.zero': 'nul',
    'geo.trig-general.uc.prompt.point':
      'Le point P se trouve sur le cercle trigonométrique à l’angle {phi}. Quelles sont les coordonnées de P ?',
    'geo.trig-general.uc.point-spoken': 'P avec x égal à {x} et y égal à {y}',
    'geo.trig-general.uc.prompt.exact': 'Donne la valeur exacte de {fn}, sans calculatrice.',
    'geo.trig-general.uc.prompt.reference': 'Trouve l’angle x entre 0° et 90° tel que {eq}.',
    'geo.trig-general.uc.prompt.both':
      'Trouve les deux angles φ de 0° à 360° tels que {eq}. Donne d’abord le plus petit.',
    'geo.trig-general.uc.prompt.calc':
      '{eq} a deux solutions φ de 0° à 360°. Donne la plus grande.',
    'geo.trig-general.uc.and-unit': '° et',
    'geo.trig-general.uc.quadrant': 'quadrant {q}',
    'geo.trig-general.uc.step.where': 'À {phi}, P se trouve dans le {q}.',
    'geo.trig-general.uc.step.on-axis': 'À {phi}, P se trouve sur un axe.',
    'geo.trig-general.uc.step.meaning.sin':
      'Le sinus est la coordonnée y de P : positif au-dessus de l’axe x, négatif en dessous.',
    'geo.trig-general.uc.step.meaning.cos':
      'Le cosinus est la coordonnée x de P : positif à droite de l’axe y, négatif à gauche.',
    'geo.trig-general.uc.step.meaning.tan':
      'La tangente est sin φ divisé par cos φ : positive si les deux ont le même signe, sinon négative.',
    'geo.trig-general.uc.step.sign-result': 'Donc {fn} est {sign}.',
    'geo.trig-general.uc.step.coordinates':
      'Sur le cercle trigonométrique, P a les coordonnées (cos φ | sin φ) : d’abord à droite ou à gauche, puis en haut ou en bas.',
    'geo.trig-general.uc.step.ref.q2':
      'Fais la symétrie de P par rapport à l’axe y. L’angle de référence est {eq}.',
    'geo.trig-general.uc.step.ref.q3':
      'Tourne P de 180° en arrière. L’angle de référence est {eq}.',
    'geo.trig-general.uc.step.ref.q4':
      'Fais la symétrie de P par rapport à l’axe x. L’angle de référence est {eq}.',
    'geo.trig-general.uc.step.ref-values': 'À l’angle de référence, on a {cos} et {sin}.',
    'geo.trig-general.uc.step.signs': 'Dans le {q}, x est {x} et y est {y}.',
    'geo.trig-general.uc.step.point-result': 'Donc {p}.',
    'geo.trig-general.uc.step.exact-ref':
      'Au signe près, la valeur est la même qu’à l’angle de référence : {eq}.',
    'geo.trig-general.uc.step.exact-result': 'Dans le {q}, le résultat est {sign} : {eq}.',
    'geo.trig-general.uc.step.reference-result': 'Là, {fn} est {sign}. Donc {eq}.',
    'geo.trig-general.uc.step.both-ref':
      'Au signe près, on a {eq}. L’angle de référence est {ref}.',
    'geo.trig-general.uc.step.both-where.sin.pos':
      'Le sinus est positif là où P se trouve au-dessus de l’axe x : dans les quadrants I et II.',
    'geo.trig-general.uc.step.both-where.sin.neg':
      'Le sinus est négatif là où P se trouve en dessous de l’axe x : dans les quadrants III et IV.',
    'geo.trig-general.uc.step.both-where.cos.pos':
      'Le cosinus est positif là où P se trouve à droite de l’axe y : dans les quadrants I et IV.',
    'geo.trig-general.uc.step.both-where.cos.neg':
      'Le cosinus est négatif là où P se trouve à gauche de l’axe y : dans les quadrants II et III.',
    'geo.trig-general.uc.step.both-result':
      'Dans ces quadrants se trouvent les deux angles {p} et {q}.',
    'geo.trig-general.uc.step.calc-first': 'La calculatrice donne un angle : {eq}.',
    'geo.trig-general.uc.step.calc-mirror.sin':
      'La symétrie par rapport à l’axe y donne le deuxième, avec le même sinus : {eq}.',
    'geo.trig-general.uc.step.calc-mirror.cos':
      'La symétrie par rapport à l’axe x donne le deuxième, avec le même cosinus : {eq}.',
    'geo.trig-general.uc.step.calc-result': 'La plus grande solution est {phi}.',
    'geo.trig-general.uc.hint.where':
      'Place le point P sur le cercle trigonométrique. Dans quel quadrant se trouve-t-il ?',
    'geo.trig-general.uc.hint.coordinates':
      'P a les coordonnées (cos φ | sin φ) : la coordonnée x est le cosinus, la coordonnée y le sinus.',
    'geo.trig-general.uc.hint.reference':
      'Cherche l’angle de référence entre 0° et 90° : fais la symétrie de P par rapport à un axe.',
    'geo.trig-general.uc.hint.sign': 'Le signe vient du quadrant, pas de l’angle de référence.',
    'geo.trig-general.uc.hint.both': 'À une valeur correspondent deux points du cercle.',
    'geo.trig-general.uc.hint.mirror.sin':
      'Même sinus veut dire même hauteur : symétrie par rapport à l’axe y, donc φ et 180° − φ.',
    'geo.trig-general.uc.hint.mirror.cos':
      'Même cosinus veut dire même distance à droite ou à gauche : symétrie par rapport à l’axe x, donc φ et 360° − φ.',
    'geo.trig-general.uc.feedback.sin-cos-swapped':
      'Le sinus et le cosinus sont inversés. La coordonnée x est le cosinus, la coordonnée y le sinus : d’abord à droite ou à gauche, puis en haut ou en bas.',
    'geo.trig-general.uc.feedback.sign-lost':
      'La valeur absolue est juste, le signe manque. Où se trouve P ? À gauche de l’axe y, le cosinus est négatif ; en dessous de l’axe x, le sinus.',
    'geo.trig-general.uc.feedback.minus-90':
      'L’angle de référence n’est pas φ − 90°. Fais la symétrie de P par rapport à l’axe y : l’angle de référence est 180° − φ.',
    'geo.trig-general.uc.feedback.wrong-mirror.sin':
      'À 360° − φ, P se trouve de l’autre côté de l’axe x : le sinus change de signe. 180° − φ, le symétrique par rapport à l’axe y, a le même sinus.',
    'geo.trig-general.uc.feedback.wrong-mirror.cos':
      'À 180° − φ, P se trouve de l’autre côté de l’axe y : le cosinus change de signe. 360° − φ, le symétrique par rapport à l’axe x, a le même cosinus.',
    'geo.trig-general.sine.prompt.side':
      'Dans le triangle ABC, on a {g1}, {g2} et {g3}. Calcule {x}.',
    'geo.trig-general.sine.prompt.angle':
      'Dans le triangle ABC, on a {g1}, {g2} et {g3}. Calcule l’angle β.',
    'geo.trig-general.sine.prompt.ambiguous':
      'Dans le triangle ABC, on a {g1}, {g2} et {g3}. Deux triangles correspondent à ces données.',
    'geo.trig-general.sine.prompt.beta-obtuse':
      'Dans le triangle cherché, β est obtus, comme sur la figure. Calcule β.',
    'geo.trig-general.sine.prompt.beta-acute':
      'Dans le triangle cherché, β est aigu, comme sur la figure. Calcule β.',
    'geo.trig-general.sine.prompt.count':
      'On donne {g1}, {g2} et {g3}. Combien de triangles ABC y a-t-il ?',
    'geo.trig-general.sine.step.pair-pair':
      'Le côté a est opposé à l’angle α : tu connais entièrement cette paire.',
    'geo.trig-general.sine.step.pair-unpaired':
      'Le côté c est opposé à l’angle γ. Tu ne le connais pas encore.',
    'geo.trig-general.sine.step.angle-sum': 'La somme des angles le donne : {chain}.',
    'geo.trig-general.sine.step.rule': 'Théorème du sinus avec la paire connue : {rule}.',
    'geo.trig-general.sine.step.solve': 'Résous pour le côté cherché : {chain}.',
    'geo.trig-general.sine.step.check-side':
      'Arrondi, {res}. Vérification : le plus grand angle est opposé au plus long côté.',
    'geo.trig-general.sine.step.exact-values': 'Les valeurs exactes sont {v1} et {v2}.',
    'geo.trig-general.sine.step.ssw-given':
      'On donne deux côtés et un angle qui n’est pas compris entre eux. Tu connais entièrement la paire a et α.',
    'geo.trig-general.sine.step.ssw-rule': 'Théorème du sinus : {rule}.',
    'geo.trig-general.sine.step.ssw-sin': 'Résolu pour sin β : {chain}.',
    'geo.trig-general.sine.step.ssw-inverse': 'La calculatrice donne l’angle aigu : {chain}.',
    'geo.trig-general.sine.step.unique':
      'L’angle obtus {other} a aussi le même sinus. Mais avec α = {alpha}, cela ferait 180° ou plus. Il n’y a qu’un seul triangle.',
    'geo.trig-general.sine.step.check-angle':
      'Donc β ≈ {beta}. Vérification : il reste environ {gamma} pour γ, et le plus grand angle est opposé au plus long côté.',
    'geo.trig-general.sine.step.second':
      'L’angle obtus {chain} a le même sinus. Il convient aussi, car α + β₂ est plus petit que 180°.',
    'geo.trig-general.sine.step.ambiguous-result.obtuse':
      'On cherche le triangle où β est obtus : β ≈ {beta}.',
    'geo.trig-general.sine.step.ambiguous-result.acute':
      'On cherche le triangle où β est aigu : β ≈ {beta}.',
    'geo.trig-general.sine.step.count-try': 'Essaie de calculer β avec le théorème du sinus.',
    'geo.trig-general.sine.step.count-none':
      'Un sinus n’est jamais plus grand que 1. Un tel triangle n’existe pas : le côté a est trop court et n’atteint pas l’autre côté.',
    'geo.trig-general.sine.step.count-right':
      'sin β = 1 donne exactement un angle, β = 90°. Il y a exactement un triangle, un triangle rectangle.',
    'geo.trig-general.sine.step.count-one':
      'L’angle obtus {b2} ne convient pas : avec α = {alpha}, la somme serait de 180° ou plus. Il y a exactement un triangle.',
    'geo.trig-general.sine.step.count-two':
      'Les deux angles conviennent, {b1} et {b2} : α = {alpha} et {b2} font aussi ensemble moins de 180°. Il y a deux triangles.',
    'geo.trig-general.sine.hint.pair':
      'Cherche une paire formée d’un côté et de l’angle opposé, que tu connais entièrement.',
    'geo.trig-general.sine.hint.rule': 'Théorème du sinus : a / sin α = b / sin β = c / sin γ.',
    'geo.trig-general.sine.hint.two-angles':
      'À une valeur du sinus correspondent deux angles, β et 180° − β. Les deux conviennent-ils au triangle ?',
    'geo.trig-general.sine.hint.count':
      'Calcule sin β. La valeur est-elle plus grande que 1, égale à 1 ou plus petite ?',
    'geo.trig-general.sine.feedback.inverted':
      'Les côtés et les sinus sont croisés. Dans le théorème du sinus, chaque côté est au-dessus du sinus de son angle opposé. Vérification : le plus grand angle est opposé au plus long côté.',
    'geo.trig-general.sine.feedback.angles-proportional':
      'Les côtés ne sont pas proportionnels aux angles, mais aux sinus des angles. Prends sin α et sin β, pas α et β.',
    'geo.trig-general.sine.feedback.unpaired':
      'Le côté c va avec l’angle γ opposé, pas avec β. Calcule d’abord γ avec la somme des angles.',
    'geo.trig-general.sine.feedback.acute-only':
      'sin⁻¹ donne toujours l’angle aigu. Ici, β est obtus : prends 180° moins cet angle.',
    'geo.trig-general.sine.feedback.second-unchecked':
      'Au sinus correspondent bien deux angles, mais l’angle obtus ne convient pas ici : α + β₂ vaut 180° ou plus. Vérifie la somme des angles.',
    'geo.trig-general.sine.feedback.always-one':
      'Ici, un triangle n’est pas toujours unique. Trace autour de C un cercle de rayon a : il peut couper l’autre côté deux fois, une fois ou pas du tout. Calcule sin β.',
    'geo.trig-general.cos.prompt.side':
      'Dans le triangle ABC, on a {g1}, {g2} et {g3}. Calcule le côté c.',
    'geo.trig-general.cos.prompt.angle':
      'Un triangle ABC a les côtés {g1}, {g2} et {g3}. Calcule l’angle γ.',
    'geo.trig-general.cos.prompt.which':
      'Dans le triangle ABC, on donne {g1}, {g2} et {g3}. On cherche {x}. Par quoi est-il le plus simple de commencer ?',
    'geo.trig-general.cos.which.sine': 'théorème du sinus',
    'geo.trig-general.cos.which.cosine': 'théorème du cosinus',
    'geo.trig-general.cos.which.angle-sum': 'somme des angles',
    'geo.trig-general.cos.which.pythagoras': 'théorème de Pythagore',
    'geo.trig-general.cos.prompt.two-step':
      'Dans le triangle ABC, on a {g1}, {g2} et {g3}. Calcule l’angle α. Continue avec les résultats intermédiaires non arrondis.',
    'geo.trig-general.cos.step.rule':
      'Théorème du cosinus, avec à gauche le côté opposé à l’angle : {rule}.',
    'geo.trig-general.cos.step.insert': 'Remplace par les nombres : {chain}.',
    'geo.trig-general.cos.step.root': 'Prends la racine carrée : {chain}.',
    'geo.trig-general.cos.step.check-acute':
      'Vérification : γ est aigu, donc c = {c} est plus court qu’avec un angle droit ({p}).',
    'geo.trig-general.cos.step.check-obtuse':
      'Vérification : γ est obtus, donc c = {c} est plus long qu’avec un angle droit ({p}).',
    'geo.trig-general.cos.step.facing':
      'L’angle γ est opposé au côté c : c est à gauche dans le théorème du cosinus.',
    'geo.trig-general.cos.step.largest': 'Le plus grand angle est opposé au plus long côté c.',
    'geo.trig-general.cos.step.solve-cos':
      'Résous le théorème du cosinus pour le cosinus : {chain}.',
    'geo.trig-general.cos.step.sign-obtuse': 'Le cosinus est négatif : l’angle est obtus.',
    'geo.trig-general.cos.step.sign-acute': 'Le cosinus est positif : l’angle est aigu.',
    'geo.trig-general.cos.step.inverse': 'Avec cos⁻¹ : {chain}.',
    'geo.trig-general.cos.step.which.sss': 'On donne trois côtés (CCC).',
    'geo.trig-general.cos.step.which-result.sss':
      'Le théorème du cosinus donne alors un angle. Pour le théorème du sinus, il manque une paire complète formée d’un côté et de son angle opposé.',
    'geo.trig-general.cos.step.which.sws':
      'On donne deux côtés et l’angle compris entre eux (CAC).',
    'geo.trig-general.cos.step.which-result.sws':
      'Le théorème du cosinus donne alors le troisième côté.',
    'geo.trig-general.cos.step.which.pair':
      'On donne deux angles et un côté. Le côté a est opposé à l’angle α.',
    'geo.trig-general.cos.step.which-result.pair':
      'La paire a et α est connue : le théorème du sinus donne directement b.',
    'geo.trig-general.cos.step.which.unpaired':
      'On donne deux angles et le côté c compris entre eux.',
    'geo.trig-general.cos.step.which-result.unpaired':
      'Il manque l’angle γ opposé à c. La somme des angles donne d’abord γ, puis le théorème du sinus donne le côté a.',
    'geo.trig-general.cos.step.which.ssw':
      'On donne deux côtés et un angle opposé à l’un d’eux (CCA).',
    'geo.trig-general.cos.step.which-result.ssw':
      'La paire a et α est connue : le théorème du sinus donne sin β.',
    'geo.trig-general.cos.step.which.right':
      'On donne deux côtés et l’angle droit compris entre eux.',
    'geo.trig-general.cos.step.which-result.right':
      'Dans un triangle rectangle, le théorème de Pythagore est le plus simple. Le théorème du cosinus donne la même chose, car cos 90° = 0.',
    'geo.trig-general.cos.step.two-step-plan':
      'D’abord le troisième côté c avec le théorème du cosinus, puis l’angle α.',
    'geo.trig-general.cos.step.second-angle':
      'Tu connais maintenant les trois côtés, c ≈ {c}. Théorème du cosinus pour α : {chain}.',
    'geo.trig-general.cos.step.check-two-step':
      'Donc α ≈ {alpha}. Vérification : α est opposé au côté a, plus court, et il est plus petit que β.',
    'geo.trig-general.cos.hint.which-side':
      'Quel côté est opposé à l’angle ? Il est à gauche dans le théorème du cosinus.',
    'geo.trig-general.cos.hint.rule': 'Théorème du cosinus : c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.cos.hint.solve-cos':
      'Résous pour le cosinus : cos γ = (a² + b² − c²) / (2ab).',
    'geo.trig-general.cos.hint.sort':
      'Qu’est-ce qui est donné : trois côtés, deux côtés et un angle, ou deux angles et un côté ?',
    'geo.trig-general.cos.hint.pair':
      'Pour le théorème du sinus, il te faut une paire complète : un côté et l’angle opposé.',
    'geo.trig-general.cos.hint.two-step': 'Calcule d’abord le troisième côté.',
    'geo.trig-general.cos.feedback.plus-sign':
      'Dans le théorème du cosinus, il y a un moins : c² = a² + b² − 2ab · cos γ. Avec un angle aigu, c est plus court qu’avec un angle droit ; avec un angle obtus, plus long.',
    'geo.trig-general.cos.feedback.pythagoras':
      'C’est Pythagore. Il ne vaut que pour un angle droit. Sinon, il faut ajouter le terme de correction − 2ab · cos γ.',
    'geo.trig-general.cos.feedback.no-root':
      'C’est c², pas encore c. Prends encore la racine carrée. Compare avec a et b : un côté n’est pas beaucoup plus long que les deux autres ensemble.',
    'geo.trig-general.cos.feedback.left-to-right':
      'La multiplication d’abord : calcule 2ab · cos γ, puis soustrais-le de a² + b².',
    'geo.trig-general.cos.feedback.sign-flipped-angle':
      'Au numérateur, il y a a² + b² − c², avec c opposé à l’angle. Vérification : le plus grand angle est opposé au plus long côté.',
    'geo.trig-general.cos.feedback.wrong-opposite':
      'C’est l’angle opposé à un autre côté. Dans le théorème du cosinus, le côté à gauche est celui qui est opposé à l’angle cherché.',
    'geo.trig-general.area.prompt.sws':
      'Un triangle a les côtés {g1} et {g2}. Ils forment l’angle {g3}. Calcule l’aire.',
    'geo.trig-general.area.prompt.back':
      'Un triangle a les côtés {g1} et {g2} et l’aire {area}. L’angle γ entre a et b est obtus. Calcule γ.',
    'geo.trig-general.area.prompt.para':
      'Un parallélogramme a les côtés {g1} et {g2} et, entre eux, l’angle {g3}. Calcule l’aire.',
    'geo.trig-general.area.prompt.sss':
      'Un triangle a les côtés {g1}, {g2} et {g3}. Calcule son aire.',
    'geo.trig-general.area.prompt.unrounded':
      'Continue avec les résultats intermédiaires non arrondis.',
    'geo.trig-general.area.prompt.ngon':
      'Un polygone régulier à {n} côtés a un cercle circonscrit de rayon {r}. Calcule son aire.',
    'geo.trig-general.area.step.height':
      'La hauteur sur le côté a est h = {h} : dans le triangle rectangle d’hypoténuse b, c’est la cathète opposée à γ.',
    'geo.trig-general.area.step.formula':
      'Aire égale la moitié de la base fois la hauteur : {formula}.',
    'geo.trig-general.area.step.insert': 'Remplace par les nombres : {chain}.',
    'geo.trig-general.area.step.obtuse':
      'Si γ est obtus, la hauteur est à l’extérieur. La formule reste valable, car sin {g} = sin {other}.',
    'geo.trig-general.area.step.exact-value': 'La valeur exacte est {eq}.',
    'geo.trig-general.area.step.back-solve': 'Résous la formule de l’aire pour sin γ : {chain}.',
    'geo.trig-general.area.step.back-acute': 'La calculatrice donne l’angle aigu : {chain}.',
    'geo.trig-general.area.step.back-obtuse':
      'L’angle obtus a le même sinus : {chain}. C’est lui qu’on cherche.',
    'geo.trig-general.area.step.para-split':
      'Une diagonale partage le parallélogramme en deux triangles égaux. C’est pourquoi le ½ disparaît : A = a · b · sin α.',
    'geo.trig-general.area.step.sss-angle':
      'D’abord un angle avec le théorème du cosinus : {chain}, donc γ ≈ {gamma}.',
    'geo.trig-general.area.step.ngon-split':
      'Les rayons vers les sommets partagent le polygone en {n} triangles égaux. Chacun a deux côtés r et, au centre, l’angle 360° / {n} = {phi}.',
    'geo.trig-general.area.step.ngon-one': 'Aire d’un triangle : {chain}.',
    'geo.trig-general.area.step.ngon-all': 'Le polygone entier : {chain}.',
    'geo.trig-general.area.hint.height': 'La hauteur sur le côté a vaut b · sin γ.',
    'geo.trig-general.area.hint.formula':
      'A = ½ · a · b · sin γ, avec l’angle compris entre les deux côtés.',
    'geo.trig-general.area.hint.two-angles':
      'À une valeur du sinus correspondent un angle aigu et un angle obtus.',
    'geo.trig-general.area.hint.para': 'Un parallélogramme est formé de deux triangles égaux.',
    'geo.trig-general.area.hint.sss': 'Calcule d’abord un angle avec le théorème du cosinus.',
    'geo.trig-general.area.hint.ngon': 'Partage le polygone en triangles égaux à partir du centre.',
    'geo.trig-general.area.feedback.no-half':
      'C’est l’aire d’un parallélogramme. Un triangle en est la moitié : A = ½ · a · b · sin γ.',
    'geo.trig-general.area.feedback.cos':
      'La hauteur vaut b fois le sinus de l’angle, pas le cosinus : dans le triangle rectangle d’hypoténuse b, elle est opposée à l’angle.',
    'geo.trig-general.area.feedback.no-half-ngon':
      'C’est le double. Chaque petit triangle a l’aire ½ · r · r · sin(360° / n) : le ½ en fait partie.',
    'geo.trig-general.area.feedback.acute-only':
      'sin⁻¹ donne l’angle aigu. Le même sinus appartient aussi à 180° moins cet angle, et ici γ est obtus.',
    'geo.trig-general.lesson.practice': 'À toi.',
    'geo.trig-general.lesson.uc.point':
      'Place un angle φ au centre d’un cercle de rayon 1. Le point P sur le cercle a les coordonnées (cos φ | sin φ). Jusqu’à 90°, c’est le triangle rectangle d’hypoténuse 1.',
    'geo.trig-general.lesson.uc.beyond':
      'Tourne au-delà de 90° : P se déplace vers la gauche, le cosinus devient négatif, le sinus reste positif. P à 140° est le symétrique de Q à 40° : sin 140° = sin 40° et cos 140° = −cos 40°.',
    'geo.trig-general.lesson.uc.signs':
      'Le quadrant donne le signe. I : sin et cos positifs. II : sin positif, cos négatif. III : les deux négatifs. IV : sin négatif, cos positif. L’angle de référence entre 0° et 90° donne la valeur absolue.',
    'geo.trig-general.lesson.sine.height':
      'Trace la hauteur h depuis C. Elle partage le triangle en deux triangles rectangles. À gauche, h = b · sin α ; à droite, h = a · sin β. Donc b · sin α = a · sin β.',
    'geo.trig-general.lesson.sine.pairs':
      'En divisant, on obtient le théorème du sinus : a / sin α = b / sin β = c / sin γ. Chaque côté va avec son angle opposé. Il te faut une paire que tu connais entièrement et une partie de la deuxième paire.',
    'geo.trig-general.lesson.sine.two-angles':
      'Dans un triangle, les angles sont entre 0° et 180°. Là, chaque valeur du sinus correspond à deux angles, φ et 180° − φ. La calculatrice ne montre que l’angle aigu.',
    'geo.trig-general.lesson.sine.circle':
      'On donne b, α et le côté a opposé à α. Trace autour de C un cercle de rayon a. Si a est plus court que b, il coupe deux fois le côté de l’angle α, en B₁ et en B₂ : deux triangles.',
    'geo.trig-general.lesson.sine.test':
      'Voici comment vérifier : calcule sin β. Plus grand que 1 : aucun triangle. Égal à 1 : un triangle rectangle. Sinon, il y a β₁ et β₂ = 180° − β₁. Si α + β₂ est plus petit que 180°, il y a deux triangles, sinon un seul.',
    'geo.trig-general.lesson.cos.closed':
      'À 90°, on a c² = a² + b², c’est Pythagore. Si tu fermes l’angle à 60°, c devient plus court : avec a = 8 et b = 5, c = 7, et non 9,43.',
    'geo.trig-general.lesson.cos.opened':
      'Si tu ouvres l’angle à 120°, c devient plus long qu’à 90° : environ 11,36.',
    'geo.trig-general.lesson.cos.rule':
      'La correction est − 2ab · cos γ : c² = a² + b² − 2ab · cos γ. Si γ est aigu, cos γ est positif et c devient plus court. Si γ est obtus, cos γ est négatif et la correction s’ajoute.',
    'geo.trig-general.lesson.cos.split':
      'Trace la hauteur h depuis B sur le côté b. Elle partage b en deux morceaux : a · cos γ du côté de C et b − a · cos γ du côté de A.',
    'geo.trig-general.lesson.cos.derive':
      'Pythagore à droite : h² = a² − (a · cos γ)². Pythagore à gauche : c² = h² + (b − a · cos γ)². Remplace h² et développe : c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.lesson.cos.angle':
      'Pour un angle, résous pour le cosinus : cos γ = (a² + b² − c²) / (2ab). Si la valeur est négative, γ est obtus. cos⁻¹ l’indique correctement.',
    'geo.trig-general.lesson.cos.which':
      'Quel théorème ? Trois côtés, ou deux côtés et l’angle compris : théorème du cosinus. Une paire complète d’un côté et de son angle opposé : théorème du sinus. Deux angles : d’abord la somme des angles.',
    'geo.trig-general.lesson.area.height':
      'Prends a comme base. La hauteur sur ce côté est h = b · sin γ. Donc l’aire est A = ½ · a · b · sin γ, avec l’angle compris entre les deux côtés.',
    'geo.trig-general.lesson.area.obtuse':
      'Si γ est obtus, la hauteur est à l’extérieur du triangle. La formule reste juste, car sin γ = sin(180° − γ).',
    'geo.trig-general.summary.h-circle': 'Le cercle trigonométrique',
    'geo.trig-general.summary.circle':
      'Un point P à l’angle φ sur le cercle de rayon 1 a les coordonnées (cos φ | sin φ).',
    'geo.trig-general.summary.mirror':
      'Symétrie par rapport à l’axe y : même sinus, cosinus de signe opposé.',
    'geo.trig-general.summary.signs':
      'Signe selon le quadrant : à droite, cos est positif ; en haut, sin est positif. Dans un triangle, sin est toujours positif, cos seulement pour les angles aigus.',
    'geo.trig-general.summary.h-sine': 'Le théorème du sinus',
    'geo.trig-general.summary.sine':
      'Chaque côté va avec son angle opposé. Il te faut une paire entièrement connue.',
    'geo.trig-general.summary.ambiguous':
      'Cas ambigu : on donne a, b et α. Si a est plus court que b, il y a deux triangles, un ou aucun. Vérifie sin β et α + β₂ < 180°.',
    'geo.trig-general.summary.h-cosine': 'Le théorème du cosinus',
    'geo.trig-general.summary.cosine':
      'Pythagore avec une correction. À gauche se trouve le côté opposé à l’angle de droite. Un cosinus négatif signifie : angle obtus.',
    'geo.trig-general.summary.which':
      'Trois côtés, ou deux côtés et l’angle compris : théorème du cosinus. Sinon, somme des angles et théorème du sinus.',
    'geo.trig-general.summary.h-area': 'L’aire du triangle',
    'geo.trig-general.summary.area': 'La hauteur sur a vaut b · sin γ.',
    'geo.trig-general.summary.area-rule': 'Deux côtés et l’angle compris donnent l’aire :',
    'geo.trig-general.word.unit-circle': 'cercle trigonométrique',
    'geo.trig-general.word.unit-circle.meaning': 'Cercle de rayon 1 centré à l’origine.',
    'geo.trig-general.word.quadrant': 'quadrant',
    'geo.trig-general.word.quadrant.meaning':
      'Un des quatre quarts du repère, de I à IV dans le sens inverse des aiguilles d’une montre.',
    'geo.trig-general.word.sine-rule': 'théorème du sinus',
    'geo.trig-general.word.sine-rule.meaning': 'a / sin α = b / sin β = c / sin γ.',
    'geo.trig-general.word.cosine-rule': 'théorème du cosinus',
    'geo.trig-general.word.cosine-rule.meaning': 'c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.word.included': 'angle compris',
    'geo.trig-general.word.included.meaning': 'L’angle entre deux côtés donnés.',
    'geo.trig-general.word.ambiguous': 'cas ambigu',
    'geo.trig-general.word.ambiguous.meaning':
      'Deux côtés et un angle opposé, auxquels deux triangles peuvent correspondre.',
    'geo.trig-general.use.hikers.who': 'Deux groupes de randonneurs à une bifurcation',
    'geo.trig-general.use.hikers':
      'Deux chemins de 3,2 km et de 4,5 km partent d’une cabane avec un angle de 48°. Quelle distance sépare leurs extrémités ? Le théorème du cosinus donne environ 3,35 km à vol d’oiseau.',
    'geo.trig-general.use.garden.who': 'Une famille achète un terrain pour son jardin',
    'geo.trig-general.use.garden':
      'Le terrain triangulaire a deux côtés de 24 m et de 31 m qui se rejoignent à 72°. Son aire est ½ · 24 · 31 · sin 72°, environ 353,8 m².',
    'geo.trig-general.use.survey.who': 'Une géomaticienne CFC',
    'geo.trig-general.use.survey':
      'Un point se trouve de l’autre côté d’une rivière. Elle pique une base de 50 m et mesure à ses extrémités les angles 62° et 71°. Avec la somme des angles et le théorème du sinus, le point est à environ 60,4 m de l’extrémité la plus proche.',
    'geo.trig-general.use.brace.who': 'Un constructeur métallique CFC',
    'geo.trig-general.use.brace':
      'Deux bras d’un cadre, longs de 1,2 m et de 0,8 m, forment un angle de 110°. D’après le théorème du cosinus, l’entretoise oblique entre leurs extrémités mesure environ 1,65 m.',
    'geo.trig-general.use.sailing.who': 'Une monitrice de voile',
    'geo.trig-general.use.sailing':
      'Un bateau parcourt 2 km, vire de 35° et parcourt encore 1,5 km. Les deux trajets forment un angle de 145°. Il est maintenant à environ 3,34 km du départ.',
  },
  'it-CH': {
    'geo.trig-general.unit.cm2': 'cm²',
    'geo.trig-general.unit.cm2.spoken': 'centimetri quadrati',
    'geo.trig-general.squared': 'al quadrato',
    'geo.trig-general.root': 'radice quadrata di',
    'geo.trig-general.no-calculator': 'Calcola in modo esatto, senza calcolatrice.',
    'geo.trig-general.uc.prompt.sign': '{fn} è positivo, negativo o zero?',
    'geo.trig-general.uc.sign.pos': 'positivo',
    'geo.trig-general.uc.sign.neg': 'negativo',
    'geo.trig-general.uc.sign.zero': 'zero',
    'geo.trig-general.uc.prompt.point':
      'Il punto P si trova sulla circonferenza goniometrica all’angolo {phi}. Quali coordinate ha P?',
    'geo.trig-general.uc.point-spoken': 'P con x uguale a {x} e y uguale a {y}',
    'geo.trig-general.uc.prompt.exact': 'Indica il valore esatto di {fn}, senza calcolatrice.',
    'geo.trig-general.uc.prompt.reference': 'Trova l’angolo x tra 0° e 90° con {eq}.',
    'geo.trig-general.uc.prompt.both':
      'Trova i due angoli φ da 0° a 360° con {eq}. Indica prima il più piccolo.',
    'geo.trig-general.uc.prompt.calc':
      '{eq} ha due soluzioni φ da 0° a 360°. Indica la più grande.',
    'geo.trig-general.uc.and-unit': '° e',
    'geo.trig-general.uc.quadrant': 'quadrante {q}',
    'geo.trig-general.uc.step.where': 'A {phi}, P si trova nel {q}.',
    'geo.trig-general.uc.step.on-axis': 'A {phi}, P si trova su un asse.',
    'geo.trig-general.uc.step.meaning.sin':
      'Il seno è la coordinata y di P: positivo sopra l’asse x, negativo sotto.',
    'geo.trig-general.uc.step.meaning.cos':
      'Il coseno è la coordinata x di P: positivo a destra dell’asse y, negativo a sinistra.',
    'geo.trig-general.uc.step.meaning.tan':
      'La tangente è sin φ diviso cos φ: positiva se entrambi hanno lo stesso segno, altrimenti negativa.',
    'geo.trig-general.uc.step.sign-result': 'Quindi {fn} è {sign}.',
    'geo.trig-general.uc.step.coordinates':
      'Sulla circonferenza goniometrica P ha le coordinate (cos φ | sin φ): prima a destra o a sinistra, poi in alto o in basso.',
    'geo.trig-general.uc.step.ref.q2':
      'Rifletti P rispetto all’asse y. L’angolo di riferimento è {eq}.',
    'geo.trig-general.uc.step.ref.q3': 'Ruota P indietro di 180°. L’angolo di riferimento è {eq}.',
    'geo.trig-general.uc.step.ref.q4':
      'Rifletti P rispetto all’asse x. L’angolo di riferimento è {eq}.',
    'geo.trig-general.uc.step.ref-values': 'All’angolo di riferimento vale {cos} e {sin}.',
    'geo.trig-general.uc.step.signs': 'Nel {q}, x è {x} e y è {y}.',
    'geo.trig-general.uc.step.point-result': 'Quindi {p}.',
    'geo.trig-general.uc.step.exact-ref':
      'A parte il segno, il valore è lo stesso che all’angolo di riferimento: {eq}.',
    'geo.trig-general.uc.step.exact-result': 'Nel {q} il valore è {sign}: {eq}.',
    'geo.trig-general.uc.step.reference-result': 'Lì {fn} è {sign}. Quindi {eq}.',
    'geo.trig-general.uc.step.both-ref':
      'A parte il segno vale {eq}. L’angolo di riferimento è {ref}.',
    'geo.trig-general.uc.step.both-where.sin.pos':
      'Il seno è positivo dove P si trova sopra l’asse x: nei quadranti I e II.',
    'geo.trig-general.uc.step.both-where.sin.neg':
      'Il seno è negativo dove P si trova sotto l’asse x: nei quadranti III e IV.',
    'geo.trig-general.uc.step.both-where.cos.pos':
      'Il coseno è positivo dove P si trova a destra dell’asse y: nei quadranti I e IV.',
    'geo.trig-general.uc.step.both-where.cos.neg':
      'Il coseno è negativo dove P si trova a sinistra dell’asse y: nei quadranti II e III.',
    'geo.trig-general.uc.step.both-result':
      'In questi quadranti si trovano i due angoli {p} e {q}.',
    'geo.trig-general.uc.step.calc-first': 'La calcolatrice dà un angolo: {eq}.',
    'geo.trig-general.uc.step.calc-mirror.sin':
      'Il secondo lo dà la riflessione rispetto all’asse y, che ha lo stesso seno: {eq}.',
    'geo.trig-general.uc.step.calc-mirror.cos':
      'Il secondo lo dà la riflessione rispetto all’asse x, che ha lo stesso coseno: {eq}.',
    'geo.trig-general.uc.step.calc-result': 'La soluzione più grande è {phi}.',
    'geo.trig-general.uc.hint.where':
      'Disegna il punto P sulla circonferenza goniometrica. In quale quadrante si trova?',
    'geo.trig-general.uc.hint.coordinates':
      'P ha le coordinate (cos φ | sin φ): la coordinata x è il coseno, la coordinata y il seno.',
    'geo.trig-general.uc.hint.reference':
      'Cerca l’angolo di riferimento tra 0° e 90°: rifletti P rispetto a un asse.',
    'geo.trig-general.uc.hint.sign':
      'Il segno viene dal quadrante, non dall’angolo di riferimento.',
    'geo.trig-general.uc.hint.both': 'A un valore corrispondono due punti sulla circonferenza.',
    'geo.trig-general.uc.hint.mirror.sin':
      'Stesso seno vuol dire stessa altezza: rifletti rispetto all’asse y, quindi φ e 180° − φ.',
    'geo.trig-general.uc.hint.mirror.cos':
      'Stesso coseno vuol dire stessa distanza a destra o a sinistra: rifletti rispetto all’asse x, quindi φ e 360° − φ.',
    'geo.trig-general.uc.feedback.sin-cos-swapped':
      'Seno e coseno sono scambiati. La coordinata x è il coseno, la coordinata y il seno: prima a destra o a sinistra, poi in alto o in basso.',
    'geo.trig-general.uc.feedback.sign-lost':
      'Il valore assoluto è giusto, manca il segno. Dove si trova P? A sinistra dell’asse y il coseno è negativo, sotto l’asse x il seno.',
    'geo.trig-general.uc.feedback.minus-90':
      'L’angolo di riferimento non è φ − 90°. Rifletti P rispetto all’asse y: l’angolo di riferimento è 180° − φ.',
    'geo.trig-general.uc.feedback.wrong-mirror.sin':
      'A 360° − φ, P si trova dall’altra parte dell’asse x: il seno cambia segno. Lo stesso seno lo ha 180° − φ, la riflessione rispetto all’asse y.',
    'geo.trig-general.uc.feedback.wrong-mirror.cos':
      'A 180° − φ, P si trova dall’altra parte dell’asse y: il coseno cambia segno. Lo stesso coseno lo ha 360° − φ, la riflessione rispetto all’asse x.',
    'geo.trig-general.sine.prompt.side':
      'Nel triangolo ABC sono dati {g1}, {g2} e {g3}. Calcola {x}.',
    'geo.trig-general.sine.prompt.angle':
      'Nel triangolo ABC sono dati {g1}, {g2} e {g3}. Calcola l’angolo β.',
    'geo.trig-general.sine.prompt.ambiguous':
      'Nel triangolo ABC sono dati {g1}, {g2} e {g3}. A questi dati corrispondono due triangoli.',
    'geo.trig-general.sine.prompt.beta-obtuse':
      'Nel triangolo cercato β è ottuso, come nella figura. Calcola β.',
    'geo.trig-general.sine.prompt.beta-acute':
      'Nel triangolo cercato β è acuto, come nella figura. Calcola β.',
    'geo.trig-general.sine.prompt.count':
      'Sono dati {g1}, {g2} e {g3}. Quanti triangoli ABC ci sono?',
    'geo.trig-general.sine.step.pair-pair':
      'Il lato a è opposto all’angolo α: questa coppia la conosci per intero.',
    'geo.trig-general.sine.step.pair-unpaired':
      'Al lato c è opposto l’angolo γ. Non lo conosci ancora.',
    'geo.trig-general.sine.step.angle-sum': 'La somma degli angoli lo dà: {chain}.',
    'geo.trig-general.sine.step.rule': 'Teorema dei seni con la coppia nota: {rule}.',
    'geo.trig-general.sine.step.solve': 'Risolvi rispetto al lato cercato: {chain}.',
    'geo.trig-general.sine.step.check-side':
      'Arrotondato, {res}. Verifica: all’angolo più grande è opposto il lato più lungo.',
    'geo.trig-general.sine.step.exact-values': 'I valori esatti sono {v1} e {v2}.',
    'geo.trig-general.sine.step.ssw-given':
      'Sono dati due lati e un angolo che non è compreso tra di essi. La coppia a e α la conosci per intero.',
    'geo.trig-general.sine.step.ssw-rule': 'Teorema dei seni: {rule}.',
    'geo.trig-general.sine.step.ssw-sin': 'Risolto rispetto a sin β: {chain}.',
    'geo.trig-general.sine.step.ssw-inverse': 'La calcolatrice dà l’angolo acuto: {chain}.',
    'geo.trig-general.sine.step.unique':
      'Lo stesso seno lo ha anche l’angolo ottuso {other}. Ma insieme a α = {alpha} darebbe 180° o più. C’è un solo triangolo.',
    'geo.trig-general.sine.step.check-angle':
      'Quindi β ≈ {beta}. Verifica: per γ restano circa {gamma}, e all’angolo più grande è opposto il lato più lungo.',
    'geo.trig-general.sine.step.second':
      'Lo stesso seno lo ha l’angolo ottuso {chain}. Anche questo va bene, perché α + β₂ è minore di 180°.',
    'geo.trig-general.sine.step.ambiguous-result.obtuse':
      'Si cerca il triangolo con β ottuso: β ≈ {beta}.',
    'geo.trig-general.sine.step.ambiguous-result.acute':
      'Si cerca il triangolo con β acuto: β ≈ {beta}.',
    'geo.trig-general.sine.step.count-try': 'Prova a calcolare β con il teorema dei seni.',
    'geo.trig-general.sine.step.count-none':
      'Un seno non è mai maggiore di 1. Un tale triangolo non esiste: il lato a è troppo corto e non raggiunge l’altro lato.',
    'geo.trig-general.sine.step.count-right':
      'sin β = 1 dà esattamente un angolo, β = 90°. C’è esattamente un triangolo, rettangolo.',
    'geo.trig-general.sine.step.count-one':
      'L’angolo ottuso {b2} non va bene: con α = {alpha} la somma sarebbe 180° o più. C’è esattamente un triangolo.',
    'geo.trig-general.sine.step.count-two':
      'Vanno bene entrambi gli angoli, {b1} e {b2}: anche α = {alpha} e {b2} insieme danno meno di 180°. Ci sono due triangoli.',
    'geo.trig-general.sine.hint.pair':
      'Cerca una coppia formata da un lato e dall’angolo opposto che conosci per intero.',
    'geo.trig-general.sine.hint.rule': 'Teorema dei seni: a / sin α = b / sin β = c / sin γ.',
    'geo.trig-general.sine.hint.two-angles':
      'A un valore del seno corrispondono due angoli, β e 180° − β. Vanno bene entrambi nel triangolo?',
    'geo.trig-general.sine.hint.count':
      'Calcola sin β. Il valore è maggiore di 1, uguale a 1 o minore?',
    'geo.trig-general.sine.feedback.inverted':
      'Lati e seni sono incrociati. Nel teorema dei seni ogni lato sta sopra il seno del suo angolo opposto. Verifica: all’angolo più grande è opposto il lato più lungo.',
    'geo.trig-general.sine.feedback.angles-proportional':
      'I lati non sono proporzionali agli angoli, ma ai seni degli angoli. Prendi sin α e sin β, non α e β.',
    'geo.trig-general.sine.feedback.unpaired':
      'Il lato c appartiene all’angolo γ opposto, non a β. Calcola prima γ con la somma degli angoli.',
    'geo.trig-general.sine.feedback.acute-only':
      'sin⁻¹ dà sempre l’angolo acuto. Qui β è ottuso: prendi 180° meno questo angolo.',
    'geo.trig-general.sine.feedback.second-unchecked':
      'Al seno corrispondono sì due angoli, ma qui quello ottuso non va bene: α + β₂ è 180° o più. Controlla la somma degli angoli.',
    'geo.trig-general.sine.feedback.always-one':
      'Qui un triangolo non è sempre univoco. Disegna attorno a C una circonferenza di raggio a: può intersecare l’altro lato due volte, una volta o mai. Calcola sin β.',
    'geo.trig-general.cos.prompt.side':
      'Nel triangolo ABC sono dati {g1}, {g2} e {g3}. Calcola il lato c.',
    'geo.trig-general.cos.prompt.angle':
      'Un triangolo ABC ha i lati {g1}, {g2} e {g3}. Calcola l’angolo γ.',
    'geo.trig-general.cos.prompt.which':
      'Nel triangolo ABC sono dati {g1}, {g2} e {g3}. Si cerca {x}. Con che cosa è più semplice iniziare?',
    'geo.trig-general.cos.which.sine': 'teorema dei seni',
    'geo.trig-general.cos.which.cosine': 'teorema del coseno',
    'geo.trig-general.cos.which.angle-sum': 'somma degli angoli',
    'geo.trig-general.cos.which.pythagoras': 'teorema di Pitagora',
    'geo.trig-general.cos.prompt.two-step':
      'Nel triangolo ABC sono dati {g1}, {g2} e {g3}. Calcola l’angolo α. Continua con i risultati intermedi non arrotondati.',
    'geo.trig-general.cos.step.rule':
      'Teorema del coseno, a sinistra c’è il lato opposto all’angolo: {rule}.',
    'geo.trig-general.cos.step.insert': 'Sostituisci: {chain}.',
    'geo.trig-general.cos.step.root': 'Estrai la radice: {chain}.',
    'geo.trig-general.cos.step.check-acute':
      'Verifica: γ è acuto, quindi c = {c} è più corto che con un angolo retto ({p}).',
    'geo.trig-general.cos.step.check-obtuse':
      'Verifica: γ è ottuso, quindi c = {c} è più lungo che con un angolo retto ({p}).',
    'geo.trig-general.cos.step.facing':
      'L’angolo γ è opposto al lato c: c sta a sinistra nel teorema del coseno.',
    'geo.trig-general.cos.step.largest': 'L’angolo più grande è opposto al lato più lungo c.',
    'geo.trig-general.cos.step.solve-cos':
      'Risolvi il teorema del coseno rispetto al coseno: {chain}.',
    'geo.trig-general.cos.step.sign-obtuse': 'Il coseno è negativo: l’angolo è ottuso.',
    'geo.trig-general.cos.step.sign-acute': 'Il coseno è positivo: l’angolo è acuto.',
    'geo.trig-general.cos.step.inverse': 'Con cos⁻¹: {chain}.',
    'geo.trig-general.cos.step.which.sss': 'Sono dati tre lati (LLL).',
    'geo.trig-general.cos.step.which-result.sss':
      'Allora il teorema del coseno dà un angolo. Per il teorema dei seni manca una coppia completa di lato e angolo opposto.',
    'geo.trig-general.cos.step.which.sws':
      'Sono dati due lati e l’angolo compreso tra di essi (LAL).',
    'geo.trig-general.cos.step.which-result.sws': 'Allora il teorema del coseno dà il terzo lato.',
    'geo.trig-general.cos.step.which.pair':
      'Sono dati due angoli e un lato. Il lato a è opposto all’angolo α.',
    'geo.trig-general.cos.step.which-result.pair':
      'La coppia a e α è nota: il teorema dei seni dà direttamente b.',
    'geo.trig-general.cos.step.which.unpaired':
      'Sono dati due angoli e il lato c compreso tra di essi.',
    'geo.trig-general.cos.step.which-result.unpaired':
      'Manca l’angolo γ opposto a c. Prima la somma degli angoli dà γ, poi il teorema dei seni dà il lato a.',
    'geo.trig-general.cos.step.which.ssw':
      'Sono dati due lati e un angolo opposto a uno di essi (LLA).',
    'geo.trig-general.cos.step.which-result.ssw':
      'La coppia a e α è nota: il teorema dei seni dà sin β.',
    'geo.trig-general.cos.step.which.right':
      'Sono dati due lati e l’angolo retto compreso tra di essi.',
    'geo.trig-general.cos.step.which-result.right':
      'Nel triangolo rettangolo il teorema di Pitagora è il più semplice. Il teorema del coseno dà lo stesso, perché cos 90° = 0.',
    'geo.trig-general.cos.step.two-step-plan':
      'Prima il terzo lato c con il teorema del coseno, poi l’angolo α.',
    'geo.trig-general.cos.step.second-angle':
      'Ora conosci tutti e tre i lati, c ≈ {c}. Teorema del coseno per α: {chain}.',
    'geo.trig-general.cos.step.check-two-step':
      'Quindi α ≈ {alpha}. Verifica: α è opposto al lato più corto a ed è minore di β.',
    'geo.trig-general.cos.hint.which-side':
      'Quale lato è opposto all’angolo? Sta a sinistra nel teorema del coseno.',
    'geo.trig-general.cos.hint.rule': 'Teorema del coseno: c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.cos.hint.solve-cos':
      'Risolvi rispetto al coseno: cos γ = (a² + b² − c²) / (2ab).',
    'geo.trig-general.cos.hint.sort':
      'Che cosa è dato: tre lati, due lati e un angolo, o due angoli e un lato?',
    'geo.trig-general.cos.hint.pair':
      'Per il teorema dei seni ti serve una coppia completa: un lato e l’angolo opposto.',
    'geo.trig-general.cos.hint.two-step': 'Calcola prima il terzo lato.',
    'geo.trig-general.cos.feedback.plus-sign':
      'Nel teorema del coseno c’è un meno: c² = a² + b² − 2ab · cos γ. Con un angolo acuto c è più corto che con un angolo retto, con uno ottuso più lungo.',
    'geo.trig-general.cos.feedback.pythagoras':
      'Questo è Pitagora. Vale solo con un angolo retto. Altrimenti si aggiunge il termine di correzione − 2ab · cos γ.',
    'geo.trig-general.cos.feedback.no-root':
      'Questo è c², non ancora c. Estrai ancora la radice. Confronta con a e b: un lato non è molto più lungo degli altri due insieme.',
    'geo.trig-general.cos.feedback.left-to-right':
      'Prima le moltiplicazioni: calcola prima 2ab · cos γ, poi sottrailo da a² + b².',
    'geo.trig-general.cos.feedback.sign-flipped-angle':
      'Al numeratore c’è a² + b² − c², con c opposto all’angolo. Verifica: l’angolo più grande è opposto al lato più lungo.',
    'geo.trig-general.cos.feedback.wrong-opposite':
      'Questo è l’angolo opposto a un altro lato. Nel teorema del coseno a sinistra c’è il lato opposto all’angolo cercato.',
    'geo.trig-general.area.prompt.sws':
      'Un triangolo ha i lati {g1} e {g2}. Essi formano l’angolo {g3}. Calcola l’area.',
    'geo.trig-general.area.prompt.back':
      'Un triangolo ha i lati {g1} e {g2} e l’area {area}. L’angolo γ tra a e b è ottuso. Calcola γ.',
    'geo.trig-general.area.prompt.para':
      'Un parallelogramma ha i lati {g1} e {g2} e tra di essi l’angolo {g3}. Calcola l’area.',
    'geo.trig-general.area.prompt.sss':
      'Un triangolo ha i lati {g1}, {g2} e {g3}. Calcola la sua area.',
    'geo.trig-general.area.prompt.unrounded': 'Continua con i risultati intermedi non arrotondati.',
    'geo.trig-general.area.prompt.ngon':
      'Un poligono regolare di {n} lati ha il raggio della circonferenza circoscritta {r}. Calcola la sua area.',
    'geo.trig-general.area.step.height':
      'L’altezza relativa al lato a è h = {h}: nel triangolo rettangolo con ipotenusa b è il cateto opposto a γ.',
    'geo.trig-general.area.step.formula': 'Area uguale metà base per altezza: {formula}.',
    'geo.trig-general.area.step.insert': 'Sostituisci: {chain}.',
    'geo.trig-general.area.step.obtuse':
      'Con γ ottuso l’altezza cade all’esterno. La formula vale lo stesso, perché sin {g} = sin {other}.',
    'geo.trig-general.area.step.exact-value': 'Il valore esatto è {eq}.',
    'geo.trig-general.area.step.back-solve':
      'Risolvi la formula dell’area rispetto a sin γ: {chain}.',
    'geo.trig-general.area.step.back-acute': 'La calcolatrice dà l’angolo acuto: {chain}.',
    'geo.trig-general.area.step.back-obtuse':
      'Lo stesso seno lo ha l’angolo ottuso: {chain}. È questo quello cercato.',
    'geo.trig-general.area.step.para-split':
      'Una diagonale divide il parallelogramma in due triangoli uguali. Per questo il ½ scompare: A = a · b · sin α.',
    'geo.trig-general.area.step.sss-angle':
      'Prima un angolo con il teorema del coseno: {chain}, quindi γ ≈ {gamma}.',
    'geo.trig-general.area.step.ngon-split':
      'I raggi verso i vertici dividono il poligono in {n} triangoli uguali. Ognuno ha due lati r e al centro l’angolo 360° / {n} = {phi}.',
    'geo.trig-general.area.step.ngon-one': 'Area di un triangolo: {chain}.',
    'geo.trig-general.area.step.ngon-all': 'Il poligono intero: {chain}.',
    'geo.trig-general.area.hint.height': 'L’altezza relativa al lato a è b · sin γ.',
    'geo.trig-general.area.hint.formula':
      'A = ½ · a · b · sin γ, con l’angolo compreso tra i due lati.',
    'geo.trig-general.area.hint.two-angles':
      'A un valore del seno corrispondono un angolo acuto e uno ottuso.',
    'geo.trig-general.area.hint.para': 'Un parallelogramma è formato da due triangoli uguali.',
    'geo.trig-general.area.hint.sss': 'Calcola prima un angolo con il teorema del coseno.',
    'geo.trig-general.area.hint.ngon':
      'Dividi il poligono in triangoli uguali a partire dal centro.',
    'geo.trig-general.area.feedback.no-half':
      'Questa è l’area di un parallelogramma. Un triangolo ne è la metà: A = ½ · a · b · sin γ.',
    'geo.trig-general.area.feedback.cos':
      'L’altezza è b per il seno dell’angolo, non il coseno: nel triangolo rettangolo con ipotenusa b è opposta all’angolo.',
    'geo.trig-general.area.feedback.no-half-ngon':
      'Questo è il doppio. Ogni triangolo parziale ha l’area ½ · r · r · sin(360° / n): il ½ ci vuole.',
    'geo.trig-general.area.feedback.acute-only':
      'sin⁻¹ dà l’angolo acuto. Lo stesso seno appartiene anche a 180° meno questo angolo, e qui γ è ottuso.',
    'geo.trig-general.lesson.practice': 'Ora tocca a te.',
    'geo.trig-general.lesson.uc.point':
      'Metti un angolo φ al centro di una circonferenza di raggio 1. Il punto P sulla circonferenza ha le coordinate (cos φ | sin φ). Fino a 90° è il triangolo rettangolo con ipotenusa 1.',
    'geo.trig-general.lesson.uc.beyond':
      'Ruota oltre 90°: P si sposta a sinistra, il coseno diventa negativo, il seno resta positivo. P a 140° è l’immagine riflessa di Q a 40°: sin 140° = sin 40° e cos 140° = −cos 40°.',
    'geo.trig-general.lesson.uc.signs':
      'Il segno lo dice il quadrante. I: sin e cos positivi. II: sin positivo, cos negativo. III: entrambi negativi. IV: sin negativo, cos positivo. Il valore assoluto lo dà l’angolo di riferimento tra 0° e 90°.',
    'geo.trig-general.lesson.sine.height':
      'Disegna l’altezza h da C. Divide il triangolo in due triangoli rettangoli. A sinistra h = b · sin α, a destra h = a · sin β. Quindi b · sin α = a · sin β.',
    'geo.trig-general.lesson.sine.pairs':
      'Dividendo si ottiene il teorema dei seni: a / sin α = b / sin β = c / sin γ. Ogni lato va con il suo angolo opposto. Ti serve una coppia che conosci per intero e una parte della seconda coppia.',
    'geo.trig-general.lesson.sine.two-angles':
      'Nel triangolo gli angoli sono tra 0° e 180°. Lì ogni valore del seno appartiene a due angoli, φ e 180° − φ. La calcolatrice mostra solo quello acuto.',
    'geo.trig-general.lesson.sine.circle':
      'Sono dati b, α e il lato a opposto ad α. Disegna attorno a C una circonferenza di raggio a. Se a è più corto di b, interseca due volte il lato dell’angolo α, in B₁ e in B₂: due triangoli.',
    'geo.trig-general.lesson.sine.test':
      'Ecco come verificare: calcola sin β. Maggiore di 1: nessun triangolo. Uguale a 1: un triangolo rettangolo. Altrimenti ci sono β₁ e β₂ = 180° − β₁. Se α + β₂ è minore di 180°, ci sono due triangoli, altrimenti uno.',
    'geo.trig-general.lesson.cos.closed':
      'A 90° vale c² = a² + b², è Pitagora. Se chiudi l’angolo a 60°, c diventa più corto: con a = 8 e b = 5 è c = 7, non 9,43.',
    'geo.trig-general.lesson.cos.opened':
      'Se apri l’angolo a 120°, c diventa più lungo che a 90°: circa 11,36.',
    'geo.trig-general.lesson.cos.rule':
      'La correzione è − 2ab · cos γ: c² = a² + b² − 2ab · cos γ. Con γ acuto cos γ è positivo e c diventa più corto. Con γ ottuso cos γ è negativo e la correzione si aggiunge.',
    'geo.trig-general.lesson.cos.split':
      'Disegna l’altezza h da B sul lato b. Divide b in due pezzi: a · cos γ verso C e b − a · cos γ verso A.',
    'geo.trig-general.lesson.cos.derive':
      'Pitagora a destra: h² = a² − (a · cos γ)². Pitagora a sinistra: c² = h² + (b − a · cos γ)². Sostituisci h² e sviluppa: c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.lesson.cos.angle':
      'Per un angolo risolvi rispetto al coseno: cos γ = (a² + b² − c²) / (2ab). Se il valore è negativo, γ è ottuso. cos⁻¹ lo indica correttamente.',
    'geo.trig-general.lesson.cos.which':
      'Quale teorema? Tre lati, o due lati con l’angolo compreso: teorema del coseno. Una coppia completa di lato e angolo opposto: teorema dei seni. Due angoli: prima la somma degli angoli.',
    'geo.trig-general.lesson.area.height':
      'Prendi a come base. L’altezza relativa è h = b · sin γ. Quindi l’area è A = ½ · a · b · sin γ, con l’angolo compreso tra i due lati.',
    'geo.trig-general.lesson.area.obtuse':
      'Se γ è ottuso, l’altezza cade all’esterno del triangolo. La formula vale lo stesso, perché sin γ = sin(180° − γ).',
    'geo.trig-general.summary.h-circle': 'La circonferenza goniometrica',
    'geo.trig-general.summary.circle':
      'Un punto P all’angolo φ sulla circonferenza di raggio 1 ha le coordinate (cos φ | sin φ).',
    'geo.trig-general.summary.mirror':
      'Riflessione rispetto all’asse y: stesso seno, coseno con il segno opposto.',
    'geo.trig-general.summary.signs':
      'Segni secondo il quadrante: a destra cos è positivo, in alto sin è positivo. Nel triangolo sin è sempre positivo, cos solo con angoli acuti.',
    'geo.trig-general.summary.h-sine': 'Il teorema dei seni',
    'geo.trig-general.summary.sine':
      'Ogni lato va con il suo angolo opposto. Ti serve una coppia conosciuta per intero.',
    'geo.trig-general.summary.ambiguous':
      'Caso ambiguo: sono dati a, b e α. Se a è più corto di b, ci sono due triangoli, uno o nessuno. Controlla sin β e α + β₂ < 180°.',
    'geo.trig-general.summary.h-cosine': 'Il teorema del coseno',
    'geo.trig-general.summary.cosine':
      'Pitagora con una correzione. A sinistra c’è il lato opposto all’angolo a destra. Un coseno negativo significa: angolo ottuso.',
    'geo.trig-general.summary.which':
      'Tre lati, o due lati con l’angolo compreso: teorema del coseno. Altrimenti somma degli angoli e teorema dei seni.',
    'geo.trig-general.summary.h-area': 'L’area del triangolo',
    'geo.trig-general.summary.area': 'L’altezza relativa ad a è b · sin γ.',
    'geo.trig-general.summary.area-rule': 'Due lati e l’angolo compreso danno l’area:',
    'geo.trig-general.word.unit-circle': 'circonferenza goniometrica',
    'geo.trig-general.word.unit-circle.meaning':
      'Circonferenza di raggio 1 con centro nell’origine.',
    'geo.trig-general.word.quadrant': 'quadrante',
    'geo.trig-general.word.quadrant.meaning':
      'Uno dei quattro quarti del sistema di coordinate, da I a IV in senso antiorario.',
    'geo.trig-general.word.sine-rule': 'teorema dei seni',
    'geo.trig-general.word.sine-rule.meaning': 'a / sin α = b / sin β = c / sin γ.',
    'geo.trig-general.word.cosine-rule': 'teorema del coseno',
    'geo.trig-general.word.cosine-rule.meaning': 'c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.word.included': 'angolo compreso',
    'geo.trig-general.word.included.meaning': 'L’angolo tra due lati dati.',
    'geo.trig-general.word.ambiguous': 'caso ambiguo',
    'geo.trig-general.word.ambiguous.meaning':
      'Due lati e un angolo opposto, a cui possono corrispondere due triangoli.',
    'geo.trig-general.use.hikers.who': 'Due gruppi di escursionisti a un bivio',
    'geo.trig-general.use.hikers':
      'Due sentieri di 3,2 km e 4,5 km partono da una capanna con un angolo di 48°. Quanto distano le loro estremità? Il teorema del coseno dà circa 3,35 km in linea d’aria.',
    'geo.trig-general.use.garden.who': 'Una famiglia compra un pezzo di terreno per il giardino',
    'geo.trig-general.use.garden':
      'Il terreno triangolare ha due lati di 24 m e 31 m che si incontrano a 72°. La sua area è ½ · 24 · 31 · sin 72°, circa 353,8 m².',
    'geo.trig-general.use.survey.who': 'Una geomatica AFC',
    'geo.trig-general.use.survey':
      'Un punto si trova al di là di un fiume. Lei traccia una base di 50 m e misura alle sue estremità gli angoli 62° e 71°. Con la somma degli angoli e il teorema dei seni il punto dista circa 60,4 m dall’estremità più vicina.',
    'geo.trig-general.use.brace.who': 'Un metalcostruttore AFC',
    'geo.trig-general.use.brace':
      'Due bracci di un telaio, lunghi 1,2 m e 0,8 m, formano un angolo di 110°. Secondo il teorema del coseno il puntone obliquo tra le loro estremità è lungo circa 1,65 m.',
    'geo.trig-general.use.sailing.who': 'Un’istruttrice di vela',
    'geo.trig-general.use.sailing':
      'Una barca naviga per 2 km, vira di 35° e naviga ancora per 1,5 km. Tra i due tratti c’è un angolo di 145°. Ora è a circa 3,34 km dalla partenza.',
  },
  en: {
    'geo.trig-general.unit.cm2': 'cm²',
    'geo.trig-general.unit.cm2.spoken': 'square centimetres',
    'geo.trig-general.squared': 'squared',
    'geo.trig-general.root': 'the square root of',
    'geo.trig-general.no-calculator': 'Work exactly, without a calculator.',
    'geo.trig-general.uc.prompt.sign': 'Is {fn} positive, negative or zero?',
    'geo.trig-general.uc.sign.pos': 'positive',
    'geo.trig-general.uc.sign.neg': 'negative',
    'geo.trig-general.uc.sign.zero': 'zero',
    'geo.trig-general.uc.prompt.point':
      'The point P lies on the unit circle at the angle {phi}. What are the coordinates of P?',
    'geo.trig-general.uc.point-spoken': 'P with x equal to {x} and y equal to {y}',
    'geo.trig-general.uc.prompt.exact': 'Give the exact value of {fn}, without a calculator.',
    'geo.trig-general.uc.prompt.reference': 'Find the angle x between 0° and 90° with {eq}.',
    'geo.trig-general.uc.prompt.both':
      'Find both angles φ from 0° to 360° with {eq}. Give the smaller one first.',
    'geo.trig-general.uc.prompt.calc':
      '{eq} has two solutions φ from 0° to 360°. Give the larger one.',
    'geo.trig-general.uc.and-unit': '° and',
    'geo.trig-general.uc.quadrant': 'quadrant {q}',
    'geo.trig-general.uc.step.where': 'At {phi}, P lies in {q}.',
    'geo.trig-general.uc.step.on-axis': 'At {phi}, P lies on an axis.',
    'geo.trig-general.uc.step.meaning.sin':
      'The sine is the y-coordinate of P: positive above the x-axis, negative below it.',
    'geo.trig-general.uc.step.meaning.cos':
      'The cosine is the x-coordinate of P: positive to the right of the y-axis, negative to the left.',
    'geo.trig-general.uc.step.meaning.tan':
      'The tangent is sin φ divided by cos φ: positive when both have the same sign, negative otherwise.',
    'geo.trig-general.uc.step.sign-result': 'So {fn} is {sign}.',
    'geo.trig-general.uc.step.coordinates':
      'On the unit circle P has the coordinates (cos φ | sin φ): first across, then up or down.',
    'geo.trig-general.uc.step.ref.q2': 'Mirror P in the y-axis. The reference angle is {eq}.',
    'geo.trig-general.uc.step.ref.q3': 'Turn P back by 180°. The reference angle is {eq}.',
    'geo.trig-general.uc.step.ref.q4': 'Mirror P in the x-axis. The reference angle is {eq}.',
    'geo.trig-general.uc.step.ref-values': 'At the reference angle, {cos} and {sin}.',
    'geo.trig-general.uc.step.signs': 'In {q} the x-coordinate is {x} and the y-coordinate is {y}.',
    'geo.trig-general.uc.step.point-result': 'So the point is {p}.',
    'geo.trig-general.uc.step.exact-ref':
      'Apart from the sign, the value is the same as at the reference angle: {eq}.',
    'geo.trig-general.uc.step.exact-result': 'In {q} the value is {sign}: {eq}.',
    'geo.trig-general.uc.step.reference-result': 'The {fn} is {sign} there. So {eq}.',
    'geo.trig-general.uc.step.both-ref': 'Apart from the sign, {eq}. The reference angle is {ref}.',
    'geo.trig-general.uc.step.both-where.sin.pos':
      'The sine is positive where P lies above the x-axis: in quadrants I and II.',
    'geo.trig-general.uc.step.both-where.sin.neg':
      'The sine is negative where P lies below the x-axis: in quadrants III and IV.',
    'geo.trig-general.uc.step.both-where.cos.pos':
      'The cosine is positive where P lies to the right of the y-axis: in quadrants I and IV.',
    'geo.trig-general.uc.step.both-where.cos.neg':
      'The cosine is negative where P lies to the left of the y-axis: in quadrants II and III.',
    'geo.trig-general.uc.step.both-result': 'In these quadrants lie the two angles {p} and {q}.',
    'geo.trig-general.uc.step.calc-first': 'The calculator gives one angle: {eq}.',
    'geo.trig-general.uc.step.calc-mirror.sin':
      'Mirroring in the y-axis gives the second one, with the same sine: {eq}.',
    'geo.trig-general.uc.step.calc-mirror.cos':
      'Mirroring in the x-axis gives the second one, with the same cosine: {eq}.',
    'geo.trig-general.uc.step.calc-result': 'The larger solution is {phi}.',
    'geo.trig-general.uc.hint.where':
      'Draw the point P on the unit circle. Which quadrant is it in?',
    'geo.trig-general.uc.hint.coordinates':
      'P has the coordinates (cos φ | sin φ): the x-coordinate is the cosine, the y-coordinate the sine.',
    'geo.trig-general.uc.hint.reference':
      'Find the reference angle between 0° and 90°: mirror P in an axis.',
    'geo.trig-general.uc.hint.sign':
      'The sign comes from the quadrant, not from the reference angle.',
    'geo.trig-general.uc.hint.both': 'Two points on the circle belong to one value.',
    'geo.trig-general.uc.hint.mirror.sin':
      'The same sine means the same height: mirror in the y-axis, so φ and 180° − φ.',
    'geo.trig-general.uc.hint.mirror.cos':
      'The same cosine means the same distance across: mirror in the x-axis, so φ and 360° − φ.',
    'geo.trig-general.uc.feedback.sin-cos-swapped':
      'Sine and cosine are swapped. The x-coordinate is the cosine, the y-coordinate the sine: first across, then up or down.',
    'geo.trig-general.uc.feedback.sign-lost':
      'The size is right, the sign is missing. Where is P? Left of the y-axis the cosine is negative, below the x-axis the sine.',
    'geo.trig-general.uc.feedback.minus-90':
      'The reference angle is not φ − 90°. Mirror P in the y-axis: the reference angle is 180° − φ.',
    'geo.trig-general.uc.feedback.wrong-mirror.sin':
      'At 360° − φ, P lies on the other side of the x-axis: the sine changes sign. 180° − φ, the mirror image in the y-axis, has the same sine.',
    'geo.trig-general.uc.feedback.wrong-mirror.cos':
      'At 180° − φ, P lies on the other side of the y-axis: the cosine changes sign. 360° − φ, the mirror image in the x-axis, has the same cosine.',
    'geo.trig-general.sine.prompt.side': 'Triangle ABC has {g1}, {g2} and {g3}. Find {x}.',
    'geo.trig-general.sine.prompt.angle': 'Triangle ABC has {g1}, {g2} and {g3}. Find the angle β.',
    'geo.trig-general.sine.prompt.ambiguous':
      'Triangle ABC has {g1}, {g2} and {g3}. Two triangles fit these data.',
    'geo.trig-general.sine.prompt.beta-obtuse':
      'In the triangle you want, β is obtuse, as in the picture. Find β.',
    'geo.trig-general.sine.prompt.beta-acute':
      'In the triangle you want, β is acute, as in the picture. Find β.',
    'geo.trig-general.sine.prompt.count':
      'Given {g1}, {g2} and {g3}. How many triangles ABC are there?',
    'geo.trig-general.sine.step.pair-pair':
      'The side a faces the angle α: you know this pair completely.',
    'geo.trig-general.sine.step.pair-unpaired':
      'The side c faces the angle γ. You do not know it yet.',
    'geo.trig-general.sine.step.angle-sum': 'The angle sum gives it: {chain}.',
    'geo.trig-general.sine.step.rule': 'The sine rule with the known pair: {rule}.',
    'geo.trig-general.sine.step.solve': 'Solve for the side you want: {chain}.',
    'geo.trig-general.sine.step.check-side':
      'Rounded, {res}. Check: the larger angle faces the longer side.',
    'geo.trig-general.sine.step.exact-values': 'The exact values are {v1} and {v2}.',
    'geo.trig-general.sine.step.ssw-given':
      'Two sides are given and an angle that is not between them. You know the pair a and α completely.',
    'geo.trig-general.sine.step.ssw-rule': 'The sine rule: {rule}.',
    'geo.trig-general.sine.step.ssw-sin': 'Solved for sin β: {chain}.',
    'geo.trig-general.sine.step.ssw-inverse': 'The calculator gives the acute angle: {chain}.',
    'geo.trig-general.sine.step.unique':
      'The obtuse angle {other} has the same sine. Together with α = {alpha} that would make 180° or more. There is only one triangle.',
    'geo.trig-general.sine.step.check-angle':
      'So β ≈ {beta}. Check: about {gamma} is left for γ, and the larger angle faces the longer side.',
    'geo.trig-general.sine.step.second':
      'The obtuse angle {chain} has the same sine. It fits too, because α + β₂ is less than 180°.',
    'geo.trig-general.sine.step.ambiguous-result.obtuse':
      'You want the triangle with an obtuse β: β ≈ {beta}.',
    'geo.trig-general.sine.step.ambiguous-result.acute':
      'You want the triangle with an acute β: β ≈ {beta}.',
    'geo.trig-general.sine.step.count-try': 'Try to find β with the sine rule.',
    'geo.trig-general.sine.step.count-none':
      'A sine is never greater than 1. There is no such triangle: the side a is too short to reach the other side.',
    'geo.trig-general.sine.step.count-right':
      'sin β = 1 gives exactly one angle, β = 90°. There is exactly one triangle, a right-angled one.',
    'geo.trig-general.sine.step.count-one':
      'The obtuse angle {b2} does not fit: with α = {alpha} the sum would be 180° or more. There is exactly one triangle.',
    'geo.trig-general.sine.step.count-two':
      'Both angles fit, {b1} and {b2}: α = {alpha} and {b2} also add up to less than 180°. There are two triangles.',
    'geo.trig-general.sine.hint.pair':
      'Look for a pair of a side and the angle opposite that you know completely.',
    'geo.trig-general.sine.hint.rule': 'The sine rule: a / sin α = b / sin β = c / sin γ.',
    'geo.trig-general.sine.hint.two-angles':
      'Two angles belong to one sine value, β and 180° − β. Do both fit into the triangle?',
    'geo.trig-general.sine.hint.count':
      'Work out sin β. Is the value greater than 1, equal to 1 or smaller?',
    'geo.trig-general.sine.feedback.inverted':
      'Sides and sines are crossed over. In the sine rule each side stands over the sine of its opposite angle. Check: the larger angle faces the longer side.',
    'geo.trig-general.sine.feedback.angles-proportional':
      'The sides are not in the ratio of the angles but of their sines. Use sin α and sin β, not α and β.',
    'geo.trig-general.sine.feedback.unpaired':
      'The side c belongs to the angle γ opposite it, not to β. Find γ with the angle sum first.',
    'geo.trig-general.sine.feedback.acute-only':
      'sin⁻¹ always gives the acute angle. Here β is obtuse: take 180° minus that angle.',
    'geo.trig-general.sine.feedback.second-unchecked':
      'The sine does belong to two angles, but the obtuse one does not fit here: α + β₂ is 180° or more. Check the angle sum.',
    'geo.trig-general.sine.feedback.always-one':
      'Here a triangle is not always unique. Draw a circle of radius a around C: it can cut the other side twice, once or not at all. Work out sin β.',
    'geo.trig-general.cos.prompt.side': 'Triangle ABC has {g1}, {g2} and {g3}. Find the side c.',
    'geo.trig-general.cos.prompt.angle':
      'A triangle ABC has the sides {g1}, {g2} and {g3}. Find the angle γ.',
    'geo.trig-general.cos.prompt.which':
      'Triangle ABC has {g1}, {g2} and {g3} given. You want {x}. What is the simplest first step?',
    'geo.trig-general.cos.which.sine': 'sine rule',
    'geo.trig-general.cos.which.cosine': 'cosine rule',
    'geo.trig-general.cos.which.angle-sum': 'angle sum',
    'geo.trig-general.cos.which.pythagoras': 'Pythagoras’ theorem',
    'geo.trig-general.cos.prompt.two-step':
      'Triangle ABC has {g1}, {g2} and {g3}. Find the angle α. Keep working with unrounded intermediate results.',
    'geo.trig-general.cos.step.rule':
      'The cosine rule, with the side opposite the angle on the left: {rule}.',
    'geo.trig-general.cos.step.insert': 'Put in the numbers: {chain}.',
    'geo.trig-general.cos.step.root': 'Take the square root: {chain}.',
    'geo.trig-general.cos.step.check-acute':
      'Check: γ is acute, so c = {c} is shorter than with a right angle ({p}).',
    'geo.trig-general.cos.step.check-obtuse':
      'Check: γ is obtuse, so c = {c} is longer than with a right angle ({p}).',
    'geo.trig-general.cos.step.facing':
      'The angle γ faces the side c: c goes on the left of the cosine rule.',
    'geo.trig-general.cos.step.largest': 'The largest angle faces the longest side c.',
    'geo.trig-general.cos.step.solve-cos': 'Solve the cosine rule for the cosine: {chain}.',
    'geo.trig-general.cos.step.sign-obtuse': 'The cosine is negative: the angle is obtuse.',
    'geo.trig-general.cos.step.sign-acute': 'The cosine is positive: the angle is acute.',
    'geo.trig-general.cos.step.inverse': 'With cos⁻¹: {chain}.',
    'geo.trig-general.cos.step.which.sss': 'Three sides are given (SSS).',
    'geo.trig-general.cos.step.which-result.sss':
      'Then the cosine rule gives an angle. The sine rule needs a complete pair of a side and its opposite angle, and there is none.',
    'geo.trig-general.cos.step.which.sws': 'Two sides and the angle between them are given (SAS).',
    'geo.trig-general.cos.step.which-result.sws': 'Then the cosine rule gives the third side.',
    'geo.trig-general.cos.step.which.pair':
      'Two angles and a side are given. The side a faces the angle α.',
    'geo.trig-general.cos.step.which-result.pair':
      'The pair a and α is known: the sine rule gives b directly.',
    'geo.trig-general.cos.step.which.unpaired': 'Two angles and the side c between them are given.',
    'geo.trig-general.cos.step.which-result.unpaired':
      'The angle γ opposite c is missing. First the angle sum gives γ, then the sine rule gives the side a.',
    'geo.trig-general.cos.step.which.ssw':
      'Two sides are given and an angle facing one of them (SSA).',
    'geo.trig-general.cos.step.which-result.ssw':
      'The pair a and α is known: the sine rule gives sin β.',
    'geo.trig-general.cos.step.which.right':
      'Two sides and the right angle between them are given.',
    'geo.trig-general.cos.step.which-result.right':
      'In a right-angled triangle Pythagoras’ theorem is simplest. The cosine rule gives the same, because cos 90° = 0.',
    'geo.trig-general.cos.step.two-step-plan':
      'First the third side c with the cosine rule, then the angle α.',
    'geo.trig-general.cos.step.second-angle':
      'Now you know all three sides, c ≈ {c}. The cosine rule for α: {chain}.',
    'geo.trig-general.cos.step.check-two-step':
      'So α ≈ {alpha}. Check: α faces the shorter side a and is smaller than β.',
    'geo.trig-general.cos.hint.which-side':
      'Which side faces the angle? It goes on the left of the cosine rule.',
    'geo.trig-general.cos.hint.rule': 'The cosine rule: c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.cos.hint.solve-cos': 'Solve for the cosine: cos γ = (a² + b² − c²) / (2ab).',
    'geo.trig-general.cos.hint.sort':
      'What is given: three sides, two sides and an angle, or two angles and a side?',
    'geo.trig-general.cos.hint.pair':
      'For the sine rule you need a complete pair: a side and the angle opposite it.',
    'geo.trig-general.cos.hint.two-step': 'Find the third side first.',
    'geo.trig-general.cos.feedback.plus-sign':
      'The cosine rule has a minus: c² = a² + b² − 2ab · cos γ. With an acute angle c is shorter than with a right angle, with an obtuse one longer.',
    'geo.trig-general.cos.feedback.pythagoras':
      'That is Pythagoras. It only holds for a right angle. Otherwise the correction term − 2ab · cos γ comes in.',
    'geo.trig-general.cos.feedback.no-root':
      'That is c², not yet c. Take the square root. Compare with a and b: no side is longer than the other two together.',
    'geo.trig-general.cos.feedback.left-to-right':
      'Multiplication first: work out 2ab · cos γ, then subtract it from a² + b².',
    'geo.trig-general.cos.feedback.sign-flipped-angle':
      'The numerator is a² + b² − c², with c opposite the angle. Check: the largest angle faces the longest side.',
    'geo.trig-general.cos.feedback.wrong-opposite':
      'That is the angle facing another side. On the left of the cosine rule goes the side opposite the angle you want.',
    'geo.trig-general.area.prompt.sws':
      'A triangle has the sides {g1} and {g2}. They enclose the angle {g3}. Find the area.',
    'geo.trig-general.area.prompt.back':
      'A triangle has the sides {g1} and {g2} and the area {area}. The angle γ between a and b is obtuse. Find γ.',
    'geo.trig-general.area.prompt.para':
      'A parallelogram has the sides {g1} and {g2} and the angle {g3} between them. Find the area.',
    'geo.trig-general.area.prompt.sss':
      'A triangle has the sides {g1}, {g2} and {g3}. Find its area.',
    'geo.trig-general.area.prompt.unrounded': 'Keep working with unrounded intermediate results.',
    'geo.trig-general.area.prompt.ngon':
      'A regular polygon with {n} sides has the circumradius {r}. Find its area.',
    'geo.trig-general.area.step.height':
      'The height onto the side a is h = {h}: in the right triangle with hypotenuse b it is the side opposite γ.',
    'geo.trig-general.area.step.formula': 'Area equals half the base times the height: {formula}.',
    'geo.trig-general.area.step.insert': 'Put in the numbers: {chain}.',
    'geo.trig-general.area.step.obtuse':
      'With an obtuse γ the height lies outside. The formula still holds, because sin {g} = sin {other}.',
    'geo.trig-general.area.step.exact-value': 'The exact value is {eq}.',
    'geo.trig-general.area.step.back-solve': 'Solve the area formula for sin γ: {chain}.',
    'geo.trig-general.area.step.back-acute': 'The calculator gives the acute angle: {chain}.',
    'geo.trig-general.area.step.back-obtuse':
      'The obtuse angle has the same sine: {chain}. That is the one you want.',
    'geo.trig-general.area.step.para-split':
      'A diagonal splits the parallelogram into two equal triangles. So the ½ drops out: A = a · b · sin α.',
    'geo.trig-general.area.step.sss-angle':
      'First an angle with the cosine rule: {chain}, so γ ≈ {gamma}.',
    'geo.trig-general.area.step.ngon-split':
      'The radii to the corners split the polygon into {n} equal triangles. Each has two sides r and the angle 360° / {n} = {phi} at the centre.',
    'geo.trig-general.area.step.ngon-one': 'Area of one triangle: {chain}.',
    'geo.trig-general.area.step.ngon-all': 'The whole polygon: {chain}.',
    'geo.trig-general.area.hint.height': 'The height onto the side a is b · sin γ.',
    'geo.trig-general.area.hint.formula':
      'A = ½ · a · b · sin γ, with the angle between the two sides.',
    'geo.trig-general.area.hint.two-angles':
      'An acute and an obtuse angle belong to one sine value.',
    'geo.trig-general.area.hint.para': 'A parallelogram is made of two equal triangles.',
    'geo.trig-general.area.hint.sss': 'First find an angle with the cosine rule.',
    'geo.trig-general.area.hint.ngon': 'Split the polygon into equal triangles from the centre.',
    'geo.trig-general.area.feedback.no-half':
      'That is the area of a parallelogram. A triangle is half of it: A = ½ · a · b · sin γ.',
    'geo.trig-general.area.feedback.cos':
      'The height is b times the sine of the angle, not the cosine: in the right triangle with hypotenuse b it lies opposite the angle.',
    'geo.trig-general.area.feedback.no-half-ngon':
      'That is twice as much. Each small triangle has the area ½ · r · r · sin(360° / n): the ½ belongs in it.',
    'geo.trig-general.area.feedback.acute-only':
      'sin⁻¹ gives the acute angle. The same sine also belongs to 180° minus that angle, and here γ is obtuse.',
    'geo.trig-general.lesson.practice': 'Your turn.',
    'geo.trig-general.lesson.uc.point':
      'Put an angle φ at the centre of a circle with radius 1. The point P on the circle has the coordinates (cos φ | sin φ). Up to 90° this is the right triangle with hypotenuse 1.',
    'geo.trig-general.lesson.uc.beyond':
      'Turn further than 90°: P moves to the left, the cosine turns negative, the sine stays positive. P at 140° is the mirror image of Q at 40°: sin 140° = sin 40° and cos 140° = −cos 40°.',
    'geo.trig-general.lesson.uc.signs':
      'The quadrant tells the sign. I: sin and cos positive. II: sin positive, cos negative. III: both negative. IV: sin negative, cos positive. The reference angle between 0° and 90° gives the size.',
    'geo.trig-general.lesson.sine.height':
      'Draw the height h from C. It splits the triangle into two right triangles. On the left h = b · sin α, on the right h = a · sin β. So b · sin α = a · sin β.',
    'geo.trig-general.lesson.sine.pairs':
      'Dividing gives the sine rule: a / sin α = b / sin β = c / sin γ. Each side goes with its opposite angle. You need one pair you know completely and one part of a second pair.',
    'geo.trig-general.lesson.sine.two-angles':
      'In a triangle the angles lie between 0° and 180°. There every sine value belongs to two angles, φ and 180° − φ. The calculator only shows the acute one.',
    'geo.trig-general.lesson.sine.circle':
      'Given b, α and the side a opposite α. Draw a circle of radius a around C. If a is shorter than b, it cuts the arm of α twice, at B₁ and B₂: two triangles.',
    'geo.trig-general.lesson.sine.test':
      'How to check: work out sin β. Greater than 1: no triangle. Equal to 1: one right-angled triangle. Otherwise there are β₁ and β₂ = 180° − β₁. If α + β₂ is less than 180°, there are two triangles, otherwise one.',
    'geo.trig-general.lesson.cos.closed':
      'At 90°, c² = a² + b², that is Pythagoras. Close the angle to 60° and c gets shorter: with a = 8 and b = 5, c = 7, not 9.43.',
    'geo.trig-general.lesson.cos.opened':
      'Open the angle to 120° and c gets longer than at 90°: about 11.36.',
    'geo.trig-general.lesson.cos.rule':
      'The correction is − 2ab · cos γ: c² = a² + b² − 2ab · cos γ. With an acute γ, cos γ is positive and c gets shorter. With an obtuse γ, cos γ is negative and the correction is added.',
    'geo.trig-general.lesson.cos.split':
      'Draw the height h from B onto the side b. It splits b into two pieces: a · cos γ at C and b − a · cos γ at A.',
    'geo.trig-general.lesson.cos.derive':
      'Pythagoras on the right: h² = a² − (a · cos γ)². Pythagoras on the left: c² = h² + (b − a · cos γ)². Put in h² and multiply out: c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.lesson.cos.angle':
      'For an angle, solve for the cosine: cos γ = (a² + b² − c²) / (2ab). If the value is negative, γ is obtuse. cos⁻¹ shows this correctly.',
    'geo.trig-general.lesson.cos.which':
      'Which rule? Three sides, or two sides with the angle between them: cosine rule. A complete pair of a side and its opposite angle: sine rule. Two angles: the angle sum first.',
    'geo.trig-general.lesson.area.height':
      'Take a as the base. The height onto it is h = b · sin γ. So the area is A = ½ · a · b · sin γ, with the angle between the two sides.',
    'geo.trig-general.lesson.area.obtuse':
      'If γ is obtuse, the height lies outside the triangle. The formula is still right, because sin γ = sin(180° − γ).',
    'geo.trig-general.summary.h-circle': 'The unit circle',
    'geo.trig-general.summary.circle':
      'A point P at the angle φ on the circle with radius 1 has the coordinates (cos φ | sin φ).',
    'geo.trig-general.summary.mirror':
      'Mirroring in the y-axis: the same sine, the cosine with the other sign.',
    'geo.trig-general.summary.signs':
      'Signs by quadrant: on the right cos is positive, at the top sin is positive. In a triangle sin is always positive, cos only for acute angles.',
    'geo.trig-general.summary.h-sine': 'The sine rule',
    'geo.trig-general.summary.sine':
      'Each side goes with its opposite angle. You need a pair you know completely.',
    'geo.trig-general.summary.ambiguous':
      'The ambiguous case: a, b and α are given. If a is shorter than b, there are two, one or no triangles. Check sin β and α + β₂ < 180°.',
    'geo.trig-general.summary.h-cosine': 'The cosine rule',
    'geo.trig-general.summary.cosine':
      'Pythagoras with a correction. On the left is the side opposite the angle on the right. A negative cosine means an obtuse angle.',
    'geo.trig-general.summary.which':
      'Three sides, or two sides with the angle between them: cosine rule. Otherwise the angle sum and the sine rule.',
    'geo.trig-general.summary.h-area': 'The area of a triangle',
    'geo.trig-general.summary.area': 'The height onto a is b · sin γ.',
    'geo.trig-general.summary.area-rule': 'Two sides and the included angle give the area:',
    'geo.trig-general.word.unit-circle': 'unit circle',
    'geo.trig-general.word.unit-circle.meaning': 'The circle with radius 1 around the origin.',
    'geo.trig-general.word.quadrant': 'quadrant',
    'geo.trig-general.word.quadrant.meaning':
      'One of the four quarters of the coordinate plane, I to IV anticlockwise.',
    'geo.trig-general.word.sine-rule': 'sine rule',
    'geo.trig-general.word.sine-rule.meaning': 'a / sin α = b / sin β = c / sin γ.',
    'geo.trig-general.word.cosine-rule': 'cosine rule',
    'geo.trig-general.word.cosine-rule.meaning': 'c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.word.included': 'included angle',
    'geo.trig-general.word.included.meaning': 'The angle between two given sides.',
    'geo.trig-general.word.ambiguous': 'ambiguous case',
    'geo.trig-general.word.ambiguous.meaning':
      'Two sides and an opposite angle that two triangles can fit.',
    'geo.trig-general.use.hikers.who': 'Two groups of hikers at a fork',
    'geo.trig-general.use.hikers':
      'Two paths of 3.2 km and 4.5 km leave a hut at an angle of 48°. How far apart are their ends? The cosine rule gives about 3.35 km as the crow flies.',
    'geo.trig-general.use.garden.who': 'A family buying a garden plot',
    'geo.trig-general.use.garden':
      'The triangular plot has two sides of 24 m and 31 m that meet at 72°. Its area is ½ · 24 · 31 · sin 72°, about 353.8 m².',
    'geo.trig-general.use.survey.who': 'A geomatics technician',
    'geo.trig-general.use.survey':
      'A point lies across a river. She marks out a 50 m baseline and measures the angles 62° and 71° at its ends. With the angle sum and the sine rule, the point is about 60.4 m from the nearer end.',
    'geo.trig-general.use.brace.who': 'A metalworker',
    'geo.trig-general.use.brace':
      'Two arms of a frame, 1.2 m and 0.8 m long, stand at an angle of 110°. By the cosine rule the diagonal brace between their ends is about 1.65 m long.',
    'geo.trig-general.use.sailing.who': 'A sailing instructor',
    'geo.trig-general.use.sailing':
      'A boat sails 2 km, turns by 35° and sails another 1.5 km. The two legs make an angle of 145°. It is now about 3.34 km from the start.',
  },
  rm: {
    'geo.trig-general.unit.cm2': 'cm²',
    'geo.trig-general.unit.cm2.spoken': 'centimeters quadrats',
    'geo.trig-general.squared': 'a la potenza 2',
    'geo.trig-general.root': 'ragisch quadrata da',
    'geo.trig-general.no-calculator': 'Quinta exactamain, senza maschina da quintar.',
    'geo.trig-general.uc.prompt.sign': 'È {fn} positiv, negativ u nulla?',
    'geo.trig-general.uc.sign.pos': 'positiv',
    'geo.trig-general.uc.sign.neg': 'negativ',
    'geo.trig-general.uc.sign.zero': 'nulla',
    'geo.trig-general.uc.prompt.point':
      'Il punct P è sin il circul unitar tar l’angul {phi}. Tge coordinatas ha P?',
    'geo.trig-general.uc.point-spoken': 'P cun x egual {x} ed y egual {y}',
    'geo.trig-general.uc.prompt.exact':
      'Scriva la valur exacta da {fn}, senza maschina da quintar.',
    'geo.trig-general.uc.prompt.reference': 'Chatta l’angul x tranter 0° e 90° cun {eq}.',
    'geo.trig-general.uc.prompt.both':
      'Chatta omadus anguls φ da 0° fin 360° cun {eq}. Scriva l’emprim il pli pitschen.',
    'geo.trig-general.uc.prompt.calc':
      '{eq} ha duas soluziuns φ da 0° fin 360°. Scriva la pli gronda.',
    'geo.trig-general.uc.and-unit': '° e',
    'geo.trig-general.uc.quadrant': 'quadrant {q}',
    'geo.trig-general.uc.step.where': 'Tar {phi} è P en il {q}.',
    'geo.trig-general.uc.step.on-axis': 'Tar {phi} è P sin in’axa.',
    'geo.trig-general.uc.step.meaning.sin':
      'Il sinus è la coordinata y da P: sur l’axa x positiv, sut ella negativ.',
    'geo.trig-general.uc.step.meaning.cos':
      'Il cosinus è la coordinata x da P: a dretga da l’axa y positiv, a sanestra negativ.',
    'geo.trig-general.uc.step.meaning.tan':
      'Il tangens è sin φ tras cos φ: positiv, sch’omadus han il medem segn, uschiglio negativ.',
    'geo.trig-general.uc.step.sign-result': 'Pia è {fn} {sign}.',
    'geo.trig-general.uc.step.coordinates':
      'Sin il circul unitar ha P las coordinatas (cos φ | sin φ): l’emprim a dretga u a sanestra, lura ensi u engiu.',
    'geo.trig-general.uc.step.ref.q2':
      'Metta P en spievel sin l’axa y. L’angul da referenza è {eq}.',
    'geo.trig-general.uc.step.ref.q3': 'Volva P enavos per 180°. L’angul da referenza è {eq}.',
    'geo.trig-general.uc.step.ref.q4':
      'Metta P en spievel sin l’axa x. L’angul da referenza è {eq}.',
    'geo.trig-general.uc.step.ref-values': 'Tar l’angul da referenza vala {cos} e {sin}.',
    'geo.trig-general.uc.step.signs': 'En il {q} è x {x} ed y {y}.',
    'geo.trig-general.uc.step.point-result': 'Pia è {p}.',
    'geo.trig-general.uc.step.exact-ref':
      'Senza segn è la valur la medema sco tar l’angul da referenza: {eq}.',
    'geo.trig-general.uc.step.exact-result': 'En il {q} è il resultat {sign}: {eq}.',
    'geo.trig-general.uc.step.reference-result': 'Là è {fn} {sign}. Pia vala {eq}.',
    'geo.trig-general.uc.step.both-ref': 'Senza segn vala {eq}. L’angul da referenza è {ref}.',
    'geo.trig-general.uc.step.both-where.sin.pos':
      'Il sinus è positiv, nua che P è sur l’axa x: en ils quadrants I e II.',
    'geo.trig-general.uc.step.both-where.sin.neg':
      'Il sinus è negativ, nua che P è sut l’axa x: en ils quadrants III e IV.',
    'geo.trig-general.uc.step.both-where.cos.pos':
      'Il cosinus è positiv, nua che P è a dretga da l’axa y: en ils quadrants I e IV.',
    'geo.trig-general.uc.step.both-where.cos.neg':
      'Il cosinus è negativ, nua che P è a sanestra da l’axa y: en ils quadrants II e III.',
    'geo.trig-general.uc.step.both-result': 'En quests quadrants èn ils dus anguls {p} e {q}.',
    'geo.trig-general.uc.step.calc-first': 'La maschina da quintar dat in angul: {eq}.',
    'geo.trig-general.uc.step.calc-mirror.sin':
      'Il segund dat il spievel sin l’axa y, el ha il medem sinus: {eq}.',
    'geo.trig-general.uc.step.calc-mirror.cos':
      'Il segund dat il spievel sin l’axa x, el ha il medem cosinus: {eq}.',
    'geo.trig-general.uc.step.calc-result': 'La soluziun pli gronda è {phi}.',
    'geo.trig-general.uc.hint.where':
      'Dissegna il punct P sin il circul unitar. En tge quadrant è el?',
    'geo.trig-general.uc.hint.coordinates':
      'P ha las coordinatas (cos φ | sin φ): La coordinata x è il cosinus, la coordinata y il sinus.',
    'geo.trig-general.uc.hint.reference':
      'Tschertga l’angul da referenza tranter 0° e 90°: Metta P en spievel sin in’axa.',
    'geo.trig-general.uc.hint.sign': 'Il segn vegn dal quadrant, betg da l’angul da referenza.',
    'geo.trig-general.uc.hint.both': 'Tar ina valur tutgan dus puncts sin il circul.',
    'geo.trig-general.uc.hint.mirror.sin':
      'Il medem sinus vul dir la medema autezza: Metta en spievel sin l’axa y, pia φ e 180° − φ.',
    'geo.trig-general.uc.hint.mirror.cos':
      'Il medem cosinus vul dir tuttina lunsch a dretga u a sanestra: Metta en spievel sin l’axa x, pia φ e 360° − φ.',
    'geo.trig-general.uc.feedback.sin-cos-swapped':
      'Sinus e cosinus èn barattads. La coordinata x è il cosinus, la coordinata y il sinus: l’emprim a dretga u a sanestra, lura ensi u engiu.',
    'geo.trig-general.uc.feedback.sign-lost':
      'La valur absoluta è endretg, il segn manca. Nua è P? A sanestra da l’axa y è il cosinus negativ, sut l’axa x il sinus.',
    'geo.trig-general.uc.feedback.minus-90':
      'L’angul da referenza n’è betg φ − 90°. Metta P en spievel sin l’axa y: L’angul da referenza è 180° − φ.',
    'geo.trig-general.uc.feedback.wrong-mirror.sin':
      'Tar 360° − φ è P da l’autra vart da l’axa x: Il sinus mida il segn. Il medem sinus ha 180° − φ, il spievel sin l’axa y.',
    'geo.trig-general.uc.feedback.wrong-mirror.cos':
      'Tar 180° − φ è P da l’autra vart da l’axa y: Il cosinus mida il segn. Il medem cosinus ha 360° − φ, il spievel sin l’axa x.',
    'geo.trig-general.sine.prompt.side': 'En il triangel ABC è {g1}, {g2} e {g3}. Quinta {x}.',
    'geo.trig-general.sine.prompt.angle':
      'En il triangel ABC è {g1}, {g2} e {g3}. Quinta l’angul β.',
    'geo.trig-general.sine.prompt.ambiguous':
      'En il triangel ABC è {g1}, {g2} e {g3}. A questas datas correspundan dus triangels.',
    'geo.trig-general.sine.prompt.beta-obtuse':
      'En il triangel tschertgà è β obtus, sco en il maletg. Quinta β.',
    'geo.trig-general.sine.prompt.beta-acute':
      'En il triangel tschertgà è β acut, sco en il maletg. Quinta β.',
    'geo.trig-general.sine.prompt.count': 'Dà èn {g1}, {g2} e {g3}. Quants triangels ABC datti?',
    'geo.trig-general.sine.step.pair-pair':
      'La vart a è visavi da l’angul α: Quest pèr enconuschas ti cumplettamain.',
    'geo.trig-general.sine.step.pair-unpaired':
      'Visavi da la vart c è l’angul γ. Quel n’enconuschas ti anc betg.',
    'geo.trig-general.sine.step.angle-sum': 'La summa dals anguls al dat: {chain}.',
    'geo.trig-general.sine.step.rule': 'Sentenza dal sinus cun il pèr enconuschent: {rule}.',
    'geo.trig-general.sine.step.solve': 'Resolva tenor la vart tschertgada: {chain}.',
    'geo.trig-general.sine.step.check-side':
      'Arrundà è {res}. Controlla: Visavi da l’angul pli grond è la vart pli lunga.',
    'geo.trig-general.sine.step.exact-values': 'Las valurs exactas èn {v1} e {v2}.',
    'geo.trig-general.sine.step.ssw-given':
      'Dadas èn duas varts ed in angul che n’è betg tranter ellas. Il pèr a ed α enconuschas ti cumplettamain.',
    'geo.trig-general.sine.step.ssw-rule': 'Sentenza dal sinus: {rule}.',
    'geo.trig-general.sine.step.ssw-sin': 'Resolvì tenor sin β: {chain}.',
    'geo.trig-general.sine.step.ssw-inverse': 'La maschina da quintar dat l’angul acut: {chain}.',
    'geo.trig-general.sine.step.unique':
      'Il medem sinus ha er l’angul obtus {other}. Ensemen cun α = {alpha} dess quai dentant 180° u dapli. I dat mo in triangel.',
    'geo.trig-general.sine.step.check-angle':
      'Pia è β ≈ {beta}. Controlla: Per γ restan circa {gamma}, e visavi da l’angul pli grond è la vart pli lunga.',
    'geo.trig-general.sine.step.second':
      'Il medem sinus ha l’angul obtus {chain}. Er el va, perquai che α + β₂ è pli pitschen che 180°.',
    'geo.trig-general.sine.step.ambiguous-result.obtuse':
      'Tschertgà è il triangel cun β obtus: β ≈ {beta}.',
    'geo.trig-general.sine.step.ambiguous-result.acute':
      'Tschertgà è il triangel cun β acut: β ≈ {beta}.',
    'geo.trig-general.sine.step.count-try': 'Emprova da quintar β cun la sentenza dal sinus.',
    'geo.trig-general.sine.step.count-none':
      'In sinus n’è mai pli grond che 1. I na dat nagin tal triangel: La vart a è memia curta e na tanscha betg l’autra vart.',
    'geo.trig-general.sine.step.count-right':
      'sin β = 1 dat exactamain in angul, β = 90°. I dat exactamain in triangel, in triangel cun angul dretg.',
    'geo.trig-general.sine.step.count-one':
      'L’angul obtus {b2} na va betg: Cun α = {alpha} fiss la summa 180° u dapli. I dat exactamain in triangel.',
    'geo.trig-general.sine.step.count-two':
      'Omadus anguls van, {b1} e {b2}: Er α = {alpha} e {b2} dattan ensemen main che 180°. I dat dus triangels.',
    'geo.trig-general.sine.hint.pair':
      'Tschertga in pèr d’ina vart e da l’angul visavi che ti enconuschas cumplettamain.',
    'geo.trig-general.sine.hint.rule': 'Sentenza dal sinus: a / sin α = b / sin β = c / sin γ.',
    'geo.trig-general.sine.hint.two-angles':
      'Tar ina valur dal sinus tutgan dus anguls, β e 180° − β. Van omadus en il triangel?',
    'geo.trig-general.sine.hint.count':
      'Quinta sin β. È la valur pli gronda che 1, egual 1 u pli pitschna?',
    'geo.trig-general.sine.feedback.inverted':
      'Varts e valurs dal sinus èn en crusch. En la sentenza dal sinus stat mintga vart sur il sinus da ses angul visavi. Controlla: Visavi da l’angul pli grond è la vart pli lunga.',
    'geo.trig-general.sine.feedback.angles-proportional':
      'Las varts n’èn betg proporziunalas als anguls, mabain a las valurs dal sinus dals anguls. Prenda sin α e sin β, betg α e β.',
    'geo.trig-general.sine.feedback.unpaired':
      'La vart c tutga tar l’angul γ visavi, betg tar β. Quinta l’emprim γ cun la summa dals anguls.',
    'geo.trig-general.sine.feedback.acute-only':
      'sin⁻¹ dat adina l’angul acut. Qua è β obtus: Prenda 180° minus quest angul.',
    'geo.trig-general.sine.feedback.second-unchecked':
      'Tar il sinus tutgan bain dus anguls, ma l’obtus na va betg qua: α + β₂ è 180° u dapli. Controlla la summa dals anguls.',
    'geo.trig-general.sine.feedback.always-one':
      'Qua n’è in triangel betg adina unic. Dissegna enturn C in circul cun radius a: El po tagliar l’autra vart duas giadas, ina giada u gnanc. Quinta sin β.',
    'geo.trig-general.cos.prompt.side': 'En il triangel ABC è {g1}, {g2} e {g3}. Quinta la vart c.',
    'geo.trig-general.cos.prompt.angle':
      'In triangel ABC ha las varts {g1}, {g2} e {g3}. Quinta l’angul γ.',
    'geo.trig-general.cos.prompt.which':
      'En il triangel ABC èn dads {g1}, {g2} e {g3}. Tschertgà è {x}. Cun tge cumenzas ti il pli simpel?',
    'geo.trig-general.cos.which.sine': 'sentenza dal sinus',
    'geo.trig-general.cos.which.cosine': 'sentenza dal cosinus',
    'geo.trig-general.cos.which.angle-sum': 'summa dals anguls',
    'geo.trig-general.cos.which.pythagoras': 'sentenza da Pitagoras',
    'geo.trig-general.cos.prompt.two-step':
      'En il triangel ABC è {g1}, {g2} e {g3}. Quinta l’angul α. Quinta vinavant cun resultats intermediars betg arrundads.',
    'geo.trig-general.cos.step.rule':
      'Sentenza dal cosinus, a sanestra stat la vart visavi da l’angul: {rule}.',
    'geo.trig-general.cos.step.insert': 'Metta en: {chain}.',
    'geo.trig-general.cos.step.root': 'Prenda la ragisch: {chain}.',
    'geo.trig-general.cos.step.check-acute':
      'Controlla: γ è acut, pia è c = {c} pli curt che cun in angul dretg ({p}).',
    'geo.trig-general.cos.step.check-obtuse':
      'Controlla: γ è obtus, pia è c = {c} pli lung che cun in angul dretg ({p}).',
    'geo.trig-general.cos.step.facing':
      'L’angul γ è visavi da la vart c: c stat en la sentenza dal cosinus a sanestra.',
    'geo.trig-general.cos.step.largest': 'L’angul il pli grond è visavi da la vart la pli lunga c.',
    'geo.trig-general.cos.step.solve-cos':
      'Resolva la sentenza dal cosinus tenor il cosinus: {chain}.',
    'geo.trig-general.cos.step.sign-obtuse': 'Il cosinus è negativ: L’angul è obtus.',
    'geo.trig-general.cos.step.sign-acute': 'Il cosinus è positiv: L’angul è acut.',
    'geo.trig-general.cos.step.inverse': 'Cun cos⁻¹: {chain}.',
    'geo.trig-general.cos.step.which.sss': 'Dadas èn trais varts (SSS).',
    'geo.trig-general.cos.step.which-result.sss':
      'Lura dat la sentenza dal cosinus in angul. Per la sentenza dal sinus manca in pèr cumplet d’ina vart e ses angul visavi.',
    'geo.trig-general.cos.step.which.sws': 'Dadas èn duas varts e l’angul tranter ellas (SWS).',
    'geo.trig-general.cos.step.which-result.sws': 'Lura dat la sentenza dal cosinus la terza vart.',
    'geo.trig-general.cos.step.which.pair':
      'Dads èn dus anguls ed ina vart. La vart a è visavi da l’angul α.',
    'geo.trig-general.cos.step.which-result.pair':
      'Il pèr a ed α è enconuschent: La sentenza dal sinus dat b directamain.',
    'geo.trig-general.cos.step.which.unpaired': 'Dads èn dus anguls e la vart c tranter els.',
    'geo.trig-general.cos.step.which-result.unpaired':
      'A c manca l’angul visavi γ. L’emprim dat la summa dals anguls γ, lura la sentenza dal sinus la vart a.',
    'geo.trig-general.cos.step.which.ssw':
      'Dadas èn duas varts ed in angul visavi d’ina dad ellas (SsW).',
    'geo.trig-general.cos.step.which-result.ssw':
      'Il pèr a ed α è enconuschent: La sentenza dal sinus dat sin β.',
    'geo.trig-general.cos.step.which.right': 'Dadas èn duas varts e l’angul dretg tranter ellas.',
    'geo.trig-general.cos.step.which-result.right':
      'En il triangel cun angul dretg è la sentenza da Pitagoras il pli simpla. La sentenza dal cosinus dat il medem, perquai che cos 90° = 0.',
    'geo.trig-general.cos.step.two-step-plan':
      'L’emprim la terza vart c cun la sentenza dal cosinus, lura l’angul α.',
    'geo.trig-general.cos.step.second-angle':
      'Ussa enconuschas ti tut las trais varts, c ≈ {c}. Sentenza dal cosinus per α: {chain}.',
    'geo.trig-general.cos.step.check-two-step':
      'Pia è α ≈ {alpha}. Controlla: α è visavi da la vart pli curta a ed è pli pitschen che β.',
    'geo.trig-general.cos.hint.which-side':
      'Tge vart è visavi da l’angul? Ella stat en la sentenza dal cosinus a sanestra.',
    'geo.trig-general.cos.hint.rule': 'Sentenza dal cosinus: c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.cos.hint.solve-cos':
      'Resolva tenor il cosinus: cos γ = (a² + b² − c²) / (2ab).',
    'geo.trig-general.cos.hint.sort':
      'Tge è dà: trais varts, duas varts ed in angul, u dus anguls ed ina vart?',
    'geo.trig-general.cos.hint.pair':
      'Per la sentenza dal sinus dovras ti in pèr cumplet: ina vart e l’angul visavi.',
    'geo.trig-general.cos.hint.two-step': 'Quinta l’emprim la terza vart.',
    'geo.trig-general.cos.feedback.plus-sign':
      'En la sentenza dal cosinus stat in minus: c² = a² + b² − 2ab · cos γ. Cun in angul acut è c pli curt che cun in angul dretg, cun in obtus pli lung.',
    'geo.trig-general.cos.feedback.pythagoras':
      'Quai è Pitagoras. El vala mo cun in angul dretg. Uschiglio vegn il term da correctura − 2ab · cos γ latiers.',
    'geo.trig-general.cos.feedback.no-root':
      'Quai è c², anc betg c. Prenda anc la ragisch. Cumpareglia cun a e b: Ina vart n’è betg bler pli lunga che las duas autras ensemen.',
    'geo.trig-general.cos.feedback.left-to-right':
      'Punct avant stritg: Quinta l’emprim 2ab · cos γ, lura subtrahescha quai da a² + b².',
    'geo.trig-general.cos.feedback.sign-flipped-angle':
      'En il dumbratur stat a² + b² − c², cun c visavi da l’angul. Controlla: L’angul il pli grond è visavi da la vart la pli lunga.',
    'geo.trig-general.cos.feedback.wrong-opposite':
      'Quai è l’angul visavi d’ina autra vart. En la sentenza dal cosinus stat a sanestra la vart visavi da l’angul tschertgà.',
    'geo.trig-general.area.prompt.sws':
      'In triangel ha las varts {g1} e {g2}. Ellas serran en l’angul {g3}. Quinta la surfatscha.',
    'geo.trig-general.area.prompt.back':
      'In triangel ha las varts {g1} e {g2} e la surfatscha {area}. L’angul γ tranter a e b è obtus. Quinta γ.',
    'geo.trig-general.area.prompt.para':
      'In parallelogram ha las varts {g1} e {g2} e tranter ellas l’angul {g3}. Quinta la surfatscha.',
    'geo.trig-general.area.prompt.sss':
      'In triangel ha las varts {g1}, {g2} e {g3}. Quinta sia surfatscha.',
    'geo.trig-general.area.prompt.unrounded':
      'Quinta vinavant cun resultats intermediars betg arrundads.',
    'geo.trig-general.area.prompt.ngon':
      'In poligon regular cun {n} varts ha il radius dal circul circumscrit {r}. Quinta sia surfatscha.',
    'geo.trig-general.area.step.height':
      'L’autezza sin la vart a è h = {h}: En il triangel cun angul dretg cun l’ipotenusa b è ella la catheta opposta da γ.',
    'geo.trig-general.area.step.formula': 'Surfatscha egual mesa basa giada autezza: {formula}.',
    'geo.trig-general.area.step.insert': 'Metta en: {chain}.',
    'geo.trig-general.area.step.obtuse':
      'Cun γ obtus è l’autezza ordaifer. La formla vala tuttina, perquai che sin {g} = sin {other}.',
    'geo.trig-general.area.step.exact-value': 'La valur exacta è {eq}.',
    'geo.trig-general.area.step.back-solve':
      'Resolva la formla da la surfatscha tenor sin γ: {chain}.',
    'geo.trig-general.area.step.back-acute': 'La maschina da quintar dat l’angul acut: {chain}.',
    'geo.trig-general.area.step.back-obtuse':
      'Il medem sinus ha l’angul obtus: {chain}. Quel è tschertgà.',
    'geo.trig-general.area.step.para-split':
      'Ina diagonala parta il parallelogram en dus triangels eguals. Perquai croda il ½ davent: A = a · b · sin α.',
    'geo.trig-general.area.step.sss-angle':
      'L’emprim in angul cun la sentenza dal cosinus: {chain}, pia γ ≈ {gamma}.',
    'geo.trig-general.area.step.ngon-split':
      'Ils radius vers ils pizs partan il poligon en {n} triangels eguals. Mintgin ha duas varts r ed en il center l’angul 360° / {n} = {phi}.',
    'geo.trig-general.area.step.ngon-one': 'Surfatscha d’in triangel: {chain}.',
    'geo.trig-general.area.step.ngon-all': 'L’entir poligon: {chain}.',
    'geo.trig-general.area.hint.height': 'L’autezza sin la vart a è b · sin γ.',
    'geo.trig-general.area.hint.formula':
      'A = ½ · a · b · sin γ, cun l’angul tranter las duas varts.',
    'geo.trig-general.area.hint.two-angles':
      'Tar ina valur dal sinus tutgan in angul acut ed in obtus.',
    'geo.trig-general.area.hint.para': 'In parallelogram è fatg da dus triangels eguals.',
    'geo.trig-general.area.hint.sss': 'Quinta l’emprim in angul cun la sentenza dal cosinus.',
    'geo.trig-general.area.hint.ngon': 'Parta il poligon a partir dal center en triangels eguals.',
    'geo.trig-general.area.feedback.no-half':
      'Quai è la surfatscha d’in parallelogram. In triangel è la mesadad: A = ½ · a · b · sin γ.',
    'geo.trig-general.area.feedback.cos':
      'L’autezza è b giada il sinus da l’angul, betg il cosinus: En il triangel cun angul dretg cun l’ipotenusa b è ella visavi da l’angul.',
    'geo.trig-general.area.feedback.no-half-ngon':
      'Quai è il dubel. Mintga triangel parzial ha la surfatscha ½ · r · r · sin(360° / n): Il ½ tutga latiers.',
    'geo.trig-general.area.feedback.acute-only':
      'sin⁻¹ dat l’angul acut. Il medem sinus tutga er tar 180° minus quest angul, e qua è γ obtus.',
    'geo.trig-general.lesson.practice': 'Ussa ti.',
    'geo.trig-general.lesson.uc.point':
      'Metta in angul φ en il center d’in circul cun radius 1. Il punct P sin il circul ha las coordinatas (cos φ | sin φ). Fin 90° è quai il triangel cun angul dretg cun l’ipotenusa 1.',
    'geo.trig-general.lesson.uc.beyond':
      'Volva vinavant che 90°: P va a sanestra, il cosinus daventa negativ, il sinus resta positiv. P tar 140° è il spievel da Q tar 40°: sin 140° = sin 40° e cos 140° = −cos 40°.',
    'geo.trig-general.lesson.uc.signs':
      'Il segn mussa il quadrant. I: sin e cos positivs. II: sin positiv, cos negativ. III: omadus negativs. IV: sin negativ, cos positiv. La valur absoluta dat l’angul da referenza tranter 0° e 90°.',
    'geo.trig-general.lesson.sine.height':
      'Dissegna l’autezza h a partir da C. Ella parta il triangel en dus triangels cun angul dretg. A sanestra è h = b · sin α, a dretga è h = a · sin β. Pia b · sin α = a · sin β.',
    'geo.trig-general.lesson.sine.pairs':
      'Dividì dat quai la sentenza dal sinus: a / sin α = b / sin β = c / sin γ. Mintga vart stat cun ses angul visavi. Ti dovras in pèr che ti enconuschas cumplettamain ed ina part dal segund pèr.',
    'geo.trig-general.lesson.sine.two-angles':
      'En il triangel èn ils anguls tranter 0° e 180°. Là tutga mintga valur dal sinus tar dus anguls, φ e 180° − φ. La maschina da quintar mussa mo l’acut.',
    'geo.trig-general.lesson.sine.circle':
      'Dads èn b, α e la vart a visavi da α. Dissegna enturn C in circul cun radius a. Sche a è pli curta che b, taglia el il bratsch da l’angul α duas giadas, en B₁ ed en B₂: dus triangels.',
    'geo.trig-general.lesson.sine.test':
      'Uschia controllas ti: Quinta sin β. Pli grond che 1: nagin triangel. Egual 1: in triangel cun angul dretg. Uschiglio datti β₁ e β₂ = 180° − β₁. Sche α + β₂ è pli pitschen che 180°, datti dus triangels, uschiglio in.',
    'geo.trig-general.lesson.cos.closed':
      'Tar 90° vala c² = a² + b², quai è Pitagoras. Sche ti serras l’angul sin 60°, daventa c pli curt: Cun a = 8 e b = 5 è c = 7, betg 9.43.',
    'geo.trig-general.lesson.cos.opened':
      'Sche ti avras l’angul sin 120°, daventa c pli lung che tar 90°: circa 11.36.',
    'geo.trig-general.lesson.cos.rule':
      'La correctura è − 2ab · cos γ: c² = a² + b² − 2ab · cos γ. Cun γ acut è cos γ positiv e c daventa pli curt. Cun γ obtus è cos γ negativ e la correctura vegn latiers.',
    'geo.trig-general.lesson.cos.split':
      'Dissegna l’autezza h a partir da B sin la vart b. Ella parta b en dus tocs: a · cos γ tar C e b − a · cos γ tar A.',
    'geo.trig-general.lesson.cos.derive':
      'Pitagoras a dretga: h² = a² − (a · cos γ)². Pitagoras a sanestra: c² = h² + (b − a · cos γ)². Metta en h² e multiplitgescha ora: c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.lesson.cos.angle':
      'Per in angul resolvas ti tenor il cosinus: cos γ = (a² + b² − c²) / (2ab). Sche la valur è negativa, è γ obtus. cos⁻¹ mussa quai endretg.',
    'geo.trig-general.lesson.cos.which':
      'Tge sentenza? Trais varts u duas varts cun l’angul tranter ellas: sentenza dal cosinus. In pèr cumplet d’ina vart e ses angul visavi: sentenza dal sinus. Dus anguls: l’emprim la summa dals anguls.',
    'geo.trig-general.lesson.area.height':
      'Prenda a sco basa. L’autezza sin ella è h = b · sin γ. Pia è la surfatscha A = ½ · a · b · sin γ, cun l’angul tranter las duas varts.',
    'geo.trig-general.lesson.area.obtuse':
      'Sche γ è obtus, è l’autezza ordaifer il triangel. La formla è tuttina endretg, perquai che sin γ = sin(180° − γ).',
    'geo.trig-general.summary.h-circle': 'Il circul unitar',
    'geo.trig-general.summary.circle':
      'In punct P tar l’angul φ sin il circul cun radius 1 ha las coordinatas (cos φ | sin φ).',
    'geo.trig-general.summary.mirror':
      'Spievel sin l’axa y: il medem sinus, il cosinus cun l’auter segn.',
    'geo.trig-general.summary.signs':
      'Segns tenor quadrant: A dretga è cos positiv, sura è sin positiv. En il triangel è sin adina positiv, cos mo tar anguls acuts.',
    'geo.trig-general.summary.h-sine': 'La sentenza dal sinus',
    'geo.trig-general.summary.sine':
      'Mintga vart stat cun ses angul visavi. Ti dovras in pèr cumplettamain enconuschent.',
    'geo.trig-general.summary.ambiguous':
      'Cas ambivalent: Dads èn a, b ed α. Sche a è pli curta che b, datti dus triangels, in u nagin. Controlla sin β ed α + β₂ < 180°.',
    'geo.trig-general.summary.h-cosine': 'La sentenza dal cosinus',
    'geo.trig-general.summary.cosine':
      'Pitagoras cun correctura. A sanestra stat la vart visavi da l’angul a dretga. In cosinus negativ vul dir: angul obtus.',
    'geo.trig-general.summary.which':
      'Trais varts u duas varts cun l’angul tranter ellas: sentenza dal cosinus. Uschiglio summa dals anguls e sentenza dal sinus.',
    'geo.trig-general.summary.h-area': 'La surfatscha dal triangel',
    'geo.trig-general.summary.area': 'L’autezza sin a è b · sin γ.',
    'geo.trig-general.summary.area-rule':
      'Duas varts e l’angul tranter ellas dattan la surfatscha:',
    'geo.trig-general.word.unit-circle': 'circul unitar',
    'geo.trig-general.word.unit-circle.meaning': 'Circul cun radius 1 enturn l’origin.',
    'geo.trig-general.word.quadrant': 'quadrant',
    'geo.trig-general.word.quadrant.meaning':
      'In dals quatter quarts dal sistem da coordinatas, I fin IV en la direcziun cuntraria da l’ura.',
    'geo.trig-general.word.sine-rule': 'sentenza dal sinus',
    'geo.trig-general.word.sine-rule.meaning': 'a / sin α = b / sin β = c / sin γ.',
    'geo.trig-general.word.cosine-rule': 'sentenza dal cosinus',
    'geo.trig-general.word.cosine-rule.meaning': 'c² = a² + b² − 2ab · cos γ.',
    'geo.trig-general.word.included': 'angul includì',
    'geo.trig-general.word.included.meaning': 'L’angul tranter duas varts dadas.',
    'geo.trig-general.word.ambiguous': 'cas ambivalent',
    'geo.trig-general.word.ambiguous.meaning':
      'Duas varts ed in angul visavi, tar ils quals pon correspunder dus triangels.',
    'geo.trig-general.use.hikers.who': 'Duas gruppas da viandants tar ina biforcaziun',
    'geo.trig-general.use.hikers':
      'Duas sendas da 3.2 km e 4.5 km partan d’ina chamona en in angul da 48°. Quant lunsch èn lur fins in da l’auter? La sentenza dal cosinus dat circa 3.35 km en lingia directa.',
    'geo.trig-general.use.garden.who': 'Ina famiglia cumpra in toc iert',
    'geo.trig-general.use.garden':
      'La parcella triangulara ha duas varts da 24 m e 31 m che s’entaupan en in angul da 72°. Sia surfatscha è ½ · 24 · 31 · sin 72°, circa 353.8 m².',
    'geo.trig-general.use.survey.who': 'Ina geomaticra AFQ',
    'geo.trig-general.use.survey':
      'In punct è da l’autra vart d’in flum. Ella marca ina lingia da basa da 50 m e mesira a ses fins ils anguls 62° e 71°. Cun la summa dals anguls e la sentenza dal sinus è il punct circa 60.4 m davent dal fin pli datiers.',
    'geo.trig-general.use.brace.who': 'In constructur da metal AFQ',
    'geo.trig-general.use.brace':
      'Dus bratschs d’in rom, 1.2 m e 0.8 m lungs, stattan en in angul da 110°. Tenor la sentenza dal cosinus è la stanga diagonala tranter lur fins circa 1.65 m lunga.',
    'geo.trig-general.use.sailing.who': 'Ina instructura da velar',
    'geo.trig-general.use.sailing':
      'In bartg navighescha 2 km, volva per 35° e navighescha anc 1.5 km. Tranter las duas distanzas è in angul da 145°. Ussa è el circa 3.34 km davent dal start.',
  },
}
