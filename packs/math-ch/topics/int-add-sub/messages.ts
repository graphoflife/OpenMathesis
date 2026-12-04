/**
 * Messages of the topic int.add-sub (vocabulary: theory.md section 9).
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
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
