/**
 * Messages of num.place100 (vocabulary: theory.md section 9). Short sentences
 * for year 2; prompts with symbols have a `.spoken` form.
 * Romansh is AI-written and unreviewed (gate G4), the number words included.
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'num.place100.prompt.blocks': 'Welche Zahl zeigen die Stangen und Würfel?',
    'num.place100.prompt.table': 'Welche Zahl steht in der Stellenwerttafel?',
    'num.place100.prompt.word': 'Schreibe die Zahl mit Ziffern: {word}',
    'num.place100.prompt.word.spoken': 'Schreibe die Zahl {word} mit Ziffern.',
    'num.place100.word':
      '{u, plural, =0 {} =1 {einund} =2 {zweiund} =3 {dreiund} =4 {vierund} =5 {fünfund} =6 {sechsund} =7 {siebenund} =8 {achtund} =9 {neunund} other {}}{t, plural, =2 {zwanzig} =3 {dreissig} =4 {vierzig} =5 {fünfzig} =6 {sechzig} =7 {siebzig} =8 {achtzig} =9 {neunzig} other {#}}',
    'num.place100.prompt.split': 'Ergänze: {n} = {tens} Zehner und {ones} Einer',
    'num.place100.prompt.split.spoken':
      '{ask, select, tens {{n} sind wie viele Zehner und {u} Einer?} other {{n} sind {t} Zehner und wie viele Einer?}}',
    'num.place100.prompt.expanded': 'Ergänze: {eq}',
    'num.place100.prompt.expanded.spoken':
      '{ask, select, tens {{n} ist wie viel plus {u}?} ones {{n} ist {tens} plus wie viel?} other {Wie viel ist {tens} plus {u}?}}',
    'num.place100.prompt.value': 'Wie viel ist die Ziffer {d} in der Zahl {n} wert?',
    'num.place100.prompt.bundle':
      '{t, plural, one {# Zehnerstange} other {# Zehnerstangen}} und {u} Einerwürfel. Welche Zahl ist das?',
    'num.place100.prompt.ones':
      '{u, plural, =0 {Ergänze: {x} Einer = {box} Zehner} other {Ergänze: {x} Einer = {box} Zehner und {u} Einer}}',
    'num.place100.prompt.ones.spoken':
      '{u, plural, =0 {{x} Einer sind wie viele Zehner?} other {{x} Einer sind wie viele Zehner und {u} Einer?}}',
    'num.place100.prompt.hundred': 'Ergänze: 100 = {box} Zehner',
    'num.place100.prompt.hundred.spoken': '100 sind wie viele Zehner?',
    'num.place100.step.rods':
      '{t, plural, one {Eine Stange ist ein Zehner: 10.} other {Jede Stange ist ein Zehner. # Stangen sind {tens}.}}',
    'num.place100.step.cubes':
      '{u, plural, =0 {Es gibt keine einzelnen Würfel: {sum}} one {Dazu kommt # Würfel: {sum}} other {Dazu kommen # Würfel: {sum}}}',
    'num.place100.step.write':
      'Du schreibst {x}: zuerst die {t} für die Zehner, dann die {u} für die Einer.',
    'num.place100.step.table':
      'Bei den Zehnern steht {t}: {t} Zehner sind {tens}. Bei den Einern steht {u}.',
    'num.place100.step.word':
      '{u, plural, =0 {Die Zahl {word} hat {t} Zehner und keine Einer.} other {Die Zahl {word} hat {t} Zehner und {u} Einer.}}',
    'num.place100.step.word-order':
      'Du hörst die Einer zuerst, aber du schreibst die Zehner zuerst.',
    'num.place100.step.split': '{n} hat {t} Zehner und {u} Einer.',
    'num.place100.step.expanded': '{t} Zehner sind {tens}. Also: {eq}',
    'num.place100.step.value-tens':
      'Die {t} steht bei den Zehnern. Sie zählt {t} Zehner, also ist sie {tens} wert.',
    'num.place100.step.value-ones':
      'Die {u} steht bei den Einern. Sie zählt {u} Einer, also ist sie {u} wert.',
    'num.place100.step.bundle':
      '{u} Würfel sind mehr als 9. Aus 10 Würfeln wird eine neue Stange: {eq}',
    'num.place100.step.bundled':
      '{u, plural, =0 {Jetzt sind es {t} Stangen und keine Würfel.} one {Jetzt sind es {t} Stangen und # Würfel.} other {Jetzt sind es {t} Stangen und # Würfel.}}',
    'num.place100.step.unbundle':
      '{n} hat {t} Zehner und {u} Einer. Tausche eine Stange gegen 10 Würfel.',
    'num.place100.step.unbundled':
      'Zu den Einern kommen 10 dazu: {eq}. Also sind {n} genau {t} Zehner und {ones} Einer.',
    'num.place100.step.ones':
      'Aus je 10 Würfeln wird eine Stange. {u, plural, =0 {{x} Würfel geben {t} Stangen.} other {{x} Würfel geben {t} Stangen und {u} Würfel.}}',
    'num.place100.step.ones-result':
      '{u, plural, =0 {Also sind {x} Einer genau {t} Zehner.} other {Also sind {x} Einer genau {t} Zehner und {u} Einer.}}',
    'num.place100.step.hundred': 'Zähle die Stangen in Zehnern: 10, 20, 30 … bis 100.',
    'num.place100.step.hundred-result': 'Es sind 10 Stangen. 100 sind 10 Zehner.',
    'num.place100.hint.rods': 'Eine Stange ist so lang wie 10 Würfel.',
    'num.place100.hint.count-on':
      'Zähle die Stangen in Zehnern: 10, 20, 30 … Dann zähle die Würfel weiter.',
    'num.place100.hint.table': 'Die linke Spalte zählt die Zehner, die rechte die Einer.',
    'num.place100.hint.tens-first': 'Schreibe zuerst die Zehner, dann die Einer.',
    'num.place100.hint.word': 'Welchen Zehner hörst du: zwanzig, dreissig, vierzig …?',
    'num.place100.hint.split': 'Die Zehnerziffer zählt die Stangen, die Einerziffer die Würfel.',
    'num.place100.hint.expanded': 'Zerlege {n} in Zehner und Einer.',
    'num.place100.hint.tens-value': 'Wie viel sind {t} Zehner? Zähle 10, 20, 30 …',
    'num.place100.hint.place': 'Steht die Ziffer bei den Zehnern oder bei den Einern?',
    'num.place100.hint.ten-is': 'Ein Zehner ist 10. Drei Zehner sind 30.',
    'num.place100.hint.bundle': 'Kannst du aus 10 Würfeln eine neue Stange machen?',
    'num.place100.hint.bundle-rest':
      '{r, plural, =0 {{u} Würfel sind genau 1 Stange. Wie viele Stangen sind es jetzt?} other {{u} Würfel sind 1 Stange und {r} Würfel. Wie viele Stangen sind es jetzt?}}',
    'num.place100.hint.unbundle': 'Tausche eine Stange gegen 10 Würfel.',
    'num.place100.hint.unbundle-rest':
      '{u, plural, =0 {Dann hast du 10 Würfel.} other {Zu den {u} Würfeln kommen 10 dazu.}}',
    'num.place100.hint.ones': 'Aus 10 Würfeln wird eine Stange.',
    'num.place100.hint.ones-tens':
      'Zähle in Zehnern bis {x}: 10, 20, 30 … Wie viele Zehner passen?',
    'num.place100.hint.hundred': 'Zähle in Zehnern: 10, 20, 30 …',
    'num.place100.hint.hundred-steps': 'Wie viele Zehnersprünge sind es von 0 bis 100?',
    'num.place100.feedback.reversed':
      'Achtung, Zahlendreher! Schreibe zuerst die Zehner, die {t}, dann die Einer, die {u}.',
    'num.place100.feedback.pieces':
      'Ein Zehner ist nicht 1, sondern 10. Zähle die Zehner so: 10, 20, 30 …',
    'num.place100.feedback.digit-value':
      'Die {t} steht bei den Zehnern. Sie zählt {t} Zehner, also ist sie {tens} wert.',
    'num.place100.feedback.overfull':
      '{u} Einer sind mehr als 9. Mach zuerst aus 10 Einern einen Zehner.',
    'num.place100.lesson.rod':
      'Zehn Würfel sind so lang wie eine Stange. Eine Stange ist ein Zehner.',
    'num.place100.lesson.count':
      'Hier sind 3 Stangen und 4 Würfel. Die Stangen zählst du in Zehnern: 10, 20, 30. Die Würfel zählst du weiter: 31, 32, 33, 34.',
    'num.place100.lesson.digits':
      'In 34 zählt die 3 die Stangen und die 4 die Würfel. Die Stelle sagt, was eine Ziffer zählt.',
    'num.place100.lesson.say':
      'Wir sagen «vierunddreissig»: zuerst die Einer, dann die Zehner. Wir schreiben aber zuerst die Zehner: 34.',
    'num.place100.lesson.listen':
      'Hör auf den Zehner: «dreissig» heisst 3 Zehner, du schreibst vorne 3. «Vier» heisst 4 Einer, du schreibst hinten 4.',
  },
  'fr-CH': {
    'num.place100.prompt.blocks': `Quel nombre montrent les barres et les cubes${NNBSP}?`,
    'num.place100.prompt.table': `Quel nombre est dans le tableau de numération${NNBSP}?`,
    'num.place100.prompt.word': `Écris le nombre en chiffres${NBSP}: {word}`,
    'num.place100.prompt.word.spoken': 'Écris le nombre {word} en chiffres.',
    'num.place100.word':
      '{t, plural, =2 {vingt} =3 {trente} =4 {quarante} =5 {cinquante} =6 {soixante} =7 {septante} =8 {huitante} =9 {nonante} other {#}}{u, plural, =0 {} =1 { et un} =2 {-deux} =3 {-trois} =4 {-quatre} =5 {-cinq} =6 {-six} =7 {-sept} =8 {-huit} =9 {-neuf} other {}}',
    'num.place100.prompt.split': `Complète${NBSP}: {n} = {tens} {tc, plural, one {dizaine} other {dizaines}} et {ones} {oc, plural, one {unité} other {unités}}`,
    'num.place100.prompt.split.spoken': `{ask, select, tens {{n}, c’est combien de dizaines et {u, plural, one {# unité} other {# unités}}${NNBSP}?} other {{n}, c’est {t, plural, one {# dizaine} other {# dizaines}} et combien d’unités${NNBSP}?}}`,
    'num.place100.prompt.expanded': `Complète${NBSP}: {eq}`,
    'num.place100.prompt.expanded.spoken': `{ask, select, tens {{n}, c’est combien plus {u}${NNBSP}?} ones {{n}, c’est {tens} plus combien${NNBSP}?} other {Combien font {tens} plus {u}${NNBSP}?}}`,
    'num.place100.prompt.value': `Combien vaut le chiffre {d} dans le nombre {n}${NNBSP}?`,
    'num.place100.prompt.bundle': `{t, plural, one {# barre de dix} other {# barres de dix}} et {u} cubes. Quel nombre est-ce${NNBSP}?`,
    'num.place100.prompt.ones': `{u, plural, =0 {Complète${NBSP}: {x} unités = {box} dizaines} other {Complète${NBSP}: {x} unités = {box} dizaines et {u, plural, one {# unité} other {# unités}}}}`,
    'num.place100.prompt.ones.spoken': `{u, plural, =0 {{x} unités, c’est combien de dizaines${NNBSP}?} other {{x} unités, c’est combien de dizaines et {u, plural, one {# unité} other {# unités}}${NNBSP}?}}`,
    'num.place100.prompt.hundred': `Complète${NBSP}: 100 = {box} dizaines`,
    'num.place100.prompt.hundred.spoken': `100, c’est combien de dizaines${NNBSP}?`,
    'num.place100.step.rods': `{t, plural, one {Une barre, c’est une dizaine${NBSP}: 10.} other {Chaque barre est une dizaine. # barres font {tens}.}}`,
    'num.place100.step.cubes': `{u, plural, =0 {Il n’y a pas de cube seul${NBSP}: {sum}} one {On ajoute # cube${NBSP}: {sum}} other {On ajoute # cubes${NBSP}: {sum}}}`,
    'num.place100.step.write': `Tu écris {x}${NBSP}: d’abord le {t} pour les dizaines, puis le {u} pour les unités.`,
    'num.place100.step.table': `Dans la colonne des dizaines, il y a {t}${NBSP}: {t} {t, plural, one {dizaine fait} other {dizaines font}} {tens}. Dans la colonne des unités, il y a {u}.`,
    'num.place100.step.word':
      '{u, plural, =0 {Le nombre {word}, c’est {t} dizaines et aucune unité.} one {Le nombre {word}, c’est {t} dizaines et # unité.} other {Le nombre {word}, c’est {t} dizaines et # unités.}}',
    'num.place100.step.word-order':
      'Tu entends d’abord les dizaines et tu les écris aussi en premier.',
    'num.place100.step.split': `{n} a {t, plural, one {# dizaine} other {# dizaines}} et {u, plural, one {# unité} other {# unités}}.`,
    'num.place100.step.expanded': `{t, plural, one {# dizaine fait} other {# dizaines font}} {tens}. Donc${NBSP}: {eq}`,
    'num.place100.step.value-tens': `Le {t} est à la place des dizaines. Il compte {t, plural, one {# dizaine} other {# dizaines}}, il vaut donc {tens}.`,
    'num.place100.step.value-ones': `Le {u} est à la place des unités. Il compte {u, plural, one {# unité} other {# unités}}, il vaut donc {u}.`,
    'num.place100.step.bundle': `{u} cubes, c’est plus que 9. Avec 10 cubes, on fait une nouvelle barre${NBSP}: {eq}`,
    'num.place100.step.bundled':
      '{u, plural, =0 {Maintenant, il y a {t} barres et aucun cube.} one {Maintenant, il y a {t} barres et # cube.} other {Maintenant, il y a {t} barres et # cubes.}}',
    'num.place100.step.unbundle': `{n} a {t} dizaines et {u, plural, one {# unité} other {# unités}}. Échange une barre contre 10 cubes.`,
    'num.place100.step.unbundled': `Les unités reçoivent 10 de plus${NBSP}: {eq}. Donc {n}, c’est {t, plural, one {# dizaine} other {# dizaines}} et {ones} unités.`,
    'num.place100.step.ones':
      'Avec 10 cubes, on fait une barre. {u, plural, =0 {{x} cubes donnent {t} barres.} one {{x} cubes donnent {t} barres et # cube.} other {{x} cubes donnent {t} barres et # cubes.}}',
    'num.place100.step.ones-result':
      '{u, plural, =0 {Donc {x} unités, c’est {t} dizaines.} one {Donc {x} unités, c’est {t} dizaines et # unité.} other {Donc {x} unités, c’est {t} dizaines et # unités.}}',
    'num.place100.step.hundred': `Compte les barres de dix en dix${NBSP}: 10, 20, 30 … jusqu’à 100.`,
    'num.place100.step.hundred-result': 'Il y a 10 barres. 100, c’est 10 dizaines.',
    'num.place100.hint.rods': 'Une barre est aussi longue que 10 cubes.',
    'num.place100.hint.count-on': `Compte les barres de dix en dix${NBSP}: 10, 20, 30 … Puis continue avec les cubes.`,
    'num.place100.hint.table':
      'La colonne de gauche compte les dizaines, celle de droite les unités.',
    'num.place100.hint.tens-first': 'Écris d’abord les dizaines, puis les unités.',
    'num.place100.hint.word': `Quelle dizaine entends-tu${NBSP}: vingt, trente, quarante …${NNBSP}?`,
    'num.place100.hint.split':
      'Le chiffre des dizaines compte les barres, celui des unités compte les cubes.',
    'num.place100.hint.expanded': 'Décompose {n} en dizaines et en unités.',
    'num.place100.hint.tens-value': `Combien font {t, plural, one {# dizaine} other {# dizaines}}${NNBSP}? Compte 10, 20, 30 …`,
    'num.place100.hint.place': `Le chiffre est-il à la place des dizaines ou des unités${NNBSP}?`,
    'num.place100.hint.ten-is': 'Une dizaine, c’est 10. Trois dizaines, c’est 30.',
    'num.place100.hint.bundle': `Peux-tu faire une nouvelle barre avec 10 cubes${NNBSP}?`,
    'num.place100.hint.bundle-rest': `{r, plural, =0 {{u} cubes, c’est juste 1 barre. Combien de barres y a-t-il maintenant${NNBSP}?} one {{u} cubes, c’est 1 barre et # cube. Combien de barres y a-t-il maintenant${NNBSP}?} other {{u} cubes, c’est 1 barre et # cubes. Combien de barres y a-t-il maintenant${NNBSP}?}}`,
    'num.place100.hint.unbundle': 'Échange une barre contre 10 cubes.',
    'num.place100.hint.unbundle-rest':
      '{u, plural, =0 {Tu as alors 10 cubes.} one {Au cube s’ajoutent 10 cubes.} other {Aux {u} cubes s’ajoutent 10 cubes.}}',
    'num.place100.hint.ones': 'Avec 10 cubes, on fait une barre.',
    'num.place100.hint.ones-tens': `Compte de dix en dix jusqu’à {x}${NBSP}: 10, 20, 30 … Combien de dizaines y a-t-il${NNBSP}?`,
    'num.place100.hint.hundred': `Compte de dix en dix${NBSP}: 10, 20, 30 …`,
    'num.place100.hint.hundred-steps': `Combien de bonds de 10 y a-t-il de 0 à 100${NNBSP}?`,
    'num.place100.feedback.reversed': `Attention, tu as inversé les chiffres${NNBSP}! Écris d’abord les dizaines, le {t}, puis les unités, le {u}.`,
    'num.place100.feedback.pieces': `Une dizaine ne vaut pas 1, mais 10. Compte les dizaines ainsi${NBSP}: 10, 20, 30 …`,
    'num.place100.feedback.digit-value': `Le {t} est à la place des dizaines. Il compte {t, plural, one {# dizaine} other {# dizaines}}, il vaut donc {tens}.`,
    'num.place100.feedback.overfull':
      '{u} unités, c’est plus que 9. Avec 10 unités, fais d’abord une dizaine.',
    'num.place100.lesson.rod':
      'Dix cubes sont aussi longs qu’une barre. Une barre, c’est une dizaine.',
    'num.place100.lesson.count': `Voici 3 barres et 4 cubes. Tu comptes les barres de dix en dix${NBSP}: 10, 20, 30. Puis tu continues avec les cubes${NBSP}: 31, 32, 33, 34.`,
    'num.place100.lesson.digits':
      'Dans 34, le 3 compte les barres et le 4 compte les cubes. La place dit ce que compte un chiffre.',
    'num.place100.lesson.say': `On dit «${NBSP}trente-quatre${NBSP}»${NBSP}: d’abord les dizaines, puis les unités. On écrit dans le même ordre${NBSP}: 34.`,
    'num.place100.lesson.listen': `Écoute la dizaine${NBSP}: «${NBSP}trente${NBSP}», c’est 3 dizaines, tu écris 3 devant. «${NBSP}Quatre${NBSP}», c’est 4 unités, tu écris 4 derrière.`,
  },
  'it-CH': {
    'num.place100.prompt.blocks': 'Quale numero mostrano le barrette e i cubetti?',
    'num.place100.prompt.table': 'Quale numero c’è nella tabella dei valori posizionali?',
    'num.place100.prompt.word': 'Scrivi il numero in cifre: {word}',
    'num.place100.prompt.word.spoken': 'Scrivi il numero {word} in cifre.',
    'num.place100.word':
      '{u, plural, =1 {{t, plural, =2 {vent} =3 {trent} =4 {quarant} =5 {cinquant} =6 {sessant} =7 {settant} =8 {ottant} =9 {novant} other {#}}uno} =8 {{t, plural, =2 {vent} =3 {trent} =4 {quarant} =5 {cinquant} =6 {sessant} =7 {settant} =8 {ottant} =9 {novant} other {#}}otto} other {{t, plural, =2 {venti} =3 {trenta} =4 {quaranta} =5 {cinquanta} =6 {sessanta} =7 {settanta} =8 {ottanta} =9 {novanta} other {#}}{u, plural, =0 {} =2 {due} =3 {tré} =4 {quattro} =5 {cinque} =6 {sei} =7 {sette} =9 {nove} other {}}}}',
    'num.place100.prompt.split':
      'Completa: {n} = {tens} {tc, plural, one {decina} other {decine}} e {ones} unità',
    'num.place100.prompt.split.spoken':
      '{ask, select, tens {{n} sono quante decine e {u} unità?} other {{n} sono {t, plural, one {# decina} other {# decine}} e quante unità?}}',
    'num.place100.prompt.expanded': 'Completa: {eq}',
    'num.place100.prompt.expanded.spoken':
      '{ask, select, tens {{n} è quanto più {u}?} ones {{n} è {tens} più quanto?} other {Quanto fa {tens} più {u}?}}',
    'num.place100.prompt.value': 'Quanto vale la cifra {d} nel numero {n}?',
    'num.place100.prompt.bundle':
      '{t, plural, one {# barretta} other {# barrette}} e {u} cubetti. Che numero è?',
    'num.place100.prompt.ones':
      '{u, plural, =0 {Completa: {x} unità = {box} decine} other {Completa: {x} unità = {box} decine e {u} unità}}',
    'num.place100.prompt.ones.spoken':
      '{u, plural, =0 {{x} unità sono quante decine?} other {{x} unità sono quante decine e {u} unità?}}',
    'num.place100.prompt.hundred': 'Completa: 100 = {box} decine',
    'num.place100.prompt.hundred.spoken': '100 sono quante decine?',
    'num.place100.step.rods':
      '{t, plural, one {Una barretta è una decina: 10.} other {Ogni barretta è una decina. # barrette sono {tens}.}}',
    'num.place100.step.cubes':
      '{u, plural, =0 {Non ci sono cubetti sciolti: {sum}} one {Si aggiunge # cubetto: {sum}} other {Si aggiungono # cubetti: {sum}}}',
    'num.place100.step.write':
      'Scrivi {x}: prima la cifra {t} per le decine, poi la cifra {u} per le unità.',
    'num.place100.step.table':
      'Nella colonna delle decine c’è {t}: {t, plural, one {# decina è} other {# decine sono}} {tens}. Nella colonna delle unità c’è {u}.',
    'num.place100.step.word':
      '{u, plural, =0 {Il numero {word} ha {t} decine e nessuna unità.} other {Il numero {word} ha {t} decine e {u} unità.}}',
    'num.place100.step.word-order': 'Senti prima le decine e le scrivi anche per prime.',
    'num.place100.step.split': '{n} ha {t, plural, one {# decina} other {# decine}} e {u} unità.',
    'num.place100.step.expanded':
      '{t, plural, one {# decina è} other {# decine sono}} {tens}. Quindi: {eq}',
    'num.place100.step.value-tens':
      'La cifra {t} sta al posto delle decine. Conta {t, plural, one {# decina} other {# decine}}, quindi vale {tens}.',
    'num.place100.step.value-ones':
      'La cifra {u} sta al posto delle unità. Conta {u} unità, quindi vale {u}.',
    'num.place100.step.bundle':
      '{u} cubetti sono più di 9. Con 10 cubetti si fa una nuova barretta: {eq}',
    'num.place100.step.bundled':
      '{u, plural, =0 {Ora ci sono {t} barrette e nessun cubetto.} one {Ora ci sono {t} barrette e # cubetto.} other {Ora ci sono {t} barrette e # cubetti.}}',
    'num.place100.step.unbundle':
      '{n} ha {t} decine e {u} unità. Cambia una barretta con 10 cubetti.',
    'num.place100.step.unbundled':
      'Alle unità se ne aggiungono 10: {eq}. Quindi {n} sono {t, plural, one {# decina} other {# decine}} e {ones} unità.',
    'num.place100.step.ones':
      'Con 10 cubetti si fa una barretta. {u, plural, =0 {{x} cubetti danno {t} barrette.} one {{x} cubetti danno {t} barrette e # cubetto.} other {{x} cubetti danno {t} barrette e # cubetti.}}',
    'num.place100.step.ones-result':
      '{u, plural, =0 {Quindi {x} unità sono {t} decine.} other {Quindi {x} unità sono {t} decine e {u} unità.}}',
    'num.place100.step.hundred': 'Conta le barrette di dieci in dieci: 10, 20, 30 … fino a 100.',
    'num.place100.step.hundred-result': 'Ci sono 10 barrette. 100 sono 10 decine.',
    'num.place100.hint.rods': 'Una barretta è lunga come 10 cubetti.',
    'num.place100.hint.count-on':
      'Conta le barrette di dieci in dieci: 10, 20, 30 … Poi continua con i cubetti.',
    'num.place100.hint.table': 'La colonna a sinistra conta le decine, quella a destra le unità.',
    'num.place100.hint.tens-first': 'Scrivi prima le decine, poi le unità.',
    'num.place100.hint.word': 'Quale decina senti: venti, trenta, quaranta …?',
    'num.place100.hint.split':
      'La cifra delle decine conta le barrette, quella delle unità conta i cubetti.',
    'num.place100.hint.expanded': 'Scomponi {n} in decine e unità.',
    'num.place100.hint.tens-value':
      'Quanto fanno {t, plural, one {# decina} other {# decine}}? Conta 10, 20, 30 …',
    'num.place100.hint.place': 'La cifra sta al posto delle decine o delle unità?',
    'num.place100.hint.ten-is': 'Una decina è 10. Tre decine sono 30.',
    'num.place100.hint.bundle': 'Puoi fare una nuova barretta con 10 cubetti?',
    'num.place100.hint.bundle-rest':
      '{r, plural, =0 {{u} cubetti sono proprio 1 barretta. Quante barrette ci sono adesso?} one {{u} cubetti sono 1 barretta e # cubetto. Quante barrette ci sono adesso?} other {{u} cubetti sono 1 barretta e # cubetti. Quante barrette ci sono adesso?}}',
    'num.place100.hint.unbundle': 'Cambia una barretta con 10 cubetti.',
    'num.place100.hint.unbundle-rest':
      '{u, plural, =0 {Allora hai 10 cubetti.} one {Al cubetto se ne aggiungono 10.} other {Ai {u} cubetti se ne aggiungono 10.}}',
    'num.place100.hint.ones': 'Con 10 cubetti si fa una barretta.',
    'num.place100.hint.ones-tens':
      'Conta di dieci in dieci fino a {x}: 10, 20, 30 … Quante decine ci stanno?',
    'num.place100.hint.hundred': 'Conta di dieci in dieci: 10, 20, 30 …',
    'num.place100.hint.hundred-steps': 'Quanti salti di 10 ci sono da 0 a 100?',
    'num.place100.feedback.reversed':
      'Attenzione, hai invertito le cifre! Scrivi prima le decine, la cifra {t}, poi le unità, la cifra {u}.',
    'num.place100.feedback.pieces':
      'Una decina non vale 1, ma 10. Conta le decine così: 10, 20, 30 …',
    'num.place100.feedback.digit-value':
      'La cifra {t} sta al posto delle decine. Conta {t, plural, one {# decina} other {# decine}}, quindi vale {tens}.',
    'num.place100.feedback.overfull': '{u} unità sono più di 9. Con 10 unità fai prima una decina.',
    'num.place100.lesson.rod':
      'Dieci cubetti sono lunghi come una barretta. Una barretta è una decina.',
    'num.place100.lesson.count':
      'Qui ci sono 3 barrette e 4 cubetti. Conti le barrette di dieci in dieci: 10, 20, 30. Poi continui con i cubetti: 31, 32, 33, 34.',
    'num.place100.lesson.digits':
      'In 34 il 3 conta le barrette e il 4 conta i cubetti. Il posto dice che cosa conta una cifra.',
    'num.place100.lesson.say':
      'Diciamo «trentaquattro»: prima le decine, poi le unità. Scriviamo nello stesso ordine: 34.',
    'num.place100.lesson.listen':
      'Ascolta la decina: «trenta» sono 3 decine, scrivi 3 davanti. «Quattro» sono 4 unità, scrivi 4 dietro.',
  },
  en: {
    'num.place100.prompt.blocks': 'Which number do the rods and cubes show?',
    'num.place100.prompt.table': 'Which number is in the place-value table?',
    'num.place100.prompt.word': 'Write the number in digits: {word}',
    'num.place100.prompt.word.spoken': 'Write the number {word} in digits.',
    'num.place100.word':
      '{t, plural, =2 {twenty} =3 {thirty} =4 {forty} =5 {fifty} =6 {sixty} =7 {seventy} =8 {eighty} =9 {ninety} other {#}}{u, plural, =0 {} =1 {-one} =2 {-two} =3 {-three} =4 {-four} =5 {-five} =6 {-six} =7 {-seven} =8 {-eight} =9 {-nine} other {}}',
    'num.place100.prompt.split':
      'Fill in: {n} = {tens} {tc, plural, one {ten} other {tens}} and {ones} {oc, plural, one {one} other {ones}}',
    'num.place100.prompt.split.spoken':
      '{ask, select, tens {{n} is how many tens and {u, plural, one {# one} other {# ones}}?} other {{n} is {t, plural, one {# ten} other {# tens}} and how many ones?}}',
    'num.place100.prompt.expanded': 'Fill in: {eq}',
    'num.place100.prompt.expanded.spoken':
      '{ask, select, tens {{n} is what plus {u}?} ones {{n} is {tens} plus what?} other {What is {tens} plus {u}?}}',
    'num.place100.prompt.value': 'What is the digit {d} in the number {n} worth?',
    'num.place100.prompt.bundle':
      '{t, plural, one {# tens rod} other {# tens rods}} and {u} unit cubes. Which number is that?',
    'num.place100.prompt.ones':
      '{u, plural, =0 {Fill in: {x} ones = {box} tens} other {Fill in: {x} ones = {box} tens and {u, plural, one {# one} other {# ones}}}}',
    'num.place100.prompt.ones.spoken':
      '{u, plural, =0 {{x} ones are how many tens?} other {{x} ones are how many tens and {u, plural, one {# one} other {# ones}}?}}',
    'num.place100.prompt.hundred': 'Fill in: 100 = {box} tens',
    'num.place100.prompt.hundred.spoken': '100 is how many tens?',
    'num.place100.step.rods':
      '{t, plural, one {One rod is one ten: 10.} other {Each rod is one ten. # rods make {tens}.}}',
    'num.place100.step.cubes':
      '{u, plural, =0 {There are no single cubes: {sum}} one {Add # cube: {sum}} other {Add # cubes: {sum}}}',
    'num.place100.step.write':
      'You write {x}: first the {t} for the tens, then the {u} for the ones.',
    'num.place100.step.table':
      'In the tens column there is {t}: {t, plural, one {# ten is} other {# tens are}} {tens}. In the ones column there is {u}.',
    'num.place100.step.word':
      '{u, plural, =0 {The number {word} has {t} tens and no ones.} one {The number {word} has {t} tens and # one.} other {The number {word} has {t} tens and # ones.}}',
    'num.place100.step.word-order': 'You hear the tens first, and you write them first too.',
    'num.place100.step.split':
      '{n} has {t, plural, one {# ten} other {# tens}} and {u, plural, one {# one} other {# ones}}.',
    'num.place100.step.expanded': '{t, plural, one {# ten is} other {# tens are}} {tens}. So: {eq}',
    'num.place100.step.value-tens':
      'The {t} is in the tens place. It counts {t, plural, one {# ten} other {# tens}}, so it is worth {tens}.',
    'num.place100.step.value-ones':
      'The {u} is in the ones place. It counts {u, plural, one {# one} other {# ones}}, so it is worth {u}.',
    'num.place100.step.bundle': '{u} cubes are more than 9. Ten cubes make a new rod: {eq}',
    'num.place100.step.bundled':
      '{u, plural, =0 {Now there are {t} rods and no cubes.} one {Now there are {t} rods and # cube.} other {Now there are {t} rods and # cubes.}}',
    'num.place100.step.unbundle':
      '{n} has {t} tens and {u, plural, one {# one} other {# ones}}. Swap one rod for 10 cubes.',
    'num.place100.step.unbundled':
      'The ones get 10 more: {eq}. So {n} is {t, plural, one {# ten} other {# tens}} and {ones} ones.',
    'num.place100.step.ones':
      'Ten cubes make one rod. {u, plural, =0 {{x} cubes make {t} rods.} one {{x} cubes make {t} rods and # cube.} other {{x} cubes make {t} rods and # cubes.}}',
    'num.place100.step.ones-result':
      '{u, plural, =0 {So {x} ones are {t} tens.} one {So {x} ones are {t} tens and # one.} other {So {x} ones are {t} tens and # ones.}}',
    'num.place100.step.hundred': 'Count the rods in tens: 10, 20, 30 … up to 100.',
    'num.place100.step.hundred-result': 'There are 10 rods. 100 is 10 tens.',
    'num.place100.hint.rods': 'One rod is as long as 10 cubes.',
    'num.place100.hint.count-on':
      'Count the rods in tens: 10, 20, 30 … Then go on counting the cubes.',
    'num.place100.hint.table': 'The left column counts the tens, the right one the ones.',
    'num.place100.hint.tens-first': 'Write the tens first, then the ones.',
    'num.place100.hint.word': 'Which ten do you hear: twenty, thirty, forty …?',
    'num.place100.hint.split': 'The tens digit counts the rods, the ones digit counts the cubes.',
    'num.place100.hint.expanded': 'Split {n} into tens and ones.',
    'num.place100.hint.tens-value':
      'How much is {t, plural, one {# ten} other {# tens}}? Count 10, 20, 30 …',
    'num.place100.hint.place': 'Is the digit in the tens place or in the ones place?',
    'num.place100.hint.ten-is': 'One ten is 10. Three tens are 30.',
    'num.place100.hint.bundle': 'Can you make a new rod from 10 cubes?',
    'num.place100.hint.bundle-rest':
      '{r, plural, =0 {{u} cubes are exactly 1 rod. How many rods are there now?} one {{u} cubes are 1 rod and # cube. How many rods are there now?} other {{u} cubes are 1 rod and # cubes. How many rods are there now?}}',
    'num.place100.hint.unbundle': 'Swap one rod for 10 cubes.',
    'num.place100.hint.unbundle-rest':
      '{u, plural, =0 {Then you have 10 cubes.} one {10 cubes join the # cube.} other {10 cubes join the # cubes.}}',
    'num.place100.hint.ones': 'Ten cubes make one rod.',
    'num.place100.hint.ones-tens': 'Count in tens up to {x}: 10, 20, 30 … How many tens fit in?',
    'num.place100.hint.hundred': 'Count in tens: 10, 20, 30 …',
    'num.place100.hint.hundred-steps': 'How many jumps of 10 are there from 0 to 100?',
    'num.place100.feedback.reversed':
      'Careful, the digits are swapped! Write the tens first, the {t}, then the ones, the {u}.',
    'num.place100.feedback.pieces': 'A ten is not 1 but 10. Count the tens like this: 10, 20, 30 …',
    'num.place100.feedback.digit-value':
      'The {t} is in the tens place. It counts {t, plural, one {# ten} other {# tens}}, so it is worth {tens}.',
    'num.place100.feedback.overfull': '{u} ones are more than 9. First make a ten from 10 ones.',
    'num.place100.lesson.rod': 'Ten cubes are as long as one rod. One rod is one ten.',
    'num.place100.lesson.count':
      'Here are 3 rods and 4 cubes. Count the rods in tens: 10, 20, 30. Then go on with the cubes: 31, 32, 33, 34.',
    'num.place100.lesson.digits':
      'In 34, the 3 counts the rods and the 4 counts the cubes. The place tells you what a digit counts.',
    'num.place100.lesson.say':
      'We say “thirty-four”: first the tens, then the ones. We write them in the same order: 34.',
    'num.place100.lesson.listen':
      'Listen for the ten: “thirty” is 3 tens, so write 3 in front. “Four” is 4 ones, so write 4 behind it.',
  },
  rm: {
    'num.place100.prompt.blocks': 'Tge dumber mussan las stangas ed ils cubets?',
    'num.place100.prompt.table': 'Tge dumber stat en la tabella da las posiziuns?',
    'num.place100.prompt.word': 'Scriva il dumber cun cifras: {word}',
    'num.place100.prompt.word.spoken': 'Scriva il dumber {word} cun cifras.',
    'num.place100.word':
      '{u, plural, =0 {{t, plural, =2 {ventg} =3 {trenta} =4 {quaranta} =5 {tschuncanta} =6 {sessanta} =7 {settanta} =8 {otganta} =9 {novanta} other {#}}} =1 {{t, plural, =2 {ventg} =3 {trent} =4 {quarant} =5 {tschuncant} =6 {sessant} =7 {settant} =8 {otgant} =9 {novant} other {#}}in} =8 {{t, plural, =2 {ventg} =3 {trent} =4 {quarant} =5 {tschuncant} =6 {sessant} =7 {settant} =8 {otgant} =9 {novant} other {#}}otg} other {{t, plural, =2 {ventga} =3 {trenta} =4 {quaranta} =5 {tschuncanta} =6 {sessanta} =7 {settanta} =8 {otganta} =9 {novanta} other {#}}{u, plural, =2 {dus} =3 {trais} =4 {quatter} =5 {tschintg} =6 {ses} =7 {set} =9 {nov} other {}}}}',
    'num.place100.prompt.split':
      'Cumplettescha: {n} = {tens} {tc, plural, one {dieschina} other {dieschinas}} e {ones} {oc, plural, one {unitad} other {unitads}}',
    'num.place100.prompt.split.spoken':
      '{ask, select, tens {{n} èn quantas dieschinas e {u, plural, one {# unitad} other {# unitads}}?} other {{n} èn {t, plural, one {# dieschina} other {# dieschinas}} e quantas unitads?}}',
    'num.place100.prompt.expanded': 'Cumplettescha: {eq}',
    'num.place100.prompt.expanded.spoken':
      '{ask, select, tens {{n} è quant plus {u}?} ones {{n} è {tens} plus quant?} other {Quant fa {tens} plus {u}?}}',
    'num.place100.prompt.value': 'Quant vala la cifra {d} en il dumber {n}?',
    'num.place100.prompt.bundle':
      '{t, plural, one {# stanga da diesch} other {# stangas da diesch}} e {u} cubets. Tge dumber è quai?',
    'num.place100.prompt.ones':
      '{u, plural, =0 {Cumplettescha: {x} unitads = {box} dieschinas} other {Cumplettescha: {x} unitads = {box} dieschinas e {u, plural, one {# unitad} other {# unitads}}}}',
    'num.place100.prompt.ones.spoken':
      '{u, plural, =0 {{x} unitads èn quantas dieschinas?} other {{x} unitads èn quantas dieschinas e {u, plural, one {# unitad} other {# unitads}}?}}',
    'num.place100.prompt.hundred': 'Cumplettescha: 100 = {box} dieschinas',
    'num.place100.prompt.hundred.spoken': '100 èn quantas dieschinas?',
    'num.place100.step.rods':
      '{t, plural, one {Ina stanga è ina dieschina: 10.} other {Mintga stanga è ina dieschina. # stangas fan {tens}.}}',
    'num.place100.step.cubes':
      '{u, plural, =0 {I na dat nagins cubets singuls: {sum}} one {Vitiers vegn # cubet: {sum}} other {Vitiers vegnan # cubets: {sum}}}',
    'num.place100.step.write':
      'Ti scrivas {x}: l’emprim la cifra {t} per las dieschinas, lura la cifra {u} per las unitads.',
    'num.place100.step.table':
      'Tar las dieschinas stat {t}: {t, plural, one {# dieschina è} other {# dieschinas èn}} {tens}. Tar las unitads stat {u}.',
    'num.place100.step.word':
      '{u, plural, =0 {Il dumber {word} ha {t} dieschinas e naginas unitads.} one {Il dumber {word} ha {t} dieschinas e # unitad.} other {Il dumber {word} ha {t} dieschinas e # unitads.}}',
    'num.place100.step.word-order': 'Ti audas l’emprim las dieschinas e las scrivas era l’emprim.',
    'num.place100.step.split':
      '{n} ha {t, plural, one {# dieschina} other {# dieschinas}} e {u, plural, one {# unitad} other {# unitads}}.',
    'num.place100.step.expanded':
      '{t, plural, one {# dieschina è} other {# dieschinas èn}} {tens}. Pia: {eq}',
    'num.place100.step.value-tens':
      'La cifra {t} stat tar las dieschinas. Ella dumbra {t, plural, one {# dieschina} other {# dieschinas}}, pia vala ella {tens}.',
    'num.place100.step.value-ones':
      'La cifra {u} stat tar las unitads. Ella dumbra {u, plural, one {# unitad} other {# unitads}}, pia vala ella {u}.',
    'num.place100.step.bundle':
      '{u} cubets èn dapli che 9. Ord 10 cubets dat quai ina nova stanga: {eq}',
    'num.place100.step.bundled':
      '{u, plural, =0 {Ussa èn quai {t} stangas e nagins cubets.} one {Ussa èn quai {t} stangas e # cubet.} other {Ussa èn quai {t} stangas e # cubets.}}',
    'num.place100.step.unbundle':
      '{n} ha {t} dieschinas e {u, plural, one {# unitad} other {# unitads}}. Barata ina stanga cunter 10 cubets.',
    'num.place100.step.unbundled':
      'Tar las unitads vegnan 10 vitiers: {eq}. Pia èn {n} precis {t, plural, one {# dieschina} other {# dieschinas}} e {ones} unitads.',
    'num.place100.step.ones':
      'Ord 10 cubets dat quai ina stanga. {u, plural, =0 {{x} cubets dattan {t} stangas.} one {{x} cubets dattan {t} stangas e # cubet.} other {{x} cubets dattan {t} stangas e # cubets.}}',
    'num.place100.step.ones-result':
      '{u, plural, =0 {Pia èn {x} unitads precis {t} dieschinas.} one {Pia èn {x} unitads precis {t} dieschinas e # unitad.} other {Pia èn {x} unitads precis {t} dieschinas e # unitads.}}',
    'num.place100.step.hundred': 'Dumbra las stangas en dieschinas: 10, 20, 30 … fin 100.',
    'num.place100.step.hundred-result': 'I èn 10 stangas. 100 èn 10 dieschinas.',
    'num.place100.hint.rods': 'Ina stanga è uschè lunga sco 10 cubets.',
    'num.place100.hint.count-on':
      'Dumbra las stangas en dieschinas: 10, 20, 30 … Lura dumbra vinavant ils cubets.',
    'num.place100.hint.table':
      'La colonna a sanestra dumbra las dieschinas, quella a dretga las unitads.',
    'num.place100.hint.tens-first': 'Scriva l’emprim las dieschinas, lura las unitads.',
    'num.place100.hint.word': 'Tge dieschina audas ti: ventg, trenta, quaranta …?',
    'num.place100.hint.split':
      'La cifra da las dieschinas dumbra las stangas, la cifra da las unitads ils cubets.',
    'num.place100.hint.expanded': 'Decumpona {n} en dieschinas ed unitads.',
    'num.place100.hint.tens-value':
      'Quant fan {t, plural, one {# dieschina} other {# dieschinas}}? Dumbra 10, 20, 30 …',
    'num.place100.hint.place': 'Stat la cifra tar las dieschinas u tar las unitads?',
    'num.place100.hint.ten-is': 'Ina dieschina è 10. Trais dieschinas èn 30.',
    'num.place100.hint.bundle': 'Pos ti far ord 10 cubets ina nova stanga?',
    'num.place100.hint.bundle-rest':
      '{r, plural, =0 {{u} cubets èn precis 1 stanga. Quantas stangas èn quai ussa?} one {{u} cubets èn 1 stanga e # cubet. Quantas stangas èn quai ussa?} other {{u} cubets èn 1 stanga e # cubets. Quantas stangas èn quai ussa?}}',
    'num.place100.hint.unbundle': 'Barata ina stanga cunter 10 cubets.',
    'num.place100.hint.unbundle-rest':
      '{u, plural, =0 {Lura has ti 10 cubets.} one {Tar il # cubet vegnan 10 vitiers.} other {Tar ils # cubets vegnan 10 vitiers.}}',
    'num.place100.hint.ones': 'Ord 10 cubets dat quai ina stanga.',
    'num.place100.hint.ones-tens':
      'Dumbra en dieschinas fin {x}: 10, 20, 30 … Quantas dieschinas han plaz?',
    'num.place100.hint.hundred': 'Dumbra en dieschinas: 10, 20, 30 …',
    'num.place100.hint.hundred-steps': 'Quants sigls da 10 èn quai da 0 fin 100?',
    'num.place100.feedback.reversed':
      'Attenziun, ti has barattà las cifras! Scriva l’emprim las dieschinas, la cifra {t}, lura las unitads, la cifra {u}.',
    'num.place100.feedback.pieces':
      'Ina dieschina na vala betg 1, mabain 10. Dumbra las dieschinas uschia: 10, 20, 30 …',
    'num.place100.feedback.digit-value':
      'La cifra {t} stat tar las dieschinas. Ella dumbra {t, plural, one {# dieschina} other {# dieschinas}}, pia vala ella {tens}.',
    'num.place100.feedback.overfull':
      '{u} unitads èn dapli che 9. Fa l’emprim ord 10 unitads ina dieschina.',
    'num.place100.lesson.rod':
      'Diesch cubets èn uschè lungs sco ina stanga. Ina stanga è ina dieschina.',
    'num.place100.lesson.count':
      'Qua èn 3 stangas e 4 cubets. Las stangas dumbras ti en dieschinas: 10, 20, 30. Ils cubets dumbras ti vinavant: 31, 32, 33, 34.',
    'num.place100.lesson.digits':
      'En 34 dumbra la cifra 3 las stangas e la cifra 4 ils cubets. La posiziun di tge che la cifra dumbra.',
    'num.place100.lesson.say':
      'Nus dischain «trentaquatter»: l’emprim las dieschinas, lura las unitads. Nus scrivain en il medem urden: 34.',
    'num.place100.lesson.listen':
      'Taidla la dieschina: «trenta» èn 3 dieschinas, ti scrivas 3 davant. «Quatter» èn 4 unitads, ti scrivas 4 davos.',
  },
}
