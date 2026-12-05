/**
 * Messages of root.square: generators, lessons, summary and "Wozu?" cards in
 * five languages. `root.say.*` are spoken forms of math with a root sign,
 * which core cannot speak (theory.md section 10).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { mergeMessages, NBSP, NNBSP } from '../../src/lib.ts'

const GENERATORS: Messages = {
  'de-CH': {
    'root.say.plain': 'die Wurzel aus {x}',
    'root.say.sum': 'die Wurzel aus der Summe {x}',
    'root.say.diff': 'die Wurzel aus der Differenz {x}',
    'root.say.product': 'die Wurzel aus dem Produkt {x}',
    'root.say.eq': '{a} gleich {b}',
    'root.say.plus': '{a} plus {b}',
    'root.say.minus': '{a} minus {b}',
    'root.say.times': '{a} mal {b}',
    'root.say.lt': '{a} kleiner als {b}',
    'root.say.approx': '{a} ungefähr gleich {b}',
    'root.say.over': '{a} durch {b}',

    'root.square.prompt.bed':
      'Ein quadratisches Gemüsebeet hat eine Fläche von {a} m². Wie lang ist eine Seite?',
    'root.square.prompt.bed.spoken':
      'Ein quadratisches Gemüsebeet hat eine Fläche von {a} Quadratmetern. Wie lang ist eine Seite?',
    'root.square.prompt.plot':
      'Eine quadratische Bauparzelle hat eine Fläche von {a} m². Wie lang ist eine Seite?',
    'root.square.prompt.plot.spoken':
      'Eine quadratische Bauparzelle hat eine Fläche von {a} Quadratmetern. Wie lang ist eine Seite?',
    'root.square.prompt.yard':
      'Ein quadratischer Pausenplatz hat eine Fläche von {a} m². Wie lang ist eine Seite?',
    'root.square.prompt.yard.spoken':
      'Ein quadratischer Pausenplatz hat eine Fläche von {a} Quadratmetern. Wie lang ist eine Seite?',
    'root.square.prompt.tile':
      'Eine quadratische Bodenplatte hat eine Fläche von {a} m². Wie lang ist eine Seite?',
    'root.square.prompt.tile.spoken':
      'Eine quadratische Bodenplatte hat eine Fläche von {a} Quadratmetern. Wie lang ist eine Seite?',
    'root.square.prompt.missing': 'Welche Zahl gehört unter die Wurzel? {eq}',
    'root.square.prompt.missing.spoken': 'Die Wurzel aus welcher Zahl ist {r}?',

    'root.square.step.ask':
      'Frage dich: Welche Zahl mal sich selbst gibt {a}? Ein Quadrat aus {a} Feldern hat so viele Felder auf jeder Seite.',
    'root.square.step.times': 'Suche bei den Quadratzahlen: {calc}',
    'root.square.step.zeros': '{a} hat {k} Nullen, die Wurzel halb so viele: {calc}',
    'root.square.step.split': 'Spalte die Nullen paarweise ab: {calc}',
    'root.square.step.without-point': 'Rechne zuerst mit ganzen Zahlen: {calc}',
    'root.square.step.places':
      '{a} hat {p} Dezimalstellen, die Wurzel halb so viele, also {q, plural, one {eine} other {#}}: {calc}',
    'root.square.step.fraction': 'Ziehe die Wurzel aus dem Zähler und aus dem Nenner: {calc}',
    'root.square.step.check': 'Prüfe mit Quadrieren: {calc}',
    'root.square.step.side':
      'Die Seite ist die Zahl, die mal sich selbst die Fläche gibt. Gesucht ist also die Wurzel aus {a}.',
    'root.square.step.side-result': 'Eine Seite ist {r} m lang.',
    'root.square.step.missing':
      'Unter der Wurzel steht die Zahl, deren Wurzel {r} ist. Quadriere also: {calc}',
    'root.square.step.inside-first': 'Rechne zuerst unter der Wurzel: {calc}',
    'root.square.step.then-root': 'Dann ziehe die Wurzel: {calc}',
    'root.square.step.root-first': 'Zuerst die Wurzel: {calc}',
    'root.square.step.then-calc': 'Dann rechne weiter: {calc}',
    'root.square.step.roots-first': 'Zuerst die Wurzeln: {first} und {second}',
    'root.square.step.contrast':
      'Achtung, das ist nicht dasselbe wie die Wurzel aus der ganzen Rechnung: {calc}',

    'root.square.hint.ask': 'Frage dich: Welche Zahl mal sich selbst gibt {a}?',
    'root.square.hint.near': 'Eine Quadratzahl in der Nähe: {calc}',
    'root.square.hint.zeros':
      'Spalte die Nullen paarweise ab: {calc}. Die Wurzel hat halb so viele Nullen.',
    'root.square.hint.decimal':
      'Rechne zuerst mit ganzen Zahlen. Die Wurzel hat halb so viele Dezimalstellen.',
    'root.square.hint.fraction': 'Ziehe die Wurzel aus dem Zähler und aus dem Nenner.',
    'root.square.hint.missing': 'Die gesuchte Zahl ist das Quadrat der Wurzel.',
    'root.square.hint.missing-calc': 'Rechne {calc}.',
    'root.square.hint.inside': 'Rechne zuerst unter der Wurzel, dann ziehe die Wurzel.',
    'root.square.hint.inside-value': 'Unter der Wurzel ergibt sich {s}.',
    'root.square.hint.roots-first': 'Ziehe zuerst die Wurzeln, dann rechne weiter.',
    'root.square.hint.roots-value': 'Zum Beispiel {calc}.',

    'root.square.feedback.halved':
      'Die Wurzel ist nicht die Hälfte. {h} mal {h} gibt nicht {a}. Frage dich: Welche Zahl mal sich selbst gibt {a}?',
    'root.square.feedback.doubled':
      'Die gesuchte Zahl ist {r} mal {r}, nicht {r} mal 2. Die Wurzel aus ihr muss {r} sein.',
    'root.square.feedback.sum-split':
      '{op, select, add {Die Wurzel einer Summe ist nicht die Summe der Wurzeln.} other {Die Wurzel einer Differenz ist nicht die Differenz der Wurzeln.}} Rechne zuerst unter der Wurzel: {calc}',
    'root.square.feedback.place-value':
      'Prüfe mit Quadrieren: {calc}, nicht {a}. Die Wurzel hat halb so viele {kind, select, zeros {Nullen} other {Dezimalstellen}} wie die Zahl unter der Wurzel.',

    'root.estimate.option.pair': '{a} und {b}',
    'root.estimate.prompt.between': 'Zwischen welchen zwei Zahlen liegt {root}?',
    'root.estimate.prompt.nearest': 'Welche ganze Zahl liegt am nächsten bei {root}?',
    'root.estimate.prompt.tenth': 'Runde {root} auf eine Dezimalstelle.',
    'root.estimate.prompt.between-tenths': 'Zwischen welchen zwei Zahlen liegt {root}?',
    'root.estimate.prompt.square-rounded':
      'Auf eine Dezimalstelle gerundet gilt {approx}. Berechne {power}.',
    'root.estimate.prompt.near': 'Welcher Wert liegt am nächsten bei {root}?',

    'root.estimate.step.squares': 'Suche die Quadratzahlen in der Nähe: {lo} und {hi}',
    'root.estimate.step.between': 'Es gilt {squares}, also {roots}.',
    'root.estimate.step.tens': 'Zuerst die Zehner: {lo} und {hi}, also {roots}.',
    'root.estimate.step.distances':
      'Vergleiche die Abstände: {below} und {above}. {a} liegt näher bei {near}.',
    'root.estimate.step.nearer': 'Darum: {calc}',
    'root.estimate.step.tenths':
      'Quadriere: {lo} ist kleiner als {a}, {hi} ist grösser. Also gilt {roots}.',
    'root.estimate.step.mid':
      'Zum Runden prüfe die Mitte: {calc}. Das ist {cmp, select, more {mehr} other {weniger}} als {a}, also ist {root} {cmp, select, more {kleiner} other {grösser}} als {mid}.',
    'root.estimate.step.without-point': 'Rechne zuerst mit ganzen Zahlen: {calc}',
    'root.estimate.step.places': '{r} hat eine Dezimalstelle, das Quadrat hat zwei: {calc}',
    'root.estimate.step.not-exact':
      '{r2} ist nicht genau {a}: {r} ist nur ein gerundeter Wert von {root}.',
    'root.estimate.step.only-option': 'Von den drei Werten liegt nur {r} zwischen {lo} und {hi}.',

    'root.estimate.hint.squares': 'Suche die Quadratzahlen direkt unter und über {a}.',
    'root.estimate.hint.squares-are': '{lo} und {hi}',
    'root.estimate.hint.tens': 'Beginne mit den Zehnern: {lo} und {hi}',
    'root.estimate.hint.tenths': 'Quadriere Zahlen mit einer Dezimalstelle, zum Beispiel {calc}.',
    'root.estimate.hint.multiply': 'Multipliziere: {calc}',
    'root.estimate.hint.without-point':
      'Rechne zuerst {calc}. Das Ergebnis hat dann zwei Dezimalstellen.',
    'root.estimate.hint.near':
      'Quadriere die Werte. Welches Quadrat liegt nahe bei der Zahl unter der Wurzel?',

    'root.estimate.feedback.other-neighbour':
      'Vergleiche die Abstände: {below} und {above}. {a} liegt näher bei {near}, also liegt die Wurzel näher bei {r}.',
    'root.estimate.feedback.square-given':
      '{lo} und {hi} sind die Quadratzahlen. Gesucht sind ihre Wurzeln, die Seiten: {n} und {m}.',
    'root.estimate.feedback.rounded-is-exact':
      'Rechne genau: {calc}. Das ist nicht genau {a}, denn {r} ist ein gerundeter Wert.',
    'root.estimate.feedback.halved':
      'Die Wurzel ist nicht die Hälfte. {h} mal {h} ist weit weg von {a}. Suche die Quadratzahlen in der Nähe von {a}.',
  },
  'fr-CH': {
    'root.say.plain': 'la racine carrée de {x}',
    'root.say.sum': 'la racine carrée de la somme {x}',
    'root.say.diff': 'la racine carrée de la différence {x}',
    'root.say.product': 'la racine carrée du produit {x}',
    'root.say.eq': '{a} égale {b}',
    'root.say.plus': '{a} plus {b}',
    'root.say.minus': '{a} moins {b}',
    'root.say.times': '{a} fois {b}',
    'root.say.lt': '{a} plus petit que {b}',
    'root.say.approx': '{a} environ égal à {b}',
    'root.say.over': '{a} sur {b}',

    'root.square.prompt.bed': `Un potager carré a une aire de {a} m². Quelle est la longueur d’un côté${NNBSP}?`,
    'root.square.prompt.bed.spoken': `Un potager carré a une aire de {a} mètres carrés. Quelle est la longueur d’un côté${NNBSP}?`,
    'root.square.prompt.plot': `Une parcelle à bâtir carrée a une aire de {a} m². Quelle est la longueur d’un côté${NNBSP}?`,
    'root.square.prompt.plot.spoken': `Une parcelle à bâtir carrée a une aire de {a} mètres carrés. Quelle est la longueur d’un côté${NNBSP}?`,
    'root.square.prompt.yard': `Une cour d’école carrée a une aire de {a} m². Quelle est la longueur d’un côté${NNBSP}?`,
    'root.square.prompt.yard.spoken': `Une cour d’école carrée a une aire de {a} mètres carrés. Quelle est la longueur d’un côté${NNBSP}?`,
    'root.square.prompt.tile': `Une dalle carrée a une aire de {a} m². Quelle est la longueur d’un côté${NNBSP}?`,
    'root.square.prompt.tile.spoken': `Une dalle carrée a une aire de {a} mètres carrés. Quelle est la longueur d’un côté${NNBSP}?`,
    'root.square.prompt.missing': `Quel nombre va sous la racine${NNBSP}? {eq}`,
    'root.square.prompt.missing.spoken': `La racine carrée de quel nombre vaut {r}${NNBSP}?`,

    'root.square.step.ask': `Demande-toi${NBSP}: quel nombre fois lui-même donne {a}${NNBSP}? Un carré de {a} cases a autant de cases sur chaque côté.`,
    'root.square.step.times': `Cherche parmi les carrés${NBSP}: {calc}`,
    'root.square.step.zeros': `{a} a {k} zéros, la racine deux fois moins${NBSP}: {calc}`,
    'root.square.step.split': `Sépare les zéros par paires${NBSP}: {calc}`,
    'root.square.step.without-point': `Calcule d’abord avec des nombres entiers${NBSP}: {calc}`,
    'root.square.step.places': `{a} a {p} chiffres après la virgule, la racine deux fois moins, donc {q, plural, one {un} other {#}}${NBSP}: {calc}`,
    'root.square.step.fraction': `Prends la racine du numérateur et celle du dénominateur${NBSP}: {calc}`,
    'root.square.step.check': `Vérifie en élevant au carré${NBSP}: {calc}`,
    'root.square.step.side':
      'Le côté est le nombre qui, multiplié par lui-même, donne l’aire. On cherche donc la racine carrée de {a}.',
    'root.square.step.side-result': 'Un côté mesure {r} m.',
    'root.square.step.missing': `Sous la racine se trouve le nombre dont la racine vaut {r}. Élève donc au carré${NBSP}: {calc}`,
    'root.square.step.inside-first': `Calcule d’abord sous la racine${NBSP}: {calc}`,
    'root.square.step.then-root': `Puis prends la racine${NBSP}: {calc}`,
    'root.square.step.root-first': `D’abord la racine${NBSP}: {calc}`,
    'root.square.step.then-calc': `Puis continue le calcul${NBSP}: {calc}`,
    'root.square.step.roots-first': `D’abord les racines${NBSP}: {first} et {second}`,
    'root.square.step.contrast': `Attention, ce n’est pas la même chose que la racine du calcul entier${NBSP}: {calc}`,

    'root.square.hint.ask': `Demande-toi${NBSP}: quel nombre fois lui-même donne {a}${NNBSP}?`,
    'root.square.hint.near': `Un carré proche${NBSP}: {calc}`,
    'root.square.hint.zeros': `Sépare les zéros par paires${NBSP}: {calc}. La racine a deux fois moins de zéros.`,
    'root.square.hint.decimal':
      'Calcule d’abord avec des nombres entiers. La racine a deux fois moins de chiffres après la virgule.',
    'root.square.hint.fraction': 'Prends la racine du numérateur et celle du dénominateur.',
    'root.square.hint.missing': 'Le nombre cherché est le carré de la racine.',
    'root.square.hint.missing-calc': 'Calcule {calc}.',
    'root.square.hint.inside': 'Calcule d’abord sous la racine, puis prends la racine.',
    'root.square.hint.inside-value': 'Sous la racine, on obtient {s}.',
    'root.square.hint.roots-first': 'Prends d’abord les racines, puis continue le calcul.',
    'root.square.hint.roots-value': 'Par exemple {calc}.',

    'root.square.feedback.halved': `La racine n’est pas la moitié. {h} fois {h} ne donne pas {a}. Demande-toi${NBSP}: quel nombre fois lui-même donne {a}${NNBSP}?`,
    'root.square.feedback.doubled':
      'Le nombre cherché est {r} fois {r}, pas {r} fois 2. Sa racine doit valoir {r}.',
    'root.square.feedback.sum-split': `{op, select, add {La racine d’une somme n’est pas la somme des racines.} other {La racine d’une différence n’est pas la différence des racines.}} Calcule d’abord sous la racine${NBSP}: {calc}`,
    'root.square.feedback.place-value': `Vérifie en élevant au carré${NBSP}: {calc}, pas {a}. La racine a deux fois moins de {kind, select, zeros {zéros} other {chiffres après la virgule}} que le nombre sous la racine.`,

    'root.estimate.option.pair': '{a} et {b}',
    'root.estimate.prompt.between': `Entre quels deux nombres se trouve {root}${NNBSP}?`,
    'root.estimate.prompt.nearest': `Quel nombre entier est le plus proche de {root}${NNBSP}?`,
    'root.estimate.prompt.tenth': 'Arrondis {root} à un chiffre après la virgule.',
    'root.estimate.prompt.between-tenths': `Entre quels deux nombres se trouve {root}${NNBSP}?`,
    'root.estimate.prompt.square-rounded':
      'Arrondi à un chiffre après la virgule, on a {approx}. Calcule {power}.',
    'root.estimate.prompt.near': `Quelle valeur est la plus proche de {root}${NNBSP}?`,

    'root.estimate.step.squares': `Cherche les carrés proches${NBSP}: {lo} et {hi}`,
    'root.estimate.step.between': 'On a {squares}, donc {roots}.',
    'root.estimate.step.tens': `D’abord les dizaines${NBSP}: {lo} et {hi}, donc {roots}.`,
    'root.estimate.step.distances': `Compare les écarts${NBSP}: {below} et {above}. {a} est plus proche de {near}.`,
    'root.estimate.step.nearer': `Donc${NBSP}: {calc}`,
    'root.estimate.step.tenths': `Élève au carré${NBSP}: {lo} est plus petit que {a}, {hi} est plus grand. Donc {roots}.`,
    'root.estimate.step.mid': `Pour arrondir, teste le milieu${NBSP}: {calc}. C’est {cmp, select, more {plus} other {moins}} que {a}, donc {root} est {cmp, select, more {plus petit} other {plus grand}} que {mid}.`,
    'root.estimate.step.without-point': `Calcule d’abord avec des nombres entiers${NBSP}: {calc}`,
    'root.estimate.step.places': `{r} a un chiffre après la virgule, son carré en a deux${NBSP}: {calc}`,
    'root.estimate.step.not-exact': `{r2} n’est pas exactement {a}${NBSP}: {r} n’est qu’une valeur arrondie de {root}.`,
    'root.estimate.step.only-option': 'Des trois valeurs, seule {r} se trouve entre {lo} et {hi}.',

    'root.estimate.hint.squares': 'Cherche les carrés juste en dessous et juste au-dessus de {a}.',
    'root.estimate.hint.squares-are': '{lo} et {hi}',
    'root.estimate.hint.tens': `Commence par les dizaines${NBSP}: {lo} et {hi}`,
    'root.estimate.hint.tenths':
      'Élève au carré des nombres à un chiffre après la virgule, par exemple {calc}.',
    'root.estimate.hint.multiply': `Multiplie${NBSP}: {calc}`,
    'root.estimate.hint.without-point':
      'Calcule d’abord {calc}. Le résultat a ensuite deux chiffres après la virgule.',
    'root.estimate.hint.near': `Élève les valeurs au carré. Quel carré est proche du nombre sous la racine${NNBSP}?`,

    'root.estimate.feedback.other-neighbour': `Compare les écarts${NBSP}: {below} et {above}. {a} est plus proche de {near}, donc la racine est plus proche de {r}.`,
    'root.estimate.feedback.square-given': `{lo} et {hi} sont les carrés. On cherche leurs racines, les côtés${NBSP}: {n} et {m}.`,
    'root.estimate.feedback.rounded-is-exact': `Calcule exactement${NBSP}: {calc}. Ce n’est pas exactement {a}, car {r} est une valeur arrondie.`,
    'root.estimate.feedback.halved':
      'La racine n’est pas la moitié. {h} fois {h} est loin de {a}. Cherche les carrés proches de {a}.',
  },
  'it-CH': {
    'root.say.plain': 'la radice quadrata di {x}',
    'root.say.sum': 'la radice quadrata della somma {x}',
    'root.say.diff': 'la radice quadrata della differenza {x}',
    'root.say.product': 'la radice quadrata del prodotto {x}',
    'root.say.eq': '{a} uguale {b}',
    'root.say.plus': '{a} più {b}',
    'root.say.minus': '{a} meno {b}',
    'root.say.times': '{a} per {b}',
    'root.say.lt': '{a} minore di {b}',
    'root.say.approx': '{a} circa uguale a {b}',
    'root.say.over': '{a} fratto {b}',

    'root.square.prompt.bed':
      'Un orto quadrato ha una superficie di {a} m². Quanto è lungo un lato?',
    'root.square.prompt.bed.spoken':
      'Un orto quadrato ha una superficie di {a} metri quadrati. Quanto è lungo un lato?',
    'root.square.prompt.plot':
      'Un terreno edificabile quadrato ha una superficie di {a} m². Quanto è lungo un lato?',
    'root.square.prompt.plot.spoken':
      'Un terreno edificabile quadrato ha una superficie di {a} metri quadrati. Quanto è lungo un lato?',
    'root.square.prompt.yard':
      'Un cortile scolastico quadrato ha una superficie di {a} m². Quanto è lungo un lato?',
    'root.square.prompt.yard.spoken':
      'Un cortile scolastico quadrato ha una superficie di {a} metri quadrati. Quanto è lungo un lato?',
    'root.square.prompt.tile':
      'Una piastrella quadrata ha una superficie di {a} m². Quanto è lungo un lato?',
    'root.square.prompt.tile.spoken':
      'Una piastrella quadrata ha una superficie di {a} metri quadrati. Quanto è lungo un lato?',
    'root.square.prompt.missing': 'Quale numero va sotto la radice? {eq}',
    'root.square.prompt.missing.spoken': 'La radice quadrata di quale numero è {r}?',

    'root.square.step.ask':
      'Chiediti: quale numero per sé stesso dà {a}? Un quadrato di {a} caselle ha altrettante caselle su ogni lato.',
    'root.square.step.times': 'Cerca tra i quadrati: {calc}',
    'root.square.step.zeros': '{a} ha {k} zeri, la radice la metà: {calc}',
    'root.square.step.split': 'Separa gli zeri a coppie: {calc}',
    'root.square.step.without-point': 'Calcola prima con i numeri interi: {calc}',
    'root.square.step.places':
      '{a} ha {p} cifre dopo la virgola, la radice la metà, quindi {q, plural, one {una} other {#}}: {calc}',
    'root.square.step.fraction': 'Fai la radice del numeratore e del denominatore: {calc}',
    'root.square.step.check': 'Verifica elevando al quadrato: {calc}',
    'root.square.step.side':
      'Il lato è il numero che, moltiplicato per sé stesso, dà la superficie. Cerchi quindi la radice quadrata di {a}.',
    'root.square.step.side-result': 'Un lato è lungo {r} m.',
    'root.square.step.missing':
      'Sotto la radice c’è il numero la cui radice è {r}. Eleva quindi al quadrato: {calc}',
    'root.square.step.inside-first': 'Calcola prima sotto la radice: {calc}',
    'root.square.step.then-root': 'Poi fai la radice: {calc}',
    'root.square.step.root-first': 'Prima la radice: {calc}',
    'root.square.step.then-calc': 'Poi continua il calcolo: {calc}',
    'root.square.step.roots-first': 'Prima le radici: {first} e {second}',
    'root.square.step.contrast':
      'Attenzione, non è la stessa cosa della radice di tutto il calcolo: {calc}',

    'root.square.hint.ask': 'Chiediti: quale numero per sé stesso dà {a}?',
    'root.square.hint.near': 'Un quadrato vicino: {calc}',
    'root.square.hint.zeros': 'Separa gli zeri a coppie: {calc}. La radice ha la metà degli zeri.',
    'root.square.hint.decimal':
      'Calcola prima con i numeri interi. La radice ha la metà delle cifre dopo la virgola.',
    'root.square.hint.fraction': 'Fai la radice del numeratore e del denominatore.',
    'root.square.hint.missing': 'Il numero cercato è il quadrato della radice.',
    'root.square.hint.missing-calc': 'Calcola {calc}.',
    'root.square.hint.inside': 'Calcola prima sotto la radice, poi fai la radice.',
    'root.square.hint.inside-value': 'Sotto la radice ottieni {s}.',
    'root.square.hint.roots-first': 'Fai prima le radici, poi continua il calcolo.',
    'root.square.hint.roots-value': 'Per esempio {calc}.',

    'root.square.feedback.halved':
      'La radice non è la metà. {h} per {h} non dà {a}. Chiediti: quale numero per sé stesso dà {a}?',
    'root.square.feedback.doubled':
      'Il numero cercato è {r} per {r}, non {r} per 2. La sua radice deve essere {r}.',
    'root.square.feedback.sum-split':
      '{op, select, add {La radice di una somma non è la somma delle radici.} other {La radice di una differenza non è la differenza delle radici.}} Calcola prima sotto la radice: {calc}',
    'root.square.feedback.place-value':
      'Verifica elevando al quadrato: {calc}, non {a}. La radice ha la metà {kind, select, zeros {degli zeri} other {delle cifre dopo la virgola}} del numero sotto la radice.',

    'root.estimate.option.pair': '{a} e {b}',
    'root.estimate.prompt.between': 'Tra quali due numeri si trova {root}?',
    'root.estimate.prompt.nearest': 'Quale numero intero è più vicino a {root}?',
    'root.estimate.prompt.tenth': 'Arrotonda {root} a una cifra dopo la virgola.',
    'root.estimate.prompt.between-tenths': 'Tra quali due numeri si trova {root}?',
    'root.estimate.prompt.square-rounded':
      'Arrotondato a una cifra dopo la virgola vale {approx}. Calcola {power}.',
    'root.estimate.prompt.near': 'Quale valore è più vicino a {root}?',

    'root.estimate.step.squares': 'Cerca i quadrati vicini: {lo} e {hi}',
    'root.estimate.step.between': 'Vale {squares}, quindi {roots}.',
    'root.estimate.step.tens': 'Prima le decine: {lo} e {hi}, quindi {roots}.',
    'root.estimate.step.distances':
      'Confronta le distanze: {below} e {above}. {a} è più vicino a {near}.',
    'root.estimate.step.nearer': 'Quindi: {calc}',
    'root.estimate.step.tenths':
      'Eleva al quadrato: {lo} è minore di {a}, {hi} è maggiore. Quindi {roots}.',
    'root.estimate.step.mid':
      'Per arrotondare controlla il punto di mezzo: {calc}. È {cmp, select, more {più} other {meno}} di {a}, quindi {root} è {cmp, select, more {minore} other {maggiore}} di {mid}.',
    'root.estimate.step.without-point': 'Calcola prima con i numeri interi: {calc}',
    'root.estimate.step.places':
      '{r} ha una cifra dopo la virgola, il suo quadrato ne ha due: {calc}',
    'root.estimate.step.not-exact':
      '{r2} non è esattamente {a}: {r} è solo un valore arrotondato di {root}.',
    'root.estimate.step.only-option': 'Dei tre valori, solo {r} si trova tra {lo} e {hi}.',

    'root.estimate.hint.squares': 'Cerca i quadrati subito sotto e subito sopra {a}.',
    'root.estimate.hint.squares-are': '{lo} e {hi}',
    'root.estimate.hint.tens': 'Comincia con le decine: {lo} e {hi}',
    'root.estimate.hint.tenths':
      'Eleva al quadrato numeri con una cifra dopo la virgola, per esempio {calc}.',
    'root.estimate.hint.multiply': 'Moltiplica: {calc}',
    'root.estimate.hint.without-point':
      'Calcola prima {calc}. Il risultato ha poi due cifre dopo la virgola.',
    'root.estimate.hint.near':
      'Eleva i valori al quadrato. Quale quadrato è vicino al numero sotto la radice?',

    'root.estimate.feedback.other-neighbour':
      'Confronta le distanze: {below} e {above}. {a} è più vicino a {near}, quindi la radice è più vicina a {r}.',
    'root.estimate.feedback.square-given':
      '{lo} e {hi} sono i quadrati. Si cercano le loro radici, i lati: {n} e {m}.',
    'root.estimate.feedback.rounded-is-exact':
      'Calcola esattamente: {calc}. Non è esattamente {a}, perché {r} è un valore arrotondato.',
    'root.estimate.feedback.halved':
      'La radice non è la metà. {h} per {h} è lontano da {a}. Cerca i quadrati vicini a {a}.',
  },
  en: {
    'root.say.plain': 'the square root of {x}',
    'root.say.sum': 'the square root of the sum {x}',
    'root.say.diff': 'the square root of the difference {x}',
    'root.say.product': 'the square root of the product {x}',
    'root.say.eq': '{a} equals {b}',
    'root.say.plus': '{a} plus {b}',
    'root.say.minus': '{a} minus {b}',
    'root.say.times': '{a} times {b}',
    'root.say.lt': '{a} is less than {b}',
    'root.say.approx': '{a} is approximately {b}',
    'root.say.over': '{a} over {b}',

    'root.square.prompt.bed': 'A square vegetable bed has an area of {a} m². How long is one side?',
    'root.square.prompt.bed.spoken':
      'A square vegetable bed has an area of {a} square metres. How long is one side?',
    'root.square.prompt.plot':
      'A square building plot has an area of {a} m². How long is one side?',
    'root.square.prompt.plot.spoken':
      'A square building plot has an area of {a} square metres. How long is one side?',
    'root.square.prompt.yard':
      'A square school playground has an area of {a} m². How long is one side?',
    'root.square.prompt.yard.spoken':
      'A square school playground has an area of {a} square metres. How long is one side?',
    'root.square.prompt.tile': 'A square floor tile has an area of {a} m². How long is one side?',
    'root.square.prompt.tile.spoken':
      'A square floor tile has an area of {a} square metres. How long is one side?',
    'root.square.prompt.missing': 'Which number goes under the root? {eq}',
    'root.square.prompt.missing.spoken': 'The square root of which number is {r}?',

    'root.square.step.ask':
      'Ask yourself: which number times itself gives {a}? A square of {a} cells has that many cells on each side.',
    'root.square.step.times': 'Look among the square numbers: {calc}',
    'root.square.step.zeros': '{a} has {k} zeros, the root half as many: {calc}',
    'root.square.step.split': 'Split off the zeros in pairs: {calc}',
    'root.square.step.without-point': 'First work with whole numbers: {calc}',
    'root.square.step.places':
      '{a} has {p} decimal places, the root half as many, so {q, plural, one {one} other {#}}: {calc}',
    'root.square.step.fraction': 'Take the root of the numerator and of the denominator: {calc}',
    'root.square.step.check': 'Check by squaring: {calc}',
    'root.square.step.side':
      'The side is the number that gives the area when multiplied by itself. So you are looking for the square root of {a}.',
    'root.square.step.side-result': 'One side is {r} m long.',
    'root.square.step.missing':
      'Under the root is the number whose root is {r}. So square it: {calc}',
    'root.square.step.inside-first': 'First work out what is under the root: {calc}',
    'root.square.step.then-root': 'Then take the root: {calc}',
    'root.square.step.root-first': 'The root first: {calc}',
    'root.square.step.then-calc': 'Then carry on: {calc}',
    'root.square.step.roots-first': 'The roots first: {first} and {second}',
    'root.square.step.contrast':
      'Careful, this is not the same as the root of the whole calculation: {calc}',

    'root.square.hint.ask': 'Ask yourself: which number times itself gives {a}?',
    'root.square.hint.near': 'A square number nearby: {calc}',
    'root.square.hint.zeros':
      'Split off the zeros in pairs: {calc}. The root has half as many zeros.',
    'root.square.hint.decimal':
      'First work with whole numbers. The root has half as many decimal places.',
    'root.square.hint.fraction': 'Take the root of the numerator and of the denominator.',
    'root.square.hint.missing': 'The number you are looking for is the square of the root.',
    'root.square.hint.missing-calc': 'Work out {calc}.',
    'root.square.hint.inside': 'First work out what is under the root, then take the root.',
    'root.square.hint.inside-value': 'Under the root you get {s}.',
    'root.square.hint.roots-first': 'Take the roots first, then carry on.',
    'root.square.hint.roots-value': 'For example {calc}.',

    'root.square.feedback.halved':
      'The root is not half the number. {h} times {h} does not give {a}. Ask yourself: which number times itself gives {a}?',
    'root.square.feedback.doubled':
      'The number is {r} times {r}, not {r} times 2. Its root must be {r}.',
    'root.square.feedback.sum-split':
      '{op, select, add {The root of a sum is not the sum of the roots.} other {The root of a difference is not the difference of the roots.}} First work out what is under the root: {calc}',
    'root.square.feedback.place-value':
      'Check by squaring: {calc}, not {a}. The root has half as many {kind, select, zeros {zeros} other {decimal places}} as the number under the root.',

    'root.estimate.option.pair': '{a} and {b}',
    'root.estimate.prompt.between': 'Between which two numbers does {root} lie?',
    'root.estimate.prompt.nearest': 'Which whole number is nearest to {root}?',
    'root.estimate.prompt.tenth': 'Round {root} to one decimal place.',
    'root.estimate.prompt.between-tenths': 'Between which two numbers does {root} lie?',
    'root.estimate.prompt.square-rounded':
      'Rounded to one decimal place, {approx}. Work out {power}.',
    'root.estimate.prompt.near': 'Which value is nearest to {root}?',

    'root.estimate.step.squares': 'Find the square numbers nearby: {lo} and {hi}',
    'root.estimate.step.between': 'We have {squares}, so {roots}.',
    'root.estimate.step.tens': 'Tens first: {lo} and {hi}, so {roots}.',
    'root.estimate.step.distances':
      'Compare the distances: {below} and {above}. {a} is nearer to {near}.',
    'root.estimate.step.nearer': 'So: {calc}',
    'root.estimate.step.tenths': 'Square: {lo} is less than {a}, {hi} is greater. So {roots}.',
    'root.estimate.step.mid':
      'To round, test the middle: {calc}. That is {cmp, select, more {more} other {less}} than {a}, so {root} is {cmp, select, more {less} other {greater}} than {mid}.',
    'root.estimate.step.without-point': 'First work with whole numbers: {calc}',
    'root.estimate.step.places': '{r} has one decimal place, its square has two: {calc}',
    'root.estimate.step.not-exact':
      '{r2} is not exactly {a}: {r} is only a rounded value of {root}.',
    'root.estimate.step.only-option': 'Of the three values, only {r} lies between {lo} and {hi}.',

    'root.estimate.hint.squares': 'Find the square numbers just below and just above {a}.',
    'root.estimate.hint.squares-are': '{lo} and {hi}',
    'root.estimate.hint.tens': 'Start with the tens: {lo} and {hi}',
    'root.estimate.hint.tenths': 'Square numbers with one decimal place, for example {calc}.',
    'root.estimate.hint.multiply': 'Multiply: {calc}',
    'root.estimate.hint.without-point':
      'First work out {calc}. The result then has two decimal places.',
    'root.estimate.hint.near':
      'Square the values. Which square is close to the number under the root?',

    'root.estimate.feedback.other-neighbour':
      'Compare the distances: {below} and {above}. {a} is nearer to {near}, so the root is nearer to {r}.',
    'root.estimate.feedback.square-given':
      '{lo} and {hi} are the square numbers. You need their roots, the sides: {n} and {m}.',
    'root.estimate.feedback.rounded-is-exact':
      'Work it out exactly: {calc}. That is not exactly {a}, because {r} is a rounded value.',
    'root.estimate.feedback.halved':
      'The root is not half the number. {h} times {h} is far from {a}. Look for the square numbers near {a}.',
  },
  rm: {
    'root.say.plain': 'la ragisch quadrata da {x}',
    'root.say.sum': 'la ragisch quadrata da la summa {x}',
    'root.say.diff': 'la ragisch quadrata da la differenza {x}',
    'root.say.product': 'la ragisch quadrata dal product {x}',
    'root.say.eq': '{a} egual {b}',
    'root.say.plus': '{a} plus {b}',
    'root.say.minus': '{a} minus {b}',
    'root.say.times': '{a} giada {b}',
    'root.say.lt': '{a} pli pitschen che {b}',
    'root.say.approx': '{a} circa egual {b}',
    'root.say.over': '{a} tras {b}',

    'root.square.prompt.bed':
      'In iert quadrat ha ina surfatscha da {a} m². Quant lunga è ina vart?',
    'root.square.prompt.bed.spoken':
      'In iert quadrat ha ina surfatscha da {a} meters quadrats. Quant lunga è ina vart?',
    'root.square.prompt.plot':
      'Ina parcella da construcziun quadrata ha ina surfatscha da {a} m². Quant lunga è ina vart?',
    'root.square.prompt.plot.spoken':
      'Ina parcella da construcziun quadrata ha ina surfatscha da {a} meters quadrats. Quant lunga è ina vart?',
    'root.square.prompt.yard':
      'In plaz da scola quadrat ha ina surfatscha da {a} m². Quant lunga è ina vart?',
    'root.square.prompt.yard.spoken':
      'In plaz da scola quadrat ha ina surfatscha da {a} meters quadrats. Quant lunga è ina vart?',
    'root.square.prompt.tile':
      'Ina plattina quadrata ha ina surfatscha da {a} m². Quant lunga è ina vart?',
    'root.square.prompt.tile.spoken':
      'Ina plattina quadrata ha ina surfatscha da {a} meters quadrats. Quant lunga è ina vart?',
    'root.square.prompt.missing': 'Tge dumber tutga sut la ragisch? {eq}',
    'root.square.prompt.missing.spoken': 'La ragisch quadrata da tge dumber è {r}?',

    'root.square.step.ask':
      'Dumonda: Tge dumber giada sasez dat {a}? In quadrat da {a} champs ha uschè blers champs sin mintga vart.',
    'root.square.step.times': 'Tschertga tar ils dumbers quadrats: {calc}',
    'root.square.step.zeros': '{a} ha {k} nullas, la ragisch la mesadad: {calc}',
    'root.square.step.split': 'Separa las nullas a pèrs: {calc}',
    'root.square.step.without-point': 'Quinta l’emprim cun dumbers entirs: {calc}',
    'root.square.step.places':
      '{a} ha {p} cifras decimalas, la ragisch la mesadad, pia {q, plural, one {ina} other {#}}: {calc}',
    'root.square.step.fraction': 'Prenda la ragisch dal dumbrader e dal numnader: {calc}',
    'root.square.step.check': 'Verifitga cun quadrar: {calc}',
    'root.square.step.side':
      'La vart è il dumber che dat la surfatscha giada sasez. Ti tschertgas pia la ragisch quadrata da {a}.',
    'root.square.step.side-result': 'Ina vart è {r} m lunga.',
    'root.square.step.missing':
      'Sut la ragisch stat il dumber che ha la ragisch {r}. Quadrescha pia: {calc}',
    'root.square.step.inside-first': 'Quinta l’emprim sut la ragisch: {calc}',
    'root.square.step.then-root': 'Lura prenda la ragisch: {calc}',
    'root.square.step.root-first': 'L’emprim la ragisch: {calc}',
    'root.square.step.then-calc': 'Lura quinta vinavant: {calc}',
    'root.square.step.roots-first': 'L’emprim las ragischs: {first} e {second}',
    'root.square.step.contrast':
      'Attenziun, quai n’è betg il medem sco la ragisch da l’entir quint: {calc}',

    'root.square.hint.ask': 'Dumonda: Tge dumber giada sasez dat {a}?',
    'root.square.hint.near': 'In dumber quadrat en la vischinanza: {calc}',
    'root.square.hint.zeros':
      'Separa las nullas a pèrs: {calc}. La ragisch ha la mesadad da las nullas.',
    'root.square.hint.decimal':
      'Quinta l’emprim cun dumbers entirs. La ragisch ha la mesadad da las cifras decimalas.',
    'root.square.hint.fraction': 'Prenda la ragisch dal dumbrader e dal numnader.',
    'root.square.hint.missing': 'Il dumber tschertgà è il quadrat da la ragisch.',
    'root.square.hint.missing-calc': 'Quinta {calc}.',
    'root.square.hint.inside': 'Quinta l’emprim sut la ragisch, lura prenda la ragisch.',
    'root.square.hint.inside-value': 'Sut la ragisch dat quai {s}.',
    'root.square.hint.roots-first': 'Prenda l’emprim las ragischs, lura quinta vinavant.',
    'root.square.hint.roots-value': 'Per exempel {calc}.',

    'root.square.feedback.halved':
      'La ragisch n’è betg la mesadad. {h} giada {h} na dat betg {a}. Dumonda: Tge dumber giada sasez dat {a}?',
    'root.square.feedback.doubled':
      'Il dumber tschertgà è {r} giada {r}, betg {r} giada 2. Sia ragisch sto esser {r}.',
    'root.square.feedback.sum-split':
      '{op, select, add {La ragisch d’ina summa n’è betg la summa da las ragischs.} other {La ragisch d’ina differenza n’è betg la differenza da las ragischs.}} Quinta l’emprim sut la ragisch: {calc}',
    'root.square.feedback.place-value':
      'Verifitga cun quadrar: {calc}, betg {a}. La ragisch ha la mesadad da las {kind, select, zeros {nullas} other {cifras decimalas}} dal dumber sut la ragisch.',

    'root.estimate.option.pair': '{a} e {b}',
    'root.estimate.prompt.between': 'Tranter tge dus dumbers è {root}?',
    'root.estimate.prompt.nearest': 'Tge dumber entir è il pli datiers da {root}?',
    'root.estimate.prompt.tenth': 'Arrunda {root} sin ina cifra decimala.',
    'root.estimate.prompt.between-tenths': 'Tranter tge dus dumbers è {root}?',
    'root.estimate.prompt.square-rounded':
      'Arrundà sin ina cifra decimala vala {approx}. Quinta {power}.',
    'root.estimate.prompt.near': 'Tge valur è la pli datiers da {root}?',

    'root.estimate.step.squares': 'Tschertga ils dumbers quadrats en la vischinanza: {lo} e {hi}',
    'root.estimate.step.between': 'I vala {squares}, pia {roots}.',
    'root.estimate.step.tens': 'L’emprim ils diesch: {lo} e {hi}, pia {roots}.',
    'root.estimate.step.distances':
      'Cumpareglia las distanzas: {below} e {above}. {a} è pli datiers da {near}.',
    'root.estimate.step.nearer': 'Perquai: {calc}',
    'root.estimate.step.tenths':
      'Quadrescha: {lo} è pli pitschen che {a}, {hi} è pli grond. Pia {roots}.',
    'root.estimate.step.mid':
      'Per arrundar verifitga il mez: {calc}. Quai è {cmp, select, more {dapli} other {pli pauc}} che {a}, pia è {root} {cmp, select, more {pli pitschen} other {pli grond}} che {mid}.',
    'root.estimate.step.without-point': 'Quinta l’emprim cun dumbers entirs: {calc}',
    'root.estimate.step.places': '{r} ha ina cifra decimala, ses quadrat ha duas: {calc}',
    'root.estimate.step.not-exact':
      '{r2} n’è betg exactamain {a}: {r} è mo ina valur arrundada da {root}.',
    'root.estimate.step.only-option': 'Da las trais valurs è mo {r} tranter {lo} e {hi}.',

    'root.estimate.hint.squares': 'Tschertga ils dumbers quadrats directamain sut e sur {a}.',
    'root.estimate.hint.squares-are': '{lo} e {hi}',
    'root.estimate.hint.tens': 'Cumenza cun ils diesch: {lo} e {hi}',
    'root.estimate.hint.tenths': 'Quadrescha dumbers cun ina cifra decimala, per exempel {calc}.',
    'root.estimate.hint.multiply': 'Multiplitgescha: {calc}',
    'root.estimate.hint.without-point':
      'Quinta l’emprim {calc}. Il resultat ha lura duas cifras decimalas.',
    'root.estimate.hint.near':
      'Quadrescha las valurs. Tge quadrat è datiers dal dumber sut la ragisch?',

    'root.estimate.feedback.other-neighbour':
      'Cumpareglia las distanzas: {below} e {above}. {a} è pli datiers da {near}, pia è la ragisch pli datiers da {r}.',
    'root.estimate.feedback.square-given':
      '{lo} e {hi} èn ils dumbers quadrats. Tschertgadas èn lur ragischs, las varts: {n} e {m}.',
    'root.estimate.feedback.rounded-is-exact':
      'Quinta exactamain: {calc}. Quai n’è betg exactamain {a}, perquai che {r} è ina valur arrundada.',
    'root.estimate.feedback.halved':
      'La ragisch n’è betg la mesadad. {h} giada {h} è lunsch davent da {a}. Tschertga ils dumbers quadrats datiers da {a}.',
  },
}

const LESSONS: Messages = {
  'de-CH': {
    'root.square.lesson.field':
      'Ein Quadrat aus 49 Feldern hat 7 Felder auf jeder Seite. Die Quadratwurzel von 49 ist diese Seite: {eq}',
    'root.square.lesson.question':
      'Die Wurzel fragt: Welche Zahl mal sich selbst gibt die Zahl unter der Wurzel? {calc}, also {eq}.',
    'root.square.lesson.check': 'Prüfe jede Wurzel mit Quadrieren. Die Wurzel ist nie negativ.',
    'root.square.lesson.undo':
      'Quadrieren bringt 7 zu 49: {sq}. Die Wurzel geht den Weg zurück, von 49 zu 7: {root}',
    'root.square.lesson.zeros':
      'Bei Zehnern hat die Wurzel halb so viele Nullen: {sq}, also {root}',
    'root.square.lesson.places':
      'Bei Dezimalzahlen hat die Wurzel halb so viele Dezimalstellen: {sq}, also {root}. Aber {other} ist nicht {r}, denn {sq}.',
    'root.estimate.lesson.not-square':
      '{a} ist keine Quadratzahl. Aber {a} liegt zwischen den Quadratzahlen {lo} und {hi}.',
    'root.estimate.lesson.between': 'Also liegt die Wurzel zwischen den Seiten: {chain}',
    'root.estimate.lesson.nearer':
      '{a} liegt näher bei {lo} als bei {hi}. Darum liegt die Wurzel näher bei der kleineren Seite: {approx}',
  },
  'fr-CH': {
    'root.square.lesson.field': `Un carré de 49 cases a 7 cases sur chaque côté. La racine carrée de 49 est ce côté${NBSP}: {eq}`,
    'root.square.lesson.question': `La racine demande${NBSP}: quel nombre fois lui-même donne le nombre sous la racine${NNBSP}? {calc}, donc {eq}.`,
    'root.square.lesson.check':
      'Vérifie chaque racine en élevant au carré. La racine n’est jamais négative.',
    'root.square.lesson.undo': `Élever au carré mène de 7 à 49${NBSP}: {sq}. La racine fait le chemin inverse, de 49 à 7${NBSP}: {root}`,
    'root.square.lesson.zeros': `Avec des dizaines, la racine a deux fois moins de zéros${NBSP}: {sq}, donc {root}`,
    'root.square.lesson.places': `Avec des nombres décimaux, la racine a deux fois moins de chiffres après la virgule${NBSP}: {sq}, donc {root}. Mais {other} n’est pas {r}, car {sq}.`,
    'root.estimate.lesson.not-square':
      '{a} n’est pas un carré. Mais {a} se trouve entre les carrés {lo} et {hi}.',
    'root.estimate.lesson.between': `Donc la racine se trouve entre les côtés${NBSP}: {chain}`,
    'root.estimate.lesson.nearer': `{a} est plus proche de {lo} que de {hi}. C’est pourquoi la racine est plus proche du petit côté${NBSP}: {approx}`,
  },
  'it-CH': {
    'root.square.lesson.field':
      'Un quadrato di 49 caselle ha 7 caselle su ogni lato. La radice quadrata di 49 è questo lato: {eq}',
    'root.square.lesson.question':
      'La radice chiede: quale numero per sé stesso dà il numero sotto la radice? {calc}, quindi {eq}.',
    'root.square.lesson.check':
      'Verifica ogni radice elevando al quadrato. La radice non è mai negativa.',
    'root.square.lesson.undo':
      'Elevare al quadrato porta da 7 a 49: {sq}. La radice fa il cammino inverso, da 49 a 7: {root}',
    'root.square.lesson.zeros':
      'Con le decine la radice ha la metà degli zeri: {sq}, quindi {root}',
    'root.square.lesson.places':
      'Con i numeri decimali la radice ha la metà delle cifre dopo la virgola: {sq}, quindi {root}. Ma {other} non è {r}, perché {sq}.',
    'root.estimate.lesson.not-square':
      '{a} non è un quadrato. Ma {a} si trova tra i quadrati {lo} e {hi}.',
    'root.estimate.lesson.between': 'Quindi la radice si trova tra i lati: {chain}',
    'root.estimate.lesson.nearer':
      '{a} è più vicino a {lo} che a {hi}. Per questo la radice è più vicina al lato più piccolo: {approx}',
  },
  en: {
    'root.square.lesson.field':
      'A square of 49 cells has 7 cells on each side. The square root of 49 is this side: {eq}',
    'root.square.lesson.question':
      'The root asks: which number times itself gives the number under the root? {calc}, so {eq}.',
    'root.square.lesson.check': 'Check every root by squaring. The root is never negative.',
    'root.square.lesson.undo':
      'Squaring takes 7 to 49: {sq}. The root goes back the other way, from 49 to 7: {root}',
    'root.square.lesson.zeros': 'With tens the root has half as many zeros: {sq}, so {root}',
    'root.square.lesson.places':
      'With decimals the root has half as many decimal places: {sq}, so {root}. But {other} is not {r}, because {sq}.',
    'root.estimate.lesson.not-square':
      '{a} is not a square number. But {a} lies between the square numbers {lo} and {hi}.',
    'root.estimate.lesson.between': 'So the root lies between the sides: {chain}',
    'root.estimate.lesson.nearer':
      '{a} is nearer to {lo} than to {hi}. That is why the root is nearer to the smaller side: {approx}',
  },
  rm: {
    'root.square.lesson.field':
      'In quadrat da 49 champs ha 7 champs sin mintga vart. La ragisch quadrata da 49 è questa vart: {eq}',
    'root.square.lesson.question':
      'La ragisch dumonda: Tge dumber giada sasez dat il dumber sut la ragisch? {calc}, pia {eq}.',
    'root.square.lesson.check':
      'Verifitga mintga ragisch cun quadrar. La ragisch n’è mai negativa.',
    'root.square.lesson.undo':
      'Quadrar maina da 7 a 49: {sq}. La ragisch va la via enavos, da 49 a 7: {root}',
    'root.square.lesson.zeros':
      'Cun diesches ha la ragisch la mesadad da las nullas: {sq}, pia {root}',
    'root.square.lesson.places':
      'Cun dumbers decimals ha la ragisch la mesadad da las cifras decimalas: {sq}, pia {root}. Ma {other} n’è betg {r}, perquai che {sq}.',
    'root.estimate.lesson.not-square':
      '{a} n’è betg in dumber quadrat. Ma {a} è tranter ils dumbers quadrats {lo} e {hi}.',
    'root.estimate.lesson.between': 'Pia è la ragisch tranter las varts: {chain}',
    'root.estimate.lesson.nearer':
      '{a} è pli datiers da {lo} che da {hi}. Perquai è la ragisch pli datiers da la vart pli pitschna: {approx}',
  },
}

const TOPIC: Messages = {
  'de-CH': {
    'root.square.summary.h-root': 'Was eine Quadratwurzel ist',
    'root.square.summary.rule':
      'Die Quadratwurzel einer Zahl ist die Zahl, die mal sich selbst diese Zahl gibt. Sie ist nie negativ.',
    'root.square.summary.side': 'Ein Quadrat mit 49 Feldern hat die Seite 7.',
    'root.square.summary.squares':
      'Quadratzahlen: {list}. Nur sie haben eine ganze Zahl als Wurzel. Prüfe jede Wurzel mit Quadrieren.',
    'root.square.summary.halve': 'Die Wurzel hat halb so viele Nullen oder Dezimalstellen.',
    'root.square.summary.sum':
      'Für Summen gibt es keine solche Regel: Rechne zuerst unter der Wurzel.',
    'root.square.summary.h-estimate': 'Wurzeln abschätzen',
    'root.square.summary.between':
      'Suche die Quadratzahlen unter und über der Zahl. Die nähere Quadratzahl zeigt die nähere ganze Zahl.',
    'root.square.summary.exact':
      '{root} ist ein exakter Wert. {r} ist gerundet, denn {check}. Runde erst am Schluss einer Rechnung.',
    'root.square.word.root': 'Quadratwurzel',
    'root.square.word.root.meaning':
      'Die Zahl, die mal sich selbst die Zahl unter der Wurzel gibt.',
    'root.square.word.radicand': 'Radikand',
    'root.square.word.radicand.meaning': 'Die Zahl unter dem Wurzelzeichen.',
    'root.square.word.square': 'Quadratzahl',
    'root.square.word.square.meaning': 'Eine Zahl wie {eq}.',
    'root.square.word.estimate': 'abschätzen',
    'root.square.word.estimate.meaning': 'Sagen, zwischen welchen Zahlen ein Wert liegt.',
    'root.square.word.exact': 'exakter Wert',
    'root.square.word.exact.meaning': 'Der genaue Wert, zum Beispiel {root}.',
    'root.square.word.rounded': 'gerundeter Wert',
    'root.square.word.rounded.meaning': 'Ein Wert in der Nähe, zum Beispiel {approx}.',

    'root.square.use.bed.who': 'Eine Familie mit einem Garten',
    'root.square.use.bed.said':
      'Ihr quadratisches Gemüsebeet soll {a} m² gross werden. Wie lang wird jede Seite? {calc}, also {r} m.',
    'root.square.use.bed.said.spoken':
      'Ihr quadratisches Gemüsebeet soll {a} Quadratmeter gross werden. Wie lang wird jede Seite? {calc}, also {r} Meter.',
    'root.square.use.side': 'Seitenlänge in m',
    'root.square.use.area': 'Fläche',
    'root.square.use.tiles.who': 'Ein Plattenleger in Ausbildung (EFZ)',
    'root.square.use.tiles.said':
      'Ein quadratisches Badezimmer hat {a} m² Boden. Eine Seite ist {calc} m lang. Mit Platten von 25 cm passen {n} Platten an eine Wand.',
    'root.square.use.tiles.said.spoken':
      'Ein quadratisches Badezimmer hat {a} Quadratmeter Boden. Eine Seite ist {calc} Meter lang. Mit Platten von 25 Zentimetern passen {n} Platten an eine Wand.',
    'root.square.use.tiles.line': 'Platten pro Seite',
    'root.square.use.mason.who': 'Eine Maurerin in Ausbildung (EFZ)',
    'root.square.use.mason.said':
      'Sie prüft einen rechten Winkel mit der 3-4-5-Regel: 3 m auf der einen Seite, 4 m auf der anderen. Bei einem rechten Winkel ist die Diagonale {calc} m lang.',
    'root.square.use.mason.slider': 'Vielfaches',
    'root.square.use.mason.first': 'Erste Seite',
    'root.square.use.mason.second': 'Zweite Seite',
    'root.square.use.mason.diagonal': 'Diagonale',
    'root.square.use.paper.who': 'Eine Polygrafin in Ausbildung (EFZ)',
    'root.square.use.paper.said':
      'A4 misst 210 mm mal 297 mm, A3 misst 297 mm mal 420 mm. In beiden Formaten ist die lange Seite etwa {r}-mal so lang wie die kurze, und {approx}. Darum hat A3 dieselbe Form wie A4.',
    'root.square.use.fall.who': 'Nach der Matura: Physik und Technik',
    'root.square.use.fall.said':
      'Ein Stein fällt in t Sekunden etwa {h} Meter. Aus 45 m Höhe braucht er also etwa {calc} Sekunden.',
    'root.square.use.fall.slider': 'Zeit in Sekunden',
    'root.square.use.fall.line': 'Fallhöhe',
  },
  'fr-CH': {
    'root.square.summary.h-root': 'Ce qu’est une racine carrée',
    'root.square.summary.rule':
      'La racine carrée d’un nombre est le nombre qui, multiplié par lui-même, donne ce nombre. Elle n’est jamais négative.',
    'root.square.summary.side': 'Un carré de 49 cases a un côté de 7.',
    'root.square.summary.squares': `Carrés parfaits${NBSP}: {list}. Eux seuls ont un nombre entier comme racine. Vérifie chaque racine en élevant au carré.`,
    'root.square.summary.halve':
      'La racine a deux fois moins de zéros ou de chiffres après la virgule.',
    'root.square.summary.sum': `Pour les sommes, il n’y a pas de telle règle${NBSP}: calcule d’abord sous la racine.`,
    'root.square.summary.h-estimate': 'Estimer des racines',
    'root.square.summary.between':
      'Cherche les carrés juste en dessous et juste au-dessus du nombre. Le carré le plus proche indique le nombre entier le plus proche.',
    'root.square.summary.exact':
      '{root} est une valeur exacte. {r} est arrondi, car {check}. N’arrondis qu’à la fin d’un calcul.',
    'root.square.word.root': 'racine carrée',
    'root.square.word.root.meaning':
      'Le nombre qui, multiplié par lui-même, donne le nombre sous la racine.',
    'root.square.word.radicand': 'radicande',
    'root.square.word.radicand.meaning': 'Le nombre sous le signe de racine.',
    'root.square.word.square': 'carré parfait',
    'root.square.word.square.meaning': 'Un nombre comme {eq}.',
    'root.square.word.estimate': 'estimer, encadrer',
    'root.square.word.estimate.meaning': 'Dire entre quels nombres se trouve une valeur.',
    'root.square.word.exact': 'valeur exacte',
    'root.square.word.exact.meaning': 'La valeur précise, par exemple {root}.',
    'root.square.word.rounded': 'valeur approchée',
    'root.square.word.rounded.meaning': 'Une valeur proche, par exemple {approx}.',

    'root.square.use.bed.who': 'Une famille avec un jardin',
    'root.square.use.bed.said': `Son potager carré doit mesurer {a} m². Quelle sera la longueur de chaque côté${NNBSP}? {calc}, donc {r} m.`,
    'root.square.use.bed.said.spoken': `Son potager carré doit mesurer {a} mètres carrés. Quelle sera la longueur de chaque côté${NNBSP}? {calc}, donc {r} mètres.`,
    'root.square.use.side': 'Longueur du côté en m',
    'root.square.use.area': 'Aire',
    'root.square.use.tiles.who': 'Un carreleur en formation (CFC)',
    'root.square.use.tiles.said':
      'Une salle de bains carrée a {a} m² de sol. Un côté mesure {calc} m. Avec des carreaux de 25 cm, {n} carreaux tiennent le long d’un mur.',
    'root.square.use.tiles.said.spoken':
      'Une salle de bains carrée a {a} mètres carrés de sol. Un côté mesure {calc} mètres. Avec des carreaux de 25 centimètres, {n} carreaux tiennent le long d’un mur.',
    'root.square.use.tiles.line': 'Carreaux par côté',
    'root.square.use.mason.who': 'Une maçonne en formation (CFC)',
    'root.square.use.mason.said': `Elle vérifie un angle droit avec la règle 3-4-5${NBSP}: 3 m d’un côté, 4 m de l’autre. Si l’angle est droit, la diagonale mesure {calc} m.`,
    'root.square.use.mason.slider': 'Multiple',
    'root.square.use.mason.first': 'Premier côté',
    'root.square.use.mason.second': 'Deuxième côté',
    'root.square.use.mason.diagonal': 'Diagonale',
    'root.square.use.paper.who': 'Une polygraphe en formation (CFC)',
    'root.square.use.paper.said':
      'Le A4 mesure 210 mm sur 297 mm, le A3 297 mm sur 420 mm. Dans les deux formats, le grand côté est environ {r} fois plus long que le petit, et {approx}. C’est pourquoi le A3 a la même forme que le A4.',
    'root.square.use.fall.who': `Après la maturité${NBSP}: physique et technique`,
    'root.square.use.fall.said':
      'En t secondes, une pierre tombe d’environ {h} mètres. D’une hauteur de 45 m, il lui faut donc environ {calc} secondes.',
    'root.square.use.fall.slider': 'Temps en secondes',
    'root.square.use.fall.line': 'Hauteur de chute',
  },
  'it-CH': {
    'root.square.summary.h-root': 'Che cos’è una radice quadrata',
    'root.square.summary.rule':
      'La radice quadrata di un numero è il numero che, moltiplicato per sé stesso, dà quel numero. Non è mai negativa.',
    'root.square.summary.side': 'Un quadrato di 49 caselle ha il lato 7.',
    'root.square.summary.squares':
      'Quadrati perfetti: {list}. Solo loro hanno un numero intero come radice. Verifica ogni radice elevando al quadrato.',
    'root.square.summary.halve': 'La radice ha la metà degli zeri o delle cifre dopo la virgola.',
    'root.square.summary.sum':
      'Per le somme non c’è una regola simile: calcola prima sotto la radice.',
    'root.square.summary.h-estimate': 'Stimare radici',
    'root.square.summary.between':
      'Cerca i quadrati subito sotto e subito sopra il numero. Il quadrato più vicino indica il numero intero più vicino.',
    'root.square.summary.exact':
      '{root} è un valore esatto. {r} è arrotondato, perché {check}. Arrotonda solo alla fine di un calcolo.',
    'root.square.word.root': 'radice quadrata',
    'root.square.word.root.meaning':
      'Il numero che, moltiplicato per sé stesso, dà il numero sotto la radice.',
    'root.square.word.radicand': 'radicando',
    'root.square.word.radicand.meaning': 'Il numero sotto il simbolo di radice.',
    'root.square.word.square': 'quadrato perfetto',
    'root.square.word.square.meaning': 'Un numero come {eq}.',
    'root.square.word.estimate': 'stimare',
    'root.square.word.estimate.meaning': 'Dire tra quali numeri si trova un valore.',
    'root.square.word.exact': 'valore esatto',
    'root.square.word.exact.meaning': 'Il valore preciso, per esempio {root}.',
    'root.square.word.rounded': 'valore approssimato',
    'root.square.word.rounded.meaning': 'Un valore vicino, per esempio {approx}.',

    'root.square.use.bed.who': 'Una famiglia con un giardino',
    'root.square.use.bed.said':
      'Il suo orto quadrato deve misurare {a} m². Quanto sarà lungo ogni lato? {calc}, quindi {r} m.',
    'root.square.use.bed.said.spoken':
      'Il suo orto quadrato deve misurare {a} metri quadrati. Quanto sarà lungo ogni lato? {calc}, quindi {r} metri.',
    'root.square.use.side': 'Lunghezza del lato in m',
    'root.square.use.area': 'Superficie',
    'root.square.use.tiles.who': 'Un piastrellista in formazione (AFC)',
    'root.square.use.tiles.said':
      'Un bagno quadrato ha {a} m² di pavimento. Un lato è lungo {calc} m. Con piastrelle di 25 cm ne stanno {n} lungo una parete.',
    'root.square.use.tiles.said.spoken':
      'Un bagno quadrato ha {a} metri quadrati di pavimento. Un lato è lungo {calc} metri. Con piastrelle di 25 centimetri ne stanno {n} lungo una parete.',
    'root.square.use.tiles.line': 'Piastrelle per lato',
    'root.square.use.mason.who': 'Una muratrice in formazione (AFC)',
    'root.square.use.mason.said':
      'Controlla un angolo retto con la regola 3-4-5: 3 m da una parte, 4 m dall’altra. Se l’angolo è retto, la diagonale è lunga {calc} m.',
    'root.square.use.mason.slider': 'Multiplo',
    'root.square.use.mason.first': 'Primo lato',
    'root.square.use.mason.second': 'Secondo lato',
    'root.square.use.mason.diagonal': 'Diagonale',
    'root.square.use.paper.who': 'Una poligrafa in formazione (AFC)',
    'root.square.use.paper.said':
      'L’A4 misura 210 mm per 297 mm, l’A3 297 mm per 420 mm. In entrambi i formati il lato lungo è circa {r} volte quello corto, e {approx}. Per questo l’A3 ha la stessa forma dell’A4.',
    'root.square.use.fall.who': 'Dopo la maturità: fisica e tecnica',
    'root.square.use.fall.said':
      'In t secondi un sasso cade di circa {h} metri. Da un’altezza di 45 m impiega quindi circa {calc} secondi.',
    'root.square.use.fall.slider': 'Tempo in secondi',
    'root.square.use.fall.line': 'Altezza di caduta',
  },
  en: {
    'root.square.summary.h-root': 'What a square root is',
    'root.square.summary.rule':
      'The square root of a number is the number that gives that number when multiplied by itself. It is never negative.',
    'root.square.summary.side': 'A square of 49 cells has side 7.',
    'root.square.summary.squares':
      'Square numbers: {list}. Only they have a whole number as their root. Check every root by squaring.',
    'root.square.summary.halve': 'The root has half as many zeros or decimal places.',
    'root.square.summary.sum':
      'There is no such rule for sums: first work out what is under the root.',
    'root.square.summary.h-estimate': 'Estimating roots',
    'root.square.summary.between':
      'Find the square numbers just below and just above the number. The nearer square gives the nearer whole number.',
    'root.square.summary.exact':
      '{root} is an exact value. {r} is rounded, because {check}. Round only at the end of a calculation.',
    'root.square.word.root': 'square root',
    'root.square.word.root.meaning':
      'The number that gives the number under the root when multiplied by itself.',
    'root.square.word.radicand': 'radicand',
    'root.square.word.radicand.meaning': 'The number under the root sign.',
    'root.square.word.square': 'square number',
    'root.square.word.square.meaning': 'A number such as {eq}.',
    'root.square.word.estimate': 'to estimate',
    'root.square.word.estimate.meaning': 'To say between which numbers a value lies.',
    'root.square.word.exact': 'exact value',
    'root.square.word.exact.meaning': 'The precise value, for example {root}.',
    'root.square.word.rounded': 'rounded value',
    'root.square.word.rounded.meaning': 'A value close by, for example {approx}.',

    'root.square.use.bed.who': 'A family with a garden',
    'root.square.use.bed.said':
      'Their square vegetable bed should be {a} m². How long will each side be? {calc}, so {r} m.',
    'root.square.use.bed.said.spoken':
      'Their square vegetable bed should be {a} square metres. How long will each side be? {calc}, so {r} metres.',
    'root.square.use.side': 'Side length in m',
    'root.square.use.area': 'Area',
    'root.square.use.tiles.who': 'A trainee tiler (Plattenleger EFZ)',
    'root.square.use.tiles.said':
      'A square bathroom has {a} m² of floor. One side is {calc} m long. With 25 cm tiles, {n} tiles fit along one wall.',
    'root.square.use.tiles.said.spoken':
      'A square bathroom has {a} square metres of floor. One side is {calc} metres long. With 25 centimetre tiles, {n} tiles fit along one wall.',
    'root.square.use.tiles.line': 'Tiles per side',
    'root.square.use.mason.who': 'A trainee bricklayer (Maurerin EFZ)',
    'root.square.use.mason.said':
      'She checks a right angle with the 3-4-5 rule: 3 m along one side, 4 m along the other. If the angle is right, the diagonal is {calc} m long.',
    'root.square.use.mason.slider': 'Multiple',
    'root.square.use.mason.first': 'First side',
    'root.square.use.mason.second': 'Second side',
    'root.square.use.mason.diagonal': 'Diagonal',
    'root.square.use.paper.who': 'A trainee print technician (Polygrafin EFZ)',
    'root.square.use.paper.said':
      'A4 measures 210 mm by 297 mm, A3 297 mm by 420 mm. In both formats the long side is about {r} times the short one, and {approx}. That is why A3 has the same shape as A4.',
    'root.square.use.fall.who': 'After the Matura: physics and engineering',
    'root.square.use.fall.said':
      'In t seconds a stone falls about {h} metres. From a height of 45 m it therefore takes about {calc} seconds.',
    'root.square.use.fall.slider': 'Time in seconds',
    'root.square.use.fall.line': 'Height fallen',
  },
  rm: {
    'root.square.summary.h-root': 'Tge ch’ina ragisch quadrata è',
    'root.square.summary.rule':
      'La ragisch quadrata d’in dumber è il dumber che dat quest dumber giada sasez. Ella n’è mai negativa.',
    'root.square.summary.side': 'In quadrat cun 49 champs ha la vart 7.',
    'root.square.summary.squares':
      'Dumbers quadrats: {list}. Mo els han in dumber entir sco ragisch. Verifitga mintga ragisch cun quadrar.',
    'root.square.summary.halve':
      'La ragisch ha la mesadad da las nullas u da las cifras decimalas.',
    'root.square.summary.sum':
      'Per summas na datti nagina tala regla: Quinta l’emprim sut la ragisch.',
    'root.square.summary.h-estimate': 'Stimar ragischs',
    'root.square.summary.between':
      'Tschertga ils dumbers quadrats sut e sur il dumber. Il dumber quadrat pli datiers mussa il dumber entir pli datiers.',
    'root.square.summary.exact':
      '{root} è ina valur exacta. {r} è arrundà, perquai che {check}. Arrunda pir a la fin d’in quint.',
    'root.square.word.root': 'ragisch quadrata',
    'root.square.word.root.meaning': 'Il dumber che dat giada sasez il dumber sut la ragisch.',
    'root.square.word.radicand': 'radicand',
    'root.square.word.radicand.meaning': 'Il dumber sut il segn da ragisch.',
    'root.square.word.square': 'dumber quadrat',
    'root.square.word.square.meaning': 'In dumber sco {eq}.',
    'root.square.word.estimate': 'stimar',
    'root.square.word.estimate.meaning': 'Dir tranter tge dumbers ch’ina valur è.',
    'root.square.word.exact': 'valur exacta',
    'root.square.word.exact.meaning': 'La valur precisa, per exempel {root}.',
    'root.square.word.rounded': 'valur arrundada',
    'root.square.word.rounded.meaning': 'Ina valur en la vischinanza, per exempel {approx}.',

    'root.square.use.bed.who': 'Ina famiglia cun in iert',
    'root.square.use.bed.said':
      'Ses iert quadrat duai esser {a} m² grond. Quant lunga vegn mintga vart? {calc}, pia {r} m.',
    'root.square.use.bed.said.spoken':
      'Ses iert quadrat duai esser {a} meters quadrats grond. Quant lunga vegn mintga vart? {calc}, pia {r} meters.',
    'root.square.use.side': 'Lunghezza da la vart en m',
    'root.square.use.area': 'Surfatscha',
    'root.square.use.tiles.who': 'In plattenader en scolaziun (EFZ)',
    'root.square.use.tiles.said':
      'Ina stanza da bogn quadrata ha {a} m² plaun. Ina vart è {calc} m lunga. Cun plattinas da 25 cm stattan {n} plattinas lung ina paraid.',
    'root.square.use.tiles.said.spoken':
      'Ina stanza da bogn quadrata ha {a} meters quadrats plaun. Ina vart è {calc} meters lunga. Cun plattinas da 25 centimeters stattan {n} plattinas lung ina paraid.',
    'root.square.use.tiles.line': 'Plattinas per vart',
    'root.square.use.mason.who': 'Ina mirunza en scolaziun (EFZ)',
    'root.square.use.mason.said':
      'Ella verifitgescha in angul dretg cun la regla 3-4-5: 3 m sin ina vart, 4 m sin l’autra. Sch’il angul è dretg, è la diagonala {calc} m lunga.',
    'root.square.use.mason.slider': 'Multipel',
    'root.square.use.mason.first': 'Emprima vart',
    'root.square.use.mason.second': 'Segunda vart',
    'root.square.use.mason.diagonal': 'Diagonala',
    'root.square.use.paper.who': 'Ina poligrafa en scolaziun (EFZ)',
    'root.square.use.paper.said':
      'A4 mesira 210 mm giada 297 mm, A3 297 mm giada 420 mm. En omadus formats è la vart lunga circa {r} giadas uschè lunga sco la curta, e {approx}. Perquai ha A3 la medema furma sco A4.',
    'root.square.use.fall.who': 'Suenter la matura: fisica e tecnica',
    'root.square.use.fall.said':
      'En t secundas croda in crap circa {h} meters. Dad ina autezza da 45 m dovra el pia circa {calc} secundas.',
    'root.square.use.fall.slider': 'Temp en secundas',
    'root.square.use.fall.line': 'Autezza da crudar',
  },
}

export const messages = mergeMessages(GENERATORS, LESSONS, TOPIC)
