/**
 * Summary and "Wozu?" messages of num.add-sub-100.
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP } from '@openmathesis/pack-sdk'

export const topicMessages: Messages = {
  'de-CH': {
    'num.add-sub-100.summary.tens': 'Mit Zehnern rechnen',
    'num.add-sub-100.summary.analogy':
      'Mit Zehnern rechnest du wie mit Einern: 4 Zehner und 3 Zehner sind 7 Zehner.',
    'num.add-sub-100.summary.add': 'Plus über den Zehner',
    'num.add-sub-100.summary.stepwise':
      'Rechne zuerst plus die Zehner, dann die Einer. Geh dabei über den vollen Zehner: 38, 58, 60, 65. Also {eq}.',
    'num.add-sub-100.summary.bundle':
      '10 Einer bündelst du zu einem neuen Zehner. 8 Einer und 7 Einer sind 1 Zehner und 5 Einer.',
    'num.add-sub-100.summary.sub': 'Minus über den Zehner',
    'num.add-sub-100.summary.sub-steps':
      'Nimm zuerst die Zehner weg, dann die Einer. Geh dabei über den vollen Zehner: 63, 43, 40, 36. Also {eq}.',
    'num.add-sub-100.summary.strategies':
      'Schau zuerst die Zahlen an. Endet eine Zahl auf 8 oder 9, rechne mit dem vollen Zehner und gleiche danach aus. Liegen zwei Zahlen nah beieinander, zähle von der kleineren zur grösseren hoch.',
    'num.add-sub-100.summary.missing': 'Bis 100 ergänzen',
    'num.add-sub-100.summary.fill':
      'Von 38 bis 40 sind es 2, von 40 bis 100 sind es 60. Zusammen sind es 62.',
    'num.add-sub-100.summary.digits':
      'Die Einer ergeben zusammen 10, die Zehner nur 9. Den zehnten Zehner bilden die Einer.',
    'num.add-sub-100.summary.word.crossing': 'Zehnerübergang',
    'num.add-sub-100.summary.meaning.crossing':
      'Beim Rechnen kommst du über einen vollen Zehner, zum Beispiel von 58 auf 65.',
    'num.add-sub-100.summary.word.line': 'Rechenstrich',
    'num.add-sub-100.summary.meaning.line':
      'Eine Linie ohne Striche. Du zeichnest nur die Zahlen und die Sprünge ein.',
    'num.add-sub-100.summary.word.inverse': 'Umkehraufgabe',
    'num.add-sub-100.summary.meaning.inverse':
      'Plus macht Minus rückgängig. Zu {sub} gehört {add}.',
    'num.add-sub-100.summary.word.complete': 'Ergänzen',
    'num.add-sub-100.summary.meaning.complete':
      'Herausfinden, wie viel noch fehlt. Von 38 bis 100 fehlen 62.',

    'num.add-sub-100.use.saving.who': 'Beim Sparen',
    'num.add-sub-100.use.saving.said':
      'Ein Trottinett kostet 80 Franken. Du hast schon 45 Franken gespart. Von 45 bis 50 sind es 5, von 50 bis 80 sind es 30. Es fehlen noch 35 Franken: {eq}.',
    'num.add-sub-100.use.saving.saved': 'Gespart',
    'num.add-sub-100.use.saving.missing': 'Fehlt noch',
    'num.add-sub-100.use.game.who': 'Beim Leiterlispiel',
    'num.add-sub-100.use.game.said':
      'Deine Figur steht auf Feld 72. Das Ziel ist Feld 100. Bis 80 sind es 8 Felder, dann noch 20. Zusammen {eq} Felder.',
    'num.add-sub-100.use.cashier.who': 'Ein Detailhandelsfachmann EFZ',
    'num.add-sub-100.use.cashier.said':
      'Ein Kunde bezahlt 63 Franken mit einer 100-Franken-Note. Der Verkäufer zählt vom Preis aus hoch: 63, 70, 100. Er gibt 37 Franken zurück: {eq}.',
    'num.add-sub-100.use.cashier.price': 'Preis',
    'num.add-sub-100.use.cashier.back': 'Rückgeld',
    'num.add-sub-100.use.batten.who': 'Eine Schreinerin EFZ',
    'num.add-sub-100.use.batten.said':
      'Von einer Latte mit 1 Meter, also 100 Zentimetern, sägt sie ein Stück von 38 Zentimetern ab. Es bleiben 62 Zentimeter, ohne die paar Millimeter für den Sägeschnitt: {eq}.',
    'num.add-sub-100.use.batten.cut': 'Abgesägt',
    'num.add-sub-100.use.batten.left': 'Rest',
  },
  'fr-CH': {
    'num.add-sub-100.summary.tens': 'Calculer avec les dizaines',
    'num.add-sub-100.summary.analogy': `Avec les dizaines, tu calcules comme avec les unités${NBSP}: 4 dizaines et 3 dizaines font 7 dizaines.`,
    'num.add-sub-100.summary.add': 'Plus, en passant la dizaine',
    'num.add-sub-100.summary.stepwise': `Ajoute d’abord les dizaines, puis les unités. Passe par la dizaine entière${NBSP}: 38, 58, 60, 65. Donc {eq}.`,
    'num.add-sub-100.summary.bundle':
      'Tu groupes 10 unités en une nouvelle dizaine. 8 unités et 7 unités font 1 dizaine et 5 unités.',
    'num.add-sub-100.summary.sub': 'Moins, en passant la dizaine',
    'num.add-sub-100.summary.sub-steps': `Enlève d’abord les dizaines, puis les unités. Passe par la dizaine entière${NBSP}: 63, 43, 40, 36. Donc {eq}.`,
    'num.add-sub-100.summary.strategies':
      'Regarde d’abord les nombres. Si un nombre finit par 8 ou 9, calcule avec la dizaine entière, puis corrige. Si deux nombres sont proches, compte du plus petit jusqu’au plus grand.',
    'num.add-sub-100.summary.missing': 'Compléter à 100',
    'num.add-sub-100.summary.fill':
      'De 38 à 40, il y a 2, de 40 à 100, il y a 60. Ensemble, cela fait 62.',
    'num.add-sub-100.summary.digits':
      'Les unités font ensemble 10, les dizaines seulement 9. La dixième dizaine vient des unités.',
    'num.add-sub-100.summary.word.crossing': 'Passage de la dizaine',
    'num.add-sub-100.summary.meaning.crossing':
      'En calculant, tu passes une dizaine entière, par exemple de 58 à 65.',
    'num.add-sub-100.summary.word.line': 'Droite numérique vide',
    'num.add-sub-100.summary.meaning.line':
      'Une ligne sans graduation. Tu y dessines seulement les nombres et les sauts.',
    'num.add-sub-100.summary.word.inverse': 'Calcul inverse',
    'num.add-sub-100.summary.meaning.inverse': 'Le plus annule le moins. {sub} va avec {add}.',
    'num.add-sub-100.summary.word.complete': 'Compléter',
    'num.add-sub-100.summary.meaning.complete':
      'Trouver combien il manque encore. De 38 à 100, il manque 62.',

    'num.add-sub-100.use.saving.who': 'En économisant',
    'num.add-sub-100.use.saving.said': `Une trottinette coûte 80 francs. Tu as déjà économisé 45 francs. De 45 à 50, il y a 5, de 50 à 80, il y a 30. Il manque encore 35 francs${NBSP}: {eq}.`,
    'num.add-sub-100.use.saving.saved': 'Économisé',
    'num.add-sub-100.use.saving.missing': 'Il manque',
    'num.add-sub-100.use.game.who': 'Au jeu des échelles',
    'num.add-sub-100.use.game.said':
      'Ton pion est sur la case 72. L’arrivée est la case 100. Jusqu’à 80, il y a 8 cases, puis encore 20. Ensemble {eq} cases.',
    'num.add-sub-100.use.cashier.who': 'Un gestionnaire du commerce de détail CFC',
    'num.add-sub-100.use.cashier.said': `Un client paie 63 francs avec un billet de 100 francs. Le vendeur compte à partir du prix${NBSP}: 63, 70, 100. Il rend 37 francs${NBSP}: {eq}.`,
    'num.add-sub-100.use.cashier.price': 'Prix',
    'num.add-sub-100.use.cashier.back': 'Monnaie rendue',
    'num.add-sub-100.use.batten.who': 'Une menuisière CFC',
    'num.add-sub-100.use.batten.said': `D’une latte de 1 mètre, donc 100 centimètres, elle scie un morceau de 38 centimètres. Il reste 62 centimètres, sans les quelques millimètres du trait de scie${NBSP}: {eq}.`,
    'num.add-sub-100.use.batten.cut': 'Scié',
    'num.add-sub-100.use.batten.left': 'Reste',
  },
  'it-CH': {
    'num.add-sub-100.summary.tens': 'Calcolare con le decine',
    'num.add-sub-100.summary.analogy':
      'Con le decine calcoli come con le unità: 4 decine e 3 decine fanno 7 decine.',
    'num.add-sub-100.summary.add': 'Più, oltre la decina',
    'num.add-sub-100.summary.stepwise':
      'Aggiungi prima le decine, poi le unità. Passa per la decina intera: 38, 58, 60, 65. Quindi {eq}.',
    'num.add-sub-100.summary.bundle':
      'Raggruppi 10 unità in una nuova decina. 8 unità e 7 unità fanno 1 decina e 5 unità.',
    'num.add-sub-100.summary.sub': 'Meno, oltre la decina',
    'num.add-sub-100.summary.sub-steps':
      'Togli prima le decine, poi le unità. Passa per la decina intera: 63, 43, 40, 36. Quindi {eq}.',
    'num.add-sub-100.summary.strategies':
      'Guarda prima i numeri. Se un numero finisce con 8 o 9, calcola con la decina intera e poi correggi. Se due numeri sono vicini, conta dal più piccolo fino al più grande.',
    'num.add-sub-100.summary.missing': 'Completare a 100',
    'num.add-sub-100.summary.fill': 'Da 38 a 40 ci sono 2, da 40 a 100 ci sono 60. Insieme fa 62.',
    'num.add-sub-100.summary.digits':
      'Le unità insieme fanno 10, le decine solo 9. La decima decina viene dalle unità.',
    'num.add-sub-100.summary.word.crossing': 'Passaggio della decina',
    'num.add-sub-100.summary.meaning.crossing':
      'Calcolando passi una decina intera, per esempio da 58 a 65.',
    'num.add-sub-100.summary.word.line': 'Linea dei numeri vuota',
    'num.add-sub-100.summary.meaning.line':
      'Una linea senza tacche. Ci disegni solo i numeri e i salti.',
    'num.add-sub-100.summary.word.inverse': 'Operazione inversa',
    'num.add-sub-100.summary.meaning.inverse':
      'Il più annulla il meno. Con {sub} va insieme {add}.',
    'num.add-sub-100.summary.word.complete': 'Completare',
    'num.add-sub-100.summary.meaning.complete':
      'Trovare quanto manca ancora. Da 38 a 100 mancano 62.',

    'num.add-sub-100.use.saving.who': 'Risparmiando',
    'num.add-sub-100.use.saving.said':
      'Un monopattino costa 80 franchi. Hai già risparmiato 45 franchi. Da 45 a 50 ci sono 5, da 50 a 80 ci sono 30. Mancano ancora 35 franchi: {eq}.',
    'num.add-sub-100.use.saving.saved': 'Risparmiato',
    'num.add-sub-100.use.saving.missing': 'Manca ancora',
    'num.add-sub-100.use.game.who': 'Al gioco delle scale',
    'num.add-sub-100.use.game.said':
      'La tua pedina è sulla casella 72. L’arrivo è la casella 100. Fino a 80 ci sono 8 caselle, poi ancora 20. Insieme {eq} caselle.',
    'num.add-sub-100.use.cashier.who': 'Un impiegato del commercio al dettaglio AFC',
    'num.add-sub-100.use.cashier.said':
      'Un cliente paga 63 franchi con una banconota da 100 franchi. Il venditore conta a partire dal prezzo: 63, 70, 100. Dà 37 franchi di resto: {eq}.',
    'num.add-sub-100.use.cashier.price': 'Prezzo',
    'num.add-sub-100.use.cashier.back': 'Resto',
    'num.add-sub-100.use.batten.who': 'Una falegname AFC',
    'num.add-sub-100.use.batten.said':
      'Da un listello di 1 metro, cioè 100 centimetri, sega un pezzo di 38 centimetri. Restano 62 centimetri, senza i pochi millimetri del taglio: {eq}.',
    'num.add-sub-100.use.batten.cut': 'Segato',
    'num.add-sub-100.use.batten.left': 'Resto',
  },
  en: {
    'num.add-sub-100.summary.tens': 'Working with tens',
    'num.add-sub-100.summary.analogy':
      'You work with tens just as with ones: 4 tens and 3 tens make 7 tens.',
    'num.add-sub-100.summary.add': 'Plus through the ten',
    'num.add-sub-100.summary.stepwise':
      'Add the tens first, then the ones. Go through the whole ten on the way: 38, 58, 60, 65. So {eq}.',
    'num.add-sub-100.summary.bundle':
      'You bundle 10 ones into a new ten. 8 ones and 7 ones make 1 ten and 5 ones.',
    'num.add-sub-100.summary.sub': 'Minus through the ten',
    'num.add-sub-100.summary.sub-steps':
      'Take away the tens first, then the ones. Go through the whole ten on the way: 63, 43, 40, 36. So {eq}.',
    'num.add-sub-100.summary.strategies':
      'Look at the numbers first. If a number ends in 8 or 9, work with the whole ten and then even it out. If two numbers are close together, count up from the smaller to the larger.',
    'num.add-sub-100.summary.missing': 'Filling up to 100',
    'num.add-sub-100.summary.fill':
      'From 38 to 40 is 2, from 40 to 100 is 60. Together that is 62.',
    'num.add-sub-100.summary.digits':
      'The ones add up to 10, the tens only to 9. The tenth ten comes from the ones.',
    'num.add-sub-100.summary.word.crossing': 'Crossing ten',
    'num.add-sub-100.summary.meaning.crossing':
      'On the way you pass a whole ten, for example from 58 to 65.',
    'num.add-sub-100.summary.word.line': 'Empty number line',
    'num.add-sub-100.summary.meaning.line':
      'A line without ticks. You only draw in the numbers and the jumps.',
    'num.add-sub-100.summary.word.inverse': 'Inverse task',
    'num.add-sub-100.summary.meaning.inverse': 'Plus undoes minus. {sub} goes with {add}.',
    'num.add-sub-100.summary.word.complete': 'Completing',
    'num.add-sub-100.summary.meaning.complete':
      'Finding out how much is still missing. From 38 to 100, 62 are missing.',

    'num.add-sub-100.use.saving.who': 'Saving up',
    'num.add-sub-100.use.saving.said':
      'A scooter costs 80 francs. You have already saved 45 francs. From 45 to 50 is 5, from 50 to 80 is 30. You still need 35 francs: {eq}.',
    'num.add-sub-100.use.saving.saved': 'Saved',
    'num.add-sub-100.use.saving.missing': 'Still missing',
    'num.add-sub-100.use.game.who': 'Playing the ladder game',
    'num.add-sub-100.use.game.said':
      'Your counter is on square 72. The goal is square 100. To 80 is 8 squares, then 20 more. Together {eq} squares.',
    'num.add-sub-100.use.cashier.who': 'A retail specialist (EFZ apprenticeship)',
    'num.add-sub-100.use.cashier.said':
      'A customer pays 63 francs with a 100-franc note. The shop assistant counts up from the price: 63, 70, 100. He gives back 37 francs: {eq}.',
    'num.add-sub-100.use.cashier.price': 'Price',
    'num.add-sub-100.use.cashier.back': 'Change',
    'num.add-sub-100.use.batten.who': 'A joiner (EFZ apprenticeship)',
    'num.add-sub-100.use.batten.said':
      'From a batten 1 metre long, that is 100 centimetres, she saws off a piece of 38 centimetres. 62 centimetres are left, less a few millimetres for the saw cut: {eq}.',
    'num.add-sub-100.use.batten.cut': 'Sawn off',
    'num.add-sub-100.use.batten.left': 'Left',
  },
  rm: {
    'num.add-sub-100.summary.tens': 'Quintar cun dieschinas',
    'num.add-sub-100.summary.analogy':
      'Cun dieschinas quintas ti sco cun unitads: 4 dieschinas e 3 dieschinas fan 7 dieschinas.',
    'num.add-sub-100.summary.add': 'Plus sur la dieschina',
    'num.add-sub-100.summary.stepwise':
      'Quinta l’emprim plus las dieschinas, lura las unitads. Va sur la dieschina entira: 38, 58, 60, 65. Pia {eq}.',
    'num.add-sub-100.summary.bundle':
      'Ti gruppeschas 10 unitads ad ina nova dieschina. 8 unitads e 7 unitads fan 1 dieschina e 5 unitads.',
    'num.add-sub-100.summary.sub': 'Minus sur la dieschina',
    'num.add-sub-100.summary.sub-steps':
      'Prenda l’emprim davent las dieschinas, lura las unitads. Va sur la dieschina entira: 63, 43, 40, 36. Pia {eq}.',
    'num.add-sub-100.summary.strategies':
      'Guarda l’emprim ils dumbers. Sch’in dumber finescha cun 8 u 9, quinta cun la dieschina entira e curregia suenter. Sche dus dumbers èn datiers in da l’auter, dumbra dal pli pitschen fin al pli grond.',
    'num.add-sub-100.summary.missing': 'Cumplettar fin 100',
    'num.add-sub-100.summary.fill':
      'Da 38 fin 40 èn quai 2, da 40 fin 100 èn quai 60. Ensemen èn quai 62.',
    'num.add-sub-100.summary.digits':
      'Las unitads fan ensemen 10, las dieschinas mo 9. La diesavla dieschina vegn da las unitads.',
    'num.add-sub-100.summary.word.crossing': 'Passagi da la diesch',
    'num.add-sub-100.summary.meaning.crossing':
      'Cun quintar passas ti ina dieschina entira, per exempel da 58 sin 65.',
    'num.add-sub-100.summary.word.line': 'Lingia da dumbers vida',
    'num.add-sub-100.summary.meaning.line':
      'Ina lingia senza stritgs. Ti dissegnas mo ils dumbers ed ils sigls.',
    'num.add-sub-100.summary.word.inverse': 'Operaziun inversa',
    'num.add-sub-100.summary.meaning.inverse': 'Plus fa returnar minus. Tar {sub} tutga {add}.',
    'num.add-sub-100.summary.word.complete': 'Cumplettar',
    'num.add-sub-100.summary.meaning.complete':
      'Chattar ora quant che manca anc. Da 38 fin 100 mancan 62.',

    'num.add-sub-100.use.saving.who': 'Cun spargnar',
    'num.add-sub-100.use.saving.said':
      'In trottinet custa 80 francs. Ti has gia spargnà 45 francs. Da 45 fin 50 èn quai 5, da 50 fin 80 èn quai 30. I mancan anc 35 francs: {eq}.',
    'num.add-sub-100.use.saving.saved': 'Spargnà',
    'num.add-sub-100.use.saving.missing': 'Manca anc',
    'num.add-sub-100.use.game.who': 'Tar il gieu da las stgalas',
    'num.add-sub-100.use.game.said':
      'Tia figura stat sin il champ 72. La finamira è il champ 100. Fin 80 èn quai 8 champs, lura anc 20. Ensemen {eq} champs.',
    'num.add-sub-100.use.cashier.who': 'In specialist da commerzi en detagl EFZ',
    'num.add-sub-100.use.cashier.said':
      'In client paja 63 francs cun ina bancnota da 100 francs. Il vendider dumbra vinavant dal pretsch: 63, 70, 100. El dat enavos 37 francs: {eq}.',
    'num.add-sub-100.use.cashier.price': 'Pretsch',
    'num.add-sub-100.use.cashier.back': 'Daners enavos',
    'num.add-sub-100.use.batten.who': 'Ina scrinera EFZ',
    'num.add-sub-100.use.batten.said':
      'D’ina latta dad 1 meter, pia 100 centimeters, resgia ella giu in toc da 38 centimeters. I restan 62 centimeters, senza ils paucs millimeters per il tagl da la resgia: {eq}.',
    'num.add-sub-100.use.batten.cut': 'Resgià giu',
    'num.add-sub-100.use.batten.left': 'Rest',
  },
}
