/**
 * Messages of the topic int.add-sub (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { mergeMessages, NBSP, NNBSP } from '@openmathesis/pack-sdk'

const ADDSUB: Messages = {
  'de-CH': {
    'int.addsub.step.add-neg': 'Eine negative Zahl addieren heisst nach links gehen: {eq}',
    'int.addsub.step.sub-neg':
      'Eine negative Zahl subtrahieren heisst ihre Gegenzahl addieren: {eq}',
    'int.addsub.step.move':
      'Starte bei {a} und gehe {m, plural, one {# Schritt} other {# Schritte}} nach {dir, select, right {rechts} other {links}}.',
    'int.addsub.step.split': 'Zerlege den Sprung bei 0: {eq}',
    'int.addsub.step.below':
      'Du bleibst links von 0. Rechne mit den Abständen zu 0: {eq}. Das Ergebnis ist also {r}.',
    'int.addsub.step.simplify': 'Vereinfache zuerst die Vorzeichen: {eq}',
    'int.addsub.step.left-to-right': 'Rechne von links nach rechts: {list}',
    'int.addsub.hint.line':
      'Denke an die Zahlengerade: Plus geht nach rechts, Minus nach links, auch unter null.',
    'int.addsub.hint.brackets':
      'Schau zuerst auf die Klammer: Eine negative Zahl addieren heisst nach links gehen. Eine negative Zahl subtrahieren heisst nach rechts gehen.',
    'int.addsub.hint.chain':
      'Vereinfache zuerst die Vorzeichen. Rechne dann von links nach rechts.',
    'int.addsub.hint.simplified': 'Ohne Klammern heisst die Rechnung: {expr}',
    'int.addsub.feedback.sign-of-result':
      'Der Abstand zu 0 stimmt, aber das Vorzeichen nicht. Starte auf der Zahlengeraden bei {a}: Landest du links oder rechts von 0?',
    'int.addsub.feedback.sign-of-result-chain':
      'Der Abstand zu 0 stimmt, aber das Vorzeichen nicht. Rechne Schritt für Schritt und achte bei jedem Zwischenergebnis auf das Vorzeichen.',
    'int.addsub.feedback.add-magnitudes':
      'Die beiden Zahlen haben verschiedene Vorzeichen: Die eine zieht nach rechts, die andere nach links. Starte bei {a} und gehe {m, plural, one {# Schritt} other {# Schritte}} nach {dir, select, right {rechts} other {links}}.',
    'int.addsub.feedback.toward-zero':
      'Subtrahieren heisst nach links gehen, auch unter null. Wie beim Thermometer: Von {a} Grad sinkt die Temperatur um {m} Grad, es wird noch kälter.',
    'int.addsub.feedback.second-sign-add':
      'Achte auf das Vorzeichen in der Klammer: {b} ist negativ. Eine negative Zahl addieren heisst nach links gehen: {eq}',
    'int.addsub.feedback.second-sign-sub':
      'Achte auf das Vorzeichen in der Klammer: Du subtrahierst {b}. Wer eine Schuld los wird, ist reicher. Du gehst also nach rechts: {eq}',
    'int.addsub.feedback.second-sign-chain': 'Achte auf die Vorzeichen in den Klammern: {eq}',
    'int.addsub.lesson.explain':
      'Auf der Zahlengeraden liegen die negativen Zahlen links von 0. Plus heisst nach rechts gehen, Minus heisst nach links gehen, auch unter null. Wie beim Thermometer: Es ist {a} Grad, dann wird es {m} Grad wärmer: {eq}.',
  },
  'fr-CH': {
    'int.addsub.step.add-neg': `Additionner un nombre négatif, c’est aller vers la gauche${NBSP}: {eq}`,
    'int.addsub.step.sub-neg': `Soustraire un nombre négatif, c’est additionner son opposé${NBSP}: {eq}`,
    'int.addsub.step.move':
      'Pars de {a} et fais {m, plural, one {# pas} other {# pas}} vers la {dir, select, right {droite} other {gauche}}.',
    'int.addsub.step.split': `Découpe le saut à 0${NBSP}: {eq}`,
    'int.addsub.step.below': `Tu restes à gauche de 0. Calcule avec les distances à 0${NBSP}: {eq}. Le résultat est donc {r}.`,
    'int.addsub.step.simplify': `Simplifie d’abord les signes${NBSP}: {eq}`,
    'int.addsub.step.left-to-right': `Calcule de gauche à droite${NBSP}: {list}`,
    'int.addsub.hint.line': `Pense à la droite numérique${NBSP}: plus va vers la droite, moins vers la gauche, même au-dessous de zéro.`,
    'int.addsub.hint.brackets': `Regarde d’abord la parenthèse${NBSP}: additionner un nombre négatif, c’est aller vers la gauche. Soustraire un nombre négatif, c’est aller vers la droite.`,
    'int.addsub.hint.chain': 'Simplifie d’abord les signes. Calcule ensuite de gauche à droite.',
    'int.addsub.hint.simplified': `Sans parenthèses, le calcul s’écrit${NBSP}: {expr}`,
    'int.addsub.feedback.sign-of-result': `La distance à 0 est juste, mais pas le signe. Pars de {a} sur la droite numérique${NBSP}: arrives-tu à gauche ou à droite de 0${NNBSP}?`,
    'int.addsub.feedback.sign-of-result-chain':
      'La distance à 0 est juste, mais pas le signe. Calcule pas à pas et fais attention au signe de chaque résultat intermédiaire.',
    'int.addsub.feedback.add-magnitudes': `Les deux nombres ont des signes différents${NBSP}: l’un tire vers la droite, l’autre vers la gauche. Pars de {a} et fais {m, plural, one {# pas} other {# pas}} vers la {dir, select, right {droite} other {gauche}}.`,
    'int.addsub.feedback.toward-zero': `Soustraire, c’est aller vers la gauche, même au-dessous de zéro. Comme sur un thermomètre${NBSP}: à partir de {a} degrés, la température baisse de {m} degrés, il fait encore plus froid.`,
    'int.addsub.feedback.second-sign-add': `Regarde le signe dans la parenthèse${NBSP}: {b} est négatif. Additionner un nombre négatif, c’est aller vers la gauche${NBSP}: {eq}`,
    'int.addsub.feedback.second-sign-sub': `Regarde le signe dans la parenthèse${NBSP}: tu soustrais {b}. Qui se débarrasse d’une dette devient plus riche. Tu vas donc vers la droite${NBSP}: {eq}`,
    'int.addsub.feedback.second-sign-chain': `Regarde les signes dans les parenthèses${NBSP}: {eq}`,
    'int.addsub.lesson.explain': `Sur la droite numérique, les nombres négatifs sont à gauche de 0. Plus veut dire aller vers la droite, moins veut dire aller vers la gauche, même au-dessous de zéro. Comme sur un thermomètre, il fait {a} degrés, puis il fait {m} degrés de plus${NBSP}: {eq}.`,
  },
  'it-CH': {
    'int.addsub.step.add-neg':
      'Addizionare un numero negativo vuol dire andare verso sinistra: {eq}',
    'int.addsub.step.sub-neg':
      'Sottrarre un numero negativo vuol dire addizionare il suo opposto: {eq}',
    'int.addsub.step.move':
      'Parti da {a} e fai {m, plural, one {# passo} other {# passi}} verso {dir, select, right {destra} other {sinistra}}.',
    'int.addsub.step.split': 'Dividi il salto allo 0: {eq}',
    'int.addsub.step.below':
      'Resti a sinistra di 0. Calcola con le distanze da 0: {eq}. Il risultato è quindi {r}.',
    'int.addsub.step.simplify': 'Prima semplifica i segni: {eq}',
    'int.addsub.step.left-to-right': 'Calcola da sinistra a destra: {list}',
    'int.addsub.hint.line':
      'Pensa alla retta numerica: più va verso destra, meno verso sinistra, anche sotto zero.',
    'int.addsub.hint.brackets':
      'Guarda prima la parentesi: addizionare un numero negativo vuol dire andare verso sinistra. Sottrarre un numero negativo vuol dire andare verso destra.',
    'int.addsub.hint.chain': 'Prima semplifica i segni. Poi calcola da sinistra a destra.',
    'int.addsub.hint.simplified': 'Senza parentesi il calcolo diventa: {expr}',
    'int.addsub.feedback.sign-of-result':
      'La distanza da 0 è giusta, ma il segno no. Parti da {a} sulla retta numerica: arrivi a sinistra o a destra di 0?',
    'int.addsub.feedback.sign-of-result-chain':
      'La distanza da 0 è giusta, ma il segno no. Calcola passo per passo e fai attenzione al segno di ogni risultato intermedio.',
    'int.addsub.feedback.add-magnitudes':
      'I due numeri hanno segni diversi: uno tira verso destra, l’altro verso sinistra. Parti da {a} e fai {m, plural, one {# passo} other {# passi}} verso {dir, select, right {destra} other {sinistra}}.',
    'int.addsub.feedback.toward-zero':
      'Sottrarre vuol dire andare verso sinistra, anche sotto zero. Come con il termometro: da {a} gradi la temperatura scende di {m} gradi, fa ancora più freddo.',
    'int.addsub.feedback.second-sign-add':
      'Guarda il segno nella parentesi: {b} è negativo. Addizionare un numero negativo vuol dire andare verso sinistra: {eq}',
    'int.addsub.feedback.second-sign-sub':
      'Guarda il segno nella parentesi: sottrai {b}. Chi si libera di un debito diventa più ricco. Quindi vai verso destra: {eq}',
    'int.addsub.feedback.second-sign-chain': 'Guarda i segni nelle parentesi: {eq}',
    'int.addsub.lesson.explain':
      'Sulla retta numerica i numeri negativi stanno a sinistra di 0. Più vuol dire andare verso destra, meno vuol dire andare verso sinistra, anche sotto zero. Come con il termometro: ci sono {a} gradi, poi la temperatura sale di {m} gradi: {eq}.',
  },
  en: {
    'int.addsub.step.add-neg': 'Adding a negative number means moving left: {eq}',
    'int.addsub.step.sub-neg': 'Subtracting a negative number means adding its opposite: {eq}',
    'int.addsub.step.move':
      'Start at {a} and move {m, plural, one {# step} other {# steps}} to the {dir, select, right {right} other {left}}.',
    'int.addsub.step.split': 'Split the jump at 0: {eq}',
    'int.addsub.step.below':
      'You stay left of 0. Work with the distances from 0: {eq}. So the result is {r}.',
    'int.addsub.step.simplify': 'First simplify the signs: {eq}',
    'int.addsub.step.left-to-right': 'Work from left to right: {list}',
    'int.addsub.hint.line':
      'Think of the number line: plus moves right, minus moves left, below zero too.',
    'int.addsub.hint.brackets':
      'Look at the bracket first: adding a negative number means moving left. Subtracting a negative number means moving right.',
    'int.addsub.hint.chain': 'First simplify the signs. Then work from left to right.',
    'int.addsub.hint.simplified': 'Without brackets the calculation is: {expr}',
    'int.addsub.feedback.sign-of-result':
      'The distance from 0 is right, but the sign is not. Start at {a} on the number line: do you land left or right of 0?',
    'int.addsub.feedback.sign-of-result-chain':
      'The distance from 0 is right, but the sign is not. Work step by step and watch the sign of each result on the way.',
    'int.addsub.feedback.add-magnitudes':
      'The two numbers have different signs: one pulls to the right, the other to the left. Start at {a} and move {m, plural, one {# step} other {# steps}} to the {dir, select, right {right} other {left}}.',
    'int.addsub.feedback.toward-zero':
      'Subtracting means moving left, below zero too. Like on a thermometer: from {a} degrees the temperature falls by {m} degrees, so it gets even colder.',
    'int.addsub.feedback.second-sign-add':
      'Look at the sign in the bracket: {b} is negative. Adding a negative number means moving left: {eq}',
    'int.addsub.feedback.second-sign-sub':
      'Look at the sign in the bracket: you subtract {b}. Getting rid of a debt makes you richer. So you move right: {eq}',
    'int.addsub.feedback.second-sign-chain': 'Look at the signs in the brackets: {eq}',
    'int.addsub.lesson.explain':
      'On the number line the negative numbers lie left of 0. Plus means moving right, minus means moving left, below zero too. Like on a thermometer: it is {a} degrees, then it gets {m} degrees warmer: {eq}.',
  },
  rm: {
    'int.addsub.step.add-neg': 'Addir in dumber negativ vul dir ir a sanestra: {eq}',
    'int.addsub.step.sub-neg':
      'Subtrahar in dumber negativ vul dir addir ses dumber cuntrari: {eq}',
    'int.addsub.step.move':
      'Cumenza tar {a} e va {m, plural, one {# pass} other {# pass}} a {dir, select, right {dretga} other {sanestra}}.',
    'int.addsub.step.split': 'Parta il sigl tar 0: {eq}',
    'int.addsub.step.below':
      'Ti restas a sanestra da 0. Quinta cun las distanzas da 0: {eq}. Il resultat è pia {r}.',
    'int.addsub.step.simplify': 'Simplifitgescha l’emprim ils segns: {eq}',
    'int.addsub.step.left-to-right': 'Quinta da sanestra a dretga: {list}',
    'int.addsub.hint.line':
      'Pensa a la lingia da numers: plus va a dretga, minus va a sanestra, era sut nulla.',
    'int.addsub.hint.brackets':
      'Guarda l’emprim la parantesa: addir in dumber negativ vul dir ir a sanestra. Subtrahar in dumber negativ vul dir ir a dretga.',
    'int.addsub.hint.chain':
      'Simplifitgescha l’emprim ils segns. Quinta lura da sanestra a dretga.',
    'int.addsub.hint.simplified': 'Senza parantesas è il quint: {expr}',
    'int.addsub.feedback.sign-of-result':
      'La distanza da 0 è correcta, ma il segn betg. Cumenza tar {a} sin la lingia da numers: arrivas ti a sanestra u a dretga da 0?',
    'int.addsub.feedback.sign-of-result-chain':
      'La distanza da 0 è correcta, ma il segn betg. Quinta pass per pass e fa attenziun al segn da mintga resultat intermediar.',
    'int.addsub.feedback.add-magnitudes':
      'Ils dus dumbers han segns differents: in tira a dretga, l’auter a sanestra. Cumenza tar {a} e va {m, plural, one {# pass} other {# pass}} a {dir, select, right {dretga} other {sanestra}}.',
    'int.addsub.feedback.toward-zero':
      'Subtrahar vul dir ir a sanestra, era sut nulla. Sco tar il termometer: da {a} grads sa sbassa la temperatura per {m} grads, i daventa anc pli fraid.',
    'int.addsub.feedback.second-sign-add':
      'Fa attenziun al segn en la parantesa: {b} è negativ. Addir in dumber negativ vul dir ir a sanestra: {eq}',
    'int.addsub.feedback.second-sign-sub':
      'Fa attenziun al segn en la parantesa: ti subtraheschas {b}. Tgi che vegn liber d’in debit è pli ritg. Ti vas pia a dretga: {eq}',
    'int.addsub.feedback.second-sign-chain': 'Fa attenziun als segns en las parantesas: {eq}',
    'int.addsub.lesson.explain':
      'Sin la lingia da numers èn ils dumbers negativs a sanestra da 0. Plus vul dir ir a dretga, minus vul dir ir a sanestra, era sut nulla. Sco tar il termometer: i fa {a} grads, lura vegn i {m} grads pli chaud: {eq}.',
  },
}

/** int.order and the second int.addsub lesson (pattern, theory.md section 8 C). */
const ORDER: Messages = {
  'de-CH': {
    'int.order.word.less': 'kleiner als',
    'int.order.word.greater': 'grösser als',
    'int.order.degrees': `{n}${NBSP}°C`,
    'int.order.degrees.spoken': '{n} Grad',
    'int.order.prompt.largest': 'Welche Zahl ist am grössten?',
    'int.order.prompt.smallest': 'Welche Zahl ist am kleinsten?',
    'int.order.prompt.warmest': 'Welche dieser Temperaturen ist die wärmste?',
    'int.order.prompt.coldest': 'Welche dieser Temperaturen ist die kälteste?',
    'int.order.prompt.next': 'Zähle aufwärts: Welche ganze Zahl kommt direkt nach {n}?',
    'int.order.prompt.prev': 'Zähle abwärts: Welche ganze Zahl kommt direkt nach {n}?',
    'int.order.prompt.rank-small':
      'Ordne die Zahlen von der kleinsten zur grössten: {list}. Welche Zahl steht an {k, select, 2 {zweiter} 3 {dritter} other {vierter}} Stelle?',
    'int.order.prompt.rank-large':
      'Ordne die Zahlen von der grössten zur kleinsten: {list}. Welche Zahl steht an {k, select, 2 {zweiter} 3 {dritter} other {vierter}} Stelle?',
    'int.order.prompt.read': 'Welche Zahl gehört an die Stelle mit dem Fragezeichen?',
    'int.order.step.place':
      'Zeichne die Zahlen auf der Zahlengeraden ein. Weiter rechts heisst grösser.',
    'int.order.step.left-right': 'Von links nach rechts gelesen: {chain}',
    'int.order.step.largest':
      'Am weitesten rechts liegt {r}. {kind, select, temp {Das ist die wärmste Temperatur.} other {Das ist die grösste Zahl.}}',
    'int.order.step.smallest':
      'Am weitesten links liegt {r}. {kind, select, temp {Das ist die kälteste Temperatur.} other {Das ist die kleinste Zahl.}}',
    'int.order.step.next':
      'Aufwärts zählen heisst auf der Zahlengeraden einen Schritt nach rechts gehen, von {n} also Richtung 0.',
    'int.order.step.prev':
      'Abwärts zählen heisst auf der Zahlengeraden einen Schritt nach links gehen, von {n} also weg von 0.',
    'int.order.step.chain-small': 'Von der kleinsten zur grössten Zahl: {chain}',
    'int.order.step.chain-large': 'Von der grössten zur kleinsten Zahl: {chain}',
    'int.order.step.kth':
      'An {k, select, 2 {zweiter} 3 {dritter} other {vierter}} Stelle steht {r}.',
    'int.order.step.tick':
      'Die angeschriebenen Zahlen liegen {step} auseinander. Von einem Strich zum nächsten sind es {tick}.',
    'int.order.step.count':
      'Gehe von {label} aus {ticks, plural, one {# Strich} other {# Striche}} nach {dir, select, left {links} other {rechts}}.',
    'int.order.hint.thermometer': 'Denke an ein Thermometer: Je weiter unten, desto kälter.',
    'int.order.hint.line':
      'Denke an die Zahlengerade: Weiter rechts heisst grösser, weiter links heisst kleiner.',
    'int.order.hint.negative-small':
      'Jede negative Zahl ist kleiner als 0. Von zwei negativen Zahlen ist die kleiner, die weiter von 0 entfernt ist.',
    'int.order.hint.neighbour':
      'Zeichne {n} auf der Zahlengeraden ein. In welche Richtung zählst du?',
    'int.order.hint.first-small': 'Beginne mit der kleinsten Zahl: {n}.',
    'int.order.hint.first-large': 'Beginne mit der grössten Zahl: {n}.',
    'int.order.hint.read-label':
      'Suche die angeschriebene Zahl, die dem Fragezeichen am nächsten ist.',
    'int.order.hint.read-tick': 'Von einem Strich zum nächsten sind es {tick}. Zähle die Striche.',
    'int.order.feedback.by-magnitude':
      'Eine negative Zahl ist immer kleiner als 0 und kleiner als jede positive Zahl: {ineq}. Auf dem Thermometer liegt {a} Grad unter null.',
    'int.order.feedback.both-negative':
      '{a} ist weiter von 0 entfernt als {b}, liegt aber weiter links. Weiter links heisst kleiner: {ineq}. Wie beim Thermometer: {a} Grad ist kälter als {b} Grad.',
    'int.order.feedback.neighbour-next':
      'Aufwärts zählen heisst grösser werden. Bei negativen Zahlen kommst du dabei näher zu 0.',
    'int.order.feedback.neighbour-prev':
      'Abwärts zählen heisst kleiner werden. Bei negativen Zahlen kommst du dabei weiter weg von 0.',
    'int.order.feedback.rank':
      'Ordne nicht nach dem Abstand zu 0. Jede negative Zahl ist kleiner als 0, und je weiter weg von 0 sie liegt, desto kleiner ist sie.',
    'int.order.lesson.explain':
      'Auf der Zahlengeraden liegen die negativen Zahlen links von 0. Weiter rechts heisst grösser: {ineq}, obwohl {mb} kleiner ist als {ma}. Wie beim Thermometer: {b} Grad ist wärmer als {a} Grad.',
    'int.addsub.lesson.pattern':
      'Schau dir die Reihe an: {list}. Du subtrahierst jedes Mal 1 weniger, und das Ergebnis wird um 1 grösser. So geht es auch unter null weiter. Eine negative Zahl subtrahieren heisst ihre Gegenzahl addieren.',
  },
  'fr-CH': {
    'int.order.word.less': 'plus petit que',
    'int.order.word.greater': 'plus grand que',
    'int.order.degrees': `{n}${NBSP}°C`,
    'int.order.degrees.spoken': '{n} degrés',
    'int.order.prompt.largest': `Quel nombre est le plus grand${NNBSP}?`,
    'int.order.prompt.smallest': `Quel nombre est le plus petit${NNBSP}?`,
    'int.order.prompt.warmest': `Laquelle de ces températures est la plus chaude${NNBSP}?`,
    'int.order.prompt.coldest': `Laquelle de ces températures est la plus froide${NNBSP}?`,
    'int.order.prompt.next': `Compte vers le haut${NBSP}: quel nombre entier vient juste après {n}${NNBSP}?`,
    'int.order.prompt.prev': `Compte vers le bas${NBSP}: quel nombre entier vient juste après {n}${NNBSP}?`,
    'int.order.prompt.rank-small': `Range les nombres du plus petit au plus grand${NBSP}: {list}. Quel nombre est en {k, select, 2 {deuxième} 3 {troisième} other {quatrième}} position${NNBSP}?`,
    'int.order.prompt.rank-large': `Range les nombres du plus grand au plus petit${NBSP}: {list}. Quel nombre est en {k, select, 2 {deuxième} 3 {troisième} other {quatrième}} position${NNBSP}?`,
    'int.order.prompt.read': `Quel nombre se trouve à la place du point d’interrogation${NNBSP}?`,
    'int.order.step.place':
      'Place les nombres sur la droite numérique. Plus à droite veut dire plus grand.',
    'int.order.step.left-right': `De gauche à droite${NBSP}: {chain}`,
    'int.order.step.largest':
      'Le plus à droite, il y a {r}. {kind, select, temp {C’est la température la plus chaude.} other {C’est le plus grand nombre.}}',
    'int.order.step.smallest':
      'Le plus à gauche, il y a {r}. {kind, select, temp {C’est la température la plus froide.} other {C’est le plus petit nombre.}}',
    'int.order.step.next':
      'Compter vers le haut, c’est faire un pas vers la droite sur la droite numérique, donc depuis {n} vers 0.',
    'int.order.step.prev':
      'Compter vers le bas, c’est faire un pas vers la gauche sur la droite numérique, donc depuis {n} en s’éloignant de 0.',
    'int.order.step.chain-small': `Du plus petit au plus grand${NBSP}: {chain}`,
    'int.order.step.chain-large': `Du plus grand au plus petit${NBSP}: {chain}`,
    'int.order.step.kth':
      'En {k, select, 2 {deuxième} 3 {troisième} other {quatrième}} position, il y a {r}.',
    'int.order.step.tick':
      'Les nombres écrits sont espacés de {step}. D’un trait au suivant, il y a {tick}.',
    'int.order.step.count':
      'Depuis {label}, avance de {ticks, plural, one {# trait} other {# traits}} vers la {dir, select, left {gauche} other {droite}}.',
    'int.order.hint.thermometer': `Pense à un thermomètre${NBSP}: plus c’est bas, plus il fait froid.`,
    'int.order.hint.line': `Pense à la droite numérique${NBSP}: plus à droite veut dire plus grand, plus à gauche veut dire plus petit.`,
    'int.order.hint.negative-small':
      'Tout nombre négatif est plus petit que 0. De deux nombres négatifs, le plus petit est celui qui est le plus loin de 0.',
    'int.order.hint.neighbour': `Place {n} sur la droite numérique. Dans quelle direction comptes-tu${NNBSP}?`,
    'int.order.hint.first-small': `Commence par le plus petit nombre${NBSP}: {n}.`,
    'int.order.hint.first-large': `Commence par le plus grand nombre${NBSP}: {n}.`,
    'int.order.hint.read-label': 'Cherche le nombre écrit le plus proche du point d’interrogation.',
    'int.order.hint.read-tick': 'D’un trait au suivant, il y a {tick}. Compte les traits.',
    'int.order.feedback.by-magnitude': `Un nombre négatif est toujours plus petit que 0 et que tout nombre positif${NBSP}: {ineq}. Sur un thermomètre, {a} degrés, c’est au-dessous de zéro.`,
    'int.order.feedback.both-negative': `{a} est plus loin de 0 que {b}, mais il est plus à gauche. Plus à gauche veut dire plus petit${NBSP}: {ineq}. Comme sur un thermomètre${NBSP}: à {a} degrés, il fait plus froid qu’à {b} degrés.`,
    'int.order.feedback.neighbour-next':
      'Compter vers le haut, c’est devenir plus grand. Avec les nombres négatifs, on se rapproche de 0.',
    'int.order.feedback.neighbour-prev':
      'Compter vers le bas, c’est devenir plus petit. Avec les nombres négatifs, on s’éloigne de 0.',
    'int.order.feedback.rank':
      'Ne range pas selon la distance à 0. Tout nombre négatif est plus petit que 0, et plus il est loin de 0, plus il est petit.',
    'int.order.lesson.explain': `Sur la droite numérique, les nombres négatifs sont à gauche de 0. Plus à droite veut dire plus grand${NBSP}: {ineq}, même si {mb} est plus petit que {ma}. Comme sur un thermomètre${NBSP}: à {b} degrés, il fait plus chaud qu’à {a} degrés.`,
    'int.addsub.lesson.pattern': `Regarde la suite${NBSP}: {list}. On soustrait chaque fois 1 de moins, et le résultat augmente de 1. Cela continue au-dessous de zéro. Soustraire un nombre négatif, c’est additionner son opposé.`,
  },
  'it-CH': {
    'int.order.word.less': 'minore di',
    'int.order.word.greater': 'maggiore di',
    'int.order.degrees': `{n}${NBSP}°C`,
    'int.order.degrees.spoken': '{n} gradi',
    'int.order.prompt.largest': 'Quale numero è il più grande?',
    'int.order.prompt.smallest': 'Quale numero è il più piccolo?',
    'int.order.prompt.warmest': 'Quale di queste temperature è la più calda?',
    'int.order.prompt.coldest': 'Quale di queste temperature è la più fredda?',
    'int.order.prompt.next': 'Conta in avanti: quale numero intero viene subito dopo {n}?',
    'int.order.prompt.prev': 'Conta all’indietro: quale numero intero viene subito dopo {n}?',
    'int.order.prompt.rank-small':
      'Ordina i numeri dal più piccolo al più grande: {list}. Quale numero è al {k, select, 2 {secondo} 3 {terzo} other {quarto}} posto?',
    'int.order.prompt.rank-large':
      'Ordina i numeri dal più grande al più piccolo: {list}. Quale numero è al {k, select, 2 {secondo} 3 {terzo} other {quarto}} posto?',
    'int.order.prompt.read': 'Quale numero va al posto del punto interrogativo?',
    'int.order.step.place':
      'Segna i numeri sulla retta numerica. Più a destra vuol dire più grande.',
    'int.order.step.left-right': 'Letti da sinistra a destra: {chain}',
    'int.order.step.largest':
      'Più a destra di tutti c’è {r}. {kind, select, temp {È la temperatura più calda.} other {È il numero più grande.}}',
    'int.order.step.smallest':
      'Più a sinistra di tutti c’è {r}. {kind, select, temp {È la temperatura più fredda.} other {È il numero più piccolo.}}',
    'int.order.step.next':
      'Contare in avanti vuol dire fare un passo verso destra sulla retta numerica, quindi da {n} verso lo 0.',
    'int.order.step.prev':
      'Contare all’indietro vuol dire fare un passo verso sinistra sulla retta numerica, quindi da {n} allontanandosi dallo 0.',
    'int.order.step.chain-small': 'Dal più piccolo al più grande: {chain}',
    'int.order.step.chain-large': 'Dal più grande al più piccolo: {chain}',
    'int.order.step.kth': 'Al {k, select, 2 {secondo} 3 {terzo} other {quarto}} posto c’è {r}.',
    'int.order.step.tick':
      'I numeri scritti distano {step} l’uno dall’altro. Da una tacca alla successiva ci sono {tick}.',
    'int.order.step.count':
      'Da {label} vai di {ticks, plural, one {# tacca} other {# tacche}} verso {dir, select, left {sinistra} other {destra}}.',
    'int.order.hint.thermometer': 'Pensa a un termometro: più in basso vuol dire più freddo.',
    'int.order.hint.line':
      'Pensa alla retta numerica: più a destra vuol dire più grande, più a sinistra vuol dire più piccolo.',
    'int.order.hint.negative-small':
      'Ogni numero negativo è minore di 0. Tra due numeri negativi è minore quello più lontano da 0.',
    'int.order.hint.neighbour': 'Segna {n} sulla retta numerica. In quale direzione conti?',
    'int.order.hint.first-small': 'Comincia dal numero più piccolo: {n}.',
    'int.order.hint.first-large': 'Comincia dal numero più grande: {n}.',
    'int.order.hint.read-label': 'Cerca il numero scritto più vicino al punto interrogativo.',
    'int.order.hint.read-tick': 'Da una tacca alla successiva ci sono {tick}. Conta le tacche.',
    'int.order.feedback.by-magnitude':
      'Un numero negativo è sempre minore di 0 e di ogni numero positivo: {ineq}. Sul termometro, {a} gradi è sotto zero.',
    'int.order.feedback.both-negative':
      '{a} è più lontano da 0 di {b}, ma sta più a sinistra. Più a sinistra vuol dire più piccolo: {ineq}. Come con il termometro: a {a} gradi fa più freddo che a {b} gradi.',
    'int.order.feedback.neighbour-next':
      'Contare in avanti vuol dire diventare più grande. Con i numeri negativi ci si avvicina allo 0.',
    'int.order.feedback.neighbour-prev':
      'Contare all’indietro vuol dire diventare più piccolo. Con i numeri negativi ci si allontana dallo 0.',
    'int.order.feedback.rank':
      'Non ordinare secondo la distanza da 0. Ogni numero negativo è minore di 0, e più è lontano da 0, più è piccolo.',
    'int.order.lesson.explain':
      'Sulla retta numerica i numeri negativi stanno a sinistra di 0. Più a destra vuol dire più grande: {ineq}, anche se {mb} è minore di {ma}. Come con il termometro: a {b} gradi fa più caldo che a {a} gradi.',
    'int.addsub.lesson.pattern':
      'Guarda la serie: {list}. Ogni volta si sottrae 1 in meno e il risultato aumenta di 1. Si continua anche sotto zero. Sottrarre un numero negativo vuol dire addizionare il suo opposto.',
  },
  en: {
    'int.order.word.less': 'is less than',
    'int.order.word.greater': 'is greater than',
    'int.order.degrees': `{n}${NBSP}°C`,
    'int.order.degrees.spoken': '{n} degrees',
    'int.order.prompt.largest': 'Which number is the largest?',
    'int.order.prompt.smallest': 'Which number is the smallest?',
    'int.order.prompt.warmest': 'Which of these temperatures is the warmest?',
    'int.order.prompt.coldest': 'Which of these temperatures is the coldest?',
    'int.order.prompt.next': 'Count up: which whole number comes right after {n}?',
    'int.order.prompt.prev': 'Count down: which whole number comes right after {n}?',
    'int.order.prompt.rank-small':
      'Order the numbers from the smallest to the largest: {list}. Which number is in {k, select, 2 {second} 3 {third} other {fourth}} place?',
    'int.order.prompt.rank-large':
      'Order the numbers from the largest to the smallest: {list}. Which number is in {k, select, 2 {second} 3 {third} other {fourth}} place?',
    'int.order.prompt.read': 'Which number belongs where the question mark is?',
    'int.order.step.place': 'Mark the numbers on the number line. Further right means larger.',
    'int.order.step.left-right': 'Read from left to right: {chain}',
    'int.order.step.largest':
      'Furthest right is {r}. {kind, select, temp {That is the warmest temperature.} other {That is the largest number.}}',
    'int.order.step.smallest':
      'Furthest left is {r}. {kind, select, temp {That is the coldest temperature.} other {That is the smallest number.}}',
    'int.order.step.next':
      'Counting up means one step to the right on the number line, so from {n} towards 0.',
    'int.order.step.prev':
      'Counting down means one step to the left on the number line, so from {n} away from 0.',
    'int.order.step.chain-small': 'From the smallest to the largest number: {chain}',
    'int.order.step.chain-large': 'From the largest to the smallest number: {chain}',
    'int.order.step.kth': 'In {k, select, 2 {second} 3 {third} other {fourth}} place is {r}.',
    'int.order.step.tick':
      'The labelled numbers are {step} apart. From one tick to the next is {tick}.',
    'int.order.step.count':
      'From {label}, go {ticks, plural, one {# tick} other {# ticks}} to the {dir, select, left {left} other {right}}.',
    'int.order.hint.thermometer': 'Think of a thermometer: the lower, the colder.',
    'int.order.hint.line':
      'Think of the number line: further right means larger, further left means smaller.',
    'int.order.hint.negative-small':
      'Every negative number is less than 0. Of two negative numbers, the one further from 0 is smaller.',
    'int.order.hint.neighbour': 'Mark {n} on the number line. Which way are you counting?',
    'int.order.hint.first-small': 'Start with the smallest number: {n}.',
    'int.order.hint.first-large': 'Start with the largest number: {n}.',
    'int.order.hint.read-label': 'Find the labelled number nearest to the question mark.',
    'int.order.hint.read-tick': 'From one tick to the next is {tick}. Count the ticks.',
    'int.order.feedback.by-magnitude':
      'A negative number is always less than 0 and less than every positive number: {ineq}. On a thermometer, {a} degrees is below zero.',
    'int.order.feedback.both-negative':
      '{a} is further from 0 than {b}, but it lies further left. Further left means smaller: {ineq}. Like on a thermometer: {a} degrees is colder than {b} degrees.',
    'int.order.feedback.neighbour-next':
      'Counting up means getting larger. With negative numbers you come closer to 0.',
    'int.order.feedback.neighbour-prev':
      'Counting down means getting smaller. With negative numbers you move away from 0.',
    'int.order.feedback.rank':
      'Do not order by the distance from 0. Every negative number is less than 0, and the further it is from 0, the smaller it is.',
    'int.order.lesson.explain':
      'On the number line the negative numbers lie left of 0. Further right means larger: {ineq}, although {mb} is less than {ma}. Like on a thermometer: {b} degrees is warmer than {a} degrees.',
    'int.addsub.lesson.pattern':
      'Look at the series: {list}. Each time you subtract 1 less, and the result grows by 1. It goes on below zero too. Subtracting a negative number means adding its opposite.',
  },
  rm: {
    'int.order.word.less': 'pli pitschen che',
    'int.order.word.greater': 'pli grond che',
    'int.order.degrees': `{n}${NBSP}°C`,
    'int.order.degrees.spoken': '{n} grads',
    'int.order.prompt.largest': 'Tge dumber è il pli grond?',
    'int.order.prompt.smallest': 'Tge dumber è il pli pitschen?',
    'int.order.prompt.warmest': 'Tge temperatura è la pli chauda?',
    'int.order.prompt.coldest': 'Tge temperatura è la pli fraida?',
    'int.order.prompt.next': 'Dumbra ensi: tge dumber entir vegn directamain suenter {n}?',
    'int.order.prompt.prev': 'Dumbra engiu: tge dumber entir vegn directamain suenter {n}?',
    'int.order.prompt.rank-small':
      'Ordinescha ils dumbers dal pli pitschen al pli grond: {list}. Tge dumber stat al {k, select, 2 {segund} 3 {terz} other {quart}} lieu?',
    'int.order.prompt.rank-large':
      'Ordinescha ils dumbers dal pli grond al pli pitschen: {list}. Tge dumber stat al {k, select, 2 {segund} 3 {terz} other {quart}} lieu?',
    'int.order.prompt.read': 'Tge dumber tutga al lieu cun il punct da dumonda?',
    'int.order.step.place':
      'Marca ils dumbers sin la lingia da numers. Pli a dretga vul dir pli grond.',
    'int.order.step.left-right': 'Legì da sanestra a dretga: {chain}',
    'int.order.step.largest':
      'Il pli a dretga è {r}. {kind, select, temp {Quai è la temperatura la pli chauda.} other {Quai è il dumber il pli grond.}}',
    'int.order.step.smallest':
      'Il pli a sanestra è {r}. {kind, select, temp {Quai è la temperatura la pli fraida.} other {Quai è il dumber il pli pitschen.}}',
    'int.order.step.next':
      'Dumbrar ensi vul dir far in pass a dretga sin la lingia da numers, pia da {n} en direcziun da 0.',
    'int.order.step.prev':
      'Dumbrar engiu vul dir far in pass a sanestra sin la lingia da numers, pia da {n} davent da 0.',
    'int.order.step.chain-small': 'Dal pli pitschen al pli grond dumber: {chain}',
    'int.order.step.chain-large': 'Dal pli grond al pli pitschen dumber: {chain}',
    'int.order.step.kth': 'Al {k, select, 2 {segund} 3 {terz} other {quart}} lieu stat {r}.',
    'int.order.step.tick':
      'Ils dumbers scrits èn {step} in da l’auter. Dad ina lingetta a la proxima èn quai {tick}.',
    'int.order.step.count':
      'Va da {label} {ticks, plural, one {# lingetta} other {# lingettas}} a {dir, select, left {sanestra} other {dretga}}.',
    'int.order.hint.thermometer': 'Pensa ad in termometer: pli bass, pli fraid.',
    'int.order.hint.line':
      'Pensa a la lingia da numers: pli a dretga vul dir pli grond, pli a sanestra vul dir pli pitschen.',
    'int.order.hint.negative-small':
      'Mintga dumber negativ è pli pitschen che 0. Da dus dumbers negativs è quel pli pitschen che è pli lunsch davent da 0.',
    'int.order.hint.neighbour': 'Marca {n} sin la lingia da numers. En tge direcziun dumbras ti?',
    'int.order.hint.first-small': 'Cumenza cun il dumber il pli pitschen: {n}.',
    'int.order.hint.first-large': 'Cumenza cun il dumber il pli grond: {n}.',
    'int.order.hint.read-label': 'Tschertga il dumber scrit il pli datiers dal punct da dumonda.',
    'int.order.hint.read-tick':
      'Dad ina lingetta a la proxima èn quai {tick}. Dumbra las lingettas.',
    'int.order.feedback.by-magnitude':
      'In dumber negativ è adina pli pitschen che 0 e che mintga dumber positiv: {ineq}. Sin il termometer è {a} grads sut nulla.',
    'int.order.feedback.both-negative':
      '{a} è pli lunsch davent da 0 che {b}, ma el è pli a sanestra. Pli a sanestra vul dir pli pitschen: {ineq}. Sco tar il termometer: {a} grads è pli fraid che {b} grads.',
    'int.order.feedback.neighbour-next':
      'Dumbrar ensi vul dir vegnir pli grond. Cun dumbers negativs vegns ti pli datiers da 0.',
    'int.order.feedback.neighbour-prev':
      'Dumbrar engiu vul dir vegnir pli pitschen. Cun dumbers negativs vas ti davent da 0.',
    'int.order.feedback.rank':
      'Na ordinescha betg tenor la distanza da 0. Mintga dumber negativ è pli pitschen che 0, e pli lunsch ch’el è davent da 0, pli pitschen ch’el è.',
    'int.order.lesson.explain':
      'Sin la lingia da numers èn ils dumbers negativs a sanestra da 0. Pli a dretga vul dir pli grond: {ineq}, schebain che {mb} è pli pitschen che {ma}. Sco tar il termometer: {b} grads è pli chaud che {a} grads.',
    'int.addsub.lesson.pattern':
      'Guarda la retscha: {list}. Mintga giada subtraheschas ti 1 pli pauc, ed il resultat crescha per 1. Quai va vinavant era sut nulla. Subtrahar in dumber negativ vul dir addir ses dumber cuntrari.',
  },
}

