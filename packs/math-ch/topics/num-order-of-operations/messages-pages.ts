/**
 * Messages of the lessons, the summary and the "Wozu?" cards of
 * num.order-of-operations (theory.md sections 8, 9 and 11). Romansh is
 * AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

const S = 'num.order-of-operations.summary'
const U = 'num.order-of-operations.use'

/** French spacing: a narrow no-break space before ? ! ; and a no-break space before :. */
const french = (m: Readonly<Record<string, string>>): Record<string, string> =>
  Object.fromEntries(
    Object.entries(m).map(([k, v]) => [
      k,
      v.replace(/ ([?!;])/g, `${NNBSP}$1`).replace(/ :/g, `${NBSP}:`),
    ]),
  )

export const pageMessages: Messages = {
  'de-CH': {
    'num.ops.order.lesson.receipt':
      'Ein Kassenzettel: ein Eintritt für 3 Fr. und 4 Snacks zu je 5 Fr. Als Term: {term}. Zuerst jede Zeile: {line}. Dann das Total: {total}. Darum kommt Punkt vor Strich.',
    'num.ops.order.lesson.rule':
      'Punkt vor Strich: Mal und Geteilt rechnest du vor Plus und Minus. Rechnungen der gleichen Stufe rechnest du von links nach rechts. Schreibe nach jedem Schritt den ganzen Term neu.',
    'num.ops.order.lesson.tree':
      'Im Rechenbaum stehen die Zahlen oben. Zwei Zahlen treffen sich bei ihrer Rechnung: 6 und 4 beim Mal, {a}, und ebenso 3 und 5, {b}. Dann treffen sich die Ergebnisse beim Plus: {sum}. Die letzte Rechnung steht ganz unten.',
    'num.ops.order.lesson.same':
      'Bei gleicher Stufe gilt: von links nach rechts. {eq}: zuerst 6 zurück, dann 4 vorwärts. Wer zuerst {part} rechnet, rechnet {wrong}, und das ist ein anderer Term.',
    'num.ops.brackets.lesson.first':
      'Eine Klammer heisst: Das zuerst. {with}, aber ohne Klammer {without}. Im Rechenbaum hebt die Klammer den Treffpunkt nach oben: 3 und 4 treffen sich zuerst.',
    'num.ops.brackets.lesson.nested':
      'Stehen Klammern in Klammern, beginnst du innen. Bei {term} zuerst {inner}, dann {next}.',
    'num.ops.laws.lesson.swap':
      'Bei Plus und Mal darfst du vertauschen und anders zusammenfassen. Suche Partner, die eine runde Zahl geben: {mul}, und {mulValue}. Ebenso {add}, und {addValue}.',
    'num.ops.laws.lesson.near':
      '{task} ist schwer, aber 100 mal 6 ist leicht. 99 Sechser sind 100 Sechser weniger einen Sechser: {eq}, also {value}. Im Rechteck 100 mal 6 ist ein Streifen 1 mal 6 zu viel.',

    [`${S}.h-order`]: 'Punkt vor Strich',
    [`${S}.order`]:
      'Mal und Geteilt (Punktrechnungen) kommen vor Plus und Minus (Strichrechnungen).',
    [`${S}.same`]: 'Bei gleicher Stufe rechnest du von links nach rechts.',
    [`${S}.tree`]:
      'Der Rechenbaum zeigt die Reihenfolge: Die Zahlen stehen oben, die letzte Rechnung unten.',
    [`${S}.h-brackets`]: 'Klammern',
    [`${S}.brackets`]:
      'Was in der Klammer steht, rechnest du zuerst. Bei Klammern in Klammern beginnst du innen.',
    [`${S}.h-laws`]: 'Geschickt rechnen',
    [`${S}.laws`]:
      'Vertauschungsgesetz: {comm}. Verbindungsgesetz: {assoc}. Verteilungsgesetz: {dist}. Bei Minus und Geteilt gelten das Vertauschungs- und das Verbindungsgesetz nicht.',
    [`${S}.area`]: 'Das Rechteck 7 mal 13 besteht aus 7 mal 10 und 7 mal 3: {eq}.',
    [`${S}.clever`]:
      'Fast runde Zahlen: {near}. Gemeinsamer Faktor: {gather}. Aber Vorsicht: Über ein Produkt wird nicht verteilt. {wrong}, nicht {notThis}.',
    [`${S}.word.term`]: 'Term',
    [`${S}.meaning.term`]: 'Eine Rechnung aus Zahlen, Rechenzeichen und manchmal Klammern.',
    [`${S}.word.dot`]: 'Punkt vor Strich',
    [`${S}.meaning.dot`]: 'Mal und Geteilt kommen vor Plus und Minus.',
    [`${S}.word.bracket`]: 'Klammer',
    [`${S}.meaning.bracket`]: 'Zeigt, was zuerst gerechnet wird.',
    [`${S}.word.comm`]: 'Vertauschungsgesetz',
    [`${S}.meaning.comm`]: 'Bei Plus und Mal darfst du die Zahlen vertauschen.',
    [`${S}.word.assoc`]: 'Verbindungsgesetz',
    [`${S}.meaning.assoc`]: 'Bei Plus und Mal darfst du die Klammern anders setzen.',
    [`${S}.word.dist`]: 'Verteilungsgesetz',
    [`${S}.meaning.dist`]: 'Ein Faktor vor einer Klammer wird auf jeden Teil der Summe verteilt.',

    [`${U}.pool.who`]: 'Eine Familie im Hallenbad',
    [`${U}.pool.said`]:
      'Drei Kinder zahlen je 4 Fr., zwei Erwachsene je 6 Fr. An der Kasse: {eq} Fr. Jede Zeile auf dem Zettel ist ein Produkt, das Total eine Summe.',
    [`${U}.cook.who`]: 'Eine Köchin EFZ',
    [`${U}.cook.said`]:
      'Sie rechnet ein Menü für 12 Gäste: Hauptgang zu 8 Fr. und Dessert zu 3 Fr. pro Person. Beide Teile haben den Faktor 12: {eq}, also {total} Fr.',
    [`${U}.office.who`]: 'Ein Kaufmann EFZ',
    [`${U}.office.said`]:
      'In der Tabelle schreibt er die Formel =3*45+2*85+12: 3 Stück zu 45 Fr., 2 Stück zu 85 Fr. und 12 Fr. Versand. Das Programm rechnet Punkt vor Strich: {eq} Fr. Mit falschen Klammern käme ein anderes Total heraus.',
    [`${U}.office.said.spoken`]:
      'In der Tabelle schreibt er die Formel: gleich 3 mal 45 plus 2 mal 85 plus 12. Das sind 3 Stück zu 45 Franken, 2 Stück zu 85 Franken und 12 Franken Versand. Das Programm rechnet Punkt vor Strich: {eq} Franken. Mit falschen Klammern käme ein anderes Total heraus.',
    [`${U}.code.who`]: 'Eine Informatikerin EFZ',
    [`${U}.code.said`]:
      'Sie programmiert den Durchschnitt von zwei Werten. Richtig ist {right}. Ohne Klammer rechnet der Computer {wrong}: Punkt vor Strich gilt auch für ihn.',
    [`${U}.power.who`]: 'Ein Elektroinstallateur EFZ',
    [`${U}.power.said`]:
      'Er zählt die Leistung der Geräte in einer Küche zusammen: 8 Lampen zu 12 W und ein Backofen mit {oven} W. {eq}, also braucht die Küche {total} W.',
  },
  'fr-CH': french({
    'num.ops.order.lesson.receipt':
      'Un ticket de caisse : une entrée à 3 francs et 4 en-cas à 5 francs chacun. En une expression : {term}. D’abord chaque ligne : {line}. Puis le total : {total}. Voilà pourquoi on multiplie avant d’additionner.',
    'num.ops.order.lesson.rule':
      'Les multiplications et les divisions passent avant les additions et les soustractions. Les opérations du même niveau se calculent de gauche à droite. Après chaque étape, récris toute l’expression.',
    'num.ops.order.lesson.tree':
      'Dans l’arbre de calcul, les nombres sont en haut. Deux nombres se rejoignent à leur opération : 6 et 4 à la multiplication, {a}, et de même 3 et 5, {b}. Puis les résultats se rejoignent à l’addition : {sum}. La dernière opération est tout en bas.',
    'num.ops.order.lesson.same':
      'Au même niveau, on calcule de gauche à droite. {eq} : d’abord reculer de 6, puis avancer de 4. Qui calcule d’abord {part} calcule {wrong}, et c’est une autre expression.',
    'num.ops.brackets.lesson.first':
      'Une parenthèse veut dire : ceci d’abord. {with}, mais sans parenthèses {without}. Dans l’arbre, la parenthèse fait monter le point de rencontre : 3 et 4 se rejoignent en premier.',
    'num.ops.brackets.lesson.nested':
      'Avec des parenthèses dans des parenthèses, on commence à l’intérieur. Dans {term}, d’abord {inner}, puis {next}.',
    'num.ops.laws.lesson.swap':
      'Pour l’addition et la multiplication, tu peux changer l’ordre et regrouper autrement. Cherche des partenaires qui donnent un nombre rond : {mul}, et {mulValue}. De même {add}, et {addValue}.',
    'num.ops.laws.lesson.near':
      '{task} est difficile, mais 100 fois 6 est facile. 99 fois 6, c’est 100 fois 6 moins une fois 6 : {eq}, donc {value}. Dans le rectangle de 100 sur 6, une bande de 1 sur 6 est en trop.',

    [`${S}.h-order`]: 'Priorité des opérations',
    [`${S}.order`]: 'La multiplication et la division passent avant l’addition et la soustraction.',
    [`${S}.same`]: 'Au même niveau, on calcule de gauche à droite.',
    [`${S}.tree`]:
      'L’arbre de calcul montre l’ordre : les nombres sont en haut, la dernière opération en bas.',
    [`${S}.h-brackets`]: 'Parenthèses',
    [`${S}.brackets`]:
      'Ce qui est entre parenthèses se calcule d’abord. Avec des parenthèses imbriquées, on commence à l’intérieur.',
    [`${S}.h-laws`]: 'Calculer astucieusement',
    [`${S}.laws`]:
      'Commutativité : {comm}. Associativité : {assoc}. Distributivité : {dist}. Pour la soustraction et la division, la commutativité et l’associativité ne valent pas.',
    [`${S}.area`]: 'Le rectangle de 7 sur 13 se compose de 7 sur 10 et de 7 sur 3 : {eq}.',
    [`${S}.clever`]:
      'Nombres presque ronds : {near}. Facteur commun : {gather}. Attention : on ne distribue pas sur un produit. {wrong}, et non {notThis}.',
    [`${S}.word.term`]: 'Expression',
    [`${S}.meaning.term`]:
      'Un calcul fait de nombres, de signes d’opération et parfois de parenthèses.',
    [`${S}.word.dot`]: 'Priorité des opérations',
    [`${S}.meaning.dot`]:
      'La multiplication et la division passent avant l’addition et la soustraction.',
    [`${S}.word.bracket`]: 'Parenthèse',
    [`${S}.meaning.bracket`]: 'Montre ce qui se calcule d’abord.',
    [`${S}.word.comm`]: 'Commutativité',
    [`${S}.meaning.comm`]: 'Pour l’addition et la multiplication, on peut échanger les nombres.',
    [`${S}.word.assoc`]: 'Associativité',
    [`${S}.meaning.assoc`]:
      'Pour l’addition et la multiplication, on peut placer les parenthèses autrement.',
    [`${S}.word.dist`]: 'Distributivité',
    [`${S}.meaning.dist`]:
      'Un facteur devant une parenthèse se distribue sur chaque terme de la somme.',

    [`${U}.pool.who`]: 'Une famille à la piscine couverte',
    [`${U}.pool.said`]:
      'Trois enfants paient 4 francs chacun, deux adultes 6 francs chacun. À la caisse : {eq} francs. Chaque ligne du ticket est un produit, le total une somme.',
    [`${U}.cook.who`]: 'Une cuisinière CFC',
    [`${U}.cook.said`]:
      'Elle calcule un menu pour 12 personnes : plat principal à 8 francs et dessert à 3 francs par personne. Les deux parties ont le facteur 12 : {eq}, donc {total} francs.',
    [`${U}.office.who`]: 'Un employé de commerce CFC',
    [`${U}.office.said`]:
      'Dans le tableur, il écrit la formule =3*45+2*85+12 : 3 articles à 45 francs, 2 articles à 85 francs et 12 francs d’envoi. Le programme respecte la priorité des opérations : {eq} francs. Avec des parenthèses mal placées, le total serait différent.',
    [`${U}.office.said.spoken`]:
      'Dans le tableur, il écrit la formule : égal 3 fois 45 plus 2 fois 85 plus 12. Ce sont 3 articles à 45 francs, 2 articles à 85 francs et 12 francs d’envoi. Le programme respecte la priorité des opérations : {eq} francs. Avec des parenthèses mal placées, le total serait différent.',
    [`${U}.code.who`]: 'Une informaticienne CFC',
    [`${U}.code.said`]:
      'Elle programme la moyenne de deux valeurs. Juste : {right}. Sans parenthèses, l’ordinateur calcule {wrong} : la priorité des opérations vaut aussi pour lui.',
    [`${U}.power.who`]: 'Un installateur-électricien CFC',
    [`${U}.power.said`]:
      'Il additionne la puissance des appareils d’une cuisine : 8 lampes de 12 W et un four de {oven} W. {eq}, la cuisine a donc besoin de {total} W.',
  }),
  'it-CH': {
    'num.ops.order.lesson.receipt':
      'Uno scontrino: un’entrata a 3 franchi e 4 spuntini a 5 franchi l’uno. Come espressione: {term}. Prima ogni riga: {line}. Poi il totale: {total}. Ecco perché si moltiplica prima di addizionare.',
    'num.ops.order.lesson.rule':
      'Moltiplicazioni e divisioni si calcolano prima di addizioni e sottrazioni. Le operazioni dello stesso livello si calcolano da sinistra a destra. Dopo ogni passo riscrivi tutta l’espressione.',
    'num.ops.order.lesson.tree':
      'Nell’albero delle operazioni i numeri stanno in alto. Due numeri si incontrano nella loro operazione: 6 e 4 nella moltiplicazione, {a}, e così anche 3 e 5, {b}. Poi i risultati si incontrano nell’addizione: {sum}. L’ultima operazione sta in fondo.',
    'num.ops.order.lesson.same':
      'Allo stesso livello si calcola da sinistra a destra. {eq}: prima indietro di 6, poi avanti di 4. Chi calcola prima {part} calcola {wrong}, ed è un’altra espressione.',
    'num.ops.brackets.lesson.first':
      'Una parentesi vuol dire: prima questo. {with}, ma senza parentesi {without}. Nell’albero la parentesi sposta in alto il punto d’incontro: 3 e 4 si incontrano per primi.',
    'num.ops.brackets.lesson.nested':
      'Con parentesi dentro parentesi si comincia dall’interno. In {term} prima {inner}, poi {next}.',
    'num.ops.laws.lesson.swap':
      'Nell’addizione e nella moltiplicazione puoi cambiare l’ordine e raggruppare in un altro modo. Cerca coppie che danno un numero tondo: {mul}, e {mulValue}. Allo stesso modo {add}, e {addValue}.',
    'num.ops.laws.lesson.near':
      '{task} è difficile, ma 100 per 6 è facile. 99 volte 6 è 100 volte 6 meno una volta 6: {eq}, quindi {value}. Nel rettangolo 100 per 6 c’è una striscia 1 per 6 di troppo.',

    [`${S}.h-order`]: 'Precedenza delle operazioni',
    [`${S}.order`]: 'Moltiplicazioni e divisioni vengono prima di addizioni e sottrazioni.',
    [`${S}.same`]: 'Allo stesso livello si calcola da sinistra a destra.',
    [`${S}.tree`]:
      'L’albero delle operazioni mostra l’ordine: i numeri stanno in alto, l’ultima operazione in basso.',
    [`${S}.h-brackets`]: 'Parentesi',
    [`${S}.brackets`]:
      'Ciò che sta tra parentesi si calcola per primo. Con parentesi annidate si comincia dall’interno.',
    [`${S}.h-laws`]: 'Calcolare in modo furbo',
    [`${S}.laws`]:
      'Proprietà commutativa: {comm}. Proprietà associativa: {assoc}. Proprietà distributiva: {dist}. Per sottrazione e divisione la proprietà commutativa e quella associativa non valgono.',
    [`${S}.area`]: 'Il rettangolo 7 per 13 è fatto di 7 per 10 e 7 per 3: {eq}.',
    [`${S}.clever`]:
      'Numeri quasi tondi: {near}. Fattore comune: {gather}. Attenzione: su un prodotto non si distribuisce. {wrong}, non {notThis}.',
    [`${S}.word.term`]: 'Espressione',
    [`${S}.meaning.term`]: 'Un calcolo fatto di numeri, segni di operazione e a volte parentesi.',
    [`${S}.word.dot`]: 'Precedenza',
    [`${S}.meaning.dot`]: 'Moltiplicazioni e divisioni vengono prima di addizioni e sottrazioni.',
    [`${S}.word.bracket`]: 'Parentesi',
    [`${S}.meaning.bracket`]: 'Mostra che cosa si calcola per primo.',
    [`${S}.word.comm`]: 'Proprietà commutativa',
    [`${S}.meaning.comm`]: 'Nell’addizione e nella moltiplicazione puoi scambiare i numeri.',
    [`${S}.word.assoc`]: 'Proprietà associativa',
    [`${S}.meaning.assoc`]:
      'Nell’addizione e nella moltiplicazione puoi mettere le parentesi in un altro modo.',
    [`${S}.word.dist`]: 'Proprietà distributiva',
    [`${S}.meaning.dist`]:
      'Un fattore davanti a una parentesi si distribuisce su ogni termine della somma.',

    [`${U}.pool.who`]: 'Una famiglia in piscina coperta',
    [`${U}.pool.said`]:
      'Tre bambini pagano 4 franchi l’uno, due adulti 6 franchi l’uno. Alla cassa: {eq} franchi. Ogni riga dello scontrino è un prodotto, il totale una somma.',
    [`${U}.cook.who`]: 'Una cuoca AFC',
    [`${U}.cook.said`]:
      'Calcola un menu per 12 ospiti: piatto principale a 8 franchi e dessert a 3 franchi a persona. Le due parti hanno il fattore 12: {eq}, quindi {total} franchi.',
    [`${U}.office.who`]: 'Un impiegato di commercio AFC',
    [`${U}.office.said`]:
      'Nel foglio di calcolo scrive la formula =3*45+2*85+12: 3 pezzi a 45 franchi, 2 pezzi a 85 franchi e 12 franchi di spedizione. Il programma rispetta la precedenza: {eq} franchi. Con le parentesi al posto sbagliato il totale sarebbe diverso.',
    [`${U}.office.said.spoken`]:
      'Nel foglio di calcolo scrive la formula: uguale 3 per 45 più 2 per 85 più 12. Sono 3 pezzi a 45 franchi, 2 pezzi a 85 franchi e 12 franchi di spedizione. Il programma rispetta la precedenza: {eq} franchi. Con le parentesi al posto sbagliato il totale sarebbe diverso.',
    [`${U}.code.who`]: 'Un’informatica AFC',
    [`${U}.code.said`]:
      'Programma la media di due valori. Giusto è {right}. Senza parentesi il computer calcola {wrong}: la precedenza vale anche per lui.',
    [`${U}.power.who`]: 'Un installatore elettricista AFC',
    [`${U}.power.said`]:
      'Somma la potenza degli apparecchi di una cucina: 8 lampade da 12 W e un forno da {oven} W. {eq}, quindi la cucina ha bisogno di {total} W.',
  },
  en: {
    'num.ops.order.lesson.receipt':
      'A receipt: one entry at 3 francs and 4 snacks at 5 francs each. As a term: {term}. First each line: {line}. Then the total: {total}. That is why you multiply before you add.',
    'num.ops.order.lesson.rule':
      'Multiplication and division come before addition and subtraction. Operations of the same rank go from left to right. After each step, write the whole term again.',
    'num.ops.order.lesson.tree':
      'In the calculation tree the numbers are at the top. Two numbers meet at their operation: 6 and 4 at the multiplication, {a}, and 3 and 5 as well, {b}. Then the results meet at the addition: {sum}. The last operation is at the bottom.',
    'num.ops.order.lesson.same':
      'Same rank means left to right. {eq}: first back 6, then forward 4. Whoever works out {part} first is working out {wrong}, and that is a different term.',
    'num.ops.brackets.lesson.first':
      'A bracket means: this first. {with}, but without brackets {without}. In the tree the bracket moves the meeting point up: 3 and 4 meet first.',
    'num.ops.brackets.lesson.nested':
      'With brackets inside brackets, start inside. In {term}, first {inner}, then {next}.',
    'num.ops.laws.lesson.swap':
      'With addition and multiplication you may change the order and group differently. Look for partners that make a round number: {mul}, and {mulValue}. In the same way {add}, and {addValue}.',
    'num.ops.laws.lesson.near':
      '{task} is hard, but 100 times 6 is easy. 99 sixes are 100 sixes minus one six: {eq}, so {value}. In the rectangle 100 by 6, one strip 1 by 6 is too much.',

    [`${S}.h-order`]: 'Multiply and divide first',
    [`${S}.order`]: 'Multiplication and division come before addition and subtraction.',
    [`${S}.same`]: 'Operations of the same rank go from left to right.',
    [`${S}.tree`]:
      'The calculation tree shows the order: the numbers at the top, the last operation at the bottom.',
    [`${S}.h-brackets`]: 'Brackets',
    [`${S}.brackets`]:
      'What is in brackets is worked out first. With brackets inside brackets, start inside.',
    [`${S}.h-laws`]: 'Calculating cleverly',
    [`${S}.laws`]:
      'Commutative law: {comm}. Associative law: {assoc}. Distributive law: {dist}. The commutative and associative laws do not hold for subtraction and division.',
    [`${S}.area`]: 'The rectangle 7 by 13 is made of 7 by 10 and 7 by 3: {eq}.',
    [`${S}.clever`]:
      'Nearly round numbers: {near}. A common factor: {gather}. But careful: a product is not shared out. {wrong}, not {notThis}.',
    [`${S}.word.term`]: 'Term',
    [`${S}.meaning.term`]: 'A calculation made of numbers, operation signs and sometimes brackets.',
    [`${S}.word.dot`]: 'Order of operations',
    [`${S}.meaning.dot`]: 'Multiplication and division come before addition and subtraction.',
    [`${S}.word.bracket`]: 'Brackets',
    [`${S}.meaning.bracket`]: 'Show what is worked out first.',
    [`${S}.word.comm`]: 'Commutative law',
    [`${S}.meaning.comm`]: 'With addition and multiplication you may swap the numbers.',
    [`${S}.word.assoc`]: 'Associative law',
    [`${S}.meaning.assoc`]:
      'With addition and multiplication you may set the brackets differently.',
    [`${S}.word.dist`]: 'Distributive law',
    [`${S}.meaning.dist`]:
      'A factor in front of a bracket is shared out over each part of the sum.',

    [`${U}.pool.who`]: 'A family at the indoor pool',
    [`${U}.pool.said`]:
      'Three children pay 4 francs each, two adults 6 francs each. At the till: {eq} francs. Each line on the receipt is a product, the total is a sum.',
    [`${U}.cook.who`]: 'A cook (Köchin EFZ)',
    [`${U}.cook.said`]:
      'She costs a menu for 12 guests: a main course at 8 francs and a dessert at 3 francs per person. Both parts have the factor 12: {eq}, so {total} francs.',
    [`${U}.office.who`]: 'A commercial employee (Kaufmann EFZ)',
    [`${U}.office.said`]:
      'In the spreadsheet he writes the formula =3*45+2*85+12: 3 items at 45 francs, 2 items at 85 francs and 12 francs for shipping. The program multiplies first: {eq} francs. With brackets in the wrong place the total would be different.',
    [`${U}.office.said.spoken`]:
      'In the spreadsheet he writes the formula: equals 3 times 45 plus 2 times 85 plus 12. That is 3 items at 45 francs, 2 items at 85 francs and 12 francs for shipping. The program multiplies first: {eq} francs. With brackets in the wrong place the total would be different.',
    [`${U}.code.who`]: 'An IT specialist (Informatikerin EFZ)',
    [`${U}.code.said`]:
      'She programs the average of two values. Right is {right}. Without brackets the computer works out {wrong}: it also multiplies and divides first.',
    [`${U}.power.who`]: 'An electrician (Elektroinstallateur EFZ)',
    [`${U}.power.said`]:
      'He adds up the power of the devices in a kitchen: 8 lamps at 12 W and an oven at {oven} W. {eq}, so the kitchen needs {total} W.',
  },
  rm: {
    'num.ops.order.lesson.receipt':
      'Ina quittanza: in’entrada per 3 francs e 4 snacks per mintgamai 5 francs. Sco term: {term}. L’emprim mintga lingia: {line}. Alura il total: {total}. Perquai vegn punct avant strich.',
    'num.ops.order.lesson.rule':
      'Punct avant strich: Giadas e dividì quintas ti avant plus e minus. Operaziuns dal medem stgalim quintas ti da sanestra a dretga. Scriva suenter mintga pass da nov l’entir term.',
    'num.ops.order.lesson.tree':
      'En la planta da quint stattan ils dumbers survart. Dus dumbers s’entaupan tar lur operaziun: 6 e 4 tar il giadas, {a}, ed uschia er 3 e 5, {b}. Alura s’entaupan ils resultats tar il plus: {sum}. L’ultima operaziun stat dal tut sutvart.',
    'num.ops.order.lesson.same':
      'Tar il medem stgalim vala: da sanestra a dretga. {eq}: l’emprim 6 enavos, alura 4 enavant. Tgi che quinta l’emprim {part}, quinta {wrong}, e quai è in auter term.',
    'num.ops.brackets.lesson.first':
      'Ina parantesa vul dir: quai l’emprim. {with}, ma senza parantesa {without}. En la planta auza la parantesa il punct d’inscunter: 3 e 4 s’entaupan l’emprim.',
    'num.ops.brackets.lesson.nested':
      'Sch’i stattan parantesas en parantesas, cumenzas ti endadens. Tar {term} l’emprim {inner}, alura {next}.',
    'num.ops.laws.lesson.swap':
      'Tar plus e giadas pos ti midar la successiun e rimnar auter. Tschertga partenaris che dattan in dumber radund: {mul}, e {mulValue}. Uschia er {add}, e {addValue}.',
    'num.ops.laws.lesson.near':
      '{task} è grev, ma 100 giadas 6 è simpel. 99 giadas 6 è 100 giadas 6 main ina giada 6: {eq}, pia {value}. En il rectangul 100 giadas 6 è ina strivla 1 giadas 6 memia bler.',

    [`${S}.h-order`]: 'Punct avant strich',
    [`${S}.order`]:
      'Giadas e dividì (operaziuns da punct) vegnan avant plus e minus (operaziuns da strich).',
    [`${S}.same`]: 'Tar il medem stgalim quintas ti da sanestra a dretga.',
    [`${S}.tree`]:
      'La planta da quint mussa la successiun: Ils dumbers stattan survart, l’ultima operaziun sutvart.',
    [`${S}.h-brackets`]: 'Parantesas',
    [`${S}.brackets`]:
      'Quai che stat en la parantesa quintas ti l’emprim. Cun parantesas en parantesas cumenzas ti endadens.',
    [`${S}.h-laws`]: 'Quintar cun giudizi',
    [`${S}.laws`]:
      'Lescha commutativa: {comm}. Lescha associativa: {assoc}. Lescha distributiva: {dist}. Tar minus e dividì na valan la lescha commutativa e l’associativa betg.',
    [`${S}.area`]: 'Il rectangul 7 giadas 13 sa cumpona da 7 giadas 10 e 7 giadas 3: {eq}.',
    [`${S}.clever`]:
      'Dumbers quasi radunds: {near}. Factur cuminaivel: {gather}. Ma attenziun: Sur in product na vegni betg distribuì. {wrong}, betg {notThis}.',
    [`${S}.word.term`]: 'Term',
    [`${S}.meaning.term`]: 'In quint da dumbers, segns da quint e mintgatant parantesas.',
    [`${S}.word.dot`]: 'Punct avant strich',
    [`${S}.meaning.dot`]: 'Giadas e dividì vegnan avant plus e minus.',
    [`${S}.word.bracket`]: 'Parantesa',
    [`${S}.meaning.bracket`]: 'Mussa tge che vegn quintà l’emprim.',
    [`${S}.word.comm`]: 'Lescha commutativa',
    [`${S}.meaning.comm`]: 'Tar plus e giadas pos ti barattar ils dumbers.',
    [`${S}.word.assoc`]: 'Lescha associativa',
    [`${S}.meaning.assoc`]: 'Tar plus e giadas pos ti metter las parantesas auter.',
    [`${S}.word.dist`]: 'Lescha distributiva',
    [`${S}.meaning.dist`]:
      'In factur avant ina parantesa vegn distribuì sin mintga part da la summa.',

    [`${U}.pool.who`]: 'Ina famiglia en la piscina cuverta',
    [`${U}.pool.said`]:
      'Trais uffants pajan mintgamai 4 francs, dus creschids mintgamai 6 francs. A la cassa: {eq} francs. Mintga lingia sin la quittanza è in product, il total ina summa.',
    [`${U}.cook.who`]: 'Ina cuschiniera EFZ',
    [`${U}.cook.said`]:
      'Ella quinta in menu per 12 giasts: plat principal per 8 francs e dessert per 3 francs per persuna. Omaduas parts han il factur 12: {eq}, pia {total} francs.',
    [`${U}.office.who`]: 'In commerziant EFZ',
    [`${U}.office.said`]:
      'En la tabella scriva el la furmla =3*45+2*85+12: 3 tocs per 45 francs, 2 tocs per 85 francs e 12 francs spediziun. Il program quinta punct avant strich: {eq} francs. Cun parantesas al fallà lieu dess quai in auter total.',
    [`${U}.office.said.spoken`]:
      'En la tabella scriva el la furmla: egual 3 giadas 45 plus 2 giadas 85 plus 12. Quai èn 3 tocs per 45 francs, 2 tocs per 85 francs e 12 francs spediziun. Il program quinta punct avant strich: {eq} francs. Cun parantesas al fallà lieu dess quai in auter total.',
    [`${U}.code.who`]: 'Ina informaticra EFZ',
    [`${U}.code.said`]:
      'Ella programmescha la media da duas valurs. Correct è {right}. Senza parantesa quinta il computer {wrong}: Punct avant strich vala er per el.',
    [`${U}.power.who`]: 'In installatur electric EFZ',
    [`${U}.power.said`]:
      'El fa la summa da la prestaziun dals apparats en ina cuschina: 8 lampas da 12 W ed in furn da {oven} W. {eq}, pia dovra la cuschina {total} W.',
  },
}
