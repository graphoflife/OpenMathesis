/**
 * Messages of the generators of pow.laws (vocabulary: theory.md section 9).
 * German says "Hochzahl" as in pow.basics and "Basis" for the base. The math
 * itself, the box included, is written and read by core. Romansh is
 * AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'pow.laws.prompt.power': 'Schreibe als eine Potenz: {expr}',
    'pow.laws.prompt.simplify': 'Vereinfache so weit wie möglich: {expr}',
    'pow.laws.prompt.exponent': 'Welche Hochzahl gehört ins Kästchen? {eq}',
    'pow.laws.prompt.value': 'Berechne geschickt: {expr}',
    'pow.laws.step.hidden-one': '{v} allein heisst {eq}: ein Faktor {v}.',
    'pow.laws.step.write-out': 'Schreibe die Faktoren aus: {eq}',
    'pow.laws.step.count-product': 'Das sind {m} und {n} Faktoren {b}, zusammen {eq} Faktoren {b}.',
    'pow.laws.step.add': 'Gleiche Basis, mal: Die Hochzahlen werden addiert. {eq}',
    'pow.laws.step.missing-add': 'Die Hochzahlen werden addiert: {eq}. Also {res}.',
    'pow.laws.step.missing-sub': 'Die Hochzahlen werden subtrahiert: {eq}. Also {res}.',
    'pow.laws.step.cancel':
      'Schreibe als Bruch mit allen Faktoren: {eq}. Kürze {n, plural, one {# Faktor} other {# Faktoren}} {b}.',
    'pow.laws.step.count-quotient':
      '{m} Faktoren {b} geteilt durch {n} Faktoren {b}: {n} Faktoren kürzen sich weg.',
    'pow.laws.step.all-cancel':
      'Alle Faktoren kürzen sich weg, es bleibt 1. Das passt zur Hochzahl 0: {eq}',
    'pow.laws.step.remain':
      '{r, plural, one {Im Zähler bleibt # Faktor} other {Im Zähler bleiben # Faktoren}} {b}.',
    'pow.laws.step.subtract': 'Gleiche Basis, geteilt: Die Hochzahlen werden subtrahiert. {eq}',
    'pow.laws.step.groups': '{p} heisst: {n} Faktoren {q}. {eq}',
    'pow.laws.step.multiply':
      'Das sind {n} Gruppen zu {m} Faktoren {b}: Die Hochzahlen werden multipliziert. {eq}',
    'pow.laws.step.each-factor': 'Die Hochzahl gehört zu jedem Faktor in der Klammer: {eq}',
    'pow.laws.step.parts': 'Rechne jeden Teil: {list}',
    'pow.laws.step.pair': 'Gleiche Hochzahl: Fasse die Faktoren paarweise zusammen. {eq}',
    'pow.laws.step.pair-div': 'Gleiche Hochzahl: Fasse zu einem Quotienten zusammen. {eq}',
    'pow.laws.step.inside': 'Rechne zuerst in der Klammer: {eq}',
    'pow.laws.step.then': 'Dann: {eq}',
    'pow.laws.step.sort': 'Zahlen mit Zahlen, Potenzen mit Potenzen: {nums} und {pows}.',
    'pow.laws.step.fraction': 'Schreibe als Bruch: {eq}',
    'pow.laws.step.sort-div':
      'Zahlen mit Zahlen, Potenzen mit Potenzen: {nums} und {pows}. {w} steht oben und unten: {ww}.',
    'pow.laws.step.sum-stays':
      'Das ist eine Summe, kein Produkt. Für Summen gibt es kein Potenzgesetz. {a} und {b} haben verschiedene Hochzahlen, also kannst du sie auch nicht zusammenfassen. Der Term bleibt, wie er ist.',
    'pow.laws.hint.count': 'Wie viele Faktoren {b} sind es zusammen?',
    'pow.laws.hint.product': 'Gleiche Basis, mal: Hochzahlen addieren.',
    'pow.laws.hint.cancel': 'Schreibe als Bruch und kürze gleiche Faktoren.',
    'pow.laws.hint.quotient': 'Gleiche Basis, geteilt: Hochzahlen subtrahieren.',
    'pow.laws.hint.groups': 'Schreibe {p} als Produkt von {n} gleichen Faktoren.',
    'pow.laws.hint.power': 'Potenz einer Potenz: Hochzahlen multiplizieren.',
    'pow.laws.hint.each': 'Die Hochzahl gehört zu jedem Faktor in der Klammer, auch zur Zahl.',
    'pow.laws.hint.same-exp':
      'Die Hochzahlen sind gleich. Welches Produkt oder welcher Quotient der Basen ist einfach?',
    'pow.laws.hint.pair': 'Gleiche Hochzahl: {eq}',
    'pow.laws.hint.sort': 'Multipliziere zuerst die Zahlen, dann die Potenzen mit gleicher Basis.',
    'pow.laws.hint.sort-div': 'Dividiere zuerst die Zahlen, dann die Potenzen mit gleicher Basis.',
    'pow.laws.hint.sum': 'Steht da ein Produkt oder eine Summe?',
    'pow.laws.hint.sum-law': 'Die Potenzgesetze gelten nur für Produkte und Quotienten.',
    'pow.laws.feedback.exponents-multiplied':
      'Gleiche Basis, mal: Die Hochzahlen werden addiert, nicht multipliziert. {m} und {n} Faktoren {b} sind zusammen {eq} Faktoren.',
    'pow.laws.feedback.bases-multiplied':
      'Es kommen nur Faktoren {b} vor, also kann keine {bb} als Basis entstehen. Die Basis bleibt: {eq}',
    'pow.laws.feedback.power-of-power-added':
      'Potenz einer Potenz: {eq}. Die Hochzahlen werden multipliziert, nicht addiert.',
    'pow.laws.feedback.coefficient-not-raised':
      'Die Hochzahl gehört auch zur Zahl {c} in der Klammer: {eq}',
    'pow.laws.feedback.sum-combined':
      'Das Potenzgesetz gilt nur für Produkte. Probe mit {v}: {eq1}, aber {eq2}.',

    'pow.negative.prompt.decimal': 'Schreibe {expr} als Dezimalzahl.',
    'pow.negative.prompt.fraction': 'Schreibe {expr} als Bruch.',
    'pow.negative.prompt.exponent': 'Welche Hochzahl gehört ins Kästchen? {eq}',
    'pow.negative.prompt.write': 'Schreibe {x} in wissenschaftlicher Schreibweise.',
    'pow.negative.prompt.power': 'Schreibe als eine Potenz: {expr}',
    'pow.negative.prompt.positive': 'Vereinfache und schreibe ohne negative Hochzahl: {expr}',
    'pow.negative.prompt.normalise':
      'Schreibe in wissenschaftlicher Schreibweise. Welche Hochzahl gehört ins Kästchen? {eq}',
    'pow.negative.step.stairs':
      'Gehe die Treppe hinunter: {list}. Bei jedem Schritt teilst du durch {a}.',
    'pow.negative.step.reciprocal':
      'Eine negative Hochzahl heisst: 1 geteilt durch die Potenz. {eq}',
    'pow.negative.step.as-fraction': 'Schreibe die Zahl als Bruch mit einer Potenz im Nenner: {eq}',
    'pow.negative.step.reciprocal-back':
      '1 geteilt durch eine Potenz schreibst du mit einer negativen Hochzahl: {eq}',
    'pow.negative.step.shift':
      'Mal {p} heisst: Jede Ziffer von {m} rückt um {n, plural, one {# Stelle} other {# Stellen}} nach rechts.',
    'pow.negative.step.fill':
      'Die leeren Stellen bis zum Punkt füllst du mit Nullen, auch die Einerstelle.',
    'pow.negative.step.jumps':
      'Von {x} bis {m} springt der Punkt um {n, plural, one {# Stelle} other {# Stellen}} nach rechts. Die Zahl ist kleiner als 1, also ist die Hochzahl negativ: {k}.',
    'pow.negative.step.product':
      'Gleiche Basis, mal: Die Hochzahlen werden addiert, auch die negativen. {eq}',
    'pow.negative.step.quotient': 'Gleiche Basis, geteilt: Die Hochzahlen werden subtrahiert. {eq}',
    'pow.negative.step.power': 'Potenz einer Potenz: Die Hochzahlen werden multipliziert. {eq}',
    'pow.negative.step.check-small':
      'Kontrolle: Die Hochzahl ist negativ, also ist {r} kleiner als 1.',
    'pow.negative.step.cancel':
      'Schreibe die Faktoren aus und kürze: {eq}. Im Nenner {r, plural, one {bleibt # Faktor} other {bleiben # Faktoren}} {v}.',
    'pow.negative.step.law-agrees': 'Das Gesetz gibt dasselbe: {eq}',
    'pow.negative.step.sort-div': 'Zahlen mit Zahlen, Potenzen mit Potenzen: {nums} und {pows}.',
    'pow.negative.step.sci-product': 'Multipliziere die Zahlen und addiere die Hochzahlen: {eq}',
    'pow.negative.step.sci-quotient': 'Dividiere die Zahlen und subtrahiere die Hochzahlen: {eq}',
    'pow.negative.step.sci-normalise':
      '{a} liegt nicht zwischen 1 und 10. Passe die Zahl vorne und die Hochzahl an: {eq}',
    'pow.negative.step.sci-add': 'Die Hochzahlen werden addiert: {eq}',
    'pow.negative.step.larger-exponent': 'Die grössere Hochzahl ist {a}, sie liegt näher bei 0.',
    'pow.negative.hint.stairs':
      'Denke an die Treppe: Bei jedem Schritt hinunter teilst du durch {a}.',
    'pow.negative.hint.reciprocal': 'Eine negative Hochzahl heisst: 1 geteilt durch die Potenz.',
    'pow.negative.hint.as-power': 'Schreibe die Zahl als 1 geteilt durch eine Potenz.',
    'pow.negative.hint.jumps': 'Zähle, um wie viele Stellen der Punkt nach rechts springt.',
    'pow.negative.hint.table':
      'Denke an die Stellenwerttafel: Mal {p} rückt jede Ziffer eine Stelle nach rechts.',
    'pow.negative.hint.smaller': 'Das Ergebnis ist kleiner als 1.',
    'pow.negative.hint.law-product': 'Gleiche Basis, mal: Hochzahlen addieren.',
    'pow.negative.hint.law-quotient': 'Gleiche Basis, geteilt: Hochzahlen subtrahieren.',
    'pow.negative.hint.law-power': 'Potenz einer Potenz: Hochzahlen multiplizieren.',
    'pow.negative.hint.signs': 'Rechne mit den Hochzahlen wie mit ganzen Zahlen, mit Vorzeichen.',
    'pow.negative.hint.cancel': 'Schreibe die Faktoren aus und kürze.',
    'pow.negative.hint.below': 'Was übrig bleibt, steht im Nenner.',
    'pow.negative.hint.sci-product': 'Multipliziere die Zahlen vorne. Addiere die Hochzahlen.',
    'pow.negative.hint.sci-quotient': 'Dividiere die Zahlen vorne. Subtrahiere die Hochzahlen.',
    'pow.negative.hint.normalise':
      'Liegt die Zahl vorne nicht zwischen 1 und 10, passe sie und die Hochzahl an.',
    'pow.negative.hint.larger-exponent':
      'Bei negativen Hochzahlen ist die Hochzahl näher bei 0 die grössere.',
    'pow.negative.feedback.negative-value':
      'Eine negative Hochzahl macht keine negative Zahl. Sie heisst: 1 geteilt durch die Potenz. {eq}',
    'pow.negative.feedback.sign-dropped':
      'Achte auf das Minus in der Hochzahl. Rechne mit den Hochzahlen wie mit ganzen Zahlen.',
    'pow.negative.feedback.sign-dropped-number':
      '{x} ist kleiner als 1, also ist die Hochzahl negativ.',
    'pow.negative.feedback.sign-dropped-compare':
      'Achte auf das Minus: {a} ist grösser als {b}. Die Zehnerpotenz mit der Hochzahl {a} ist also die grössere.',
    'pow.negative.feedback.zeros-counted':
      'Zähle nicht die Nullen, sondern die Stellen, um die der Punkt springt: von {x} bis {m} sind es {n, plural, one {# Stelle} other {# Stellen}}.',
    'pow.negative.feedback.smaller-from-larger':
      'Die Hochzahl darf negativ werden: {eq}. Beim Kürzen bleiben die übrigen Faktoren im Nenner.',
  },
  'fr-CH': {
    'pow.laws.prompt.power': `Écris sous la forme d’une seule puissance${NBSP}: {expr}`,
    'pow.laws.prompt.simplify': `Simplifie le plus possible${NBSP}: {expr}`,
    'pow.laws.prompt.exponent': `Quel exposant va dans la case${NNBSP}? {eq}`,
    'pow.laws.prompt.value': `Calcule astucieusement${NBSP}: {expr}`,
    'pow.laws.step.hidden-one': `{v} seul veut dire {eq}${NBSP}: un facteur {v}.`,
    'pow.laws.step.write-out': `Écris tous les facteurs${NBSP}: {eq}`,
    'pow.laws.step.count-product': 'Ce sont {m} et {n} facteurs {b}, en tout {eq} facteurs {b}.',
    'pow.laws.step.add': `Même base, multiplication${NBSP}: on additionne les exposants. {eq}`,
    'pow.laws.step.missing-add': `On additionne les exposants${NBSP}: {eq}. Donc {res}.`,
    'pow.laws.step.missing-sub': `On soustrait les exposants${NBSP}: {eq}. Donc {res}.`,
    'pow.laws.step.cancel': `Écris sous forme de fraction avec tous les facteurs${NBSP}: {eq}. Simplifie {n, plural, one {# facteur} other {# facteurs}} {b}.`,
    'pow.laws.step.count-quotient': `{m} facteurs {b} divisés par {n} facteurs {b}${NBSP}: {n} facteurs se simplifient.`,
    'pow.laws.step.all-cancel': `Tous les facteurs se simplifient, il reste 1. Cela correspond à l’exposant 0${NBSP}: {eq}`,
    'pow.laws.step.remain':
      '{r, plural, one {Il reste # facteur} other {Il reste # facteurs}} {b} au numérateur.',
    'pow.laws.step.subtract': `Même base, division${NBSP}: on soustrait les exposants. {eq}`,
    'pow.laws.step.groups': `{p} veut dire${NBSP}: {n} facteurs {q}. {eq}`,
    'pow.laws.step.multiply': `Ce sont {n} groupes de {m} facteurs {b}${NBSP}: on multiplie les exposants. {eq}`,
    'pow.laws.step.each-factor': `L’exposant s’applique à chaque facteur de la parenthèse${NBSP}: {eq}`,
    'pow.laws.step.parts': `Calcule chaque partie${NBSP}: {list}`,
    'pow.laws.step.pair': `Même exposant${NBSP}: regroupe les facteurs par paires. {eq}`,
    'pow.laws.step.pair-div': `Même exposant${NBSP}: regroupe en un seul quotient. {eq}`,
    'pow.laws.step.inside': `Calcule d’abord dans la parenthèse${NBSP}: {eq}`,
    'pow.laws.step.then': `Ensuite${NBSP}: {eq}`,
    'pow.laws.step.sort': `Les nombres avec les nombres, les puissances avec les puissances${NBSP}: {nums} et {pows}.`,
    'pow.laws.step.fraction': `Écris sous forme de fraction${NBSP}: {eq}`,
    'pow.laws.step.sort-div': `Les nombres avec les nombres, les puissances avec les puissances${NBSP}: {nums} et {pows}. {w} est en haut et en bas${NBSP}: {ww}.`,
    'pow.laws.step.sum-stays':
      'C’est une somme, pas un produit. Il n’y a pas de règle des puissances pour les sommes. {a} et {b} ont des exposants différents, tu ne peux donc pas non plus les réduire. L’expression reste telle quelle.',
    'pow.laws.hint.count': `Combien de facteurs {b} y a-t-il en tout${NNBSP}?`,
    'pow.laws.hint.product': `Même base, multiplication${NBSP}: additionne les exposants.`,
    'pow.laws.hint.cancel': 'Écris sous forme de fraction et simplifie les facteurs égaux.',
    'pow.laws.hint.quotient': `Même base, division${NBSP}: soustrais les exposants.`,
    'pow.laws.hint.groups': 'Écris {p} comme un produit de {n} facteurs égaux.',
    'pow.laws.hint.power': `Puissance d’une puissance${NBSP}: multiplie les exposants.`,
    'pow.laws.hint.each':
      'L’exposant s’applique à chaque facteur de la parenthèse, aussi au nombre.',
    'pow.laws.hint.same-exp': `Les exposants sont égaux. Quel produit ou quel quotient des bases est simple${NNBSP}?`,
    'pow.laws.hint.pair': `Même exposant${NBSP}: {eq}`,
    'pow.laws.hint.sort': 'Multiplie d’abord les nombres, puis les puissances de même base.',
    'pow.laws.hint.sort-div': 'Divise d’abord les nombres, puis les puissances de même base.',
    'pow.laws.hint.sum': `Est-ce un produit ou une somme${NNBSP}?`,
    'pow.laws.hint.sum-law':
      'Les règles des puissances ne valent que pour les produits et les quotients.',
    'pow.laws.feedback.exponents-multiplied': `Même base, multiplication${NBSP}: on additionne les exposants, on ne les multiplie pas. {m} et {n} facteurs {b} font en tout {eq} facteurs.`,
    'pow.laws.feedback.bases-multiplied': `Il n’y a que des facteurs {b}, donc la base {bb} ne peut pas apparaître. La base reste la même${NBSP}: {eq}`,
    'pow.laws.feedback.power-of-power-added': `Puissance d’une puissance${NBSP}: {eq}. On multiplie les exposants, on ne les additionne pas.`,
    'pow.laws.feedback.coefficient-not-raised': `L’exposant s’applique aussi au nombre {c} dans la parenthèse${NBSP}: {eq}`,
    'pow.laws.feedback.sum-combined': `La règle ne vaut que pour les produits. Vérifie avec {v}${NBSP}: {eq1}, mais {eq2}.`,

    'pow.negative.prompt.decimal': 'Écris {expr} comme un nombre décimal.',
    'pow.negative.prompt.fraction': 'Écris {expr} comme une fraction.',
    'pow.negative.prompt.exponent': `Quel exposant va dans la case${NNBSP}? {eq}`,
    'pow.negative.prompt.write': 'Écris {x} en notation scientifique.',
    'pow.negative.prompt.power': `Écris sous la forme d’une seule puissance${NBSP}: {expr}`,
    'pow.negative.prompt.positive': `Simplifie et écris sans exposant négatif${NBSP}: {expr}`,
    'pow.negative.prompt.normalise': `Écris en notation scientifique. Quel exposant va dans la case${NNBSP}? {eq}`,
    'pow.negative.step.stairs': `Descends l’escalier${NBSP}: {list}. À chaque marche, tu divises par {a}.`,
    'pow.negative.step.reciprocal': `Un exposant négatif veut dire${NBSP}: 1 divisé par la puissance. {eq}`,
    'pow.negative.step.as-fraction': `Écris le nombre comme une fraction avec une puissance au dénominateur${NBSP}: {eq}`,
    'pow.negative.step.reciprocal-back': `1 divisé par une puissance s’écrit avec un exposant négatif${NBSP}: {eq}`,
    'pow.negative.step.shift': `Fois {p} veut dire${NBSP}: chaque chiffre de {m} recule de {n, plural, one {# rang} other {# rangs}} vers la droite.`,
    'pow.negative.step.fill':
      'Remplis de zéros les rangs vides jusqu’à la virgule, aussi celui des unités.',
    'pow.negative.step.jumps': `De {x} à {m}, la virgule saute de {n, plural, one {# rang} other {# rangs}} vers la droite. Le nombre est plus petit que 1, donc l’exposant est négatif${NBSP}: {k}.`,
    'pow.negative.step.product': `Même base, multiplication${NBSP}: on additionne les exposants, aussi les négatifs. {eq}`,
    'pow.negative.step.quotient': `Même base, division${NBSP}: on soustrait les exposants. {eq}`,
    'pow.negative.step.power': `Puissance d’une puissance${NBSP}: on multiplie les exposants. {eq}`,
    'pow.negative.step.check-small': `Vérification${NBSP}: l’exposant est négatif, donc {r} est plus petit que 1.`,
    'pow.negative.step.cancel': `Écris tous les facteurs et simplifie${NBSP}: {eq}. Au dénominateur, il reste {r, plural, one {# facteur} other {# facteurs}} {v}.`,
    'pow.negative.step.law-agrees': `La règle donne la même chose${NBSP}: {eq}`,
    'pow.negative.step.sort-div': `Les nombres avec les nombres, les puissances avec les puissances${NBSP}: {nums} et {pows}.`,
    'pow.negative.step.sci-product': `Multiplie les nombres et additionne les exposants${NBSP}: {eq}`,
    'pow.negative.step.sci-quotient': `Divise les nombres et soustrais les exposants${NBSP}: {eq}`,
    'pow.negative.step.sci-normalise': `{a} n’est pas entre 1 et 10. Ajuste le nombre devant et l’exposant${NBSP}: {eq}`,
    'pow.negative.step.sci-add': `On additionne les exposants${NBSP}: {eq}`,
    'pow.negative.step.larger-exponent': 'Le plus grand exposant est {a}, il est plus proche de 0.',
    'pow.negative.hint.stairs': `Pense à l’escalier${NBSP}: à chaque marche vers le bas, tu divises par {a}.`,
    'pow.negative.hint.reciprocal': `Un exposant négatif veut dire${NBSP}: 1 divisé par la puissance.`,
    'pow.negative.hint.as-power': 'Écris le nombre comme 1 divisé par une puissance.',
    'pow.negative.hint.jumps': 'Compte de combien de rangs la virgule saute vers la droite.',
    'pow.negative.hint.table': `Pense au tableau de numération${NBSP}: fois {p} fait reculer chaque chiffre d’un rang vers la droite.`,
    'pow.negative.hint.smaller': 'Le résultat est plus petit que 1.',
    'pow.negative.hint.law-product': `Même base, multiplication${NBSP}: additionne les exposants.`,
    'pow.negative.hint.law-quotient': `Même base, division${NBSP}: soustrais les exposants.`,
    'pow.negative.hint.law-power': `Puissance d’une puissance${NBSP}: multiplie les exposants.`,
    'pow.negative.hint.signs':
      'Calcule avec les exposants comme avec des nombres entiers, avec leur signe.',
    'pow.negative.hint.cancel': 'Écris tous les facteurs et simplifie.',
    'pow.negative.hint.below': 'Ce qui reste se trouve au dénominateur.',
    'pow.negative.hint.sci-product': 'Multiplie les nombres devant. Additionne les exposants.',
    'pow.negative.hint.sci-quotient': 'Divise les nombres devant. Soustrais les exposants.',
    'pow.negative.hint.normalise':
      'Si le nombre devant n’est pas entre 1 et 10, ajuste-le, ainsi que l’exposant.',
    'pow.negative.hint.larger-exponent':
      'Avec des exposants négatifs, le plus grand est celui qui est le plus proche de 0.',
    'pow.negative.feedback.negative-value': `Un exposant négatif ne donne pas un nombre négatif. Il veut dire${NBSP}: 1 divisé par la puissance. {eq}`,
    'pow.negative.feedback.sign-dropped':
      'Attention au signe moins dans l’exposant. Calcule avec les exposants comme avec des nombres entiers.',
    'pow.negative.feedback.sign-dropped-number':
      '{x} est plus petit que 1, donc l’exposant est négatif.',
    'pow.negative.feedback.sign-dropped-compare': `Attention au signe moins${NBSP}: {a} est plus grand que {b}. La puissance de dix d’exposant {a} est donc la plus grande.`,
    'pow.negative.feedback.zeros-counted': `Ne compte pas les zéros, mais les rangs dont la virgule saute${NBSP}: de {x} à {m}, il y a {n, plural, one {# rang} other {# rangs}}.`,
    'pow.negative.feedback.smaller-from-larger': `L’exposant peut être négatif${NBSP}: {eq}. En simplifiant, les facteurs qui restent sont au dénominateur.`,
  },
  'it-CH': {
    'pow.laws.prompt.power': 'Scrivi come una sola potenza: {expr}',
    'pow.laws.prompt.simplify': 'Semplifica il più possibile: {expr}',
    'pow.laws.prompt.exponent': 'Quale esponente va nella casella? {eq}',
    'pow.laws.prompt.value': 'Calcola in modo furbo: {expr}',
    'pow.laws.step.hidden-one': '{v} da solo vuol dire {eq}: un fattore {v}.',
    'pow.laws.step.write-out': 'Scrivi tutti i fattori: {eq}',
    'pow.laws.step.count-product': 'Sono {m} e {n} fattori {b}, in tutto {eq} fattori {b}.',
    'pow.laws.step.add': 'Stessa base, moltiplicazione: si sommano gli esponenti. {eq}',
    'pow.laws.step.missing-add': 'Gli esponenti si sommano: {eq}. Quindi {res}.',
    'pow.laws.step.missing-sub': 'Gli esponenti si sottraggono: {eq}. Quindi {res}.',
    'pow.laws.step.cancel':
      'Scrivi come frazione con tutti i fattori: {eq}. Semplifica {n, plural, one {# fattore} other {# fattori}} {b}.',
    'pow.laws.step.count-quotient':
      '{m} fattori {b} divisi per {n} fattori {b}: {n} fattori si semplificano.',
    'pow.laws.step.all-cancel':
      'Tutti i fattori si semplificano, resta 1. Questo corrisponde all’esponente 0: {eq}',
    'pow.laws.step.remain':
      '{r, plural, one {Al numeratore resta # fattore} other {Al numeratore restano # fattori}} {b}.',
    'pow.laws.step.subtract': 'Stessa base, divisione: si sottraggono gli esponenti. {eq}',
    'pow.laws.step.groups': '{p} vuol dire: {n} fattori {q}. {eq}',
    'pow.laws.step.multiply':
      'Sono {n} gruppi di {m} fattori {b}: si moltiplicano gli esponenti. {eq}',
    'pow.laws.step.each-factor': 'L’esponente vale per ogni fattore nella parentesi: {eq}',
    'pow.laws.step.parts': 'Calcola ogni parte: {list}',
    'pow.laws.step.pair': 'Stesso esponente: raggruppa i fattori a coppie. {eq}',
    'pow.laws.step.pair-div': 'Stesso esponente: raggruppa in un solo quoziente. {eq}',
    'pow.laws.step.inside': 'Calcola prima nella parentesi: {eq}',
    'pow.laws.step.then': 'Poi: {eq}',
    'pow.laws.step.sort': 'Numeri con numeri, potenze con potenze: {nums} e {pows}.',
    'pow.laws.step.fraction': 'Scrivi come frazione: {eq}',
    'pow.laws.step.sort-div':
      'Numeri con numeri, potenze con potenze: {nums} e {pows}. {w} sta sopra e sotto: {ww}.',
    'pow.laws.step.sum-stays':
      'È una somma, non un prodotto. Per le somme non c’è una proprietà delle potenze. {a} e {b} hanno esponenti diversi, quindi non puoi nemmeno sommarli. Il termine resta così.',
    'pow.laws.hint.count': 'Quanti fattori {b} ci sono in tutto?',
    'pow.laws.hint.product': 'Stessa base, moltiplicazione: somma gli esponenti.',
    'pow.laws.hint.cancel': 'Scrivi come frazione e semplifica i fattori uguali.',
    'pow.laws.hint.quotient': 'Stessa base, divisione: sottrai gli esponenti.',
    'pow.laws.hint.groups': 'Scrivi {p} come prodotto di {n} fattori uguali.',
    'pow.laws.hint.power': 'Potenza di una potenza: moltiplica gli esponenti.',
    'pow.laws.hint.each': 'L’esponente vale per ogni fattore nella parentesi, anche per il numero.',
    'pow.laws.hint.same-exp':
      'Gli esponenti sono uguali. Quale prodotto o quale quoziente delle basi è semplice?',
    'pow.laws.hint.pair': 'Stesso esponente: {eq}',
    'pow.laws.hint.sort': 'Moltiplica prima i numeri, poi le potenze con la stessa base.',
    'pow.laws.hint.sort-div': 'Dividi prima i numeri, poi le potenze con la stessa base.',
    'pow.laws.hint.sum': 'È un prodotto o una somma?',
    'pow.laws.hint.sum-law': 'Le proprietà delle potenze valgono solo per prodotti e quozienti.',
    'pow.laws.feedback.exponents-multiplied':
      'Stessa base, moltiplicazione: gli esponenti si sommano, non si moltiplicano. {m} e {n} fattori {b} sono in tutto {eq} fattori.',
    'pow.laws.feedback.bases-multiplied':
      'Ci sono solo fattori {b}, quindi non può comparire la base {bb}. La base resta la stessa: {eq}',
    'pow.laws.feedback.power-of-power-added':
      'Potenza di una potenza: {eq}. Gli esponenti si moltiplicano, non si sommano.',
    'pow.laws.feedback.coefficient-not-raised':
      'L’esponente vale anche per il numero {c} nella parentesi: {eq}',
    'pow.laws.feedback.sum-combined':
      'La proprietà vale solo per i prodotti. Prova con {v}: {eq1}, ma {eq2}.',

    'pow.negative.prompt.decimal': 'Scrivi {expr} come numero decimale.',
    'pow.negative.prompt.fraction': 'Scrivi {expr} come frazione.',
    'pow.negative.prompt.exponent': 'Quale esponente va nella casella? {eq}',
    'pow.negative.prompt.write': 'Scrivi {x} in notazione scientifica.',
    'pow.negative.prompt.power': 'Scrivi come una sola potenza: {expr}',
    'pow.negative.prompt.positive': 'Semplifica e scrivi senza esponenti negativi: {expr}',
    'pow.negative.prompt.normalise':
      'Scrivi in notazione scientifica. Quale esponente va nella casella? {eq}',
    'pow.negative.step.stairs': 'Scendi la scala: {list}. A ogni gradino dividi per {a}.',
    'pow.negative.step.reciprocal': 'Un esponente negativo vuol dire: 1 diviso la potenza. {eq}',
    'pow.negative.step.as-fraction':
      'Scrivi il numero come frazione con una potenza al denominatore: {eq}',
    'pow.negative.step.reciprocal-back':
      '1 diviso una potenza si scrive con un esponente negativo: {eq}',
    'pow.negative.step.shift':
      'Per {p} vuol dire: ogni cifra di {m} si sposta di {n, plural, one {# posizione} other {# posizioni}} verso destra.',
    'pow.negative.step.fill':
      'Riempi con zeri le posizioni vuote fino alla virgola, anche quella delle unità.',
    'pow.negative.step.jumps':
      'Da {x} a {m} la virgola salta di {n, plural, one {# posizione} other {# posizioni}} verso destra. Il numero è minore di 1, quindi l’esponente è negativo: {k}.',
    'pow.negative.step.product':
      'Stessa base, moltiplicazione: si sommano gli esponenti, anche quelli negativi. {eq}',
    'pow.negative.step.quotient': 'Stessa base, divisione: si sottraggono gli esponenti. {eq}',
    'pow.negative.step.power': 'Potenza di una potenza: si moltiplicano gli esponenti. {eq}',
    'pow.negative.step.check-small': 'Controllo: l’esponente è negativo, quindi {r} è minore di 1.',
    'pow.negative.step.cancel':
      'Scrivi tutti i fattori e semplifica: {eq}. Al denominatore {r, plural, one {resta # fattore} other {restano # fattori}} {v}.',
    'pow.negative.step.law-agrees': 'La proprietà dà lo stesso risultato: {eq}',
    'pow.negative.step.sort-div': 'Numeri con numeri, potenze con potenze: {nums} e {pows}.',
    'pow.negative.step.sci-product': 'Moltiplica i numeri e somma gli esponenti: {eq}',
    'pow.negative.step.sci-quotient': 'Dividi i numeri e sottrai gli esponenti: {eq}',
    'pow.negative.step.sci-normalise':
      '{a} non è tra 1 e 10. Adatta il numero davanti e l’esponente: {eq}',
    'pow.negative.step.sci-add': 'Gli esponenti si sommano: {eq}',
    'pow.negative.step.larger-exponent': 'L’esponente maggiore è {a}, è più vicino a 0.',
    'pow.negative.hint.stairs': 'Pensa alla scala: a ogni gradino verso il basso dividi per {a}.',
    'pow.negative.hint.reciprocal': 'Un esponente negativo vuol dire: 1 diviso la potenza.',
    'pow.negative.hint.as-power': 'Scrivi il numero come 1 diviso una potenza.',
    'pow.negative.hint.jumps': 'Conta di quante posizioni la virgola salta verso destra.',
    'pow.negative.hint.table':
      'Pensa alla tabella delle posizioni: per {p} sposta ogni cifra di una posizione verso destra.',
    'pow.negative.hint.smaller': 'Il risultato è minore di 1.',
    'pow.negative.hint.law-product': 'Stessa base, moltiplicazione: somma gli esponenti.',
    'pow.negative.hint.law-quotient': 'Stessa base, divisione: sottrai gli esponenti.',
    'pow.negative.hint.law-power': 'Potenza di una potenza: moltiplica gli esponenti.',
    'pow.negative.hint.signs': 'Calcola con gli esponenti come con i numeri interi, con il segno.',
    'pow.negative.hint.cancel': 'Scrivi tutti i fattori e semplifica.',
    'pow.negative.hint.below': 'Ciò che resta sta al denominatore.',
    'pow.negative.hint.sci-product': 'Moltiplica i numeri davanti. Somma gli esponenti.',
    'pow.negative.hint.sci-quotient': 'Dividi i numeri davanti. Sottrai gli esponenti.',
    'pow.negative.hint.normalise':
      'Se il numero davanti non è tra 1 e 10, adatta lui e l’esponente.',
    'pow.negative.hint.larger-exponent':
      'Con esponenti negativi, il maggiore è quello più vicino a 0.',
    'pow.negative.feedback.negative-value':
      'Un esponente negativo non dà un numero negativo. Vuol dire: 1 diviso la potenza. {eq}',
    'pow.negative.feedback.sign-dropped':
      'Attenzione al meno nell’esponente. Calcola con gli esponenti come con i numeri interi.',
    'pow.negative.feedback.sign-dropped-number':
      '{x} è minore di 1, quindi l’esponente è negativo.',
    'pow.negative.feedback.sign-dropped-compare':
      'Attenzione al meno: {a} è maggiore di {b}. Quindi la potenza di dieci con esponente {a} è la maggiore.',
    'pow.negative.feedback.zeros-counted':
      'Non contare gli zeri, ma le posizioni di cui salta la virgola: da {x} a {m} sono {n, plural, one {# posizione} other {# posizioni}}.',
    'pow.negative.feedback.smaller-from-larger':
      'L’esponente può diventare negativo: {eq}. Semplificando, i fattori che restano stanno al denominatore.',
  },
  en: {
    'pow.laws.prompt.power': 'Write as a single power: {expr}',
    'pow.laws.prompt.simplify': 'Simplify as far as possible: {expr}',
    'pow.laws.prompt.exponent': 'Which exponent goes in the box? {eq}',
    'pow.laws.prompt.value': 'Work it out the clever way: {expr}',
    'pow.laws.step.hidden-one': '{v} on its own means {eq}: one factor {v}.',
    'pow.laws.step.write-out': 'Write out the factors: {eq}',
    'pow.laws.step.count-product': 'That is {m} and {n} factors {b}, {eq} factors {b} in all.',
    'pow.laws.step.add': 'Same base, multiplied: add the exponents. {eq}',
    'pow.laws.step.missing-add': 'The exponents are added: {eq}. So {res}.',
    'pow.laws.step.missing-sub': 'The exponents are subtracted: {eq}. So {res}.',
    'pow.laws.step.cancel':
      'Write it as a fraction with all the factors: {eq}. Cancel {n, plural, one {# factor} other {# factors}} {b}.',
    'pow.laws.step.count-quotient':
      '{m} factors {b} divided by {n} factors {b}: {n} factors cancel.',
    'pow.laws.step.all-cancel':
      'All the factors cancel and 1 is left. That fits the exponent 0: {eq}',
    'pow.laws.step.remain':
      '{r, plural, one {# factor} other {# factors}} {b} {r, plural, one {is} other {are}} left in the numerator.',
    'pow.laws.step.subtract': 'Same base, divided: subtract the exponents. {eq}',
    'pow.laws.step.groups': '{p} means {n} factors {q}. {eq}',
    'pow.laws.step.multiply': 'That is {n} groups of {m} factors {b}: multiply the exponents. {eq}',
    'pow.laws.step.each-factor': 'The exponent belongs to every factor in the bracket: {eq}',
    'pow.laws.step.parts': 'Work out each part: {list}',
    'pow.laws.step.pair': 'Same exponent: pair up the factors. {eq}',
    'pow.laws.step.pair-div': 'Same exponent: make one quotient. {eq}',
    'pow.laws.step.inside': 'Work out the bracket first: {eq}',
    'pow.laws.step.then': 'Then: {eq}',
    'pow.laws.step.sort': 'Numbers with numbers, powers with powers: {nums} and {pows}.',
    'pow.laws.step.fraction': 'Write it as a fraction: {eq}',
    'pow.laws.step.sort-div':
      'Numbers with numbers, powers with powers: {nums} and {pows}. {w} is on top and below: {ww}.',
    'pow.laws.step.sum-stays':
      'This is a sum, not a product. There is no law of powers for sums. {a} and {b} have different exponents, so you cannot collect them either. The term stays as it is.',
    'pow.laws.hint.count': 'How many factors {b} are there in all?',
    'pow.laws.hint.product': 'Same base, multiplied: add the exponents.',
    'pow.laws.hint.cancel': 'Write it as a fraction and cancel equal factors.',
    'pow.laws.hint.quotient': 'Same base, divided: subtract the exponents.',
    'pow.laws.hint.groups': 'Write {p} as a product of {n} equal factors.',
    'pow.laws.hint.power': 'Power of a power: multiply the exponents.',
    'pow.laws.hint.each': 'The exponent belongs to every factor in the bracket, the number too.',
    'pow.laws.hint.same-exp':
      'The exponents are equal. Which product or quotient of the bases is easy?',
    'pow.laws.hint.pair': 'Same exponent: {eq}',
    'pow.laws.hint.sort': 'Multiply the numbers first, then the powers with the same base.',
    'pow.laws.hint.sort-div': 'Divide the numbers first, then the powers with the same base.',
    'pow.laws.hint.sum': 'Is it a product or a sum?',
    'pow.laws.hint.sum-law': 'The laws of powers only hold for products and quotients.',
    'pow.laws.feedback.exponents-multiplied':
      'Same base, multiplied: the exponents are added, not multiplied. {m} and {n} factors {b} make {eq} factors in all.',
    'pow.laws.feedback.bases-multiplied':
      'There are only factors {b}, so the base {bb} cannot appear. The base stays the same: {eq}',
    'pow.laws.feedback.power-of-power-added':
      'Power of a power: {eq}. The exponents are multiplied, not added.',
    'pow.laws.feedback.coefficient-not-raised':
      'The exponent belongs to the number {c} in the bracket too: {eq}',
    'pow.laws.feedback.sum-combined':
      'The law only holds for products. Test it with {v}: {eq1}, but {eq2}.',

    'pow.negative.prompt.decimal': 'Write {expr} as a decimal.',
    'pow.negative.prompt.fraction': 'Write {expr} as a fraction.',
    'pow.negative.prompt.exponent': 'Which exponent goes in the box? {eq}',
    'pow.negative.prompt.write': 'Write {x} in scientific notation.',
    'pow.negative.prompt.power': 'Write as a single power: {expr}',
    'pow.negative.prompt.positive': 'Simplify and write without negative exponents: {expr}',
    'pow.negative.prompt.normalise':
      'Write it in scientific notation. Which exponent goes in the box? {eq}',
    'pow.negative.step.stairs': 'Go down the stairs: {list}. At each step you divide by {a}.',
    'pow.negative.step.reciprocal': 'A negative exponent means: 1 divided by the power. {eq}',
    'pow.negative.step.as-fraction':
      'Write the number as a fraction with a power in the denominator: {eq}',
    'pow.negative.step.reciprocal-back':
      '1 divided by a power is written with a negative exponent: {eq}',
    'pow.negative.step.shift':
      'Times {p} means: every digit of {m} moves {n, plural, one {# place} other {# places}} to the right.',
    'pow.negative.step.fill':
      'Fill the empty places up to the point with zeros, the ones place too.',
    'pow.negative.step.jumps':
      'From {x} to {m} the point jumps {n, plural, one {# place} other {# places}} to the right. The number is less than 1, so the exponent is negative: {k}.',
    'pow.negative.step.product':
      'Same base, multiplied: add the exponents, the negative ones too. {eq}',
    'pow.negative.step.quotient': 'Same base, divided: subtract the exponents. {eq}',
    'pow.negative.step.power': 'Power of a power: multiply the exponents. {eq}',
    'pow.negative.step.check-small': 'Check: the exponent is negative, so {r} is less than 1.',
    'pow.negative.step.cancel':
      'Write out the factors and cancel: {eq}. {r, plural, one {# factor} other {# factors}} {v} {r, plural, one {is} other {are}} left in the denominator.',
    'pow.negative.step.law-agrees': 'The law gives the same: {eq}',
    'pow.negative.step.sort-div': 'Numbers with numbers, powers with powers: {nums} and {pows}.',
    'pow.negative.step.sci-product': 'Multiply the numbers and add the exponents: {eq}',
    'pow.negative.step.sci-quotient': 'Divide the numbers and subtract the exponents: {eq}',
    'pow.negative.step.sci-normalise':
      '{a} is not between 1 and 10. Adjust the number in front and the exponent: {eq}',
    'pow.negative.step.sci-add': 'The exponents are added: {eq}',
    'pow.negative.step.larger-exponent': 'The larger exponent is {a}; it is closer to 0.',
    'pow.negative.hint.stairs': 'Think of the stairs: each step down divides by {a}.',
    'pow.negative.hint.reciprocal': 'A negative exponent means: 1 divided by the power.',
    'pow.negative.hint.as-power': 'Write the number as 1 divided by a power.',
    'pow.negative.hint.jumps': 'Count how many places the point jumps to the right.',
    'pow.negative.hint.table':
      'Think of the place-value table: times {p} moves every digit one place to the right.',
    'pow.negative.hint.smaller': 'The result is less than 1.',
    'pow.negative.hint.law-product': 'Same base, multiplied: add the exponents.',
    'pow.negative.hint.law-quotient': 'Same base, divided: subtract the exponents.',
    'pow.negative.hint.law-power': 'Power of a power: multiply the exponents.',
    'pow.negative.hint.signs': 'Work with the exponents as with integers, signs included.',
    'pow.negative.hint.cancel': 'Write out the factors and cancel.',
    'pow.negative.hint.below': 'What is left goes in the denominator.',
    'pow.negative.hint.sci-product': 'Multiply the numbers in front. Add the exponents.',
    'pow.negative.hint.sci-quotient': 'Divide the numbers in front. Subtract the exponents.',
    'pow.negative.hint.normalise':
      'If the number in front is not between 1 and 10, adjust it and the exponent.',
    'pow.negative.hint.larger-exponent':
      'With negative exponents, the one closer to 0 is the larger.',
    'pow.negative.feedback.negative-value':
      'A negative exponent does not make a negative number. It means: 1 divided by the power. {eq}',
    'pow.negative.feedback.sign-dropped':
      'Watch the minus in the exponent. Work with the exponents as with integers.',
    'pow.negative.feedback.sign-dropped-number': '{x} is less than 1, so the exponent is negative.',
    'pow.negative.feedback.sign-dropped-compare':
      'Watch the minus: {a} is larger than {b}. So the power of ten with the exponent {a} is the larger one.',
    'pow.negative.feedback.zeros-counted':
      'Do not count the zeros but the places the point jumps: from {x} to {m} that is {n, plural, one {# place} other {# places}}.',
    'pow.negative.feedback.smaller-from-larger':
      'The exponent may become negative: {eq}. When you cancel, the factors that are left stay in the denominator.',
  },
  rm: {
    'pow.laws.prompt.power': 'Scriva sco ina suletta potenza: {expr}',
    'pow.laws.prompt.simplify': 'Simplifitgescha uschè lunsch sco pussaivel: {expr}',
    'pow.laws.prompt.exponent': 'Tge exponent tutga en la chaschetta? {eq}',
    'pow.laws.prompt.value': 'Quinta cun gnieu: {expr}',
    'pow.laws.step.hidden-one': '{v} sulet vul dir {eq}: in factur {v}.',
    'pow.laws.step.write-out': 'Scriva ora ils facturs: {eq}',
    'pow.laws.step.count-product': 'Quai èn {m} ed {n} facturs {b}, ensemen {eq} facturs {b}.',
    'pow.laws.step.add': 'Medema basa, giada: ils exponents vegnan addads. {eq}',
    'pow.laws.step.missing-add': 'Ils exponents vegnan addads: {eq}. Pia {res}.',
    'pow.laws.step.missing-sub': 'Ils exponents vegnan subtrads: {eq}. Pia {res}.',
    'pow.laws.step.cancel':
      'Scriva sco fracziun cun tut ils facturs: {eq}. Scursanescha {n, plural, one {# factur} other {# facturs}} {b}.',
    'pow.laws.step.count-quotient':
      '{m} facturs {b} partids tras {n} facturs {b}: {n} facturs sa scursaneschan.',
    'pow.laws.step.all-cancel':
      'Tut ils facturs sa scursaneschan, i resta 1. Quai correspunda a l’exponent 0: {eq}',
    'pow.laws.step.remain':
      '{r, plural, one {En il numeratur resta # factur} other {En il numeratur restan # facturs}} {b}.',
    'pow.laws.step.subtract': 'Medema basa, partì: ils exponents vegnan subtrads. {eq}',
    'pow.laws.step.groups': '{p} vul dir: {n} facturs {q}. {eq}',
    'pow.laws.step.multiply':
      'Quai èn {n} gruppas da {m} facturs {b}: ils exponents vegnan multiplitgads. {eq}',
    'pow.laws.step.each-factor': 'L’exponent tutga tar mintga factur en la parantesa: {eq}',
    'pow.laws.step.parts': 'Quinta mintga part: {list}',
    'pow.laws.step.pair': 'Medem exponent: fa pèrs dals facturs. {eq}',
    'pow.laws.step.pair-div': 'Medem exponent: fa in sulet quozient. {eq}',
    'pow.laws.step.inside': 'Quinta l’emprim en la parantesa: {eq}',
    'pow.laws.step.then': 'Lura: {eq}',
    'pow.laws.step.sort': 'Dumbers cun dumbers, potenzas cun potenzas: {nums} e {pows}.',
    'pow.laws.step.fraction': 'Scriva sco fracziun: {eq}',
    'pow.laws.step.sort-div':
      'Dumbers cun dumbers, potenzas cun potenzas: {nums} e {pows}. {w} stat sura e sut: {ww}.',
    'pow.laws.step.sum-stays':
      'Quai è ina summa, betg in product. Per summas na datti nagina lescha da las potenzas. {a} e {b} han exponents differents, pia na pos ti er betg als cumbinar. Il term resta sco ch’el è.',
    'pow.laws.hint.count': 'Quants facturs {b} èn quai ensemen?',
    'pow.laws.hint.product': 'Medema basa, giada: addar ils exponents.',
    'pow.laws.hint.cancel': 'Scriva sco fracziun e scursanescha facturs egals.',
    'pow.laws.hint.quotient': 'Medema basa, partì: subtrair ils exponents.',
    'pow.laws.hint.groups': 'Scriva {p} sco product da {n} facturs egals.',
    'pow.laws.hint.power': 'Potenza d’ina potenza: multiplitgar ils exponents.',
    'pow.laws.hint.each': 'L’exponent tutga tar mintga factur en la parantesa, er tar il dumber.',
    'pow.laws.hint.same-exp':
      'Ils exponents èn eguals. Tge product u tge quozient da las basas è simpel?',
    'pow.laws.hint.pair': 'Medem exponent: {eq}',
    'pow.laws.hint.sort':
      'Multiplitgescha l’emprim ils dumbers, lura las potenzas cun la medema basa.',
    'pow.laws.hint.sort-div':
      'Partescha l’emprim ils dumbers, lura las potenzas cun la medema basa.',
    'pow.laws.hint.sum': 'Èsi in product u ina summa?',
    'pow.laws.hint.sum-law': 'Las leschas da las potenzas valan mo per products e quozients.',
    'pow.laws.feedback.exponents-multiplied':
      'Medema basa, giada: ils exponents vegnan addads, betg multiplitgads. {m} ed {n} facturs {b} èn ensemen {eq} facturs.',
    'pow.laws.feedback.bases-multiplied':
      'I dat mo facturs {b}, pia na po la basa {bb} betg cumparair. La basa resta la medema: {eq}',
    'pow.laws.feedback.power-of-power-added':
      'Potenza d’ina potenza: {eq}. Ils exponents vegnan multiplitgads, betg addads.',
    'pow.laws.feedback.coefficient-not-raised':
      'L’exponent tutga er tar il dumber {c} en la parantesa: {eq}',
    'pow.laws.feedback.sum-combined':
      'La lescha vala mo per products. Emprova cun {v}: {eq1}, ma {eq2}.',

    'pow.negative.prompt.decimal': 'Scriva {expr} sco dumber decimal.',
    'pow.negative.prompt.fraction': 'Scriva {expr} sco fracziun.',
    'pow.negative.prompt.exponent': 'Tge exponent tutga en la chaschetta? {eq}',
    'pow.negative.prompt.write': 'Scriva {x} en notaziun scientifica.',
    'pow.negative.prompt.power': 'Scriva sco ina suletta potenza: {expr}',
    'pow.negative.prompt.positive': 'Simplifitgescha e scriva senza exponent negativ: {expr}',
    'pow.negative.prompt.normalise':
      'Scriva en notaziun scientifica. Tge exponent tutga en la chaschetta? {eq}',
    'pow.negative.step.stairs': 'Va giu da la stgala: {list}. A mintga pass partas ti tras {a}.',
    'pow.negative.step.reciprocal': 'In exponent negativ vul dir: 1 partì tras la potenza. {eq}',
    'pow.negative.step.as-fraction':
      'Scriva il dumber sco fracziun cun ina potenza en il numnader: {eq}',
    'pow.negative.step.reciprocal-back':
      '1 partì tras ina potenza scrivas ti cun in exponent negativ: {eq}',
    'pow.negative.step.shift':
      'Giada {p} vul dir: mintga cifra da {m} sa mova {n, plural, one {# posiziun} other {# posiziuns}} a dretga.',
    'pow.negative.step.fill':
      'Las posiziuns vidas fin al punct emplenas ti cun nullas, er la posiziun da las unitads.',
    'pow.negative.step.jumps':
      'Da {x} fin {m} siglia il punct {n, plural, one {# posiziun} other {# posiziuns}} a dretga. Il dumber è pli pitschen che 1, pia è l’exponent negativ: {k}.',
    'pow.negative.step.product':
      'Medema basa, giada: ils exponents vegnan addads, er ils negativs. {eq}',
    'pow.negative.step.quotient': 'Medema basa, partì: ils exponents vegnan subtrads. {eq}',
    'pow.negative.step.power': 'Potenza d’ina potenza: ils exponents vegnan multiplitgads. {eq}',
    'pow.negative.step.check-small':
      'Controlla: l’exponent è negativ, pia è {r} pli pitschen che 1.',
    'pow.negative.step.cancel':
      'Scriva ora ils facturs e scursanescha: {eq}. En il numnader {r, plural, one {resta # factur} other {restan # facturs}} {v}.',
    'pow.negative.step.law-agrees': 'La lescha dat il medem: {eq}',
    'pow.negative.step.sort-div': 'Dumbers cun dumbers, potenzas cun potenzas: {nums} e {pows}.',
    'pow.negative.step.sci-product': 'Multiplitgescha ils dumbers ed adda ils exponents: {eq}',
    'pow.negative.step.sci-quotient': 'Partescha ils dumbers e subtrai ils exponents: {eq}',
    'pow.negative.step.sci-normalise':
      '{a} n’è betg tranter 1 e 10. Adatta il dumber davant e l’exponent: {eq}',
    'pow.negative.step.sci-add': 'Ils exponents vegnan addads: {eq}',
    'pow.negative.step.larger-exponent': 'Il pli grond exponent è {a}, el è pli damanaivel da 0.',
    'pow.negative.hint.stairs': 'Pensa a la stgala: a mintga pass engiu partas ti tras {a}.',
    'pow.negative.hint.reciprocal': 'In exponent negativ vul dir: 1 partì tras la potenza.',
    'pow.negative.hint.as-power': 'Scriva il dumber sco 1 partì tras ina potenza.',
    'pow.negative.hint.jumps': 'Dumbra quantas posiziuns ch’il punct siglia a dretga.',
    'pow.negative.hint.table':
      'Pensa a la tabella da las posiziuns: giada {p} mova mintga cifra ina posiziun a dretga.',
    'pow.negative.hint.smaller': 'Il resultat è pli pitschen che 1.',
    'pow.negative.hint.law-product': 'Medema basa, giada: addar ils exponents.',
    'pow.negative.hint.law-quotient': 'Medema basa, partì: subtrair ils exponents.',
    'pow.negative.hint.law-power': 'Potenza d’ina potenza: multiplitgar ils exponents.',
    'pow.negative.hint.signs': 'Quinta cun ils exponents sco cun dumbers entirs, cun il segn.',
    'pow.negative.hint.cancel': 'Scriva ora ils facturs e scursanescha.',
    'pow.negative.hint.below': 'Quai che resta stat en il numnader.',
    'pow.negative.hint.sci-product': 'Multiplitgescha ils dumbers davant. Adda ils exponents.',
    'pow.negative.hint.sci-quotient': 'Partescha ils dumbers davant. Subtrai ils exponents.',
    'pow.negative.hint.normalise':
      'Sch’il dumber davant n’è betg tranter 1 e 10, adatta el e l’exponent.',
    'pow.negative.hint.larger-exponent':
      'Cun exponents negativs è quel pli damanaivel da 0 il pli grond.',
    'pow.negative.feedback.negative-value':
      'In exponent negativ na fa betg in dumber negativ. El vul dir: 1 partì tras la potenza. {eq}',
    'pow.negative.feedback.sign-dropped':
      'Fa attenziun al minus en l’exponent. Quinta cun ils exponents sco cun dumbers entirs.',
    'pow.negative.feedback.sign-dropped-number':
      '{x} è pli pitschen che 1, pia è l’exponent negativ.',
    'pow.negative.feedback.sign-dropped-compare':
      'Fa attenziun al minus: {a} è pli grond che {b}. Pia è la potenza da diesch cun l’exponent {a} la pli gronda.',
    'pow.negative.feedback.zeros-counted':
      'Na dumbra betg las nullas, mabain las posiziuns che il punct siglia: da {x} fin {m} èn quai {n, plural, one {# posiziun} other {# posiziuns}}.',
    'pow.negative.feedback.smaller-from-larger':
      'L’exponent dastga daventar negativ: {eq}. Cun scursanir restan ils ulteriurs facturs en il numnader.',
  },
}
