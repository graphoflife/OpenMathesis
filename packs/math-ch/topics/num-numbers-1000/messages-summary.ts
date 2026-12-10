/** Messages of the summary and the uses cards of num.numbers-1000. Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const summaryMessages: Messages = {
  'de-CH': {
    'num.numbers-1000.summary.places': 'Hunderter, Zehner, Einer',
    'num.numbers-1000.summary.blocks':
      '3 Hunderterplatten, 4 Zehnerstangen und 7 Einerwürfel: {eq}',
    'num.numbers-1000.summary.bundle':
      'Zehn Einer sind ein Zehner. Zehn Zehner sind ein Hunderter. Zehn Hunderter sind ein Tausender.',
    'num.numbers-1000.summary.zero': 'Die Null als Platzhalter',
    'num.numbers-1000.summary.empty':
      'Die Zehnerspalte ist leer. In der Zahl steht dort eine 0: 305, nicht 35.',
    'num.numbers-1000.summary.placeholder':
      'Eine leere Stelle bekommt eine 0. Sie hält die anderen Ziffern an ihrem Platz.',
    'num.numbers-1000.summary.listen':
      'Zahlendiktat: Zeichne zuerst drei Stellen, H, Z und E. «Dreihundertsiebenundvierzig» sagt die Einer vor den Zehnern. Schreibe trotzdem zuerst die 4 Zehner, dann die 7 Einer. Eine Stelle, die du nicht hörst, bekommt eine 0.',
    'num.numbers-1000.summary.order': 'Ordnen und vergleichen',
    'num.numbers-1000.summary.line':
      'Am Zahlenstrahl ist ein Strich 100, 10 oder 1 wert. Finde das zuerst heraus. Hier ist ein Strich 10, und 347 liegt zwischen 340 und 350.',
    'num.numbers-1000.summary.roll':
      'Ist eine Stelle voll, wird sie 0, und die Stelle links davon wird um 1 grösser. Nach 399 kommt 400.',
    'num.numbers-1000.summary.compare':
      'Vergleiche von links: zuerst die Hunderter, dann die Zehner, dann die Einer. Eine Zahl mit Hundertern ist grösser als eine Zahl ohne Hunderter.',
    'num.numbers-1000.summary.word.place': 'Stelle',
    'num.numbers-1000.summary.meaning.place':
      'Der Platz einer Ziffer in der Zahl: Hunderter, Zehner oder Einer.',
    'num.numbers-1000.summary.word.table': 'Stellenwerttafel',
    'num.numbers-1000.summary.meaning.table':
      'Eine Tabelle mit den Spalten H, Z und E. Jede Ziffer steht in ihrer Spalte.',
    'num.numbers-1000.summary.word.placeholder': 'Platzhalter',
    'num.numbers-1000.summary.meaning.placeholder':
      'Die 0 in 305. Sie zeigt: Hier gibt es keine Zehner.',
    'num.numbers-1000.summary.word.neighbour': 'Nachbarhunderter',
    'num.numbers-1000.summary.meaning.neighbour':
      'Die zwei Hunderter, zwischen denen eine Zahl liegt: 347 liegt zwischen 300 und 400.',
    'num.numbers-1000.summary.word.thousand': 'Tausender',
    'num.numbers-1000.summary.meaning.thousand':
      'Zehn Hunderter, also 1000. Die erste Zahl mit vier Stellen.',
    'num.numbers-1000.use.book.who': 'Beim Lesen zu Hause',
    'num.numbers-1000.use.book.said':
      'Im Buch steht: «Weiter auf Seite 305.» Seite 350 wäre falsch. Bei 305 gibt es keine Zehner, darum steht in der Mitte eine 0.',
    'num.numbers-1000.use.joiner.who': 'Eine Schreinerin EFZ',
    'num.numbers-1000.use.joiner.said':
      'Auf dem Plan steht 305 mm. Sie liest «dreihundertfünf Millimeter» und sägt das Brett auf 305 mm, nicht auf 350 mm. Pläne sind in Millimetern.',
    'num.numbers-1000.use.hotel.who': 'Ein Hotel-Kommunikationsfachmann EFZ',
    'num.numbers-1000.use.hotel.said':
      'Er schickt einen Gast in Zimmer 305. In vielen Hotels zeigt die erste Ziffer das Stockwerk: 3. Stock, Zimmer 5.',
    'num.numbers-1000.use.warehouse.who': 'Ein Logistiker EFZ',
    'num.numbers-1000.use.warehouse.said':
      'In einem Gang des Lagers haben die Regalplätze die Nummern 300 bis 399. Die Palette kommt auf Platz 347: nach 340 und vor 350.',
  },
  'fr-CH': {
    'num.numbers-1000.summary.places': 'Centaines, dizaines, unités',
    'num.numbers-1000.summary.blocks': `3 plaques de cent, 4 barres de dix et 7 petits cubes${NBSP}: {eq}`,
    'num.numbers-1000.summary.bundle':
      'Dix unités font une dizaine. Dix dizaines font une centaine. Dix centaines font un millier.',
    'num.numbers-1000.summary.zero': 'Le zéro qui marque une place vide',
    'num.numbers-1000.summary.empty': `La colonne des dizaines est vide. Dans le nombre, on y écrit un 0${NBSP}: 305, et pas 35.`,
    'num.numbers-1000.summary.placeholder':
      'Une position vide reçoit un 0. Il garde les autres chiffres à leur place.',
    'num.numbers-1000.summary.listen': `Dictée de nombres${NBSP}: dessine d’abord trois positions, c, d et u. Écris les chiffres dans l’ordre où tu les entends${NBSP}: «${NNBSP}trois cent quarante-sept${NNBSP}» donne 347. Une position que tu n’entends pas reçoit un 0${NBSP}: «${NNBSP}trois cent cinq${NNBSP}» donne 305.`,
    'num.numbers-1000.summary.order': 'Ranger et comparer',
    'num.numbers-1000.summary.line':
      'Sur la droite numérique, un trait vaut 100, 10 ou 1. Cherche cela d’abord. Ici, un trait vaut 10, et 347 est entre 340 et 350.',
    'num.numbers-1000.summary.roll':
      'Quand une position est pleine, elle devient 0, et la position à sa gauche augmente de 1. Après 399 vient 400.',
    'num.numbers-1000.summary.compare': `Compare depuis la gauche${NBSP}: d’abord les centaines, puis les dizaines, puis les unités. Un nombre avec des centaines est plus grand qu’un nombre sans centaines.`,
    'num.numbers-1000.summary.word.place': 'position',
    'num.numbers-1000.summary.meaning.place': `La place d’un chiffre dans le nombre${NBSP}: centaines, dizaines ou unités.`,
    'num.numbers-1000.summary.word.table': 'tableau de numération',
    'num.numbers-1000.summary.meaning.table':
      'Un tableau avec les colonnes c, d et u. Chaque chiffre est dans sa colonne.',
    'num.numbers-1000.summary.word.placeholder': 'zéro qui marque une place vide',
    'num.numbers-1000.summary.meaning.placeholder': `Le 0 de 305. Il montre${NBSP}: ici, il n’y a pas de dizaines.`,
    'num.numbers-1000.summary.word.neighbour': 'centaine voisine',
    'num.numbers-1000.summary.meaning.neighbour': `Les deux centaines entre lesquelles se trouve un nombre${NBSP}: 347 est entre 300 et 400.`,
    'num.numbers-1000.summary.word.thousand': 'millier',
    'num.numbers-1000.summary.meaning.thousand':
      'Dix centaines, donc 1000. Le premier nombre à quatre chiffres.',
    'num.numbers-1000.use.book.who': 'En lisant à la maison',
    'num.numbers-1000.use.book.said': `Le livre dit${NBSP}: «${NNBSP}Suite à la page 305.${NNBSP}» La page 350 serait fausse. 305 n’a pas de dizaines, c’est pourquoi il y a un 0 au milieu.`,
    'num.numbers-1000.use.joiner.who': 'Une ébéniste CFC',
    'num.numbers-1000.use.joiner.said': `Le plan indique 305 mm. Elle lit «${NNBSP}trois cent cinq millimètres${NNBSP}» et scie la planche à 305 mm, pas à 350 mm. Les plans sont en millimètres.`,
    'num.numbers-1000.use.hotel.who': 'Un spécialiste en communication hôtelière CFC',
    'num.numbers-1000.use.hotel.said': `Il envoie un client à la chambre 305. Dans beaucoup d’hôtels, le premier chiffre indique l’étage${NBSP}: 3e étage, chambre 5.`,
    'num.numbers-1000.use.warehouse.who': 'Un logisticien CFC',
    'num.numbers-1000.use.warehouse.said': `Dans une allée de l’entrepôt, les places des étagères portent les numéros 300 à 399. La palette va à la place 347${NBSP}: après 340 et avant 350.`,
  },
  'it-CH': {
    'num.numbers-1000.summary.places': 'Centinaia, decine, unità',
    'num.numbers-1000.summary.blocks': '3 piastre da cento, 4 aste da dieci e 7 cubetti: {eq}',
    'num.numbers-1000.summary.bundle':
      'Dieci unità fanno una decina. Dieci decine fanno un centinaio. Dieci centinaia fanno un migliaio.',
    'num.numbers-1000.summary.zero': 'Lo zero come segnaposto',
    'num.numbers-1000.summary.empty':
      'La colonna delle decine è vuota. Nel numero lì si scrive uno 0: 305, non 35.',
    'num.numbers-1000.summary.placeholder':
      'Una posizione vuota riceve uno 0. Tiene le altre cifre al loro posto.',
    'num.numbers-1000.summary.listen':
      'Dettato di numeri: disegna prima tre posizioni, h, da e u. Scrivi le cifre nell’ordine in cui le senti: «trecentoquarantasette» dà 347. Una posizione che non senti riceve uno 0: «trecentocinque» dà 305.',
    'num.numbers-1000.summary.order': 'Ordinare e confrontare',
    'num.numbers-1000.summary.line':
      'Sulla retta numerica una tacca vale 100, 10 o 1. Scoprilo per prima cosa. Qui una tacca vale 10, e 347 sta tra 340 e 350.',
    'num.numbers-1000.summary.roll':
      'Quando una posizione è piena, diventa 0 e la posizione alla sua sinistra aumenta di 1. Dopo 399 viene 400.',
    'num.numbers-1000.summary.compare':
      'Confronta da sinistra: prima le centinaia, poi le decine, poi le unità. Un numero con le centinaia è più grande di un numero senza centinaia.',
    'num.numbers-1000.summary.word.place': 'posizione',
    'num.numbers-1000.summary.meaning.place':
      'Il posto di una cifra nel numero: centinaia, decine o unità.',
    'num.numbers-1000.summary.word.table': 'tabella dei valori posizionali',
    'num.numbers-1000.summary.meaning.table':
      'Una tabella con le colonne h, da e u. Ogni cifra sta nella sua colonna.',
    'num.numbers-1000.summary.word.placeholder': 'segnaposto',
    'num.numbers-1000.summary.meaning.placeholder': 'Lo 0 in 305. Mostra: qui non ci sono decine.',
    'num.numbers-1000.summary.word.neighbour': 'centinaio vicino',
    'num.numbers-1000.summary.meaning.neighbour':
      'I due centinaia tra cui sta un numero: 347 sta tra 300 e 400.',
    'num.numbers-1000.summary.word.thousand': 'migliaio',
    'num.numbers-1000.summary.meaning.thousand':
      'Dieci centinaia, cioè 1000. Il primo numero con quattro cifre.',
    'num.numbers-1000.use.book.who': 'Leggendo a casa',
    'num.numbers-1000.use.book.said':
      'Il libro dice: «Continua a pagina 305.» Pagina 350 sarebbe sbagliata. 305 non ha decine, per questo in mezzo c’è uno 0.',
    'num.numbers-1000.use.joiner.who': 'Una falegname AFC',
    'num.numbers-1000.use.joiner.said':
      'Sul piano c’è scritto 305 mm. Lei legge «trecentocinque millimetri» e taglia l’asse a 305 mm, non a 350 mm. I piani sono in millimetri.',
    'num.numbers-1000.use.hotel.who': 'Uno specialista in comunicazione alberghiera AFC',
    'num.numbers-1000.use.hotel.said':
      'Manda un ospite nella camera 305. In molti alberghi la prima cifra indica il piano: 3° piano, camera 5.',
    'num.numbers-1000.use.warehouse.who': 'Un logistico AFC',
    'num.numbers-1000.use.warehouse.said':
      'In una corsia del magazzino i posti degli scaffali hanno i numeri da 300 a 399. Il bancale va al posto 347: dopo 340 e prima di 350.',
  },
  en: {
    'num.numbers-1000.summary.places': 'Hundreds, tens, ones',
    'num.numbers-1000.summary.blocks': '3 hundred flats, 4 ten rods and 7 unit cubes: {eq}',
    'num.numbers-1000.summary.bundle':
      'Ten ones make a ten. Ten tens make a hundred. Ten hundreds make a thousand.',
    'num.numbers-1000.summary.zero': 'Zero as a placeholder',
    'num.numbers-1000.summary.empty':
      'The tens column is empty. In the number, a 0 stands there: 305, not 35.',
    'num.numbers-1000.summary.placeholder':
      'An empty place gets a 0. It keeps the other digits in their places.',
    'num.numbers-1000.summary.listen':
      'Number dictation: first draw three places, H, T and O. Write the digits in the order you hear them: “three hundred and forty-seven” is 347. A place you do not hear gets a 0: “three hundred and five” is 305.',
    'num.numbers-1000.summary.order': 'Ordering and comparing',
    'num.numbers-1000.summary.line':
      'On the number line, one tick is worth 100, 10 or 1. Find that out first. Here one tick is 10, and 347 lies between 340 and 350.',
    'num.numbers-1000.summary.roll':
      'When a place is full, it becomes 0 and the place to its left goes up by 1. After 399 comes 400.',
    'num.numbers-1000.summary.compare':
      'Compare from the left: the hundreds first, then the tens, then the ones. A number with hundreds is larger than a number without hundreds.',
    'num.numbers-1000.summary.word.place': 'place',
    'num.numbers-1000.summary.meaning.place':
      'Where a digit stands in the number: hundreds, tens or ones.',
    'num.numbers-1000.summary.word.table': 'place-value table',
    'num.numbers-1000.summary.meaning.table':
      'A table with the columns H, T and O. Each digit stands in its column.',
    'num.numbers-1000.summary.word.placeholder': 'placeholder',
    'num.numbers-1000.summary.meaning.placeholder':
      'The 0 in 305. It shows: there are no tens here.',
    'num.numbers-1000.summary.word.neighbour': 'neighbouring hundred',
    'num.numbers-1000.summary.meaning.neighbour':
      'The two hundreds a number lies between: 347 lies between 300 and 400.',
    'num.numbers-1000.summary.word.thousand': 'thousand',
    'num.numbers-1000.summary.meaning.thousand':
      'Ten hundreds, so 1000. The first number with four digits.',
    'num.numbers-1000.use.book.who': 'Reading at home',
    'num.numbers-1000.use.book.said':
      'The book says: “Continued on page 305.” Page 350 would be wrong. 305 has no tens, so there is a 0 in the middle.',
    'num.numbers-1000.use.joiner.who': 'A cabinet maker (Schreinerin EFZ)',
    'num.numbers-1000.use.joiner.said':
      'The plan says 305 mm. She reads “three hundred and five millimetres” and saws the board to 305 mm, not 350 mm. Plans are in millimetres.',
    'num.numbers-1000.use.hotel.who': 'A hotel receptionist (Hotel-Kommunikationsfachmann EFZ)',
    'num.numbers-1000.use.hotel.said':
      'He sends a guest to room 305. In many hotels the first digit is the floor: 3rd floor, room 5.',
    'num.numbers-1000.use.warehouse.who': 'A logistics worker (Logistiker EFZ)',
    'num.numbers-1000.use.warehouse.said':
      'In one aisle of the warehouse, the shelf places are numbered 300 to 399. The pallet goes to place 347: after 340 and before 350.',
  },
  rm: {
    'num.numbers-1000.summary.places': 'Tschientaners, dieschers, unitads',
    'num.numbers-1000.summary.blocks':
      '3 plattinas da tschient, 4 stangas da diesch e 7 cubins: {eq}',
    'num.numbers-1000.summary.bundle':
      'Diesch unitads fan in diescher. Diesch dieschers fan in tschientaner. Diesch tschientaners fan in miller.',
    'num.numbers-1000.summary.zero': 'La nulla sco tegnaplaz',
    'num.numbers-1000.summary.empty':
      'La colonna dals dieschers è vida. En il dumber stat là ina 0: 305, betg 35.',
    'num.numbers-1000.summary.placeholder':
      'Ina posiziun vida survegn ina 0. Ella tegna las autras cifras en lur plaz.',
    'num.numbers-1000.summary.listen':
      'Dictat da dumbers: Dissegna l’emprim trais posiziuns, T, D ed U. Scriva las cifras en l’urden che ti las audas: «traitschientquarantaset» dat 347. Ina posiziun che ti n’audas betg survegn ina 0: «traitschienttschintg» dat 305.',
    'num.numbers-1000.summary.order': 'Ordinar e cumparegliar',
    'num.numbers-1000.summary.line':
      'Sin la lingia da dumbers vala in stritg 100, 10 u 1. Chatta quai l’emprim. Qua vala in stritg 10, e 347 è tranter 340 e 350.',
    'num.numbers-1000.summary.roll':
      'Sch’ina posiziun è plaina, daventa ella 0, e la posiziun a sanestra daventa 1 pli gronda. Suenter 399 vegn 400.',
    'num.numbers-1000.summary.compare':
      'Cumpara da sanestra: l’emprim ils tschientaners, lura ils dieschers, lura las unitads. In dumber cun tschientaners è pli grond ch’in dumber senza tschientaners.',
    'num.numbers-1000.summary.word.place': 'posiziun',
    'num.numbers-1000.summary.meaning.place':
      'Il plaz d’ina cifra en il dumber: tschientaners, dieschers u unitads.',
    'num.numbers-1000.summary.word.table': 'tabella da las posiziuns',
    'num.numbers-1000.summary.meaning.table':
      'Ina tabella cun las colonnas T, D ed U. Mintga cifra stat en sia colonna.',
    'num.numbers-1000.summary.word.placeholder': 'tegnaplaz',
    'num.numbers-1000.summary.meaning.placeholder':
      'La 0 en 305. Ella mussa: Qua na dat i nagins dieschers.',
    'num.numbers-1000.summary.word.neighbour': 'tschientaner vischin',
    'num.numbers-1000.summary.meaning.neighbour':
      'Ils dus tschientaners, tranter ils quals in dumber è: 347 è tranter 300 e 400.',
    'num.numbers-1000.summary.word.thousand': 'miller',
    'num.numbers-1000.summary.meaning.thousand':
      'Diesch tschientaners, pia 1000. L’emprim dumber cun quatter cifras.',
    'num.numbers-1000.use.book.who': 'Cun leger a chasa',
    'num.numbers-1000.use.book.said':
      'En il cudesch stat: «Vinavant a la pagina 305.» La pagina 350 fiss fallada. 305 n’ha nagins dieschers, perquai stat ina 0 en il mez.',
    'num.numbers-1000.use.joiner.who': 'Ina scrinera EFZ',
    'num.numbers-1000.use.joiner.said':
      'Sin il plan stat 305 mm. Ella legia «traitschienttschintg millimeters» e resgia l’aissa sin 305 mm, betg sin 350 mm. Ils plans èn en millimeters.',
    'num.numbers-1000.use.hotel.who': 'In spezialist da communicaziun d’hotel EFZ',
    'num.numbers-1000.use.hotel.said':
      'El trametta in giast en la stanza 305. En blers hotels mussa l’emprima cifra il plaun: 3. plaun, stanza 5.',
    'num.numbers-1000.use.warehouse.who': 'In logistiker EFZ',
    'num.numbers-1000.use.warehouse.said':
      'En ina via dal magasin han ils plazs da las curunas ils numers 300 fin 399. La paletta va al plaz 347: suenter 340 e avant 350.',
  },
}
