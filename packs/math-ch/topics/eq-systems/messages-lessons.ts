/**
 * Lesson, summary and "Wozu?" texts of the systems topic (theory.md sections
 * 8, 9 and 11). Romansh is AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const lessonMessages: Messages = {
  'de-CH': {
    'eq.system.lesson.pair':
      'Zur Gleichung {one} passen viele Zahlenpaare: {listOne} Zu {two} passen auch viele: {listTwo} Ein Gleichungssystem verlangt beides zugleich. Nur {pair} steht in beiden Listen: Es ist die Lösung.',
    'eq.system.lesson.baskets':
      'Einkauf I: 3 Gipfeli und 2 Kaffee kosten 15 Fr. Einkauf II: 1 Gipfeli und 2 Kaffee kosten 11 Fr. Die Einkäufe unterscheiden sich nur um 2 Gipfeli, die Preise um 4 Fr. Also kostet ein Gipfeli 2 Fr. Einkauf II sagt dann: 2 Kaffee kosten 9 Fr., einer {coffee} Fr.',
    'eq.system.lesson.subtract':
      'Mit x für den Preis eines Gipfelis und y für den Preis eines Kaffees heisst das: {one} und {two}. Einen Einkauf vom andern abziehen heisst I − II: {diff}. Stehen bei einer Variable gleiche Zahlen, subtrahiere. Stehen Gegenzahlen, addiere.',
    'eq.system.lesson.put-in':
      'Gleichung II sagt: {two}. Wo in Gleichung I {x} steht, darfst du darum {term} schreiben, immer mit Klammer: {eq}. Jetzt hat die Gleichung nur noch y, und die kannst du lösen.',
    'eq.system.lesson.multiply':
      'Stehen bei keiner Variable gleiche Zahlen oder Gegenzahlen, multipliziere zuerst. Aus {two} wird mal 3 {mult}. Jetzt stehen bei y die Gegenzahlen 3 und −3: I + II gibt {sum}. Mache die Probe in den ursprünglichen Gleichungen.',
    'eq.system.summary.heading.system': 'Was ist eine Lösung?',
    'eq.system.summary.system':
      'Zwei Gleichungen mit x und y bilden ein Gleichungssystem. Eine Lösung ist ein Zahlenpaar, das beide Gleichungen erfüllt. Im Paar steht zuerst x, dann y.',
    'eq.system.summary.heading.methods': 'Drei Verfahren',
    'eq.system.summary.substitute':
      'Einsetzen: Ist eine Gleichung nach einer Variable aufgelöst, setze ihren Term in Klammern in die andere Gleichung ein.',
    'eq.system.summary.equate':
      'Gleichsetzen: Sind beide Gleichungen nach derselben Variable aufgelöst (y = 2x − 1 und y = −x + 8), setze die beiden Terme gleich.',
    'eq.system.summary.addition':
      'Addieren: Multipliziere eine oder beide Gleichungen, bis bei einer Variable Gegenzahlen stehen. Dann addiere: Die Variable fällt weg.',
    'eq.system.summary.check':
      'Setze den gefundenen Wert in die einfachere Gleichung ein und berechne die andere Variable. Mache die Probe in beiden ursprünglichen Gleichungen.',
    'eq.system.summary.heading.word': 'Sachaufgaben',
    'eq.system.summary.word':
      'Gib beiden Unbekannten eine Bedeutung: {x} ist die Anzahl Erwachsene, {y} die Anzahl Kinder. Suche im Text zwei Angaben, jede gibt eine Gleichung, zum Beispiel {one} für 45 Personen.',
    'eq.system.summary.word.system': 'Gleichungssystem',
    'eq.system.summary.word.system.meaning': 'Zwei Gleichungen, die zugleich gelten sollen.',
    'eq.system.summary.word.pair': 'Zahlenpaar',
    'eq.system.summary.word.pair.meaning': 'Zwei Zahlen in fester Reihenfolge: zuerst x, dann y.',
    'eq.system.summary.word.substitute': 'Einsetzungsverfahren',
    'eq.system.summary.word.substitute.meaning':
      'Einen Term für eine Variable in die andere Gleichung einsetzen.',
    'eq.system.summary.word.equate': 'Gleichsetzungsverfahren',
    'eq.system.summary.word.equate.meaning': 'Zwei Terme für dieselbe Variable gleichsetzen.',
    'eq.system.summary.word.addition': 'Additionsverfahren',
    'eq.system.summary.word.addition.meaning':
      'Gleichungen so multiplizieren und addieren, dass eine Variable wegfällt.',
    'eq.system.summary.word.eliminate': 'eliminieren',
    'eq.system.summary.word.eliminate.meaning': 'Eine Variable zum Verschwinden bringen.',
    'eq.system.use.francs': 'Fr.',
    'eq.system.use.francs-per-kg': 'Fr. pro kg',
    'eq.system.use.concert.who': 'Kassierin oder Kassier der Klasse',
    'eq.system.use.concert.said':
      'Nach dem Schulkonzert sind 560 Fr. in der Kasse, und 45 Billette wurden verkauft: für Erwachsene zu 18 Fr., für Kinder zu 8 Fr. Mit x Billetten für Erwachsene und y für Kinder gilt {one} und {two}. Daraus folgt: 20 Erwachsene und 25 Kinder.',
    'eq.system.use.concert.adults': 'Erwachsene',
    'eq.system.use.concert.children': 'Kinder',
    'eq.system.use.concert.cash': 'In der Kasse',
    'eq.system.use.coffee.who': 'Detailhandelsfachfrau EFZ oder Detailhandelsfachmann EFZ',
    'eq.system.use.coffee.said':
      'Ein Kaffeegeschäft mischt zwei Sorten zu 24 Fr. und 36 Fr. pro kg zu 12 kg einer Hausmischung für 28 Fr. pro kg. Mit x kg der günstigeren und y kg der teureren Sorte gilt {one} und {two}. Daraus folgt: 8 kg und 4 kg. Die Preise sind Beispiele.',
    'eq.system.use.coffee.cheap': 'Günstigere Sorte in kg',
    'eq.system.use.coffee.dear': 'Teurere Sorte',
    'eq.system.use.coffee.price': 'Preis der Mischung',
    'eq.system.use.lab.who': 'Laborantin EFZ oder Laborant EFZ, Fachrichtung Chemie',
    'eq.system.use.lab.said':
      'Aus einer 5-prozentigen und einer 25-prozentigen Lösung sollen 400 ml einer 10-prozentigen Lösung werden. Mit x ml der schwächeren und y ml der stärkeren Lösung gilt {one} und {two}. Daraus folgt: 300 ml und 100 ml.',
    'eq.system.use.lab.weak': 'Schwächere Lösung in ml',
    'eq.system.use.lab.strong': 'Stärkere Lösung',
    'eq.system.use.lab.strength': 'Gehalt der Mischung',
    'eq.system.use.circuit.who': 'Elektroingenieurin oder Elektroingenieur (FH oder ETH)',
    'eq.system.use.circuit.said':
      'In einer Schaltung mit zwei Maschen geben die Regeln von Kirchhoff für die zwei unbekannten Ströme zwei lineare Gleichungen. Grosse Schaltungen führen zu Systemen mit vielen Gleichungen, die ein Computer löst.',
  },
  'fr-CH': {
    'eq.system.lesson.pair': `Beaucoup de couples vérifient l’équation {one}${NBSP}: {listOne} Beaucoup vérifient aussi {two}${NBSP}: {listTwo} Un système demande les deux à la fois. Seul {pair} est dans les deux listes${NBSP}: c’est la solution.`,
    'eq.system.lesson.baskets': `Achat I${NBSP}: 3 croissants et 2 cafés coûtent 15 francs. Achat II${NBSP}: 1 croissant et 2 cafés coûtent 11 francs. Les achats ne diffèrent que de 2 croissants, et les prix de 4 francs. Un croissant coûte donc 2 francs. L’achat II dit alors${NBSP}: 2 cafés coûtent 9 francs, un café {coffee} francs.`,
    'eq.system.lesson.subtract': `Avec x pour le prix d’un croissant et y pour le prix d’un café, cela donne {one} et {two}. Retrancher un achat de l’autre, c’est I − II${NBSP}: {diff}. Mêmes nombres devant une variable${NBSP}: soustrais. Nombres opposés${NBSP}: additionne.`,
    'eq.system.lesson.put-in': `L’équation II dit${NBSP}: {two}. Là où {x} apparaît dans l’équation I, tu peux donc écrire {term}, toujours avec la parenthèse${NBSP}: {eq}. L’équation ne contient plus que y, et tu sais la résoudre.`,
    'eq.system.lesson.multiply': `S’il n’y a ni mêmes nombres ni nombres opposés devant une variable, multiplie d’abord. {two} devient, fois 3, {mult}. Devant y, il y a maintenant 3 et −3${NBSP}: I + II donne {sum}. Fais la vérification dans les équations de départ.`,
    'eq.system.summary.heading.system': 'Qu’est-ce qu’une solution ?',
    'eq.system.summary.system':
      'Deux équations en x et y forment un système. Une solution est un couple qui vérifie les deux équations. Dans le couple, x vient d’abord, puis y.',
    'eq.system.summary.heading.methods': 'Trois méthodes',
    'eq.system.summary.substitute': `Substitution${NBSP}: si une équation donne une variable, remplace-la par son expression, entre parenthèses, dans l’autre équation.`,
    'eq.system.summary.equate': `Comparaison${NBSP}: si les deux équations donnent la même variable (y = 2x − 1 et y = −x + 8), égale les deux expressions.`,
    'eq.system.summary.addition': `Combinaison${NBSP}: multiplie une équation ou les deux jusqu’à obtenir des nombres opposés devant une variable. Puis additionne${NBSP}: la variable disparaît.`,
    'eq.system.summary.check':
      'Remplace la valeur trouvée dans l’équation la plus simple et calcule l’autre variable. Fais la vérification dans les deux équations de départ.',
    'eq.system.summary.heading.word': 'Problèmes',
    'eq.system.summary.word': `Donne un sens aux deux inconnues${NBSP}: {x} est le nombre d’adultes, {y} le nombre d’enfants. Cherche deux informations dans le texte${NNBSP}; chacune donne une équation, par exemple {one} pour 45 personnes.`,
    'eq.system.summary.word.system': 'système d’équations',
    'eq.system.summary.word.system.meaning':
      'Deux équations qui doivent être vraies en même temps.',
    'eq.system.summary.word.pair': 'couple',
    'eq.system.summary.word.pair.meaning': `Deux nombres dans un ordre fixe${NBSP}: d’abord x, puis y.`,
    'eq.system.summary.word.substitute': 'méthode de substitution',
    'eq.system.summary.word.substitute.meaning':
      'Remplacer une variable par son expression dans l’autre équation.',
    'eq.system.summary.word.equate': 'méthode de comparaison',
    'eq.system.summary.word.equate.meaning': 'Égaler deux expressions de la même variable.',
    'eq.system.summary.word.addition': 'méthode de combinaison',
    'eq.system.summary.word.addition.meaning':
      'Multiplier et additionner les équations pour qu’une variable disparaisse.',
    'eq.system.summary.word.eliminate': 'éliminer',
    'eq.system.summary.word.eliminate.meaning': 'Faire disparaître une variable.',
    'eq.system.use.francs': 'fr.',
    'eq.system.use.francs-per-kg': 'fr. par kg',
    'eq.system.use.concert.who': 'Caissière ou caissier de la classe',
    'eq.system.use.concert.said': `Après le concert de l’école, il y a 560 francs dans la caisse, et 45 billets ont été vendus${NBSP}: 18 francs pour les adultes, 8 francs pour les enfants. Avec x billets pour adultes et y pour enfants, on a {one} et {two}. On en tire${NBSP}: 20 adultes et 25 enfants.`,
    'eq.system.use.concert.adults': 'Adultes',
    'eq.system.use.concert.children': 'Enfants',
    'eq.system.use.concert.cash': 'Dans la caisse',
    'eq.system.use.coffee.who': 'Gestionnaire du commerce de détail CFC',
    'eq.system.use.coffee.said': `Un magasin de café mélange deux sortes à 24 et 36 francs le kg pour obtenir 12 kg d’un mélange maison à 28 francs le kg. Avec x kg de la sorte meilleur marché et y kg de la plus chère, on a {one} et {two}. On en tire${NBSP}: 8 kg et 4 kg. Les prix sont des exemples.`,
    'eq.system.use.coffee.cheap': 'Sorte meilleur marché en kg',
    'eq.system.use.coffee.dear': 'Sorte plus chère',
    'eq.system.use.coffee.price': 'Prix du mélange',
    'eq.system.use.lab.who': 'Laborantine CFC ou laborantin CFC, chimie',
    'eq.system.use.lab.said': `Avec une solution à 5${NBSP}% et une à 25${NBSP}%, il faut préparer 400${NBSP}ml d’une solution à 10${NBSP}%. Avec x ml de la solution faible et y ml de la forte, on a {one} et {two}. On en tire${NBSP}: 300 ml et 100 ml.`,
    'eq.system.use.lab.weak': 'Solution faible en ml',
    'eq.system.use.lab.strong': 'Solution forte',
    'eq.system.use.lab.strength': 'Teneur du mélange',
    'eq.system.use.circuit.who': 'Ingénieure électricienne ou ingénieur électricien (HES ou EPF)',
    'eq.system.use.circuit.said':
      'Dans un circuit à deux mailles, les lois de Kirchhoff donnent deux équations linéaires pour les deux courants inconnus. Les grands circuits mènent à des systèmes de beaucoup d’équations, qu’un ordinateur résout.',
  },
  'it-CH': {
    'eq.system.lesson.pair':
      'Molte coppie soddisfano l’equazione {one}: {listOne} Molte soddisfano anche {two}: {listTwo} Un sistema chiede entrambe le cose insieme. Solo {pair} sta in tutte e due le liste: è la soluzione.',
    'eq.system.lesson.baskets':
      'Acquisto I: 3 cornetti e 2 caffè costano 15 franchi. Acquisto II: 1 cornetto e 2 caffè costano 11 franchi. Gli acquisti differiscono solo di 2 cornetti, e i prezzi di 4 franchi. Quindi un cornetto costa 2 franchi. L’acquisto II dice allora: 2 caffè costano 9 franchi, uno {coffee} franchi.',
    'eq.system.lesson.subtract':
      'Con x per il prezzo di un cornetto e y per il prezzo di un caffè: {one} e {two}. Togliere un acquisto dall’altro vuol dire I − II: {diff}. Numeri uguali davanti a una variabile: sottrai. Numeri opposti: somma.',
    'eq.system.lesson.put-in':
      'L’equazione II dice: {two}. Dove nell’equazione I c’è {x}, puoi quindi scrivere {term}, sempre con la parentesi: {eq}. Ora l’equazione ha solo y, e la sai risolvere.',
    'eq.system.lesson.multiply':
      'Se davanti a nessuna variabile ci sono numeri uguali o opposti, moltiplica prima. {two} diventa, per 3, {mult}. Davanti a y ora ci sono 3 e −3: I + II dà {sum}. Fai la verifica nelle equazioni di partenza.',
    'eq.system.summary.heading.system': 'Che cos’è una soluzione?',
    'eq.system.summary.system':
      'Due equazioni in x e y formano un sistema. Una soluzione è una coppia che soddisfa entrambe le equazioni. Nella coppia viene prima x, poi y.',
    'eq.system.summary.heading.methods': 'Tre metodi',
    'eq.system.summary.substitute':
      'Sostituzione: se un’equazione dice quanto vale una variabile, sostituisci la sua espressione, tra parentesi, nell’altra equazione.',
    'eq.system.summary.equate':
      'Confronto: se entrambe le equazioni dicono quanto vale la stessa variabile (y = 2x − 1 e y = −x + 8), uguaglia le due espressioni.',
    'eq.system.summary.addition':
      'Riduzione: moltiplica una o entrambe le equazioni finché davanti a una variabile ci sono numeri opposti. Poi somma: la variabile sparisce.',
    'eq.system.summary.check':
      'Sostituisci il valore trovato nell’equazione più semplice e calcola l’altra variabile. Fai la verifica in entrambe le equazioni di partenza.',
    'eq.system.summary.heading.word': 'Problemi',
    'eq.system.summary.word':
      'Dai un significato alle due incognite: {x} è il numero di adulti, {y} il numero di bambini. Cerca nel testo due informazioni: ognuna dà un’equazione, per esempio {one} per 45 persone.',
    'eq.system.summary.word.system': 'sistema di equazioni',
    'eq.system.summary.word.system.meaning': 'Due equazioni che devono valere insieme.',
    'eq.system.summary.word.pair': 'coppia',
    'eq.system.summary.word.pair.meaning': 'Due numeri in un ordine fisso: prima x, poi y.',
    'eq.system.summary.word.substitute': 'metodo di sostituzione',
    'eq.system.summary.word.substitute.meaning':
      'Sostituire una variabile con la sua espressione nell’altra equazione.',
    'eq.system.summary.word.equate': 'metodo del confronto',
    'eq.system.summary.word.equate.meaning': 'Uguagliare due espressioni della stessa variabile.',
    'eq.system.summary.word.addition': 'metodo di riduzione',
    'eq.system.summary.word.addition.meaning':
      'Moltiplicare e sommare le equazioni in modo che una variabile sparisca.',
    'eq.system.summary.word.eliminate': 'eliminare',
    'eq.system.summary.word.eliminate.meaning': 'Far sparire una variabile.',
    'eq.system.use.francs': 'fr.',
    'eq.system.use.francs-per-kg': 'fr. al kg',
    'eq.system.use.concert.who': 'Cassiera o cassiere della classe',
    'eq.system.use.concert.said':
      'Dopo il concerto della scuola ci sono 560 franchi in cassa, e sono stati venduti 45 biglietti: 18 franchi per gli adulti, 8 franchi per i bambini. Con x biglietti per adulti e y per bambini vale {one} e {two}. Ne segue: 20 adulti e 25 bambini.',
    'eq.system.use.concert.adults': 'Adulti',
    'eq.system.use.concert.children': 'Bambini',
    'eq.system.use.concert.cash': 'In cassa',
    'eq.system.use.coffee.who':
      'Impiegata del commercio al dettaglio AFC o impiegato del commercio al dettaglio AFC',
    'eq.system.use.coffee.said':
      'Un negozio di caffè mescola due qualità a 24 e 36 franchi al kg per ottenere 12 kg di una miscela della casa a 28 franchi al kg. Con x kg della qualità più economica e y kg di quella più cara vale {one} e {two}. Ne segue: 8 kg e 4 kg. I prezzi sono esempi.',
    'eq.system.use.coffee.cheap': 'Qualità più economica in kg',
    'eq.system.use.coffee.dear': 'Qualità più cara',
    'eq.system.use.coffee.price': 'Prezzo della miscela',
    'eq.system.use.lab.who': 'Laboratorista AFC, chimica',
    'eq.system.use.lab.said':
      'Da una soluzione al 5 % e una al 25 % bisogna preparare 400 ml di una soluzione al 10 %. Con x ml della soluzione debole e y ml di quella forte vale {one} e {two}. Ne segue: 300 ml e 100 ml.',
    'eq.system.use.lab.weak': 'Soluzione debole in ml',
    'eq.system.use.lab.strong': 'Soluzione forte',
    'eq.system.use.lab.strength': 'Concentrazione della miscela',
    'eq.system.use.circuit.who': 'Ingegnera elettrotecnica o ingegnere elettrotecnico (SUP o PF)',
    'eq.system.use.circuit.said':
      'In un circuito con due maglie le leggi di Kirchhoff danno due equazioni lineari per le due correnti sconosciute. I grandi circuiti portano a sistemi con molte equazioni, che risolve un computer.',
  },
  en: {
    'eq.system.lesson.pair':
      'Many pairs fit the equation {one}: {listOne} Many fit {two} too: {listTwo} A system asks for both at once. Only {pair} is in both lists: it is the solution.',
    'eq.system.lesson.baskets':
      'Purchase I: 3 croissants and 2 coffees cost 15 francs. Purchase II: 1 croissant and 2 coffees cost 11 francs. The purchases differ only by 2 croissants, and the prices by 4 francs. So one croissant costs 2 francs. Purchase II then says: 2 coffees cost 9 francs, one {coffee} francs.',
    'eq.system.lesson.subtract':
      'With x for the price of a croissant and y for the price of a coffee: {one} and {two}. Taking one purchase from the other is I − II: {diff}. The same numbers in front of a variable: subtract. Opposite numbers: add.',
    'eq.system.lesson.put-in':
      'Equation II says: {two}. So wherever {x} stands in equation I, you may write {term}, always with the bracket: {eq}. Now the equation has only y, and you can solve it.',
    'eq.system.lesson.multiply':
      'If no variable has the same or opposite numbers in front, multiply first. {two} times 3 becomes {mult}. Now y has 3 and −3 in front: I + II gives {sum}. Check in the original equations.',
    'eq.system.summary.heading.system': 'What is a solution?',
    'eq.system.summary.system':
      'Two equations in x and y form a system. A solution is a pair that fits both equations. In the pair, x comes first, then y.',
    'eq.system.summary.heading.methods': 'Three methods',
    'eq.system.summary.substitute':
      'Substitution: if one equation is solved for a variable, put its term, in brackets, into the other equation.',
    'eq.system.summary.equate':
      'Equating: if both equations are solved for the same variable (y = 2x − 1 and y = −x + 8), set the two terms equal.',
    'eq.system.summary.addition':
      'Elimination: multiply one or both equations until a variable has opposite numbers in front. Then add: the variable drops out.',
    'eq.system.summary.check':
      'Put the value you found into the simpler equation and work out the other variable. Check in both original equations.',
    'eq.system.summary.heading.word': 'Word problems',
    'eq.system.summary.word':
      'Give both unknowns a meaning: {x} is the number of adults, {y} the number of children. Find two facts in the text; each gives one equation, for example {one} for 45 people.',
    'eq.system.summary.word.system': 'system of equations',
    'eq.system.summary.word.system.meaning': 'Two equations that must be true at the same time.',
    'eq.system.summary.word.pair': 'pair',
    'eq.system.summary.word.pair.meaning': 'Two numbers in a fixed order: first x, then y.',
    'eq.system.summary.word.substitute': 'substitution method',
    'eq.system.summary.word.substitute.meaning':
      'Put the term for one variable into the other equation.',
    'eq.system.summary.word.equate': 'equating method',
    'eq.system.summary.word.equate.meaning': 'Set two terms for the same variable equal.',
    'eq.system.summary.word.addition': 'elimination method',
    'eq.system.summary.word.addition.meaning':
      'Multiply and add the equations so that one variable drops out.',
    'eq.system.summary.word.eliminate': 'eliminate',
    'eq.system.summary.word.eliminate.meaning': 'Make a variable drop out.',
    'eq.system.use.francs': 'francs',
    'eq.system.use.francs-per-kg': 'francs per kg',
    'eq.system.use.concert.who': 'The class treasurer',
    'eq.system.use.concert.said':
      'After the school concert there are 560 francs in the cash box, and 45 tickets were sold: 18 francs for adults, 8 francs for children. With x adult tickets and y child tickets, {one} and {two}. So: 20 adults and 25 children.',
    'eq.system.use.concert.adults': 'Adults',
    'eq.system.use.concert.children': 'Children',
    'eq.system.use.concert.cash': 'In the cash box',
    'eq.system.use.coffee.who': 'A retail specialist (EFZ)',
    'eq.system.use.coffee.said':
      'A coffee shop blends two sorts at 24 and 36 francs per kg into 12 kg of a house blend at 28 francs per kg. With x kg of the cheaper and y kg of the dearer sort, {one} and {two}. So: 8 kg and 4 kg. The prices are examples.',
    'eq.system.use.coffee.cheap': 'Cheaper sort in kg',
    'eq.system.use.coffee.dear': 'Dearer sort',
    'eq.system.use.coffee.price': 'Price of the blend',
    'eq.system.use.lab.who': 'A laboratory technician in chemistry (EFZ)',
    'eq.system.use.lab.said':
      'From a 5 % and a 25 % solution, 400 ml of a 10 % solution are needed. With x ml of the weaker and y ml of the stronger solution, {one} and {two}. So: 300 ml and 100 ml.',
    'eq.system.use.lab.weak': 'Weaker solution in ml',
    'eq.system.use.lab.strong': 'Stronger solution',
    'eq.system.use.lab.strength': 'Strength of the mixture',
    'eq.system.use.circuit.who': 'An electrical engineer (university of applied sciences or ETH)',
    'eq.system.use.circuit.said':
      'In a circuit with two loops, Kirchhoff’s rules give two linear equations for the two unknown currents. Large circuits lead to systems with many equations, which a computer solves.',
  },
  rm: {
    'eq.system.lesson.pair':
      'A l’equaziun {one} correspundan blers pèrs da dumbers: {listOne} Er a {two} correspundan blers: {listTwo} In sistem d’equaziuns pretenda omadus a medem temp. Mo {pair} stat en omaduas glistas: El è la soluziun.',
    'eq.system.lesson.baskets':
      'Cumpra I: 3 gipfels e 2 cafés custan 15 francs. Cumpra II: 1 gipfel e 2 cafés custan 11 francs. Las cumpras sa distinguan mo per 2 gipfels, ils pretschs per 4 francs. Pia custa in gipfel 2 francs. La cumpra II di lura: 2 cafés custan 9 francs, in café {coffee} francs.',
    'eq.system.lesson.subtract':
      'Cun x per il pretsch d’in gipfel ed y per il pretsch d’in café: {one} e {two}. Trair giu ina cumpra da l’autra munta I − II: {diff}. Dumbers egals avant ina variabla: subtrahescha. Dumbers cuntraris: addescha.',
    'eq.system.lesson.put-in':
      'L’equaziun II di: {two}. Nua che {x} stat en l’equaziun I, pos ti perquai scriver {term}, adina cun parantesa: {eq}. Ussa ha l’equaziun mo pli y, e quella sas ti schliar.',
    'eq.system.lesson.multiply':
      'Sch’i na stattan avant nagina variabla dumbers egals u cuntraris, multiplitgescha l’emprim. Ord {two} daventa giada 3 {mult}. Ussa stattan avant y 3 e −3: I + II dat {sum}. Fa la prova en las equaziuns originalas.',
    'eq.system.summary.heading.system': 'Tge è ina soluziun?',
    'eq.system.summary.system':
      'Duas equaziuns cun x ed y furman in sistem d’equaziuns. Ina soluziun è in pèr da dumbers che ademplescha omaduas equaziuns. En il pèr stat l’emprim x, lura y.',
    'eq.system.summary.heading.methods': 'Trais metodas',
    'eq.system.summary.substitute':
      'Substituir: Sch’ina equaziun è schliada tenor ina variabla, remplazza ses term en parantesas en l’autra equaziun.',
    'eq.system.summary.equate':
      'Cumparegliar: Sch’omaduas equaziuns èn schliadas tenor la medema variabla (y = 2x − 1 ed y = −x + 8), metta ils dus terms egual.',
    'eq.system.summary.addition':
      'Addar: Multiplitgescha ina u omaduas equaziuns, fin che avant ina variabla stattan dumbers cuntraris. Lura addescha: La variabla croda davent.',
    'eq.system.summary.check':
      'Remplazza la valur chattada en l’equaziun pli simpla e calculescha l’autra variabla. Fa la prova en omaduas equaziuns originalas.',
    'eq.system.summary.heading.word': 'Problems',
    'eq.system.summary.word':
      'Dà a omaduas incognitas ina muntada: {x} è il dumber da creschids, {y} il dumber d’uffants. Tschertga en il text duas indicaziuns, mintgina dat ina equaziun, per exempel {one} per 45 persunas.',
    'eq.system.summary.word.system': 'sistem d’equaziuns',
    'eq.system.summary.word.system.meaning': 'Duas equaziuns che duain valair a medem temp.',
    'eq.system.summary.word.pair': 'pèr da dumbers',
    'eq.system.summary.word.pair.meaning': 'Dus dumbers en in urden fix: l’emprim x, lura y.',
    'eq.system.summary.word.substitute': 'metoda da substituziun',
    'eq.system.summary.word.substitute.meaning':
      'Remplazzar in term per ina variabla en l’autra equaziun.',
    'eq.system.summary.word.equate': 'metoda da cumparegliaziun',
    'eq.system.summary.word.equate.meaning': 'Metter egual dus terms per la medema variabla.',
    'eq.system.summary.word.addition': 'metoda d’addiziun',
    'eq.system.summary.word.addition.meaning':
      'Multiplitgar ed addar las equaziuns uschia ch’ina variabla croda davent.',
    'eq.system.summary.word.eliminate': 'eliminar',
    'eq.system.summary.word.eliminate.meaning': 'Far svanir ina variabla.',
    'eq.system.use.francs': 'fr.',
    'eq.system.use.francs-per-kg': 'fr. per kg',
    'eq.system.use.concert.who': 'Cassiera u cassier da la classa',
    'eq.system.use.concert.said':
      'Suenter il concert da la scola èn 560 francs en la cassa, e 45 bigliets èn vegnids vendids: per creschids a 18 francs, per uffants a 8 francs. Cun x bigliets per creschids ed y per uffants vala {one} e {two}. Da quai resulta: 20 creschids e 25 uffants.',
    'eq.system.use.concert.adults': 'Creschids',
    'eq.system.use.concert.children': 'Uffants',
    'eq.system.use.concert.cash': 'En la cassa',
    'eq.system.use.coffee.who': 'Spezialista en commerzi en detagl EFZ',
    'eq.system.use.coffee.said':
      'Ina butia da café maschaida duas sorts a 24 e 36 francs per kg a 12 kg d’ina maschaida da la chasa a 28 francs per kg. Cun x kg da la sort pli bunmartgada ed y kg da la pli chara vala {one} e {two}. Da quai resulta: 8 kg e 4 kg. Ils pretschs èn exempels.',
    'eq.system.use.coffee.cheap': 'Sort pli bunmartgada en kg',
    'eq.system.use.coffee.dear': 'Sort pli chara',
    'eq.system.use.coffee.price': 'Pretsch da la maschaida',
    'eq.system.use.lab.who': 'Laboranta EFZ u laborant EFZ, chemia',
    'eq.system.use.lab.said':
      'Ord ina soluziun da 5 % ed ina da 25 % duain resultar 400 ml d’ina soluziun da 10 %. Cun x ml da la soluziun pli flaivla ed y ml da la pli ferma vala {one} e {two}. Da quai resulta: 300 ml e 100 ml.',
    'eq.system.use.lab.weak': 'Soluziun pli flaivla en ml',
    'eq.system.use.lab.strong': 'Soluziun pli ferma',
    'eq.system.use.lab.strength': 'Cuntegn da la maschaida',
    'eq.system.use.circuit.who': 'Indschegnera electrica u indschegner electric (SUP u ETH)',
    'eq.system.use.circuit.said':
      'En ina colliaziun cun duas maschas dattan las reglas da Kirchhoff duas equaziuns linearas per ils dus currents nunenconuschents. Grondas colliaziuns mainan a sistems cun bleras equaziuns ch’in computer schlia.',
  },
}
