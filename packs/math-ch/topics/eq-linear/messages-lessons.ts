/**
 * Messages of the lessons that are new in phase 4 (theory.md section 8, ways
 * C, G and H), the summary and the "Wozu?" cards (section 11). Romansh is
 * AI-written and unreviewed (G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const lessonMessages: Messages = {
  'de-CH': {
    'eq.linear.lesson.clear':
      'Frage dich: Was steht {x} noch im Weg? Rechne auf beiden Seiten das Gegenteil und schreibe es hinter den Strich. Zeile für Zeile, bis {x} allein steht. Zuerst die Klammern, dann zusammenfassen, dann {x} auf eine Seite und die Zahlen auf die andere.',
    'eq.linear.lesson.check':
      'Zum Schluss die Probe: Setze die Zahl in die ursprüngliche Gleichung ein. Haben beide Seiten den gleichen Wert, ist sie die Lösung. Sonst suchst du den Fehler Zeile für Zeile.',
    'eq.word.lesson.explain':
      'So wird aus einem Text eine Gleichung: 1. Lege fest, wofür {x} steht, mit Einheit. 2. Schreibe die anderen Grössen mit {x}. 3. Schreibe dieselbe Grösse auf zwei Arten und setze sie gleich. 4. Löse die Gleichung. 5. Prüfe mit dem Text und antworte mit einem Satz.',
    'eq.word.lesson.check':
      'Prüfe mit dem Text, nicht nur mit deiner Gleichung: Eine falsch aufgestellte Gleichung besteht ihre eigene Probe. Passt das Ergebnis nicht zur Situation, zum Beispiel ein Bruchteil einer Person, stimmt die Gleichung nicht.',
    'eq.fractions.lesson.explain':
      'Drittel und Viertel sind unhandlich, Zwölftel sind ganze Stücke. Bei {eq} ist ein Drittel von {x} gleich {third} Zwölftel von {x}, ein Viertel gleich {quarter} Zwölftel. Zusammen sind {both} Zwölftel von {x} gleich 7. Also ist ein Zwölftel 1, und es gilt {sol}.',
    'eq.fractions.lesson.multiply':
      'Schneller geht es so: Multipliziere beide Seiten mit dem Hauptnenner {L}, jeden Summanden. Aus {eq} wird {after}. Die Brüche sind verschwunden.',
    'eq.summary.heading.equation': 'Gleichung und Lösung',
    'eq.summary.equation':
      'Eine Gleichung sagt: Beide Seiten haben den gleichen Wert. Eine Lösung ist eine Zahl für {x}, die die Gleichung wahr macht. Mit der Probe prüfst du sie: Setze die Zahl ein und rechne beide Seiten aus.',
    'eq.summary.try':
      'Kommt {x} nur einmal vor, kannst du probieren oder rückwärts rechnen: Mache die Rechenschritte in umgekehrter Reihenfolge rückgängig.',
    'eq.summary.heading.transform': 'Umformen',
    'eq.summary.balance':
      'Was du auf einer Seite tust, tust du auch auf der anderen. Schreibe die Umformung hinter den Strich. Reihenfolge: Klammern auflösen, zusammenfassen, {x} auf eine Seite, Zahlen auf die andere, durch die Zahl vor {x} teilen.',
    'eq.summary.balance-picture':
      'Die Waage bleibt im Gleichgewicht, wenn du auf beiden Seiten das Gleiche wegnimmst.',
    'eq.summary.brackets':
      'Ein Minus vor der Klammer ist ein −1: Es ändert das Vorzeichen jedes Summanden in der Klammer.',
    'eq.summary.fractions':
      'Brüche: Multipliziere beide Seiten mit dem Hauptnenner, jeden Summanden. Ein Zähler mit zwei Summanden wird zur Klammer.',
    'eq.summary.heading.word': 'Textaufgaben',
    'eq.summary.word':
      'Lege fest, wofür {x} steht, mit Einheit. Schreibe die anderen Grössen mit {x}, stelle die Gleichung auf und löse sie. Prüfe mit dem Text und antworte mit einem Satz.',
    'eq.summary.word.equation': 'Gleichung',
    'eq.summary.word.equation.meaning': 'Zwei Terme mit einem Gleichheitszeichen dazwischen.',
    'eq.summary.word.solution': 'Lösung',
    'eq.summary.word.solution.meaning': 'Die Zahl, die die Gleichung wahr macht.',
    'eq.summary.word.check': 'Probe',
    'eq.summary.word.check.meaning': 'Die Lösung einsetzen und beide Seiten ausrechnen.',
    'eq.summary.word.transformation': 'Äquivalenzumformung',
    'eq.summary.word.transformation.meaning':
      'Auf beiden Seiten das Gleiche rechnen; die Lösung bleibt gleich.',
    'eq.summary.word.lcd': 'Hauptnenner',
    'eq.summary.word.lcd.meaning': 'Die kleinste Zahl, die durch alle Nenner teilbar ist.',
    'eq.summary.word.set-up': 'Gleichung aufstellen',
    'eq.summary.word.set-up.meaning': 'Einen Text in eine Gleichung übersetzen.',
    'eq.use.class-trip.who': 'Eine Schulklasse',
    'eq.use.class-trip.said':
      'Die Klasse braucht 360 Franken für die Schulreise. Die Klassenkasse gibt 15 Franken, den Rest zahlen die 23 Kinder zu gleichen Teilen. Aus {eq} folgt: Jedes Kind zahlt 15 Franken.',
    'eq.use.class-trip.share': 'Betrag pro Kind',
    'eq.use.class-trip.total': 'Geld für die Reise',
    'eq.use.half-fare.who': 'Unterwegs mit dem Zug',
    'eq.use.half-fare.said':
      'Lohnt sich ein Abo, mit dem jede Fahrt die Hälfte kostet? Angenommen, das Abo kostet 200 Franken im Jahr (ein Beispielpreis). Fahrten für {x} Franken kosten dann {term} Franken. Gleich viel kostet es bei {eq}, also bei 400 Franken.',
    'eq.use.half-fare.fares': 'Fahrten zum vollen Preis',
    'eq.use.half-fare.without': 'ohne Abo',
    'eq.use.half-fare.with': 'mit Abo',
    'eq.use.break-even.who': 'Kauffrau EFZ oder Kaufmann EFZ',
    'eq.use.break-even.said':
      'Eine kleine Firma hat 1200 Franken feste Kosten. Ein Stück kostet in der Herstellung 8 Franken und wird für 14 Franken verkauft. Ab wie vielen Stücken lohnt es sich? Aus {eq} folgt: ab 200 Stück.',
    'eq.use.break-even.pieces': 'verkaufte Stück',
    'eq.use.break-even.income': 'Einnahmen',
    'eq.use.break-even.costs': 'Kosten',
    'eq.use.power.who': 'Elektroinstallateurin EFZ oder Elektroinstallateur EFZ',
    'eq.use.power.said':
      'Die Leistung eines Geräts ist Spannung mal Stromstärke: {formula}. Am Netz mit 230 Volt braucht ein Wasserkocher mit 2300 Watt die Stromstärke {eq}, also {n} Ampere. Das hilft bei der Wahl von Kabel und Sicherung.',
    'eq.use.power.watts': 'Leistung in Watt',
    'eq.use.power.current': 'Stromstärke',
  },
  'fr-CH': {
    'eq.linear.lesson.clear': `Demande-toi${NBSP}: qu’est-ce qui gêne encore {x}${NNBSP}? Fais l’opération contraire dans les deux membres et écris-la après la barre. Ligne après ligne, jusqu’à ce que {x} soit seul. D’abord les parenthèses, puis réduire, puis {x} d’un côté et les nombres de l’autre.`,
    'eq.linear.lesson.check': `Pour finir, la vérification${NBSP}: remplace {x} par le nombre dans l’équation de départ. Si les deux membres ont la même valeur, c’est la solution. Sinon, cherche l’erreur ligne après ligne.`,
    'eq.word.lesson.explain': `Voici comment un texte devient une équation${NBSP}: 1. Fixe ce que représente {x}, avec l’unité. 2. Écris les autres grandeurs avec {x}. 3. Écris la même grandeur de deux façons et pose-les égales. 4. Résous l’équation. 5. Vérifie avec le texte et réponds par une phrase.`,
    'eq.word.lesson.check': `Vérifie avec le texte, pas seulement avec ton équation${NNBSP}: une équation mal posée réussit sa propre vérification. Si le résultat ne va pas avec la situation, par exemple une fraction de personne, l’équation est fausse.`,
    'eq.fractions.lesson.explain': `Les tiers et les quarts ne sont pas pratiques, les douzièmes sont des morceaux entiers. Dans {eq}, un tiers de {x} vaut {third} douzièmes de {x}, un quart vaut {quarter} douzièmes. Ensemble, {both} douzièmes de {x} valent 7. Un douzième vaut donc 1, et {sol}.`,
    'eq.fractions.lesson.multiply': `C’est plus rapide ainsi${NBSP}: multiplie les deux membres par le dénominateur commun {L}, chaque terme. {eq} devient {after}. Les fractions ont disparu.`,
    'eq.summary.heading.equation': 'Équation et solution',
    'eq.summary.equation': `Une équation dit${NBSP}: les deux membres ont la même valeur. Une solution est un nombre pour {x} qui rend l’équation vraie. Tu la vérifies en remplaçant {x} par ce nombre et en calculant les deux membres.`,
    'eq.summary.try': `Si {x} n’apparaît qu’une fois, tu peux essayer ou calculer à rebours${NBSP}: annule les opérations dans l’ordre inverse.`,
    'eq.summary.heading.transform': 'Transformer',
    'eq.summary.balance': `Ce que tu fais dans un membre, tu le fais aussi dans l’autre. Écris la transformation après la barre. Ordre${NBSP}: supprimer les parenthèses, réduire, {x} d’un côté, les nombres de l’autre, diviser par le nombre devant {x}.`,
    'eq.summary.balance-picture':
      'La balance reste en équilibre si tu enlèves la même chose des deux côtés.',
    'eq.summary.brackets': `Un signe moins devant une parenthèse, c’est un −1${NBSP}: il change le signe de chaque terme de la parenthèse.`,
    'eq.summary.fractions': `Fractions${NBSP}: multiplie les deux membres par le dénominateur commun, chaque terme. Un numérateur à deux termes devient une parenthèse.`,
    'eq.summary.heading.word': 'Problèmes',
    'eq.summary.word':
      'Fixe ce que représente {x}, avec l’unité. Écris les autres grandeurs avec {x}, pose l’équation et résous-la. Vérifie avec le texte et réponds par une phrase.',
    'eq.summary.word.equation': 'équation',
    'eq.summary.word.equation.meaning': 'Deux expressions séparées par un signe égal.',
    'eq.summary.word.solution': 'solution',
    'eq.summary.word.solution.meaning': 'Le nombre qui rend l’équation vraie.',
    'eq.summary.word.check': 'vérification',
    'eq.summary.word.check.meaning': 'Remplacer par la solution et calculer les deux membres.',
    'eq.summary.word.transformation': 'transformation équivalente',
    'eq.summary.word.transformation.meaning': `Faire le même calcul dans les deux membres${NNBSP}; la solution ne change pas.`,
    'eq.summary.word.lcd': 'dénominateur commun',
    'eq.summary.word.lcd.meaning': 'Le plus petit nombre divisible par tous les dénominateurs.',
    'eq.summary.word.set-up': 'mettre en équation',
    'eq.summary.word.set-up.meaning': 'Traduire un texte en une équation.',
    'eq.use.class-trip.who': 'Une classe',
    'eq.use.class-trip.said': `La classe a besoin de 360 francs pour la course d’école. La caisse de classe donne 15 francs, les 23 élèves paient le reste à parts égales. De {eq}, on tire${NBSP}: chaque élève paie 15 francs.`,
    'eq.use.class-trip.share': 'Montant par élève',
    'eq.use.class-trip.total': 'Argent pour la course',
    'eq.use.half-fare.who': 'En train',
    'eq.use.half-fare.said': `Un abonnement qui fait payer chaque trajet à moitié prix vaut-il la peine${NNBSP}? Supposons qu’il coûte 200 francs par an (un prix d’exemple). Des trajets à {x} francs coûtent alors {term} francs. Le prix est le même pour {eq}, donc pour 400 francs.`,
    'eq.use.half-fare.fares': 'Trajets à plein tarif',
    'eq.use.half-fare.without': 'sans abonnement',
    'eq.use.half-fare.with': 'avec abonnement',
    'eq.use.break-even.who': 'Employée de commerce CFC ou employé de commerce CFC',
    'eq.use.break-even.said': `Une petite entreprise a 1200 francs de frais fixes. Une pièce coûte 8 francs à fabriquer et se vend 14 francs. À partir de combien de pièces est-ce rentable${NNBSP}? De {eq}, on tire${NBSP}: à partir de 200 pièces.`,
    'eq.use.break-even.pieces': 'pièces vendues',
    'eq.use.break-even.income': 'recettes',
    'eq.use.break-even.costs': 'coûts',
    'eq.use.power.who': 'Installatrice-électricienne CFC ou installateur-électricien CFC',
    'eq.use.power.said': `La puissance d’un appareil est la tension fois l’intensité${NBSP}: {formula}. Sur le réseau à 230 volts, une bouilloire de 2300 watts demande une intensité de {eq}, donc {n} ampères. Cela aide à choisir le câble et le fusible.`,
    'eq.use.power.watts': 'Puissance en watts',
    'eq.use.power.current': 'intensité',
  },
  'it-CH': {
    'eq.linear.lesson.clear':
      'Chiediti: che cosa ostacola ancora {x}? Fai l’operazione contraria in entrambi i membri e scrivila dopo la barra. Riga dopo riga, finché {x} resta da solo. Prima le parentesi, poi ridurre, poi {x} da una parte e i numeri dall’altra.',
    'eq.linear.lesson.check':
      'Alla fine la verifica: sostituisci il numero nell’equazione di partenza. Se i due membri hanno lo stesso valore, è la soluzione. Altrimenti cerca l’errore riga dopo riga.',
    'eq.word.lesson.explain':
      'Così un testo diventa un’equazione: 1. Stabilisci che cosa rappresenta {x}, con l’unità. 2. Scrivi le altre grandezze con {x}. 3. Scrivi la stessa grandezza in due modi e ponili uguali. 4. Risolvi l’equazione. 5. Verifica con il testo e rispondi con una frase.',
    'eq.word.lesson.check':
      'Verifica con il testo, non solo con la tua equazione: un’equazione impostata male supera la propria verifica. Se il risultato non va con la situazione, per esempio una frazione di persona, l’equazione è sbagliata.',
    'eq.fractions.lesson.explain':
      'Terzi e quarti sono scomodi, i dodicesimi sono pezzi interi. In {eq} un terzo di {x} vale {third} dodicesimi di {x}, un quarto vale {quarter} dodicesimi. Insieme {both} dodicesimi di {x} valgono 7. Quindi un dodicesimo vale 1, e {sol}.',
    'eq.fractions.lesson.multiply':
      'Così è più veloce: moltiplica entrambi i membri per il denominatore comune {L}, ogni termine. {eq} diventa {after}. Le frazioni sono sparite.',
    'eq.summary.heading.equation': 'Equazione e soluzione',
    'eq.summary.equation':
      'Un’equazione dice: i due membri hanno lo stesso valore. Una soluzione è un numero per {x} che rende vera l’equazione. La verifichi sostituendo il numero e calcolando i due membri.',
    'eq.summary.try':
      'Se {x} compare una volta sola, puoi provare o calcolare a ritroso: annulla le operazioni in ordine inverso.',
    'eq.summary.heading.transform': 'Trasformare',
    'eq.summary.balance':
      'Ciò che fai in un membro, lo fai anche nell’altro. Scrivi la trasformazione dopo la barra. Ordine: togliere le parentesi, ridurre, {x} da una parte, i numeri dall’altra, dividere per il numero davanti a {x}.',
    'eq.summary.balance-picture':
      'La bilancia resta in equilibrio se togli la stessa cosa da entrambe le parti.',
    'eq.summary.brackets':
      'Un segno meno davanti a una parentesi è un −1: cambia il segno di ogni termine nella parentesi.',
    'eq.summary.fractions':
      'Frazioni: moltiplica entrambi i membri per il denominatore comune, ogni termine. Un numeratore con due termini diventa una parentesi.',
    'eq.summary.heading.word': 'Problemi',
    'eq.summary.word':
      'Stabilisci che cosa rappresenta {x}, con l’unità. Scrivi le altre grandezze con {x}, imposta l’equazione e risolvila. Verifica con il testo e rispondi con una frase.',
    'eq.summary.word.equation': 'equazione',
    'eq.summary.word.equation.meaning': 'Due espressioni con un segno uguale in mezzo.',
    'eq.summary.word.solution': 'soluzione',
    'eq.summary.word.solution.meaning': 'Il numero che rende vera l’equazione.',
    'eq.summary.word.check': 'verifica',
    'eq.summary.word.check.meaning': 'Sostituire la soluzione e calcolare i due membri.',
    'eq.summary.word.transformation': 'trasformazione equivalente',
    'eq.summary.word.transformation.meaning':
      'Fare lo stesso calcolo in entrambi i membri; la soluzione non cambia.',
    'eq.summary.word.lcd': 'denominatore comune',
    'eq.summary.word.lcd.meaning': 'Il numero più piccolo divisibile per tutti i denominatori.',
    'eq.summary.word.set-up': 'impostare un’equazione',
    'eq.summary.word.set-up.meaning': 'Tradurre un testo in un’equazione.',
    'eq.use.class-trip.who': 'Una classe',
    'eq.use.class-trip.said':
      'La classe ha bisogno di 360 franchi per la gita scolastica. La cassa di classe dà 15 franchi, il resto lo pagano i 23 allievi in parti uguali. Da {eq} segue: ogni allievo paga 15 franchi.',
    'eq.use.class-trip.share': 'Importo per allievo',
    'eq.use.class-trip.total': 'Soldi per la gita',
    'eq.use.half-fare.who': 'In treno',
    'eq.use.half-fare.said':
      'Conviene un abbonamento con cui ogni viaggio costa la metà? Supponiamo che costi 200 franchi all’anno (un prezzo d’esempio). Viaggi per {x} franchi costano allora {term} franchi. Il costo è uguale per {eq}, quindi per 400 franchi.',
    'eq.use.half-fare.fares': 'Viaggi a prezzo pieno',
    'eq.use.half-fare.without': 'senza abbonamento',
    'eq.use.half-fare.with': 'con abbonamento',
    'eq.use.break-even.who': 'Impiegata di commercio AFC o impiegato di commercio AFC',
    'eq.use.break-even.said':
      'Una piccola ditta ha 1200 franchi di costi fissi. Un pezzo costa 8 franchi da produrre e si vende a 14 franchi. Da quanti pezzi conviene? Da {eq} segue: da 200 pezzi.',
    'eq.use.break-even.pieces': 'pezzi venduti',
    'eq.use.break-even.income': 'ricavi',
    'eq.use.break-even.costs': 'costi',
    'eq.use.power.who': 'Installatrice elettricista AFC o installatore elettricista AFC',
    'eq.use.power.said':
      'La potenza di un apparecchio è tensione per intensità di corrente: {formula}. Sulla rete a 230 volt un bollitore da 2300 watt richiede un’intensità di {eq}, cioè {n} ampere. Questo aiuta a scegliere cavo e fusibile.',
    'eq.use.power.watts': 'Potenza in watt',
    'eq.use.power.current': 'intensità di corrente',
  },
  en: {
    'eq.linear.lesson.clear':
      'Ask yourself: what is still in the way of {x}? Do the opposite on both sides and write it after the bar. Line by line, until {x} stands alone. First the brackets, then collect, then {x} on one side and the numbers on the other.',
    'eq.linear.lesson.check':
      'Last, the check: put the number into the original equation. If both sides have the same value, it is the solution. If not, look for the mistake line by line.',
    'eq.word.lesson.explain':
      'This is how a text becomes an equation: 1. Decide what {x} stands for, with its unit. 2. Write the other quantities with {x}. 3. Write the same quantity in two ways and set them equal. 4. Solve the equation. 5. Check with the text and answer in a sentence.',
    'eq.word.lesson.check':
      'Check with the text, not only with your equation: a wrongly set-up equation passes its own check. If the result does not fit the situation, for example a part of a person, the equation is wrong.',
    'eq.fractions.lesson.explain':
      'Thirds and quarters are awkward; twelfths are whole pieces. In {eq} a third of {x} is {third} twelfths of {x}, a quarter is {quarter} twelfths. Together {both} twelfths of {x} are 7. So one twelfth is 1, and {sol}.',
    'eq.fractions.lesson.multiply':
      'It is quicker like this: multiply both sides by the common denominator {L}, every term. {eq} becomes {after}. The fractions have gone.',
    'eq.summary.heading.equation': 'Equation and solution',
    'eq.summary.equation':
      'An equation says: both sides have the same value. A solution is a number for {x} that makes the equation true. You check it by putting the number in and working out both sides.',
    'eq.summary.try':
      'If {x} appears only once, you can try or work backwards: undo the steps in reverse order.',
    'eq.summary.heading.transform': 'Transforming',
    'eq.summary.balance':
      'What you do to one side, you do to the other. Write the step after the bar. Order: remove brackets, collect, {x} on one side, numbers on the other, divide by the number in front of {x}.',
    'eq.summary.balance-picture':
      'The scale stays level when you take the same away from both sides.',
    'eq.summary.brackets':
      'A minus before a bracket is a −1: it changes the sign of every term in the bracket.',
    'eq.summary.fractions':
      'Fractions: multiply both sides by the common denominator, every term. A numerator with two terms becomes a bracket.',
    'eq.summary.heading.word': 'Word problems',
    'eq.summary.word':
      'Decide what {x} stands for, with its unit. Write the other quantities with {x}, set up the equation and solve it. Check with the text and answer in a sentence.',
    'eq.summary.word.equation': 'equation',
    'eq.summary.word.equation.meaning': 'Two terms with an equals sign between them.',
    'eq.summary.word.solution': 'solution',
    'eq.summary.word.solution.meaning': 'The number that makes the equation true.',
    'eq.summary.word.check': 'check',
    'eq.summary.word.check.meaning': 'Putting the solution in and working out both sides.',
    'eq.summary.word.transformation': 'equivalence transformation',
    'eq.summary.word.transformation.meaning':
      'The same calculation on both sides; the solution stays the same.',
    'eq.summary.word.lcd': 'common denominator',
    'eq.summary.word.lcd.meaning': 'The smallest number that all denominators divide.',
    'eq.summary.word.set-up': 'set up an equation',
    'eq.summary.word.set-up.meaning': 'Translate a text into an equation.',
    'eq.use.class-trip.who': 'A school class',
    'eq.use.class-trip.said':
      'The class needs 360 francs for the school trip. The class fund gives 15 francs, and the 23 children pay the rest in equal shares. From {eq} it follows: each child pays 15 francs.',
    'eq.use.class-trip.share': 'Amount per child',
    'eq.use.class-trip.total': 'Money for the trip',
    'eq.use.half-fare.who': 'Travelling by train',
    'eq.use.half-fare.said':
      'Does a pass that makes every journey half price pay off? Say it costs 200 francs a year (an example price). Journeys for {x} francs then cost {term} francs. The cost is the same at {eq}, so at 400 francs.',
    'eq.use.half-fare.fares': 'Journeys at full price',
    'eq.use.half-fare.without': 'without the pass',
    'eq.use.half-fare.with': 'with the pass',
    'eq.use.break-even.who': 'A commercial employee (EFZ)',
    'eq.use.break-even.said':
      'A small company has 1200 francs of fixed costs. One piece costs 8 francs to make and sells for 14 francs. From how many pieces does it pay off? From {eq} it follows: from 200 pieces.',
    'eq.use.break-even.pieces': 'pieces sold',
    'eq.use.break-even.income': 'income',
    'eq.use.break-even.costs': 'costs',
    'eq.use.power.who': 'An electrician (EFZ)',
    'eq.use.power.said':
      'The power of a device is voltage times current: {formula}. On the 230-volt mains, a 2300-watt kettle needs a current of {eq}, that is {n} amperes. This helps to choose the cable and the fuse.',
    'eq.use.power.watts': 'Power in watts',
    'eq.use.power.current': 'current',
  },
  rm: {
    'eq.linear.lesson.clear':
      'Ta dumonda: Tge stat anc en via ad {x}? Quinta sin omaduas varts il cuntrari e scriva quai suenter la stritga. Lingia per lingia, fin che {x} stat persul. L’emprim las parantesas, lura cumplessar, lura {x} sin ina vart ed ils dumbers sin l’autra.',
    'eq.linear.lesson.check':
      'La finala la prova: Metta il dumber en l’equaziun originala. Han omaduas varts la medema valur, è el la soluziun. Uschiglio tschertgas ti la sbagl lingia per lingia.',
    'eq.word.lesson.explain':
      'Uschia daventa in text ina equaziun: 1. Fixescha per tge che {x} stat, cun unitad. 2. Scriva las autras grondezzas cun {x}. 3. Scriva la medema grondezza en duas manieras e metta ellas tuttina. 4. Schliai l’equaziun. 5. Controllescha cun il text e respunda cun ina frasa.',
    'eq.word.lesson.check':
      'Controllescha cun il text, betg mo cun tia equaziun: Ina equaziun formulada fallà passa sia atgna prova. Sch’il resultat na correspunda betg a la situaziun, per exempel ina part d’ina persuna, è l’equaziun fallada.',
    'eq.fractions.lesson.explain':
      'Terzs e quarts èn malpratics, dudeschavels èn tocs entirs. En {eq} è in terz dad {x} tuttina sco {third} dudeschavels dad {x}, in quart tuttina sco {quarter} dudeschavels. Ensemen èn {both} dudeschavels dad {x} tuttina sco 7. Pia è in dudeschavel 1, e {sol}.',
    'eq.fractions.lesson.multiply':
      'Pli svelt va quai uschia: Multiplitgescha omaduas varts cun il numnader cuminaivel {L}, mintga summand. Ord {eq} daventa {after}. Las fracziuns èn svanidas.',
    'eq.summary.heading.equation': 'Equaziun e soluziun',
    'eq.summary.equation':
      'Ina equaziun di: Omaduas varts han la medema valur. Ina soluziun è in dumber per {x} che fa l’equaziun vaira. Cun la prova la controlleschas ti: Metta en il dumber e quinta omaduas varts.',
    'eq.summary.try':
      'Sch’{x} cumpara mo ina giada, pos ti empruvar u quintar enavos: Annullescha ils pass da quint en la successiun inversa.',
    'eq.summary.heading.transform': 'Transfurmar',
    'eq.summary.balance':
      'Quai che ti fas sin ina vart, fas ti era sin l’autra. Scriva la transfurmaziun suenter la stritga. Successiun: dissolver las parantesas, cumplessar, {x} sin ina vart, ils dumbers sin l’autra, divider tras il dumber davant {x}.',
    'eq.summary.balance-picture':
      'La stadera resta en equiliber, sche ti prendas davent il medem sin omaduas varts.',
    'eq.summary.brackets':
      'In minus davant ina parantesa è in −1: El mida il segn da mintga summand en la parantesa.',
    'eq.summary.fractions':
      'Fracziuns: Multiplitgescha omaduas varts cun il numnader cuminaivel, mintga summand. In numeratur cun dus summands daventa ina parantesa.',
    'eq.summary.heading.word': 'Problems',
    'eq.summary.word':
      'Fixescha per tge che {x} stat, cun unitad. Scriva las autras grondezzas cun {x}, formulescha l’equaziun e schliai ella. Controllescha cun il text e respunda cun ina frasa.',
    'eq.summary.word.equation': 'equaziun',
    'eq.summary.word.equation.meaning': 'Dus terms cun in segn dad egualitad tranter els.',
    'eq.summary.word.solution': 'soluziun',
    'eq.summary.word.solution.meaning': 'Il dumber che fa l’equaziun vaira.',
    'eq.summary.word.check': 'prova',
    'eq.summary.word.check.meaning': 'Metter en la soluziun e quintar omaduas varts.',
    'eq.summary.word.transformation': 'transfurmaziun equivalenta',
    'eq.summary.word.transformation.meaning':
      'Il medem quint sin omaduas varts; la soluziun resta la medema.',
    'eq.summary.word.lcd': 'numnader cuminaivel',
    'eq.summary.word.lcd.meaning': 'Il pli pitschen dumber ch’è divisibel tras tut ils numnaders.',
    'eq.summary.word.set-up': 'formular ina equaziun',
    'eq.summary.word.set-up.meaning': 'Translatar in text en ina equaziun.',
    'eq.use.class-trip.who': 'Ina classa da scola',
    'eq.use.class-trip.said':
      'La classa dovra 360 francs per l’excursiun da scola. La cassa da classa dat 15 francs, il rest pajan ils 23 uffants en parts egualas. Ord {eq} resulta: Mintga uffant paja 15 francs.',
    'eq.use.class-trip.share': 'Import per uffant',
    'eq.use.class-trip.total': 'Daners per l’excursiun',
    'eq.use.half-fare.who': 'Sin viadi cun il tren',
    'eq.use.half-fare.said':
      'Vala la paina in abunament cun il qual mintga viadi custa la mesadad? Supponin ch’el custa 200 francs l’onn (in pretsch d’exempel). Viadis per {x} francs custan lura {term} francs. Tuttina bler custi tar {eq}, pia tar 400 francs.',
    'eq.use.half-fare.fares': 'Viadis cun il pretsch entir',
    'eq.use.half-fare.without': 'senza abunament',
    'eq.use.half-fare.with': 'cun abunament',
    'eq.use.break-even.who': 'Commerzianta EFZ u commerziant EFZ',
    'eq.use.break-even.said':
      'Ina pitschna firma ha 1200 francs custs fixs. In toc custa 8 francs en la producziun e vegn vendì per 14 francs. A partir da quants tocs vala la paina? Ord {eq} resulta: a partir da 200 tocs.',
    'eq.use.break-even.pieces': 'tocs vendids',
    'eq.use.break-even.income': 'entradas',
    'eq.use.break-even.costs': 'custs',
    'eq.use.power.who': 'Installatura electricista EFZ u installatur electricist EFZ',
    'eq.use.power.said':
      'La prestaziun d’in apparat è tensiun giada intensitad dal current: {formula}. Vi da la rait cun 230 volts dovra in buglider cun 2300 watts l’intensitad {eq}, pia {n} ampères. Quai gida a tscherner il cabel e la segirezza.',
    'eq.use.power.watts': 'Prestaziun en watts',
    'eq.use.power.current': 'intensitad dal current',
  },
}
