/** Messages of the summary and the "Wozu?" cards of num.add-sub-20. Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const summaryMessages: Messages = {
  'de-CH': {
    'num.add-sub-20.summary.to-ten': 'Plus und minus bis 10',
    'num.add-sub-20.summary.doubles': 'Verdoppeln und halbieren',
    'num.add-sub-20.summary.double-half':
      'Verdoppeln: {double}. Halbieren: Die Hälfte von 14 ist 7.',
    'num.add-sub-20.summary.second-ten': 'Im zweiten Zehner',
    'num.add-sub-20.summary.ten-stays': 'Der Zehner bleibt. Die Einer rechnest du wie bis 10.',
    'num.add-sub-20.summary.cross': 'Über den Zehner',
    'num.add-sub-20.summary.fill-ten': 'Plus: Fülle zuerst den Zehner. {first}, dann {second}.',
    'num.add-sub-20.summary.down-ten':
      'Minus: Rechne zuerst bis zum Zehner. {first}, dann {second}.',
    'num.add-sub-20.summary.missing': 'Fehlende Zahlen',
    'num.add-sub-20.summary.inverse':
      'Plus und Minus gehören zusammen. So prüfst du eine Minusaufgabe.',
    'num.add-sub-20.summary.word.cross': 'Zehnerübergang',
    'num.add-sub-20.summary.meaning.cross':
      'Das Ergebnis geht über 10. Zuerst wird der Zehner voll.',
    'num.add-sub-20.summary.word.swap': 'Tauschaufgabe',
    'num.add-sub-20.summary.meaning.swap':
      'Die Zahlen tauschen den Platz, das Ergebnis bleibt gleich: {eq}.',
    'num.add-sub-20.summary.word.inverse': 'Umkehraufgabe',
    'num.add-sub-20.summary.meaning.inverse': 'Minus macht Plus rückgängig: {minus}, denn {plus}.',
    'num.add-sub-20.summary.word.half': 'das Doppelte, die Hälfte',
    'num.add-sub-20.summary.meaning.half': 'Das Doppelte von 7 ist 14. Die Hälfte von 14 ist 7.',

    'num.add-sub-20.use.chilbi.who': 'Ein Kind an der Chilbi',
    'num.add-sub-20.use.chilbi.said':
      'Es hat eine 10-Franken-Note. Eine Fahrt auf dem Karussell kostet 6 Franken. Dann bleiben 4 Franken: {eq}.',
    'num.add-sub-20.use.dice.who': 'Kinder beim Brettspiel',
    'num.add-sub-20.use.dice.said':
      'Die zwei Würfel zeigen 6 und 5. Die Spielfigur zieht {eq} Felder weit.',
    'num.add-sub-20.use.sharing.who': 'Zwei Geschwister',
    'num.add-sub-20.use.sharing.said':
      'Sie teilen 14 Guetzli gerecht. Jedes bekommt die Hälfte: 7 Guetzli, denn {eq}.',
    'num.add-sub-20.use.change.who': 'Eine Detailhandelsfachfrau EFZ',
    'num.add-sub-20.use.change.said':
      'Eine Kundin zahlt 13 Franken mit einer 20-Franken-Note. Die Verkäuferin zählt vom Preis aus weiter: 13, 15, 20. Das Rückgeld ist 7 Franken: {eq}.',
    'num.add-sub-20.use.change.price': 'Preis',
    'num.add-sub-20.use.change.back': 'Rückgeld',
    'num.add-sub-20.use.bakery.who': 'Ein Bäcker-Konditor-Confiseur EFZ',
    'num.add-sub-20.use.bakery.said':
      'Auf dieses Blech passen 20 Gipfeli, zwei Reihen zu 10. 13 liegen schon darauf. Wie viele haben noch Platz? {eq}',
  },
  'fr-CH': {
    'num.add-sub-20.summary.to-ten': 'Plus et moins jusqu’à 10',
    'num.add-sub-20.summary.doubles': 'Doubles et moitiés',
    'num.add-sub-20.summary.double-half': `Doubler${NBSP}: {double}. Prendre la moitié${NBSP}: la moitié de 14 est 7.`,
    'num.add-sub-20.summary.second-ten': 'Dans la deuxième dizaine',
    'num.add-sub-20.summary.ten-stays':
      'La dizaine reste. Les unités se calculent comme jusqu’à 10.',
    'num.add-sub-20.summary.cross': 'Passage de la dizaine',
    'num.add-sub-20.summary.fill-ten': `Plus${NBSP}: complète d’abord la dizaine. {first}, puis {second}.`,
    'num.add-sub-20.summary.down-ten': `Moins${NBSP}: calcule d’abord jusqu’à la dizaine. {first}, puis {second}.`,
    'num.add-sub-20.summary.missing': 'Nombres manquants',
    'num.add-sub-20.summary.inverse':
      'Plus et moins vont ensemble. C’est ainsi que tu vérifies une soustraction.',
    'num.add-sub-20.summary.word.cross': 'Passage de la dizaine',
    'num.add-sub-20.summary.meaning.cross':
      'Le résultat dépasse 10. On complète d’abord la dizaine.',
    'num.add-sub-20.summary.word.swap': 'Échanger les termes',
    'num.add-sub-20.summary.meaning.swap': `Les nombres changent de place, le résultat reste le même${NBSP}: {eq}.`,
    'num.add-sub-20.summary.word.inverse': 'Calcul inverse',
    'num.add-sub-20.summary.meaning.inverse': `Moins défait plus${NBSP}: {minus}, car {plus}.`,
    'num.add-sub-20.summary.word.half': 'le double, la moitié',
    'num.add-sub-20.summary.meaning.half': 'Le double de 7 est 14. La moitié de 14 est 7.',

    'num.add-sub-20.use.chilbi.who': 'Un enfant à la foire',
    'num.add-sub-20.use.chilbi.said': `Il a un billet de 10 francs. Un tour de carrousel coûte 6 francs. Il lui reste 4 francs${NBSP}: {eq}.`,
    'num.add-sub-20.use.dice.who': 'Des enfants qui jouent à un jeu de plateau',
    'num.add-sub-20.use.dice.said': 'Les deux dés montrent 6 et 5. Le pion avance de {eq} cases.',
    'num.add-sub-20.use.sharing.who': 'Deux frères et sœurs',
    'num.add-sub-20.use.sharing.said': `Ils partagent 14 biscuits équitablement. Chacun reçoit la moitié${NBSP}: 7 biscuits, car {eq}.`,
    'num.add-sub-20.use.change.who': 'Une gestionnaire du commerce de détail CFC',
    'num.add-sub-20.use.change.said': `Une cliente paie 13 francs avec un billet de 20 francs. La vendeuse compte à partir du prix${NBSP}: 13, 15, 20. Elle rend 7 francs${NBSP}: {eq}.`,
    'num.add-sub-20.use.change.price': 'Prix',
    'num.add-sub-20.use.change.back': 'Monnaie rendue',
    'num.add-sub-20.use.bakery.who': 'Un boulanger-pâtissier-confiseur CFC',
    'num.add-sub-20.use.bakery.said': `Sur cette plaque, il y a de la place pour 20 croissants, deux rangées de 10. Il y en a déjà 13. Combien de places reste-t-il${NNBSP}? {eq}`,
  },
  'it-CH': {
    'num.add-sub-20.summary.to-ten': 'Più e meno fino a 10',
    'num.add-sub-20.summary.doubles': 'Doppi e metà',
    'num.add-sub-20.summary.double-half': 'Raddoppiare: {double}. Dimezzare: la metà di 14 è 7.',
    'num.add-sub-20.summary.second-ten': 'Nella seconda decina',
    'num.add-sub-20.summary.ten-stays': 'La decina resta. Le unità si calcolano come fino a 10.',
    'num.add-sub-20.summary.cross': 'Passaggio della decina',
    'num.add-sub-20.summary.fill-ten': 'Più: prima completa la decina. {first}, poi {second}.',
    'num.add-sub-20.summary.down-ten':
      'Meno: prima calcola fino alla decina. {first}, poi {second}.',
    'num.add-sub-20.summary.missing': 'Numeri mancanti',
    'num.add-sub-20.summary.inverse': 'Più e meno vanno insieme. Così controlli una sottrazione.',
    'num.add-sub-20.summary.word.cross': 'Passaggio della decina',
    'num.add-sub-20.summary.meaning.cross': 'Il risultato supera 10. Prima si completa la decina.',
    'num.add-sub-20.summary.word.swap': 'Scambiare gli addendi',
    'num.add-sub-20.summary.meaning.swap':
      'I numeri cambiano posto, il risultato resta uguale: {eq}.',
    'num.add-sub-20.summary.word.inverse': 'Operazione inversa',
    'num.add-sub-20.summary.meaning.inverse': 'Il meno annulla il più: {minus}, perché {plus}.',
    'num.add-sub-20.summary.word.half': 'il doppio, la metà',
    'num.add-sub-20.summary.meaning.half': 'Il doppio di 7 è 14. La metà di 14 è 7.',

    'num.add-sub-20.use.chilbi.who': 'Un bambino alla fiera',
    'num.add-sub-20.use.chilbi.said':
      'Ha una banconota da 10 franchi. Un giro sulla giostra costa 6 franchi. Gli restano 4 franchi: {eq}.',
    'num.add-sub-20.use.dice.who': 'Bambini che giocano a un gioco da tavolo',
    'num.add-sub-20.use.dice.said': 'I due dadi mostrano 6 e 5. La pedina avanza di {eq} caselle.',
    'num.add-sub-20.use.sharing.who': 'Due fratelli',
    'num.add-sub-20.use.sharing.said':
      'Dividono 14 biscotti in parti uguali. Ognuno riceve la metà: 7 biscotti, perché {eq}.',
    'num.add-sub-20.use.change.who': 'Un’impiegata del commercio al dettaglio AFC',
    'num.add-sub-20.use.change.said':
      'Una cliente paga 13 franchi con una banconota da 20 franchi. La venditrice conta a partire dal prezzo: 13, 15, 20. Il resto è di 7 franchi: {eq}.',
    'num.add-sub-20.use.change.price': 'Prezzo',
    'num.add-sub-20.use.change.back': 'Resto',
    'num.add-sub-20.use.bakery.who': 'Un panettiere-pasticciere-confettiere AFC',
    'num.add-sub-20.use.bakery.said':
      'Su questa teglia stanno 20 cornetti, due file da 10. Ce ne sono già 13. Quanti posti restano? {eq}',
  },
  en: {
    'num.add-sub-20.summary.to-ten': 'Plus and minus to 10',
    'num.add-sub-20.summary.doubles': 'Doubles and halves',
    'num.add-sub-20.summary.double-half': 'Doubling: {double}. Halving: half of 14 is 7.',
    'num.add-sub-20.summary.second-ten': 'In the second ten',
    'num.add-sub-20.summary.ten-stays': 'The ten stays. Work out the ones as you do up to 10.',
    'num.add-sub-20.summary.cross': 'Crossing ten',
    'num.add-sub-20.summary.fill-ten': 'Plus: make ten first. {first}, then {second}.',
    'num.add-sub-20.summary.down-ten': 'Minus: go down to ten first. {first}, then {second}.',
    'num.add-sub-20.summary.missing': 'Missing numbers',
    'num.add-sub-20.summary.inverse':
      'Plus and minus belong together. This is how you check a subtraction.',
    'num.add-sub-20.summary.word.cross': 'Crossing ten',
    'num.add-sub-20.summary.meaning.cross': 'The result goes past 10. First the ten is made full.',
    'num.add-sub-20.summary.word.swap': 'Swap task',
    'num.add-sub-20.summary.meaning.swap':
      'The numbers change places, the result stays the same: {eq}.',
    'num.add-sub-20.summary.word.inverse': 'Inverse task',
    'num.add-sub-20.summary.meaning.inverse': 'Minus undoes plus: {minus}, because {plus}.',
    'num.add-sub-20.summary.word.half': 'double, half',
    'num.add-sub-20.summary.meaning.half': 'Double 7 is 14. Half of 14 is 7.',

    'num.add-sub-20.use.chilbi.who': 'A child at the village fair',
    'num.add-sub-20.use.chilbi.said':
      'The child has a 10-franc note. A ride on the merry-go-round costs 6 francs. 4 francs are left: {eq}.',
    'num.add-sub-20.use.dice.who': 'Children playing a board game',
    'num.add-sub-20.use.dice.said': 'The two dice show 6 and 5. The piece moves {eq} squares.',
    'num.add-sub-20.use.sharing.who': 'Two siblings',
    'num.add-sub-20.use.sharing.said':
      'They share 14 biscuits fairly. Each gets half: 7 biscuits, because {eq}.',
    'num.add-sub-20.use.change.who': 'A retail specialist (EFZ apprenticeship)',
    'num.add-sub-20.use.change.said':
      'A customer pays 13 francs with a 20-franc note. The shop assistant counts on from the price: 13, 15, 20. The change is 7 francs: {eq}.',
    'num.add-sub-20.use.change.price': 'Price',
    'num.add-sub-20.use.change.back': 'Change',
    'num.add-sub-20.use.bakery.who': 'A baker-confectioner (EFZ apprenticeship)',
    'num.add-sub-20.use.bakery.said':
      'This tray holds 20 croissants, two rows of 10. 13 are already on it. How many more fit? {eq}',
  },
  rm: {
    'num.add-sub-20.summary.to-ten': 'Plus e minus fin 10',
    'num.add-sub-20.summary.doubles': 'Dublar e mesadar',
    'num.add-sub-20.summary.double-half': 'Dublar: {double}. Mesadar: la mesadad da 14 è 7.',
    'num.add-sub-20.summary.second-ten': 'En la segunda diesch',
    'num.add-sub-20.summary.ten-stays': 'La diesch resta. Las unitads quintas ti sco fin 10.',
    'num.add-sub-20.summary.cross': 'Sur la diesch',
    'num.add-sub-20.summary.fill-ten':
      'Plus: Emplenescha l’emprim la diesch. {first}, lura {second}.',
    'num.add-sub-20.summary.down-ten':
      'Minus: Quinta l’emprim fin la diesch. {first}, lura {second}.',
    'num.add-sub-20.summary.missing': 'Dumbers mancants',
    'num.add-sub-20.summary.inverse':
      'Plus e minus tutgan ensemen. Uschia controllas ti in quint minus.',
    'num.add-sub-20.summary.word.cross': 'Passagi da la diesch',
    'num.add-sub-20.summary.meaning.cross':
      'Il resultat va sur 10. L’emprim vegn la diesch emplenida.',
    'num.add-sub-20.summary.word.swap': 'Barattar ils summands',
    'num.add-sub-20.summary.meaning.swap':
      'Ils dumbers baratan la plazza, il resultat resta il medem: {eq}.',
    'num.add-sub-20.summary.word.inverse': 'Operaziun inversa',
    'num.add-sub-20.summary.meaning.inverse': 'Minus fa plus nunfatg: {minus}, perquai che {plus}.',
    'num.add-sub-20.summary.word.half': 'il dubel, la mesadad',
    'num.add-sub-20.summary.meaning.half': 'Il dubel da 7 è 14. La mesadad da 14 è 7.',

    'num.add-sub-20.use.chilbi.who': 'In uffant a la fiera',
    'num.add-sub-20.use.chilbi.said':
      'El ha ina bancnota da 10 francs. Ina giada sin la roda costa 6 francs. I restan 4 francs: {eq}.',
    'num.add-sub-20.use.dice.who': 'Uffants che ggiogan in gieu da maisa',
    'num.add-sub-20.use.dice.said':
      'Ils dus dadis mussan 6 e 5. La figura va {eq} champs vinavant.',
    'num.add-sub-20.use.sharing.who': 'Dus fragliuns',
    'num.add-sub-20.use.sharing.said':
      'Els partan 14 biscuits gistamain. Mintgin survegn la mesadad: 7 biscuits, perquai che {eq}.',
    'num.add-sub-20.use.change.who': 'Ina specialista da commerzi en detagl EFZ',
    'num.add-sub-20.use.change.said':
      'Ina clienta paja 13 francs cun ina bancnota da 20 francs. La vendidra dumbra vinavant dal pretsch: 13, 15, 20. Ella dat enavos 7 francs: {eq}.',
    'num.add-sub-20.use.change.price': 'Pretsch',
    'num.add-sub-20.use.change.back': 'Daners enavos',
    'num.add-sub-20.use.bakery.who': 'In pec-confiseur EFZ',
    'num.add-sub-20.use.bakery.said':
      'Sin quest plat da furn han 20 gipfels plazza, duas retschas da 10. 13 èn gia sin el. Quants han anc plazza? {eq}',
  },
}
