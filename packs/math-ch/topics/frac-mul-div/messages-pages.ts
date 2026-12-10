/**
 * Messages of the lessons, the summary and the "Wozu?" cards of frac.mul-div.
 * French, Italian and Romansh are AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const pageMessages: Messages = {
  'de-CH': {
    'frac.mul.whole.lesson.explain':
      'Dreimal zwei Fünftel: zwei Fünftel und zwei Fünftel und zwei Fünftel. Fünftel bleiben Fünftel, du zählst nur die Stücke: sechs Fünftel, {eq}. Fünf Fünftel sind ein Ganzes, also ist das ein Ganzes und ein Fünftel: {mixed}.',
    'frac.div.whole.lesson.fit':
      'Wie oft passt {u} in 2? Jedes Ganze hat fünf Fünftel, zwei Ganze haben zehn: {eq}. Durch einen Stammbruch teilen heisst zählen, wie oft er passt.',
    'frac.div.whole.lesson.share':
      'Teile {f} einer Wähe gerecht auf zwei Personen auf. Drei Stücke lassen sich nicht in zwei gleiche Haufen teilen. Schneide darum jedes Viertel in zwei: Das sind sechs Achtel. Jede Person bekommt drei Achtel: {eq}.',
    'frac.mul.lesson.rectangle':
      'Nimm drei Viertel der Breite des Quadrats und davon zwei Drittel der Höhe. Teilst du das Quadrat in drei mal vier gleiche Felder, liegen sechs der zwölf Felder im Rechteck oben links. Zwei Drittel von drei Vierteln sind sechs Zwölftel, also ein Halb: {eq}.',
    'frac.mul.lesson.count':
      'Zähler mal Zähler zählt die Felder, die du genommen hast: {top}. Nenner mal Nenner zählt alle Felder: {bottom}. Darum rechnest du Zähler mal Zähler und Nenner mal Nenner.',
    'frac.mul.lesson.cancel':
      'Bruch mal Bruch ergibt einen einzigen Bruch. Darum darfst du vor dem Ausrechnen jeden Zähler mit jedem Nenner kürzen: {eq}. So bleiben die Zahlen klein, und am Schluss gibt es nichts mehr zu kürzen.',
    'frac.div.lesson.fit':
      'Wie oft passt {u} in {f}? Schreibe {f} als sechs Achtel. Sechs Achtel enthalten ein Achtel genau sechsmal: {eq}.',
    'frac.div.lesson.reciprocal':
      'Durch ein Achtel teilen gibt dasselbe wie mal 8 rechnen: {eq1}. Drei Achtel sind dreimal so gross, also teilst du noch durch 3. Mal 8 und durch 3 heisst mal {r}: {eq2}. {r} ist der Kehrwert von {y}: Zähler und Nenner tauschen den Platz.',

    'frac.mul-div.summary.mul-whole': 'Ganze Zahl mal Bruch',
    'frac.mul-div.summary.mul-whole-rule':
      'Multipliziere den Zähler, der Nenner bleibt. Die Stücke bleiben gleich gross, es werden nur mehr. Ist das Ergebnis grösser als 1, schreibe es als gemischte Zahl.',
    'frac.mul-div.summary.mul-whole-picture': 'Dreimal zwei Fünftel sind sechs Fünftel: {eq}.',
    'frac.mul-div.summary.mul': 'Bruch mal Bruch',
    'frac.mul-div.summary.mul-rule':
      '«Von» heisst «mal». Rechne Zähler mal Zähler und Nenner mal Nenner. Kürze vorher, wenn ein Zähler und ein Nenner einen gemeinsamen Teiler haben. Gemischte Zahlen schreibst du zuerst als unechte Brüche.',
    'frac.mul-div.summary.mul-picture':
      'Zwei Drittel von drei Vierteln: sechs von zwölf Feldern, {eq}.',
    'frac.mul-div.summary.div': 'Dividieren',
    'frac.mul-div.summary.div-rule':
      'Durch einen Bruch teilen heisst mit seinem Kehrwert multiplizieren. Haben beide Zahlen den gleichen Nenner, teilst du einfach die Zähler: Wie oft passt das eine ins andere?',
    'frac.mul-div.summary.div-whole':
      'Bruch durch ganze Zahl: Geht es auf, teilst du den Zähler ({eq}). Sonst schneidest du die Stücke kleiner, das heisst, du multiplizierst den Nenner ({eq2}).',
    'frac.mul-div.summary.size':
      'Mal einen Bruch unter 1 gibt weniger, durch einen Bruch unter 1 gibt mehr: {rel1} und {rel2}. Mit dieser Grössenprüfung findest du viele Fehler.',
    'frac.mul-div.word.unit': 'Stammbruch',
    'frac.mul-div.word.unit.meaning': 'Ein Bruch mit dem Zähler 1, zum Beispiel ein Achtel.',
    'frac.mul-div.word.improper': 'unechter Bruch',
    'frac.mul-div.word.improper.meaning':
      'Ein Bruch, der 1 oder grösser ist, zum Beispiel neun Viertel.',
    'frac.mul-div.word.of': 'von',
    'frac.mul-div.word.of.meaning':
      '«Zwei Drittel von drei Vierteln» heisst zwei Drittel mal drei Viertel.',
    'frac.mul-div.word.rectangle': 'Rechteckmodell',
    'frac.mul-div.word.rectangle.meaning':
      'Ein Quadrat, in das du einen Bruch als Spalten und den anderen als Zeilen einzeichnest. Die Felder in beiden Teilen sind das Produkt.',
    'frac.mul-div.word.cancel': 'vor dem Ausrechnen kürzen',
    'frac.mul-div.word.cancel.meaning':
      'Einen Zähler und einen Nenner durch die gleiche Zahl teilen, bevor du multiplizierst.',
    'frac.mul-div.word.reciprocal': 'Kehrwert',
    'frac.mul-div.word.reciprocal.meaning':
      'Der umgedrehte Bruch: Der Kehrwert von drei Achteln ist acht Drittel. Durch einen Bruch teilen heisst mit dem Kehrwert multiplizieren.',

    'frac.mul-div.use.everyday': 'Im Alltag',
    'frac.mul-div.use.recipe':
      'Ein Rezept für vier Personen braucht {f} l Milch. Du kochst für zwei, also brauchst du die Hälfte: {eq} l. Das sind 375 ml.',
    'frac.mul-div.use.glasses':
      'Eine Flasche enthält anderthalb Liter. Wie viele Gläser zu einem Viertelliter kannst du damit füllen? {eq}: sechs Gläser.',
    'frac.mul-div.use.tablets.who': 'Fachfrau Gesundheit EFZ',
    'frac.mul-div.use.tablets':
      'Eine Patientin nimmt fünf Tage lang dreimal täglich eine halbe Tablette. Für die ganze Zeit stellt die Fachfrau {eq} Tabletten bereit.',
    'frac.mul-div.use.kitchen.who': 'Koch EFZ',
    'frac.mul-div.use.kitchen':
      'Statt 30 Gästen kommen nur 20, also {f} der Gäste. Für die Sauce braucht der Koch darum statt {k} kg Butter nur noch {eq} kg.',
    'frac.mul-div.use.later.who': 'Weiter in der Mathematik',
    'frac.mul-div.use.later':
      'Brüche multiplizieren und dividieren brauchst du vor allem später in der Mathematik. In der Wahrscheinlichkeitsrechnung multipliziert man entlang eines Pfads: Eine Münze zeigt mit der Wahrscheinlichkeit {h} Kopf, ein Würfel mit {s} eine Zahl unter 3. Beides zusammen: {eq}. Auch Bruchterme, Gleichungen mit Brüchen und Prozentänderungen bauen darauf auf.',
  },
  'fr-CH': {
    'frac.mul.whole.lesson.explain': `Trois fois deux cinquièmes${NBSP}: deux cinquièmes, plus deux cinquièmes, plus deux cinquièmes. Les cinquièmes restent des cinquièmes, tu comptes seulement les parts${NBSP}: six cinquièmes, {eq}. Cinq cinquièmes font un entier, cela fait donc un entier et un cinquième${NBSP}: {mixed}.`,
    'frac.div.whole.lesson.fit': `Combien de fois {u} entre-t-il dans 2${NNBSP}? Chaque entier contient cinq cinquièmes, deux entiers en contiennent dix${NBSP}: {eq}. Diviser par une fraction unitaire, c’est compter combien de fois elle entre.`,
    'frac.div.whole.lesson.share': `Partage {f} d’un gâteau équitablement entre deux personnes. Trois morceaux ne se partagent pas en deux tas égaux. Coupe donc chaque quart en deux${NBSP}: cela fait six huitièmes. Chaque personne reçoit trois huitièmes${NBSP}: {eq}.`,
    'frac.mul.lesson.rectangle': `Prends trois quarts de la largeur du carré, et de cela deux tiers de la hauteur. Si tu partages le carré en trois fois quatre cases égales, six des douze cases se trouvent dans le rectangle en haut à gauche. Les deux tiers de trois quarts font six douzièmes, donc un demi${NBSP}: {eq}.`,
    'frac.mul.lesson.count': `Numérateur fois numérateur compte les cases que tu as prises${NBSP}: {top}. Dénominateur fois dénominateur compte toutes les cases${NBSP}: {bottom}. C’est pourquoi on calcule numérateur fois numérateur et dénominateur fois dénominateur.`,
    'frac.mul.lesson.cancel': `Fraction fois fraction donne une seule fraction. Tu peux donc simplifier chaque numérateur avec chaque dénominateur avant de calculer${NBSP}: {eq}. Ainsi, les nombres restent petits, et à la fin, il n’y a plus rien à simplifier.`,
    'frac.div.lesson.fit': `Combien de fois {u} entre-t-il dans {f}${NNBSP}? Écris {f} sous forme de six huitièmes. Six huitièmes contiennent un huitième exactement six fois${NBSP}: {eq}.`,
    'frac.div.lesson.reciprocal': `Diviser par un huitième donne la même chose que multiplier par 8${NBSP}: {eq1}. Trois huitièmes, c’est trois fois plus grand, donc tu divises encore par 3. Fois 8 et divisé par 3, c’est fois {r}${NBSP}: {eq2}. {r} est l’inverse de {y}${NBSP}: le numérateur et le dénominateur échangent leur place.`,

    'frac.mul-div.summary.mul-whole': 'Nombre entier fois fraction',
    'frac.mul-div.summary.mul-whole-rule':
      'Multiplie le numérateur, le dénominateur reste. Les parts gardent leur taille, il y en a seulement plus. Si le résultat est plus grand que 1, écris-le en nombre mixte.',
    'frac.mul-div.summary.mul-whole-picture': `Trois fois deux cinquièmes font six cinquièmes${NBSP}: {eq}.`,
    'frac.mul-div.summary.mul': 'Fraction fois fraction',
    'frac.mul-div.summary.mul-rule': `«${NNBSP}De${NNBSP}» veut dire «${NNBSP}fois${NNBSP}». Calcule numérateur fois numérateur et dénominateur fois dénominateur. Simplifie avant, si un numérateur et un dénominateur ont un diviseur commun. Écris d’abord les nombres mixtes sous forme de fractions impropres.`,
    'frac.mul-div.summary.mul-picture': `Les deux tiers de trois quarts${NBSP}: six cases sur douze, {eq}.`,
    'frac.mul-div.summary.div': 'Diviser',
    'frac.mul-div.summary.div-rule': `Diviser par une fraction, c’est multiplier par son inverse. Si les deux nombres ont le même dénominateur, divise simplement les numérateurs${NBSP}: combien de fois l’un entre-t-il dans l’autre${NNBSP}?`,
    'frac.mul-div.summary.div-whole': `Fraction divisée par un nombre entier${NBSP}: si c’est possible, divise le numérateur ({eq}). Sinon, coupe les parts plus petites, c’est-à-dire multiplie le dénominateur ({eq2}).`,
    'frac.mul-div.summary.size': `Fois une fraction plus petite que 1 donne moins, divisé par une fraction plus petite que 1 donne plus${NBSP}: {rel1} et {rel2}. Ce contrôle de grandeur permet de trouver beaucoup d’erreurs.`,
    'frac.mul-div.word.unit': 'fraction unitaire',
    'frac.mul-div.word.unit.meaning':
      'Une fraction dont le numérateur est 1, par exemple un huitième.',
    'frac.mul-div.word.improper': 'fraction impropre',
    'frac.mul-div.word.improper.meaning':
      'Une fraction égale à 1 ou plus grande, par exemple neuf quarts.',
    'frac.mul-div.word.of': 'de',
    'frac.mul-div.word.of.meaning': `«${NNBSP}Les deux tiers de trois quarts${NNBSP}» veut dire deux tiers fois trois quarts.`,
    'frac.mul-div.word.rectangle': 'modèle du rectangle',
    'frac.mul-div.word.rectangle.meaning':
      'Un carré dans lequel tu dessines une fraction en colonnes et l’autre en lignes. Les cases dans les deux parties forment le produit.',
    'frac.mul-div.word.cancel': 'simplifier avant de calculer',
    'frac.mul-div.word.cancel.meaning':
      'Diviser un numérateur et un dénominateur par le même nombre avant de multiplier.',
    'frac.mul-div.word.reciprocal': 'inverse',
    'frac.mul-div.word.reciprocal.meaning': `La fraction retournée${NBSP}: l’inverse de trois huitièmes est huit tiers. Diviser par une fraction, c’est multiplier par son inverse.`,

    'frac.mul-div.use.everyday': 'Au quotidien',
    'frac.mul-div.use.recipe': `Une recette pour quatre personnes demande {f} l de lait. Tu cuisines pour deux, il te faut donc la moitié${NBSP}: {eq} l. Cela fait 375 ml.`,
    'frac.mul-div.use.glasses': `Une bouteille contient un litre et demi. Combien de verres d’un quart de litre peux-tu remplir${NNBSP}? {eq}${NBSP}: six verres.`,
    'frac.mul-div.use.tablets.who': 'Assistante en soins et santé communautaire CFC',
    'frac.mul-div.use.tablets':
      'Une patiente prend un demi-comprimé trois fois par jour pendant cinq jours. Pour toute la durée, l’assistante prépare {eq} comprimés.',
    'frac.mul-div.use.kitchen.who': 'Cuisinier CFC',
    'frac.mul-div.use.kitchen':
      'Au lieu de 30 invités, seuls 20 viennent, donc les {f} des invités. Pour la sauce, le cuisinier n’utilise plus que {eq} kg de beurre au lieu de {k} kg.',
    'frac.mul-div.use.later.who': 'Pour la suite des maths',
    'frac.mul-div.use.later': `Multiplier et diviser des fractions te servira surtout plus tard en mathématiques. En probabilités, on multiplie le long d’un chemin${NBSP}: une pièce montre face avec la probabilité {h}, un dé montre un nombre plus petit que 3 avec la probabilité {s}. Les deux ensemble${NBSP}: {eq}. Les expressions et les équations avec des fractions et les variations en pourcentage reposent aussi là-dessus.`,
  },
  'it-CH': {
    'frac.mul.whole.lesson.explain':
      'Tre volte due quinti: due quinti, più due quinti, più due quinti. I quinti restano quinti, conti solo le parti: sei quinti, {eq}. Cinque quinti fanno un intero, quindi è un intero e un quinto: {mixed}.',
    'frac.div.whole.lesson.fit':
      'Quante volte ci sta {u} in 2? Ogni intero contiene cinque quinti, due interi ne contengono dieci: {eq}. Dividere per una frazione unitaria significa contare quante volte ci sta.',
    'frac.div.whole.lesson.share':
      'Dividi {f} di una torta in modo giusto tra due persone. Tre pezzi non si dividono in due mucchi uguali. Taglia quindi ogni quarto in due: sono sei ottavi. Ogni persona riceve tre ottavi: {eq}.',
    'frac.mul.lesson.rectangle':
      'Prendi tre quarti della larghezza del quadrato, e di questa parte due terzi dell’altezza. Se dividi il quadrato in tre per quattro caselle uguali, sei delle dodici caselle si trovano nel rettangolo in alto a sinistra. I due terzi di tre quarti sono sei dodicesimi, cioè un mezzo: {eq}.',
    'frac.mul.lesson.count':
      'Numeratore per numeratore conta le caselle che hai preso: {top}. Denominatore per denominatore conta tutte le caselle: {bottom}. Per questo si calcola numeratore per numeratore e denominatore per denominatore.',
    'frac.mul.lesson.cancel':
      'Frazione per frazione dà un’unica frazione. Perciò puoi semplificare ogni numeratore con ogni denominatore prima di calcolare: {eq}. Così i numeri restano piccoli, e alla fine non c’è più niente da semplificare.',
    'frac.div.lesson.fit':
      'Quante volte ci sta {u} in {f}? Scrivi {f} come sei ottavi. Sei ottavi contengono un ottavo esattamente sei volte: {eq}.',
    'frac.div.lesson.reciprocal':
      'Dividere per un ottavo dà lo stesso risultato che moltiplicare per 8: {eq1}. Tre ottavi sono tre volte più grandi, quindi dividi ancora per 3. Per 8 e diviso 3 significa per {r}: {eq2}. {r} è il reciproco di {y}: numeratore e denominatore si scambiano il posto.',

    'frac.mul-div.summary.mul-whole': 'Numero intero per frazione',
    'frac.mul-div.summary.mul-whole-rule':
      'Moltiplica il numeratore, il denominatore resta. Le parti restano grandi uguali, diventano solo di più. Se il risultato è maggiore di 1, scrivilo come numero misto.',
    'frac.mul-div.summary.mul-whole-picture': 'Tre volte due quinti fanno sei quinti: {eq}.',
    'frac.mul-div.summary.mul': 'Frazione per frazione',
    'frac.mul-div.summary.mul-rule':
      '«Di» significa «per». Calcola numeratore per numeratore e denominatore per denominatore. Semplifica prima, se un numeratore e un denominatore hanno un divisore comune. Scrivi prima i numeri misti come frazioni improprie.',
    'frac.mul-div.summary.mul-picture': 'I due terzi di tre quarti: sei caselle su dodici, {eq}.',
    'frac.mul-div.summary.div': 'Dividere',
    'frac.mul-div.summary.div-rule':
      'Dividere per una frazione significa moltiplicare per il suo reciproco. Se i due numeri hanno lo stesso denominatore, dividi semplicemente i numeratori: quante volte ci sta l’uno nell’altro?',
    'frac.mul-div.summary.div-whole':
      'Frazione divisa per un numero intero: se è possibile, dividi il numeratore ({eq}). Altrimenti taglia le parti più piccole, cioè moltiplica il denominatore ({eq2}).',
    'frac.mul-div.summary.size':
      'Per una frazione minore di 1 dà meno, diviso una frazione minore di 1 dà di più: {rel1} e {rel2}. Con questo controllo della grandezza trovi molti errori.',
    'frac.mul-div.word.unit': 'frazione unitaria',
    'frac.mul-div.word.unit.meaning': 'Una frazione con numeratore 1, per esempio un ottavo.',
    'frac.mul-div.word.improper': 'frazione impropria',
    'frac.mul-div.word.improper.meaning':
      'Una frazione uguale a 1 o maggiore, per esempio nove quarti.',
    'frac.mul-div.word.of': 'di',
    'frac.mul-div.word.of.meaning':
      '«I due terzi di tre quarti» significa due terzi per tre quarti.',
    'frac.mul-div.word.rectangle': 'modello del rettangolo',
    'frac.mul-div.word.rectangle.meaning':
      'Un quadrato in cui disegni una frazione come colonne e l’altra come righe. Le caselle in entrambe le parti sono il prodotto.',
    'frac.mul-div.word.cancel': 'semplificare prima di calcolare',
    'frac.mul-div.word.cancel.meaning':
      'Dividere un numeratore e un denominatore per lo stesso numero prima di moltiplicare.',
    'frac.mul-div.word.reciprocal': 'reciproco',
    'frac.mul-div.word.reciprocal.meaning':
      'La frazione capovolta: il reciproco di tre ottavi è otto terzi. Dividere per una frazione significa moltiplicare per il suo reciproco.',

    'frac.mul-div.use.everyday': 'Nella vita di tutti i giorni',
    'frac.mul-div.use.recipe':
      'Una ricetta per quattro persone richiede {f} l di latte. Cucini per due, quindi ti serve la metà: {eq} l. Sono 375 ml.',
    'frac.mul-div.use.glasses':
      'Una bottiglia contiene un litro e mezzo. Quanti bicchieri da un quarto di litro puoi riempire? {eq}: sei bicchieri.',
    'frac.mul-div.use.tablets.who': 'Operatrice sociosanitaria AFC',
    'frac.mul-div.use.tablets':
      'Una paziente prende mezza compressa tre volte al giorno per cinque giorni. Per tutto il periodo vengono preparate {eq} compresse.',
    'frac.mul-div.use.kitchen.who': 'Cuoco AFC',
    'frac.mul-div.use.kitchen':
      'Invece di 30 ospiti ne vengono solo 20, cioè i {f} degli ospiti. Per la salsa servono quindi solo {eq} kg di burro invece di {k} kg.',
    'frac.mul-div.use.later.who': 'Avanti in matematica',
    'frac.mul-div.use.later':
      'Moltiplicare e dividere frazioni ti servirà soprattutto più avanti in matematica. Nel calcolo delle probabilità si moltiplica lungo un percorso: una moneta mostra testa con probabilità {h}, un dado mostra un numero minore di 3 con probabilità {s}. Le due cose insieme: {eq}. Anche le espressioni e le equazioni con frazioni e le variazioni percentuali si basano su questo.',
  },
  en: {
    'frac.mul.whole.lesson.explain':
      'Three times two fifths: two fifths, and two fifths, and two fifths. Fifths stay fifths, you only count the pieces: six fifths, {eq}. Five fifths make one whole, so that is one whole and one fifth: {mixed}.',
    'frac.div.whole.lesson.fit':
      'How many times does {u} fit into 2? Every whole holds five fifths, two wholes hold ten: {eq}. Dividing by a unit fraction means counting how often it fits.',
    'frac.div.whole.lesson.share':
      'Share {f} of a tart fairly between two people. Three pieces do not split into two equal heaps. So cut every quarter in two: that makes six eighths. Each person gets three eighths: {eq}.',
    'frac.mul.lesson.rectangle':
      'Take three quarters of the width of the square, and of that two thirds of the height. If you divide the square into three by four equal cells, six of the twelve cells lie in the rectangle at the top left. Two thirds of three quarters are six twelfths, that is one half: {eq}.',
    'frac.mul.lesson.count':
      'Numerator times numerator counts the cells you took: {top}. Denominator times denominator counts all the cells: {bottom}. That is why you multiply numerator by numerator and denominator by denominator.',
    'frac.mul.lesson.cancel':
      'Fraction times fraction is one single fraction. So before multiplying you may reduce any numerator with any denominator: {eq}. That keeps the numbers small, and at the end there is nothing left to reduce.',
    'frac.div.lesson.fit':
      'How many times does {u} fit into {f}? Write {f} as six eighths. Six eighths hold one eighth exactly six times: {eq}.',
    'frac.div.lesson.reciprocal':
      'Dividing by one eighth gives the same as multiplying by 8: {eq1}. Three eighths are three times as big, so you also divide by 3. Times 8 and divided by 3 is times {r}: {eq2}. {r} is the reciprocal of {y}: numerator and denominator swap places.',

    'frac.mul-div.summary.mul-whole': 'Whole number times fraction',
    'frac.mul-div.summary.mul-whole-rule':
      'Multiply the numerator, the denominator stays. The pieces keep their size, there are just more of them. If the result is more than 1, write it as a mixed number.',
    'frac.mul-div.summary.mul-whole-picture': 'Three times two fifths are six fifths: {eq}.',
    'frac.mul-div.summary.mul': 'Fraction times fraction',
    'frac.mul-div.summary.mul-rule':
      '"Of" means "times". Multiply numerator by numerator and denominator by denominator. Reduce first if a numerator and a denominator have a common factor. Write mixed numbers as improper fractions first.',
    'frac.mul-div.summary.mul-picture': 'Two thirds of three quarters: six of twelve cells, {eq}.',
    'frac.mul-div.summary.div': 'Dividing',
    'frac.mul-div.summary.div-rule':
      'Dividing by a fraction means multiplying by its reciprocal. If both numbers have the same denominator, just divide the numerators: how many times does one fit into the other?',
    'frac.mul-div.summary.div-whole':
      'Fraction divided by a whole number: if it works out, divide the numerator ({eq}). Otherwise cut the pieces smaller, that is, multiply the denominator ({eq2}).',
    'frac.mul-div.summary.size':
      'Times a fraction below 1 gives less, divided by a fraction below 1 gives more: {rel1} and {rel2}. This size check finds many mistakes.',
    'frac.mul-div.word.unit': 'unit fraction',
    'frac.mul-div.word.unit.meaning': 'A fraction with the numerator 1, for example one eighth.',
    'frac.mul-div.word.improper': 'improper fraction',
    'frac.mul-div.word.improper.meaning':
      'A fraction that is 1 or more, for example nine quarters.',
    'frac.mul-div.word.of': 'of',
    'frac.mul-div.word.of.meaning':
      '"Two thirds of three quarters" means two thirds times three quarters.',
    'frac.mul-div.word.rectangle': 'rectangle model',
    'frac.mul-div.word.rectangle.meaning':
      'A square in which you draw one fraction as columns and the other as rows. The cells in both parts are the product.',
    'frac.mul-div.word.cancel': 'reduce before multiplying',
    'frac.mul-div.word.cancel.meaning':
      'Divide a numerator and a denominator by the same number before you multiply.',
    'frac.mul-div.word.reciprocal': 'reciprocal',
    'frac.mul-div.word.reciprocal.meaning':
      'The fraction turned upside down: the reciprocal of three eighths is eight thirds. Dividing by a fraction means multiplying by its reciprocal.',

    'frac.mul-div.use.everyday': 'In everyday life',
    'frac.mul-div.use.recipe':
      'A recipe for four people needs {f} l of milk. You cook for two, so you need half of it: {eq} l. That is 375 ml.',
    'frac.mul-div.use.glasses':
      'A bottle holds one and a half litres. How many glasses of a quarter litre can you fill? {eq}: six glasses.',
    'frac.mul-div.use.tablets.who': 'Healthcare assistant (EFZ)',
    'frac.mul-div.use.tablets':
      'A patient takes half a tablet three times a day for five days. For the whole time, the assistant sets out {eq} tablets.',
    'frac.mul-div.use.kitchen.who': 'A cook (EFZ)',
    'frac.mul-div.use.kitchen':
      'Only 20 of 30 guests come, that is {f} of the guests. For the sauce, the cook now needs only {eq} kg of butter instead of {k} kg.',
    'frac.mul-div.use.later.who': 'Further in mathematics',
    'frac.mul-div.use.later':
      'You will need to multiply and divide fractions mostly later in mathematics. In probability, you multiply along a path: a coin shows heads with probability {h}, a die shows a number below 3 with probability {s}. Both together: {eq}. Algebraic fractions, equations with fractions and percent changes build on it too.',
  },
  rm: {
    'frac.mul.whole.lesson.explain':
      'Trais giadas dus tschintgavels: dus tschintgavels, plus dus tschintgavels, plus dus tschintgavels. Tschintgavels restan tschintgavels, ti dumbras mo ils tocs: sis tschintgavels, {eq}. Tschintg tschintgavels fan in entir, pia è quai in entir ed in tschintgavel: {mixed}.',
    'frac.div.whole.lesson.fit':
      'Quantas giadas cabe {u} en 2? Mintga entir ha tschintg tschintgavels, dus entirs han diesch: {eq}. Divider tras ina fracziun unitara vul dir dumbrar quantas giadas ch’ella cabe.',
    'frac.div.whole.lesson.share':
      'Parta {f} d’ina tuorta gist tranter duas persunas. Trais tocs na sa laschan betg partir en dus mantuns eguals. Taglia pia mintga quart en dus: quai èn sis otgavels. Mintga persuna survegn trais otgavels: {eq}.',
    'frac.mul.lesson.rectangle':
      'Prenda trais quarts da la ladezza dal quadrat e da quai dus terzs da l’autezza. Sche ti partas il quadrat en trais giada quatter fields eguals, èn sis dals dudesch fields en il rectangul sura a sanestra. Dus terzs da trais quarts èn sis dudeschavels, pia in mez: {eq}.',
    'frac.mul.lesson.count':
      'Dumbrader giada dumbrader dumbra ils fields che ti has prendì: {top}. Numnader giada numnader dumbra tut ils fields: {bottom}. Perquai quintas ti dumbrader giada dumbrader e numnader giada numnader.',
    'frac.mul.lesson.cancel':
      'Fracziun giada fracziun dat ina sulet fracziun. Perquai pos ti scursanir mintga dumbrader cun mintga numnader avant che quintar: {eq}. Uschia restan ils dumbers pitschens, e la fin na resta nagut da scursanir.',
    'frac.div.lesson.fit':
      'Quantas giadas cabe {u} en {f}? Scriva {f} sco sis otgavels. Sis otgavels cuntegnan in otgavel exactamain sis giadas: {eq}.',
    'frac.div.lesson.reciprocal':
      'Divider tras in otgavel dat il medem sco multiplitgar cun 8: {eq1}. Trais otgavels èn trais giadas pli gronds, pia divideschas ti anc tras 3. Giada 8 e tras 3 vul dir giada {r}: {eq2}. {r} è la valur inversa da {y}: dumbrader e numnader barattan la plazza.',

    'frac.mul-div.summary.mul-whole': 'Dumber entir giada fracziun',
    'frac.mul-div.summary.mul-whole-rule':
      'Multiplitgescha il dumbrader, il numnader resta. Ils tocs restan tuttina gronds, i dat mo dapli. Sch’il resultat è pli grond che 1, scriva el sco dumber maschadà.',
    'frac.mul-div.summary.mul-whole-picture':
      'Trais giadas dus tschintgavels èn sis tschintgavels: {eq}.',
    'frac.mul-div.summary.mul': 'Fracziun giada fracziun',
    'frac.mul-div.summary.mul-rule':
      '«Da» vul dir «giada». Quinta dumbrader giada dumbrader e numnader giada numnader. Scursanescha ordavant, sch’in dumbrader ed in numnader han in divisur cuminaivel. Scriva l’emprim ils dumbers maschadads sco fracziuns nunpropras.',
    'frac.mul-div.summary.mul-picture': 'Dus terzs da trais quarts: sis da dudesch fields, {eq}.',
    'frac.mul-div.summary.div': 'Divider',
    'frac.mul-div.summary.div-rule':
      'Divider tras ina fracziun vul dir multiplitgar cun sia valur inversa. Sch’omadus dumbers han il medem numnader, divideschas ti simplamain ils dumbraders: Quantas giadas cabe l’in en l’auter?',
    'frac.mul-div.summary.div-whole':
      'Fracziun tras dumber entir: Sch’i va si, divideschas ti il dumbrader ({eq}). Uschiglio tagliast ti ils tocs pli pitschens, quai vul dir che ti multiplitgeschas il numnader ({eq2}).',
    'frac.mul-div.summary.size':
      'Giada ina fracziun sut 1 dat main, tras ina fracziun sut 1 dat dapli: {rel1} e {rel2}. Cun quest controll da la grondezza chattas ti blers sbagls.',
    'frac.mul-div.word.unit': 'fracziun unitara',
    'frac.mul-div.word.unit.meaning': 'Ina fracziun cun il dumbrader 1, per exempel in otgavel.',
    'frac.mul-div.word.improper': 'fracziun nunpropra',
    'frac.mul-div.word.improper.meaning':
      'Ina fracziun che è 1 u pli gronda, per exempel nov quarts.',
    'frac.mul-div.word.of': 'da',
    'frac.mul-div.word.of.meaning':
      '«Dus terzs da trais quarts» vul dir dus terzs giada trais quarts.',
    'frac.mul-div.word.rectangle': 'model dal rectangul',
    'frac.mul-div.word.rectangle.meaning':
      'In quadrat, en il qual ti dissegnas ina fracziun sco colonnas e l’autra sco lingias. Ils fields en omaduas parts èn il product.',
    'frac.mul-div.word.cancel': 'scursanir avant che quintar',
    'frac.mul-div.word.cancel.meaning':
      'Divider in dumbrader ed in numnader tras il medem dumber avant che multiplitgar.',
    'frac.mul-div.word.reciprocal': 'valur inversa',
    'frac.mul-div.word.reciprocal.meaning':
      'La fracziun volvida: La valur inversa da trais otgavels è otg terzs. Divider tras ina fracziun vul dir multiplitgar cun sia valur inversa.',

    'frac.mul-div.use.everyday': 'En il mintgadi',
    'frac.mul-div.use.recipe':
      'In recept per quatter persunas dovra {f} l latg. Ti cuschinas per duas, pia dovras ti la mesadad: {eq} l. Quai èn 375 ml.',
    'frac.mul-div.use.glasses':
      'Ina buttiglia cuntegna in liter e mez. Quants magiels d’in quart liter pos ti emplenir? {eq}: sis magiels.',
    'frac.mul-div.use.tablets.who': 'Spezialista da sanadad EFZ',
    'frac.mul-div.use.tablets':
      'Ina pazienta prenda durant tschintg dis trais giadas al di ina mesa tabletta. Per l’entir temp prepara la spezialista {eq} tablettas.',
    'frac.mul-div.use.kitchen.who': 'Cuschinier EFZ',
    'frac.mul-div.use.kitchen':
      'Empè da 30 giasts vegnan mo 20, pia {f} dals giasts. Per la sosa dovra il cuschinier perquai mo pli {eq} kg paintg empè da {k} kg.',
    'frac.mul-div.use.later.who': 'Vinavant en la matematica',
    'frac.mul-div.use.later':
      'Multiplitgar e divider fracziuns dovras ti surtut pli tard en la matematica. En il quint da probabilitad multiplitgescha ins lung ina via: Ina munaida mussa cun la probabilitad {h} il chau, in dadi cun {s} in dumber sut 3. Omadus ensemen: {eq}. Era terms ed equaziuns cun fracziuns e midadas da pertschient sa basan sin quai.',
  },
}
