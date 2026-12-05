/**
 * Money, lessons, summary and "Wozu?" cards of dec.add-sub. `dec.money` writes
 * amounts as in pct-calc: de-CH "Fr. 3.45" and "Fr. 5.–", fr-CH "3,45 francs",
 * it-CH "fr. 3,45", en "CHF 3.45", rm "fr. 3.45"; dec.mul-div uses it too.
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const pageMessages: Messages = {
  'de-CH': {
    'dec.money': '{cents, select, none {Fr. {x}.–} other {Fr. {x}}}',
    'dec.money.spoken':
      '{cents, select, none {{fr} Franken} only {{rp} Rappen} other {{fr} Franken {rp}}}',
    'dec.money.unit': 'Fr.',

    'dec.place.lesson.places':
      'Nach dem Punkt geht die Stellenwerttafel weiter: Zehntel, Hundertstel, Tausendstel. Jede Stelle ist zehnmal kleiner als die Stelle links davon: {eq}.',
    'dec.place.lesson.zero':
      'Eine 0 zwischen anderen Ziffern hält einen Platz frei: {a} ist nicht {b}. Eine 0 am Ende ändert nichts: {c}.',
    'dec.compare.lesson.explain':
      'Welche Zahl ist grösser, {a} oder {b}? Schreibe gleich viele Dezimalstellen: {pad}. Vergleiche dann von links: 5 Zehntel sind mehr als 4 Zehntel. Also {rel}. Auf dem Zahlenstrahl liegt {b} links von {a}.',
    'dec.addsub.lesson.money':
      'Mit Geld kannst du in Rappen rechnen: {a} sind 345 Rappen, {b} sind 270 Rappen. {eq} Rappen sind {c}. Achtung: {short} heisst {b}, nicht 2 Franken und 7 Rappen.',
    'dec.addsub.lesson.change':
      'Herausgeben wie an der Kasse: Etwas kostet {price}, bezahlt wird mit {paid}. Zähle in Sprüngen auf, bis du bei {paid} bist: {jumps}. Zusammen gibst du {change} heraus.',

    'dec.add-sub.summary.places': 'Stellen nach dem Punkt',
    'dec.add-sub.summary.places-rule':
      'Nach den Einern kommen die Zehntel, die Hundertstel und die Tausendstel. Jede Stelle ist zehnmal kleiner als die Stelle links davon.',
    'dec.add-sub.summary.zero':
      '{x}: 3 Einer, 0 Zehntel, 5 Hundertstel. Die 0 hält den Platz frei: {x} ist nicht {y}.',
    'dec.add-sub.summary.compare': 'Vergleichen',
    'dec.add-sub.summary.compare-rule':
      'Schreibe gleich viele Dezimalstellen und vergleiche von links. Mehr Ziffern machen eine Zahl nicht grösser.',
    'dec.add-sub.summary.addsub': 'Addieren und subtrahieren',
    'dec.add-sub.summary.addsub-rule':
      'Schreibe Punkt unter Punkt und fülle leere Stellen mit 0. Dann rechnest du wie mit ganzen Zahlen. Ein Übertrag geht auch über den Punkt.',
    'dec.add-sub.summary.estimate':
      'Überschlage zuerst: {est}. So siehst du, dass {wrong} nicht stimmen kann.',
    'dec.add-sub.summary.estimate-spoken': '{sum} ist ungefähr {rough}',
    'dec.add-sub.summary.money':
      'Mit Geld: {short} heisst {long}. Beim Herausgeben zählst du auf wie an der Kasse: Von {price} bis {paid} sind es {change}.',
    'dec.add-sub.word.decimal': 'Dezimalzahl',
    'dec.add-sub.word.decimal.meaning': 'Eine Zahl mit Stellen nach dem Punkt, zum Beispiel {x}.',
    'dec.add-sub.word.place-value': 'Stellenwert',
    'dec.add-sub.word.place-value.meaning':
      'Was eine Ziffer wert ist, hängt von ihrer Stelle ab: Die 4 in {x} ist 4 Zehntel wert.',
    'dec.add-sub.word.tenth': 'Zehntel, Hundertstel, Tausendstel',
    'dec.add-sub.word.tenth.meaning':
      'Die Stellen nach dem Punkt. 10 Hundertstel sind 1 Zehntel, 10 Zehntel sind 1 Einer.',
    'dec.add-sub.word.carry': 'Übertrag, entbündeln',
    'dec.add-sub.word.carry.meaning':
      'Beim Addieren werden 10 Zehntel zu 1 Einer. Beim Subtrahieren wird 1 Einer zu 10 Zehnteln.',
    'dec.add-sub.word.estimate': 'überschlagen',
    'dec.add-sub.word.estimate.meaning':
      'Mit runden Zahlen ungefähr rechnen, um das Ergebnis zu prüfen.',

    'dec.add-sub.use.everyday': 'Im Alltag',
    'dec.add-sub.use.bakery':
      'In der Bäckerei kostet ein Brötchen {a} und ein Getränk {b}. Zusammen sind das {sum}. Mit einem Fünfliber bekommst du {change} zurück.',
    'dec.add-sub.use.hike.who': 'Eine Familie beim Wandern',
    'dec.add-sub.use.hike':
      'Auf der Wanderkarte ist die erste Etappe {a} km lang, die zweite {b} km. Zusammen wandert die Familie {sum} km.',
    'dec.add-sub.use.till.who': 'Detailhandelsfachmann EFZ',
    'dec.add-sub.use.till':
      'Eine Kundin zahlt {price} mit einer 50er-Note. Beim Herausgeben zählt der Detailhandelsfachmann auf: {steps}. So gibt er {change} zurück, und die Kundin kann mitzählen.',
    'dec.add-sub.use.calliper.who': 'Polymechanikerin EFZ',
    'dec.add-sub.use.calliper':
      'Ein gedrehtes Teil soll laut Zeichnung {nominal} mm dick sein, erlaubt sind {tol} mm mehr oder weniger. Es muss also zwischen {lo} mm und {hi} mm liegen. Die Polymechanikerin misst mit dem Messschieber {m} mm: Das Teil ist in Ordnung.',
    'dec.add-sub.use.calliper.slider': 'Gemessen (mm)',
    'dec.add-sub.use.calliper.diff': 'Abweichung vom Sollmass',
  },
  'fr-CH': {
    'dec.money': '{fr, plural, one {{x} franc} other {{x} francs}}',
    'dec.money.spoken':
      '{cents, select, none {{fr, plural, one {# franc} other {# francs}}} only {{rp} centimes} other {{fr, plural, one {# franc} other {# francs}} {rp}}}',
    'dec.money.unit': 'fr.',

    'dec.place.lesson.places': `Après la virgule, le tableau de numération continue${NBSP}: dixièmes, centièmes, millièmes. Chaque rang est dix fois plus petit que le rang à sa gauche${NBSP}: {eq}.`,
    'dec.place.lesson.zero': `Un 0 entre d’autres chiffres garde une place libre${NBSP}: {a} n’est pas {b}. Un 0 à la fin ne change rien${NBSP}: {c}.`,
    'dec.compare.lesson.explain': `Quel nombre est le plus grand, {a} ou {b}${NNBSP}? Écris le même nombre de chiffres après la virgule${NBSP}: {pad}. Puis compare depuis la gauche${NBSP}: 5 dixièmes, c’est plus que 4 dixièmes. Donc {rel}. Sur la droite numérique, {b} est à gauche de {a}.`,
    'dec.addsub.lesson.money': `Avec l’argent, tu peux calculer en centimes${NBSP}: {a}, ce sont 345 centimes, {b}, ce sont 270 centimes. {eq} centimes, c’est {c}. Attention${NBSP}: {short}, c’est {b}, pas 2 francs et 7 centimes.`,
    'dec.addsub.lesson.change': `Rendre la monnaie comme à la caisse${NBSP}: un achat coûte {price}, on paie avec {paid}. Compte par bonds jusqu’à {paid}${NBSP}: {jumps}. En tout, tu rends {change}.`,

    'dec.add-sub.summary.places': 'Les rangs après la virgule',
    'dec.add-sub.summary.places-rule':
      'Après les unités viennent les dixièmes, les centièmes et les millièmes. Chaque rang est dix fois plus petit que le rang à sa gauche.',
    'dec.add-sub.summary.zero': `{x}${NBSP}: 3 unités, 0 dixième, 5 centièmes. Le 0 garde la place libre${NBSP}: {x} n’est pas {y}.`,
    'dec.add-sub.summary.compare': 'Comparer',
    'dec.add-sub.summary.compare-rule':
      'Écris le même nombre de chiffres après la virgule et compare depuis la gauche. Plus de chiffres ne rendent pas un nombre plus grand.',
    'dec.add-sub.summary.addsub': 'Additionner et soustraire',
    'dec.add-sub.summary.addsub-rule':
      'Écris virgule sous virgule et complète les rangs vides avec des 0. Ensuite, calcule comme avec les nombres entiers. Une retenue passe aussi la virgule.',
    'dec.add-sub.summary.estimate': `Estime d’abord${NBSP}: {est}. Ainsi, tu vois que {wrong} ne peut pas être juste.`,
    'dec.add-sub.summary.estimate-spoken': '{sum} est à peu près {rough}',
    'dec.add-sub.summary.money': `Avec l’argent${NBSP}: {short}, c’est {long}. Pour rendre la monnaie, tu comptes en avançant comme à la caisse${NBSP}: de {price} à {paid}, il y a {change}.`,
    'dec.add-sub.word.decimal': 'nombre décimal',
    'dec.add-sub.word.decimal.meaning':
      'Un nombre avec des chiffres après la virgule, par exemple {x}.',
    'dec.add-sub.word.place-value': 'valeur de position',
    'dec.add-sub.word.place-value.meaning': `Ce que vaut un chiffre dépend de sa place${NBSP}: le 4 de {x} vaut 4 dixièmes.`,
    'dec.add-sub.word.tenth': 'dixième, centième, millième',
    'dec.add-sub.word.tenth.meaning':
      'Les rangs après la virgule. 10 centièmes font 1 dixième, 10 dixièmes font 1 unité.',
    'dec.add-sub.word.carry': 'retenue, échanger',
    'dec.add-sub.word.carry.meaning':
      'Dans une addition, 10 dixièmes deviennent 1 unité. Dans une soustraction, 1 unité devient 10 dixièmes.',
    'dec.add-sub.word.estimate': 'estimer',
    'dec.add-sub.word.estimate.meaning':
      'Calculer à peu près avec des nombres ronds pour contrôler le résultat.',

    'dec.add-sub.use.everyday': 'Au quotidien',
    'dec.add-sub.use.bakery':
      'À la boulangerie, un petit pain coûte {a} et une boisson {b}. Ensemble, cela fait {sum}. Avec une pièce de 5 francs, on te rend {change}.',
    'dec.add-sub.use.hike.who': 'Une famille en randonnée',
    'dec.add-sub.use.hike':
      'Sur la carte de randonnée, la première étape mesure {a} km, la deuxième {b} km. En tout, la famille marche {sum} km.',
    'dec.add-sub.use.till.who': 'Gestionnaire du commerce de détail CFC',
    'dec.add-sub.use.till': `Une cliente paie {price} avec un billet de 50 francs. Pour rendre la monnaie, le gestionnaire compte en avançant${NBSP}: {steps}. Il rend ainsi {change}, et la cliente peut compter avec lui.`,
    'dec.add-sub.use.calliper.who': 'Polymécanicienne CFC',
    'dec.add-sub.use.calliper': `Selon le dessin, une pièce tournée doit avoir une épaisseur de {nominal} mm, avec {tol} mm de plus ou de moins. Elle doit donc mesurer entre {lo} mm et {hi} mm. La polymécanicienne mesure {m} mm au pied à coulisse${NBSP}: la pièce est en ordre.`,
    'dec.add-sub.use.calliper.slider': 'Mesure (mm)',
    'dec.add-sub.use.calliper.diff': 'Écart par rapport à la cote',
  },
  'it-CH': {
    'dec.money': 'fr. {x}',
    'dec.money.spoken':
      '{cents, select, none {{fr, plural, one {# franco} other {# franchi}}} only {{rp} centesimi} other {{fr, plural, one {# franco} other {# franchi}} e {rp}}}',
    'dec.money.unit': 'fr.',

    'dec.place.lesson.places':
      'Dopo la virgola la tabella dei valori posizionali continua: decimi, centesimi, millesimi. Ogni posizione è dieci volte più piccola di quella alla sua sinistra: {eq}.',
    'dec.place.lesson.zero':
      'Uno 0 tra altre cifre tiene libero un posto: {a} non è {b}. Uno 0 alla fine non cambia niente: {c}.',
    'dec.compare.lesson.explain':
      'Quale numero è maggiore, {a} o {b}? Scrivi lo stesso numero di cifre dopo la virgola: {pad}. Poi confronta da sinistra: 5 decimi sono più di 4 decimi. Quindi {rel}. Sulla retta dei numeri {b} sta a sinistra di {a}.',
    'dec.addsub.lesson.money':
      'Con i soldi puoi calcolare in centesimi: {a} sono 345 centesimi, {b} sono 270 centesimi. {eq} centesimi sono {c}. Attenzione: {short} vuol dire {b}, non 2 franchi e 7 centesimi.',
    'dec.addsub.lesson.change':
      'Dare il resto come alla cassa: una cosa costa {price}, si paga con {paid}. Conta a salti fino a {paid}: {jumps}. In tutto dai {change} di resto.',

    'dec.add-sub.summary.places': 'Le posizioni dopo la virgola',
    'dec.add-sub.summary.places-rule':
      'Dopo le unità vengono i decimi, i centesimi e i millesimi. Ogni posizione è dieci volte più piccola di quella alla sua sinistra.',
    'dec.add-sub.summary.zero':
      '{x}: 3 unità, 0 decimi, 5 centesimi. Lo 0 tiene libero il posto: {x} non è {y}.',
    'dec.add-sub.summary.compare': 'Confrontare',
    'dec.add-sub.summary.compare-rule':
      'Scrivi lo stesso numero di cifre dopo la virgola e confronta da sinistra. Più cifre non rendono un numero più grande.',
    'dec.add-sub.summary.addsub': 'Addizionare e sottrarre',
    'dec.add-sub.summary.addsub-rule':
      'Scrivi virgola sotto virgola e riempi le posizioni vuote con 0. Poi calcola come con i numeri interi. Anche il riporto passa la virgola.',
    'dec.add-sub.summary.estimate':
      'Fai prima una stima: {est}. Così vedi che {wrong} non può essere giusto.',
    'dec.add-sub.summary.estimate-spoken': '{sum} è circa {rough}',
    'dec.add-sub.summary.money':
      'Con i soldi: {short} vuol dire {long}. Per dare il resto conti in avanti come alla cassa: da {price} a {paid} ci sono {change}.',
    'dec.add-sub.word.decimal': 'numero decimale',
    'dec.add-sub.word.decimal.meaning': 'Un numero con cifre dopo la virgola, per esempio {x}.',
    'dec.add-sub.word.place-value': 'valore posizionale',
    'dec.add-sub.word.place-value.meaning':
      'Quanto vale una cifra dipende dalla sua posizione: il 4 in {x} vale 4 decimi.',
    'dec.add-sub.word.tenth': 'decimo, centesimo, millesimo',
    'dec.add-sub.word.tenth.meaning':
      'Le posizioni dopo la virgola. 10 centesimi fanno 1 decimo, 10 decimi fanno 1 unità.',
    'dec.add-sub.word.carry': 'riporto, cambiare',
    'dec.add-sub.word.carry.meaning':
      'Nell’addizione 10 decimi diventano 1 unità. Nella sottrazione 1 unità diventa 10 decimi.',
    'dec.add-sub.word.estimate': 'stimare',
    'dec.add-sub.word.estimate.meaning':
      'Calcolare più o meno con numeri tondi per controllare il risultato.',

    'dec.add-sub.use.everyday': 'Nella vita di tutti i giorni',
    'dec.add-sub.use.bakery':
      'In panetteria un panino costa {a} e una bibita {b}. Insieme fanno {sum}. Con una moneta da 5 franchi ricevi {change} di resto.',
    'dec.add-sub.use.hike.who': 'Una famiglia in escursione',
    'dec.add-sub.use.hike':
      'Sulla carta escursionistica la prima tappa è lunga {a} km, la seconda {b} km. In tutto la famiglia cammina {sum} km.',
    'dec.add-sub.use.till.who': 'Impiegato del commercio al dettaglio AFC',
    'dec.add-sub.use.till':
      'Una cliente paga {price} con una banconota da 50 franchi. Per dare il resto l’impiegato conta in avanti: {steps}. Così dà {change} di resto, e la cliente può contare con lui.',
    'dec.add-sub.use.calliper.who': 'Polimeccanica AFC',
    'dec.add-sub.use.calliper':
      'Secondo il disegno un pezzo tornito deve essere spesso {nominal} mm, con {tol} mm in più o in meno. Deve quindi misurare tra {lo} mm e {hi} mm. La polimeccanica misura {m} mm con il calibro: il pezzo va bene.',
    'dec.add-sub.use.calliper.slider': 'Misura (mm)',
    'dec.add-sub.use.calliper.diff': 'Scarto dalla misura nominale',
  },
  en: {
    'dec.money': 'CHF {x}',
    'dec.money.spoken':
      '{cents, select, none {{fr, plural, one {# franc} other {# francs}}} only {{rp} centimes} other {{fr, plural, one {# franc} other {# francs}} {rp}}}',
    'dec.money.unit': 'CHF',

    'dec.place.lesson.places':
      'After the point, the place-value table goes on: tenths, hundredths, thousandths. Each place is ten times smaller than the place to its left: {eq}.',
    'dec.place.lesson.zero':
      'A 0 between other digits keeps a place free: {a} is not {b}. A 0 at the end changes nothing: {c}.',
    'dec.compare.lesson.explain':
      'Which number is larger, {a} or {b}? Write the same number of decimal places: {pad}. Then compare from the left: 5 tenths are more than 4 tenths. So {rel}. On the number line, {b} lies left of {a}.',
    'dec.addsub.lesson.money':
      'With money you can work in centimes: {a} is 345 centimes, {b} is 270 centimes. {eq} centimes are {c}. Careful: {short} means {b}, not 2 francs and 7 centimes.',
    'dec.addsub.lesson.change':
      'Giving change as at the till: something costs {price}, and someone pays with {paid}. Count up in jumps until you reach {paid}: {jumps}. In all, you give back {change}.',

    'dec.add-sub.summary.places': 'Places after the point',
    'dec.add-sub.summary.places-rule':
      'After the ones come the tenths, the hundredths and the thousandths. Each place is ten times smaller than the place to its left.',
    'dec.add-sub.summary.zero':
      '{x}: 3 ones, 0 tenths, 5 hundredths. The 0 keeps the place free: {x} is not {y}.',
    'dec.add-sub.summary.compare': 'Comparing',
    'dec.add-sub.summary.compare-rule':
      'Write the same number of decimal places and compare from the left. More digits do not make a number larger.',
    'dec.add-sub.summary.addsub': 'Adding and subtracting',
    'dec.add-sub.summary.addsub-rule':
      'Write point under point and fill empty places with 0. Then work as with whole numbers. A carry also crosses the point.',
    'dec.add-sub.summary.estimate':
      'Estimate first: {est}. Then you see that {wrong} cannot be right.',
    'dec.add-sub.summary.estimate-spoken': '{sum} is about {rough}',
    'dec.add-sub.summary.money':
      'With money: {short} means {long}. To give change, count up as at the till: from {price} to {paid} is {change}.',
    'dec.add-sub.word.decimal': 'decimal number',
    'dec.add-sub.word.decimal.meaning': 'A number with places after the point, for example {x}.',
    'dec.add-sub.word.place-value': 'place value',
    'dec.add-sub.word.place-value.meaning':
      'What a digit is worth depends on its place: the 4 in {x} is worth 4 tenths.',
    'dec.add-sub.word.tenth': 'tenth, hundredth, thousandth',
    'dec.add-sub.word.tenth.meaning':
      'The places after the point. 10 hundredths make 1 tenth, 10 tenths make 1 one.',
    'dec.add-sub.word.carry': 'carry, exchange',
    'dec.add-sub.word.carry.meaning':
      'When adding, 10 tenths become 1 one. When subtracting, 1 one becomes 10 tenths.',
    'dec.add-sub.word.estimate': 'estimate',
    'dec.add-sub.word.estimate.meaning': 'Work roughly with round numbers to check the result.',

    'dec.add-sub.use.everyday': 'In everyday life',
    'dec.add-sub.use.bakery':
      'At the bakery a bread roll costs {a} and a drink {b}. Together that is {sum}. With a 5-franc coin you get {change} back.',
    'dec.add-sub.use.hike.who': 'A family on a hike',
    'dec.add-sub.use.hike':
      'On the hiking map, the first stage is {a} km long and the second {b} km. In all, the family walks {sum} km.',
    'dec.add-sub.use.till.who': 'A retail trainee (EFZ)',
    'dec.add-sub.use.till':
      'A customer pays {price} with a 50-franc note. To give change, the shop assistant counts up: {steps}. So he gives back {change}, and the customer can count along.',
    'dec.add-sub.use.calliper.who': 'A polymechanic (EFZ)',
    'dec.add-sub.use.calliper':
      'According to the drawing, a turned part must be {nominal} mm thick, with {tol} mm more or less allowed. So it must measure between {lo} mm and {hi} mm. The polymechanic measures {m} mm with the calliper: the part is fine.',
    'dec.add-sub.use.calliper.slider': 'Measured (mm)',
    'dec.add-sub.use.calliper.diff': 'Difference from the drawing',
  },
  rm: {
    'dec.money': '{cents, select, none {fr. {x}.–} other {fr. {x}}}',
    'dec.money.spoken':
      '{cents, select, none {{fr} francs} only {{rp} raps} other {{fr} francs {rp}}}',
    'dec.money.unit': 'fr.',

    'dec.place.lesson.places':
      'Suenter il punct cuntinuescha la tabella da posiziuns: dieschavels, tschientavels, millavels. Mintga posiziun è diesch giadas pli pitschna che la posiziun a sanestra: {eq}.',
    'dec.place.lesson.zero':
      'In 0 tranter autras cifras tegna liber in plaz: {a} n’è betg {b}. In 0 a la fin na mida nagut: {c}.',
    'dec.compare.lesson.explain':
      'Tge dumber è pli grond, {a} u {b}? Scriva tuttina bleras cifras suenter il punct: {pad}. Cumpareglia lura da sanestra: 5 dieschavels èn dapli che 4 dieschavels. Pia {rel}. Sin la lingia da dumbers stat {b} a sanestra da {a}.',
    'dec.addsub.lesson.money':
      'Cun daners pos ti quintar en raps: {a} èn 345 raps, {b} èn 270 raps. {eq} raps èn {c}. Attenziun: {short} munta {b}, betg 2 francs e 7 raps.',
    'dec.addsub.lesson.change':
      'Dar enavos sco a la cassa: insatge custa {price}, ins paja cun {paid}. Dumbra en sigls fin che ti es tar {paid}: {jumps}. Ensemen das ti enavos {change}.',

    'dec.add-sub.summary.places': 'Las posiziuns suenter il punct',
    'dec.add-sub.summary.places-rule':
      'Suenter las unitads vegnan ils dieschavels, ils tschientavels ed ils millavels. Mintga posiziun è diesch giadas pli pitschna che la posiziun a sanestra.',
    'dec.add-sub.summary.zero':
      '{x}: 3 unitads, 0 dieschavels, 5 tschientavels. Il 0 tegna liber il plaz: {x} n’è betg {y}.',
    'dec.add-sub.summary.compare': 'Cumparegliar',
    'dec.add-sub.summary.compare-rule':
      'Scriva tuttina bleras cifras suenter il punct e cumpareglia da sanestra. Dapli cifras na fan betg in dumber pli grond.',
    'dec.add-sub.summary.addsub': 'Addir e subtrahar',
    'dec.add-sub.summary.addsub-rule':
      'Scriva punct sut punct ed emplenescha las posiziuns vidas cun 0. Lura quintas ti sco cun dumbers entirs. In transport va er sur il punct.',
    'dec.add-sub.summary.estimate':
      'Stima l’emprim: {est}. Uschia vesas ti che {wrong} na po betg esser endretg.',
    'dec.add-sub.summary.estimate-spoken': '{sum} è circa {rough}',
    'dec.add-sub.summary.money':
      'Cun daners: {short} munta {long}. Per dar enavos dumbras ti vinavant sco a la cassa: da {price} fin {paid} èn quai {change}.',
    'dec.add-sub.word.decimal': 'dumber decimal',
    'dec.add-sub.word.decimal.meaning':
      'In dumber cun posiziuns suenter il punct, per exempel {x}.',
    'dec.add-sub.word.place-value': 'valur da posiziun',
    'dec.add-sub.word.place-value.meaning':
      'Tge che ina cifra vala, dependa da sia posiziun: il 4 en {x} vala 4 dieschavels.',
    'dec.add-sub.word.tenth': 'dieschavel, tschientavel, millavel',
    'dec.add-sub.word.tenth.meaning':
      'Las posiziuns suenter il punct. 10 tschientavels èn 1 dieschavel, 10 dieschavels èn 1 unitad.',
    'dec.add-sub.word.carry': 'transport, barattar',
    'dec.add-sub.word.carry.meaning':
      'Cun addir daventan 10 dieschavels 1 unitad. Cun subtrahar daventa 1 unitad 10 dieschavels.',
    'dec.add-sub.word.estimate': 'stimar',
    'dec.add-sub.word.estimate.meaning':
      'Quintar circa cun dumbers radunds per controllar il resultat.',

    'dec.add-sub.use.everyday': 'En il mintgadi',
    'dec.add-sub.use.bakery':
      'En la furnaria custa in panin {a} ed ina bavronda {b}. Ensemen fa quai {sum}. Cun ina munaida da 5 francs survegns ti {change} enavos.',
    'dec.add-sub.use.hike.who': 'Ina famiglia che fa ina viandada',
    'dec.add-sub.use.hike':
      'Sin la charta da viandar è l’emprima etappa {a} km lunga, la segunda {b} km. Ensemen vianda la famiglia {sum} km.',
    'dec.add-sub.use.till.who': 'Commerziant en detagl EFZ',
    'dec.add-sub.use.till':
      'Ina clienta paja {price} cun ina bancnota da 50 francs. Per dar enavos dumbra il commerziant vinavant: {steps}. Uschia dat el {change} enavos, e la clienta po dumbrar cun el.',
    'dec.add-sub.use.calliper.who': 'Polimecanicra EFZ',
    'dec.add-sub.use.calliper':
      'Tenor il dissegn sto in toc tornà esser {nominal} mm grossezza, permess èn {tol} mm dapli u damain. El sto pia mesirar tranter {lo} mm e {hi} mm. La polimecanicra mesira {m} mm cun il calibrader: il toc è en urden.',
    'dec.add-sub.use.calliper.slider': 'Mesirà (mm)',
    'dec.add-sub.use.calliper.diff': 'Differenza da la mesira dal dissegn',
  },
}
