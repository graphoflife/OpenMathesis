/**
 * Messages of the lessons, the summary and the "Wozu?" cards of num.mul-semi
 * (theory.md sections 8, 9 and 11). Romansh is AI-written and unreviewed
 * (gate G4); job titles in French, Italian and Romansh need a check.
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP } from '../../src/lib.ts'

export const pageMessages: Messages = {
  'de-CH': {
    'num.mul.place.lesson.flats':
      '{b} sind {b0} Zehner, {a} sind {a0} Zehner. Ein Rechteck von {a} mal {b} besteht aus {s} Hunderterplatten von 10 mal 10. Zehner mal Zehner gibt Hunderter: {fact}, also {s} Hunderter. Das sind {p}.',
    'num.mul.place.lesson.hidden':
      'Achtung bei {eq}: Hier ist {fact}, also {s} Hunderter. Die Null von {s} gehört auch zum Ergebnis, nicht nur die Nullen der Faktoren.',
    'num.mul1.semi.lesson.lines':
      '{task} heisst 6-mal 200, 6-mal 40 und 6-mal 7: Das Rechteck mit 6 Reihen von 247 lässt sich in diese drei Stücke schneiden. Schreibe jede Rechnung auf eine eigene Zeile: {first}, {second}, {third}. Zähle zusammen: {sum}. Jeder Teil von 247 wird mit 6 multipliziert, nicht nur der erste.',
    'num.mul1.semi.lesson.easier':
      'Manchmal geht es einfacher: 198 ist fast 200, und {round}. Damit hast du 6-mal 2 zu viel genommen. Nimm {extra} wieder weg: {back}.',
    'num.mul2.semi.lesson.rectangle':
      '{task} ist ein Rechteck, 23 lang und 45 breit. Zerlege 23 in 20 und 3 und 45 in 40 und 5. Jetzt hat das Rechteck vier Stücke: {c1}, {c2}, {c3} und {c4}. Das ganze Rechteck sind alle vier zusammen: {sum}.',
    'num.mul2.semi.lesson.cross':
      'Das Malkreuz ist dieses Rechteck ohne Massstab: Die Teile stehen oben und links, die Teilprodukte in den Feldern. Zähle jede Zeile zusammen: {first} und {second}. Dann alles: {total}. Nur {wrong} reicht nicht, da fehlen zwei Felder.',
    'num.mul2.semi.lesson.compensate':
      'Bei {task} hilft eine Hilfsaufgabe: 19 ist fast 20, und {round}. Das ist einmal 25 zu viel: {back}.',
    'num.mul2.semi.lesson.halve':
      'Bei 25 und 16 hilft Verdoppeln und Halbieren: Halbiere 16 und verdopple 25. Das Rechteck wird halb so hoch und doppelt so lang, die Fläche bleibt gleich: {chain}. Schau also zuerst die Zahlen an. Sonst ist das Malkreuz der sichere Weg.',

    'num.mul-semi.summary.h-place': 'Mit Zehnern und Hundertern multiplizieren',
    'num.mul-semi.summary.place':
      'Multipliziere die Zahlen ohne Nullen und denke an die Einheit: 3 Zehner mal 4 Zehner sind 12 Hunderter.',
    'num.mul-semi.summary.hidden':
      'Versteckte Null: {eq}, denn {fact}. Die Null von {s} gehört auch zum Ergebnis.',
    'num.mul-semi.summary.h-one': 'Einstellig mal mehrstellig',
    'num.mul-semi.summary.split':
      'Zerlege die grössere Zahl nach Stellenwerten. Multipliziere jeden Teil, schreibe jedes Teilprodukt auf eine eigene Zeile und zähle zusammen.',
    'num.mul-semi.summary.strip':
      'Das Rechteck mit 6 Reihen von 247 besteht aus drei Stücken: {sum}.',
    'num.mul-semi.summary.h-two': 'Zweistellig mal zweistellig: das Malkreuz',
    'num.mul-semi.summary.cross':
      'Im Malkreuz gibt jedes Paar von Teilen ein Feld. Alle Felder zusammen: {sum}.',
    'num.mul-semi.summary.four': 'Alle vier Felder zählen. Nur {wrong} ist zu wenig.',
    'num.mul-semi.summary.easier':
      'Manchmal geht es geschickter: mit einer Hilfsaufgabe, {near}, oder mit Verdoppeln und Halbieren, {halve}.',
    'num.mul-semi.summary.estimate':
      'Mache einen Überschlag: {task} ist ungefähr {estimate}. Das Ergebnis muss in der Nähe liegen.',
    'num.mul-semi.summary.word.partial': 'Teilprodukt',
    'num.mul-semi.summary.meaning.partial':
      'Das Ergebnis für einen Teil: Bei {task} ist {eq} ein Teilprodukt.',
    'num.mul-semi.summary.word.cross': 'Malkreuz',
    'num.mul-semi.summary.meaning.cross':
      'Eine Tabelle mit den Teilen der Faktoren oben und links und den Teilprodukten in den Feldern.',
    'num.mul-semi.summary.word.helper': 'Hilfsaufgabe',
    'num.mul-semi.summary.meaning.helper':
      'Eine einfachere Rechnung in der Nähe: Für {task} rechnest du zuerst {helper}.',
    'num.mul-semi.summary.word.estimate': 'Überschlag',
    'num.mul-semi.summary.meaning.estimate':
      'Mit gerundeten Zahlen ungefähr rechnen, um das Ergebnis zu prüfen.',

    'num.mul-semi.use.trip.who': 'Eine Schulklasse',
    'num.mul-semi.use.trip.said':
      'Die Klasse rechnet aus, was die Schulreise kostet: 23 Kinder zu je 45 Franken, also {eq} Franken.',
    'num.mul-semi.use.trip.children': 'Kinder',
    'num.mul-semi.use.trip.cost': 'Kosten',
    'num.mul-semi.use.baker.who': 'Bäcker-Konditor-Confiseur EFZ',
    'num.mul-semi.use.baker.said':
      'Er plant die Bleche für den Morgen: 12 Bleche mit je 24 Gipfeli. Das gibt {eq} Gipfeli.',
    'num.mul-semi.use.baker.trays': 'Bleche',
    'num.mul-semi.use.baker.croissants': 'Gipfeli',
    'num.mul-semi.use.tiler.who': 'Plattenlegerin EFZ',
    'num.mul-semi.use.tiler.said':
      'Sie zählt die Platten für eine Badezimmerwand: 15 Platten nebeneinander, 24 Reihen hoch. Das sind {eq} Platten, dazu kommen ein paar Platten Reserve für Zuschnitte.',
    'num.mul-semi.use.gardener.who': 'Gärtner EFZ',
    'num.mul-semi.use.gardener.said':
      'Er bepflanzt ein Beet mit 16 Reihen zu je 25 Setzlingen. Mit Halbieren und Verdoppeln geht es im Kopf: {chain}.',
    'num.mul-semi.use.retail.who': 'Detailhandelsfachfrau EFZ',
    'num.mul-semi.use.retail.said':
      'Sie prüft eine Lieferung: 36 Kartons mit je 6 Flaschen. Das sind {eq} Flaschen.',
  },
  'fr-CH': {
    'num.mul.place.lesson.flats': `{b}, ce sont {b0} dizaines, et {a}, ce sont {a0} dizaines. Un rectangle de {a} sur {b} est fait de {s} plaques de cent, de 10 sur 10. Dizaines fois dizaines donnent des centaines${NBSP}: {fact}, donc {s} centaines. Cela fait {p}.`,
    'num.mul.place.lesson.hidden': `Attention avec {eq}${NBSP}: ici, {fact}, donc {s} centaines. Le zéro de {s} fait aussi partie du résultat, pas seulement les zéros des facteurs.`,
    'num.mul1.semi.lesson.lines': `{task}, c’est 6 fois 200, 6 fois 40 et 6 fois 7${NBSP}: le rectangle de 6 rangées de 247 se coupe en ces trois morceaux. Écris chaque calcul sur sa propre ligne${NBSP}: {first}, {second}, {third}. Additionne${NBSP}: {sum}. Chaque partie de 247 est multipliée par 6, pas seulement la première.`,
    'num.mul1.semi.lesson.easier': `Parfois, c’est plus simple${NBSP}: 198, c’est presque 200, et {round}. Ainsi, tu as pris 6 fois 2 de trop. Enlève {extra}${NBSP}: {back}.`,
    'num.mul2.semi.lesson.rectangle': `{task} est un rectangle de 23 de long et 45 de large. Décompose 23 en 20 et 3, et 45 en 40 et 5. Le rectangle a maintenant quatre morceaux${NBSP}: {c1}, {c2}, {c3} et {c4}. Le rectangle entier, ce sont les quatre ensemble${NBSP}: {sum}.`,
    'num.mul2.semi.lesson.cross': `Le tableau en croix, c’est ce rectangle sans échelle${NBSP}: les parties sont en haut et à gauche, les produits partiels dans les cases. Additionne chaque ligne${NBSP}: {first} et {second}. Puis tout${NBSP}: {total}. Seulement {wrong}, ce n’est pas assez${NBSP}: il manque deux cases.`,
    'num.mul2.semi.lesson.compensate': `Pour {task}, un calcul auxiliaire aide${NBSP}: 19, c’est presque 20, et {round}. C’est une fois 25 de trop${NBSP}: {back}.`,
    'num.mul2.semi.lesson.halve': `Avec 25 et 16, doubler et diviser par deux aide${NBSP}: divise 16 par deux et double 25. Le rectangle devient deux fois moins haut et deux fois plus long, l’aire reste la même${NBSP}: {chain}. Regarde donc d’abord les nombres. Sinon, le tableau en croix est le chemin sûr.`,

    'num.mul-semi.summary.h-place': 'Multiplier avec des dizaines et des centaines',
    'num.mul-semi.summary.place': `Multiplie les nombres sans les zéros et pense à l’unité${NBSP}: 3 dizaines fois 4 dizaines font 12 centaines.`,
    'num.mul-semi.summary.hidden': `Zéro caché${NBSP}: {eq}, car {fact}. Le zéro de {s} fait aussi partie du résultat.`,
    'num.mul-semi.summary.h-one': 'Un chiffre fois plusieurs chiffres',
    'num.mul-semi.summary.split':
      'Décompose le plus grand nombre selon les positions. Multiplie chaque partie, écris chaque produit partiel sur sa propre ligne et additionne.',
    'num.mul-semi.summary.strip': `Le rectangle de 6 rangées de 247 est fait de trois morceaux${NBSP}: {sum}.`,
    'num.mul-semi.summary.h-two': `Deux chiffres fois deux chiffres${NBSP}: le tableau en croix`,
    'num.mul-semi.summary.cross': `Dans le tableau en croix, chaque paire de parties donne une case. Toutes les cases ensemble${NBSP}: {sum}.`,
    'num.mul-semi.summary.four': 'Les quatre cases comptent. Seulement {wrong}, c’est trop peu.',
    'num.mul-semi.summary.easier': `Parfois, il y a plus habile${NBSP}: avec un calcul auxiliaire, {near}, ou en doublant et en divisant par deux, {halve}.`,
    'num.mul-semi.summary.estimate': `Fais une estimation${NBSP}: {task}, c’est environ {estimate}. Le résultat doit être proche.`,
    'num.mul-semi.summary.word.partial': 'produit partiel',
    'num.mul-semi.summary.meaning.partial': `Le résultat pour une partie${NBSP}: dans {task}, {eq} est un produit partiel.`,
    'num.mul-semi.summary.word.cross': 'tableau en croix',
    'num.mul-semi.summary.meaning.cross':
      'Un tableau avec les parties des facteurs en haut et à gauche et les produits partiels dans les cases.',
    'num.mul-semi.summary.word.helper': 'calcul auxiliaire',
    'num.mul-semi.summary.meaning.helper': `Un calcul plus simple tout près${NBSP}: pour {task}, tu calcules d’abord {helper}.`,
    'num.mul-semi.summary.word.estimate': 'estimation',
    'num.mul-semi.summary.meaning.estimate':
      'Calculer à peu près avec des nombres arrondis pour vérifier le résultat.',

    'num.mul-semi.use.trip.who': 'Une classe',
    'num.mul-semi.use.trip.said': `La classe calcule le prix de la course d’école${NBSP}: 23 enfants à 45 francs chacun, donc {eq} francs.`,
    'num.mul-semi.use.trip.children': 'Enfants',
    'num.mul-semi.use.trip.cost': 'Coût',
    'num.mul-semi.use.baker.who': 'Boulanger-pâtissier-confiseur CFC',
    'num.mul-semi.use.baker.said': `Il prépare les plaques pour le matin${NBSP}: 12 plaques de 24 croissants chacune. Cela fait {eq} croissants.`,
    'num.mul-semi.use.baker.trays': 'Plaques',
    'num.mul-semi.use.baker.croissants': 'Croissants',
    'num.mul-semi.use.tiler.who': 'Carreleuse CFC',
    'num.mul-semi.use.tiler.said': `Elle compte les carreaux pour un mur de salle de bains${NBSP}: 15 carreaux en largeur, 24 rangées en hauteur. Cela fait {eq} carreaux, plus quelques carreaux de réserve pour les coupes.`,
    'num.mul-semi.use.gardener.who': 'Horticulteur CFC',
    'num.mul-semi.use.gardener.said': `Il plante une plate-bande de 16 rangées de 25 plantons. En divisant par deux et en doublant, cela se calcule de tête${NBSP}: {chain}.`,
    'num.mul-semi.use.retail.who': 'Gestionnaire du commerce de détail CFC',
    'num.mul-semi.use.retail.said': `Elle contrôle une livraison${NBSP}: 36 cartons de 6 bouteilles. Cela fait {eq} bouteilles.`,
  },
  'it-CH': {
    'num.mul.place.lesson.flats':
      '{b} sono {b0} decine e {a} sono {a0} decine. Un rettangolo di {a} per {b} è fatto di {s} placche da cento, di 10 per 10. Decine per decine fanno centinaia: {fact}, quindi {s} centinaia. Sono {p}.',
    'num.mul.place.lesson.hidden':
      'Attenzione con {eq}: qui {fact}, quindi {s} centinaia. Anche lo zero di {s} fa parte del risultato, non solo gli zeri dei fattori.',
    'num.mul1.semi.lesson.lines':
      '{task} vuol dire 6 volte 200, 6 volte 40 e 6 volte 7: il rettangolo di 6 file da 247 si taglia in questi tre pezzi. Scrivi ogni calcolo su una riga a sé: {first}, {second}, {third}. Addiziona: {sum}. Ogni parte di 247 va moltiplicata per 6, non solo la prima.',
    'num.mul1.semi.lesson.easier':
      'A volte è più semplice: 198 è quasi 200, e {round}. Così hai preso 6 volte 2 di troppo. Togli {extra}: {back}.',
    'num.mul2.semi.lesson.rectangle':
      '{task} è un rettangolo lungo 23 e largo 45. Scomponi 23 in 20 e 3, e 45 in 40 e 5. Ora il rettangolo ha quattro pezzi: {c1}, {c2}, {c3} e {c4}. Il rettangolo intero sono tutti e quattro insieme: {sum}.',
    'num.mul2.semi.lesson.cross':
      'La tabella a croce è questo rettangolo senza scala: le parti stanno in alto e a sinistra, i prodotti parziali nelle caselle. Addiziona ogni riga: {first} e {second}. Poi tutto: {total}. Solo {wrong} non basta: mancano due caselle.',
    'num.mul2.semi.lesson.compensate':
      'Per {task} aiuta un calcolo ausiliario: 19 è quasi 20, e {round}. È una volta 25 di troppo: {back}.',
    'num.mul2.semi.lesson.halve':
      'Con 25 e 16 aiuta raddoppiare e dimezzare: dimezza 16 e raddoppia 25. Il rettangolo diventa alto la metà e lungo il doppio, l’area resta uguale: {chain}. Guarda quindi prima i numeri. Altrimenti la tabella a croce è la via sicura.',

    'num.mul-semi.summary.h-place': 'Moltiplicare con decine e centinaia',
    'num.mul-semi.summary.place':
      'Moltiplica i numeri senza gli zeri e pensa all’unità: 3 decine per 4 decine fanno 12 centinaia.',
    'num.mul-semi.summary.hidden':
      'Zero nascosto: {eq}, perché {fact}. Anche lo zero di {s} fa parte del risultato.',
    'num.mul-semi.summary.h-one': 'Una cifra per più cifre',
    'num.mul-semi.summary.split':
      'Scomponi il numero più grande secondo il valore posizionale. Moltiplica ogni parte, scrivi ogni prodotto parziale su una riga a sé e addiziona.',
    'num.mul-semi.summary.strip': 'Il rettangolo di 6 file da 247 è fatto di tre pezzi: {sum}.',
    'num.mul-semi.summary.h-two': 'Due cifre per due cifre: la tabella a croce',
    'num.mul-semi.summary.cross':
      'Nella tabella a croce ogni coppia di parti dà una casella. Tutte le caselle insieme: {sum}.',
    'num.mul-semi.summary.four': 'Contano tutte e quattro le caselle. Solo {wrong} è troppo poco.',
    'num.mul-semi.summary.easier':
      'A volte c’è un modo più furbo: con un calcolo ausiliario, {near}, oppure raddoppiando e dimezzando, {halve}.',
    'num.mul-semi.summary.estimate':
      'Fai una stima: {task} è circa {estimate}. Il risultato deve essere vicino.',
    'num.mul-semi.summary.word.partial': 'prodotto parziale',
    'num.mul-semi.summary.meaning.partial':
      'Il risultato per una parte: in {task}, {eq} è un prodotto parziale.',
    'num.mul-semi.summary.word.cross': 'tabella a croce',
    'num.mul-semi.summary.meaning.cross':
      'Una tabella con le parti dei fattori in alto e a sinistra e i prodotti parziali nelle caselle.',
    'num.mul-semi.summary.word.helper': 'calcolo ausiliario',
    'num.mul-semi.summary.meaning.helper':
      'Un calcolo più semplice lì vicino: per {task} calcoli prima {helper}.',
    'num.mul-semi.summary.word.estimate': 'stima',
    'num.mul-semi.summary.meaning.estimate':
      'Calcolare all’incirca con numeri arrotondati per controllare il risultato.',

    'num.mul-semi.use.trip.who': 'Una classe',
    'num.mul-semi.use.trip.said':
      'La classe calcola quanto costa la gita scolastica: 23 bambini a 45 franchi ciascuno, quindi {eq} franchi.',
    'num.mul-semi.use.trip.children': 'Bambini',
    'num.mul-semi.use.trip.cost': 'Costo',
    'num.mul-semi.use.baker.who': 'Panettiere-pasticciere-confettiere AFC',
    'num.mul-semi.use.baker.said':
      'Prepara le teglie per il mattino: 12 teglie con 24 cornetti ciascuna. Sono {eq} cornetti.',
    'num.mul-semi.use.baker.trays': 'Teglie',
    'num.mul-semi.use.baker.croissants': 'Cornetti',
    'num.mul-semi.use.tiler.who': 'Piastrellista AFC',
    'num.mul-semi.use.tiler.said':
      'Conta le piastrelle per una parete del bagno: 15 piastrelle in larghezza, 24 file in altezza. Sono {eq} piastrelle, più qualche piastrella di riserva per i tagli.',
    'num.mul-semi.use.gardener.who': 'Giardiniere AFC',
    'num.mul-semi.use.gardener.said':
      'Pianta un’aiuola con 16 file da 25 piantine. Dimezzando e raddoppiando si calcola a mente: {chain}.',
    'num.mul-semi.use.retail.who': 'Impiegata del commercio al dettaglio AFC',
    'num.mul-semi.use.retail.said':
      'Controlla una consegna: 36 cartoni da 6 bottiglie. Sono {eq} bottiglie.',
  },
  en: {
    'num.mul.place.lesson.flats':
      '{b} is {b0} tens, and {a} is {a0} tens. A rectangle {a} by {b} is made of {s} hundred flats of 10 by 10. Tens times tens are hundreds: {fact}, so {s} hundreds. That is {p}.',
    'num.mul.place.lesson.hidden':
      'Careful with {eq}: here {fact}, so {s} hundreds. The zero of {s} belongs to the result too, not only the zeros of the factors.',
    'num.mul1.semi.lesson.lines':
      '{task} means 6 times 200, 6 times 40 and 6 times 7: the rectangle of 6 rows of 247 can be cut into these three pieces. Write each calculation on its own line: {first}, {second}, {third}. Add: {sum}. Every part of 247 is multiplied by 6, not just the first.',
    'num.mul1.semi.lesson.easier':
      'Sometimes it is easier: 198 is almost 200, and {round}. That takes 6 times 2 too much. Take {extra} away again: {back}.',
    'num.mul2.semi.lesson.rectangle':
      '{task} is a rectangle 23 long and 45 wide. Split 23 into 20 and 3, and 45 into 40 and 5. Now the rectangle has four pieces: {c1}, {c2}, {c3} and {c4}. The whole rectangle is all four together: {sum}.',
    'num.mul2.semi.lesson.cross':
      'The multiplication grid is this rectangle without the scale: the parts go on top and on the left, the partial products into the cells. Add each row: {first} and {second}. Then everything: {total}. Only {wrong} is not enough: two cells are missing.',
    'num.mul2.semi.lesson.compensate':
      'For {task}, a helper task works: 19 is almost 20, and {round}. That is 25 too much, once: {back}.',
    'num.mul2.semi.lesson.halve':
      'With 25 and 16, doubling and halving works: halve 16 and double 25. The rectangle becomes half as high and twice as long, so its area stays the same: {chain}. So look at the numbers first. Otherwise the grid is the safe way.',

    'num.mul-semi.summary.h-place': 'Multiplying with tens and hundreds',
    'num.mul-semi.summary.place':
      'Multiply the numbers without the zeros and think of the unit: 3 tens times 4 tens are 12 hundreds.',
    'num.mul-semi.summary.hidden':
      'Hidden zero: {eq}, because {fact}. The zero of {s} belongs to the result too.',
    'num.mul-semi.summary.h-one': 'One digit times many digits',
    'num.mul-semi.summary.split':
      'Split the larger number by place value. Multiply every part, write each partial product on its own line and add.',
    'num.mul-semi.summary.strip': 'The rectangle of 6 rows of 247 is made of three pieces: {sum}.',
    'num.mul-semi.summary.h-two': 'Two digits times two digits: the multiplication grid',
    'num.mul-semi.summary.cross':
      'In the grid, every pair of parts gives one cell. All cells together: {sum}.',
    'num.mul-semi.summary.four': 'All four cells count. Only {wrong} is too little.',
    'num.mul-semi.summary.easier':
      'Sometimes there is a cleverer way: with a helper task, {near}, or by doubling and halving, {halve}.',
    'num.mul-semi.summary.estimate':
      'Make an estimate: {task} is about {estimate}. The result must be close to it.',
    'num.mul-semi.summary.word.partial': 'partial product',
    'num.mul-semi.summary.meaning.partial':
      'The result for one part: in {task}, {eq} is a partial product.',
    'num.mul-semi.summary.word.cross': 'multiplication grid (Malkreuz)',
    'num.mul-semi.summary.meaning.cross':
      'A table with the parts of the factors on top and on the left and the partial products in the cells.',
    'num.mul-semi.summary.word.helper': 'helper task',
    'num.mul-semi.summary.meaning.helper':
      'An easier calculation nearby: for {task}, first work out {helper}.',
    'num.mul-semi.summary.word.estimate': 'estimate',
    'num.mul-semi.summary.meaning.estimate':
      'Working out roughly with rounded numbers to check the result.',

    'num.mul-semi.use.trip.who': 'A school class',
    'num.mul-semi.use.trip.said':
      'The class works out what the school trip costs: 23 children at 45 francs each, so {eq} francs.',
    'num.mul-semi.use.trip.children': 'Children',
    'num.mul-semi.use.trip.cost': 'Cost',
    'num.mul-semi.use.baker.who': 'A baker and confectioner (EFZ)',
    'num.mul-semi.use.baker.said':
      'He plans the trays for the morning: 12 trays of 24 croissants each. That makes {eq} croissants.',
    'num.mul-semi.use.baker.trays': 'Trays',
    'num.mul-semi.use.baker.croissants': 'Croissants',
    'num.mul-semi.use.tiler.who': 'A tiler (EFZ)',
    'num.mul-semi.use.tiler.said':
      'She counts the tiles for a bathroom wall: 15 tiles across, 24 rows high. That is {eq} tiles, plus a few spare tiles for cutting.',
    'num.mul-semi.use.gardener.who': 'A gardener (EFZ)',
    'num.mul-semi.use.gardener.said':
      'He plants a bed with 16 rows of 25 seedlings. Halving and doubling makes it mental maths: {chain}.',
    'num.mul-semi.use.retail.who': 'A retail specialist (EFZ)',
    'num.mul-semi.use.retail.said':
      'She checks a delivery: 36 cartons of 6 bottles. That is {eq} bottles.',
  },
  rm: {
    'num.mul.place.lesson.flats':
      '{b} èn {b0} dieschers, ed {a} èn {a0} dieschers. In rectangul da {a} giadas {b} è fatg da {s} plattas da tschient, da 10 giadas 10. Dieschers giadas dieschers dat tschientaners: {fact}, pia {s} tschientaners. Quai èn {p}.',
    'num.mul.place.lesson.hidden':
      'Attenziun cun {eq}: Qua è {fact}, pia {s} tschientaners. Er la nulla da {s} tutga tar il resultat, betg mo las nullas dals facturs.',
    'num.mul1.semi.lesson.lines':
      '{task} munta 6 giadas 200, 6 giadas 40 e 6 giadas 7: Il rectangul cun 6 retschas da 247 sa lascha tagliar en quests trais tocs. Scriva mintga quint sin in’atgna lingia: {first}, {second}, {third}. Adda: {sum}. Mintga part da 247 vegn multiplitgada cun 6, betg mo l’emprima.',
    'num.mul1.semi.lesson.easier':
      'Mintgatant vai pli simpel: 198 è quasi 200, e {round}. Uschia has ti prendì 6 giadas 2 memia bler. Prenda {extra} puspè davent: {back}.',
    'num.mul2.semi.lesson.rectangle':
      '{task} è in rectangul, 23 lung e 45 lad. Decumpona 23 en 20 e 3, e 45 en 40 e 5. Ussa ha il rectangul quatter tocs: {c1}, {c2}, {c3} e {c4}. L’entir rectangul èn tut ils quatter ensemen: {sum}.',
    'num.mul2.semi.lesson.cross':
      'La crusch da multiplitgar è quest rectangul senza scala: Las parts stattan sura ed a sanestra, ils products parzials en ils champs. Adda mintga lingia: {first} e {second}. Lura tut: {total}. Mo {wrong} na tanscha betg: I mancan dus champs.',
    'num.mul2.semi.lesson.compensate':
      'Per {task} gida in quint d’agid: 19 è quasi 20, e {round}. Quai è ina giada 25 memia bler: {back}.',
    'num.mul2.semi.lesson.halve':
      'Cun 25 e 16 gida dublar e mesar: Mesa 16 e dubla 25. Il rectangul vegn mez uschè aut e dubel uschè lung, la surfatscha resta la medema: {chain}. Guarda pia l’emprim ils dumbers. Uschiglio è la crusch da multiplitgar la via segira.',

    'num.mul-semi.summary.h-place': 'Multiplitgar cun dieschers e tschientaners',
    'num.mul-semi.summary.place':
      'Multiplitgescha ils dumbers senza las nullas e pensa a l’unitad: 3 dieschers giadas 4 dieschers èn 12 tschientaners.',
    'num.mul-semi.summary.hidden':
      'Nulla zuppada: {eq}, perquai che {fact}. Er la nulla da {s} tutga tar il resultat.',
    'num.mul-semi.summary.h-one': 'Ina cifra giadas pliras cifras',
    'num.mul-semi.summary.split':
      'Decumpona il dumber pli grond tenor las posiziuns. Multiplitgescha mintga part, scriva mintga product parzial sin in’atgna lingia ed adda.',
    'num.mul-semi.summary.strip': 'Il rectangul cun 6 retschas da 247 è fatg da trais tocs: {sum}.',
    'num.mul-semi.summary.h-two': 'Duas cifras giadas duas cifras: la crusch da multiplitgar',
    'num.mul-semi.summary.cross':
      'En la crusch da multiplitgar dat mintga pèr da parts in champ. Tut ils champs ensemen: {sum}.',
    'num.mul-semi.summary.four': 'Tut ils quatter champs quintan. Mo {wrong} è memia pauc.',
    'num.mul-semi.summary.easier':
      'Mintgatant vai cun dapli gir: cun in quint d’agid, {near}, u cun dublar e mesar, {halve}.',
    'num.mul-semi.summary.estimate':
      'Fa ina stima: {task} è var {estimate}. Il resultat sto esser datiers.',
    'num.mul-semi.summary.word.partial': 'product parzial',
    'num.mul-semi.summary.meaning.partial':
      'Il resultat per ina part: En {task} è {eq} in product parzial.',
    'num.mul-semi.summary.word.cross': 'crusch da multiplitgar',
    'num.mul-semi.summary.meaning.cross':
      'Ina tabella cun las parts dals facturs sura ed a sanestra ed ils products parzials en ils champs.',
    'num.mul-semi.summary.word.helper': 'quint d’agid',
    'num.mul-semi.summary.meaning.helper':
      'In quint pli simpel en la vischinanza: Per {task} quintas ti l’emprim {helper}.',
    'num.mul-semi.summary.word.estimate': 'stima',
    'num.mul-semi.summary.meaning.estimate':
      'Quintar pressapauc cun dumbers arrundads per controllar il resultat.',

    'num.mul-semi.use.trip.who': 'Ina classa',
    'num.mul-semi.use.trip.said':
      'La classa quinta quant che l’excursiun da scola custa: 23 uffants per 45 francs, pia {eq} francs.',
    'num.mul-semi.use.trip.children': 'Uffants',
    'num.mul-semi.use.trip.cost': 'Custs',
    'num.mul-semi.use.baker.who': 'Paster-confiseur EFZ',
    'num.mul-semi.use.baker.said':
      'El planisescha las platas per la damaun: 12 platas cun mintgamai 24 gipfels. Quai dat {eq} gipfels.',
    'num.mul-semi.use.baker.trays': 'Platas',
    'num.mul-semi.use.baker.croissants': 'Gipfels',
    'num.mul-semi.use.tiler.who': 'Plattista EFZ',
    'num.mul-semi.use.tiler.said':
      'Ella quinta las plattas per ina paraid da bogn: 15 plattas ina sper l’autra, 24 retschas aut. Quai èn {eq} plattas, ed anc in pèr plattas da reserva per tagliar.',
    'num.mul-semi.use.gardener.who': 'Giardinier EFZ',
    'num.mul-semi.use.gardener.said':
      'El planta in letg cun 16 retschas da 25 plantinas. Cun mesar e dublar va quai a chau: {chain}.',
    'num.mul-semi.use.retail.who': 'Specialista da commerzi en detail EFZ',
    'num.mul-semi.use.retail.said':
      'Ella controllescha ina furniziun: 36 cartuns cun mintgamai 6 buttiglias. Quai èn {eq} buttiglias.',
  },
}
