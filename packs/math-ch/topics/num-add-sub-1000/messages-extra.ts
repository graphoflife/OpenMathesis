/**
 * Messages of the lessons, the summary and the uses cards of num.add-sub-1000
 * (vocabulary: theory.md section 9). Romansh is AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const extraMessages: Messages = {
  'de-CH': {
    'num.addsub1000.mental.lesson.like':
      'Mit ganzen Hundertern rechnest du wie mit Einern: {fact}, also {eq}. In der Tafel ändert sich nur die Hunderterstelle. Zehner und Einer bleiben gleich.',
    'num.addsub1000.mental.lesson.through':
      'Bei {task} kommst du über den Hunderter. Springe zuerst bis zum vollen Hunderter: {first}. Dann springst du den Rest: {second}.',
    'num.addsub1000.mental.lesson.count-tens':
      'Du kannst auch Zehner zählen: 450 sind 45 Zehner, 70 sind 7 Zehner. {fact}, also 52 Zehner. Das sind 520.',
    'num.add1000.semi.lesson.stepwise':
      'Schrittweise: Beginne bei 368. Addiere die 2 Hunderter, das gibt 568. Dann die 7 Zehner: 638. Dann die 5 Einer: 643. Unter jeden Sprung schreibst du, was du addiert hast. Zusammen müssen die Sprünge 275 ergeben.',
    'num.add1000.semi.lesson.compensate':
      'Bei {task} ist 297 fast 300. Rechne zuerst mit 300: {first}. Du hast 3 zu viel addiert. Nimm sie wieder weg: {second}.',
    'num.sub1000.semi.lesson.take-away':
      'Bei {task} beginnst du bei 643 und nimmst schrittweise weg: zuerst die 2 Hunderter, das gibt 443. Dann die 7 Zehner: 373. Dann die 5 Einer: 368.',
    'num.sub1000.semi.lesson.count-up':
      'Liegen die Zahlen nahe beieinander, zählst du besser hoch. Bei {task}: Von 587 bis 600 sind es 13. Von 600 bis 612 sind es 12. Zusammen: {sum}.',
    'num.add-sub-1000.summary.mental': 'Im Kopf rechnen',
    'num.add-sub-1000.summary.like': 'Mit ganzen Hundertern rechnest du wie mit Einern.',
    'num.add-sub-1000.summary.through':
      'Über den Hunderter: Bei {task} springst du zuerst bis zum vollen Hunderter, dann den Rest.',
    'num.add-sub-1000.summary.add': 'Addieren',
    'num.add-sub-1000.summary.places':
      'Stellenwerte extra: Addiere Hunderter, Zehner und Einer einzeln. Dann zählst du die Zwischenresultate zusammen: {eq}',
    'num.add-sub-1000.summary.stepwise':
      'Schrittweise: Addiere zuerst die Hunderter, dann die Zehner, dann die Einer.',
    'num.add-sub-1000.summary.compensate':
      'Mit Hilfsaufgabe: 297 ist fast 300. Addiere 300 und nimm 3 wieder weg.',
    'num.add-sub-1000.summary.sub': 'Subtrahieren',
    'num.add-sub-1000.summary.take-away':
      'Schrittweise wegnehmen: Bei {task} nimmst du zuerst 200 weg, dann 70, dann 5.',
    'num.add-sub-1000.summary.count-up':
      'Ergänzen: Liegen die Zahlen nahe beieinander, zählst du von der kleineren Zahl hoch. Von 587 bis 600 sind es 13, bis 612 noch 12: {eq}',
    'num.add-sub-1000.summary.estimate':
      'Überschlage zuerst: 368 ist etwa 370, 275 ist etwa 280. Das Ergebnis muss nahe bei 650 liegen.',
    'num.add-sub-1000.summary.word.path': 'Rechenweg',
    'num.add-sub-1000.summary.meaning.path':
      'Die Schritte, mit denen du rechnest. Es gibt mehrere gute Rechenwege.',
    'num.add-sub-1000.summary.word.partial': 'Zwischenresultat',
    'num.add-sub-1000.summary.meaning.partial':
      'Ein Ergebnis unterwegs. Du schreibst es auf, bevor du weiterrechnest.',
    'num.add-sub-1000.summary.word.crossing': 'Hunderterübergang',
    'num.add-sub-1000.summary.meaning.crossing':
      'Du rechnest über einen vollen Hunderter hinweg, zum Beispiel von 450 bis 520.',
    'num.add-sub-1000.summary.word.estimate': 'Überschlag',
    'num.add-sub-1000.summary.meaning.estimate':
      'Eine schnelle Rechnung mit runden Zahlen. Sie zeigt, wie gross das Ergebnis etwa ist.',
    'num.add-sub-1000.summary.word.compensate': 'Hilfsaufgabe',
    'num.add-sub-1000.summary.meaning.compensate':
      'Eine leichtere Aufgabe, die du zuerst rechnest. Danach korrigierst du das Ergebnis.',
    'num.add-sub-1000.use.bike.who': 'Beim Velokauf',
    'num.add-sub-1000.use.bike.said':
      'Ein Velo kostet 450 Franken, ein Helm 70 Franken. Reichen 500 Franken? Bis 500 sind es 50, dann noch 20: {eq}. Es fehlen 20 Franken.',
    'num.add-sub-1000.use.camp.who': 'Beim Planen des Klassenlagers',
    'num.add-sub-1000.use.camp.said':
      'Das Lagerhaus kostet 368 Franken, das Essen 275 Franken. Schrittweise: 200 dazu, 70 dazu, 5 dazu. Das Lager kostet {eq} Franken.',
    'num.add-sub-1000.use.baker.who': 'Ein Bäcker-Konditor-Confiseur EFZ',
    'num.add-sub-1000.use.baker.said':
      'Für einen Teig wiegt er zum Beispiel 500 g Mehl, 250 g Butter und 225 g Zucker ab. Zusammen: {eq} g. Mit den Eiern wird es noch mehr.',
    'num.add-sub-1000.use.warehouse.who': 'Eine Logistikerin EFZ',
    'num.add-sub-1000.use.warehouse.said':
      'Im Lager sind 640 Schachteln. 275 gehen hinaus, dann kommt eine Lieferung mit 200 Schachteln. Sie rechnet {first}, dann {second}. Jetzt sind 565 Schachteln im Lager.',
    'num.add-sub-1000.use.electrician.who': 'Eine Elektroinstallateurin EFZ',
    'num.add-sub-1000.use.electrician.said':
      'Auf einer Kabelrolle sind zum Beispiel 500 m Kabel. Zwei Aufträge brauchen 230 m und 140 m. Es bleiben {eq} m. Für einen dritten Auftrag mit 150 m reicht das nicht.',
  },
  'fr-CH': {
    'num.addsub1000.mental.lesson.like': `Avec des centaines entières, tu calcules comme avec des unités${NBSP}: {fact}, donc {eq}. Dans le tableau, seule la position des centaines change. Les dizaines et les unités restent les mêmes.`,
    'num.addsub1000.mental.lesson.through': `Pour {task}, tu passes la centaine. Saute d’abord jusqu’à la centaine entière${NBSP}: {first}. Puis saute le reste${NBSP}: {second}.`,
    'num.addsub1000.mental.lesson.count-tens': `Tu peux aussi compter des dizaines${NBSP}: 450, c’est 45 dizaines, et 70, c’est 7 dizaines. {fact}, donc 52 dizaines. Cela fait 520.`,
    'num.add1000.semi.lesson.stepwise': `Par étapes${NBSP}: commence à 368. Ajoute les 2 centaines, cela donne 568. Puis les 7 dizaines${NBSP}: 638. Puis les 5 unités${NBSP}: 643. Sous chaque saut, écris ce que tu as ajouté. Ensemble, les sauts doivent faire 275.`,
    'num.add1000.semi.lesson.compensate': `Pour {task}, 297 est presque 300. Calcule d’abord avec 300${NBSP}: {first}. Tu as ajouté 3 de trop. Enlève-les${NBSP}: {second}.`,
    'num.sub1000.semi.lesson.take-away': `Pour {task}, commence à 643 et enlève par étapes${NBSP}: d’abord les 2 centaines, cela donne 443. Puis les 7 dizaines${NBSP}: 373. Puis les 5 unités${NBSP}: 368.`,
    'num.sub1000.semi.lesson.count-up': `Quand les nombres sont proches, il vaut mieux compter en avançant. Pour {task}${NBSP}: de 587 à 600, il y a 13. De 600 à 612, il y a 12. Ensemble${NBSP}: {sum}.`,
    'num.add-sub-1000.summary.mental': 'Calcul mental',
    'num.add-sub-1000.summary.like':
      'Avec des centaines entières, tu calcules comme avec des unités.',
    'num.add-sub-1000.summary.through': `Passer la centaine${NBSP}: pour {task}, saute d’abord jusqu’à la centaine entière, puis le reste.`,
    'num.add-sub-1000.summary.add': 'Additionner',
    'num.add-sub-1000.summary.places': `Position par position${NBSP}: additionne séparément les centaines, les dizaines et les unités. Puis additionne les résultats intermédiaires${NBSP}: {eq}`,
    'num.add-sub-1000.summary.stepwise': `Par étapes${NBSP}: ajoute d’abord les centaines, puis les dizaines, puis les unités.`,
    'num.add-sub-1000.summary.compensate': `En arrondissant${NBSP}: 297 est presque 300. Ajoute 300, puis enlève 3.`,
    'num.add-sub-1000.summary.sub': 'Soustraire',
    'num.add-sub-1000.summary.take-away': `Enlever par étapes${NBSP}: pour {task}, enlève d’abord 200, puis 70, puis 5.`,
    'num.add-sub-1000.summary.count-up': `Compléter${NBSP}: quand les nombres sont proches, compte en avançant depuis le plus petit. De 587 à 600, il y a 13, puis encore 12 jusqu’à 612${NBSP}: {eq}`,
    'num.add-sub-1000.summary.estimate': `Estime d’abord${NBSP}: 368, c’est environ 370, et 275, c’est environ 280. Le résultat doit être proche de 650.`,
    'num.add-sub-1000.summary.word.path': 'démarche de calcul',
    'num.add-sub-1000.summary.meaning.path':
      'Les étapes avec lesquelles tu calcules. Il y a plusieurs bonnes démarches.',
    'num.add-sub-1000.summary.word.partial': 'résultat intermédiaire',
    'num.add-sub-1000.summary.meaning.partial':
      'Un résultat en chemin. Tu l’écris avant de continuer à calculer.',
    'num.add-sub-1000.summary.word.crossing': 'passage de la centaine',
    'num.add-sub-1000.summary.meaning.crossing':
      'Tu calcules par-dessus une centaine entière, par exemple de 450 à 520.',
    'num.add-sub-1000.summary.word.estimate': 'estimation',
    'num.add-sub-1000.summary.meaning.estimate':
      'Un calcul rapide avec des nombres ronds. Il montre à peu près la taille du résultat.',
    'num.add-sub-1000.summary.word.compensate': 'arrondir et compenser',
    'num.add-sub-1000.summary.meaning.compensate':
      'Tu fais d’abord un calcul plus facile. Ensuite, tu corriges le résultat.',
    'num.add-sub-1000.use.bike.who': 'En achetant un vélo',
    'num.add-sub-1000.use.bike.said': `Un vélo coûte 450 francs, un casque 70 francs. Est-ce que 500 francs suffisent${NNBSP}? Jusqu’à 500, il y a 50, puis encore 20${NBSP}: {eq}. Il manque 20 francs.`,
    'num.add-sub-1000.use.camp.who': 'En préparant le camp de classe',
    'num.add-sub-1000.use.camp.said': `La maison du camp coûte 368 francs, la nourriture 275 francs. Par étapes${NBSP}: plus 200, plus 70, plus 5. Le camp coûte {eq} francs.`,
    'num.add-sub-1000.use.baker.who': 'Un boulanger-pâtissier-confiseur CFC',
    'num.add-sub-1000.use.baker.said': `Pour une pâte, il pèse par exemple 500 g de farine, 250 g de beurre et 225 g de sucre. Ensemble${NBSP}: {eq} g. Avec les œufs, c’est encore plus.`,
    'num.add-sub-1000.use.warehouse.who': 'Une logisticienne CFC',
    'num.add-sub-1000.use.warehouse.said':
      'Il y a 640 cartons dans l’entrepôt. 275 partent, puis une livraison de 200 cartons arrive. Elle calcule {first}, puis {second}. Maintenant, il y a 565 cartons dans l’entrepôt.',
    'num.add-sub-1000.use.electrician.who': 'Une installatrice-électricienne CFC',
    'num.add-sub-1000.use.electrician.said':
      'Sur une bobine, il y a par exemple 500 m de câble. Deux chantiers utilisent 230 m et 140 m. Il reste {eq} m. Pour un troisième chantier de 150 m, ce n’est pas assez.',
  },
  'it-CH': {
    'num.addsub1000.mental.lesson.like':
      'Con le centinaia intere calcoli come con le unità: {fact}, quindi {eq}. Nella tabella cambia solo la posizione delle centinaia. Le decine e le unità restano uguali.',
    'num.addsub1000.mental.lesson.through':
      'Per {task} passi il centinaio. Prima salta fino al centinaio intero: {first}. Poi salta il resto: {second}.',
    'num.addsub1000.mental.lesson.count-tens':
      'Puoi anche contare le decine: 450 sono 45 decine, 70 sono 7 decine. {fact}, quindi 52 decine. Fa 520.',
    'num.add1000.semi.lesson.stepwise':
      'Per passi: comincia da 368. Aggiungi le 2 centinaia, fa 568. Poi le 7 decine: 638. Poi le 5 unità: 643. Sotto ogni salto scrivi quanto hai aggiunto. Insieme i salti devono fare 275.',
    'num.add1000.semi.lesson.compensate':
      'Per {task}: 297 è quasi 300. Prima calcola con 300: {first}. Hai aggiunto 3 di troppo. Toglili: {second}.',
    'num.sub1000.semi.lesson.take-away':
      'Per {task} comincia da 643 e togli per passi: prima le 2 centinaia, fa 443. Poi le 7 decine: 373. Poi le 5 unità: 368.',
    'num.sub1000.semi.lesson.count-up':
      'Se i numeri sono vicini, conviene contare in avanti. Per {task}: da 587 a 600 ci sono 13. Da 600 a 612 ci sono 12. Insieme: {sum}.',
    'num.add-sub-1000.summary.mental': 'Calcolo mentale',
    'num.add-sub-1000.summary.like': 'Con le centinaia intere calcoli come con le unità.',
    'num.add-sub-1000.summary.through':
      'Passare il centinaio: per {task} salta prima fino al centinaio intero, poi il resto.',
    'num.add-sub-1000.summary.add': 'Addizionare',
    'num.add-sub-1000.summary.places':
      'Posizione per posizione: addiziona separatamente centinaia, decine e unità. Poi addiziona i risultati intermedi: {eq}',
    'num.add-sub-1000.summary.stepwise':
      'Per passi: aggiungi prima le centinaia, poi le decine, poi le unità.',
    'num.add-sub-1000.summary.compensate':
      'Arrotondando: 297 è quasi 300. Aggiungi 300, poi togli 3.',
    'num.add-sub-1000.summary.sub': 'Sottrarre',
    'num.add-sub-1000.summary.take-away':
      'Togliere per passi: per {task} togli prima 200, poi 70, poi 5.',
    'num.add-sub-1000.summary.count-up':
      'Completare: se i numeri sono vicini, conta in avanti dal più piccolo. Da 587 a 600 ci sono 13, poi ancora 12 fino a 612: {eq}',
    'num.add-sub-1000.summary.estimate':
      'Prima fai una stima: 368 è circa 370, 275 è circa 280. Il risultato deve essere vicino a 650.',
    'num.add-sub-1000.summary.word.path': 'procedimento di calcolo',
    'num.add-sub-1000.summary.meaning.path':
      'I passi con cui calcoli. Ci sono diversi procedimenti buoni.',
    'num.add-sub-1000.summary.word.partial': 'risultato intermedio',
    'num.add-sub-1000.summary.meaning.partial':
      'Un risultato a metà strada. Lo scrivi prima di continuare a calcolare.',
    'num.add-sub-1000.summary.word.crossing': 'passaggio del centinaio',
    'num.add-sub-1000.summary.meaning.crossing':
      'Calcoli oltre un centinaio intero, per esempio da 450 a 520.',
    'num.add-sub-1000.summary.word.estimate': 'stima',
    'num.add-sub-1000.summary.meaning.estimate':
      'Un calcolo veloce con numeri tondi. Mostra più o meno quanto è grande il risultato.',
    'num.add-sub-1000.summary.word.compensate': 'arrotondare e compensare',
    'num.add-sub-1000.summary.meaning.compensate':
      'Prima fai un calcolo più facile. Poi correggi il risultato.',
    'num.add-sub-1000.use.bike.who': 'Comprando una bicicletta',
    'num.add-sub-1000.use.bike.said':
      'Una bicicletta costa 450 franchi, un casco 70 franchi. Bastano 500 franchi? Fino a 500 ci sono 50, poi ancora 20: {eq}. Mancano 20 franchi.',
    'num.add-sub-1000.use.camp.who': 'Preparando il campo scolastico',
    'num.add-sub-1000.use.camp.said':
      'La casa del campo costa 368 franchi, il cibo 275 franchi. Per passi: più 200, più 70, più 5. Il campo costa {eq} franchi.',
    'num.add-sub-1000.use.baker.who': 'Un panettiere-pasticciere-confettiere AFC',
    'num.add-sub-1000.use.baker.said':
      'Per un impasto pesa per esempio 500 g di farina, 250 g di burro e 225 g di zucchero. Insieme: {eq} g. Con le uova è ancora di più.',
    'num.add-sub-1000.use.warehouse.who': 'Una logistica AFC',
    'num.add-sub-1000.use.warehouse.said':
      'In magazzino ci sono 640 scatole. Ne escono 275, poi arriva una consegna di 200 scatole. Calcola {first}, poi {second}. Ora in magazzino ci sono 565 scatole.',
    'num.add-sub-1000.use.electrician.who': 'Un’installatrice elettricista AFC',
    'num.add-sub-1000.use.electrician.said':
      'Su una bobina ci sono per esempio 500 m di cavo. Due lavori usano 230 m e 140 m. Restano {eq} m. Per un terzo lavoro di 150 m non basta.',
  },
  en: {
    'num.addsub1000.mental.lesson.like':
      'With whole hundreds you calculate as with ones: {fact}, so {eq}. In the table only the hundreds place changes. The tens and ones stay the same.',
    'num.addsub1000.mental.lesson.through':
      'In {task} you go across the hundred. First jump to the full hundred: {first}. Then jump the rest: {second}.',
    'num.addsub1000.mental.lesson.count-tens':
      'You can also count tens: 450 is 45 tens and 70 is 7 tens. {fact}, so 52 tens. That is 520.',
    'num.add1000.semi.lesson.stepwise':
      'Step by step: start at 368. Add the 2 hundreds, that gives 568. Then the 7 tens: 638. Then the 5 ones: 643. Under each jump, write what you added. Together the jumps must make 275.',
    'num.add1000.semi.lesson.compensate':
      'In {task}, 297 is almost 300. First calculate with 300: {first}. You added 3 too many. Take them away again: {second}.',
    'num.sub1000.semi.lesson.take-away':
      'In {task}, start at 643 and take away step by step: first the 2 hundreds, that gives 443. Then the 7 tens: 373. Then the 5 ones: 368.',
    'num.sub1000.semi.lesson.count-up':
      'When the numbers are close together, counting up is easier. In {task}: from 587 to 600 is 13. From 600 to 612 is 12. Together: {sum}.',
    'num.add-sub-1000.summary.mental': 'Mental calculation',
    'num.add-sub-1000.summary.like': 'With whole hundreds you calculate as with ones.',
    'num.add-sub-1000.summary.through':
      'Across the hundred: in {task}, jump to the full hundred first, then the rest.',
    'num.add-sub-1000.summary.add': 'Adding',
    'num.add-sub-1000.summary.places':
      'Place by place: add the hundreds, the tens and the ones separately. Then add the partial results: {eq}',
    'num.add-sub-1000.summary.stepwise':
      'Step by step: add the hundreds first, then the tens, then the ones.',
    'num.add-sub-1000.summary.compensate':
      'Compensating: 297 is almost 300. Add 300, then take 3 away.',
    'num.add-sub-1000.summary.sub': 'Subtracting',
    'num.add-sub-1000.summary.take-away':
      'Taking away step by step: in {task}, take away 200 first, then 70, then 5.',
    'num.add-sub-1000.summary.count-up':
      'Counting up: when the numbers are close together, count up from the smaller one. From 587 to 600 is 13, then 12 more to 612: {eq}',
    'num.add-sub-1000.summary.estimate':
      'Estimate first: 368 is about 370, 275 is about 280. The result must be close to 650.',
    'num.add-sub-1000.summary.word.path': 'calculation path',
    'num.add-sub-1000.summary.meaning.path':
      'The steps you use to calculate. There are several good paths.',
    'num.add-sub-1000.summary.word.partial': 'partial result',
    'num.add-sub-1000.summary.meaning.partial':
      'A result along the way. You write it down before you go on.',
    'num.add-sub-1000.summary.word.crossing': 'crossing a hundred',
    'num.add-sub-1000.summary.meaning.crossing':
      'You calculate across a full hundred, for example from 450 to 520.',
    'num.add-sub-1000.summary.word.estimate': 'estimate',
    'num.add-sub-1000.summary.meaning.estimate':
      'A quick calculation with round numbers. It shows roughly how big the result is.',
    'num.add-sub-1000.summary.word.compensate': 'compensating',
    'num.add-sub-1000.summary.meaning.compensate':
      'You first do an easier calculation. Then you correct the result.',
    'num.add-sub-1000.use.bike.who': 'Buying a bike',
    'num.add-sub-1000.use.bike.said':
      'A bike costs 450 francs, a helmet 70 francs. Are 500 francs enough? Up to 500 is 50, then 20 more: {eq}. 20 francs are missing.',
    'num.add-sub-1000.use.camp.who': 'Planning the class camp',
    'num.add-sub-1000.use.camp.said':
      'The camp house costs 368 francs, the food 275 francs. Step by step: add 200, add 70, add 5. The camp costs {eq} francs.',
    'num.add-sub-1000.use.baker.who': 'A baker-confectioner (EFZ apprenticeship)',
    'num.add-sub-1000.use.baker.said':
      'For a dough he weighs, for example, 500 g of flour, 250 g of butter and 225 g of sugar. Together: {eq} g. With the eggs it is even more.',
    'num.add-sub-1000.use.warehouse.who': 'A logistics worker (Logistikerin EFZ)',
    'num.add-sub-1000.use.warehouse.said':
      'There are 640 boxes in the warehouse. 275 go out, then a delivery of 200 boxes comes in. She calculates {first}, then {second}. Now there are 565 boxes in the warehouse.',
    'num.add-sub-1000.use.electrician.who': 'An electrician (Elektroinstallateurin EFZ)',
    'num.add-sub-1000.use.electrician.said':
      'A cable drum holds, for example, 500 m of cable. Two jobs use 230 m and 140 m. What is left: {eq} m. That is not enough for a third job of 150 m.',
  },
  rm: {
    'num.addsub1000.mental.lesson.like':
      'Cun tschientainas entiras quintas ti sco cun unitads: {fact}, pia {eq}. En la tabella sa mida mo la posiziun da las tschientainas. Las dieschinas e las unitads restan las medemas.',
    'num.addsub1000.mental.lesson.through':
      'Tar {task} vas ti sur la tschientaina. Siglia l’emprim fin la tschientaina entira: {first}. Lura siglia il rest: {second}.',
    'num.addsub1000.mental.lesson.count-tens':
      'Ti pos er dumbrar dieschinas: 450 èn 45 dieschinas, 70 èn 7 dieschinas. {fact}, pia 52 dieschinas. Quai èn 520.',
    'num.add1000.semi.lesson.stepwise':
      'Pass per pass: cumenza tar 368. Fa plus las 2 tschientainas, quai dat 568. Lura las 7 dieschinas: 638. Lura las 5 unitads: 643. Sut mintga sigl scriva ti quai che ti has fatg plus. Ensemen ston ils sigls dar 275.',
    'num.add1000.semi.lesson.compensate':
      'Tar {task} è 297 quasi 300. Quinta l’emprim cun 300: {first}. Ti has fatg plus 3 memia bler. Prenda els davent: {second}.',
    'num.sub1000.semi.lesson.take-away':
      'Tar {task} cumenza tar 643 e prenda davent pass per pass: l’emprim las 2 tschientainas, quai dat 443. Lura las 7 dieschinas: 373. Lura las 5 unitads: 368.',
    'num.sub1000.semi.lesson.count-up':
      'Sch’ils dumbers èn datiers in da l’auter, èsi pli simpel da dumbrar vinavant. Tar {task}: da 587 fin 600 èn quai 13. Da 600 fin 612 èn quai 12. Ensemen: {sum}.',
    'num.add-sub-1000.summary.mental': 'Quintar a chau',
    'num.add-sub-1000.summary.like': 'Cun tschientainas entiras quintas ti sco cun unitads.',
    'num.add-sub-1000.summary.through':
      'Sur la tschientaina: tar {task} siglia l’emprim fin la tschientaina entira, lura il rest.',
    'num.add-sub-1000.summary.add': 'Addir',
    'num.add-sub-1000.summary.places':
      'Posiziun per posiziun: fa plus separadamain cun las tschientainas, las dieschinas e las unitads. Lura fa plus cun ils resultats intermediars: {eq}',
    'num.add-sub-1000.summary.stepwise':
      'Pass per pass: fa l’emprim plus las tschientainas, lura las dieschinas, lura las unitads.',
    'num.add-sub-1000.summary.compensate':
      'Cun in quint d’agid: 297 è quasi 300. Fa plus 300, lura prenda davent 3.',
    'num.add-sub-1000.summary.sub': 'Subtrahar',
    'num.add-sub-1000.summary.take-away':
      'Prender davent pass per pass: tar {task} prenda l’emprim davent 200, lura 70, lura 5.',
    'num.add-sub-1000.summary.count-up':
      'Cumplettar: sch’ils dumbers èn datiers in da l’auter, dumbra vinavant dal dumber pli pitschen. Da 587 fin 600 èn quai 13, lura anc 12 fin 612: {eq}',
    'num.add-sub-1000.summary.estimate':
      'Stima l’emprim: 368 è var 370, 275 è var 280. Il resultat sto esser datiers da 650.',
    'num.add-sub-1000.summary.word.path': 'via da quint',
    'num.add-sub-1000.summary.meaning.path':
      'Ils pass cun ils quals ti quintas. I dat pliras bunas vias.',
    'num.add-sub-1000.summary.word.partial': 'resultat intermediar',
    'num.add-sub-1000.summary.meaning.partial':
      'In resultat sin via. Ti al scrivas si avant che quintar vinavant.',
    'num.add-sub-1000.summary.word.crossing': 'passagi da la tschientaina',
    'num.add-sub-1000.summary.meaning.crossing':
      'Ti quintas sur ina tschientaina entira, per exempel da 450 fin 520.',
    'num.add-sub-1000.summary.word.estimate': 'stima',
    'num.add-sub-1000.summary.meaning.estimate':
      'In quint svelt cun dumbers radunds. El mussa var quant grond ch’il resultat è.',
    'num.add-sub-1000.summary.word.compensate': 'quint d’agid',
    'num.add-sub-1000.summary.meaning.compensate':
      'In quint pli simpel che ti fas l’emprim. Lura curreghas ti il resultat.',
    'num.add-sub-1000.use.bike.who': 'Cun cumprar in velo',
    'num.add-sub-1000.use.bike.said':
      'In velo custa 450 francs, in elmet 70 francs. Bastan 500 francs? Fin 500 èn quai 50, lura anc 20: {eq}. I mancan 20 francs.',
    'num.add-sub-1000.use.camp.who': 'Cun planisar il lager da classa',
    'num.add-sub-1000.use.camp.said':
      'La chasa dal lager custa 368 francs, il mangiar 275 francs. Pass per pass: plus 200, plus 70, plus 5. Il lager custa {eq} francs.',
    'num.add-sub-1000.use.baker.who': 'In pec-confiseur EFZ',
    'num.add-sub-1000.use.baker.said':
      'Per ina pasta paisa el per exempel 500 g farina, 250 g paintg e 225 g zutger. Ensemen: {eq} g. Cun ils ovs èsi anc dapli.',
    'num.add-sub-1000.use.warehouse.who': 'Ina logistica EFZ',
    'num.add-sub-1000.use.warehouse.said':
      'En il magasin èn 640 scatlas. 275 van ord il magasin, lura arriva ina furniziun da 200 scatlas. Ella quinta {first}, lura {second}. Ussa èn 565 scatlas en il magasin.',
    'num.add-sub-1000.use.electrician.who': 'Ina installatura electricista EFZ',
    'num.add-sub-1000.use.electrician.said':
      'Sin ina bobina èn per exempel 500 m cabel. Duas lavurs dovran 230 m e 140 m. I restan {eq} m. Per ina terza lavur da 150 m na basta quai betg.',
  },
}
