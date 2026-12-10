/** Lessons, summary and "Wozu?" cards of dec.mul-div. Romansh is AI-written and unreviewed (gate G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const pageMessages: Messages = {
  'de-CH': {
    'dec.pow10.lesson.move':
      'Mal 100 macht jede Ziffer hundertmal so viel: Jede Ziffer rückt zwei Stellen nach links. Es kommt nichts dazu, die Ziffern rücken: {eq}. Genauso sind {a} gleich {b}.',
    'dec.pow10.lesson.zeros':
      'Durch 100 rückt jede Ziffer zwei Stellen nach rechts. Bleibt eine Stelle leer, schreibst du eine 0: {eq}.',
    'dec.mulw.lesson.units':
      'Vier Stück zu {price}: {price} sind {rp}. Rechne mit ganzen Zahlen: {eq}. {back} sind {total}.',
    'dec.mulw.lesson.estimate':
      'Überschlage immer zuerst: {est}. Das Ergebnis ist etwas mehr als 8, sicher nicht {wrong}. So siehst du, wo der Punkt steht.',
    'dec.divw.lesson.units':
      'Ein Band von {a} wird in 4 gleiche Stücke geschnitten. Rechne in Zentimetern: {a} sind {cm}, und {eq}. Jedes Stück ist {piece} lang, also {result}.',
    'dec.divw.lesson.zeros':
      'Ohne Einheit hängst du Nullen an, wenn die Ziffern ausgehen. Sie ändern die Zahl nicht: {pad}. So rechnest du weiter: {eq}. Probe mit Mal: {check}.',
    'dec.mul.lesson.square':
      'Das Quadrat ist 1 Ganzes aus 10 mal 10 kleinen Quadraten. Nimm {a} der einen Seite und {b} der anderen: Das Rechteck hat 3 mal 2 kleine Quadrate, also 6 von 100: {eq}.',
    'dec.mul.lesson.fractions':
      'Mit Brüchen siehst du es auch: {eq}. Zehntel mal Zehntel gibt Hundertstel. Eine Dezimalstelle und eine Dezimalstelle geben zwei.',
    'dec.mul.lesson.count':
      'Für {expr} rechnest du zuerst ohne Punkt: {whole}. Die Faktoren haben zusammen {count} Dezimalstellen, also {shown}. Der Überschlag passt: {est}.',
    'dec.mul.lesson.parts':
      'Achtung: {expr} ist nicht {wrong}. Im Rechteck hat das Produkt vier Teile, nicht zwei: {eq}.',
    'dec.div.lesson.fit':
      'Wie oft passt {b} in 3? In 1 passt {b} zweimal, in 3 also sechsmal: {eq}. Teilst du durch eine Zahl kleiner als 1, wird das Ergebnis grösser.',
    'dec.div.lesson.money':
      'Bei {expr} hilft Geld: Wie oft passen {rb} in {a}? {a} sind {ra}, und {eq}.',
    'dec.div.lesson.expand':
      'Multiplizierst du beide Zahlen mit 10, ändert sich nicht, wie oft die eine in die andere passt: {eq}. Jetzt teilst du durch eine ganze Zahl: {inner}.',

    'dec.mul-div.summary.pow10': 'Mal und durch 10, 100, 1000',
    'dec.mul-div.summary.pow10-move': 'Mal 100: Jede Ziffer rückt zwei Stellen nach links: {eq}.',
    'dec.mul-div.summary.pow10-rule':
      'Mal 10, 100, 1000 rücken die Ziffern 1, 2, 3 Stellen nach links, durch 10, 100, 1000 nach rechts. Leere Stellen bekommen eine 0.',
    'dec.mul-div.summary.whole': 'Mal und durch eine ganze Zahl',
    'dec.mul-div.summary.units':
      'Rechne in der kleineren Einheit: {price} mal 4 sind {eq} Rappen, also {total}. Beim Teilen hängst du Nullen an, wenn die Ziffern ausgehen, und prüfst mit Mal.',
    'dec.mul-div.summary.mul': 'Dezimalzahl mal Dezimalzahl',
    'dec.mul-div.summary.square': 'Zehntel mal Zehntel gibt Hundertstel: {eq}.',
    'dec.mul-div.summary.mul-rule':
      'Rechne ohne Punkt. Das Produkt hat so viele Dezimalstellen wie beide Faktoren zusammen. Erst dann streichst du Nullen am Ende. Überschlage zur Kontrolle.',
    'dec.mul-div.summary.div': 'Durch eine Dezimalzahl teilen',
    'dec.mul-div.summary.div-rule':
      'Multipliziere beide Zahlen mit 10 oder 100, bis der Divisor ganz ist. Das Ergebnis bleibt gleich.',
    'dec.mul-div.summary.size':
      'Mal eine Zahl kleiner als 1 gibt weniger: {mul}. Durch eine Zahl kleiner als 1 gibt mehr: {div}.',
    'dec.mul-div.word.place': 'Dezimalstelle',
    'dec.mul-div.word.place.meaning': 'Eine Stelle nach dem Punkt. {x} hat zwei Dezimalstellen.',
    'dec.mul-div.word.power': 'Zehnerpotenz',
    'dec.mul-div.word.power.meaning':
      '10, 100, 1000 und so weiter. Mal und durch eine Zehnerpotenz rücken die Ziffern.',
    'dec.mul-div.word.factor': 'Faktor, Produkt',
    'dec.mul-div.word.factor.meaning':
      'Die Zahlen, die du multiplizierst, heissen Faktoren. Das Ergebnis heisst Produkt.',
    'dec.mul-div.word.divisor': 'Divisor, Quotient',
    'dec.mul-div.word.divisor.meaning':
      'Die Zahl, durch die du teilst, heisst Divisor. Das Ergebnis heisst Quotient.',
    'dec.mul-div.word.estimate': 'Überschlag',
    'dec.mul-div.word.estimate.meaning':
      'Ein ungefähres Ergebnis mit runden Zahlen. Es zeigt, wo der Punkt steht.',

    'dec.mul-div.use.everyday': 'Im Alltag',
    'dec.mul-div.use.gipfeli':
      'Kostet ein Gipfeli zum Beispiel {price}, kosten vier Gipfeli {eq} Rappen, also {total}. Oft genügt ein Überschlag: Es ist weniger als {bound}.',
    'dec.mul-div.use.gipfeli.slider': 'Anzahl Gipfeli',
    'dec.mul-div.use.gipfeli.total': 'Preis',
    'dec.mul-div.use.bill.who': 'Eine Gruppe im Restaurant',
    'dec.mul-div.use.bill':
      'Die Rechnung beträgt {total}, vier Personen teilen sie gleichmässig. In Rappen: {eq}, also zahlt jede Person {each}.',
    'dec.mul-div.use.bill.slider': 'Anzahl Personen',
    'dec.mul-div.use.bill.each': 'Pro Person',
    'dec.mul-div.use.cable.who': 'Eine Elektroinstallateurin EFZ',
    'dec.mul-div.use.cable':
      'Für jede von 12 Steckdosen braucht sie etwa {each} Kabel. Sie rechnet {eq} und bestellt {total} und etwas Reserve.',
    'dec.mul-div.use.cable.slider': 'Anzahl Steckdosen',
    'dec.mul-div.use.cable.total': 'Kabel',
    'dec.mul-div.use.floor.who': 'Ein Bodenleger EFZ',
    'dec.mul-div.use.floor':
      'Bevor er Parkett bestellt, misst er den Raum: {l} lang und {w} breit. Die Fläche ist {eq} Quadratmeter. Im Rechteck siehst du die vier Teile der Rechnung.',
    'dec.mul-div.use.floor.slider': 'Breite des Raums in Metern',
    'dec.mul-div.use.floor.area': 'Fläche',
  },
  'fr-CH': {
    'dec.pow10.lesson.move': `Fois 100 rend chaque chiffre cent fois plus grand${NBSP}: chaque chiffre avance de deux rangs vers la gauche. On n’ajoute rien, les chiffres se déplacent${NBSP}: {eq}. De même, {a} égalent {b}.`,
    'dec.pow10.lesson.zeros': `Divisé par 100, chaque chiffre recule de deux rangs vers la droite. Si un rang reste vide, tu écris un 0${NBSP}: {eq}.`,
    'dec.mulw.lesson.units': `Quatre pièces à {price}${NBSP}: {price}, ce sont {rp}. Calcule avec des nombres entiers${NBSP}: {eq}. {back}, ce sont {total}.`,
    'dec.mulw.lesson.estimate': `Estime toujours d’abord${NBSP}: {est}. Le résultat est un peu plus que 8, certainement pas {wrong}. Ainsi, tu vois où va la virgule.`,
    'dec.divw.lesson.units': `Un ruban de {a} est coupé en 4 morceaux égaux. Calcule en centimètres${NBSP}: {a}, ce sont {cm}, et {eq}. Chaque morceau mesure {piece}, donc {result}.`,
    'dec.divw.lesson.zeros': `Sans unité, tu ajoutes des zéros quand les chiffres manquent. Ils ne changent pas le nombre${NBSP}: {pad}. Tu continues ainsi${NBSP}: {eq}. Preuve avec la multiplication${NBSP}: {check}.`,
    'dec.mul.lesson.square': `Le carré vaut 1 et contient 10 sur 10 petits carrés. Prends {a} d’un côté et {b} de l’autre${NBSP}: le rectangle contient 3 fois 2 petits carrés, donc 6 sur 100${NBSP}: {eq}.`,
    'dec.mul.lesson.fractions': `Avec des fractions, tu le vois aussi${NBSP}: {eq}. Dixièmes fois dixièmes donnent des centièmes. Un chiffre après la virgule et un chiffre après la virgule en donnent deux.`,
    'dec.mul.lesson.count': `Pour {expr}, calcule d’abord sans la virgule${NBSP}: {whole}. Les facteurs ont ensemble {count} chiffres après la virgule, donc {shown}. L’estimation correspond${NBSP}: {est}.`,
    'dec.mul.lesson.parts': `Attention${NBSP}: {expr} n’est pas {wrong}. Dans le rectangle, le produit a quatre parties, pas deux${NBSP}: {eq}.`,
    'dec.div.lesson.fit': `Combien de fois {b} entre-t-il dans 3${NNBSP}? Dans 1, {b} entre deux fois, donc dans 3 six fois${NBSP}: {eq}. Si tu divises par un nombre plus petit que 1, le résultat devient plus grand.`,
    'dec.div.lesson.money': `Pour {expr}, l’argent aide${NBSP}: combien de fois {rb} entrent-ils dans {a}${NNBSP}? {a}, ce sont {ra}, et {eq}.`,
    'dec.div.lesson.expand': `Si tu multiplies les deux nombres par 10, le nombre de fois que l’un entre dans l’autre ne change pas${NBSP}: {eq}. Maintenant, tu divises par un nombre entier${NBSP}: {inner}.`,

    'dec.mul-div.summary.pow10': 'Fois et divisé par 10, 100, 1000',
    'dec.mul-div.summary.pow10-move': `Fois 100${NBSP}: chaque chiffre avance de deux rangs vers la gauche${NBSP}: {eq}.`,
    'dec.mul-div.summary.pow10-rule':
      'Fois 10, 100, 1000, les chiffres avancent de 1, 2, 3 rangs vers la gauche, divisé par 10, 100, 1000 vers la droite. Les rangs vides reçoivent un 0.',
    'dec.mul-div.summary.whole': 'Fois et divisé par un nombre entier',
    'dec.mul-div.summary.units': `Calcule dans l’unité plus petite${NBSP}: {price} fois 4, c’est {eq} centimes, donc {total}. Quand tu divises, tu ajoutes des zéros si les chiffres manquent, puis tu vérifies avec la multiplication.`,
    'dec.mul-div.summary.mul': 'Nombre décimal fois nombre décimal',
    'dec.mul-div.summary.square': `Dixièmes fois dixièmes donnent des centièmes${NBSP}: {eq}.`,
    'dec.mul-div.summary.mul-rule':
      'Calcule sans la virgule. Le produit a autant de chiffres après la virgule que les deux facteurs ensemble. Ensuite seulement, tu barres les zéros à la fin. Estime pour contrôler.',
    'dec.mul-div.summary.div': 'Diviser par un nombre décimal',
    'dec.mul-div.summary.div-rule':
      'Multiplie les deux nombres par 10 ou 100 jusqu’à ce que le diviseur soit entier. Le résultat ne change pas.',
    'dec.mul-div.summary.size': `Fois un nombre plus petit que 1 donne moins${NBSP}: {mul}. Divisé par un nombre plus petit que 1 donne plus${NBSP}: {div}.`,
    'dec.mul-div.word.place': 'chiffre après la virgule, décimale',
    'dec.mul-div.word.place.meaning':
      'Un rang après la virgule. {x} a deux chiffres après la virgule.',
    'dec.mul-div.word.power': 'puissance de dix',
    'dec.mul-div.word.power.meaning':
      '10, 100, 1000 et ainsi de suite. Fois et divisé par une puissance de dix, les chiffres se déplacent.',
    'dec.mul-div.word.factor': 'facteur, produit',
    'dec.mul-div.word.factor.meaning':
      'Les nombres que tu multiplies s’appellent les facteurs. Le résultat s’appelle le produit.',
    'dec.mul-div.word.divisor': 'diviseur, quotient',
    'dec.mul-div.word.divisor.meaning':
      'Le nombre par lequel tu divises s’appelle le diviseur. Le résultat s’appelle le quotient.',
    'dec.mul-div.word.estimate': 'estimation',
    'dec.mul-div.word.estimate.meaning':
      'Un résultat approximatif avec des nombres ronds. Elle montre où va la virgule.',

    'dec.mul-div.use.everyday': 'Au quotidien',
    'dec.mul-div.use.gipfeli': `Si un croissant coûte par exemple {price}, quatre croissants coûtent {eq} centimes, donc {total}. Souvent, une estimation suffit${NBSP}: c’est moins de {bound}.`,
    'dec.mul-div.use.gipfeli.slider': 'Nombre de croissants',
    'dec.mul-div.use.gipfeli.total': 'Prix',
    'dec.mul-div.use.bill.who': 'Un groupe au restaurant',
    'dec.mul-div.use.bill': `L’addition s’élève à {total}, quatre personnes la partagent équitablement. En centimes${NBSP}: {eq}, donc chaque personne paie {each}.`,
    'dec.mul-div.use.bill.slider': 'Nombre de personnes',
    'dec.mul-div.use.bill.each': 'Par personne',
    'dec.mul-div.use.cable.who': 'Une installatrice-électricienne CFC',
    'dec.mul-div.use.cable':
      'Pour chacune des 12 prises, il lui faut environ {each} de câble. Elle calcule {eq} et commande {total} avec un peu de réserve.',
    'dec.mul-div.use.cable.slider': 'Nombre de prises',
    'dec.mul-div.use.cable.total': 'Câble',
    'dec.mul-div.use.floor.who': 'Un parqueteur CFC',
    'dec.mul-div.use.floor': `Avant de commander le parquet, il mesure la pièce${NBSP}: {l} de long et {w} de large. La surface est de {eq} mètres carrés. Dans le rectangle, tu vois les quatre parties du calcul.`,
    'dec.mul-div.use.floor.slider': 'Largeur de la pièce en mètres',
    'dec.mul-div.use.floor.area': 'Surface',
  },
  'it-CH': {
    'dec.pow10.lesson.move':
      'Per 100 rende ogni cifra cento volte più grande: ogni cifra si sposta di due posizioni a sinistra. Non si aggiunge niente, le cifre si spostano: {eq}. Allo stesso modo, {a} sono {b}.',
    'dec.pow10.lesson.zeros':
      'Diviso 100, ogni cifra si sposta di due posizioni a destra. Se una posizione resta vuota, scrivi uno 0: {eq}.',
    'dec.mulw.lesson.units':
      'Quattro pezzi a {price}: {price} sono {rp}. Calcola con i numeri interi: {eq}. {back} sono {total}.',
    'dec.mulw.lesson.estimate':
      'Fai sempre prima una stima: {est}. Il risultato è un po’ più di 8, di certo non {wrong}. Così vedi dove va la virgola.',
    'dec.divw.lesson.units':
      'Un nastro di {a} viene tagliato in 4 pezzi uguali. Calcola in centimetri: {a} sono {cm}, e {eq}. Ogni pezzo è lungo {piece}, quindi {result}.',
    'dec.divw.lesson.zeros':
      'Senza unità, aggiungi zeri quando le cifre finiscono. Non cambiano il numero: {pad}. Così continui: {eq}. Prova con la moltiplicazione: {check}.',
    'dec.mul.lesson.square':
      'Il quadrato vale 1 ed è fatto di 10 per 10 quadratini. Prendi {a} di un lato e {b} dell’altro: il rettangolo contiene 3 per 2 quadratini, quindi 6 su 100: {eq}.',
    'dec.mul.lesson.fractions':
      'Lo vedi anche con le frazioni: {eq}. Decimi per decimi danno centesimi. Una cifra decimale e una cifra decimale ne danno due.',
    'dec.mul.lesson.count':
      'Per {expr} calcola prima senza virgola: {whole}. I fattori hanno insieme {count} cifre decimali, quindi {shown}. La stima corrisponde: {est}.',
    'dec.mul.lesson.parts':
      'Attenzione: {expr} non è {wrong}. Nel rettangolo il prodotto ha quattro parti, non due: {eq}.',
    'dec.div.lesson.fit':
      'Quante volte {b} sta in 3? In 1 {b} sta due volte, quindi in 3 sei volte: {eq}. Se dividi per un numero minore di 1, il risultato diventa più grande.',
    'dec.div.lesson.money':
      'Per {expr} aiuta il denaro: quante volte {rb} stanno in {a}? {a} sono {ra}, e {eq}.',
    'dec.div.lesson.expand':
      'Se moltiplichi entrambi i numeri per 10, non cambia quante volte l’uno sta nell’altro: {eq}. Ora dividi per un numero intero: {inner}.',

    'dec.mul-div.summary.pow10': 'Per e diviso 10, 100, 1000',
    'dec.mul-div.summary.pow10-move':
      'Per 100: ogni cifra si sposta di due posizioni a sinistra: {eq}.',
    'dec.mul-div.summary.pow10-rule':
      'Per 10, 100, 1000 le cifre si spostano di 1, 2, 3 posizioni a sinistra, diviso 10, 100, 1000 a destra. Le posizioni vuote ricevono uno 0.',
    'dec.mul-div.summary.whole': 'Per e diviso un numero intero',
    'dec.mul-div.summary.units':
      'Calcola nell’unità più piccola: {price} per 4 sono {eq} centesimi, quindi {total}. Quando dividi, aggiungi zeri se le cifre finiscono e verifichi con la moltiplicazione.',
    'dec.mul-div.summary.mul': 'Numero decimale per numero decimale',
    'dec.mul-div.summary.square': 'Decimi per decimi danno centesimi: {eq}.',
    'dec.mul-div.summary.mul-rule':
      'Calcola senza virgola. Il prodotto ha tante cifre decimali quante i due fattori insieme. Solo dopo cancelli gli zeri alla fine. Fai una stima per controllare.',
    'dec.mul-div.summary.div': 'Dividere per un numero decimale',
    'dec.mul-div.summary.div-rule':
      'Moltiplica entrambi i numeri per 10 o 100 finché il divisore è intero. Il risultato non cambia.',
    'dec.mul-div.summary.size':
      'Per un numero minore di 1 dà meno: {mul}. Diviso un numero minore di 1 dà di più: {div}.',
    'dec.mul-div.word.place': 'cifra decimale',
    'dec.mul-div.word.place.meaning': 'Una posizione dopo la virgola. {x} ha due cifre decimali.',
    'dec.mul-div.word.power': 'potenza di dieci',
    'dec.mul-div.word.power.meaning':
      '10, 100, 1000 e così via. Per e diviso una potenza di dieci, le cifre si spostano.',
    'dec.mul-div.word.factor': 'fattore, prodotto',
    'dec.mul-div.word.factor.meaning':
      'I numeri che moltiplichi si chiamano fattori. Il risultato si chiama prodotto.',
    'dec.mul-div.word.divisor': 'divisore, quoziente',
    'dec.mul-div.word.divisor.meaning':
      'Il numero per cui dividi si chiama divisore. Il risultato si chiama quoziente.',
    'dec.mul-div.word.estimate': 'stima',
    'dec.mul-div.word.estimate.meaning':
      'Un risultato approssimativo con numeri tondi. Mostra dove va la virgola.',

    'dec.mul-div.use.everyday': 'Nella vita di tutti i giorni',
    'dec.mul-div.use.gipfeli':
      'Se un cornetto costa per esempio {price}, quattro cornetti costano {eq} centesimi, quindi {total}. Spesso basta una stima: è meno di {bound}.',
    'dec.mul-div.use.gipfeli.slider': 'Numero di cornetti',
    'dec.mul-div.use.gipfeli.total': 'Prezzo',
    'dec.mul-div.use.bill.who': 'Un gruppo al ristorante',
    'dec.mul-div.use.bill':
      'Il conto è di {total}, quattro persone lo dividono in parti uguali. In centesimi: {eq}, quindi ogni persona paga {each}.',
    'dec.mul-div.use.bill.slider': 'Numero di persone',
    'dec.mul-div.use.bill.each': 'A persona',
    'dec.mul-div.use.cable.who': 'Un’installatrice elettricista AFC',
    'dec.mul-div.use.cable':
      'Per ognuna delle 12 prese le servono circa {each} di cavo. Calcola {eq} e ordina {total} con un po’ di riserva.',
    'dec.mul-div.use.cable.slider': 'Numero di prese',
    'dec.mul-div.use.cable.total': 'Cavo',
    'dec.mul-div.use.floor.who': 'Un posatore di pavimenti AFC',
    'dec.mul-div.use.floor':
      'Prima di ordinare il parquet misura la stanza: {l} di lunghezza e {w} di larghezza. La superficie è di {eq} metri quadrati. Nel rettangolo vedi le quattro parti del calcolo.',
    'dec.mul-div.use.floor.slider': 'Larghezza della stanza in metri',
    'dec.mul-div.use.floor.area': 'Superficie',
  },
  en: {
    'dec.pow10.lesson.move':
      'Times 100 makes every digit a hundred times as much: every digit moves two places to the left. Nothing is added, the digits move: {eq}. In the same way, {a} is {b}.',
    'dec.pow10.lesson.zeros':
      'Divided by 100, every digit moves two places to the right. If a place stays empty, you write a 0: {eq}.',
    'dec.mulw.lesson.units':
      'Four items at {price}: {price} is {rp}. Work with whole numbers: {eq}. {back} is {total}.',
    'dec.mulw.lesson.estimate':
      'Always estimate first: {est}. The result is a little more than 8, certainly not {wrong}. That shows you where the point goes.',
    'dec.divw.lesson.units':
      'A ribbon of {a} is cut into 4 equal pieces. Work in centimetres: {a} is {cm}, and {eq}. Each piece is {piece} long, so {result}.',
    'dec.divw.lesson.zeros':
      'Without a unit, you append zeros when the digits run out. They do not change the number: {pad}. Then you go on: {eq}. Check by multiplying: {check}.',
    'dec.mul.lesson.square':
      'The square is 1 whole made of 10 by 10 small squares. Take {a} of one side and {b} of the other: the rectangle has 3 times 2 small squares, so 6 of 100: {eq}.',
    'dec.mul.lesson.fractions':
      'Fractions show it too: {eq}. Tenths times tenths give hundredths. One decimal place and one decimal place give two.',
    'dec.mul.lesson.count':
      'For {expr}, first multiply without the point: {whole}. Together the factors have {count} decimal places, so {shown}. The estimate fits: {est}.',
    'dec.mul.lesson.parts':
      'Careful: {expr} is not {wrong}. In the rectangle the product has four parts, not two: {eq}.',
    'dec.div.lesson.fit':
      'How often does {b} fit into 3? It fits into 1 twice, so into 3 six times: {eq}. If you divide by a number less than 1, the result gets bigger.',
    'dec.div.lesson.money':
      'For {expr}, money helps: how often do {rb} fit into {a}? {a} is {ra}, and {eq}.',
    'dec.div.lesson.expand':
      'If you multiply both numbers by 10, how often one fits into the other does not change: {eq}. Now you divide by a whole number: {inner}.',

    'dec.mul-div.summary.pow10': 'Times and divided by 10, 100, 1000',
    'dec.mul-div.summary.pow10-move': 'Times 100: every digit moves two places to the left: {eq}.',
    'dec.mul-div.summary.pow10-rule':
      'Times 10, 100, 1000, the digits move 1, 2, 3 places to the left; divided by 10, 100, 1000, to the right. Empty places get a 0.',
    'dec.mul-div.summary.whole': 'Times and divided by a whole number',
    'dec.mul-div.summary.units':
      'Work in the smaller unit: {price} times 4 is {eq} centimes, so {total}. When dividing, append zeros if the digits run out, and check by multiplying.',
    'dec.mul-div.summary.mul': 'Decimal times decimal',
    'dec.mul-div.summary.square': 'Tenths times tenths give hundredths: {eq}.',
    'dec.mul-div.summary.mul-rule':
      'Multiply without the point. The product has as many decimal places as both factors together. Only then drop zeros at the end. Estimate to check.',
    'dec.mul-div.summary.div': 'Dividing by a decimal',
    'dec.mul-div.summary.div-rule':
      'Multiply both numbers by 10 or 100 until the divisor is whole. The result stays the same.',
    'dec.mul-div.summary.size':
      'Times a number less than 1 gives less: {mul}. Divided by a number less than 1 gives more: {div}.',
    'dec.mul-div.word.place': 'decimal place',
    'dec.mul-div.word.place.meaning': 'A place after the point. {x} has two decimal places.',
    'dec.mul-div.word.power': 'power of ten',
    'dec.mul-div.word.power.meaning':
      '10, 100, 1000 and so on. Times and divided by a power of ten, the digits move.',
    'dec.mul-div.word.factor': 'factor, product',
    'dec.mul-div.word.factor.meaning':
      'The numbers you multiply are the factors. The result is the product.',
    'dec.mul-div.word.divisor': 'divisor, quotient',
    'dec.mul-div.word.divisor.meaning':
      'The number you divide by is the divisor. The result is the quotient.',
    'dec.mul-div.word.estimate': 'estimate',
    'dec.mul-div.word.estimate.meaning':
      'A rough result with round numbers. It shows where the point goes.',

    'dec.mul-div.use.everyday': 'In everyday life',
    'dec.mul-div.use.gipfeli':
      'If a croissant costs, say, {price}, four croissants cost {eq} centimes, so {total}. Often an estimate is enough: it is less than {bound}.',
    'dec.mul-div.use.gipfeli.slider': 'Number of croissants',
    'dec.mul-div.use.gipfeli.total': 'Price',
    'dec.mul-div.use.bill.who': 'A group at a restaurant',
    'dec.mul-div.use.bill':
      'The bill comes to {total}, and four people share it equally. In centimes: {eq}, so each person pays {each}.',
    'dec.mul-div.use.bill.slider': 'Number of people',
    'dec.mul-div.use.bill.each': 'Per person',
    'dec.mul-div.use.cable.who': 'An electrician',
    'dec.mul-div.use.cable':
      'For each of 12 sockets she needs about {each} of cable. She works out {eq} and orders {total} plus a little extra.',
    'dec.mul-div.use.cable.slider': 'Number of sockets',
    'dec.mul-div.use.cable.total': 'Cable',
    'dec.mul-div.use.floor.who': 'A floor layer',
    'dec.mul-div.use.floor':
      'Before ordering parquet, he measures the room: {l} long and {w} wide. The area is {eq} square metres. The rectangle shows the four parts of the calculation.',
    'dec.mul-div.use.floor.slider': 'Width of the room in metres',
    'dec.mul-div.use.floor.area': 'Area',
  },
  rm: {
    'dec.pow10.lesson.move':
      'Giadas 100 fa mintga cifra tschient giadas uschè gronda: mintga cifra sa sposta duas posiziuns a sanestra. I na vegn nagut vitiers, las cifras sa spostan: {eq}. Medemamain èn {a} tuttina bler sco {b}.',
    'dec.pow10.lesson.zeros':
      'Tras 100 sa sposta mintga cifra duas posiziuns a dretga. Sche ina posiziun resta vida, scrivas ti in 0: {eq}.',
    'dec.mulw.lesson.units':
      'Quatter tocs per {price}: {price} èn {rp}. Quinta cun dumbers entirs: {eq}. {back} èn {total}.',
    'dec.mulw.lesson.estimate':
      'Stima adina l’emprim: {est}. Il resultat è in pau dapli che 8, segir betg {wrong}. Uschia vesas ti, nua ch’il punct stat.',
    'dec.divw.lesson.units':
      'In bindel da {a} vegn taglià en 4 tocs tuttina lungs. Quinta en centimeters: {a} èn {cm}, e {eq}. Mintga toc è {piece} lung, pia {result}.',
    'dec.divw.lesson.zeros':
      'Senza unitad agiuntas ti nullas, sche las cifras van ora. Ellas na midan betg il dumber: {pad}. Uschia quintas ti vinavant: {eq}. Controlla cun multiplitgar: {check}.',
    'dec.mul.lesson.square':
      'Il quadrat è 1 entir fatg da 10 giadas 10 pitschens quadrats. Prenda {a} d’ina vart e {b} da l’autra: il rectangul ha 3 giadas 2 pitschens quadrats, pia 6 da 100: {eq}.',
    'dec.mul.lesson.fractions':
      'Cun fracziuns vesas ti quai er: {eq}. Dieschavels giadas dieschavels dat tschientavels. Ina plazza decimala ed ina plazza decimala dattan duas.',
    'dec.mul.lesson.count':
      'Per {expr} quintas ti l’emprim senza punct: {whole}. Ils facturs han ensemen {count} plazzas decimalas, pia {shown}. La stima correspunda: {est}.',
    'dec.mul.lesson.parts':
      'Attenziun: {expr} n’è betg {wrong}. En il rectangul ha il product quatter parts, betg duas: {eq}.',
    'dec.div.lesson.fit':
      'Quantas giadas ha {b} plaz en 3? En 1 ha {b} plaz duas giadas, en 3 pia sis giadas: {eq}. Sche ti dividas tras in dumber pli pitschen che 1, daventa il resultat pli grond.',
    'dec.div.lesson.money':
      'Per {expr} gida il daner: quantas giadas han {rb} plaz en {a}? {a} èn {ra}, e {eq}.',
    'dec.div.lesson.expand':
      'Sche ti multiplitgeschas omadus dumbers cun 10, na sa mida betg quantas giadas l’in ha plaz en l’auter: {eq}. Ussa dividas ti tras in dumber entir: {inner}.',

    'dec.mul-div.summary.pow10': 'Giadas e tras 10, 100, 1000',
    'dec.mul-div.summary.pow10-move':
      'Giadas 100: mintga cifra sa sposta duas posiziuns a sanestra: {eq}.',
    'dec.mul-div.summary.pow10-rule':
      'Giadas 10, 100, 1000 sa spostan las cifras 1, 2, 3 posiziuns a sanestra, tras 10, 100, 1000 a dretga. Posiziuns vidas survegnan in 0.',
    'dec.mul-div.summary.whole': 'Giadas e tras in dumber entir',
    'dec.mul-div.summary.units':
      'Quinta en l’unitad pli pitschna: {price} giadas 4 èn {eq} raps, pia {total}. Cun divider agiuntas ti nullas, sche las cifras van ora, e controllas cun multiplitgar.',
    'dec.mul-div.summary.mul': 'Dumber decimal giadas dumber decimal',
    'dec.mul-div.summary.square': 'Dieschavels giadas dieschavels dat tschientavels: {eq}.',
    'dec.mul-div.summary.mul-rule':
      'Quinta senza punct. Il product ha uschè bleras plazzas decimalas sco omadus facturs ensemen. Pir lura stritgas ti las nullas a la fin. Stima per controllar.',
    'dec.mul-div.summary.div': 'Divider tras in dumber decimal',
    'dec.mul-div.summary.div-rule':
      'Multiplitgescha omadus dumbers cun 10 u 100, fin ch’il divisur è entir. Il resultat resta il medem.',
    'dec.mul-div.summary.size':
      'Giadas in dumber pli pitschen che 1 dat pli pauc: {mul}. Tras in dumber pli pitschen che 1 dat dapli: {div}.',
    'dec.mul-div.word.place': 'plazza decimala',
    'dec.mul-div.word.place.meaning':
      'Ina posiziun suenter il punct. {x} ha duas plazzas decimalas.',
    'dec.mul-div.word.power': 'potenza da diesch',
    'dec.mul-div.word.power.meaning':
      '10, 100, 1000 e uschia vinavant. Giadas e tras ina potenza da diesch sa spostan las cifras.',
    'dec.mul-div.word.factor': 'factur, product',
    'dec.mul-div.word.factor.meaning':
      'Ils dumbers che ti multiplitgeschas sa numnan facturs. Il resultat sa numna product.',
    'dec.mul-div.word.divisor': 'divisur, quozient',
    'dec.mul-div.word.divisor.meaning':
      'Il dumber tras il qual ti dividas sa numna divisur. Il resultat sa numna quozient.',
    'dec.mul-div.word.estimate': 'stima',
    'dec.mul-div.word.estimate.meaning':
      'In resultat approximativ cun dumbers radunds. Ella mussa, nua ch’il punct stat.',

    'dec.mul-div.use.everyday': 'En il mintgadi',
    'dec.mul-div.use.gipfeli':
      'Sche in gipfel custa per exempel {price}, custan quatter gipfels {eq} raps, pia {total}. Savens basta ina stima: i è pli pauc che {bound}.',
    'dec.mul-div.use.gipfeli.slider': 'Dumber da gipfels',
    'dec.mul-div.use.gipfeli.total': 'Pretsch',
    'dec.mul-div.use.bill.who': 'Ina gruppa en l’ustaria',
    'dec.mul-div.use.bill':
      'Il quint munta a {total}, quatter persunas al partan gistamain. En raps: {eq}, pia paja mintga persuna {each}.',
    'dec.mul-div.use.bill.slider': 'Dumber da persunas',
    'dec.mul-div.use.bill.each': 'Per persuna',
    'dec.mul-div.use.cable.who': 'Ina electricista',
    'dec.mul-div.use.cable':
      'Per mintgina da 12 prisas dovra ella var {each} cabel. Ella quinta {eq} ed empustescha {total} ed in pau reserva.',
    'dec.mul-div.use.cable.slider': 'Dumber da prisas',
    'dec.mul-div.use.cable.total': 'Cabel',
    'dec.mul-div.use.floor.who': 'In posader da plantschieus',
    'dec.mul-div.use.floor':
      'Avant ch’empustar il parchet, mesira el la stanza: {l} lunga e {w} lada. La surfatscha è {eq} meters quadrat. En il rectangul vesas ti las quatter parts dal quint.',
    'dec.mul-div.use.floor.slider': 'Ladezza da la stanza en meters',
    'dec.mul-div.use.floor.area': 'Surfatscha',
  },
}
