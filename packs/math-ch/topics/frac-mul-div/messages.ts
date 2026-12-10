/**
 * Messages of the generators of frac.mul-div (vocabulary: theory.md section 9).
 * French, Italian and Romansh are AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'frac.mul-div.step.improper': 'Schreibe {m} als unechten Bruch: {eq}.',
    'frac.mul-div.step.reduce': 'Kürze: {eq}.',
    'frac.mul-div.step.to-whole': 'Das ist eine ganze Zahl: {eq}.',
    'frac.mul-div.step.to-mixed': '{f} ist mehr als ein Ganzes. Als gemischte Zahl: {eq}.',
    'frac.mul-div.step.check': 'Probe: {eq}.',
    'frac.mul-div.step.answer': 'Richtig ist: {option}',
    'frac.mul-div.step.rule': 'Zähler mal Zähler, Nenner mal Nenner: {eq}.',
    'frac.mul-div.step.one-bar': 'Schreibe alles auf einen Bruchstrich: {eq}.',
    'frac.mul-div.step.cancel':
      'Kürze vor dem Ausrechnen, jeweils einen Zähler mit einem Nenner: {eq}.',
    'frac.mul-div.step.multiply': 'Jetzt multiplizieren: {eq}.',
    'frac.mul-div.hint.improper': 'Schreibe {m} zuerst als unechten Bruch.',

    'frac.mul.whole.prompt.mixed': 'Berechne {expr}. Schreibe das Ergebnis als gemischte Zahl.',
    'frac.mul.whole.prompt.check': '{name} rechnet {eq}. Was stimmt?',
    'frac.mul.whole.option.right': 'Das stimmt.',
    'frac.mul.whole.option.num': 'Falsch. Nur der Zähler wird multipliziert: {res}.',
    'frac.mul.whole.option.den': 'Falsch. Nur der Nenner wird multipliziert: {res}.',
    'frac.mul.whole.prompt.juice':
      '{name} füllt {n} Gläser mit je {f} l Saft. Wie viele Liter Saft sind das?',
    'frac.mul.whole.prompt.run':
      '{name} läuft an {n} Tagen je {f} km. Wie viele Kilometer sind das zusammen?',
    'frac.mul.whole.prompt.flour':
      'Für ein Brot braucht {name} {f} kg Mehl. Wie viele Kilogramm Mehl braucht es für {n} Brote?',
    'frac.mul.whole.step.word': '{n}-mal {f}: Rechne {expr}.',
    'frac.mul.whole.step.of': '{f} von {n}: Teile durch {b} und rechne mal {a}: {eq}.',
    'frac.mul.whole.step.swap': 'Die Reihenfolge der Faktoren spielt keine Rolle: {eq}.',
    'frac.mul.whole.step.count':
      '{n}-mal {f} sind {n}-mal so viele Stücke, und die Stücke bleiben gleich gross. Multipliziere den Zähler, der Nenner bleibt: {eq}.',
    'frac.mul.whole.hint.num': 'Multipliziere den Zähler: {expr}. Der Nenner bleibt {b}.',
    'frac.mul.whole.hint.of': '{f} von {n}: Teile zuerst {n} durch den Nenner.',
    'frac.mul.whole.hint.of-calc': 'Rechne {expr}.',
    'frac.mul.whole.hint.check':
      '{expr} ist eine wiederholte Addition. Werden die Stücke dabei kleiner?',
    'frac.mul.whole.hint.reduce-first': 'Du kannst {n} und {b} zuerst durch {g} kürzen.',
    'frac.mul.whole.hint.count': 'Zähle {f} {n}-mal zusammen. Wie viele Stücke sind es?',
    'frac.mul.whole.feedback.both-multiplied':
      '{wrong} ist gleich viel wie {f}: Da ist nichts mehr geworden. Nur der Zähler wird multipliziert: {eq}.',
    'frac.mul.whole.feedback.den-multiplied':
      '{n}-mal {f} muss mehr sein als {f}. Die Stücke bleiben gleich gross, also bleibt der Nenner: {eq}.',
    'frac.mul.whole.feedback.whole-part-only':
      'Auch der Bruch in {m} zählt {n}-mal. Schreibe zuerst {eq} und multipliziere dann den Zähler.',

    'frac.div.whole.prompt.measure': 'Wie oft passt {u} in {n}? Berechne {expr}.',
    'frac.div.whole.prompt.glasses':
      '{name} füllt {n} l Sirup in Gläser zu {f} l. Wie viele Gläser werden voll?',
    'frac.div.whole.prompt.ribbon':
      '{name} schneidet ein Band von {n} m in Stücke von {f} m. Wie viele Stücke gibt es?',
    'frac.div.whole.prompt.pie':
      'Von einer Wähe ist noch {f} übrig. {n} Kinder teilen den Rest gerecht. Welchen Teil der ganzen Wähe bekommt jedes Kind?',
    'frac.div.whole.prompt.juice':
      '{name} verteilt {f} l Saft gleichmässig auf {n} Gläser. Wie viele Liter sind in jedem Glas?',
    'frac.div.whole.step.word-measure':
      'Gesucht ist, wie oft {u} in {n} passt. Das ist die Division {expr}.',
    'frac.div.whole.step.fit-one': 'In ein Ganzes passt {u} genau {b}-mal.',
    'frac.div.whole.step.fit-all': 'In {n} Ganze passt {u} {n}-mal so oft: {eq}.',
    'frac.div.whole.step.word-share': '{f} wird in {n} gleiche Teile geteilt: {expr}.',
    'frac.div.whole.step.share':
      'Verteile die {A} Stücke der Grösse {u} auf {n} Teile: {eq}. Jeder Teil bekommt {k, plural, one {# Stück} other {# Stücke}}.',
    'frac.div.whole.step.recut':
      '{A, plural, one {Ein Stück lässt} other {# Stücke lassen}} sich nicht gerecht auf {n} Teile verteilen. Schneide jedes Stück in {n} kleinere: {eq}.',
    'frac.div.whole.step.share-result': 'Also: {eq}.',
    'frac.div.whole.hint.fit': 'Wie oft passt {u} in ein Ganzes?',
    'frac.div.whole.hint.fit-all': 'Und in {n} Ganze? Rechne {expr}.',
    'frac.div.whole.hint.share': 'Teile den Zähler. Die Grösse der Stücke bleibt gleich.',
    'frac.div.whole.hint.share-num': 'Rechne {expr}. Der Nenner bleibt {b}.',
    'frac.div.whole.hint.recut':
      '{A, plural, one {Ein Stück lässt} other {# Stücke lassen}} sich nicht gerecht auf {n} Teile verteilen. Schneide jedes Stück in {n} kleinere Stücke.',
    'frac.div.whole.hint.recut-eq': 'Erweitere: {eq}.',
    'frac.div.whole.feedback.multiplied-measure':
      'Zähle, wie oft {u} in {n} passt: in jedes Ganze {b}-mal. Das Ergebnis ist also grösser als {n}.',
    'frac.div.whole.feedback.multiplied-share':
      'Beim Verteilen bekommt jeder Teil weniger als {f}. Du hast mit {n} multipliziert statt dividiert.',
    'frac.div.whole.feedback.swapped':
      'Du hast {u} durch {n} geteilt. Gesucht ist, wie oft {u} in {n} passt: in jedes Ganze {b}-mal.',
    'frac.div.whole.feedback.both-divided':
      '{wrong} ist gleich viel wie {f}: Da wurde nichts verteilt. Teile nur den Zähler: {eq}.',

    'frac.mul.prompt.of': 'Wie viel sind {x} von {y}?',
    'frac.mul.prompt.missing': 'Welcher Bruch fehlt? {eq}',
    'frac.mul.prompt.missing.spoken': 'Welcher Bruch mal {y} gibt {p}?',
    'frac.mul.prompt.estimate': 'Ist {expr} mehr oder weniger als {y}? Entscheide ohne zu rechnen.',
    'frac.mul.option.less': 'weniger als {y}',
    'frac.mul.option.more': 'mehr als {y}',
    'frac.mul.option.same': 'genau {y}',
    'frac.mul.prompt.recipe':
      'Ein Rezept braucht {y} l Milch. {name} macht nur {x} des Rezepts. Wie viele Liter Milch braucht es?',
    'frac.mul.prompt.chocolate':
      '{name} hat noch {y} einer Schokoladentafel und isst {x} davon. Welcher Teil der ganzen Tafel ist das?',
    'frac.mul.prompt.garden':
      'Ein Gartenbeet ist {x} m lang und {y} m breit. Wie viele Quadratmeter misst es?',
    'frac.mul.prompt.hike':
      'Eine Wanderung dauert {y} Stunden. {x} der Zeit geht es bergauf. Wie viele Stunden geht es bergauf?',
    'frac.mul.step.of': '{x} von {y} heisst {x} mal {y}: {expr}.',
    'frac.mul.step.word-of': '{x} von {y}: Rechne {expr}.',
    'frac.mul.step.word-area': 'Fläche gleich Länge mal Breite: {expr}.',
    'frac.mul.step.rect':
      'Im Einheitsquadrat nimmst du zuerst {y} der Breite. Davon nimmst du {x} der Höhe. Das Rechteck oben links ist {x} von {y}.',
    'frac.mul.step.cells':
      'Teile das Quadrat in {b} mal {d} gleiche Felder, das sind {cells}. {both, plural, one {# Feld liegt} other {# Felder liegen}} im Rechteck oben links: {eq}.',
    'frac.mul.step.missing':
      'Zähler: Welche Zahl mal {c} gibt {p}? {num}. Nenner: Welche Zahl mal {d} gibt {q}? {den}.',
    'frac.mul.step.missing-result': 'Der fehlende Faktor ist {x}.',
    'frac.mul.step.estimate-less':
      '{x} ist weniger als 1. Weniger als einmal {y} ist weniger als {y}: {rel}.',
    'frac.mul.step.estimate-more':
      '{x} ist mehr als 1. Mehr als einmal {y} ist mehr als {y}: {rel}.',
    'frac.mul.step.estimate-exact': 'Genau gerechnet: {eq}.',
    'frac.mul.hint.rule': 'Zähler mal Zähler, Nenner mal Nenner: {expr}.',
    'frac.mul.hint.of': 'Denke an {x} von {y}.',
    'frac.mul.hint.estimate': 'Ist {x} mehr oder weniger als 1?',
    'frac.mul.hint.missing': 'Schau die Zähler und die Nenner getrennt an.',
    'frac.mul.hint.missing-num': 'Welche Zahl mal {c} gibt {p}?',
    'frac.mul.hint.cancel': 'Kürze vor dem Ausrechnen, jeweils einen Zähler mit einem Nenner.',
    'frac.mul.hint.cancel-pair': '{p} und {q} kannst du beide durch {g} teilen.',
    'frac.mul.feedback.common-den-kept':
      'Beim Multiplizieren brauchst du keinen gemeinsamen Nenner. Rechne Zähler mal Zähler und Nenner mal Nenner: {eq}.',
    'frac.mul.feedback.inverted':
      'Du hast {y} umgedreht. Das macht man nur beim Dividieren. Multipliziere direkt: {eq}.',
    'frac.mul.feedback.mixed-separately':
      'Ganze und Bruchteile darfst du nicht getrennt multiplizieren, sonst fehlen Teile des Produkts. Schreibe gemischte Zahlen zuerst als unechte Brüche: {eq}.',
    'frac.mul.feedback.makes-bigger':
      '{x} ist weniger als 1. Weniger als einmal {y} ist weniger als {y}.',

    'frac.div.prompt.fit': 'Wie oft passt {y} in {x}? Berechne {expr}.',
    'frac.div.prompt.estimate': 'Ist {expr} mehr oder weniger als {x}? Entscheide ohne zu rechnen.',
    'frac.div.option.less': 'weniger als {x}',
    'frac.div.option.more': 'mehr als {x}',
    'frac.div.option.same': 'genau {x}',
    'frac.div.prompt.bottle':
      '{name} giesst eine Flasche mit {x} l Wasser in Gläser zu {y} l. Wie viele Gläser werden voll?',
    'frac.div.prompt.ribbon':
      'Im TTG schneidet {name} ein Band von {x} m in Stücke von {y} m. Wie viele Stücke gibt es?',
    'frac.div.prompt.ribbon.spoken':
      'Im textilen Gestalten schneidet {name} ein Band von {x} m in Stücke von {y} m. Wie viele Stücke gibt es?',
    'frac.div.prompt.flour':
      '{name} hat {x} kg Mehl. Ein Kuchen braucht {y} kg. Für wie viele Kuchen reicht das Mehl?',
    'frac.div.step.word': 'Gesucht ist, wie oft {y} in {x} passt. Das ist die Division {expr}.',
    'frac.div.step.fit': 'Wie oft {y} in {x} passt, sagt die Division {expr}.',
    'frac.div.step.whole-as': 'Schreibe {n} mit dem Nenner {D}: {eq}.',
    'frac.div.step.expand': 'Schreibe {f} mit dem Nenner {D}: {eq}.',
    'frac.div.step.count': '{A} Stücke der Grösse {u} enthalten {u} genau {A}-mal: {eq}.',
    'frac.div.step.numerators':
      'Beide haben den Nenner {D}, die Stücke sind gleich gross. Teile die Zähler: {eq}.',
    'frac.div.step.reciprocal':
      'Durch {y} teilen heisst mit dem Kehrwert {r} multiplizieren: {eq}.',
    'frac.div.step.estimate-more':
      '{y} ist weniger als 1 und passt mehr als einmal in 1. Also ist das Ergebnis mehr als {x}: {rel}.',
    'frac.div.step.estimate-less':
      '{y} ist mehr als 1 und passt seltener in {x} als 1. Also ist das Ergebnis weniger als {x}: {rel}.',
    'frac.div.step.estimate-exact': 'Genau gerechnet: {eq}.',
    'frac.div.hint.estimate': 'Ist {y} mehr oder weniger als 1?',
    'frac.div.hint.fit': 'Passt {y} öfter oder seltener in {x} als 1?',
    'frac.div.hint.common': 'Schreibe beide Zahlen mit dem Nenner {D}.',
    'frac.div.hint.same':
      'Beide Zahlen haben schon den Nenner {D}, die Stücke sind gleich gross. Wie oft {b, plural, one {passt # Stück} other {passen # Stücke}} in {a, plural, one {# Stück} other {# Stücke}}?',
    'frac.div.hint.count':
      'Dann sind die Stücke gleich gross. Zähle, wie oft das zweite ins erste passt: {expr}.',
    'frac.div.hint.reciprocal': 'Durch {y} teilen heisst mal {r} rechnen.',
    'frac.div.hint.reciprocal-eq': 'Schreibe die Division als Multiplikation: {eq}.',
    'frac.div.feedback.no-invert':
      'Du hast direkt multipliziert. Durch {y} teilen heisst mit dem Kehrwert {r} multiplizieren: {eq}.',
    'frac.div.feedback.dividend-inverted':
      'Nur der Divisor wird umgedreht. {x} bleibt unverändert: {eq}.',
    'frac.div.feedback.mixed-separately':
      'Ganze und Bruchteile darfst du nicht getrennt dividieren. Schreibe gemischte Zahlen zuerst als unechte Brüche: {eq}.',
    'frac.div.feedback.makes-smaller':
      '{y} ist weniger als 1 und passt mehr als einmal in 1. Das Ergebnis ist also mehr als {x}.',
  },
  'fr-CH': {
    'frac.mul-div.step.improper': `Écris {m} sous forme de fraction impropre${NBSP}: {eq}.`,
    'frac.mul-div.step.reduce': `Simplifie${NBSP}: {eq}.`,
    'frac.mul-div.step.to-whole': `C’est un nombre entier${NBSP}: {eq}.`,
    'frac.mul-div.step.to-mixed': `{f} est plus grand qu’un entier. En nombre mixte${NBSP}: {eq}.`,
    'frac.mul-div.step.check': `Vérification${NBSP}: {eq}.`,
    'frac.mul-div.step.answer': `La bonne réponse${NBSP}: {option}`,
    'frac.mul-div.step.rule': `Numérateur fois numérateur, dénominateur fois dénominateur${NBSP}: {eq}.`,
    'frac.mul-div.step.one-bar': `Écris tout sur une seule barre de fraction${NBSP}: {eq}.`,
    'frac.mul-div.step.cancel': `Simplifie avant de calculer, chaque fois un numérateur avec un dénominateur${NBSP}: {eq}.`,
    'frac.mul-div.step.multiply': `Multiplie maintenant${NBSP}: {eq}.`,
    'frac.mul-div.hint.improper': 'Écris d’abord {m} sous forme de fraction impropre.',

    'frac.mul.whole.prompt.mixed': 'Calcule {expr}. Écris le résultat sous forme de nombre mixte.',
    'frac.mul.whole.prompt.check': `{name} calcule {eq}. Qu’est-ce qui est juste${NNBSP}?`,
    'frac.mul.whole.option.right': 'C’est juste.',
    'frac.mul.whole.option.num': `C’est faux. On multiplie seulement le numérateur${NBSP}: {res}.`,
    'frac.mul.whole.option.den': `C’est faux. On multiplie seulement le dénominateur${NBSP}: {res}.`,
    'frac.mul.whole.prompt.juice': `{name} remplit {n} verres de {f} l de jus chacun. Combien de litres de jus cela fait-il${NNBSP}?`,
    'frac.mul.whole.prompt.run': `{name} court {f} km par jour pendant {n} jours. Combien de kilomètres cela fait-il en tout${NNBSP}?`,
    'frac.mul.whole.prompt.flour': `Pour un pain, {name} utilise {f} kg de farine. Combien de kilogrammes de farine faut-il pour {n} pains${NNBSP}?`,
    'frac.mul.whole.step.word': `{n} fois {f}${NBSP}: calcule {expr}.`,
    'frac.mul.whole.step.of': `{f} de {n}${NBSP}: divise par {b}, puis multiplie par {a}${NBSP}: {eq}.`,
    'frac.mul.whole.step.swap': `L’ordre des facteurs ne change rien${NBSP}: {eq}.`,
    'frac.mul.whole.step.count': `{n} fois {f}, c’est {n} fois plus de parts, et les parts gardent leur taille. Multiplie le numérateur, le dénominateur reste${NBSP}: {eq}.`,
    'frac.mul.whole.hint.num': `Multiplie le numérateur${NBSP}: {expr}. Le dénominateur reste {b}.`,
    'frac.mul.whole.hint.of': `{f} de {n}${NBSP}: divise d’abord {n} par le dénominateur.`,
    'frac.mul.whole.hint.of-calc': 'Calcule {expr}.',
    'frac.mul.whole.hint.check': `{expr} est une addition répétée. Les parts deviennent-elles plus petites${NNBSP}?`,
    'frac.mul.whole.hint.reduce-first': 'Tu peux d’abord simplifier {n} et {b} par {g}.',
    'frac.mul.whole.hint.count': `Additionne {f} {n} fois. Combien de parts y a-t-il${NNBSP}?`,
    'frac.mul.whole.feedback.both-multiplied': `{wrong} vaut autant que {f}${NBSP}: rien n’a augmenté. On multiplie seulement le numérateur${NBSP}: {eq}.`,
    'frac.mul.whole.feedback.den-multiplied': `{n} fois {f} doit valoir plus que {f}. Les parts gardent leur taille, donc le dénominateur reste${NBSP}: {eq}.`,
    'frac.mul.whole.feedback.whole-part-only':
      'La fraction dans {m} compte aussi {n} fois. Écris d’abord {eq}, puis multiplie le numérateur.',

    'frac.div.whole.prompt.measure': `Combien de fois {u} entre-t-il dans {n}${NNBSP}? Calcule {expr}.`,
    'frac.div.whole.prompt.glasses': `{name} verse {n} l de sirop dans des verres de {f} l. Combien de verres sont remplis${NNBSP}?`,
    'frac.div.whole.prompt.ribbon': `{name} coupe un ruban de {n} m en morceaux de {f} m. Combien de morceaux obtient-on${NNBSP}?`,
    'frac.div.whole.prompt.pie': `Il reste {f} d’un gâteau aux fruits. {n} enfants se partagent ce reste équitablement. Quelle part du gâteau entier chaque enfant reçoit-il${NNBSP}?`,
    'frac.div.whole.prompt.juice': `{name} répartit {f} l de jus équitablement dans {n} verres. Combien de litres y a-t-il dans chaque verre${NNBSP}?`,
    'frac.div.whole.step.word-measure':
      'On cherche combien de fois {u} entre dans {n}. C’est la division {expr}.',
    'frac.div.whole.step.fit-one': '{u} entre exactement {b} fois dans un entier.',
    'frac.div.whole.step.fit-all': `Dans {n} entiers, {u} entre {n} fois plus souvent${NBSP}: {eq}.`,
    'frac.div.whole.step.word-share': `{f} est partagé en {n} parts égales${NBSP}: {expr}.`,
    'frac.div.whole.step.share': `Répartis les {A} morceaux de taille {u} en {n} parts${NBSP}: {eq}. Chaque part reçoit {k, plural, one {# morceau} other {# morceaux}}.`,
    'frac.div.whole.step.recut': `{A, plural, one {Un morceau ne se répartit} other {# morceaux ne se répartissent}} pas équitablement en {n} parts. Coupe chaque morceau en {n}${NBSP}: {eq}.`,
    'frac.div.whole.step.share-result': `Donc${NBSP}: {eq}.`,
    'frac.div.whole.hint.fit': `Combien de fois {u} entre-t-il dans un entier${NNBSP}?`,
    'frac.div.whole.hint.fit-all': `Et dans {n} entiers${NNBSP}? Calcule {expr}.`,
    'frac.div.whole.hint.share': 'Partage le numérateur. La taille des morceaux ne change pas.',
    'frac.div.whole.hint.share-num': 'Calcule {expr}. Le dénominateur reste {b}.',
    'frac.div.whole.hint.recut':
      '{A, plural, one {Un morceau ne se répartit} other {# morceaux ne se répartissent}} pas équitablement en {n} parts. Coupe chaque morceau en {n} morceaux plus petits.',
    'frac.div.whole.hint.recut-eq': `Amplifie${NBSP}: {eq}.`,
    'frac.div.whole.feedback.multiplied-measure': `Compte combien de fois {u} entre dans {n}${NBSP}: {b} fois dans chaque entier. Le résultat est donc plus grand que {n}.`,
    'frac.div.whole.feedback.multiplied-share':
      'En partageant, chaque part reçoit moins que {f}. Tu as multiplié par {n} au lieu de diviser.',
    'frac.div.whole.feedback.swapped': `Tu as divisé {u} par {n}. On cherche combien de fois {u} entre dans {n}${NBSP}: {b} fois dans chaque entier.`,
    'frac.div.whole.feedback.both-divided': `{wrong} vaut autant que {f}${NBSP}: rien n’a été partagé. Divise seulement le numérateur${NBSP}: {eq}.`,

    'frac.mul.prompt.of': `Combien font les {x} de {y}${NNBSP}?`,
    'frac.mul.prompt.missing': `Quelle fraction manque${NNBSP}? {eq}`,
    'frac.mul.prompt.missing.spoken': `Quelle fraction fois {y} donne {p}${NNBSP}?`,
    'frac.mul.prompt.estimate': `{expr} est-il plus grand ou plus petit que {y}${NNBSP}? Décide sans calculer.`,
    'frac.mul.option.less': 'plus petit que {y}',
    'frac.mul.option.more': 'plus grand que {y}',
    'frac.mul.option.same': 'exactement {y}',
    'frac.mul.prompt.recipe': `Une recette demande {y} l de lait. {name} ne fait que les {x} de la recette. Combien de litres de lait faut-il${NNBSP}?`,
    'frac.mul.prompt.chocolate': `Il reste à {name} {y} d’une tablette de chocolat, et {name} en mange les {x}. Quelle part de la tablette entière est-ce${NNBSP}?`,
    'frac.mul.prompt.garden': `Une plate-bande mesure {x} m de long et {y} m de large. Combien de mètres carrés mesure-t-elle${NNBSP}?`,
    'frac.mul.prompt.hike': `Une randonnée dure {y} heures. Pendant les {x} du temps, on monte. Combien d’heures monte-t-on${NNBSP}?`,
    'frac.mul.step.of': `Les {x} de {y}, c’est {x} fois {y}${NBSP}: {expr}.`,
    'frac.mul.step.word-of': `Les {x} de {y}${NBSP}: calcule {expr}.`,
    'frac.mul.step.word-area': `Aire égale longueur fois largeur${NBSP}: {expr}.`,
    'frac.mul.step.rect': `Dans le carré unité, prends d’abord {y} de la largeur. De cela, prends {x} de la hauteur. Le rectangle en haut à gauche, ce sont les {x} de {y}.`,
    'frac.mul.step.cells': `Partage le carré en {b} fois {d} cases égales, cela fait {cells}. {both, plural, one {# case se trouve} other {# cases se trouvent}} dans le rectangle en haut à gauche${NBSP}: {eq}.`,
    'frac.mul.step.missing': `Numérateur${NBSP}: quel nombre fois {c} donne {p}${NNBSP}? {num}. Dénominateur${NBSP}: quel nombre fois {d} donne {q}${NNBSP}? {den}.`,
    'frac.mul.step.missing-result': 'Le facteur manquant est {x}.',
    'frac.mul.step.estimate-less': `{x} est plus petit que 1. Moins d’une fois {y}, c’est moins que {y}${NBSP}: {rel}.`,
    'frac.mul.step.estimate-more': `{x} est plus grand que 1. Plus d’une fois {y}, c’est plus que {y}${NBSP}: {rel}.`,
    'frac.mul.step.estimate-exact': `Calcul exact${NBSP}: {eq}.`,
    'frac.mul.hint.rule': `Numérateur fois numérateur, dénominateur fois dénominateur${NBSP}: {expr}.`,
    'frac.mul.hint.of': 'Pense aux {x} de {y}.',
    'frac.mul.hint.estimate': `{x} est-il plus grand ou plus petit que 1${NNBSP}?`,
    'frac.mul.hint.missing': 'Regarde séparément les numérateurs et les dénominateurs.',
    'frac.mul.hint.missing-num': `Quel nombre fois {c} donne {p}${NNBSP}?`,
    'frac.mul.hint.cancel':
      'Simplifie avant de calculer, chaque fois un numérateur avec un dénominateur.',
    'frac.mul.hint.cancel-pair': 'Tu peux diviser {p} et {q} par {g}.',
    'frac.mul.feedback.common-den-kept': `Pour multiplier, pas besoin de dénominateur commun. Calcule numérateur fois numérateur et dénominateur fois dénominateur${NBSP}: {eq}.`,
    'frac.mul.feedback.inverted': `Tu as retourné {y}. On ne le fait que pour diviser. Multiplie directement${NBSP}: {eq}.`,
    'frac.mul.feedback.mixed-separately': `On ne multiplie pas séparément les entiers et les fractions, sinon il manque des parties du produit. Écris d’abord les nombres mixtes sous forme de fractions impropres${NBSP}: {eq}.`,
    'frac.mul.feedback.makes-bigger':
      '{x} est plus petit que 1. Moins d’une fois {y}, c’est moins que {y}.',

    'frac.div.prompt.fit': `Combien de fois {y} entre-t-il dans {x}${NNBSP}? Calcule {expr}.`,
    'frac.div.prompt.estimate': `{expr} est-il plus grand ou plus petit que {x}${NNBSP}? Décide sans calculer.`,
    'frac.div.option.less': 'plus petit que {x}',
    'frac.div.option.more': 'plus grand que {x}',
    'frac.div.option.same': 'exactement {x}',
    'frac.div.prompt.bottle': `{name} verse une bouteille de {x} l d’eau dans des verres de {y} l. Combien de verres sont remplis${NNBSP}?`,
    'frac.div.prompt.ribbon': `En ACT, {name} coupe un ruban de {x} m en morceaux de {y} m. Combien de morceaux obtient-on${NNBSP}?`,
    'frac.div.prompt.ribbon.spoken': `En activités créatrices, {name} coupe un ruban de {x} m en morceaux de {y} m. Combien de morceaux obtient-on${NNBSP}?`,
    'frac.div.prompt.flour': `{name} a {x} kg de farine. Un gâteau demande {y} kg. Pour combien de gâteaux la farine suffit-elle${NNBSP}?`,
    'frac.div.step.word':
      'On cherche combien de fois {y} entre dans {x}. C’est la division {expr}.',
    'frac.div.step.fit': 'Combien de fois {y} entre dans {x}, c’est la division {expr}.',
    'frac.div.step.whole-as': `Écris {n} avec le dénominateur {D}${NBSP}: {eq}.`,
    'frac.div.step.expand': `Écris {f} avec le dénominateur {D}${NBSP}: {eq}.`,
    'frac.div.step.count': `{A} morceaux de taille {u} contiennent {u} exactement {A} fois${NBSP}: {eq}.`,
    'frac.div.step.numerators': `Les deux ont le dénominateur {D}, les morceaux ont la même taille. Divise les numérateurs${NBSP}: {eq}.`,
    'frac.div.step.reciprocal': `Diviser par {y}, c’est multiplier par son inverse {r}${NBSP}: {eq}.`,
    'frac.div.step.estimate-more': `{y} est plus petit que 1 et entre plus d’une fois dans 1. Le résultat est donc plus grand que {x}${NBSP}: {rel}.`,
    'frac.div.step.estimate-less': `{y} est plus grand que 1 et entre moins souvent dans {x} que 1. Le résultat est donc plus petit que {x}${NBSP}: {rel}.`,
    'frac.div.step.estimate-exact': `Calcul exact${NBSP}: {eq}.`,
    'frac.div.hint.estimate': `{y} est-il plus grand ou plus petit que 1${NNBSP}?`,
    'frac.div.hint.fit': `{y} entre-t-il plus souvent ou moins souvent dans {x} que 1${NNBSP}?`,
    'frac.div.hint.common': 'Écris les deux nombres avec le dénominateur {D}.',
    'frac.div.hint.same': `Les deux nombres ont déjà le dénominateur {D}, les morceaux ont la même taille. Combien de fois {b, plural, one {# morceau entre-t-il} other {# morceaux entrent-ils}} dans {a, plural, one {# morceau} other {# morceaux}}${NNBSP}?`,
    'frac.div.hint.count': `Les morceaux ont alors la même taille. Compte combien de fois le second entre dans le premier${NBSP}: {expr}.`,
    'frac.div.hint.reciprocal': 'Diviser par {y}, c’est multiplier par {r}.',
    'frac.div.hint.reciprocal-eq': `Écris la division comme une multiplication${NBSP}: {eq}.`,
    'frac.div.feedback.no-invert': `Tu as multiplié directement. Diviser par {y}, c’est multiplier par son inverse {r}${NBSP}: {eq}.`,
    'frac.div.feedback.dividend-inverted': `On ne retourne que le diviseur. {x} ne change pas${NBSP}: {eq}.`,
    'frac.div.feedback.mixed-separately': `On ne divise pas séparément les entiers et les fractions. Écris d’abord les nombres mixtes sous forme de fractions impropres${NBSP}: {eq}.`,
    'frac.div.feedback.makes-smaller':
      '{y} est plus petit que 1 et entre plus d’une fois dans 1. Le résultat est donc plus grand que {x}.',
  },
  'it-CH': {
    'frac.mul-div.step.improper': 'Scrivi {m} come frazione impropria: {eq}.',
    'frac.mul-div.step.reduce': 'Semplifica: {eq}.',
    'frac.mul-div.step.to-whole': 'È un numero intero: {eq}.',
    'frac.mul-div.step.to-mixed': '{f} è più di un intero. Come numero misto: {eq}.',
    'frac.mul-div.step.check': 'Verifica: {eq}.',
    'frac.mul-div.step.answer': 'La risposta giusta: {option}',
    'frac.mul-div.step.rule': 'Numeratore per numeratore, denominatore per denominatore: {eq}.',
    'frac.mul-div.step.one-bar': 'Scrivi tutto su un’unica linea di frazione: {eq}.',
    'frac.mul-div.step.cancel':
      'Semplifica prima di calcolare, ogni volta un numeratore con un denominatore: {eq}.',
    'frac.mul-div.step.multiply': 'Ora moltiplica: {eq}.',
    'frac.mul-div.hint.improper': 'Scrivi prima {m} come frazione impropria.',

    'frac.mul.whole.prompt.mixed': 'Calcola {expr}. Scrivi il risultato come numero misto.',
    'frac.mul.whole.prompt.check': '{name} calcola {eq}. Che cosa è giusto?',
    'frac.mul.whole.option.right': 'È giusto.',
    'frac.mul.whole.option.num': 'È sbagliato. Si moltiplica solo il numeratore: {res}.',
    'frac.mul.whole.option.den': 'È sbagliato. Si moltiplica solo il denominatore: {res}.',
    'frac.mul.whole.prompt.juice':
      '{name} riempie {n} bicchieri con {f} l di succo ciascuno. Quanti litri di succo sono?',
    'frac.mul.whole.prompt.run':
      '{name} corre {f} km al giorno per {n} giorni. Quanti chilometri sono in tutto?',
    'frac.mul.whole.prompt.flour':
      'Per un pane, {name} usa {f} kg di farina. Quanti chilogrammi di farina servono per {n} pani?',
    'frac.mul.whole.step.word': '{n} volte {f}: calcola {expr}.',
    'frac.mul.whole.step.of': '{f} di {n}: dividi per {b}, poi moltiplica per {a}: {eq}.',
    'frac.mul.whole.step.swap': 'L’ordine dei fattori non conta: {eq}.',
    'frac.mul.whole.step.count':
      '{n} volte {f} sono {n} volte più parti, e le parti restano grandi uguali. Moltiplica il numeratore, il denominatore resta: {eq}.',
    'frac.mul.whole.hint.num': 'Moltiplica il numeratore: {expr}. Il denominatore resta {b}.',
    'frac.mul.whole.hint.of': '{f} di {n}: dividi prima {n} per il denominatore.',
    'frac.mul.whole.hint.of-calc': 'Calcola {expr}.',
    'frac.mul.whole.hint.check': '{expr} è un’addizione ripetuta. Le parti diventano più piccole?',
    'frac.mul.whole.hint.reduce-first': 'Puoi prima semplificare {n} e {b} per {g}.',
    'frac.mul.whole.hint.count': 'Somma {f} {n} volte. Quante parti sono?',
    'frac.mul.whole.feedback.both-multiplied':
      '{wrong} vale quanto {f}: non è aumentato niente. Si moltiplica solo il numeratore: {eq}.',
    'frac.mul.whole.feedback.den-multiplied':
      '{n} volte {f} deve valere più di {f}. Le parti restano grandi uguali, quindi il denominatore resta: {eq}.',
    'frac.mul.whole.feedback.whole-part-only':
      'Anche la frazione in {m} conta {n} volte. Scrivi prima {eq}, poi moltiplica il numeratore.',

    'frac.div.whole.prompt.measure': 'Quante volte ci sta {u} in {n}? Calcola {expr}.',
    'frac.div.whole.prompt.glasses':
      '{name} versa {n} l di sciroppo in bicchieri da {f} l. Quanti bicchieri si riempiono?',
    'frac.div.whole.prompt.ribbon':
      '{name} taglia un nastro di {n} m in pezzi da {f} m. Quanti pezzi si ottengono?',
    'frac.div.whole.prompt.pie':
      'Di una torta di frutta resta {f}. {n} bambini si dividono il resto in parti uguali. Quale parte della torta intera riceve ogni bambino?',
    'frac.div.whole.prompt.juice':
      '{name} distribuisce {f} l di succo in parti uguali in {n} bicchieri. Quanti litri ci sono in ogni bicchiere?',
    'frac.div.whole.step.word-measure':
      'Si cerca quante volte {u} ci sta in {n}. È la divisione {expr}.',
    'frac.div.whole.step.fit-one': 'In un intero, {u} ci sta esattamente {b} volte.',
    'frac.div.whole.step.fit-all': 'In {n} interi, {u} ci sta {n} volte tanto: {eq}.',
    'frac.div.whole.step.word-share': '{f} viene diviso in {n} parti uguali: {expr}.',
    'frac.div.whole.step.share':
      'Distribuisci i {A} pezzi di grandezza {u} in {n} parti: {eq}. Ogni parte riceve {k, plural, one {# pezzo} other {# pezzi}}.',
    'frac.div.whole.step.recut':
      '{A, plural, one {Un pezzo non si divide} other {# pezzi non si dividono}} in modo giusto in {n} parti. Taglia ogni pezzo in {n}: {eq}.',
    'frac.div.whole.step.share-result': 'Quindi: {eq}.',
    'frac.div.whole.hint.fit': 'Quante volte ci sta {u} in un intero?',
    'frac.div.whole.hint.fit-all': 'E in {n} interi? Calcola {expr}.',
    'frac.div.whole.hint.share': 'Dividi il numeratore. La grandezza dei pezzi non cambia.',
    'frac.div.whole.hint.share-num': 'Calcola {expr}. Il denominatore resta {b}.',
    'frac.div.whole.hint.recut':
      '{A, plural, one {Un pezzo non si divide} other {# pezzi non si dividono}} in modo giusto in {n} parti. Taglia ogni pezzo in {n} pezzi più piccoli.',
    'frac.div.whole.hint.recut-eq': 'Amplifica: {eq}.',
    'frac.div.whole.feedback.multiplied-measure':
      'Conta quante volte {u} ci sta in {n}: {b} volte in ogni intero. Il risultato è quindi più grande di {n}.',
    'frac.div.whole.feedback.multiplied-share':
      'Dividendo, ogni parte riceve meno di {f}. Hai moltiplicato per {n} invece di dividere.',
    'frac.div.whole.feedback.swapped':
      'Hai diviso {u} per {n}. Si cerca quante volte {u} ci sta in {n}: {b} volte in ogni intero.',
    'frac.div.whole.feedback.both-divided':
      '{wrong} vale quanto {f}: non è stato diviso niente. Dividi solo il numeratore: {eq}.',

    'frac.mul.prompt.of': 'Quanto fanno i {x} di {y}?',
    'frac.mul.prompt.missing': 'Quale frazione manca? {eq}',
    'frac.mul.prompt.missing.spoken': 'Quale frazione per {y} dà {p}?',
    'frac.mul.prompt.estimate': '{expr} è più o meno di {y}? Decidi senza calcolare.',
    'frac.mul.option.less': 'meno di {y}',
    'frac.mul.option.more': 'più di {y}',
    'frac.mul.option.same': 'esattamente {y}',
    'frac.mul.prompt.recipe':
      'Una ricetta richiede {y} l di latte. {name} prepara solo i {x} della ricetta. Quanti litri di latte servono?',
    'frac.mul.prompt.chocolate':
      'A {name} restano {y} di una tavoletta di cioccolato, e ne mangia i {x}. Quale parte della tavoletta intera è?',
    'frac.mul.prompt.garden':
      'Un’aiuola è lunga {x} m e larga {y} m. Quanti metri quadrati misura?',
    'frac.mul.prompt.hike':
      'Un’escursione dura {y} ore. Per i {x} del tempo si sale. Quante ore si sale?',
    'frac.mul.step.of': 'I {x} di {y} sono {x} per {y}: {expr}.',
    'frac.mul.step.word-of': 'I {x} di {y}: calcola {expr}.',
    'frac.mul.step.word-area': 'Area uguale lunghezza per larghezza: {expr}.',
    'frac.mul.step.rect':
      'Nel quadrato unitario prendi prima {y} della larghezza. Di questa parte prendi {x} dell’altezza. Il rettangolo in alto a sinistra corrisponde ai {x} di {y}.',
    'frac.mul.step.cells':
      'Dividi il quadrato in {b} per {d} caselle uguali, cioè {cells}. {both, plural, one {# casella si trova} other {# caselle si trovano}} nel rettangolo in alto a sinistra: {eq}.',
    'frac.mul.step.missing':
      'Numeratore: quale numero per {c} dà {p}? {num}. Denominatore: quale numero per {d} dà {q}? {den}.',
    'frac.mul.step.missing-result': 'Il fattore mancante è {x}.',
    'frac.mul.step.estimate-less': '{x} è meno di 1. Meno di una volta {y} è meno di {y}: {rel}.',
    'frac.mul.step.estimate-more': '{x} è più di 1. Più di una volta {y} è più di {y}: {rel}.',
    'frac.mul.step.estimate-exact': 'Calcolo esatto: {eq}.',
    'frac.mul.hint.rule': 'Numeratore per numeratore, denominatore per denominatore: {expr}.',
    'frac.mul.hint.of': 'Pensa ai {x} di {y}.',
    'frac.mul.hint.estimate': '{x} è più o meno di 1?',
    'frac.mul.hint.missing': 'Guarda separatamente i numeratori e i denominatori.',
    'frac.mul.hint.missing-num': 'Quale numero per {c} dà {p}?',
    'frac.mul.hint.cancel':
      'Semplifica prima di calcolare, ogni volta un numeratore con un denominatore.',
    'frac.mul.hint.cancel-pair': 'Puoi dividere sia {p} sia {q} per {g}.',
    'frac.mul.feedback.common-den-kept':
      'Per moltiplicare non serve un denominatore comune. Calcola numeratore per numeratore e denominatore per denominatore: {eq}.',
    'frac.mul.feedback.inverted':
      'Hai capovolto {y}. Si fa solo quando si divide. Moltiplica direttamente: {eq}.',
    'frac.mul.feedback.mixed-separately':
      'Interi e frazioni non si moltiplicano separatamente, altrimenti mancano parti del prodotto. Scrivi prima i numeri misti come frazioni improprie: {eq}.',
    'frac.mul.feedback.makes-bigger': '{x} è meno di 1. Meno di una volta {y} è meno di {y}.',

    'frac.div.prompt.fit': 'Quante volte ci sta {y} in {x}? Calcola {expr}.',
    'frac.div.prompt.estimate': '{expr} è più o meno di {x}? Decidi senza calcolare.',
    'frac.div.option.less': 'meno di {x}',
    'frac.div.option.more': 'più di {x}',
    'frac.div.option.same': 'esattamente {x}',
    'frac.div.prompt.bottle':
      '{name} versa una bottiglia da {x} l d’acqua in bicchieri da {y} l. Quanti bicchieri si riempiono?',
    'frac.div.prompt.ribbon':
      'Durante le attività creative, {name} taglia un nastro di {x} m in pezzi da {y} m. Quanti pezzi si ottengono?',
    'frac.div.prompt.ribbon.spoken':
      'Durante le attività creative, {name} taglia un nastro di {x} m in pezzi da {y} m. Quanti pezzi si ottengono?',
    'frac.div.prompt.flour':
      '{name} ha {x} kg di farina. Per una torta servono {y} kg. Per quante torte basta la farina?',
    'frac.div.step.word': 'Si cerca quante volte {y} ci sta in {x}. È la divisione {expr}.',
    'frac.div.step.fit': 'Quante volte {y} ci sta in {x} lo dice la divisione {expr}.',
    'frac.div.step.whole-as': 'Scrivi {n} con il denominatore {D}: {eq}.',
    'frac.div.step.expand': 'Scrivi {f} con il denominatore {D}: {eq}.',
    'frac.div.step.count': '{A} pezzi di grandezza {u} contengono {u} esattamente {A} volte: {eq}.',
    'frac.div.step.numerators':
      'Entrambi hanno il denominatore {D}, i pezzi sono grandi uguali. Dividi i numeratori: {eq}.',
    'frac.div.step.reciprocal':
      'Dividere per {y} significa moltiplicare per il suo reciproco {r}: {eq}.',
    'frac.div.step.estimate-more':
      '{y} è meno di 1 e ci sta più di una volta in 1. Quindi il risultato è più di {x}: {rel}.',
    'frac.div.step.estimate-less':
      '{y} è più di 1 e ci sta meno volte in {x} di 1. Quindi il risultato è meno di {x}: {rel}.',
    'frac.div.step.estimate-exact': 'Calcolo esatto: {eq}.',
    'frac.div.hint.estimate': '{y} è più o meno di 1?',
    'frac.div.hint.fit': '{y} ci sta in {x} più spesso o meno spesso di 1?',
    'frac.div.hint.common': 'Scrivi entrambi i numeri con il denominatore {D}.',
    'frac.div.hint.same':
      'Entrambi i numeri hanno già il denominatore {D}, i pezzi sono grandi uguali. Quante volte {b, plural, one {ci sta # pezzo} other {ci stanno # pezzi}} in {a, plural, one {# pezzo} other {# pezzi}}?',
    'frac.div.hint.count':
      'Così i pezzi sono grandi uguali. Conta quante volte il secondo ci sta nel primo: {expr}.',
    'frac.div.hint.reciprocal': 'Dividere per {y} significa moltiplicare per {r}.',
    'frac.div.hint.reciprocal-eq': 'Scrivi la divisione come moltiplicazione: {eq}.',
    'frac.div.feedback.no-invert':
      'Hai moltiplicato direttamente. Dividere per {y} significa moltiplicare per il suo reciproco {r}: {eq}.',
    'frac.div.feedback.dividend-inverted': 'Si capovolge solo il divisore. {x} non cambia: {eq}.',
    'frac.div.feedback.mixed-separately':
      'Interi e frazioni non si dividono separatamente. Scrivi prima i numeri misti come frazioni improprie: {eq}.',
    'frac.div.feedback.makes-smaller':
      '{y} è meno di 1 e ci sta più di una volta in 1. Quindi il risultato è più di {x}.',
  },
  en: {
    'frac.mul-div.step.improper': 'Write {m} as an improper fraction: {eq}.',
    'frac.mul-div.step.reduce': 'Reduce: {eq}.',
    'frac.mul-div.step.to-whole': 'That is a whole number: {eq}.',
    'frac.mul-div.step.to-mixed': '{f} is more than one whole. As a mixed number: {eq}.',
    'frac.mul-div.step.check': 'Check: {eq}.',
    'frac.mul-div.step.answer': 'The right answer: {option}',
    'frac.mul-div.step.rule': 'Numerator times numerator, denominator times denominator: {eq}.',
    'frac.mul-div.step.one-bar': 'Write everything over one fraction bar: {eq}.',
    'frac.mul-div.step.cancel':
      'Reduce before multiplying, each time a numerator with a denominator: {eq}.',
    'frac.mul-div.step.multiply': 'Now multiply: {eq}.',
    'frac.mul-div.hint.improper': 'Write {m} as an improper fraction first.',

    'frac.mul.whole.prompt.mixed': 'Work out {expr}. Write the result as a mixed number.',
    'frac.mul.whole.prompt.check': '{name} works out {eq}. What is true?',
    'frac.mul.whole.option.right': 'That is right.',
    'frac.mul.whole.option.num': 'Wrong. Only the numerator is multiplied: {res}.',
    'frac.mul.whole.option.den': 'Wrong. Only the denominator is multiplied: {res}.',
    'frac.mul.whole.prompt.juice':
      '{name} fills {n} glasses with {f} l of juice each. How many litres of juice is that?',
    'frac.mul.whole.prompt.run':
      '{name} runs {f} km a day for {n} days. How many kilometres is that in all?',
    'frac.mul.whole.prompt.flour':
      '{name} uses {f} kg of flour for one loaf. How many kilograms of flour are needed for {n} loaves?',
    'frac.mul.whole.step.word': '{n} times {f}: work out {expr}.',
    'frac.mul.whole.step.of': '{f} of {n}: divide by {b}, then multiply by {a}: {eq}.',
    'frac.mul.whole.step.swap': 'The order of the factors does not matter: {eq}.',
    'frac.mul.whole.step.count':
      '{n} times {f} is {n} times as many pieces, and the pieces keep their size. Multiply the numerator, the denominator stays: {eq}.',
    'frac.mul.whole.hint.num': 'Multiply the numerator: {expr}. The denominator stays {b}.',
    'frac.mul.whole.hint.of': '{f} of {n}: first divide {n} by the denominator.',
    'frac.mul.whole.hint.of-calc': 'Work out {expr}.',
    'frac.mul.whole.hint.check': '{expr} is repeated addition. Do the pieces get smaller?',
    'frac.mul.whole.hint.reduce-first': 'You can first reduce {n} and {b} by {g}.',
    'frac.mul.whole.hint.count': 'Add {f} {n} times. How many pieces is that?',
    'frac.mul.whole.feedback.both-multiplied':
      '{wrong} is as much as {f}: nothing has grown. Only the numerator is multiplied: {eq}.',
    'frac.mul.whole.feedback.den-multiplied':
      '{n} times {f} must be more than {f}. The pieces keep their size, so the denominator stays: {eq}.',
    'frac.mul.whole.feedback.whole-part-only':
      'The fraction in {m} counts {n} times too. Write {eq} first, then multiply the numerator.',

    'frac.div.whole.prompt.measure': 'How many times does {u} fit into {n}? Work out {expr}.',
    'frac.div.whole.prompt.glasses':
      '{name} pours {n} l of syrup into glasses of {f} l. How many glasses get filled?',
    'frac.div.whole.prompt.ribbon':
      '{name} cuts a ribbon of {n} m into pieces of {f} m. How many pieces are there?',
    'frac.div.whole.prompt.pie':
      '{f} of a fruit tart is left. {n} children share the rest fairly. What part of the whole tart does each child get?',
    'frac.div.whole.prompt.juice':
      '{name} shares {f} l of juice equally among {n} glasses. How many litres are in each glass?',
    'frac.div.whole.step.word-measure':
      'The question is how many times {u} fits into {n}. That is the division {expr}.',
    'frac.div.whole.step.fit-one': '{u} fits into one whole exactly {b} times.',
    'frac.div.whole.step.fit-all': 'Into {n} wholes, {u} fits {n} times as often: {eq}.',
    'frac.div.whole.step.word-share': '{f} is shared into {n} equal parts: {expr}.',
    'frac.div.whole.step.share':
      'Share the {A} pieces of size {u} into {n} parts: {eq}. Each part gets {k, plural, one {# piece} other {# pieces}}.',
    'frac.div.whole.step.recut':
      '{A, plural, one {One piece cannot} other {# pieces cannot}} be shared fairly into {n} parts. Cut every piece into {n}: {eq}.',
    'frac.div.whole.step.share-result': 'So: {eq}.',
    'frac.div.whole.hint.fit': 'How many times does {u} fit into one whole?',
    'frac.div.whole.hint.fit-all': 'And into {n} wholes? Work out {expr}.',
    'frac.div.whole.hint.share': 'Share the numerator. The size of the pieces stays the same.',
    'frac.div.whole.hint.share-num': 'Work out {expr}. The denominator stays {b}.',
    'frac.div.whole.hint.recut':
      '{A, plural, one {One piece cannot} other {# pieces cannot}} be shared fairly into {n} parts. Cut every piece into {n} smaller pieces.',
    'frac.div.whole.hint.recut-eq': 'Expand: {eq}.',
    'frac.div.whole.feedback.multiplied-measure':
      'Count how many times {u} fits into {n}: {b} times into every whole. So the result is more than {n}.',
    'frac.div.whole.feedback.multiplied-share':
      'When sharing, each part gets less than {f}. You multiplied by {n} instead of dividing.',
    'frac.div.whole.feedback.swapped':
      'You divided {u} by {n}. The question is how many times {u} fits into {n}: {b} times into every whole.',
    'frac.div.whole.feedback.both-divided':
      '{wrong} is as much as {f}: nothing was shared. Divide only the numerator: {eq}.',

    'frac.mul.prompt.of': 'How much is {x} of {y}?',
    'frac.mul.prompt.missing': 'Which fraction is missing? {eq}',
    'frac.mul.prompt.missing.spoken': 'Which fraction times {y} gives {p}?',
    'frac.mul.prompt.estimate': 'Is {expr} more or less than {y}? Decide without working it out.',
    'frac.mul.option.less': 'less than {y}',
    'frac.mul.option.more': 'more than {y}',
    'frac.mul.option.same': 'exactly {y}',
    'frac.mul.prompt.recipe':
      'A recipe needs {y} l of milk. {name} makes only {x} of the recipe. How many litres of milk are needed?',
    'frac.mul.prompt.chocolate':
      '{name} still has {y} of a chocolate bar and eats {x} of that. What part of the whole bar is that?',
    'frac.mul.prompt.garden':
      'A garden bed is {x} m long and {y} m wide. How many square metres is its area?',
    'frac.mul.prompt.hike':
      'A hike takes {y} hours. For {x} of the time the path goes uphill. How many hours go uphill?',
    'frac.mul.step.of': '{x} of {y} means {x} times {y}: {expr}.',
    'frac.mul.step.word-of': '{x} of {y}: work out {expr}.',
    'frac.mul.step.word-area': 'Area equals length times width: {expr}.',
    'frac.mul.step.rect':
      'In the unit square, first take {y} of the width. Of that, take {x} of the height. The rectangle at the top left is {x} of {y}.',
    'frac.mul.step.cells':
      'Divide the square into {b} by {d} equal cells, that is {cells}. {both, plural, one {# cell lies} other {# cells lie}} in the rectangle at the top left: {eq}.',
    'frac.mul.step.missing':
      'Numerator: which number times {c} gives {p}? {num}. Denominator: which number times {d} gives {q}? {den}.',
    'frac.mul.step.missing-result': 'The missing factor is {x}.',
    'frac.mul.step.estimate-less':
      '{x} is less than 1. Less than once {y} is less than {y}: {rel}.',
    'frac.mul.step.estimate-more':
      '{x} is more than 1. More than once {y} is more than {y}: {rel}.',
    'frac.mul.step.estimate-exact': 'Worked out exactly: {eq}.',
    'frac.mul.hint.rule': 'Numerator times numerator, denominator times denominator: {expr}.',
    'frac.mul.hint.of': 'Think of {x} of {y}.',
    'frac.mul.hint.estimate': 'Is {x} more or less than 1?',
    'frac.mul.hint.missing': 'Look at the numerators and the denominators separately.',
    'frac.mul.hint.missing-num': 'Which number times {c} gives {p}?',
    'frac.mul.hint.cancel': 'Reduce before multiplying, each time a numerator with a denominator.',
    'frac.mul.hint.cancel-pair': 'You can divide both {p} and {q} by {g}.',
    'frac.mul.feedback.common-den-kept':
      'To multiply, you do not need a common denominator. Work out numerator times numerator and denominator times denominator: {eq}.',
    'frac.mul.feedback.inverted':
      'You turned {y} upside down. That is only done when dividing. Multiply straight across: {eq}.',
    'frac.mul.feedback.mixed-separately':
      'Wholes and fractions cannot be multiplied separately, or parts of the product go missing. Write mixed numbers as improper fractions first: {eq}.',
    'frac.mul.feedback.makes-bigger': '{x} is less than 1. Less than once {y} is less than {y}.',

    'frac.div.prompt.fit': 'How many times does {y} fit into {x}? Work out {expr}.',
    'frac.div.prompt.estimate': 'Is {expr} more or less than {x}? Decide without working it out.',
    'frac.div.option.less': 'less than {x}',
    'frac.div.option.more': 'more than {x}',
    'frac.div.option.same': 'exactly {x}',
    'frac.div.prompt.bottle':
      '{name} pours a bottle of {x} l of water into glasses of {y} l. How many glasses get filled?',
    'frac.div.prompt.ribbon':
      'In textiles class, {name} cuts a ribbon of {x} m into pieces of {y} m. How many pieces are there?',
    'frac.div.prompt.ribbon.spoken':
      'In textiles class, {name} cuts a ribbon of {x} m into pieces of {y} m. How many pieces are there?',
    'frac.div.prompt.flour':
      '{name} has {x} kg of flour. One cake needs {y} kg. For how many cakes is there enough flour?',
    'frac.div.step.word':
      'The question is how many times {y} fits into {x}. That is the division {expr}.',
    'frac.div.step.fit': 'How many times {y} fits into {x} is the division {expr}.',
    'frac.div.step.whole-as': 'Write {n} with the denominator {D}: {eq}.',
    'frac.div.step.expand': 'Write {f} with the denominator {D}: {eq}.',
    'frac.div.step.count': '{A} pieces of size {u} hold {u} exactly {A} times: {eq}.',
    'frac.div.step.numerators':
      'Both have the denominator {D}, so the pieces are the same size. Divide the numerators: {eq}.',
    'frac.div.step.reciprocal':
      'Dividing by {y} is the same as multiplying by its reciprocal {r}: {eq}.',
    'frac.div.step.estimate-more':
      '{y} is less than 1 and fits into 1 more than once. So the result is more than {x}: {rel}.',
    'frac.div.step.estimate-less':
      '{y} is more than 1 and fits into {x} fewer times than 1 does. So the result is less than {x}: {rel}.',
    'frac.div.step.estimate-exact': 'Worked out exactly: {eq}.',
    'frac.div.hint.estimate': 'Is {y} more or less than 1?',
    'frac.div.hint.fit': 'Does {y} fit into {x} more often or less often than 1 does?',
    'frac.div.hint.common': 'Write both numbers with the denominator {D}.',
    'frac.div.hint.same':
      'Both numbers already have the denominator {D}, so the pieces are the same size. How many times {b, plural, one {does # piece} other {do # pieces}} fit into {a, plural, one {# piece} other {# pieces}}?',
    'frac.div.hint.count':
      'Then the pieces are the same size. Count how many times the second fits into the first: {expr}.',
    'frac.div.hint.reciprocal': 'Dividing by {y} means multiplying by {r}.',
    'frac.div.hint.reciprocal-eq': 'Write the division as a multiplication: {eq}.',
    'frac.div.feedback.no-invert':
      'You multiplied straight across. Dividing by {y} means multiplying by its reciprocal {r}: {eq}.',
    'frac.div.feedback.dividend-inverted':
      'Only the divisor is turned upside down. {x} stays as it is: {eq}.',
    'frac.div.feedback.mixed-separately':
      'Wholes and fractions cannot be divided separately. Write mixed numbers as improper fractions first: {eq}.',
    'frac.div.feedback.makes-smaller':
      '{y} is less than 1 and fits into 1 more than once. So the result is more than {x}.',
  },
  rm: {
    'frac.mul-div.step.improper': 'Scriva {m} sco fracziun nunpropra: {eq}.',
    'frac.mul-div.step.reduce': 'Scursanescha: {eq}.',
    'frac.mul-div.step.to-whole': 'Quai è in dumber entir: {eq}.',
    'frac.mul-div.step.to-mixed': '{f} è dapli ch’in entir. Sco dumber maschadà: {eq}.',
    'frac.mul-div.step.check': 'Controlla: {eq}.',
    'frac.mul-div.step.answer': 'Endretg è: {option}',
    'frac.mul-div.step.rule': 'Dumbrader giada dumbrader, numnader giada numnader: {eq}.',
    'frac.mul-div.step.one-bar': 'Scriva tut sin ina sulet lingia da fracziun: {eq}.',
    'frac.mul-div.step.cancel':
      'Scursanescha avant che quintar, mintgamai in dumbrader cun in numnader: {eq}.',
    'frac.mul-div.step.multiply': 'Ussa multiplitgescha: {eq}.',
    'frac.mul-div.hint.improper': 'Scriva l’emprim {m} sco fracziun nunpropra.',

    'frac.mul.whole.prompt.mixed': 'Quinta {expr}. Scriva il resultat sco dumber maschadà.',
    'frac.mul.whole.prompt.check': '{name} quinta {eq}. Tge è endretg?',
    'frac.mul.whole.option.right': 'Quai è endretg.',
    'frac.mul.whole.option.num': 'Fallà. Ins multiplitgescha mo il dumbrader: {res}.',
    'frac.mul.whole.option.den': 'Fallà. Ins multiplitgescha mo il numnader: {res}.',
    'frac.mul.whole.prompt.juice':
      '{name} emplenescha {n} magiels cun mintgamai {f} l suc. Quants liters suc èn quai?',
    'frac.mul.whole.prompt.run':
      '{name} curra {n} dis mintgamai {f} km. Quants kilometers èn quai ensemen?',
    'frac.mul.whole.prompt.flour':
      'Per in paun dovra {name} {f} kg farina. Quants kilograms farina dovri per {n} pauns?',
    'frac.mul.whole.step.word': '{n} giadas {f}: Quinta {expr}.',
    'frac.mul.whole.step.of': '{f} da {n}: Dividescha tras {b} e multiplitgescha cun {a}: {eq}.',
    'frac.mul.whole.step.swap': 'La successiun dals facturs na fa nagina differenza: {eq}.',
    'frac.mul.whole.step.count':
      '{n} giadas {f} èn {n} giadas uschè blers tocs, ed ils tocs restan tuttina gronds. Multiplitgescha il dumbrader, il numnader resta: {eq}.',
    'frac.mul.whole.hint.num': 'Multiplitgescha il dumbrader: {expr}. Il numnader resta {b}.',
    'frac.mul.whole.hint.of': '{f} da {n}: Dividescha l’emprim {n} tras il numnader.',
    'frac.mul.whole.hint.of-calc': 'Quinta {expr}.',
    'frac.mul.whole.hint.check': '{expr} è ina adiziun repetida. Daventan ils tocs pli pitschens?',
    'frac.mul.whole.hint.reduce-first': 'Ti pos l’emprim scursanir {n} e {b} tras {g}.',
    'frac.mul.whole.hint.count': 'Adda {f} {n} giadas. Quants tocs èn quai?',
    'frac.mul.whole.feedback.both-multiplied':
      '{wrong} vala tuttina bler sco {f}: Nagut n’è creschì. Ins multiplitgescha mo il dumbrader: {eq}.',
    'frac.mul.whole.feedback.den-multiplied':
      '{n} giadas {f} sto esser dapli che {f}. Ils tocs restan tuttina gronds, pia resta il numnader: {eq}.',
    'frac.mul.whole.feedback.whole-part-only':
      'Era la fracziun en {m} dumbra {n} giadas. Scriva l’emprim {eq} e multiplitgescha lura il dumbrader.',

    'frac.div.whole.prompt.measure': 'Quantas giadas cabe {u} en {n}? Quinta {expr}.',
    'frac.div.whole.prompt.glasses':
      '{name} emplenescha {n} l sirup en magiels da {f} l. Quants magiels vegnan plains?',
    'frac.div.whole.prompt.ribbon':
      '{name} taglia ina bindella da {n} m en tocs da {f} m. Quants tocs dat quai?',
    'frac.div.whole.prompt.pie':
      'D’ina tuorta da fritgs resta anc {f}. {n} uffants partan il rest gist. Tge part da l’entira tuorta survegn mintga uffant?',
    'frac.div.whole.prompt.juice':
      '{name} parta {f} l suc gist sin {n} magiels. Quants liters hai en mintga magiel?',
    'frac.div.whole.step.word-measure':
      'Ins tschertga quantas giadas che {u} cabe en {n}. Quai è la divisiun {expr}.',
    'frac.div.whole.step.fit-one': 'En in entir cabe {u} exactamain {b} giadas.',
    'frac.div.whole.step.fit-all': 'En {n} entirs cabe {u} {n} giadas uschè savens: {eq}.',
    'frac.div.whole.step.word-share': '{f} vegn partì en {n} parts eguals: {expr}.',
    'frac.div.whole.step.share':
      'Parta ils {A} tocs da la grondezza {u} sin {n} parts: {eq}. Mintga part survegn {k, plural, one {# toc} other {# tocs}}.',
    'frac.div.whole.step.recut':
      '{A, plural, one {In toc na sa lascha} other {# tocs na sa laschan}} betg partir gist sin {n} parts. Taglia mintga toc en {n}: {eq}.',
    'frac.div.whole.step.share-result': 'Pia: {eq}.',
    'frac.div.whole.hint.fit': 'Quantas giadas cabe {u} en in entir?',
    'frac.div.whole.hint.fit-all': 'Ed en {n} entirs? Quinta {expr}.',
    'frac.div.whole.hint.share': 'Parta il dumbrader. La grondezza dals tocs resta la medema.',
    'frac.div.whole.hint.share-num': 'Quinta {expr}. Il numnader resta {b}.',
    'frac.div.whole.hint.recut':
      '{A, plural, one {In toc na sa lascha} other {# tocs na sa laschan}} betg partir gist sin {n} parts. Taglia mintga toc en {n} tocs pli pitschens.',
    'frac.div.whole.hint.recut-eq': 'Extenda: {eq}.',
    'frac.div.whole.feedback.multiplied-measure':
      'Dumbra quantas giadas che {u} cabe en {n}: en mintga entir {b} giadas. Il resultat è pia pli grond che {n}.',
    'frac.div.whole.feedback.multiplied-share':
      'Cun partir survegn mintga part main che {f}. Ti has multiplitgà cun {n} empè da divider.',
    'frac.div.whole.feedback.swapped':
      'Ti has dividì {u} tras {n}. Ins tschertga quantas giadas che {u} cabe en {n}: en mintga entir {b} giadas.',
    'frac.div.whole.feedback.both-divided':
      '{wrong} vala tuttina bler sco {f}: Nagut n’è vegnì partì. Dividescha mo il dumbrader: {eq}.',

    'frac.mul.prompt.of': 'Quant èn {x} da {y}?',
    'frac.mul.prompt.missing': 'Tge fracziun manca? {eq}',
    'frac.mul.prompt.missing.spoken': 'Tge fracziun giada {y} dat {p}?',
    'frac.mul.prompt.estimate': 'È {expr} dapli u main che {y}? Decida senza quintar.',
    'frac.mul.option.less': 'main che {y}',
    'frac.mul.option.more': 'dapli che {y}',
    'frac.mul.option.same': 'exactamain {y}',
    'frac.mul.prompt.recipe':
      'In recept dovra {y} l latg. {name} fa mo {x} dal recept. Quants liters latg dovri?',
    'frac.mul.prompt.chocolate':
      '{name} ha anc {y} d’ina tavla tschigulatta e maglia {x} da quai. Tge part da l’entira tavla è quai?',
    'frac.mul.prompt.garden': 'In èr è {x} m lung e {y} m lad. Quants meters quadrat mesira el?',
    'frac.mul.prompt.hike':
      'Ina viandada dura {y} uras. {x} dal temp va la via ensi. Quantas uras va la via ensi?',
    'frac.mul.step.of': '{x} da {y} vul dir {x} giada {y}: {expr}.',
    'frac.mul.step.word-of': '{x} da {y}: Quinta {expr}.',
    'frac.mul.step.word-area': 'Surfatscha è lunghezza giada ladezza: {expr}.',
    'frac.mul.step.rect':
      'En il quadrat unitar prendas ti l’emprim {y} da la ladezza. Da quai prendas ti {x} da l’autezza. Il rectangul sura a sanestra è {x} da {y}.',
    'frac.mul.step.cells':
      'Parta il quadrat en {b} giada {d} fields eguals, quai èn {cells}. {both, plural, one {# field è} other {# fields èn}} en il rectangul sura a sanestra: {eq}.',
    'frac.mul.step.missing':
      'Dumbrader: Tge dumber giada {c} dat {p}? {num}. Numnader: Tge dumber giada {d} dat {q}? {den}.',
    'frac.mul.step.missing-result': 'Il factur che manca è {x}.',
    'frac.mul.step.estimate-less': '{x} è main che 1. Main ch’ina giada {y} è main che {y}: {rel}.',
    'frac.mul.step.estimate-more':
      '{x} è dapli che 1. Dapli ch’ina giada {y} è dapli che {y}: {rel}.',
    'frac.mul.step.estimate-exact': 'Quintà exactamain: {eq}.',
    'frac.mul.hint.rule': 'Dumbrader giada dumbrader, numnader giada numnader: {expr}.',
    'frac.mul.hint.of': 'Pensa a {x} da {y}.',
    'frac.mul.hint.estimate': 'È {x} dapli u main che 1?',
    'frac.mul.hint.missing': 'Guarda separadamain ils dumbraders ed ils numnaders.',
    'frac.mul.hint.missing-num': 'Tge dumber giada {c} dat {p}?',
    'frac.mul.hint.cancel':
      'Scursanescha avant che quintar, mintgamai in dumbrader cun in numnader.',
    'frac.mul.hint.cancel-pair': 'Ti pos divider {p} e {q} tras {g}.',
    'frac.mul.feedback.common-den-kept':
      'Per multiplitgar na dovras ti nagin numnader cuminaivel. Quinta dumbrader giada dumbrader e numnader giada numnader: {eq}.',
    'frac.mul.feedback.inverted':
      'Ti has volvì {y}. Quai fa ins mo cun divider. Multiplitgescha directamain: {eq}.',
    'frac.mul.feedback.mixed-separately':
      'Entirs e fracziuns na pon ins betg multiplitgar separadamain, uschiglio mancan parts dal product. Scriva l’emprim ils dumbers maschadads sco fracziuns nunpropras: {eq}.',
    'frac.mul.feedback.makes-bigger': '{x} è main che 1. Main ch’ina giada {y} è main che {y}.',

    'frac.div.prompt.fit': 'Quantas giadas cabe {y} en {x}? Quinta {expr}.',
    'frac.div.prompt.estimate': 'È {expr} dapli u main che {x}? Decida senza quintar.',
    'frac.div.option.less': 'main che {x}',
    'frac.div.option.more': 'dapli che {x}',
    'frac.div.option.same': 'exactamain {x}',
    'frac.div.prompt.bottle':
      '{name} sbuda ina buttiglia cun {x} l aua en magiels da {y} l. Quants magiels vegnan plains?',
    'frac.div.prompt.ribbon':
      'En la lavur manuala taglia {name} ina bindella da {x} m en tocs da {y} m. Quants tocs dat quai?',
    'frac.div.prompt.ribbon.spoken':
      'En la lavur manuala taglia {name} ina bindella da {x} m en tocs da {y} m. Quants tocs dat quai?',
    'frac.div.prompt.flour':
      '{name} ha {x} kg farina. In tortel dovra {y} kg. Per quants tortels tanscha la farina?',
    'frac.div.step.word':
      'Ins tschertga quantas giadas che {y} cabe en {x}. Quai è la divisiun {expr}.',
    'frac.div.step.fit': 'Quantas giadas che {y} cabe en {x} di la divisiun {expr}.',
    'frac.div.step.whole-as': 'Scriva {n} cun il numnader {D}: {eq}.',
    'frac.div.step.expand': 'Scriva {f} cun il numnader {D}: {eq}.',
    'frac.div.step.count':
      '{A} tocs da la grondezza {u} cuntegnan {u} exactamain {A} giadas: {eq}.',
    'frac.div.step.numerators':
      'Omadus han il numnader {D}, ils tocs èn tuttina gronds. Dividescha ils dumbraders: {eq}.',
    'frac.div.step.reciprocal':
      'Divider tras {y} vul dir multiplitgar cun sia valur inversa {r}: {eq}.',
    'frac.div.step.estimate-more':
      '{y} è main che 1 e cabe dapli ch’ina giada en 1. Pia è il resultat dapli che {x}: {rel}.',
    'frac.div.step.estimate-less':
      '{y} è dapli che 1 e cabe main savens en {x} che 1. Pia è il resultat main che {x}: {rel}.',
    'frac.div.step.estimate-exact': 'Quintà exactamain: {eq}.',
    'frac.div.hint.estimate': 'È {y} dapli u main che 1?',
    'frac.div.hint.fit': 'Cabe {y} pli savens u main savens en {x} che 1?',
    'frac.div.hint.common': 'Scriva omadus dumbers cun il numnader {D}.',
    'frac.div.hint.same':
      'Omadus dumbers han gia il numnader {D}, ils tocs èn tuttina gronds. Quantas giadas {b, plural, one {cabe # toc} other {caban # tocs}} en {a, plural, one {# toc} other {# tocs}}?',
    'frac.div.hint.count':
      'Lura èn ils tocs tuttina gronds. Dumbra quantas giadas ch’il segund cabe en l’emprim: {expr}.',
    'frac.div.hint.reciprocal': 'Divider tras {y} vul dir multiplitgar cun {r}.',
    'frac.div.hint.reciprocal-eq': 'Scriva la divisiun sco multiplicaziun: {eq}.',
    'frac.div.feedback.no-invert':
      'Ti has multiplitgà directamain. Divider tras {y} vul dir multiplitgar cun sia valur inversa {r}: {eq}.',
    'frac.div.feedback.dividend-inverted': 'Ins volva mo il divisur. {x} resta sco ch’el è: {eq}.',
    'frac.div.feedback.mixed-separately':
      'Entirs e fracziuns na pon ins betg divider separadamain. Scriva l’emprim ils dumbers maschadads sco fracziuns nunpropras: {eq}.',
    'frac.div.feedback.makes-smaller':
      '{y} è main che 1 e cabe dapli ch’ina giada en 1. Pia è il resultat dapli che {x}.',
  },
}
