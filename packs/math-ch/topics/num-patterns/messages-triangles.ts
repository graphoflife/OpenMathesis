/** Messages of num.triangles (vocabulary: theory.md section 9). Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const triangleMessages: Messages = {
  'de-CH': {
    'num.triangles.prompt.cell':
      'Rechendreieck: In jedem Aussenfeld steht die Summe der zwei Innenfelder an dieser Seite. Welche Zahl gehört in das Feld mit dem Fragezeichen?',
    'num.triangles.prompt.dots':
      'Rechendreieck: In jedem Aussenfeld steht, wie viele Punkte die zwei Innenfelder an dieser Seite zusammen haben. Welche Zahl gehört in das Feld mit dem Fragezeichen?',
    'num.triangles.prompt.knobel':
      'Knobeldreieck: Alle Aussenfelder sind gegeben. Jedes ist die Summe der zwei Innenfelder an seiner Seite. Welche Zahl gehört in das Innenfeld mit dem Fragezeichen?',
    'num.triangles.prompt.change':
      'Das Innenfeld {field, select, top {oben} left {unten links} other {unten rechts}} wird um {by} grösser. Was passiert mit {box, select, left {dem linken Aussenfeld} bottom {dem unteren Aussenfeld} right {dem rechten Aussenfeld} other {der Summe aller drei Aussenfelder}}?',
    'num.triangles.option.change':
      '{c, plural, =0 {Es bleibt gleich.} other {Es wird um # grösser.}}',
    'num.triangles.step.rule':
      'In jedem Aussenfeld steht die Summe der zwei Innenfelder an dieser Seite. Fehlt ein Innenfeld, subtrahierst du.',
    'num.triangles.step.rule-dots':
      'Zähle die Punkte der zwei Innenfelder an einer Seite zusammen. Das Ergebnis gehört ins Aussenfeld.',
    'num.triangles.step.add': '{left} und {right} liegen an derselben Seite: {eq}',
    'num.triangles.step.sub': 'Aussen steht {box}, innen daneben {known}. Es fehlen: {eq}',
    'num.triangles.step.check': 'Probe: {eq}. Es stimmt.',
    'num.triangles.step.knobel-rule':
      'Alle Aussenfelder sind gegeben. Probiere eine Zahl für das gesuchte Feld und verbessere sie.',
    'num.triangles.step.try':
      'Probiere {g}. Dann gehören in die zwei Nachbarfelder: {first} und {second}',
    'num.triangles.step.test':
      'Die zwei Nachbarfelder ergeben zusammen {eq}. Im Aussenfeld gegenüber steht aber {target}: {d} zu {dir, select, more {viel} other {wenig}}.',
    'num.triangles.step.adjust':
      'Wird das gesuchte Feld um 1 grösser, werden beide Nachbarfelder um 1 kleiner. Mache es also um {h} {dir, select, more {grösser} other {kleiner}}: {x}.',
    'num.triangles.step.short':
      'Kurz: Jedes Innenfeld zählt für zwei Aussenfelder. {sum} ist das Doppelte aller drei Innenfelder, zusammen sind sie also {half}. Ohne die zwei anderen Innenfelder: {eq}',
    'num.triangles.step.change-new':
      'Das Innenfeld {field, select, top {oben} left {unten links} other {unten rechts}} wird von {old} zu {now}. Rechne die Aussenfelder neu aus.',
    'num.triangles.step.change-why':
      '{why, select, all {Jedes Innenfeld liegt an zwei Seiten. Es zählt für zwei Aussenfelder: Die Summe wird zweimal um {by} grösser.} touches {Das Innenfeld liegt an der Seite dieses Aussenfelds. Das Aussenfeld wird gleich viel grösser wie das Innenfeld.} other {Das Innenfeld liegt gegenüber von diesem Aussenfeld. Es gehört nicht zu dieser Seite.}}',
    'num.triangles.hint.find':
      'Suche eine Seite, bei der du zwei von drei Zahlen kennst: zwei Innenfelder oder ein Innenfeld und das Aussenfeld.',
    'num.triangles.hint.add': 'Ins Aussenfeld gehört {left} plus {right}.',
    'num.triangles.hint.sub': '{box} ist {known} und wie viel?',
    'num.triangles.hint.try':
      'Probiere eine Zahl für das gesuchte Feld. Rechne die zwei Nachbarfelder aus und prüfe mit dem dritten Aussenfeld.',
    'num.triangles.hint.twice':
      'Jedes Innenfeld zählt doppelt: {sum}. Alle drei Innenfelder zusammen sind also {half}.',
    'num.triangles.hint.rebuild': 'Rechne die Aussenfelder mit der neuen Zahl aus.',
    'num.triangles.hint.sides':
      'An welchen zwei Seiten liegt das Innenfeld {field, select, top {oben} left {unten links} other {unten rechts}}?',
    'num.triangles.feedback.add-instead':
      'Im Aussenfeld steht schon die Summe. Innen fehlt ein Teil: {box} ist {known} und wie viel?',
    'num.triangles.feedback.halve-outer':
      'Die zwei Innenfelder an einer Seite sind nicht gleich gross. Probiere deine Zahl und prüfe mit allen drei Aussenfeldern.',
  },
  'fr-CH': {
    'num.triangles.prompt.cell': `Triangle de calcul${NBSP}: chaque case extérieure contient la somme des deux cases intérieures de son côté. Quel nombre va dans la case avec le point d’interrogation${NNBSP}?`,
    'num.triangles.prompt.dots': `Triangle de calcul${NBSP}: chaque case extérieure indique combien de points ont ensemble les deux cases intérieures de son côté. Quel nombre va dans la case avec le point d’interrogation${NNBSP}?`,
    'num.triangles.prompt.knobel': `Triangle casse-tête${NBSP}: toutes les cases extérieures sont données. Chacune est la somme des deux cases intérieures de son côté. Quel nombre va dans la case intérieure avec le point d’interrogation${NNBSP}?`,
    'num.triangles.prompt.change': `La case intérieure {field, select, top {du haut} left {en bas à gauche} other {en bas à droite}} augmente de {by}. Que se passe-t-il pour {box, select, left {la case extérieure de gauche} bottom {la case extérieure du bas} right {la case extérieure de droite} other {la somme des trois cases extérieures}}${NNBSP}?`,
    'num.triangles.option.change':
      '{c, plural, =0 {Elle reste la même.} other {Elle augmente de #.}}',
    'num.triangles.step.rule':
      'Chaque case extérieure contient la somme des deux cases intérieures de son côté. S’il manque une case intérieure, tu soustrais.',
    'num.triangles.step.rule-dots':
      'Compte ensemble les points des deux cases intérieures d’un côté. Le résultat va dans la case extérieure.',
    'num.triangles.step.add': `{left} et {right} sont du même côté${NBSP}: {eq}`,
    'num.triangles.step.sub': `Dehors, il y a {box}, dedans à côté {known}. Il manque${NBSP}: {eq}`,
    'num.triangles.step.check': `Vérification${NBSP}: {eq}. C’est juste.`,
    'num.triangles.step.knobel-rule':
      'Toutes les cases extérieures sont données. Essaie un nombre pour la case cherchée et ajuste-le.',
    'num.triangles.step.try': `Essaie {g}. Alors les deux cases voisines contiennent${NBSP}: {first} et {second}`,
    'num.triangles.step.test': `Ensemble, les deux cases voisines donnent {eq}. Mais la case extérieure en face indique {target}${NBSP}: {d} de {dir, select, more {trop} other {moins}}.`,
    'num.triangles.step.adjust': `Si la case cherchée augmente de 1, les deux cases voisines diminuent de 1. Rends-la donc {dir, select, more {plus grande} other {plus petite}} de {h}${NBSP}: {x}.`,
    'num.triangles.step.short': `En bref${NBSP}: chaque case intérieure compte pour deux cases extérieures. {sum}, c’est le double des trois cases intérieures${NBSP}; ensemble, elles font donc {half}. Sans les deux autres cases intérieures${NBSP}: {eq}`,
    'num.triangles.step.change-new':
      'La case intérieure {field, select, top {du haut} left {en bas à gauche} other {en bas à droite}} passe de {old} à {now}. Calcule à nouveau les cases extérieures.',
    'num.triangles.step.change-why': `{why, select, all {Chaque case intérieure touche deux côtés. Elle compte pour deux cases extérieures${NBSP}: la somme augmente deux fois de {by}.} touches {La case intérieure est du côté de cette case extérieure. La case extérieure augmente autant que la case intérieure.} other {La case intérieure est en face de cette case extérieure. Elle n’appartient pas à ce côté.}}`,
    'num.triangles.hint.find': `Cherche un côté dont tu connais deux nombres sur trois${NBSP}: deux cases intérieures, ou une case intérieure et la case extérieure.`,
    'num.triangles.hint.add': 'Dans la case extérieure va {left} plus {right}.',
    'num.triangles.hint.sub': `{box}, c’est {known} et combien${NNBSP}?`,
    'num.triangles.hint.try':
      'Essaie un nombre pour la case cherchée. Calcule les deux cases voisines et vérifie avec la troisième case extérieure.',
    'num.triangles.hint.twice': `Chaque case intérieure compte deux fois${NBSP}: {sum}. Les trois cases intérieures font donc ensemble {half}.`,
    'num.triangles.hint.rebuild': 'Calcule les cases extérieures avec le nouveau nombre.',
    'num.triangles.hint.sides': `De quels deux côtés la case intérieure {field, select, top {du haut} left {en bas à gauche} other {en bas à droite}} fait-elle partie${NNBSP}?`,
    'num.triangles.feedback.add-instead': `La case extérieure contient déjà la somme. Dedans, il manque une partie${NBSP}: {box}, c’est {known} et combien${NNBSP}?`,
    'num.triangles.feedback.halve-outer':
      'Les deux cases intérieures d’un côté ne sont pas forcément égales. Essaie ton nombre et vérifie avec les trois cases extérieures.',
  },
  'it-CH': {
    'num.triangles.prompt.cell':
      'Triangolo di calcolo: ogni casella esterna contiene la somma delle due caselle interne del suo lato. Quale numero va nella casella con il punto di domanda?',
    'num.triangles.prompt.dots':
      'Triangolo di calcolo: ogni casella esterna dice quanti punti hanno insieme le due caselle interne del suo lato. Quale numero va nella casella con il punto di domanda?',
    'num.triangles.prompt.knobel':
      'Triangolo rompicapo: tutte le caselle esterne sono date. Ognuna è la somma delle due caselle interne del suo lato. Quale numero va nella casella interna con il punto di domanda?',
    'num.triangles.prompt.change':
      'La casella interna {field, select, top {in alto} left {in basso a sinistra} other {in basso a destra}} aumenta di {by}. Che cosa succede {box, select, left {alla casella esterna di sinistra} bottom {alla casella esterna in basso} right {alla casella esterna di destra} other {alla somma delle tre caselle esterne}}?',
    'num.triangles.option.change': '{c, plural, =0 {Resta uguale.} other {Aumenta di #.}}',
    'num.triangles.step.rule':
      'Ogni casella esterna contiene la somma delle due caselle interne del suo lato. Se manca una casella interna, sottrai.',
    'num.triangles.step.rule-dots':
      'Conta insieme i punti delle due caselle interne di un lato. Il risultato va nella casella esterna.',
    'num.triangles.step.add': '{left} e {right} stanno sullo stesso lato: {eq}',
    'num.triangles.step.sub': 'Fuori c’è {box}, dentro accanto {known}. Mancano: {eq}',
    'num.triangles.step.check': 'Prova: {eq}. È giusto.',
    'num.triangles.step.knobel-rule':
      'Tutte le caselle esterne sono date. Prova un numero per la casella cercata e correggilo.',
    'num.triangles.step.try':
      'Prova {g}. Allora nelle due caselle vicine vanno: {first} e {second}',
    'num.triangles.step.test':
      'Insieme le due caselle vicine danno {eq}. Ma nella casella esterna di fronte c’è {target}: {d} {dir, select, more {di troppo} other {in meno}}.',
    'num.triangles.step.adjust':
      'Se la casella cercata aumenta di 1, le due caselle vicine diminuiscono di 1. Quindi rendila {dir, select, more {più grande} other {più piccola}} di {h}: {x}.',
    'num.triangles.step.short':
      'In breve: ogni casella interna conta per due caselle esterne. {sum} è il doppio delle tre caselle interne, quindi insieme fanno {half}. Senza le altre due caselle interne: {eq}',
    'num.triangles.step.change-new':
      'La casella interna {field, select, top {in alto} left {in basso a sinistra} other {in basso a destra}} passa da {old} a {now}. Ricalcola le caselle esterne.',
    'num.triangles.step.change-why':
      '{why, select, all {Ogni casella interna sta su due lati. Conta per due caselle esterne: la somma aumenta due volte di {by}.} touches {La casella interna sta sul lato di questa casella esterna. La casella esterna aumenta quanto la casella interna.} other {La casella interna sta di fronte a questa casella esterna. Non appartiene a questo lato.}}',
    'num.triangles.hint.find':
      'Cerca un lato di cui conosci due numeri su tre: due caselle interne, oppure una casella interna e la casella esterna.',
    'num.triangles.hint.add': 'Nella casella esterna va {left} più {right}.',
    'num.triangles.hint.sub': '{box} è {known} più quanto?',
    'num.triangles.hint.try':
      'Prova un numero per la casella cercata. Calcola le due caselle vicine e controlla con la terza casella esterna.',
    'num.triangles.hint.twice':
      'Ogni casella interna conta due volte: {sum}. Le tre caselle interne insieme fanno quindi {half}.',
    'num.triangles.hint.rebuild': 'Calcola le caselle esterne con il nuovo numero.',
    'num.triangles.hint.sides':
      'Su quali due lati sta la casella interna {field, select, top {in alto} left {in basso a sinistra} other {in basso a destra}}?',
    'num.triangles.feedback.add-instead':
      'La casella esterna contiene già la somma. Dentro manca una parte: {box} è {known} più quanto?',
    'num.triangles.feedback.halve-outer':
      'Le due caselle interne di un lato non sono per forza uguali. Prova il tuo numero e controlla con tutte e tre le caselle esterne.',
  },
  en: {
    'num.triangles.prompt.cell':
      'Arithmetic triangle: each outer box holds the sum of the two inner fields on its side. Which number goes in the field with the question mark?',
    'num.triangles.prompt.dots':
      'Arithmetic triangle: each outer box says how many dots the two inner fields on its side have together. Which number goes in the field with the question mark?',
    'num.triangles.prompt.knobel':
      'Puzzle triangle: all outer boxes are given. Each is the sum of the two inner fields on its side. Which number goes in the inner field with the question mark?',
    'num.triangles.prompt.change':
      'The {field, select, top {top} left {bottom left} other {bottom right}} inner field grows by {by}. What happens to {box, select, left {the left outer box} bottom {the bottom outer box} right {the right outer box} other {the sum of all three outer boxes}}?',
    'num.triangles.option.change': '{c, plural, =0 {It stays the same.} other {It grows by #.}}',
    'num.triangles.step.rule':
      'Each outer box holds the sum of the two inner fields on its side. If an inner field is missing, you subtract.',
    'num.triangles.step.rule-dots':
      'Count the dots of the two inner fields on one side together. The total goes in the outer box.',
    'num.triangles.step.add': '{left} and {right} are on the same side: {eq}',
    'num.triangles.step.sub': 'Outside is {box}, inside next to it {known}. Missing: {eq}',
    'num.triangles.step.check': 'Check: {eq}. It fits.',
    'num.triangles.step.knobel-rule':
      'All outer boxes are given. Try a number for the asked field and improve it.',
    'num.triangles.step.try':
      'Try {g}. Then the two neighbouring fields hold: {first} and {second}',
    'num.triangles.step.test':
      'Together the two neighbouring fields make {eq}. But the outer box opposite says {target}: {d} too {dir, select, more {many} other {few}}.',
    'num.triangles.step.adjust':
      'If the asked field grows by 1, both neighbouring fields shrink by 1. So make it {h} {dir, select, more {bigger} other {smaller}}: {x}.',
    'num.triangles.step.short':
      'Short way: each inner field counts for two outer boxes. {sum} is double all three inner fields, so together they are {half}. Without the two other inner fields: {eq}',
    'num.triangles.step.change-new':
      'The {field, select, top {top} left {bottom left} other {bottom right}} inner field goes from {old} to {now}. Work out the outer boxes again.',
    'num.triangles.step.change-why':
      '{why, select, all {Each inner field lies on two sides. It counts for two outer boxes: the sum grows by {by} twice.} touches {The inner field lies on the side of this outer box. The outer box grows as much as the inner field.} other {The inner field lies opposite this outer box. It does not belong to this side.}}',
    'num.triangles.hint.find':
      'Look for a side where you know two of three numbers: two inner fields, or one inner field and the outer box.',
    'num.triangles.hint.add': 'The outer box gets {left} plus {right}.',
    'num.triangles.hint.sub': '{box} is {known} and how many more?',
    'num.triangles.hint.try':
      'Try a number for the asked field. Work out the two neighbouring fields and check with the third outer box.',
    'num.triangles.hint.twice':
      'Each inner field counts twice: {sum}. So all three inner fields together are {half}.',
    'num.triangles.hint.rebuild': 'Work out the outer boxes with the new number.',
    'num.triangles.hint.sides':
      'Which two sides does the {field, select, top {top} left {bottom left} other {bottom right}} inner field lie on?',
    'num.triangles.feedback.add-instead':
      'The outer box already holds the sum. Inside, a part is missing: {box} is {known} and how many more?',
    'num.triangles.feedback.halve-outer':
      'The two inner fields on a side need not be equal. Try your number and check with all three outer boxes.',
  },
  rm: {
    'num.triangles.prompt.cell':
      'Triangel da quint: En mintga champ extern stat la summa dals dus champs interns da quella vart. Tge dumber tutga en il champ cun il segn da dumonda?',
    'num.triangles.prompt.dots':
      'Triangel da quint: Mintga champ extern di, quants puncts ch’ils dus champs interns da quella vart han ensemen. Tge dumber tutga en il champ cun il segn da dumonda?',
    'num.triangles.prompt.knobel':
      'Triangel da pensar: Tut ils champs externs èn dads. Mintgin è la summa dals dus champs interns da sia vart. Tge dumber tutga en il champ intern cun il segn da dumonda?',
    'num.triangles.prompt.change':
      'Il champ intern {field, select, top {sisum} left {giusut a sanestra} other {giusut a dretga}} daventa {by} pli grond. Tge capita cun {box, select, left {il champ extern a sanestra} bottom {il champ extern giusut} right {il champ extern a dretga} other {la summa da tut ils trais champs externs}}?',
    'num.triangles.option.change':
      '{c, plural, =0 {Quai resta tuttina.} other {Quai daventa # pli grond.}}',
    'num.triangles.step.rule':
      'En mintga champ extern stat la summa dals dus champs interns da quella vart. Sch’i manca in champ intern, fas ti minus.',
    'num.triangles.step.rule-dots':
      'Dumbra ensemen ils puncts dals dus champs interns d’ina vart. Il resultat tutga en il champ extern.',
    'num.triangles.step.add': '{left} e {right} èn a la medema vart: {eq}',
    'num.triangles.step.sub': 'Ordadora stat {box}, endadens sper quai {known}. I mancan: {eq}',
    'num.triangles.step.check': 'Cumprova: {eq}. Igl è endretg.',
    'num.triangles.step.knobel-rule':
      'Tut ils champs externs èn dads. Emprova in dumber per il champ tschertgà e meglieresch’el.',
    'num.triangles.step.try':
      'Emprova {g}. Lura tutga en ils dus champs vischins: {first} e {second}',
    'num.triangles.step.test':
      'Ils dus champs vischins dattan ensemen {eq}. Il champ extern visavi di dentant {target}: {d} memia {dir, select, more {bler} other {pauc}}.',
    'num.triangles.step.adjust':
      'Sch’il champ tschertgà daventa 1 pli grond, daventan omadus champs vischins 1 pli pitschens. Fa el pia {h} pli {dir, select, more {grond} other {pitschen}}: {x}.',
    'num.triangles.step.short':
      'Curt: Mintga champ intern dumbra per dus champs externs. {sum} è il dubel da tut ils trais champs interns, ensemen fan els pia {half}. Senza ils dus auters champs interns: {eq}',
    'num.triangles.step.change-new':
      'Il champ intern {field, select, top {sisum} left {giusut a sanestra} other {giusut a dretga}} va da {old} a {now}. Quinta da nov ils champs externs.',
    'num.triangles.step.change-why':
      '{why, select, all {Mintga champ intern è a duas varts. El dumbra per dus champs externs: La summa daventa duas giadas {by} pli gronda.} touches {Il champ intern è a la vart da quest champ extern. Il champ extern daventa tuttina bler pli grond sco il champ intern.} other {Il champ intern è visavi da quest champ extern. El na tutga betg tar questa vart.}}',
    'num.triangles.hint.find':
      'Tschertga ina vart, nua che ti enconuschas dus da trais dumbers: dus champs interns u in champ intern ed il champ extern.',
    'num.triangles.hint.add': 'En il champ extern tutga {left} plus {right}.',
    'num.triangles.hint.sub': '{box} è {known} e quant?',
    'num.triangles.hint.try':
      'Emprova in dumber per il champ tschertgà. Quinta ils dus champs vischins e controllescha cun il terz champ extern.',
    'num.triangles.hint.twice':
      'Mintga champ intern dumbra dubel: {sum}. Tut ils trais champs interns fan pia ensemen {half}.',
    'num.triangles.hint.rebuild': 'Quinta ils champs externs cun il nov dumber.',
    'num.triangles.hint.sides':
      'A tge duas varts è il champ intern {field, select, top {sisum} left {giusut a sanestra} other {giusut a dretga}}?',
    'num.triangles.feedback.add-instead':
      'En il champ extern stat gia la summa. Endadens manca ina part: {box} è {known} e quant?',
    'num.triangles.feedback.halve-outer':
      'Ils dus champs interns d’ina vart na ston betg esser tuttina gronds. Emprova tes dumber e controllescha cun tut ils trais champs externs.',
  },
}
