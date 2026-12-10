/**
 * Messages of the topic int.mul-div (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { mergeMessages, NBSP, NNBSP } from '@openmathesis/pack-sdk'

const GENERATORS: Messages = {
  'de-CH': {
    'int.muldiv.prompt.missing': 'Welche Zahl gehört ins Kästchen? {eq}',
    'int.muldiv.prompt.missing.spoken':
      '{side, select, left {Welche Zahl mal {k} ergibt {p}?} other {{k} mal welche Zahl ergibt {p}?}}',
    'int.muldiv.prompt.sign':
      'Ist das Produkt {expr} positiv, negativ oder null? Du musst es nicht ausrechnen.',
    'int.muldiv.option': '{sign, select, positive {positiv} negative {negativ} other {null}}',
    'int.muldiv.step.sign-two':
      'Zuerst das Vorzeichen: {same, select, same {gleiche Vorzeichen} other {verschiedene Vorzeichen}}, also ist das Produkt {sign, select, positive {positiv} other {negativ}}.',
    'int.muldiv.step.sign-divide':
      'Zuerst das Vorzeichen. Beim Dividieren gilt dieselbe Regel: {same, select, same {gleiche Vorzeichen} other {verschiedene Vorzeichen}}, also ist das Ergebnis {sign, select, positive {positiv} other {negativ}}.',
    'int.muldiv.step.sign-jumps':
      'Positiv mal negativ: Das sind {p} Sprünge von je {n}. Sie führen von 0 nach links, also ist das Produkt negativ.',
    'int.muldiv.step.size': 'Dann der Betrag: {eq}',
    'int.muldiv.step.size-chain': 'Dann der Betrag, von links nach rechts: {list}',
    'int.muldiv.step.sign-count':
      'Zuerst das Vorzeichen: {n, plural, one {# Faktor ist negativ} other {# Faktoren sind negativ}}. Das ist eine {parity, select, even {gerade Anzahl, also ist das Produkt positiv} other {ungerade Anzahl, also ist das Produkt negativ}}.',
    'int.muldiv.step.zero':
      'Ein Faktor ist 0. Dann ist das ganze Produkt 0, egal welche Vorzeichen die anderen Faktoren haben.',
    'int.muldiv.step.size-divide': 'Dann der Betrag: {eq}',
    'int.muldiv.step.check': 'Probe: {eq}',
    'int.muldiv.step.missing': 'Dividieren macht das Multiplizieren rückgängig. Rechne {expr}.',
    'int.muldiv.step.missing-result': 'Die fehlende Zahl ist {m}. Probe: {eq}',
    'int.muldiv.step.zero-sign':
      'Ein Faktor ist 0, also ist das Produkt 0. Null ist weder positiv noch negativ.',
    'int.muldiv.step.count':
      'Zähle die negativen Faktoren: {n, plural, one {Es ist # Faktor} other {Es sind # Faktoren}}.',
    'int.muldiv.step.sign-answer':
      '{sign, select, positive {Eine gerade Anzahl: Das Produkt ist positiv.} negative {Eine ungerade Anzahl: Das Produkt ist negativ.} other {Das Produkt ist null.}}',
    'int.muldiv.hint.sign-first':
      'Bestimme zuerst das Vorzeichen. Dann rechne mit den Zahlen ohne Vorzeichen.',
    'int.muldiv.hint.rule':
      'Gleiche Vorzeichen ergeben ein positives Ergebnis, verschiedene Vorzeichen ein negatives.',
    'int.muldiv.hint.rule-divide':
      'Beim Dividieren gilt dieselbe Vorzeichenregel wie beim Multiplizieren.',
    'int.muldiv.hint.count':
      'Zähle die negativen Faktoren. Eine gerade Anzahl ergibt ein positives Produkt, eine ungerade Anzahl ein negatives.',
    'int.muldiv.hint.zero': 'Schau dir alle Faktoren genau an, bevor du rechnest.',
    'int.muldiv.hint.no-calc':
      'Du musst das Produkt nicht ausrechnen. Es geht nur um das Vorzeichen.',
    'int.muldiv.hint.missing': 'Die fehlende Zahl findest du mit einer Division.',
    'int.muldiv.hint.missing-calc': 'Rechne {expr}.',
    'int.muldiv.feedback.minus-wins':
      'Ein Minuszeichen allein macht das Ergebnis nicht negativ. Hier {n, plural, one {ist # Zahl negativ} other {sind # Zahlen negativ}}: eine gerade Anzahl, also ist das Ergebnis positiv. Minus mal minus ergibt plus.',
    'int.muldiv.feedback.sign-dropped':
      'Die Zahl stimmt, aber das Vorzeichen fehlt. {n, plural, one {Eine Zahl ist negativ} other {# Zahlen sind negativ}}: eine ungerade Anzahl, also ist das Ergebnis negativ. Schreib das Vorzeichen zuerst hin.',
    'int.muldiv.feedback.count':
      'Zähle die negativen Faktoren noch einmal: Es sind {n}. {parity, select, even {Eine gerade Anzahl ergibt ein positives Produkt.} other {Eine ungerade Anzahl ergibt ein negatives Produkt.}}',
    'int.muldiv.feedback.missing':
      'Mach die Probe mit deiner Zahl: {eq}. Gesucht ist aber {p}. Achte auf das Vorzeichen.',
    'int.mixed.step.power': 'Zuerst die Potenz: {calc}',
    'int.mixed.step.power-neg':
      'Zuerst die Potenz. Der Exponent gehört nur zur Zahl direkt davor, nicht zum Minus: {calc}',
    'int.mixed.step.opposite': 'Das Minus vor der Klammer heisst «die Gegenzahl von»: {calc}',
    'int.mixed.step.fraction': 'Jetzt der Bruchstrich: Zähler durch Nenner. {calc}',
    'int.mixed.step.bracket': 'Zuerst die Klammer: {calc}',
    'int.mixed.step.numerator': 'Der Bruchstrich wirkt wie eine Klammer. Zuerst der Zähler: {calc}',
    'int.mixed.step.denominator':
      'Der Bruchstrich wirkt wie eine Klammer. Zuerst der Nenner: {calc}',
    'int.mixed.step.dot': 'Punkt vor Strich: {calc}',
    'int.mixed.step.line': 'Jetzt die Strichrechnung, von links nach rechts: {calc}',
    'int.mixed.step.next': 'Dann: {calc}',
    'int.mixed.hint.order':
      'Zuerst die Klammern, dann Punkt vor Strich. Schreib negative Zwischenresultate in Klammern.',
    'int.mixed.hint.order-powers': 'Zuerst die Klammern, dann die Potenzen, dann Punkt vor Strich.',
    'int.mixed.hint.first': 'Beginne mit {calc}.',
    'int.mixed.feedback.left-to-right':
      'Du hast von links nach rechts gerechnet. Auch mit negativen Zahlen gilt Punkt vor Strich: Rechne zuerst {calc}.',
    'int.mixed.feedback.product-sign-lost':
      'Das Produkt oder der Quotient hat ein Vorzeichen: {calc}. Schreib das Zwischenresultat mit seinem Vorzeichen in Klammern und rechne dann weiter.',
    'int.mixed.feedback.minus-before-bracket':
      'Die Klammer ergibt {b}. Das Minus davor heisst «die Gegenzahl von»: {eq}.',
    'int.mixed.feedback.pow-minus': 'Der Exponent gehört nur zur {a}, nicht zum Minus: {eq}.',
    'rat.ops.prompt.fraction':
      'Berechne {expr}. Schreib das Ergebnis als gekürzten Bruch oder als ganze Zahl.',
    'rat.ops.word.greater': 'grösser als',
    'rat.ops.step.simplify': 'Vereinfache zuerst die Vorzeichen: {eq}',
    'rat.ops.step.same-signs':
      'Beide Zahlen sind {sign, select, negative {negativ} other {positiv}}: Addiere die Beträge, das Ergebnis ist {sign, select, negative {negativ} other {positiv}}. {eq}',
    'rat.ops.step.compare':
      'Die Vorzeichen sind verschieden. Vergleiche die Beträge: {ineq}. Die Zahl mit dem grösseren Betrag ist {sign, select, negative {negativ} other {positiv}}, also ist es auch das Ergebnis.',
    'rat.ops.step.size-diff': 'Subtrahiere den kleineren Betrag vom grösseren: {eq}',
    'rat.ops.step.size-mul': 'Dann der Betrag: {eq}',
    'rat.ops.step.size-div-frac':
      'Dann der Betrag. Durch einen Bruch dividieren heisst mit dem Kehrwert multiplizieren: {eq1}, {eq2}',
    'rat.ops.step.size-div-dec':
      'Dann der Betrag. Multipliziere beide Zahlen mit {k}, der Quotient bleibt gleich: {eq1}, {eq2}',
    'rat.ops.step.size-div': 'Dann der Betrag: {eq}',
    'rat.ops.step.unmix':
      'Schreib die gemischte Zahl als Bruch. Das Minus gilt für die ganze Zahl: {list}',
    'rat.ops.step.dec-to-frac': 'Bruch und Dezimalzahl: Schreib die Dezimalzahl als Bruch. {list}',
    'rat.ops.hint.sign-first':
      'Entscheide zuerst das Vorzeichen. Dann rechnest du mit den Beträgen wie gewohnt.',
    'rat.ops.hint.same-signs':
      'Beide Zahlen haben das gleiche Vorzeichen. Addiere die Beträge und behalte das Vorzeichen.',
    'rat.ops.hint.compare':
      'Die Vorzeichen sind verschieden. Welche Zahl hat den grösseren Betrag? Ihr Vorzeichen bekommt das Ergebnis.',
    'rat.ops.hint.mixed': 'Schreib die gemischte Zahl zuerst als Bruch: {eq}',
    'rat.ops.feedback.add-magnitudes':
      'Das Minus gehört nur zu {x}. Von {x} aus gehst du {s} nach rechts, nicht weiter nach links.',
    'rat.ops.feedback.sign-of-result':
      'Der Betrag stimmt, das Vorzeichen nicht. {kind, select, same {Beide Zahlen haben dasselbe Vorzeichen: Das Ergebnis hat es auch.} other {Vergleiche die Beträge: Die Zahl mit dem grösseren Betrag bestimmt das Vorzeichen.}}',
    'rat.ops.feedback.mixed-minus': 'Das Minus gilt für die ganze gemischte Zahl: {eq}.',
  },
  'fr-CH': {
    'int.muldiv.prompt.missing': `Quel nombre va dans la case${NNBSP}? {eq}`,
    'int.muldiv.prompt.missing.spoken': `{side, select, left {Quel nombre fois {k} donne {p}${NNBSP}?} other {{k} fois quel nombre donne {p}${NNBSP}?}}`,
    'int.muldiv.prompt.sign': `Le produit {expr} est-il positif, négatif ou nul${NNBSP}? Tu n’as pas besoin de le calculer.`,
    'int.muldiv.option': '{sign, select, positive {positif} negative {négatif} other {nul}}',
    'int.muldiv.step.sign-two': `D’abord le signe${NBSP}: {same, select, same {mêmes signes} other {signes différents}}, donc le produit est {sign, select, positive {positif} other {négatif}}.`,
    'int.muldiv.step.sign-divide': `D’abord le signe. Pour la division, la règle est la même${NBSP}: {same, select, same {mêmes signes} other {signes différents}}, donc le résultat est {sign, select, positive {positif} other {négatif}}.`,
    'int.muldiv.step.sign-jumps': `Positif fois négatif${NBSP}: ce sont {p} sauts de {n} chacun. Ils mènent de 0 vers la gauche, donc le produit est négatif.`,
    'int.muldiv.step.size': `Puis la valeur absolue${NBSP}: {eq}`,
    'int.muldiv.step.size-chain': `Puis la valeur absolue, de gauche à droite${NBSP}: {list}`,
    'int.muldiv.step.sign-count': `D’abord le signe${NBSP}: {n, plural, one {# facteur est négatif} other {# facteurs sont négatifs}}. C’est un nombre {parity, select, even {pair, donc le produit est positif} other {impair, donc le produit est négatif}}.`,
    'int.muldiv.step.zero':
      'Un facteur vaut 0. Alors tout le produit vaut 0, quels que soient les signes des autres facteurs.',
    'int.muldiv.step.size-divide': `Puis la valeur absolue${NBSP}: {eq}`,
    'int.muldiv.step.check': `Vérification${NBSP}: {eq}`,
    'int.muldiv.step.missing': 'La division défait la multiplication. Calcule {expr}.',
    'int.muldiv.step.missing-result': `Le nombre manquant est {m}. Vérification${NBSP}: {eq}`,
    'int.muldiv.step.zero-sign':
      'Un facteur vaut 0, donc le produit vaut 0. Zéro n’est ni positif ni négatif.',
    'int.muldiv.step.count': `Compte les facteurs négatifs${NBSP}: il y en a {n}.`,
    'int.muldiv.step.sign-answer': `{sign, select, positive {Un nombre pair${NBSP}: le produit est positif.} negative {Un nombre impair${NBSP}: le produit est négatif.} other {Le produit est nul.}}`,
    'int.muldiv.hint.sign-first':
      'Détermine d’abord le signe. Puis calcule avec les nombres sans leur signe.',
    'int.muldiv.hint.rule':
      'Des signes identiques donnent un résultat positif, des signes différents un résultat négatif.',
    'int.muldiv.hint.rule-divide':
      'Pour la division, la règle des signes est la même que pour la multiplication.',
    'int.muldiv.hint.count':
      'Compte les facteurs négatifs. Un nombre pair donne un produit positif, un nombre impair un produit négatif.',
    'int.muldiv.hint.zero': 'Regarde bien tous les facteurs avant de calculer.',
    'int.muldiv.hint.no-calc': 'Tu n’as pas besoin de calculer le produit. Seul le signe compte.',
    'int.muldiv.hint.missing': 'Tu trouves le nombre manquant avec une division.',
    'int.muldiv.hint.missing-calc': 'Calcule {expr}.',
    'int.muldiv.feedback.minus-wins': `Un signe moins tout seul ne rend pas le résultat négatif. Ici, {n, plural, one {# nombre est négatif} other {# nombres sont négatifs}}${NBSP}: un nombre pair, donc le résultat est positif. Moins fois moins donne plus.`,
    'int.muldiv.feedback.sign-dropped': `Le nombre est juste, mais il manque le signe. {n, plural, one {Un nombre est négatif} other {# nombres sont négatifs}}${NBSP}: un nombre impair, donc le résultat est négatif. Écris d’abord le signe.`,
    'int.muldiv.feedback.count': `Compte encore une fois les facteurs négatifs${NBSP}: il y en a {n}. {parity, select, even {Un nombre pair donne un produit positif.} other {Un nombre impair donne un produit négatif.}}`,
    'int.muldiv.feedback.missing': `Fais la vérification avec ton nombre${NBSP}: {eq}. Mais on cherche {p}. Fais attention au signe.`,
    'int.mixed.step.power': `D’abord la puissance${NBSP}: {calc}`,
    'int.mixed.step.power-neg': `D’abord la puissance. L’exposant ne porte que sur le nombre juste avant lui, pas sur le signe moins${NBSP}: {calc}`,
    'int.mixed.step.opposite': `Le signe moins devant la parenthèse veut dire «${NNBSP}l’opposé de${NNBSP}»${NBSP}: {calc}`,
    'int.mixed.step.fraction': `Maintenant le trait de fraction${NBSP}: numérateur divisé par dénominateur. {calc}`,
    'int.mixed.step.bracket': `D’abord la parenthèse${NBSP}: {calc}`,
    'int.mixed.step.numerator': `Le trait de fraction agit comme une parenthèse. D’abord le numérateur${NBSP}: {calc}`,
    'int.mixed.step.denominator': `Le trait de fraction agit comme une parenthèse. D’abord le dénominateur${NBSP}: {calc}`,
    'int.mixed.step.dot': `Multiplications et divisions d’abord${NBSP}: {calc}`,
    'int.mixed.step.line': `Maintenant les additions et soustractions, de gauche à droite${NBSP}: {calc}`,
    'int.mixed.step.next': `Puis${NBSP}: {calc}`,
    'int.mixed.hint.order':
      'D’abord les parenthèses, puis les multiplications et divisions, puis les additions et soustractions. Écris les résultats intermédiaires négatifs entre parenthèses.',
    'int.mixed.hint.order-powers':
      'D’abord les parenthèses, puis les puissances, puis les multiplications et divisions, enfin les additions et soustractions.',
    'int.mixed.hint.first': 'Commence par {calc}.',
    'int.mixed.feedback.left-to-right': `Tu as calculé de gauche à droite. Avec des nombres négatifs aussi, la multiplication et la division passent avant${NBSP}: calcule d’abord {calc}.`,
    'int.mixed.feedback.product-sign-lost': `Le produit ou le quotient a un signe${NBSP}: {calc}. Écris le résultat intermédiaire avec son signe entre parenthèses, puis continue.`,
    'int.mixed.feedback.minus-before-bracket': `La parenthèse donne {b}. Le signe moins devant veut dire «${NNBSP}l’opposé de${NNBSP}»${NBSP}: {eq}.`,
    'int.mixed.feedback.pow-minus': `L’exposant ne porte que sur le {a}, pas sur le signe moins${NBSP}: {eq}.`,
    'rat.ops.prompt.fraction':
      'Calcule {expr}. Écris le résultat sous forme de fraction irréductible ou de nombre entier.',
    'rat.ops.word.greater': 'plus grand que',
    'rat.ops.step.simplify': `Simplifie d’abord les signes${NBSP}: {eq}`,
    'rat.ops.step.same-signs': `Les deux nombres sont {sign, select, negative {négatifs} other {positifs}}${NBSP}: additionne les valeurs absolues, le résultat est {sign, select, negative {négatif} other {positif}}. {eq}`,
    'rat.ops.step.compare': `Les signes sont différents. Compare les valeurs absolues${NBSP}: {ineq}. Le nombre qui a la plus grande valeur absolue est {sign, select, negative {négatif} other {positif}}, donc le résultat aussi.`,
    'rat.ops.step.size-diff': `Soustrais la plus petite valeur absolue de la plus grande${NBSP}: {eq}`,
    'rat.ops.step.size-mul': `Puis la valeur absolue${NBSP}: {eq}`,
    'rat.ops.step.size-div-frac': `Puis la valeur absolue. Diviser par une fraction, c’est multiplier par son inverse${NBSP}: {eq1}, {eq2}`,
    'rat.ops.step.size-div-dec': `Puis la valeur absolue. Multiplie les deux nombres par {k}, le quotient reste le même${NBSP}: {eq1}, {eq2}`,
    'rat.ops.step.size-div': `Puis la valeur absolue${NBSP}: {eq}`,
    'rat.ops.step.unmix': `Écris le nombre mixte sous forme de fraction. Le signe moins vaut pour tout le nombre${NBSP}: {list}`,
    'rat.ops.step.dec-to-frac': `Fraction et nombre décimal${NBSP}: écris le nombre décimal sous forme de fraction. {list}`,
    'rat.ops.hint.sign-first':
      'Décide d’abord du signe. Ensuite, calcule avec les valeurs absolues comme d’habitude.',
    'rat.ops.hint.same-signs':
      'Les deux nombres ont le même signe. Additionne les valeurs absolues et garde le signe.',
    'rat.ops.hint.compare': `Les signes sont différents. Quel nombre a la plus grande valeur absolue${NNBSP}? Le résultat prend son signe.`,
    'rat.ops.hint.mixed': `Écris d’abord le nombre mixte sous forme de fraction${NBSP}: {eq}`,
    'rat.ops.feedback.add-magnitudes':
      'Le signe moins appartient seulement à {x}. À partir de {x}, tu avances de {s} vers la droite, pas plus loin vers la gauche.',
    'rat.ops.feedback.sign-of-result': `La valeur absolue est juste, mais pas le signe. {kind, select, same {Les deux nombres ont le même signe${NBSP}: le résultat aussi.} other {Compare les valeurs absolues${NBSP}: le nombre qui a la plus grande valeur absolue donne son signe au résultat.}}`,
    'rat.ops.feedback.mixed-minus': `Le signe moins vaut pour tout le nombre mixte${NBSP}: {eq}.`,
  },
  'it-CH': {
    'int.muldiv.prompt.missing': 'Quale numero va nella casella? {eq}',
    'int.muldiv.prompt.missing.spoken':
      '{side, select, left {Quale numero per {k} dà {p}?} other {{k} per quale numero dà {p}?}}',
    'int.muldiv.prompt.sign':
      'Il prodotto {expr} è positivo, negativo o zero? Non devi calcolarlo.',
    'int.muldiv.option': '{sign, select, positive {positivo} negative {negativo} other {zero}}',
    'int.muldiv.step.sign-two':
      'Prima il segno: {same, select, same {segni uguali} other {segni diversi}}, quindi il prodotto è {sign, select, positive {positivo} other {negativo}}.',
    'int.muldiv.step.sign-divide':
      'Prima il segno. Per la divisione vale la stessa regola: {same, select, same {segni uguali} other {segni diversi}}, quindi il risultato è {sign, select, positive {positivo} other {negativo}}.',
    'int.muldiv.step.sign-jumps':
      'Positivo per negativo: sono {p} salti di {n} ciascuno. Portano da 0 verso sinistra, quindi il prodotto è negativo.',
    'int.muldiv.step.size': 'Poi il valore assoluto: {eq}',
    'int.muldiv.step.size-chain': 'Poi il valore assoluto, da sinistra a destra: {list}',
    'int.muldiv.step.sign-count':
      'Prima il segno: {n, plural, one {# fattore è negativo} other {# fattori sono negativi}}. È un numero {parity, select, even {pari, quindi il prodotto è positivo} other {dispari, quindi il prodotto è negativo}}.',
    'int.muldiv.step.zero':
      'Un fattore è 0. Allora tutto il prodotto è 0, qualunque sia il segno degli altri fattori.',
    'int.muldiv.step.size-divide': 'Poi il valore assoluto: {eq}',
    'int.muldiv.step.check': 'Prova: {eq}',
    'int.muldiv.step.missing': 'La divisione annulla la moltiplicazione. Calcola {expr}.',
    'int.muldiv.step.missing-result': 'Il numero mancante è {m}. Prova: {eq}',
    'int.muldiv.step.zero-sign':
      'Un fattore è 0, quindi il prodotto è 0. Lo zero non è né positivo né negativo.',
    'int.muldiv.step.count':
      'Conta i fattori negativi: {n, plural, one {ce n’è #} other {ce ne sono #}}.',
    'int.muldiv.step.sign-answer':
      '{sign, select, positive {Un numero pari: il prodotto è positivo.} negative {Un numero dispari: il prodotto è negativo.} other {Il prodotto è zero.}}',
    'int.muldiv.hint.sign-first':
      'Stabilisci prima il segno. Poi calcola con i numeri senza segno.',
    'int.muldiv.hint.rule':
      'Segni uguali danno un risultato positivo, segni diversi un risultato negativo.',
    'int.muldiv.hint.rule-divide':
      'Per la divisione vale la stessa regola dei segni della moltiplicazione.',
    'int.muldiv.hint.count':
      'Conta i fattori negativi. Un numero pari dà un prodotto positivo, un numero dispari un prodotto negativo.',
    'int.muldiv.hint.zero': 'Guarda bene tutti i fattori prima di calcolare.',
    'int.muldiv.hint.no-calc': 'Non devi calcolare il prodotto. Conta solo il segno.',
    'int.muldiv.hint.missing': 'Trovi il numero mancante con una divisione.',
    'int.muldiv.hint.missing-calc': 'Calcola {expr}.',
    'int.muldiv.feedback.minus-wins':
      'Un segno meno da solo non rende negativo il risultato. Qui {n, plural, one {# numero è negativo} other {# numeri sono negativi}}: un numero pari, quindi il risultato è positivo. Meno per meno dà più.',
    'int.muldiv.feedback.sign-dropped':
      'Il numero è giusto, ma manca il segno. {n, plural, one {Un numero è negativo} other {# numeri sono negativi}}: un numero dispari, quindi il risultato è negativo. Scrivi prima il segno.',
    'int.muldiv.feedback.count':
      'Conta di nuovo i fattori negativi: sono {n}. {parity, select, even {Un numero pari dà un prodotto positivo.} other {Un numero dispari dà un prodotto negativo.}}',
    'int.muldiv.feedback.missing':
      'Fai la prova con il tuo numero: {eq}. Ma si cerca {p}. Fai attenzione al segno.',
    'int.mixed.step.power': 'Prima la potenza: {calc}',
    'int.mixed.step.power-neg':
      'Prima la potenza. L’esponente vale solo per il numero subito prima, non per il meno: {calc}',
    'int.mixed.step.opposite': 'Il meno davanti alla parentesi significa «l’opposto di»: {calc}',
    'int.mixed.step.fraction': 'Ora la linea di frazione: numeratore diviso denominatore. {calc}',
    'int.mixed.step.bracket': 'Prima la parentesi: {calc}',
    'int.mixed.step.numerator': 'La linea di frazione fa da parentesi. Prima il numeratore: {calc}',
    'int.mixed.step.denominator':
      'La linea di frazione fa da parentesi. Prima il denominatore: {calc}',
    'int.mixed.step.dot': 'Prima moltiplicazioni e divisioni: {calc}',
    'int.mixed.step.line': 'Ora addizioni e sottrazioni, da sinistra a destra: {calc}',
    'int.mixed.step.next': 'Poi: {calc}',
    'int.mixed.hint.order':
      'Prima le parentesi, poi moltiplicazioni e divisioni, poi addizioni e sottrazioni. Scrivi i risultati intermedi negativi tra parentesi.',
    'int.mixed.hint.order-powers':
      'Prima le parentesi, poi le potenze, poi moltiplicazioni e divisioni, infine addizioni e sottrazioni.',
    'int.mixed.hint.first': 'Comincia con {calc}.',
    'int.mixed.feedback.left-to-right':
      'Hai calcolato da sinistra a destra. Anche con i numeri negativi moltiplicazioni e divisioni vengono prima: calcola prima {calc}.',
    'int.mixed.feedback.product-sign-lost':
      'Il prodotto o il quoziente ha un segno: {calc}. Scrivi il risultato intermedio con il suo segno tra parentesi e poi continua.',
    'int.mixed.feedback.minus-before-bracket':
      'La parentesi dà {b}. Il meno davanti significa «l’opposto di»: {eq}.',
    'int.mixed.feedback.pow-minus': 'L’esponente vale solo per il {a}, non per il meno: {eq}.',
    'rat.ops.prompt.fraction':
      'Calcola {expr}. Scrivi il risultato come frazione ridotta ai minimi termini o come numero intero.',
    'rat.ops.word.greater': 'maggiore di',
    'rat.ops.step.simplify': 'Semplifica prima i segni: {eq}',
    'rat.ops.step.same-signs':
      'Entrambi i numeri sono {sign, select, negative {negativi} other {positivi}}: addiziona i valori assoluti, il risultato è {sign, select, negative {negativo} other {positivo}}. {eq}',
    'rat.ops.step.compare':
      'I segni sono diversi. Confronta i valori assoluti: {ineq}. Il numero con il valore assoluto maggiore è {sign, select, negative {negativo} other {positivo}}, quindi lo è anche il risultato.',
    'rat.ops.step.size-diff': 'Sottrai il valore assoluto minore da quello maggiore: {eq}',
    'rat.ops.step.size-mul': 'Poi il valore assoluto: {eq}',
    'rat.ops.step.size-div-frac':
      'Poi il valore assoluto. Dividere per una frazione significa moltiplicare per il suo reciproco: {eq1}, {eq2}',
    'rat.ops.step.size-div-dec':
      'Poi il valore assoluto. Moltiplica entrambi i numeri per {k}, il quoziente resta uguale: {eq1}, {eq2}',
    'rat.ops.step.size-div': 'Poi il valore assoluto: {eq}',
    'rat.ops.step.unmix':
      'Scrivi il numero misto come frazione. Il meno vale per tutto il numero: {list}',
    'rat.ops.step.dec-to-frac':
      'Frazione e numero decimale: scrivi il numero decimale come frazione. {list}',
    'rat.ops.hint.sign-first':
      'Decidi prima il segno. Poi calcola con i valori assoluti come al solito.',
    'rat.ops.hint.same-signs':
      'I due numeri hanno lo stesso segno. Addiziona i valori assoluti e mantieni il segno.',
    'rat.ops.hint.compare':
      'I segni sono diversi. Quale numero ha il valore assoluto maggiore? Il risultato prende il suo segno.',
    'rat.ops.hint.mixed': 'Scrivi prima il numero misto come frazione: {eq}',
    'rat.ops.feedback.add-magnitudes':
      'Il meno appartiene solo a {x}. Da {x} vai di {s} verso destra, non più in là verso sinistra.',
    'rat.ops.feedback.sign-of-result':
      'Il valore assoluto è giusto, il segno no. {kind, select, same {I due numeri hanno lo stesso segno: anche il risultato lo ha.} other {Confronta i valori assoluti: il numero con il valore assoluto maggiore decide il segno.}}',
    'rat.ops.feedback.mixed-minus': 'Il meno vale per tutto il numero misto: {eq}.',
  },
  en: {
    'int.muldiv.prompt.missing': 'Which number goes in the box? {eq}',
    'int.muldiv.prompt.missing.spoken':
      '{side, select, left {Which number times {k} makes {p}?} other {{k} times which number makes {p}?}}',
    'int.muldiv.prompt.sign':
      'Is the product {expr} positive, negative or zero? You do not need to work it out.',
    'int.muldiv.option': '{sign, select, positive {positive} negative {negative} other {zero}}',
    'int.muldiv.step.sign-two':
      'The sign first: {same, select, same {the same signs} other {different signs}}, so the product is {sign, select, positive {positive} other {negative}}.',
    'int.muldiv.step.sign-divide':
      'The sign first. Dividing follows the same rule: {same, select, same {the same signs} other {different signs}}, so the result is {sign, select, positive {positive} other {negative}}.',
    'int.muldiv.step.sign-jumps':
      'Positive times negative: that is {p} jumps of {n} each. They lead from 0 to the left, so the product is negative.',
    'int.muldiv.step.size': 'Then the size: {eq}',
    'int.muldiv.step.size-chain': 'Then the size, from left to right: {list}',
    'int.muldiv.step.sign-count':
      'The sign first: {n, plural, one {# factor is negative} other {# factors are negative}}. That is an {parity, select, even {even number, so the product is positive} other {odd number, so the product is negative}}.',
    'int.muldiv.step.zero':
      'One factor is 0. Then the whole product is 0, whatever the signs of the other factors.',
    'int.muldiv.step.size-divide': 'Then the size: {eq}',
    'int.muldiv.step.check': 'Check: {eq}',
    'int.muldiv.step.missing': 'Dividing undoes multiplying. Work out {expr}.',
    'int.muldiv.step.missing-result': 'The missing number is {m}. Check: {eq}',
    'int.muldiv.step.zero-sign':
      'One factor is 0, so the product is 0. Zero is neither positive nor negative.',
    'int.muldiv.step.count':
      'Count the negative factors: {n, plural, one {there is #} other {there are #}}.',
    'int.muldiv.step.sign-answer':
      '{sign, select, positive {An even number: the product is positive.} negative {An odd number: the product is negative.} other {The product is zero.}}',
    'int.muldiv.hint.sign-first':
      'Find the sign first. Then work with the numbers without their signs.',
    'int.muldiv.hint.rule':
      'The same signs give a positive result, different signs a negative one.',
    'int.muldiv.hint.rule-divide': 'Dividing follows the same sign rule as multiplying.',
    'int.muldiv.hint.count':
      'Count the negative factors. An even number gives a positive product, an odd number a negative one.',
    'int.muldiv.hint.zero': 'Look closely at all the factors before you calculate.',
    'int.muldiv.hint.no-calc': 'You do not need to work out the product. Only the sign matters.',
    'int.muldiv.hint.missing': 'You find the missing number with a division.',
    'int.muldiv.hint.missing-calc': 'Work out {expr}.',
    'int.muldiv.feedback.minus-wins':
      'A minus sign on its own does not make the result negative. Here {n, plural, one {# number is negative} other {# numbers are negative}}: an even number, so the result is positive. Minus times minus gives plus.',
    'int.muldiv.feedback.sign-dropped':
      'The number is right, but the sign is missing. {n, plural, one {One number is negative} other {# numbers are negative}}: an odd number, so the result is negative. Write the sign first.',
    'int.muldiv.feedback.count':
      'Count the negative factors again: there are {n}. {parity, select, even {An even number gives a positive product.} other {An odd number gives a negative product.}}',
    'int.muldiv.feedback.missing':
      'Check with your number: {eq}. But you need {p}. Watch the sign.',
    'int.mixed.step.power': 'The power first: {calc}',
    'int.mixed.step.power-neg':
      'The power first. The exponent belongs only to the number right before it, not to the minus: {calc}',
    'int.mixed.step.opposite': 'The minus in front of the bracket means “the opposite of”: {calc}',
    'int.mixed.step.fraction': 'Now the fraction bar: numerator divided by denominator. {calc}',
    'int.mixed.step.bracket': 'The bracket first: {calc}',
    'int.mixed.step.numerator':
      'The fraction bar works like a bracket. The numerator first: {calc}',
    'int.mixed.step.denominator':
      'The fraction bar works like a bracket. The denominator first: {calc}',
    'int.mixed.step.dot': 'Multiplying and dividing first: {calc}',
    'int.mixed.step.line': 'Now adding and subtracting, from left to right: {calc}',
    'int.mixed.step.next': 'Then: {calc}',
    'int.mixed.hint.order':
      'Brackets first, then multiplying and dividing, then adding and subtracting. Write negative intermediate results in brackets.',
    'int.mixed.hint.order-powers':
      'Brackets first, then powers, then multiplying and dividing, and adding and subtracting last.',
    'int.mixed.hint.first': 'Start with {calc}.',
    'int.mixed.feedback.left-to-right':
      'You worked from left to right. With negative numbers too, multiplying and dividing come first: work out {calc} first.',
    'int.mixed.feedback.product-sign-lost':
      'The product or quotient has a sign: {calc}. Write the intermediate result with its sign in brackets, then go on.',
    'int.mixed.feedback.minus-before-bracket':
      'The bracket gives {b}. The minus in front of it means “the opposite of”: {eq}.',
    'int.mixed.feedback.pow-minus': 'The exponent belongs only to the {a}, not to the minus: {eq}.',
    'rat.ops.prompt.fraction':
      'Work out {expr}. Write the result as a fraction in lowest terms or as a whole number.',
    'rat.ops.word.greater': 'is greater than',
    'rat.ops.step.simplify': 'First simplify the signs: {eq}',
    'rat.ops.step.same-signs':
      'Both numbers are {sign, select, negative {negative} other {positive}}: add the sizes, the result is {sign, select, negative {negative} other {positive}}. {eq}',
    'rat.ops.step.compare':
      'The signs are different. Compare the sizes: {ineq}. The number with the greater size is {sign, select, negative {negative} other {positive}}, so the result is too.',
    'rat.ops.step.size-diff': 'Subtract the smaller size from the greater one: {eq}',
    'rat.ops.step.size-mul': 'Then the size: {eq}',
    'rat.ops.step.size-div-frac':
      'Then the size. Dividing by a fraction means multiplying by its reciprocal: {eq1}, {eq2}',
    'rat.ops.step.size-div-dec':
      'Then the size. Multiply both numbers by {k}, the quotient stays the same: {eq1}, {eq2}',
    'rat.ops.step.size-div': 'Then the size: {eq}',
    'rat.ops.step.unmix':
      'Write the mixed number as a fraction. The minus belongs to the whole number: {list}',
    'rat.ops.step.dec-to-frac': 'A fraction and a decimal: write the decimal as a fraction. {list}',
    'rat.ops.hint.sign-first': 'Decide the sign first. Then work with the sizes as usual.',
    'rat.ops.hint.same-signs': 'Both numbers have the same sign. Add the sizes and keep the sign.',
    'rat.ops.hint.compare':
      'The signs are different. Which number has the greater size? The result takes its sign.',
    'rat.ops.hint.mixed': 'First write the mixed number as a fraction: {eq}',
    'rat.ops.feedback.add-magnitudes':
      'The minus belongs only to {x}. From {x} you go {s} to the right, not further to the left.',
    'rat.ops.feedback.sign-of-result':
      'The size is right, the sign is not. {kind, select, same {Both numbers have the same sign: so does the result.} other {Compare the sizes: the number with the greater size decides the sign.}}',
    'rat.ops.feedback.mixed-minus': 'The minus belongs to the whole mixed number: {eq}.',
  },
  rm: {
    'int.muldiv.prompt.missing': 'Tge dumber tutga en la chaschetta? {eq}',
    'int.muldiv.prompt.missing.spoken':
      '{side, select, left {Tge dumber giada {k} dat {p}?} other {{k} giada tge dumber dat {p}?}}',
    'int.muldiv.prompt.sign':
      'È il product {expr} positiv, negativ u nulla? Ti na stos betg al quintar.',
    'int.muldiv.option': '{sign, select, positive {positiv} negative {negativ} other {nulla}}',
    'int.muldiv.step.sign-two':
      'L’emprim il segn: {same, select, same {segns medems} other {segns differents}}, pia è il product {sign, select, positive {positiv} other {negativ}}.',
    'int.muldiv.step.sign-divide':
      'L’emprim il segn. Per divider vala la medema regla: {same, select, same {segns medems} other {segns differents}}, pia è il resultat {sign, select, positive {positiv} other {negativ}}.',
    'int.muldiv.step.sign-jumps':
      'Positiv giada negativ: quai èn {p} sigls da {n}. Els mainan da 0 a sanestra, pia è il product negativ.',
    'int.muldiv.step.size': 'Lura la valur absoluta: {eq}',
    'int.muldiv.step.size-chain': 'Lura la valur absoluta, da sanestra a dretga: {list}',
    'int.muldiv.step.sign-count':
      'L’emprim il segn: {n, plural, one {# factur è negativ} other {# facturs èn negativs}}. Quai è in dumber {parity, select, even {pèr, pia è il product positiv} other {impèr, pia è il product negativ}}.',
    'int.muldiv.step.zero':
      'In factur è 0. Lura è l’entir product 0, tge segns ch’ils auters facturs han.',
    'int.muldiv.step.size-divide': 'Lura la valur absoluta: {eq}',
    'int.muldiv.step.check': 'Prova: {eq}',
    'int.muldiv.step.missing': 'Divider fa returnar la multiplicaziun. Quinta {expr}.',
    'int.muldiv.step.missing-result': 'Il dumber che manca è {m}. Prova: {eq}',
    'int.muldiv.step.zero-sign':
      'In factur è 0, pia è il product 0. Nulla n’è ni positiv ni negativ.',
    'int.muldiv.step.count':
      'Dumbra ils facturs negativs: {n, plural, one {i è # factur} other {i èn # facturs}}.',
    'int.muldiv.step.sign-answer':
      '{sign, select, positive {In dumber pèr: il product è positiv.} negative {In dumber impèr: il product è negativ.} other {Il product è nulla.}}',
    'int.muldiv.hint.sign-first':
      'Fixescha l’emprim il segn. Lura quinta cun ils dumbers senza segn.',
    'int.muldiv.hint.rule':
      'Segns medems dattan in resultat positiv, segns differents in resultat negativ.',
    'int.muldiv.hint.rule-divide':
      'Per divider vala la medema regla dals segns sco per multiplitgar.',
    'int.muldiv.hint.count':
      'Dumbra ils facturs negativs. In dumber pèr dat in product positiv, in dumber impèr in product negativ.',
    'int.muldiv.hint.zero': 'Guarda bain tut ils facturs avant che quintar.',
    'int.muldiv.hint.no-calc': 'Ti na stos betg quintar il product. I va mo per il segn.',
    'int.muldiv.hint.missing': 'Il dumber che manca chattas ti cun ina divisiun.',
    'int.muldiv.hint.missing-calc': 'Quinta {expr}.',
    'int.muldiv.feedback.minus-wins':
      'In sulet segn minus na fa betg il resultat negativ. Qua {n, plural, one {è # dumber negativ} other {èn # dumbers negativs}}: in dumber pèr, pia è il resultat positiv. Minus giada minus dat plus.',
    'int.muldiv.feedback.sign-dropped':
      'Il dumber è correct, ma il segn manca. {n, plural, one {In dumber è negativ} other {# dumbers èn negativs}}: in dumber impèr, pia è il resultat negativ. Scriva l’emprim il segn.',
    'int.muldiv.feedback.count':
      'Dumbra anc ina giada ils facturs negativs: i èn {n}. {parity, select, even {In dumber pèr dat in product positiv.} other {In dumber impèr dat in product negativ.}}',
    'int.muldiv.feedback.missing':
      'Fa la prova cun tes dumber: {eq}. Tschertgà è dentant {p}. Fa attenziun al segn.',
    'int.mixed.step.power': 'L’emprim la potenza: {calc}',
    'int.mixed.step.power-neg':
      'L’emprim la potenza. L’exponent tutga mo tar il dumber directamain avant el, betg tar il minus: {calc}',
    'int.mixed.step.opposite':
      'Il minus avant la parantesa vul dir «il dumber cuntrari da»: {calc}',
    'int.mixed.step.fraction': 'Ussa il stritg da fracziun: dumbrader dividì tras numnader. {calc}',
    'int.mixed.step.bracket': 'L’emprim la parantesa: {calc}',
    'int.mixed.step.numerator':
      'Il stritg da fracziun funcziuna sco ina parantesa. L’emprim il dumbrader: {calc}',
    'int.mixed.step.denominator':
      'Il stritg da fracziun funcziuna sco ina parantesa. L’emprim il numnader: {calc}',
    'int.mixed.step.dot': 'Punct avant stritg: {calc}',
    'int.mixed.step.line': 'Ussa addir e subtrahar, da sanestra a dretga: {calc}',
    'int.mixed.step.next': 'Lura: {calc}',
    'int.mixed.hint.order':
      'L’emprim las parantesas, lura punct avant stritg. Scriva resultats intermediars negativs en parantesas.',
    'int.mixed.hint.order-powers':
      'L’emprim las parantesas, lura las potenzas, lura punct avant stritg.',
    'int.mixed.hint.first': 'Cumenza cun {calc}.',
    'int.mixed.feedback.left-to-right':
      'Ti has quintà da sanestra a dretga. Era cun dumbers negativs vala punct avant stritg: quinta l’emprim {calc}.',
    'int.mixed.feedback.product-sign-lost':
      'Il product u il quozient ha in segn: {calc}. Scriva il resultat intermediar cun ses segn en parantesas e quinta lura vinavant.',
    'int.mixed.feedback.minus-before-bracket':
      'La parantesa dat {b}. Il minus avant vul dir «il dumber cuntrari da»: {eq}.',
    'int.mixed.feedback.pow-minus': 'L’exponent tutga mo tar il {a}, betg tar il minus: {eq}.',
    'rat.ops.prompt.fraction':
      'Quinta {expr}. Scriva il resultat sco fracziun scursanida u sco dumber entir.',
    'rat.ops.word.greater': 'è pli grond che',
    'rat.ops.step.simplify': 'Simplifitgescha l’emprim ils segns: {eq}',
    'rat.ops.step.same-signs':
      'Omadus dumbers èn {sign, select, negative {negativs} other {positivs}}: addescha las valurs absolutas, il resultat è {sign, select, negative {negativ} other {positiv}}. {eq}',
    'rat.ops.step.compare':
      'Ils segns èn differents. Cumpareglia las valurs absolutas: {ineq}. Il dumber cun la valur absoluta pli gronda è {sign, select, negative {negativ} other {positiv}}, pia er il resultat.',
    'rat.ops.step.size-diff': 'Subtrahescha la valur absoluta pli pitschna da la pli gronda: {eq}',
    'rat.ops.step.size-mul': 'Lura la valur absoluta: {eq}',
    'rat.ops.step.size-div-frac':
      'Lura la valur absoluta. Divider tras ina fracziun vul dir multiplitgar cun la valur reciproca: {eq1}, {eq2}',
    'rat.ops.step.size-div-dec':
      'Lura la valur absoluta. Multiplitgescha omadus dumbers cun {k}, il quozient resta il medem: {eq1}, {eq2}',
    'rat.ops.step.size-div': 'Lura la valur absoluta: {eq}',
    'rat.ops.step.unmix':
      'Scriva il dumber maschadà sco fracziun. Il minus vala per l’entir dumber: {list}',
    'rat.ops.step.dec-to-frac':
      'Fracziun e dumber decimal: scriva il dumber decimal sco fracziun. {list}',
    'rat.ops.hint.sign-first':
      'Decida l’emprim il segn. Lura quinta cun las valurs absolutas sco usità.',
    'rat.ops.hint.same-signs':
      'Omadus dumbers han il medem segn. Addescha las valurs absolutas e tegna il segn.',
    'rat.ops.hint.compare':
      'Ils segns èn differents. Tge dumber ha la valur absoluta pli gronda? Il resultat survegn ses segn.',
    'rat.ops.hint.mixed': 'Scriva l’emprim il dumber maschadà sco fracziun: {eq}',
    'rat.ops.feedback.add-magnitudes':
      'Il minus tutga mo tar {x}. Da {x} vas ti {s} a dretga, betg vinavant a sanestra.',
    'rat.ops.feedback.sign-of-result':
      'La valur absoluta è correcta, il segn betg. {kind, select, same {Omadus dumbers han il medem segn: il resultat era.} other {Cumpareglia las valurs absolutas: il dumber cun la valur absoluta pli gronda decida il segn.}}',
    'rat.ops.feedback.mixed-minus': 'Il minus vala per l’entir dumber maschadà: {eq}.',
  },
}

/** Lessons (lessons.ts). */
const LESSONS: Messages = {
  'de-CH': {
    'int.muldiv.lesson.jumps':
      '{eq}: Das sind {p} Sprünge von je {n}. Sie führen von 0 nach links bis {r}. Positiv mal negativ ergibt eine negative Zahl.',
    'int.muldiv.lesson.pattern':
      'Schau die Reihe an: {list}. Der zweite Faktor wird immer um 1 kleiner, das Ergebnis um 4 grösser. So geht es weiter: {more}. Negativ mal negativ ergibt eine positive Zahl.',
    'int.muldiv.lesson.rule':
      'Die Vorzeichenregel: Gleiche Vorzeichen ergeben ein positives Ergebnis, verschiedene Vorzeichen ein negatives. Bestimme zuerst das Vorzeichen, dann rechne mit den Zahlen ohne Vorzeichen.',
    'int.muldiv.lesson.tank':
      'Ein Wassertank verliert jede Minute {loss} Liter: Die Änderung ist {rate} Liter pro Minute. In {m} Minuten: {eq1}, also {d} Liter weniger. Und vor {m} Minuten, zur Zeit {past}? Da waren {d} Liter mehr im Tank: {eq2}.',
    'int.muldiv.lesson.undo':
      '{expr} fragt: Welche Zahl mal {b} ergibt {a}? Es ist {q}, denn {eq}. Für die Division gilt also dieselbe Vorzeichenregel wie für die Multiplikation.',
    'int.mixed.lesson.steps':
      'Punkt vor Strich gilt auch mit negativen Zahlen. Rechne zuerst die Produkte und Quotienten, jedes mit seinem Vorzeichen. Ein negatives Zwischenresultat schreibst du in Klammern: {eq}',
    'int.mixed.lesson.minus-bracket':
      'Ein Minus vor einer Klammer heisst «die Gegenzahl von». Rechne zuerst die Klammer aus, dann nimm die Gegenzahl: {eq}',
    'rat.ops.lesson.sign-first':
      'Mit Brüchen und Dezimalzahlen gelten dieselben Vorzeichenregeln. Entscheide zuerst das Vorzeichen, dann rechne mit den Beträgen wie gewohnt. Auf der Zahlengeraden gehst du von {x} aus {s} nach rechts: {eq}',
    'rat.ops.lesson.mixed':
      'Das Minus gehört zum ganzen Bruch und zur ganzen gemischten Zahl: {eq}. Schreib gemischte Zahlen deshalb zuerst als Bruch.',
  },
  'fr-CH': {
    'int.muldiv.lesson.jumps': `{eq}${NBSP}: ce sont {p} sauts de {n} chacun. Ils mènent de 0 vers la gauche jusqu’à {r}. Positif fois négatif donne un nombre négatif.`,
    'int.muldiv.lesson.pattern': `Regarde la suite${NBSP}: {list}. Le deuxième facteur diminue chaque fois de 1, le résultat augmente de 4. On continue ainsi${NBSP}: {more}. Négatif fois négatif donne un nombre positif.`,
    'int.muldiv.lesson.rule': `La règle des signes${NBSP}: des signes identiques donnent un résultat positif, des signes différents un résultat négatif. Détermine d’abord le signe, puis calcule avec les nombres sans leur signe.`,
    'int.muldiv.lesson.tank': `Un réservoir perd {loss} litres d’eau chaque minute${NBSP}: la variation est de {rate} litres par minute. En {m} minutes${NBSP}: {eq1}, donc {d} litres de moins. Et il y a {m} minutes, au temps {past}${NNBSP}? Il y avait {d} litres de plus dans le réservoir${NBSP}: {eq2}.`,
    'int.muldiv.lesson.undo': `{expr} demande${NBSP}: quel nombre fois {b} donne {a}${NNBSP}? C’est {q}, car {eq}. Pour la division, la règle des signes est donc la même que pour la multiplication.`,
    'int.mixed.lesson.steps': `La multiplication et la division passent avant, aussi avec des nombres négatifs. Calcule d’abord les produits et les quotients, chacun avec son signe. Écris un résultat intermédiaire négatif entre parenthèses${NBSP}: {eq}`,
    'int.mixed.lesson.minus-bracket': `Un signe moins devant une parenthèse veut dire «${NNBSP}l’opposé de${NNBSP}». Calcule d’abord la parenthèse, puis prends l’opposé${NBSP}: {eq}`,
    'rat.ops.lesson.sign-first': `Avec les fractions et les nombres décimaux, les règles des signes sont les mêmes. Décide d’abord du signe, puis calcule avec les valeurs absolues comme d’habitude. Sur la droite numérique, tu pars de {x} et tu avances de {s} vers la droite${NBSP}: {eq}`,
    'rat.ops.lesson.mixed': `Le signe moins vaut pour toute la fraction et pour tout le nombre mixte${NBSP}: {eq}. C’est pourquoi tu écris d’abord les nombres mixtes sous forme de fraction.`,
  },
  'it-CH': {
    'int.muldiv.lesson.jumps':
      '{eq}: sono {p} salti di {n} ciascuno. Portano da 0 verso sinistra fino a {r}. Positivo per negativo dà un numero negativo.',
    'int.muldiv.lesson.pattern':
      'Guarda la serie: {list}. Il secondo fattore diminuisce sempre di 1, il risultato aumenta di 4. Si continua così: {more}. Negativo per negativo dà un numero positivo.',
    'int.muldiv.lesson.rule':
      'La regola dei segni: segni uguali danno un risultato positivo, segni diversi un risultato negativo. Stabilisci prima il segno, poi calcola con i numeri senza segno.',
    'int.muldiv.lesson.tank':
      'Un serbatoio perde {loss} litri d’acqua ogni minuto: la variazione è di {rate} litri al minuto. In {m} minuti: {eq1}, quindi {d} litri in meno. E {m} minuti fa, al tempo {past}? Nel serbatoio c’erano {d} litri in più: {eq2}.',
    'int.muldiv.lesson.undo':
      '{expr} chiede: quale numero per {b} dà {a}? È {q}, perché {eq}. Per la divisione vale quindi la stessa regola dei segni della moltiplicazione.',
    'int.mixed.lesson.steps':
      'Moltiplicazioni e divisioni vengono prima anche con i numeri negativi. Calcola prima i prodotti e i quozienti, ognuno con il suo segno. Scrivi un risultato intermedio negativo tra parentesi: {eq}',
    'int.mixed.lesson.minus-bracket':
      'Un meno davanti a una parentesi significa «l’opposto di». Calcola prima la parentesi, poi prendi l’opposto: {eq}',
    'rat.ops.lesson.sign-first':
      'Con le frazioni e i numeri decimali valgono le stesse regole dei segni. Decidi prima il segno, poi calcola con i valori assoluti come al solito. Sulla retta numerica parti da {x} e vai di {s} verso destra: {eq}',
    'rat.ops.lesson.mixed':
      'Il meno vale per tutta la frazione e per tutto il numero misto: {eq}. Per questo scrivi prima i numeri misti come frazione.',
  },
  en: {
    'int.muldiv.lesson.jumps':
      '{eq}: that is {p} jumps of {n} each. They lead from 0 to the left, as far as {r}. Positive times negative gives a negative number.',
    'int.muldiv.lesson.pattern':
      'Look at the pattern: {list}. The second factor gets 1 smaller each time, the result 4 larger. It goes on like this: {more}. Negative times negative gives a positive number.',
    'int.muldiv.lesson.rule':
      'The sign rule: the same signs give a positive result, different signs a negative one. Find the sign first, then work with the numbers without their signs.',
    'int.muldiv.lesson.tank':
      'A water tank loses {loss} litres every minute: the change is {rate} litres per minute. In {m} minutes: {eq1}, so {d} litres less. And {m} minutes ago, at time {past}? There were {d} litres more in the tank: {eq2}.',
    'int.muldiv.lesson.undo':
      '{expr} asks: which number times {b} makes {a}? It is {q}, because {eq}. So dividing follows the same sign rule as multiplying.',
    'int.mixed.lesson.steps':
      'Multiplying and dividing come first with negative numbers too. Work out the products and quotients first, each with its sign. Write a negative intermediate result in brackets: {eq}',
    'int.mixed.lesson.minus-bracket':
      'A minus in front of a bracket means “the opposite of”. Work out the bracket first, then take the opposite: {eq}',
    'rat.ops.lesson.sign-first':
      'Fractions and decimals follow the same sign rules. Decide the sign first, then work with the sizes as usual. On the number line you start at {x} and go {s} to the right: {eq}',
    'rat.ops.lesson.mixed':
      'The minus belongs to the whole fraction and to the whole mixed number: {eq}. That is why you write mixed numbers as fractions first.',
  },
  rm: {
    'int.muldiv.lesson.jumps':
      '{eq}: quai èn {p} sigls da {n}. Els mainan da 0 a sanestra fin tar {r}. Positiv giada negativ dat in dumber negativ.',
    'int.muldiv.lesson.pattern':
      'Guarda la retscha: {list}. Il segund factur daventa adina 1 pli pitschen, il resultat 4 pli grond. Uschia va quai vinavant: {more}. Negativ giada negativ dat in dumber positiv.',
    'int.muldiv.lesson.rule':
      'La regla dals segns: segns medems dattan in resultat positiv, segns differents in resultat negativ. Fixescha l’emprim il segn, lura quinta cun ils dumbers senza segn.',
    'int.muldiv.lesson.tank':
      'In bassin d’aua perda mintga minuta {loss} liters: la midada è {rate} liters per minuta. En {m} minutas: {eq1}, pia {d} liters damain. E avant {m} minutas, al temp {past}? Lura eran {d} liters dapli en il bassin: {eq2}.',
    'int.muldiv.lesson.undo':
      '{expr} dumonda: tge dumber giada {b} dat {a}? I è {q}, perquai che {eq}. Per divider vala pia la medema regla dals segns sco per multiplitgar.',
    'int.mixed.lesson.steps':
      'Punct avant stritg vala era cun dumbers negativs. Quinta l’emprim ils products ed ils quozients, mintgin cun ses segn. Scriva in resultat intermediar negativ en parantesas: {eq}',
    'int.mixed.lesson.minus-bracket':
      'In minus avant ina parantesa vul dir «il dumber cuntrari da». Quinta l’emprim la parantesa, lura prenda il dumber cuntrari: {eq}',
    'rat.ops.lesson.sign-first':
      'Cun fracziuns e dumbers decimals valan las medemas reglas dals segns. Decida l’emprim il segn, lura quinta cun las valurs absolutas sco usità. Sin la lingia da numers vas ti da {x} {s} a dretga: {eq}',
    'rat.ops.lesson.mixed':
      'Il minus tutga tar l’entira fracziun e tar l’entir dumber maschadà: {eq}. Perquai scriva ils dumbers maschadads l’emprim sco fracziun.',
  },
}

