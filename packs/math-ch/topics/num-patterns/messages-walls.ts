/** Messages of num.walls (vocabulary: theory.md section 9). Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const wallMessages: Messages = {
  'de-CH': {
    'num.walls.prompt.cell':
      'Zahlenmauer: Jeder Stein ist die Summe der zwei Steine darunter. Welche Zahl gehört in den Stein mit dem Fragezeichen?',
    'num.walls.prompt.knobel':
      'Knobelmauer: Jeder Stein ist die Summe der zwei Steine darunter. Welche Zahl gehört in den mittleren Stein unten?',
    'num.walls.prompt.change':
      '{stone, select, left {Der linke Stein} middle {Der mittlere Stein} right {Der rechte Stein} second {Der zweite Stein von links} other {Der dritte Stein von links}} unten wird um {by} grösser. Was passiert mit dem obersten Stein?',
    'num.walls.option.change': '{c, plural, =0 {Er bleibt gleich.} other {Er wird um # grösser.}}',
    'num.walls.step.rule':
      'Jeder Stein ist die Summe der zwei Steine darunter. Nach oben addierst du, nach unten subtrahierst du.',
    'num.walls.step.add': '{left} und {right} ergeben den Stein darüber: {eq}',
    'num.walls.step.sub': '{above} ist {known} und wie viel? {eq}',
    'num.walls.step.check': 'Probe: {eq}. Es stimmt.',
    'num.walls.step.knobel-rule':
      'Oben steht {top}, unten aussen {a} und {c}. Den mittleren Stein findest du durch Probieren.',
    'num.walls.step.try':
      'Probiere für den mittleren Stein {g}. Dann stehen in der Mitte {left} und {right} und oben {top}.',
    'num.walls.step.adjust':
      'Oben steht {tryTop} statt {top}: {d} zu {dir, select, more {viel} other {wenig}}. Der mittlere Stein zählt doppelt. Mache ihn also um {h} {dir, select, more {kleiner} other {grösser}}.',
    'num.walls.step.fits': 'Mit {b}: In der Mitte stehen {left} und {right}, oben {eq}. Es stimmt.',
    'num.walls.step.short': 'Kurz: {first}. Der mittlere Stein ist die Hälfte davon: {second}',
    'num.walls.step.change-new':
      '{stone, select, left {Der linke Stein} middle {Der mittlere Stein} right {Der rechte Stein} second {Der zweite Stein von links} other {Der dritte Stein von links}} wird von {old} zu {now}. Rechne die Mauer neu: Oben steht jetzt {top2} statt {top}.',
    'num.walls.step.change-why':
      '{times, plural, one {Ein Stein am Rand zählt für den obersten Stein nur einmal.} =2 {Der mittlere Stein trägt beide Steine der Mitte. Er zählt für den obersten Stein doppelt.} other {Dieser Stein zählt für den obersten Stein dreimal.}}',
    'num.walls.step.change-result': 'Der oberste Stein wird um {c} grösser: {eq}',
    'num.walls.hint.find':
      'Suche einen Stein, bei dem du zwei von drei Zahlen kennst: zwei Steine nebeneinander und den Stein darüber.',
    'num.walls.hint.add': 'Über {left} und {right} steht ihre Summe.',
    'num.walls.hint.sub': '{above} ist {known} und wie viel?',
    'num.walls.hint.try': 'Probiere eine Zahl für den mittleren Stein und rechne nach oben.',
    'num.walls.hint.twice':
      'Der mittlere Stein zählt doppelt. {expr} ist das Doppelte des mittleren Steins.',
    'num.walls.hint.rebuild': 'Rechne die Mauer mit dem neuen Stein aus.',
    'num.walls.hint.follow':
      'Folge dem Stein nach oben: In wie viele Steine der Mitte geht er ein?',
    'num.walls.feedback.add-down':
      'Nach unten subtrahierst du. Prüfe: {known} und {wrong} ergeben nicht {above}.',
    'num.walls.feedback.top-sum':
      'Der oberste Stein ist nicht die Summe der unteren Reihe. Rechne zuerst die Steine dazwischen aus.',
    'num.walls.feedback.knobel-twice':
      '{eq} ist das Doppelte des mittleren Steins, denn er zählt doppelt. Nimm die Hälfte davon.',
    'num.walls.feedback.change-once':
      '{times, plural, =2 {Der mittlere Stein steckt in beiden Steinen der Mitte. Deshalb zählt er für den obersten Stein doppelt.} other {Dieser Stein steckt in zwei Steinen darüber und zählt für den obersten Stein dreimal.}}',
  },
  'fr-CH': {
    'num.walls.prompt.cell': `Mur de nombres${NBSP}: chaque brique est la somme des deux briques en dessous. Quel nombre va dans la brique avec le point d’interrogation${NNBSP}?`,
    'num.walls.prompt.knobel': `Mur casse-tête${NBSP}: chaque brique est la somme des deux briques en dessous. Quel nombre va dans la brique du milieu, en bas${NNBSP}?`,
    'num.walls.prompt.change': `{stone, select, left {La brique de gauche} middle {La brique du milieu} right {La brique de droite} second {La deuxième brique depuis la gauche} other {La troisième brique depuis la gauche}} en bas augmente de {by}. Que se passe-t-il pour la brique du haut${NNBSP}?`,
    'num.walls.option.change': '{c, plural, =0 {Elle reste la même.} other {Elle augmente de #.}}',
    'num.walls.step.rule':
      'Chaque brique est la somme des deux briques en dessous. Vers le haut, tu additionnes. Vers le bas, tu soustrais.',
    'num.walls.step.add': `{left} et {right} donnent la brique au-dessus${NBSP}: {eq}`,
    'num.walls.step.sub': `{above}, c’est {known} et combien${NNBSP}? {eq}`,
    'num.walls.step.check': `Vérification${NBSP}: {eq}. C’est juste.`,
    'num.walls.step.knobel-rule':
      'En haut, il y a {top}, en bas aux bords {a} et {c}. Tu trouves la brique du milieu en essayant.',
    'num.walls.step.try':
      'Essaie {g} pour la brique du milieu. Alors la rangée du milieu donne {left} et {right}, et le haut {top}.',
    'num.walls.step.adjust': `En haut, il y a {tryTop} au lieu de {top}${NBSP}: {d} de {dir, select, more {trop} other {moins}}. La brique du milieu compte deux fois. Rends-la donc {dir, select, more {plus petite} other {plus grande}} de {h}.`,
    'num.walls.step.fits': `Avec {b}${NBSP}: au milieu {left} et {right}, en haut {eq}. C’est juste.`,
    'num.walls.step.short': `En bref${NBSP}: {first}. La brique du milieu en est la moitié${NBSP}: {second}`,
    'num.walls.step.change-new': `{stone, select, left {La brique de gauche} middle {La brique du milieu} right {La brique de droite} second {La deuxième brique depuis la gauche} other {La troisième brique depuis la gauche}} passe de {old} à {now}. Calcule à nouveau le mur${NBSP}: en haut, il y a maintenant {top2} au lieu de {top}.`,
    'num.walls.step.change-why':
      '{times, plural, =2 {La brique du milieu porte les deux briques de la rangée du milieu. Elle compte deux fois pour la brique du haut.} one {Une brique au bord ne compte qu’une fois pour la brique du haut.} other {Cette brique compte trois fois pour la brique du haut.}}',
    'num.walls.step.change-result': `La brique du haut augmente de {c}${NBSP}: {eq}`,
    'num.walls.hint.find': `Cherche une brique dont tu connais deux nombres sur trois${NBSP}: deux briques voisines et la brique au-dessus.`,
    'num.walls.hint.add': 'Au-dessus de {left} et {right}, il y a leur somme.',
    'num.walls.hint.sub': `{above}, c’est {known} et combien${NNBSP}?`,
    'num.walls.hint.try': 'Essaie un nombre pour la brique du milieu et calcule vers le haut.',
    'num.walls.hint.twice':
      'La brique du milieu compte deux fois. {expr}, c’est le double de la brique du milieu.',
    'num.walls.hint.rebuild': 'Calcule le mur avec la nouvelle brique.',
    'num.walls.hint.follow': `Suis la brique vers le haut${NBSP}: dans combien de briques de la rangée du milieu entre-t-elle${NNBSP}?`,
    'num.walls.feedback.add-down': `Vers le bas, tu soustrais. Vérifie${NBSP}: {known} et {wrong} ne donnent pas {above}.`,
    'num.walls.feedback.top-sum':
      'La brique du haut n’est pas la somme de la rangée du bas. Calcule d’abord les briques entre les deux.',
    'num.walls.feedback.knobel-twice':
      '{eq}, c’est le double de la brique du milieu, car elle compte deux fois. Prends-en la moitié.',
    'num.walls.feedback.change-once':
      '{times, plural, =2 {La brique du milieu se trouve sous les deux briques de la rangée du milieu. C’est pourquoi elle compte deux fois pour la brique du haut.} other {Cette brique se trouve sous deux briques et compte trois fois pour la brique du haut.}}',
  },
  'it-CH': {
    'num.walls.prompt.cell':
      'Muro di numeri: ogni mattone è la somma dei due mattoni sotto. Quale numero va nel mattone con il punto di domanda?',
    'num.walls.prompt.knobel':
      'Muro rompicapo: ogni mattone è la somma dei due mattoni sotto. Quale numero va nel mattone di mezzo, in basso?',
    'num.walls.prompt.change':
      '{stone, select, left {Il mattone di sinistra} middle {Il mattone di mezzo} right {Il mattone di destra} second {Il secondo mattone da sinistra} other {Il terzo mattone da sinistra}} in basso aumenta di {by}. Che cosa succede al mattone in cima?',
    'num.walls.option.change': '{c, plural, =0 {Resta uguale.} other {Aumenta di #.}}',
    'num.walls.step.rule':
      'Ogni mattone è la somma dei due mattoni sotto. Verso l’alto addizioni, verso il basso sottrai.',
    'num.walls.step.add': '{left} e {right} danno il mattone sopra: {eq}',
    'num.walls.step.sub': '{above} è {known} più quanto? {eq}',
    'num.walls.step.check': 'Prova: {eq}. È giusto.',
    'num.walls.step.knobel-rule':
      'In cima c’è {top}, in basso ai lati {a} e {c}. Il mattone di mezzo lo trovi provando.',
    'num.walls.step.try':
      'Prova {g} per il mattone di mezzo. Allora nella fila di mezzo ci sono {left} e {right}, e in cima {top}.',
    'num.walls.step.adjust':
      'In cima c’è {tryTop} invece di {top}: {d} {dir, select, more {di troppo} other {in meno}}. Il mattone di mezzo conta due volte. Quindi rendilo {dir, select, more {più piccolo} other {più grande}} di {h}.',
    'num.walls.step.fits': 'Con {b}: nella fila di mezzo {left} e {right}, in cima {eq}. È giusto.',
    'num.walls.step.short': 'In breve: {first}. Il mattone di mezzo ne è la metà: {second}',
    'num.walls.step.change-new':
      '{stone, select, left {Il mattone di sinistra} middle {Il mattone di mezzo} right {Il mattone di destra} second {Il secondo mattone da sinistra} other {Il terzo mattone da sinistra}} passa da {old} a {now}. Ricalcola il muro: in cima ora c’è {top2} invece di {top}.',
    'num.walls.step.change-why':
      '{times, plural, one {Un mattone sul bordo conta una volta sola per il mattone in cima.} =2 {Il mattone di mezzo sostiene i due mattoni della fila di mezzo. Conta due volte per il mattone in cima.} other {Questo mattone conta tre volte per il mattone in cima.}}',
    'num.walls.step.change-result': 'Il mattone in cima aumenta di {c}: {eq}',
    'num.walls.hint.find':
      'Cerca un mattone di cui conosci due numeri su tre: due mattoni vicini e il mattone sopra.',
    'num.walls.hint.add': 'Sopra {left} e {right} c’è la loro somma.',
    'num.walls.hint.sub': '{above} è {known} più quanto?',
    'num.walls.hint.try': 'Prova un numero per il mattone di mezzo e calcola verso l’alto.',
    'num.walls.hint.twice':
      'Il mattone di mezzo conta due volte. {expr} è il doppio del mattone di mezzo.',
    'num.walls.hint.rebuild': 'Calcola il muro con il nuovo mattone.',
    'num.walls.hint.follow':
      'Segui il mattone verso l’alto: in quanti mattoni della fila di mezzo entra?',
    'num.walls.feedback.add-down':
      'Verso il basso sottrai. Controlla: {known} e {wrong} non danno {above}.',
    'num.walls.feedback.top-sum':
      'Il mattone in cima non è la somma della fila in basso. Calcola prima i mattoni in mezzo.',
    'num.walls.feedback.knobel-twice':
      '{eq} è il doppio del mattone di mezzo, perché conta due volte. Prendine la metà.',
    'num.walls.feedback.change-once':
      '{times, plural, =2 {Il mattone di mezzo sta sotto i due mattoni della fila di mezzo. Per questo conta due volte per il mattone in cima.} other {Questo mattone sta sotto due mattoni e conta tre volte per il mattone in cima.}}',
  },
  en: {
    'num.walls.prompt.cell':
      'Number wall: each brick is the sum of the two bricks below it. Which number goes in the brick with the question mark?',
    'num.walls.prompt.knobel':
      'Puzzle wall: each brick is the sum of the two bricks below it. Which number goes in the middle brick at the bottom?',
    'num.walls.prompt.change':
      '{stone, select, left {The left brick} middle {The middle brick} right {The right brick} second {The second brick from the left} other {The third brick from the left}} at the bottom grows by {by}. What happens to the top brick?',
    'num.walls.option.change': '{c, plural, =0 {It stays the same.} other {It grows by #.}}',
    'num.walls.step.rule':
      'Each brick is the sum of the two bricks below it. Going up, you add. Going down, you subtract.',
    'num.walls.step.add': '{left} and {right} make the brick above: {eq}',
    'num.walls.step.sub': '{above} is {known} and how many more? {eq}',
    'num.walls.step.check': 'Check: {eq}. It fits.',
    'num.walls.step.knobel-rule':
      'The top is {top}, the outer bricks at the bottom are {a} and {c}. You find the middle brick by trying.',
    'num.walls.step.try':
      'Try {g} for the middle brick. Then the middle row is {left} and {right}, and the top is {top}.',
    'num.walls.step.adjust':
      'The top is {tryTop} instead of {top}: {d} too {dir, select, more {many} other {few}}. The middle brick counts twice. So make it {h} {dir, select, more {smaller} other {bigger}}.',
    'num.walls.step.fits': 'With {b}: the middle row is {left} and {right}, the top {eq}. It fits.',
    'num.walls.step.short': 'Short way: {first}. The middle brick is half of that: {second}',
    'num.walls.step.change-new':
      '{stone, select, left {The left brick} middle {The middle brick} right {The right brick} second {The second brick from the left} other {The third brick from the left}} goes from {old} to {now}. Work out the wall again: the top is now {top2} instead of {top}.',
    'num.walls.step.change-why':
      '{times, plural, one {A brick at the edge counts only once for the top brick.} =2 {The middle brick carries both bricks of the middle row. It counts twice for the top brick.} other {This brick counts three times for the top brick.}}',
    'num.walls.step.change-result': 'The top brick grows by {c}: {eq}',
    'num.walls.hint.find':
      'Look for a brick where you know two of three numbers: two bricks side by side and the brick above them.',
    'num.walls.hint.add': 'Above {left} and {right} is their sum.',
    'num.walls.hint.sub': '{above} is {known} and how many more?',
    'num.walls.hint.try': 'Try a number for the middle brick and work upwards.',
    'num.walls.hint.twice': 'The middle brick counts twice. {expr} is double the middle brick.',
    'num.walls.hint.rebuild': 'Work out the wall with the new brick.',
    'num.walls.hint.follow':
      'Follow the brick upwards: how many bricks of the middle row does it go into?',
    'num.walls.feedback.add-down':
      'Going down, you subtract. Check: {known} and {wrong} do not make {above}.',
    'num.walls.feedback.top-sum':
      'The top brick is not the sum of the bottom row. Work out the bricks in between first.',
    'num.walls.feedback.knobel-twice':
      '{eq} is double the middle brick, because it counts twice. Take half of it.',
    'num.walls.feedback.change-once':
      '{times, plural, =2 {The middle brick is under both bricks of the middle row. That is why it counts twice for the top brick.} other {This brick is under two bricks and counts three times for the top brick.}}',
  },
  rm: {
    'num.walls.prompt.cell':
      'Mir da dumbers: Mintga crap è la summa dals dus craps sutvart. Tge dumber tutga en il crap cun il segn da dumonda?',
    'num.walls.prompt.knobel':
      'Mir da pensar: Mintga crap è la summa dals dus craps sutvart. Tge dumber tutga en il crap dal mez giusut?',
    'num.walls.prompt.change':
      '{stone, select, left {Il crap a sanestra} middle {Il crap dal mez} right {Il crap a dretga} second {Il segund crap da sanestra} other {Il terz crap da sanestra}} giusut daventa {by} pli grond. Tge capita cun il crap sisum?',
    'num.walls.option.change':
      '{c, plural, =0 {El resta tuttina.} other {El daventa # pli grond.}}',
    'num.walls.step.rule':
      'Mintga crap è la summa dals dus craps sutvart. Ensi fas ti plus, engiu fas ti minus.',
    'num.walls.step.add': '{left} e {right} dattan il crap survart: {eq}',
    'num.walls.step.sub': '{above} è {known} e quant? {eq}',
    'num.walls.step.check': 'Cumprova: {eq}. Igl è endretg.',
    'num.walls.step.knobel-rule':
      'Sisum stat {top}, giusut a l’ur {a} e {c}. Il crap dal mez chattas ti cun empruvar.',
    'num.walls.step.try':
      'Emprova {g} per il crap dal mez. Lura stattan en la retscha dal mez {left} e {right}, e sisum {top}.',
    'num.walls.step.adjust':
      'Sisum stat {tryTop} empè da {top}: {d} memia {dir, select, more {bler} other {pauc}}. Il crap dal mez dumbra dubel. Fa el pia {h} pli {dir, select, more {pitschen} other {grond}}.',
    'num.walls.step.fits':
      'Cun {b}: en la retscha dal mez {left} e {right}, sisum {eq}. Igl è endretg.',
    'num.walls.step.short': 'Curt: {first}. Il crap dal mez è la mesadad: {second}',
    'num.walls.step.change-new':
      '{stone, select, left {Il crap a sanestra} middle {Il crap dal mez} right {Il crap a dretga} second {Il segund crap da sanestra} other {Il terz crap da sanestra}} va da {old} a {now}. Quinta il mir da nov: Sisum stat ussa {top2} empè da {top}.',
    'num.walls.step.change-why':
      '{times, plural, one {In crap a l’ur dumbra per il crap sisum mo ina giada.} =2 {Il crap dal mez porta omadus craps da la retscha dal mez. El dumbra dubel per il crap sisum.} other {Quest crap dumbra trais giadas per il crap sisum.}}',
    'num.walls.step.change-result': 'Il crap sisum daventa {c} pli grond: {eq}',
    'num.walls.hint.find':
      'Tschertga in crap, nua che ti enconuschas dus da trais dumbers: dus craps in sper l’auter ed il crap survart.',
    'num.walls.hint.add': 'Sur {left} e {right} stat lur summa.',
    'num.walls.hint.sub': '{above} è {known} e quant?',
    'num.walls.hint.try': 'Emprova in dumber per il crap dal mez e quinta ensi.',
    'num.walls.hint.twice': 'Il crap dal mez dumbra dubel. {expr} è il dubel dal crap dal mez.',
    'num.walls.hint.rebuild': 'Quinta il mir cun il nov crap.',
    'num.walls.hint.follow': 'Suonda il crap ensi: En quants craps da la retscha dal mez va el?',
    'num.walls.feedback.add-down':
      'Engiu fas ti minus. Controllescha: {known} e {wrong} na dattan betg {above}.',
    'num.walls.feedback.top-sum':
      'Il crap sisum n’è betg la summa da la retscha giusut. Quinta l’emprim ils craps dal mez.',
    'num.walls.feedback.knobel-twice':
      '{eq} è il dubel dal crap dal mez, perquai ch’el dumbra dubel. Prenda la mesadad.',
    'num.walls.feedback.change-once':
      '{times, plural, =2 {Il crap dal mez è sut omadus craps da la retscha dal mez. Perquai dumbra el dubel per il crap sisum.} other {Quest crap è sut dus craps e dumbra trais giadas per il crap sisum.}}',
  },
}