/** Summary (theory to look at) and "Wozu?" cards of the topic int.add-sub. */
const TOPIC: Messages = {
  'de-CH': {
    'int.add-sub.summary.h-order': 'Negative Zahlen und die Zahlengerade',
    'int.add-sub.summary.line':
      'Die Zahlengerade geht in beide Richtungen weiter. Links von 0 liegen die negativen Zahlen. Jede Zahl hat eine Gegenzahl, die gleich weit von 0 entfernt ist. Diesen Abstand zu 0 nennt man Betrag: Der Betrag von {a} ist {m}.',
    'int.add-sub.summary.opposite': '{a} und {m} sind Gegenzahlen.',
    'int.add-sub.summary.order':
      'Weiter rechts heisst grösser. Jede negative Zahl ist kleiner als 0 und kleiner als jede positive Zahl.',
    'int.add-sub.summary.h-calc': 'Addieren und subtrahieren',
    'int.add-sub.summary.move':
      'Eine positive Zahl addieren heisst nach rechts gehen. Eine negative Zahl addieren heisst nach links gehen.',
    'int.add-sub.summary.thermometer': 'Es ist {a} Grad, dann wird es {m} Grad wärmer: {eq}.',
    'int.add-sub.summary.opposite-rule': 'Eine Zahl subtrahieren heisst ihre Gegenzahl addieren.',
    'int.add-sub.summary.pattern':
      'Warum? Schau die Reihe an: {list}. Du subtrahierst jedes Mal 1 weniger, und das Ergebnis wird um 1 grösser.',
    'int.add-sub.summary.signs':
      'Mit Beträgen rechnen: Haben beide Zahlen das gleiche Vorzeichen, addierst du die Beträge und behältst das Vorzeichen. Haben sie verschiedene Vorzeichen, subtrahierst du den kleineren Betrag vom grösseren. Das Ergebnis bekommt das Vorzeichen der Zahl mit dem grösseren Betrag.',
    'int.add-sub.summary.chain':
      'Bei längeren Rechnungen vereinfachst du zuerst die Vorzeichen und rechnest dann von links nach rechts.',
    'int.add-sub.word.integer': 'ganze Zahl',
    'int.add-sub.word.integer.meaning': 'Die Zahlen 0, 1, 2, 3 … und ihre Gegenzahlen −1, −2, −3 …',
    'int.add-sub.word.integer.meaning.spoken':
      'Die Zahlen 0, 1, 2, 3 und so weiter und ihre Gegenzahlen minus 1, minus 2, minus 3 und so weiter.',
    'int.add-sub.word.sign': 'Vorzeichen',
    'int.add-sub.word.sign.meaning':
      'Das Plus oder Minus, das zu einer Zahl gehört: {n} ist negativ.',
    'int.add-sub.word.operation': 'Rechenzeichen',
    'int.add-sub.word.operation.meaning':
      'Das Plus oder Minus zwischen zwei Zahlen. Es sagt, was du rechnest.',
    'int.add-sub.word.opposite': 'Gegenzahl',
    'int.add-sub.word.opposite.meaning':
      'Die Zahl auf der anderen Seite von 0, gleich weit entfernt: Die Gegenzahl von {m} ist {n}.',
    'int.add-sub.word.abs': 'Betrag',
    'int.add-sub.word.abs.meaning': 'Der Abstand einer Zahl zu 0: Der Betrag von {n} ist {m}.',
    'int.add-sub.word.line': 'Zahlengerade',
    'int.add-sub.word.line.meaning': 'Ein Zahlenstrahl, der nach links und nach rechts weitergeht.',
    'int.add-sub.use.weather.who': 'Eine Schülerin liest den Wetterbericht',
    'int.add-sub.use.weather.said':
      'An einem kalten Wintermorgen misst eine Wetterstation in einem Bergtal {a} Grad, am Mittag {b} Grad. Wie viel wärmer ist es geworden? {eq}, also {d} Grad.',
    'int.add-sub.use.weather.slider': 'Temperatur am Morgen',
    'int.add-sub.use.weather.line': 'So viel wärmer ist es am Mittag bei {b} Grad',
    'int.add-sub.use.time.who': 'Ein Schüler will seine Cousine in New York anrufen',
    'int.add-sub.use.time.said':
      'Im Winter gilt in Zürich die Zeitzone UTC+1, in New York UTC−5. Der Unterschied ist {eq} Stunden: Wenn es in Zürich 15 Uhr ist, ist es in New York erst 9 Uhr.',
    'int.add-sub.use.time.said.spoken':
      'Im Winter gilt in Zürich die Zeitzone UTC plus 1, in New York UTC minus 5. Der Unterschied ist {eq} Stunden: Wenn es in Zürich 15 Uhr ist, ist es in New York erst 9 Uhr.',
    'int.add-sub.use.time.slider': 'Zeitzone eines anderen Orts (UTC)',
    'int.add-sub.use.time.line': 'So viele Stunden ist es dort früher als in Zürich',
    'int.add-sub.use.account.who': 'Eine Kauffrau EFZ in einer kleinen Firma',
    'int.add-sub.use.account.said':
      'Sie führt das Bankkonto der Firma. Es darf für ein paar Tage unter null gehen. Auf dem Konto sind 2400 Franken, sie bezahlt eine Rechnung von 3100 Franken: {eq1}. Dann zahlt ein Kunde 1500 Franken ein: {eq2}.',
    'int.add-sub.use.account.slider': 'Betrag der Rechnung in Franken',
    'int.add-sub.use.account.line': 'Kontostand danach',
    'int.add-sub.use.cold.who': 'Eine Kältesystem-Monteurin EFZ',
    'int.add-sub.use.cold.said':
      'Sie baut einen Kühlraum mit {a} Grad direkt neben einen Tiefkühlraum mit {b} Grad. Für die Wand dazwischen braucht sie den Temperaturunterschied: {eq}, also {d} Grad.',
    'int.add-sub.use.cold.slider': 'Temperatur im Tiefkühlraum',
    'int.add-sub.use.cold.line': 'Unterschied zum Kühlraum mit 4 Grad',
    'int.add-sub.use.plan.who': 'Ein Maurer EFZ',
    'int.add-sub.use.plan.said':
      'Auf dem Bauplan werden die Höhen vom Erdgeschoss aus gemessen, dort steht ±0.00. Der Kellerboden liegt bei {cellar} m, der Dachfirst bei +{roof} m. In Zentimetern: {eq}. Das Haus ist also vom Kellerboden bis zum First {h} m hoch.',
  },
  'fr-CH': {
    'int.add-sub.summary.h-order': 'Les nombres négatifs et la droite numérique',
    'int.add-sub.summary.line': `La droite numérique continue dans les deux directions. Les nombres négatifs sont à gauche de 0. Chaque nombre a un opposé, à la même distance de 0. Cette distance à 0 s’appelle la valeur absolue${NBSP}: la valeur absolue de {a} est {m}.`,
    'int.add-sub.summary.opposite': '{a} et {m} sont des nombres opposés.',
    'int.add-sub.summary.order':
      'Plus à droite veut dire plus grand. Tout nombre négatif est plus petit que 0 et que tout nombre positif.',
    'int.add-sub.summary.h-calc': 'Additionner et soustraire',
    'int.add-sub.summary.move':
      'Additionner un nombre positif, c’est aller vers la droite. Additionner un nombre négatif, c’est aller vers la gauche.',
    'int.add-sub.summary.thermometer': `Il fait {a} degrés, puis il fait {m} degrés de plus${NBSP}: {eq}.`,
    'int.add-sub.summary.opposite-rule': 'Soustraire un nombre, c’est additionner son opposé.',
    'int.add-sub.summary.pattern': `Pourquoi${NNBSP}? Regarde la suite${NBSP}: {list}. On soustrait chaque fois 1 de moins, et le résultat augmente de 1.`,
    'int.add-sub.summary.signs': `Calculer avec les valeurs absolues${NBSP}: si les deux nombres ont le même signe, additionne les valeurs absolues et garde le signe. S’ils ont des signes différents, soustrais la plus petite valeur absolue de la plus grande. Le résultat prend le signe du nombre qui a la plus grande valeur absolue.`,
    'int.add-sub.summary.chain':
      'Dans un calcul plus long, simplifie d’abord les signes, puis calcule de gauche à droite.',
    'int.add-sub.word.integer': 'nombre entier relatif',
    'int.add-sub.word.integer.meaning': 'Les nombres 0, 1, 2, 3 … et leurs opposés −1, −2, −3 …',
    'int.add-sub.word.integer.meaning.spoken':
      'Les nombres 0, 1, 2, 3 et ainsi de suite, et leurs opposés moins 1, moins 2, moins 3 et ainsi de suite.',
    'int.add-sub.word.sign': 'signe',
    'int.add-sub.word.sign.meaning': `Le plus ou le moins qui appartient à un nombre${NBSP}: {n} est négatif.`,
    'int.add-sub.word.operation': 'signe d’opération',
    'int.add-sub.word.operation.meaning':
      'Le plus ou le moins entre deux nombres. Il dit ce que tu calcules.',
    'int.add-sub.word.opposite': 'nombre opposé',
    'int.add-sub.word.opposite.meaning': `Le nombre de l’autre côté de 0, à la même distance${NBSP}: l’opposé de {m} est {n}.`,
    'int.add-sub.word.abs': 'valeur absolue',
    'int.add-sub.word.abs.meaning': `La distance d’un nombre à 0${NBSP}: la valeur absolue de {n} est {m}.`,
    'int.add-sub.word.line': 'droite numérique',
    'int.add-sub.word.line.meaning':
      'Une droite graduée qui continue vers la gauche et vers la droite.',
    'int.add-sub.use.weather.who': 'Une élève lit la météo',
    'int.add-sub.use.weather.said': `Par un froid matin d’hiver, une station météo dans une vallée de montagne mesure {a} degrés, et {b} degrés à midi. De combien la température a-t-elle monté${NNBSP}? {eq}, donc {d} degrés.`,
    'int.add-sub.use.weather.slider': 'Température le matin',
    'int.add-sub.use.weather.line': 'De combien il fait plus chaud à midi, à {b} degrés',
    'int.add-sub.use.time.who': 'Un élève veut appeler sa cousine à New York',
    'int.add-sub.use.time.said': `En hiver, Zurich est dans le fuseau horaire UTC+1, New York dans UTC−5. La différence est de {eq} heures${NBSP}: quand il est 15 heures à Zurich, il n’est que 9 heures à New York.`,
    'int.add-sub.use.time.said.spoken': `En hiver, Zurich est dans le fuseau horaire UTC plus 1, New York dans UTC moins 5. La différence est de {eq} heures${NBSP}: quand il est 15 heures à Zurich, il n’est que 9 heures à New York.`,
    'int.add-sub.use.time.slider': 'Fuseau horaire d’un autre lieu (UTC)',
    'int.add-sub.use.time.line': 'Nombre d’heures de moins qu’à Zurich',
    'int.add-sub.use.account.who': 'Une employée de commerce CFC dans une petite entreprise',
    'int.add-sub.use.account.said': `Elle tient le compte bancaire de l’entreprise. Il peut passer sous zéro pendant quelques jours. Le compte contient 2400 francs, elle paie une facture de 3100 francs${NBSP}: {eq1}. Puis un client verse 1500 francs${NBSP}: {eq2}.`,
    'int.add-sub.use.account.slider': 'Montant de la facture en francs',
    'int.add-sub.use.account.line': 'Solde du compte ensuite',
    'int.add-sub.use.cold.who': 'Une monteuse frigoriste CFC',
    'int.add-sub.use.cold.said': `Elle construit une chambre froide à {a} degrés juste à côté d’une chambre de congélation à {b} degrés. Pour le mur entre les deux, elle a besoin de la différence de température${NBSP}: {eq}, donc {d} degrés.`,
    'int.add-sub.use.cold.slider': 'Température de la chambre de congélation',
    'int.add-sub.use.cold.line': 'Différence avec la chambre froide à 4 degrés',
    'int.add-sub.use.plan.who': 'Un maçon CFC',
    'int.add-sub.use.plan.said': `Sur le plan, les hauteurs sont mesurées depuis le rez-de-chaussée, marqué ±0,00. Le sol de la cave est à {cellar} m, le faîte du toit à +{roof} m. En centimètres${NBSP}: {eq}. La maison mesure donc {h} m du sol de la cave au faîte.`,
  },
  'it-CH': {
    'int.add-sub.summary.h-order': 'I numeri negativi e la retta numerica',
    'int.add-sub.summary.line':
      'La retta numerica continua nelle due direzioni. I numeri negativi stanno a sinistra di 0. Ogni numero ha un opposto, alla stessa distanza da 0. Questa distanza da 0 si chiama valore assoluto: il valore assoluto di {a} è {m}.',
    'int.add-sub.summary.opposite': '{a} e {m} sono numeri opposti.',
    'int.add-sub.summary.order':
      'Più a destra vuol dire più grande. Ogni numero negativo è minore di 0 e di ogni numero positivo.',
    'int.add-sub.summary.h-calc': 'Addizionare e sottrarre',
    'int.add-sub.summary.move':
      'Addizionare un numero positivo vuol dire andare verso destra. Addizionare un numero negativo vuol dire andare verso sinistra.',
    'int.add-sub.summary.thermometer':
      'Ci sono {a} gradi, poi la temperatura sale di {m} gradi: {eq}.',
    'int.add-sub.summary.opposite-rule':
      'Sottrarre un numero vuol dire addizionare il suo opposto.',
    'int.add-sub.summary.pattern':
      'Perché? Guarda la serie: {list}. Ogni volta si sottrae 1 in meno e il risultato aumenta di 1.',
    'int.add-sub.summary.signs':
      'Calcolare con i valori assoluti: se i due numeri hanno lo stesso segno, addiziona i valori assoluti e tieni il segno. Se hanno segni diversi, sottrai il valore assoluto minore da quello maggiore. Il risultato prende il segno del numero con il valore assoluto maggiore.',
    'int.add-sub.summary.chain':
      'Nei calcoli più lunghi semplifica prima i segni, poi calcola da sinistra a destra.',
    'int.add-sub.word.integer': 'numero intero relativo',
    'int.add-sub.word.integer.meaning': 'I numeri 0, 1, 2, 3 … e i loro opposti −1, −2, −3 …',
    'int.add-sub.word.integer.meaning.spoken':
      'I numeri 0, 1, 2, 3 e così via, e i loro opposti meno 1, meno 2, meno 3 e così via.',
    'int.add-sub.word.sign': 'segno',
    'int.add-sub.word.sign.meaning': 'Il più o il meno che appartiene a un numero: {n} è negativo.',
    'int.add-sub.word.operation': 'segno di operazione',
    'int.add-sub.word.operation.meaning': 'Il più o il meno tra due numeri. Dice che cosa calcoli.',
    'int.add-sub.word.opposite': 'numero opposto',
    'int.add-sub.word.opposite.meaning':
      'Il numero dall’altra parte di 0, alla stessa distanza: l’opposto di {m} è {n}.',
    'int.add-sub.word.abs': 'valore assoluto',
    'int.add-sub.word.abs.meaning':
      'La distanza di un numero da 0: il valore assoluto di {n} è {m}.',
    'int.add-sub.word.line': 'retta numerica',
    'int.add-sub.word.line.meaning':
      'Una semiretta dei numeri che continua verso sinistra e verso destra.',
    'int.add-sub.use.weather.who': 'Un’allieva legge le previsioni del tempo',
    'int.add-sub.use.weather.said':
      'In una fredda mattina d’inverno una stazione meteo in una valle di montagna misura {a} gradi, a mezzogiorno {b} gradi. Di quanto è salita la temperatura? {eq}, quindi {d} gradi.',
    'int.add-sub.use.weather.slider': 'Temperatura al mattino',
    'int.add-sub.use.weather.line': 'Di quanto fa più caldo a mezzogiorno, con {b} gradi',
    'int.add-sub.use.time.who': 'Un allievo vuole telefonare a sua cugina a New York',
    'int.add-sub.use.time.said':
      'D’inverno Zurigo è nel fuso orario UTC+1, New York in UTC−5. La differenza è di {eq} ore: quando a Zurigo sono le 15, a New York sono solo le 9.',
    'int.add-sub.use.time.said.spoken':
      'D’inverno Zurigo è nel fuso orario UTC più 1, New York in UTC meno 5. La differenza è di {eq} ore: quando a Zurigo sono le 15, a New York sono solo le 9.',
    'int.add-sub.use.time.slider': 'Fuso orario di un altro luogo (UTC)',
    'int.add-sub.use.time.line': 'Quante ore prima che a Zurigo',
    'int.add-sub.use.account.who': 'Un’impiegata di commercio AFC in una piccola ditta',
    'int.add-sub.use.account.said':
      'Gestisce il conto bancario della ditta, che per qualche giorno può andare sotto zero. Sul conto ci sono 2400 franchi, lei paga una fattura di 3100 franchi: {eq1}. Poi un cliente versa 1500 franchi: {eq2}.',
    'int.add-sub.use.account.slider': 'Importo della fattura in franchi',
    'int.add-sub.use.account.line': 'Saldo del conto dopo il pagamento',
    'int.add-sub.use.cold.who': 'Una montatrice di impianti di refrigerazione AFC',
    'int.add-sub.use.cold.said':
      'Costruisce una cella frigorifera a {a} gradi accanto a una cella di congelazione a {b} gradi. Per la parete in mezzo le serve la differenza di temperatura: {eq}, quindi {d} gradi.',
    'int.add-sub.use.cold.slider': 'Temperatura nella cella di congelazione',
    'int.add-sub.use.cold.line': 'Differenza con la cella frigorifera a 4 gradi',
    'int.add-sub.use.plan.who': 'Un muratore AFC',
    'int.add-sub.use.plan.said':
      'Sul piano di costruzione le altezze sono misurate dal pianterreno, segnato ±0,00. Il pavimento della cantina è a {cellar} m, il colmo del tetto a +{roof} m. In centimetri: {eq}. La casa è quindi alta {h} m dalla cantina al colmo.',
  },
  en: {
    'int.add-sub.summary.h-order': 'Negative numbers and the number line',
    'int.add-sub.summary.line':
      'The number line goes on in both directions. The negative numbers lie left of 0. Every number has an opposite at the same distance from 0. This distance from 0 is called the absolute value: the absolute value of {a} is {m}.',
    'int.add-sub.summary.opposite': '{a} and {m} are opposite numbers.',
    'int.add-sub.summary.order':
      'Further right means larger. Every negative number is less than 0 and less than every positive number.',
    'int.add-sub.summary.h-calc': 'Adding and subtracting',
    'int.add-sub.summary.move':
      'Adding a positive number means moving right. Adding a negative number means moving left.',
    'int.add-sub.summary.thermometer': 'It is {a} degrees, then it gets {m} degrees warmer: {eq}.',
    'int.add-sub.summary.opposite-rule': 'Subtracting a number means adding its opposite.',
    'int.add-sub.summary.pattern':
      'Why? Look at the series: {list}. Each time you subtract 1 less, and the result grows by 1.',
    'int.add-sub.summary.signs':
      'Working with absolute values: if both numbers have the same sign, add the absolute values and keep the sign. If their signs differ, subtract the smaller absolute value from the larger one. The result takes the sign of the number with the larger absolute value.',
    'int.add-sub.summary.chain':
      'In a longer calculation, first simplify the signs, then work from left to right.',
    'int.add-sub.word.integer': 'integer',
    'int.add-sub.word.integer.meaning': 'The numbers 0, 1, 2, 3 … and their opposites −1, −2, −3 …',
    'int.add-sub.word.integer.meaning.spoken':
      'The numbers 0, 1, 2, 3 and so on, and their opposites minus 1, minus 2, minus 3 and so on.',
    'int.add-sub.word.sign': 'sign',
    'int.add-sub.word.sign.meaning': 'The plus or minus that belongs to a number: {n} is negative.',
    'int.add-sub.word.operation': 'operation sign',
    'int.add-sub.word.operation.meaning':
      'The plus or minus between two numbers. It says what you calculate.',
    'int.add-sub.word.opposite': 'opposite number',
    'int.add-sub.word.opposite.meaning':
      'The number on the other side of 0, at the same distance: the opposite of {m} is {n}.',
    'int.add-sub.word.abs': 'absolute value',
    'int.add-sub.word.abs.meaning':
      'The distance of a number from 0: the absolute value of {n} is {m}.',
    'int.add-sub.word.line': 'number line',
    'int.add-sub.word.line.meaning': 'A line of numbers that goes on to the left and to the right.',
    'int.add-sub.use.weather.who': 'A student reading the weather report',
    'int.add-sub.use.weather.said':
      'On a cold winter morning a weather station in a mountain valley measures {a} degrees, and {b} degrees at noon. How much warmer has it got? {eq}, so {d} degrees.',
    'int.add-sub.use.weather.slider': 'Temperature in the morning',
    'int.add-sub.use.weather.line': 'How much warmer it is at noon, at {b} degrees',
    'int.add-sub.use.time.who': 'A student who wants to call a cousin in New York',
    'int.add-sub.use.time.said':
      'In winter Zurich is in the time zone UTC+1 and New York in UTC−5. The difference is {eq} hours: when it is 3 pm in Zurich, it is only 9 am in New York.',
    'int.add-sub.use.time.said.spoken':
      'In winter Zurich is in the time zone UTC plus 1 and New York in UTC minus 5. The difference is {eq} hours: when it is 3 pm in Zurich, it is only 9 am in New York.',
    'int.add-sub.use.time.slider': 'Time zone of another place (UTC)',
    'int.add-sub.use.time.line': 'Hours earlier there than in Zurich',
    'int.add-sub.use.account.who': 'A commercial employee (Kauffrau EFZ) in a small firm',
    'int.add-sub.use.account.said':
      'She keeps the firm’s bank account, which may go below zero for a few days. The account holds 2400 francs, and she pays an invoice of 3100 francs: {eq1}. Then a customer pays in 1500 francs: {eq2}.',
    'int.add-sub.use.account.slider': 'Amount of the invoice in francs',
    'int.add-sub.use.account.line': 'Balance afterwards',
    'int.add-sub.use.cold.who': 'A refrigeration fitter in training (EFZ)',
    'int.add-sub.use.cold.said':
      'She builds a cold room at {a} degrees right next to a freezer room at {b} degrees. For the wall in between she needs the difference in temperature: {eq}, so {d} degrees.',
    'int.add-sub.use.cold.slider': 'Temperature in the freezer room',
    'int.add-sub.use.cold.line': 'Difference to the cold room at 4 degrees',
    'int.add-sub.use.plan.who': 'A bricklayer (Maurer EFZ)',
    'int.add-sub.use.plan.said':
      'On the building plan, heights are measured from the ground floor, marked ±0.00. The cellar floor is at {cellar} m, the ridge of the roof at +{roof} m. In centimetres: {eq}. So the house is {h} m high from the cellar floor to the ridge.',
  },
  rm: {
    'int.add-sub.summary.h-order': 'Dumbers negativs e la lingia da numers',
    'int.add-sub.summary.line':
      'La lingia da numers va vinavant en omaduas direcziuns. Ils dumbers negativs èn a sanestra da 0. Mintga dumber ha in dumber cuntrari, tuttina lunsch davent da 0. Questa distanza da 0 sa numna valur absoluta: La valur absoluta da {a} è {m}.',
    'int.add-sub.summary.opposite': '{a} e {m} èn dumbers cuntraris.',
    'int.add-sub.summary.order':
      'Pli a dretga vul dir pli grond. Mintga dumber negativ è pli pitschen che 0 e che mintga dumber positiv.',
    'int.add-sub.summary.h-calc': 'Addir e subtrahar',
    'int.add-sub.summary.move':
      'Addir in dumber positiv vul dir ir a dretga. Addir in dumber negativ vul dir ir a sanestra.',
    'int.add-sub.summary.thermometer': 'I fa {a} grads, lura vegn i {m} grads pli chaud: {eq}.',
    'int.add-sub.summary.opposite-rule': 'Subtrahar in dumber vul dir addir ses dumber cuntrari.',
    'int.add-sub.summary.pattern':
      'Pertge? Guarda la retscha: {list}. Mintga giada subtraheschas ti 1 pli pauc, ed il resultat crescha per 1.',
    'int.add-sub.summary.signs':
      'Quintar cun valurs absolutas: Han omadus dumbers il medem segn, addeschas ti las valurs absolutas e tegnas il segn. Han els segns differents, subtraheschas ti la valur absoluta pli pitschna da la pli gronda. Il resultat survegn il segn dal dumber cun la valur absoluta pli gronda.',
    'int.add-sub.summary.chain':
      'Tar quints pli lungs simplifitgeschas ti l’emprim ils segns e quintas lura da sanestra a dretga.',
    'int.add-sub.word.integer': 'dumber entir',
    'int.add-sub.word.integer.meaning': 'Ils dumbers 0, 1, 2, 3 … e lur cuntraris −1, −2, −3 …',
    'int.add-sub.word.integer.meaning.spoken':
      'Ils dumbers 0, 1, 2, 3 e uschia vinavant, e lur cuntraris minus 1, minus 2, minus 3 e uschia vinavant.',
    'int.add-sub.word.sign': 'segn',
    'int.add-sub.word.sign.meaning': 'Il plus u il minus che tutga tar in dumber: {n} è negativ.',
    'int.add-sub.word.operation': 'segn da calcul',
    'int.add-sub.word.operation.meaning':
      'Il plus u il minus tranter dus dumbers. El di tge che ti quintas.',
    'int.add-sub.word.opposite': 'dumber cuntrari',
    'int.add-sub.word.opposite.meaning':
      'Il dumber da l’autra vart da 0, tuttina lunsch davent: Il cuntrari da {m} è {n}.',
    'int.add-sub.word.abs': 'valur absoluta',
    'int.add-sub.word.abs.meaning':
      'La distanza dad in dumber da 0: La valur absoluta da {n} è {m}.',
    'int.add-sub.word.line': 'lingia da numers',
    'int.add-sub.word.line.meaning': 'Ina lingia da numers che va vinavant a sanestra ed a dretga.',
    'int.add-sub.use.weather.who': 'Ina scolara legia il rapport da l’aura',
    'int.add-sub.use.weather.said':
      'Ina fraida damaun d’enviern mesira ina staziun meteorologica en ina val da muntogna {a} grads, a mezdi {b} grads. Quant pli chaud è i vegnì? {eq}, pia {d} grads.',
    'int.add-sub.use.weather.slider': 'Temperatura la damaun',
    'int.add-sub.use.weather.line': 'Uschè bler pli chaud è i a mezdi cun {b} grads',
    'int.add-sub.use.time.who': 'In scolar vul telefonar a sia cusrina a New York',
    'int.add-sub.use.time.said':
      'D’enviern vala a Turitg la zona d’urari UTC+1, a New York UTC−5. La differenza è {eq} uras: Cur ch’igl è las 15 a Turitg, èsi pir las 9 a New York.',
    'int.add-sub.use.time.said.spoken':
      'D’enviern vala a Turitg la zona d’urari UTC plus 1, a New York UTC minus 5. La differenza è {eq} uras: Cur ch’igl è las 15 a Turitg, èsi pir las 9 a New York.',
    'int.add-sub.use.time.slider': 'Zona d’urari dad in auter lieu (UTC)',
    'int.add-sub.use.time.line': 'Uschè bleras uras èsi là pli baud che a Turitg',
    'int.add-sub.use.account.who': 'Ina commerzianta EFZ en ina pitschna firma',
    'int.add-sub.use.account.said':
      'Ella maina il conto da banca da la firma. El dastga ir sut nulla per in pèr dis. Sin il conto èn 2400 francs, ella paja in quint da 3100 francs: {eq1}. Lura paja in client 1500 francs: {eq2}.',
    'int.add-sub.use.account.slider': 'Import dal quint en francs',
    'int.add-sub.use.account.line': 'Stadi dal conto suenter',
    'int.add-sub.use.cold.who': 'Ina montadra da sistems da fraid EFZ',
    'int.add-sub.use.cold.said':
      'Ella construescha ina chombra fraida cun {a} grads sper ina chombra da congelaziun cun {b} grads. Per la paraid tranteren dovra ella la differenza da temperatura: {eq}, pia {d} grads.',
    'int.add-sub.use.cold.slider': 'Temperatura en la chombra da congelaziun',
    'int.add-sub.use.cold.line': 'Differenza envers la chombra fraida cun 4 grads',
    'int.add-sub.use.plan.who': 'In mirader EFZ',
    'int.add-sub.use.plan.said':
      'Sin il plan da construcziun vegnan las autezzas mesiradas da la plaun terren, là stat ±0.00. Il fund da la tschaler è tar {cellar} m, la culmaina dal tetg tar +{roof} m. En centimeters: {eq}. La chasa è pia {h} m auta dal fund da la tschaler fin a la culmaina.',
  },
}

export const messages: Messages = mergeMessages(ADDSUB, ORDER, TOPIC)
