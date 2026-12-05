/**
 * Messages of pct.calc: generators, lessons, summary and "Wozu?" cards in five
 * languages. Core has no percent or money notation, so `pct.pct` and
 * `pct.money` write them here (theory.md section 7, notation): de-CH "35 %"
 * and "Fr. 80.–", fr-CH "35 %" and "80 francs", it-CH "il 35%" and "fr. 80",
 * en "35%" and "CHF 80", rm "35 %" and "fr. 80.–". In Italian `pct.pct`
 * carries its article (l’8%, il 35%), so no Italian message puts an article or
 * a preposition such as "di" or "a" directly before a rate.
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { mergeMessages, NBSP, NNBSP } from '../../src/lib.ts'

const GENERATORS: Messages = {
  'de-CH': {
    'pct.pct': `{p}${NBSP}%`,
    'pct.pct.spoken': '{p} Prozent',
    'pct.label': `{p}${NBSP}%`,
    'pct.money': '{cents, select, none {Fr. {x}.–} other {Fr. {x}}}',
    'pct.money.spoken': '{cents, select, none {{fr} Franken} other {{fr} Franken {rp}}}',
    'pct.unit.money': 'Fr.',

    'pct.step.bench':
      '{p} sind {part, select, half {die Hälfte} quarter {ein Viertel} fifth {ein Fünftel} tenth {ein Zehntel} twentieth {ein Zwanzigstel} other {ein Hundertstel}}: {calc}',
    'pct.step.ten': '{ten} sind ein Zehntel: {calc}',
    'pct.step.five': '{five} sind die Hälfte davon: {calc}',
    'pct.step.sum': '{p} sind {tens} und {five}: {calc}',
    'pct.step.times': '{p} sind {k}-mal so viel: {calc}',
    'pct.step.one': '{one} ist ein Hundertstel: {calc}',
    'pct.step.factor': 'Mit dem Faktor geht es in einem Schritt: {calc}',
    'pct.step.base-bench': '{whole} sind {k}-mal {p}: {calc}',
    'pct.step.base-ten': 'Von {p} auf {ten}: {calc}',
    'pct.step.base-one': 'Von {p} auf {one}: {calc}',
    'pct.step.base-hundred': '{whole} sind {k}-mal {from}: {calc}',

    'pct.of.prompt.bare': 'Wie viel sind {p} von {G}?',
    'pct.of.prompt.bar': 'Der ganze Streifen ist {G}. Wie viel sind {p} davon?',
    'pct.of.prompt.discount':
      'Ein Preis von {G} wird um {p} reduziert. Wie viele Franken Rabatt sind das?',
    'pct.of.prompt.estimate': 'Ungefähr wie viel sind {p} von {G}? Schätze, ohne genau zu rechnen.',
    'pct.of.step.result': '{p} von {G} sind {P}.',
    'pct.of.hint.bench':
      'Beginne mit einem einfachen Prozentsatz: {half} sind die Hälfte, {ten} ein Zehntel, {one} ein Hundertstel.',
    'pct.of.hint.first': '{p} von {G} sind {v}.',
    'pct.of.feedback.divided-by-pct':
      'Du hast durch die Prozentzahl geteilt. {p} heisst: so viele Hundertstel. Zum Vergleich: {ten} von {G} sind {tenth}.',
    'pct.of.feedback.no-hundredth':
      'Dein Ergebnis ist grösser als {G}. Ein Teil ist nie grösser als das Ganze: Prozent heisst Hundertstel.',
    'pct.of.feedback.new-value-given':
      'Das ist der Preis nach dem Rabatt. Gefragt ist der Rabatt selbst: {p} von {G}.',

    'pct.rate.prompt.bare': 'Wie viele Prozent sind {P} von {G}?',
    'pct.rate.prompt.bare-round':
      'Wie viele Prozent sind {P} von {G}? Runde auf eine Dezimalstelle.',
    'pct.rate.prompt.class':
      '{P} von {G} Kindern {group, select, class {einer Klasse} other {einer Schule}} kommen mit dem Velo. Wie viele Prozent sind das?',
    'pct.rate.prompt.class-round':
      '{P} von {G} Kindern {group, select, class {einer Klasse} other {einer Schule}} kommen mit dem Velo. Wie viele Prozent sind das? Runde auf eine Dezimalstelle.',
    'pct.rate.prompt.field': 'Wie viele Prozent des Feldes sind gefärbt?',
    'pct.rate.prompt.estimate': '{P} von {G}: Ungefähr wie viele Prozent sind das?',
    'pct.rate.step.field': '{P} von {G} Feldern sind gefärbt.',
    'pct.rate.step.fraction': '{P} von {G} ist der Bruch {calc}.',
    'pct.rate.step.reduce': 'Kürze: {calc}',
    'pct.rate.step.expand': 'Erweitere auf Hundertstel: {calc}',
    'pct.rate.step.percent': '{frac} sind {p}.',
    'pct.rate.step.divide': 'Teile: {calc}',
    'pct.rate.step.divide-repeating': 'Teile: {calc} = {d}… Gerundet sind das {p}.',
    'pct.rate.step.divide-repeating.spoken':
      'Teile: {calc} gleich {d} und so weiter. Gerundet sind das {p}.',
    'pct.rate.step.result': '{P} von {G} sind {p}.',
    'pct.rate.step.result-rounded': '{P} von {G} sind gerundet {p}.',
    'pct.rate.hint.fraction': 'Schreibe den Anteil als Bruch: {frac}.',
    'pct.rate.hint.hundredths': 'Kürze oder erweitere den Bruch auf Hundertstel.',
    'pct.rate.hint.divide': 'Teile {P} durch {G}. Hundertstel sind Prozent.',
    'pct.rate.feedback.part-as-pct':
      'Du hast den Teil als Prozentzahl genommen. Das stimmt nur, wenn das Ganze 100 ist. Hier ist das Ganze {G}.',
    'pct.rate.feedback.inverted':
      'Der Teil {P} ist kleiner als das Ganze {G}, also sind es weniger als {whole}. Teile den Teil durch das Ganze.',
    'pct.rate.feedback.not-times-100':
      'Du hast bei {x} aufgehört. {x} sind {p}: Multipliziere noch mit 100.',

    'pct.base.prompt.bare': '{p} einer Zahl sind {P}. Wie gross ist die Zahl?',
    'pct.base.prompt.bar': '{p} sind {P}. Wie viel sind {whole}?',
    'pct.base.prompt.goal':
      'Du sparst für ein Velo. Du hast schon {P}, das sind {p} des Preises. Wie viel kostet das Velo?',
    'pct.base.prompt.estimate': '{p} einer Zahl sind {P}. Ungefähr wie gross ist die Zahl?',
    'pct.base.step.result': 'Das Ganze ist {G}.',
    'pct.base.hint.whole': 'Das Ganze sind {whole}. Es ist grösser als {P}.',
    'pct.base.hint.times': '{whole} sind {k}-mal {p}.',
    'pct.base.hint.ten': 'Rechne zuerst {ten} aus: {v}.',
    'pct.base.hint.one': 'Rechne zuerst {one} aus: {v}.',
    'pct.base.feedback.pct-of-given':
      'Du hast {p} von {P} gerechnet. Aber {P} ist schon der Teil. Gesucht ist das Ganze, und das ist grösser.',
    'pct.base.feedback.one-percent-only': '{v} sind erst {one}. Rechne weiter bis {whole}.',

    'pct.estimate.hint.round': 'Runde auf einfache Zahlen. Dann geht es im Kopf.',
    'pct.estimate.hint.near': '{p} ist fast {b}, und {G} ist fast {B}.',
    'pct.estimate.hint.rate': '{P} ist fast {PB}, und {G} ist fast {B}.',
    'pct.estimate.hint.base': '{p} ist fast {b}, und {P} ist fast {PB}.',
    'pct.estimate.step.round': 'Runde: {p} ist fast {b}, {G} ist fast {B}.',
    'pct.estimate.step.of': '{b} von {B} sind {E}. Das Ergebnis ist also ungefähr {E}.',
    'pct.estimate.step.rate': '{P} von {G} ist ungefähr {PB} von {B}: {calc}.',
    'pct.estimate.step.rate-result': 'Das sind ungefähr {p}.',
    'pct.estimate.step.base-round': 'Runde: {p} ist fast {b}, {P} ist fast {PB}.',
    'pct.estimate.step.base': 'Wenn {b} {PB} sind, dann sind {whole} ungefähr {E}.',

    'pct.change.prompt.sale':
      'Im Ausverkauf gibt es {p} Rabatt auf einen Preis von {G}. Wie viel bezahlst du?',
    'pct.change.prompt.raise': 'Ein Preis von {G} steigt um {p}. Wie hoch ist der neue Preis?',
    'pct.change.prompt.vat':
      'Ein Preis ohne Mehrwertsteuer ist {G}. Dazu kommt die Mehrwertsteuer, zum Beispiel {p}. Wie hoch ist der Preis mit Mehrwertsteuer?',
    'pct.change.prompt.factor-up':
      'Ein Wert nimmt um {p} zu. Mit welchem Faktor multiplizierst du den alten Wert?',
    'pct.change.prompt.factor-down':
      'Ein Wert nimmt um {p} ab. Mit welchem Faktor multiplizierst du den alten Wert?',
    'pct.change.prompt.rate-up':
      'Ein Preis steigt von {G} auf {N}. Um wie viele Prozent ist er gestiegen?',
    'pct.change.prompt.rate-down':
      'Ein Preis sinkt von {G} auf {N}. Um wie viele Prozent ist er gesunken?',
    'pct.change.prompt.back-sale':
      'Nach {p} Rabatt kostet eine Jacke noch {N}. Wie viel hat sie vorher gekostet?',
    'pct.change.prompt.back-vat':
      'Ein Preis mit Mehrwertsteuer ist {N}. Die Mehrwertsteuer ist zum Beispiel {p}. Wie hoch ist der Preis ohne Mehrwertsteuer?',
    'pct.change.prompt.twice':
      'Ein Preis von {G} wird zuerst {c1} und danach {c2}. Wie hoch ist er jetzt?',
    'pct.change.word.up': 'um {p} erhöht',
    'pct.change.word.down': 'um {p} gesenkt',
    'pct.change.step.new':
      '{dir, select, up {Zähle die Zunahme dazu: {calc}} other {Ziehe den Rabatt ab: {calc}}}',
    'pct.change.step.result': 'Der neue Preis ist {N}.',
    'pct.change.step.factor':
      '{dir, select, up {Nach einer Zunahme um {p} sind es {share} des alten Werts.} other {Nach einer Abnahme um {p} bleiben {share} des alten Werts.}} Der Faktor ist {f}.',
    'pct.change.step.times': 'Multipliziere mit dem Faktor: {calc}',
    'pct.change.step.factor-result': 'Du multiplizierst also mit {f}.',
    'pct.change.step.diff': 'Die Änderung in Franken: {calc}',
    'pct.change.step.of-old': 'Vergleiche mit dem alten Preis: {d} von {G}.',
    'pct.change.step.rate-result':
      '{dir, select, up {Der Preis ist um {p} gestiegen.} other {Der Preis ist um {p} gesunken.}}',
    'pct.change.step.back-share':
      '{dir, select, up {Mit Mehrwertsteuer bezahlt man {share} des Preises ohne Mehrwertsteuer. Also sind {N} genau {share}.} other {Nach {p} Rabatt bleiben {share}. Also sind {N} genau {share} des alten Preises.}}',
    'pct.change.step.back-factor': 'Zurück teilst du durch den Faktor {f}: {calc}',
    'pct.change.step.back-one': 'Rechne {one} aus: {calc}',
    'pct.change.step.back-hundred': '{whole} sind 100-mal so viel: {calc}',
    'pct.change.step.back-result':
      '{ctx, select, vat {Ohne Mehrwertsteuer kostet es {G}.} other {Vorher hat es {G} gekostet.}}',
    'pct.change.step.first': 'Die erste Änderung: {calc}',
    'pct.change.step.second': 'Die zweite Änderung geht von {A} aus: {calc}',
    'pct.change.hint.two-steps': 'Rechne zuerst aus, wie viele Franken die Änderung ausmacht.',
    'pct.change.hint.share': 'Neu sind es {share} des alten Werts.',
    'pct.change.hint.hundred': 'Der alte Wert sind {whole}.',
    'pct.change.hint.old': 'Die Prozente beziehen sich immer auf den alten Preis {G}.',
    'pct.change.hint.diff': 'Wie viele Prozent sind {d} von {G}?',
    'pct.change.hint.back': '{N} sind {share} des alten Preises, nicht {whole}.',
    'pct.change.hint.back-one': '{one} des alten Preises: {calc}',
    'pct.change.hint.second':
      'Die zweite Änderung bezieht sich auf den neuen Wert, nicht auf den Anfangswert.',
    'pct.change.hint.first': 'Nach der ersten Änderung sind es {A}.',
    'pct.change.feedback.only-change':
      '{dir, select, up {Das ist nur die Zunahme. Zähle sie zum alten Preis dazu.} other {Das ist nur der Rabatt. Gefragt ist, wie viel du bezahlst.}}',
    'pct.change.feedback.pct-as-francs': '{p} sind nicht {francs}. Rechne zuerst {p} von {G} aus.',
    'pct.change.feedback.rate-of-new':
      'Du hast mit dem neuen Preis {N} verglichen. Die Änderung in Prozent bezieht sich immer auf den alten Preis {G}.',
    'pct.change.feedback.reverse-on-new':
      'Die {p} beziehen sich auf den alten Preis, nicht auf {N}. {N} sind {share} des alten Preises.',

    'pct.interest.months': '{m, plural, one {# Monat} other {# Monate}}',
    'pct.interest.days': '{d, plural, one {# Tag} other {# Tage}}',
    'pct.interest.prompt.year':
      '{ctx, select, savings {Auf einem Sparkonto liegen {K}. Der Zinssatz ist {p} pro Jahr.} other {Angenommen, auf einem Konto liegen {K} zu einem Zinssatz von {p} pro Jahr.}} Wie viel Zins gibt es in einem Jahr?',
    'pct.interest.prompt.balance':
      '{ctx, select, savings {Auf einem Sparkonto liegen {K}. Der Zinssatz ist {p} pro Jahr.} other {Angenommen, auf einem Konto liegen {K} zu einem Zinssatz von {p} pro Jahr.}} Wie viel ist nach einem Jahr auf dem Konto?',
    'pct.interest.prompt.months':
      '{ctx, select, late {Eine Rechnung über {K} wird {months} zu spät bezahlt. Der Verzugszins ist {p} pro Jahr. Wie viel Verzugszins kommt dazu?} other {Angenommen, {K} liegen {months} lang zu einem Zinssatz von {p} pro Jahr auf einem Konto. Wie viel Zins gibt es?}}',
    'pct.interest.prompt.rate':
      'Ein Kapital von {K} bringt in einem Jahr {Z} Zins. Wie hoch ist der Zinssatz?',
    'pct.interest.prompt.capital':
      'Bei einem Zinssatz von {p} pro Jahr bringt ein Kapital in einem Jahr {Z} Zins. Wie gross ist das Kapital?',
    'pct.interest.prompt.days':
      'Angenommen, {K} liegen {days} Tage lang zu einem Zinssatz von {p} pro Jahr auf einem Konto. Rechne mit 360 Tagen im Jahr. Wie viel Zins gibt es?',
    'pct.interest.step.year': 'Der Zins für ein Jahr ist {Z}.',
    'pct.interest.step.balance':
      'Kapital und Zins zusammen: {calc}. Nach einem Jahr sind {B} auf dem Konto.',
    'pct.interest.step.months': 'Für {months} gibt es nur einen Teil davon: {calc}',
    'pct.interest.step.days': 'Für {days} von 360 Tagen: {calc}',
    'pct.interest.step.result': 'Der Zins ist {Z}.',
    'pct.interest.step.how-many': 'Wie oft passt {one} in den Zins von {Z}? {calc}',
    'pct.interest.step.rate-result': 'Der Zinssatz ist {p} pro Jahr.',
    'pct.interest.step.capital-result': 'Das Kapital ist {K}.',
    'pct.interest.hint.year': 'Der Zins für ein Jahr sind {p} des Kapitals.',
    'pct.interest.hint.one': '{one} von {K} sind {v}.',
    'pct.interest.hint.balance': 'Nach einem Jahr kommt der Zins zum Kapital dazu.',
    'pct.interest.hint.months': 'Rechne zuerst den Zins für ein ganzes Jahr, dann für {months}.',
    'pct.interest.hint.month': 'Ein Monat ist ein Zwölftel des Jahres.',
    'pct.interest.hint.days-first': 'Rechne zuerst den Zins für ein ganzes Jahr.',
    'pct.interest.hint.days':
      'Das Jahr hat hier 360 Tage: Teile den Jahreszins durch 360 und multipliziere mit der Anzahl Tage.',
    'pct.interest.hint.rate': 'Wie viele Prozent des Kapitals ist der Zins?',
    'pct.interest.hint.capital': '{p} des Kapitals sind {Z}. Das Kapital sind {whole}.',
    'pct.interest.feedback.time-ignored':
      'Das ist der Zins für ein ganzes Jahr. Gefragt ist der Zins für {time}.',
    'pct.interest.feedback.months-as-years':
      'Du hast mit {m} multipliziert, als wären es {m} Jahre. Ein Monat ist nur ein Zwölftel des Jahres.',
    'pct.interest.feedback.balance-confused':
      '{ask, select, balance {Das ist nur der Zins. Gefragt ist, wie viel auf dem Konto ist: Kapital und Zins.} other {Das ist Kapital und Zins zusammen. Gefragt ist nur der Zins.}}',
  },
  'fr-CH': {
    'pct.pct': `{p}${NNBSP}%`,
    'pct.pct.spoken': '{p} pour cent',
    'pct.label': `{p}${NNBSP}%`,
    'pct.money': '{fr, plural, one {{x} franc} other {{x} francs}}',
    'pct.money.spoken':
      '{cents, select, none {{fr, plural, one {# franc} other {# francs}}} other {{fr, plural, one {# franc} other {# francs}} {rp}}}',
    'pct.unit.money': 'fr.',

    'pct.step.bench': `{p}, c’est {part, select, half {la moitié} quarter {le quart} fifth {le cinquième} tenth {le dixième} twentieth {le vingtième} other {le centième}}${NBSP}: {calc}`,
    'pct.step.ten': `{ten}, c’est le dixième${NBSP}: {calc}`,
    'pct.step.five': `{five}, c’est la moitié${NBSP}: {calc}`,
    'pct.step.sum': `{p}, c’est {tens} plus {five}${NBSP}: {calc}`,
    'pct.step.times': `{p}, c’est {k} fois autant${NBSP}: {calc}`,
    'pct.step.one': `{one}, c’est le centième${NBSP}: {calc}`,
    'pct.step.factor': `Avec le facteur, une seule étape suffit${NBSP}: {calc}`,
    'pct.step.base-bench': `{whole}, c’est {k} fois {p}${NBSP}: {calc}`,
    'pct.step.base-ten': `De {p} à {ten}${NBSP}: {calc}`,
    'pct.step.base-one': `De {p} à {one}${NBSP}: {calc}`,
    'pct.step.base-hundred': `{whole}, c’est {k} fois {from}${NBSP}: {calc}`,

    'pct.of.prompt.bare': `Combien font {p} de {G}${NNBSP}?`,
    'pct.of.prompt.bar': `La bande entière vaut {G}. Combien font {p} de la bande${NNBSP}?`,
    'pct.of.prompt.discount': `Un prix de {G} est réduit de {p}. À combien de francs s’élève le rabais${NNBSP}?`,
    'pct.of.prompt.estimate': `Environ combien font {p} de {G}${NNBSP}? Estime sans calculer exactement.`,
    'pct.of.step.result': '{p} de {G}, c’est {P}.',
    'pct.of.hint.bench': `Commence par un pourcentage simple${NBSP}: {half}, c’est la moitié, {ten} le dixième, {one} le centième.`,
    'pct.of.hint.first': '{p} de {G}, c’est {v}.',
    'pct.of.feedback.divided-by-pct': `Tu as divisé par le pourcentage. {p} veut dire autant de centièmes. Pour comparer${NBSP}: {ten} de {G}, c’est {tenth}.`,
    'pct.of.feedback.no-hundredth': `Ton résultat est plus grand que {G}. Une partie n’est jamais plus grande que le tout${NBSP}: pour cent veut dire centièmes.`,
    'pct.of.feedback.new-value-given': `C’est le prix après le rabais. On demande le rabais lui-même${NBSP}: {p} de {G}.`,

    'pct.rate.prompt.bare': `Quel pourcentage représentent {P} sur {G}${NNBSP}?`,
    'pct.rate.prompt.bare-round': `Quel pourcentage représentent {P} sur {G}${NNBSP}? Arrondis au dixième.`,
    'pct.rate.prompt.class': `{P} élèves sur {G} {group, select, class {d’une classe} other {d’une école}} viennent à vélo. Quel pourcentage cela représente-t-il${NNBSP}?`,
    'pct.rate.prompt.class-round': `{P} élèves sur {G} {group, select, class {d’une classe} other {d’une école}} viennent à vélo. Quel pourcentage cela représente-t-il${NNBSP}? Arrondis au dixième.`,
    'pct.rate.prompt.field': `Quel pourcentage du champ est coloré${NNBSP}?`,
    'pct.rate.prompt.estimate': `{P} sur {G}${NBSP}: environ quel pourcentage${NNBSP}?`,
    'pct.rate.step.field': '{P} cases sur {G} sont colorées.',
    'pct.rate.step.fraction': '{P} sur {G}, c’est la fraction {calc}.',
    'pct.rate.step.reduce': `Simplifie${NBSP}: {calc}`,
    'pct.rate.step.expand': `Amplifie en centièmes${NBSP}: {calc}`,
    'pct.rate.step.percent': '{frac}, c’est {p}.',
    'pct.rate.step.divide': `Divise${NBSP}: {calc}`,
    'pct.rate.step.divide-repeating': `Divise${NBSP}: {calc} = {d}… Arrondi, cela fait {p}.`,
    'pct.rate.step.divide-repeating.spoken': `Divise${NBSP}: {calc} égale {d} et ainsi de suite. Arrondi, cela fait {p}.`,
    'pct.rate.step.result': '{P} sur {G}, c’est {p}.',
    'pct.rate.step.result-rounded': '{P} sur {G}, c’est {p} après arrondi.',
    'pct.rate.hint.fraction': `Écris la part sous forme de fraction${NBSP}: {frac}.`,
    'pct.rate.hint.hundredths': 'Simplifie ou amplifie la fraction pour obtenir des centièmes.',
    'pct.rate.hint.divide': 'Divise {P} par {G}. Les centièmes sont des pour cent.',
    'pct.rate.feedback.part-as-pct':
      'Tu as pris la partie comme pourcentage. Cela ne marche que si le tout vaut 100. Ici, le tout vaut {G}.',
    'pct.rate.feedback.inverted':
      'La partie {P} est plus petite que le tout {G}, donc c’est moins de {whole}. Divise la partie par le tout.',
    'pct.rate.feedback.not-times-100': `Tu t’es arrêté à {x}. {x}, c’est {p}${NBSP}: multiplie encore par 100.`,

    'pct.base.prompt.bare': `{p} d’un nombre valent {P}. Quel est ce nombre${NNBSP}?`,
    'pct.base.prompt.bar': `{p} valent {P}. Combien valent {whole}${NNBSP}?`,
    'pct.base.prompt.goal': `Tu économises pour un vélo. Tu as déjà {P}, soit {p} du prix. Combien coûte le vélo${NNBSP}?`,
    'pct.base.prompt.estimate': `{p} d’un nombre valent {P}. Quelle est la taille approximative de ce nombre${NNBSP}?`,
    'pct.base.step.result': 'Le tout vaut {G}.',
    'pct.base.hint.whole': 'Le tout, c’est {whole}. Il est plus grand que {P}.',
    'pct.base.hint.times': '{whole}, c’est {k} fois {p}.',
    'pct.base.hint.ten': `Calcule d’abord {ten}${NBSP}: {v}.`,
    'pct.base.hint.one': `Calcule d’abord {one}${NBSP}: {v}.`,
    'pct.base.feedback.pct-of-given':
      'Tu as calculé {p} de {P}. Mais {P}, c’est déjà la partie. On cherche le tout, et il est plus grand.',
    'pct.base.feedback.one-percent-only': '{v}, ce n’est que {one}. Continue jusqu’à {whole}.',

    'pct.estimate.hint.round': 'Arrondis à des nombres simples. Ensuite, calcule de tête.',
    'pct.estimate.hint.near': '{p}, c’est presque {b}, et {G}, presque {B}.',
    'pct.estimate.hint.rate': '{P}, c’est presque {PB}, et {G}, presque {B}.',
    'pct.estimate.hint.base': '{p}, c’est presque {b}, et {P}, presque {PB}.',
    'pct.estimate.step.round': `Arrondis${NBSP}: {p}, c’est presque {b}${NNBSP}; {G}, presque {B}.`,
    'pct.estimate.step.of': '{b} de {B}, c’est {E}. Le résultat vaut donc environ {E}.',
    'pct.estimate.step.rate': `{P} sur {G}, c’est environ {PB} sur {B}${NBSP}: {calc}.`,
    'pct.estimate.step.rate-result': 'Cela fait environ {p}.',
    'pct.estimate.step.base-round': `Arrondis${NBSP}: {p}, c’est presque {b}${NNBSP}; {P}, presque {PB}.`,
    'pct.estimate.step.base': 'Si {b} valent {PB}, alors {whole} valent environ {E}.',

    'pct.change.prompt.sale': `Pendant les soldes, il y a un rabais de {p} sur un prix de {G}. Combien paies-tu${NNBSP}?`,
    'pct.change.prompt.raise': `Un prix de {G} augmente de {p}. Quel est le nouveau prix${NNBSP}?`,
    'pct.change.prompt.vat': `Un prix sans TVA est de {G}. On y ajoute la TVA, par exemple {p}. Quel est le prix TVA comprise${NNBSP}?`,
    'pct.change.prompt.factor-up': `Une valeur augmente de {p}. Par quel facteur multiplies-tu l’ancienne valeur${NNBSP}?`,
    'pct.change.prompt.factor-down': `Une valeur diminue de {p}. Par quel facteur multiplies-tu l’ancienne valeur${NNBSP}?`,
    'pct.change.prompt.rate-up': `Un prix passe de {G} à {N}. De combien de pour cent a-t-il augmenté${NNBSP}?`,
    'pct.change.prompt.rate-down': `Un prix passe de {G} à {N}. De combien de pour cent a-t-il baissé${NNBSP}?`,
    'pct.change.prompt.back-sale': `Après un rabais de {p}, une veste coûte encore {N}. Combien coûtait-elle avant${NNBSP}?`,
    'pct.change.prompt.back-vat': `Un prix TVA comprise est de {N}. La TVA est par exemple de {p}. Quel est le prix sans TVA${NNBSP}?`,
    'pct.change.prompt.twice': `Un prix de {G} est d’abord {c1}, puis {c2}. Quel est le prix maintenant${NNBSP}?`,
    'pct.change.word.up': 'augmenté de {p}',
    'pct.change.word.down': 'baissé de {p}',
    'pct.change.step.new': `{dir, select, up {Ajoute l’augmentation${NBSP}: {calc}} other {Soustrais le rabais${NBSP}: {calc}}}`,
    'pct.change.step.result': 'Le nouveau prix est de {N}.',
    'pct.change.step.factor':
      '{dir, select, up {Après une augmentation de {p}, on a {share} de l’ancienne valeur.} other {Après une diminution de {p}, il reste {share} de l’ancienne valeur.}} Le facteur est {f}.',
    'pct.change.step.times': `Multiplie par le facteur${NBSP}: {calc}`,
    'pct.change.step.factor-result': 'Tu multiplies donc par {f}.',
    'pct.change.step.diff': `La variation en francs${NBSP}: {calc}`,
    'pct.change.step.of-old': `Compare avec l’ancien prix${NBSP}: {d} sur {G}.`,
    'pct.change.step.rate-result':
      '{dir, select, up {Le prix a augmenté de {p}.} other {Le prix a baissé de {p}.}}',
    'pct.change.step.back-share':
      '{dir, select, up {Avec la TVA, on paie {share} du prix sans TVA. Donc {N}, c’est {share}.} other {Après un rabais de {p}, il reste {share}. Donc {N}, c’est {share} de l’ancien prix.}}',
    'pct.change.step.back-factor': `Pour revenir en arrière, divise par le facteur {f}${NBSP}: {calc}`,
    'pct.change.step.back-one': `Calcule {one}${NBSP}: {calc}`,
    'pct.change.step.back-hundred': `{whole}, c’est 100 fois autant${NBSP}: {calc}`,
    'pct.change.step.back-result':
      '{ctx, select, vat {Sans TVA, cela coûte {G}.} other {Avant, cela coûtait {G}.}}',
    'pct.change.step.first': `Première variation${NBSP}: {calc}`,
    'pct.change.step.second': `La deuxième variation part de {A}${NBSP}: {calc}`,
    'pct.change.hint.two-steps': 'Calcule d’abord combien de francs représente la variation.',
    'pct.change.hint.share': 'Maintenant, c’est {share} de l’ancienne valeur.',
    'pct.change.hint.hundred': 'L’ancienne valeur, c’est {whole}.',
    'pct.change.hint.old': 'Les pour cent se rapportent toujours à l’ancien prix, {G}.',
    'pct.change.hint.diff': `Combien de pour cent représentent {d} sur {G}${NNBSP}?`,
    'pct.change.hint.back': '{N}, c’est {share} de l’ancien prix, pas {whole}.',
    'pct.change.hint.back-one': `{one} de l’ancien prix${NBSP}: {calc}`,
    'pct.change.hint.second':
      'La deuxième variation se rapporte à la nouvelle valeur, pas à la valeur de départ.',
    'pct.change.hint.first': 'Après la première variation, on a {A}.',
    'pct.change.feedback.only-change':
      '{dir, select, up {C’est seulement l’augmentation. Ajoute-la à l’ancien prix.} other {C’est seulement le rabais. On demande combien tu paies.}}',
    'pct.change.feedback.pct-as-francs': '{p}, ce n’est pas {francs}. Calcule d’abord {p} de {G}.',
    'pct.change.feedback.rate-of-new':
      'Tu as comparé avec le nouveau prix, {N}. La variation en pour cent se rapporte toujours à l’ancien prix, {G}.',
    'pct.change.feedback.reverse-on-new':
      'Les {p} se rapportent à l’ancien prix, pas à {N}. {N}, c’est {share} de l’ancien prix.',

    'pct.interest.months': '{m, plural, one {# mois} other {# mois}}',
    'pct.interest.days': '{d, plural, one {# jour} other {# jours}}',
    'pct.interest.prompt.year': `{ctx, select, savings {Un compte d’épargne contient {K}. Le taux d’intérêt est de {p} par an.} other {Supposons qu’un compte contienne {K} à un taux d’intérêt de {p} par an.}} Combien d’intérêts reçoit-on en un an${NNBSP}?`,
    'pct.interest.prompt.balance': `{ctx, select, savings {Un compte d’épargne contient {K}. Le taux d’intérêt est de {p} par an.} other {Supposons qu’un compte contienne {K} à un taux d’intérêt de {p} par an.}} Combien y a-t-il sur le compte après un an${NNBSP}?`,
    'pct.interest.prompt.months': `{ctx, select, late {Une facture de {K} est payée avec {months} de retard. L’intérêt moratoire est de {p} par an. Combien d’intérêts moratoires s’ajoutent${NNBSP}?} other {Supposons que {K} restent {months} sur un compte à un taux de {p} par an. Combien d’intérêts reçoit-on${NNBSP}?}}`,
    'pct.interest.prompt.rate': `Un capital de {K} rapporte {Z} d’intérêts en un an. Quel est le taux d’intérêt${NNBSP}?`,
    'pct.interest.prompt.capital': `À un taux de {p} par an, un capital rapporte {Z} d’intérêts en un an. Quel est ce capital${NNBSP}?`,
    'pct.interest.prompt.days': `Supposons que {K} restent {days} jours sur un compte à un taux de {p} par an. Compte 360 jours par an. Combien d’intérêts reçoit-on${NNBSP}?`,
    'pct.interest.step.year': 'L’intérêt pour un an est de {Z}.',
    'pct.interest.step.balance': `Capital et intérêt ensemble${NBSP}: {calc}. Après un an, il y a {B} sur le compte.`,
    'pct.interest.step.months': `Pour {months}, on n’en reçoit qu’une partie${NBSP}: {calc}`,
    'pct.interest.step.days': `Pour {days} jours sur 360${NBSP}: {calc}`,
    'pct.interest.step.result': 'L’intérêt est de {Z}.',
    'pct.interest.step.how-many': `Combien de fois {one} entre-t-il dans l’intérêt de {Z}${NNBSP}? {calc}`,
    'pct.interest.step.rate-result': 'Le taux d’intérêt est de {p} par an.',
    'pct.interest.step.capital-result': 'Le capital est de {K}.',
    'pct.interest.hint.year': 'L’intérêt pour un an, c’est {p} du capital.',
    'pct.interest.hint.one': '{one} de {K}, c’est {v}.',
    'pct.interest.hint.balance': 'Après un an, l’intérêt s’ajoute au capital.',
    'pct.interest.hint.months':
      'Calcule d’abord l’intérêt pour une année entière, puis pour {months}.',
    'pct.interest.hint.month': 'Un mois, c’est un douzième de l’année.',
    'pct.interest.hint.days-first': 'Calcule d’abord l’intérêt pour une année entière.',
    'pct.interest.hint.days': `Ici, l’année compte 360 jours${NBSP}: divise l’intérêt annuel par 360 et multiplie par le nombre de jours.`,
    'pct.interest.hint.rate': `Combien de pour cent du capital représente l’intérêt${NNBSP}?`,
    'pct.interest.hint.capital': '{p} du capital valent {Z}. Le capital, c’est {whole}.',
    'pct.interest.feedback.time-ignored':
      'C’est l’intérêt pour une année entière. On demande l’intérêt pour {time}.',
    'pct.interest.feedback.months-as-years':
      'Tu as multiplié par {m} comme s’il s’agissait de {m} ans. Un mois n’est qu’un douzième de l’année.',
    'pct.interest.feedback.balance-confused': `{ask, select, balance {C’est seulement l’intérêt. On demande combien il y a sur le compte${NBSP}: capital et intérêt.} other {C’est le capital et l’intérêt ensemble. On demande seulement l’intérêt.}}`,
  },
  'it-CH': {
    'pct.pct': '{a, select, l {l’{p}%} lo {lo {p}%} other {il {p}%}}',
    'pct.pct.spoken':
      '{a, select, l {l’{p} percento} lo {lo {p} percento} other {il {p} percento}}',
    'pct.label': '{p}%',
    'pct.money': 'fr. {x}',
    'pct.money.spoken':
      '{cents, select, none {{fr, plural, one {# franco} other {# franchi}}} other {{fr, plural, one {# franco} other {# franchi}} e {rp}}}',
    'pct.unit.money': 'fr.',

    'pct.step.bench':
      '{part, select, half {La metà} quarter {Un quarto} fifth {Un quinto} tenth {Un decimo} twentieth {Un ventesimo} other {Un centesimo}} è {p}: {calc}',
    'pct.step.ten': 'Un decimo è {ten}: {calc}',
    'pct.step.five': 'La metà di questo è {five}: {calc}',
    'pct.step.sum': 'Somma: {p} è {tens} più {five}: {calc}',
    'pct.step.times': 'Poi: {p} è {k} volte tanto: {calc}',
    'pct.step.one': 'Un centesimo è {one}: {calc}',
    'pct.step.factor': 'Con il fattore basta un solo passo: {calc}',
    'pct.step.base-bench': 'Quindi {whole} è {k} volte {p}: {calc}',
    'pct.step.base-ten': 'Prima calcola {ten}: {calc}',
    'pct.step.base-one': 'Prima calcola {one}: {calc}',
    'pct.step.base-hundred': 'Quindi {whole} è {k} volte {from}: {calc}',

    'pct.of.prompt.bare': 'Quanto fa {p} di {G}?',
    'pct.of.prompt.bar': 'L’intera striscia vale {G}. Quanto fa {p} della striscia?',
    'pct.of.prompt.discount':
      'Un prezzo di {G} viene ridotto. Lo sconto è {p}. A quanti franchi corrisponde lo sconto?',
    'pct.of.prompt.estimate': 'Quanto fa circa {p} di {G}? Stima senza calcolare esattamente.',
    'pct.of.step.result': 'Quindi {p} di {G} fa {P}.',
    'pct.of.hint.bench':
      'Comincia con una percentuale semplice: la metà è {half}, un decimo è {ten}, un centesimo è {one}.',
    'pct.of.hint.first': 'Per cominciare: {p} di {G} fa {v}.',
    'pct.of.feedback.divided-by-pct':
      'Hai diviso per il numero della percentuale. Una percentuale indica centesimi. Per confronto: {ten} di {G} fa {tenth}.',
    'pct.of.feedback.no-hundredth':
      'Il tuo risultato è più grande di {G}. Una parte non è mai più grande del tutto: per cento significa centesimi.',
    'pct.of.feedback.new-value-given':
      'Questo è il prezzo dopo lo sconto. Si chiede lo sconto stesso: {p} di {G}.',

    'pct.rate.prompt.bare': 'Quale percentuale è {P} su {G}?',
    'pct.rate.prompt.bare-round': 'Quale percentuale è {P} su {G}? Arrotonda a un decimale.',
    'pct.rate.prompt.class':
      '{P} allievi su {G} {group, select, class {di una classe} other {di una scuola}} vengono in bicicletta. Quale percentuale è?',
    'pct.rate.prompt.class-round':
      '{P} allievi su {G} {group, select, class {di una classe} other {di una scuola}} vengono in bicicletta. Quale percentuale è? Arrotonda a un decimale.',
    'pct.rate.prompt.field': 'Quale percentuale del campo è colorata?',
    'pct.rate.prompt.estimate': '{P} su {G}: circa quale percentuale è?',
    'pct.rate.step.field': '{P} caselle su {G} sono colorate.',
    'pct.rate.step.fraction': '{P} su {G} è la frazione {calc}.',
    'pct.rate.step.reduce': 'Semplifica: {calc}',
    'pct.rate.step.expand': 'Amplifica in centesimi: {calc}',
    'pct.rate.step.percent': '{frac} è {p}.',
    'pct.rate.step.divide': 'Dividi: {calc}',
    'pct.rate.step.divide-repeating': 'Dividi: {calc} = {d}… Arrotondato, è {p}.',
    'pct.rate.step.divide-repeating.spoken':
      'Dividi: {calc} uguale {d} e così via. Arrotondato, è {p}.',
    'pct.rate.step.result': 'Quindi {P} su {G} è {p}.',
    'pct.rate.step.result-rounded': 'Quindi {P} su {G} è, arrotondato, {p}.',
    'pct.rate.hint.fraction': 'Scrivi la parte come frazione: {frac}.',
    'pct.rate.hint.hundredths': 'Semplifica o amplifica la frazione fino ai centesimi.',
    'pct.rate.hint.divide': 'Dividi {P} per {G}. I centesimi sono percentuali.',
    'pct.rate.feedback.part-as-pct':
      'Hai preso la parte come percentuale. Funziona solo se il tutto è 100. Qui il tutto è {G}.',
    'pct.rate.feedback.inverted':
      'La parte {P} è più piccola del tutto {G}, quindi la percentuale resta sotto {whole}. Dividi la parte per il tutto.',
    'pct.rate.feedback.not-times-100':
      'Ti sei fermato a {x}. Ma {x} è {p}: moltiplica ancora per 100.',

    'pct.base.prompt.bare': 'Sai che {p} di un numero fa {P}. Qual è il numero?',
    'pct.base.prompt.bar': 'Sulla striscia, {p} vale {P}. Quanto vale {whole}?',
    'pct.base.prompt.goal':
      'Risparmi per una bicicletta. Hai già {P}: è {p} del prezzo. Quanto costa la bicicletta?',
    'pct.base.prompt.estimate': 'Sai che {p} di un numero fa {P}. Circa quanto vale il numero?',
    'pct.base.step.result': 'Il tutto vale {G}.',
    'pct.base.hint.whole': 'Il tutto è {whole}. È più grande di {P}.',
    'pct.base.hint.times': 'Pensa: {whole} è {k} volte {p}.',
    'pct.base.hint.ten': 'Calcola prima {ten}: {v}.',
    'pct.base.hint.one': 'Calcola prima {one}: {v}.',
    'pct.base.feedback.pct-of-given':
      'Hai calcolato {p} di {P}. Ma {P} è già la parte. Si cerca il tutto, che è più grande.',
    'pct.base.feedback.one-percent-only':
      'Con {v} hai solo {one}. Continua: calcola anche {whole}.',

    'pct.estimate.hint.round': 'Arrotonda a numeri semplici. Poi calcola a mente.',
    'pct.estimate.hint.near': 'Nota: {p} è quasi {b}, e {G} è quasi {B}.',
    'pct.estimate.hint.rate': 'Nota: {P} è quasi {PB}, e {G} è quasi {B}.',
    'pct.estimate.hint.base': 'Nota: {p} è quasi {b}, e {P} è quasi {PB}.',
    'pct.estimate.step.round': 'Arrotonda: {p} è quasi {b}; {G} è quasi {B}.',
    'pct.estimate.step.of': 'Calcola: {b} di {B} fa {E}. Il risultato è quindi circa {E}.',
    'pct.estimate.step.rate': '{P} su {G} è circa {PB} su {B}: {calc}.',
    'pct.estimate.step.rate-result': 'È circa {p}.',
    'pct.estimate.step.base-round': 'Arrotonda: {p} è quasi {b}; {P} è quasi {PB}.',
    'pct.estimate.step.base': 'Se {b} fa {PB}, allora {whole} fa circa {E}.',

    'pct.change.prompt.sale':
      'Durante i saldi, un prezzo di {G} viene ridotto. Lo sconto è {p}. Quanto paghi?',
    'pct.change.prompt.raise': 'Un prezzo di {G} aumenta. L’aumento è {p}. Qual è il nuovo prezzo?',
    'pct.change.prompt.vat':
      'Un prezzo senza IVA è {G}. Si aggiunge l’IVA, per esempio {p}. Qual è il prezzo IVA inclusa?',
    'pct.change.prompt.factor-up':
      'Un valore aumenta: l’aumento è {p}. Per quale fattore moltiplichi il valore vecchio?',
    'pct.change.prompt.factor-down':
      'Un valore diminuisce: la diminuzione è {p}. Per quale fattore moltiplichi il valore vecchio?',
    'pct.change.prompt.rate-up': 'Un prezzo sale da {G} a {N}. Di quanto per cento è salito?',
    'pct.change.prompt.rate-down': 'Un prezzo scende da {G} a {N}. Di quanto per cento è sceso?',
    'pct.change.prompt.back-sale':
      'Dopo lo sconto una giacca costa ancora {N}. Lo sconto era {p}. Quanto costava prima?',
    'pct.change.prompt.back-vat':
      'Un prezzo IVA inclusa è {N}. L’IVA è per esempio {p}. Qual è il prezzo senza IVA?',
    'pct.change.prompt.twice':
      'Un prezzo di {G} cambia due volte: prima {c1}, poi {c2}. Qual è il prezzo adesso?',
    'pct.change.word.up': '{p} in più',
    'pct.change.word.down': '{p} in meno',
    'pct.change.step.new':
      '{dir, select, up {Aggiungi l’aumento: {calc}} other {Togli lo sconto: {calc}}}',
    'pct.change.step.result': 'Il nuovo prezzo è {N}.',
    'pct.change.step.factor':
      '{dir, select, up {Dopo l’aumento, il nuovo valore è {share} del valore vecchio.} other {Dopo la diminuzione, resta {share} del valore vecchio.}} Il fattore è {f}.',
    'pct.change.step.times': 'Moltiplica per il fattore: {calc}',
    'pct.change.step.factor-result': 'Moltiplichi quindi per {f}.',
    'pct.change.step.diff': 'La variazione in franchi: {calc}',
    'pct.change.step.of-old': 'Confronta con il prezzo vecchio: {d} su {G}.',
    'pct.change.step.rate-result':
      '{dir, select, up {L’aumento del prezzo è {p}.} other {La diminuzione del prezzo è {p}.}}',
    'pct.change.step.back-share':
      '{dir, select, up {Con l’IVA si paga {share} del prezzo senza IVA. Quindi il prezzo {N} è {share}.} other {Dopo lo sconto resta {share}. Quindi il prezzo {N} è {share} del prezzo vecchio.}}',
    'pct.change.step.back-factor': 'Per tornare indietro dividi per il fattore {f}: {calc}',
    'pct.change.step.back-one': 'Calcola {one}: {calc}',
    'pct.change.step.back-hundred': 'Poi {whole} è 100 volte tanto: {calc}',
    'pct.change.step.back-result':
      '{ctx, select, vat {Senza IVA costa {G}.} other {Prima costava {G}.}}',
    'pct.change.step.first': 'Prima variazione: {calc}',
    'pct.change.step.second': 'La seconda variazione parte da {A}: {calc}',
    'pct.change.hint.two-steps': 'Calcola prima a quanti franchi corrisponde la variazione.',
    'pct.change.hint.share': 'Adesso è {share} del valore vecchio.',
    'pct.change.hint.hundred': 'Il valore vecchio è {whole}.',
    'pct.change.hint.old': 'Le percentuali si riferiscono sempre al prezzo vecchio, {G}.',
    'pct.change.hint.diff': 'Quale percentuale è {d} su {G}?',
    'pct.change.hint.back': 'Il prezzo {N} è {share} del prezzo vecchio, non {whole}.',
    'pct.change.hint.back-one': 'Calcola {one} del prezzo vecchio: {calc}',
    'pct.change.hint.second':
      'La seconda variazione si riferisce al nuovo valore, non a quello iniziale.',
    'pct.change.hint.first': 'Dopo la prima variazione il prezzo è {A}.',
    'pct.change.feedback.only-change':
      '{dir, select, up {Questo è solo l’aumento. Aggiungilo al prezzo vecchio.} other {Questo è solo lo sconto. Si chiede quanto paghi.}}',
    'pct.change.feedback.pct-as-francs':
      'Attenzione: {p} non è {francs}. Calcola prima {p} di {G}.',
    'pct.change.feedback.rate-of-new':
      'Hai confrontato con il prezzo nuovo, {N}. La variazione percentuale si riferisce sempre al prezzo vecchio, {G}.',
    'pct.change.feedback.reverse-on-new':
      'La percentuale ({p}) si riferisce al prezzo vecchio, non a {N}. Il prezzo {N} è {share} del prezzo vecchio.',

    'pct.interest.months': '{m, plural, one {# mese} other {# mesi}}',
    'pct.interest.days': '{d, plural, one {# giorno} other {# giorni}}',
    'pct.interest.prompt.year':
      '{ctx, select, savings {Su un conto di risparmio ci sono {K}. Il tasso d’interesse annuo è {p}.} other {Supponiamo che su un conto ci siano {K} e che il tasso d’interesse annuo sia {p}.}} Quanto interesse si riceve in un anno?',
    'pct.interest.prompt.balance':
      '{ctx, select, savings {Su un conto di risparmio ci sono {K}. Il tasso d’interesse annuo è {p}.} other {Supponiamo che su un conto ci siano {K} e che il tasso d’interesse annuo sia {p}.}} Quanto c’è sul conto dopo un anno?',
    'pct.interest.prompt.months':
      '{ctx, select, late {Una fattura di {K} viene pagata con {months} di ritardo. L’interesse di mora annuo è {p}. Quanto interesse di mora si aggiunge?} other {Supponiamo che {K} restino su un conto per {months} e che il tasso d’interesse annuo sia {p}. Quanto interesse si riceve?}}',
    'pct.interest.prompt.rate':
      'Un capitale di {K} frutta {Z} di interesse in un anno. Qual è il tasso d’interesse?',
    'pct.interest.prompt.capital':
      'Il tasso d’interesse annuo è {p}. Un capitale frutta {Z} di interesse in un anno. Quanto è il capitale?',
    'pct.interest.prompt.days':
      'Supponiamo che {K} restino su un conto per {days} giorni e che il tasso d’interesse annuo sia {p}. Calcola con 360 giorni all’anno. Quanto interesse si riceve?',
    'pct.interest.step.year': 'L’interesse per un anno è {Z}.',
    'pct.interest.step.balance':
      'Capitale e interesse insieme: {calc}. Dopo un anno sul conto ci sono {B}.',
    'pct.interest.step.months': 'Per {months} se ne riceve solo una parte: {calc}',
    'pct.interest.step.days': 'Per {days} giorni su 360: {calc}',
    'pct.interest.step.result': 'L’interesse è {Z}.',
    'pct.interest.step.how-many': 'Quante volte sta {one} nell’interesse di {Z}? {calc}',
    'pct.interest.step.rate-result': 'Il tasso d’interesse annuo è {p}.',
    'pct.interest.step.capital-result': 'Il capitale è {K}.',
    'pct.interest.hint.year': 'L’interesse per un anno è {p} del capitale.',
    'pct.interest.hint.one': 'Calcola: {one} di {K} fa {v}.',
    'pct.interest.hint.balance': 'Dopo un anno l’interesse si aggiunge al capitale.',
    'pct.interest.hint.months': 'Calcola prima l’interesse per un anno intero, poi per {months}.',
    'pct.interest.hint.month': 'Un mese è un dodicesimo dell’anno.',
    'pct.interest.hint.days-first': 'Calcola prima l’interesse per un anno intero.',
    'pct.interest.hint.days':
      'Qui l’anno ha 360 giorni: dividi l’interesse annuo per 360 e moltiplica per il numero di giorni.',
    'pct.interest.hint.rate': 'Quale percentuale del capitale è l’interesse?',
    'pct.interest.hint.capital': 'Sai che {p} del capitale fa {Z}. Il capitale è {whole}.',
    'pct.interest.feedback.time-ignored':
      'Questo è l’interesse per un anno intero. Si chiede l’interesse per {time}.',
    'pct.interest.feedback.months-as-years':
      'Hai moltiplicato per {m}, come se fossero {m} anni. Un mese è solo un dodicesimo dell’anno.',
    'pct.interest.feedback.balance-confused':
      '{ask, select, balance {Questo è solo l’interesse. Si chiede quanto c’è sul conto: capitale e interesse.} other {Questo è capitale e interesse insieme. Si chiede solo l’interesse.}}',
  },
  en: {
    'pct.pct': '{p}%',
    'pct.pct.spoken': '{p} percent',
    'pct.label': '{p}%',
    'pct.money': 'CHF {x}',
    'pct.money.spoken':
      '{cents, select, none {{fr, plural, one {# franc} other {# francs}}} other {{fr, plural, one {# franc} other {# francs}} {rp}}}',
    'pct.unit.money': 'CHF',

    'pct.step.bench':
      '{p} is {part, select, half {half} quarter {a quarter} fifth {a fifth} tenth {a tenth} twentieth {a twentieth} other {a hundredth}}: {calc}',
    'pct.step.ten': '{ten} is a tenth: {calc}',
    'pct.step.five': '{five} is half of that: {calc}',
    'pct.step.sum': '{p} is {tens} plus {five}: {calc}',
    'pct.step.times': '{p} is {k} times as much: {calc}',
    'pct.step.one': '{one} is a hundredth: {calc}',
    'pct.step.factor': 'With the factor it takes one step: {calc}',
    'pct.step.base-bench': '{whole} is {k} times {p}: {calc}',
    'pct.step.base-ten': 'From {p} to {ten}: {calc}',
    'pct.step.base-one': 'From {p} to {one}: {calc}',
    'pct.step.base-hundred': '{whole} is {k} times {from}: {calc}',

    'pct.of.prompt.bare': 'What is {p} of {G}?',
    'pct.of.prompt.bar': 'The whole bar is {G}. What is {p} of it?',
    'pct.of.prompt.discount': 'A price of {G} is reduced by {p}. How many francs is the discount?',
    'pct.of.prompt.estimate':
      'About how much is {p} of {G}? Estimate without working it out exactly.',
    'pct.of.step.result': '{p} of {G} is {P}.',
    'pct.of.hint.bench':
      'Start with an easy percentage: {half} is half, {ten} a tenth, {one} a hundredth.',
    'pct.of.hint.first': '{p} of {G} is {v}.',
    'pct.of.feedback.divided-by-pct':
      'You divided by the percentage. {p} means that many hundredths. Compare: {ten} of {G} is {tenth}.',
    'pct.of.feedback.no-hundredth':
      'Your result is bigger than {G}. A part is never bigger than the whole: percent means hundredths.',
    'pct.of.feedback.new-value-given':
      'That is the price after the discount. The question asks for the discount itself: {p} of {G}.',

    'pct.rate.prompt.bare': 'What percentage of {G} is {P}?',
    'pct.rate.prompt.bare-round': 'What percentage of {G} is {P}? Round to one decimal place.',
    'pct.rate.prompt.class':
      '{P} of the {G} pupils {group, select, class {in a class} other {at a school}} come by bike. What percentage is that?',
    'pct.rate.prompt.class-round':
      '{P} of the {G} pupils {group, select, class {in a class} other {at a school}} come by bike. What percentage is that? Round to one decimal place.',
    'pct.rate.prompt.field': 'What percentage of the field is coloured?',
    'pct.rate.prompt.estimate': '{P} out of {G}: about what percentage is that?',
    'pct.rate.step.field': '{P} of the {G} squares are coloured.',
    'pct.rate.step.fraction': '{P} out of {G} is the fraction {calc}.',
    'pct.rate.step.reduce': 'Simplify: {calc}',
    'pct.rate.step.expand': 'Expand to hundredths: {calc}',
    'pct.rate.step.percent': '{frac} is {p}.',
    'pct.rate.step.divide': 'Divide: {calc}',
    'pct.rate.step.divide-repeating': 'Divide: {calc} = {d}… Rounded, that is {p}.',
    'pct.rate.step.divide-repeating.spoken':
      'Divide: {calc} equals {d} and so on. Rounded, that is {p}.',
    'pct.rate.step.result': '{P} out of {G} is {p}.',
    'pct.rate.step.result-rounded': '{P} out of {G} is {p}, rounded.',
    'pct.rate.hint.fraction': 'Write the share as a fraction: {frac}.',
    'pct.rate.hint.hundredths': 'Simplify or expand the fraction to hundredths.',
    'pct.rate.hint.divide': 'Divide {P} by {G}. Hundredths are percent.',
    'pct.rate.feedback.part-as-pct':
      'You took the part as the percentage. That only works when the whole is 100. Here the whole is {G}.',
    'pct.rate.feedback.inverted':
      'The part {P} is smaller than the whole {G}, so it is less than {whole}. Divide the part by the whole.',
    'pct.rate.feedback.not-times-100': 'You stopped at {x}. {x} is {p}: multiply by 100 as well.',

    'pct.base.prompt.bare': '{p} of a number is {P}. What is the number?',
    'pct.base.prompt.bar': '{p} is {P}. How much is {whole}?',
    'pct.base.prompt.goal':
      'You are saving for a bike. You already have {P}, which is {p} of the price. How much does the bike cost?',
    'pct.base.prompt.estimate': '{p} of a number is {P}. About how big is the number?',
    'pct.base.step.result': 'The whole is {G}.',
    'pct.base.hint.whole': 'The whole is {whole}. It is bigger than {P}.',
    'pct.base.hint.times': '{whole} is {k} times {p}.',
    'pct.base.hint.ten': 'First work out {ten}: {v}.',
    'pct.base.hint.one': 'First work out {one}: {v}.',
    'pct.base.feedback.pct-of-given':
      'You worked out {p} of {P}. But {P} is already the part. The question asks for the whole, which is bigger.',
    'pct.base.feedback.one-percent-only': '{v} is only {one}. Carry on to {whole}.',

    'pct.estimate.hint.round': 'Round to easy numbers. Then work it out in your head.',
    'pct.estimate.hint.near': '{p} is nearly {b}, and {G} is nearly {B}.',
    'pct.estimate.hint.rate': '{P} is nearly {PB}, and {G} is nearly {B}.',
    'pct.estimate.hint.base': '{p} is nearly {b}, and {P} is nearly {PB}.',
    'pct.estimate.step.round': 'Round: {p} is nearly {b}; {G} is nearly {B}.',
    'pct.estimate.step.of': '{b} of {B} is {E}. So the result is about {E}.',
    'pct.estimate.step.rate': '{P} out of {G} is about {PB} out of {B}: {calc}.',
    'pct.estimate.step.rate-result': 'That is about {p}.',
    'pct.estimate.step.base-round': 'Round: {p} is nearly {b}; {P} is nearly {PB}.',
    'pct.estimate.step.base': 'If {b} is {PB}, then {whole} is about {E}.',

    'pct.change.prompt.sale':
      'In a sale there is a {p} discount on a price of {G}. How much do you pay?',
    'pct.change.prompt.raise': 'A price of {G} rises by {p}. What is the new price?',
    'pct.change.prompt.vat':
      'A price without VAT is {G}. VAT is added, for example {p}. What is the price including VAT?',
    'pct.change.prompt.factor-up':
      'A value increases by {p}. What factor do you multiply the old value by?',
    'pct.change.prompt.factor-down':
      'A value decreases by {p}. What factor do you multiply the old value by?',
    'pct.change.prompt.rate-up': 'A price rises from {G} to {N}. By what percentage has it risen?',
    'pct.change.prompt.rate-down':
      'A price falls from {G} to {N}. By what percentage has it fallen?',
    'pct.change.prompt.back-sale':
      'After a {p} discount, a jacket costs {N}. How much did it cost before?',
    'pct.change.prompt.back-vat':
      'A price including VAT is {N}. VAT is, for example, {p}. What is the price without VAT?',
    'pct.change.prompt.twice': 'A price of {G} is first {c1}, then {c2}. What is the price now?',
    'pct.change.word.up': 'raised by {p}',
    'pct.change.word.down': 'lowered by {p}',
    'pct.change.step.new':
      '{dir, select, up {Add the increase: {calc}} other {Subtract the discount: {calc}}}',
    'pct.change.step.result': 'The new price is {N}.',
    'pct.change.step.factor':
      '{dir, select, up {After an increase of {p}, it is {share} of the old value.} other {After a decrease of {p}, {share} of the old value is left.}} The factor is {f}.',
    'pct.change.step.times': 'Multiply by the factor: {calc}',
    'pct.change.step.factor-result': 'So you multiply by {f}.',
    'pct.change.step.diff': 'The change in francs: {calc}',
    'pct.change.step.of-old': 'Compare with the old price: {d} out of {G}.',
    'pct.change.step.rate-result':
      '{dir, select, up {The price has risen by {p}.} other {The price has fallen by {p}.}}',
    'pct.change.step.back-share':
      '{dir, select, up {With VAT you pay {share} of the price without VAT. So {N} is {share}.} other {After a {p} discount, {share} is left. So {N} is {share} of the old price.}}',
    'pct.change.step.back-factor': 'To go back, divide by the factor {f}: {calc}',
    'pct.change.step.back-one': 'Work out {one}: {calc}',
    'pct.change.step.back-hundred': '{whole} is 100 times as much: {calc}',
    'pct.change.step.back-result':
      '{ctx, select, vat {Without VAT it costs {G}.} other {Before, it cost {G}.}}',
    'pct.change.step.first': 'The first change: {calc}',
    'pct.change.step.second': 'The second change starts from {A}: {calc}',
    'pct.change.hint.two-steps': 'First work out how many francs the change is.',
    'pct.change.hint.share': 'Now it is {share} of the old value.',
    'pct.change.hint.hundred': 'The old value is {whole}.',
    'pct.change.hint.old': 'The percentages always refer to the old price, {G}.',
    'pct.change.hint.diff': 'What percentage of {G} is {d}?',
    'pct.change.hint.back': '{N} is {share} of the old price, not {whole}.',
    'pct.change.hint.back-one': '{one} of the old price: {calc}',
    'pct.change.hint.second':
      'The second change refers to the new value, not to the starting value.',
    'pct.change.hint.first': 'After the first change, it is {A}.',
    'pct.change.feedback.only-change':
      '{dir, select, up {That is only the increase. Add it to the old price.} other {That is only the discount. The question asks how much you pay.}}',
    'pct.change.feedback.pct-as-francs': '{p} is not {francs}. First work out {p} of {G}.',
    'pct.change.feedback.rate-of-new':
      'You compared with the new price, {N}. A percentage change always refers to the old price, {G}.',
    'pct.change.feedback.reverse-on-new':
      'The {p} refers to the old price, not to {N}. {N} is {share} of the old price.',

    'pct.interest.months': '{m, plural, one {# month} other {# months}}',
    'pct.interest.days': '{d, plural, one {# day} other {# days}}',
    'pct.interest.prompt.year':
      '{ctx, select, savings {A savings account holds {K}. The interest rate is {p} a year.} other {Suppose an account holds {K} at an interest rate of {p} a year.}} How much interest is paid in one year?',
    'pct.interest.prompt.balance':
      '{ctx, select, savings {A savings account holds {K}. The interest rate is {p} a year.} other {Suppose an account holds {K} at an interest rate of {p} a year.}} How much is in the account after one year?',
    'pct.interest.prompt.months':
      '{ctx, select, late {An invoice for {K} is paid {months} late. The default interest is {p} a year. How much default interest is added?} other {Suppose {K} stays in an account for {months} at an interest rate of {p} a year. How much interest is paid?}}',
    'pct.interest.prompt.rate':
      'A capital of {K} earns {Z} interest in one year. What is the interest rate?',
    'pct.interest.prompt.capital':
      'At an interest rate of {p} a year, a capital earns {Z} interest in one year. How big is the capital?',
    'pct.interest.prompt.days':
      'Suppose {K} stays in an account for {days} days at an interest rate of {p} a year. Count 360 days in a year. How much interest is paid?',
    'pct.interest.step.year': 'The interest for one year is {Z}.',
    'pct.interest.step.balance':
      'Capital and interest together: {calc}. After one year the account holds {B}.',
    'pct.interest.step.months': 'For {months} you get only part of it: {calc}',
    'pct.interest.step.days': 'For {days} of 360 days: {calc}',
    'pct.interest.step.result': 'The interest is {Z}.',
    'pct.interest.step.how-many': 'How many times does {one} go into the interest of {Z}? {calc}',
    'pct.interest.step.rate-result': 'The interest rate is {p} a year.',
    'pct.interest.step.capital-result': 'The capital is {K}.',
    'pct.interest.hint.year': 'The interest for one year is {p} of the capital.',
    'pct.interest.hint.one': '{one} of {K} is {v}.',
    'pct.interest.hint.balance': 'After one year, the interest is added to the capital.',
    'pct.interest.hint.months': 'First work out the interest for a whole year, then for {months}.',
    'pct.interest.hint.month': 'A month is a twelfth of the year.',
    'pct.interest.hint.days-first': 'First work out the interest for a whole year.',
    'pct.interest.hint.days':
      'Here a year has 360 days: divide the yearly interest by 360 and multiply by the number of days.',
    'pct.interest.hint.rate': 'What percentage of the capital is the interest?',
    'pct.interest.hint.capital': '{p} of the capital is {Z}. The capital is {whole}.',
    'pct.interest.feedback.time-ignored':
      'That is the interest for a whole year. The question asks for the interest for {time}.',
    'pct.interest.feedback.months-as-years':
      'You multiplied by {m} as if it were {m} years. A month is only a twelfth of the year.',
    'pct.interest.feedback.balance-confused':
      '{ask, select, balance {That is only the interest. The question asks how much is in the account: capital and interest.} other {That is capital and interest together. The question asks only for the interest.}}',
  },
  rm: {
    'pct.pct': `{p}${NBSP}%`,
    'pct.pct.spoken': '{p} procent',
    'pct.label': `{p}${NBSP}%`,
    'pct.money': '{cents, select, none {fr. {x}.–} other {fr. {x}}}',
    'pct.money.spoken': '{cents, select, none {{fr} francs} other {{fr} francs {rp}}}',
    'pct.unit.money': 'fr.',

    'pct.step.bench':
      '{p} èn {part, select, half {la mesadad} quarter {in quart} fifth {in tschintgavel} tenth {in dieschavel} twentieth {in ventgavel} other {in tschientavel}}: {calc}',
    'pct.step.ten': '{ten} èn in dieschavel: {calc}',
    'pct.step.five': '{five} èn la mesadad da quai: {calc}',
    'pct.step.sum': '{p} èn {tens} plus {five}: {calc}',
    'pct.step.times': '{p} èn {k} giadas uschè bler: {calc}',
    'pct.step.one': '{one} è in tschientavel: {calc}',
    'pct.step.factor': 'Cun il factur va quai en in pass: {calc}',
    'pct.step.base-bench': '{whole} èn {k} giadas {p}: {calc}',
    'pct.step.base-ten': 'Da {p} a {ten}: {calc}',
    'pct.step.base-one': 'Da {p} a {one}: {calc}',
    'pct.step.base-hundred': '{whole} èn {k} giadas {from}: {calc}',

    'pct.of.prompt.bare': 'Quant èn {p} da {G}?',
    'pct.of.prompt.bar': 'L’entira strivla è {G}. Quant èn {p} da quai?',
    'pct.of.prompt.discount': 'In pretsch da {G} vegn reducì per {p}. Quants francs rabat èn quai?',
    'pct.of.prompt.estimate': 'Var quant èn {p} da {G}? Stima senza quintar exactamain.',
    'pct.of.step.result': '{p} da {G} èn {P}.',
    'pct.of.hint.bench':
      'Cumenza cun in procent simpel: {half} èn la mesadad, {ten} in dieschavel, {one} in tschientavel.',
    'pct.of.hint.first': '{p} da {G} èn {v}.',
    'pct.of.feedback.divided-by-pct':
      'Ti has dividì tras il procent. {p} munta uschè blers tschientavels. Per cumparegliar: {ten} da {G} èn {tenth}.',
    'pct.of.feedback.no-hundredth':
      'Tes resultat è pli grond che {G}. Ina part n’è mai pli gronda ch’il tut: procent munta tschientavels.',
    'pct.of.feedback.new-value-given':
      'Quai è il pretsch suenter il rabat. Dumandà è il rabat sez: {p} da {G}.',

    'pct.rate.prompt.bare': 'Quants procents èn {P} da {G}?',
    'pct.rate.prompt.bare-round':
      'Quants procents èn {P} da {G}? Arrundescha sin ina posiziun decimala.',
    'pct.rate.prompt.class':
      '{P} da {G} uffants {group, select, class {d’ina classa} other {d’ina scola}} vegnan cun il velo. Quants procents èn quai?',
    'pct.rate.prompt.class-round':
      '{P} da {G} uffants {group, select, class {d’ina classa} other {d’ina scola}} vegnan cun il velo. Quants procents èn quai? Arrundescha sin ina posiziun decimala.',
    'pct.rate.prompt.field': 'Quants procents dal champ èn colurads?',
    'pct.rate.prompt.estimate': '{P} da {G}: var quants procents èn quai?',
    'pct.rate.step.field': '{P} da {G} quaderets èn colurads.',
    'pct.rate.step.fraction': '{P} da {G} è la fracziun {calc}.',
    'pct.rate.step.reduce': 'Simplifitgescha: {calc}',
    'pct.rate.step.expand': 'Amplifitgescha sin tschientavels: {calc}',
    'pct.rate.step.percent': '{frac} èn {p}.',
    'pct.rate.step.divide': 'Dividescha: {calc}',
    'pct.rate.step.divide-repeating': 'Dividescha: {calc} = {d}… Arrundà èn quai {p}.',
    'pct.rate.step.divide-repeating.spoken':
      'Dividescha: {calc} egual {d} e uschia vinavant. Arrundà èn quai {p}.',
    'pct.rate.step.result': '{P} da {G} èn {p}.',
    'pct.rate.step.result-rounded': '{P} da {G} èn arrundà {p}.',
    'pct.rate.hint.fraction': 'Scriva la part sco fracziun: {frac}.',
    'pct.rate.hint.hundredths': 'Simplifitgescha u amplifitgescha la fracziun sin tschientavels.',
    'pct.rate.hint.divide': 'Dividescha {P} tras {G}. Tschientavels èn procents.',
    'pct.rate.feedback.part-as-pct':
      'Ti has prendì la part sco procent. Quai funcziuna mo, sch’il tut è 100. Qua è il tut {G}.',
    'pct.rate.feedback.inverted':
      'La part {P} è pli pitschna ch’il tut {G}, pia èn quai main che {whole}. Dividescha la part tras il tut.',
    'pct.rate.feedback.not-times-100':
      'Ti has chalà tar {x}. {x} èn {p}: Multiplitgescha anc cun 100.',

    'pct.base.prompt.bare': '{p} d’in dumber èn {P}. Quant grond è il dumber?',
    'pct.base.prompt.bar': '{p} èn {P}. Quant èn {whole}?',
    'pct.base.prompt.goal':
      'Ti spargnas per in velo. Ti has gia {P}, quai èn {p} dal pretsch. Quant custa il velo?',
    'pct.base.prompt.estimate': '{p} d’in dumber èn {P}. Var quant grond è il dumber?',
    'pct.base.step.result': 'Il tut è {G}.',
    'pct.base.hint.whole': 'Il tut èn {whole}. El è pli grond che {P}.',
    'pct.base.hint.times': '{whole} èn {k} giadas {p}.',
    'pct.base.hint.ten': 'Quinta l’emprim {ten}: {v}.',
    'pct.base.hint.one': 'Quinta l’emprim {one}: {v}.',
    'pct.base.feedback.pct-of-given':
      'Ti has quintà {p} da {P}. Ma {P} è gia la part. Tschertgà è il tut, e quel è pli grond.',
    'pct.base.feedback.one-percent-only': 'Cun {v} has ti pir {one}. Quinta vinavant fin {whole}.',

    'pct.estimate.hint.round': 'Arrundescha sin dumbers simpels. Lura va quai a chau.',
    'pct.estimate.hint.near': '{p} è quasi {b}, e {G} è quasi {B}.',
    'pct.estimate.hint.rate': '{P} è quasi {PB}, e {G} è quasi {B}.',
    'pct.estimate.hint.base': '{p} è quasi {b}, e {P} è quasi {PB}.',
    'pct.estimate.step.round': 'Arrundescha: {p} è quasi {b}; {G} è quasi {B}.',
    'pct.estimate.step.of': '{b} da {B} èn {E}. Il resultat è pia var {E}.',
    'pct.estimate.step.rate': '{P} da {G} è var {PB} da {B}: {calc}.',
    'pct.estimate.step.rate-result': 'Quai èn var {p}.',
    'pct.estimate.step.base-round': 'Arrundescha: {p} è quasi {b}; {P} è quasi {PB}.',
    'pct.estimate.step.base': 'Sche {b} èn {PB}, lura èn {whole} var {E}.',

    'pct.change.prompt.sale':
      'Durant la liquidaziun datti {p} rabat sin in pretsch da {G}. Quant pajas ti?',
    'pct.change.prompt.raise': 'In pretsch da {G} crescha per {p}. Quant aut è il nov pretsch?',
    'pct.change.prompt.vat':
      'In pretsch senza taglia sin la plivalur è {G}. Latiers vegn la taglia sin la plivalur, per exempel {p}. Quant aut è il pretsch cun la taglia sin la plivalur?',
    'pct.change.prompt.factor-up':
      'Ina valur crescha per {p}. Cun tge factur multiplitgeschas ti la veglia valur?',
    'pct.change.prompt.factor-down':
      'Ina valur sa reducescha per {p}. Cun tge factur multiplitgeschas ti la veglia valur?',
    'pct.change.prompt.rate-up':
      'In pretsch crescha da {G} sin {N}. Per quants procents è el creschì?',
    'pct.change.prompt.rate-down':
      'In pretsch sa sbassa da {G} sin {N}. Per quants procents è el sa sbassà?',
    'pct.change.prompt.back-sale':
      'Suenter {p} rabat custa ina giacca anc {N}. Quant ha ella custà avant?',
    'pct.change.prompt.back-vat':
      'In pretsch cun la taglia sin la plivalur è {N}. La taglia sin la plivalur è per exempel {p}. Quant aut è il pretsch senza taglia sin la plivalur?',
    'pct.change.prompt.twice':
      'In pretsch da {G} vegn l’emprim {c1} e lura {c2}. Quant aut è el ussa?',
    'pct.change.word.up': 'augmentà per {p}',
    'pct.change.word.down': 'reducì per {p}',
    'pct.change.step.new':
      '{dir, select, up {Agiuntescha l’augment: {calc}} other {Subtrahescha il rabat: {calc}}}',
    'pct.change.step.result': 'Il nov pretsch è {N}.',
    'pct.change.step.factor':
      '{dir, select, up {Suenter in augment da {p} èn quai {share} da la veglia valur.} other {Suenter ina diminuziun da {p} restan {share} da la veglia valur.}} Il factur è {f}.',
    'pct.change.step.times': 'Multiplitgescha cun il factur: {calc}',
    'pct.change.step.factor-result': 'Ti multiplitgeschas pia cun {f}.',
    'pct.change.step.diff': 'La midada en francs: {calc}',
    'pct.change.step.of-old': 'Cumpareglia cun il vegl pretsch: {d} da {G}.',
    'pct.change.step.rate-result':
      '{dir, select, up {Il pretsch è creschì per {p}.} other {Il pretsch è sa sbassà per {p}.}}',
    'pct.change.step.back-share':
      '{dir, select, up {Cun la taglia sin la plivalur pajas ti {share} dal pretsch senza taglia. Pia è il pretsch {N} exact {share}.} other {Suenter {p} rabat restan {share}. Pia è il pretsch {N} exact {share} dal vegl pretsch.}}',
    'pct.change.step.back-factor': 'Per turnar enavos dividas ti tras il factur {f}: {calc}',
    'pct.change.step.back-one': 'Quinta {one}: {calc}',
    'pct.change.step.back-hundred': '{whole} èn 100 giadas uschè bler: {calc}',
    'pct.change.step.back-result':
      '{ctx, select, vat {Senza taglia sin la plivalur custa quai {G}.} other {Avant ha quai custà {G}.}}',
    'pct.change.step.first': 'L’emprima midada: {calc}',
    'pct.change.step.second': 'La segunda midada parta da {A}: {calc}',
    'pct.change.hint.two-steps': 'Quinta l’emprim, quants francs che la midada fa ora.',
    'pct.change.hint.share': 'Ussa èn quai {share} da la veglia valur.',
    'pct.change.hint.hundred': 'La veglia valur èn {whole}.',
    'pct.change.hint.old': 'Ils procents sa refereschan adina al vegl pretsch {G}.',
    'pct.change.hint.diff': 'Quants procents èn {d} da {G}?',
    'pct.change.hint.back': 'Il pretsch {N} è {share} dal vegl pretsch, betg {whole}.',
    'pct.change.hint.back-one': '{one} dal vegl pretsch: {calc}',
    'pct.change.hint.second':
      'La segunda midada sa referescha a la nova valur, betg a la valur da partenza.',
    'pct.change.hint.first': 'Suenter l’emprima midada èn quai {A}.',
    'pct.change.feedback.only-change':
      '{dir, select, up {Quai è mo l’augment. Agiuntescha el al vegl pretsch.} other {Quai è mo il rabat. Dumandà è, quant che ti pajas.}}',
    'pct.change.feedback.pct-as-francs': '{p} n’èn betg {francs}. Quinta l’emprim {p} da {G}.',
    'pct.change.feedback.rate-of-new':
      'Ti has cumparegllà cun il nov pretsch {N}. La midada en procents sa referescha adina al vegl pretsch {G}.',
    'pct.change.feedback.reverse-on-new':
      'Ils {p} sa refereschan al vegl pretsch, betg a {N}. Il pretsch {N} è {share} dal vegl pretsch.',

    'pct.interest.months': '{m, plural, one {# mais} other {# mais}}',
    'pct.interest.days': '{d, plural, one {# di} other {# dis}}',
    'pct.interest.prompt.year':
      '{ctx, select, savings {Sin in conto da spargn èn {K}. La taxa da tschains è {p} per onn.} other {Supponì che sin in conto sajan {K} cun ina taxa da tschains da {p} per onn.}} Quant tschains datti en in onn?',
    'pct.interest.prompt.balance':
      '{ctx, select, savings {Sin in conto da spargn èn {K}. La taxa da tschains è {p} per onn.} other {Supponì che sin in conto sajan {K} cun ina taxa da tschains da {p} per onn.}} Quant è sin il conto suenter in onn?',
    'pct.interest.prompt.months':
      '{ctx, select, late {Ina quint da {K} vegn pajada {months} memia tard. Il tschains da mora è {p} per onn. Quant tschains da mora vegn latiers?} other {Supponì che {K} restian {months} sin in conto cun ina taxa da tschains da {p} per onn. Quant tschains datti?}}',
    'pct.interest.prompt.rate':
      'In chapital da {K} porta en in onn {Z} tschains. Quant auta è la taxa da tschains?',
    'pct.interest.prompt.capital':
      'Cun ina taxa da tschains da {p} per onn porta in chapital en in onn {Z} tschains. Quant grond è il chapital?',
    'pct.interest.prompt.days':
      'Supponì che {K} restian {days} dis sin in conto cun ina taxa da tschains da {p} per onn. Quinta cun 360 dis per onn. Quant tschains datti?',
    'pct.interest.step.year': 'Il tschains per in onn è {Z}.',
    'pct.interest.step.balance':
      'Chapital e tschains ensemen: {calc}. Suenter in onn èn {B} sin il conto.',
    'pct.interest.step.months': 'Per {months} datti mo ina part da quai: {calc}',
    'pct.interest.step.days': 'Per {days} da 360 dis: {calc}',
    'pct.interest.step.result': 'Il tschains è {Z}.',
    'pct.interest.step.how-many': 'Quantas giadas va {one} en il tschains da {Z}? {calc}',
    'pct.interest.step.rate-result': 'La taxa da tschains è {p} per onn.',
    'pct.interest.step.capital-result': 'Il chapital è {K}.',
    'pct.interest.hint.year': 'Il tschains per in onn èn {p} dal chapital.',
    'pct.interest.hint.one': '{one} da {K} èn {v}.',
    'pct.interest.hint.balance': 'Suenter in onn vegn il tschains tar il chapital.',
    'pct.interest.hint.months': 'Quinta l’emprim il tschains per in onn entir, lura per {months}.',
    'pct.interest.hint.month': 'In mais è in dudeschavel da l’onn.',
    'pct.interest.hint.days-first': 'Quinta l’emprim il tschains per in onn entir.',
    'pct.interest.hint.days':
      'Qua ha l’onn 360 dis: Dividescha il tschains annual tras 360 e multiplitgescha cun il dumber da dis.',
    'pct.interest.hint.rate': 'Quants procents dal chapital è il tschains?',
    'pct.interest.hint.capital': '{p} dal chapital èn {Z}. Il chapital èn {whole}.',
    'pct.interest.feedback.time-ignored':
      'Quai è il tschains per in onn entir. Dumandà è il tschains per {time}.',
    'pct.interest.feedback.months-as-years':
      'Ti has multiplitgà cun {m}, sco sch’i fissan {m} onns. In mais è mo in dudeschavel da l’onn.',
    'pct.interest.feedback.balance-confused':
      '{ask, select, balance {Quai è mo il tschains. Dumandà è, quant ch’è sin il conto: chapital e tschains.} other {Quai è chapital e tschains ensemen. Dumandà è mo il tschains.}}',
  },
}

const LESSONS: Messages = {
  'de-CH': {
    'pct.of.lesson.hundred':
      'Prozent heisst «von hundert». Von 100 Feldern sind 35 gefärbt: Das sind {p}, also {frac}.',
    'pct.of.lesson.bar':
      'Der ganze Streifen ist 240, das sind {whole}. Teile ihn in zehn gleiche Stücke. Jedes Stück sind {ten}: {calc}.',
    'pct.of.lesson.compose': '{p} sind drei ganze Stücke und ein halbes Stück: {calc}.',
    'pct.of.lesson.one':
      'Es geht auch über {one}. {whole} sind 240. {one} ist ein Hundertstel davon: {a}. {p} sind 35-mal so viel: {b}.',
    'pct.of.lesson.factor':
      '{p} von etwas sind das {f}-Fache davon. Mit diesem Faktor geht es in einem Schritt: {calc}.',
    'pct.rate.lesson.idea':
      'Wie viele Prozent sind 7 von 20? Schreibe den Anteil als Bruch und erweitere auf Hundertstel: {calc}. Hundertstel sind Prozent: Es sind {p}.',
    'pct.rate.lesson.divide':
      'Lässt sich der Bruch nicht auf Hundertstel erweitern, so teile: {calc}. Das sind {p}.',
    'pct.base.lesson.idea':
      'Jetzt fehlt das Ganze. Du kennst ein Stück: {p} sind 24. Das Ganze sind {whole}, also mehr als 24.',
    'pct.base.lesson.steps': 'Gehe zuerst zu {ten}: {a}. Dann zu {whole}: {b}. Das Ganze ist 80.',
    'pct.change.lesson.two-steps':
      '{p} Rabatt auf {G}: Rechne zuerst den Rabatt aus: {a}. Dann ziehe ihn ab: {b}.',
    'pct.change.lesson.factor':
      'Nach {p} Rabatt bezahlst du noch {share}, also das {f}-Fache: {calc}. Kommt etwas dazu, zum Beispiel {vat} Mehrwertsteuer, bezahlst du {vatShare}, also das {vf}-Fache.',
    'pct.change.lesson.old':
      'Von {a} auf {b} sind es {d} mehr. Mehr als was? Als der alte Preis: 20 von 80 sind {up}. Zurück von {b} auf {a} sind es 20 von 100, nur {down}. Prozente beziehen sich immer auf den alten Wert.',
    'pct.interest.lesson.year':
      'Zins ist ein Prozentwert: Die Bank zahlt jedes Jahr einen Teil des Kapitals. Bei {p} pro Jahr bringen {K} in einem Jahr {calc} Franken Zins.',
    'pct.interest.lesson.months':
      'Für einen Teil des Jahres gibt es nur einen Teil des Zinses. Ein Monat ist ein Zwölftel des Jahres. Für {months}: {calc}.',
    'pct.interest.lesson.honest':
      'Sparkonten zahlen heute wenig Zins, etwa {p} pro Jahr. Auf {K} sind das {Z} in einem Jahr. Höhere Zinssätze gibt es vor allem bei Krediten und bei Rechnungen, die zu spät bezahlt werden.',
  },
  'fr-CH': {
    'pct.of.lesson.hundred': `Pour cent veut dire «${NNBSP}sur cent${NNBSP}». Sur 100 cases, 35 sont colorées${NBSP}: c’est {p}, donc {frac}.`,
    'pct.of.lesson.bar': `La bande entière vaut 240, c’est {whole}. Partage-la en dix morceaux égaux. Chaque morceau, c’est {ten}${NBSP}: {calc}.`,
    'pct.of.lesson.compose': `{p}, ce sont trois morceaux entiers et un demi-morceau${NBSP}: {calc}.`,
    'pct.of.lesson.one': `On peut aussi passer par {one}. {whole}, c’est 240. {one}, c’en est le centième${NBSP}: {a}. {p}, c’est 35 fois autant${NBSP}: {b}.`,
    'pct.of.lesson.factor': `{p} d’une quantité, c’est cette quantité multipliée par {f}. Avec ce facteur, une seule étape suffit${NBSP}: {calc}.`,
    'pct.rate.lesson.idea': `Quel pourcentage représentent 7 sur 20${NNBSP}? Écris la part sous forme de fraction et amplifie-la en centièmes${NBSP}: {calc}. Les centièmes sont des pour cent${NBSP}: c’est {p}.`,
    'pct.rate.lesson.divide': `Si la fraction ne peut pas être amplifiée en centièmes, divise${NBSP}: {calc}. Cela fait {p}.`,
    'pct.base.lesson.idea': `Maintenant, c’est le tout qui manque. Tu connais un morceau${NBSP}: {p} valent 24. Le tout, c’est {whole}, donc plus que 24.`,
    'pct.base.lesson.steps': `Va d’abord à {ten}${NBSP}: {a}. Puis à {whole}${NBSP}: {b}. Le tout vaut 80.`,
    'pct.change.lesson.two-steps': `Un rabais de {p} sur {G}${NBSP}: calcule d’abord le rabais, {a}. Puis soustrais-le${NBSP}: {b}.`,
    'pct.change.lesson.factor': `Après un rabais de {p}, tu paies encore {share}, donc tu multiplies par {f}${NBSP}: {calc}. Si quelque chose s’ajoute, par exemple {vat} de TVA, tu paies {vatShare}, donc tu multiplies par {vf}.`,
    'pct.change.lesson.old': `De {a} à {b}, cela fait {d} de plus. De plus que quoi${NNBSP}? Que l’ancien prix${NBSP}: 20 sur 80, c’est {up}. Pour revenir de {b} à {a}, c’est 20 sur 100, seulement {down}. Les pour cent se rapportent toujours à l’ancienne valeur.`,
    'pct.interest.lesson.year': `L’intérêt est une valeur en pour cent${NBSP}: chaque année, la banque paie une part du capital. À {p} par an, {K} rapportent {calc} francs d’intérêts en un an.`,
    'pct.interest.lesson.months': `Pour une partie de l’année, on ne reçoit qu’une partie de l’intérêt. Un mois, c’est un douzième de l’année. Pour {months}${NBSP}: {calc}.`,
    'pct.interest.lesson.honest':
      'Aujourd’hui, les comptes d’épargne rapportent peu d’intérêts, environ {p} par an. Sur {K}, cela fait {Z} en un an. Les taux plus élevés concernent surtout les crédits et les factures payées en retard.',
  },
  'it-CH': {
    'pct.of.lesson.hundred':
      'Per cento significa «su cento». Su 100 caselle ne sono colorate 35: è {p}, cioè {frac}.',
    'pct.of.lesson.bar':
      'L’intera striscia vale 240: è {whole}. Dividila in dieci pezzi uguali. Ogni pezzo è {ten}: {calc}.',
    'pct.of.lesson.compose': 'Tre pezzi interi e mezzo pezzo fanno {p}: {calc}.',
    'pct.of.lesson.one':
      'Si può anche passare per {one}. Sai che {whole} vale 240. Un centesimo è {one}: {a}. Poi {p} vale 35 volte tanto: {b}.',
    'pct.of.lesson.factor':
      'Calcolare {p} di qualcosa significa moltiplicarlo per {f}. Con questo fattore basta un solo passo: {calc}.',
    'pct.rate.lesson.idea':
      'Quale percentuale è 7 su 20? Scrivi la parte come frazione e amplificala in centesimi: {calc}. I centesimi sono percentuali: è {p}.',
    'pct.rate.lesson.divide':
      'Se la frazione non si può amplificare in centesimi, dividi: {calc}. È {p}.',
    'pct.base.lesson.idea':
      'Ora manca il tutto. Conosci un pezzo: {p} vale 24. Il tutto è {whole}, quindi più di 24.',
    'pct.base.lesson.steps': 'Prima calcola {ten}: {a}. Poi {whole}: {b}. Il tutto vale 80.',
    'pct.change.lesson.two-steps':
      'Un prezzo di {G} viene ridotto; lo sconto è {p}. Calcola prima lo sconto: {a}. Poi toglilo: {b}.',
    'pct.change.lesson.factor':
      'Dopo lo sconto paghi ancora {share}, cioè moltiplichi per {f}: {calc}. Se invece si aggiunge qualcosa, per esempio l’IVA ({vat}), paghi {vatShare}, cioè moltiplichi per {vf}.',
    'pct.change.lesson.old':
      'Da {a} a {b} sono {d} in più. In più rispetto a cosa? Al prezzo vecchio: 20 su 80 è {up}. Tornando da {b} a {a} sono 20 su 100, solo {down}. Le percentuali si riferiscono sempre al valore vecchio.',
    'pct.interest.lesson.year':
      'L’interesse è un valore percentuale: ogni anno la banca paga una parte del capitale. Se il tasso annuo è {p}, {K} fruttano in un anno {calc} franchi di interesse.',
    'pct.interest.lesson.months':
      'Per una parte dell’anno si riceve solo una parte dell’interesse. Un mese è un dodicesimo dell’anno. Per {months}: {calc}.',
    'pct.interest.lesson.honest':
      'Oggi i conti di risparmio pagano poco interesse: il tasso annuo è circa {p}. Su {K} sono {Z} in un anno. Tassi più alti valgono soprattutto per i crediti e per le fatture pagate in ritardo.',
  },
  en: {
    'pct.of.lesson.hundred':
      'Percent means “out of a hundred”. 35 of the 100 squares are coloured: that is {p}, or {frac}.',
    'pct.of.lesson.bar':
      'The whole bar is 240, that is {whole}. Cut it into ten equal pieces. Each piece is {ten}: {calc}.',
    'pct.of.lesson.compose': '{p} is three whole pieces and half a piece: {calc}.',
    'pct.of.lesson.one':
      'You can also go via {one}. {whole} is 240. {one} is a hundredth of that: {a}. {p} is 35 times as much: {b}.',
    'pct.of.lesson.factor':
      '{p} of something is {f} times it. With this factor it takes one step: {calc}.',
    'pct.rate.lesson.idea':
      'What percentage of 20 is 7? Write the share as a fraction and expand it to hundredths: {calc}. Hundredths are percent: it is {p}.',
    'pct.rate.lesson.divide':
      'If the fraction cannot be expanded to hundredths, divide: {calc}. That is {p}.',
    'pct.base.lesson.idea':
      'Now the whole is missing. You know one piece: {p} is 24. The whole is {whole}, so more than 24.',
    'pct.base.lesson.steps': 'First go to {ten}: {a}. Then to {whole}: {b}. The whole is 80.',
    'pct.change.lesson.two-steps':
      'A {p} discount on {G}: first work out the discount: {a}. Then subtract it: {b}.',
    'pct.change.lesson.factor':
      'After a {p} discount you still pay {share}, so you multiply by {f}: {calc}. If something is added, for example {vat} VAT, you pay {vatShare}, so you multiply by {vf}.',
    'pct.change.lesson.old':
      'From {a} to {b} is {d} more. More than what? Than the old price: 20 out of 80 is {up}. Going back from {b} to {a} is 20 out of 100, only {down}. Percentages always refer to the old value.',
    'pct.interest.lesson.year':
      'Interest is a percentage: each year the bank pays a part of the capital. At {p} a year, {K} earns {calc} francs of interest in one year.',
    'pct.interest.lesson.months':
      'For part of a year you get only part of the interest. A month is a twelfth of the year. For {months}: {calc}.',
    'pct.interest.lesson.honest':
      'Savings accounts pay little interest today, about {p} a year. On {K} that is {Z} in a year. Higher rates are mostly for loans and for invoices paid late.',
  },
  rm: {
    'pct.of.lesson.hundred':
      'Procent munta «da tschient». Da 100 quaderets èn 35 colurads: quai èn {p}, pia {frac}.',
    'pct.of.lesson.bar':
      'L’entira strivla è 240, quai èn {whole}. Partescha ella en diesch tocs eguals. Mintga toc èn {ten}: {calc}.',
    'pct.of.lesson.compose': '{p} èn trais tocs entirs ed in mez toc: {calc}.',
    'pct.of.lesson.one':
      'I va er sur {one}. {whole} èn 240. {one} è in tschientavel da quai: {a}. {p} èn 35 giadas uschè bler: {b}.',
    'pct.of.lesson.factor':
      '{p} dad insatge èn {f} giadas quai. Cun quest factur va quai en in pass: {calc}.',
    'pct.rate.lesson.idea':
      'Quants procents èn 7 da 20? Scriva la part sco fracziun ed amplifitgescha sin tschientavels: {calc}. Tschientavels èn procents: quai èn {p}.',
    'pct.rate.lesson.divide':
      'Sche la fracziun na sa lascha betg amplifitgar sin tschientavels, lura dividescha: {calc}. Quai èn {p}.',
    'pct.base.lesson.idea':
      'Ussa manca il tut. Ti enconuschas in toc: {p} èn 24. Il tut èn {whole}, pia dapli che 24.',
    'pct.base.lesson.steps': 'Va l’emprim a {ten}: {a}. Lura a {whole}: {b}. Il tut è 80.',
    'pct.change.lesson.two-steps':
      '{p} rabat sin {G}: Quinta l’emprim il rabat: {a}. Lura subtrahescha el: {b}.',
    'pct.change.lesson.factor':
      'Suenter {p} rabat pajas ti anc {share}, pia {f} giadas il pretsch: {calc}. Sche insatge vegn latiers, per exempel {vat} taglia sin la plivalur, pajas ti {vatShare}, pia {vf} giadas il pretsch.',
    'pct.change.lesson.old':
      'Da {a} sin {b} èn quai {d} dapli. Dapli che tge? Ch’il vegl pretsch: 20 da 80 èn {up}. Enavos da {b} sin {a} èn quai 20 da 100, mo {down}. Procents sa refereschan adina a la veglia valur.',
    'pct.interest.lesson.year':
      'Il tschains è ina valur en procents: Mintga onn paja la banca ina part dal chapital. Cun {p} per onn portan {K} en in onn {calc} francs tschains.',
    'pct.interest.lesson.months':
      'Per ina part da l’onn datti mo ina part dal tschains. In mais è in dudeschavel da l’onn. Per {months}: {calc}.',
    'pct.interest.lesson.honest':
      'Contos da spargn pajan oz pauc tschains, var {p} per onn. Sin {K} èn quai {Z} en in onn. Taxas pli autas datti surtut per credits e per quints ch’èn pajads memia tard.',
  },
}

const TOPIC: Messages = {
  'de-CH': {
    'pct.summary.h-three': 'Grundwert, Prozentsatz, Prozentwert',
    'pct.summary.hundredths':
      'Prozent heisst Hundertstel. Der Grundwert, das Ganze, sind immer {whole}.',
    'pct.summary.bar':
      'Der ganze Streifen ist der Grundwert 240. Das gefärbte Stück ist der Prozentwert 84, der Prozentsatz ist {p}.',
    'pct.summary.bench':
      'Einfache Prozentsätze rechnest du im Kopf: {half} sind die Hälfte, {quarter} ein Viertel, {ten} ein Zehntel, {one} ein Hundertstel. Andere setzt du daraus zusammen.',
    'pct.summary.three-ways':
      'Aus zwei der drei Grössen findest du die dritte: mit dem Faktor oder mit dem Dreisatz über {one}.',
    'pct.summary.h-change': 'Zunahme, Abnahme und Zins',
    'pct.summary.factor':
      'Nach einer Abnahme um {p} bleiben {down}: mal {fd}. Nach einer Zunahme um {p} sind es {up}: mal {fu}.',
    'pct.summary.old':
      'Prozente beziehen sich auf den alten Wert. Von {a} auf {b} sind es plus {up}, zurück von {b} auf {a} nur minus {down}.',
    'pct.summary.interest':
      'Zins ist ein Prozentwert des Kapitals pro Jahr. Für einen Teil des Jahres rechnest du mit Zwölfteln: Ein Monat ist ein Zwölftel.',
    'pct.word.base': 'Grundwert',
    'pct.word.base.meaning': 'Das Ganze. Es sind immer {whole}.',
    'pct.word.rate': 'Prozentsatz',
    'pct.word.rate.meaning': 'Wie viele Hundertstel des Ganzen, zum Beispiel {p}.',
    'pct.word.part': 'Prozentwert',
    'pct.word.part.meaning': 'Der Teil des Ganzen als Zahl, in Franken, Metern oder Stück.',
    'pct.word.discount': 'Rabatt',
    'pct.word.discount.meaning': 'Der Betrag, um den ein Preis kleiner wird.',
    'pct.word.vat': 'Mehrwertsteuer (MWST)',
    'pct.word.vat.meaning':
      'Eine Steuer, die in den Ladenpreisen enthalten ist. Der Bund legt den Satz fest, und er kann sich ändern. Die Beispiele rechnen mit {vat}, dem Normalsatz von 2026.',
    'pct.word.interest': 'Zins',
    'pct.word.interest.meaning':
      'Geld, das eine Bank für ein Guthaben zahlt oder für einen Kredit verlangt, in Prozent pro Jahr.',

    'pct.use.sale.who': 'Beim Einkaufen',
    'pct.use.sale.said':
      'Eine Jacke für {G} ist um {p} reduziert. Sie kostet noch {exact}; an der Kasse wird auf 5 Rappen gerundet, also {N}.',
    'pct.use.sale.slider': `Rabatt in${NBSP}%`,
    'pct.use.sale.slider.spoken': 'Rabatt in Prozent',
    'pct.use.discount': 'Rabatt',
    'pct.use.new-price': 'Neuer Preis',
    'pct.use.receipt.who': 'An der Kasse',
    'pct.use.receipt.said':
      'Auf der Quittung steht, wie viel Mehrwertsteuer in den Preisen steckt. Mit dem Satz von {vat} (Stand 2026) enthalten {N} genau {V} Steuer; ohne Steuer wären es {G}.',
    'pct.use.receipt.slider': 'Preis ohne MWST in Fr.',
    'pct.use.receipt.slider.spoken': 'Preis ohne Mehrwertsteuer in Franken',
    'pct.use.receipt.vat': 'Mehrwertsteuer',
    'pct.use.receipt.gross': 'Preis mit Mehrwertsteuer',
    'pct.use.baker.who': 'Eine Bäckerin-Konditorin-Confiseurin in Ausbildung (EFZ)',
    'pct.use.baker.said':
      'Im Rezept ist das Mehl {whole}; alles andere steht in Prozent des Mehls. Mit {water} Wasser und {salt} Salz kommen auf 1000 g Mehl 650 g Wasser und 20 g Salz.',
    'pct.use.baker.said.spoken':
      'Im Rezept ist das Mehl {whole}; alles andere steht in Prozent des Mehls. Mit {water} Wasser und {salt} Salz kommen auf 1000 Gramm Mehl 650 Gramm Wasser und 20 Gramm Salz.',
    'pct.use.baker.slider': 'Mehl in g',
    'pct.use.baker.slider.spoken': 'Mehl in Gramm',
    'pct.use.baker.water': 'Wasser',
    'pct.use.baker.salt': 'Salz',
    'pct.use.invoice.who': 'Ein Kaufmann in Ausbildung (EFZ)',
    'pct.use.invoice.said':
      'Er schreibt eine Rechnung über {G} und rechnet {vat} Mehrwertsteuer dazu: {N}. Wer innert 10 Tagen zahlt, darf {skonto} Skonto abziehen, also {S}.',
    'pct.use.invoice.slider': 'Betrag ohne MWST in Fr.',
    'pct.use.invoice.slider.spoken': 'Betrag ohne Mehrwertsteuer in Franken',
    'pct.use.invoice.gross': 'Mit Mehrwertsteuer',
    'pct.use.invoice.pay': 'Mit Skonto',
    'pct.use.parquet.who': 'Eine Bodenlegerin in Ausbildung (EFZ)',
    'pct.use.parquet.said':
      'Für einen Raum mit {a} m² bestellt sie {p} mehr Parkett, weil beim Zuschneiden Reste entstehen: {b} m², also {c} m².',
    'pct.use.parquet.said.spoken':
      'Für einen Raum mit {a} Quadratmetern bestellt sie {p} mehr Parkett, weil beim Zuschneiden Reste entstehen: {b} Quadratmeter, also {c} Quadratmeter.',
    'pct.use.parquet.slider': 'Bodenfläche in m²',
    'pct.use.parquet.slider.spoken': 'Bodenfläche in Quadratmetern',
    'pct.use.parquet.order': 'Bestellung',
    'pct.use.default.who': 'Ein Treuhänder (Weiterbildung)',
    'pct.use.default.said':
      'Eine Rechnung über {K} wird {months} zu spät bezahlt. Das Gesetz sieht {p} Verzugszins pro Jahr vor: Das macht {Z}.',
    'pct.use.default.slider': 'Monate zu spät',
    'pct.use.default.line': 'Verzugszins',
  },
  'fr-CH': {
    'pct.summary.h-three': 'Valeur de référence, pourcentage, valeur du pourcentage',
    'pct.summary.hundredths':
      'Pour cent veut dire centièmes. La valeur de référence, le tout, vaut toujours {whole}.',
    'pct.summary.bar': `La bande entière est la valeur de référence 240. Le morceau coloré est la valeur du pourcentage 84${NNBSP}; le pourcentage est {p}.`,
    'pct.summary.bench': `Les pourcentages simples se calculent de tête${NBSP}: {half}, c’est la moitié, {quarter} le quart, {ten} le dixième, {one} le centième. Les autres se composent à partir de ceux-ci.`,
    'pct.summary.three-ways': `Avec deux des trois grandeurs, on trouve la troisième${NBSP}: avec le facteur ou avec la règle de trois en passant par {one}.`,
    'pct.summary.h-change': 'Augmentation, diminution et intérêt',
    'pct.summary.factor': `Après une diminution de {p}, il reste {down}${NBSP}: fois {fd}. Après une augmentation de {p}, on a {up}${NBSP}: fois {fu}.`,
    'pct.summary.old': `Les pour cent se rapportent à l’ancienne valeur. De {a} à {b}, c’est plus {up}${NNBSP}; pour revenir de {b} à {a}, seulement moins {down}.`,
    'pct.summary.interest': `L’intérêt est une valeur en pour cent du capital par an. Pour une partie de l’année, on compte en douzièmes${NBSP}: un mois, c’est un douzième.`,
    'pct.word.base': 'valeur de référence',
    'pct.word.base.meaning': 'Le tout. Elle vaut toujours {whole}.',
    'pct.word.rate': 'pourcentage (taux)',
    'pct.word.rate.meaning': 'Combien de centièmes du tout, par exemple {p}.',
    'pct.word.part': 'valeur du pourcentage',
    'pct.word.part.meaning': 'La partie du tout comme nombre, en francs, en mètres ou en pièces.',
    'pct.word.discount': 'rabais',
    'pct.word.discount.meaning': 'Le montant dont un prix diminue.',
    'pct.word.vat': 'taxe sur la valeur ajoutée (TVA)',
    'pct.word.vat.meaning':
      'Un impôt compris dans les prix des magasins. La Confédération fixe le taux, qui peut changer. Les exemples utilisent {vat}, le taux normal de 2026.',
    'pct.word.interest': 'intérêt',
    'pct.word.interest.meaning':
      'L’argent qu’une banque paie pour un avoir ou demande pour un crédit, en pour cent par an.',

    'pct.use.sale.who': 'En faisant les courses',
    'pct.use.sale.said': `Une veste à {G} est soldée avec un rabais de {p}. Elle coûte encore {exact}${NNBSP}; à la caisse, on arrondit à 5 centimes, donc {N}.`,
    'pct.use.sale.slider': `Rabais en${NNBSP}%`,
    'pct.use.sale.slider.spoken': 'Rabais en pour cent',
    'pct.use.discount': 'Rabais',
    'pct.use.new-price': 'Nouveau prix',
    'pct.use.receipt.who': 'À la caisse',
    'pct.use.receipt.said': `Le ticket de caisse indique combien de TVA les prix contiennent. Au taux de {vat} (état 2026), {N} contiennent exactement {V} de taxe${NNBSP}; sans taxe, ce serait {G}.`,
    'pct.use.receipt.slider': 'Prix sans TVA en fr.',
    'pct.use.receipt.slider.spoken': 'Prix sans TVA en francs',
    'pct.use.receipt.vat': 'TVA',
    'pct.use.receipt.gross': 'Prix TVA comprise',
    'pct.use.baker.who': 'Une boulangère-pâtissière-confiseuse en formation (CFC)',
    'pct.use.baker.said': `Dans la recette, la farine vaut {whole}${NNBSP}; tout le reste est donné en pour cent de la farine. Avec {water} d’eau et {salt} de sel, il faut 650 g d’eau et 20 g de sel pour 1000 g de farine.`,
    'pct.use.baker.said.spoken': `Dans la recette, la farine vaut {whole}${NNBSP}; tout le reste est donné en pour cent de la farine. Avec {water} d’eau et {salt} de sel, il faut 650 grammes d’eau et 20 grammes de sel pour 1000 grammes de farine.`,
    'pct.use.baker.slider': 'Farine en g',
    'pct.use.baker.slider.spoken': 'Farine en grammes',
    'pct.use.baker.water': 'Eau',
    'pct.use.baker.salt': 'Sel',
    'pct.use.invoice.who': 'Un employé de commerce en formation (CFC)',
    'pct.use.invoice.said': `Il établit une facture de {G} et ajoute {vat} de TVA${NBSP}: {N}. Qui paie dans les 10 jours peut déduire un escompte de {skonto}, soit {S}.`,
    'pct.use.invoice.slider': 'Montant sans TVA en fr.',
    'pct.use.invoice.slider.spoken': 'Montant sans TVA en francs',
    'pct.use.invoice.gross': 'Avec TVA',
    'pct.use.invoice.pay': 'Avec escompte',
    'pct.use.parquet.who': 'Une parqueteuse en formation (CFC)',
    'pct.use.parquet.said': `Pour une pièce de {a} m², elle commande {p} de parquet en plus, car la découpe laisse des chutes${NBSP}: {b} m², donc {c} m².`,
    'pct.use.parquet.said.spoken': `Pour une pièce de {a} mètres carrés, elle commande {p} de parquet en plus, car la découpe laisse des chutes${NBSP}: {b} mètres carrés, donc {c} mètres carrés.`,
    'pct.use.parquet.slider': 'Surface en m²',
    'pct.use.parquet.slider.spoken': 'Surface en mètres carrés',
    'pct.use.parquet.order': 'Commande',
    'pct.use.default.who': 'Un fiduciaire (formation continue)',
    'pct.use.default.said': `Une facture de {K} est payée avec {months} de retard. La loi prévoit un intérêt moratoire de {p} par an${NBSP}: cela fait {Z}.`,
    'pct.use.default.slider': 'Mois de retard',
    'pct.use.default.line': 'Intérêt moratoire',
  },
  'it-CH': {
    'pct.summary.h-three': 'Valore di base, percentuale, valore percentuale',
    'pct.summary.hundredths':
      'Per cento significa centesimi. Il valore di base, cioè il tutto, è sempre {whole}.',
    'pct.summary.bar':
      'L’intera striscia è il valore di base 240. Il pezzo colorato è il valore percentuale 84; la percentuale è {p}.',
    'pct.summary.bench':
      'Le percentuali semplici si calcolano a mente: la metà è {half}, un quarto è {quarter}, un decimo è {ten}, un centesimo è {one}. Le altre si compongono a partire da queste.',
    'pct.summary.three-ways':
      'Da due delle tre grandezze si trova la terza: con il fattore o con la regola del tre, passando per {one}.',
    'pct.summary.h-change': 'Aumento, diminuzione e interesse',
    'pct.summary.factor':
      'Se la variazione è {p}: dopo una diminuzione resta {down}, quindi moltiplica per {fd}; dopo un aumento il nuovo valore è {up}, quindi moltiplica per {fu}.',
    'pct.summary.old':
      'Le percentuali si riferiscono al valore vecchio. Da {a} a {b} l’aumento è {up}; tornando da {b} a {a} la diminuzione è solo {down}.',
    'pct.summary.interest':
      'L’interesse è un valore percentuale del capitale per un anno. Per una parte dell’anno si calcola in dodicesimi: un mese è un dodicesimo.',
    'pct.word.base': 'valore di base',
    'pct.word.base.meaning': 'Il tutto. È sempre {whole}.',
    'pct.word.rate': 'percentuale (tasso percentuale)',
    'pct.word.rate.meaning': 'Quanti centesimi del tutto, per esempio {p}.',
    'pct.word.part': 'valore percentuale',
    'pct.word.part.meaning': 'La parte del tutto come numero, in franchi, metri o pezzi.',
    'pct.word.discount': 'sconto',
    'pct.word.discount.meaning': 'L’importo di cui un prezzo diminuisce.',
    'pct.word.vat': 'imposta sul valore aggiunto (IVA)',
    'pct.word.vat.meaning':
      'Un’imposta compresa nei prezzi dei negozi. La Confederazione fissa l’aliquota, che può cambiare. Negli esempi si usa {vat}, l’aliquota normale del 2026.',
    'pct.word.interest': 'interesse',
    'pct.word.interest.meaning':
      'Denaro che una banca paga per un risparmio o chiede per un credito, in percentuale all’anno.',

    'pct.use.sale.who': 'Fare acquisti',
    'pct.use.sale.said':
      'Una giacca da {G} è ridotta; lo sconto è {p}. Costa ancora {exact}; alla cassa si arrotonda a 5 centesimi, quindi {N}.',
    'pct.use.sale.slider': 'Sconto in %',
    'pct.use.sale.slider.spoken': 'Sconto in percento',
    'pct.use.discount': 'Sconto',
    'pct.use.new-price': 'Nuovo prezzo',
    'pct.use.receipt.who': 'Alla cassa',
    'pct.use.receipt.said':
      'Sullo scontrino è indicato quanta IVA è compresa nei prezzi. Con l’aliquota di oggi ({vat}, stato 2026), {N} comprendono esattamente {V} di imposta; senza imposta sarebbero {G}.',
    'pct.use.receipt.slider': 'Prezzo senza IVA in fr.',
    'pct.use.receipt.slider.spoken': 'Prezzo senza IVA in franchi',
    'pct.use.receipt.vat': 'IVA',
    'pct.use.receipt.gross': 'Prezzo IVA inclusa',
    'pct.use.baker.who': 'Una panettiera-pasticciera-confettiera in formazione (AFC)',
    'pct.use.baker.said':
      'Nella ricetta la farina è {whole}; tutto il resto è in percentuale della farina. L’acqua è {water} e il sale è {salt}: su 1000 g di farina vanno 650 g d’acqua e 20 g di sale.',
    'pct.use.baker.said.spoken':
      'Nella ricetta la farina è {whole}; tutto il resto è in percentuale della farina. L’acqua è {water} e il sale è {salt}: su 1000 grammi di farina vanno 650 grammi d’acqua e 20 grammi di sale.',
    'pct.use.baker.slider': 'Farina in g',
    'pct.use.baker.slider.spoken': 'Farina in grammi',
    'pct.use.baker.water': 'Acqua',
    'pct.use.baker.salt': 'Sale',
    'pct.use.invoice.who': 'Un impiegato di commercio in formazione (AFC)',
    'pct.use.invoice.said':
      'Scrive una fattura di {G} e aggiunge l’IVA ({vat}): {N}. Chi paga entro 10 giorni può dedurre uno sconto cassa; lo sconto è {skonto}, cioè {S}.',
    'pct.use.invoice.slider': 'Importo senza IVA in fr.',
    'pct.use.invoice.slider.spoken': 'Importo senza IVA in franchi',
    'pct.use.invoice.gross': 'Con IVA',
    'pct.use.invoice.pay': 'Con sconto cassa',
    'pct.use.parquet.who': 'Una posatrice di pavimenti in formazione (AFC)',
    'pct.use.parquet.said':
      'Per una stanza di {a} m² ordina più parquet, perché tagliando restano scarti: il supplemento è {p}. Sono {b} m², quindi ordina {c} m².',
    'pct.use.parquet.said.spoken':
      'Per una stanza di {a} metri quadrati ordina più parquet, perché tagliando restano scarti: il supplemento è {p}. Sono {b} metri quadrati, quindi ordina {c} metri quadrati.',
    'pct.use.parquet.slider': 'Superficie in m²',
    'pct.use.parquet.slider.spoken': 'Superficie in metri quadrati',
    'pct.use.parquet.order': 'Ordinazione',
    'pct.use.default.who': 'Un fiduciario (formazione continua)',
    'pct.use.default.said':
      'Una fattura di {K} viene pagata con {months} di ritardo. La legge prevede un interesse di mora annuo: è {p}. Fa {Z}.',
    'pct.use.default.slider': 'Mesi di ritardo',
    'pct.use.default.line': 'Interesse di mora',
  },
  en: {
    'pct.summary.h-three': 'Base, rate and part',
    'pct.summary.hundredths': 'Percent means hundredths. The base, the whole, is always {whole}.',
    'pct.summary.bar':
      'The whole bar is the base, 240. The coloured piece is the part, 84; the rate is {p}.',
    'pct.summary.bench':
      'Easy percentages work in your head: {half} is half, {quarter} a quarter, {ten} a tenth, {one} a hundredth. Build the others from them.',
    'pct.summary.three-ways':
      'From two of the three quantities you find the third: with the factor or with the rule of three via {one}.',
    'pct.summary.h-change': 'Increase, decrease and interest',
    'pct.summary.factor':
      'After a decrease of {p}, {down} is left: times {fd}. After an increase of {p}, it is {up}: times {fu}.',
    'pct.summary.old':
      'Percentages refer to the old value. From {a} to {b} is plus {up}; back from {b} to {a} is only minus {down}.',
    'pct.summary.interest':
      'Interest is a percentage of the capital per year. For part of a year, count in twelfths: a month is a twelfth.',
    'pct.word.base': 'base',
    'pct.word.base.meaning': 'The whole. It is always {whole}.',
    'pct.word.rate': 'rate (percentage)',
    'pct.word.rate.meaning': 'How many hundredths of the whole, for example {p}.',
    'pct.word.part': 'part (percentage value)',
    'pct.word.part.meaning': 'The part of the whole as a number, in francs, metres or pieces.',
    'pct.word.discount': 'discount',
    'pct.word.discount.meaning': 'The amount by which a price is reduced.',
    'pct.word.vat': 'value added tax (VAT)',
    'pct.word.vat.meaning':
      'A tax included in shop prices. The federal government sets the rate, and it can change. The examples use {vat}, the standard rate in 2026.',
    'pct.word.interest': 'interest',
    'pct.word.interest.meaning':
      'Money that a bank pays on savings or charges for a loan, as a percentage per year.',

    'pct.use.sale.who': 'Shopping',
    'pct.use.sale.said':
      'A jacket at {G} is reduced by {p}. It now costs {exact}; at the till it is rounded to 5 centimes, so {N}.',
    'pct.use.sale.slider': 'Discount in %',
    'pct.use.sale.slider.spoken': 'Discount in percent',
    'pct.use.discount': 'Discount',
    'pct.use.new-price': 'New price',
    'pct.use.receipt.who': 'At the till',
    'pct.use.receipt.said':
      'The receipt shows how much VAT the prices contain. At the rate of {vat} (as of 2026), {N} contains exactly {V} of tax; without tax it would be {G}.',
    'pct.use.receipt.slider': 'Price without VAT in CHF',
    'pct.use.receipt.slider.spoken': 'Price without VAT in francs',
    'pct.use.receipt.vat': 'VAT',
    'pct.use.receipt.gross': 'Price including VAT',
    'pct.use.baker.who': 'A baker-confectioner in training (EFZ)',
    'pct.use.baker.said':
      'In the recipe the flour is {whole}; everything else is given as a percentage of the flour. With {water} water and {salt} salt, 1000 g of flour needs 650 g of water and 20 g of salt.',
    'pct.use.baker.said.spoken':
      'In the recipe the flour is {whole}; everything else is given as a percentage of the flour. With {water} water and {salt} salt, 1000 grams of flour needs 650 grams of water and 20 grams of salt.',
    'pct.use.baker.slider': 'Flour in g',
    'pct.use.baker.slider.spoken': 'Flour in grams',
    'pct.use.baker.water': 'Water',
    'pct.use.baker.salt': 'Salt',
    'pct.use.invoice.who': 'A commercial apprentice (EFZ)',
    'pct.use.invoice.said':
      'He writes an invoice for {G} and adds {vat} VAT: {N}. Anyone who pays within 10 days may deduct a {skonto} cash discount, that is {S}.',
    'pct.use.invoice.slider': 'Amount without VAT in CHF',
    'pct.use.invoice.slider.spoken': 'Amount without VAT in francs',
    'pct.use.invoice.gross': 'With VAT',
    'pct.use.invoice.pay': 'With cash discount',
    'pct.use.parquet.who': 'A floor layer in training (EFZ)',
    'pct.use.parquet.said':
      'For a room of {a} m² she orders {p} more parquet, because cutting leaves offcuts: {b} m², so {c} m².',
    'pct.use.parquet.said.spoken':
      'For a room of {a} square metres she orders {p} more parquet, because cutting leaves offcuts: {b} square metres, so {c} square metres.',
    'pct.use.parquet.slider': 'Floor area in m²',
    'pct.use.parquet.slider.spoken': 'Floor area in square metres',
    'pct.use.parquet.order': 'Order',
    'pct.use.default.who': 'A fiduciary (further training)',
    'pct.use.default.said':
      'An invoice for {K} is paid {months} late. The law sets default interest of {p} a year: that makes {Z}.',
    'pct.use.default.slider': 'Months late',
    'pct.use.default.line': 'Default interest',
  },
  rm: {
    'pct.summary.h-three': 'Valur da basa, taxa en procents, valur en procents',
    'pct.summary.hundredths':
      'Procent munta tschientavels. La valur da basa, il tut, èn adina {whole}.',
    'pct.summary.bar':
      'L’entira strivla è la valur da basa 240. Il toc colurà è la valur en procents 84; la taxa en procents è {p}.',
    'pct.summary.bench':
      'Procents simpels quintas ti a chau: {half} èn la mesadad, {quarter} in quart, {ten} in dieschavel, {one} in tschientavel. Ils auters cumponas ti or da quels.',
    'pct.summary.three-ways':
      'Or da duas da las trais grondezzas chattas ti la terza: cun il factur u cun la regla da trais sur {one}.',
    'pct.summary.h-change': 'Augment, diminuziun e tschains',
    'pct.summary.factor':
      'Suenter ina diminuziun da {p} restan {down}: giada {fd}. Suenter in augment da {p} èn quai {up}: giada {fu}.',
    'pct.summary.old':
      'Procents sa refereschan a la veglia valur. Da {a} sin {b} èn quai plus {up}, enavos da {b} sin {a} mo minus {down}.',
    'pct.summary.interest':
      'Il tschains è ina valur en procents dal chapital per onn. Per ina part da l’onn quintas ti cun dudeschavels: In mais è in dudeschavel.',
    'pct.word.base': 'valur da basa',
    'pct.word.base.meaning': 'Il tut. Quai èn adina {whole}.',
    'pct.word.rate': 'taxa en procents',
    'pct.word.rate.meaning': 'Quants tschientavels dal tut, per exempel {p}.',
    'pct.word.part': 'valur en procents',
    'pct.word.part.meaning': 'La part dal tut sco dumber, en francs, meters u tocs.',
    'pct.word.discount': 'rabat',
    'pct.word.discount.meaning': 'L’import, per il qual in pretsch daventa pli pitschen.',
    'pct.word.vat': 'taglia sin la plivalur',
    'pct.word.vat.meaning':
      'Ina taglia ch’è cuntegnida en ils pretschs da las butias. La Confederaziun fixescha la taxa, e quella po sa midar. Ils exempels quintan cun {vat}, la taxa normala dal 2026.',
    'pct.word.interest': 'tschains',
    'pct.word.interest.meaning':
      'Daners che ina banca paja per in avair u pretenda per in credit, en procents per onn.',

    'pct.use.sale.who': 'Far cumpras',
    'pct.use.sale.said':
      'Ina giacca per {G} è reducida per {p}. Ella custa anc {exact}; a la cassa vegn arrundà sin 5 raps, pia {N}.',
    'pct.use.sale.slider': `Rabat en${NBSP}%`,
    'pct.use.sale.slider.spoken': 'Rabat en procents',
    'pct.use.discount': 'Rabat',
    'pct.use.new-price': 'Nov pretsch',
    'pct.use.receipt.who': 'A la cassa',
    'pct.use.receipt.said':
      'Sin la quittanza stat, quanta taglia sin la plivalur ch’è cuntegnida en ils pretschs. Cun la taxa da {vat} (stadi 2026) cuntegnan {N} exact {V} taglia; senza taglia fissan quai {G}.',
    'pct.use.receipt.slider': 'Pretsch senza taglia en fr.',
    'pct.use.receipt.slider.spoken': 'Pretsch senza taglia en francs',
    'pct.use.receipt.vat': 'Taglia sin la plivalur',
    'pct.use.receipt.gross': 'Pretsch cun taglia',
    'pct.use.baker.who': 'Ina furnera-pastizziera en scolaziun (EFZ)',
    'pct.use.baker.said':
      'En la recepta è la farina {whole}; tut l’auter stat en procents da la farina. Cun {water} aua e {salt} sal tutgan tar 1000 g farina 650 g aua e 20 g sal.',
    'pct.use.baker.said.spoken':
      'En la recepta è la farina {whole}; tut l’auter stat en procents da la farina. Cun {water} aua e {salt} sal tutgan tar 1000 grams farina 650 grams aua e 20 grams sal.',
    'pct.use.baker.slider': 'Farina en g',
    'pct.use.baker.slider.spoken': 'Farina en grams',
    'pct.use.baker.water': 'Aua',
    'pct.use.baker.salt': 'Sal',
    'pct.use.invoice.who': 'In commerziant en scolaziun (EFZ)',
    'pct.use.invoice.said':
      'El scriva in quint da {G} e quinta latiers {vat} taglia sin la plivalur: {N}. Tgi che paja entaifer 10 dis po deducir {skonto} scont, quai èn {S}.',
    'pct.use.invoice.slider': 'Import senza taglia en fr.',
    'pct.use.invoice.slider.spoken': 'Import senza taglia en francs',
    'pct.use.invoice.gross': 'Cun taglia',
    'pct.use.invoice.pay': 'Cun scont',
    'pct.use.parquet.who': 'Ina posadra da plantschieus en scolaziun (EFZ)',
    'pct.use.parquet.said':
      'Per ina stanza da {a} m² empustga ella {p} dapli parchet, perquai ch’i dat restanzas cun tagliar: {b} m², pia {c} m².',
    'pct.use.parquet.said.spoken':
      'Per ina stanza da {a} meters quadrats empustga ella {p} dapli parchet, perquai ch’i dat restanzas cun tagliar: {b} meters quadrats, pia {c} meters quadrats.',
    'pct.use.parquet.slider': 'Surfatscha en m²',
    'pct.use.parquet.slider.spoken': 'Surfatscha en meters quadrats',
    'pct.use.parquet.order': 'Empustaziun',
    'pct.use.default.who': 'In fiduziari (furmaziun supplementara)',
    'pct.use.default.said':
      'In quint da {K} vegn pajà {months} memia tard. La lescha prevesa in tschains da mora da {p} per onn: quai fa {Z}.',
    'pct.use.default.slider': 'Mais memia tard',
    'pct.use.default.line': 'Tschains da mora',
  },
}

export const messages = mergeMessages(GENERATORS, LESSONS, TOPIC)