/** Summary and "Wozu?" cards (summary.ts, uses.ts). */
const TOPIC: Messages = {
  'de-CH': {
    'int.mul-div.summary.h-sign': 'Multiplizieren und dividieren',
    'int.mul-div.summary.rule':
      'Vorzeichenregel: Gleiche Vorzeichen ergeben ein positives Ergebnis, verschiedene Vorzeichen ein negatives. Beim Dividieren gilt dieselbe Regel.',
    'int.mul-div.summary.pattern': 'Warum negativ mal negativ positiv ist, zeigt die Reihe: {list}',
    'int.mul-div.summary.jumps': '{eq}: {p} Sprünge von je {n}.',
    'int.mul-div.summary.count':
      'Bei mehr Faktoren zählst du die negativen: Eine gerade Anzahl ergibt ein positives Produkt, eine ungerade Anzahl ein negatives. Ist ein Faktor 0, ist das Produkt 0.',
    'int.mul-div.summary.h-order': 'Rechnungen mit mehreren Operationen',
    'int.mul-div.summary.order':
      'Zuerst die Klammern, dann die Potenzen, dann Punkt vor Strich. Schreib ein negatives Zwischenresultat in Klammern.',
    'int.mul-div.summary.opposite':
      'Ein Minus vor einer Klammer heisst «die Gegenzahl von». Der Exponent gehört nur zur Zahl direkt davor.',
    'int.mul-div.summary.h-rational': 'Mit Brüchen und Dezimalzahlen',
    'int.mul-div.summary.rational':
      'Die Vorzeichenregeln gelten auch für Brüche und Dezimalzahlen: zuerst das Vorzeichen, dann rechnest du mit den Beträgen wie gewohnt. Das Minus gilt für den ganzen Bruch und die ganze gemischte Zahl.',
    'int.mul-div.summary.number-line': 'Von {x} aus {s} nach rechts: {eq}',
    'int.mul-div.word.product': 'Produkt',
    'int.mul-div.word.product.meaning': 'Das Ergebnis einer Multiplikation: {eq}',
    'int.mul-div.word.quotient': 'Quotient',
    'int.mul-div.word.quotient.meaning': 'Das Ergebnis einer Division: {eq}',
    'int.mul-div.word.rule': 'Vorzeichenregel',
    'int.mul-div.word.rule.meaning':
      'Gleiche Vorzeichen ergeben plus, verschiedene Vorzeichen minus. Sie gilt für Multiplikation und Division.',
    'int.mul-div.word.rational': 'rationale Zahl',
    'int.mul-div.word.rational.meaning':
      'Eine Zahl, die man als Bruch aus zwei ganzen Zahlen schreiben kann, zum Beispiel {a}, {b} oder {c}.',
    'int.mul-div.word.intermediate': 'Zwischenresultat',
    'int.mul-div.word.intermediate.meaning':
      'Das Ergebnis eines Rechenschritts, mit dem du weiterrechnest.',
    'int.mul-div.word.opposite': 'Gegenzahl',
    'int.mul-div.word.opposite.meaning':
      '{m} und {n} sind Gegenzahlen: Sie liegen gleich weit von 0 entfernt, auf verschiedenen Seiten.',
    'int.mul-div.use.week.who': 'Eine Familie in einem Bergdorf',
    'int.mul-div.use.week.said': `Sie notiert eine Woche lang die Temperatur am Morgen, zum Beispiel {list}${NBSP}°C. Die Summe ist {sum}${NBSP}°C, der Durchschnitt {eq}${NBSP}°C.`,
    'int.mul-div.use.cold.who': 'Eine Kältesystem-Monteurin EFZ',
    'int.mul-div.use.cold.said': `Sie kühlt einen Kühlraum von {a}${NBSP}°C ab, zum Beispiel um {rate}${NBSP}°C pro Stunde. Nach {h} Stunden: {eq1}${NBSP}°C. Bis {target}${NBSP}°C dauert es {eq2} Stunden.`,
    'int.mul-div.use.cold.slider': 'Stunden',
    'int.mul-div.use.cold.line': 'Temperatur im Kühlraum',
    'int.mul-div.use.stock.who': 'Ein Logistiker EFZ',
    'int.mul-div.use.stock.said':
      'Der Bestand eines Artikels ändert sich um {c} Paletten pro Arbeitstag. In einer Woche mit {d} Arbeitstagen: {eq} Paletten.',
    'int.mul-div.use.stock.slider': 'Arbeitstage',
    'int.mul-div.use.stock.line': 'Änderung des Bestands in Paletten',
    'int.mul-div.use.game.who': 'Eine Informatikerin EFZ',
    'int.mul-div.use.game.said':
      'In einem Spiel bewegt sich eine Figur pro Bild um {v} Pixel. Sie startet bei der Position {x0}. Nach {f} Bildern ist sie bei {eq}.',
    'int.mul-div.use.game.slider': 'Bilder',
    'int.mul-div.use.game.line': 'Position der Figur',
    'int.mul-div.use.later.who': 'Eine Schülerin im Gymnasium',
    'int.mul-div.use.later.said':
      'In der Algebra stehen negative Zahlen in Termen und Gleichungen, zum Beispiel {eq}. Bei jedem Schritt braucht sie die Vorzeichenregeln. Sie sind ein Werkzeug für die spätere Mathematik.',
    'int.mul-div.use.later.slider': 'Wert von {x}',
  },
  'fr-CH': {
    'int.mul-div.summary.h-sign': 'Multiplier et diviser',
    'int.mul-div.summary.rule': `Règle des signes${NBSP}: des signes identiques donnent un résultat positif, des signes différents un résultat négatif. Pour la division, la règle est la même.`,
    'int.mul-div.summary.pattern': `Pourquoi négatif fois négatif est positif${NBSP}? La suite le montre${NBSP}: {list}`,
    'int.mul-div.summary.jumps': `{eq}${NBSP}: {p} sauts de {n} chacun.`,
    'int.mul-div.summary.count': `Avec plus de facteurs, compte les facteurs négatifs${NBSP}: un nombre pair donne un produit positif, un nombre impair un produit négatif. Si un facteur vaut 0, le produit vaut 0.`,
    'int.mul-div.summary.h-order': 'Calculs avec plusieurs opérations',
    'int.mul-div.summary.order':
      'D’abord les parenthèses, puis les puissances, puis les multiplications et divisions, enfin les additions et soustractions. Écris un résultat intermédiaire négatif entre parenthèses.',
    'int.mul-div.summary.opposite': `Un signe moins devant une parenthèse veut dire «${NNBSP}l’opposé de${NNBSP}». L’exposant ne porte que sur le nombre juste avant lui.`,
    'int.mul-div.summary.h-rational': 'Avec des fractions et des nombres décimaux',
    'int.mul-div.summary.rational': `Les règles des signes valent aussi pour les fractions et les nombres décimaux${NBSP}: d’abord le signe, puis tu calcules avec les valeurs absolues comme d’habitude. Le signe moins vaut pour toute la fraction et pour tout le nombre mixte.`,
    'int.mul-div.summary.number-line': `De {x}, avancer de {s} vers la droite${NBSP}: {eq}`,
    'int.mul-div.word.product': 'produit',
    'int.mul-div.word.product.meaning': `Le résultat d’une multiplication${NBSP}: {eq}`,
    'int.mul-div.word.quotient': 'quotient',
    'int.mul-div.word.quotient.meaning': `Le résultat d’une division${NBSP}: {eq}`,
    'int.mul-div.word.rule': 'règle des signes',
    'int.mul-div.word.rule.meaning':
      'Des signes identiques donnent plus, des signes différents donnent moins. Elle vaut pour la multiplication et la division.',
    'int.mul-div.word.rational': 'nombre rationnel',
    'int.mul-div.word.rational.meaning':
      'Un nombre qu’on peut écrire comme fraction de deux nombres entiers, par exemple {a}, {b} ou {c}.',
    'int.mul-div.word.intermediate': 'résultat intermédiaire',
    'int.mul-div.word.intermediate.meaning':
      'Le résultat d’une étape de calcul, avec lequel tu continues à calculer.',
    'int.mul-div.word.opposite': 'nombre opposé',
    'int.mul-div.word.opposite.meaning': `{m} et {n} sont des nombres opposés${NBSP}: ils sont à la même distance de 0, de part et d’autre.`,
    'int.mul-div.use.week.who': 'Une famille dans un village de montagne',
    'int.mul-div.use.week.said': `Pendant une semaine, elle note la température du matin, par exemple {list}${NBSP}°C. La somme est {sum}${NBSP}°C, la moyenne {eq}${NBSP}°C.`,
    'int.mul-div.use.cold.who': 'Une monteuse frigoriste CFC',
    'int.mul-div.use.cold.said': `Elle refroidit une chambre froide qui est à {a}${NBSP}°C, par exemple de {rate}${NBSP}°C par heure. Après {h} heures${NBSP}: {eq1}${NBSP}°C. Pour arriver à {target}${NBSP}°C, il faut {eq2} heures.`,
    'int.mul-div.use.cold.slider': 'Heures',
    'int.mul-div.use.cold.line': 'Température de la chambre froide',
    'int.mul-div.use.stock.who': 'Un logisticien CFC',
    'int.mul-div.use.stock.said': `Le stock d’un article change de {c} palettes par jour de travail. En une semaine de {d} jours de travail${NBSP}: {eq} palettes.`,
    'int.mul-div.use.stock.slider': 'Jours de travail',
    'int.mul-div.use.stock.line': 'Variation du stock en palettes',
    'int.mul-div.use.game.who': 'Une informaticienne CFC',
    'int.mul-div.use.game.said':
      'Dans un jeu, un personnage se déplace de {v} pixels par image. Il part de la position {x0}. Après {f} images, il est à {eq}.',
    'int.mul-div.use.game.slider': 'Images',
    'int.mul-div.use.game.line': 'Position du personnage',
    'int.mul-div.use.later.who': 'Une élève du gymnase',
    'int.mul-div.use.later.said':
      'En algèbre, les nombres négatifs apparaissent dans les expressions et les équations, par exemple {eq}. À chaque étape, elle a besoin des règles des signes. C’est un outil pour les mathématiques de plus tard.',
    'int.mul-div.use.later.slider': 'Valeur de {x}',
  },
  'it-CH': {
    'int.mul-div.summary.h-sign': 'Moltiplicare e dividere',
    'int.mul-div.summary.rule':
      'Regola dei segni: segni uguali danno un risultato positivo, segni diversi un risultato negativo. Per la divisione vale la stessa regola.',
    'int.mul-div.summary.pattern':
      'Perché negativo per negativo è positivo? Lo mostra la serie: {list}',
    'int.mul-div.summary.jumps': '{eq}: {p} salti di {n} ciascuno.',
    'int.mul-div.summary.count':
      'Con più fattori conta quelli negativi: un numero pari dà un prodotto positivo, un numero dispari un prodotto negativo. Se un fattore è 0, il prodotto è 0.',
    'int.mul-div.summary.h-order': 'Calcoli con più operazioni',
    'int.mul-div.summary.order':
      'Prima le parentesi, poi le potenze, poi moltiplicazioni e divisioni, infine addizioni e sottrazioni. Scrivi un risultato intermedio negativo tra parentesi.',
    'int.mul-div.summary.opposite':
      'Un meno davanti a una parentesi significa «l’opposto di». L’esponente vale solo per il numero subito prima.',
    'int.mul-div.summary.h-rational': 'Con frazioni e numeri decimali',
    'int.mul-div.summary.rational':
      'Le regole dei segni valgono anche per frazioni e numeri decimali: prima il segno, poi calcoli con i valori assoluti come al solito. Il meno vale per tutta la frazione e per tutto il numero misto.',
    'int.mul-div.summary.number-line': 'Da {x} vai di {s} verso destra: {eq}',
    'int.mul-div.word.product': 'prodotto',
    'int.mul-div.word.product.meaning': 'Il risultato di una moltiplicazione: {eq}',
    'int.mul-div.word.quotient': 'quoziente',
    'int.mul-div.word.quotient.meaning': 'Il risultato di una divisione: {eq}',
    'int.mul-div.word.rule': 'regola dei segni',
    'int.mul-div.word.rule.meaning':
      'Segni uguali danno più, segni diversi danno meno. Vale per la moltiplicazione e la divisione.',
    'int.mul-div.word.rational': 'numero razionale',
    'int.mul-div.word.rational.meaning':
      'Un numero che si può scrivere come frazione di due numeri interi, per esempio {a}, {b} o {c}.',
    'int.mul-div.word.intermediate': 'risultato intermedio',
    'int.mul-div.word.intermediate.meaning':
      'Il risultato di un passo di calcolo, con cui continui a calcolare.',
    'int.mul-div.word.opposite': 'numero opposto',
    'int.mul-div.word.opposite.meaning':
      '{m} e {n} sono numeri opposti: sono alla stessa distanza da 0, da parti diverse.',
    'int.mul-div.use.week.who': 'Una famiglia in un villaggio di montagna',
    'int.mul-div.use.week.said': `Per una settimana annota la temperatura del mattino, per esempio {list}${NBSP}°C. La somma è {sum}${NBSP}°C, la media {eq}${NBSP}°C.`,
    'int.mul-div.use.cold.who': 'Una montatrice di impianti di refrigerazione AFC',
    'int.mul-div.use.cold.said': `Raffredda una cella frigorifera che è a {a}${NBSP}°C, per esempio di {rate}${NBSP}°C all’ora. Dopo {h} ore: {eq1}${NBSP}°C. Per arrivare a {target}${NBSP}°C ci vogliono {eq2} ore.`,
    'int.mul-div.use.cold.slider': 'Ore',
    'int.mul-div.use.cold.line': 'Temperatura della cella frigorifera',
    'int.mul-div.use.stock.who': 'Un logistico AFC',
    'int.mul-div.use.stock.said':
      'Le scorte di un articolo cambiano di {c} palette per giorno lavorativo. In una settimana di {d} giorni lavorativi: {eq} palette.',
    'int.mul-div.use.stock.slider': 'Giorni lavorativi',
    'int.mul-div.use.stock.line': 'Variazione delle scorte in palette',
    'int.mul-div.use.game.who': 'Un’informatica AFC',
    'int.mul-div.use.game.said':
      'In un gioco una figura si sposta di {v} pixel per fotogramma. Parte dalla posizione {x0}. Dopo {f} fotogrammi è a {eq}.',
    'int.mul-div.use.game.slider': 'Fotogrammi',
    'int.mul-div.use.game.line': 'Posizione della figura',
    'int.mul-div.use.later.who': 'Un’allieva del liceo',
    'int.mul-div.use.later.said':
      'In algebra i numeri negativi compaiono in espressioni ed equazioni, per esempio {eq}. A ogni passo le servono le regole dei segni. Sono uno strumento per la matematica di più avanti.',
    'int.mul-div.use.later.slider': 'Valore di {x}',
  },
  en: {
    'int.mul-div.summary.h-sign': 'Multiplying and dividing',
    'int.mul-div.summary.rule':
      'Sign rule: the same signs give a positive result, different signs a negative one. Dividing follows the same rule.',
    'int.mul-div.summary.pattern':
      'Why is negative times negative positive? The pattern shows it: {list}',
    'int.mul-div.summary.jumps': '{eq}: {p} jumps of {n} each.',
    'int.mul-div.summary.count':
      'With more factors, count the negative ones: an even number gives a positive product, an odd number a negative one. If a factor is 0, the product is 0.',
    'int.mul-div.summary.h-order': 'Calculations with several operations',
    'int.mul-div.summary.order':
      'Brackets first, then powers, then multiplying and dividing, and adding and subtracting last. Write a negative intermediate result in brackets.',
    'int.mul-div.summary.opposite':
      'A minus in front of a bracket means “the opposite of”. The exponent belongs only to the number right before it.',
    'int.mul-div.summary.h-rational': 'With fractions and decimals',
    'int.mul-div.summary.rational':
      'The sign rules hold for fractions and decimals too: the sign first, then you work with the sizes as usual. The minus belongs to the whole fraction and to the whole mixed number.',
    'int.mul-div.summary.number-line': 'From {x}, {s} to the right: {eq}',
    'int.mul-div.word.product': 'product',
    'int.mul-div.word.product.meaning': 'The result of a multiplication: {eq}',
    'int.mul-div.word.quotient': 'quotient',
    'int.mul-div.word.quotient.meaning': 'The result of a division: {eq}',
    'int.mul-div.word.rule': 'sign rule',
    'int.mul-div.word.rule.meaning':
      'The same signs give plus, different signs give minus. It holds for multiplying and dividing.',
    'int.mul-div.word.rational': 'rational number',
    'int.mul-div.word.rational.meaning':
      'A number that can be written as a fraction of two whole numbers, for example {a}, {b} or {c}.',
    'int.mul-div.word.intermediate': 'intermediate result',
    'int.mul-div.word.intermediate.meaning':
      'The result of one step, which you go on calculating with.',
    'int.mul-div.word.opposite': 'opposite number',
    'int.mul-div.word.opposite.meaning':
      '{m} and {n} are opposite numbers: they are the same distance from 0, on different sides.',
    'int.mul-div.use.week.who': 'A family in a mountain village',
    'int.mul-div.use.week.said': `For a week they note the morning temperature, for example {list}${NBSP}°C. The sum is {sum}${NBSP}°C, the mean {eq}${NBSP}°C.`,
    'int.mul-div.use.cold.who': 'A refrigeration fitter in training (EFZ)',
    'int.mul-div.use.cold.said': `She cools a cold room from {a}${NBSP}°C, for example by {rate}${NBSP}°C per hour. After {h} hours: {eq1}${NBSP}°C. Reaching {target}${NBSP}°C takes {eq2} hours.`,
    'int.mul-div.use.cold.slider': 'Hours',
    'int.mul-div.use.cold.line': 'Temperature in the cold room',
    'int.mul-div.use.stock.who': 'A logistics apprentice (Logistiker EFZ)',
    'int.mul-div.use.stock.said':
      'The stock of an article changes by {c} pallets per working day. In a week of {d} working days: {eq} pallets.',
    'int.mul-div.use.stock.slider': 'Working days',
    'int.mul-div.use.stock.line': 'Change in stock, in pallets',
    'int.mul-div.use.game.who': 'An IT apprentice (Informatikerin EFZ)',
    'int.mul-div.use.game.said':
      'In a game a figure moves by {v} pixels per frame. It starts at position {x0}. After {f} frames it is at {eq}.',
    'int.mul-div.use.game.slider': 'Frames',
    'int.mul-div.use.game.line': 'Position of the figure',
    'int.mul-div.use.later.who': 'A student at upper secondary school (Gymnasium)',
    'int.mul-div.use.later.said':
      'In algebra, negative numbers appear in terms and equations, for example {eq}. She needs the sign rules at every step. They are a tool for the mathematics that comes later.',
    'int.mul-div.use.later.slider': 'Value of {x}',
  },
  rm: {
    'int.mul-div.summary.h-sign': 'Multiplitgar e divider',
    'int.mul-div.summary.rule':
      'Regla dals segns: segns medems dattan in resultat positiv, segns differents in resultat negativ. Per divider vala la medema regla.',
    'int.mul-div.summary.pattern':
      'Pertge è negativ giada negativ positiv? La retscha mussa quai: {list}',
    'int.mul-div.summary.jumps': '{eq}: {p} sigls da {n}.',
    'int.mul-div.summary.count':
      'Cun dapli facturs dumbras ti ils negativs: in dumber pèr dat in product positiv, in dumber impèr in product negativ. Sch’in factur è 0, è il product 0.',
    'int.mul-div.summary.h-order': 'Quints cun pliras operaziuns',
    'int.mul-div.summary.order':
      'L’emprim las parantesas, lura las potenzas, lura punct avant stritg. Scriva in resultat intermediar negativ en parantesas.',
    'int.mul-div.summary.opposite':
      'In minus avant ina parantesa vul dir «il dumber cuntrari da». L’exponent tutga mo tar il dumber directamain avant el.',
    'int.mul-div.summary.h-rational': 'Cun fracziuns e dumbers decimals',
    'int.mul-div.summary.rational':
      'Las reglas dals segns valan era per fracziuns e dumbers decimals: l’emprim il segn, lura quintas ti cun las valurs absolutas sco usità. Il minus vala per l’entira fracziun e per l’entir dumber maschadà.',
    'int.mul-div.summary.number-line': 'Da {x} {s} a dretga: {eq}',
    'int.mul-div.word.product': 'product',
    'int.mul-div.word.product.meaning': 'Il resultat d’ina multiplicaziun: {eq}',
    'int.mul-div.word.quotient': 'quozient',
    'int.mul-div.word.quotient.meaning': 'Il resultat d’ina divisiun: {eq}',
    'int.mul-div.word.rule': 'regla dals segns',
    'int.mul-div.word.rule.meaning':
      'Segns medems dattan plus, segns differents dattan minus. Ella vala per multiplitgar e per divider.',
    'int.mul-div.word.rational': 'dumber raziunal',
    'int.mul-div.word.rational.meaning':
      'In dumber che sa laschar scriver sco fracziun da dus dumbers entirs, per exempel {a}, {b} u {c}.',
    'int.mul-div.word.intermediate': 'resultat intermediar',
    'int.mul-div.word.intermediate.meaning':
      'Il resultat d’in pass da quint, cun il qual ti quintas vinavant.',
    'int.mul-div.word.opposite': 'dumber cuntrari',
    'int.mul-div.word.opposite.meaning':
      '{m} e {n} èn dumbers cuntraris: els èn tuttina lunsch davent da 0, sin differentas varts.',
    'int.mul-div.use.week.who': 'Ina famiglia en in vitg da muntogna',
    'int.mul-div.use.week.said': `Durant in’emna notescha ella la temperatura la damaun, per exempel {list}${NBSP}°C. La summa è {sum}${NBSP}°C, la media {eq}${NBSP}°C.`,
    'int.mul-div.use.cold.who': 'Ina montadra da sistems da fraid EFZ',
    'int.mul-div.use.cold.said': `Ella sfradenta ina chombra fraida da {a}${NBSP}°C, per exempel per {rate}${NBSP}°C per ura. Suenter {h} uras: {eq1}${NBSP}°C. Fin a {target}${NBSP}°C dovri {eq2} uras.`,
    'int.mul-div.use.cold.slider': 'Uras',
    'int.mul-div.use.cold.line': 'Temperatura en la chombra fraida',
    'int.mul-div.use.stock.who': 'In logisticher EFZ',
    'int.mul-div.use.stock.said':
      'Il stock d’in artitgel sa mida per {c} palettas per di da lavur. En in’emna cun {d} dis da lavur: {eq} palettas.',
    'int.mul-div.use.stock.slider': 'Dis da lavur',
    'int.mul-div.use.stock.line': 'Midada dal stock en palettas',
    'int.mul-div.use.game.who': 'Ina informaticra EFZ',
    'int.mul-div.use.game.said':
      'En in gieu sa mova ina figura per {v} pixels per maletg. Ella cumenza tar la posiziun {x0}. Suenter {f} maletgs è ella tar {eq}.',
    'int.mul-div.use.game.slider': 'Maletgs',
    'int.mul-div.use.game.line': 'Posiziun da la figura',
    'int.mul-div.use.later.who': 'Ina scolara dal gimnasi',
    'int.mul-div.use.later.said':
      'En l’algebra cumparan dumbers negativs en terms ed equaziuns, per exempel {eq}. Tar mintga pass dovra ella las reglas dals segns. Ellas èn in utensil per la matematica pli tard.',
    'int.mul-div.use.later.slider': 'Valur da {x}',
  },
}

export const messages = mergeMessages(GENERATORS, LESSONS, TOPIC)
