/**
 * Messages of the lessons, the summary and the "Wozu?" cards of
 * num.written-add-sub (theory.md sections 8, 9 and 11). Romansh is
 * AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

const A = 'num.add.written.lesson'
const S = 'num.sub.written.lesson'
const K = 'num.written-add-sub.summary'
const U = 'num.written-add-sub.use'

export const pageMessages: Messages = {
  'de-CH': {
    [`${A}.blocks`]:
      'Lege 368 und 275 mit Hunderterplatten, Zehnerstangen und Einerwürfeln. Beginne bei den Einern: 8 und 5 sind 13 Einerwürfel. Je zehn Einer bündelt man zu einer Zehnerstange. Es bleiben 3 Einer, und 1 Zehner kommt zu den Zehnern.',
    [`${A}.table`]:
      'In der Stellenwerttafel: 6 und 7 Zehner und der gebündelte Zehner sind 14 Zehner. Zehn Zehner bündelt man zu einem Hunderter: 4 Zehner bleiben, 1 Hunderter kommt dazu. Hunderter: 3 und 2 und 1 sind 6. Am Schluss steht in jeder Spalte nur eine Ziffer: 643.',
    [`${A}.columns`]:
      'Schriftlich schreibst du dasselbe kurz auf: die Zahlen stellengerecht untereinander, Einer unter Einer. Den Übertrag schreibst du klein in die nächste Kolonne. Zum Schluss der Überschlag: {est}. 643 passt dazu.',
    [`${S}.ones`]:
      'Für 643 minus 275 ergänzt du von der unteren Zahl zur oberen, Kolonne für Kolonne. Einer: 5 plus wie viel gibt 3? Das geht nicht, also ergänzt du bis 13: 5 plus 8 gibt 13. Schreibe 8. Weil du bis 13 ergänzt hast, notierst du eine kleine 1 in der Zehnerkolonne.',
    [`${S}.rest`]:
      'Zehner: 7 und die kleine 1 sind 8. 8 plus wie viel gibt 4? Das geht nicht, also bis 14: 8 plus 6 gibt 14. Schreibe 6 und notiere wieder eine kleine 1. Hunderter: 2 und die kleine 1 sind 3. 3 plus 3 gibt 6. Schreibe 3. Das Resultat ist 368.',
    [`${S}.why`]:
      'Warum stimmt das? Mit der kleinen 1 machst du beide Zahlen um gleich viel grösser: oben 10 Einer mehr, unten 1 Zehner mehr. Der Unterschied bleibt gleich: {same}. Zur Kontrolle die Probe: {check}.',
    [`${S}.blocks-ones`]:
      'Man kann auch abziehen und entbündeln. 643 sind 6 Hunderter, 4 Zehner und 3 Einer. Davon sollen 275 weg. Einer: 5 wegnehmen geht nicht, es sind nur 3. Tausche eine Zehnerstange gegen 10 Einerwürfel: Jetzt sind es 3 Zehner und 13 Einer. 13 minus 5 gibt 8.',
    [`${S}.blocks-tens`]:
      'Zehner: 7 von 3 wegnehmen geht nicht. Tausche eine Hunderterplatte gegen 10 Zehnerstangen: 5 Hunderter und 13 Zehner. 13 minus 7 gibt 6. Hunderter: 5 minus 2 gibt 3. Es bleiben 368.',
    [`${S}.same-digits`]:
      'Ob du ergänzt oder entbündelst: Das Resultat hat dieselben Ziffern. Die Erklärungen bei den Aufgaben verwenden das Ergänzen. Rechne so, wie du es in der Schule gelernt hast.',

    [`${K}.h-add`]: 'Schriftlich addieren',
    [`${K}.add`]:
      'Schreibe die Zahlen stellengerecht untereinander und rechne von rechts, bei den Einern beginnend. Ist eine Kolonnensumme 10 oder mehr, schreibst du nur die Einerziffer. Den Übertrag schreibst du klein in die nächste Kolonne.',
    [`${K}.add-picture`]: 'Die Überträge stehen klein unter der letzten Zahl.',
    [`${K}.h-sub`]: 'Schriftlich subtrahieren',
    [`${K}.sub`]:
      'Die grössere Zahl kommt oben hin. Ergänze in jeder Kolonne von der unteren Ziffer zur oberen. Geht das nicht, ergänzt du bis zur oberen Ziffer plus 10 und notierst eine kleine 1 in der nächsten Kolonne. Dort zählst du sie zur unteren Ziffer.',
    [`${K}.sub-picture`]:
      'Einer: 5 plus 8 gibt 13. Zehner: 7 und 1 sind 8, 8 plus 6 gibt 14. Hunderter: 2 und 1 sind 3, 3 plus 3 gibt 6.',
    [`${K}.exchange`]:
      'Statt zu ergänzen kannst du auch entbündeln: einen Zehner in 10 Einer tauschen und dann abziehen. Die Ziffern des Resultats sind dieselben.',
    [`${K}.h-check`]: 'Kontrollieren',
    [`${K}.estimate`]:
      'Überschlag: {est}. Das genaue Resultat muss in der Nähe liegen. Liegt es weit weg, fehlt oft ein Übertrag, oder eine Zahl steht nicht stellengerecht.',
    [`${K}.inverse`]:
      'Probe bei der Subtraktion: Resultat plus untere Zahl gibt die obere Zahl. {check}.',
    [`${K}.word.align`]: 'stellengerecht',
    [`${K}.meaning.align`]:
      'Einer unter Einer, Zehner unter Zehner. Die Zahlen stehen rechts bündig untereinander.',
    [`${K}.word.carry`]: 'Übertrag',
    [`${K}.meaning.carry`]:
      'Was über 9 hinausgeht, kommt als kleine Ziffer in die nächste Kolonne: 13 Einer sind 1 Zehner und 3 Einer.',
    [`${K}.word.add-on`]: 'ergänzen',
    [`${K}.meaning.add-on`]: 'Fragen, wie viel noch dazukommt: 5 plus wie viel gibt 13? Es sind 8.',
    [`${K}.word.estimate`]: 'Überschlag',
    [`${K}.meaning.estimate`]:
      'Eine Rechnung mit gerundeten Zahlen. Sie zeigt, wie gross das Resultat etwa ist.',
    [`${K}.word.inverse`]: 'Probe',
    [`${K}.meaning.inverse`]:
      'Die Umkehraufgabe zur Kontrolle: Wer 643 minus 275 gleich 368 gerechnet hat, prüft mit 368 plus 275.',

    [`${U}.camp.who`]: 'Eine Schulklasse',
    [`${U}.camp.said`]:
      'Die Klasse plant das Lager: Haus 1240 Franken, Essen 865 Franken, Reise 486 Franken, Ausflüge 312 Franken. Zusammen: {sum}. In der Klassenkasse sind 3200 Franken, also {rest}: Es bleiben 297 Franken.',
    [`${U}.mountain.who`]: 'Auf einer Wanderung',
    [`${U}.mountain.said`]:
      'Der Säntis ist 2502 m hoch, Rigi Kulm 1798 m. Wie viel höher ist der Säntis? {eq}. Der Säntis ist 704 m höher.',
    [`${U}.till.who`]: 'Detailhandelsfachmann EFZ',
    [`${U}.till.said`]:
      'Am Abend zählt er das Bargeld in der Kasse: 1350 Franken in Noten und 187 Franken in Münzen, {sum}. Der Kassenabschluss zeigt 1552 Franken: {diff}. Es fehlen 15 Franken, und er sucht den Fehler. Die Kasse rechnet selbst, aber zählen und vergleichen muss ein Mensch.',
    [`${U}.pallets.who`]: 'Logistikerin EFZ',
    [`${U}.pallets.said`]:
      'Sie lädt drei Paletten in einen Lieferwagen: 385 kg, 412 kg und 298 kg, zusammen {sum}. Der Wagen darf 1250 kg laden: {rest}. Es sind noch 155 kg frei. Oft rechnet ein Programm; mit einem Überschlag prüft sie, ob die Summe stimmen kann.',
    [`${U}.pallets.third`]: 'Gewicht der dritten Palette',
    [`${U}.pallets.total`]: 'Zusammen',
    [`${U}.pallets.left`]: 'Noch frei',
  },
  'fr-CH': {
    [`${A}.blocks`]: `Pose 368 et 275 avec des plaques de centaines, des barres de dizaines et des cubes d’unités. Commence par les unités${NBSP}: 8 et 5 font 13 cubes. On groupe dix unités en une barre de dizaine. Il reste 3 unités, et 1 dizaine va chez les dizaines.`,
    [`${A}.table`]: `Dans le tableau de numération${NBSP}: 6 et 7 dizaines et la dizaine groupée font 14 dizaines. On groupe dix dizaines en une centaine${NBSP}: 4 dizaines restent, 1 centaine s’ajoute. Centaines${NBSP}: 3 et 2 et 1 font 6. À la fin, chaque colonne n’a qu’un chiffre${NBSP}: 643.`,
    [`${A}.columns`]: `En colonnes, tu écris la même chose en bref${NBSP}: les nombres les uns sous les autres, unités sous unités. La retenue s’écrit en petit dans la colonne suivante. Pour finir, l’estimation${NBSP}: {est}. 643 correspond.`,
    [`${S}.ones`]: `Pour 643 moins 275, tu complètes du nombre du bas vers celui du haut, colonne par colonne. Unités${NBSP}: 5 plus combien donne 3${NNBSP}? Ce n’est pas possible, alors tu complètes jusqu’à 13${NBSP}: 5 plus 8 donne 13. Écris 8. Comme tu as complété jusqu’à 13, tu notes un petit 1 dans la colonne des dizaines.`,
    [`${S}.rest`]: `Dizaines${NBSP}: 7 et le petit 1 font 8. 8 plus combien donne 4${NNBSP}? Ce n’est pas possible, alors jusqu’à 14${NBSP}: 8 plus 6 donne 14. Écris 6 et note de nouveau un petit 1. Centaines${NBSP}: 2 et le petit 1 font 3. 3 plus 3 donne 6. Écris 3. Le résultat est 368.`,
    [`${S}.why`]: `Pourquoi est-ce juste${NNBSP}? Avec le petit 1, tu agrandis les deux nombres de la même quantité${NBSP}: 10 unités de plus en haut, 1 dizaine de plus en bas. La différence ne change pas${NBSP}: {same}. Pour contrôler, la preuve${NBSP}: {check}.`,
    [`${S}.blocks-ones`]: `On peut aussi soustraire en échangeant. 643, ce sont 6 centaines, 4 dizaines et 3 unités. Il faut en enlever 275. Unités${NBSP}: enlever 5, ce n’est pas possible, il n’y en a que 3. Échange une barre de dizaine contre 10 cubes${NBSP}: il y a maintenant 3 dizaines et 13 unités. 13 moins 5 donne 8.`,
    [`${S}.blocks-tens`]: `Dizaines${NBSP}: enlever 7 de 3, ce n’est pas possible. Échange une plaque de centaine contre 10 barres${NBSP}: 5 centaines et 13 dizaines. 13 moins 7 donne 6. Centaines${NBSP}: 5 moins 2 donne 3. Il reste 368.`,
    [`${S}.same-digits`]: `Que tu complètes ou que tu échanges, le résultat a les mêmes chiffres. Les explications des exercices utilisent la méthode par complément. Calcule comme tu l’as appris à l’école.`,

    [`${K}.h-add`]: 'L’addition en colonnes',
    [`${K}.add`]:
      'Écris les nombres les uns sous les autres, unités sous unités, et calcule de droite à gauche, en commençant par les unités. Si une colonne fait 10 ou plus, tu n’écris que le chiffre des unités. La retenue s’écrit en petit dans la colonne suivante.',
    [`${K}.add-picture`]: 'Les retenues sont écrites en petit sous le dernier nombre.',
    [`${K}.h-sub`]: 'La soustraction en colonnes',
    [`${K}.sub`]:
      'Le plus grand nombre va en haut. Dans chaque colonne, complète du chiffre du bas jusqu’à celui du haut. Si ce n’est pas possible, complète jusqu’au chiffre du haut plus 10 et note un petit 1 dans la colonne suivante. Là, tu l’ajoutes au chiffre du bas.',
    [`${K}.sub-picture`]: `Unités${NBSP}: 5 plus 8 donne 13. Dizaines${NBSP}: 7 et 1 font 8, 8 plus 6 donne 14. Centaines${NBSP}: 2 et 1 font 3, 3 plus 3 donne 6.`,
    [`${K}.exchange`]: `Au lieu de compléter, tu peux aussi échanger${NBSP}: une dizaine contre 10 unités, puis soustraire. Le résultat a les mêmes chiffres.`,
    [`${K}.h-check`]: 'Contrôler',
    [`${K}.estimate`]: `Estimation${NBSP}: {est}. Le résultat exact doit être proche. S’il est loin, il manque souvent une retenue, ou un nombre est mal aligné.`,
    [`${K}.inverse`]: `Preuve de la soustraction${NBSP}: le résultat plus le nombre du bas donne le nombre du haut. {check}.`,
    [`${K}.word.align`]: 'aligner unités sous unités',
    [`${K}.meaning.align`]:
      'Unités sous unités, dizaines sous dizaines. Les nombres sont alignés à droite.',
    [`${K}.word.carry`]: 'retenue',
    [`${K}.meaning.carry`]: `Ce qui dépasse 9 passe en petit dans la colonne suivante${NBSP}: 13 unités, c’est 1 dizaine et 3 unités.`,
    [`${K}.word.add-on`]: 'compléter',
    [`${K}.meaning.add-on`]: `Chercher combien il faut ajouter${NBSP}: 5 plus combien donne 13${NNBSP}? Il faut 8.`,
    [`${K}.word.estimate`]: 'estimation',
    [`${K}.meaning.estimate`]:
      'Un calcul avec des nombres arrondis. Il montre l’ordre de grandeur du résultat.',
    [`${K}.word.inverse`]: 'preuve',
    [`${K}.meaning.inverse`]: `Le calcul inverse pour contrôler${NBSP}: après 643 moins 275 égale 368, on vérifie avec 368 plus 275.`,

    [`${U}.camp.who`]: 'Une classe',
    [`${U}.camp.said`]: `La classe prépare son camp${NBSP}: maison 1240 francs, repas 865 francs, voyage 486 francs, excursions 312 francs. En tout${NBSP}: {sum}. La caisse de classe contient 3200 francs, donc {rest}${NBSP}: il reste 297 francs.`,
    [`${U}.mountain.who`]: 'En randonnée',
    [`${U}.mountain.said`]: `Le Säntis mesure 2502 m, le Rigi Kulm 1798 m. De combien le Säntis est-il plus haut${NNBSP}? {eq}. Le Säntis est plus haut de 704 m.`,
    [`${U}.till.who`]: 'Gestionnaire du commerce de détail CFC',
    [`${U}.till.said`]: `Le soir, il compte l’argent de la caisse${NBSP}: 1350 francs en billets et 187 francs en pièces, {sum}. Le décompte de caisse indique 1552 francs${NBSP}: {diff}. Il manque 15 francs, et il cherche l’erreur. La caisse calcule toute seule, mais compter et comparer, c’est le travail d’une personne.`,
    [`${U}.pallets.who`]: 'Logisticienne CFC',
    [`${U}.pallets.said`]: `Elle charge trois palettes dans une camionnette${NBSP}: 385 kg, 412 kg et 298 kg, en tout {sum}. La camionnette peut charger 1250 kg${NBSP}: {rest}. Il reste 155 kg libres. Souvent, un programme fait le calcul${NNBSP}; avec une estimation, elle vérifie si la somme peut être juste.`,
    [`${U}.pallets.third`]: 'Poids de la troisième palette',
    [`${U}.pallets.total`]: 'En tout',
    [`${U}.pallets.left`]: 'Encore libre',
  },
  'it-CH': {
    [`${A}.blocks`]:
      'Rappresenta 368 e 275 con piastre delle centinaia, bastoncini delle decine e cubetti delle unità. Comincia dalle unità: 8 e 5 fanno 13 cubetti. Dieci unità si raggruppano in un bastoncino delle decine. Restano 3 unità, e 1 decina va con le decine.',
    [`${A}.table`]:
      'Nella tabella posizionale: 6 e 7 decine e la decina raggruppata fanno 14 decine. Dieci decine si raggruppano in un centinaio: restano 4 decine, si aggiunge 1 centinaio. Centinaia: 3 e 2 e 1 fanno 6. Alla fine in ogni colonna c’è una sola cifra: 643.',
    [`${A}.columns`]:
      'In colonna scrivi la stessa cosa in breve: i numeri incolonnati, unità sotto unità. Il riporto si scrive piccolo nella colonna successiva. Alla fine la stima: {est}. 643 va bene.',
    [`${S}.ones`]:
      'Per 643 meno 275 completi dal numero di sotto a quello di sopra, una colonna alla volta. Unità: 5 più quanto fa 3? Non si può, quindi completi fino a 13: 5 più 8 fa 13. Scrivi 8. Siccome hai completato fino a 13, annoti un piccolo 1 nella colonna delle decine.',
    [`${S}.rest`]:
      'Decine: 7 e il piccolo 1 fanno 8. 8 più quanto fa 4? Non si può, quindi fino a 14: 8 più 6 fa 14. Scrivi 6 e annota di nuovo un piccolo 1. Centinaia: 2 e il piccolo 1 fanno 3. 3 più 3 fa 6. Scrivi 3. Il risultato è 368.',
    [`${S}.why`]:
      'Perché funziona? Con il piccolo 1 rendi i due numeri più grandi della stessa quantità: sopra 10 unità in più, sotto 1 decina in più. La differenza resta uguale: {same}. Per controllare, la prova: {check}.',
    [`${S}.blocks-ones`]:
      'Si può anche togliere cambiando. 643 sono 6 centinaia, 4 decine e 3 unità. Bisogna togliere 275. Unità: togliere 5 non si può, ce ne sono solo 3. Cambia un bastoncino delle decine con 10 cubetti: ora ci sono 3 decine e 13 unità. 13 meno 5 fa 8.',
    [`${S}.blocks-tens`]:
      'Decine: togliere 7 da 3 non si può. Cambia una piastra delle centinaia con 10 bastoncini: 5 centinaia e 13 decine. 13 meno 7 fa 6. Centinaia: 5 meno 2 fa 3. Restano 368.',
    [`${S}.same-digits`]:
      'Che tu completi o cambi, il risultato ha le stesse cifre. Le spiegazioni degli esercizi usano il completamento. Calcola come hai imparato a scuola.',

    [`${K}.h-add`]: 'Addizione in colonna',
    [`${K}.add`]:
      'Incolonna i numeri, unità sotto unità, e calcola da destra, cominciando dalle unità. Se una colonna fa 10 o più, scrivi solo la cifra delle unità. Il riporto si scrive piccolo nella colonna successiva.',
    [`${K}.add-picture`]: 'I riporti sono scritti piccoli sotto l’ultimo numero.',
    [`${K}.h-sub`]: 'Sottrazione in colonna',
    [`${K}.sub`]:
      'Il numero più grande va sopra. In ogni colonna completa dalla cifra di sotto a quella di sopra. Se non si può, completa fino alla cifra di sopra più 10 e annota un piccolo 1 nella colonna successiva. Lì lo aggiungi alla cifra di sotto.',
    [`${K}.sub-picture`]:
      'Unità: 5 più 8 fa 13. Decine: 7 e 1 fanno 8, 8 più 6 fa 14. Centinaia: 2 e 1 fanno 3, 3 più 3 fa 6.',
    [`${K}.exchange`]:
      'Invece di completare puoi anche cambiare: una decina in 10 unità, e poi togliere. Il risultato ha le stesse cifre.',
    [`${K}.h-check`]: 'Controllare',
    [`${K}.estimate`]:
      'Stima: {est}. Il risultato esatto deve essere vicino. Se è lontano, spesso manca un riporto, o un numero non è incolonnato bene.',
    [`${K}.inverse`]:
      'Prova della sottrazione: il risultato più il numero di sotto dà il numero di sopra. {check}.',
    [`${K}.word.align`]: 'incolonnare',
    [`${K}.meaning.align`]:
      'Unità sotto unità, decine sotto decine. I numeri sono allineati a destra.',
    [`${K}.word.carry`]: 'riporto',
    [`${K}.meaning.carry`]:
      'Ciò che supera 9 va piccolo nella colonna successiva: 13 unità sono 1 decina e 3 unità.',
    [`${K}.word.add-on`]: 'completare',
    [`${K}.meaning.add-on`]: 'Chiedersi quanto manca: 5 più quanto fa 13? Manca 8.',
    [`${K}.word.estimate`]: 'stima',
    [`${K}.meaning.estimate`]:
      'Un calcolo con numeri arrotondati. Mostra più o meno quanto è grande il risultato.',
    [`${K}.word.inverse`]: 'prova',
    [`${K}.meaning.inverse`]:
      'L’operazione inversa per controllare: dopo 643 meno 275 uguale 368 si verifica con 368 più 275.',

    [`${U}.camp.who`]: 'Una classe',
    [`${U}.camp.said`]:
      'La classe prepara il campo scolastico: casa 1240 franchi, pasti 865 franchi, viaggio 486 franchi, gite 312 franchi. In tutto: {sum}. Nella cassa di classe ci sono 3200 franchi, quindi {rest}: restano 297 franchi.',
    [`${U}.mountain.who`]: 'Durante un’escursione',
    [`${U}.mountain.said`]:
      'Il Säntis è alto 2502 m, il Rigi Kulm 1798 m. Di quanto è più alto il Säntis? {eq}. Il Säntis è più alto di 704 m.',
    [`${U}.till.who`]: 'Impiegato del commercio al dettaglio AFC',
    [`${U}.till.said`]:
      'La sera conta i soldi nella cassa: 1350 franchi in banconote e 187 franchi in monete, {sum}. Il conteggio della cassa indica 1552 franchi: {diff}. Mancano 15 franchi, e lui cerca l’errore. La cassa calcola da sola, ma contare e confrontare spetta a una persona.',
    [`${U}.pallets.who`]: 'Logistica AFC',
    [`${U}.pallets.said`]:
      'Carica tre palette in un furgone: 385 kg, 412 kg e 298 kg, in tutto {sum}. Il furgone può caricare 1250 kg: {rest}. Restano liberi 155 kg. Spesso il calcolo lo fa un programma; con una stima lei controlla se la somma può essere giusta.',
    [`${U}.pallets.third`]: 'Peso della terza paletta',
    [`${U}.pallets.total`]: 'In tutto',
    [`${U}.pallets.left`]: 'Ancora libero',
  },
  en: {
    [`${A}.blocks`]:
      'Lay out 368 and 275 with hundred flats, ten rods and unit cubes. Start with the ones: 8 and 5 make 13 cubes. Ten ones are bundled into one ten rod. 3 ones stay, and 1 ten moves to the tens.',
    [`${A}.table`]:
      'In the place value table: 6 and 7 tens and the bundled ten make 14 tens. Ten tens are bundled into one hundred: 4 tens stay, 1 hundred moves on. Hundreds: 3 and 2 and 1 make 6. In the end each column holds only one digit: 643.',
    [`${A}.columns`]:
      'In columns you write the same thing in short: the numbers ones under ones. The carry is written small into the next column. Last, the estimate: {est}. 643 fits.',
    [`${S}.ones`]:
      'For 643 minus 275 you add on from the bottom number to the top one, column by column. Ones: 5 plus what makes 3? That does not work, so you add on up to 13: 5 plus 8 makes 13. Write 8. Because you went up to 13, you note a small 1 in the tens column.',
    [`${S}.rest`]:
      'Tens: 7 and the small 1 make 8. 8 plus what makes 4? That does not work, so up to 14: 8 plus 6 makes 14. Write 6 and again note a small 1. Hundreds: 2 and the small 1 make 3. 3 plus 3 makes 6. Write 3. The result is 368.',
    [`${S}.why`]:
      'Why does this work? With the small 1 you make both numbers larger by the same amount: 10 ones more on top, 1 ten more below. The difference stays the same: {same}. To check, add back: {check}.',
    [`${S}.blocks-ones`]:
      'You can also take away and exchange. 643 is 6 hundreds, 4 tens and 3 ones. Take away 275. Ones: taking away 5 does not work, there are only 3. Exchange one ten rod for 10 cubes: now there are 3 tens and 13 ones. 13 minus 5 makes 8.',
    [`${S}.blocks-tens`]:
      'Tens: taking 7 from 3 does not work. Exchange one hundred flat for 10 rods: 5 hundreds and 13 tens. 13 minus 7 makes 6. Hundreds: 5 minus 2 makes 3. 368 are left.',
    [`${S}.same-digits`]:
      'Whether you add on or exchange, the result has the same digits. The explanations in the exercises use adding on. Work the way you learned at school.',

    [`${K}.h-add`]: 'Column addition',
    [`${K}.add`]:
      'Write the numbers ones under ones and work from the right, starting with the ones. If a column adds up to 10 or more, write only its ones digit. The carry goes small into the next column.',
    [`${K}.add-picture`]: 'The carries are written small below the last number.',
    [`${K}.h-sub`]: 'Column subtraction',
    [`${K}.sub`]:
      'The larger number goes on top. In each column, add on from the bottom digit to the top one. If that does not work, add on to the top digit plus 10 and note a small 1 in the next column. There you add it to the bottom digit.',
    [`${K}.sub-picture`]:
      'Ones: 5 plus 8 makes 13. Tens: 7 and 1 make 8, 8 plus 6 makes 14. Hundreds: 2 and 1 make 3, 3 plus 3 makes 6.',
    [`${K}.exchange`]:
      'Instead of adding on, you can also exchange: one ten for 10 ones, then take away. The result has the same digits.',
    [`${K}.h-check`]: 'Checking',
    [`${K}.estimate`]:
      'Estimate: {est}. The exact result must be close to it. If it is far away, a carry is often missing, or a number is not lined up.',
    [`${K}.inverse`]:
      'Check a subtraction by adding: the result plus the bottom number gives the top number. {check}.',
    [`${K}.word.align`]: 'line up',
    [`${K}.meaning.align`]:
      'Ones under ones, tens under tens. The numbers are aligned on the right.',
    [`${K}.word.carry`]: 'carry',
    [`${K}.meaning.carry`]:
      'What goes beyond 9 moves small into the next column: 13 ones are 1 ten and 3 ones.',
    [`${K}.word.add-on`]: 'add on',
    [`${K}.meaning.add-on`]: 'Ask how much is still needed: 5 plus what makes 13? It is 8.',
    [`${K}.word.estimate`]: 'estimate',
    [`${K}.meaning.estimate`]:
      'A calculation with rounded numbers. It shows roughly how large the result is.',
    [`${K}.word.inverse`]: 'inverse check',
    [`${K}.meaning.inverse`]:
      'The opposite calculation as a check: after 643 minus 275 equals 368, you check with 368 plus 275.',

    [`${U}.camp.who`]: 'A school class',
    [`${U}.camp.said`]:
      'The class plans its camp: house 1240 francs, food 865 francs, travel 486 francs, outings 312 francs. Together: {sum}. The class fund holds 3200 francs, so {rest}: 297 francs are left.',
    [`${U}.mountain.who`]: 'On a hike',
    [`${U}.mountain.said`]:
      'The Säntis is 2502 m high, Rigi Kulm 1798 m. How much higher is the Säntis? {eq}. The Säntis is 704 m higher.',
    [`${U}.till.who`]: 'Retail specialist (EFZ)',
    [`${U}.till.said`]:
      'In the evening he counts the cash in the till: 1350 francs in notes and 187 francs in coins, {sum}. The till report says 1552 francs: {diff}. 15 francs are missing, and he looks for the mistake. The till adds up by itself, but counting and comparing is a person’s job.',
    [`${U}.pallets.who`]: 'Logistics worker (Logistikerin EFZ)',
    [`${U}.pallets.said`]:
      'She loads three pallets into a van: 385 kg, 412 kg and 298 kg, together {sum}. The van may carry 1250 kg: {rest}. 155 kg are still free. Often a program does the sum; with an estimate she checks whether it can be right.',
    [`${U}.pallets.third`]: 'Weight of the third pallet',
    [`${U}.pallets.total`]: 'Together',
    [`${U}.pallets.left`]: 'Still free',
  },
  rm: {
    [`${A}.blocks`]:
      'Metta 368 e 275 cun plattas da tschient, bastunets da diesch e cubets d’unitads. Cumenza cun las unitads: 8 e 5 fan 13 cubets. Diesch unitads fasch ins ad in bastunet da diesch. I restan 3 unitads, ed 1 diescher va tar ils dieschers.',
    [`${A}.table`]:
      'En la tabella da posiziuns: 6 e 7 dieschers ed il diescher fasschà fan 14 dieschers. Diesch dieschers fasch ins ad in tschientaner: i restan 4 dieschers, 1 tschientaner vegn tiers. Tschientaners: 3 e 2 ed 1 fan 6. A la fin stat en mintga colonna mo ina cifra: 643.',
    [`${A}.columns`]:
      'En scrit scrivas ti il medem curt: ils dumbers in sut l’auter, unitad sut unitad. Il transport scriva ins pitschen en la proxima colonna. A la fin la stima: {est}. 643 va bain.',
    [`${S}.ones`]:
      'Per 643 minus 275 cumplettas ti dal dumber sut al dumber survart, colonna per colonna. Unitads: 5 plus quant dat 3? Quai na va betg, pia cumplettas ti fin 13: 5 plus 8 dat 13. Scriva 8. Perquai che ti has cumplettà fin 13, notas ti in pitschen 1 en la colonna dals dieschers.',
    [`${S}.rest`]:
      'Dieschers: 7 ed il pitschen 1 fan 8. 8 plus quant dat 4? Quai na va betg, pia fin 14: 8 plus 6 dat 14. Scriva 6 e nota puspè in pitschen 1. Tschientaners: 2 ed il pitschen 1 fan 3. 3 plus 3 dat 6. Scriva 3. Il resultat è 368.',
    [`${S}.why`]:
      'Pertge funcziuna quai? Cun il pitschen 1 fas ti omadus dumbers pli gronds per la medema quantitad: survart 10 unitads dapli, sut 1 diescher dapli. La differenza resta la medema: {same}. Per controllar, la cumprova: {check}.',
    [`${S}.blocks-ones`]:
      'Ins po er subtrahar cun barattar. 643 èn 6 tschientaners, 4 dieschers e 3 unitads. Da quai ston 275 davent. Unitads: prender davent 5 na va betg, i dat mo 3. Baratta in bastunet da diesch cunter 10 cubets: ussa èn quai 3 dieschers e 13 unitads. 13 minus 5 dat 8.',
    [`${S}.blocks-tens`]:
      'Dieschers: prender 7 davent da 3 na va betg. Baratta ina platta da tschient cunter 10 bastunets: 5 tschientaners e 13 dieschers. 13 minus 7 dat 6. Tschientaners: 5 minus 2 dat 3. I restan 368.',
    [`${S}.same-digits`]:
      'Sche ti cumplettas u barattas, il resultat ha las medemas cifras. Las explicaziuns tar las incumbensas dovran il cumplettar. Quinta uschia sco che ti has emprendì en scola.',

    [`${K}.h-add`]: 'Adiziun en scrit',
    [`${K}.add`]:
      'Scriva ils dumbers in sut l’auter, unitad sut unitad, e quinta da dretga, cumenzond cun las unitads. Sch’ina colonna dat 10 u dapli, scrivas ti mo la cifra da las unitads. Il transport scrivas ti pitschen en la proxima colonna.',
    [`${K}.add-picture`]: 'Ils transports stattan pitschens sut l’ultim dumber.',
    [`${K}.h-sub`]: 'Subtracziun en scrit',
    [`${K}.sub`]:
      'Il dumber pli grond vegn survart. En mintga colonna cumpletta da la cifra sut a la cifra survart. Sche quai na va betg, cumpletta fin a la cifra survart plus 10 e nota in pitschen 1 en la proxima colonna. Là al dumbras ti tiers a la cifra sut.',
    [`${K}.sub-picture`]:
      'Unitads: 5 plus 8 dat 13. Dieschers: 7 ed 1 fan 8, 8 plus 6 dat 14. Tschientaners: 2 ed 1 fan 3, 3 plus 3 dat 6.',
    [`${K}.exchange`]:
      'Empè da cumplettar pos ti er barattar: in diescher cunter 10 unitads, e lura subtrahar. Il resultat ha las medemas cifras.',
    [`${K}.h-check`]: 'Controllar',
    [`${K}.estimate`]:
      'Stima: {est}. Il resultat exact sto esser datiers. Sch’el è lunsch davent, manca savens in transport, u in dumber n’è betg scrit dretg in sut l’auter.',
    [`${K}.inverse`]:
      'Cumprova da la subtracziun: il resultat plus il dumber sut dat il dumber survart. {check}.',
    [`${K}.word.align`]: 'scriver unitad sut unitad',
    [`${K}.meaning.align`]:
      'Unitads sut unitads, dieschers sut dieschers. Ils dumbers èn alliniads a dretga.',
    [`${K}.word.carry`]: 'transport',
    [`${K}.meaning.carry`]:
      'Quai che va sur 9 ora vegn pitschen en la proxima colonna: 13 unitads èn 1 diescher e 3 unitads.',
    [`${K}.word.add-on`]: 'cumplettar',
    [`${K}.meaning.add-on`]: 'Dumandar quant che manca anc: 5 plus quant dat 13? I èn 8.',
    [`${K}.word.estimate`]: 'stima',
    [`${K}.meaning.estimate`]:
      'In quint cun dumbers arrundads. El mussa circa quant grond ch’il resultat è.',
    [`${K}.word.inverse`]: 'cumprova',
    [`${K}.meaning.inverse`]:
      'Il quint invers per controllar: suenter 643 minus 275 fa 368 controllescha ins cun 368 plus 275.',

    [`${U}.camp.who`]: 'Ina classa',
    [`${U}.camp.said`]:
      'La classa planisescha il lager: chasa 1240 francs, mangiar 865 francs, viadi 486 francs, excursiuns 312 francs. Ensemen: {sum}. En la cassa da la classa èn 3200 francs, pia {rest}: i restan 297 francs.',
    [`${U}.mountain.who`]: 'Sin ina viandada',
    [`${U}.mountain.said`]:
      'Il Säntis è 2502 m aut, il Rigi Kulm 1798 m. Quant pli aut è il Säntis? {eq}. Il Säntis è 704 m pli aut.',
    [`${U}.till.who`]: 'Spezialist da commerzi en detagl EFZ',
    [`${U}.till.said`]:
      'La saira dumbra el ils daners en la cassa: 1350 francs en bancnotas e 187 francs en munaidas, {sum}. Il quint final da la cassa mussa 1552 francs: {diff}. I mancan 15 francs, ed el tschertga il sbagl. La cassa quinta sezza, ma dumbrar e cumparegliar sto in uman.',
    [`${U}.pallets.who`]: 'Logistica EFZ',
    [`${U}.pallets.said`]:
      'Ella chargia trais palettas en in furgun: 385 kg, 412 kg e 298 kg, ensemen {sum}. Il furgun dastga chargiar 1250 kg: {rest}. I èn anc 155 kg libers. Savens fa in program il quint; cun ina stima controllescha ella, sche la summa po esser endretg.',
    [`${U}.pallets.third`]: 'Paisa da la terza paletta',
    [`${U}.pallets.total`]: 'Ensemen',
    [`${U}.pallets.left`]: 'Anc liber',
  },
}
