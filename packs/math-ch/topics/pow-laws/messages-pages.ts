/**
 * Lessons, summary and use cards of pow.laws. Romansh is AI-written and
 * unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const messagesPages: Messages = {
  'de-CH': {
    'pow.laws.lesson.count':
      'Schreibe die Faktoren aus: {row}. Das sind drei und vier, zusammen sieben Faktoren a. Die Hochzahlen werden addiert. {wrong} wären drei Gruppen zu je vier Faktoren a, und das ist {power}.',
    'pow.laws.lesson.divide':
      'Beim Dividieren kürzen sich Faktoren weg: {row}. Von sieben Faktoren a fallen drei weg, vier bleiben. Die Hochzahlen werden subtrahiert: {diff}.',
    'pow.laws.lesson.test':
      'Bist du unsicher, ob eine Regel stimmt? Teste sie mit einer kleinen Zahl. Stimmt {claim}? Links: {left}. Rechts: {right}. Nein. Aber {good}. Die Hochzahlen werden also addiert.',
    'pow.laws.lesson.power':
      'Bei einer Potenz einer Potenz steht die innere Potenz mehrmals als Faktor: {row}. Dreimal vier Faktoren a sind zwölf. Hier werden die Hochzahlen multipliziert. Der Test mit 2: {test}.',
    'pow.negative.lesson.stairs':
      'Gehe die Zehnertreppe hinunter: {down}. Jede Stufe teilt durch 10. Gehe weiter: {on}. Das Minus in der Hochzahl heisst «teilen», nicht «unter null».',
    'pow.negative.lesson.reciprocal':
      'Das gilt für jede Basis: Eine negative Hochzahl heisst 1 geteilt durch die Potenz. {row}. Der Wert ist nicht negativ.',
    'pow.negative.lesson.cancel':
      'Schreibe alle Faktoren aus: {row}. Oben stehen zwei Faktoren a, unten fünf. Zwei Paare kürzen sich weg, drei Faktoren a bleiben unten. Das Gesetz gibt dasselbe: {law}.',

    'pow.laws.summary.h-laws': 'Mit Potenzen rechnen',
    'pow.laws.summary.product': 'Gleiche Basis mal gleiche Basis: Hochzahlen addieren.',
    'pow.laws.summary.quotient':
      'Gleiche Basis geteilt durch gleiche Basis: Hochzahlen subtrahieren.',
    'pow.laws.summary.power': 'Potenz einer Potenz: Hochzahlen multiplizieren.',
    'pow.laws.summary.same-exp':
      'Ein Produkt in Klammern hoch n: Jeder Faktor wird potenziert, auch die Zahl. Umgekehrt lassen sich Potenzen mit gleicher Hochzahl zusammenfassen.',
    'pow.laws.summary.careful':
      'Eine Summe lässt sich nicht zu einer Potenz zusammenfassen. Bist du unsicher, teste mit einer kleinen Zahl.',
    'pow.laws.summary.h-negative': 'Negative Hochzahlen',
    'pow.laws.summary.stairs':
      'Jede Stufe nach unten teilt durch 10. Nach der Hochzahl 0 geht die Treppe weiter.',
    'pow.laws.summary.reciprocal':
      'Eine negative Hochzahl heisst «1 geteilt durch die Potenz». Der Wert ist nicht negativ.',
    'pow.laws.summary.small':
      'Kleine Zahlen haben eine negative Hochzahl. Mal {p} rückt jede Ziffer um {n} Stellen nach rechts: {eq}.',
    'pow.laws.word.base': 'Basis',
    'pow.laws.word.base.meaning':
      'Die Zahl oder Variable, die als Faktor wiederholt wird. In {p} ist es a.',
    'pow.laws.word.law': 'Potenzgesetz',
    'pow.laws.word.law.meaning':
      'Eine Regel für Potenzen mit gleicher Basis oder gleicher Hochzahl. Für Summen gibt es keine.',
    'pow.laws.word.reciprocal': 'Kehrwert',
    'pow.laws.word.reciprocal.meaning':
      'Zähler und Nenner vertauscht. Eine negative Hochzahl gibt den Kehrwert: {eq}.',

    'pow.laws.use.photos.who': 'Beim Fotografieren mit dem Handy',
    'pow.laws.use.photos.said':
      'Ein Handy hat 128 GB Speicher, ein Foto braucht etwa 4 MB. Giga heisst {g}, Mega heisst {m}. Wie viele Fotos passen höchstens hinein? {q}.',
    'pow.laws.use.photos.slider': 'Grösse eines Fotos in MB',
    'pow.laws.use.photos.line': 'Fotos auf 128 GB',
    'pow.laws.use.tolerance.who': 'Polymechanikerin EFZ',
    'pow.laws.use.tolerance.said':
      'Auf einer Zeichnung darf ein Mass höchstens um {mm} mm abweichen. Ein Millimeter ist ein Tausendstel Meter: {m} m. In Mikrometern, einem Millionstel Meter, sind das {um} µm.',
    'pow.laws.use.electronics.who': 'Elektronikerin EFZ',
    'pow.laws.use.electronics.said':
      'Auf einem Kondensator steht 100 nF. Nano heisst {nano}, also sind es {c} F (Farad). Durch eine kleine Leuchtdiode fliessen zum Beispiel 20 mA, das sind {i} A.',
    'pow.laws.use.memory.who': 'Informatiker FH',
    'pow.laws.use.memory.said':
      'Im Computer zählt man oft in Zweierpotenzen. {k} ist fast 1000. Darum ist {mega} gut eine Million, und {giga} ist gut eine Milliarde.',
    'pow.laws.use.memory.slider': 'Hochzahl n',
    'pow.laws.use.memory.line': '2 hoch n',
  },
  'fr-CH': {
    'pow.laws.lesson.count': `Écris tous les facteurs${NBSP}: {row}. Cela fait trois et quatre, en tout sept facteurs a. On additionne les exposants. {wrong} serait trois groupes de quatre facteurs a, et c’est {power}.`,
    'pow.laws.lesson.divide': `Dans une division, des facteurs se simplifient${NBSP}: {row}. Sur sept facteurs a, trois disparaissent et quatre restent. On soustrait les exposants${NBSP}: {diff}.`,
    'pow.laws.lesson.test': `Tu n’es pas sûr qu’une règle soit juste${NNBSP}? Teste-la avec un petit nombre. Est-ce que {claim}${NNBSP}? À gauche${NBSP}: {left}. À droite${NBSP}: {right}. Non. Mais {good}. On additionne donc les exposants.`,
    'pow.laws.lesson.power': `Dans la puissance d’une puissance, la puissance intérieure apparaît plusieurs fois comme facteur${NBSP}: {row}. Trois fois quatre facteurs a, cela fait douze. Ici, on multiplie les exposants. Le test avec 2${NBSP}: {test}.`,
    'pow.negative.lesson.stairs': `Descends l’escalier des puissances de dix${NBSP}: {down}. À chaque marche, tu divises par 10. Continue${NBSP}: {on}. Le signe moins dans l’exposant veut dire «${NNBSP}diviser${NNBSP}», pas «${NNBSP}en dessous de zéro${NNBSP}».`,
    'pow.negative.lesson.reciprocal': `C’est vrai pour toute base${NBSP}: un exposant négatif veut dire 1 divisé par la puissance. {row}. La valeur n’est pas négative.`,
    'pow.negative.lesson.cancel': `Écris tous les facteurs${NBSP}: {row}. En haut, il y a deux facteurs a, en bas cinq. Deux paires se simplifient, trois facteurs a restent en bas. La règle donne la même chose${NBSP}: {law}.`,

    'pow.laws.summary.h-laws': 'Calculer avec des puissances',
    'pow.laws.summary.product': `Même base fois même base${NBSP}: additionner les exposants.`,
    'pow.laws.summary.quotient': `Même base divisée par même base${NBSP}: soustraire les exposants.`,
    'pow.laws.summary.power': `Puissance d’une puissance${NBSP}: multiplier les exposants.`,
    'pow.laws.summary.same-exp': `Un produit entre parenthèses à la puissance n${NBSP}: chaque facteur est élevé à la puissance, le nombre aussi. Inversement, on peut regrouper des puissances de même exposant.`,
    'pow.laws.summary.careful':
      'Une somme ne se regroupe pas en une seule puissance. En cas de doute, teste avec un petit nombre.',
    'pow.laws.summary.h-negative': 'Exposants négatifs',
    'pow.laws.summary.stairs':
      'À chaque marche vers le bas, on divise par 10. Après l’exposant 0, l’escalier continue.',
    'pow.laws.summary.reciprocal': `Un exposant négatif veut dire «${NNBSP}1 divisé par la puissance${NNBSP}». La valeur n’est pas négative.`,
    'pow.laws.summary.small': `Les petits nombres ont un exposant négatif. Fois {p} fait reculer chaque chiffre de {n} rangs vers la droite${NBSP}: {eq}.`,
    'pow.laws.word.base': 'base',
    'pow.laws.word.base.meaning':
      'Le nombre ou la variable qui se répète comme facteur. Dans {p}, c’est a.',
    'pow.laws.word.law': 'règle de calcul des puissances',
    'pow.laws.word.law.meaning':
      'Une règle pour les puissances de même base ou de même exposant. Il n’y en a pas pour les sommes.',
    'pow.laws.word.reciprocal': 'inverse',
    'pow.laws.word.reciprocal.meaning': `On échange le numérateur et le dénominateur. Un exposant négatif donne l’inverse${NBSP}: {eq}.`,

    'pow.laws.use.photos.who': 'En prenant des photos avec le téléphone',
    'pow.laws.use.photos.said': `Un téléphone a 128 Go de mémoire, une photo occupe environ 4 Mo. Giga veut dire {g}, méga veut dire {m}. Combien de photos peut-il contenir au maximum${NNBSP}? {q}.`,
    'pow.laws.use.photos.slider': 'Taille d’une photo en Mo',
    'pow.laws.use.photos.line': 'Photos sur 128 Go',
    'pow.laws.use.tolerance.who': 'Polymécanicienne CFC',
    'pow.laws.use.tolerance.said': `Sur un dessin, une cote peut s’écarter d’au plus {mm} mm. Un millimètre est un millième de mètre${NBSP}: {m} m. En micromètres, un millionième de mètre, cela fait {um} µm.`,
    'pow.laws.use.electronics.who': 'Électronicienne CFC',
    'pow.laws.use.electronics.said': `Sur un condensateur, on lit 100 nF. Nano veut dire {nano}, cela fait donc {c} F (farad). Dans une petite diode électroluminescente circulent par exemple 20 mA, c’est-à-dire {i} A.`,
    'pow.laws.use.memory.who': 'Informaticien HES',
    'pow.laws.use.memory.said':
      'Dans l’ordinateur, on compte souvent en puissances de 2. {k}, c’est presque 1000. C’est pourquoi {mega} fait un peu plus d’un million, et {giga} un peu plus d’un milliard.',
    'pow.laws.use.memory.slider': 'Exposant n',
    'pow.laws.use.memory.line': '2 puissance n',
  },
  'it-CH': {
    'pow.laws.lesson.count':
      'Scrivi tutti i fattori: {row}. Sono tre e quattro, in tutto sette fattori a. Gli esponenti si sommano. {wrong} sarebbero tre gruppi di quattro fattori a, e questo è {power}.',
    'pow.laws.lesson.divide':
      'Nella divisione alcuni fattori si semplificano: {row}. Di sette fattori a, tre spariscono e quattro restano. Gli esponenti si sottraggono: {diff}.',
    'pow.laws.lesson.test':
      'Non sei sicuro che una regola sia giusta? Verificala con un numero piccolo. È vero che {claim}? A sinistra: {left}. A destra: {right}. No. Ma {good}. Quindi gli esponenti si sommano.',
    'pow.laws.lesson.power':
      'Nella potenza di una potenza, la potenza interna compare più volte come fattore: {row}. Tre volte quattro fattori a fanno dodici. Qui gli esponenti si moltiplicano. La verifica con 2: {test}.',
    'pow.negative.lesson.stairs':
      'Scendi la scala delle potenze di dieci: {down}. A ogni gradino dividi per 10. Continua: {on}. Il meno nell’esponente vuol dire «dividere», non «sotto zero».',
    'pow.negative.lesson.reciprocal':
      'Vale per ogni base: un esponente negativo vuol dire 1 diviso la potenza. {row}. Il valore non è negativo.',
    'pow.negative.lesson.cancel':
      'Scrivi tutti i fattori: {row}. Sopra ci sono due fattori a, sotto cinque. Due coppie si semplificano, tre fattori a restano sotto. La regola dà lo stesso risultato: {law}.',

    'pow.laws.summary.h-laws': 'Calcolare con le potenze',
    'pow.laws.summary.product': 'Stessa base per stessa base: sommare gli esponenti.',
    'pow.laws.summary.quotient': 'Stessa base diviso stessa base: sottrarre gli esponenti.',
    'pow.laws.summary.power': 'Potenza di una potenza: moltiplicare gli esponenti.',
    'pow.laws.summary.same-exp':
      'Un prodotto tra parentesi elevato a n: ogni fattore viene elevato, anche il numero. Al contrario, potenze con lo stesso esponente si possono raggruppare.',
    'pow.laws.summary.careful':
      'Una somma non si può raggruppare in una sola potenza. Se hai dubbi, verifica con un numero piccolo.',
    'pow.laws.summary.h-negative': 'Esponenti negativi',
    'pow.laws.summary.stairs':
      'A ogni gradino verso il basso si divide per 10. Dopo l’esponente 0 la scala continua.',
    'pow.laws.summary.reciprocal':
      'Un esponente negativo vuol dire «1 diviso la potenza». Il valore non è negativo.',
    'pow.laws.summary.small':
      'I numeri piccoli hanno un esponente negativo. Moltiplicare per {p} sposta ogni cifra di {n} posizioni verso destra: {eq}.',
    'pow.laws.word.base': 'base',
    'pow.laws.word.base.meaning':
      'Il numero o la variabile che si ripete come fattore. In {p} è a.',
    'pow.laws.word.law': 'proprietà delle potenze',
    'pow.laws.word.law.meaning':
      'Una regola per potenze con la stessa base o lo stesso esponente. Per le somme non ce n’è.',
    'pow.laws.word.reciprocal': 'reciproco',
    'pow.laws.word.reciprocal.meaning':
      'Numeratore e denominatore scambiati. Un esponente negativo dà il reciproco: {eq}.',

    'pow.laws.use.photos.who': 'Fotografando con il telefonino',
    'pow.laws.use.photos.said':
      'Un telefonino ha 128 GB di memoria, una foto occupa circa 4 MB. Giga vuol dire {g}, mega vuol dire {m}. Quante foto ci stanno al massimo? {q}.',
    'pow.laws.use.photos.slider': 'Dimensione di una foto in MB',
    'pow.laws.use.photos.line': 'Foto su 128 GB',
    'pow.laws.use.tolerance.who': 'Polimeccanica AFC',
    'pow.laws.use.tolerance.said':
      'Su un disegno una misura può scostarsi al massimo di {mm} mm. Un millimetro è un millesimo di metro: {m} m. In micrometri, un milionesimo di metro, sono {um} µm.',
    'pow.laws.use.electronics.who': 'Elettronica AFC',
    'pow.laws.use.electronics.said':
      'Su un condensatore c’è scritto 100 nF. Nano vuol dire {nano}, quindi sono {c} F (farad). In un piccolo diodo luminoso passano per esempio 20 mA, cioè {i} A.',
    'pow.laws.use.memory.who': 'Informatico SUP',
    'pow.laws.use.memory.said':
      'Nel computer si conta spesso in potenze di 2. {k} è quasi 1000. Perciò {mega} è poco più di un milione, e {giga} è poco più di un miliardo.',
    'pow.laws.use.memory.slider': 'Esponente n',
    'pow.laws.use.memory.line': '2 alla n',
  },
  en: {
    'pow.laws.lesson.count':
      'Write out the factors: {row}. That is three and four, seven factors a in all. The exponents are added. {wrong} would be three groups of four factors a, and that is {power}.',
    'pow.laws.lesson.divide':
      'When you divide, factors cancel: {row}. Of seven factors a, three cancel and four remain. The exponents are subtracted: {diff}.',
    'pow.laws.lesson.test':
      'Not sure whether a rule is right? Test it with a small number. Is {claim}? Left: {left}. Right: {right}. No. But {good}. So the exponents are added.',
    'pow.laws.lesson.power':
      'In a power of a power, the inner power appears several times as a factor: {row}. Three times four factors a is twelve. Here the exponents are multiplied. The test with 2: {test}.',
    'pow.negative.lesson.stairs':
      'Go down the staircase of tens: {down}. Each step divides by 10. Keep going: {on}. The minus in the exponent means “divide”, not “below zero”.',
    'pow.negative.lesson.reciprocal':
      'This works for every base: a negative exponent means 1 divided by the power. {row}. The value is not negative.',
    'pow.negative.lesson.cancel':
      'Write out all the factors: {row}. There are two factors a on top and five below. Two pairs cancel, three factors a remain below. The law gives the same: {law}.',

    'pow.laws.summary.h-laws': 'Calculating with powers',
    'pow.laws.summary.product': 'Same base times same base: add the exponents.',
    'pow.laws.summary.quotient': 'Same base divided by same base: subtract the exponents.',
    'pow.laws.summary.power': 'Power of a power: multiply the exponents.',
    'pow.laws.summary.same-exp':
      'A product in brackets to the power n: every factor is raised to the power, the number too. The other way round, powers with the same exponent can be combined.',
    'pow.laws.summary.careful':
      'A sum cannot be combined into one power. If you are unsure, test with a small number.',
    'pow.laws.summary.h-negative': 'Negative exponents',
    'pow.laws.summary.stairs':
      'Each step down divides by 10. After the exponent 0 the staircase goes on.',
    'pow.laws.summary.reciprocal':
      'A negative exponent means “1 divided by the power”. The value is not negative.',
    'pow.laws.summary.small':
      'Small numbers have a negative exponent. Times {p} moves every digit {n} places to the right: {eq}.',
    'pow.laws.word.base': 'base',
    'pow.laws.word.base.meaning': 'The number or variable repeated as a factor. In {p} it is a.',
    'pow.laws.word.law': 'law of powers',
    'pow.laws.word.law.meaning':
      'A rule for powers with the same base or the same exponent. There is none for sums.',
    'pow.laws.word.reciprocal': 'reciprocal',
    'pow.laws.word.reciprocal.meaning':
      'Numerator and denominator swapped. A negative exponent gives the reciprocal: {eq}.',

    'pow.laws.use.photos.who': 'Taking photos with a phone',
    'pow.laws.use.photos.said':
      'A phone has 128 GB of storage, and a photo takes about 4 MB. Giga means {g}, mega means {m}. At most how many photos fit? {q}.',
    'pow.laws.use.photos.slider': 'Size of a photo in MB',
    'pow.laws.use.photos.line': 'Photos on 128 GB',
    'pow.laws.use.tolerance.who': 'Polymechanic (EFZ apprenticeship)',
    'pow.laws.use.tolerance.said':
      'On a drawing, a measurement may be off by at most {mm} mm. A millimetre is a thousandth of a metre: {m} m. In micrometres, a millionth of a metre, that is {um} µm.',
    'pow.laws.use.electronics.who': 'Electronics technician (EFZ apprenticeship)',
    'pow.laws.use.electronics.said':
      'A capacitor is labelled 100 nF. Nano means {nano}, so it is {c} F (farad). A small LED might carry 20 mA, which is {i} A.',
    'pow.laws.use.memory.who': 'Computer scientist (university of applied sciences)',
    'pow.laws.use.memory.said':
      'Computers often count in powers of 2. {k} is almost 1000. So {mega} is a little over a million, and {giga} is a little over a billion.',
    'pow.laws.use.memory.slider': 'Exponent n',
    'pow.laws.use.memory.line': '2 to the n',
  },
  rm: {
    'pow.laws.lesson.count':
      'Scriva ora ils facturs: {row}. Quai èn trais e quatter, ensemen set facturs a. Ils exponents vegnan addads. {wrong} fissan trais gruppas da quatter facturs a, e quai è {power}.',
    'pow.laws.lesson.divide':
      'Cun divider sa scursaneschan facturs: {row}. Da set facturs a croddan davent trais, quatter restan. Ils exponents vegnan subtrads: {diff}.',
    'pow.laws.lesson.test':
      'Es ti malsegir sch’ina regla è correcta? Testescha la cun in pitschen dumber. È {claim}? A sanestra: {left}. A dretga: {right}. Na. Ma {good}. Ils exponents vegnan pia sumads.',
    'pow.laws.lesson.power':
      'Tar la potenza d’ina potenza stat la potenza interna pliras giadas sco factur: {row}. Trais giadas quatter facturs a fan dudesch. Qua vegnan ils exponents multiplitgads. Il test cun 2: {test}.',
    'pow.negative.lesson.stairs':
      'Va giu da la stgala da las potenzas da diesch: {down}. Mintga pass parta tras 10. Va vinavant: {on}. Il minus en l’exponent vul dir «divider», betg «sut nulla».',
    'pow.negative.lesson.reciprocal':
      'Quai vala per mintga basa: in exponent negativ vul dir 1 partì tras la potenza. {row}. La valur n’è betg negativa.',
    'pow.negative.lesson.cancel':
      'Scriva ora tut ils facturs: {row}. Survart stattan dus facturs a, sutvart tschintg. Dus pèrs sa scursaneschan, trais facturs a restan sutvart. La regla dat il medem: {law}.',

    'pow.laws.summary.h-laws': 'Quintar cun potenzas',
    'pow.laws.summary.product': 'Medema basa giada medema basa: addar ils exponents.',
    'pow.laws.summary.quotient': 'Medema basa partì tras medema basa: subtrair ils exponents.',
    'pow.laws.summary.power': 'Potenza d’ina potenza: multiplitgar ils exponents.',
    'pow.laws.summary.same-exp':
      'In product en parantesas a la potenza n: mintga factur vegn potenzà, er il dumber. Viceversa pon potenzas cun il medem exponent vegnir cumbinadas.',
    'pow.laws.summary.careful':
      'Ina summa na po betg vegnir cumbinada en ina suletta potenza. Sche ti es malsegir, testescha cun in pitschen dumber.',
    'pow.laws.summary.h-negative': 'Exponents negativs',
    'pow.laws.summary.stairs':
      'Mintga pass engiu parta tras 10. Suenter l’exponent 0 va la stgala vinavant.',
    'pow.laws.summary.reciprocal':
      'In exponent negativ vul dir «1 partì tras la potenza». La valur n’è betg negativa.',
    'pow.laws.summary.small':
      'Pitschens dumbers han in exponent negativ. Giada {p} sposta mintga cifra per {n} posiziuns a dretga: {eq}.',
    'pow.laws.word.base': 'basa',
    'pow.laws.word.base.meaning':
      'Il dumber u la variabla che sa repetescha sco factur. En {p} è quai a.',
    'pow.laws.word.law': 'regla da las potenzas',
    'pow.laws.word.law.meaning':
      'Ina regla per potenzas cun la medema basa u il medem exponent. Per summas n’hai nagina.',
    'pow.laws.word.reciprocal': 'valur inversa',
    'pow.laws.word.reciprocal.meaning':
      'Numeratur e numnader barattads. In exponent negativ dat la valur inversa: {eq}.',

    'pow.laws.use.photos.who': 'Cun fotografar cun il telefonin',
    'pow.laws.use.photos.said':
      'In telefonin ha 128 GB memoria, ina foto basegna var 4 MB. Giga vul dir {g}, mega vul dir {m}. Quantas fotos han al maximum plaz? {q}.',
    'pow.laws.use.photos.slider': 'Grondezza d’ina foto en MB',
    'pow.laws.use.photos.line': 'Fotos sin 128 GB',
    'pow.laws.use.tolerance.who': 'Polimecanicra AFC',
    'pow.laws.use.tolerance.said':
      'Sin in dissegn dastga ina mesira divergiar al maximum per {mm} mm. In millimeter è in millesim meter: {m} m. En micrometers, in milliunavel meter, èn quai {um} µm.',
    'pow.laws.use.electronics.who': 'Electronicra AFC',
    'pow.laws.use.electronics.said':
      'Sin in condensatur stat 100 nF. Nano vul dir {nano}, pia èn quai {c} F (farad). Tras ina pitschna diode luminusa curran per exempel 20 mA, quai èn {i} A.',
    'pow.laws.use.memory.who': 'Informaticher (scola auta)',
    'pow.laws.use.memory.said':
      'En il computer dumbra ins savens en potenzas da 2. {k} è bunamain 1000. Perquai è {mega} in pau dapli ch’in milliun, e {giga} è in pau dapli ch’ina milliarda.',
    'pow.laws.use.memory.slider': 'Exponent n',
    'pow.laws.use.memory.line': '2 a la potenza n',
  },
}
