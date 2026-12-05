/**
 * Messages of the topic frac.basics (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'frac.parts.lesson.explain':
      'Vier Kinder teilen eine Wähe gerecht. Jedes bekommt eines von vier gleich grossen Stücken: {u}, ein Viertel. Drei Stücke sind drei Viertel: {f}. Der Nenner unten sagt, in wie viele gleich grosse Stücke das Ganze geteilt ist. Der Zähler oben sagt, wie viele Stücke du nimmst.',
    'frac.parts.lesson.equal':
      'Ist das gefärbte Stück {f}? Nein: Die drei Stücke sind nicht gleich gross. Das grosse Stück ist eine Hälfte, die zwei kleinen sind Viertel. Schneide die Hälfte in zwei Viertel. Jetzt sind es vier gleich grosse Stücke, und gefärbt ist {g}.',
    'frac.of-quantity.lesson.explain':
      '{f} von 20 Franken: Teile die 20 Franken zuerst in 4 gleiche Teile: {share}. Ein Viertel sind 5 Franken. Drei Viertel sind drei solche Teile: {part}. Also sind {f} von 20 Franken 15 Franken.',
    'frac.number-line.lesson.explain':
      'Zwischen 0 und 1 ist der Zahlenstrahl in 4 gleiche Abschnitte geteilt. Jeder Abschnitt ist {u}. Drei Abschnitte nach 0 liegt {f}. Nach der 1 zählst du weiter: Fünf Abschnitte sind {g}, ein Ganzes und ein Viertel.',
    'frac.mixed.lesson.explain':
      '{f} sind 13 Fünftel. 5 Fünftel sind ein Ganzes, 10 Fünftel sind zwei Ganze. Es bleiben 3 Fünftel: {eq}. Rückwärts: 2 Ganze sind 10 Fünftel, mit 3 Fünfteln mehr sind es 13 Fünftel.',
    'frac.basics.summary.parts': 'Bruchteile',
    'frac.basics.summary.parts-rule':
      'Der Nenner (unten) sagt, in wie viele gleich grosse Teile das Ganze geteilt ist. Der Zähler (oben) sagt, wie viele Teile du nimmst.',
    'frac.basics.summary.parts-picture': '{f}: 3 von 4 gleich grossen Teilen sind gefärbt.',
    'frac.basics.summary.equal':
      'Die Teile müssen gleich gross sein. Sind sie es nicht, schneidest du sie zuerst gleich gross: Eine Hälfte sind zwei Viertel, {eq}.',
    'frac.basics.summary.amount': 'Bruchteil einer Grösse',
    'frac.basics.summary.amount-rule': 'Durch den Nenner teilen, dann mal den Zähler.',
    'frac.basics.summary.of': 'von',
    'frac.basics.summary.line': 'Brüche auf dem Zahlenstrahl',
    'frac.basics.summary.line-picture':
      'Von 0 bis 1 sind es 4 gleiche Abschnitte, jeder ist {u}. Drei Abschnitte nach 0 liegt {f}. Nach der 1 zählst du weiter.',
    'frac.basics.summary.mixed': 'Gemischte Zahlen',
    'frac.basics.summary.mixed-rule':
      'Einen Bruch grösser als 1 kannst du als gemischte Zahl schreiben: zuerst die Ganzen, dann der Rest. 5 Fünftel sind ein Ganzes.',
    'frac.basics.word.fraction': 'Bruch',
    'frac.basics.word.fraction.meaning':
      'Ein Teil eines Ganzen, geschrieben mit Zähler und Nenner.',
    'frac.basics.word.numerator': 'Zähler',
    'frac.basics.word.numerator.meaning': 'Die Zahl oben: wie viele Teile du nimmst.',
    'frac.basics.word.denominator': 'Nenner',
    'frac.basics.word.denominator.meaning':
      'Die Zahl unten: in wie viele gleich grosse Teile das Ganze geteilt ist.',
    'frac.basics.word.unit-fraction': 'Stammbruch',
    'frac.basics.word.unit-fraction.meaning':
      'Ein Bruch mit dem Zähler 1, zum Beispiel ein Viertel.',
    'frac.basics.word.whole': 'das Ganze',
    'frac.basics.word.whole.meaning':
      'Alles, was geteilt wird: eine Wähe, die Strecke von 0 bis 1, ein Betrag.',
    'frac.basics.word.number-line': 'Zahlenstrahl',
    'frac.basics.word.number-line.meaning': 'Eine Linie, auf der jede Zahl ihren Platz hat.',
    'frac.basics.word.improper': 'unechter Bruch',
    'frac.basics.word.improper.meaning':
      'Ein Bruch, dessen Zähler grösser ist als der Nenner. Er ist grösser als 1.',
    'frac.basics.word.mixed': 'gemischte Zahl',
    'frac.basics.word.mixed.meaning':
      'Ganze und ein Bruch zusammen, zum Beispiel zwei Ganze und drei Fünftel.',
    'frac.basics.use.everyday': 'Im Alltag',
    'frac.basics.use.clock':
      '«Viertel nach sieben», «in einer Dreiviertelstunde»: Zeiten sind oft Bruchteile einer Stunde. Eine Stunde hat 60 Minuten, also sind {q} h 15 Minuten und {tq} h 45 Minuten.',
    'frac.basics.use.clock.slider': 'Viertelstunden',
    'frac.basics.use.clock.minutes': 'Minuten',
    'frac.basics.use.half-price':
      'Mit einem Halbpreis-Abo kostet ein Zugbillett {h} des vollen Preises. Ein Billett für 48 Franken kostet dann 24 Franken.',
    'frac.basics.use.half-price.slider': 'Voller Preis (Fr.)',
    'frac.basics.use.half-price.half': 'Mit Halbpreis-Abo',
    'frac.basics.use.kitchen':
      'Rezepte nennen oft Bruchteile: {h} l Milch sind 5 dl, {q} kg Butter sind 250 g.',
    'frac.basics.use.kitchen.slider': 'Viertelkilo Butter',
    'frac.basics.use.kitchen.grams': 'Gramm',
    'frac.basics.use.cake.who': 'Bäckerin-Konditorin-Confiseurin EFZ',
    'frac.basics.use.cake':
      'Eine runde Torte wird mit einem Tortenteiler in 16 gleiche Stücke geteilt. Für eine Bestellung von {f} der Torte zählt die Konditorin 12 Stücke ab.',
    'frac.basics.use.cake.slider': 'Stücke pro Torte',
    'frac.basics.use.cake.part': '{f} der Torte (Stücke)',
    'frac.basics.use.thread.who': 'Sanitärinstallateur EFZ',
    'frac.basics.use.thread':
      'Rohrgewinde werden in Zoll angegeben, oft als Bruch: {h} Zoll, {tq} Zoll, 1 Zoll. Beim Bestellen von Fittings ordnet der Sanitärinstallateur die Grössen: {h} Zoll ist kleiner als {tq} Zoll.',

    'frac.parts.prompt.name': 'Welcher Bruchteil der Figur ist gefärbt?',
    'frac.parts.prompt.yesno': 'Ist {claim} der Figur gefärbt?',
    'frac.parts.option.yes': 'Ja',
    'frac.parts.option.no': 'Nein',
    'frac.parts.step.equal': 'Die Figur hat {b} gleich grosse Teile. Das ist der Nenner.',
    'frac.parts.step.unequal':
      'Die Teile sind nicht gleich gross. So darfst du sie noch nicht zählen.',
    'frac.parts.step.recut':
      'Schneide die grossen Teile in Stücke, so gross wie das kleinste. Jetzt hat die Figur {b} gleich grosse Teile.',
    'frac.parts.step.count':
      '{a, plural, one {# Teil ist gefärbt} other {# Teile sind gefärbt}}. Das ist der Zähler.',
    'frac.parts.step.result': 'Gefärbt ist {f} der Figur.',
    'frac.parts.step.whole': 'Alle Teile sind gefärbt: {eq}, die ganze Figur.',
    'frac.parts.step.same': '{f} kannst du kürzen. Es ist gleich viel wie {g}.',
    'frac.parts.step.no': 'Gefärbt ist {f}, nicht {claim}. Die Antwort ist Nein.',
    'frac.parts.step.yes': 'Das ist genau der Bruch in der Frage. Die Antwort ist Ja.',
    'frac.parts.step.yes-same': '{f} ist gleich viel wie {claim}. Die Antwort ist Ja.',
    'frac.parts.hint.count': 'Zähle zuerst alle Teile, dann die gefärbten.',
    'frac.parts.hint.shaded': 'Es sind {b} Teile, also ist der Nenner {b}. Wie viele sind gefärbt?',
    'frac.parts.hint.compare':
      'Der Nenner zählt alle Teile, gefärbte und weisse. Vergleiche dann mit {claim}.',
    'frac.parts.hint.equal': 'Schau genau: Sind alle Teile gleich gross?',
    'frac.parts.hint.recut':
      'Schneide die grossen Teile in Stücke, so gross wie das kleinste. Zähle dann neu.',
    'frac.parts.feedback.part-to-part':
      'Du hast die gefärbten mit den weissen Teilen verglichen. Der Nenner zählt alle {b} Teile.',
    'frac.parts.feedback.swapped':
      'Zähler und Nenner sind vertauscht. Unten steht, in wie viele Teile das Ganze geteilt ist, oben, wie viele davon gefärbt sind.',
    'frac.parts.feedback.unequal-parts':
      'Die Teile sind nicht gleich gross, darum darfst du sie nicht einfach zählen. Schneide sie zuerst in gleich grosse Teile.',

    'frac.of-quantity.q': `{u, select, chf {{v} Franken} none {{v}} children {{v, plural, one {# Kind} other {# Kinder}}} pieces {{v, plural, one {# Stück} other {# Stücke}}} marbles {{v, plural, one {# Murmel} other {# Murmeln}}} other {{v}${NBSP}{u}}}`,
    'frac.of-quantity.q.spoken':
      '{u, select, chf {{v} Franken} none {{v}} children {{v, plural, one {# Kind} other {# Kinder}}} pieces {{v, plural, one {# Stück} other {# Stücke}}} marbles {{v, plural, one {# Murmel} other {# Murmeln}}} min {{v, plural, one {# Minute} other {# Minuten}}} h {{v, plural, one {# Stunde} other {# Stunden}}} km {{v} Kilometer} m {{v} Meter} cm {{v} Zentimeter} l {{v} Liter} dl {{v} Deziliter} ml {{v} Milliliter} kg {{v} Kilogramm} g {{v} Gramm} other {{v} {u}}}',
    'frac.of-quantity.qf': `{f}${NBSP}{u}`,
    'frac.of-quantity.qf.spoken':
      '{f} {u, select, h {Stunde} km {Kilometer} m {Meter} l {Liter} kg {Kilogramm} other {{u}}}',
    'frac.of-quantity.label': '{u, select, chf {{v} Fr.} other {{v}}}',
    'frac.of-quantity.after-chf': 'Fr.',
    'frac.of-quantity.prompt.bare': 'Wie viel sind {f} von {whole}?',
    'frac.of-quantity.prompt.convert':
      'Wie viele {to, select, min {Minuten} m {Meter} cm {Zentimeter} dl {Deziliter} ml {Milliliter} g {Gramm} other {{to}}} sind {qf}?',
    'frac.of-quantity.prompt.whole-chf':
      '{f} eines Betrags sind {part}. Wie viele Franken ist der ganze Betrag?',
    'frac.of-quantity.prompt.whole-none': '{f} einer Zahl sind {part}. Wie heisst die Zahl?',
    'frac.of-quantity.prompt.pocket':
      '{name} bekommt im Monat {whole} Taschengeld und spart {f} davon. Wie viele Franken spart {gender, select, f {sie} other {er}}?',
    'frac.of-quantity.prompt.class':
      'In der Klasse von {name} sind {whole}. {f} der Kinder kommen mit dem Velo zur Schule. Wie viele Kinder sind das?',
    'frac.of-quantity.prompt.hike':
      'Die Wanderung von {name} ist {whole} lang. Nach {f} der Strecke gibt es eine Pause. Wie viele Kilometer sind es bis zur Pause?',
    'frac.of-quantity.prompt.cake':
      '{name} schneidet einen Kuchen in {whole}. Am Fest werden {f} des Kuchens gegessen. Wie viele Stücke sind das?',
    'frac.of-quantity.prompt.marbles':
      '{name} hat {whole} und verschenkt {f} davon. Wie viele Murmeln verschenkt {gender, select, f {sie} other {er}}?',
    'frac.of-quantity.step.unit': 'Rechne in der kleineren Einheit: {one} sind {whole}.',
    'frac.of-quantity.step.share':
      'Teile {whole} in {b} gleiche Teile: {eq}. Jeder Teil ist {u} des Ganzen.',
    'frac.of-quantity.step.times': '{f} sind {a} solche Teile: {eq}.',
    'frac.of-quantity.step.result': '{f} von {whole} sind {part}.',
    'frac.of-quantity.step.check':
      'Kontrolle: {part} sind weniger als {whole}. Das passt, denn ein Bruch kleiner als 1 nimmt nur einen Teil vom Ganzen.',
    'frac.of-quantity.step.convert': 'Also sind {lhs} genau {rhs}.',
    'frac.of-quantity.step.part-share': '{f} sind {a} gleiche Teile. Ein Teil ist: {eq}.',
    'frac.of-quantity.step.whole-times': 'Das Ganze hat {b} solche Teile: {eq}.',
    'frac.of-quantity.step.whole-result': 'Das Ganze ist {whole}.',
    'frac.of-quantity.hint.unit': 'Rechne in der kleineren Einheit: {one} sind {whole}.',
    'frac.of-quantity.hint.share': 'Teile {whole} zuerst in {b} gleiche Teile.',
    'frac.of-quantity.hint.times': 'Ein Teil ist {share}. Du brauchst {a} solche Teile.',
    'frac.of-quantity.hint.which': 'Rechne {expr}.',
    'frac.of-quantity.hint.part-share': '{f} sind {a} gleiche Teile. Wie gross ist ein Teil?',
    'frac.of-quantity.hint.whole': 'Das Ganze besteht aus {b} solchen Teilen.',
    'frac.of-quantity.feedback.divide-only':
      'Du hast nur einen Teil berechnet, also {u}. Du brauchst aber {a} solche Teile: Multipliziere noch mit {a}.',
    'frac.of-quantity.feedback.divide-only-whole':
      'Du hast nur einen Teil berechnet, also {u}. Das Ganze hat {b} solche Teile: Multipliziere noch mit {b}.',
    'frac.of-quantity.feedback.roles-swapped':
      'Bei {f} sagt der Nenner, in wie viele Teile du {whole} teilst. Der Zähler sagt, wie viele Teile du nimmst.',
    'frac.of-quantity.feedback.hour-as-100': 'Eine Stunde hat 60 Minuten, nicht 100.',

    'frac.number-line.prompt.read': 'Welcher Bruch gehört zum Punkt mit dem Fragezeichen?',
    'frac.number-line.prompt.choose': 'Welcher Punkt zeigt {f}?',
    'frac.number-line.step.steps':
      'Von 0 bis 1 ist die Strecke in {b} gleiche Abschnitte geteilt. Jeder Abschnitt ist {u}.',
    'frac.number-line.step.past-one':
      'Nach {b} Abschnitten bist du bei 1: {eq}. Dann zählst du weiter.',
    'frac.number-line.step.point':
      'Bis zum Punkt {a, plural, one {ist es # Abschnitt} other {sind es # Abschnitte}}. Der Punkt liegt bei {f}.',
    'frac.number-line.step.count-to':
      '{f} heisst: {a, plural, one {# Abschnitt} other {# Abschnitte}} von 0 aus.',
    'frac.number-line.step.chosen': 'Punkt {p} liegt bei {f}.',
    'frac.number-line.step.same': '{f} kannst du kürzen. Es ist gleich viel wie {g}.',
    'frac.number-line.hint.spaces':
      'Zähle die Abschnitte zwischen den Strichen, nicht die Striche.',
    'frac.number-line.hint.step':
      'Jeder Abschnitt ist {u}. Zähle die Abschnitte von 0 bis zum Punkt.',
    'frac.number-line.hint.count':
      'Von 0 bis 1 sind es {b} Abschnitte. Zähle {a, plural, one {# Abschnitt} other {# Abschnitte}} von 0 aus.',
    'frac.number-line.feedback.count-ticks':
      'Du hast die Striche gezählt. Zähle die Abschnitte: Von 0 bis 1 sind es {b}.',
    'frac.number-line.feedback.whole-line':
      'Das Ganze ist die Strecke von 0 bis 1, nicht die ganze Linie. Von 0 bis 1 sind es {b} Abschnitte.',
    'frac.number-line.feedback.whole-ignored':
      'Der Punkt liegt hinter der 1. Zähle die {b} Abschnitte bis zur 1 mit.',

    'frac.mixed.prompt.to-mixed': 'Schreibe {f} als gemischte Zahl.',
    'frac.mixed.prompt.to-improper': 'Schreibe {m} als unechten Bruch.',
    'frac.mixed.prompt.to-whole': 'Welche ganze Zahl ist {f}?',
    'frac.mixed.prompt.check': '{name} schreibt: {eq}. Was stimmt?',
    'frac.mixed.option.right': 'Das stimmt, und es ist fertig.',
    'frac.mixed.option.not-done': 'Gleich viel, aber nicht fertig: In {rest} stecken noch Ganze.',
    'frac.mixed.option.wrong': 'Falsch: Die beiden Zahlen sind nicht gleich gross.',
    'frac.mixed.step.whole': '{b} Teile sind ein Ganzes: {eq}.',
    'frac.mixed.step.divide': 'Wie viele Ganze stecken in {f}? {eq}, Rest {r}.',
    'frac.mixed.step.to-mixed': '{q, plural, one {# Ganzes} other {# Ganze}} und {rest}: {eq}.',
    'frac.mixed.step.wholes-to-parts':
      '{q, plural, one {# Ganzes sind} other {# Ganze sind}} {qb} Teile: {eq}.',
    'frac.mixed.step.add-rest': 'Dazu kommt {rest}: {eq}.',
    'frac.mixed.step.to-whole': '{eq}, ohne Rest. Also ist {result}.',
    'frac.mixed.step.still-more': 'In {rest} stecken noch Ganze: {eq}.',
    'frac.mixed.step.done':
      'Fertig ist eine gemischte Zahl erst, wenn der Bruch kleiner als 1 ist: {eq}. {name} ist also noch nicht fertig.',
    'frac.mixed.step.answer': 'Richtig ist: {option}',
    'frac.mixed.hint.wholes': '{b} Teile sind ein Ganzes: {eq}.',
    'frac.mixed.hint.divide': 'Rechne {expr}. Der Rest sind die Teile, die übrig bleiben.',
    'frac.mixed.hint.divide-whole': 'Wie viele Ganze sind es? Rechne {expr}.',
    'frac.mixed.hint.parts': 'Ein Ganzes hat {b} Teile.',
    'frac.mixed.hint.count':
      'Wie viele Teile sind {q, plural, one {# Ganzes} other {# Ganze}}? Zähle dann {rest} dazu.',
    'frac.mixed.hint.check': 'Ist {rest} kleiner als 1?',
    'frac.mixed.feedback.whole-added-to-num':
      'Du hast jedes Ganze als einen Teil gezählt. Ein Ganzes hat aber {b} Teile: {eq}.',
    'frac.mixed.feedback.whole-times-num':
      'Eine gemischte Zahl ist eine Summe: {eq}. Rechne die Ganzen in Teile um und zähle den Bruch dazu.',
    'frac.mixed.feedback.one-whole-only':
      'In {rest} stecken noch Ganze. Nimm alle Ganzen heraus, bis der Bruch kleiner als 1 ist.',
  },
  'fr-CH': {
    'frac.parts.lesson.explain': `Quatre enfants partagent équitablement une tarte. Chacun reçoit une des quatre parts de même taille${NBSP}: {u}, un quart. Trois parts font trois quarts${NBSP}: {f}. Le dénominateur, en bas, dit en combien de parts égales le tout est partagé. Le numérateur, en haut, dit combien de parts tu prends.`,
    'frac.parts.lesson.equal': `Est-ce que la part coloriée est {f}${NNBSP}? Non${NBSP}: les trois parts n’ont pas la même taille. La grande part est une moitié, les deux petites sont des quarts. Coupe la moitié en deux quarts. Il y a maintenant quatre parts égales, et {g} est colorié.`,
    'frac.of-quantity.lesson.explain': `{f} de 20 francs${NBSP}: partage d’abord les 20 francs en 4 parts égales${NBSP}: {share}. Un quart, ce sont 5 francs. Trois quarts, ce sont trois de ces parts${NBSP}: {part}. Donc {f} de 20 francs font 15 francs.`,
    'frac.number-line.lesson.explain': `Entre 0 et 1, la droite graduée est partagée en 4 intervalles égaux. Chaque intervalle vaut {u}. Trois intervalles après 0, on trouve {f}. Après 1, tu continues à compter${NBSP}: cinq intervalles font {g}, un entier et un quart.`,
    'frac.mixed.lesson.explain': `{f}, ce sont 13 cinquièmes. 5 cinquièmes font un entier, 10 cinquièmes font deux entiers. Il reste 3 cinquièmes${NBSP}: {eq}. Dans l’autre sens${NBSP}: 2 entiers font 10 cinquièmes, et avec 3 cinquièmes de plus, cela fait 13 cinquièmes.`,
    'frac.basics.summary.parts': 'Parts d’un tout',
    'frac.basics.summary.parts-rule':
      'Le dénominateur (en bas) dit en combien de parts égales le tout est partagé. Le numérateur (en haut) dit combien de parts tu prends.',
    'frac.basics.summary.parts-picture': `{f}${NBSP}: 3 des 4 parts égales sont coloriées.`,
    'frac.basics.summary.equal': `Les parts doivent avoir la même taille. Sinon, coupe-les d’abord en parts égales${NBSP}: une moitié, ce sont deux quarts, {eq}.`,
    'frac.basics.summary.amount': 'Fraction d’une quantité',
    'frac.basics.summary.amount-rule':
      'Divise par le dénominateur, puis multiplie par le numérateur.',
    'frac.basics.summary.of': 'de',
    'frac.basics.summary.line': 'Les fractions sur la droite graduée',
    'frac.basics.summary.line-picture':
      'De 0 à 1, il y a 4 intervalles égaux, chacun vaut {u}. Trois intervalles après 0, on trouve {f}. Après 1, on continue à compter.',
    'frac.basics.summary.mixed': 'Nombres mixtes',
    'frac.basics.summary.mixed-rule': `Une fraction plus grande que 1 peut s’écrire comme nombre mixte${NBSP}: d’abord les entiers, puis le reste. 5 cinquièmes font un entier.`,
    'frac.basics.word.fraction': 'fraction',
    'frac.basics.word.fraction.meaning':
      'Une partie d’un tout, écrite avec un numérateur et un dénominateur.',
    'frac.basics.word.numerator': 'numérateur',
    'frac.basics.word.numerator.meaning': `Le nombre du haut${NBSP}: combien de parts tu prends.`,
    'frac.basics.word.denominator': 'dénominateur',
    'frac.basics.word.denominator.meaning': `Le nombre du bas${NBSP}: en combien de parts égales le tout est partagé.`,
    'frac.basics.word.unit-fraction': 'fraction unitaire',
    'frac.basics.word.unit-fraction.meaning': 'Une fraction de numérateur 1, par exemple un quart.',
    'frac.basics.word.whole': 'le tout',
    'frac.basics.word.whole.meaning': `Ce qu’on partage${NBSP}: une tarte, le segment de 0 à 1, un montant.`,
    'frac.basics.word.number-line': 'droite graduée',
    'frac.basics.word.number-line.meaning': 'Une droite sur laquelle chaque nombre a sa place.',
    'frac.basics.word.improper': 'fraction impropre',
    'frac.basics.word.improper.meaning':
      'Une fraction dont le numérateur est plus grand que le dénominateur. Elle est plus grande que 1.',
    'frac.basics.word.mixed': 'nombre mixte',
    'frac.basics.word.mixed.meaning':
      'Des entiers et une fraction ensemble, par exemple deux entiers et trois cinquièmes.',
    'frac.basics.use.everyday': 'Au quotidien',
    'frac.basics.use.clock': `«${NNBSP}Sept heures et quart${NNBSP}», «${NNBSP}dans trois quarts d’heure${NNBSP}»${NBSP}: les durées sont souvent des fractions d’heure. Une heure a 60 minutes, donc {q} h font 15 minutes et {tq} h font 45 minutes.`,
    'frac.basics.use.clock.slider': 'Quarts d’heure',
    'frac.basics.use.clock.minutes': 'Minutes',
    'frac.basics.use.half-price':
      'Avec un abonnement demi-tarif, un billet de train coûte {h} du prix plein. Un billet à 48 francs coûte alors 24 francs.',
    'frac.basics.use.half-price.slider': 'Prix plein (fr.)',
    'frac.basics.use.half-price.half': 'Avec le demi-tarif',
    'frac.basics.use.kitchen': `Les recettes indiquent souvent des fractions${NBSP}: {h} l de lait, ce sont 5 dl, et {q} kg de beurre, ce sont 250 g.`,
    'frac.basics.use.kitchen.slider': 'Quarts de kilo de beurre',
    'frac.basics.use.kitchen.grams': 'Grammes',
    'frac.basics.use.cake.who': 'Boulangère-pâtissière-confiseuse CFC',
    'frac.basics.use.cake':
      'Une tarte ronde est partagée en 16 parts égales avec un diviseur à gâteau. Pour une commande de {f} de la tarte, la pâtissière compte 12 parts.',
    'frac.basics.use.cake.slider': 'Parts par tarte',
    'frac.basics.use.cake.part': '{f} de la tarte (parts)',
    'frac.basics.use.thread.who': 'Installateur sanitaire CFC',
    'frac.basics.use.thread': `Les filetages des tuyaux sont indiqués en pouces, souvent sous forme de fraction${NBSP}: {h} pouce, {tq} pouce, 1 pouce. En commandant des raccords, l’installateur sanitaire classe les tailles${NBSP}: {h} pouce est plus petit que {tq} pouce.`,

    'frac.parts.prompt.name': `Quelle fraction de la figure est coloriée${NNBSP}?`,
    'frac.parts.prompt.yesno': `Est-ce que {claim} de la figure est colorié${NNBSP}?`,
    'frac.parts.option.yes': 'Oui',
    'frac.parts.option.no': 'Non',
    'frac.parts.step.equal': 'La figure a {b} parts de même taille. C’est le dénominateur.',
    'frac.parts.step.unequal':
      'Les parts n’ont pas la même taille. Tu ne peux pas encore les compter ainsi.',
    'frac.parts.step.recut':
      'Coupe les grandes parts en morceaux de la taille de la plus petite. Maintenant, la figure a {b} parts de même taille.',
    'frac.parts.step.count':
      '{a, plural, one {# part est coloriée} other {# parts sont coloriées}}. C’est le numérateur.',
    'frac.parts.step.result': '{f} de la figure est colorié.',
    'frac.parts.step.whole': `Toutes les parts sont coloriées${NBSP}: {eq}, la figure entière.`,
    'frac.parts.step.same': 'Tu peux simplifier {f}. C’est autant que {g}.',
    'frac.parts.step.no': 'C’est {f} qui est colorié, pas {claim}. La réponse est non.',
    'frac.parts.step.yes': 'C’est exactement la fraction de la question. La réponse est oui.',
    'frac.parts.step.yes-same': '{f} est autant que {claim}. La réponse est oui.',
    'frac.parts.hint.count': 'Compte d’abord toutes les parts, puis les parts coloriées.',
    'frac.parts.hint.shaded': `Il y a {b} parts, donc le dénominateur est {b}. Combien sont coloriées${NNBSP}?`,
    'frac.parts.hint.compare':
      'Le dénominateur compte toutes les parts, coloriées et blanches. Compare ensuite avec {claim}.',
    'frac.parts.hint.equal': `Regarde bien${NBSP}: est-ce que toutes les parts ont la même taille${NNBSP}?`,
    'frac.parts.hint.recut':
      'Coupe les grandes parts en morceaux de la taille de la plus petite. Compte ensuite à nouveau.',
    'frac.parts.feedback.part-to-part':
      'Tu as comparé les parts coloriées aux parts blanches. Le dénominateur compte les {b} parts.',
    'frac.parts.feedback.swapped':
      'Le numérateur et le dénominateur sont inversés. En bas, on écrit en combien de parts le tout est partagé, en haut, combien sont coloriées.',
    'frac.parts.feedback.unequal-parts':
      'Les parts n’ont pas la même taille, tu ne peux donc pas simplement les compter. Coupe-les d’abord en parts égales.',

    'frac.of-quantity.q': `{u, select, chf {{v} francs} none {{v}} children {{v, plural, one {# enfant} other {# enfants}}} pieces {{v, plural, one {# part} other {# parts}}} marbles {{v, plural, one {# bille} other {# billes}}} other {{v}${NBSP}{u}}}`,
    'frac.of-quantity.q.spoken':
      '{u, select, chf {{v} francs} none {{v}} children {{v, plural, one {# enfant} other {# enfants}}} pieces {{v, plural, one {# part} other {# parts}}} marbles {{v, plural, one {# bille} other {# billes}}} min {{v, plural, one {# minute} other {# minutes}}} h {{v, plural, one {# heure} other {# heures}}} km {{v, plural, one {# kilomètre} other {# kilomètres}}} m {{v, plural, one {# mètre} other {# mètres}}} cm {{v, plural, one {# centimètre} other {# centimètres}}} l {{v, plural, one {# litre} other {# litres}}} dl {{v, plural, one {# décilitre} other {# décilitres}}} ml {{v, plural, one {# millilitre} other {# millilitres}}} kg {{v, plural, one {# kilogramme} other {# kilogrammes}}} g {{v, plural, one {# gramme} other {# grammes}}} other {{v} {u}}}',
    'frac.of-quantity.qf': `{f}${NBSP}{u}`,
    'frac.of-quantity.qf.spoken':
      '{f} {u, select, h {d’heure} km {de kilomètre} m {de mètre} l {de litre} kg {de kilogramme} other {{u}}}',
    'frac.of-quantity.label': '{u, select, chf {{v} fr.} other {{v}}}',
    'frac.of-quantity.after-chf': 'fr.',
    'frac.of-quantity.prompt.bare': `Combien font {f} de {whole}${NNBSP}?`,
    'frac.of-quantity.prompt.convert': `Combien de {to, select, min {minutes} m {mètres} cm {centimètres} dl {décilitres} ml {millilitres} g {grammes} other {{to}}} font {qf}${NNBSP}?`,
    'frac.of-quantity.prompt.whole-chf': `{f} d’un montant font {part}. Combien de francs fait le montant entier${NNBSP}?`,
    'frac.of-quantity.prompt.whole-none': `{f} d’un nombre font {part}. Quel est ce nombre${NNBSP}?`,
    'frac.of-quantity.prompt.pocket': `{name} reçoit {whole} d’argent de poche par mois et en économise {f}. Combien de francs {gender, select, f {économise-t-elle} other {économise-t-il}}${NNBSP}?`,
    'frac.of-quantity.prompt.class': `Dans la classe de {name}, il y a {whole}. {f} des enfants viennent à l’école à vélo. Combien d’enfants cela fait-il${NNBSP}?`,
    'frac.of-quantity.prompt.hike': `La randonnée de {name} fait {whole}. Après {f} du parcours, il y a une pause. Combien de kilomètres y a-t-il jusqu’à la pause${NNBSP}?`,
    'frac.of-quantity.prompt.cake': `{name} coupe un gâteau en {whole}. À la fête, on mange {f} du gâteau. Combien de parts cela fait-il${NNBSP}?`,
    'frac.of-quantity.prompt.marbles': `{name} a {whole} et en donne {f}. Combien de billes {gender, select, f {donne-t-elle} other {donne-t-il}}${NNBSP}?`,
    'frac.of-quantity.step.unit': `Calcule dans la plus petite unité${NBSP}: {one}, ce sont {whole}.`,
    'frac.of-quantity.step.share': `Partage {whole} en {b} parts égales${NBSP}: {eq}. Chaque part est {u} du tout.`,
    'frac.of-quantity.step.times': `{f}, ce sont {a} de ces parts${NBSP}: {eq}.`,
    'frac.of-quantity.step.result': '{f} de {whole} font {part}.',
    'frac.of-quantity.step.check': `Contrôle${NBSP}: {part}, c’est moins que {whole}. C’est logique, car une fraction plus petite que 1 ne prend qu’une partie du tout.`,
    'frac.of-quantity.step.convert': '{lhs} font donc exactement {rhs}.',
    'frac.of-quantity.step.part-share': `{f}, ce sont {a} parts égales. Une part vaut${NBSP}: {eq}.`,
    'frac.of-quantity.step.whole-times': `Le tout a {b} de ces parts${NBSP}: {eq}.`,
    'frac.of-quantity.step.whole-result': 'Le tout vaut {whole}.',
    'frac.of-quantity.hint.unit': `Calcule dans la plus petite unité${NBSP}: {one}, ce sont {whole}.`,
    'frac.of-quantity.hint.share': 'Partage d’abord {whole} en {b} parts égales.',
    'frac.of-quantity.hint.times': 'Une part vaut {share}. Il te faut {a} de ces parts.',
    'frac.of-quantity.hint.which': 'Calcule {expr}.',
    'frac.of-quantity.hint.part-share': `{f}, ce sont {a} parts égales. Combien vaut une part${NNBSP}?`,
    'frac.of-quantity.hint.whole': 'Le tout est fait de {b} de ces parts.',
    'frac.of-quantity.feedback.divide-only': `Tu n’as calculé qu’une part, c’est-à-dire {u}. Mais il te faut {a} de ces parts${NBSP}: multiplie encore par {a}.`,
    'frac.of-quantity.feedback.divide-only-whole': `Tu n’as calculé qu’une part, c’est-à-dire {u}. Le tout a {b} de ces parts${NBSP}: multiplie encore par {b}.`,
    'frac.of-quantity.feedback.roles-swapped':
      'Dans {f}, le dénominateur dit en combien de parts tu partages {whole}. Le numérateur dit combien de parts tu prends.',
    'frac.of-quantity.feedback.hour-as-100': 'Une heure a 60 minutes, pas 100.',

    'frac.number-line.prompt.read': `Quelle fraction correspond au point marqué d’un point d’interrogation${NNBSP}?`,
    'frac.number-line.prompt.choose': `Quel point montre {f}${NNBSP}?`,
    'frac.number-line.step.steps':
      'De 0 à 1, la droite est partagée en {b} intervalles égaux. Chaque intervalle vaut {u}.',
    'frac.number-line.step.past-one': `Après {b} intervalles, tu es à 1${NBSP}: {eq}. Ensuite, tu continues à compter.`,
    'frac.number-line.step.point':
      'Jusqu’au point, il y a {a, plural, one {# intervalle} other {# intervalles}}. Le point est à {f}.',
    'frac.number-line.step.count-to': `{f} veut dire${NBSP}: {a, plural, one {# intervalle} other {# intervalles}} à partir de 0.`,
    'frac.number-line.step.chosen': 'Le point {p} est à {f}.',
    'frac.number-line.step.same': 'Tu peux simplifier {f}. C’est autant que {g}.',
    'frac.number-line.hint.spaces': 'Compte les intervalles entre les traits, pas les traits.',
    'frac.number-line.hint.step':
      'Chaque intervalle vaut {u}. Compte les intervalles de 0 jusqu’au point.',
    'frac.number-line.hint.count':
      'De 0 à 1, il y a {b} intervalles. Compte {a, plural, one {# intervalle} other {# intervalles}} à partir de 0.',
    'frac.number-line.feedback.count-ticks': `Tu as compté les traits. Compte les intervalles${NBSP}: de 0 à 1, il y en a {b}.`,
    'frac.number-line.feedback.whole-line':
      'Le tout, c’est le segment de 0 à 1, pas toute la droite. De 0 à 1, il y a {b} intervalles.',
    'frac.number-line.feedback.whole-ignored':
      'Le point est après 1. Compte aussi les {b} intervalles jusqu’à 1.',

    'frac.mixed.prompt.to-mixed': 'Écris {f} sous forme de nombre mixte.',
    'frac.mixed.prompt.to-improper': 'Écris {m} sous forme de fraction impropre.',
    'frac.mixed.prompt.to-whole': `Quel nombre entier est égal à {f}${NNBSP}?`,
    'frac.mixed.prompt.check': `{name} écrit${NBSP}: {eq}. Qu’est-ce qui est juste${NNBSP}?`,
    'frac.mixed.option.right': 'C’est juste, et c’est terminé.',
    'frac.mixed.option.not-done': `C’est la même valeur, mais ce n’est pas terminé${NBSP}: {rest} contient encore des entiers.`,
    'frac.mixed.option.wrong': `C’est faux${NBSP}: les deux nombres ne sont pas égaux.`,
    'frac.mixed.step.whole': `{b} parts font un entier${NBSP}: {eq}.`,
    'frac.mixed.step.divide': `Combien d’entiers y a-t-il dans {f}${NNBSP}? {eq}, reste {r}.`,
    'frac.mixed.step.to-mixed': `{q, plural, one {# entier} other {# entiers}} et {rest}${NBSP}: {eq}.`,
    'frac.mixed.step.wholes-to-parts': `{q, plural, one {# entier, c’est} other {# entiers, ce sont}} {qb} parts${NBSP}: {eq}.`,
    'frac.mixed.step.add-rest': `On ajoute {rest}${NBSP}: {eq}.`,
    'frac.mixed.step.to-whole': '{eq}, sans reste. Donc {result}.',
    'frac.mixed.step.still-more': `{rest} contient encore des entiers${NBSP}: {eq}.`,
    'frac.mixed.step.done': `Un nombre mixte n’est terminé que si la fraction est plus petite que 1${NBSP}: {eq}. {name} n’a donc pas encore terminé.`,
    'frac.mixed.step.answer': `La bonne réponse${NBSP}: {option}`,
    'frac.mixed.hint.wholes': `{b} parts font un entier${NBSP}: {eq}.`,
    'frac.mixed.hint.divide': 'Calcule {expr}. Le reste, ce sont les parts qui restent.',
    'frac.mixed.hint.divide-whole': `Combien d’entiers est-ce${NNBSP}? Calcule {expr}.`,
    'frac.mixed.hint.parts': 'Un entier a {b} parts.',
    'frac.mixed.hint.count': `Combien de parts font {q, plural, one {# entier} other {# entiers}}${NNBSP}? Ajoute ensuite {rest}.`,
    'frac.mixed.hint.check': `Est-ce que {rest} est plus petit que 1${NNBSP}?`,
    'frac.mixed.feedback.whole-added-to-num': `Tu as compté chaque entier comme une seule part. Mais un entier a {b} parts${NBSP}: {eq}.`,
    'frac.mixed.feedback.whole-times-num': `Un nombre mixte est une somme${NBSP}: {eq}. Transforme les entiers en parts et ajoute la fraction.`,
    'frac.mixed.feedback.one-whole-only':
      '{rest} contient encore des entiers. Sors tous les entiers, jusqu’à ce que la fraction soit plus petite que 1.',
  },
  'it-CH': {
    'frac.parts.lesson.explain':
      'Quattro bambini si dividono una torta in modo equo. Ognuno riceve una delle quattro parti uguali: {u}, un quarto. Tre parti sono tre quarti: {f}. Il denominatore, sotto, dice in quante parti uguali è diviso l’intero. Il numeratore, sopra, dice quante parti prendi.',
    'frac.parts.lesson.equal':
      'La parte colorata è {f}? No: le tre parti non sono uguali. La parte grande è una metà, le due piccole sono quarti. Taglia la metà in due quarti. Ora ci sono quattro parti uguali, ed è colorato {g}.',
    'frac.of-quantity.lesson.explain':
      '{f} di 20 franchi: dividi prima i 20 franchi in 4 parti uguali: {share}. Un quarto sono 5 franchi. Tre quarti sono tre di queste parti: {part}. Quindi {f} di 20 franchi fanno 15 franchi.',
    'frac.number-line.lesson.explain':
      'Tra 0 e 1 la retta numerica è divisa in 4 intervalli uguali. Ogni intervallo vale {u}. Tre intervalli dopo lo 0 si trova {f}. Dopo l’1 continui a contare: cinque intervalli sono {g}, un intero e un quarto.',
    'frac.mixed.lesson.explain':
      '{f} sono 13 quinti. 5 quinti fanno un intero, 10 quinti fanno due interi. Restano 3 quinti: {eq}. Al contrario: 2 interi sono 10 quinti, e con 3 quinti in più sono 13 quinti.',
    'frac.basics.summary.parts': 'Parti di un intero',
    'frac.basics.summary.parts-rule':
      'Il denominatore (sotto) dice in quante parti uguali è diviso l’intero. Il numeratore (sopra) dice quante parti prendi.',
    'frac.basics.summary.parts-picture': '{f}: 3 delle 4 parti uguali sono colorate.',
    'frac.basics.summary.equal':
      'Le parti devono essere uguali. Se non lo sono, tagliale prima in parti uguali: una metà sono due quarti, {eq}.',
    'frac.basics.summary.amount': 'Frazione di una quantità',
    'frac.basics.summary.amount-rule':
      'Dividi per il denominatore, poi moltiplica per il numeratore.',
    'frac.basics.summary.of': 'di',
    'frac.basics.summary.line': 'Le frazioni sulla retta numerica',
    'frac.basics.summary.line-picture':
      'Da 0 a 1 ci sono 4 intervalli uguali, ognuno vale {u}. Tre intervalli dopo lo 0 si trova {f}. Dopo l’1 si continua a contare.',
    'frac.basics.summary.mixed': 'Numeri misti',
    'frac.basics.summary.mixed-rule':
      'Una frazione maggiore di 1 si può scrivere come numero misto: prima gli interi, poi il resto. 5 quinti fanno un intero.',
    'frac.basics.word.fraction': 'frazione',
    'frac.basics.word.fraction.meaning':
      'Una parte di un intero, scritta con numeratore e denominatore.',
    'frac.basics.word.numerator': 'numeratore',
    'frac.basics.word.numerator.meaning': 'Il numero sopra: quante parti prendi.',
    'frac.basics.word.denominator': 'denominatore',
    'frac.basics.word.denominator.meaning':
      'Il numero sotto: in quante parti uguali è diviso l’intero.',
    'frac.basics.word.unit-fraction': 'frazione unitaria',
    'frac.basics.word.unit-fraction.meaning':
      'Una frazione con numeratore 1, per esempio un quarto.',
    'frac.basics.word.whole': 'l’intero',
    'frac.basics.word.whole.meaning':
      'Ciò che si divide: una torta, il segmento da 0 a 1, un importo.',
    'frac.basics.word.number-line': 'retta numerica',
    'frac.basics.word.number-line.meaning': 'Una retta su cui ogni numero ha il suo posto.',
    'frac.basics.word.improper': 'frazione impropria',
    'frac.basics.word.improper.meaning':
      'Una frazione con il numeratore maggiore del denominatore. È maggiore di 1.',
    'frac.basics.word.mixed': 'numero misto',
    'frac.basics.word.mixed.meaning':
      'Interi e una frazione insieme, per esempio due interi e tre quinti.',
    'frac.basics.use.everyday': 'Nella vita di tutti i giorni',
    'frac.basics.use.clock':
      '«Le sette e un quarto», «tra tre quarti d’ora»: i tempi sono spesso frazioni di un’ora. Un’ora ha 60 minuti, quindi {q} h sono 15 minuti e {tq} h sono 45 minuti.',
    'frac.basics.use.clock.slider': 'Quarti d’ora',
    'frac.basics.use.clock.minutes': 'Minuti',
    'frac.basics.use.half-price':
      'Con un abbonamento metà-prezzo, un biglietto del treno costa {h} del prezzo intero. Un biglietto da 48 franchi costa allora 24 franchi.',
    'frac.basics.use.half-price.slider': 'Prezzo intero (fr.)',
    'frac.basics.use.half-price.half': 'Con il metà-prezzo',
    'frac.basics.use.kitchen':
      'Le ricette indicano spesso frazioni: {h} l di latte sono 5 dl, {q} kg di burro sono 250 g.',
    'frac.basics.use.kitchen.slider': 'Quarti di chilo di burro',
    'frac.basics.use.kitchen.grams': 'Grammi',
    'frac.basics.use.cake.who': 'Panettiera-pasticciera-confettiera AFC',
    'frac.basics.use.cake':
      'Una torta rotonda viene divisa in 16 fette uguali con un segnaporzioni. Per un’ordinazione di {f} della torta, la pasticciera conta 12 fette.',
    'frac.basics.use.cake.slider': 'Fette per torta',
    'frac.basics.use.cake.part': '{f} della torta (fette)',
    'frac.basics.use.thread.who': 'Installatore sanitario AFC',
    'frac.basics.use.thread':
      'Le filettature dei tubi si indicano in pollici, spesso come frazione: {h} pollice, {tq} pollice, 1 pollice. Quando ordina i raccordi, l’installatore sanitario mette in ordine le misure: {h} pollice è più piccolo di {tq} pollice.',

    'frac.parts.prompt.name': 'Quale frazione della figura è colorata?',
    'frac.parts.prompt.yesno': 'È colorato {claim} della figura?',
    'frac.parts.option.yes': 'Sì',
    'frac.parts.option.no': 'No',
    'frac.parts.step.equal': 'La figura ha {b} parti uguali. È il denominatore.',
    'frac.parts.step.unequal': 'Le parti non sono uguali. Così non puoi ancora contarle.',
    'frac.parts.step.recut':
      'Taglia le parti grandi in pezzi grandi come la più piccola. Ora la figura ha {b} parti uguali.',
    'frac.parts.step.count':
      '{a, plural, one {# parte è colorata} other {# parti sono colorate}}. È il numeratore.',
    'frac.parts.step.result': 'È colorato {f} della figura.',
    'frac.parts.step.whole': 'Tutte le parti sono colorate: {eq}, la figura intera.',
    'frac.parts.step.same': 'Puoi semplificare {f}. È tanto quanto {g}.',
    'frac.parts.step.no': 'È colorato {f}, non {claim}. La risposta è no.',
    'frac.parts.step.yes': 'È proprio la frazione della domanda. La risposta è sì.',
    'frac.parts.step.yes-same': '{f} è tanto quanto {claim}. La risposta è sì.',
    'frac.parts.hint.count': 'Conta prima tutte le parti, poi quelle colorate.',
    'frac.parts.hint.shaded':
      'Ci sono {b} parti, quindi il denominatore è {b}. Quante sono colorate?',
    'frac.parts.hint.compare':
      'Il denominatore conta tutte le parti, colorate e bianche. Poi confronta con {claim}.',
    'frac.parts.hint.equal': 'Guarda bene: tutte le parti sono uguali?',
    'frac.parts.hint.recut':
      'Taglia le parti grandi in pezzi grandi come la più piccola. Poi conta di nuovo.',
    'frac.parts.feedback.part-to-part':
      'Hai confrontato le parti colorate con quelle bianche. Il denominatore conta tutte le {b} parti.',
    'frac.parts.feedback.swapped':
      'Numeratore e denominatore sono scambiati. Sotto si scrive in quante parti è diviso l’intero, sopra quante sono colorate.',
    'frac.parts.feedback.unequal-parts':
      'Le parti non sono uguali, quindi non puoi semplicemente contarle. Prima tagliale in parti uguali.',

    'frac.of-quantity.q': `{u, select, chf {{v} franchi} none {{v}} children {{v, plural, one {# bambino} other {# bambini}}} pieces {{v, plural, one {# fetta} other {# fette}}} marbles {{v, plural, one {# biglia} other {# biglie}}} other {{v}${NBSP}{u}}}`,
    'frac.of-quantity.q.spoken':
      '{u, select, chf {{v} franchi} none {{v}} children {{v, plural, one {# bambino} other {# bambini}}} pieces {{v, plural, one {# fetta} other {# fette}}} marbles {{v, plural, one {# biglia} other {# biglie}}} min {{v, plural, one {# minuto} other {# minuti}}} h {{v, plural, one {# ora} other {# ore}}} km {{v, plural, one {# chilometro} other {# chilometri}}} m {{v, plural, one {# metro} other {# metri}}} cm {{v, plural, one {# centimetro} other {# centimetri}}} l {{v, plural, one {# litro} other {# litri}}} dl {{v, plural, one {# decilitro} other {# decilitri}}} ml {{v, plural, one {# millilitro} other {# millilitri}}} kg {{v, plural, one {# chilogrammo} other {# chilogrammi}}} g {{v, plural, one {# grammo} other {# grammi}}} other {{v} {u}}}',
    'frac.of-quantity.qf': `{f}${NBSP}{u}`,
    'frac.of-quantity.qf.spoken':
      '{f} {u, select, h {d’ora} km {di chilometro} m {di metro} l {di litro} kg {di chilogrammo} other {{u}}}',
    'frac.of-quantity.label': '{u, select, chf {{v} fr.} other {{v}}}',
    'frac.of-quantity.after-chf': 'fr.',
    'frac.of-quantity.prompt.bare': 'Quanto fanno {f} di {whole}?',
    'frac.of-quantity.prompt.convert':
      'Quanti {to, select, min {minuti} m {metri} cm {centimetri} dl {decilitri} ml {millilitri} g {grammi} other {{to}}} sono {qf}?',
    'frac.of-quantity.prompt.whole-chf':
      '{f} di un importo fanno {part}. Quanti franchi è l’importo intero?',
    'frac.of-quantity.prompt.whole-none': '{f} di un numero fanno {part}. Qual è il numero?',
    'frac.of-quantity.prompt.pocket':
      '{name} riceve {whole} di paghetta al mese e ne risparmia {f}. Quanti franchi risparmia?',
    'frac.of-quantity.prompt.class':
      'Nella classe di {name} ci sono {whole}. {f} dei bambini vanno a scuola in bicicletta. Quanti bambini sono?',
    'frac.of-quantity.prompt.hike':
      'L’escursione di {name} è lunga {whole}. Dopo {f} del percorso c’è una pausa. Quanti chilometri ci sono fino alla pausa?',
    'frac.of-quantity.prompt.cake':
      '{name} taglia una torta in {whole}. Alla festa se ne mangiano {f}. Quante fette sono?',
    'frac.of-quantity.prompt.marbles': '{name} ha {whole} e ne regala {f}. Quante biglie regala?',
    'frac.of-quantity.step.unit': 'Calcola nell’unità più piccola: {one} sono {whole}.',
    'frac.of-quantity.step.share':
      'Dividi {whole} in {b} parti uguali: {eq}. Ogni parte è {u} dell’intero.',
    'frac.of-quantity.step.times': '{f} sono {a} di queste parti: {eq}.',
    'frac.of-quantity.step.result': '{f} di {whole} fanno {part}.',
    'frac.of-quantity.step.check':
      'Controllo: {part} sono meno di {whole}. Va bene, perché una frazione minore di 1 prende solo una parte dell’intero.',
    'frac.of-quantity.step.convert': 'Quindi {lhs} sono esattamente {rhs}.',
    'frac.of-quantity.step.part-share': '{f} sono {a} parti uguali. Una parte vale: {eq}.',
    'frac.of-quantity.step.whole-times': 'L’intero ha {b} di queste parti: {eq}.',
    'frac.of-quantity.step.whole-result': 'L’intero vale {whole}.',
    'frac.of-quantity.hint.unit': 'Calcola nell’unità più piccola: {one} sono {whole}.',
    'frac.of-quantity.hint.share': 'Dividi prima {whole} in {b} parti uguali.',
    'frac.of-quantity.hint.times': 'Una parte vale {share}. Ti servono {a} di queste parti.',
    'frac.of-quantity.hint.which': 'Calcola {expr}.',
    'frac.of-quantity.hint.part-share': '{f} sono {a} parti uguali. Quanto vale una parte?',
    'frac.of-quantity.hint.whole': 'L’intero è fatto di {b} di queste parti.',
    'frac.of-quantity.feedback.divide-only':
      'Hai calcolato solo una parte, cioè {u}. Ma ti servono {a} di queste parti: moltiplica ancora per {a}.',
    'frac.of-quantity.feedback.divide-only-whole':
      'Hai calcolato solo una parte, cioè {u}. L’intero ha {b} di queste parti: moltiplica ancora per {b}.',
    'frac.of-quantity.feedback.roles-swapped':
      'In {f} il denominatore dice in quante parti dividi {whole}. Il numeratore dice quante parti prendi.',
    'frac.of-quantity.feedback.hour-as-100': 'Un’ora ha 60 minuti, non 100.',

    'frac.number-line.prompt.read':
      'Quale frazione corrisponde al punto con il punto interrogativo?',
    'frac.number-line.prompt.choose': 'Quale punto mostra {f}?',
    'frac.number-line.step.steps':
      'Da 0 a 1 la retta è divisa in {b} intervalli uguali. Ogni intervallo vale {u}.',
    'frac.number-line.step.past-one': 'Dopo {b} intervalli sei a 1: {eq}. Poi continui a contare.',
    'frac.number-line.step.point':
      'Fino al punto {a, plural, one {c’è # intervallo} other {ci sono # intervalli}}. Il punto è a {f}.',
    'frac.number-line.step.count-to':
      '{f} vuol dire: {a, plural, one {# intervallo} other {# intervalli}} a partire da 0.',
    'frac.number-line.step.chosen': 'Il punto {p} è a {f}.',
    'frac.number-line.step.same': 'Puoi semplificare {f}. È tanto quanto {g}.',
    'frac.number-line.hint.spaces': 'Conta gli intervalli tra le tacche, non le tacche.',
    'frac.number-line.hint.step':
      'Ogni intervallo vale {u}. Conta gli intervalli da 0 fino al punto.',
    'frac.number-line.hint.count':
      'Da 0 a 1 ci sono {b} intervalli. Conta {a, plural, one {# intervallo} other {# intervalli}} a partire da 0.',
    'frac.number-line.feedback.count-ticks':
      'Hai contato le tacche. Conta gli intervalli: da 0 a 1 ce ne sono {b}.',
    'frac.number-line.feedback.whole-line':
      'L’intero è il segmento da 0 a 1, non tutta la retta. Da 0 a 1 ci sono {b} intervalli.',
    'frac.number-line.feedback.whole-ignored':
      'Il punto è dopo l’1. Conta anche i {b} intervalli fino a 1.',

    'frac.mixed.prompt.to-mixed': 'Scrivi {f} come numero misto.',
    'frac.mixed.prompt.to-improper': 'Scrivi {m} come frazione impropria.',
    'frac.mixed.prompt.to-whole': 'Quale numero intero è {f}?',
    'frac.mixed.prompt.check': '{name} scrive: {eq}. Che cosa è giusto?',
    'frac.mixed.option.right': 'È giusto ed è finito.',
    'frac.mixed.option.not-done':
      'Vale lo stesso, ma non è finito: in {rest} ci sono ancora degli interi.',
    'frac.mixed.option.wrong': 'È sbagliato: i due numeri non sono uguali.',
    'frac.mixed.step.whole': '{b} parti fanno un intero: {eq}.',
    'frac.mixed.step.divide': 'Quanti interi ci sono in {f}? {eq}, resto {r}.',
    'frac.mixed.step.to-mixed': '{q, plural, one {# intero} other {# interi}} e {rest}: {eq}.',
    'frac.mixed.step.wholes-to-parts':
      '{q, plural, one {# intero è} other {# interi sono}} {qb} parti: {eq}.',
    'frac.mixed.step.add-rest': 'Si aggiunge {rest}: {eq}.',
    'frac.mixed.step.to-whole': '{eq}, senza resto. Quindi {result}.',
    'frac.mixed.step.still-more': 'In {rest} ci sono ancora degli interi: {eq}.',
    'frac.mixed.step.done':
      'Un numero misto è finito solo quando la frazione è minore di 1: {eq}. Quindi {name} non ha ancora finito.',
    'frac.mixed.step.answer': 'La risposta giusta: {option}',
    'frac.mixed.hint.wholes': '{b} parti fanno un intero: {eq}.',
    'frac.mixed.hint.divide': 'Calcola {expr}. Il resto sono le parti che avanzano.',
    'frac.mixed.hint.divide-whole': 'Quanti interi sono? Calcola {expr}.',
    'frac.mixed.hint.parts': 'Un intero ha {b} parti.',
    'frac.mixed.hint.count':
      'Quante parti sono {q, plural, one {# intero} other {# interi}}? Poi aggiungi {rest}.',
    'frac.mixed.hint.check': '{rest} è minore di 1?',
    'frac.mixed.feedback.whole-added-to-num':
      'Hai contato ogni intero come una sola parte. Ma un intero ha {b} parti: {eq}.',
    'frac.mixed.feedback.whole-times-num':
      'Un numero misto è una somma: {eq}. Trasforma gli interi in parti e aggiungi la frazione.',
    'frac.mixed.feedback.one-whole-only':
      'In {rest} ci sono ancora degli interi. Togli tutti gli interi, finché la frazione è minore di 1.',
  },
  en: {
    'frac.parts.lesson.explain':
      'Four children share a tart fairly. Each gets one of four equal pieces: {u}, one quarter. Three pieces are three quarters: {f}. The denominator, at the bottom, says how many equal pieces the whole is cut into. The numerator, at the top, says how many pieces you take.',
    'frac.parts.lesson.equal':
      'Is the shaded piece {f}? No: the three pieces are not the same size. The big piece is a half, the two small ones are quarters. Cut the half into two quarters. Now there are four equal pieces, and {g} is shaded.',
    'frac.of-quantity.lesson.explain':
      '{f} of 20 francs: first split the 20 francs into 4 equal parts: {share}. One quarter is 5 francs. Three quarters are three of these parts: {part}. So {f} of 20 francs is 15 francs.',
    'frac.number-line.lesson.explain':
      'Between 0 and 1 the number line is split into 4 equal steps. Each step is {u}. Three steps after 0 is {f}. After 1 you keep counting: five steps are {g}, one whole and one quarter.',
    'frac.mixed.lesson.explain':
      '{f} is 13 fifths. 5 fifths make one whole, 10 fifths make two wholes. 3 fifths are left: {eq}. Backwards: 2 wholes are 10 fifths, and 3 more fifths make 13 fifths.',
    'frac.basics.summary.parts': 'Parts of a whole',
    'frac.basics.summary.parts-rule':
      'The denominator (bottom) says how many equal parts the whole is cut into. The numerator (top) says how many parts you take.',
    'frac.basics.summary.parts-picture': '{f}: 3 of 4 equal parts are shaded.',
    'frac.basics.summary.equal':
      'The parts must be the same size. If they are not, first cut them into equal parts: a half is two quarters, {eq}.',
    'frac.basics.summary.amount': 'Fraction of an amount',
    'frac.basics.summary.amount-rule': 'Divide by the denominator, then multiply by the numerator.',
    'frac.basics.summary.of': 'of',
    'frac.basics.summary.line': 'Fractions on the number line',
    'frac.basics.summary.line-picture':
      'From 0 to 1 there are 4 equal steps, each is {u}. Three steps after 0 is {f}. After 1 you keep counting.',
    'frac.basics.summary.mixed': 'Mixed numbers',
    'frac.basics.summary.mixed-rule':
      'A fraction greater than 1 can be written as a mixed number: first the wholes, then the rest. 5 fifths make one whole.',
    'frac.basics.word.fraction': 'fraction',
    'frac.basics.word.fraction.meaning':
      'A part of a whole, written with a numerator and a denominator.',
    'frac.basics.word.numerator': 'numerator',
    'frac.basics.word.numerator.meaning': 'The number at the top: how many parts you take.',
    'frac.basics.word.denominator': 'denominator',
    'frac.basics.word.denominator.meaning':
      'The number at the bottom: how many equal parts the whole is cut into.',
    'frac.basics.word.unit-fraction': 'unit fraction',
    'frac.basics.word.unit-fraction.meaning':
      'A fraction with numerator 1, for example one quarter.',
    'frac.basics.word.whole': 'the whole',
    'frac.basics.word.whole.meaning': 'What is shared: a tart, the stretch from 0 to 1, an amount.',
    'frac.basics.word.number-line': 'number line',
    'frac.basics.word.number-line.meaning': 'A line on which every number has its place.',
    'frac.basics.word.improper': 'improper fraction',
    'frac.basics.word.improper.meaning':
      'A fraction whose numerator is greater than its denominator. It is greater than 1.',
    'frac.basics.word.mixed': 'mixed number',
    'frac.basics.word.mixed.meaning':
      'Wholes and a fraction together, for example two wholes and three fifths.',
    'frac.basics.use.everyday': 'In everyday life',
    'frac.basics.use.clock':
      '“Quarter past seven”, “in three quarters of an hour”: times are often fractions of an hour. An hour has 60 minutes, so {q} h is 15 minutes and {tq} h is 45 minutes.',
    'frac.basics.use.clock.slider': 'Quarter hours',
    'frac.basics.use.clock.minutes': 'Minutes',
    'frac.basics.use.half-price':
      'With a half-price travel pass, a train ticket costs {h} of the full price. A ticket for 48 francs then costs 24 francs.',
    'frac.basics.use.half-price.slider': 'Full price (CHF)',
    'frac.basics.use.half-price.half': 'With the half-price pass',
    'frac.basics.use.kitchen':
      'Recipes often use fractions: {h} l of milk is 5 dl, and {q} kg of butter is 250 g.',
    'frac.basics.use.kitchen.slider': 'Quarter kilos of butter',
    'frac.basics.use.kitchen.grams': 'Grams',
    'frac.basics.use.cake.who': 'Baker and pastry chef (EFZ)',
    'frac.basics.use.cake':
      'A round cake is cut into 16 equal pieces with a cake divider. For an order of {f} of the cake, the pastry chef counts out 12 pieces.',
    'frac.basics.use.cake.slider': 'Pieces per cake',
    'frac.basics.use.cake.part': '{f} of the cake (pieces)',
    'frac.basics.use.thread.who': 'Plumber (EFZ)',
    'frac.basics.use.thread':
      'Pipe threads are given in inches, often as fractions: {h} inch, {tq} inch, 1 inch. When ordering fittings, the plumber sorts the sizes: {h} inch is smaller than {tq} inch.',

    'frac.parts.prompt.name': 'What fraction of the shape is shaded?',
    'frac.parts.prompt.yesno': 'Is {claim} of the shape shaded?',
    'frac.parts.option.yes': 'Yes',
    'frac.parts.option.no': 'No',
    'frac.parts.step.equal': 'The shape has {b} equal parts. That is the denominator.',
    'frac.parts.step.unequal':
      'The parts are not the same size. You cannot count them like this yet.',
    'frac.parts.step.recut':
      'Cut the big parts into pieces as big as the smallest one. Now the shape has {b} equal parts.',
    'frac.parts.step.count':
      '{a, plural, one {# part is shaded} other {# parts are shaded}}. That is the numerator.',
    'frac.parts.step.result': '{f} of the shape is shaded.',
    'frac.parts.step.whole': 'All parts are shaded: {eq}, the whole shape.',
    'frac.parts.step.same': 'You can simplify {f}. It is as much as {g}.',
    'frac.parts.step.no': '{f} is shaded, not {claim}. The answer is no.',
    'frac.parts.step.yes': 'That is exactly the fraction in the question. The answer is yes.',
    'frac.parts.step.yes-same': '{f} is as much as {claim}. The answer is yes.',
    'frac.parts.hint.count': 'First count all the parts, then the shaded ones.',
    'frac.parts.hint.shaded':
      'There are {b} parts, so the denominator is {b}. How many are shaded?',
    'frac.parts.hint.compare':
      'The denominator counts all the parts, shaded and white. Then compare with {claim}.',
    'frac.parts.hint.equal': 'Look closely: are all the parts the same size?',
    'frac.parts.hint.recut':
      'Cut the big parts into pieces as big as the smallest one. Then count again.',
    'frac.parts.feedback.part-to-part':
      'You compared the shaded parts with the white parts. The denominator counts all {b} parts.',
    'frac.parts.feedback.swapped':
      'Numerator and denominator are swapped. The bottom says how many parts the whole is cut into, the top how many of them are shaded.',
    'frac.parts.feedback.unequal-parts':
      'The parts are not the same size, so you cannot just count them. First cut them into equal parts.',

    'frac.of-quantity.q': `{u, select, chf {CHF${NBSP}{v}} none {{v}} children {{v, plural, one {# child} other {# children}}} pieces {{v, plural, one {# piece} other {# pieces}}} marbles {{v, plural, one {# marble} other {# marbles}}} other {{v}${NBSP}{u}}}`,
    'frac.of-quantity.q.spoken':
      '{u, select, chf {{v} francs} none {{v}} children {{v, plural, one {# child} other {# children}}} pieces {{v, plural, one {# piece} other {# pieces}}} marbles {{v, plural, one {# marble} other {# marbles}}} min {{v, plural, one {# minute} other {# minutes}}} h {{v, plural, one {# hour} other {# hours}}} km {{v, plural, one {# kilometre} other {# kilometres}}} m {{v, plural, one {# metre} other {# metres}}} cm {{v, plural, one {# centimetre} other {# centimetres}}} l {{v, plural, one {# litre} other {# litres}}} dl {{v, plural, one {# decilitre} other {# decilitres}}} ml {{v, plural, one {# millilitre} other {# millilitres}}} kg {{v, plural, one {# kilogram} other {# kilograms}}} g {{v, plural, one {# gram} other {# grams}}} other {{v} {u}}}',
    'frac.of-quantity.qf': `{f}${NBSP}{u}`,
    'frac.of-quantity.qf.spoken':
      '{f} of {u, select, h {an hour} km {a kilometre} m {a metre} l {a litre} kg {a kilogram} other {{u}}}',
    'frac.of-quantity.label': `{u, select, chf {CHF${NBSP}{v}} other {{v}}}`,
    'frac.of-quantity.after-chf': 'CHF',
    'frac.of-quantity.prompt.bare': 'What is {f} of {whole}?',
    'frac.of-quantity.prompt.convert':
      'How many {to, select, min {minutes} m {metres} cm {centimetres} dl {decilitres} ml {millilitres} g {grams} other {{to}}} are in {qf}?',
    'frac.of-quantity.prompt.whole-chf':
      '{f} of an amount is {part}. How many francs is the whole amount?',
    'frac.of-quantity.prompt.whole-none': '{f} of a number is {part}. What is the number?',
    'frac.of-quantity.prompt.pocket':
      '{name} gets {whole} pocket money a month and saves {f} of it. How many francs does {gender, select, f {she} other {he}} save?',
    'frac.of-quantity.prompt.class':
      'There are {whole} in {name}’s class. {f} of the children cycle to school. How many children is that?',
    'frac.of-quantity.prompt.hike':
      '{name}’s hike is {whole} long. After {f} of the way there is a break. How many kilometres is it to the break?',
    'frac.of-quantity.prompt.cake':
      '{name} cuts a cake into {whole}. At the party, {f} of the cake is eaten. How many pieces is that?',
    'frac.of-quantity.prompt.marbles':
      '{name} has {whole} and gives away {f} of them. How many marbles does {gender, select, f {she} other {he}} give away?',
    'frac.of-quantity.step.unit': 'Work in the smaller unit: {one} is {whole}.',
    'frac.of-quantity.step.share':
      'Split {whole} into {b} equal parts: {eq}. Each part is {u} of the whole.',
    'frac.of-quantity.step.times': '{f} is {a} of these parts: {eq}.',
    'frac.of-quantity.step.result': '{f} of {whole} is {part}.',
    'frac.of-quantity.step.check':
      'Check: {part} is less than {whole}. That fits, because a fraction less than 1 takes only part of the whole.',
    'frac.of-quantity.step.convert': 'So {lhs} is exactly {rhs}.',
    'frac.of-quantity.step.part-share': '{f} is {a} equal parts. One part is: {eq}.',
    'frac.of-quantity.step.whole-times': 'The whole has {b} of these parts: {eq}.',
    'frac.of-quantity.step.whole-result': 'The whole is {whole}.',
    'frac.of-quantity.hint.unit': 'Work in the smaller unit: {one} is {whole}.',
    'frac.of-quantity.hint.share': 'First split {whole} into {b} equal parts.',
    'frac.of-quantity.hint.times': 'One part is {share}. You need {a} of these parts.',
    'frac.of-quantity.hint.which': 'Work out {expr}.',
    'frac.of-quantity.hint.part-share': '{f} is {a} equal parts. How big is one part?',
    'frac.of-quantity.hint.whole': 'The whole is made of {b} of these parts.',
    'frac.of-quantity.feedback.divide-only':
      'You worked out only one part, that is {u}. But you need {a} of these parts: multiply by {a} as well.',
    'frac.of-quantity.feedback.divide-only-whole':
      'You worked out only one part, that is {u}. The whole has {b} of these parts: multiply by {b} as well.',
    'frac.of-quantity.feedback.roles-swapped':
      'In {f}, the denominator says how many parts you split {whole} into. The numerator says how many parts you take.',
    'frac.of-quantity.feedback.hour-as-100': 'An hour has 60 minutes, not 100.',

    'frac.number-line.prompt.read': 'Which fraction belongs to the point with the question mark?',
    'frac.number-line.prompt.choose': 'Which point shows {f}?',
    'frac.number-line.step.steps':
      'From 0 to 1, the line is split into {b} equal steps. Each step is {u}.',
    'frac.number-line.step.past-one': 'After {b} steps you are at 1: {eq}. Then you keep counting.',
    'frac.number-line.step.point':
      'There {a, plural, one {is # step} other {are # steps}} up to the point. The point is at {f}.',
    'frac.number-line.step.count-to':
      '{f} means: {a, plural, one {# step} other {# steps}} from 0.',
    'frac.number-line.step.chosen': 'Point {p} is at {f}.',
    'frac.number-line.step.same': 'You can simplify {f}. It is as much as {g}.',
    'frac.number-line.hint.spaces': 'Count the steps between the marks, not the marks.',
    'frac.number-line.hint.step': 'Each step is {u}. Count the steps from 0 to the point.',
    'frac.number-line.hint.count':
      'From 0 to 1 there are {b} steps. Count {a, plural, one {# step} other {# steps}} from 0.',
    'frac.number-line.feedback.count-ticks':
      'You counted the marks. Count the steps: from 0 to 1 there are {b}.',
    'frac.number-line.feedback.whole-line':
      'The whole is the stretch from 0 to 1, not the whole line. From 0 to 1 there are {b} steps.',
    'frac.number-line.feedback.whole-ignored':
      'The point is beyond 1. Count the {b} steps up to 1 as well.',

    'frac.mixed.prompt.to-mixed': 'Write {f} as a mixed number.',
    'frac.mixed.prompt.to-improper': 'Write {m} as an improper fraction.',
    'frac.mixed.prompt.to-whole': 'Which whole number is {f}?',
    'frac.mixed.prompt.check': '{name} writes: {eq}. What is true?',
    'frac.mixed.option.right': 'It is right, and it is finished.',
    'frac.mixed.option.not-done': 'Same value, but not finished: {rest} still holds wholes.',
    'frac.mixed.option.wrong': 'It is wrong: the two numbers are not equal.',
    'frac.mixed.step.whole': '{b} parts make one whole: {eq}.',
    'frac.mixed.step.divide': 'How many wholes are in {f}? {eq}, remainder {r}.',
    'frac.mixed.step.to-mixed': '{q, plural, one {# whole} other {# wholes}} and {rest}: {eq}.',
    'frac.mixed.step.wholes-to-parts':
      '{q, plural, one {# whole is} other {# wholes are}} {qb} parts: {eq}.',
    'frac.mixed.step.add-rest': 'Add {rest}: {eq}.',
    'frac.mixed.step.to-whole': '{eq}, no remainder. So {result}.',
    'frac.mixed.step.still-more': '{rest} still holds wholes: {eq}.',
    'frac.mixed.step.done':
      'A mixed number is only finished when the fraction is less than 1: {eq}. So {name} is not finished yet.',
    'frac.mixed.step.answer': 'The right answer: {option}',
    'frac.mixed.hint.wholes': '{b} parts make one whole: {eq}.',
    'frac.mixed.hint.divide': 'Work out {expr}. The remainder is the parts left over.',
    'frac.mixed.hint.divide-whole': 'How many wholes is it? Work out {expr}.',
    'frac.mixed.hint.parts': 'One whole has {b} parts.',
    'frac.mixed.hint.count':
      'How many parts are {q, plural, one {# whole} other {# wholes}}? Then add {rest}.',
    'frac.mixed.hint.check': 'Is {rest} less than 1?',
    'frac.mixed.feedback.whole-added-to-num':
      'You counted each whole as one part. But one whole has {b} parts: {eq}.',
    'frac.mixed.feedback.whole-times-num':
      'A mixed number is a sum: {eq}. Turn the wholes into parts and add the fraction.',
    'frac.mixed.feedback.one-whole-only':
      '{rest} still holds wholes. Take out all the wholes until the fraction is less than 1.',
  },
  rm: {
    'frac.parts.lesson.explain':
      'Quatter uffants partan gist ina tuorta. Mintgin survegn in dals quatter tocs egualmain gronds: {u}, in quart. Trais tocs èn trais quarts: {f}. Il numnader sutvart di en quants tocs egualmain gronds che l’entir è partì. Il dumbrader survart di quants tocs che ti prendas.',
    'frac.parts.lesson.equal':
      'È il toc colurà {f}? Na: Ils trais tocs n’èn betg egualmain gronds. Il toc grond è ina mesadad, ils dus pitschens èn quarts. Taglia la mesadad en dus quarts. Ussa èn quai quatter tocs egualmain gronds, e colurà è {g}.',
    'frac.of-quantity.lesson.explain':
      '{f} da 20 francs: Parta l’emprim ils 20 francs en 4 parts eguals: {share}. In quart èn 5 francs. Trais quarts èn trais da questas parts: {part}. Pia fan {f} da 20 francs 15 francs.',
    'frac.number-line.lesson.explain':
      'Tranter 0 ed 1 è la lingia da dumbers partida en 4 intervals eguals. Mintga interval è {u}. Trais intervals suenter 0 è {f}. Suenter 1 dumbras ti vinavant: Tschintg intervals èn {g}, in entir ed in quart.',
    'frac.mixed.lesson.explain':
      '{f} èn 13 tschintgavels. 5 tschintgavels fan in entir, 10 tschintgavels fan dus entirs. I restan 3 tschintgavels: {eq}. Enavos: 2 entirs èn 10 tschintgavels, cun 3 tschintgavels dapli èn quai 13 tschintgavels.',
    'frac.basics.summary.parts': 'Parts d’in entir',
    'frac.basics.summary.parts-rule':
      'Il numnader (sutvart) di en quantas parts egualmain grondas che l’entir è partì. Il dumbrader (survart) di quantas parts che ti prendas.',
    'frac.basics.summary.parts-picture': '{f}: 3 da 4 parts egualmain grondas èn coluradas.',
    'frac.basics.summary.equal':
      'Las parts ston esser egualmain grondas. Sch’ellas n’èn betg, las taglias ti l’emprim en parts eguals: Ina mesadad èn dus quarts, {eq}.',
    'frac.basics.summary.amount': 'Fracziun d’ina quantitad',
    'frac.basics.summary.amount-rule':
      'Parta tras il numnader, lura multiplitgescha cun il dumbrader.',
    'frac.basics.summary.of': 'da',
    'frac.basics.summary.line': 'Fracziuns sin la lingia da dumbers',
    'frac.basics.summary.line-picture':
      'Da 0 fin 1 èn quai 4 intervals eguals, mintgin è {u}. Trais intervals suenter 0 è {f}. Suenter 1 dumbra ins vinavant.',
    'frac.basics.summary.mixed': 'Dumbers maschadads',
    'frac.basics.summary.mixed-rule':
      'Ina fracziun pli gronda che 1 pon ins scriver sco dumber maschadà: l’emprim ils entirs, lura il rest. 5 tschintgavels fan in entir.',
    'frac.basics.word.fraction': 'fracziun',
    'frac.basics.word.fraction.meaning': 'Ina part d’in entir, scritta cun dumbrader e numnader.',
    'frac.basics.word.numerator': 'dumbrader',
    'frac.basics.word.numerator.meaning': 'Il dumber survart: quantas parts che ti prendas.',
    'frac.basics.word.denominator': 'numnader',
    'frac.basics.word.denominator.meaning':
      'Il dumber sutvart: en quantas parts egualmain grondas che l’entir è partì.',
    'frac.basics.word.unit-fraction': 'fracziun unitara',
    'frac.basics.word.unit-fraction.meaning':
      'Ina fracziun cun il dumbrader 1, per exempel in quart.',
    'frac.basics.word.whole': 'l’entir',
    'frac.basics.word.whole.meaning':
      'Quai che vegn partì: ina tuorta, la distanza da 0 fin 1, ina summa.',
    'frac.basics.word.number-line': 'lingia da dumbers',
    'frac.basics.word.number-line.meaning': 'Ina lingia, sin la quala mintga dumber ha ses plaz.',
    'frac.basics.word.improper': 'fracziun nunpropra',
    'frac.basics.word.improper.meaning':
      'Ina fracziun, nua ch’il dumbrader è pli grond ch’il numnader. Ella è pli gronda che 1.',
    'frac.basics.word.mixed': 'dumber maschadà',
    'frac.basics.word.mixed.meaning':
      'Entirs ed ina fracziun ensemen, per exempel dus entirs e trais tschintgavels.',
    'frac.basics.use.everyday': 'En il mintgadi',
    'frac.basics.use.clock':
      '«Set e quart», «en trais quarts d’ura»: Temps èn savens fracziuns d’ina ura. Ina ura ha 60 minutas, pia èn {q} h 15 minutas e {tq} h 45 minutas.',
    'frac.basics.use.clock.slider': 'Quarts d’ura',
    'frac.basics.use.clock.minutes': 'Minutas',
    'frac.basics.use.half-price':
      'Cun in abunament a mez pretsch custa in bigliet da tren {h} dal pretsch cumplain. In bigliet per 48 francs custa lura 24 francs.',
    'frac.basics.use.half-price.slider': 'Pretsch cumplain (fr.)',
    'frac.basics.use.half-price.half': 'Cun l’abunament a mez pretsch',
    'frac.basics.use.kitchen':
      'Recepts numnan savens fracziuns: {h} l latg èn 5 dl, e {q} kg paintg èn 250 g.',
    'frac.basics.use.kitchen.slider': 'Quarts kilo paintg',
    'frac.basics.use.kitchen.grams': 'Grams',
    'frac.basics.use.cake.who': 'Furnera-pastiziera EFZ',
    'frac.basics.use.cake':
      'Ina tuorta radunda vegn partida cun in parti-tuortas en 16 tocs eguals. Per ina empustaziun da {f} da la tuorta dumbra la pastiziera 12 tocs.',
    'frac.basics.use.cake.slider': 'Tocs per tuorta',
    'frac.basics.use.cake.part': '{f} da la tuorta (tocs)',
    'frac.basics.use.thread.who': 'Installatur sanitar EFZ',
    'frac.basics.use.thread':
      'Ils filets da las bischens vegnan inditgads en pollesch, savens sco fracziun: {h} pollesch, {tq} pollesch, 1 pollesch. Cun empustar ils raccords ordinescha l’installatur sanitar las grondezzas: {h} pollesch è pli pitschen che {tq} pollesch.',

    'frac.parts.prompt.name': 'Tge fracziun da la figura è colurada?',
    'frac.parts.prompt.yesno': 'È {claim} da la figura colurà?',
    'frac.parts.option.yes': 'Gea',
    'frac.parts.option.no': 'Na',
    'frac.parts.step.equal': 'La figura ha {b} parts egualmain grondas. Quai è il numnader.',
    'frac.parts.step.unequal':
      'Las parts n’èn betg egualmain grondas. Uschia na las pos ti anc betg dumbrar.',
    'frac.parts.step.recut':
      'Taglia las parts grondas en tocs uschè gronds sco la pli pitschna. Ussa ha la figura {b} parts egualmain grondas.',
    'frac.parts.step.count':
      '{a, plural, one {# part è colurada} other {# parts èn coluradas}}. Quai è il dumbrader.',
    'frac.parts.step.result': 'Colurà è {f} da la figura.',
    'frac.parts.step.whole': 'Tut las parts èn coluradas: {eq}, l’entira figura.',
    'frac.parts.step.same': 'Ti pos scurznir {f}. Igl è tuttina bler sco {g}.',
    'frac.parts.step.no': 'Colurà è {f}, betg {claim}. La resposta è na.',
    'frac.parts.step.yes': 'Quai è exactamain la fracziun da la dumonda. La resposta è gea.',
    'frac.parts.step.yes-same': '{f} è tuttina bler sco {claim}. La resposta è gea.',
    'frac.parts.hint.count': 'Dumbra l’emprim tut las parts, lura las coluradas.',
    'frac.parts.hint.shaded': 'I dat {b} parts, pia è il numnader {b}. Quantas èn coluradas?',
    'frac.parts.hint.compare':
      'Il numnader dumbra tut las parts, coluradas e alvas. Cumpareglia lura cun {claim}.',
    'frac.parts.hint.equal': 'Guarda exact: Èn tut las parts egualmain grondas?',
    'frac.parts.hint.recut':
      'Taglia las parts grondas en tocs uschè gronds sco la pli pitschna. Dumbra lura da nov.',
    'frac.parts.feedback.part-to-part':
      'Ti has cumparegllà las parts coluradas cun las alvas. Il numnader dumbra tut las {b} parts.',
    'frac.parts.feedback.swapped':
      'Dumbrader e numnader èn barattads. Sutvart stat en quantas parts che l’entir è partì, survart quantas da quellas èn coluradas.',
    'frac.parts.feedback.unequal-parts':
      'Las parts n’èn betg egualmain grondas, perquai na las pos ti betg simplamain dumbrar. Taglia las l’emprim en parts eguals.',

    'frac.of-quantity.q': `{u, select, chf {{v} francs} none {{v}} children {{v, plural, one {# uffant} other {# uffants}}} pieces {{v, plural, one {# toc} other {# tocs}}} marbles {{v, plural, one {# marmel} other {# marmels}}} other {{v}${NBSP}{u}}}`,
    'frac.of-quantity.q.spoken':
      '{u, select, chf {{v} francs} none {{v}} children {{v, plural, one {# uffant} other {# uffants}}} pieces {{v, plural, one {# toc} other {# tocs}}} marbles {{v, plural, one {# marmel} other {# marmels}}} min {{v, plural, one {# minuta} other {# minutas}}} h {{v, plural, one {# ura} other {# uras}}} km {{v, plural, one {# kilometer} other {# kilometers}}} m {{v, plural, one {# meter} other {# meters}}} cm {{v, plural, one {# centimeter} other {# centimeters}}} l {{v, plural, one {# liter} other {# liters}}} dl {{v, plural, one {# deciliter} other {# deciliters}}} ml {{v, plural, one {# milliliter} other {# milliliters}}} kg {{v, plural, one {# kilogram} other {# kilograms}}} g {{v, plural, one {# gram} other {# grams}}} other {{v} {u}}}',
    'frac.of-quantity.qf': `{f}${NBSP}{u}`,
    'frac.of-quantity.qf.spoken':
      '{f} {u, select, h {d’ura} km {kilometer} m {meter} l {liter} kg {kilogram} other {{u}}}',
    'frac.of-quantity.label': '{u, select, chf {{v} fr.} other {{v}}}',
    'frac.of-quantity.after-chf': 'fr.',
    'frac.of-quantity.prompt.bare': 'Quant fan {f} da {whole}?',
    'frac.of-quantity.prompt.convert':
      '{to, select, min {Quantas minutas} m {Quants meters} cm {Quants centimeters} dl {Quants deciliters} ml {Quants milliliters} g {Quants grams} other {Quants {to}}} èn {qf}?',
    'frac.of-quantity.prompt.whole-chf':
      '{f} d’ina summa fan {part}. Quants francs è l’entira summa?',
    'frac.of-quantity.prompt.whole-none': '{f} d’in dumber fan {part}. Tge dumber è quai?',
    'frac.of-quantity.prompt.pocket':
      '{name} survegn mintga mais {whole} daners da giaglioffa e spargna {f} da quels. Quants francs spargna {gender, select, f {ella} other {el}}?',
    'frac.of-quantity.prompt.class':
      'En la classa da {name} èn {whole}. {f} dals uffants van cun il velo a scola. Quants uffants èn quai?',
    'frac.of-quantity.prompt.hike':
      'L’excursiun da {name} è {whole} lunga. Suenter {f} dal traject datti ina pausa. Quants kilometers èn quai fin a la pausa?',
    'frac.of-quantity.prompt.cake':
      '{name} taglia ina turta en {whole}. A la festa mangian ins {f} da la turta. Quants tocs èn quai?',
    'frac.of-quantity.prompt.marbles':
      '{name} ha {whole} e regala {f} da quels. Quants marmels regala {gender, select, f {ella} other {el}}?',
    'frac.of-quantity.step.unit': 'Quinta en la pli pitschna unitad: {one} èn {whole}.',
    'frac.of-quantity.step.share':
      'Parta {whole} en {b} parts eguals: {eq}. Mintga part è {u} da l’entir.',
    'frac.of-quantity.step.times': '{f} èn {a} da questas parts: {eq}.',
    'frac.of-quantity.step.result': '{f} da {whole} fan {part}.',
    'frac.of-quantity.step.check':
      'Controlla: {part} è main che {whole}. Quai constat, perquai ch’ina fracziun pli pitschna che 1 prenda mo ina part da l’entir.',
    'frac.of-quantity.step.convert': 'Pia èn {lhs} exactamain {rhs}.',
    'frac.of-quantity.step.part-share': '{f} èn {a} parts eguals. Ina part è: {eq}.',
    'frac.of-quantity.step.whole-times': 'L’entir ha {b} da questas parts: {eq}.',
    'frac.of-quantity.step.whole-result': 'L’entir è {whole}.',
    'frac.of-quantity.hint.unit': 'Quinta en la pli pitschna unitad: {one} èn {whole}.',
    'frac.of-quantity.hint.share': 'Parta l’emprim {whole} en {b} parts eguals.',
    'frac.of-quantity.hint.times': 'Ina part è {share}. Ti dovras {a} da questas parts.',
    'frac.of-quantity.hint.which': 'Quinta {expr}.',
    'frac.of-quantity.hint.part-share': '{f} èn {a} parts eguals. Quant gronda è ina part?',
    'frac.of-quantity.hint.whole': 'L’entir consista da {b} da questas parts.',
    'frac.of-quantity.feedback.divide-only':
      'Ti has quintà mo ina part, pia {u}. Ma ti dovras {a} da questas parts: Multiplitgescha anc cun {a}.',
    'frac.of-quantity.feedback.divide-only-whole':
      'Ti has quintà mo ina part, pia {u}. L’entir ha {b} da questas parts: Multiplitgescha anc cun {b}.',
    'frac.of-quantity.feedback.roles-swapped':
      'Tar {f} di il numnader en quantas parts che ti partas {whole}. Il dumbrader di quantas parts che ti prendas.',
    'frac.of-quantity.feedback.hour-as-100': 'Ina ura ha 60 minutas, betg 100.',

    'frac.number-line.prompt.read': 'Tge fracziun tutga tar il punct cun il segn da dumonda?',
    'frac.number-line.prompt.choose': 'Tge punct mussa {f}?',
    'frac.number-line.step.steps':
      'Da 0 fin 1 è la lingia partida en {b} intervals eguals. Mintga interval è {u}.',
    'frac.number-line.step.past-one':
      'Suenter {b} intervals es ti tar 1: {eq}. Lura dumbras ti vinavant.',
    'frac.number-line.step.point':
      'Fin tar il punct {a, plural, one {è quai # interval} other {èn quai # intervals}}. Il punct è tar {f}.',
    'frac.number-line.step.count-to':
      '{f} munta: {a, plural, one {# interval} other {# intervals}} a partir da 0.',
    'frac.number-line.step.chosen': 'Il punct {p} è tar {f}.',
    'frac.number-line.step.same': 'Ti pos scurznir {f}. Igl è tuttina bler sco {g}.',
    'frac.number-line.hint.spaces': 'Dumbra ils intervals tranter las stritgas, betg las stritgas.',
    'frac.number-line.hint.step':
      'Mintga interval è {u}. Dumbra ils intervals da 0 fin tar il punct.',
    'frac.number-line.hint.count':
      'Da 0 fin 1 èn quai {b} intervals. Dumbra {a, plural, one {# interval} other {# intervals}} a partir da 0.',
    'frac.number-line.feedback.count-ticks':
      'Ti has dumbrà las stritgas. Dumbra ils intervals: Da 0 fin 1 èn quai {b}.',
    'frac.number-line.feedback.whole-line':
      'L’entir è la distanza da 0 fin 1, betg l’entira lingia. Da 0 fin 1 èn quai {b} intervals.',
    'frac.number-line.feedback.whole-ignored':
      'Il punct è suenter 1. Dumbra era ils {b} intervals fin tar 1.',

    'frac.mixed.prompt.to-mixed': 'Scriva {f} sco dumber maschadà.',
    'frac.mixed.prompt.to-improper': 'Scriva {m} sco fracziun nunpropra.',
    'frac.mixed.prompt.to-whole': 'Tge dumber entir è {f}?',
    'frac.mixed.prompt.check': '{name} scriva: {eq}. Tge è endretg?',
    'frac.mixed.option.right': 'Quai è endretg e terminà.',
    'frac.mixed.option.not-done': 'Tuttina bler, ma betg terminà: En {rest} èn anc entirs.',
    'frac.mixed.option.wrong': 'Quai è fauss: Ils dus dumbers n’èn betg tuttina gronds.',
    'frac.mixed.step.whole': '{b} parts fan in entir: {eq}.',
    'frac.mixed.step.divide': 'Quants entirs èn en {f}? {eq}, rest {r}.',
    'frac.mixed.step.to-mixed': '{q, plural, one {# entir} other {# entirs}} e {rest}: {eq}.',
    'frac.mixed.step.wholes-to-parts':
      '{q, plural, one {# entir èn} other {# entirs èn}} {qb} parts: {eq}.',
    'frac.mixed.step.add-rest': 'Lura vegn {rest} latiers: {eq}.',
    'frac.mixed.step.to-whole': '{eq}, senza rest. Pia è {result}.',
    'frac.mixed.step.still-more': 'En {rest} èn anc entirs: {eq}.',
    'frac.mixed.step.done':
      'In dumber maschadà è pir terminà, sche la fracziun è pli pitschna che 1: {eq}. {name} n’è pia anc betg terminà.',
    'frac.mixed.step.answer': 'Endretg è: {option}',
    'frac.mixed.hint.wholes': '{b} parts fan in entir: {eq}.',
    'frac.mixed.hint.divide': 'Quinta {expr}. Il rest èn las parts che restan.',
    'frac.mixed.hint.divide-whole': 'Quants entirs èn quai? Quinta {expr}.',
    'frac.mixed.hint.parts': 'In entir ha {b} parts.',
    'frac.mixed.hint.count':
      'Quantas parts èn {q, plural, one {# entir} other {# entirs}}? Agiunta lura {rest}.',
    'frac.mixed.hint.check': 'È {rest} pli pitschen che 1?',
    'frac.mixed.feedback.whole-added-to-num':
      'Ti has dumbrà mintga entir sco ina part. Ma in entir ha {b} parts: {eq}.',
    'frac.mixed.feedback.whole-times-num':
      'In dumber maschadà è ina summa: {eq}. Midà ils entirs en parts ed agiunta la fracziun.',
    'frac.mixed.feedback.one-whole-only':
      'En {rest} èn anc entirs. Prenda ora tut ils entirs, fin che la fracziun è pli pitschna che 1.',
  },
}
