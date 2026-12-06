/**
 * Messages of stoch.combinatorics (theory.md sections 6, 8, 9 and 11). n! and (n over k) come in as
 * LaTeX arguments with a spoken form from comb.read.*; "k aus n" is the German reading. fr-CH,
 * it-CH and rm are translations of de-CH.
 */
import type { Messages } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'comb.read.binom': '{k} aus {n}',
    'comb.read.fact': '{n} Fakultät',
    'comb.read.fact-quotient': '{n} Fakultät durch {m} Fakultät',
    'comb.read.fact-quotient2': '{n} Fakultät durch {m} Fakultät mal {j} Fakultät',
    'comb.product.prompt.outfit':
      'Für die Schulreise packst du {a} T-Shirts{steps, select, 3 {, {b} Hosen und {c} Paar Schuhe} other { und {b} Hosen}} ein. Wie viele verschiedene Kombinationen kannst du anziehen?',
    'comb.product.prompt.menu':
      'Die Mensa bietet {steps, select, 2 {{a} Vorspeisen und {b} Hauptgänge} 3 {{a} Vorspeisen, {b} Hauptgänge und {c} Desserts} other {{a} Getränke, {b} Vorspeisen, {c} Hauptgänge und {d} Desserts}} an. Ein Menü hat von jedem eines. Wie viele verschiedene Menüs gibt es?',
    'comb.product.prompt.route':
      'Von A nach B führen {a} Wege, von B nach C {b} Wege{steps, select, 3 { und von C nach D {c} Wege} other {}}. Wie viele verschiedene Wege gibt es von A nach {steps, select, 3 {D} other {C}}?',
    'comb.product.prompt.code':
      '{ctx, select, dice {Du würfelst {k}-mal und schreibst die Augenzahlen der Reihe nach auf. Wie viele verschiedene Folgen gibt es?} lock {Ein Velo-Zahlenschloss hat {k} Rädchen mit den Ziffern 0 bis 9. Wie viele Codes gibt es?} pin {Eine PIN besteht aus {k} Ziffern von 0 bis 9, Ziffern dürfen sich wiederholen. Wie viele PINs gibt es?} binary {Wie viele Folgen aus {k} Zeichen gibt es, wenn jedes Zeichen 0 oder 1 ist?} other {Ein Code besteht aus {k} Grossbuchstaben von A bis Z (26 Buchstaben), Buchstaben dürfen sich wiederholen. Wie viele Codes gibt es?}}',
    'comb.product.prompt.leading':
      'Wie viele {k}-stellige Zahlen gibt es? Eine Zahl beginnt nicht mit 0.',
    'comb.product.prompt.even':
      'Wie viele gerade {k}-stellige Zahlen gibt es? Eine Zahl beginnt nicht mit 0.',
    'comb.product.prompt.distinct':
      '{ctx, select, letters {Ein Code besteht aus {k} Grossbuchstaben von A bis Z (26 Buchstaben), alle verschieden. Wie viele Codes gibt es?} other {Ein Code besteht aus {k} Ziffern von 0 bis 9, alle verschieden. Die erste Ziffer darf auch 0 sein. Wie viele Codes gibt es?}}',
    'comb.product.prompt.lengths':
      '{ctx, select, binary {Wie viele Folgen aus 0 und 1 gibt es, die {k1} oder {k2} Zeichen lang sind?} other {Ein Code besteht aus {k1} oder {k2} Ziffern von 0 bis 9, Ziffern dürfen sich wiederholen. Wie viele Codes gibt es?}}',
    'comb.product.prompt.at-least':
      'Ein Code besteht aus {k} Ziffern von 0 bis 9, Ziffern dürfen sich wiederholen. Wie viele Codes enthalten mindestens eine {digit}?',
    'comb.product.step.tree':
      'Jede der {first} Möglichkeiten im ersten Schritt lässt sich mit jeder Wahl in den nächsten Schritten kombinieren. Im Baumdiagramm öffnet jeder Ast gleich viele neue Äste.',
    'comb.product.step.multiply': 'Multipliziere die Anzahlen.',
    'comb.product.step.places': 'Es gibt {k} Stellen, an jeder Stelle {n} Möglichkeiten.',
    'comb.product.step.power': 'Multipliziere: {k} gleiche Faktoren sind eine Potenz.',
    'comb.product.step.leading':
      'Erste Stelle: 9 Möglichkeiten, denn 0 ist verboten. Jede der {rest} weiteren Stellen: 10 Möglichkeiten.',
    'comb.product.step.even':
      'Erste Stelle: 9 Möglichkeiten (nicht 0). Letzte Stelle: 0, 2, 4, 6 oder 8, also 5 Möglichkeiten. Jede der {inner} Stellen dazwischen: 10.',
    'comb.product.step.distinct':
      'Erste Stelle: {n} Möglichkeiten. Jede weitere Stelle hat eine Möglichkeit weniger, weil alle Zeichen verschieden sind.',
    'comb.product.step.cases':
      'Ein Code hat entweder {k1} oder {k2} Stellen. Die beiden Fälle schliessen sich aus: Zähle jeden Fall und addiere.',
    'comb.product.step.case-count': 'Mit {k} Stellen:',
    'comb.product.step.add': 'Addiere die Fälle (Summenregel).',
    'comb.product.step.complement':
      'Zähle das Gegenteil: Codes ohne {digit}. Ziehe sie von allen Codes ab.',
    'comb.product.step.all': 'Alle Codes mit {k} Stellen:',
    'comb.product.step.none': 'Codes ohne {digit}: An jeder Stelle bleiben 9 Ziffern.',
    'comb.product.step.subtract': 'Mindestens eine {digit} = alle minus keine:',
    'comb.product.hint.slots':
      'Zeichne für jeden Schritt ein Kästchen. Schreibe darüber, wie viele Möglichkeiten es gibt.',
    'comb.product.hint.factors': 'Die Anzahlen in den Kästchen: {factors}. Multipliziere sie.',
    'comb.product.hint.cases':
      'Es gibt zwei Fälle, die sich ausschliessen. Zähle jeden Fall für sich.',
    'comb.product.hint.lengths':
      'Zähle die Codes mit {k1} Stellen und die mit {k2} Stellen, dann addiere.',
    'comb.product.hint.complement':
      '«Mindestens eine» zählt man am einfachsten über das Gegenteil: alle minus keine.',
    'comb.product.hint.none':
      'Wie viele Codes enthalten gar keine {digit}? An jeder Stelle bleiben 9 Ziffern.',
    'comb.product.feedback.added':
      'Du hast die Anzahlen addiert. Jede Wahl im ersten Schritt passt zu jeder Wahl im nächsten: Darum wird multipliziert.',
    'comb.product.feedback.power-swapped':
      'Basis und Exponent sind vertauscht. Es gibt {k} Stellen mit je {n} Möglichkeiten, also {pow}.',
    'comb.product.feedback.restriction-ignored':
      '{form, select, distinct {So dürften sich Zeichen wiederholen. Alle Zeichen sind verschieden: Für jede weitere Stelle bleibt eine Möglichkeit weniger.} at-least {Das sind alle Codes. Gefragt sind nur die Codes mit mindestens einer {digit}.} other {So zählst du auch Zahlen mit einer 0 am Anfang. 0123 ist aber eine dreistellige Zahl: Für die erste Stelle bleiben 9 Ziffern.}}',
    'comb.product.feedback.complement-only':
      'Das sind die Codes ohne {digit}. Ziehe sie von allen Codes ab, dann bleiben die mit mindestens einer {digit}.',
    'comb.permutation.prompt.row':
      '{ctx, select, books {Auf wie viele Arten kannst du {n} verschiedene Bücher nebeneinander ins Regal stellen?} runners {{n} Läuferinnen laufen um die Wette. Wie viele Zieleinläufe sind möglich, wenn niemand gleichzeitig ankommt?} other {Auf wie viele Arten können sich {n} Personen in eine Reihe stellen?}}',
    'comb.permutation.prompt.fixed':
      '{n} Personen stellen sich für ein Foto in eine Reihe. Eine von ihnen steht sicher ganz links. Wie viele Reihenfolgen gibt es?',
    'comb.permutation.prompt.ordered':
      '{ctx, select, podium {{n} Läuferinnen laufen um die Wette. Wie viele Möglichkeiten gibt es für Gold, Silber und Bronze?} offices {Ein Verein mit {n} Mitgliedern wählt {k, plural, =2 {eine Präsidentin und eine Vizepräsidentin} other {eine Präsidentin, eine Vizepräsidentin und eine Kassierin}}. Niemand hat zwei Ämter. Wie viele Möglichkeiten gibt es?} other {Bei einem Wettbewerb mit {n} Teams werden die ersten {k} Plätze vergeben. Wie viele Ranglisten der ersten {k} Plätze sind möglich?}}',
    'comb.permutation.prompt.quotient': 'Berechne {expr}, ohne alle Fakultäten auszurechnen.',
    'comb.permutation.prompt.word':
      'Wie viele verschiedene Wörter entstehen, wenn du die Buchstaben von {word} anders anordnest? Jede Anordnung zählt, auch ohne Sinn, auch {word} selbst.',
    'comb.permutation.prompt.round':
      '{n} Personen setzen sich an einen runden Fonduetisch. Zwei Sitzordnungen gelten als gleich, wenn jede Person dieselben Nachbarn links und rechts hat. Wie viele Sitzordnungen gibt es?',
    'comb.permutation.step.row':
      'Für den ersten Platz gibt es {n} Möglichkeiten, für den zweiten noch {next}, und so weiter bis 1.',
    'comb.permutation.step.factorial': 'Das ist {f}:',
    'comb.permutation.step.fixed':
      'Der Platz ganz links ist schon besetzt. Die übrigen {rest} Personen ordnen sich frei an.',
    'comb.permutation.step.slots':
      'Zeichne {k} Kästchen. Für das erste gibt es {n} Möglichkeiten, für das zweite noch {next}, denn niemand kommt zweimal vor.',
    'comb.permutation.step.multiply': 'Multipliziere:',
    'comb.permutation.step.cancel':
      'Schreibe den Zähler als Produkt, bis {f} kommt. Dann kürzt sich {f} weg.',
    'comb.permutation.step.cancelled': 'Gekürzt:',
    'comb.permutation.step.is-binomial': 'Das ist der Binomialkoeffizient {b} = {total}.',
    'comb.permutation.step.word-all':
      'Wären alle {len} Buchstaben verschieden, gäbe es {f} Anordnungen.',
    'comb.permutation.step.word-same':
      'Vertauschst du gleiche Buchstaben, entsteht dasselbe Wort. Teile darum für {kinds, plural, one {den mehrfachen Buchstaben} other {jeden mehrfachen Buchstaben}} durch die Fakultät seiner Anzahl.',
    'comb.permutation.step.divide': 'Teile:',
    'comb.permutation.step.round':
      'Am runden Tisch zählt nur, wer neben wem sitzt. Setze eine Person fest hin. Die übrigen {rest} ordnen sich wie in einer Reihe an.',
    'comb.permutation.hint.slots':
      '{k, plural, =0 {Zeichne ein Kästchen pro Platz.} other {Zeichne {k} Kästchen, eines pro Platz.}} Wie viele Möglichkeiten gibt es für das erste, wie viele danach für das zweite?',
    'comb.permutation.hint.first':
      'Für den ersten freien Platz gibt es {n} Möglichkeiten, danach eine weniger.',
    'comb.permutation.hint.write-out': 'Schreibe die Fakultät im Zähler als Produkt aus.',
    'comb.permutation.hint.cancel': '{f} steht oben und unten. Kürze es weg.',
    'comb.permutation.hint.word': 'Zähle zuerst so, als wären alle Buchstaben verschieden: {f}.',
    'comb.permutation.hint.word-divide':
      'Gleiche Buchstaben zu vertauschen gibt kein neues Wort. Teile durch die Fakultät jeder Anzahl gleicher Buchstaben.',
    'comb.permutation.hint.round': 'Am runden Tisch ändert Weiterrücken nichts.',
    'comb.permutation.hint.round-fix':
      'Setze eine Person fest auf einen Stuhl. Dann ordnest du nur noch die anderen an.',
    'comb.permutation.feedback.n-times-k':
      'Du hast {n} mit der Anzahl Plätze multipliziert. Zeichne Kästchen: im ersten {n} Möglichkeiten, im zweiten noch {next}, und so weiter. Multipliziere diese Zahlen.',
    'comb.permutation.feedback.with-repetition':
      'So käme jemand oder etwas mehrmals vor. Jedes kommt aber nur einmal vor: Nach dem ersten Platz bleiben noch {next}.',
    'comb.permutation.feedback.factorial-subtract':
      'Fakultäten darf man nicht so subtrahieren. Schreibe {expr} aus und kürze: Es bleibt {product}.',
    'comb.permutation.feedback.duplicates-ignored':
      '{form, select, round {Am runden Tisch gibt Weiterrücken dieselbe Sitzordnung. Du hast jede Sitzordnung mehrfach gezählt.} other {Vertauschst du zwei gleiche Buchstaben, entsteht dasselbe Wort. Du hast gleiche Wörter mehrfach gezählt.}}',
    'comb.permutation.feedback.fixed-ignored':
      'Eine Person steht schon fest ganz links. Ordne nur noch die übrigen an.',
    'comb.permutation.feedback.forgot-j': 'Im Nenner steht noch {f}. Teile auch dadurch.',
    'comb.binomial.prompt.pairs':
      '{ctx, select, matches {In einer Liga spielen {n} Teams. Jedes Team spielt genau einmal gegen jedes andere. Wie viele Spiele gibt es?} other {{n} Personen treffen sich. Jede gibt jeder anderen genau einmal die Hand. Wie viele Händedrucke gibt es?}}',
    'comb.binomial.prompt.choose':
      '{ctx, select, books {Du darfst {k} von {n} Büchern in die Ferien mitnehmen. Wie viele Auswahlen gibt es?} toppings {Eine Pizzeria hat {n} Beläge. Du wählst {k} verschiedene. Wie viele Pizzas sind möglich?} other {Aus einer Klasse mit {n} Schülerinnen und Schülern wird ein Team von {k} gebildet. Alle im Team haben dieselbe Aufgabe. Wie viele Teams sind möglich?}}',
    'comb.binomial.prompt.bare': 'Berechne den Binomialkoeffizienten {expr}.',
    'comb.binomial.prompt.stay':
      'Von {n} Schülerinnen und Schülern dürfen {k} auf die Exkursion mit. Wie viele Möglichkeiten gibt es für die Gruppe?',
    'comb.binomial.prompt.lotto':
      'Bei einem Lotto kreuzt man {k} von {n} Zahlen an. Wie viele verschiedene Tipps gibt es? Du darfst den Taschenrechner brauchen.',
    'comb.binomial.prompt.pascal':
      'Das sind die Zeilen 0 bis {n} des Pascalschen Dreiecks, linksbündig. Welche Zahl fehlt?',
    'comb.binomial.prompt.pascal-sum': 'Berechne {expr}. Das Pascalsche Dreieck hilft.',
    'comb.binomial.prompt.coeff': 'Welche Zahl steht vor {term}, wenn du {expr} ausmultiplizierst?',
    'comb.binomial.step.ordered': 'Zähle zuerst geordnet, wie beim Podest:',
    'comb.binomial.step.times':
      'In einer Gruppe spielt die Reihenfolge keine Rolle. Jede Gruppe von {k} kommt unter den geordneten Auswahlen {kf}-mal vor:',
    'comb.binomial.step.divide': 'Teile also:',
    'comb.binomial.step.stay':
      'Wählen, wer mitgeht, ist dasselbe wie wählen, wer zu Hause bleibt. Statt {k} Personen wählst du die {j}, die bleiben.',
    'comb.binomial.step.compute': 'Rechne:',
    'comb.binomial.step.sym':
      'Wählst du {k} aus, bleiben {j} übrig. Darum gibt es gleich viele Möglichkeiten, die {j} zu wählen, die nicht dabei sind. Rechne mit der kleineren Zahl.',
    'comb.binomial.hint.sym':
      'Wählst du fast alle aus, ist es einfacher, die wenigen zu wählen, die übrig bleiben.',
    'comb.binomial.hint.sym-small': 'Es gilt {a} = {b}.',
    'comb.binomial.step.lotto':
      'Die Reihenfolge der {k} Zahlen spielt keine Rolle, und jede Zahl kommt nur einmal vor: ein Binomialkoeffizient.',
    'comb.binomial.step.calculator': 'Mit dem Taschenrechner (nCr) oder durch Kürzen:',
    'comb.binomial.step.pascal':
      'Jede Zahl im Pascalschen Dreieck ist die Summe der zwei Zahlen darüber. Linksbündig sind das die Zahl direkt darüber und die links davon.',
    'comb.binomial.step.pascal-add': 'Hier: {left} und {above}.',
    'comb.binomial.step.pascal-rule':
      'Regel von Pascal: Zwei Nachbarn in einer Zeile ergeben zusammen die Zahl darunter.',
    'comb.binomial.step.pascal-check': 'Zur Kontrolle mit den Zahlen:',
    'comb.binomial.step.coeff-choose':
      'Beim Ausmultiplizieren nimmst du aus jeder der {n} Klammern einen Summanden. {k, plural, one {Für x nimmst du aus einer Klammer} other {Für x hoch {k} nimmst du aus {k} Klammern}} {ax} und {j, plural, one {aus der übrigen} other {aus den übrigen {j}}} die Zahl {b}. Dafür gibt es {c} Möglichkeiten.',
    'comb.binomial.step.coeff': 'Jede Möglichkeit gibt denselben Faktor:',
    'comb.binomial.hint.order':
      'Spielt die Reihenfolge eine Rolle? Zähle zuerst geordnet, dann teile.',
    'comb.binomial.hint.divide':
      'Jede Gruppe von {k} kommt geordnet {kf}-mal vor. Teile die geordnete Anzahl durch {kf}.',
    'comb.binomial.hint.stay': 'Wähle lieber die kleinere Gruppe: die, die zu Hause bleiben.',
    'comb.binomial.hint.smaller':
      'Es bleiben nur {j} zu Hause. Wie viele Möglichkeiten gibt es dafür?',
    'comb.binomial.hint.ncr': 'Brauche die Taste nCr oder kürze die Fakultäten.',
    'comb.binomial.hint.pascal': 'Jede Zahl ist die Summe der zwei Zahlen darüber.',
    'comb.binomial.hint.pascal-rule':
      'Die Zahl an Stelle k in Zeile n ist die Zahl an Stelle k − 1 plus die an Stelle k in Zeile n − 1.',
    'comb.binomial.hint.coeff':
      'Stell dir die {n} Klammern nebeneinander vor. Aus jeder nimmst du entweder den Teil mit x oder die Zahl.',
    'comb.binomial.hint.coeff-count':
      'Aus {k} Klammern nimmst du den Teil mit x: {c} Möglichkeiten. Vergiss die Zahlen vor x und die Vorzeichen nicht.',
    'comb.binomial.feedback.ordered':
      'Du hast geordnet gezählt. In einer Gruppe spielt die Reihenfolge keine Rolle: Jede Gruppe kommt {kf}-mal vor. Teile durch {kf}.',
    'comb.binomial.feedback.k-factorial-only':
      'Im Nenner fehlt noch die Fakultät von {nk}. Kürze zuerst: Im Zähler bleiben nur die ersten Faktoren.',
    'comb.binomial.feedback.coefficient-power-ignored':
      'Jedes gewählte x bringt die Zahl {a} mit. Multipliziere also auch mit {pow}.',
    'comb.mixed.prompt.groups':
      '{ctx, select, books {Du wählst {i} von {a} Romanen und {j} von {b} Comics für die Ferien. Wie viele Auswahlen gibt es?} other {In ein Komitee kommen {i} von {a} Frauen und {j} von {b} Männern. Wie viele Komitees sind möglich?}}',
    'comb.mixed.prompt.at-least':
      '{ctx, select, lamps {In einer Kiste liegen {n} Lampen, {w} davon sind defekt. Du nimmst {k} Lampen heraus. Wie viele Auswahlen enthalten mindestens eine defekte Lampe?} other {Aus {n} Personen, darunter {w} Frauen, wird eine Gruppe von {k} gebildet. Wie viele Gruppen enthalten mindestens eine Frau?}}',
    'comb.mixed.prompt.role':
      '{ctx, select, team {Aus {n} Spielerinnen wird eine Captain bestimmt und dazu {k} weitere Spielerinnen für das Turnier. Wie viele Möglichkeiten gibt es?} other {Aus {n} Schülerinnen und Schülern wird für den Klassenrat eine Präsidentin oder ein Präsident gewählt und dazu {k} weitere Mitglieder. Wie viele Möglichkeiten gibt es?}}',
    'comb.mixed.prompt.prob':
      '{ctx, select, lots {In einer Klasse sind {a} Mädchen und {b} Knaben. {k} Personen werden ausgelost. Wie gross ist die Wahrscheinlichkeit, dass genau {i} {i, plural, one {Mädchen dabei ist} other {Mädchen dabei sind}}? Gib sie als Bruch an.} other {In einer Urne liegen {a} rote und {b} blaue Kugeln. Du ziehst {k} Kugeln ohne Zurücklegen. Wie gross ist die Wahrscheinlichkeit, dass genau {i} {i, plural, one {rot ist} other {rot sind}}? Gib sie als Bruch an.}}',
    'comb.mixed.prompt.model': '{situation} Welche Formel zählt die Möglichkeiten?',
    'comb.mixed.prompt.multiset': '{situation} Wie viele Möglichkeiten gibt es?',
    'comb.mixed.situation.pin':
      'Eine PIN besteht aus {k} Ziffern von 0 bis 9, Ziffern dürfen sich wiederholen.',
    'comb.mixed.situation.dice':
      'Du würfelst {k}-mal mit einem gewöhnlichen Würfel und schreibst die Augenzahlen der Reihe nach auf.',
    'comb.mixed.situation.podium': '{n} Läuferinnen laufen um Gold, Silber und Bronze.',
    'comb.mixed.situation.offices':
      'Ein Verein mit {n} Mitgliedern besetzt {k} verschiedene Ämter. Niemand hat zwei Ämter.',
    'comb.mixed.situation.squad':
      'Aus {n} Personen wird eine Gruppe von {k} gebildet. Alle in der Gruppe haben dieselbe Aufgabe.',
    'comb.mixed.situation.lotto': 'Bei einem Lotto kreuzt man {k} von {n} Zahlen an.',
    'comb.mixed.situation.scoops':
      'Eine Glace-Bar hat {n} Sorten. Du nimmst {k} Kugeln in einem Becher. Eine Sorte darf mehrmals vorkommen, die Reihenfolge im Becher spielt keine Rolle.',
    'comb.mixed.situation.sweets':
      'Du füllst {k} Bonbons in ein Säcklein und hast {n} Sorten zur Wahl. Eine Sorte darf mehrmals vorkommen, die Reihenfolge spielt keine Rolle.',
    'comb.mixed.why.order.pin': 'Ja: 1234 und 4321 sind verschiedene PINs.',
    'comb.mixed.why.order.dice': 'Ja: Die Augenzahlen werden der Reihe nach notiert.',
    'comb.mixed.why.order.podium': 'Ja: Gold und Silber sind verschiedene Plätze.',
    'comb.mixed.why.order.offices': 'Ja: Die Ämter sind verschieden.',
    'comb.mixed.why.order.squad': 'Nein: Alle in der Gruppe haben dieselbe Aufgabe.',
    'comb.mixed.why.order.lotto': 'Nein: Es zählt nur, welche Zahlen angekreuzt sind.',
    'comb.mixed.why.order.scoops': 'Nein: Im Becher zählt nur, welche Sorten drin sind.',
    'comb.mixed.why.order.sweets': 'Nein: Im Säcklein zählt nur, welche Bonbons drin sind.',
    'comb.mixed.why.repeat.pin': 'Ja: Eine Ziffer darf mehrmals vorkommen.',
    'comb.mixed.why.repeat.dice': 'Ja: Eine Augenzahl kann wieder kommen.',
    'comb.mixed.why.repeat.podium': 'Nein: Niemand steht auf zwei Plätzen.',
    'comb.mixed.why.repeat.offices': 'Nein: Niemand hat zwei Ämter.',
    'comb.mixed.why.repeat.squad': 'Nein: Jede Person ist höchstens einmal dabei.',
    'comb.mixed.why.repeat.lotto': 'Nein: Jede Zahl kann man nur einmal ankreuzen.',
    'comb.mixed.why.repeat.scoops': 'Ja: Eine Sorte darf mehrmals vorkommen.',
    'comb.mixed.why.repeat.sweets': 'Ja: Eine Sorte darf mehrmals vorkommen.',
    'comb.mixed.step.part':
      '{part, select, a {{ctx, select, books {Romane} other {Frauen}}} other {{ctx, select, books {Comics} other {Männer}}}}: Die Reihenfolge spielt keine Rolle.',
    'comb.mixed.step.combine':
      'Jede Auswahl im ersten Teil passt zu jeder im zweiten: Multipliziere.',
    'comb.mixed.step.complement':
      'Zähle das Gegenteil: {ctx, select, lamps {Auswahlen ohne defekte Lampe} other {Gruppen ohne Frau}}. Ziehe sie von allen ab.',
    'comb.mixed.step.all': 'Alle Auswahlen:',
    'comb.mixed.step.none':
      '{ctx, select, lamps {Ohne defekte Lampe: nur aus den {rest} intakten Lampen.} other {Ohne Frau: nur aus den {rest} Männern.}}',
    'comb.mixed.step.subtract': 'Mindestens eine = alle minus keine:',
    'comb.mixed.step.role-first':
      'Wähle zuerst {ctx, select, team {die Captain} other {die Präsidentin oder den Präsidenten}}: {n} Möglichkeiten.',
    'comb.mixed.step.role-group': 'Dann {k} weitere aus den übrigen {rest}, ohne Reihenfolge:',
    'comb.mixed.step.possible':
      'Alle Auswahlen von {k} sind gleich wahrscheinlich. Mögliche Fälle:',
    'comb.mixed.step.favourable':
      'Günstige Fälle: {i} {ctx, select, lots {Mädchen} other {rote}} und {j} {ctx, select, lots {{j, plural, one {Knabe} other {Knaben}}} other {blaue}}:',
    'comb.mixed.step.laplace':
      '{reduced, select, yes {Wahrscheinlichkeit = günstige durch mögliche Fälle, gekürzt:} other {Wahrscheinlichkeit = günstige durch mögliche Fälle:}}',
    'comb.mixed.step.order': 'Spielt die Reihenfolge eine Rolle? {why}',
    'comb.mixed.step.repeat': 'Darf sich etwas wiederholen? {why}',
    'comb.mixed.step.model':
      '{model, select, or {Geordnet mit Wiederholung: n hoch k.} on {Geordnet ohne Wiederholung: n Fakultät durch n minus k Fakultät.} un {Ungeordnet ohne Wiederholung: k aus n.} other {Ungeordnet mit Wiederholung: k aus n plus k minus 1.}}',
    'comb.mixed.step.stars':
      'Schreibe eine Auswahl als Reihe aus {k} Kugeln und {bars} Trennstrichen zwischen den Sorten. Zum Beispiel heisst «Kugel Kugel Strich Strich Kugel»: zweimal die erste Sorte, einmal die dritte. Die Reihe hat {len} Zeichen.',
    'comb.mixed.step.stars-count': 'Wähle, welche {k} der {len} Zeichen Kugeln sind:',
    'comb.mixed.hint.groups': 'Wähle zuerst aus dem ersten Teil, dann aus dem zweiten.',
    'comb.mixed.hint.groups-each':
      'Jede Auswahl der {ctx, select, books {Romane} other {Frauen}} passt zu jeder Auswahl der {ctx, select, books {Comics} other {Männer}}.',
    'comb.mixed.hint.complement':
      '«Mindestens eine» geht am einfachsten über das Gegenteil: alle minus keine.',
    'comb.mixed.hint.none':
      'Wie viele Auswahlen haben {ctx, select, lamps {keine defekte Lampe} other {keine Frau}}? Dann wählst du {k} aus nur {rest}.',
    'comb.mixed.hint.role':
      'Besetze zuerst {ctx, select, team {die Captain} other {das Präsidium}}, dann die Gruppe.',
    'comb.mixed.hint.role-rest':
      'Für die Gruppe bleiben {rest} Personen. Wähle {k} davon ohne Reihenfolge.',
    'comb.mixed.hint.laplace': 'Wahrscheinlichkeit = günstige Fälle durch mögliche Fälle.',
    'comb.mixed.hint.possible':
      'Mögliche Fälle: {all}. Zähle die günstigen Fälle für beide Teile einzeln und multipliziere.',
    'comb.mixed.hint.questions':
      'Stelle zwei Fragen: Spielt die Reihenfolge eine Rolle? Darf sich etwas wiederholen?',
    'comb.mixed.hint.table':
      'Geordnet mit Wiederholung: n hoch k. Geordnet ohne: n Fakultät durch n minus k Fakultät. Ungeordnet ohne: k aus n. Ungeordnet mit: k aus n plus k minus 1.',
    'comb.mixed.feedback.added-cases':
      '{form, select, role {Du hast addiert. Zu jeder Wahl für das Amt passt jede Auswahl der Gruppe: Multipliziere.} prob {Im Zähler hast du addiert. Jede Auswahl aus dem einen Teil passt zu jeder aus dem anderen: Multipliziere.} other {Du hast addiert. Jede Auswahl aus dem ersten Teil passt zu jeder aus dem zweiten: Multipliziere.}}',
    'comb.mixed.feedback.at-least-one-fixed':
      'Du hast zuerst {ctx, select, lamps {eine defekte Lampe} other {eine Frau}} festgelegt und dann frei gewählt. So zählst du Auswahlen mit zwei oder mehr mehrfach. Zähle lieber das Gegenteil: alle minus keine.',
    'comb.mixed.feedback.complement-only':
      '{none} ist die Anzahl {ctx, select, lamps {Auswahlen ohne defekte Lampe} other {Gruppen ohne Frau}}. Ziehe sie von allen {all} Auswahlen ab.',
    'comb.mixed.feedback.ordered':
      'Hier spielt die Reihenfolge keine Rolle. Die geordnete Formel zählt jede Auswahl mehrfach.',
    'comb.mixed.feedback.with-repetition':
      'Hier kann niemand zweimal vorkommen. Die Formel mit Wiederholung zählt zu viel.',
    'comb.product.lesson.tree':
      '3 T-Shirts (1, 2, 3) und 4 Hosen (a, b, c, d): Jedes T-Shirt passt zu jeder Hose. Die Tabelle hat 3 Zeilen mit je 4 Paaren, also {eq} Kombinationen. Das ist die Produktregel: Wer nacheinander wählt, multipliziert die Anzahlen.',
    'comb.product.lesson.slots':
      'Zeichne für jeden Schritt ein Kästchen und schreibe die Anzahl Möglichkeiten darüber. Eine PIN mit 4 Ziffern: {eq} = {total}. Ziffern dürfen sich wiederholen, darum steht in jedem Kästchen 10.',
    'comb.product.lesson.restriction':
      'Hat eine Stelle eine Bedingung, beginne mit ihr. Eine dreistellige Zahl beginnt nicht mit 0: {eq}.',
    'comb.permutation.lesson.factorial':
      '5 Personen stellen sich in eine Reihe. Für den ersten Platz gibt es 5 Möglichkeiten, für den zweiten noch 4, und so weiter: {eq}. Dieses Produkt heisst {f} (Fakultät). Fakultäten wachsen schnell: 10 Fakultät ist schon über 3 Millionen.',
    'comb.permutation.lesson.stop':
      'Werden nur einige Plätze vergeben, hörst du früher auf. 8 Läuferinnen, Gold, Silber und Bronze: 3 Kästchen, {eq}.',
    'comb.binomial.lesson.order':
      'Ein Team von 3 aus 8: Geordnet wie beim Podest wären es {eq} Möglichkeiten. Im Team spielt die Reihenfolge aber keine Rolle. Jedes Team kommt unter den Podesten {f} = 6-mal vor.',
    'comb.binomial.lesson.binom':
      'Also gibt es {eq} Teams. Diese Zahl heisst Binomialkoeffizient {b}, gelesen «3 aus 8». Allgemein: {formula}. Auf dem Taschenrechner heisst die Taste nCr.',
    'comb.binomial.lesson.formula.spoken':
      'k aus n gleich n Fakultät durch k Fakultät mal n minus k Fakultät',
    'comb.binomial.lesson.stay':
      '18 von 20 dürfen mit auf die Reise. Wählen, wer mitgeht, ist dasselbe wie wählen, wer zu Hause bleibt: {a} = {b} = {total}. Wähle immer die kleinere Seite.',
    'comb.binomial.lesson.pascal':
      'Im Pascalschen Dreieck steht in Zeile n an Stelle k die Zahl k aus n (gezählt ab 0). Jede Zahl ist die Summe der zwei Zahlen darüber: Eine bestimmte Person ist entweder dabei oder nicht. Jede Zeile ist symmetrisch.',
    'comb.mixed.lesson.questions':
      'Stelle zwei Fragen. Spielt die Reihenfolge eine Rolle? Darf sich etwas wiederholen? Geordnet mit Wiederholung: n hoch k. Geordnet ohne Wiederholung: n Fakultät durch n minus k Fakultät. Ungeordnet ohne Wiederholung: k aus n.',
    'comb.mixed.lesson.steps':
      'Grössere Aufgaben zerlegst du in Schritte. Wählst du aus zwei Gruppen, zählst du jede Gruppe für sich und multiplizierst.',
    'comb.mixed.lesson.complement':
      '«Mindestens eine» zählst du am einfachsten über das Gegenteil: alle Auswahlen minus die Auswahlen mit keiner.',
    'stoch.combinatorics.summary.h-product': 'Die Produktregel',
    'stoch.combinatorics.summary.product':
      'Wird in k Schritten gewählt, mit n₁, n₂, … Möglichkeiten pro Schritt, dann multipliziert man. Mit Wiederholung und n Möglichkeiten an jeder von k Stellen: n hoch k. Schliessen sich Fälle aus, addiert man sie.',
    'stoch.combinatorics.summary.h-order': 'Anordnungen',
    'stoch.combinatorics.summary.factorial':
      'n verschiedene Dinge lassen sich auf n Fakultät Arten in eine Reihe stellen.',
    'stoch.combinatorics.summary.ordered':
      'k von n der Reihe nach, ohne Wiederholung (Podest, Ämter): Kästchen zeichnen und multiplizieren.',
    'stoch.combinatorics.summary.h-binom': 'Auswahlen ohne Reihenfolge',
    'stoch.combinatorics.summary.binom':
      'k von n ohne Reihenfolge: geordnet zählen und durch k Fakultät teilen. Das ist der Binomialkoeffizient «k aus n», auf dem Taschenrechner nCr.',
    'stoch.combinatorics.summary.properties':
      'Wählen, wer dabei ist, ist dasselbe wie wählen, wer nicht dabei ist. Und eine bestimmte Person ist entweder dabei oder nicht: Daraus folgt das Pascalsche Dreieck.',
    'stoch.combinatorics.summary.pascal':
      'Pascalsches Dreieck, Zeilen 0 bis 5: Jede Zahl ist die Summe der zwei Zahlen darüber.',
    'stoch.combinatorics.summary.h-steps': 'Das richtige Modell',
    'stoch.combinatorics.summary.models':
      'Zwei Fragen entscheiden: Spielt die Reihenfolge eine Rolle? Darf sich etwas wiederholen? Geordnet mit Wiederholung: n hoch k. Geordnet ohne: n Fakultät durch n minus k Fakultät. Ungeordnet ohne: k aus n. Ungeordnet mit: k aus n plus k minus 1.',
    'stoch.combinatorics.summary.complement':
      'In Schritten zählen: aus jeder Gruppe wählen und multiplizieren. «Mindestens eine» über das Gegenteil: alle minus keine. Wahrscheinlichkeit = günstige durch mögliche Fälle.',
    'stoch.combinatorics.summary.word.product': 'Produktregel',
    'stoch.combinatorics.summary.word.product.meaning':
      'Die Anzahlen der einzelnen Schritte werden multipliziert.',
    'stoch.combinatorics.summary.word.factorial': 'Fakultät',
    'stoch.combinatorics.summary.word.factorial.meaning':
      'Das Produkt aller ganzen Zahlen von 1 bis n, geschrieben n!.',
    'stoch.combinatorics.summary.word.permutation': 'Permutation',
    'stoch.combinatorics.summary.word.permutation.meaning':
      'Eine Anordnung aller Dinge in einer Reihe.',
    'stoch.combinatorics.summary.word.variation': 'Variation',
    'stoch.combinatorics.summary.word.variation.meaning':
      'Eine Auswahl von k Dingen, bei der die Reihenfolge zählt.',
    'stoch.combinatorics.summary.word.combination': 'Kombination',
    'stoch.combinatorics.summary.word.combination.meaning':
      'Eine Auswahl von k Dingen, bei der die Reihenfolge keine Rolle spielt.',
    'stoch.combinatorics.summary.word.binomial': 'Binomialkoeffizient',
    'stoch.combinatorics.summary.word.binomial.meaning':
      'Die Anzahl Auswahlen von k aus n ohne Reihenfolge, gelesen «k aus n».',
    'stoch.combinatorics.summary.word.repetition': 'mit Wiederholung',
    'stoch.combinatorics.summary.word.repetition.meaning':
      'Dasselbe darf mehrmals vorkommen, wie beim Ziehen mit Zurücklegen aus einer Urne.',
    'stoch.combinatorics.use.pin.who': 'Im Alltag: eine PIN für das Handy',
    'stoch.combinatorics.use.pin.said':
      'Eine PIN mit 6 Ziffern: An jeder Stelle stehen 10 Ziffern zur Wahl, also {eq} PINs. Wer eine PIN erraten will, muss im schlimmsten Fall alle durchprobieren. Darum sperrt sich ein Handy nach einigen falschen Versuchen.',
    'stoch.combinatorics.use.pin.digits': 'Anzahl Ziffern',
    'stoch.combinatorics.use.pin.codes': 'Mögliche PINs',
    'stoch.combinatorics.use.lotto.who': 'Im Alltag: ein Lottoschein',
    'stoch.combinatorics.use.lotto.said':
      'Bei einem Lotto, bei dem man 6 von 42 Zahlen ankreuzt, gibt es {b} = {total} verschiedene Tipps. Nur einer davon trifft alle sechs Zahlen.',
    'stoch.combinatorics.use.menu.who': 'Ein Koch EFZ',
    'stoch.combinatorics.use.menu.said':
      'Auf der Wochenkarte stehen 4 Vorspeisen, 5 Hauptgänge und 3 Desserts. Für die Planung zählt der Koch die möglichen Menüs: {eq}.',
    'stoch.combinatorics.use.password.who': 'Eine Informatikerin EFZ',
    'stoch.combinatorics.use.password.said':
      'Sie legt fest, wie lang Passwörter sein müssen. Mit Gross- und Kleinbuchstaben und Ziffern gibt es 62 Zeichen pro Stelle. Bei 8 Stellen sind das {pow} Passwörter, etwa 218 Billionen. Jede Stelle mehr macht es 62-mal so viele.',
    'stoch.combinatorics.use.password.length': 'Länge des Passworts',
    'stoch.combinatorics.use.password.count': 'Mögliche Passwörter',
    'stoch.combinatorics.use.dna.who': 'Nach dem Studium: eine Biologin',
    'stoch.combinatorics.use.dna.said':
      'Die DNA ist aus 4 Basen aufgebaut. Ein Abschnitt von 10 Basen kann auf {eq} Arten aussehen. Mit jeder weiteren Base gibt es viermal so viele Möglichkeiten.',
    'stoch.combinatorics.use.dna.length': 'Länge des Abschnitts (Basen)',
    'stoch.combinatorics.use.dna.count': 'Mögliche Abschnitte',
  },
  'fr-CH': {
    'comb.read.binom': '{k} parmi {n}',
    'comb.read.fact': '{n} factorielle',
    'comb.read.fact-quotient': '{n} factorielle divisé par {m} factorielle',
    'comb.read.fact-quotient2': '{n} factorielle divisé par {m} factorielle fois {j} factorielle',
    'comb.product.prompt.outfit':
      'Pour la course d’école, tu emportes {a} t-shirts{steps, select, 3 {, {b} pantalons et {c} paires de chaussures} other { et {b} pantalons}}. Combien de tenues différentes peux-tu porter ?',
    'comb.product.prompt.menu':
      'La cantine propose {steps, select, 2 {{a} entrées et {b} plats principaux} 3 {{a} entrées, {b} plats principaux et {c} desserts} other {{a} boissons, {b} entrées, {c} plats principaux et {d} desserts}}. Un menu comprend un élément de chaque sorte. Combien de menus différents y a-t-il ?',
    'comb.product.prompt.route':
      '{a} chemins mènent de A à B, {b} chemins de B à C{steps, select, 3 { et {c} chemins de C à D} other {}}. Combien de chemins différents y a-t-il de A à {steps, select, 3 {D} other {C}} ?',
    'comb.product.prompt.code':
      '{ctx, select, dice {Tu lances un dé {k} fois et tu notes les résultats dans l’ordre. Combien de suites différentes y a-t-il ?} lock {Un cadenas à code pour vélo a {k} molettes avec les chiffres de 0 à 9. Combien de codes y a-t-il ?} pin {Un code PIN est formé de {k} chiffres de 0 à 9, les chiffres peuvent se répéter. Combien de codes PIN y a-t-il ?} binary {Combien de suites de {k} signes y a-t-il si chaque signe vaut 0 ou 1 ?} other {Un code est formé de {k} lettres majuscules de A à Z (26 lettres), les lettres peuvent se répéter. Combien de codes y a-t-il ?}}',
    'comb.product.prompt.leading':
      'Combien y a-t-il de nombres à {k} chiffres ? Un nombre ne commence pas par 0.',
    'comb.product.prompt.even':
      'Combien y a-t-il de nombres pairs à {k} chiffres ? Un nombre ne commence pas par 0.',
    'comb.product.prompt.distinct':
      '{ctx, select, letters {Un code est formé de {k} lettres majuscules de A à Z (26 lettres), toutes différentes. Combien de codes y a-t-il ?} other {Un code est formé de {k} chiffres de 0 à 9, tous différents. Le premier chiffre peut aussi être 0. Combien de codes y a-t-il ?}}',
    'comb.product.prompt.lengths':
      '{ctx, select, binary {Combien y a-t-il de suites de 0 et de 1 qui ont {k1} ou {k2} signes ?} other {Un code est formé de {k1} ou {k2} chiffres de 0 à 9, les chiffres peuvent se répéter. Combien de codes y a-t-il ?}}',
    'comb.product.prompt.at-least':
      'Un code est formé de {k} chiffres de 0 à 9, les chiffres peuvent se répéter. Combien de codes contiennent au moins un {digit} ?',
    'comb.product.step.tree':
      'Chacune des {first} possibilités de la première étape se combine avec chaque choix des étapes suivantes. Dans l’arbre, chaque branche ouvre le même nombre de nouvelles branches.',
    'comb.product.step.multiply': 'Multiplie les nombres.',
    'comb.product.step.places': 'Il y a {k} positions, avec {n} possibilités à chaque position.',
    'comb.product.step.power': 'Multiplie : {k} facteurs égaux forment une puissance.',
    'comb.product.step.leading':
      'Première position : 9 possibilités, car 0 est interdit. Chacune des {rest} autres positions : 10 possibilités.',
    'comb.product.step.even':
      'Première position : 9 possibilités (pas 0). Dernière position : 0, 2, 4, 6 ou 8, donc 5 possibilités. Chacune des {inner} positions entre les deux : 10.',
    'comb.product.step.distinct':
      'Première position : {n} possibilités. Chaque position suivante a une possibilité de moins, car tous les signes sont différents.',
    'comb.product.step.cases':
      'Un code a soit {k1}, soit {k2} positions. Les deux cas s’excluent : compte chaque cas et additionne.',
    'comb.product.step.case-count': 'Avec {k} positions :',
    'comb.product.step.add': 'Additionne les cas (règle de la somme).',
    'comb.product.step.complement':
      'Compte le contraire : les codes sans {digit}. Soustrais-les de tous les codes.',
    'comb.product.step.all': 'Tous les codes à {k} positions :',
    'comb.product.step.none': 'Codes sans {digit} : à chaque position, il reste 9 chiffres.',
    'comb.product.step.subtract': 'Au moins un {digit} = tous moins aucun :',
    'comb.product.hint.slots':
      'Dessine une case pour chaque étape. Écris au-dessus combien il y a de possibilités.',
    'comb.product.hint.factors': 'Les nombres dans les cases : {factors}. Multiplie-les.',
    'comb.product.hint.cases': 'Il y a deux cas qui s’excluent. Compte chaque cas séparément.',
    'comb.product.hint.lengths':
      'Compte les codes à {k1} positions et ceux à {k2} positions, puis additionne.',
    'comb.product.hint.complement':
      '« Au moins un » se compte le plus simplement par le contraire : tous moins aucun.',
    'comb.product.hint.none':
      'Combien de codes ne contiennent aucun {digit} ? À chaque position, il reste 9 chiffres.',
    'comb.product.feedback.added':
      'Tu as additionné les nombres. Chaque choix de la première étape va avec chaque choix de la suivante : c’est pourquoi on multiplie.',
    'comb.product.feedback.power-swapped':
      'La base et l’exposant sont inversés. Il y a {k} positions avec chacune {n} possibilités, donc {pow}.',
    'comb.product.feedback.restriction-ignored':
      '{form, select, distinct {Ainsi, des signes pourraient se répéter. Tous les signes sont différents : pour chaque position suivante, il reste une possibilité de moins.} at-least {Ce sont tous les codes. On ne demande que les codes avec au moins un {digit}.} other {Ainsi, tu comptes aussi des nombres qui commencent par 0. Mais 0123 est un nombre à trois chiffres : pour la première position, il reste 9 chiffres.}}',
    'comb.product.feedback.complement-only':
      'Ce sont les codes sans {digit}. Soustrais-les de tous les codes : il reste ceux avec au moins un {digit}.',
    'comb.permutation.prompt.row':
      '{ctx, select, books {De combien de façons peux-tu ranger {n} livres différents côte à côte sur l’étagère ?} runners {{n} coureuses font une course. Combien d’ordres d’arrivée sont possibles si personne n’arrive en même temps ?} other {De combien de façons {n} personnes peuvent-elles se mettre en rang ?}}',
    'comb.permutation.prompt.fixed':
      '{n} personnes se mettent en rang pour une photo. L’une d’elles est à coup sûr tout à gauche. Combien d’ordres y a-t-il ?',
    'comb.permutation.prompt.ordered':
      '{ctx, select, podium {{n} coureuses font une course. Combien de possibilités y a-t-il pour l’or, l’argent et le bronze ?} offices {Une association de {n} membres élit {k, plural, =2 {une présidente et une vice-présidente} other {une présidente, une vice-présidente et une caissière}}. Personne n’a deux fonctions. Combien de possibilités y a-t-il ?} other {Dans un concours avec {n} équipes, les {k} premières places sont attribuées. Combien de classements des {k} premières places sont possibles ?}}',
    'comb.permutation.prompt.quotient': 'Calcule {expr} sans calculer toutes les factorielles.',
    'comb.permutation.prompt.word':
      'Combien de mots différents obtiens-tu en réarrangeant les lettres de {word} ? Chaque arrangement compte, même sans sens, et aussi {word} lui-même.',
    'comb.permutation.prompt.round':
      '{n} personnes s’assoient autour d’une table ronde pour une fondue. Deux placements sont considérés comme égaux si chaque personne a les mêmes voisins à gauche et à droite. Combien de placements y a-t-il ?',
    'comb.permutation.step.row':
      'Pour la première place, il y a {n} possibilités, pour la deuxième encore {next}, et ainsi de suite jusqu’à 1.',
    'comb.permutation.step.factorial': 'C’est {f} :',
    'comb.permutation.step.fixed':
      'La place tout à gauche est déjà occupée. Les {rest} autres personnes se placent librement.',
    'comb.permutation.step.slots':
      'Dessine {k} cases. Pour la première, il y a {n} possibilités, pour la deuxième encore {next}, car personne n’apparaît deux fois.',
    'comb.permutation.step.multiply': 'Multiplie :',
    'comb.permutation.step.cancel':
      'Écris le numérateur comme produit jusqu’à ce que {f} apparaisse. Ensuite, {f} se simplifie.',
    'comb.permutation.step.cancelled': 'Simplifié :',
    'comb.permutation.step.is-binomial': 'C’est le coefficient binomial {b} = {total}.',
    'comb.permutation.step.word-all':
      'Si les {len} lettres étaient toutes différentes, il y aurait {f} arrangements.',
    'comb.permutation.step.word-same':
      'Si tu échanges des lettres identiques, tu obtiens le même mot. Divise donc, pour {kinds, plural, one {la lettre répétée} other {chaque lettre répétée}}, par la factorielle de son nombre.',
    'comb.permutation.step.divide': 'Divise :',
    'comb.permutation.step.round':
      'À une table ronde, seul compte qui est assis à côté de qui. Fixe une personne à sa place. Les {rest} autres se placent comme dans un rang.',
    'comb.permutation.hint.slots':
      '{k, plural, =0 {Dessine une case par place.} other {Dessine {k} cases, une par place.}} Combien de possibilités y a-t-il pour la première, combien ensuite pour la deuxième ?',
    'comb.permutation.hint.first':
      'Pour la première place libre, il y a {n} possibilités, ensuite une de moins.',
    'comb.permutation.hint.write-out': 'Écris la factorielle du numérateur comme produit.',
    'comb.permutation.hint.cancel': '{f} est en haut et en bas. Simplifie-le.',
    'comb.permutation.hint.word':
      'Compte d’abord comme si toutes les lettres étaient différentes : {f}.',
    'comb.permutation.hint.word-divide':
      'Échanger des lettres identiques ne donne pas de nouveau mot. Divise par la factorielle de chaque nombre de lettres identiques.',
    'comb.permutation.hint.round':
      'À une table ronde, décaler tout le monde d’une place ne change rien.',
    'comb.permutation.hint.round-fix':
      'Assieds une personne sur une chaise fixe. Ensuite, tu ne places plus que les autres.',
    'comb.permutation.feedback.n-times-k':
      'Tu as multiplié {n} par le nombre de places. Dessine des cases : dans la première {n} possibilités, dans la deuxième encore {next}, et ainsi de suite. Multiplie ces nombres.',
    'comb.permutation.feedback.with-repetition':
      'Ainsi, quelqu’un ou quelque chose apparaîtrait plusieurs fois. Mais chacun n’apparaît qu’une fois : après la première place, il en reste {next}.',
    'comb.permutation.feedback.factorial-subtract':
      'On ne peut pas soustraire des factorielles ainsi. Écris {expr} en entier et simplifie : il reste {product}.',
    'comb.permutation.feedback.duplicates-ignored':
      '{form, select, round {À une table ronde, décaler tout le monde donne le même placement. Tu as compté chaque placement plusieurs fois.} other {Si tu échanges deux lettres identiques, tu obtiens le même mot. Tu as compté des mots identiques plusieurs fois.}}',
    'comb.permutation.feedback.fixed-ignored':
      'Une personne est déjà fixée tout à gauche. Place seulement les autres.',
    'comb.permutation.feedback.forgot-j':
      'Au dénominateur, il reste {f}. Divise aussi par ce nombre.',
    'comb.binomial.prompt.pairs':
      '{ctx, select, matches {Dans une ligue jouent {n} équipes. Chaque équipe joue exactement une fois contre chaque autre. Combien de matchs y a-t-il ?} other {{n} personnes se rencontrent. Chacune serre la main de chaque autre exactement une fois. Combien de poignées de main y a-t-il ?}}',
    'comb.binomial.prompt.choose':
      '{ctx, select, books {Tu peux emporter {k} de tes {n} livres en vacances. Combien de choix y a-t-il ?} toppings {Une pizzeria propose {n} garnitures. Tu en choisis {k} différentes. Combien de pizzas sont possibles ?} other {Dans une classe de {n} élèves, on forme une équipe de {k}. Tous dans l’équipe ont la même tâche. Combien d’équipes sont possibles ?}}',
    'comb.binomial.prompt.bare': 'Calcule le coefficient binomial {expr}.',
    'comb.binomial.prompt.stay':
      'Sur {n} élèves, {k} peuvent participer à l’excursion. Combien de possibilités y a-t-il pour le groupe ?',
    'comb.binomial.prompt.lotto':
      'À une loterie, on coche {k} des {n} numéros. Combien de grilles différentes y a-t-il ? Tu peux utiliser la calculatrice.',
    'comb.binomial.prompt.pascal':
      'Voici les lignes 0 à {n} du triangle de Pascal, alignées à gauche. Quel nombre manque ?',
    'comb.binomial.prompt.pascal-sum': 'Calcule {expr}. Le triangle de Pascal t’aide.',
    'comb.binomial.prompt.coeff':
      'Quel nombre se trouve devant {term} quand tu développes {expr} ?',
    'comb.binomial.step.ordered': 'Compte d’abord dans l’ordre, comme pour le podium :',
    'comb.binomial.step.times':
      'Dans un groupe, l’ordre ne joue aucun rôle. Chaque groupe de {k} apparaît {kf} fois parmi les choix ordonnés :',
    'comb.binomial.step.divide': 'Divise donc :',
    'comb.binomial.step.stay':
      'Choisir qui part revient à choisir qui reste à la maison. Au lieu de {k} personnes, tu choisis les {j} qui restent.',
    'comb.binomial.step.compute': 'Calcule :',
    'comb.binomial.step.sym':
      'Si tu en choisis {k}, il en reste {j}. Il y a donc autant de possibilités de choisir les {j} qui ne sont pas retenus. Calcule avec le plus petit nombre.',
    'comb.binomial.hint.sym':
      'Si tu choisis presque tout, il est plus simple de choisir les quelques-uns qui restent.',
    'comb.binomial.hint.sym-small': 'On a {a} = {b}.',
    'comb.binomial.step.lotto':
      'L’ordre des {k} numéros ne joue aucun rôle, et chaque numéro n’apparaît qu’une fois : c’est un coefficient binomial.',
    'comb.binomial.step.calculator': 'Avec la calculatrice (nCr) ou en simplifiant :',
    'comb.binomial.step.pascal':
      'Chaque nombre du triangle de Pascal est la somme des deux nombres au-dessus. Alignés à gauche, ce sont le nombre juste au-dessus et celui à sa gauche.',
    'comb.binomial.step.pascal-add': 'Ici : {left} et {above}.',
    'comb.binomial.step.pascal-rule':
      'Règle de Pascal : deux voisins d’une ligne donnent ensemble le nombre en dessous.',
    'comb.binomial.step.pascal-check': 'Pour contrôler avec les nombres :',
    'comb.binomial.step.coeff-choose':
      'En développant, tu prends un terme dans chacune des {n} parenthèses. {k, plural, one {Pour x, tu prends dans une parenthèse} other {Pour x puissance {k}, tu prends dans {k} parenthèses}} {ax} et {j, plural, one {dans l’autre} other {dans les {j} autres}} le nombre {b}. Il y a {c} possibilités pour cela.',
    'comb.binomial.step.coeff': 'Chaque possibilité donne le même facteur :',
    'comb.binomial.hint.order':
      'L’ordre joue-t-il un rôle ? Compte d’abord dans l’ordre, puis divise.',
    'comb.binomial.hint.divide':
      'Chaque groupe de {k} apparaît {kf} fois dans l’ordre. Divise le nombre ordonné par {kf}.',
    'comb.binomial.hint.stay':
      'Choisis plutôt le plus petit groupe : ceux qui restent à la maison.',
    'comb.binomial.hint.smaller':
      'Seulement {j} restent à la maison. Combien de possibilités y a-t-il pour cela ?',
    'comb.binomial.hint.ncr': 'Utilise la touche nCr ou simplifie les factorielles.',
    'comb.binomial.hint.pascal': 'Chaque nombre est la somme des deux nombres au-dessus.',
    'comb.binomial.hint.pascal-rule':
      'Le nombre à la position k de la ligne n est le nombre à la position k − 1 plus celui à la position k de la ligne n − 1.',
    'comb.binomial.hint.coeff':
      'Imagine les {n} parenthèses côte à côte. Dans chacune, tu prends soit la partie avec x, soit le nombre.',
    'comb.binomial.hint.coeff-count':
      'Dans {k} parenthèses, tu prends la partie avec x : {c} possibilités. N’oublie pas les nombres devant x et les signes.',
    'comb.binomial.feedback.ordered':
      'Tu as compté dans l’ordre. Dans un groupe, l’ordre ne joue aucun rôle : chaque groupe apparaît {kf} fois. Divise par {kf}.',
    'comb.binomial.feedback.k-factorial-only':
      'Au dénominateur, il manque encore la factorielle de {nk}. Simplifie d’abord : au numérateur, il ne reste que les premiers facteurs.',
    'comb.binomial.feedback.coefficient-power-ignored':
      'Chaque x choisi apporte le nombre {a}. Multiplie donc aussi par {pow}.',
    'comb.mixed.prompt.groups':
      '{ctx, select, books {Tu choisis {i} romans parmi {a} et {j} BD parmi {b} pour les vacances. Combien de choix y a-t-il ?} other {Un comité comprend {i} femmes parmi {a} et {j} hommes parmi {b}. Combien de comités sont possibles ?}}',
    'comb.mixed.prompt.at-least':
      '{ctx, select, lamps {Une caisse contient {n} lampes, dont {w} défectueuses. Tu sors {k} lampes. Combien de choix contiennent au moins une lampe défectueuse ?} other {Parmi {n} personnes, dont {w} femmes, on forme un groupe de {k}. Combien de groupes contiennent au moins une femme ?}}',
    'comb.mixed.prompt.role':
      '{ctx, select, team {Parmi {n} joueuses, on désigne une capitaine et {k} autres joueuses pour le tournoi. Combien de possibilités y a-t-il ?} other {Parmi {n} élèves, on élit pour le conseil de classe une présidente ou un président et {k} autres membres. Combien de possibilités y a-t-il ?}}',
    'comb.mixed.prompt.prob':
      '{ctx, select, lots {Une classe compte {a} filles et {b} garçons. On tire au sort {k} personnes. Quelle est la probabilité qu’il y ait exactement {i} {i, plural, one {fille} other {filles}} parmi elles ? Donne-la sous forme de fraction.} other {Une urne contient {a} boules rouges et {b} boules bleues. Tu tires {k} boules sans remise. Quelle est la probabilité qu’exactement {i} {i, plural, one {soit rouge} other {soient rouges}} ? Donne-la sous forme de fraction.}}',
    'comb.mixed.prompt.model': '{situation} Quelle formule compte les possibilités ?',
    'comb.mixed.prompt.multiset': '{situation} Combien de possibilités y a-t-il ?',
    'comb.mixed.situation.pin':
      'Un code PIN est formé de {k} chiffres de 0 à 9, les chiffres peuvent se répéter.',
    'comb.mixed.situation.dice':
      'Tu lances {k} fois un dé ordinaire et tu notes les résultats dans l’ordre.',
    'comb.mixed.situation.podium': '{n} coureuses courent pour l’or, l’argent et le bronze.',
    'comb.mixed.situation.offices':
      'Une association de {n} membres attribue {k} fonctions différentes. Personne n’a deux fonctions.',
    'comb.mixed.situation.squad':
      'Parmi {n} personnes, on forme un groupe de {k}. Tous dans le groupe ont la même tâche.',
    'comb.mixed.situation.lotto': 'À une loterie, on coche {k} des {n} numéros.',
    'comb.mixed.situation.scoops':
      'Un bar à glaces propose {n} parfums. Tu prends {k} boules dans une coupe. Un parfum peut apparaître plusieurs fois, l’ordre dans la coupe ne joue aucun rôle.',
    'comb.mixed.situation.sweets':
      'Tu mets {k} bonbons dans un petit sachet et tu as {n} sortes au choix. Une sorte peut apparaître plusieurs fois, l’ordre ne joue aucun rôle.',
    'comb.mixed.why.order.pin': 'Oui : 1234 et 4321 sont des codes PIN différents.',
    'comb.mixed.why.order.dice': 'Oui : les résultats sont notés dans l’ordre.',
    'comb.mixed.why.order.podium': 'Oui : l’or et l’argent sont des places différentes.',
    'comb.mixed.why.order.offices': 'Oui : les fonctions sont différentes.',
    'comb.mixed.why.order.squad': 'Non : tous dans le groupe ont la même tâche.',
    'comb.mixed.why.order.lotto': 'Non : seuls comptent les numéros cochés.',
    'comb.mixed.why.order.scoops': 'Non : dans la coupe, seuls comptent les parfums présents.',
    'comb.mixed.why.order.sweets': 'Non : dans le sachet, seuls comptent les bonbons présents.',
    'comb.mixed.why.repeat.pin': 'Oui : un chiffre peut apparaître plusieurs fois.',
    'comb.mixed.why.repeat.dice': 'Oui : un résultat peut revenir.',
    'comb.mixed.why.repeat.podium': 'Non : personne n’occupe deux places.',
    'comb.mixed.why.repeat.offices': 'Non : personne n’a deux fonctions.',
    'comb.mixed.why.repeat.squad': 'Non : chaque personne y figure au plus une fois.',
    'comb.mixed.why.repeat.lotto': 'Non : on ne peut cocher chaque numéro qu’une fois.',
    'comb.mixed.why.repeat.scoops': 'Oui : un parfum peut apparaître plusieurs fois.',
    'comb.mixed.why.repeat.sweets': 'Oui : une sorte peut apparaître plusieurs fois.',
    'comb.mixed.step.part':
      '{part, select, a {{ctx, select, books {Romans} other {Femmes}}} other {{ctx, select, books {BD} other {Hommes}}}} : l’ordre ne joue aucun rôle.',
    'comb.mixed.step.combine':
      'Chaque choix de la première partie va avec chaque choix de la deuxième : multiplie.',
    'comb.mixed.step.complement':
      'Compte le contraire : {ctx, select, lamps {les choix sans lampe défectueuse} other {les groupes sans femme}}. Soustrais-les de tous.',
    'comb.mixed.step.all': 'Tous les choix :',
    'comb.mixed.step.none':
      '{ctx, select, lamps {Sans lampe défectueuse : seulement parmi les {rest} lampes intactes.} other {Sans femme : seulement parmi les {rest} hommes.}}',
    'comb.mixed.step.subtract': 'Au moins une = toutes moins aucune :',
    'comb.mixed.step.role-first':
      'Choisis d’abord {ctx, select, team {la capitaine} other {la présidente ou le président}} : {n} possibilités.',
    'comb.mixed.step.role-group': 'Puis {k} autres parmi les {rest} restants, sans ordre :',
    'comb.mixed.step.possible': 'Tous les choix de {k} sont également probables. Cas possibles :',
    'comb.mixed.step.favourable':
      'Cas favorables : {i} {ctx, select, lots {{i, plural, one {fille} other {filles}}} other {{i, plural, one {rouge} other {rouges}}}} et {j} {ctx, select, lots {{j, plural, one {garçon} other {garçons}}} other {{j, plural, one {bleue} other {bleues}}}} :',
    'comb.mixed.step.laplace':
      '{reduced, select, yes {Probabilité = cas favorables divisés par cas possibles, simplifiée :} other {Probabilité = cas favorables divisés par cas possibles :}}',
    'comb.mixed.step.order': 'L’ordre joue-t-il un rôle ? {why}',
    'comb.mixed.step.repeat': 'Quelque chose peut-il se répéter ? {why}',
    'comb.mixed.step.model':
      '{model, select, or {Ordonné avec répétition : n puissance k.} on {Ordonné sans répétition : n factorielle divisé par n moins k factorielle.} un {Non ordonné sans répétition : k parmi n.} other {Non ordonné avec répétition : k parmi n plus k moins 1.}}',
    'comb.mixed.step.stars':
      'Écris un choix comme une rangée de {k} boules et {bars} traits qui séparent les sortes. Par exemple, « boule boule trait trait boule » signifie : deux fois la première sorte, une fois la troisième. La rangée a {len} signes.',
    'comb.mixed.step.stars-count': 'Choisis lesquels des {len} signes sont les {k} boules :',
    'comb.mixed.hint.groups': 'Choisis d’abord dans la première partie, puis dans la deuxième.',
    'comb.mixed.hint.groups-each':
      'Chaque choix {ctx, select, books {de romans} other {de femmes}} va avec chaque choix {ctx, select, books {de BD} other {d’hommes}}.',
    'comb.mixed.hint.complement':
      '« Au moins une » se compte le plus simplement par le contraire : tous moins aucun.',
    'comb.mixed.hint.none':
      'Combien de choix n’ont {ctx, select, lamps {aucune lampe défectueuse} other {aucune femme}} ? Tu choisis alors {k} parmi seulement {rest}.',
    'comb.mixed.hint.role':
      'Attribue d’abord {ctx, select, team {le rôle de capitaine} other {la présidence}}, puis le groupe.',
    'comb.mixed.hint.role-rest':
      'Pour le groupe, il reste {rest} personnes. Choisis-en {k} sans ordre.',
    'comb.mixed.hint.laplace': 'Probabilité = cas favorables divisés par cas possibles.',
    'comb.mixed.hint.possible':
      'Cas possibles : {all}. Compte les cas favorables pour chaque partie séparément et multiplie.',
    'comb.mixed.hint.questions':
      'Pose deux questions : l’ordre joue-t-il un rôle ? Quelque chose peut-il se répéter ?',
    'comb.mixed.hint.table':
      'Ordonné avec répétition : n puissance k. Ordonné sans : n factorielle divisé par n moins k factorielle. Non ordonné sans : k parmi n. Non ordonné avec : k parmi n plus k moins 1.',
    'comb.mixed.feedback.added-cases':
      '{form, select, role {Tu as additionné. Chaque choix pour la fonction va avec chaque choix du groupe : multiplie.} prob {Au numérateur, tu as additionné. Chaque choix dans une partie va avec chaque choix dans l’autre : multiplie.} other {Tu as additionné. Chaque choix de la première partie va avec chaque choix de la deuxième : multiplie.}}',
    'comb.mixed.feedback.at-least-one-fixed':
      'Tu as d’abord fixé {ctx, select, lamps {une lampe défectueuse} other {une femme}}, puis choisi librement. Ainsi, tu comptes plusieurs fois les choix qui en ont deux ou plus. Compte plutôt le contraire : tous moins aucun.',
    'comb.mixed.feedback.complement-only':
      '{none} est le nombre {ctx, select, lamps {de choix sans lampe défectueuse} other {de groupes sans femme}}. Soustrais-le de l’ensemble des {all} choix.',
    'comb.mixed.feedback.ordered':
      'Ici, l’ordre ne joue aucun rôle. La formule ordonnée compte chaque choix plusieurs fois.',
    'comb.mixed.feedback.with-repetition':
      'Ici, personne ne peut apparaître deux fois. La formule avec répétition compte trop.',
    'comb.product.lesson.tree':
      '3 t-shirts (1, 2, 3) et 4 pantalons (a, b, c, d) : chaque t-shirt va avec chaque pantalon. Le tableau a 3 lignes de 4 paires chacune, donc {eq} combinaisons. C’est la règle du produit : quand on choisit l’un après l’autre, on multiplie les nombres.',
    'comb.product.lesson.slots':
      'Dessine une case pour chaque étape et écris au-dessus le nombre de possibilités. Un code PIN à 4 chiffres : {eq} = {total}. Les chiffres peuvent se répéter, c’est pourquoi chaque case contient 10.',
    'comb.product.lesson.restriction':
      'Si une position a une condition, commence par elle. Un nombre à trois chiffres ne commence pas par 0 : {eq}.',
    'comb.permutation.lesson.factorial':
      '5 personnes se mettent en rang. Pour la première place, il y a 5 possibilités, pour la deuxième encore 4, et ainsi de suite : {eq}. Ce produit s’appelle {f} (factorielle). Les factorielles croissent vite : 10 factorielle dépasse déjà 3 millions.',
    'comb.permutation.lesson.stop':
      'Si seules quelques places sont attribuées, tu t’arrêtes plus tôt. 8 coureuses, or, argent et bronze : 3 cases, {eq}.',
    'comb.binomial.lesson.order':
      'Une équipe de 3 parmi 8 : dans l’ordre, comme pour le podium, il y aurait {eq} possibilités. Mais dans l’équipe, l’ordre ne joue aucun rôle. Chaque équipe apparaît {f} = 6 fois parmi les podiums.',
    'comb.binomial.lesson.binom':
      'Il y a donc {eq} équipes. Ce nombre s’appelle coefficient binomial {b}, lu « 3 parmi 8 ». En général : {formula}. Sur la calculatrice, la touche s’appelle nCr.',
    'comb.binomial.lesson.formula.spoken':
      'k parmi n égale n factorielle divisé par k factorielle fois n moins k factorielle',
    'comb.binomial.lesson.stay':
      '18 élèves sur 20 peuvent partir en voyage. Choisir qui part revient à choisir qui reste à la maison : {a} = {b} = {total}. Choisis toujours le plus petit côté.',
    'comb.binomial.lesson.pascal':
      'Dans le triangle de Pascal, la ligne n contient à la position k le nombre k parmi n (en comptant à partir de 0). Chaque nombre est la somme des deux nombres au-dessus : une personne donnée en fait partie ou non. Chaque ligne est symétrique.',
    'comb.mixed.lesson.questions':
      'Pose deux questions. L’ordre joue-t-il un rôle ? Quelque chose peut-il se répéter ? Ordonné avec répétition : n puissance k. Ordonné sans répétition : n factorielle divisé par n moins k factorielle. Non ordonné sans répétition : k parmi n.',
    'comb.mixed.lesson.steps':
      'Tu décomposes les problèmes plus grands en étapes. Si tu choisis dans deux groupes, tu comptes chaque groupe séparément et tu multiplies.',
    'comb.mixed.lesson.complement':
      '« Au moins une » se compte le plus simplement par le contraire : tous les choix moins les choix sans aucune.',
    'stoch.combinatorics.summary.h-product': 'La règle du produit',
    'stoch.combinatorics.summary.product':
      'Si l’on choisit en k étapes, avec n₁, n₂, … possibilités par étape, on multiplie. Avec répétition et n possibilités à chacune des k positions : n puissance k. Si des cas s’excluent, on les additionne.',
    'stoch.combinatorics.summary.h-order': 'Mettre en ordre',
    'stoch.combinatorics.summary.factorial':
      'On peut placer n objets différents en rang de n factorielle façons.',
    'stoch.combinatorics.summary.ordered':
      'k parmi n dans l’ordre, sans répétition (podium, fonctions) : dessiner des cases et multiplier.',
    'stoch.combinatorics.summary.h-binom': 'Choix sans ordre',
    'stoch.combinatorics.summary.binom':
      'k parmi n sans ordre : compter dans l’ordre et diviser par k factorielle. C’est le coefficient binomial « k parmi n », sur la calculatrice nCr.',
    'stoch.combinatorics.summary.properties':
      'Choisir qui en fait partie revient à choisir qui n’en fait pas partie. Et une personne donnée en fait partie ou non : il en découle le triangle de Pascal.',
    'stoch.combinatorics.summary.pascal':
      'Triangle de Pascal, lignes 0 à 5 : chaque nombre est la somme des deux nombres au-dessus.',
    'stoch.combinatorics.summary.h-steps': 'Le bon modèle',
    'stoch.combinatorics.summary.models':
      'Deux questions décident : l’ordre joue-t-il un rôle ? Quelque chose peut-il se répéter ? Ordonné avec répétition : n puissance k. Ordonné sans : n factorielle divisé par n moins k factorielle. Non ordonné sans : k parmi n. Non ordonné avec : k parmi n plus k moins 1.',
    'stoch.combinatorics.summary.complement':
      'Compter par étapes : choisir dans chaque groupe et multiplier. « Au moins une » par le contraire : tous moins aucun. Probabilité = cas favorables divisés par cas possibles.',
    'stoch.combinatorics.summary.word.product': 'Règle du produit',
    'stoch.combinatorics.summary.word.product.meaning':
      'On multiplie les nombres de possibilités des différentes étapes.',
    'stoch.combinatorics.summary.word.factorial': 'Factorielle',
    'stoch.combinatorics.summary.word.factorial.meaning':
      'Le produit de tous les nombres entiers de 1 à n, noté n!.',
    'stoch.combinatorics.summary.word.permutation': 'Permutation',
    'stoch.combinatorics.summary.word.permutation.meaning':
      'Une mise en ordre de tous les objets en rang.',
    'stoch.combinatorics.summary.word.variation': 'Arrangement',
    'stoch.combinatorics.summary.word.variation.meaning': 'Un choix de k objets où l’ordre compte.',
    'stoch.combinatorics.summary.word.combination': 'Combinaison',
    'stoch.combinatorics.summary.word.combination.meaning':
      'Un choix de k objets où l’ordre ne joue aucun rôle.',
    'stoch.combinatorics.summary.word.binomial': 'Coefficient binomial',
    'stoch.combinatorics.summary.word.binomial.meaning':
      'Le nombre de choix de k parmi n sans ordre, lu « k parmi n ».',
    'stoch.combinatorics.summary.word.repetition': 'avec répétition',
    'stoch.combinatorics.summary.word.repetition.meaning':
      'Le même élément peut apparaître plusieurs fois, comme lors d’un tirage avec remise dans une urne.',
    'stoch.combinatorics.use.pin.who': 'Au quotidien : le code PIN du téléphone portable',
    'stoch.combinatorics.use.pin.said':
      'Un code PIN à 6 chiffres : à chaque position, 10 chiffres sont possibles, donc {eq} codes PIN. Qui veut deviner un code PIN doit, dans le pire des cas, tous les essayer. C’est pourquoi un portable se bloque après quelques essais erronés.',
    'stoch.combinatorics.use.pin.digits': 'Nombre de chiffres',
    'stoch.combinatorics.use.pin.codes': 'Codes PIN possibles',
    'stoch.combinatorics.use.lotto.who': 'Au quotidien : un billet de loterie',
    'stoch.combinatorics.use.lotto.said':
      'À une loterie où l’on coche 6 des 42 numéros, il y a {b} = {total} grilles différentes. Une seule d’entre elles contient les six bons numéros.',
    'stoch.combinatorics.use.menu.who': 'Un cuisinier CFC',
    'stoch.combinatorics.use.menu.said':
      'La carte de la semaine propose 4 entrées, 5 plats principaux et 3 desserts. Pour la planification, le cuisinier compte les menus possibles : {eq}.',
    'stoch.combinatorics.use.password.who': 'Une informaticienne CFC',
    'stoch.combinatorics.use.password.said':
      'Elle fixe la longueur minimale des mots de passe. Avec les majuscules, les minuscules et les chiffres, il y a 62 signes par position. Avec 8 positions, cela donne {pow} mots de passe, environ 218 billions. Chaque position de plus en donne 62 fois plus.',
    'stoch.combinatorics.use.password.length': 'Longueur du mot de passe',
    'stoch.combinatorics.use.password.count': 'Mots de passe possibles',
    'stoch.combinatorics.use.dna.who': 'Après les études : une biologiste',
    'stoch.combinatorics.use.dna.said':
      'L’ADN est formé de 4 bases. Un segment de 10 bases peut se présenter de {eq} façons. Avec chaque base de plus, il y a quatre fois plus de possibilités.',
    'stoch.combinatorics.use.dna.length': 'Longueur du segment (bases)',
    'stoch.combinatorics.use.dna.count': 'Segments possibles',
  },
  'it-CH': {
    'comb.read.binom': '{n} su {k}',
    'comb.read.fact': '{n} fattoriale',
    'comb.read.fact-quotient': '{n} fattoriale diviso {m} fattoriale',
    'comb.read.fact-quotient2': '{n} fattoriale diviso {m} fattoriale per {j} fattoriale',
    'comb.product.prompt.outfit':
      'Per la gita scolastica metti in valigia {a} magliette{steps, select, 3 {, {b} pantaloni e {c} paia di scarpe} other { e {b} pantaloni}}. Quante combinazioni diverse puoi indossare?',
    'comb.product.prompt.menu':
      'La mensa offre {steps, select, 2 {{a} antipasti e {b} piatti principali} 3 {{a} antipasti, {b} piatti principali e {c} dessert} other {{a} bevande, {b} antipasti, {c} piatti principali e {d} dessert}}. Un menù ha un elemento di ogni tipo. Quanti menù diversi ci sono?',
    'comb.product.prompt.route':
      'Da A a B portano {a} strade, da B a C {b} strade{steps, select, 3 { e da C a D {c} strade} other {}}. Quanti percorsi diversi ci sono da A a {steps, select, 3 {D} other {C}}?',
    'comb.product.prompt.code':
      '{ctx, select, dice {Lanci un dado {k} volte e scrivi i punteggi in ordine. Quante sequenze diverse ci sono?} lock {Un lucchetto a combinazione per la bici ha {k} rotelle con le cifre da 0 a 9. Quanti codici ci sono?} pin {Un PIN è formato da {k} cifre da 0 a 9, le cifre possono ripetersi. Quanti PIN ci sono?} binary {Quante sequenze di {k} simboli ci sono, se ogni simbolo è 0 o 1?} other {Un codice è formato da {k} lettere maiuscole dalla A alla Z (26 lettere), le lettere possono ripetersi. Quanti codici ci sono?}}',
    'comb.product.prompt.leading':
      'Quanti numeri di {k} cifre ci sono? Un numero non comincia con 0.',
    'comb.product.prompt.even':
      'Quanti numeri pari di {k} cifre ci sono? Un numero non comincia con 0.',
    'comb.product.prompt.distinct':
      '{ctx, select, letters {Un codice è formato da {k} lettere maiuscole dalla A alla Z (26 lettere), tutte diverse. Quanti codici ci sono?} other {Un codice è formato da {k} cifre da 0 a 9, tutte diverse. Anche la prima cifra può essere 0. Quanti codici ci sono?}}',
    'comb.product.prompt.lengths':
      '{ctx, select, binary {Quante sequenze di 0 e 1 lunghe {k1} o {k2} simboli ci sono?} other {Un codice è formato da {k1} o {k2} cifre da 0 a 9, le cifre possono ripetersi. Quanti codici ci sono?}}',
    'comb.product.prompt.at-least':
      'Un codice è formato da {k} cifre da 0 a 9, le cifre possono ripetersi. Quanti codici contengono almeno un {digit}?',
    'comb.product.step.tree':
      'Ognuna delle {first} possibilità del primo passo si può combinare con ogni scelta dei passi successivi. Nel diagramma ad albero ogni ramo apre lo stesso numero di nuovi rami.',
    'comb.product.step.multiply': 'Moltiplica i numeri.',
    'comb.product.step.places': 'Ci sono {k} posizioni, in ogni posizione {n} possibilità.',
    'comb.product.step.power': 'Moltiplica: {k} fattori uguali sono una potenza.',
    'comb.product.step.leading':
      'Prima posizione: 9 possibilità, perché 0 è vietato. Ognuna delle altre {rest} posizioni: 10 possibilità.',
    'comb.product.step.even':
      'Prima posizione: 9 possibilità (non 0). Ultima posizione: 0, 2, 4, 6 o 8, quindi 5 possibilità. Ognuna delle {inner} posizioni in mezzo: 10.',
    'comb.product.step.distinct':
      'Prima posizione: {n} possibilità. Ogni posizione successiva ha una possibilità in meno, perché tutti i simboli sono diversi.',
    'comb.product.step.cases':
      'Un codice ha {k1} oppure {k2} posizioni. I due casi si escludono: conta ogni caso e somma.',
    'comb.product.step.case-count': 'Con {k} posizioni:',
    'comb.product.step.add': 'Somma i casi (regola della somma).',
    'comb.product.step.complement':
      'Conta il contrario: i codici senza {digit}. Sottraili da tutti i codici.',
    'comb.product.step.all': 'Tutti i codici con {k} posizioni:',
    'comb.product.step.none': 'Codici senza {digit}: in ogni posizione restano 9 cifre.',
    'comb.product.step.subtract': 'Almeno un {digit} = tutti meno nessuno:',
    'comb.product.hint.slots':
      'Disegna una casella per ogni passo. Scrivici sopra quante possibilità ci sono.',
    'comb.product.hint.factors': 'I numeri nelle caselle: {factors}. Moltiplicali.',
    'comb.product.hint.cases': 'Ci sono due casi che si escludono. Conta ogni caso a parte.',
    'comb.product.hint.lengths':
      'Conta i codici con {k1} posizioni e quelli con {k2} posizioni, poi somma.',
    'comb.product.hint.complement':
      '«Almeno uno» si conta nel modo più semplice tramite il contrario: tutti meno nessuno.',
    'comb.product.hint.none':
      'Quanti codici non contengono nessun {digit}? In ogni posizione restano 9 cifre.',
    'comb.product.feedback.added':
      'Hai sommato i numeri. Ogni scelta del primo passo va bene con ogni scelta del passo successivo: per questo si moltiplica.',
    'comb.product.feedback.power-swapped':
      'Base ed esponente sono scambiati. Ci sono {k} posizioni con {n} possibilità ciascuna, quindi {pow}.',
    'comb.product.feedback.restriction-ignored':
      '{form, select, distinct {Così i simboli potrebbero ripetersi. Tutti i simboli sono diversi: per ogni posizione successiva resta una possibilità in meno.} at-least {Questi sono tutti i codici. Si chiedono solo i codici con almeno un {digit}.} other {Così conti anche numeri con uno 0 all’inizio. Ma 0123 è un numero di tre cifre: per la prima posizione restano 9 cifre.}}',
    'comb.product.feedback.complement-only':
      'Questi sono i codici senza {digit}. Sottraili da tutti i codici: restano quelli con almeno un {digit}.',
    'comb.permutation.prompt.row':
      '{ctx, select, books {In quanti modi puoi mettere {n} libri diversi uno accanto all’altro sullo scaffale?} runners {{n} atlete fanno una gara di corsa. Quanti ordini d’arrivo sono possibili, se nessuna arriva insieme a un’altra?} other {In quanti modi {n} persone possono mettersi in fila?}}',
    'comb.permutation.prompt.fixed':
      '{n} persone si mettono in fila per una foto. Una di loro sta di sicuro all’estrema sinistra. Quanti ordini ci sono?',
    'comb.permutation.prompt.ordered':
      '{ctx, select, podium {{n} atlete fanno una gara di corsa. Quante possibilità ci sono per oro, argento e bronzo?} offices {Un’associazione con {n} membri elegge {k, plural, =2 {una presidente e una vicepresidente} other {una presidente, una vicepresidente e una cassiera}}. Nessuno ha due cariche. Quante possibilità ci sono?} other {In un concorso con {n} squadre vengono assegnati i primi {k} posti. Quante classifiche dei primi {k} posti sono possibili?}}',
    'comb.permutation.prompt.quotient': 'Calcola {expr} senza calcolare tutti i fattoriali.',
    'comb.permutation.prompt.word':
      'Quante parole diverse ottieni se riordini le lettere di {word}? Ogni ordine conta, anche senza senso, anche {word} stessa.',
    'comb.permutation.prompt.round':
      '{n} persone si siedono intorno a un tavolo rotondo per la fondue. Due disposizioni contano come uguali se ogni persona ha gli stessi vicini a sinistra e a destra. Quante disposizioni ci sono?',
    'comb.permutation.step.row':
      'Per il primo posto ci sono {n} possibilità, per il secondo ancora {next}, e così via fino a 1.',
    'comb.permutation.step.factorial': 'Questo è {f}:',
    'comb.permutation.step.fixed':
      'Il posto all’estrema sinistra è già occupato. Le altre {rest} persone si dispongono liberamente.',
    'comb.permutation.step.slots':
      'Disegna {k} caselle. Per la prima ci sono {n} possibilità, per la seconda ancora {next}, perché nessuno compare due volte.',
    'comb.permutation.step.multiply': 'Moltiplica:',
    'comb.permutation.step.cancel':
      'Scrivi il numeratore come prodotto finché compare {f}. Poi {f} si semplifica.',
    'comb.permutation.step.cancelled': 'Semplificato:',
    'comb.permutation.step.is-binomial': 'Questo è il coefficiente binomiale {b} = {total}.',
    'comb.permutation.step.word-all':
      'Se tutte le {len} lettere fossero diverse, ci sarebbero {f} ordinamenti.',
    'comb.permutation.step.word-same':
      'Se scambi lettere uguali, ottieni la stessa parola. Dividi quindi, per {kinds, plural, one {la lettera ripetuta} other {ogni lettera ripetuta}}, per il fattoriale del suo numero.',
    'comb.permutation.step.divide': 'Dividi:',
    'comb.permutation.step.round':
      'Al tavolo rotondo conta solo chi siede accanto a chi. Fissa una persona al suo posto. Le altre {rest} si dispongono come in una fila.',
    'comb.permutation.hint.slots':
      '{k, plural, =0 {Disegna una casella per ogni posto.} other {Disegna {k} caselle, una per ogni posto.}} Quante possibilità ci sono per la prima, quante poi per la seconda?',
    'comb.permutation.hint.first':
      'Per il primo posto libero ci sono {n} possibilità, poi una in meno.',
    'comb.permutation.hint.write-out': 'Scrivi il fattoriale al numeratore come prodotto.',
    'comb.permutation.hint.cancel': '{f} sta sopra e sotto. Semplificalo.',
    'comb.permutation.hint.word': 'Conta prima come se tutte le lettere fossero diverse: {f}.',
    'comb.permutation.hint.word-divide':
      'Scambiare lettere uguali non dà una nuova parola. Dividi per il fattoriale di ogni numero di lettere uguali.',
    'comb.permutation.hint.round':
      'Al tavolo rotondo, spostarsi tutti di un posto non cambia nulla.',
    'comb.permutation.hint.round-fix':
      'Fai sedere una persona su una sedia fissa. Poi disponi solo le altre.',
    'comb.permutation.feedback.n-times-k':
      'Hai moltiplicato {n} per il numero di posti. Disegna delle caselle: nella prima {n} possibilità, nella seconda ancora {next}, e così via. Moltiplica questi numeri.',
    'comb.permutation.feedback.with-repetition':
      'Così qualcuno o qualcosa comparirebbe più volte. Ma ognuno compare una volta sola: dopo il primo posto ne restano {next}.',
    'comb.permutation.feedback.factorial-subtract':
      'I fattoriali non si possono sottrarre così. Scrivi {expr} per esteso e semplifica: resta {product}.',
    'comb.permutation.feedback.duplicates-ignored':
      '{form, select, round {Al tavolo rotondo, spostarsi tutti dà la stessa disposizione. Hai contato ogni disposizione più volte.} other {Se scambi due lettere uguali, ottieni la stessa parola. Hai contato parole uguali più volte.}}',
    'comb.permutation.feedback.fixed-ignored':
      'Una persona è già fissata all’estrema sinistra. Disponi solo le altre.',
    'comb.permutation.feedback.forgot-j':
      'Al denominatore c’è ancora {f}. Dividi anche per questo.',
    'comb.binomial.prompt.pairs':
      '{ctx, select, matches {In un campionato giocano {n} squadre. Ogni squadra gioca esattamente una volta contro ogni altra. Quante partite ci sono?} other {{n} persone si incontrano. Ognuna stringe la mano a ogni altra esattamente una volta. Quante strette di mano ci sono?}}',
    'comb.binomial.prompt.choose':
      '{ctx, select, books {Puoi portare in vacanza {k} dei tuoi {n} libri. Quante scelte ci sono?} toppings {Una pizzeria ha {n} ingredienti. Ne scegli {k} diversi. Quante pizze sono possibili?} other {In una classe di {n} allieve e allievi si forma una squadra di {k}. Tutti nella squadra hanno lo stesso compito. Quante squadre sono possibili?}}',
    'comb.binomial.prompt.bare': 'Calcola il coefficiente binomiale {expr}.',
    'comb.binomial.prompt.stay':
      'Di {n} allieve e allievi, {k} possono partecipare all’escursione. Quante possibilità ci sono per il gruppo?',
    'comb.binomial.prompt.lotto':
      'In una lotteria si segnano {k} numeri su {n}. Quante giocate diverse ci sono? Puoi usare la calcolatrice.',
    'comb.binomial.prompt.pascal':
      'Queste sono le righe da 0 a {n} del triangolo di Tartaglia, allineate a sinistra. Quale numero manca?',
    'comb.binomial.prompt.pascal-sum': 'Calcola {expr}. Il triangolo di Tartaglia ti aiuta.',
    'comb.binomial.prompt.coeff': 'Quale numero sta davanti a {term} quando sviluppi {expr}?',
    'comb.binomial.step.ordered': 'Conta prima in ordine, come per il podio:',
    'comb.binomial.step.times':
      'In un gruppo l’ordine non conta. Ogni gruppo di {k} compare {kf} volte tra le scelte ordinate:',
    'comb.binomial.step.divide': 'Dividi quindi:',
    'comb.binomial.step.stay':
      'Scegliere chi va è lo stesso che scegliere chi resta a casa. Invece di {k} persone scegli le {j} che restano.',
    'comb.binomial.step.compute': 'Calcola:',
    'comb.binomial.step.sym':
      'Se ne scegli {k}, ne restano {j}. Per questo ci sono altrettante possibilità di scegliere i {j} esclusi. Calcola con il numero più piccolo.',
    'comb.binomial.hint.sym':
      'Se scegli quasi tutti, è più semplice scegliere i pochi che restano.',
    'comb.binomial.hint.sym-small': 'Vale {a} = {b}.',
    'comb.binomial.step.lotto':
      'L’ordine dei {k} numeri non conta e ogni numero compare una volta sola: un coefficiente binomiale.',
    'comb.binomial.step.calculator': 'Con la calcolatrice (nCr) o semplificando:',
    'comb.binomial.step.pascal':
      'Ogni numero del triangolo di Tartaglia è la somma dei due numeri sopra di esso. Allineati a sinistra, sono il numero direttamente sopra e quello alla sua sinistra.',
    'comb.binomial.step.pascal-add': 'Qui: {left} e {above}.',
    'comb.binomial.step.pascal-rule':
      'Regola di Pascal: due vicini in una riga danno insieme il numero sotto di loro.',
    'comb.binomial.step.pascal-check': 'Per controllo con i numeri:',
    'comb.binomial.step.coeff-choose':
      'Sviluppando, prendi un addendo da ognuna delle {n} parentesi. {k, plural, one {Per x prendi da una parentesi} other {Per x alla {k} prendi da {k} parentesi}} {ax} e {j, plural, one {dall’altra} other {dalle altre {j}}} il numero {b}. Ci sono {c} possibilità per farlo.',
    'comb.binomial.step.coeff': 'Ogni possibilità dà lo stesso fattore:',
    'comb.binomial.hint.order': 'L’ordine conta? Conta prima in ordine, poi dividi.',
    'comb.binomial.hint.divide':
      'Ogni gruppo di {k} compare {kf} volte in ordine. Dividi il numero ordinato per {kf}.',
    'comb.binomial.hint.stay': 'Scegli piuttosto il gruppo più piccolo: chi resta a casa.',
    'comb.binomial.hint.smaller': 'Restano a casa solo {j}. Quante possibilità ci sono per questo?',
    'comb.binomial.hint.ncr': 'Usa il tasto nCr o semplifica i fattoriali.',
    'comb.binomial.hint.pascal': 'Ogni numero è la somma dei due numeri sopra di esso.',
    'comb.binomial.hint.pascal-rule':
      'Il numero al posto k nella riga n è il numero al posto k − 1 più quello al posto k nella riga n − 1.',
    'comb.binomial.hint.coeff':
      'Immagina le {n} parentesi una accanto all’altra. Da ognuna prendi o la parte con x o il numero.',
    'comb.binomial.hint.coeff-count':
      'Da {k} parentesi prendi la parte con x: {c} possibilità. Non dimenticare i numeri davanti a x e i segni.',
    'comb.binomial.feedback.ordered':
      'Hai contato in ordine. In un gruppo l’ordine non conta: ogni gruppo compare {kf} volte. Dividi per {kf}.',
    'comb.binomial.feedback.k-factorial-only':
      'Al denominatore manca ancora il fattoriale di {nk}. Semplifica prima: al numeratore restano solo i primi fattori.',
    'comb.binomial.feedback.coefficient-power-ignored':
      'Ogni x scelta porta con sé il numero {a}. Moltiplica quindi anche per {pow}.',
    'comb.mixed.prompt.groups':
      '{ctx, select, books {Scegli {i} romanzi su {a} e {j} fumetti su {b} per le vacanze. Quante scelte ci sono?} other {In un comitato entrano {i} donne su {a} e {j} uomini su {b}. Quanti comitati sono possibili?}}',
    'comb.mixed.prompt.at-least':
      '{ctx, select, lamps {In una cassa ci sono {n} lampadine, {w} delle quali difettose. Ne prendi {k}. Quante scelte contengono almeno una lampadina difettosa?} other {Tra {n} persone, di cui {w} donne, si forma un gruppo di {k}. Quanti gruppi contengono almeno una donna?}}',
    'comb.mixed.prompt.role':
      '{ctx, select, team {Tra {n} giocatrici si designa una capitana e altre {k} giocatrici per il torneo. Quante possibilità ci sono?} other {Tra {n} allieve e allievi si elegge per il consiglio di classe una presidente o un presidente e altri {k} membri. Quante possibilità ci sono?}}',
    'comb.mixed.prompt.prob':
      '{ctx, select, lots {In una classe ci sono {a} ragazze e {b} ragazzi. Si sorteggiano {k} persone. Qual è la probabilità che {i, plural, one {ci sia esattamente # ragazza} other {ci siano esattamente # ragazze}}? Scrivila come frazione.} other {In un’urna ci sono {a} palline rosse e {b} blu. Estrai {k} palline senza reimmissione. Qual è la probabilità che esattamente {i} {i, plural, one {sia rossa} other {siano rosse}}? Scrivila come frazione.}}',
    'comb.mixed.prompt.model': '{situation} Quale formula conta le possibilità?',
    'comb.mixed.prompt.multiset': '{situation} Quante possibilità ci sono?',
    'comb.mixed.situation.pin':
      'Un PIN è formato da {k} cifre da 0 a 9, le cifre possono ripetersi.',
    'comb.mixed.situation.dice': 'Lanci {k} volte un dado normale e scrivi i punteggi in ordine.',
    'comb.mixed.situation.podium': '{n} atlete corrono per l’oro, l’argento e il bronzo.',
    'comb.mixed.situation.offices':
      'Un’associazione con {n} membri assegna {k} cariche diverse. Nessuno ha due cariche.',
    'comb.mixed.situation.squad':
      'Tra {n} persone si forma un gruppo di {k}. Tutti nel gruppo hanno lo stesso compito.',
    'comb.mixed.situation.lotto': 'In una lotteria si segnano {k} numeri su {n}.',
    'comb.mixed.situation.scoops':
      'Una gelateria ha {n} gusti. Prendi {k} palline in una coppetta. Un gusto può comparire più volte, l’ordine nella coppetta non conta.',
    'comb.mixed.situation.sweets':
      'Metti {k} caramelle in un sacchetto e hai {n} tipi a scelta. Un tipo può comparire più volte, l’ordine non conta.',
    'comb.mixed.why.order.pin': 'Sì: 1234 e 4321 sono PIN diversi.',
    'comb.mixed.why.order.dice': 'Sì: i punteggi vengono scritti in ordine.',
    'comb.mixed.why.order.podium': 'Sì: oro e argento sono posti diversi.',
    'comb.mixed.why.order.offices': 'Sì: le cariche sono diverse.',
    'comb.mixed.why.order.squad': 'No: tutti nel gruppo hanno lo stesso compito.',
    'comb.mixed.why.order.lotto': 'No: conta solo quali numeri sono segnati.',
    'comb.mixed.why.order.scoops': 'No: nella coppetta conta solo quali gusti ci sono.',
    'comb.mixed.why.order.sweets': 'No: nel sacchetto conta solo quali caramelle ci sono.',
    'comb.mixed.why.repeat.pin': 'Sì: una cifra può comparire più volte.',
    'comb.mixed.why.repeat.dice': 'Sì: un punteggio può ripetersi.',
    'comb.mixed.why.repeat.podium': 'No: nessuna sta su due posti.',
    'comb.mixed.why.repeat.offices': 'No: nessuno ha due cariche.',
    'comb.mixed.why.repeat.squad': 'No: ogni persona c’è al massimo una volta.',
    'comb.mixed.why.repeat.lotto': 'No: ogni numero si può segnare una volta sola.',
    'comb.mixed.why.repeat.scoops': 'Sì: un gusto può comparire più volte.',
    'comb.mixed.why.repeat.sweets': 'Sì: un tipo può comparire più volte.',
    'comb.mixed.step.part':
      '{part, select, a {{ctx, select, books {Romanzi} other {Donne}}} other {{ctx, select, books {Fumetti} other {Uomini}}}}: l’ordine non conta.',
    'comb.mixed.step.combine':
      'Ogni scelta della prima parte va bene con ogni scelta della seconda: moltiplica.',
    'comb.mixed.step.complement':
      'Conta il contrario: {ctx, select, lamps {le scelte senza lampadina difettosa} other {i gruppi senza donne}}. Sottraili da tutti.',
    'comb.mixed.step.all': 'Tutte le scelte:',
    'comb.mixed.step.none':
      '{ctx, select, lamps {Senza lampadina difettosa: solo tra le {rest} lampadine intatte.} other {Senza donne: solo tra i {rest} uomini.}}',
    'comb.mixed.step.subtract': 'Almeno uno = tutti meno nessuno:',
    'comb.mixed.step.role-first':
      'Scegli prima {ctx, select, team {la capitana} other {la presidente o il presidente}}: {n} possibilità.',
    'comb.mixed.step.role-group': 'Poi altri {k} tra i {rest} rimanenti, senza ordine:',
    'comb.mixed.step.possible': 'Tutte le scelte di {k} sono ugualmente probabili. Casi possibili:',
    'comb.mixed.step.favourable':
      'Casi favorevoli: {i} {ctx, select, lots {{i, plural, one {ragazza} other {ragazze}}} other {{i, plural, one {rossa} other {rosse}}}} e {j} {ctx, select, lots {{j, plural, one {ragazzo} other {ragazzi}}} other {{j, plural, one {blu} other {blu}}}}:',
    'comb.mixed.step.laplace':
      '{reduced, select, yes {Probabilità = casi favorevoli diviso casi possibili, semplificata:} other {Probabilità = casi favorevoli diviso casi possibili:}}',
    'comb.mixed.step.order': 'L’ordine conta? {why}',
    'comb.mixed.step.repeat': 'Qualcosa può ripetersi? {why}',
    'comb.mixed.step.model':
      '{model, select, or {Ordinato con ripetizione: n alla k.} on {Ordinato senza ripetizione: n fattoriale diviso n meno k fattoriale.} un {Non ordinato senza ripetizione: n su k.} other {Non ordinato con ripetizione: n più k meno 1 su k.}}',
    'comb.mixed.step.stars':
      'Scrivi una scelta come una fila di {k} palline e {bars} trattini che separano i tipi. Per esempio «pallina pallina trattino trattino pallina» significa: due volte il primo tipo, una volta il terzo. La fila ha {len} simboli.',
    'comb.mixed.step.stars-count': 'Scegli quali {k} dei {len} simboli sono palline:',
    'comb.mixed.hint.groups': 'Scegli prima dalla prima parte, poi dalla seconda.',
    'comb.mixed.hint.groups-each':
      'Ogni scelta {ctx, select, books {di romanzi} other {di donne}} va bene con ogni scelta {ctx, select, books {di fumetti} other {di uomini}}.',
    'comb.mixed.hint.complement':
      '«Almeno uno» si conta nel modo più semplice tramite il contrario: tutti meno nessuno.',
    'comb.mixed.hint.none':
      'Quante scelte non hanno {ctx, select, lamps {nessuna lampadina difettosa} other {nessuna donna}}? Allora scegli {k} tra solo {rest}.',
    'comb.mixed.hint.role':
      'Assegna prima {ctx, select, team {il ruolo di capitana} other {la presidenza}}, poi il gruppo.',
    'comb.mixed.hint.role-rest': 'Per il gruppo restano {rest} persone. Scegline {k} senza ordine.',
    'comb.mixed.hint.laplace': 'Probabilità = casi favorevoli diviso casi possibili.',
    'comb.mixed.hint.possible':
      'Casi possibili: {all}. Conta i casi favorevoli per le due parti separatamente e moltiplica.',
    'comb.mixed.hint.questions': 'Fatti due domande: l’ordine conta? Qualcosa può ripetersi?',
    'comb.mixed.hint.table':
      'Ordinato con ripetizione: n alla k. Ordinato senza: n fattoriale diviso n meno k fattoriale. Non ordinato senza: n su k. Non ordinato con: n più k meno 1 su k.',
    'comb.mixed.feedback.added-cases':
      '{form, select, role {Hai sommato. Ogni scelta per la carica va bene con ogni scelta del gruppo: moltiplica.} prob {Al numeratore hai sommato. Ogni scelta da una parte va bene con ogni scelta dall’altra: moltiplica.} other {Hai sommato. Ogni scelta della prima parte va bene con ogni scelta della seconda: moltiplica.}}',
    'comb.mixed.feedback.at-least-one-fixed':
      'Hai prima fissato {ctx, select, lamps {una lampadina difettosa} other {una donna}} e poi scelto liberamente. Così conti più volte le scelte con due o più. Conta piuttosto il contrario: tutti meno nessuno.',
    'comb.mixed.feedback.complement-only':
      '{none} è il numero {ctx, select, lamps {di scelte senza lampadina difettosa} other {di gruppi senza donne}}. Sottrailo da tutte le {all} scelte.',
    'comb.mixed.feedback.ordered':
      'Qui l’ordine non conta. La formula ordinata conta ogni scelta più volte.',
    'comb.mixed.feedback.with-repetition':
      'Qui nessuno può comparire due volte. La formula con ripetizione conta troppo.',
    'comb.product.lesson.tree':
      '3 magliette (1, 2, 3) e 4 pantaloni (a, b, c, d): ogni maglietta va bene con ogni paio di pantaloni. La tabella ha 3 righe con 4 coppie ciascuna, quindi {eq} combinazioni. Questa è la regola del prodotto: chi sceglie una cosa dopo l’altra moltiplica i numeri.',
    'comb.product.lesson.slots':
      'Disegna una casella per ogni passo e scrivici sopra il numero di possibilità. Un PIN di 4 cifre: {eq} = {total}. Le cifre possono ripetersi, per questo in ogni casella c’è 10.',
    'comb.product.lesson.restriction':
      'Se una posizione ha una condizione, comincia da lei. Un numero di tre cifre non comincia con 0: {eq}.',
    'comb.permutation.lesson.factorial':
      '5 persone si mettono in fila. Per il primo posto ci sono 5 possibilità, per il secondo ancora 4, e così via: {eq}. Questo prodotto si chiama {f} (fattoriale). I fattoriali crescono in fretta: 10 fattoriale supera già i 3 milioni.',
    'comb.permutation.lesson.stop':
      'Se si assegnano solo alcuni posti, ti fermi prima. 8 atlete, oro, argento e bronzo: 3 caselle, {eq}.',
    'comb.binomial.lesson.order':
      'Una squadra di 3 su 8: in ordine, come per il podio, sarebbero {eq} possibilità. Ma nella squadra l’ordine non conta. Ogni squadra compare {f} = 6 volte tra i podi.',
    'comb.binomial.lesson.binom':
      'Quindi ci sono {eq} squadre. Questo numero si chiama coefficiente binomiale {b}, letto «8 su 3». In generale: {formula}. Sulla calcolatrice il tasto si chiama nCr.',
    'comb.binomial.lesson.formula.spoken':
      'n su k uguale n fattoriale diviso k fattoriale per n meno k fattoriale',
    'comb.binomial.lesson.stay':
      '18 su 20 possono partecipare al viaggio. Scegliere chi va è lo stesso che scegliere chi resta a casa: {a} = {b} = {total}. Scegli sempre la parte più piccola.',
    'comb.binomial.lesson.pascal':
      'Nel triangolo di Tartaglia, nella riga n al posto k c’è il numero n su k (contando da 0). Ogni numero è la somma dei due numeri sopra di esso: una certa persona o c’è o non c’è. Ogni riga è simmetrica.',
    'comb.mixed.lesson.questions':
      'Fatti due domande. L’ordine conta? Qualcosa può ripetersi? Ordinato con ripetizione: n alla k. Ordinato senza ripetizione: n fattoriale diviso n meno k fattoriale. Non ordinato senza ripetizione: n su k.',
    'comb.mixed.lesson.steps':
      'I problemi più grandi li scomponi in passi. Se scegli da due gruppi, conti ogni gruppo a parte e moltiplichi.',
    'comb.mixed.lesson.complement':
      '«Almeno uno» si conta nel modo più semplice tramite il contrario: tutte le scelte meno le scelte senza nessuno.',
    'stoch.combinatorics.summary.h-product': 'La regola del prodotto',
    'stoch.combinatorics.summary.product':
      'Se si sceglie in k passi, con n₁, n₂, … possibilità per passo, si moltiplica. Con ripetizione e n possibilità in ognuna delle k posizioni: n alla k. Se dei casi si escludono, si sommano.',
    'stoch.combinatorics.summary.h-order': 'Ordinamenti',
    'stoch.combinatorics.summary.factorial':
      'n oggetti diversi si possono mettere in fila in n fattoriale modi.',
    'stoch.combinatorics.summary.ordered':
      'k di n in ordine, senza ripetizione (podio, cariche): disegnare caselle e moltiplicare.',
    'stoch.combinatorics.summary.h-binom': 'Scelte senza ordine',
    'stoch.combinatorics.summary.binom':
      'k di n senza ordine: contare in ordine e dividere per k fattoriale. Questo è il coefficiente binomiale «n su k», sulla calcolatrice nCr.',
    'stoch.combinatorics.summary.properties':
      'Scegliere chi c’è è lo stesso che scegliere chi non c’è. E una certa persona o c’è o non c’è: da qui segue il triangolo di Tartaglia.',
    'stoch.combinatorics.summary.pascal':
      'Triangolo di Tartaglia, righe da 0 a 5: ogni numero è la somma dei due numeri sopra di esso.',
    'stoch.combinatorics.summary.h-steps': 'Il modello giusto',
    'stoch.combinatorics.summary.models':
      'Due domande decidono: l’ordine conta? Qualcosa può ripetersi? Ordinato con ripetizione: n alla k. Ordinato senza: n fattoriale diviso n meno k fattoriale. Non ordinato senza: n su k. Non ordinato con: n più k meno 1 su k.',
    'stoch.combinatorics.summary.complement':
      'Contare a passi: scegliere da ogni gruppo e moltiplicare. «Almeno uno» tramite il contrario: tutti meno nessuno. Probabilità = casi favorevoli diviso casi possibili.',
    'stoch.combinatorics.summary.word.product': 'Regola del prodotto',
    'stoch.combinatorics.summary.word.product.meaning':
      'I numeri di possibilità dei singoli passi si moltiplicano.',
    'stoch.combinatorics.summary.word.factorial': 'Fattoriale',
    'stoch.combinatorics.summary.word.factorial.meaning':
      'Il prodotto di tutti i numeri interi da 1 a n, scritto n!.',
    'stoch.combinatorics.summary.word.permutation': 'Permutazione',
    'stoch.combinatorics.summary.word.permutation.meaning':
      'Un ordinamento di tutti gli oggetti in una fila.',
    'stoch.combinatorics.summary.word.variation': 'Disposizione',
    'stoch.combinatorics.summary.word.variation.meaning':
      'Una scelta di k oggetti in cui l’ordine conta.',
    'stoch.combinatorics.summary.word.combination': 'Combinazione',
    'stoch.combinatorics.summary.word.combination.meaning':
      'Una scelta di k oggetti in cui l’ordine non conta.',
    'stoch.combinatorics.summary.word.binomial': 'Coefficiente binomiale',
    'stoch.combinatorics.summary.word.binomial.meaning':
      'Il numero di scelte di k oggetti su n senza ordine, letto «n su k».',
    'stoch.combinatorics.summary.word.repetition': 'con ripetizione',
    'stoch.combinatorics.summary.word.repetition.meaning':
      'Lo stesso elemento può comparire più volte, come nell’estrazione con reimmissione da un’urna.',
    'stoch.combinatorics.use.pin.who': 'Nella vita di tutti i giorni: il PIN del cellulare',
    'stoch.combinatorics.use.pin.said':
      'Un PIN di 6 cifre: in ogni posizione ci sono 10 cifre a scelta, quindi {eq} PIN. Chi vuole indovinare un PIN, nel caso peggiore deve provarli tutti. Per questo un cellulare si blocca dopo alcuni tentativi sbagliati.',
    'stoch.combinatorics.use.pin.digits': 'Numero di cifre',
    'stoch.combinatorics.use.pin.codes': 'PIN possibili',
    'stoch.combinatorics.use.lotto.who': 'Nella vita di tutti i giorni: una schedina del lotto',
    'stoch.combinatorics.use.lotto.said':
      'In un lotto in cui si segnano 6 numeri su 42 ci sono {b} = {total} giocate diverse. Solo una di queste indovina tutti e sei i numeri.',
    'stoch.combinatorics.use.menu.who': 'Un cuoco AFC',
    'stoch.combinatorics.use.menu.said':
      'Sul menù della settimana ci sono 4 antipasti, 5 piatti principali e 3 dessert. Per la pianificazione il cuoco conta i menù possibili: {eq}.',
    'stoch.combinatorics.use.password.who': 'Un’informatica AFC',
    'stoch.combinatorics.use.password.said':
      'Stabilisce quanto devono essere lunghe le password. Con maiuscole, minuscole e cifre ci sono 62 simboli per posizione. Con 8 posizioni sono {pow} password, circa 218 mila miliardi. Ogni posizione in più ne dà 62 volte tante.',
    'stoch.combinatorics.use.password.length': 'Lunghezza della password',
    'stoch.combinatorics.use.password.count': 'Password possibili',
    'stoch.combinatorics.use.dna.who': 'Dopo gli studi: una biologa',
    'stoch.combinatorics.use.dna.said':
      'Il DNA è formato da 4 basi. Un segmento di 10 basi può presentarsi in {eq} modi. Con ogni base in più ci sono quattro volte tante possibilità.',
    'stoch.combinatorics.use.dna.length': 'Lunghezza del segmento (basi)',
    'stoch.combinatorics.use.dna.count': 'Segmenti possibili',
  },
  en: {
    'comb.read.binom': '{n} choose {k}',
    'comb.read.fact': '{n} factorial',
    'comb.read.fact-quotient': '{n} factorial over {m} factorial',
    'comb.read.fact-quotient2': '{n} factorial over {m} factorial times {j} factorial',
    'comb.product.prompt.outfit':
      'For the school trip you pack {a} T-shirts{steps, select, 3 {, {b} pairs of trousers and {c} pairs of shoes} other { and {b} pairs of trousers}}. How many different outfits can you wear?',
    'comb.product.prompt.menu':
      'The canteen offers {steps, select, 2 {{a} starters and {b} main courses} 3 {{a} starters, {b} main courses and {c} desserts} other {{a} drinks, {b} starters, {c} main courses and {d} desserts}}. A menu has one of each. How many different menus are there?',
    'comb.product.prompt.route':
      '{a} paths lead from A to B, {b} paths from B to C{steps, select, 3 { and {c} paths from C to D} other {}}. How many different routes are there from A to {steps, select, 3 {D} other {C}}?',
    'comb.product.prompt.code':
      '{ctx, select, dice {You roll a die {k} times and write down the numbers in order. How many different sequences are there?} lock {A bike lock has {k} wheels with the digits 0 to 9. How many codes are there?} pin {A PIN has {k} digits from 0 to 9, and digits may repeat. How many PINs are there?} binary {How many strings of {k} characters are there if every character is 0 or 1?} other {A code has {k} capital letters from A to Z (26 letters), and letters may repeat. How many codes are there?}}',
    'comb.product.prompt.leading':
      'How many {k}-digit numbers are there? A number does not start with 0.',
    'comb.product.prompt.even':
      'How many even {k}-digit numbers are there? A number does not start with 0.',
    'comb.product.prompt.distinct':
      '{ctx, select, letters {A code has {k} capital letters from A to Z (26 letters), all different. How many codes are there?} other {A code has {k} digits from 0 to 9, all different. The first digit may be 0. How many codes are there?}}',
    'comb.product.prompt.lengths':
      '{ctx, select, binary {How many strings of 0s and 1s are there that are {k1} or {k2} characters long?} other {A code has {k1} or {k2} digits from 0 to 9, and digits may repeat. How many codes are there?}}',
    'comb.product.prompt.at-least':
      'A code has {k} digits from 0 to 9, and digits may repeat. How many codes contain at least one {digit}?',
    'comb.product.step.tree':
      'Each of the {first} options in the first step goes with every choice in the next steps. In a tree diagram every branch opens the same number of new branches.',
    'comb.product.step.multiply': 'Multiply the numbers.',
    'comb.product.step.places': 'There are {k} places with {n} options each.',
    'comb.product.step.power': 'Multiply: {k} equal factors make a power.',
    'comb.product.step.leading':
      'First place: 9 options, because 0 is not allowed. Each of the {rest} other places: 10 options.',
    'comb.product.step.even':
      'First place: 9 options (not 0). Last place: 0, 2, 4, 6 or 8, so 5 options. Each of the {inner} places in between: 10.',
    'comb.product.step.distinct':
      'First place: {n} options. Each further place has one option fewer, because all characters are different.',
    'comb.product.step.cases':
      'A code has either {k1} or {k2} places. The two cases exclude each other: count each case and add.',
    'comb.product.step.case-count': 'With {k} places:',
    'comb.product.step.add': 'Add the cases (sum rule).',
    'comb.product.step.complement':
      'Count the opposite: codes without a {digit}. Subtract them from all codes.',
    'comb.product.step.all': 'All codes with {k} places:',
    'comb.product.step.none': 'Codes without a {digit}: 9 digits are left for each place.',
    'comb.product.step.subtract': 'At least one {digit} = all minus none:',
    'comb.product.hint.slots':
      'Draw one box for each step. Write above it how many options there are.',
    'comb.product.hint.factors': 'The numbers in the boxes: {factors}. Multiply them.',
    'comb.product.hint.cases':
      'There are two cases that exclude each other. Count each one on its own.',
    'comb.product.hint.lengths':
      'Count the codes with {k1} places and those with {k2} places, then add.',
    'comb.product.hint.complement':
      '"At least one" is easiest through the opposite: all minus none.',
    'comb.product.hint.none':
      'How many codes contain no {digit} at all? 9 digits are left for each place.',
    'comb.product.feedback.added':
      'You added the numbers. Every choice in the first step goes with every choice in the next: that is why you multiply.',
    'comb.product.feedback.power-swapped':
      'Base and exponent are swapped. There are {k} places with {n} options each, so {pow}.',
    'comb.product.feedback.restriction-ignored':
      '{form, select, distinct {This lets characters repeat. All characters are different: each further place has one option fewer.} at-least {Those are all codes. The question asks only for the codes with at least one {digit}.} other {This also counts numbers starting with 0. But 0123 is a three-digit number: the first place has 9 digits.}}',
    'comb.product.feedback.complement-only':
      'Those are the codes without a {digit}. Subtract them from all codes to get those with at least one {digit}.',
    'comb.permutation.prompt.row':
      '{ctx, select, books {In how many ways can you put {n} different books side by side on a shelf?} runners {{n} runners race each other. How many finishing orders are possible if nobody finishes at the same time?} other {In how many ways can {n} people stand in a row?}}',
    'comb.permutation.prompt.fixed':
      '{n} people stand in a row for a photo. One of them is sure to stand on the far left. How many orders are there?',
    'comb.permutation.prompt.ordered':
      '{ctx, select, podium {{n} runners race each other. How many possibilities are there for gold, silver and bronze?} offices {A club with {n} members elects {k, plural, =2 {a president and a vice president} other {a president, a vice president and a treasurer}}. Nobody holds two offices. How many possibilities are there?} other {In a competition with {n} teams the first {k} places are awarded. How many rankings of the first {k} places are possible?}}',
    'comb.permutation.prompt.quotient': 'Work out {expr} without computing every factorial.',
    'comb.permutation.prompt.word':
      'How many different words do you get by rearranging the letters of {word}? Every arrangement counts, even without meaning, and {word} itself too.',
    'comb.permutation.prompt.round':
      '{n} people sit down at a round fondue table. Two seatings count as the same if everybody has the same neighbours on the left and on the right. How many seatings are there?',
    'comb.permutation.step.row':
      'There are {n} options for the first place, {next} for the second, and so on down to 1.',
    'comb.permutation.step.factorial': 'That is {f}:',
    'comb.permutation.step.fixed':
      'The place on the far left is taken. The other {rest} people arrange themselves freely.',
    'comb.permutation.step.slots':
      'Draw {k} boxes. The first has {n} options, the second {next}, because nobody appears twice.',
    'comb.permutation.step.multiply': 'Multiply:',
    'comb.permutation.step.cancel':
      'Write the numerator as a product until {f} appears. Then {f} cancels.',
    'comb.permutation.step.cancelled': 'Cancelled:',
    'comb.permutation.step.is-binomial': 'That is the binomial coefficient {b} = {total}.',
    'comb.permutation.step.word-all':
      'If all {len} letters were different, there would be {f} arrangements.',
    'comb.permutation.step.word-same':
      'Swapping equal letters gives the same word. So for {kinds, plural, one {the repeated letter} other {each repeated letter}} divide by the factorial of how often it occurs.',
    'comb.permutation.step.divide': 'Divide:',
    'comb.permutation.step.round':
      'At a round table only who sits next to whom matters. Seat one person in a fixed place. The other {rest} arrange themselves as in a row.',
    'comb.permutation.hint.slots':
      '{k, plural, =0 {Draw one box for each place.} other {Draw {k} boxes, one for each place.}} How many options for the first, how many then for the second?',
    'comb.permutation.hint.first':
      'The first free place has {n} options, each place after that one fewer.',
    'comb.permutation.hint.write-out': 'Write the factorial in the numerator as a product.',
    'comb.permutation.hint.cancel': '{f} is on top and at the bottom. Cancel it.',
    'comb.permutation.hint.word': 'First count as if all letters were different: {f}.',
    'comb.permutation.hint.word-divide':
      'Swapping equal letters gives no new word. Divide by the factorial of each count of equal letters.',
    'comb.permutation.hint.round':
      'At a round table, moving everybody one seat along changes nothing.',
    'comb.permutation.hint.round-fix':
      'Seat one person on a fixed chair. Then you only arrange the others.',
    'comb.permutation.feedback.n-times-k':
      'You multiplied {n} by the number of places. Draw boxes: {n} options in the first, {next} in the second, and so on. Multiply those numbers.',
    'comb.permutation.feedback.with-repetition':
      'This way the same one could appear several times. Each appears only once: after the first place, {next} are left.',
    'comb.permutation.feedback.factorial-subtract':
      'Factorials cannot be subtracted like that. Write {expr} out and cancel: {product} is left.',
    'comb.permutation.feedback.duplicates-ignored':
      '{form, select, round {At a round table, moving along gives the same seating. You counted each seating several times.} other {Swapping two equal letters gives the same word. You counted equal words several times.}}',
    'comb.permutation.feedback.fixed-ignored':
      'One person already stands on the far left. Arrange only the others.',
    'comb.permutation.feedback.forgot-j': 'The denominator also has {f}. Divide by it too.',
    'comb.binomial.prompt.pairs':
      '{ctx, select, matches {{n} teams play in a league. Every team plays every other team exactly once. How many matches are there?} other {{n} people meet. Each shakes hands with each other person exactly once. How many handshakes are there?}}',
    'comb.binomial.prompt.choose':
      '{ctx, select, books {You may take {k} of {n} books on holiday. How many selections are there?} toppings {A pizzeria has {n} toppings. You choose {k} different ones. How many pizzas are possible?} other {A team of {k} is formed from a class of {n} students. Everybody in the team has the same task. How many teams are possible?}}',
    'comb.binomial.prompt.bare': 'Work out the binomial coefficient {expr}.',
    'comb.binomial.prompt.stay':
      '{k} of {n} students may go on the field trip. How many possibilities are there for the group?',
    'comb.binomial.prompt.lotto':
      'In a lottery you mark {k} of {n} numbers. How many different tickets are there? You may use a calculator.',
    'comb.binomial.prompt.pascal':
      "These are rows 0 to {n} of Pascal's triangle, aligned to the left. Which number is missing?",
    'comb.binomial.prompt.pascal-sum': "Work out {expr}. Pascal's triangle helps.",
    'comb.binomial.prompt.coeff': 'Which number stands in front of {term} when you expand {expr}?',
    'comb.binomial.step.ordered': 'First count in order, as for a podium:',
    'comb.binomial.step.times':
      'In a group the order does not matter. Each group of {k} appears {kf} times among the ordered choices:',
    'comb.binomial.step.divide': 'So divide:',
    'comb.binomial.step.stay':
      'Choosing who goes is the same as choosing who stays at home. Instead of {k} people, choose the {j} who stay.',
    'comb.binomial.step.compute': 'Work it out:',
    'comb.binomial.step.sym':
      'If you choose {k}, then {j} are left over. So there are as many ways to choose the {j} who are not in. Work with the smaller number.',
    'comb.binomial.hint.sym':
      'If you choose almost all, it is easier to choose the few who are left over.',
    'comb.binomial.hint.sym-small': 'Note that {a} = {b}.',
    'comb.binomial.step.lotto':
      'The order of the {k} numbers does not matter, and every number appears only once: a binomial coefficient.',
    'comb.binomial.step.calculator': 'With the calculator (nCr) or by cancelling:',
    'comb.binomial.step.pascal':
      "Every number in Pascal's triangle is the sum of the two numbers above it. Aligned to the left, those are the number directly above and the one to its left.",
    'comb.binomial.step.pascal-add': 'Here: {left} and {above}.',
    'comb.binomial.step.pascal-rule':
      "Pascal's rule: two neighbours in a row add up to the number below them.",
    'comb.binomial.step.pascal-check': 'To check, with the numbers:',
    'comb.binomial.step.coeff-choose':
      'When you expand, you take one term from each of the {n} brackets. {k, plural, one {For x you take {ax} from one bracket} other {For x to the power {k} you take {ax} from {k} brackets}} and the number {b} from {j, plural, one {the other one} other {the other {j}}}. There are {c} ways to do that.',
    'comb.binomial.step.coeff': 'Every way gives the same factor:',
    'comb.binomial.hint.order': 'Does the order matter? Count in order first, then divide.',
    'comb.binomial.hint.divide':
      'Each group of {k} appears {kf} times in order. Divide the ordered count by {kf}.',
    'comb.binomial.hint.stay': 'Choose the smaller group instead: those who stay at home.',
    'comb.binomial.hint.smaller':
      'Only {j} stay at home. How many possibilities are there for that?',
    'comb.binomial.hint.ncr': 'Use the nCr key or cancel the factorials.',
    'comb.binomial.hint.pascal': 'Every number is the sum of the two numbers above it.',
    'comb.binomial.hint.pascal-rule':
      'The number in place k of row n is the number in place k − 1 plus the one in place k of row n − 1.',
    'comb.binomial.hint.coeff':
      'Picture the {n} brackets side by side. From each you take either the part with x or the number.',
    'comb.binomial.hint.coeff-count':
      'You take the part with x from {k} brackets: {c} ways. Do not forget the numbers in front of x and the signs.',
    'comb.binomial.feedback.ordered':
      'You counted in order. In a group the order does not matter: each group appears {kf} times. Divide by {kf}.',
    'comb.binomial.feedback.k-factorial-only':
      'The denominator still needs the factorial of {nk}. Cancel first: only the first factors stay in the numerator.',
    'comb.binomial.feedback.coefficient-power-ignored':
      'Each x you choose brings the number {a} with it. So also multiply by {pow}.',
    'comb.mixed.prompt.groups':
      '{ctx, select, books {You choose {i} of {a} novels and {j} of {b} comics for the holidays. How many selections are there?} other {A committee gets {i} of {a} women and {j} of {b} men. How many committees are possible?}}',
    'comb.mixed.prompt.at-least':
      '{ctx, select, lamps {A box holds {n} lamps, {w} of them faulty. You take out {k} lamps. How many selections contain at least one faulty lamp?} other {A group of {k} is formed from {n} people, {w} of them women. How many groups contain at least one woman?}}',
    'comb.mixed.prompt.role':
      '{ctx, select, team {From {n} players a captain is chosen, and {k} more players for the tournament. How many possibilities are there?} other {From {n} students a president of the class council is elected, and {k} more members. How many possibilities are there?}}',
    'comb.mixed.prompt.prob':
      '{ctx, select, lots {A class has {a} girls and {b} boys. {k} people are drawn by lot. What is the probability that exactly {i} {i, plural, one {girl is} other {girls are}} drawn? Give it as a fraction.} other {An urn holds {a} red and {b} blue balls. You draw {k} balls without replacement. What is the probability that exactly {i} {i, plural, one {is} other {are}} red? Give it as a fraction.}}',
    'comb.mixed.prompt.model': '{situation} Which formula counts the possibilities?',
    'comb.mixed.prompt.multiset': '{situation} How many possibilities are there?',
    'comb.mixed.situation.pin': 'A PIN has {k} digits from 0 to 9, and digits may repeat.',
    'comb.mixed.situation.dice':
      'You roll an ordinary die {k} times and write down the numbers in order.',
    'comb.mixed.situation.podium': '{n} runners race for gold, silver and bronze.',
    'comb.mixed.situation.offices':
      'A club with {n} members fills {k} different offices. Nobody holds two offices.',
    'comb.mixed.situation.squad':
      'A group of {k} is formed from {n} people. Everybody in the group has the same task.',
    'comb.mixed.situation.lotto': 'In a lottery you mark {k} of {n} numbers.',
    'comb.mixed.situation.scoops':
      'An ice-cream bar has {n} flavours. You take {k} scoops in a cup. A flavour may appear several times, and the order in the cup does not matter.',
    'comb.mixed.situation.sweets':
      'You put {k} sweets in a bag and can choose from {n} kinds. A kind may appear several times, and the order does not matter.',
    'comb.mixed.why.order.pin': 'Yes: 1234 and 4321 are different PINs.',
    'comb.mixed.why.order.dice': 'Yes: the numbers are written down in order.',
    'comb.mixed.why.order.podium': 'Yes: gold and silver are different places.',
    'comb.mixed.why.order.offices': 'Yes: the offices are different.',
    'comb.mixed.why.order.squad': 'No: everybody in the group has the same task.',
    'comb.mixed.why.order.lotto': 'No: only which numbers are marked counts.',
    'comb.mixed.why.order.scoops': 'No: only which flavours are in the cup counts.',
    'comb.mixed.why.order.sweets': 'No: only which sweets are in the bag counts.',
    'comb.mixed.why.repeat.pin': 'Yes: a digit may appear several times.',
    'comb.mixed.why.repeat.dice': 'Yes: a number can come up again.',
    'comb.mixed.why.repeat.podium': 'No: nobody stands on two places.',
    'comb.mixed.why.repeat.offices': 'No: nobody holds two offices.',
    'comb.mixed.why.repeat.squad': 'No: each person is in it at most once.',
    'comb.mixed.why.repeat.lotto': 'No: each number can be marked only once.',
    'comb.mixed.why.repeat.scoops': 'Yes: a flavour may appear several times.',
    'comb.mixed.why.repeat.sweets': 'Yes: a kind may appear several times.',
    'comb.mixed.step.part':
      '{part, select, a {{ctx, select, books {Novels} other {Women}}} other {{ctx, select, books {Comics} other {Men}}}}: the order does not matter.',
    'comb.mixed.step.combine':
      'Every choice in the first part goes with every choice in the second: multiply.',
    'comb.mixed.step.complement':
      'Count the opposite: {ctx, select, lamps {selections without a faulty lamp} other {groups without a woman}}. Subtract them from all.',
    'comb.mixed.step.all': 'All selections:',
    'comb.mixed.step.none':
      '{ctx, select, lamps {Without a faulty lamp: only from the {rest} working lamps.} other {Without a woman: only from the {rest} men.}}',
    'comb.mixed.step.subtract': 'At least one = all minus none:',
    'comb.mixed.step.role-first':
      'First choose {ctx, select, team {the captain} other {the president}}: {n} options.',
    'comb.mixed.step.role-group': 'Then {k} more from the other {rest}, without order:',
    'comb.mixed.step.possible': 'All selections of {k} are equally likely. Possible outcomes:',
    'comb.mixed.step.favourable':
      'Favourable outcomes: {i} {ctx, select, lots {{i, plural, one {girl} other {girls}}} other {red}} and {j} {ctx, select, lots {{j, plural, one {boy} other {boys}}} other {blue}}:',
    'comb.mixed.step.laplace':
      '{reduced, select, yes {Probability = favourable over possible outcomes, reduced:} other {Probability = favourable over possible outcomes:}}',
    'comb.mixed.step.order': 'Does the order matter? {why}',
    'comb.mixed.step.repeat': 'May anything repeat? {why}',
    'comb.mixed.step.model':
      '{model, select, or {In order, with repetition: n to the power k.} on {In order, without repetition: n factorial over n minus k factorial.} un {No order, without repetition: n choose k.} other {No order, with repetition: n plus k minus 1 choose k.}}',
    'comb.mixed.step.stars':
      'Write a selection as a row of {k} balls and {bars} bars between the kinds. For example "ball ball bar bar ball" means: the first kind twice, the third once. The row has {len} symbols.',
    'comb.mixed.step.stars-count': 'Choose which {k} of the {len} symbols are balls:',
    'comb.mixed.hint.groups': 'Choose from the first part first, then from the second.',
    'comb.mixed.hint.groups-each':
      'Every choice of {ctx, select, books {novels} other {women}} goes with every choice of {ctx, select, books {comics} other {men}}.',
    'comb.mixed.hint.complement': '"At least one" is easiest through the opposite: all minus none.',
    'comb.mixed.hint.none':
      'How many selections have {ctx, select, lamps {no faulty lamp} other {no woman}}? Then you choose {k} from only {rest}.',
    'comb.mixed.hint.role':
      'Fill {ctx, select, team {the captain} other {the presidency}} first, then the group.',
    'comb.mixed.hint.role-rest':
      '{rest} people are left for the group. Choose {k} of them without order.',
    'comb.mixed.hint.laplace': 'Probability = favourable outcomes over possible outcomes.',
    'comb.mixed.hint.possible':
      'Possible outcomes: {all}. Count the favourable outcomes for both parts separately and multiply.',
    'comb.mixed.hint.questions': 'Ask two questions: does the order matter? May anything repeat?',
    'comb.mixed.hint.table':
      'In order with repetition: n to the power k. In order without: n factorial over n minus k factorial. No order without: n choose k. No order with: n plus k minus 1 choose k.',
    'comb.mixed.feedback.added-cases':
      '{form, select, role {You added. Every choice for the office goes with every choice of the group: multiply.} prob {You added in the numerator. Every choice from one part goes with every choice from the other: multiply.} other {You added. Every choice from the first part goes with every choice from the second: multiply.}}',
    'comb.mixed.feedback.at-least-one-fixed':
      'You first fixed {ctx, select, lamps {one faulty lamp} other {one woman}} and then chose freely. That counts selections with two or more several times. Count the opposite instead: all minus none.',
    'comb.mixed.feedback.complement-only':
      '{none} is the number of {ctx, select, lamps {selections without a faulty lamp} other {groups without a woman}}. Subtract it from all {all} selections.',
    'comb.mixed.feedback.ordered':
      'Here the order does not matter. The ordered formula counts each selection several times.',
    'comb.mixed.feedback.with-repetition':
      'Here nobody can appear twice. The formula with repetition counts too many.',
    'comb.product.lesson.tree':
      '3 T-shirts (1, 2, 3) and 4 pairs of trousers (a, b, c, d): every T-shirt goes with every pair of trousers. The table has 3 rows with 4 pairs each, so {eq} outfits. That is the counting principle: when you choose one step after another, you multiply the numbers.',
    'comb.product.lesson.slots':
      'Draw a box for each step and write the number of options above it. A PIN with 4 digits: {eq} = {total}. Digits may repeat, so each box has 10.',
    'comb.product.lesson.restriction':
      'If one place has a condition, start with it. A three-digit number does not start with 0: {eq}.',
    'comb.permutation.lesson.factorial':
      '5 people stand in a row. The first place has 5 options, the second 4, and so on: {eq}. This product is called {f} (factorial). Factorials grow fast: 10 factorial is already over 3 million.',
    'comb.permutation.lesson.stop':
      'If only some places are awarded, you stop earlier. 8 runners, gold, silver and bronze: 3 boxes, {eq}.',
    'comb.binomial.lesson.order':
      'A team of 3 from 8: in order, as for a podium, there would be {eq} possibilities. But in a team the order does not matter. Each team appears {f} = 6 times among the podiums.',
    'comb.binomial.lesson.binom':
      'So there are {eq} teams. This number is called the binomial coefficient {b}, read "8 choose 3". In general: {formula}. On the calculator the key is nCr.',
    'comb.binomial.lesson.formula.spoken':
      'n choose k equals n factorial over k factorial times n minus k factorial',
    'comb.binomial.lesson.stay':
      '18 of 20 may go on the trip. Choosing who goes is the same as choosing who stays at home: {a} = {b} = {total}. Always choose the smaller side.',
    'comb.binomial.lesson.pascal':
      "In Pascal's triangle, row n, place k holds n choose k (counting from 0). Every number is the sum of the two numbers above it: a particular person is either in or out. Every row is symmetric.",
    'comb.mixed.lesson.questions':
      'Ask two questions. Does the order matter? May anything repeat? In order with repetition: n to the power k. In order without repetition: n factorial over n minus k factorial. No order, no repetition: n choose k.',
    'comb.mixed.lesson.steps':
      'Split larger problems into steps. If you choose from two groups, count each group on its own and multiply.',
    'comb.mixed.lesson.complement':
      '"At least one" is easiest through the opposite: all selections minus the selections with none.',
    'stoch.combinatorics.summary.h-product': 'The counting principle',
    'stoch.combinatorics.summary.product':
      'If you choose in k steps with n₁, n₂, … options per step, you multiply. With repetition and n options at each of k places: n to the power k. If cases exclude each other, you add them.',
    'stoch.combinatorics.summary.h-order': 'Arrangements',
    'stoch.combinatorics.summary.factorial':
      'n different things can be put in a row in n factorial ways.',
    'stoch.combinatorics.summary.ordered':
      'k of n in order, without repetition (podium, offices): draw boxes and multiply.',
    'stoch.combinatorics.summary.h-binom': 'Choosing without order',
    'stoch.combinatorics.summary.binom':
      'k of n without order: count in order and divide by k factorial. That is the binomial coefficient "n choose k", nCr on the calculator.',
    'stoch.combinatorics.summary.properties':
      "Choosing who is in is the same as choosing who is out. And a particular person is either in or out: that gives Pascal's triangle.",
    'stoch.combinatorics.summary.pascal':
      "Pascal's triangle, rows 0 to 5: every number is the sum of the two numbers above it.",
    'stoch.combinatorics.summary.h-steps': 'The right model',
    'stoch.combinatorics.summary.models':
      'Two questions decide: does the order matter? May anything repeat? In order with repetition: n to the power k. In order without: n factorial over n minus k factorial. No order without: n choose k. No order with: n plus k minus 1 choose k.',
    'stoch.combinatorics.summary.complement':
      'Counting in steps: choose from each group and multiply. "At least one" through the opposite: all minus none. Probability = favourable over possible outcomes.',
    'stoch.combinatorics.summary.word.product': 'counting principle',
    'stoch.combinatorics.summary.word.product.meaning':
      'The numbers of options in the single steps are multiplied.',
    'stoch.combinatorics.summary.word.factorial': 'factorial',
    'stoch.combinatorics.summary.word.factorial.meaning':
      'The product of all whole numbers from 1 to n, written n!.',
    'stoch.combinatorics.summary.word.permutation': 'permutation',
    'stoch.combinatorics.summary.word.permutation.meaning':
      'An arrangement of all things in a row.',
    'stoch.combinatorics.summary.word.variation': 'ordered selection',
    'stoch.combinatorics.summary.word.variation.meaning':
      'A choice of k things where the order counts.',
    'stoch.combinatorics.summary.word.combination': 'combination',
    'stoch.combinatorics.summary.word.combination.meaning':
      'A choice of k things where the order does not matter.',
    'stoch.combinatorics.summary.word.binomial': 'binomial coefficient',
    'stoch.combinatorics.summary.word.binomial.meaning':
      'The number of ways to choose k of n without order, read "n choose k".',
    'stoch.combinatorics.summary.word.repetition': 'with repetition',
    'stoch.combinatorics.summary.word.repetition.meaning':
      'The same thing may appear several times, as when drawing from an urn with replacement.',
    'stoch.combinatorics.use.pin.who': 'Everyday: a PIN for your phone',
    'stoch.combinatorics.use.pin.said':
      'A PIN with 6 digits: each place has 10 digits to choose from, so {eq} PINs. Anybody trying to guess a PIN may have to try them all. That is why a phone locks after a few wrong attempts.',
    'stoch.combinatorics.use.pin.digits': 'Number of digits',
    'stoch.combinatorics.use.pin.codes': 'Possible PINs',
    'stoch.combinatorics.use.lotto.who': 'Everyday: a lottery ticket',
    'stoch.combinatorics.use.lotto.said':
      'In a lottery where you mark 6 of 42 numbers, there are {b} = {total} different tickets. Only one of them hits all six numbers.',
    'stoch.combinatorics.use.menu.who': 'A cook (EFZ)',
    'stoch.combinatorics.use.menu.said':
      "The week's menu card lists 4 starters, 5 main courses and 3 desserts. For planning, the cook counts the possible menus: {eq}.",
    'stoch.combinatorics.use.password.who': 'An IT specialist (EFZ)',
    'stoch.combinatorics.use.password.said':
      'She sets how long passwords must be. With capital and small letters and digits there are 62 characters per place. With 8 places that is {pow} passwords, about 218 trillion. Each extra place makes 62 times as many.',
    'stoch.combinatorics.use.password.length': 'Length of the password',
    'stoch.combinatorics.use.password.count': 'Possible passwords',
    'stoch.combinatorics.use.dna.who': 'After university: a biologist',
    'stoch.combinatorics.use.dna.said':
      'DNA is built from 4 bases. A section of 10 bases can look {eq} different ways. With every further base there are four times as many possibilities.',
    'stoch.combinatorics.use.dna.length': 'Length of the section (bases)',
    'stoch.combinatorics.use.dna.count': 'Possible sections',
  },
  rm: {
    'comb.read.binom': '{k} ord {n}',
    'comb.read.fact': '{n} factorial',
    'comb.read.fact-quotient': '{n} factorial tras {m} factorial',
    'comb.read.fact-quotient2': '{n} factorial tras {m} factorial giada {j} factorial',
    'comb.product.prompt.outfit':
      'Per il viadi da scola prendas ti cun tai {a} T-shirts{steps, select, 3 {, {b} chautschas e {c} pèrs chalzers} other { e {b} chautschas}}. Quantas cumbinaziuns differentas pos ti trair en?',
    'comb.product.prompt.menu':
      'La mensa porscha {steps, select, 2 {{a} entradas e {b} plats principals} 3 {{a} entradas, {b} plats principals e {c} desserts} other {{a} bavrondas, {b} entradas, {c} plats principals e {d} desserts}}. In menu ha in da mintga sort. Quants menus differents dat i?',
    'comb.product.prompt.route':
      'Dad A a B mainan {a} vias, da B a C {b} vias{steps, select, 3 { e da C a D {c} vias} other {}}. Quantas vias differentas dat i dad A a {steps, select, 3 {D} other {C}}?',
    'comb.product.prompt.code':
      '{ctx, select, dice {Ti bittas il dad {k} giadas e scrivas si ils dumbers in suenter l’auter. Quantas successiuns differentas dat i?} lock {Ina serra da velo cun cifras ha {k} rodinas cun las cifras 0 fin 9. Quants codes dat i?} pin {In PIN consista da {k} cifras da 0 fin 9, las cifras dastgan sa repeter. Quants PINs dat i?} binary {Quantas successiuns da {k} segns dat i, sche mintga segn è 0 u 1?} other {In code consista da {k} bustabs gronds dad A fin Z (26 bustabs), ils bustabs dastgan sa repeter. Quants codes dat i?}}',
    'comb.product.prompt.leading':
      'Quants dumbers cun {k} cifras dat i? In dumber na cumenza betg cun 0.',
    'comb.product.prompt.even':
      'Quants dumbers pèrs cun {k} cifras dat i? In dumber na cumenza betg cun 0.',
    'comb.product.prompt.distinct':
      '{ctx, select, letters {In code consista da {k} bustabs gronds dad A fin Z (26 bustabs), tuts differents. Quants codes dat i?} other {In code consista da {k} cifras da 0 fin 9, tuttas differentas. L’emprima cifra dastga er esser 0. Quants codes dat i?}}',
    'comb.product.prompt.lengths':
      '{ctx, select, binary {Quantas successiuns da 0 ed 1 dat i che èn {k1} u {k2} segns lungas?} other {In code consista da {k1} u {k2} cifras da 0 fin 9, las cifras dastgan sa repeter. Quants codes dat i?}}',
    'comb.product.prompt.at-least':
      'In code consista da {k} cifras da 0 fin 9, las cifras dastgan sa repeter. Quants codes cuntegnan almain in {digit}?',
    'comb.product.step.tree':
      'Mintga da las {first} pussaivladads en l’emprim pass sa lascha cumbinar cun mintga tscherna en ils proxims pass. En il diagram da planta avra mintga rom tuttina blers roms novs.',
    'comb.product.step.multiply': 'Multiplitgescha ils dumbers.',
    'comb.product.step.places': 'I dat {k} posiziuns, en mintga posiziun {n} pussaivladads.',
    'comb.product.step.power': 'Multiplitgescha: {k} facturs tuttina èn ina potenza.',
    'comb.product.step.leading':
      'Emprima posiziun: 9 pussaivladads, perquai che 0 è scumandà. Mintga da las {rest} ulteriuras posiziuns: 10 pussaivladads.',
    'comb.product.step.even':
      'Emprima posiziun: 9 pussaivladads (betg 0). Ultima posiziun: 0, 2, 4, 6 u 8, pia 5 pussaivladads. Mintga da las {inner} posiziuns tranteren: 10.',
    'comb.product.step.distinct':
      'Emprima posiziun: {n} pussaivladads. Mintga ulteriura posiziun ha ina pussaivladad damain, perquai che tut ils segns èn differents.',
    'comb.product.step.cases':
      'In code ha u {k1} u {k2} posiziuns. Ils dus cas s’excludan: Dumbra mintga cas ed agiuntescha.',
    'comb.product.step.case-count': 'Cun {k} posiziuns:',
    'comb.product.step.add': 'Agiuntescha ils cas (regla da la summa).',
    'comb.product.step.complement':
      'Dumbra il cuntrari: codes senza {digit}. Subtrahescha quels da tut ils codes.',
    'comb.product.step.all': 'Tut ils codes cun {k} posiziuns:',
    'comb.product.step.none': 'Codes senza {digit}: En mintga posiziun restan 9 cifras.',
    'comb.product.step.subtract': 'Almain in {digit} = tuts minus nagins:',
    'comb.product.hint.slots':
      'Dissegna ina chaschetta per mintga pass. Scriva survart, quantas pussaivladads ch’i dat.',
    'comb.product.hint.factors':
      'Ils dumbers en las chaschettas: {factors}. Multiplitgescha quels.',
    'comb.product.hint.cases': 'I dat dus cas che s’excludan. Dumbra mintga cas separadamain.',
    'comb.product.hint.lengths':
      'Dumbra ils codes cun {k1} posiziuns e quels cun {k2} posiziuns, lura agiuntescha.',
    'comb.product.hint.complement':
      '«Almain in» dumbra ins il pli simpel cun il cuntrari: tuts minus nagins.',
    'comb.product.hint.none':
      'Quants codes na cuntegnan nagin {digit}? En mintga posiziun restan 9 cifras.',
    'comb.product.feedback.added':
      'Ti has agiuntà ils dumbers. Mintga tscherna en l’emprim pass va cun mintga tscherna en il proxim: Perquai multiplitgescha ins.',
    'comb.product.feedback.power-swapped':
      'La basa e l’exponent èn barattads. I dat {k} posiziuns cun mintgamai {n} pussaivladads, pia {pow}.',
    'comb.product.feedback.restriction-ignored':
      '{form, select, distinct {Uschia dastgassan ils segns sa repeter. Tut ils segns èn differents: Per mintga ulteriura posiziun resta ina pussaivladad damain.} at-least {Quai èn tut ils codes. Dumandads èn mo ils codes cun almain in {digit}.} other {Uschia dumbras ti er dumbers cun in 0 al cumenzament. 0123 è dentant in dumber cun trais cifras: Per l’emprima posiziun restan 9 cifras.}}',
    'comb.product.feedback.complement-only':
      'Quai èn ils codes senza {digit}. Subtrahescha quels da tut ils codes, lura restan quels cun almain in {digit}.',
    'comb.permutation.prompt.row':
      '{ctx, select, books {En quantas manieras pos ti metter {n} cudeschs differents in sper l’auter en la scaffa?} runners {{n} curriduras fan ina cursa. Quantas successiuns da l’arrivada èn pussaivlas, sche nagina n’arriva il medem mument?} other {En quantas manieras pon {n} persunas sa metter en ina retscha?}}',
    'comb.permutation.prompt.fixed':
      '{n} persunas sa mettan en ina retscha per ina foto. Ina dad ellas stat segir dal tut a sanestra. Quantas successiuns dat i?',
    'comb.permutation.prompt.ordered':
      '{ctx, select, podium {{n} curriduras fan ina cursa. Quantas pussaivladads dat i per aur, argient e bronz?} offices {Ina uniun cun {n} commembers elegia {k, plural, =2 {ina presidenta ed ina vicepresidenta} other {ina presidenta, ina vicepresidenta ed ina cassiera}}. Nagin n’ha dus uffizis. Quantas pussaivladads dat i?} other {En ina concurrenza cun {n} squadras vegnan las emprimas {k} plazzas attribuidas. Quantas rangaziuns da las emprimas {k} plazzas èn pussaivlas?}}',
    'comb.permutation.prompt.quotient': 'Quinta {expr} senza quintar ora tut ils factorials.',
    'comb.permutation.prompt.word':
      'Quants pleds differents dat i, sche ti metas ils bustabs da {word} en in auter urden? Mintga urden quinta, er senza senn, er {word} sez.',
    'comb.permutation.prompt.round':
      '{n} persunas sa sesan enturn ina maisa rotunda da fondue. Dus plazzaments valan sco tuttina, sche mintga persuna ha ils medems vischins a sanestra ed a dretga. Quants plazzaments dat i?',
    'comb.permutation.step.row':
      'Per l’emprima plazza dat i {n} pussaivladads, per la segunda anc {next}, e uschia vinavant fin 1.',
    'comb.permutation.step.factorial': 'Quai è {f}:',
    'comb.permutation.step.fixed':
      'La plazza dal tut a sanestra è gia occupada. Las ulteriuras {rest} persunas sa plazzan libramain.',
    'comb.permutation.step.slots':
      'Dissegna {k} chaschettas. Per l’emprima dat i {n} pussaivladads, per la segunda anc {next}, perquai che nagin na cumpara duas giadas.',
    'comb.permutation.step.multiply': 'Multiplitgescha:',
    'comb.permutation.step.cancel':
      'Scriva il dumbrader sco product, fin che {f} vegn. Lura sa scursanescha {f}.',
    'comb.permutation.step.cancelled': 'Scursanì:',
    'comb.permutation.step.is-binomial': 'Quai è il coefficient binomial {b} = {total}.',
    'comb.permutation.step.word-all':
      'Sche tut ils {len} bustabs fissan differents, dess i {f} urdens.',
    'comb.permutation.step.word-same':
      'Sche ti barattas bustabs tuttina, dat quai il medem pled. Divida perquai per {kinds, plural, one {il bustab che sa repeta} other {mintga bustab che sa repeta}} tras il factorial da ses dumber.',
    'comb.permutation.step.divide': 'Divida:',
    'comb.permutation.step.round':
      'Vi da la maisa rotunda quinta mo, tgi che sesa sper tgi. Metta ina persuna sin ina plazza fixa. Las ulteriuras {rest} sa plazzan sco en ina retscha.',
    'comb.permutation.hint.slots':
      '{k, plural, =0 {Dissegna ina chaschetta per plazza.} other {Dissegna {k} chaschettas, ina per plazza.}} Quantas pussaivladads dat i per l’emprima, quantas lura per la segunda?',
    'comb.permutation.hint.first':
      'Per l’emprima plazza libra dat i {n} pussaivladads, lura ina damain.',
    'comb.permutation.hint.write-out': 'Scriva il factorial en il dumbrader sco product.',
    'comb.permutation.hint.cancel': '{f} stat sura e sut. Scursanescha quel.',
    'comb.permutation.hint.word':
      'Dumbra l’emprim sco sche tut ils bustabs fissan differents: {f}.',
    'comb.permutation.hint.word-divide':
      'Sche ti barattas bustabs tuttina, na dat quai nagin pled nov. Divida tras il factorial da mintga dumber da bustabs tuttina.',
    'comb.permutation.hint.round':
      'Vi da la maisa rotunda na mida quai nagut, sche tuts sa spostan.',
    'comb.permutation.hint.round-fix':
      'Metta ina persuna sin ina sutga fixa. Lura plazzas ti mo pli ils auters.',
    'comb.permutation.feedback.n-times-k':
      'Ti has multiplitgà {n} cun il dumber da plazzas. Dissegna chaschettas: en l’emprima {n} pussaivladads, en la segunda anc {next}, e uschia vinavant. Multiplitgescha quests dumbers.',
    'comb.permutation.feedback.with-repetition':
      'Uschia cumpariss insatgi u insatge pliras giadas. Mintgin cumpara dentant mo ina giada: Suenter l’emprima plazza restan anc {next}.',
    'comb.permutation.feedback.factorial-subtract':
      'Factorials na dastg’ins betg subtrahar uschia. Scriva ora {expr} e scursanescha: I resta {product}.',
    'comb.permutation.feedback.duplicates-ignored':
      '{form, select, round {Vi da la maisa rotunda dat il spostar il medem plazzament. Ti has dumbrà mintga plazzament pliras giadas.} other {Sche ti barattas dus bustabs tuttina, dat quai il medem pled. Ti has dumbrà pleds tuttina pliras giadas.}}',
    'comb.permutation.feedback.fixed-ignored':
      'Ina persuna stat gia fix dal tut a sanestra. Plazza mo pli las autras.',
    'comb.permutation.feedback.forgot-j': 'En il numnader stat anc {f}. Divida er tras quai.',
    'comb.binomial.prompt.pairs':
      '{ctx, select, matches {En ina liga giogan {n} squadras. Mintga squadra gioga exactamain ina giada cunter mintga autra. Quantas partidas dat i?} other {{n} persunas s’entaupan. Mintgina dat a mintg’autra exactamain ina giada il maun. Quants salids cun il maun dat i?}}',
    'comb.binomial.prompt.choose':
      '{ctx, select, books {Ti dastgas prender cun tai {k} da {n} cudeschs en las vacanzas. Quantas tschernas dat i?} toppings {Ina pizzaria ha {n} ingredients. Ti tschernas {k} differents. Quantas pizzas èn pussaivlas?} other {Ord ina classa cun {n} scolaras e scolars vegn furmada ina squadra da {k}. Tuts en la squadra han la medema incumbensa. Quantas squadras èn pussaivlas?}}',
    'comb.binomial.prompt.bare': 'Quinta il coefficient binomial {expr}.',
    'comb.binomial.prompt.stay':
      'Da {n} scolaras e scolars dastgan {k} vegnir cun sin l’excursiun. Quantas pussaivladads dat i per la gruppa?',
    'comb.binomial.prompt.lotto':
      'Tar in lotto marca ins {k} da {n} dumbers. Quants tips differents dat i? Ti dastgas duvrar il calculatur.',
    'comb.binomial.prompt.pascal':
      'Quai èn las lingias 0 fin {n} dal triangul da Pascal, orientadas a sanestra. Tge dumber manca?',
    'comb.binomial.prompt.pascal-sum': 'Quinta {expr}. Il triangul da Pascal gida.',
    'comb.binomial.prompt.coeff':
      'Tge dumber stat avant {term}, sche ti multiplitgeschas ora {expr}?',
    'comb.binomial.step.ordered': 'Dumbra l’emprim en urden, sco sin il podest:',
    'comb.binomial.step.times':
      'En ina gruppa na fa l’urden nagina rolla. Mintga gruppa da {k} cumpara {kf} giadas tranter las tschernas ordinadas:',
    'comb.binomial.step.divide': 'Divida pia:',
    'comb.binomial.step.stay':
      'Tscherner tgi che va cun è il medem sco tscherner tgi che resta a chasa. Empè da {k} persunas tschernas ti las {j} che restan.',
    'comb.binomial.step.compute': 'Quinta:',
    'comb.binomial.step.sym':
      'Sche ti tschernas {k}, restan {j}. Perquai datti tuttina bleras pussaivladads da tscherner ils {j} che n’èn betg cun. Quinta cun il dumber pli pitschen.',
    'comb.binomial.hint.sym':
      'Sche ti tschernas bunamain tuts, èsi pli simpel da tscherner ils paucs che restan.',
    'comb.binomial.hint.sym-small': 'I vala {a} = {b}.',
    'comb.binomial.step.lotto':
      'L’urden dals {k} dumbers na fa nagina rolla, e mintga dumber cumpara mo ina giada: in coefficient binomial.',
    'comb.binomial.step.calculator': 'Cun il calculatur (nCr) u cun scursanir:',
    'comb.binomial.step.pascal':
      'Mintga dumber en il triangul da Pascal è la summa dals dus dumbers survart. Orientà a sanestra èn quai il dumber directamain survart e quel a sanestra da quel.',
    'comb.binomial.step.pascal-add': 'Qua: {left} e {above}.',
    'comb.binomial.step.pascal-rule':
      'Regla da Pascal: Dus vischins en ina lingia dattan ensemen il dumber sutvart.',
    'comb.binomial.step.pascal-check': 'Per controllar cun ils dumbers:',
    'comb.binomial.step.coeff-choose':
      'Cun multiplitgar ora prendas ti ord mintga da las {n} parantesas in summand. {k, plural, one {Per x prendas ti ord ina parantesa} other {Per x a la {k} prendas ti ord {k} parantesas}} {ax} ed {j, plural, one {ord l’autra} other {ord las autras {j}}} il dumber {b}. Per quai dat i {c} pussaivladads.',
    'comb.binomial.step.coeff': 'Mintga pussaivladad dat il medem factur:',
    'comb.binomial.hint.order': 'Fa l’urden ina rolla? Dumbra l’emprim en urden, lura divida.',
    'comb.binomial.hint.divide':
      'Mintga gruppa da {k} cumpara en urden {kf} giadas. Divida il dumber ordinà tras {kf}.',
    'comb.binomial.hint.stay':
      'Tscherna pli gugent la gruppa pli pitschna: quels che restan a chasa.',
    'comb.binomial.hint.smaller': 'I restan mo {j} a chasa. Quantas pussaivladads dat i per quai?',
    'comb.binomial.hint.ncr': 'Dovra la tasta nCr u scursanescha ils factorials.',
    'comb.binomial.hint.pascal': 'Mintga dumber è la summa dals dus dumbers survart.',
    'comb.binomial.hint.pascal-rule':
      'Il dumber a la posiziun k en la lingia n è il dumber a la posiziun k − 1 plus quel a la posiziun k en la lingia n − 1.',
    'comb.binomial.hint.coeff':
      'Imagina ta las {n} parantesas ina sper l’autra. Ord mintgina prendas ti u la part cun x u il dumber.',
    'comb.binomial.hint.coeff-count':
      'Ord {k} parantesas prendas ti la part cun x: {c} pussaivladads. N’emblida betg ils dumbers avant x ed ils segns.',
    'comb.binomial.feedback.ordered':
      'Ti has dumbrà en urden. En ina gruppa na fa l’urden nagina rolla: Mintga gruppa cumpara {kf} giadas. Divida tras {kf}.',
    'comb.binomial.feedback.k-factorial-only':
      'En il numnader manca anc il factorial da {nk}. Scursanescha l’emprim: En il dumbrader restan mo ils emprims facturs.',
    'comb.binomial.feedback.coefficient-power-ignored':
      'Mintga x tschernì porta cun sai il dumber {a}. Multiplitgescha pia er cun {pow}.',
    'comb.mixed.prompt.groups':
      '{ctx, select, books {Ti tschernas {i} da {a} romans e {j} da {b} comics per las vacanzas. Quantas tschernas dat i?} other {En ina cumissiun vegnan {i} da {a} dunnas e {j} da {b} umens. Quantas cumissiuns èn pussaivlas?}}',
    'comb.mixed.prompt.at-least':
      '{ctx, select, lamps {En ina chascha èn {n} lampas, {w} da quellas èn defectas. Ti prendas ora {k} lampas. Quantas tschernas cuntegnan almain ina lampa defecta?} other {Ord {n} persunas, tranter quellas {w} dunnas, vegn furmada ina gruppa da {k}. Quantas gruppas cuntegnan almain ina dunna?}}',
    'comb.mixed.prompt.role':
      '{ctx, select, team {Ord {n} giugadras vegn designada ina capitana e latiers {k} ulteriuras giugadras per il turnier. Quantas pussaivladads dat i?} other {Ord {n} scolaras e scolars vegn elegida per il cussegl da classa ina presidenta u in president e latiers {k} ulteriurs commembers. Quantas pussaivladads dat i?}}',
    'comb.mixed.prompt.prob':
      '{ctx, select, lots {En ina classa èn {a} mattas e {b} mats. {k} persunas vegnan tratgas a la sort. Tge è la probabilitad che exactamain {i} {i, plural, one {matta è tranteren} other {mattas èn tranteren}}? Scriva ella sco fracziun.} other {En ina urna èn {a} ballas cotschnas e {b} ballas blauas. Ti trais {k} ballas senza las metter enavos. Tge è la probabilitad che exactamain {i} {i, plural, one {è cotschna} other {èn cotschnas}}? Scriva ella sco fracziun.}}',
    'comb.mixed.prompt.model': '{situation} Tge formla dumbra las pussaivladads?',
    'comb.mixed.prompt.multiset': '{situation} Quantas pussaivladads dat i?',
    'comb.mixed.situation.pin':
      'In PIN consista da {k} cifras da 0 fin 9, las cifras dastgan sa repeter.',
    'comb.mixed.situation.dice':
      'Ti bittas {k} giadas in dad normal e scrivas si ils dumbers in suenter l’auter.',
    'comb.mixed.situation.podium': '{n} curriduras curran per aur, argient e bronz.',
    'comb.mixed.situation.offices':
      'Ina uniun cun {n} commembers occupa {k} uffizis differents. Nagin n’ha dus uffizis.',
    'comb.mixed.situation.squad':
      'Ord {n} persunas vegn furmada ina gruppa da {k}. Tuts en la gruppa han la medema incumbensa.',
    'comb.mixed.situation.lotto': 'Tar in lotto marca ins {k} da {n} dumbers.',
    'comb.mixed.situation.scoops':
      'In bar da glatsch ha {n} sorts. Ti prendas {k} ballas en ina cuppina. Ina sort dastga cumparair pliras giadas, l’urden en la cuppina na fa nagina rolla.',
    'comb.mixed.situation.sweets':
      'Ti emplenas {k} bumbuns en in satgin ed has {n} sorts a disposiziun. Ina sort dastga cumparair pliras giadas, l’urden na fa nagina rolla.',
    'comb.mixed.why.order.pin': 'Gea: 1234 e 4321 èn PINs differents.',
    'comb.mixed.why.order.dice': 'Gea: Ils dumbers vegnan notads in suenter l’auter.',
    'comb.mixed.why.order.podium': 'Gea: Aur ed argient èn plazzas differentas.',
    'comb.mixed.why.order.offices': 'Gea: Ils uffizis èn differents.',
    'comb.mixed.why.order.squad': 'Na: Tuts en la gruppa han la medema incumbensa.',
    'comb.mixed.why.order.lotto': 'Na: I quinta mo, tge dumbers che èn marcads.',
    'comb.mixed.why.order.scoops': 'Na: En la cuppina quinta mo, tge sorts che èn là.',
    'comb.mixed.why.order.sweets': 'Na: En il satgin quinta mo, tge bumbuns che èn là.',
    'comb.mixed.why.repeat.pin': 'Gea: Ina cifra dastga cumparair pliras giadas.',
    'comb.mixed.why.repeat.dice': 'Gea: In dumber po vegnir puspè.',
    'comb.mixed.why.repeat.podium': 'Na: Nagina na stat sin duas plazzas.',
    'comb.mixed.why.repeat.offices': 'Na: Nagin n’ha dus uffizis.',
    'comb.mixed.why.repeat.squad': 'Na: Mintga persuna è il pli ina giada cun.',
    'comb.mixed.why.repeat.lotto': 'Na: Mintga dumber po ins marcar mo ina giada.',
    'comb.mixed.why.repeat.scoops': 'Gea: Ina sort dastga cumparair pliras giadas.',
    'comb.mixed.why.repeat.sweets': 'Gea: Ina sort dastga cumparair pliras giadas.',
    'comb.mixed.step.part':
      '{part, select, a {{ctx, select, books {Romans} other {Dunnas}}} other {{ctx, select, books {Comics} other {Umens}}}}: L’urden na fa nagina rolla.',
    'comb.mixed.step.combine':
      'Mintga tscherna en l’emprima part va cun mintga tscherna en la segunda: Multiplitgescha.',
    'comb.mixed.step.complement':
      'Dumbra il cuntrari: {ctx, select, lamps {tschernas senza lampa defecta} other {gruppas senza dunna}}. Subtrahescha quellas da tuttas.',
    'comb.mixed.step.all': 'Tut las tschernas:',
    'comb.mixed.step.none':
      '{ctx, select, lamps {Senza lampa defecta: mo ord las {rest} lampas intactas.} other {Senza dunna: mo ord ils {rest} umens.}}',
    'comb.mixed.step.subtract': 'Almain ina = tuttas minus naginas:',
    'comb.mixed.step.role-first':
      'Tscherna l’emprim {ctx, select, team {la capitana} other {la presidenta u il president}}: {n} pussaivladads.',
    'comb.mixed.step.role-group': 'Lura {k} ulteriurs ord ils {rest} restants, senza urden:',
    'comb.mixed.step.possible': 'Tut las tschernas da {k} èn tuttina probablas. Cas pussaivels:',
    'comb.mixed.step.favourable':
      'Cas favuraivels: {i} {ctx, select, lots {{i, plural, one {matta} other {mattas}}} other {{i, plural, one {cotschna} other {cotschnas}}}} e {j} {ctx, select, lots {{j, plural, one {mat} other {mats}}} other {{j, plural, one {blaua} other {blauas}}}}:',
    'comb.mixed.step.laplace':
      '{reduced, select, yes {Probabilitad = cas favuraivels tras cas pussaivels, scursanì:} other {Probabilitad = cas favuraivels tras cas pussaivels:}}',
    'comb.mixed.step.order': 'Fa l’urden ina rolla? {why}',
    'comb.mixed.step.repeat': 'Dastga insatge sa repeter? {why}',
    'comb.mixed.step.model':
      '{model, select, or {Ordinà cun repetiziun: n a la k.} on {Ordinà senza repetiziun: n factorial tras n minus k factorial.} un {Betg ordinà senza repetiziun: k ord n.} other {Betg ordinà cun repetiziun: k ord n plus k minus 1.}}',
    'comb.mixed.step.stars':
      'Scriva ina tscherna sco retscha da {k} ballas e {bars} strivlas che separan las sorts. Per exempel munta «balla balla strivla strivla balla»: duas giadas l’emprima sort, ina giada la terza. La retscha ha {len} segns.',
    'comb.mixed.step.stars-count': 'Tscherna, tgeninas {k} dals {len} segns che èn ballas:',
    'comb.mixed.hint.groups': 'Tscherna l’emprim ord l’emprima part, lura ord la segunda.',
    'comb.mixed.hint.groups-each':
      'Mintga tscherna da {ctx, select, books {romans} other {dunnas}} va cun mintga tscherna da {ctx, select, books {comics} other {umens}}.',
    'comb.mixed.hint.complement':
      '«Almain ina» va il pli simpel cun il cuntrari: tuttas minus naginas.',
    'comb.mixed.hint.none':
      'Quantas tschernas n’han {ctx, select, lamps {nagina lampa defecta} other {nagina dunna}}? Lura tschernas ti {k} ord mo {rest}.',
    'comb.mixed.hint.role':
      'Occupa l’emprim {ctx, select, team {la capitana} other {la presidenza}}, lura la gruppa.',
    'comb.mixed.hint.role-rest':
      'Per la gruppa restan {rest} persunas. Tscherna {k} da quellas senza urden.',
    'comb.mixed.hint.laplace': 'Probabilitad = cas favuraivels tras cas pussaivels.',
    'comb.mixed.hint.possible':
      'Cas pussaivels: {all}. Dumbra ils cas favuraivels per omaduas parts separadamain e multiplitgescha.',
    'comb.mixed.hint.questions':
      'Fa duas dumondas: Fa l’urden ina rolla? Dastga insatge sa repeter?',
    'comb.mixed.hint.table':
      'Ordinà cun repetiziun: n a la k. Ordinà senza: n factorial tras n minus k factorial. Betg ordinà senza: k ord n. Betg ordinà cun: k ord n plus k minus 1.',
    'comb.mixed.feedback.added-cases':
      '{form, select, role {Ti has agiuntà. Tar mintga tscherna per l’uffizi va mintga tscherna da la gruppa: Multiplitgescha.} prob {En il dumbrader has ti agiuntà. Mintga tscherna ord ina part va cun mintga tscherna ord l’autra: Multiplitgescha.} other {Ti has agiuntà. Mintga tscherna ord l’emprima part va cun mintga tscherna ord la segunda: Multiplitgescha.}}',
    'comb.mixed.feedback.at-least-one-fixed':
      'Ti has l’emprim fixà {ctx, select, lamps {ina lampa defecta} other {ina dunna}} e lura tschernì liberamain. Uschia dumbras ti tschernas cun duas u dapli pliras giadas. Dumbra pli gugent il cuntrari: tuttas minus naginas.',
    'comb.mixed.feedback.complement-only':
      '{none} è il dumber da {ctx, select, lamps {tschernas senza lampa defecta} other {gruppas senza dunna}}. Subtrahescha quel da tut las {all} tschernas.',
    'comb.mixed.feedback.ordered':
      'Qua na fa l’urden nagina rolla. La formla ordinada dumbra mintga tscherna pliras giadas.',
    'comb.mixed.feedback.with-repetition':
      'Qua na po nagin cumparair duas giadas. La formla cun repetiziun dumbra memia bler.',
    'comb.product.lesson.tree':
      '3 T-shirts (1, 2, 3) e 4 chautschas (a, b, c, d): Mintga T-shirt va cun mintga chautscha. La tabella ha 3 lingias cun mintgamai 4 pèrs, pia {eq} cumbinaziuns. Quai è la regla dal product: Tgi che tscherna in suenter l’auter, multiplitgescha ils dumbers.',
    'comb.product.lesson.slots':
      'Dissegna ina chaschetta per mintga pass e scriva survart il dumber da pussaivladads. In PIN cun 4 cifras: {eq} = {total}. Las cifras dastgan sa repeter, perquai stat en mintga chaschetta 10.',
    'comb.product.lesson.restriction':
      'Sch’ina posiziun ha ina cundiziun, cumenza cun quella. In dumber cun trais cifras na cumenza betg cun 0: {eq}.',
    'comb.permutation.lesson.factorial':
      '5 persunas sa mettan en ina retscha. Per l’emprima plazza dat i 5 pussaivladads, per la segunda anc 4, e uschia vinavant: {eq}. Quest product sa numna {f} (factorial). Factorials creschan svelt: 10 factorial è gia sur 3 milliuns.',
    'comb.permutation.lesson.stop':
      'Sche mo intginas plazzas vegnan attribuidas, chalas ti pli baud. 8 curriduras, aur, argient e bronz: 3 chaschettas, {eq}.',
    'comb.binomial.lesson.order':
      'Ina squadra da 3 ord 8: En urden sco sin il podest fissan quai {eq} pussaivladads. En la squadra na fa l’urden dentant nagina rolla. Mintga squadra cumpara {f} = 6 giadas tranter ils podests.',
    'comb.binomial.lesson.binom':
      'Pia dat i {eq} squadras. Quest dumber sa numna coefficient binomial {b}, legì «3 ord 8». En general: {formula}. Sin il calculatur sa numna la tasta nCr.',
    'comb.binomial.lesson.formula.spoken':
      'k ord n è n factorial tras k factorial giada n minus k factorial',
    'comb.binomial.lesson.stay':
      '18 da 20 dastgan vegnir cun sin il viadi. Tscherner tgi che va cun è il medem sco tscherner tgi che resta a chasa: {a} = {b} = {total}. Tscherna adina la vart pli pitschna.',
    'comb.binomial.lesson.pascal':
      'En il triangul da Pascal stat en la lingia n a la posiziun k il dumber k ord n (dumbrà a partir da 0). Mintga dumber è la summa dals dus dumbers survart: Ina tscherta persuna è u cun u betg. Mintga lingia è simmetrica.',
    'comb.mixed.lesson.questions':
      'Fa duas dumondas. Fa l’urden ina rolla? Dastga insatge sa repeter? Ordinà cun repetiziun: n a la k. Ordinà senza repetiziun: n factorial tras n minus k factorial. Betg ordinà senza repetiziun: k ord n.',
    'comb.mixed.lesson.steps':
      'Pensums pli gronds parts ti en pass. Sche ti tschernas ord duas gruppas, dumbras ti mintga gruppa per sai e multiplitgeschas.',
    'comb.mixed.lesson.complement':
      '«Almain ina» dumbras ti il pli simpel cun il cuntrari: tut las tschernas minus las tschernas cun nagina.',
    'stoch.combinatorics.summary.h-product': 'La regla dal product',
    'stoch.combinatorics.summary.product':
      'Sch’ins tscherna en k pass, cun n₁, n₂, … pussaivladads per pass, multiplitgescha ins. Cun repetiziun ed n pussaivladads en mintga da las k posiziuns: n a la k. Sche cas s’excludan, als agiuntescha ins.',
    'stoch.combinatorics.summary.h-order': 'Urdens',
    'stoch.combinatorics.summary.factorial':
      'n chaussas differentas sa laschan metter en ina retscha en n factorial manieras.',
    'stoch.combinatorics.summary.ordered':
      'k da n en urden, senza repetiziun (podest, uffizis): dissegnar chaschettas e multiplitgar.',
    'stoch.combinatorics.summary.h-binom': 'Tschernas senza urden',
    'stoch.combinatorics.summary.binom':
      'k da n senza urden: dumbrar en urden e divider tras k factorial. Quai è il coefficient binomial «k ord n», sin il calculatur nCr.',
    'stoch.combinatorics.summary.properties':
      'Tscherner tgi ch’è cun è il medem sco tscherner tgi che n’è betg cun. Ed ina tscherta persuna è u cun u betg: Da quai resulta il triangul da Pascal.',
    'stoch.combinatorics.summary.pascal':
      'Triangul da Pascal, lingias 0 fin 5: Mintga dumber è la summa dals dus dumbers survart.',
    'stoch.combinatorics.summary.h-steps': 'Il model correct',
    'stoch.combinatorics.summary.models':
      'Duas dumondas decidan: Fa l’urden ina rolla? Dastga insatge sa repeter? Ordinà cun repetiziun: n a la k. Ordinà senza: n factorial tras n minus k factorial. Betg ordinà senza: k ord n. Betg ordinà cun: k ord n plus k minus 1.',
    'stoch.combinatorics.summary.complement':
      'Dumbrar en pass: tscherner ord mintga gruppa e multiplitgar. «Almain ina» cun il cuntrari: tuttas minus naginas. Probabilitad = cas favuraivels tras cas pussaivels.',
    'stoch.combinatorics.summary.word.product': 'Regla dal product',
    'stoch.combinatorics.summary.word.product.meaning':
      'Ils dumbers da pussaivladads dals singuls pass vegnan multiplitgads.',
    'stoch.combinatorics.summary.word.factorial': 'Factorial',
    'stoch.combinatorics.summary.word.factorial.meaning':
      'Il product da tut ils dumbers entirs da 1 fin n, scrit n!.',
    'stoch.combinatorics.summary.word.permutation': 'Permutaziun',
    'stoch.combinatorics.summary.word.permutation.meaning':
      'In urden da tut las chaussas en ina retscha.',
    'stoch.combinatorics.summary.word.variation': 'Variaziun',
    'stoch.combinatorics.summary.word.variation.meaning':
      'Ina tscherna da k chaussas, nua che l’urden quinta.',
    'stoch.combinatorics.summary.word.combination': 'Cumbinaziun',
    'stoch.combinatorics.summary.word.combination.meaning':
      'Ina tscherna da k chaussas, nua che l’urden na fa nagina rolla.',
    'stoch.combinatorics.summary.word.binomial': 'Coefficient binomial',
    'stoch.combinatorics.summary.word.binomial.meaning':
      'Il dumber da tschernas da k ord n senza urden, legì «k ord n».',
    'stoch.combinatorics.summary.word.repetition': 'cun repetiziun',
    'stoch.combinatorics.summary.word.repetition.meaning':
      'La medema chaussa dastga cumparair pliras giadas, sco cun trair ord ina urna cun metter enavos.',
    'stoch.combinatorics.use.pin.who': 'En il mintgadi: in PIN per il telefonin',
    'stoch.combinatorics.use.pin.said':
      'In PIN cun 6 cifras: En mintga posiziun èn 10 cifras a disposiziun, pia {eq} PINs. Tgi che vul engiavinar in PIN, sto en il mender cas empruvar tuts. Perquai sa bloccan telefonins suenter intgins emprovs fallads.',
    'stoch.combinatorics.use.pin.digits': 'Dumber da cifras',
    'stoch.combinatorics.use.pin.codes': 'PINs pussaivels',
    'stoch.combinatorics.use.lotto.who': 'En il mintgadi: in cupun da lotto',
    'stoch.combinatorics.use.lotto.said':
      'Tar in lotto, nua ch’ins marca 6 da 42 dumbers, dat i {b} = {total} tips differents. Mo in da quels ha tut ils sis dumbers gists.',
    'stoch.combinatorics.use.menu.who': 'In cuschinier AFQ',
    'stoch.combinatorics.use.menu.said':
      'Sin la carta da l’emna èn 4 entradas, 5 plats principals e 3 desserts. Per la planisaziun dumbra il cuschinier ils menus pussaivels: {eq}.',
    'stoch.combinatorics.use.password.who': 'Ina informaticra AFQ',
    'stoch.combinatorics.use.password.said':
      'Ella fixescha, quant lunge ils pleds-clav ston esser. Cun bustabs gronds e pitschens e cifras datti 62 segns per posiziun. Cun 8 posiziuns èn quai {pow} pleds-clav, var 218 billiuns. Mintga posiziun dapli dat 62 giadas uschè blers.',
    'stoch.combinatorics.use.password.length': 'Lunghezza dal pled-clav',
    'stoch.combinatorics.use.password.count': 'Pleds-clav pussaivels',
    'stoch.combinatorics.use.dna.who': 'Suenter il studi: ina biologa',
    'stoch.combinatorics.use.dna.said':
      'La DNA è construida da 4 basas. In segment da 10 basas po guardar ora en {eq} manieras. Cun mintga basa dapli datti quatter giadas uschè bleras pussaivladads.',
    'stoch.combinatorics.use.dna.length': 'Lunghezza dal segment (basas)',
    'stoch.combinatorics.use.dna.count': 'Segments pussaivels',
  },
}
