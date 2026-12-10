/**
 * Messages of the topic pow.basics (vocabulary: theory.md section 9). German
 * uses "Hochzahl" rather than "Exponent" and avoids "Basis": LP21 marks both
 * words as Erweiterung (theory.md section 2).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'pow.eval.step.product':
      'Die Hochzahl sagt, wie viele gleiche Faktoren du multiplizierst: {eq}',
    'pow.eval.step.multiply': 'Multipliziere Schritt für Schritt: {list}',
    'pow.eval.step.sign':
      'Es sind {n} negative Faktoren, also eine {parity, select, even {gerade Anzahl. Das Ergebnis ist positiv.} other {ungerade Anzahl. Das Ergebnis ist negativ.}}',
    'pow.eval.step.size': 'Rechne ohne Vorzeichen: {eq}',
    'pow.eval.step.scope': 'Die Hochzahl gehört nur zur {a}. Das Minus steht vor der Potenz: {eq}',
    'pow.eval.step.power-first': 'Berechne zuerst die Potenz: {eq}',
    'pow.eval.step.before-dot': 'Potenz vor Punkt. Berechne zuerst die Potenz: {eq}',
    'pow.eval.step.before-dash':
      'Potenz vor Strich. Berechne zuerst {count, plural, one {die Potenz} other {die Potenzen}}: {list}',
    'pow.eval.step.bracket': 'Zuerst die Klammer: {eq}',
    'pow.eval.step.then': 'Dann: {eq}',
    'pow.eval.step.stairs':
      'Gehe die Treppe hinunter: {list}. Bei jedem Schritt teilst du durch {a}.',
    'pow.eval.step.zero': 'Noch ein Schritt hinunter: {eq}',
    'pow.eval.step.one': 'Die Hochzahl 1 heisst: ein einziger Faktor.',
    'pow.eval.step.fraction': 'Multipliziere Zähler mit Zähler und Nenner mit Nenner: {eq}',
    'pow.eval.step.decimal':
      'Rechne zuerst mit ganzen Zahlen: {eq}. Die Faktoren haben zusammen {places, plural, one {# Dezimalstelle} other {# Dezimalstellen}}, das Ergebnis also auch.',
    'pow.eval.hint.factors':
      'Die Hochzahl zählt die gleichen Faktoren. Schreibe die Potenz als Produkt.',
    'pow.eval.hint.write': 'Schreibe: {eq}',
    'pow.eval.hint.sign': 'Bestimme zuerst das Vorzeichen: Zähle die negativen Faktoren.',
    'pow.eval.hint.scope': 'Wozu gehört die Hochzahl? Nur zu dem, was direkt vor ihr steht.',
    'pow.eval.hint.order': 'Potenz vor Punkt vor Strich: Berechne zuerst die Potenzen.',
    'pow.eval.hint.bracket': 'Rechne zuerst die Klammer aus.',
    'pow.eval.hint.down': 'Wird die Hochzahl um 1 kleiner, teilst du durch {a}.',
    'pow.eval.hint.stairs': 'Denke an die Treppe: {list}. Wie geht es weiter?',
    'pow.eval.hint.one': 'Wie viele Faktoren zeigt die Hochzahl 1?',
    'pow.eval.hint.fraction': 'Zähler mal Zähler, Nenner mal Nenner.',
    'pow.eval.hint.decimal': 'Rechne zuerst mit ganzen Zahlen. Zähle dann die Dezimalstellen.',
    'pow.eval.feedback.base-times-exponent':
      'Die Hochzahl ist kein Faktor. Sie sagt, wie viele gleiche Faktoren du multiplizierst: {eq}',
    'pow.eval.feedback.neg-base-wrong-sign':
      'Schreibe die Faktoren mit Klammern: {eq}. Zähle die negativen Faktoren: Eine gerade Anzahl gibt ein positives Ergebnis, eine ungerade Anzahl ein negatives.',
    'pow.eval.feedback.neg-base-one':
      'Die Hochzahl 1 heisst: ein einziger Faktor. Das Vorzeichen bleibt.',
    'pow.eval.feedback.zero-stairs':
      'Denke an die Treppe: {list}. Bei jedem Schritt hinunter teilst du durch {a}. Was gibt der nächste Schritt?',
    'pow.eval.feedback.minus-taken-into-base':
      'Die Hochzahl gehört nur zur {a}, nicht zum Minus: {eq}. Nur mit einer Klammer gehört das Minus dazu.',
    'pow.eval.feedback.product-before-power':
      'Potenz vor Punkt: Die Hochzahl gehört nur zur {a}. Rechne zuerst {p}, dann mal {c}.',
    'pow.eval.lesson.explain':
      'Gleiche Summanden schreibst du kurz als Produkt: {sum}. Gleiche Faktoren schreibst du kurz als Potenz: {prod}. Die kleine Hochzahl zählt die Faktoren. Darum ist {p} nicht {wrong}, sondern {value}.',
  },
  'fr-CH': {
    'pow.eval.step.product': `L’exposant indique combien de facteurs égaux tu multiplies${NBSP}: {eq}`,
    'pow.eval.step.multiply': `Multiplie pas à pas${NBSP}: {list}`,
    'pow.eval.step.sign':
      'Il y a {n} facteurs négatifs, donc un nombre {parity, select, even {pair. Le résultat est positif.} other {impair. Le résultat est négatif.}}',
    'pow.eval.step.size': `Calcule sans le signe${NBSP}: {eq}`,
    'pow.eval.step.scope': `L’exposant ne porte que sur le {a}. Le signe moins est devant la puissance${NBSP}: {eq}`,
    'pow.eval.step.power-first': `Calcule d’abord la puissance${NBSP}: {eq}`,
    'pow.eval.step.before-dot': `Les puissances passent avant la multiplication. Calcule d’abord la puissance${NBSP}: {eq}`,
    'pow.eval.step.before-dash': `Les puissances passent avant l’addition et la soustraction. Calcule d’abord {count, plural, one {la puissance} other {les puissances}}${NBSP}: {list}`,
    'pow.eval.step.bracket': `D’abord la parenthèse${NBSP}: {eq}`,
    'pow.eval.step.then': `Ensuite${NBSP}: {eq}`,
    'pow.eval.step.stairs': `Descends l’escalier${NBSP}: {list}. À chaque marche, tu divises par {a}.`,
    'pow.eval.step.zero': `Encore une marche plus bas${NBSP}: {eq}`,
    'pow.eval.step.one': `L’exposant 1 veut dire${NBSP}: un seul facteur.`,
    'pow.eval.step.fraction': `Multiplie les numérateurs entre eux et les dénominateurs entre eux${NBSP}: {eq}`,
    'pow.eval.step.decimal': `Calcule d’abord avec des nombres entiers${NBSP}: {eq}. Ensemble, les facteurs ont {places, plural, one {# chiffre} other {# chiffres}} après la virgule, le résultat aussi.`,
    'pow.eval.hint.factors':
      'L’exposant compte les facteurs égaux. Écris la puissance comme un produit.',
    'pow.eval.hint.write': `Écris${NBSP}: {eq}`,
    'pow.eval.hint.sign': `Trouve d’abord le signe${NBSP}: compte les facteurs négatifs.`,
    'pow.eval.hint.scope': `Sur quoi porte l’exposant${NNBSP}? Seulement sur ce qui est juste devant lui.`,
    'pow.eval.hint.order':
      'D’abord les puissances, puis la multiplication et la division, enfin l’addition et la soustraction.',
    'pow.eval.hint.bracket': 'Calcule d’abord la parenthèse.',
    'pow.eval.hint.down': 'Quand l’exposant diminue de 1, tu divises par {a}.',
    'pow.eval.hint.stairs': `Pense à l’escalier${NBSP}: {list}. Comment ça continue${NNBSP}?`,
    'pow.eval.hint.one': `Combien de facteurs l’exposant 1 indique-t-il${NNBSP}?`,
    'pow.eval.hint.fraction': 'Numérateur fois numérateur, dénominateur fois dénominateur.',
    'pow.eval.hint.decimal':
      'Calcule d’abord avec des nombres entiers. Compte ensuite les chiffres après la virgule.',
    'pow.eval.feedback.base-times-exponent': `L’exposant n’est pas un facteur. Il indique combien de facteurs égaux tu multiplies${NBSP}: {eq}`,
    'pow.eval.feedback.neg-base-wrong-sign': `Écris les facteurs avec les parenthèses${NBSP}: {eq}. Compte les facteurs négatifs${NBSP}: un nombre pair donne un résultat positif, un nombre impair un résultat négatif.`,
    'pow.eval.feedback.neg-base-one': `L’exposant 1 veut dire${NBSP}: un seul facteur. Le signe reste.`,
    'pow.eval.feedback.zero-stairs': `Pense à l’escalier${NBSP}: {list}. À chaque marche vers le bas, tu divises par {a}. Que donne la marche suivante${NNBSP}?`,
    'pow.eval.feedback.minus-taken-into-base': `L’exposant ne porte que sur le {a}, pas sur le signe moins${NBSP}: {eq}. Le signe moins en fait partie seulement avec une parenthèse.`,
    'pow.eval.feedback.product-before-power': `D’abord la puissance, puis la multiplication${NBSP}: l’exposant ne porte que sur le {a}. Calcule d’abord {p}, puis multiplie par {c}.`,
    'pow.eval.lesson.explain': `Des termes égaux s’écrivent en bref comme un produit${NBSP}: {sum}. Des facteurs égaux s’écrivent en bref comme une puissance${NBSP}: {prod}. Le petit exposant compte les facteurs. C’est pourquoi {p} ne vaut pas {wrong}, mais {value}.`,
  },
  'it-CH': {
    'pow.eval.step.product': 'L’esponente dice quanti fattori uguali moltiplichi: {eq}',
    'pow.eval.step.multiply': 'Moltiplica passo per passo: {list}',
    'pow.eval.step.sign':
      'Ci sono {n} fattori negativi, quindi un numero {parity, select, even {pari. Il risultato è positivo.} other {dispari. Il risultato è negativo.}}',
    'pow.eval.step.size': 'Calcola senza il segno: {eq}',
    'pow.eval.step.scope':
      'L’esponente riguarda solo il {a}. Il meno sta davanti alla potenza: {eq}',
    'pow.eval.step.power-first': 'Calcola prima la potenza: {eq}',
    'pow.eval.step.before-dot':
      'Le potenze vengono prima della moltiplicazione. Calcola prima la potenza: {eq}',
    'pow.eval.step.before-dash':
      'Le potenze vengono prima dell’addizione e della sottrazione. Calcola prima {count, plural, one {la potenza} other {le potenze}}: {list}',
    'pow.eval.step.bracket': 'Prima la parentesi: {eq}',
    'pow.eval.step.then': 'Poi: {eq}',
    'pow.eval.step.stairs': 'Scendi la scala: {list}. A ogni gradino dividi per {a}.',
    'pow.eval.step.zero': 'Ancora un gradino più giù: {eq}',
    'pow.eval.step.one': 'L’esponente 1 vuol dire: un solo fattore.',
    'pow.eval.step.fraction':
      'Moltiplica numeratore per numeratore e denominatore per denominatore: {eq}',
    'pow.eval.step.decimal':
      'Calcola prima con i numeri interi: {eq}. Insieme i fattori hanno {places, plural, one {# cifra} other {# cifre}} dopo la virgola, quindi anche il risultato.',
    'pow.eval.hint.factors': 'L’esponente conta i fattori uguali. Scrivi la potenza come prodotto.',
    'pow.eval.hint.write': 'Scrivi: {eq}',
    'pow.eval.hint.sign': 'Decidi prima il segno: conta i fattori negativi.',
    'pow.eval.hint.scope':
      'A che cosa si riferisce l’esponente? Solo a ciò che sta subito davanti.',
    'pow.eval.hint.order':
      'Prima le potenze, poi moltiplicazioni e divisioni, infine addizioni e sottrazioni.',
    'pow.eval.hint.bracket': 'Calcola prima la parentesi.',
    'pow.eval.hint.down': 'Quando l’esponente diminuisce di 1, dividi per {a}.',
    'pow.eval.hint.stairs': 'Pensa alla scala: {list}. Come continua?',
    'pow.eval.hint.one': 'Quanti fattori indica l’esponente 1?',
    'pow.eval.hint.fraction': 'Numeratore per numeratore, denominatore per denominatore.',
    'pow.eval.hint.decimal':
      'Calcola prima con i numeri interi. Poi conta le cifre dopo la virgola.',
    'pow.eval.feedback.base-times-exponent':
      'L’esponente non è un fattore. Dice quanti fattori uguali moltiplichi: {eq}',
    'pow.eval.feedback.neg-base-wrong-sign':
      'Scrivi i fattori con le parentesi: {eq}. Conta i fattori negativi: un numero pari dà un risultato positivo, un numero dispari un risultato negativo.',
    'pow.eval.feedback.neg-base-one': 'L’esponente 1 vuol dire: un solo fattore. Il segno resta.',
    'pow.eval.feedback.zero-stairs':
      'Pensa alla scala: {list}. A ogni gradino in giù dividi per {a}. Che cosa dà il prossimo gradino?',
    'pow.eval.feedback.minus-taken-into-base':
      'L’esponente riguarda solo il {a}, non il meno: {eq}. Il meno ne fa parte solo con una parentesi.',
    'pow.eval.feedback.product-before-power':
      'Prima la potenza, poi la moltiplicazione: l’esponente riguarda solo il {a}. Calcola prima {p}, poi moltiplica per {c}.',
    'pow.eval.lesson.explain':
      'Addendi uguali si scrivono in breve come prodotto: {sum}. Fattori uguali si scrivono in breve come potenza: {prod}. Il piccolo esponente conta i fattori. Per questo {p} non fa {wrong}, ma {value}.',
  },
  en: {
    'pow.eval.step.product': 'The exponent tells you how many equal factors you multiply: {eq}',
    'pow.eval.step.multiply': 'Multiply step by step: {list}',
    'pow.eval.step.sign':
      'There are {n} negative factors, an {parity, select, even {even number. The result is positive.} other {odd number. The result is negative.}}',
    'pow.eval.step.size': 'Work it out without the sign: {eq}',
    'pow.eval.step.scope':
      'The exponent belongs only to the {a}. The minus stands in front of the power: {eq}',
    'pow.eval.step.power-first': 'First work out the power: {eq}',
    'pow.eval.step.before-dot': 'Powers come before multiplication. First work out the power: {eq}',
    'pow.eval.step.before-dash':
      'Powers come before addition and subtraction. First work out {count, plural, one {the power} other {the powers}}: {list}',
    'pow.eval.step.bracket': 'The bracket first: {eq}',
    'pow.eval.step.then': 'Then: {eq}',
    'pow.eval.step.stairs': 'Walk down the stairs: {list}. At each step you divide by {a}.',
    'pow.eval.step.zero': 'One more step down: {eq}',
    'pow.eval.step.one': 'The exponent 1 means: a single factor.',
    'pow.eval.step.fraction':
      'Multiply numerator by numerator and denominator by denominator: {eq}',
    'pow.eval.step.decimal':
      'First work with whole numbers: {eq}. Together the factors have {places, plural, one {# decimal place} other {# decimal places}}, and so does the result.',
    'pow.eval.hint.factors': 'The exponent counts the equal factors. Write the power as a product.',
    'pow.eval.hint.write': 'Write: {eq}',
    'pow.eval.hint.sign': 'Decide the sign first: count the negative factors.',
    'pow.eval.hint.scope':
      'What does the exponent belong to? Only to what stands directly in front of it.',
    'pow.eval.hint.order':
      'Powers first, then multiplication and division, then addition and subtraction.',
    'pow.eval.hint.bracket': 'Work out the bracket first.',
    'pow.eval.hint.down': 'When the exponent gets 1 smaller, you divide by {a}.',
    'pow.eval.hint.stairs': 'Think of the stairs: {list}. How does it go on?',
    'pow.eval.hint.one': 'How many factors does the exponent 1 show?',
    'pow.eval.hint.fraction': 'Numerator times numerator, denominator times denominator.',
    'pow.eval.hint.decimal': 'First work with whole numbers. Then count the decimal places.',
    'pow.eval.feedback.base-times-exponent':
      'The exponent is not a factor. It tells you how many equal factors you multiply: {eq}',
    'pow.eval.feedback.neg-base-wrong-sign':
      'Write the factors with brackets: {eq}. Count the negative factors: an even number gives a positive result, an odd number a negative one.',
    'pow.eval.feedback.neg-base-one': 'The exponent 1 means: a single factor. The sign stays.',
    'pow.eval.feedback.zero-stairs':
      'Think of the stairs: {list}. At each step down you divide by {a}. What does the next step give?',
    'pow.eval.feedback.minus-taken-into-base':
      'The exponent belongs only to the {a}, not to the minus: {eq}. The minus belongs to it only with a bracket.',
    'pow.eval.feedback.product-before-power':
      'Powers before multiplication: the exponent belongs only to the {a}. First work out {p}, then multiply by {c}.',
    'pow.eval.lesson.explain':
      'Equal addends are written short as a product: {sum}. Equal factors are written short as a power: {prod}. The small exponent counts the factors. So {p} is not {wrong} but {value}.',
  },
  rm: {
    'pow.eval.step.product': 'L’exponent di quants facturs egals che ti multiplitgeschas: {eq}',
    'pow.eval.step.multiply': 'Multiplitgescha pass per pass: {list}',
    'pow.eval.step.sign':
      'I dat {n} facturs negativs, pia in dumber {parity, select, even {pèr. Il resultat è positiv.} other {impèr. Il resultat è negativ.}}',
    'pow.eval.step.size': 'Quinta senza il segn: {eq}',
    'pow.eval.step.scope': 'L’exponent tutga mo tar il {a}. Il minus stat avant la potenza: {eq}',
    'pow.eval.step.power-first': 'Quinta l’emprim la potenza: {eq}',
    'pow.eval.step.before-dot':
      'Las potenzas vegnan avant la multiplicaziun. Quinta l’emprim la potenza: {eq}',
    'pow.eval.step.before-dash':
      'Las potenzas vegnan avant l’addiziun e la subtracziun. Quinta l’emprim {count, plural, one {la potenza} other {las potenzas}}: {list}',
    'pow.eval.step.bracket': 'L’emprim la parantesa: {eq}',
    'pow.eval.step.then': 'Lura: {eq}',
    'pow.eval.step.stairs':
      'Va giu da la stgala: {list}. Tar mintga stgalim divideschas ti tras {a}.',
    'pow.eval.step.zero': 'Anc in stgalim pli giu: {eq}',
    'pow.eval.step.one': 'L’exponent 1 vul dir: in sulet factur.',
    'pow.eval.step.fraction':
      'Multiplitgescha dumbrader cun dumbrader e numnader cun numnader: {eq}',
    'pow.eval.step.decimal':
      'Quinta l’emprim cun dumbers entirs: {eq}. Ensemen han ils facturs {places, plural, one {# cifra} other {# cifras}} suenter il punct, il resultat pia era.',
    'pow.eval.hint.factors': 'L’exponent dumbra ils facturs egals. Scriva la potenza sco product.',
    'pow.eval.hint.write': 'Scriva: {eq}',
    'pow.eval.hint.sign': 'Decida l’emprim il segn: dumbra ils facturs negativs.',
    'pow.eval.hint.scope': 'Tar tge tutga l’exponent? Mo tar quai che stat directamain avant el.',
    'pow.eval.hint.order':
      'L’emprim las potenzas, lura multiplicaziun e divisiun, la finala addiziun e subtracziun.',
    'pow.eval.hint.bracket': 'Quinta l’emprim la parantesa.',
    'pow.eval.hint.down': 'Sche l’exponent daventa 1 pli pitschen, divideschas ti tras {a}.',
    'pow.eval.hint.stairs': 'Pensa a la stgala: {list}. Co va quai vinavant?',
    'pow.eval.hint.one': 'Quants facturs mussa l’exponent 1?',
    'pow.eval.hint.fraction': 'Dumbrader giada dumbrader, numnader giada numnader.',
    'pow.eval.hint.decimal':
      'Quinta l’emprim cun dumbers entirs. Dumbra lura las cifras suenter il punct.',
    'pow.eval.feedback.base-times-exponent':
      'L’exponent n’è betg in factur. El di quants facturs egals che ti multiplitgeschas: {eq}',
    'pow.eval.feedback.neg-base-wrong-sign':
      'Scriva ils facturs cun parantesas: {eq}. Dumbra ils facturs negativs: in dumber pèr dat in resultat positiv, in dumber impèr in resultat negativ.',
    'pow.eval.feedback.neg-base-one': 'L’exponent 1 vul dir: in sulet factur. Il segn resta.',
    'pow.eval.feedback.zero-stairs':
      'Pensa a la stgala: {list}. Tar mintga stgalim engiu divideschas ti tras {a}. Tge dat il proxim stgalim?',
    'pow.eval.feedback.minus-taken-into-base':
      'L’exponent tutga mo tar il {a}, betg tar il minus: {eq}. Il minus tutga latiers mo cun ina parantesa.',
    'pow.eval.feedback.product-before-power':
      'L’emprim la potenza, lura la multiplicaziun: l’exponent tutga mo tar il {a}. Quinta l’emprim {p}, lura multiplitgescha cun {c}.',
    'pow.eval.lesson.explain':
      'Summands egals scrivas ti curt sco product: {sum}. Facturs egals scrivas ti curt sco potenza: {prod}. Il pitschen exponent dumbra ils facturs. Perquai n’è {p} betg {wrong}, mabain {value}.',
  },
}
