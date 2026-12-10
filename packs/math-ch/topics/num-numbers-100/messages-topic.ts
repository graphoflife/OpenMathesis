/**
 * Summary and "Wozu?" messages of num.numbers-100.
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP } from '@openmathesis/pack-sdk'

export const messages: Messages = {
  'de-CH': {
    'num.numbers-100.summary.tens': 'Zehner und Einer',
    'num.numbers-100.summary.blocks': '3 Stangen und 4 Würfel sind 3 Zehner und 4 Einer: 34.',
    'num.numbers-100.summary.write':
      'Du schreibst zuerst die Zehner, dann die Einer. 34 ist 30 und 4.',
    'num.numbers-100.summary.bundle':
      '10 Einer sind 1 Zehner. 2 Zehner und 14 Einer sind also 3 Zehner und 4 Einer: 34.',
    'num.numbers-100.summary.order': 'Zahlen ordnen',
    'num.numbers-100.summary.chart':
      'Auf der Hundertertafel ist ein Feld nach rechts 1 mehr, eine Zeile nach unten 10 mehr.',
    'num.numbers-100.summary.line':
      'Auf dem Zahlenstrahl findest du zuerst heraus, wie viel ein Sprung ist. Hier ist ein Sprung 10. Die Marke steht bei 70.',
    'num.numbers-100.summary.compare': 'Zahlen vergleichen',
    'num.numbers-100.summary.by-tens':
      'Zähle zuerst die Ziffern. Haben beide Zahlen zwei Ziffern, entscheiden die Zehner. Sind die Zehner gleich, entscheiden die Einer.',
    'num.numbers-100.summary.word.place': 'Zehner und Einer',
    'num.numbers-100.summary.meaning.place': '34 hat 3 Zehner und 4 Einer. Die 3 ist 30 wert.',
    'num.numbers-100.summary.word.neighbour': 'Nachbarzehner',
    'num.numbers-100.summary.meaning.neighbour': '30 und 40 sind die Nachbarzehner von 34.',
    'num.numbers-100.summary.word.reversal': 'Zahlendreher',
    'num.numbers-100.summary.meaning.reversal':
      'Die Ziffern sind vertauscht: 43 statt 34. Das ist eine andere Zahl: {rel}',
    'num.numbers-100.summary.word.chart': 'Hundertertafel',
    'num.numbers-100.summary.meaning.chart':
      'Die Zahlen von 1 bis 100 in zehn Zeilen mit je zehn Zahlen.',

    'num.numbers-100.use.prices.who': 'Beim Einkaufen',
    'num.numbers-100.use.prices.said':
      'Ein Ball kostet 34 Franken, ein Spiel 43 Franken. Die Ziffern sind gleich, aber das Spiel hat 4 Zehner. Es ist teurer.',
    'num.numbers-100.use.pulse.who': 'Ein Fachmann Gesundheit EFZ',
    'num.numbers-100.use.pulse.said':
      'Er misst den Puls einer Patientin: 72 Schläge in einer Minute. Er prüft, ob der Wert zwischen 60 und 100 liegt. 72 liegt dazwischen.',
    'num.numbers-100.use.eggs.who': 'Eine Landwirtin EFZ',
    'num.numbers-100.use.eggs.said':
      'Sie packt Eier für den Hofladen in Schachteln zu 10. 64 Eier geben 6 volle Schachteln und 4 Eier.',
    'num.numbers-100.use.shelf.who': 'Ein Detailhandelsfachmann EFZ',
    'num.numbers-100.use.shelf.said':
      'Am Regal steht 43 Franken, die Kasse zeigt 34 Franken. Er erkennt den Zahlendreher und lässt den Preis korrigieren.',
  },
  'fr-CH': {
    'num.numbers-100.summary.tens': 'Dizaines et unités',
    'num.numbers-100.summary.blocks': `3 barres et 4 cubes, c’est 3 dizaines et 4 unités${NBSP}: 34.`,
    'num.numbers-100.summary.write':
      'Tu écris d’abord les dizaines, puis les unités. 34, c’est 30 et 4.',
    'num.numbers-100.summary.bundle': `10 unités font 1 dizaine. 2 dizaines et 14 unités font donc 3 dizaines et 4 unités${NBSP}: 34.`,
    'num.numbers-100.summary.order': 'Ordonner les nombres',
    'num.numbers-100.summary.chart':
      'Sur le tableau des nombres, une case à droite, c’est 1 de plus, une ligne plus bas, 10 de plus.',
    'num.numbers-100.summary.line':
      'Sur la droite numérique, cherche d’abord combien vaut un saut. Ici, un saut vaut 10. La marque est à 70.',
    'num.numbers-100.summary.compare': 'Comparer les nombres',
    'num.numbers-100.summary.by-tens':
      'Compte d’abord les chiffres. Si les deux nombres ont deux chiffres, les dizaines décident. Si les dizaines sont les mêmes, les unités décident.',
    'num.numbers-100.summary.word.place': 'dizaines et unités',
    'num.numbers-100.summary.meaning.place': '34 a 3 dizaines et 4 unités. Le 3 vaut 30.',
    'num.numbers-100.summary.word.neighbour': 'dizaines voisines',
    'num.numbers-100.summary.meaning.neighbour': '30 et 40 sont les dizaines voisines de 34.',
    'num.numbers-100.summary.word.reversal': 'inversion des chiffres',
    'num.numbers-100.summary.meaning.reversal': `Les chiffres sont échangés${NBSP}: 43 au lieu de 34. C’est un autre nombre${NBSP}: {rel}`,
    'num.numbers-100.summary.word.chart': 'tableau des nombres',
    'num.numbers-100.summary.meaning.chart': 'Les nombres de 1 à 100 en dix lignes de dix nombres.',

    'num.numbers-100.use.prices.who': 'En faisant les courses',
    'num.numbers-100.use.prices.said':
      'Un ballon coûte 34 francs, un jeu 43 francs. Les chiffres sont les mêmes, mais le jeu a 4 dizaines. Il est plus cher.',
    'num.numbers-100.use.pulse.who': 'Un assistant en soins et santé communautaire CFC',
    'num.numbers-100.use.pulse.said': `Il mesure le pouls d’une patiente${NBSP}: 72 battements en une minute. Il vérifie que la valeur est entre 60 et 100. 72 est entre les deux.`,
    'num.numbers-100.use.eggs.who': 'Une agricultrice CFC',
    'num.numbers-100.use.eggs.said':
      'Pour le magasin de la ferme, elle range les œufs dans des boîtes de 10. 64 œufs donnent 6 boîtes pleines et 4 œufs.',
    'num.numbers-100.use.shelf.who': 'Un gestionnaire du commerce de détail CFC',
    'num.numbers-100.use.shelf.said':
      'Sur l’étagère, le prix est de 43 francs, la caisse affiche 34 francs. Il voit l’inversion des chiffres et fait corriger le prix.',
  },
  'it-CH': {
    'num.numbers-100.summary.tens': 'Decine e unità',
    'num.numbers-100.summary.blocks': '3 barrette e 4 cubetti sono 3 decine e 4 unità: 34.',
    'num.numbers-100.summary.write': 'Scrivi prima le decine, poi le unità. 34 è 30 e 4.',
    'num.numbers-100.summary.bundle':
      '10 unità sono 1 decina. Quindi 2 decine e 14 unità sono 3 decine e 4 unità: 34.',
    'num.numbers-100.summary.order': 'Ordinare i numeri',
    'num.numbers-100.summary.chart':
      'Sulla tabella del cento una casella a destra è 1 in più, una riga più giù 10 in più.',
    'num.numbers-100.summary.line':
      'Sulla retta dei numeri scopri prima quanto vale un salto. Qui un salto vale 10. Il segno è a 70.',
    'num.numbers-100.summary.compare': 'Confrontare i numeri',
    'num.numbers-100.summary.by-tens':
      'Conta prima le cifre. Se tutti e due i numeri hanno due cifre, decidono le decine. Se le decine sono uguali, decidono le unità.',
    'num.numbers-100.summary.word.place': 'decine e unità',
    'num.numbers-100.summary.meaning.place': '34 ha 3 decine e 4 unità. Il 3 vale 30.',
    'num.numbers-100.summary.word.neighbour': 'decine vicine',
    'num.numbers-100.summary.meaning.neighbour': '30 e 40 sono le decine vicine di 34.',
    'num.numbers-100.summary.word.reversal': 'inversione delle cifre',
    'num.numbers-100.summary.meaning.reversal':
      'Le cifre sono scambiate: 43 invece di 34. È un altro numero: {rel}',
    'num.numbers-100.summary.word.chart': 'tabella del cento',
    'num.numbers-100.summary.meaning.chart': 'I numeri da 1 a 100 in dieci righe di dieci numeri.',

    'num.numbers-100.use.prices.who': 'Facendo la spesa',
    'num.numbers-100.use.prices.said':
      'Un pallone costa 34 franchi, un gioco 43 franchi. Le cifre sono le stesse, ma il gioco ha 4 decine. È più caro.',
    'num.numbers-100.use.pulse.who': 'Un operatore sociosanitario AFC',
    'num.numbers-100.use.pulse.said':
      'Misura il polso di una paziente: 72 battiti in un minuto. Controlla che il valore sia tra 60 e 100. 72 sta in mezzo.',
    'num.numbers-100.use.eggs.who': 'Un’agricoltrice AFC',
    'num.numbers-100.use.eggs.said':
      'Per il negozio della fattoria mette le uova in scatole da 10. 64 uova fanno 6 scatole piene e 4 uova.',
    'num.numbers-100.use.shelf.who': 'Un impiegato del commercio al dettaglio AFC',
    'num.numbers-100.use.shelf.said':
      'Sullo scaffale il prezzo è 43 franchi, la cassa mostra 34 franchi. Vede le cifre invertite e fa correggere il prezzo.',
  },
  en: {
    'num.numbers-100.summary.tens': 'Tens and ones',
    'num.numbers-100.summary.blocks': '3 rods and 4 cubes are 3 tens and 4 ones: 34.',
    'num.numbers-100.summary.write': 'Write the tens first, then the ones. 34 is 30 and 4.',
    'num.numbers-100.summary.bundle':
      '10 ones are 1 ten. So 2 tens and 14 ones are 3 tens and 4 ones: 34.',
    'num.numbers-100.summary.order': 'Putting numbers in order',
    'num.numbers-100.summary.chart':
      'On the hundred chart, one square to the right is 1 more, one row down is 10 more.',
    'num.numbers-100.summary.line':
      'On the number line, first find out how much one jump is. Here one jump is 10. The mark is at 70.',
    'num.numbers-100.summary.compare': 'Comparing numbers',
    'num.numbers-100.summary.by-tens':
      'Count the digits first. If both numbers have two digits, the tens decide. If the tens are the same, the ones decide.',
    'num.numbers-100.summary.word.place': 'tens and ones',
    'num.numbers-100.summary.meaning.place': '34 has 3 tens and 4 ones. The 3 is worth 30.',
    'num.numbers-100.summary.word.neighbour': 'neighbouring tens',
    'num.numbers-100.summary.meaning.neighbour': '30 and 40 are the neighbouring tens of 34.',
    'num.numbers-100.summary.word.reversal': 'swapped digits',
    'num.numbers-100.summary.meaning.reversal':
      'The digits are swapped: 43 instead of 34. That is a different number: {rel}',
    'num.numbers-100.summary.word.chart': 'hundred chart',
    'num.numbers-100.summary.meaning.chart':
      'The numbers from 1 to 100 in ten rows of ten numbers.',

    'num.numbers-100.use.prices.who': 'Out shopping',
    'num.numbers-100.use.prices.said':
      'A ball costs 34 francs, a game 43 francs. The digits are the same, but the game has 4 tens. It costs more.',
    'num.numbers-100.use.pulse.who': 'A healthcare assistant (Fachmann Gesundheit EFZ)',
    'num.numbers-100.use.pulse.said':
      'He takes a patient’s pulse: 72 beats in one minute. He checks that the value lies between 60 and 100. 72 lies in between.',
    'num.numbers-100.use.eggs.who': 'A farmer (Landwirtin EFZ)',
    'num.numbers-100.use.eggs.said':
      'She packs eggs for the farm shop in boxes of 10. 64 eggs make 6 full boxes and 4 eggs.',
    'num.numbers-100.use.shelf.who': 'A retail specialist (EFZ apprenticeship)',
    'num.numbers-100.use.shelf.said':
      'The shelf says 43 francs, the till shows 34 francs. He spots the swapped digits and has the price corrected.',
  },
  rm: {
    'num.numbers-100.summary.tens': 'Dieschinas ed unitads',
    'num.numbers-100.summary.blocks': '3 stangas e 4 cubets èn 3 dieschinas e 4 unitads: 34.',
    'num.numbers-100.summary.write':
      'Ti scrivas l’emprim las dieschinas, lura las unitads. 34 è 30 e 4.',
    'num.numbers-100.summary.bundle':
      '10 unitads èn 1 dieschina. 2 dieschinas e 14 unitads èn pia 3 dieschinas e 4 unitads: 34.',
    'num.numbers-100.summary.order': 'Ordinar dumbers',
    'num.numbers-100.summary.chart':
      'Sin la tavla da tschient è in champ a dretga 1 dapli, ina lingia engiu 10 dapli.',
    'num.numbers-100.summary.line':
      'Sin la lingia da dumbers tschertgas ti l’emprim quant ch’in sigl vala. Qua vala in sigl 10. Il segn è tar 70.',
    'num.numbers-100.summary.compare': 'Cumparegliar dumbers',
    'num.numbers-100.summary.by-tens':
      'Dumbra l’emprim las cifras. Han omadus dumbers duas cifras, decidan las dieschinas. Èn las dieschinas las medemas, decidan las unitads.',
    'num.numbers-100.summary.word.place': 'dieschinas ed unitads',
    'num.numbers-100.summary.meaning.place': '34 ha 3 dieschinas e 4 unitads. La cifra 3 vala 30.',
    'num.numbers-100.summary.word.neighbour': 'dieschinas vischinas',
    'num.numbers-100.summary.meaning.neighbour': '30 e 40 èn las dieschinas vischinas da 34.',
    'num.numbers-100.summary.word.reversal': 'inversiun da las cifras',
    'num.numbers-100.summary.meaning.reversal':
      'Las cifras èn barattadas: 43 empè da 34. Quai è in auter dumber: {rel}',
    'num.numbers-100.summary.word.chart': 'tavla da tschient',
    'num.numbers-100.summary.meaning.chart':
      'Ils dumbers da 1 fin 100 en diesch lingias cun mintgamai diesch dumbers.',

    'num.numbers-100.use.prices.who': 'Cun far cumpras',
    'num.numbers-100.use.prices.said':
      'Ina balla custa 34 francs, in gieu 43 francs. Las cifras èn las medemas, ma il gieu ha 4 dieschinas. El è pli char.',
    'num.numbers-100.use.pulse.who': 'In spezialist da sanadad EFZ',
    'num.numbers-100.use.pulse.said':
      'El mesira il puls d’ina pazienta: 72 batts en ina minuta. El controllescha, sche la valur è tranter 60 e 100. 72 è tranteren.',
    'num.numbers-100.use.eggs.who': 'Ina pura EFZ',
    'num.numbers-100.use.eggs.said':
      'Ella metta ovs per la butia dal bain puril en stgatlas da 10. 64 ovs dattan 6 stgatlas plainas e 4 ovs.',
    'num.numbers-100.use.shelf.who': 'In specialist da commerzi en detagl EFZ',
    'num.numbers-100.use.shelf.said':
      'Sin la curuna stat 43 francs, la cassa mussa 34 francs. El vesa che las cifras èn barattadas e lascha curreger il pretsch.',
  },
}
