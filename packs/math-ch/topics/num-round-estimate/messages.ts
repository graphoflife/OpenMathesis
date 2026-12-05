/**
 * Messages of the generators of num.round-estimate (vocabulary: theory.md
 * section 9). Romansh is AI-written and unreviewed (gate G4); the French and
 * Italian terms marked *(check)* in the note go to the native review too.
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

// Places of whole numbers: "auf Hunderter", "zwischen welchen Hundertern".
const DE_TO =
  '{place, select, tens {Zehner} hundreds {Hunderter} thousands {Tausender} tenthousands {Zehntausender} hundredthousands {Hunderttausender} other {Millionen}}'
const DE_DAT =
  '{place, select, tens {Zehnern} hundreds {Hundertern} thousands {Tausendern} tenthousands {Zehntausendern} hundredthousands {Hunderttausendern} other {Millionen}}'
const DE_NEIGHBOURS =
  '{place, select, tens {Nachbarzehnern} hundreds {Nachbarhundertern} thousands {Nachbartausendern} tenthousands {Nachbarzehntausendern} hundredthousands {Nachbarhunderttausendern} other {Nachbarmillionen}}'
const FR_TO =
  '{place, select, tens {à la dizaine} hundreds {à la centaine} thousands {au millier} tenthousands {à la dizaine de mille} hundredthousands {à la centaine de mille} other {au million}}'
const FR_BETWEEN =
  '{place, select, tens {Entre quelles dizaines} hundreds {Entre quelles centaines} thousands {Entre quels milliers} tenthousands {Entre quelles dizaines de mille} hundredthousands {Entre quelles centaines de mille} other {Entre quels millions}}'
const FR_NEIGHBOURS =
  '{place, select, tens {les dizaines voisines} hundreds {les centaines voisines} thousands {les milliers voisins} tenthousands {les dizaines de mille voisines} hundredthousands {les centaines de mille voisines} other {les millions voisins}}'
const IT_TO =
  '{place, select, tens {alle decine} hundreds {alle centinaia} thousands {alle migliaia} tenthousands {alle decine di migliaia} hundredthousands {alle centinaia di migliaia} other {ai milioni}}'
const IT_BETWEEN =
  '{place, select, tens {Tra quali decine} hundreds {Tra quali centinaia} thousands {Tra quali migliaia} tenthousands {Tra quali decine di migliaia} hundredthousands {Tra quali centinaia di migliaia} other {Tra quali milioni}}'
const IT_NEIGHBOURS =
  '{place, select, tens {le decine vicine} hundreds {le centinaia vicine} thousands {le migliaia vicine} tenthousands {le decine di migliaia vicine} hundredthousands {le centinaia di migliaia vicine} other {i milioni vicini}}'
const EN_TO =
  '{place, select, tens {the nearest ten} hundreds {the nearest hundred} thousands {the nearest thousand} tenthousands {the nearest ten thousand} hundredthousands {the nearest hundred thousand} other {the nearest million}}'
const EN_PL =
  '{place, select, tens {tens} hundreds {hundreds} thousands {thousands} tenthousands {ten thousands} hundredthousands {hundred thousands} other {millions}}'
const RM_TO =
  '{place, select, tens {a dieschers} hundreds {a tschientaners} thousands {a millers} tenthousands {a dieschmillers} hundredthousands {a tschientmillers} other {a milliuns}}'
const RM_PL =
  '{place, select, tens {dieschers} hundreds {tschientaners} thousands {millers} tenthousands {dieschmillers} hundredthousands {tschientmillers} other {milliuns}}'

// Places of decimals: "auf Zehntel".
const DE_DEC = '{place, select, ones {Ganze} tenths {Zehntel} other {Hundertstel}}'
const DE_DEC_DAT = '{place, select, ones {Ganzen} tenths {Zehnteln} other {Hundertsteln}}'
const FR_DEC = '{place, select, ones {à l’unité} tenths {au dixième} other {au centième}}'
const FR_DEC_BETWEEN =
  '{place, select, ones {Entre quels nombres entiers} tenths {Entre quels dixièmes} other {Entre quels centièmes}}'
const IT_DEC = '{place, select, ones {all’unità} tenths {ai decimi} other {ai centesimi}}'
const IT_DEC_BETWEEN =
  '{place, select, ones {Tra quali numeri interi} tenths {Tra quali decimi} other {Tra quali centesimi}}'
const EN_DEC =
  '{place, select, ones {the nearest whole number} tenths {the nearest tenth} other {the nearest hundredth}}'
const EN_DEC_PL = '{place, select, ones {whole numbers} tenths {tenths} other {hundredths}}'
const RM_DEC =
  '{place, select, ones {a dumbers entirs} tenths {a dieschavels} other {a tschientavels}}'
const RM_DEC_PL =
  '{place, select, ones {dumbers entirs} tenths {dieschavels} other {tschientavels}}'

export const messages: Messages = {
  'de-CH': {
    'num.round.approx': '{a} ist ungefähr {b}',
    'num.round.prompt.round': `Runde {n} auf ${DE_TO}.`,
    'num.round.prompt.choice': `Runde {n} auf ${DE_TO}. Welche Zahl ist richtig?`,
    'num.round.prompt.smallest': `Welches ist die kleinste Zahl, die auf ${DE_TO} gerundet {m} ergibt?`,
    'num.round.prompt.largest': `Welches ist die grösste Zahl, die auf ${DE_TO} gerundet {m} ergibt?`,
    'num.round.step.result': 'Gerundet: {approx}',
    'num.round.step.already':
      '{n} ist schon rund: Die Ziffern nach der Rundungsstelle sind alle 0. Gerundet bleibt die Zahl gleich.',
    'num.round.step.neighbours': `{n} liegt zwischen den ${DE_NEIGHBOURS} {low} und {high}. In der Mitte liegt {mid}.`,
    'num.round.step.above': '{n} liegt nach der Mitte, also näher bei {high}. Man rundet auf.',
    'num.round.step.below': '{n} liegt vor der Mitte, also näher bei {low}. Man rundet ab.',
    'num.round.step.middle': '{n} liegt genau in der Mitte. Dann rundet man auf: {high}.',
    'num.round.step.inverse': `Auf ${DE_TO} gerundet ergeben alle Zahlen {m}, die näher bei {m} liegen als bei {low} oder {high}.`,
    'num.round.step.smallest':
      'In der Mitte zwischen {low} und {m} liegt {mid}. Die Mitte wird aufgerundet, also ergibt {mid} schon {m}. Die kleinste Zahl ist {mid}.',
    'num.round.step.largest':
      'In der Mitte zwischen {m} und {high} liegt {mid}. Die Mitte wird schon aufgerundet, auf {high}. Die grösste Zahl ist eins weniger: {last}.',
    'num.round.hint.inverse':
      'Welche Zahlen ergeben gerundet {m}? Denke an die Mitte zwischen {m} und seinen Nachbarn.',
    'num.round.hint.inverse-middle':
      'Was passiert mit {mid}? Eine Zahl genau in der Mitte wird aufgerundet.',
    'num.round.hint.neighbours': `Zwischen welchen ${DE_DAT} liegt {n}?`,
    'num.round.hint.already': 'Schau die Ziffern nach der Rundungsstelle an. Was fällt dir auf?',
    'num.round.hint.middle':
      'Die Mitte zwischen {low} und {high} ist {mid}. Liegt {n} davor oder danach?',
    'num.round.hint.exact-middle':
      '{n} liegt genau in der Mitte zwischen {low} und {high}. Was macht man mit der Mitte?',
    'num.round.feedback.middle-smallest':
      'Die Mitte {mid} wird schon aufgerundet, auf {m}. Sie gehört also auch dazu.',
    'num.round.feedback.middle-largest':
      '{mid} liegt genau in der Mitte und wird schon auf {high} aufgerundet. Die grösste Zahl ist eins kleiner.',
    'num.round.feedback.down-at-5':
      'Die Ziffer nach der Rundungsstelle ist eine 5. Bei 5, 6, 7, 8 und 9 rundet man auf, auch genau in der Mitte: {high}.',
    'num.round.feedback.truncate':
      'Runden heisst nicht abschneiden. {n} liegt näher bei {high} als bei {low}.',
    'num.round.feedback.chain':
      'Runde immer von {n} aus, nicht von einer schon gerundeten Zahl. Nur die Ziffer gleich nach der Rundungsstelle entscheidet: {d}.',
    'num.round.feedback.wrong-place': `Gefragt ist das Runden auf ${DE_TO}. Markiere zuerst die Rundungsstelle, dann schau die Ziffer rechts davon an.`,
    'num.round.large.feedback.place-misread': `Lies die Zahl in Dreiergruppen und zähle die Stellen ab: Gerundet wird auf ${DE_TO}.`,
    'num.round.large.feedback.zero-lost':
      'Gerundet bleibt eine Zahl etwa gleich gross. Zähle die Stellen: Deinem Resultat fehlt eine 0.',

    'num.estimate.prompt.rounded': `Überschlage {expr}: Runde beide Zahlen auf ${DE_TO} und rechne mit den runden Zahlen.`,
    'num.estimate.prompt.rounded-lead':
      'Überschlage {expr}: Runde jede Zahl auf ihre vorderste Stelle und rechne mit den runden Zahlen.',
    'num.estimate.prompt.digits':
      'Wie viele Stellen hat das Resultat von {expr}? Überschlage zuerst.',
    'num.estimate.prompt.judge':
      'Nur ein Resultat von {expr} kann stimmen. Überschlage: Welches ist es?',
    'num.estimate.prompt.fitting':
      'Du willst {expr} überschlagen. Welche Zahl nimmst du statt {a}, damit du leicht durch {d} teilen kannst?',
    'num.estimate.step.round': `Runde {n} auf ${DE_TO}: {approx}`,
    'num.estimate.step.lead': 'Runde {n} auf die vorderste Stelle: {approx}',
    'num.estimate.step.fitting':
      'Nimm eine passende Zahl, die du leicht durch {d} teilen kannst: {approx}, denn {fact}.',
    'num.estimate.step.compute': 'Rechne mit den runden Zahlen: {eq}',
    'num.estimate.step.result': 'Überschlag: {approx}',
    'num.estimate.step.judge':
      'Das Resultat liegt also in der Nähe von {est}. Nur {e} passt. Genau gerechnet: {eq}',
    'num.estimate.step.digits':
      '{est} hat {k} Stellen. Das Resultat ist etwa gleich gross, also hat es auch {k} Stellen. Genau gerechnet: {eq}',
    'num.estimate.step.fitting-choice':
      '{f} liegt nahe bei {a} und lässt sich leicht durch {d} teilen, denn {fact}. Das ist eine passende Zahl.',
    'num.estimate.step.fitting-others':
      'Die anderen Zahlen lassen sich nicht leicht durch {d} teilen.',
    'num.estimate.hint.round-both': `Mache beide Zahlen rund, auf ${DE_TO}. Dann kannst du im Kopf rechnen.`,
    'num.estimate.hint.first': '{approx}. Und {b}?',
    'num.estimate.hint.lead':
      'Runde jede Zahl auf ihre vorderste Stelle, zum Beispiel 38 auf 40 oder 386 auf 400.',
    'num.estimate.hint.zeros':
      'Rechne {expr}: Multipliziere die vorderen Ziffern und hänge dann die Nullen an.',
    'num.estimate.hint.first-estimate': 'Überschlage zuerst: Runde die Zahlen und rechne im Kopf.',
    'num.estimate.hint.with': 'Rechne mit runden Zahlen: {expr}.',
    'num.estimate.hint.fitting': 'Welche Zahl nahe bei {a} kannst du im Kopf durch {d} teilen?',
    'num.estimate.hint.fitting-row':
      'Denke an die Reihe mit {d}: Welche Zahl aus dieser Reihe passt zu den vorderen Ziffern von {a}?',
    'num.estimate.feedback.truncated':
      'Schau bei jeder Zahl, ob sie näher beim unteren oder beim oberen Nachbarn liegt: {n} liegt näher bei {r} als bei {low}.',
    'num.estimate.feedback.zeros-div': 'Prüfe mit der Umkehraufgabe: {eq}, denn {check}.',
    'num.estimate.feedback.zeros-mul':
      'Zähle die Nullen: {digits}, dazu {z, plural, one {eine Null} other {# Nullen}}. Also {eq}.',

    'dec.round.prompt.round': `Runde {n} auf ${DE_DEC}.`,
    'dec.round.prompt.money':
      'An der Kasse wird Bargeld auf 5 Rappen gerundet. Der Betrag ist {n} Franken. Wie viel bezahlst du bar?',
    'dec.round.prompt.estimate':
      'Überschlage {expr}: Runde jede Zahl auf Ganze und rechne mit den runden Zahlen.',
    'dec.round.prompt.shopping':
      'Ein Einkauf kostet {expr} Franken. Überschlage: Runde jeden Preis auf ganze Franken und rechne.',
    'dec.round.step.money-between': '{n} Franken liegt zwischen {low} und {high} Franken.',
    'dec.round.step.money-nearer':
      'Nach unten sind es {down} Rappen, nach oben {up} Rappen. Der nähere Betrag ist {c} Franken.',
    'dec.round.step.money-result': 'Du bezahlst bar {c} Franken.',
    'dec.round.step.result': 'Gerundet: {approx}',
    'dec.round.step.neighbours': '{n} liegt zwischen {low} und {high}. In der Mitte liegt {mid}.',
    'dec.round.step.result-zero': `Gerundet: {approx}. Die 0 am Schluss bleibt stehen: Sie zeigt, dass auf ${DE_DEC} gerundet ist.`,
    'dec.round.step.term': 'Runde auf Ganze: {approx}',
    'dec.round.step.shopping': 'Der Einkauf kostet ungefähr so viel: {approx} Franken.',
    'dec.round.hint.neighbours': `Zwischen welchen ${DE_DEC_DAT} liegt {n}?`,
    'dec.round.hint.money':
      'Es gibt keine 1- und 2-Rappen-Münzen. Der Betrag muss auf 0 oder 5 Rappen enden.',
    'dec.round.hint.money-between':
      '{n} Franken liegt zwischen {low} und {high} Franken. Welcher Betrag ist näher?',
    'dec.round.hint.estimate': 'Runde jede Zahl auf Ganze. Dann kannst du im Kopf rechnen.',
    'dec.round.hint.estimate-first': '{approx}. Und die anderen Zahlen?',
    'dec.round.feedback.estimate-truncate':
      'Runden heisst nicht abschneiden: {n} liegt näher bei {w}.',
    'dec.round.feedback.tens-tenths': `{place, select, tenths {Zehntel stehen gleich nach dem Punkt, Zehner vor dem Punkt.} other {Hundertstel stehen an der zweiten Stelle nach dem Punkt, Hunderter vor dem Punkt.}} Auf ${DE_DEC} gerundet: {c}.`,
    'dec.round.feedback.nine-to-ten':
      '{place, select, tenths {10 Zehntel sind 1 Ganzes.} other {10 Hundertstel sind 1 Zehntel.}} Aus der 9 wird 0, und die Stelle davor wird um 1 grösser: {c}.',
  },
  'fr-CH': {
    'num.round.approx': '{a} vaut environ {b}',
    'num.round.prompt.round': `Arrondis {n} ${FR_TO}.`,
    'num.round.prompt.choice': `Arrondis {n} ${FR_TO}. Quel nombre est juste${NNBSP}?`,
    'num.round.prompt.smallest': `Quel est le plus petit nombre qui donne {m} quand on l’arrondit ${FR_TO}${NNBSP}?`,
    'num.round.prompt.largest': `Quel est le plus grand nombre qui donne {m} quand on l’arrondit ${FR_TO}${NNBSP}?`,
    'num.round.step.result': `Arrondi${NBSP}: {approx}`,
    'num.round.step.already': `{n} est déjà rond${NBSP}: les chiffres après le rang d’arrondi sont tous des 0. Arrondi, le nombre ne change pas.`,
    'num.round.step.neighbours': `{n} se trouve entre ${FR_NEIGHBOURS} {low} et {high}. Au milieu, il y a {mid}.`,
    'num.round.step.above':
      '{n} est après le milieu, donc plus près de {high}. On arrondit vers le haut.',
    'num.round.step.below':
      '{n} est avant le milieu, donc plus près de {low}. On arrondit vers le bas.',
    'num.round.step.middle': `{n} est pile au milieu. Dans ce cas, on arrondit vers le haut${NBSP}: {high}.`,
    'num.round.step.inverse': `Quand on arrondit ${FR_TO}, tous les nombres plus près de {m} que de {low} ou de {high} donnent {m}.`,
    'num.round.step.smallest':
      'Au milieu entre {low} et {m}, il y a {mid}. Le milieu est arrondi vers le haut, donc {mid} donne déjà {m}. Le plus petit nombre est {mid}.',
    'num.round.step.largest': `Au milieu entre {m} et {high}, il y a {mid}. Le milieu est déjà arrondi vers le haut, à {high}. Le plus grand nombre est un de moins${NBSP}: {last}.`,
    'num.round.hint.inverse': `Quels nombres donnent {m} quand on les arrondit${NNBSP}? Pense au milieu entre {m} et ses voisins.`,
    'num.round.hint.inverse-middle': `Que devient {mid}${NNBSP}? Un nombre pile au milieu est arrondi vers le haut.`,
    'num.round.hint.neighbours': `${FR_BETWEEN} se trouve {n}${NNBSP}?`,
    'num.round.hint.already': `Regarde les chiffres après le rang d’arrondi. Que remarques-tu${NNBSP}?`,
    'num.round.hint.middle': `Le milieu entre {low} et {high} est {mid}. Est-ce que {n} est avant ou après${NNBSP}?`,
    'num.round.hint.exact-middle': `{n} est pile au milieu entre {low} et {high}. Que fait-on avec le milieu${NNBSP}?`,
    'num.round.feedback.middle-smallest':
      'Le milieu {mid} est déjà arrondi vers le haut, à {m}. Il fait donc partie des nombres cherchés.',
    'num.round.feedback.middle-largest':
      '{mid} est pile au milieu et il est déjà arrondi vers le haut, à {high}. Le plus grand nombre est un de moins.',
    'num.round.feedback.down-at-5': `Le chiffre après le rang d’arrondi est un 5. Avec 5, 6, 7, 8 et 9, on arrondit vers le haut, même pile au milieu${NBSP}: {high}.`,
    'num.round.feedback.truncate':
      'Arrondir, ce n’est pas couper. {n} est plus près de {high} que de {low}.',
    'num.round.feedback.chain': `Arrondis toujours à partir de {n}, jamais à partir d’un nombre déjà arrondi. Seul le chiffre juste après le rang d’arrondi décide${NBSP}: {d}.`,
    'num.round.feedback.wrong-place': `Il faut arrondir ${FR_TO}. Marque d’abord le rang d’arrondi, puis regarde le chiffre à sa droite.`,
    'num.round.large.feedback.place-misread': `Lis le nombre par groupes de trois chiffres et compte les rangs${NBSP}: on arrondit ${FR_TO}.`,
    'num.round.large.feedback.zero-lost': `Un nombre arrondi garde à peu près la même taille. Compte les chiffres${NBSP}: il manque un 0 à ton résultat.`,

    'num.estimate.prompt.rounded': `Estime {expr}${NBSP}: arrondis les deux nombres ${FR_TO} et calcule avec les nombres ronds.`,
    'num.estimate.prompt.rounded-lead': `Estime {expr}${NBSP}: arrondis chaque nombre à son rang le plus élevé et calcule avec les nombres ronds.`,
    'num.estimate.prompt.digits': `Combien de chiffres a le résultat de {expr}${NNBSP}? Estime d’abord.`,
    'num.estimate.prompt.judge': `Un seul résultat de {expr} peut être juste. Estime${NBSP}: lequel${NNBSP}?`,
    'num.estimate.prompt.fitting': `Tu veux estimer {expr}. Par quel nombre remplaces-tu {a} pour diviser facilement par {d}${NNBSP}?`,
    'num.estimate.step.round': `Arrondis {n} ${FR_TO}${NBSP}: {approx}`,
    'num.estimate.step.lead': `Arrondis {n} à son rang le plus élevé${NBSP}: {approx}`,
    'num.estimate.step.fitting': `Prends un nombre adapté, facile à diviser par {d}${NBSP}: {approx}, car {fact}.`,
    'num.estimate.step.compute': `Calcule avec les nombres ronds${NBSP}: {eq}`,
    'num.estimate.step.result': `Estimation${NBSP}: {approx}`,
    'num.estimate.step.judge': `Le résultat est donc proche de {est}. Seul {e} convient. Calcul exact${NBSP}: {eq}`,
    'num.estimate.step.digits': `{est} a {k} chiffres. Le résultat a à peu près la même taille, il a donc aussi {k} chiffres. Calcul exact${NBSP}: {eq}`,
    'num.estimate.step.fitting-choice':
      '{f} est proche de {a} et se divise facilement par {d}, car {fact}. C’est un nombre adapté.',
    'num.estimate.step.fitting-others': 'Les autres nombres ne se divisent pas facilement par {d}.',
    'num.estimate.hint.round-both': `Rends les deux nombres ronds, ${FR_TO}. Tu peux alors calculer de tête.`,
    'num.estimate.hint.first': `{approx}. Et {b}${NNBSP}?`,
    'num.estimate.hint.lead':
      'Arrondis chaque nombre à son rang le plus élevé, par exemple 38 à 40 ou 386 à 400.',
    'num.estimate.hint.zeros': `Calcule {expr}${NBSP}: multiplie les premiers chiffres, puis ajoute les zéros.`,
    'num.estimate.hint.first-estimate': `Estime d’abord${NBSP}: arrondis les nombres et calcule de tête.`,
    'num.estimate.hint.with': `Calcule avec des nombres ronds${NBSP}: {expr}.`,
    'num.estimate.hint.fitting': `Quel nombre proche de {a} peux-tu diviser de tête par {d}${NNBSP}?`,
    'num.estimate.hint.fitting-row': `Pense au livret de {d}${NBSP}: quel nombre de ce livret correspond aux premiers chiffres de {a}${NNBSP}?`,
    'num.estimate.feedback.truncated': `Regarde si chaque nombre est plus près du voisin du bas ou du haut${NBSP}: {n} est plus près de {r} que de {low}.`,
    'num.estimate.feedback.zeros-div': `Vérifie avec le calcul inverse${NBSP}: {eq}, car {check}.`,
    'num.estimate.feedback.zeros-mul': `Compte les zéros${NBSP}: {digits}, puis {z, plural, one {un zéro} other {# zéros}} en plus. Donc {eq}.`,

    'dec.round.prompt.round': `Arrondis {n} ${FR_DEC}.`,
    'dec.round.prompt.money': `À la caisse, on arrondit les paiements en espèces à 5 centimes. Le montant est de {n} francs. Combien paies-tu en espèces${NNBSP}?`,
    'dec.round.prompt.estimate': `Estime {expr}${NBSP}: arrondis chaque nombre à l’unité et calcule avec les nombres ronds.`,
    'dec.round.prompt.shopping': `Des achats coûtent {expr} francs. Estime${NBSP}: arrondis chaque prix au franc et calcule.`,
    'dec.round.step.money-between':
      'Le montant de {n} francs se trouve entre {low} et {high} francs.',
    'dec.round.step.money-nearer':
      'Vers le bas, il y a {down, plural, one {# centime} other {# centimes}}, vers le haut {up, plural, one {# centime} other {# centimes}}. Le montant le plus proche est {c} francs.',
    'dec.round.step.money-result': 'Tu paies {c} francs en espèces.',
    'dec.round.step.result': `Arrondi${NBSP}: {approx}`,
    'dec.round.step.neighbours': '{n} se trouve entre {low} et {high}. Au milieu, il y a {mid}.',
    'dec.round.step.result-zero': `Arrondi${NBSP}: {approx}. Le 0 à la fin reste${NBSP}: il montre qu’on a arrondi ${FR_DEC}.`,
    'dec.round.step.term': `Arrondis à l’unité${NBSP}: {approx}`,
    'dec.round.step.shopping': `Les achats coûtent environ${NBSP}: {approx} francs.`,
    'dec.round.hint.neighbours': `${FR_DEC_BETWEEN} se trouve {n}${NNBSP}?`,
    'dec.round.hint.money':
      'Il n’y a pas de pièces de 1 et de 2 centimes. Le montant doit finir par 0 ou 5 centimes.',
    'dec.round.hint.money-between': `Le montant de {n} francs se trouve entre {low} et {high} francs. Quel montant est le plus proche${NNBSP}?`,
    'dec.round.hint.estimate': 'Arrondis chaque nombre à l’unité. Tu peux alors calculer de tête.',
    'dec.round.hint.estimate-first': `{approx}. Et les autres nombres${NNBSP}?`,
    'dec.round.feedback.estimate-truncate': `Arrondir, ce n’est pas couper${NBSP}: {n} est plus près de {w}.`,
    'dec.round.feedback.tens-tenths': `{place, select, tenths {Les dixièmes sont juste après la virgule, les dizaines avant la virgule.} other {Les centièmes sont au deuxième rang après la virgule, les centaines avant la virgule.}} Arrondi ${FR_DEC}${NBSP}: {c}.`,
    'dec.round.feedback.nine-to-ten': `{place, select, tenths {10 dixièmes font 1 unité.} other {10 centièmes font 1 dixième.}} Le 9 devient 0 et le rang d’avant augmente de 1${NBSP}: {c}.`,
  },
  'it-CH': {
    'num.round.approx': '{a} è circa {b}',
    'num.round.prompt.round': `Arrotonda {n} ${IT_TO}.`,
    'num.round.prompt.choice': `Arrotonda {n} ${IT_TO}. Quale numero è giusto?`,
    'num.round.prompt.smallest': `Qual è il numero più piccolo che dà {m} quando lo arrotondi ${IT_TO}?`,
    'num.round.prompt.largest': `Qual è il numero più grande che dà {m} quando lo arrotondi ${IT_TO}?`,
    'num.round.step.result': 'Arrotondato: {approx}',
    'num.round.step.already':
      '{n} è già tondo: le cifre dopo la posizione di arrotondamento sono tutte 0. Arrotondato, il numero non cambia.',
    'num.round.step.neighbours': `{n} si trova tra ${IT_NEIGHBOURS} {low} e {high}. A metà c’è {mid}.`,
    'num.round.step.above':
      '{n} viene dopo la metà, quindi è più vicino a {high}. Si arrotonda per eccesso.',
    'num.round.step.below':
      '{n} viene prima della metà, quindi è più vicino a {low}. Si arrotonda per difetto.',
    'num.round.step.middle':
      '{n} è proprio a metà. In questo caso si arrotonda per eccesso: {high}.',
    'num.round.step.inverse': `Quando arrotondi ${IT_TO}, danno {m} tutti i numeri più vicini a {m} che a {low} o a {high}.`,
    'num.round.step.smallest':
      'A metà tra {low} e {m} c’è {mid}. La metà si arrotonda per eccesso, quindi {mid} dà già {m}. Il numero più piccolo è {mid}.',
    'num.round.step.largest':
      'A metà tra {m} e {high} c’è {mid}. La metà si arrotonda già per eccesso, a {high}. Il numero più grande è uno in meno: {last}.',
    'num.round.hint.inverse':
      'Quali numeri danno {m} quando li arrotondi? Pensa alla metà tra {m} e i suoi vicini.',
    'num.round.hint.inverse-middle':
      'Che cosa succede con {mid}? Un numero proprio a metà si arrotonda per eccesso.',
    'num.round.hint.neighbours': `${IT_BETWEEN} si trova {n}?`,
    'num.round.hint.already': 'Guarda le cifre dopo la posizione di arrotondamento. Che cosa noti?',
    'num.round.hint.middle': 'La metà tra {low} e {high} è {mid}. {n} viene prima o dopo?',
    'num.round.hint.exact-middle':
      '{n} sta esattamente a metà tra {low} e {high}. Che cosa si fa con la metà?',
    'num.round.feedback.middle-smallest':
      'La metà {mid} si arrotonda già per eccesso, a {m}. Quindi fa parte anche lei dei numeri cercati.',
    'num.round.feedback.middle-largest':
      '{mid} è proprio a metà e si arrotonda già per eccesso, a {high}. Il numero più grande è uno in meno.',
    'num.round.feedback.down-at-5':
      'La cifra dopo la posizione di arrotondamento è un 5. Con 5, 6, 7, 8 e 9 si arrotonda per eccesso, anche proprio a metà: {high}.',
    'num.round.feedback.truncate':
      'Arrotondare non vuol dire tagliare. {n} è più vicino a {high} che a {low}.',
    'num.round.feedback.chain':
      'Arrotonda sempre partendo da {n}, non da un numero già arrotondato. Decide solo la cifra subito dopo la posizione di arrotondamento: {d}.',
    'num.round.feedback.wrong-place': `Bisogna arrotondare ${IT_TO}. Segna prima la posizione di arrotondamento, poi guarda la cifra alla sua destra.`,
    'num.round.large.feedback.place-misread': `Leggi il numero a gruppi di tre cifre e conta le posizioni: si arrotonda ${IT_TO}.`,
    'num.round.large.feedback.zero-lost':
      'Un numero arrotondato resta più o meno grande uguale. Conta le cifre: al tuo risultato manca uno 0.',

    'num.estimate.prompt.rounded': `Stima {expr}: arrotonda i due numeri ${IT_TO} e calcola con i numeri tondi.`,
    'num.estimate.prompt.rounded-lead':
      'Stima {expr}: arrotonda ogni numero alla sua posizione più alta e calcola con i numeri tondi.',
    'num.estimate.prompt.digits': 'Quante cifre ha il risultato di {expr}? Fai prima una stima.',
    'num.estimate.prompt.judge': 'Solo un risultato di {expr} può essere giusto. Stima: quale?',
    'num.estimate.prompt.fitting':
      'Vuoi stimare {expr}. Con quale numero sostituisci {a} per dividere facilmente per {d}?',
    'num.estimate.step.round': `Arrotonda {n} ${IT_TO}: {approx}`,
    'num.estimate.step.lead': 'Arrotonda {n} alla sua posizione più alta: {approx}',
    'num.estimate.step.fitting':
      'Prendi un numero adatto, facile da dividere per {d}: {approx}, perché {fact}.',
    'num.estimate.step.compute': 'Calcola con i numeri tondi: {eq}',
    'num.estimate.step.result': 'Stima: {approx}',
    'num.estimate.step.judge':
      'Il risultato è quindi vicino a {est}. Va bene solo {e}. Calcolo esatto: {eq}',
    'num.estimate.step.digits':
      '{est} ha {k} cifre. Il risultato è grande più o meno uguale, quindi ha anche lui {k} cifre. Calcolo esatto: {eq}',
    'num.estimate.step.fitting-choice':
      '{f} è vicino a {a} e si divide facilmente per {d}, perché {fact}. È un numero adatto.',
    'num.estimate.step.fitting-others': 'Gli altri numeri non si dividono facilmente per {d}.',
    'num.estimate.hint.round-both': `Rendi tondi i due numeri, ${IT_TO}. Così puoi calcolare a mente.`,
    'num.estimate.hint.first': '{approx}. E {b}?',
    'num.estimate.hint.lead':
      'Arrotonda ogni numero alla sua posizione più alta, per esempio 38 a 40 o 386 a 400.',
    'num.estimate.hint.zeros': 'Calcola {expr}: moltiplica le prime cifre e poi aggiungi gli zeri.',
    'num.estimate.hint.first-estimate':
      'Fai prima una stima: arrotonda i numeri e calcola a mente.',
    'num.estimate.hint.with': 'Calcola con numeri tondi: {expr}.',
    'num.estimate.hint.fitting': 'Quale numero vicino a {a} puoi dividere a mente per {d}?',
    'num.estimate.hint.fitting-row':
      'Pensa alla tabellina del {d}: quale numero di questa tabellina va bene per le prime cifre di {a}?',
    'num.estimate.feedback.truncated':
      'Guarda se ogni numero è più vicino al vicino inferiore o a quello superiore: {n} è più vicino a {r} che a {low}.',
    'num.estimate.feedback.zeros-div': 'Controlla con l’operazione inversa: {eq}, perché {check}.',
    'num.estimate.feedback.zeros-mul':
      'Conta gli zeri: {digits}, più {z, plural, one {uno zero} other {# zeri}}. Quindi {eq}.',

    'dec.round.prompt.round': `Arrotonda {n} ${IT_DEC}.`,
    'dec.round.prompt.money':
      'Alla cassa i pagamenti in contanti si arrotondano a 5 centesimi. L’importo è di {n} franchi. Quanto paghi in contanti?',
    'dec.round.prompt.estimate':
      'Stima {expr}: arrotonda ogni numero all’unità e calcola con i numeri tondi.',
    'dec.round.prompt.shopping':
      'Una spesa costa {expr} franchi. Stima: arrotonda ogni prezzo al franco e calcola.',
    'dec.round.step.money-between': '{n} franchi sono tra {low} e {high} franchi.',
    'dec.round.step.money-nearer':
      'Verso il basso ci sono {down, plural, one {# centesimo} other {# centesimi}}, verso l’alto {up, plural, one {# centesimo} other {# centesimi}}. L’importo più vicino è {c} franchi.',
    'dec.round.step.money-result': 'Paghi {c} franchi in contanti.',
    'dec.round.step.result': 'Arrotondato: {approx}',
    'dec.round.step.neighbours': '{n} si trova tra {low} e {high}. A metà c’è {mid}.',
    'dec.round.step.result-zero': `Arrotondato: {approx}. Lo 0 alla fine resta: mostra che si è arrotondato ${IT_DEC}.`,
    'dec.round.step.term': 'Arrotonda all’unità: {approx}',
    'dec.round.step.shopping': 'La spesa costa circa: {approx} franchi.',
    'dec.round.hint.neighbours': `${IT_DEC_BETWEEN} si trova {n}?`,
    'dec.round.hint.money':
      'Non ci sono monete da 1 e da 2 centesimi. L’importo deve finire con 0 o 5 centesimi.',
    'dec.round.hint.money-between':
      '{n} franchi sono tra {low} e {high} franchi. Quale importo è più vicino?',
    'dec.round.hint.estimate': 'Arrotonda ogni numero all’unità. Così puoi calcolare a mente.',
    'dec.round.hint.estimate-first': '{approx}. E gli altri numeri?',
    'dec.round.feedback.estimate-truncate':
      'Arrotondare non vuol dire tagliare: {n} è più vicino a {w}.',
    'dec.round.feedback.tens-tenths': `{place, select, tenths {I decimi sono subito dopo la virgola, le decine prima della virgola.} other {I centesimi sono al secondo posto dopo la virgola, le centinaia prima della virgola.}} Arrotondato ${IT_DEC}: {c}.`,
    'dec.round.feedback.nine-to-ten':
      '{place, select, tenths {10 decimi fanno 1 unità.} other {10 centesimi fanno 1 decimo.}} Il 9 diventa 0 e la posizione prima aumenta di 1: {c}.',
  },
  en: {
    'num.round.approx': '{a} is about {b}',
    'num.round.prompt.round': `Round {n} to ${EN_TO}.`,
    'num.round.prompt.choice': `Round {n} to ${EN_TO}. Which number is right?`,
    'num.round.prompt.smallest': `What is the smallest number that gives {m} when you round it to ${EN_TO}?`,
    'num.round.prompt.largest': `What is the largest number that gives {m} when you round it to ${EN_TO}?`,
    'num.round.step.result': 'Rounded: {approx}',
    'num.round.step.already':
      '{n} is already round: the digits after the rounding place are all 0. Rounding does not change it.',
    'num.round.step.neighbours': `{n} lies between the neighbouring ${EN_PL} {low} and {high}. Halfway is {mid}.`,
    'num.round.step.above': '{n} is past the middle, so it is nearer to {high}. Round up.',
    'num.round.step.below': '{n} is before the middle, so it is nearer to {low}. Round down.',
    'num.round.step.middle': '{n} is exactly in the middle. Then you round up: {high}.',
    'num.round.step.inverse': `Rounded to ${EN_TO}, every number nearer to {m} than to {low} or {high} gives {m}.`,
    'num.round.step.smallest':
      'Halfway between {low} and {m} is {mid}. The middle rounds up, so {mid} already gives {m}. The smallest number is {mid}.',
    'num.round.step.largest':
      'Halfway between {m} and {high} is {mid}. The middle already rounds up, to {high}. The largest number is one less: {last}.',
    'num.round.hint.inverse':
      'Which numbers give {m} when you round them? Think of the middle between {m} and its neighbours.',
    'num.round.hint.inverse-middle':
      'What happens to {mid}? A number exactly in the middle rounds up.',
    'num.round.hint.neighbours': `Which two ${EN_PL} is {n} between?`,
    'num.round.hint.already': 'Look at the digits after the rounding place. What do you notice?',
    'num.round.hint.middle':
      'Halfway between {low} and {high} is {mid}. Is {n} before or after it?',
    'num.round.hint.exact-middle':
      '{n} is exactly halfway between {low} and {high}. What do you do with the middle?',
    'num.round.feedback.middle-smallest':
      'The middle, {mid}, already rounds up to {m}. So it belongs too.',
    'num.round.feedback.middle-largest':
      '{mid} is exactly in the middle and already rounds up to {high}. The largest number is one less.',
    'num.round.feedback.down-at-5':
      'The digit after the rounding place is a 5. With 5, 6, 7, 8 and 9 you round up, even exactly in the middle: {high}.',
    'num.round.feedback.truncate':
      'Rounding is not cutting off. {n} is nearer to {high} than to {low}.',
    'num.round.feedback.chain':
      'Always round from {n}, never from a number you have already rounded. Only the digit just after the rounding place decides: {d}.',
    'num.round.feedback.wrong-place': `Round to ${EN_TO}. First mark the rounding place, then look at the digit to its right.`,
    'num.round.large.feedback.place-misread': `Read the number in groups of three digits and count the places: round to ${EN_TO}.`,
    'num.round.large.feedback.zero-lost':
      'A rounded number stays about the same size. Count the digits: your answer is missing a 0.',

    'num.estimate.prompt.rounded': `Estimate {expr}: round both numbers to ${EN_TO} and work with the round numbers.`,
    'num.estimate.prompt.rounded-lead':
      'Estimate {expr}: round each number to its leading place and work with the round numbers.',
    'num.estimate.prompt.digits': 'How many digits does the result of {expr} have? Estimate first.',
    'num.estimate.prompt.judge': 'Only one result of {expr} can be right. Estimate: which one?',
    'num.estimate.prompt.fitting':
      'You want to estimate {expr}. Which number do you use instead of {a}, so that dividing by {d} is easy?',
    'num.estimate.step.round': `Round {n} to ${EN_TO}: {approx}`,
    'num.estimate.step.lead': 'Round {n} to its leading place: {approx}',
    'num.estimate.step.fitting':
      'Take a fitting number that is easy to divide by {d}: {approx}, because {fact}.',
    'num.estimate.step.compute': 'Work with the round numbers: {eq}',
    'num.estimate.step.result': 'Estimate: {approx}',
    'num.estimate.step.judge': 'So the result is close to {est}. Only {e} fits. Exactly: {eq}',
    'num.estimate.step.digits':
      '{est} has {k} digits. The result is about as large, so it has {k} digits too. Exactly: {eq}',
    'num.estimate.step.fitting-choice':
      '{f} is close to {a} and easy to divide by {d}, because {fact}. It is a fitting number.',
    'num.estimate.step.fitting-others': 'The other numbers are not easy to divide by {d}.',
    'num.estimate.hint.round-both': `Make both numbers round, to ${EN_TO}. Then you can work it out in your head.`,
    'num.estimate.hint.first': '{approx}. And {b}?',
    'num.estimate.hint.lead':
      'Round each number to its leading place, for example 38 to 40 or 386 to 400.',
    'num.estimate.hint.zeros': 'Work out {expr}: multiply the front digits, then add the zeros.',
    'num.estimate.hint.first-estimate':
      'Estimate first: round the numbers and work it out in your head.',
    'num.estimate.hint.with': 'Work with round numbers: {expr}.',
    'num.estimate.hint.fitting': 'Which number close to {a} can you divide by {d} in your head?',
    'num.estimate.hint.fitting-row':
      'Think of the {d} times table: which number in it matches the front digits of {a}?',
    'num.estimate.feedback.truncated':
      'Check for each number whether it is nearer to the lower or the upper neighbour: {n} is nearer to {r} than to {low}.',
    'num.estimate.feedback.zeros-div': 'Check with the inverse: {eq}, because {check}.',
    'num.estimate.feedback.zeros-mul':
      'Count the zeros: {digits}, then {z, plural, one {one zero} other {# zeros}} more. So {eq}.',

    'dec.round.prompt.round': `Round {n} to ${EN_DEC}.`,
    'dec.round.prompt.money':
      'At the till, cash payments are rounded to 5 centimes. The amount is {n} francs. How much do you pay in cash?',
    'dec.round.prompt.estimate':
      'Estimate {expr}: round each number to the nearest whole number and work with the round numbers.',
    'dec.round.prompt.shopping':
      'Some shopping costs {expr} francs. Estimate: round each price to whole francs and work it out.',
    'dec.round.step.money-between': '{n} francs lies between {low} and {high} francs.',
    'dec.round.step.money-nearer':
      'Down it is {down, plural, one {# centime} other {# centimes}}, up {up, plural, one {# centime} other {# centimes}}. The nearer amount is {c} francs.',
    'dec.round.step.money-result': 'You pay {c} francs in cash.',
    'dec.round.step.result': 'Rounded: {approx}',
    'dec.round.step.neighbours': '{n} lies between {low} and {high}. Halfway is {mid}.',
    'dec.round.step.result-zero': `Rounded: {approx}. The 0 at the end stays: it shows that you rounded to ${EN_DEC}.`,
    'dec.round.step.term': 'Round to the nearest whole number: {approx}',
    'dec.round.step.shopping': 'The shopping costs about this much: {approx} francs.',
    'dec.round.hint.neighbours': `Which two ${EN_DEC_PL} is {n} between?`,
    'dec.round.hint.money':
      'There are no 1- and 2-centime coins. The amount must end in 0 or 5 centimes.',
    'dec.round.hint.money-between':
      '{n} francs lies between {low} and {high} francs. Which amount is nearer?',
    'dec.round.hint.estimate':
      'Round each number to the nearest whole number. Then you can work it out in your head.',
    'dec.round.hint.estimate-first': '{approx}. And the other numbers?',
    'dec.round.feedback.estimate-truncate': 'Rounding is not cutting off: {n} is nearer to {w}.',
    'dec.round.feedback.tens-tenths': `{place, select, tenths {Tenths come just after the point, tens come before it.} other {Hundredths are the second place after the point, hundreds come before it.}} Rounded to ${EN_DEC}: {c}.`,
    'dec.round.feedback.nine-to-ten':
      '{place, select, tenths {10 tenths make 1 whole.} other {10 hundredths make 1 tenth.}} The 9 becomes 0 and the place before it goes up by 1: {c}.',
  },
  rm: {
    'num.round.approx': '{a} è circa {b}',
    'num.round.prompt.round': `Arrunda {n} ${RM_TO}.`,
    'num.round.prompt.choice': `Arrunda {n} ${RM_TO}. Tge dumber è endretg?`,
    'num.round.prompt.smallest': `Tge è il pli pitschen dumber che dat {m}, sche ti al arrundas ${RM_TO}?`,
    'num.round.prompt.largest': `Tge è il pli grond dumber che dat {m}, sche ti al arrundas ${RM_TO}?`,
    'num.round.step.result': 'Arrundà: {approx}',
    'num.round.step.already':
      '{n} è gia rotund: las cifras suenter la posiziun d’arrundar èn tuttas 0. Il dumber na sa mida betg.',
    'num.round.step.neighbours': `{n} è tranter ils ${RM_PL} vischins {low} e {high}. En il mez è {mid}.`,
    'num.round.step.above': '{n} è suenter il mez, pia pli datiers da {high}. Ins arrunda ensi.',
    'num.round.step.below': '{n} è avant il mez, pia pli datiers da {low}. Ins arrunda engiu.',
    'num.round.step.middle': '{n} è exact en il mez. Lura arrunda ins ensi: {high}.',
    'num.round.step.inverse': `Sche ti arrundas ${RM_TO}, dattan tut ils dumbers {m} che èn pli datiers da {m} che da {low} u da {high}.`,
    'num.round.step.smallest':
      'En il mez tranter {low} e {m} è {mid}. Il mez vegn arrundà ensi, pia dat {mid} gia {m}. Il pli pitschen dumber è {mid}.',
    'num.round.step.largest':
      'En il mez tranter {m} e {high} è {mid}. Il mez vegn gia arrundà ensi, a {high}. Il pli grond dumber è in pli pauc: {last}.',
    'num.round.hint.inverse':
      'Tge dumbers dattan {m}, sche ti als arrundas? Pensa al mez tranter {m} e ses vischins.',
    'num.round.hint.inverse-middle':
      'Tge capita cun {mid}? In dumber exact en il mez vegn arrundà ensi.',
    'num.round.hint.neighbours': `Tranter tge ${RM_PL} è {n}?`,
    'num.round.hint.already': 'Guarda las cifras suenter la posiziun d’arrundar. Tge constatas?',
    'num.round.hint.middle': 'Il mez tranter {low} e {high} è {mid}. È {n} avant u suenter?',
    'num.round.hint.exact-middle':
      '{n} è exact en il mez tranter {low} e {high}. Tge fa ins cun il mez?',
    'num.round.feedback.middle-smallest':
      'Il mez {mid} vegn gia arrundà ensi, a {m}. El tutga pia era tiers.',
    'num.round.feedback.middle-largest':
      '{mid} è exact en il mez e vegn gia arrundà ensi, a {high}. Il pli grond dumber è in pli pauc.',
    'num.round.feedback.down-at-5':
      'La cifra suenter la posiziun d’arrundar è in 5. Cun 5, 6, 7, 8 e 9 arrunda ins ensi, era exact en il mez: {high}.',
    'num.round.feedback.truncate':
      'Arrundar na vul betg dir tagliar giu. {n} è pli datiers da {high} che da {low}.',
    'num.round.feedback.chain':
      'Arrunda adina a partir da {n}, mai a partir d’in dumber gia arrundà. Mo la cifra directamain suenter la posiziun d’arrundar decida: {d}.',
    'num.round.feedback.wrong-place': `Ins dumonda d’arrundar ${RM_TO}. Marca l’emprim la posiziun d’arrundar, lura guarda la cifra a dretga.`,
    'num.round.large.feedback.place-misread': `Legia il dumber en gruppas da trais cifras e dumbra las posiziuns: ins arrunda ${RM_TO}.`,
    'num.round.large.feedback.zero-lost':
      'In dumber arrundà resta circa uschè grond. Dumbra las cifras: a tes resultat manca ina 0.',

    'num.estimate.prompt.rounded': `Stima {expr}: arrunda omadus dumbers ${RM_TO} e quinta cun ils dumbers rotunds.`,
    'num.estimate.prompt.rounded-lead':
      'Stima {expr}: arrunda mintga dumber a sia posiziun la pli auta e quinta cun ils dumbers rotunds.',
    'num.estimate.prompt.digits': 'Quantas cifras ha il resultat da {expr}? Stima l’emprim.',
    'num.estimate.prompt.judge': 'Mo in resultat da {expr} po esser endretg. Stima: tgenin?',
    'num.estimate.prompt.fitting':
      'Ti vuls stimar {expr}. Tge dumber prendas ti empè da {a}, per che ti possias divider facilmain tras {d}?',
    'num.estimate.step.round': `Arrunda {n} ${RM_TO}: {approx}`,
    'num.estimate.step.lead': 'Arrunda {n} a sia posiziun la pli auta: {approx}',
    'num.estimate.step.fitting':
      'Prenda in dumber adattà che ti pos divider facilmain tras {d}: {approx}, perquai che {fact}.',
    'num.estimate.step.compute': 'Quinta cun ils dumbers rotunds: {eq}',
    'num.estimate.step.result': 'Stima: {approx}',
    'num.estimate.step.judge': 'Il resultat è pia datiers da {est}. Mo {e} va. Exact: {eq}',
    'num.estimate.step.digits':
      '{est} ha {k} cifras. Il resultat è circa uschè grond, pia ha el era {k} cifras. Exact: {eq}',
    'num.estimate.step.fitting-choice':
      '{f} è datiers da {a} e sa lascha divider facilmain tras {d}, perquai che {fact}. Quai è in dumber adattà.',
    'num.estimate.step.fitting-others':
      'Ils auters dumbers na sa laschan betg divider facilmain tras {d}.',
    'num.estimate.hint.round-both': `Fa omadus dumbers rotunds, ${RM_TO}. Lura pos ti quintar en il chau.`,
    'num.estimate.hint.first': '{approx}. E {b}?',
    'num.estimate.hint.lead':
      'Arrunda mintga dumber a sia posiziun la pli auta, per exempel 38 a 40 u 386 a 400.',
    'num.estimate.hint.zeros':
      'Quinta {expr}: multiplitgescha las cifras davant e metta lura las nullas.',
    'num.estimate.hint.first-estimate': 'Stima l’emprim: arrunda ils dumbers e quinta en il chau.',
    'num.estimate.hint.with': 'Quinta cun dumbers rotunds: {expr}.',
    'num.estimate.hint.fitting': 'Tge dumber datiers da {a} pos ti divider en il chau tras {d}?',
    'num.estimate.hint.fitting-row':
      'Pensa a la tabella cun {d}: tge dumber da questa tabella correspunda a las emprimas cifras da {a}?',
    'num.estimate.feedback.truncated':
      'Guarda tar mintga dumber, sch’el è pli datiers dal vischin sut u dal vischin sur: {n} è pli datiers da {r} che da {low}.',
    'num.estimate.feedback.zeros-div':
      'Controllescha cun il quint invers: {eq}, perquai che {check}.',
    'num.estimate.feedback.zeros-mul':
      'Dumbra las nullas: {digits}, plus {z, plural, one {ina nulla} other {# nullas}}. Pia {eq}.',

    'dec.round.prompt.round': `Arrunda {n} ${RM_DEC}.`,
    'dec.round.prompt.money':
      'A la cassa vegnan ils pajaments en daners blut arrundads a 5 raps. L’import è {n} francs. Quant pajas ti en daners blut?',
    'dec.round.prompt.estimate':
      'Stima {expr}: arrunda mintga dumber a dumbers entirs e quinta cun ils dumbers rotunds.',
    'dec.round.prompt.shopping':
      'Ina cumpra custa {expr} francs. Stima: arrunda mintga pretsch a francs entirs e quinta.',
    'dec.round.step.money-between': '{n} francs è tranter {low} e {high} francs.',
    'dec.round.step.money-nearer':
      'Engiu èn quai {down, plural, one {# rap} other {# raps}}, ensi {up, plural, one {# rap} other {# raps}}. L’import pli datiers è {c} francs.',
    'dec.round.step.money-result': 'Ti pajas {c} francs en daners blut.',
    'dec.round.step.result': 'Arrundà: {approx}',
    'dec.round.step.neighbours': '{n} è tranter {low} e {high}. En il mez è {mid}.',
    'dec.round.step.result-zero': `Arrundà: {approx}. La 0 a la fin resta: ella mussa ch’ins ha arrundà ${RM_DEC}.`,
    'dec.round.step.term': 'Arrunda a dumbers entirs: {approx}',
    'dec.round.step.shopping': 'La cumpra custa circa: {approx} francs.',
    'dec.round.hint.neighbours': `Tranter tge ${RM_DEC_PL} è {n}?`,
    'dec.round.hint.money':
      'I na dat naginas munaidas da 1 e 2 raps. L’import sto finir cun 0 u 5 raps.',
    'dec.round.hint.money-between':
      '{n} francs è tranter {low} e {high} francs. Tge import è pli datiers?',
    'dec.round.hint.estimate':
      'Arrunda mintga dumber a dumbers entirs. Lura pos ti quintar en il chau.',
    'dec.round.hint.estimate-first': '{approx}. E ils auters dumbers?',
    'dec.round.feedback.estimate-truncate':
      'Arrundar na vul betg dir tagliar giu: {n} è pli datiers da {w}.',
    'dec.round.feedback.tens-tenths': `{place, select, tenths {Ils dieschavels stattan directamain suenter il punct, ils dieschers avant il punct.} other {Ils tschientavels stattan a la segunda posiziun suenter il punct, ils tschientaners avant il punct.}} Arrundà ${RM_DEC}: {c}.`,
    'dec.round.feedback.nine-to-ten':
      '{place, select, tenths {10 dieschavels fan 1 entir.} other {10 tschientavels fan 1 dieschavel.}} Il 9 daventa 0 e la posiziun avant crescha per 1: {c}.',
  },
}
