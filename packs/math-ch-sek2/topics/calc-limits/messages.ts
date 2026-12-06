/**
 * Messages of calc.limits (CLAUDE.md: never ß). de-CH, en, fr-CH, it-CH and rm are written (rm unreviewed, gate G4). French puts NNBSP before ? ! ; and NBSP before :.
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'calc.limits.w.inf': 'unendlich',
    'calc.limits.w.plus-inf': 'plus unendlich',
    'calc.limits.w.minus-inf': 'minus unendlich',
    'calc.limits.w.lim-both': 'Limes für x gegen {to} von {body}',
    'calc.limits.w.lim-left': 'Limes von links für x gegen {to} von {body}',
    'calc.limits.w.lim-right': 'Limes von rechts für x gegen {to} von {body}',
    'calc.limits.w.equals': 'ist gleich',
    'calc.limits.w.cond.lt': 'für x kleiner als {a}',
    'calc.limits.w.cond.eq': 'für x gleich {a}',
    'calc.limits.w.cond.gt': 'für x grösser als {a}',
    'calc.limits.w.cond.ge': 'für x grösser oder gleich {a}',
    'calc.limits.w.cond.between': 'für x von {lo} bis {hi}',
    'calc.limits.w.piecewise': 'f von x, definiert als: {parts}',
    'calc.limit.point.prompt.table':
      'Die Tabelle zeigt Werte einer Funktion f nahe bei x = {a}. {fa, select, given {Es ist {given}.} other {An der Stelle {a} ist f nicht definiert.}} Bestimme {lim}.',
    'calc.limit.point.prompt.limit': 'Bestimme {lim}.',
    'calc.limit.point.prompt.pole': 'Was gilt für {lim}?',
    'calc.limit.point.prompt.gap-value': 'Es ist {f} für x ≠ {a}, und {given}. Bestimme {lim}.',
    'calc.limit.point.prompt.piece': 'Gegeben ist {f}. Bestimme {lim}.',
    'calc.limit.point.option.none': 'existiert nicht',
    'calc.limit.point.step.zero':
      'Setze {a} ein: Zähler und Nenner werden beide 0, es entsteht {q}. Das ist keine Zahl, sondern ein Zeichen: Faktorisiere.',
    'calc.limit.point.step.result': 'Also {eq}.',
    'calc.limit.point.step.table-left':
      'Von links (x < {a}) kommen die Werte {v1}, {v2}, {v3} immer näher an {l}.',
    'calc.limit.point.step.table-right':
      'Von rechts (x > {a}) ebenso: {v1}, {v2}, {v3} kommen immer näher an {l}.',
    'calc.limit.point.step.ignore-value':
      'Dass {given} ist, spielt keine Rolle: Der Grenzwert fragt nur nach den Werten nahe bei der Stelle, nicht an der Stelle.',
    'calc.limit.point.step.substitute':
      'Der Nenner ist bei x = {a} nicht 0. Setze also einfach ein: {eq}.',
    'calc.limit.point.step.factor': 'Faktorisiere den Zähler: {eq}.',
    'calc.limit.point.step.factor-both': 'Faktorisiere Zähler und Nenner: {num} und {den}.',
    'calc.limit.point.step.cancel':
      'Kürze {f}. Das darfst du, denn beim Grenzwert ist x ≠ {a}: {eq}.',
    'calc.limit.point.step.insert': 'Jetzt kannst du einsetzen: {eq}.',
    'calc.limit.point.step.abs-left':
      'Links von {a} ist x < {a}, also ist {lin} negativ. Dann gilt {eq}.',
    'calc.limit.point.step.abs-right':
      'Rechts von {a} ist x > {a}, also ist {lin} positiv. Dann gilt {eq}.',
    'calc.limit.point.step.abs-cancel':
      'Kürze: Für {side, select, left {x < {a}} other {x > {a}}} ist {eq}, eine Konstante.',
    'calc.limit.point.step.piece-left': 'Links von {a} gilt der erste Teil. Setze {a} ein: {eq}.',
    'calc.limit.point.step.piece-right':
      'Rechts von {a} gilt der letzte Teil. Setze {a} ein: {eq}.',
    'calc.limit.point.step.piece-equal':
      'Beide Seiten geben {v}: Der Grenzwert existiert und ist {v}.',
    'calc.limit.point.step.pole':
      'Setze {a} ein: Der Zähler wird {n}, der Nenner 0. Das ergibt {q}: Bei x = {a} ist eine Polstelle, die Werte werden beliebig gross.',
    'calc.limit.point.step.pole-side':
      '{side, select, left {Links von {a}} other {Rechts von {a}}} ist der Nenner {power, select, square {ein Quadrat und damit } other {}}{sign, select, pos {positiv} other {negativ}}, der Zähler ist {num, select, pos {positiv} other {negativ}}. Also {eq}.',
    'calc.limit.point.step.pole-none':
      'Die beiden Seiten gehen in verschiedene Richtungen: Der Grenzwert existiert nicht.',
    'calc.limit.point.hint.table':
      'Schau, welcher Zahl die Werte von f von links und von rechts immer näher kommen.',
    'calc.limit.point.hint.table-value':
      'Der Wert genau bei x = {a} zählt nicht, nur die Werte daneben.',
    'calc.limit.point.hint.substitute': 'Setze zuerst {a} ein.',
    'calc.limit.point.hint.substitute-den':
      'Der Nenner ist bei {a} nicht 0, also darfst du einfach einsetzen.',
    'calc.limit.point.hint.zero': 'Setze {a} ein. Was ergibt sich in Zähler und Nenner?',
    'calc.limit.point.hint.factor':
      'Zähler und Nenner haben beide den Faktor {f}. Faktorisiere und kürze.',
    'calc.limit.point.hint.abs':
      'Du brauchst nur die Werte {side, select, left {links von {a}, also x < {a}} other {rechts von {a}, also x > {a}}}.',
    'calc.limit.point.hint.abs-sign':
      'Dort ist {lin} {side, select, left {negativ, der Betrag ist also das Negative davon} other {positiv, der Betrag ist also die Zahl selbst}}.',
    'calc.limit.point.hint.piece':
      '{side, select, left {Für x < {a} gilt der erste Teil.} right {Für x > {a} gilt der letzte Teil.} other {Bestimme den Grenzwert von links und von rechts.}}',
    'calc.limit.point.hint.piece-value':
      'Der Wert genau an der Stelle zählt für den Grenzwert nicht.',
    'calc.limit.point.hint.pole': 'Setze {a} ein: Der Nenner wird 0, der Zähler nicht.',
    'calc.limit.point.hint.pole-sign':
      'Bestimme die Vorzeichen von Zähler und Nenner auf der Seite, von der x kommt.',
    'calc.limit.point.feedback.zero-over-zero':
      '{q} ist nicht 0, sondern ein Zeichen: Zähler und Nenner haben den Faktor {f}. Faktorisiere, kürze und setze erst dann ein.',
    'calc.limit.point.feedback.sign-in-factor':
      'Prüfe deine Faktoren: Es muss {eq} gelten. Multipliziere zur Kontrolle aus.',
    'calc.limit.point.feedback.at-value':
      'Das ist der Funktionswert an der Stelle {a}. Der Grenzwert fragt, welchem Wert sich f nahe bei {a} nähert, nicht was genau bei {a} passiert.',
    'calc.limit.point.feedback.abs-sign':
      'Achte auf die Seite: {side, select, left {Für x < {a} ist {lin} negativ, der Betrag ist also das Negative davon.} other {Für x > {a} ist {lin} positiv, der Betrag ist also gleich {lin}.}}',
    'calc.limit.point.lesson.approach':
      'Nimm {f}. Bei x = 2 ist f nicht definiert, denn der Nenner wäre 0. Die Tabelle zeigt Werte immer näher bei 2, von links und von rechts. Sie kommen immer näher an 4.',
    'calc.limit.point.lesson.value':
      'Man schreibt {eq}. Der Grenzwert ist 4, obwohl f bei 2 gar keinen Wert hat: Er fragt nur, was nahe bei der Stelle passiert.',
    'calc.limit.point.lesson.sides':
      'Von links schreibt man {left}, von rechts {right}. Der Grenzwert existiert genau dann, wenn beide gleich sind.',
    'calc.limit.point.lesson.zero':
      'Ergibt das Einsetzen {q}, dann haben Zähler und Nenner den gemeinsamen Faktor {f}.',
    'calc.limit.point.lesson.cancel':
      'Faktorisiere und kürze: {eq}. Für x ≠ 2 ist das einfach {rest}. Jetzt setzt du 2 ein und erhältst 4.',
    'calc.limit.point.lesson.hole':
      'Der Graph ist die Gerade {line} mit einem Loch bei (2|4). So ein Loch heisst hebbare Lücke.',
    'calc.limit.point.lesson.practice': 'Jetzt du: Bestimme den Grenzwert.',
    'calc.limit.infinity.prompt.limit': 'Bestimme {lim}.',
    'calc.limit.infinity.prompt.horizontal':
      'Gegeben ist {f}. Die waagrechte Asymptote hat die Gleichung y = c. Bestimme c.',
    'calc.limit.infinity.prompt.vertical':
      'Gegeben ist {f}. Der Graph hat genau eine senkrechte Asymptote x = a. Bestimme a.',
    'calc.limit.infinity.step.degrees': 'Der Zähler hat den Grad {m}, der Nenner den Grad {n}.',
    'calc.limit.infinity.step.smaller':
      'Teile Zähler und Nenner durch {xn}. Im Zähler geht jeder Summand gegen 0, im Nenner bleibt {b}. Der Bruch geht also gegen 0.',
    'calc.limit.infinity.step.equal': 'Für sehr grosse |x| zählen nur die höchsten Potenzen: {eq}.',
    'calc.limit.infinity.step.larger':
      'Für sehr grosse |x| zählen nur die höchsten Potenzen: {eq}. Das wächst für x gegen {to, select, plus {plus unendlich} other {minus unendlich}} über alle Grenzen.',
    'calc.limit.infinity.step.result': 'Also {eq}.',
    'calc.limit.infinity.step.horizontal': 'Die waagrechte Asymptote ist {eq}.',
    'calc.limit.infinity.step.basic': 'Das gehört zum Grundwissen: {eq}.',
    'calc.limit.infinity.step.basic-zero': 'Der Teil mit x geht also gegen 0. Übrig bleibt {k}.',
    'calc.limit.infinity.step.basic-inf':
      '{sign, select, one {Ohne Faktor davor bleibt das Vorzeichen.} pos {Der Faktor {c} ist positiv, das Vorzeichen bleibt.} other {Der Faktor {c} ist negativ, das Vorzeichen kehrt.}} Eine Konstante dazu ändert nichts.',
    'calc.limit.infinity.step.vertical-factor': 'Faktorisiere Zähler und Nenner: {f}.',
    'calc.limit.infinity.step.vertical-hole':
      'Der Faktor {f} kürzt sich weg: {rest}. Bei x = {r} ist darum eine Lücke, keine Asymptote.',
    'calc.limit.infinity.step.vertical-pole':
      'Übrig bleibt im Nenner die Nullstelle {a}, der Zähler ist dort nicht 0. Die senkrechte Asymptote ist {eq}.',
    'calc.limit.infinity.hint.basic':
      'Was macht {g}, wenn x gegen {to, select, plus {plus unendlich} other {minus unendlich}} geht? Probiere x = {to, select, plus {1000} other {−1000}}.',
    'calc.limit.infinity.hint.basic-parts':
      'Ein Teil, der gegen 0 geht, fällt weg. Ein Faktor ändert höchstens das Vorzeichen.',
    'calc.limit.infinity.hint.degrees': 'Vergleiche den Grad von Zähler und Nenner.',
    'calc.limit.infinity.hint.leading':
      'Für sehr grosse |x| zählen nur die höchsten Potenzen: {q}.',
    'calc.limit.infinity.hint.horizontal':
      'Die waagrechte Asymptote ist der Grenzwert für x gegen unendlich.',
    'calc.limit.infinity.hint.vertical': 'Faktorisiere Zähler und Nenner.',
    'calc.limit.infinity.hint.vertical-cancel':
      'Ein Faktor, der sich wegkürzt, gibt eine Lücke, keine Asymptote.',
    'calc.limit.infinity.feedback.degree-leading':
      'Bei gleichem Grad teilst du die Leitkoeffizienten: {a} durch {b}, nicht {a} minus {b}.',
    'calc.limit.infinity.feedback.reciprocal-ratio':
      'Der Bruch steht verkehrt. Der Leitkoeffizient des Zählers kommt nach oben: {eq}.',
    'calc.limit.infinity.feedback.lower-term':
      'Du hast die Konstanten verglichen. Für sehr grosse x zählen die höchsten Potenzen, die Konstanten fallen nicht ins Gewicht.',
    'calc.limit.infinity.feedback.degree-smaller-one':
      'Der Nenner hat den höheren Grad und wächst schneller als der Zähler. Darum geht der Bruch gegen 0.',
    'calc.limit.infinity.feedback.hole-as-pole':
      'Bei x = {r} ist auch der Zähler 0. Der Faktor {f} kürzt sich weg, dort ist nur eine Lücke.',
    'calc.limit.infinity.lesson.basic':
      'Für sehr grosse x wird 1/x beliebig klein: {eq}. Ebenso gehen 1/x² und e hoch minus x gegen 0, während x², e hoch x und ln x über alle Grenzen wachsen.',
    'calc.limit.infinity.lesson.leading':
      'Bei (3x² + 1)/(2x² − 5) zählen für grosse x nur 3x² und 2x². Die kleinen Summanden fallen immer weniger ins Gewicht: {eq}.',
    'calc.limit.infinity.lesson.cases':
      'Vergleiche die Grade. Ist der Zählergrad kleiner, geht der Bruch gegen 0. Bei gleichem Grad geht er gegen das Verhältnis der Leitkoeffizienten. Ist der Zählergrad grösser, gibt es keinen endlichen Grenzwert.',
    'calc.limit.infinity.lesson.practice': 'Jetzt du: Bestimme den Grenzwert.',
    'calc.continuity.prompt.classify':
      'Für eine Funktion f gilt {left} und {right}. {v, select, given {Ausserdem ist {value}.} other {An der Stelle {a} ist f nicht definiert.}} Was liegt bei x = {a} vor?',
    'calc.continuity.prompt.side': 'Gegeben ist {f}. Bestimme {lim}.',
    'calc.continuity.prompt.param':
      'Gegeben ist {f}. Bestimme k so, dass f bei x = {a} stetig ist.',
    'calc.continuity.prompt.fill':
      'Es ist {f} für x ≠ {a}, und {given}. Bestimme k so, dass f bei x = {a} stetig ist.',
    'calc.continuity.prompt.two':
      'Gegeben ist {f}. Bestimme a und b so, dass f überall stetig ist.',
    'calc.continuity.option.continuous': 'stetig',
    'calc.continuity.option.removable': 'hebbare Unstetigkeit (Lücke)',
    'calc.continuity.option.jump': 'Sprungstelle',
    'calc.continuity.option.pole': 'Polstelle',
    'calc.continuity.step.three':
      'Stetig bei {a} heisst: Grenzwert von links = Grenzwert von rechts = Funktionswert.',
    'calc.continuity.step.classify-pole':
      'Die Werte wachsen bei {a} über alle Grenzen: Das ist eine Polstelle.',
    'calc.continuity.step.classify-jump':
      'Von links {l}, von rechts {r}: Die Seiten sind verschieden. Das ist eine Sprungstelle.',
    'calc.continuity.step.classify-continuous':
      'Beide Seiten geben {l}, und der Funktionswert ist auch {l}: f ist dort stetig.',
    'calc.continuity.step.classify-removable':
      'Beide Seiten geben {l}, der Grenzwert existiert. {v, select, given {Aber der Funktionswert ist {value}.} other {Aber f ist dort nicht definiert.}} Das ist eine hebbare Unstetigkeit.',
    'calc.continuity.step.side-left': 'Links von {a}, also für x < {a}, gilt {f}.',
    'calc.continuity.step.side-right': 'Rechts von {a}, also für x > {a}, gilt {f}.',
    'calc.continuity.step.side-insert':
      'Dieser Teil ist ein Polynom. Setze {a} ein, er ergibt {v}.',
    'calc.continuity.step.result': 'Also {eq}.',
    'calc.continuity.step.param-condition':
      'Stetig bei {a} heisst: Der linke und der rechte Teil haben bei x = {a} denselben Wert.',
    'calc.continuity.step.param-insert': 'Setze {a} in beide Teile ein: {eq}.',
    'calc.continuity.step.param-solve': 'Löse nach k auf: {eq}, also {k}.',
    'calc.continuity.step.fill-condition':
      'Stetig bei {a} heisst: Der Funktionswert muss gleich dem Grenzwert für x gegen {a} sein.',
    'calc.continuity.step.fill-limit': 'Faktorisiere und kürze: {f}. Also {eq}.',
    'calc.continuity.step.fill-result': 'Damit ist die Lücke geschlossen: {eq}.',
    'calc.continuity.step.two-join': 'Bei x = {x} müssen die Teile zusammenpassen: {eq}.',
    'calc.continuity.step.two-subtract':
      'Subtrahiere die erste Gleichung von der zweiten: {eq}, also {a}.',
    'calc.continuity.step.two-b': 'Setze in die erste Gleichung ein: {eq}, also {b}.',
    'calc.continuity.step.two-result': 'Also {a} und {b}. In die Felder: {entry}.',
    'calc.continuity.hint.classify':
      'Vergleiche den Grenzwert von links, den von rechts und den Funktionswert.',
    'calc.continuity.hint.classify-kinds':
      'Seiten verschieden: Sprung. Seiten gleich, aber Funktionswert anders oder nicht definiert: hebbar. Werte unbeschränkt: Pol.',
    'calc.continuity.hint.side':
      '{side, select, left {Von links, also für x < {a}, gilt der obere Teil.} other {Von rechts, also für x > {a}, gilt der untere Teil.}}',
    'calc.continuity.hint.side-insert': 'Setze {a} in diesen Teil ein.',
    'calc.continuity.hint.param': 'Setze {a} in beide Teile ein. Die Werte müssen gleich sein.',
    'calc.continuity.hint.param-solve': 'Das ergibt eine lineare Gleichung für k.',
    'calc.continuity.hint.fill': 'k muss gleich dem Grenzwert für x gegen {a} sein.',
    'calc.continuity.hint.fill-factor': 'Faktorisiere den Zähler: Er enthält den Faktor {f}.',
    'calc.continuity.hint.two': 'Stelle bei x = {p} und bei x = {r} je eine Gleichung auf.',
    'calc.continuity.hint.two-solve': 'Subtrahiere die beiden Gleichungen, dann fällt b weg.',
    'calc.continuity.feedback.sign-slip':
      'Prüfe die Vorzeichen beim Umformen. Setze dein Ergebnis zur Kontrolle ein: Beide Teile müssen denselben Wert geben.',
    'calc.continuity.feedback.at-value':
      'Das ist der Funktionswert bei {a}, er gehört zum rechten Teil. Von links zählt nur der linke Teil.',
    'calc.continuity.lesson.pencil':
      'Ein erstes Bild: f ist bei a stetig, wenn du den Graphen dort zeichnen kannst, ohne den Stift abzusetzen.',
    'calc.continuity.lesson.three':
      'Genau heisst das: f(a) ist definiert, der Grenzwert für x gegen a existiert, und er ist gleich f(a). Kurz: links = rechts = f(a).',
    'calc.continuity.lesson.kinds':
      'Fehlt eine Bedingung, ist f bei a unstetig: Es gibt eine hebbare Lücke, eine Sprungstelle oder eine Polstelle. Bei abschnittweise definierten Funktionen setzt du die Teile an der Nahtstelle gleich.',
    'calc.continuity.lesson.practice': 'Jetzt du: Ist die Funktion dort stetig?',
    'calc.limits.summary.h-point': 'Grenzwert an einer Stelle',
    'calc.limits.summary.point':
      'Der Grenzwert L sagt, welchem Wert sich f(x) nähert, wenn x gegen a geht (mit x ≠ a). Der Funktionswert f(a) spielt keine Rolle.',
    'calc.limits.summary.approach':
      'Wertetabelle zu (x² − 4)/(x − 2): Von beiden Seiten nähern sich die Werte 4. Bei 2 selbst ist f nicht definiert.',
    'calc.limits.summary.cancel':
      'Ergibt das Einsetzen 0/0: faktorisieren, den gemeinsamen Faktor kürzen, dann einsetzen. Der Graph hat dort eine hebbare Lücke.',
    'calc.limits.summary.sides':
      'Einseitige Grenzwerte: von links (x < a) und von rechts (x > a). Der Grenzwert existiert, wenn beide gleich sind. Ergibt das Einsetzen c/0 mit c ≠ 0, ist dort eine Polstelle; die Vorzeichen auf jeder Seite entscheiden über +∞ oder −∞.',
    'calc.limits.summary.h-infinity': 'Verhalten im Unendlichen',
    'calc.limits.summary.infinity':
      'Bei gebrochenrationalen Funktionen entscheiden die Grade m (Zähler) und n (Nenner) und die Leitkoeffizienten a und b.',
    'calc.limits.summary.asymptotes':
      'Ist der Grenzwert für x gegen ±∞ eine Zahl c, ist y = c eine waagrechte Asymptote. Senkrechte Asymptoten liegen bei den Nullstellen des Nenners, die nach dem Kürzen übrig bleiben; die anderen sind Lücken.',
    'calc.limits.summary.h-continuity': 'Stetigkeit',
    'calc.limits.summary.continuity':
      'f ist bei a stetig, wenn f(a) definiert ist und der Grenzwert von links, der von rechts und f(a) übereinstimmen. Bei abschnittweise definierten Funktionen setzt du die Teile an der Nahtstelle gleich.',
    'calc.limits.summary.word.limit': 'Grenzwert (Limes)',
    'calc.limits.summary.word.limit.meaning': 'Der Wert, dem sich f(x) beliebig nähert.',
    'calc.limits.summary.word.one-sided': 'einseitiger Grenzwert',
    'calc.limits.summary.word.one-sided.meaning':
      'Der Grenzwert nur von links (x < a) oder nur von rechts (x > a).',
    'calc.limits.summary.word.gap': 'hebbare Lücke',
    'calc.limits.summary.word.gap.meaning':
      'Eine Stelle, an der nur ein Punkt fehlt oder falsch ist; der Grenzwert existiert.',
    'calc.limits.summary.word.pole': 'Polstelle',
    'calc.limits.summary.word.pole.meaning':
      'Eine Stelle, an der die Werte über alle Grenzen wachsen.',
    'calc.limits.summary.word.asymptote': 'Asymptote',
    'calc.limits.summary.word.asymptote.meaning':
      'Eine Gerade, der sich der Graph immer mehr nähert.',
    'calc.limits.summary.word.continuous': 'stetig',
    'calc.limits.summary.word.continuous.meaning':
      'Ohne Sprung und ohne Loch: links = rechts = f(a).',
    'calc.limits.summary.word.jump': 'Sprungstelle',
    'calc.limits.summary.word.jump.meaning':
      'Eine Stelle, an der die Grenzwerte von links und von rechts verschieden sind.',
    'calc.limits.use.speed.who': 'Eine Schülerin mit einer Stoppuhr',
    'calc.limits.use.speed.said':
      'Ein Stein fällt in einen Schacht. Nach t Sekunden ist er etwa 5t² Meter tief. Die mittlere Geschwindigkeit zwischen 2 s und 2 s + h nähert sich 20 m/s, je kleiner h wird. Dieser Grenzwert ist die Geschwindigkeit genau nach 2 Sekunden: die Idee der Ableitung.',
    'calc.limits.use.speed.interval': 'Zeitspanne h in s',
    'calc.limits.use.speed.average': 'Mittlere Geschwindigkeit',
    'calc.limits.use.tank.who': 'Ein Hausbesitzer mit einem Regenwassertank',
    'calc.limits.use.tank.said':
      'Ein Beispielmodell: Nach t Minuten sind 1000t/(t + 10) Liter im Tank. Der Tank füllt sich immer langsamer. Für t gegen unendlich geht die Menge gegen 1000 Liter, die waagrechte Asymptote.',
    'calc.limits.use.tank.time': 'Zeit t in Minuten',
    'calc.limits.use.tank.volume': 'Wasser im Tank',
    'calc.limits.use.tariff.who': 'Eine Kauffrau in Ausbildung in einer Versandabteilung',
    'calc.limits.use.tariff.said':
      'Das Porto hängt in Stufen vom Gewicht ab: Bis zu einer Gewichtsgrenze gilt ein Preis, darüber der nächste. An jeder Grenze springt der Preis. Mathematisch sind das Sprungstellen, der Preis ist dort unstetig.',
    'calc.limits.use.later.who': 'Eine Studentin der Ingenieurwissenschaften',
    'calc.limits.use.later.said':
      'Grenzwerte sind vor allem ein Schritt zur Ableitung und zum Integral. Im Studium kommt die genaue Definition dazu, und Stetigkeit wird bei Signalen und Materialmodellen wichtig.',
  },
  'fr-CH': {
    'calc.limits.w.inf': 'infini',
    'calc.limits.w.plus-inf': 'plus l’infini',
    'calc.limits.w.minus-inf': 'moins l’infini',
    'calc.limits.w.lim-both': 'limite de {body} quand x tend vers {to}',
    'calc.limits.w.lim-left': 'limite à gauche de {body} quand x tend vers {to}',
    'calc.limits.w.lim-right': 'limite à droite de {body} quand x tend vers {to}',
    'calc.limits.w.equals': 'est égal à',
    'calc.limits.w.cond.lt': 'pour x plus petit que {a}',
    'calc.limits.w.cond.eq': 'pour x égal à {a}',
    'calc.limits.w.cond.gt': 'pour x plus grand que {a}',
    'calc.limits.w.cond.ge': 'pour x plus grand ou égal à {a}',
    'calc.limits.w.cond.between': 'pour x de {lo} à {hi}',
    'calc.limits.w.piecewise': 'f de x, définie par : {parts}',
    'calc.limit.point.prompt.table':
      'Le tableau montre des valeurs d’une fonction f proches de x = {a}. {fa, select, given {On a {given}.} other {En {a}, f n’est pas définie.}} Détermine {lim}.',
    'calc.limit.point.prompt.limit': 'Détermine {lim}.',
    'calc.limit.point.prompt.pole': 'Que peut-on dire de {lim} ?',
    'calc.limit.point.prompt.gap-value': 'On a {f} pour x ≠ {a}, et {given}. Détermine {lim}.',
    'calc.limit.point.prompt.piece': 'On donne {f}. Détermine {lim}.',
    'calc.limit.point.option.none': 'n’existe pas',
    'calc.limit.point.step.zero':
      'Remplace par {a} : le numérateur et le dénominateur deviennent tous deux 0, ce qui donne {q}. Ce n’est pas un nombre, mais un signal : factorise.',
    'calc.limit.point.step.result': 'Donc {eq}.',
    'calc.limit.point.step.table-left':
      'À gauche (x < {a}), les valeurs {v1}, {v2}, {v3} se rapprochent de plus en plus de {l}.',
    'calc.limit.point.step.table-right':
      'À droite (x > {a}), c’est pareil : {v1}, {v2}, {v3} se rapprochent de plus en plus de {l}.',
    'calc.limit.point.step.ignore-value':
      'Que {given} ne joue aucun rôle : la limite ne regarde que les valeurs proches du point, pas la valeur en ce point.',
    'calc.limit.point.step.substitute':
      'Le dénominateur n’est pas 0 en x = {a}. Remplace donc simplement : {eq}.',
    'calc.limit.point.step.factor': 'Factorise le numérateur : {eq}.',
    'calc.limit.point.step.factor-both':
      'Factorise le numérateur et le dénominateur : {num} et {den}.',
    'calc.limit.point.step.cancel':
      'Simplifie {f}. Tu as le droit, car dans une limite x ≠ {a} : {eq}.',
    'calc.limit.point.step.insert': 'Maintenant tu peux remplacer : {eq}.',
    'calc.limit.point.step.abs-left':
      'À gauche de {a}, x < {a}, donc {lin} est négatif. Alors {eq}.',
    'calc.limit.point.step.abs-right':
      'À droite de {a}, x > {a}, donc {lin} est positif. Alors {eq}.',
    'calc.limit.point.step.abs-cancel':
      'Simplifie : pour {side, select, left {x < {a}} other {x > {a}}}, on a {eq}, une constante.',
    'calc.limit.point.step.piece-left':
      'À gauche de {a}, c’est la première partie qui compte. Remplace par {a} : {eq}.',
    'calc.limit.point.step.piece-right':
      'À droite de {a}, c’est la dernière partie qui compte. Remplace par {a} : {eq}.',
    'calc.limit.point.step.piece-equal':
      'Les deux côtés donnent {v} : la limite existe et vaut {v}.',
    'calc.limit.point.step.pole':
      'Remplace par {a} : le numérateur devient {n}, le dénominateur 0. Cela donne {q} : en x = {a} il y a un pôle, les valeurs deviennent arbitrairement grandes.',
    'calc.limit.point.step.pole-side':
      '{side, select, left {À gauche de {a}} other {À droite de {a}}}, le dénominateur est {power, select, square {un carré, donc } other {}}{sign, select, pos {positif} other {négatif}}, le numérateur est {num, select, pos {positif} other {négatif}}. Donc {eq}.',
    'calc.limit.point.step.pole-none':
      'Les deux côtés vont dans des directions différentes : la limite n’existe pas.',
    'calc.limit.point.hint.table':
      'Regarde de quel nombre les valeurs de f se rapprochent de plus en plus, à gauche et à droite.',
    'calc.limit.point.hint.table-value':
      'La valeur exactement en x = {a} ne compte pas, seulement les valeurs voisines.',
    'calc.limit.point.hint.substitute': 'Remplace d’abord par {a}.',
    'calc.limit.point.hint.substitute-den':
      'Le dénominateur n’est pas 0 en {a}, tu peux donc simplement remplacer.',
    'calc.limit.point.hint.zero':
      'Remplace par {a}. Qu’obtiens-tu au numérateur et au dénominateur ?',
    'calc.limit.point.hint.factor':
      'Le numérateur et le dénominateur ont tous deux le facteur {f}. Factorise et simplifie.',
    'calc.limit.point.hint.abs':
      'Il te faut seulement les valeurs {side, select, left {à gauche de {a}, donc x < {a}} other {à droite de {a}, donc x > {a}}}.',
    'calc.limit.point.hint.abs-sign':
      'Là, {lin} est {side, select, left {négatif, la valeur absolue est donc l’opposé} other {positif, la valeur absolue est donc le nombre lui-même}}.',
    'calc.limit.point.hint.piece':
      '{side, select, left {Pour x < {a}, c’est la première partie qui compte.} right {Pour x > {a}, c’est la dernière partie qui compte.} other {Détermine la limite à gauche et à droite.}}',
    'calc.limit.point.hint.piece-value':
      'La valeur exactement en ce point ne compte pas pour la limite.',
    'calc.limit.point.hint.pole':
      'Remplace par {a} : le dénominateur devient 0, le numérateur non.',
    'calc.limit.point.hint.pole-sign':
      'Détermine les signes du numérateur et du dénominateur du côté d’où vient x.',
    'calc.limit.point.feedback.zero-over-zero':
      '{q} n’est pas 0, mais un signal : le numérateur et le dénominateur ont le facteur {f}. Factorise, simplifie et remplace seulement ensuite.',
    'calc.limit.point.feedback.sign-in-factor':
      'Vérifie tes facteurs : on doit avoir {eq}. Développe pour contrôler.',
    'calc.limit.point.feedback.at-value':
      'C’est la valeur de la fonction en {a}. La limite demande de quelle valeur f s’approche près de {a}, pas ce qui se passe exactement en {a}.',
    'calc.limit.point.feedback.abs-sign':
      'Fais attention au côté : {side, select, left {pour x < {a}, {lin} est négatif, la valeur absolue est donc l’opposé.} other {pour x > {a}, {lin} est positif, la valeur absolue est donc égale à {lin}.}}',
    'calc.limit.point.lesson.approach':
      'Prends {f}. En x = 2, f n’est pas définie, car le dénominateur serait 0. Le tableau montre des valeurs de plus en plus proches de 2, à gauche et à droite. Elles se rapprochent de plus en plus de 4.',
    'calc.limit.point.lesson.value':
      'On écrit {eq}. La limite est 4, bien que f n’ait aucune valeur en 2 : elle demande seulement ce qui se passe près de ce point.',
    'calc.limit.point.lesson.sides':
      'À gauche, on écrit {left}, à droite {right}. La limite existe exactement quand les deux sont égales.',
    'calc.limit.point.lesson.zero':
      'Si le remplacement donne {q}, le numérateur et le dénominateur ont un facteur commun {f}.',
    'calc.limit.point.lesson.cancel':
      'Factorise et simplifie : {eq}. Pour x ≠ 2, c’est simplement {rest}. Maintenant tu remplaces par 2 et tu obtiens 4.',
    'calc.limit.point.lesson.hole':
      'Le graphe est la droite {line} avec un trou en (2|4). Un tel trou s’appelle une lacune supprimable.',
    'calc.limit.point.lesson.practice': 'À toi : détermine la limite.',
    'calc.limit.infinity.prompt.limit': 'Détermine {lim}.',
    'calc.limit.infinity.prompt.horizontal':
      'On donne {f}. L’asymptote horizontale a pour équation y = c. Détermine c.',
    'calc.limit.infinity.prompt.vertical':
      'On donne {f}. Le graphe a exactement une asymptote verticale x = a. Détermine a.',
    'calc.limit.infinity.step.degrees':
      'Le numérateur est de degré {m}, le dénominateur de degré {n}.',
    'calc.limit.infinity.step.smaller':
      'Divise le numérateur et le dénominateur par {xn}. Au numérateur, chaque terme tend vers 0, au dénominateur il reste {b}. La fraction tend donc vers 0.',
    'calc.limit.infinity.step.equal':
      'Pour |x| très grand, seules les plus hautes puissances comptent : {eq}.',
    'calc.limit.infinity.step.larger':
      'Pour |x| très grand, seules les plus hautes puissances comptent : {eq}. Pour x tendant vers {to, select, plus {plus l’infini} other {moins l’infini}}, cela dépasse toute borne.',
    'calc.limit.infinity.step.result': 'Donc {eq}.',
    'calc.limit.infinity.step.horizontal': 'L’asymptote horizontale est {eq}.',
    'calc.limit.infinity.step.basic': 'Cela fait partie des connaissances de base : {eq}.',
    'calc.limit.infinity.step.basic-zero': 'La partie avec x tend donc vers 0. Il reste {k}.',
    'calc.limit.infinity.step.basic-inf':
      '{sign, select, one {Sans facteur devant, le signe reste.} pos {Le facteur {c} est positif, le signe reste.} other {Le facteur {c} est négatif, le signe s’inverse.}} Ajouter une constante ne change rien.',
    'calc.limit.infinity.step.vertical-factor': 'Factorise le numérateur et le dénominateur : {f}.',
    'calc.limit.infinity.step.vertical-hole':
      'Le facteur {f} se simplifie : {rest}. En x = {r}, il y a donc une lacune, pas une asymptote.',
    'calc.limit.infinity.step.vertical-pole':
      'Au dénominateur, il reste le zéro {a}, et le numérateur n’y est pas 0. L’asymptote verticale est {eq}.',
    'calc.limit.infinity.hint.basic':
      'Que fait {g} quand x tend vers {to, select, plus {plus l’infini} other {moins l’infini}} ? Essaie x = {to, select, plus {1000} other {−1000}}.',
    'calc.limit.infinity.hint.basic-parts':
      'Une partie qui tend vers 0 disparaît. Un facteur change tout au plus le signe.',
    'calc.limit.infinity.hint.degrees': 'Compare le degré du numérateur et du dénominateur.',
    'calc.limit.infinity.hint.leading':
      'Pour |x| très grand, seules les plus hautes puissances comptent : {q}.',
    'calc.limit.infinity.hint.horizontal':
      'L’asymptote horizontale est la limite quand x tend vers l’infini.',
    'calc.limit.infinity.hint.vertical': 'Factorise le numérateur et le dénominateur.',
    'calc.limit.infinity.hint.vertical-cancel':
      'Un facteur qui se simplifie donne une lacune, pas une asymptote.',
    'calc.limit.infinity.feedback.degree-leading':
      'À degré égal, tu divises les coefficients dominants : {a} divisé par {b}, pas {a} moins {b}.',
    'calc.limit.infinity.feedback.reciprocal-ratio':
      'La fraction est à l’envers. Le coefficient dominant du numérateur va en haut : {eq}.',
    'calc.limit.infinity.feedback.lower-term':
      'Tu as comparé les constantes. Pour x très grand, ce sont les plus hautes puissances qui comptent, les constantes pèsent peu.',
    'calc.limit.infinity.feedback.degree-smaller-one':
      'Le dénominateur a le plus haut degré et croît plus vite que le numérateur. C’est pourquoi la fraction tend vers 0.',
    'calc.limit.infinity.feedback.hole-as-pole':
      'En x = {r}, le numérateur est aussi 0. Le facteur {f} se simplifie, il n’y a là qu’une lacune.',
    'calc.limit.infinity.lesson.basic':
      'Pour x très grand, 1/x devient arbitrairement petit : {eq}. De même, 1/x² et e puissance moins x tendent vers 0, alors que x², e puissance x et ln x dépassent toute borne.',
    'calc.limit.infinity.lesson.leading':
      'Dans (3x² + 1)/(2x² − 5), pour x grand, seuls 3x² et 2x² comptent. Les petits termes pèsent de moins en moins : {eq}.',
    'calc.limit.infinity.lesson.cases':
      'Compare les degrés. Si le degré du numérateur est plus petit, la fraction tend vers 0. À degré égal, elle tend vers le rapport des coefficients dominants. Si le degré du numérateur est plus grand, il n’y a pas de limite finie.',
    'calc.limit.infinity.lesson.practice': 'À toi : détermine la limite.',
    'calc.continuity.prompt.classify':
      'Pour une fonction f, on a {left} et {right}. {v, select, given {De plus, {value}.} other {En {a}, f n’est pas définie.}} Que se passe-t-il en x = {a} ?',
    'calc.continuity.prompt.side': 'On donne {f}. Détermine {lim}.',
    'calc.continuity.prompt.param':
      'On donne {f}. Détermine k pour que f soit continue en x = {a}.',
    'calc.continuity.prompt.fill':
      'On a {f} pour x ≠ {a}, et {given}. Détermine k pour que f soit continue en x = {a}.',
    'calc.continuity.prompt.two':
      'On donne {f}. Détermine a et b pour que f soit continue partout.',
    'calc.continuity.option.continuous': 'continue',
    'calc.continuity.option.removable': 'discontinuité supprimable (lacune)',
    'calc.continuity.option.jump': 'saut',
    'calc.continuity.option.pole': 'pôle',
    'calc.continuity.step.three':
      'Continue en {a} signifie : limite à gauche = limite à droite = valeur de la fonction.',
    'calc.continuity.step.classify-pole':
      'Les valeurs dépassent toute borne en {a} : c’est un pôle.',
    'calc.continuity.step.classify-jump':
      'À gauche {l}, à droite {r} : les côtés sont différents. C’est un saut.',
    'calc.continuity.step.classify-continuous':
      'Les deux côtés donnent {l}, et la valeur de la fonction est aussi {l} : f est continue là.',
    'calc.continuity.step.classify-removable':
      'Les deux côtés donnent {l}, la limite existe. {v, select, given {Mais la valeur de la fonction est {value}.} other {Mais f n’est pas définie là.}} C’est une discontinuité supprimable.',
    'calc.continuity.step.side-left': 'À gauche de {a}, donc pour x < {a}, on a {f}.',
    'calc.continuity.step.side-right': 'À droite de {a}, donc pour x > {a}, on a {f}.',
    'calc.continuity.step.side-insert':
      'Cette partie est un polynôme. Remplace par {a}, cela donne {v}.',
    'calc.continuity.step.result': 'Donc {eq}.',
    'calc.continuity.step.param-condition':
      'Continue en {a} signifie : la partie de gauche et la partie de droite ont la même valeur en x = {a}.',
    'calc.continuity.step.param-insert': 'Remplace par {a} dans les deux parties : {eq}.',
    'calc.continuity.step.param-solve': 'Résous en k : {eq}, donc {k}.',
    'calc.continuity.step.fill-condition':
      'Continue en {a} signifie : la valeur de la fonction doit être égale à la limite quand x tend vers {a}.',
    'calc.continuity.step.fill-limit': 'Factorise et simplifie : {f}. Donc {eq}.',
    'calc.continuity.step.fill-result': 'La lacune est ainsi comblée : {eq}.',
    'calc.continuity.step.two-join': 'En x = {x}, les parties doivent se raccorder : {eq}.',
    'calc.continuity.step.two-subtract':
      'Soustrais la première équation de la deuxième : {eq}, donc {a}.',
    'calc.continuity.step.two-b': 'Remplace dans la première équation : {eq}, donc {b}.',
    'calc.continuity.step.two-result': 'Donc {a} et {b}. Dans les champs : {entry}.',
    'calc.continuity.hint.classify':
      'Compare la limite à gauche, la limite à droite et la valeur de la fonction.',
    'calc.continuity.hint.classify-kinds':
      'Côtés différents : saut. Côtés égaux, mais valeur de la fonction différente ou non définie : supprimable. Valeurs non bornées : pôle.',
    'calc.continuity.hint.side':
      '{side, select, left {À gauche, donc pour x < {a}, c’est la partie du haut qui compte.} other {À droite, donc pour x > {a}, c’est la partie du bas qui compte.}}',
    'calc.continuity.hint.side-insert': 'Remplace par {a} dans cette partie.',
    'calc.continuity.hint.param':
      'Remplace par {a} dans les deux parties. Les valeurs doivent être égales.',
    'calc.continuity.hint.param-solve': 'Cela donne une équation linéaire en k.',
    'calc.continuity.hint.fill': 'k doit être égal à la limite quand x tend vers {a}.',
    'calc.continuity.hint.fill-factor': 'Factorise le numérateur : il contient le facteur {f}.',
    'calc.continuity.hint.two': 'Pose une équation en x = {p} et une en x = {r}.',
    'calc.continuity.hint.two-solve': 'Soustrais les deux équations, alors b disparaît.',
    'calc.continuity.feedback.sign-slip':
      'Vérifie les signes en transformant. Remplace ton résultat pour contrôler : les deux parties doivent donner la même valeur.',
    'calc.continuity.feedback.at-value':
      'C’est la valeur de la fonction en {a}, elle appartient à la partie de droite. À gauche, seule la partie de gauche compte.',
    'calc.continuity.lesson.pencil':
      'Une première image : f est continue en a si tu peux dessiner le graphe là sans lever le crayon.',
    'calc.continuity.lesson.three':
      'Précisément, cela signifie : f(a) est définie, la limite quand x tend vers a existe, et elle est égale à f(a). En bref : gauche = droite = f(a).',
    'calc.continuity.lesson.kinds':
      'Si une condition manque, f est discontinue en a : il y a une lacune supprimable, un saut ou un pôle. Pour les fonctions définies par morceaux, tu égales les parties à la jonction.',
    'calc.continuity.lesson.practice': 'À toi : la fonction est-elle continue là ?',
    'calc.limits.summary.h-point': 'Limite en un point',
    'calc.limits.summary.point':
      'La limite L dit de quelle valeur f(x) s’approche quand x tend vers a (avec x ≠ a). La valeur f(a) ne joue aucun rôle.',
    'calc.limits.summary.approach':
      'Tableau de valeurs de (x² − 4)/(x − 2) : des deux côtés, les valeurs s’approchent de 4. En 2, f n’est pas définie.',
    'calc.limits.summary.cancel':
      'Si le remplacement donne 0/0 : factoriser, simplifier le facteur commun, puis remplacer. Le graphe a là une lacune supprimable.',
    'calc.limits.summary.sides':
      'Limites unilatérales : à gauche (x < a) et à droite (x > a). La limite existe si les deux sont égales. Si le remplacement donne c/0 avec c ≠ 0, il y a un pôle ; les signes de chaque côté décident entre +∞ et −∞.',
    'calc.limits.summary.h-infinity': 'Comportement à l’infini',
    'calc.limits.summary.infinity':
      'Pour les fonctions rationnelles, ce sont les degrés m (numérateur) et n (dénominateur) et les coefficients dominants a et b qui décident.',
    'calc.limits.summary.asymptotes':
      'Si la limite quand x tend vers ±∞ est un nombre c, y = c est une asymptote horizontale. Les asymptotes verticales se trouvent aux zéros du dénominateur qui restent après simplification ; les autres sont des lacunes.',
    'calc.limits.summary.h-continuity': 'Continuité',
    'calc.limits.summary.continuity':
      'f est continue en a si f(a) est définie et que la limite à gauche, la limite à droite et f(a) coïncident. Pour les fonctions définies par morceaux, tu égales les parties à la jonction.',
    'calc.limits.summary.word.limit': 'limite',
    'calc.limits.summary.word.limit.meaning': 'La valeur dont f(x) s’approche arbitrairement.',
    'calc.limits.summary.word.one-sided': 'limite unilatérale',
    'calc.limits.summary.word.one-sided.meaning':
      'La limite seulement à gauche (x < a) ou seulement à droite (x > a).',
    'calc.limits.summary.word.gap': 'lacune supprimable',
    'calc.limits.summary.word.gap.meaning':
      'Un endroit où un seul point manque ou est faux ; la limite existe.',
    'calc.limits.summary.word.pole': 'pôle',
    'calc.limits.summary.word.pole.meaning': 'Un endroit où les valeurs dépassent toute borne.',
    'calc.limits.summary.word.asymptote': 'asymptote',
    'calc.limits.summary.word.asymptote.meaning':
      'Une droite dont le graphe s’approche de plus en plus.',
    'calc.limits.summary.word.continuous': 'continue',
    'calc.limits.summary.word.continuous.meaning':
      'Sans saut et sans trou : gauche = droite = f(a).',
    'calc.limits.summary.word.jump': 'saut',
    'calc.limits.summary.word.jump.meaning':
      'Un endroit où les limites à gauche et à droite sont différentes.',
    'calc.limits.use.speed.who': 'Une élève avec un chronomètre',
    'calc.limits.use.speed.said':
      'Une pierre tombe dans un puits. Après t secondes, elle est à environ 5t² mètres de profondeur. La vitesse moyenne entre 2 s et 2 s + h s’approche de 20 m/s quand h devient plus petit. Cette limite est la vitesse exactement après 2 secondes : l’idée de la dérivée.',
    'calc.limits.use.speed.interval': 'Durée h en s',
    'calc.limits.use.speed.average': 'Vitesse moyenne',
    'calc.limits.use.tank.who': 'Un propriétaire avec une citerne d’eau de pluie',
    'calc.limits.use.tank.said':
      'Un modèle d’exemple : après t minutes, il y a 1000t/(t + 10) litres dans la citerne. La citerne se remplit de plus en plus lentement. Pour t tendant vers l’infini, la quantité tend vers 1000 litres, l’asymptote horizontale.',
    'calc.limits.use.tank.time': 'Temps t en minutes',
    'calc.limits.use.tank.volume': 'Eau dans la citerne',
    'calc.limits.use.tariff.who': 'Une apprentie employée de commerce dans un service d’expédition',
    'calc.limits.use.tariff.said':
      'L’affranchissement dépend du poids par paliers : jusqu’à une limite de poids, un prix s’applique, au-dessus le suivant. À chaque limite, le prix fait un saut. En mathématiques, ce sont des sauts, le prix y est discontinu.',
    'calc.limits.use.later.who': 'Une étudiante en ingénierie',
    'calc.limits.use.later.said':
      'Les limites sont surtout une étape vers la dérivée et l’intégrale. À l’université vient s’ajouter la définition précise, et la continuité devient importante pour les signaux et les modèles de matériaux.',
  },
  'it-CH': {
    'calc.limits.w.inf': 'infinito',
    'calc.limits.w.plus-inf': 'più infinito',
    'calc.limits.w.minus-inf': 'meno infinito',
    'calc.limits.w.lim-both': 'limite di {body} per x che tende a {to}',
    'calc.limits.w.lim-left': 'limite da sinistra di {body} per x che tende a {to}',
    'calc.limits.w.lim-right': 'limite da destra di {body} per x che tende a {to}',
    'calc.limits.w.equals': 'è uguale a',
    'calc.limits.w.cond.lt': 'per x minore di {a}',
    'calc.limits.w.cond.eq': 'per x uguale a {a}',
    'calc.limits.w.cond.gt': 'per x maggiore di {a}',
    'calc.limits.w.cond.ge': 'per x maggiore o uguale a {a}',
    'calc.limits.w.cond.between': 'per x da {lo} a {hi}',
    'calc.limits.w.piecewise': 'f di x, definita come: {parts}',
    'calc.limit.point.prompt.table':
      'La tabella mostra valori di una funzione f vicino a x = {a}. {fa, select, given {Vale {given}.} other {In {a} la funzione f non è definita.}} Determina {lim}.',
    'calc.limit.point.prompt.limit': 'Determina {lim}.',
    'calc.limit.point.prompt.pole': 'Che cosa vale per {lim}?',
    'calc.limit.point.prompt.gap-value': 'Vale {f} per x ≠ {a}, e {given}. Determina {lim}.',
    'calc.limit.point.prompt.piece': 'È data {f}. Determina {lim}.',
    'calc.limit.point.option.none': 'non esiste',
    'calc.limit.point.step.zero':
      'Sostituisci {a}: numeratore e denominatore diventano entrambi 0, e si ottiene {q}. Non è un numero, ma un segnale: scomponi in fattori.',
    'calc.limit.point.step.result': 'Quindi {eq}.',
    'calc.limit.point.step.table-left':
      'Da sinistra (x < {a}) i valori {v1}, {v2}, {v3} si avvicinano sempre più a {l}.',
    'calc.limit.point.step.table-right':
      'Da destra (x > {a}) è lo stesso: {v1}, {v2}, {v3} si avvicinano sempre più a {l}.',
    'calc.limit.point.step.ignore-value':
      'Che {given} non conta: il limite considera solo i valori vicino al punto, non nel punto.',
    'calc.limit.point.step.substitute':
      'Il denominatore in x = {a} non è 0. Sostituisci semplicemente: {eq}.',
    'calc.limit.point.step.factor': 'Scomponi il numeratore: {eq}.',
    'calc.limit.point.step.factor-both': 'Scomponi numeratore e denominatore: {num} e {den}.',
    'calc.limit.point.step.cancel': 'Semplifica {f}. Puoi farlo, perché nel limite x ≠ {a}: {eq}.',
    'calc.limit.point.step.insert': 'Ora puoi sostituire: {eq}.',
    'calc.limit.point.step.abs-left':
      'A sinistra di {a} vale x < {a}, quindi {lin} è negativo. Allora {eq}.',
    'calc.limit.point.step.abs-right':
      'A destra di {a} vale x > {a}, quindi {lin} è positivo. Allora {eq}.',
    'calc.limit.point.step.abs-cancel':
      'Semplifica: per {side, select, left {x < {a}} other {x > {a}}} si ha {eq}, una costante.',
    'calc.limit.point.step.piece-left':
      'A sinistra di {a} vale la prima parte. Sostituisci {a}: {eq}.',
    'calc.limit.point.step.piece-right':
      'A destra di {a} vale l’ultima parte. Sostituisci {a}: {eq}.',
    'calc.limit.point.step.piece-equal': 'Entrambi i lati danno {v}: il limite esiste e vale {v}.',
    'calc.limit.point.step.pole':
      'Sostituisci {a}: il numeratore diventa {n}, il denominatore 0. Si ottiene {q}: in x = {a} c’è un polo, i valori diventano arbitrariamente grandi.',
    'calc.limit.point.step.pole-side':
      '{side, select, left {A sinistra di {a}} other {A destra di {a}}} il denominatore è {power, select, square {un quadrato e quindi } other {}}{sign, select, pos {positivo} other {negativo}}, il numeratore è {num, select, pos {positivo} other {negativo}}. Quindi {eq}.',
    'calc.limit.point.step.pole-none':
      'I due lati vanno in direzioni diverse: il limite non esiste.',
    'calc.limit.point.hint.table':
      'Guarda a quale numero si avvicinano sempre più i valori di f da sinistra e da destra.',
    'calc.limit.point.hint.table-value':
      'Il valore esattamente in x = {a} non conta, solo i valori accanto.',
    'calc.limit.point.hint.substitute': 'Sostituisci prima {a}.',
    'calc.limit.point.hint.substitute-den':
      'Il denominatore in {a} non è 0, quindi puoi semplicemente sostituire.',
    'calc.limit.point.hint.zero':
      'Sostituisci {a}. Che cosa ottieni nel numeratore e nel denominatore?',
    'calc.limit.point.hint.factor':
      'Numeratore e denominatore hanno entrambi il fattore {f}. Scomponi e semplifica.',
    'calc.limit.point.hint.abs':
      'Ti servono solo i valori {side, select, left {a sinistra di {a}, cioè x < {a}} other {a destra di {a}, cioè x > {a}}}.',
    'calc.limit.point.hint.abs-sign':
      'Lì {lin} è {side, select, left {negativo, quindi il valore assoluto è il suo opposto} other {positivo, quindi il valore assoluto è il numero stesso}}.',
    'calc.limit.point.hint.piece':
      '{side, select, left {Per x < {a} vale la prima parte.} right {Per x > {a} vale l’ultima parte.} other {Determina il limite da sinistra e da destra.}}',
    'calc.limit.point.hint.piece-value': 'Il valore esattamente nel punto non conta per il limite.',
    'calc.limit.point.hint.pole': 'Sostituisci {a}: il denominatore diventa 0, il numeratore no.',
    'calc.limit.point.hint.pole-sign':
      'Determina i segni di numeratore e denominatore dal lato da cui viene x.',
    'calc.limit.point.feedback.zero-over-zero':
      '{q} non è 0, ma un segnale: numeratore e denominatore hanno il fattore {f}. Scomponi, semplifica e solo dopo sostituisci.',
    'calc.limit.point.feedback.sign-in-factor':
      'Controlla i tuoi fattori: deve valere {eq}. Moltiplica per verificare.',
    'calc.limit.point.feedback.at-value':
      'Questo è il valore della funzione in {a}. Il limite chiede a quale valore si avvicina f vicino ad {a}, non che cosa succede esattamente in {a}.',
    'calc.limit.point.feedback.abs-sign':
      'Fai attenzione al lato: {side, select, left {per x < {a} {lin} è negativo, quindi il valore assoluto è il suo opposto.} other {per x > {a} {lin} è positivo, quindi il valore assoluto è uguale a {lin}.}}',
    'calc.limit.point.lesson.approach':
      'Prendi {f}. In x = 2 la funzione f non è definita, perché il denominatore sarebbe 0. La tabella mostra valori sempre più vicini a 2, da sinistra e da destra. Si avvicinano sempre più a 4.',
    'calc.limit.point.lesson.value':
      'Si scrive {eq}. Il limite è 4, anche se f in 2 non ha alcun valore: chiede solo che cosa succede vicino al punto.',
    'calc.limit.point.lesson.sides':
      'Da sinistra si scrive {left}, da destra {right}. Il limite esiste esattamente quando i due sono uguali.',
    'calc.limit.point.lesson.zero':
      'Se la sostituzione dà {q}, numeratore e denominatore hanno il fattore comune {f}.',
    'calc.limit.point.lesson.cancel':
      'Scomponi e semplifica: {eq}. Per x ≠ 2 è semplicemente {rest}. Ora sostituisci 2 e ottieni 4.',
    'calc.limit.point.lesson.hole':
      'Il grafico è la retta {line} con un buco in (2|4). Un buco così si chiama lacuna eliminabile.',
    'calc.limit.point.lesson.practice': 'Ora tocca a te: determina il limite.',
    'calc.limit.infinity.prompt.limit': 'Determina {lim}.',
    'calc.limit.infinity.prompt.horizontal':
      'È data {f}. L’asintoto orizzontale ha equazione y = c. Determina c.',
    'calc.limit.infinity.prompt.vertical':
      'È data {f}. Il grafico ha esattamente un asintoto verticale x = a. Determina a.',
    'calc.limit.infinity.step.degrees': 'Il numeratore ha grado {m}, il denominatore grado {n}.',
    'calc.limit.infinity.step.smaller':
      'Dividi numeratore e denominatore per {xn}. Nel numeratore ogni termine tende a 0, nel denominatore resta {b}. La frazione tende quindi a 0.',
    'calc.limit.infinity.step.equal':
      'Per |x| molto grande contano solo le potenze più alte: {eq}.',
    'calc.limit.infinity.step.larger':
      'Per |x| molto grande contano solo le potenze più alte: {eq}. Per x che tende a {to, select, plus {più infinito} other {meno infinito}} cresce oltre ogni limite.',
    'calc.limit.infinity.step.result': 'Quindi {eq}.',
    'calc.limit.infinity.step.horizontal': 'L’asintoto orizzontale è {eq}.',
    'calc.limit.infinity.step.basic': 'Fa parte delle conoscenze di base: {eq}.',
    'calc.limit.infinity.step.basic-zero': 'La parte con x tende quindi a 0. Resta {k}.',
    'calc.limit.infinity.step.basic-inf':
      '{sign, select, one {Senza fattore davanti il segno resta.} pos {Il fattore {c} è positivo, il segno resta.} other {Il fattore {c} è negativo, il segno si inverte.}} Aggiungere una costante non cambia nulla.',
    'calc.limit.infinity.step.vertical-factor': 'Scomponi numeratore e denominatore: {f}.',
    'calc.limit.infinity.step.vertical-hole':
      'Il fattore {f} si semplifica: {rest}. In x = {r} c’è quindi una lacuna, non un asintoto.',
    'calc.limit.infinity.step.vertical-pole':
      'Nel denominatore resta lo zero {a}, e il numeratore lì non è 0. L’asintoto verticale è {eq}.',
    'calc.limit.infinity.hint.basic':
      'Che cosa fa {g} quando x tende a {to, select, plus {più infinito} other {meno infinito}}? Prova x = {to, select, plus {1000} other {−1000}}.',
    'calc.limit.infinity.hint.basic-parts':
      'Una parte che tende a 0 sparisce. Un fattore cambia al massimo il segno.',
    'calc.limit.infinity.hint.degrees': 'Confronta il grado di numeratore e denominatore.',
    'calc.limit.infinity.hint.leading':
      'Per |x| molto grande contano solo le potenze più alte: {q}.',
    'calc.limit.infinity.hint.horizontal':
      'L’asintoto orizzontale è il limite per x che tende a infinito.',
    'calc.limit.infinity.hint.vertical': 'Scomponi numeratore e denominatore.',
    'calc.limit.infinity.hint.vertical-cancel':
      'Un fattore che si semplifica dà una lacuna, non un asintoto.',
    'calc.limit.infinity.feedback.degree-leading':
      'A parità di grado dividi i coefficienti direttori: {a} diviso {b}, non {a} meno {b}.',
    'calc.limit.infinity.feedback.reciprocal-ratio':
      'La frazione è capovolta. Il coefficiente direttore del numeratore va in alto: {eq}.',
    'calc.limit.infinity.feedback.lower-term':
      'Hai confrontato le costanti. Per x molto grande contano le potenze più alte, le costanti pesano poco.',
    'calc.limit.infinity.feedback.degree-smaller-one':
      'Il denominatore ha grado più alto e cresce più in fretta del numeratore. Per questo la frazione tende a 0.',
    'calc.limit.infinity.feedback.hole-as-pole':
      'In x = {r} anche il numeratore è 0. Il fattore {f} si semplifica, lì c’è solo una lacuna.',
    'calc.limit.infinity.lesson.basic':
      'Per x molto grande 1/x diventa arbitrariamente piccolo: {eq}. Così anche 1/x² ed e alla meno x tendono a 0, mentre x², e alla x e ln x crescono oltre ogni limite.',
    'calc.limit.infinity.lesson.leading':
      'In (3x² + 1)/(2x² − 5), per x grande contano solo 3x² e 2x². I termini piccoli pesano sempre meno: {eq}.',
    'calc.limit.infinity.lesson.cases':
      'Confronta i gradi. Se il grado del numeratore è minore, la frazione tende a 0. A parità di grado tende al rapporto dei coefficienti direttori. Se il grado del numeratore è maggiore, non c’è un limite finito.',
    'calc.limit.infinity.lesson.practice': 'Ora tocca a te: determina il limite.',
    'calc.continuity.prompt.classify':
      'Per una funzione f vale {left} e {right}. {v, select, given {Inoltre {value}.} other {In {a} la funzione f non è definita.}} Che cosa c’è in x = {a}?',
    'calc.continuity.prompt.side': 'È data {f}. Determina {lim}.',
    'calc.continuity.prompt.param':
      'È data {f}. Determina k in modo che f sia continua in x = {a}.',
    'calc.continuity.prompt.fill':
      'Vale {f} per x ≠ {a}, e {given}. Determina k in modo che f sia continua in x = {a}.',
    'calc.continuity.prompt.two': 'È data {f}. Determina a e b in modo che f sia continua ovunque.',
    'calc.continuity.option.continuous': 'continua',
    'calc.continuity.option.removable': 'discontinuità eliminabile (lacuna)',
    'calc.continuity.option.jump': 'salto',
    'calc.continuity.option.pole': 'polo',
    'calc.continuity.step.three':
      'Continua in {a} significa: limite da sinistra = limite da destra = valore della funzione.',
    'calc.continuity.step.classify-pole': 'I valori crescono oltre ogni limite in {a}: è un polo.',
    'calc.continuity.step.classify-jump':
      'Da sinistra {l}, da destra {r}: i lati sono diversi. È un salto.',
    'calc.continuity.step.classify-continuous':
      'Entrambi i lati danno {l}, e anche il valore della funzione è {l}: lì f è continua.',
    'calc.continuity.step.classify-removable':
      'Entrambi i lati danno {l}, il limite esiste. {v, select, given {Ma il valore della funzione è {value}.} other {Ma lì f non è definita.}} È una discontinuità eliminabile.',
    'calc.continuity.step.side-left': 'A sinistra di {a}, cioè per x < {a}, vale {f}.',
    'calc.continuity.step.side-right': 'A destra di {a}, cioè per x > {a}, vale {f}.',
    'calc.continuity.step.side-insert': 'Questa parte è un polinomio. Sostituisci {a}, dà {v}.',
    'calc.continuity.step.result': 'Quindi {eq}.',
    'calc.continuity.step.param-condition':
      'Continua in {a} significa: la parte sinistra e la parte destra hanno lo stesso valore in x = {a}.',
    'calc.continuity.step.param-insert': 'Sostituisci {a} in entrambe le parti: {eq}.',
    'calc.continuity.step.param-solve': 'Risolvi rispetto a k: {eq}, quindi {k}.',
    'calc.continuity.step.fill-condition':
      'Continua in {a} significa: il valore della funzione deve essere uguale al limite per x che tende a {a}.',
    'calc.continuity.step.fill-limit': 'Scomponi e semplifica: {f}. Quindi {eq}.',
    'calc.continuity.step.fill-result': 'Così la lacuna è chiusa: {eq}.',
    'calc.continuity.step.two-join': 'In x = {x} le parti devono combaciare: {eq}.',
    'calc.continuity.step.two-subtract':
      'Sottrai la prima equazione dalla seconda: {eq}, quindi {a}.',
    'calc.continuity.step.two-b': 'Sostituisci nella prima equazione: {eq}, quindi {b}.',
    'calc.continuity.step.two-result': 'Quindi {a} e {b}. Nei campi: {entry}.',
    'calc.continuity.hint.classify':
      'Confronta il limite da sinistra, quello da destra e il valore della funzione.',
    'calc.continuity.hint.classify-kinds':
      'Lati diversi: salto. Lati uguali, ma valore della funzione diverso o non definito: eliminabile. Valori illimitati: polo.',
    'calc.continuity.hint.side':
      '{side, select, left {Da sinistra, cioè per x < {a}, vale la parte superiore.} other {Da destra, cioè per x > {a}, vale la parte inferiore.}}',
    'calc.continuity.hint.side-insert': 'Sostituisci {a} in questa parte.',
    'calc.continuity.hint.param':
      'Sostituisci {a} in entrambe le parti. I valori devono essere uguali.',
    'calc.continuity.hint.param-solve': 'Ne risulta un’equazione lineare in k.',
    'calc.continuity.hint.fill': 'k deve essere uguale al limite per x che tende a {a}.',
    'calc.continuity.hint.fill-factor': 'Scomponi il numeratore: contiene il fattore {f}.',
    'calc.continuity.hint.two': 'Imposta un’equazione in x = {p} e una in x = {r}.',
    'calc.continuity.hint.two-solve': 'Sottrai le due equazioni, così b sparisce.',
    'calc.continuity.feedback.sign-slip':
      'Controlla i segni quando trasformi. Sostituisci il tuo risultato per verificare: entrambe le parti devono dare lo stesso valore.',
    'calc.continuity.feedback.at-value':
      'Questo è il valore della funzione in {a}, appartiene alla parte destra. Da sinistra conta solo la parte sinistra.',
    'calc.continuity.lesson.pencil':
      'Una prima immagine: f è continua in a se puoi disegnare lì il grafico senza sollevare la matita.',
    'calc.continuity.lesson.three':
      'Più precisamente: f(a) è definita, il limite per x che tende ad a esiste, ed è uguale a f(a). In breve: sinistra = destra = f(a).',
    'calc.continuity.lesson.kinds':
      'Se manca una condizione, f è discontinua in a: c’è una lacuna eliminabile, un salto o un polo. Nelle funzioni definite a tratti uguagli le parti nel punto di raccordo.',
    'calc.continuity.lesson.practice': 'Ora tocca a te: la funzione è continua lì?',
    'calc.limits.summary.h-point': 'Limite in un punto',
    'calc.limits.summary.point':
      'Il limite L dice a quale valore si avvicina f(x) quando x tende ad a (con x ≠ a). Il valore f(a) non conta.',
    'calc.limits.summary.approach':
      'Tabella dei valori di (x² − 4)/(x − 2): da entrambi i lati i valori si avvicinano a 4. In 2 la funzione f non è definita.',
    'calc.limits.summary.cancel':
      'Se la sostituzione dà 0/0: scomporre, semplificare il fattore comune, poi sostituire. Il grafico ha lì una lacuna eliminabile.',
    'calc.limits.summary.sides':
      'Limiti unilaterali: da sinistra (x < a) e da destra (x > a). Il limite esiste se i due sono uguali. Se la sostituzione dà c/0 con c ≠ 0, lì c’è un polo; i segni su ogni lato decidono tra +∞ e −∞.',
    'calc.limits.summary.h-infinity': 'Comportamento all’infinito',
    'calc.limits.summary.infinity':
      'Nelle funzioni razionali decidono i gradi m (numeratore) e n (denominatore) e i coefficienti direttori a e b.',
    'calc.limits.summary.asymptotes':
      'Se il limite per x che tende a ±∞ è un numero c, y = c è un asintoto orizzontale. Gli asintoti verticali stanno negli zeri del denominatore che restano dopo la semplificazione; gli altri sono lacune.',
    'calc.limits.summary.h-continuity': 'Continuità',
    'calc.limits.summary.continuity':
      'f è continua in a se f(a) è definita e il limite da sinistra, quello da destra e f(a) coincidono. Nelle funzioni definite a tratti uguagli le parti nel punto di raccordo.',
    'calc.limits.summary.word.limit': 'limite',
    'calc.limits.summary.word.limit.meaning': 'Il valore a cui f(x) si avvicina quanto si vuole.',
    'calc.limits.summary.word.one-sided': 'limite unilaterale',
    'calc.limits.summary.word.one-sided.meaning':
      'Il limite solo da sinistra (x < a) o solo da destra (x > a).',
    'calc.limits.summary.word.gap': 'lacuna eliminabile',
    'calc.limits.summary.word.gap.meaning':
      'Un punto in cui manca o è sbagliato soltanto il valore; il limite esiste.',
    'calc.limits.summary.word.pole': 'polo',
    'calc.limits.summary.word.pole.meaning': 'Un punto in cui i valori crescono oltre ogni limite.',
    'calc.limits.summary.word.asymptote': 'asintoto',
    'calc.limits.summary.word.asymptote.meaning':
      'Una retta a cui il grafico si avvicina sempre più.',
    'calc.limits.summary.word.continuous': 'continua',
    'calc.limits.summary.word.continuous.meaning':
      'Senza salto e senza buco: sinistra = destra = f(a).',
    'calc.limits.summary.word.jump': 'salto',
    'calc.limits.summary.word.jump.meaning':
      'Un punto in cui i limiti da sinistra e da destra sono diversi.',
    'calc.limits.use.speed.who': 'Una studentessa con un cronometro',
    'calc.limits.use.speed.said':
      'Un sasso cade in un pozzo. Dopo t secondi è profondo circa 5t² metri. La velocità media tra 2 s e 2 s + h si avvicina a 20 m/s quanto più h diventa piccolo. Questo limite è la velocità esattamente dopo 2 secondi: l’idea della derivata.',
    'calc.limits.use.speed.interval': 'Intervallo di tempo h in s',
    'calc.limits.use.speed.average': 'Velocità media',
    'calc.limits.use.tank.who': 'Un proprietario con una cisterna per l’acqua piovana',
    'calc.limits.use.tank.said':
      'Un modello di esempio: dopo t minuti nella cisterna ci sono 1000t/(t + 10) litri. La cisterna si riempie sempre più lentamente. Per t che tende a infinito la quantità tende a 1000 litri, l’asintoto orizzontale.',
    'calc.limits.use.tank.time': 'Tempo t in minuti',
    'calc.limits.use.tank.volume': 'Acqua nella cisterna',
    'calc.limits.use.tariff.who': 'Un’apprendista impiegata di commercio in un reparto spedizioni',
    'calc.limits.use.tariff.said':
      'L’affrancatura dipende dal peso a gradini: fino a un limite di peso vale un prezzo, oltre il successivo. A ogni limite il prezzo salta. In matematica sono salti, il prezzo lì è discontinuo.',
    'calc.limits.use.later.who': 'Una studentessa di ingegneria',
    'calc.limits.use.later.said':
      'I limiti sono soprattutto un passo verso la derivata e l’integrale. All’università si aggiunge la definizione precisa, e la continuità diventa importante per segnali e modelli dei materiali.',
  },
  en: {
    'calc.limits.w.inf': 'infinity',
    'calc.limits.w.plus-inf': 'plus infinity',
    'calc.limits.w.minus-inf': 'minus infinity',
    'calc.limits.w.lim-both': 'the limit of {body} as x approaches {to}',
    'calc.limits.w.lim-left': 'the limit of {body} as x approaches {to} from the left',
    'calc.limits.w.lim-right': 'the limit of {body} as x approaches {to} from the right',
    'calc.limits.w.equals': 'equals',
    'calc.limits.w.cond.lt': 'for x less than {a}',
    'calc.limits.w.cond.eq': 'for x equal to {a}',
    'calc.limits.w.cond.gt': 'for x greater than {a}',
    'calc.limits.w.cond.ge': 'for x greater than or equal to {a}',
    'calc.limits.w.cond.between': 'for x from {lo} to {hi}',
    'calc.limits.w.piecewise': 'f of x, defined as: {parts}',
    'calc.limit.point.prompt.table':
      'The table shows values of a function f near x = {a}. {fa, select, given {Also, {given}.} other {The function is not defined at {a}.}} Find {lim}.',
    'calc.limit.point.prompt.limit': 'Find {lim}.',
    'calc.limit.point.prompt.pole': 'What is {lim}?',
    'calc.limit.point.prompt.gap-value': 'Let {f} for x ≠ {a}, and {given}. Find {lim}.',
    'calc.limit.point.prompt.piece': 'Consider {f}. Find {lim}.',
    'calc.limit.point.option.none': 'does not exist',
    'calc.limit.point.step.zero':
      'Substitute {a}: numerator and denominator both become 0, giving {q}. That is not a number but a signal: factor.',
    'calc.limit.point.step.result': 'So {eq}.',
    'calc.limit.point.step.table-left':
      'From the left (x < {a}) the values {v1}, {v2}, {v3} come ever closer to {l}.',
    'calc.limit.point.step.table-right':
      'From the right (x > {a}) the same: {v1}, {v2}, {v3} come ever closer to {l}.',
    'calc.limit.point.step.ignore-value':
      'That {given} does not matter: the limit only asks about the values near the point, not at it.',
    'calc.limit.point.step.substitute':
      'The denominator is not 0 at x = {a}. So just substitute: {eq}.',
    'calc.limit.point.step.factor': 'Factor the numerator: {eq}.',
    'calc.limit.point.step.factor-both':
      'Factor the numerator and the denominator: {num} and {den}.',
    'calc.limit.point.step.cancel': 'Cancel {f}. You may, because for the limit x ≠ {a}: {eq}.',
    'calc.limit.point.step.insert': 'Now you can substitute: {eq}.',
    'calc.limit.point.step.abs-left': 'Left of {a}, x < {a}, so {lin} is negative. Then {eq}.',
    'calc.limit.point.step.abs-right': 'Right of {a}, x > {a}, so {lin} is positive. Then {eq}.',
    'calc.limit.point.step.abs-cancel':
      'Cancel: for {side, select, left {x < {a}} other {x > {a}}}, {eq}, a constant.',
    'calc.limit.point.step.piece-left':
      'Left of {a} the first piece applies. Substitute {a}: {eq}.',
    'calc.limit.point.step.piece-right':
      'Right of {a} the last piece applies. Substitute {a}: {eq}.',
    'calc.limit.point.step.piece-equal': 'Both sides give {v}: the limit exists and equals {v}.',
    'calc.limit.point.step.pole':
      'Substitute {a}: the numerator becomes {n}, the denominator 0. That gives {q}: there is a pole at x = {a}, the values grow without bound.',
    'calc.limit.point.step.pole-side':
      '{side, select, left {Left of {a}} other {Right of {a}}} the denominator is {power, select, square {a square and so } other {}}{sign, select, pos {positive} other {negative}}, and the numerator is {num, select, pos {positive} other {negative}}. So {eq}.',
    'calc.limit.point.step.pole-none':
      'The two sides go in different directions: the limit does not exist.',
    'calc.limit.point.hint.table':
      'Look for the number that the values of f come ever closer to, from the left and from the right.',
    'calc.limit.point.hint.table-value':
      'The value exactly at x = {a} does not count, only the values next to it.',
    'calc.limit.point.hint.substitute': 'First substitute {a}.',
    'calc.limit.point.hint.substitute-den':
      'The denominator is not 0 at {a}, so you may simply substitute.',
    'calc.limit.point.hint.zero':
      'Substitute {a}. What do you get in the numerator and the denominator?',
    'calc.limit.point.hint.factor':
      'The numerator and the denominator both have the factor {f}. Factor and cancel.',
    'calc.limit.point.hint.abs':
      'You only need the values {side, select, left {left of {a}, so x < {a}} other {right of {a}, so x > {a}}}.',
    'calc.limit.point.hint.abs-sign':
      'There {lin} is {side, select, left {negative, so its absolute value is its negative} other {positive, so its absolute value is the number itself}}.',
    'calc.limit.point.hint.piece':
      '{side, select, left {For x < {a} the first piece applies.} right {For x > {a} the last piece applies.} other {Find the limit from the left and from the right.}}',
    'calc.limit.point.hint.piece-value':
      'The value exactly at the point does not count for the limit.',
    'calc.limit.point.hint.pole':
      'Substitute {a}: the denominator becomes 0, the numerator does not.',
    'calc.limit.point.hint.pole-sign':
      'Find the signs of the numerator and the denominator on the side x comes from.',
    'calc.limit.point.feedback.zero-over-zero':
      '{q} is not 0 but a signal: the numerator and the denominator have the factor {f}. Factor, cancel, and only then substitute.',
    'calc.limit.point.feedback.sign-in-factor':
      'Check your factors: {eq} must hold. Multiply out to check.',
    'calc.limit.point.feedback.at-value':
      'That is the value of the function at {a}. The limit asks which value f approaches near {a}, not what happens exactly at {a}.',
    'calc.limit.point.feedback.abs-sign':
      'Watch the side: {side, select, left {for x < {a}, {lin} is negative, so its absolute value is its negative.} other {for x > {a}, {lin} is positive, so its absolute value equals {lin}.}}',
    'calc.limit.point.lesson.approach':
      'Take {f}. At x = 2, f is not defined because the denominator would be 0. The table shows values closer and closer to 2, from the left and from the right. They come ever closer to 4.',
    'calc.limit.point.lesson.value':
      'We write {eq}. The limit is 4 although f has no value at 2: it only asks what happens near the point.',
    'calc.limit.point.lesson.sides':
      'From the left we write {left}, from the right {right}. The limit exists exactly when both are equal.',
    'calc.limit.point.lesson.zero':
      'If substituting gives {q}, the numerator and the denominator have the common factor {f}.',
    'calc.limit.point.lesson.cancel':
      'Factor and cancel: {eq}. For x ≠ 2 this is simply {rest}. Now substitute 2 and you get 4.',
    'calc.limit.point.lesson.hole':
      'The graph is the line {line} with a hole at (2|4). Such a hole is called a removable gap.',
    'calc.limit.point.lesson.practice': 'Your turn: find the limit.',
    'calc.limit.infinity.prompt.limit': 'Find {lim}.',
    'calc.limit.infinity.prompt.horizontal':
      'Here is {f}. The horizontal asymptote has the equation y = c. Find c.',
    'calc.limit.infinity.prompt.vertical':
      'Here is {f}. The graph has exactly one vertical asymptote x = a. Find a.',
    'calc.limit.infinity.step.degrees': 'The numerator has degree {m}, the denominator degree {n}.',
    'calc.limit.infinity.step.smaller':
      'Divide the numerator and the denominator by {xn}. In the numerator every term tends to 0, in the denominator {b} remains. So the fraction tends to 0.',
    'calc.limit.infinity.step.equal': 'For very large |x| only the highest powers count: {eq}.',
    'calc.limit.infinity.step.larger':
      'For very large |x| only the highest powers count: {eq}. This grows without bound as x tends to {to, select, plus {plus infinity} other {minus infinity}}.',
    'calc.limit.infinity.step.result': 'So {eq}.',
    'calc.limit.infinity.step.horizontal': 'The horizontal asymptote is {eq}.',
    'calc.limit.infinity.step.basic': 'This is basic knowledge: {eq}.',
    'calc.limit.infinity.step.basic-zero': 'So the part with x tends to 0. What remains is {k}.',
    'calc.limit.infinity.step.basic-inf':
      '{sign, select, one {With no factor in front, the sign stays.} pos {The factor {c} is positive, the sign stays.} other {The factor {c} is negative, the sign turns.}} Adding a constant changes nothing.',
    'calc.limit.infinity.step.vertical-factor': 'Factor the numerator and the denominator: {f}.',
    'calc.limit.infinity.step.vertical-hole':
      'The factor {f} cancels: {rest}. So at x = {r} there is a hole, not an asymptote.',
    'calc.limit.infinity.step.vertical-pole':
      'The denominator still has the zero {a}, and the numerator is not 0 there. The vertical asymptote is {eq}.',
    'calc.limit.infinity.hint.basic':
      'What does {g} do as x tends to {to, select, plus {plus infinity} other {minus infinity}}? Try x = {to, select, plus {1000} other {−1000}}.',
    'calc.limit.infinity.hint.basic-parts':
      'A part that tends to 0 drops out. A factor changes at most the sign.',
    'calc.limit.infinity.hint.degrees': 'Compare the degrees of the numerator and the denominator.',
    'calc.limit.infinity.hint.leading': 'For very large |x| only the highest powers count: {q}.',
    'calc.limit.infinity.hint.horizontal':
      'The horizontal asymptote is the limit as x tends to infinity.',
    'calc.limit.infinity.hint.vertical': 'Factor the numerator and the denominator.',
    'calc.limit.infinity.hint.vertical-cancel':
      'A factor that cancels gives a hole, not an asymptote.',
    'calc.limit.infinity.feedback.degree-leading':
      'With equal degrees you divide the leading coefficients: {a} divided by {b}, not {a} minus {b}.',
    'calc.limit.infinity.feedback.reciprocal-ratio':
      'The fraction is upside down. The leading coefficient of the numerator goes on top: {eq}.',
    'calc.limit.infinity.feedback.lower-term':
      'You compared the constants. For very large x the highest powers count; the constants hardly matter.',
    'calc.limit.infinity.feedback.degree-smaller-one':
      'The denominator has the higher degree and grows faster than the numerator. So the fraction tends to 0.',
    'calc.limit.infinity.feedback.hole-as-pole':
      'At x = {r} the numerator is 0 as well. The factor {f} cancels, so there is only a hole.',
    'calc.limit.infinity.lesson.basic':
      'For very large x, 1/x becomes as small as you like: {eq}. Likewise 1/x² and e to the minus x tend to 0, while x², e to the x and ln x grow without bound.',
    'calc.limit.infinity.lesson.leading':
      'In (3x² + 1)/(2x² − 5), for large x only 3x² and 2x² count. The small terms matter less and less: {eq}.',
    'calc.limit.infinity.lesson.cases':
      'Compare the degrees. If the numerator degree is smaller, the fraction tends to 0. With equal degrees it tends to the ratio of the leading coefficients. If the numerator degree is larger, there is no finite limit.',
    'calc.limit.infinity.lesson.practice': 'Your turn: find the limit.',
    'calc.continuity.prompt.classify':
      'For a function f, {left} and {right}. {v, select, given {Also, {value}.} other {The function is not defined at {a}.}} What happens at x = {a}?',
    'calc.continuity.prompt.side': 'Consider {f}. Find {lim}.',
    'calc.continuity.prompt.param': 'Consider {f}. Find k so that f is continuous at x = {a}.',
    'calc.continuity.prompt.fill':
      'Let {f} for x ≠ {a}, and {given}. Find k so that f is continuous at x = {a}.',
    'calc.continuity.prompt.two': 'Consider {f}. Find a and b so that f is continuous everywhere.',
    'calc.continuity.option.continuous': 'continuous',
    'calc.continuity.option.removable': 'removable discontinuity (gap)',
    'calc.continuity.option.jump': 'jump',
    'calc.continuity.option.pole': 'pole',
    'calc.continuity.step.three':
      'Continuous at {a} means: limit from the left = limit from the right = value of the function.',
    'calc.continuity.step.classify-pole': 'The values grow without bound at {a}: this is a pole.',
    'calc.continuity.step.classify-jump':
      'From the left {l}, from the right {r}: the sides differ. This is a jump.',
    'calc.continuity.step.classify-continuous':
      'Both sides give {l}, and the value of the function is {l} too: f is continuous there.',
    'calc.continuity.step.classify-removable':
      'Both sides give {l}, so the limit exists. {v, select, given {But the value of the function is {value}.} other {But f is not defined there.}} This is a removable discontinuity.',
    'calc.continuity.step.side-left': 'Left of {a}, so for x < {a}, {f}.',
    'calc.continuity.step.side-right': 'Right of {a}, so for x > {a}, {f}.',
    'calc.continuity.step.side-insert': 'This piece is a polynomial. Substitute {a}: it gives {v}.',
    'calc.continuity.step.result': 'So {eq}.',
    'calc.continuity.step.param-condition':
      'Continuous at {a} means: the left and the right piece have the same value at x = {a}.',
    'calc.continuity.step.param-insert': 'Substitute {a} into both pieces: {eq}.',
    'calc.continuity.step.param-solve': 'Solve for k: {eq}, so {k}.',
    'calc.continuity.step.fill-condition':
      'Continuous at {a} means: the value of the function must equal the limit as x approaches {a}.',
    'calc.continuity.step.fill-limit': 'Factor and cancel: {f}. So {eq}.',
    'calc.continuity.step.fill-result': 'This closes the gap: {eq}.',
    'calc.continuity.step.two-join': 'At x = {x} the pieces must fit together: {eq}.',
    'calc.continuity.step.two-subtract':
      'Subtract the first equation from the second: {eq}, so {a}.',
    'calc.continuity.step.two-b': 'Substitute into the first equation: {eq}, so {b}.',
    'calc.continuity.step.two-result': 'So {a} and {b}. In the boxes: {entry}.',
    'calc.continuity.hint.classify':
      'Compare the limit from the left, the limit from the right and the value of the function.',
    'calc.continuity.hint.classify-kinds':
      'Sides differ: jump. Sides equal but the value different or missing: removable. Values unbounded: pole.',
    'calc.continuity.hint.side':
      '{side, select, left {From the left, so for x < {a}, the upper piece applies.} other {From the right, so for x > {a}, the lower piece applies.}}',
    'calc.continuity.hint.side-insert': 'Substitute {a} into this piece.',
    'calc.continuity.hint.param': 'Substitute {a} into both pieces. The values must be equal.',
    'calc.continuity.hint.param-solve': 'This gives a linear equation for k.',
    'calc.continuity.hint.fill': 'k must equal the limit as x approaches {a}.',
    'calc.continuity.hint.fill-factor': 'Factor the numerator: it contains the factor {f}.',
    'calc.continuity.hint.two': 'Set up one equation at x = {p} and one at x = {r}.',
    'calc.continuity.hint.two-solve': 'Subtract the two equations, then b drops out.',
    'calc.continuity.feedback.sign-slip':
      'Check the signs when you rearrange. Substitute your result to check: both pieces must give the same value.',
    'calc.continuity.feedback.at-value':
      'That is the value of the function at {a}; it belongs to the right piece. From the left only the left piece counts.',
    'calc.continuity.lesson.pencil':
      'A first picture: f is continuous at a if you can draw the graph there without lifting the pencil.',
    'calc.continuity.lesson.three':
      'Precisely: f(a) is defined, the limit as x approaches a exists, and it equals f(a). In short: left = right = f(a).',
    'calc.continuity.lesson.kinds':
      'If a condition fails, f is discontinuous at a: there is a removable gap, a jump or a pole. For a piecewise function, set the pieces equal at the join.',
    'calc.continuity.lesson.practice': 'Your turn: is the function continuous there?',
    'calc.limits.summary.h-point': 'The limit at a point',
    'calc.limits.summary.point':
      'The limit L tells which value f(x) approaches as x tends to a (with x ≠ a). The value f(a) plays no part.',
    'calc.limits.summary.approach':
      'Value table of (x² − 4)/(x − 2): from both sides the values approach 4. At 2 itself, f is not defined.',
    'calc.limits.summary.cancel':
      'If substituting gives 0/0: factor, cancel the common factor, then substitute. The graph has a removable gap there.',
    'calc.limits.summary.sides':
      'One-sided limits: from the left (x < a) and from the right (x > a). The limit exists if both are equal. If substituting gives c/0 with c ≠ 0, there is a pole; the signs on each side decide between +∞ and −∞.',
    'calc.limits.summary.h-infinity': 'Behaviour at infinity',
    'calc.limits.summary.infinity':
      'For rational functions the degrees m (numerator) and n (denominator) and the leading coefficients a and b decide.',
    'calc.limits.summary.asymptotes':
      'If the limit as x tends to ±∞ is a number c, then y = c is a horizontal asymptote. Vertical asymptotes lie at the zeros of the denominator that remain after cancelling; the others are holes.',
    'calc.limits.summary.h-continuity': 'Continuity',
    'calc.limits.summary.continuity':
      'f is continuous at a if f(a) is defined and the limit from the left, the limit from the right and f(a) agree. For a piecewise function, set the pieces equal at the join.',
    'calc.limits.summary.word.limit': 'limit',
    'calc.limits.summary.word.limit.meaning': 'The value that f(x) gets as close to as you like.',
    'calc.limits.summary.word.one-sided': 'one-sided limit',
    'calc.limits.summary.word.one-sided.meaning':
      'The limit only from the left (x < a) or only from the right (x > a).',
    'calc.limits.summary.word.gap': 'removable gap',
    'calc.limits.summary.word.gap.meaning':
      'A point where only one point of the graph is missing or wrong; the limit exists.',
    'calc.limits.summary.word.pole': 'pole',
    'calc.limits.summary.word.pole.meaning': 'A point where the values grow without bound.',
    'calc.limits.summary.word.asymptote': 'asymptote',
    'calc.limits.summary.word.asymptote.meaning': 'A line that the graph comes ever closer to.',
    'calc.limits.summary.word.continuous': 'continuous',
    'calc.limits.summary.word.continuous.meaning':
      'Without a jump and without a hole: left = right = f(a).',
    'calc.limits.summary.word.jump': 'jump',
    'calc.limits.summary.word.jump.meaning':
      'A point where the limits from the left and from the right differ.',
    'calc.limits.use.speed.who': 'A student with a stopwatch',
    'calc.limits.use.speed.said':
      'A stone falls into a shaft. After t seconds it is about 5t² metres deep. The average speed between 2 s and 2 s + h approaches 20 m/s as h gets smaller. This limit is the speed at exactly 2 seconds: the idea of the derivative.',
    'calc.limits.use.speed.interval': 'Time span h in s',
    'calc.limits.use.speed.average': 'Average speed',
    'calc.limits.use.tank.who': 'A home owner with a rainwater tank',
    'calc.limits.use.tank.said':
      'An example model: after t minutes there are 1000t/(t + 10) litres in the tank. The tank fills more and more slowly. As t tends to infinity the amount tends to 1000 litres, the horizontal asymptote.',
    'calc.limits.use.tank.time': 'Time t in minutes',
    'calc.limits.use.tank.volume': 'Water in the tank',
    'calc.limits.use.tariff.who': 'A commercial apprentice in a shipping department',
    'calc.limits.use.tariff.said':
      'Postage depends on the weight in steps: up to a weight limit one price applies, above it the next. At every limit the price jumps. Mathematically these are jumps: the price is discontinuous there.',
    'calc.limits.use.later.who': 'An engineering student',
    'calc.limits.use.later.said':
      'Limits are above all a step towards the derivative and the integral. At university the precise definition follows, and continuity matters for signals and material models.',
  },
  rm: {
    'calc.limits.w.inf': 'infinit',
    'calc.limits.w.plus-inf': 'plus infinit',
    'calc.limits.w.minus-inf': 'minus infinit',
    'calc.limits.w.lim-both': 'valur limita da {body} per x che tenda a {to}',
    'calc.limits.w.lim-left': 'valur limita da sanestra da {body} per x che tenda a {to}',
    'calc.limits.w.lim-right': 'valur limita da dretga da {body} per x che tenda a {to}',
    'calc.limits.w.equals': 'è egal a',
    'calc.limits.w.cond.lt': 'per x pli pitschen che {a}',
    'calc.limits.w.cond.eq': 'per x egal a {a}',
    'calc.limits.w.cond.gt': 'per x pli grond che {a}',
    'calc.limits.w.cond.ge': 'per x pli grond u egal a {a}',
    'calc.limits.w.cond.between': 'per x da {lo} fin {hi}',
    'calc.limits.w.piecewise': 'f da x, definida sco: {parts}',
    'calc.limit.point.prompt.table':
      'La tabella mussa valurs d’ina funcziun f datiers da x = {a}. {fa, select, given {Igl è {given}.} other {Tar {a} n’è f betg definida.}} Determinescha {lim}.',
    'calc.limit.point.prompt.limit': 'Determinescha {lim}.',
    'calc.limit.point.prompt.pole': 'Tge vala per {lim}?',
    'calc.limit.point.prompt.gap-value': 'Igl è {f} per x ≠ {a}, e {given}. Determinescha {lim}.',
    'calc.limit.point.prompt.piece': 'Dà è {f}. Determinescha {lim}.',
    'calc.limit.point.option.none': 'exista betg',
    'calc.limit.point.step.zero':
      'Metta si {a}: il dumbrader e il numnader daventan omadus 0, i resulta {q}. Quai n’è nagin dumber, mabain in segn: fa facturs.',
    'calc.limit.point.step.result': 'Pia {eq}.',
    'calc.limit.point.step.table-left':
      'Da sanestra (x < {a}) s’avischinan las valurs {v1}, {v2}, {v3} adina dapli a {l}.',
    'calc.limit.point.step.table-right':
      'Da dretga è quai listess: {v1}, {v2}, {v3} s’avischinan adina dapli a {l}.',
    'calc.limit.point.step.ignore-value':
      'Che {given} n’ha nagina impurtanza: la valur limita dumonda be las valurs datiers dal lieu, betg al lieu.',
    'calc.limit.point.step.substitute':
      'Il numnader n’è tar x = {a} betg 0. Metta pia simplamain si: {eq}.',
    'calc.limit.point.step.factor': 'Fa facturs dal dumbrader: {eq}.',
    'calc.limit.point.step.factor-both': 'Fa facturs dal dumbrader e dal numnader: {num} e {den}.',
    'calc.limit.point.step.cancel':
      'Scursanescha {f}. Quai dastgas ti, perquai che tar la valur limita è x ≠ {a}: {eq}.',
    'calc.limit.point.step.insert': 'Ussa pos ti metter si: {eq}.',
    'calc.limit.point.step.abs-left':
      'A sanestra da {a} è x < {a}, pia è {lin} negativ. Alura vala {eq}.',
    'calc.limit.point.step.abs-right':
      'A dretga da {a} è x > {a}, pia è {lin} positiv. Alura vala {eq}.',
    'calc.limit.point.step.abs-cancel':
      'Scursanescha: per {side, select, left {x < {a}} other {x > {a}}} è {eq}, ina constanta.',
    'calc.limit.point.step.piece-left':
      'A sanestra da {a} vala l’emprima part. Metta si {a}: {eq}.',
    'calc.limit.point.step.piece-right': 'A dretga da {a} vala l’ultima part. Metta si {a}: {eq}.',
    'calc.limit.point.step.piece-equal':
      'Omaduas varts dattan {v}: la valur limita exista e è {v}.',
    'calc.limit.point.step.pole':
      'Metta si {a}: il dumbrader daventa {n}, il numnader 0. Quai dat {q}: Tar x = {a} è ina plazza da pol, las valurs daventan uschè grondas sco ti vul.',
    'calc.limit.point.step.pole-side':
      '{side, select, left {A sanestra da {a}} other {A dretga da {a}}} è il numnader {power, select, square {in quadrat e damai } other {}}{sign, select, pos {positiv} other {negativ}}, il dumbrader è {num, select, pos {positiv} other {negativ}}. Pia {eq}.',
    'calc.limit.point.step.pole-none':
      'Las duas varts van en direcziuns differentas: la valur limita exista betg.',
    'calc.limit.point.hint.table':
      'Guarda a tge dumber che las valurs da f s’avischinan adina dapli da sanestra e da dretga.',
    'calc.limit.point.hint.table-value':
      'La valur exactamain tar x = {a} na quinta betg, be las valurs datiers.',
    'calc.limit.point.hint.substitute': 'Metta emprim si {a}.',
    'calc.limit.point.hint.substitute-den':
      'Il numnader n’è tar {a} betg 0, pia dastgas ti simplamain metter si.',
    'calc.limit.point.hint.zero': 'Metta si {a}. Tge resulta en il dumbrader e en il numnader?',
    'calc.limit.point.hint.factor':
      'Il dumbrader e il numnader han omadus il factur {f}. Fa facturs e scursanescha.',
    'calc.limit.point.hint.abs':
      'Ti dovras be las valurs {side, select, left {a sanestra da {a}, damai x < {a}} other {a dretga da {a}, damai x > {a}}}.',
    'calc.limit.point.hint.abs-sign':
      'Là è {lin} {side, select, left {negativ, la valur absoluta è pia il cuntrari da quai} other {positiv, la valur absoluta è pia il dumber sez}}.',
    'calc.limit.point.hint.piece':
      '{side, select, left {Per x < {a} vala l’emprima part.} right {Per x > {a} vala l’ultima part.} other {Determinescha la valur limita da sanestra e da dretga.}}',
    'calc.limit.point.hint.piece-value':
      'La valur exactamain al lieu na quinta betg per la valur limita.',
    'calc.limit.point.hint.pole': 'Metta si {a}: il numnader daventa 0, il dumbrader betg.',
    'calc.limit.point.hint.pole-sign':
      'Determinescha ils segns dal dumbrader e dal numnader da la vart da la quala x vegn.',
    'calc.limit.point.feedback.zero-over-zero':
      '{q} n’è betg 0, mabain in segn: il dumbrader e il numnader han il factur {f}. Fa facturs, scursanescha e metta pir lura si.',
    'calc.limit.point.feedback.sign-in-factor':
      'Controllescha ils facturs: i sto valer {eq}. Multiplitgescha per controllar.',
    'calc.limit.point.feedback.at-value':
      'Quai è la valur da la funcziun tar {a}. La valur limita dumonda a tge valur che f s’avischina datiers da {a}, betg tge che capita exactamain tar {a}.',
    'calc.limit.point.feedback.abs-sign':
      'Fa attenziun a la vart: {side, select, left {Per x < {a} è {lin} negativ, la valur absoluta è pia il cuntrari da quai.} other {Per x > {a} è {lin} positiv, la valur absoluta è pia egala a {lin}.}}',
    'calc.limit.point.lesson.approach':
      'Prenda {f}. Tar x = 2 n’è f betg definida, perquai che il numnader fiss 0. La tabella mussa valurs adina pli datiers da 2, da sanestra e da dretga. Ellas s’avischinan adina dapli a 4.',
    'calc.limit.point.lesson.value':
      'Ins scriva {eq}. La valur limita è 4, era sche f n’ha tar 2 nagina valur: ella dumonda be tge che capita datiers dal lieu.',
    'calc.limit.point.lesson.sides':
      'Da sanestra scriva ins {left}, da dretga {right}. La valur limita exista exactamain pir sche omaduas èn egalas.',
    'calc.limit.point.lesson.zero':
      'Sch’il metter si dat {q}, han il dumbrader e il numnader il factur cumin {f}.',
    'calc.limit.point.lesson.cancel':
      'Fa facturs e scursanescha: {eq}. Per x ≠ 2 è quai simplamain {rest}. Ussa metta ti si 2 e survegns 4.',
    'calc.limit.point.lesson.hole':
      'Il graf è la dretga {line} cun in punct che maunca tar (2|4). Ina tala largia sa numna largia che po vegnir serrada.',
    'calc.limit.point.lesson.practice': 'Ussa ti: Determinescha la valur limita.',
    'calc.limit.infinity.prompt.limit': 'Determinescha {lim}.',
    'calc.limit.infinity.prompt.horizontal':
      'Dà è {f}. L’asimptota orizontala ha l’equaziun y = c. Determinescha c.',
    'calc.limit.infinity.prompt.vertical':
      'Dà è {f}. Il graf ha exactamain ina asimptota verticala x = a. Determinescha a.',
    'calc.limit.infinity.step.degrees': 'Il dumbrader ha il grad {m}, il numnader il grad {n}.',
    'calc.limit.infinity.step.smaller':
      'Divida il dumbrader e il numnader tras {xn}. En il dumbrader tenda mintga summand a 0, en il numnader resta {b}. La fracziun tenda pia a 0.',
    'calc.limit.infinity.step.equal':
      'Per |x| fitg grond quintan be las pli aultas potenzas: {eq}.',
    'calc.limit.infinity.step.larger':
      'Per |x| fitg grond quintan be las pli aultas potenzas: {eq}. Quai crescha per x che tenda a {to, select, plus {plus infinit} other {minus infinit}} sur tut las cunfinas.',
    'calc.limit.infinity.step.result': 'Pia {eq}.',
    'calc.limit.infinity.step.horizontal': 'L’asimptota orizontala è {eq}.',
    'calc.limit.infinity.step.basic': 'Quai tutga tar il savair da basa: {eq}.',
    'calc.limit.infinity.step.basic-zero': 'La part cun x tenda pia a 0. Resta {k}.',
    'calc.limit.infinity.step.basic-inf':
      '{sign, select, one {Senza factur davant resta il segn.} pos {Il factur {c} è positiv, il segn resta.} other {Il factur {c} è negativ, il segn sa müda.}} Ina constanta en pli na müda nagut.',
    'calc.limit.infinity.step.vertical-factor': 'Fa facturs dal dumbrader e dal numnader: {f}.',
    'calc.limit.infinity.step.vertical-hole':
      'Il factur {f} sa scursanescha davent: {rest}. Tar x = {r} è pia ina largia, betg ina asimptota.',
    'calc.limit.infinity.step.vertical-pole':
      'En il numnader resta il zero {a}, il dumbrader n’è là betg 0. L’asimptota verticala è {eq}.',
    'calc.limit.infinity.hint.basic':
      'Tge fa {g}, cur che x tenda a {to, select, plus {plus infinit} other {minus infinit}}? Emprova x = {to, select, plus {1000} other {−1000}}.',
    'calc.limit.infinity.hint.basic-parts':
      'Ina part che tenda a 0 croda davent. In factur müda al maximum il segn.',
    'calc.limit.infinity.hint.degrees': 'Cumpareglia il grad dal dumbrader e dal numnader.',
    'calc.limit.infinity.hint.leading':
      'Per |x| fitg grond quintan be las pli aultas potenzas: {q}.',
    'calc.limit.infinity.hint.horizontal':
      'L’asimptota orizontala è la valur limita per x che tenda a infinit.',
    'calc.limit.infinity.hint.vertical': 'Fa facturs dal dumbrader e dal numnader.',
    'calc.limit.infinity.hint.vertical-cancel':
      'In factur che sa scursanescha dat ina largia, betg ina asimptota.',
    'calc.limit.infinity.feedback.degree-leading':
      'Tar il medem grad divides ti ils coefficients principals: {a} dividì tras {b}, betg {a} minus {b}.',
    'calc.limit.infinity.feedback.reciprocal-ratio':
      'La fracziun è scritta a l’invers. Il coefficient principal dal dumbrader va si: {eq}.',
    'calc.limit.infinity.feedback.lower-term':
      'Ti has cumpareglià las constantas. Per x fitg grond quintan las pli aultas potenzas, las constantas na pesan betg.',
    'calc.limit.infinity.feedback.degree-smaller-one':
      'Il numnader ha il grad pli aut e crescha pli svelt che il dumbrader. Perquai tenda la fracziun a 0.',
    'calc.limit.infinity.feedback.hole-as-pole':
      'Tar x = {r} è era il dumbrader 0. Il factur {f} sa scursanescha davent, là è be ina largia.',
    'calc.limit.infinity.lesson.basic':
      'Per x fitg grond daventa 1/x uschè pitschen sco ti vul: {eq}. Era 1/x² ed e a la minus x tendan a 0, entant che x², e a la x e ln x creschan sur tut las cunfinas.',
    'calc.limit.infinity.lesson.leading':
      'En (3x² + 1)/(2x² − 5) quintan per x grond be 3x² e 2x². Ils pitschens summands pesan adina main: {eq}.',
    'calc.limit.infinity.lesson.cases':
      'Cumpareglia ils grads. Sch’il grad dal dumbrader è pli pitschen, tenda la fracziun a 0. Tar il medem grad tenda ella al quozient dals coefficients principals. Sch’il grad dal dumbrader è pli grond, na dat i nagina valur limita finita.',
    'calc.limit.infinity.lesson.practice': 'Ussa ti: Determinescha la valur limita.',
    'calc.continuity.prompt.classify':
      'Per ina funcziun f vala {left} e {right}. {v, select, given {Ultra da quai è {value}.} other {Tar {a} n’è f betg definida.}} Tge dat i tar x = {a}?',
    'calc.continuity.prompt.side': 'Dà è {f}. Determinescha {lim}.',
    'calc.continuity.prompt.param':
      'Dà è {f}. Determinescha k uschia che f saja cuntinuada tar x = {a}.',
    'calc.continuity.prompt.fill':
      'Igl è {f} per x ≠ {a}, e {given}. Determinescha k uschia che f saja cuntinuada tar x = {a}.',
    'calc.continuity.prompt.two':
      'Dà è {f}. Determinescha a e b uschia che f saja cuntinuada per tut.',
    'calc.continuity.option.continuous': 'cuntinuada',
    'calc.continuity.option.removable': 'interrupziun che po vegnir serrada (largia)',
    'calc.continuity.option.jump': 'plazza da sigl',
    'calc.continuity.option.pole': 'plazza da pol',
    'calc.continuity.step.three':
      'Cuntinuada tar {a} munta: valur limita da sanestra = valur limita da dretga = valur da la funcziun.',
    'calc.continuity.step.classify-pole':
      'Las valurs creschan tar {a} sur tut las cunfinas: Quai è ina plazza da pol.',
    'calc.continuity.step.classify-jump':
      'Da sanestra {l}, da dretga {r}: Las varts èn differentas. Quai è ina plazza da sigl.',
    'calc.continuity.step.classify-continuous':
      'Omaduas varts dattan {l}, e la valur da la funcziun è era {l}: f è là cuntinuada.',
    'calc.continuity.step.classify-removable':
      'Omaduas varts dattan {l}, la valur limita exista. {v, select, given {Ma la valur da la funcziun è {value}.} other {Ma f n’è là betg definida.}} Quai è ina interrupziun che po vegnir serrada.',
    'calc.continuity.step.side-left': 'A sanestra da {a}, damai per x < {a}, vala {f}.',
    'calc.continuity.step.side-right': 'A dretga da {a}, damai per x > {a}, vala {f}.',
    'calc.continuity.step.side-insert': 'Questa part è in polinom. Metta si {a}, i resulta {v}.',
    'calc.continuity.step.result': 'Pia {eq}.',
    'calc.continuity.step.param-condition':
      'Cuntinuada tar {a} munta: La part da sanestra e la part da dretga han tar x = {a} la medema valur.',
    'calc.continuity.step.param-insert': 'Metta si {a} en omaduas parts: {eq}.',
    'calc.continuity.step.param-solve': 'Schliaja tenor k: {eq}, pia {k}.',
    'calc.continuity.step.fill-condition':
      'Cuntinuada tar {a} munta: La valur da la funcziun sto esser egala a la valur limita per x che tenda a {a}.',
    'calc.continuity.step.fill-limit': 'Fa facturs e scursanescha: {f}. Pia {eq}.',
    'calc.continuity.step.fill-result': 'Uschia è la largia serrada: {eq}.',
    'calc.continuity.step.two-join': 'Tar x = {x} ston las parts sa cunvegnir: {eq}.',
    'calc.continuity.step.two-subtract':
      'Subtrahescha l’emprima equaziun da la segunda: {eq}, pia {a}.',
    'calc.continuity.step.two-b': 'Metta si en l’emprima equaziun: {eq}, pia {b}.',
    'calc.continuity.step.two-result': 'Pia {a} e {b}. En ils champs: {entry}.',
    'calc.continuity.hint.classify':
      'Cumpareglia la valur limita da sanestra, quella da dretga e la valur da la funcziun.',
    'calc.continuity.hint.classify-kinds':
      'Varts differentas: sigl. Varts egalas, ma valur da la funcziun auter u betg definida: largia. Valurs senza cunfin: pol.',
    'calc.continuity.hint.side':
      '{side, select, left {Da sanestra, damai per x < {a}, vala la part survart.} other {Da dretga, damai per x > {a}, vala la part sutvart.}}',
    'calc.continuity.hint.side-insert': 'Metta si {a} en questa part.',
    'calc.continuity.hint.param': 'Metta si {a} en omaduas parts. Las valurs ston esser egalas.',
    'calc.continuity.hint.param-solve': 'Quai dat ina equaziun linear per k.',
    'calc.continuity.hint.fill': 'k sto esser egal a la valur limita per x che tenda a {a}.',
    'calc.continuity.hint.fill-factor': 'Fa facturs dal dumbrader: El cuntegna il factur {f}.',
    'calc.continuity.hint.two': 'Fa tar x = {p} e tar x = {r} mintgamai ina equaziun.',
    'calc.continuity.hint.two-solve': 'Subtrahescha las duas equaziuns, lura croda b davent.',
    'calc.continuity.feedback.sign-slip':
      'Controllescha ils segns cur che ti transfurmas. Metta si tes resultat per controllar: Omaduas parts ston dar la medema valur.',
    'calc.continuity.feedback.at-value':
      'Quai è la valur tar {a}, ella tutga tar la part da dretga. Da sanestra quinta be la part da sanestra.',
    'calc.continuity.lesson.pencil':
      'Ina emprima maletgaziun: f è cuntinuada tar a, sche ti pos dissegnar il graf là senza metter giu il lapis.',
    'calc.continuity.lesson.three':
      'Exactamain munta quai: f(a) è definida, la valur limita per x che tenda a a exista, ed ella è egala a f(a). Curt: sanestra = dretga = f(a).',
    'calc.continuity.lesson.kinds':
      'Sche manca ina cundiziun, n’è f tar a betg cuntinuada: I dat ina largia che po vegnir serrada, ina plazza da sigl u ina plazza da pol. Tar funcziuns definidas en parts metta ti las parts a la cunfin en la medema valur.',
    'calc.continuity.lesson.practice': 'Ussa ti: Èsi la funcziun là cuntinuada?',
    'calc.limits.summary.h-point': 'Valur limita en in lieu',
    'calc.limits.summary.point':
      'La valur limita L di a tge valur che f(x) s’avischina, cur che x tenda a a (cun x ≠ a). La valur f(a) n’ha nagina impurtanza.',
    'calc.limits.summary.approach':
      'Tabella da valurs per (x² − 4)/(x − 2): Da omaduas varts s’avischinan las valurs a 4. Tar 2 sez n’è f betg definida.',
    'calc.limits.summary.cancel':
      'Sche metter si dat 0/0: far facturs, scursanir il factur cumin, lura metter si. Il graf ha là ina largia che po vegnir serrada.',
    'calc.limits.summary.sides':
      'Valurs limitas d’ina vart: da sanestra (x < a) e da dretga (x > a). La valur limita exista, sche omaduas èn egalas. Sche metter si dat c/0 cun c ≠ 0, è là ina plazza da pol; ils segns sin mintga vart decidan davart +∞ u −∞.',
    'calc.limits.summary.h-infinity': 'Cumportament en l’infinit',
    'calc.limits.summary.infinity':
      'Tar funcziuns da fracziuns decidan ils grads m (dumbrader) e n (numnader) ed ils coefficients principals a e b.',
    'calc.limits.summary.asymptotes':
      'Sche la valur limita per x che tenda a ±∞ è in dumber c, è y = c ina asimptota orizontala. Asimptotas verticalas èn tar ils zeros dal numnader che restan suenter scursanir; las autras èn largias.',
    'calc.limits.summary.h-continuity': 'Cuntinuitad',
    'calc.limits.summary.continuity':
      'f è cuntinuada tar a, sche f(a) è definida e la valur limita da sanestra, quella da dretga e f(a) concurdan. Tar funcziuns definidas en parts metta ti las parts a la cunfin en la medema valur.',
    'calc.limits.summary.word.limit': 'valur limita',
    'calc.limits.summary.word.limit.meaning':
      'La valur a la quala f(x) s’avischina uschè datiers sco ti vul.',
    'calc.limits.summary.word.one-sided': 'valur limita d’ina vart',
    'calc.limits.summary.word.one-sided.meaning':
      'La valur limita be da sanestra (x < a) u be da dretga (x > a).',
    'calc.limits.summary.word.gap': 'largia che po vegnir serrada',
    'calc.limits.summary.word.gap.meaning':
      'In lieu nua che be in punct maunca u è fals; la valur limita exista.',
    'calc.limits.summary.word.pole': 'plazza da pol',
    'calc.limits.summary.word.pole.meaning':
      'In lieu nua che las valurs creschan sur tut las cunfinas.',
    'calc.limits.summary.word.asymptote': 'asimptota',
    'calc.limits.summary.word.asymptote.meaning':
      'Ina dretga a la quala il graf s’avischina adina dapli.',
    'calc.limits.summary.word.continuous': 'cuntinuada',
    'calc.limits.summary.word.continuous.meaning':
      'Senza sigl e senza punct che maunca: sanestra = dretga = f(a).',
    'calc.limits.summary.word.jump': 'plazza da sigl',
    'calc.limits.summary.word.jump.meaning':
      'In lieu nua che las valurs limitas da sanestra e da dretga èn differentas.',
    'calc.limits.use.speed.who': 'Ina scolara cun in cronometer',
    'calc.limits.use.speed.said':
      'In crap croda en in foss. Suenter t secundas è el var 5t² meters profund. La sveltezza media tranter 2 s e 2 s + h s’avischina a 20 m/s, uschè pli pitschen che h daventa. Questa valur limita è la sveltezza exactamain suenter 2 secundas: l’idea da la derivaziun.',
    'calc.limits.use.speed.interval': 'Temp h en s',
    'calc.limits.use.speed.average': 'Sveltezza media',
    'calc.limits.use.tank.who': 'In possessur d’ina chasa cun ina cisterna d’aua da ploiva',
    'calc.limits.use.tank.said':
      'In model d’exempel: Suenter t minutas èn 1000t/(t + 10) liters en la cisterna. La cisterna sa emplenescha adina pli plaun. Per t che tenda a infinit tenda la quantitad a 1000 liters, l’asimptota orizontala.',
    'calc.limits.use.tank.time': 'Temp t en minutas',
    'calc.limits.use.tank.volume': 'Aua en la cisterna',
    'calc.limits.use.tariff.who': 'Ina emprendista da commerzi en in departament d’expediziun',
    'calc.limits.use.tariff.said':
      'Il port dependa en stgalims dal pais: Fin tar ina cunfin da pais vala in pretsch, sur quella il proxim. Tar mintga cunfin sigla il pretsch. Matematicamain èn quai plazzas da sigl, il pretsch è là betg cuntinuà.',
    'calc.limits.use.later.who': 'Ina studenta da scienzas d’inschigneria',
    'calc.limits.use.later.said':
      'Valurs limitas èn surtut in pass vers la derivaziun e l’integral. En il studi vegn la definiziun exacta e la cuntinuitad daventa impurtanta tar signals e models da material.',
  },
}
