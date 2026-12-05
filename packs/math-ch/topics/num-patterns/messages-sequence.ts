/** Messages of num.sequence (vocabulary: theory.md section 9). Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const sequenceMessages: Messages = {
  'de-CH': {
    'num.sequence.jump': '{dir, select, down {−{k}} other {+{k}}}',
    'num.sequence.jump.spoken': '{dir, select, down {minus {k}} other {plus {k}}}',
    'num.sequence.prompt.next': 'Welche Zahl kommt als Nächstes? {row}',
    'num.sequence.prompt.gap': 'Welche Zahl fehlt? {row}',
    'num.sequence.prompt.houses':
      'Die Häuser auf einer Strassenseite haben die Nummern {row}. Welche Nummer hat das nächste Haus?',
    'num.sequence.step.jumps': 'Schreibe die Sprünge zwischen die Zahlen: {jumps}',
    'num.sequence.step.constant': 'Der Sprung ist immer gleich: {jump}.',
    'num.sequence.step.alternating': 'Zwei Sprünge wechseln sich ab: {first}, {second}, {first}, …',
    'num.sequence.step.growing':
      'Die Sprünge werden immer grösser: Jeder ist um {k} grösser als der vorige.',
    'num.sequence.step.doubling': 'Jede Zahl ist das Doppelte der vorigen: {eq}',
    'num.sequence.step.triangular':
      'Das sind Dreieckszahlen: 1, dann 1 + 2, dann 1 + 2 + 3 und so weiter. So viele Punkte bilden ein Dreieck.',
    'num.sequence.step.next': 'Von {prev} aus kommt der Sprung {jump}: {eq}',
    'num.sequence.step.double-next': 'Verdopple {prev}: {eq}',
    'num.sequence.step.gap':
      'Von {prev} aus kommt der Sprung {jump}: {eq}. Probe mit der Zahl danach: {check}',
    'num.sequence.step.double-gap': 'Verdopple {prev}: {eq}. Probe mit der Zahl danach: {check}',
    'num.sequence.step.squares': 'Das sind Quadratzahlen: {eq}',
    'num.sequence.hint.jumps': 'Wie gross ist der Sprung von einer Zahl zur nächsten?',
    'num.sequence.hint.first-jump': 'Von {a} zu {b} ist es {jump}.',
    'num.sequence.hint.alternating': 'Vergleiche jeden zweiten Sprung.',
    'num.sequence.hint.doubling': 'Vergleiche jede Zahl mit der vorigen. Probiere das Doppelte.',
    'num.sequence.hint.growing': 'Vergleiche die Sprünge: Wie verändern sie sich?',
    'num.sequence.feedback.repeat-last':
      'Die Sprünge sind nicht alle gleich: {jumps}. Wie geht es mit den Sprüngen weiter?',
    'num.sequence.feedback.first-step':
      'Schau alle Sprünge an, nicht nur den ersten: {jumps}. Welcher Sprung kommt als Nächstes?',
    'num.sequence.feedback.count-start':
      'Beim Sprung {jump} zählst du {from} nicht mit: Der erste Schritt führt zur Zahl nach {from}.',
  },
  'fr-CH': {
    'num.sequence.jump': '{dir, select, down {−{k}} other {+{k}}}',
    'num.sequence.jump.spoken': '{dir, select, down {moins {k}} other {plus {k}}}',
    'num.sequence.prompt.next': `Quel nombre vient ensuite${NNBSP}? {row}`,
    'num.sequence.prompt.gap': `Quel nombre manque${NNBSP}? {row}`,
    'num.sequence.prompt.houses': `Les maisons d’un côté de la rue ont les numéros {row}. Quel numéro a la maison suivante${NNBSP}?`,
    'num.sequence.step.jumps': `Écris les sauts entre les nombres${NBSP}: {jumps}`,
    'num.sequence.step.constant': `Le saut est toujours le même${NBSP}: {jump}.`,
    'num.sequence.step.alternating': `Deux sauts alternent${NBSP}: {first}, {second}, {first}, …`,
    'num.sequence.step.growing': `Les sauts grandissent${NBSP}: chacun est plus grand de {k} que le précédent.`,
    'num.sequence.step.doubling': `Chaque nombre est le double du précédent${NBSP}: {eq}`,
    'num.sequence.step.triangular': `Ce sont des nombres triangulaires${NBSP}: 1, puis 1 + 2, puis 1 + 2 + 3, et ainsi de suite. Autant de points forment un triangle.`,
    'num.sequence.step.next': `Depuis {prev}, le saut suivant est {jump}${NBSP}: {eq}`,
    'num.sequence.step.double-next': `Double {prev}${NBSP}: {eq}`,
    'num.sequence.step.gap': `Depuis {prev}, le saut suivant est {jump}${NBSP}: {eq}. Vérifie avec le nombre d’après${NBSP}: {check}`,
    'num.sequence.step.double-gap': `Double {prev}${NBSP}: {eq}. Vérifie avec le nombre d’après${NBSP}: {check}`,
    'num.sequence.step.squares': `Ce sont des nombres carrés${NBSP}: {eq}`,
    'num.sequence.hint.jumps': `Quelle est la taille du saut d’un nombre au suivant${NNBSP}?`,
    'num.sequence.hint.first-jump': 'De {a} à {b}, c’est {jump}.',
    'num.sequence.hint.alternating': 'Compare un saut sur deux.',
    'num.sequence.hint.doubling': 'Compare chaque nombre avec le précédent. Essaie le double.',
    'num.sequence.hint.growing': `Compare les sauts${NBSP}: comment changent-ils${NNBSP}?`,
    'num.sequence.feedback.repeat-last': `Les sauts ne sont pas tous pareils${NBSP}: {jumps}. Comment les sauts continuent-ils${NNBSP}?`,
    'num.sequence.feedback.first-step': `Regarde tous les sauts, pas seulement le premier${NBSP}: {jumps}. Quel saut vient ensuite${NNBSP}?`,
    'num.sequence.feedback.count-start': `Pour le saut {jump}, tu ne comptes pas {from}${NBSP}: le premier pas mène au nombre après {from}.`,
  },
  'it-CH': {
    'num.sequence.jump': '{dir, select, down {−{k}} other {+{k}}}',
    'num.sequence.jump.spoken': '{dir, select, down {meno {k}} other {più {k}}}',
    'num.sequence.prompt.next': 'Quale numero viene dopo? {row}',
    'num.sequence.prompt.gap': 'Quale numero manca? {row}',
    'num.sequence.prompt.houses':
      'Le case su un lato della strada hanno i numeri {row}. Che numero ha la casa successiva?',
    'num.sequence.step.jumps': 'Scrivi i salti tra i numeri: {jumps}',
    'num.sequence.step.constant': 'Il salto è sempre uguale: {jump}.',
    'num.sequence.step.alternating': 'Due salti si alternano: {first}, {second}, {first}, …',
    'num.sequence.step.growing':
      'I salti crescono: ognuno è più grande di {k} rispetto al precedente.',
    'num.sequence.step.doubling': 'Ogni numero è il doppio del precedente: {eq}',
    'num.sequence.step.triangular':
      'Sono numeri triangolari: 1, poi 1 + 2, poi 1 + 2 + 3 e così via. Tanti punti formano un triangolo.',
    'num.sequence.step.next': 'Da {prev} viene il salto {jump}: {eq}',
    'num.sequence.step.double-next': 'Raddoppia {prev}: {eq}',
    'num.sequence.step.gap':
      'Da {prev} viene il salto {jump}: {eq}. Prova con il numero dopo: {check}',
    'num.sequence.step.double-gap': 'Raddoppia {prev}: {eq}. Prova con il numero dopo: {check}',
    'num.sequence.step.squares': 'Sono numeri quadrati: {eq}',
    'num.sequence.hint.jumps': 'Quanto è grande il salto da un numero al successivo?',
    'num.sequence.hint.first-jump': 'Da {a} a {b} è {jump}.',
    'num.sequence.hint.alternating': 'Confronta un salto sì e uno no.',
    'num.sequence.hint.doubling': 'Confronta ogni numero con il precedente. Prova il doppio.',
    'num.sequence.hint.growing': 'Confronta i salti: come cambiano?',
    'num.sequence.feedback.repeat-last':
      'I salti non sono tutti uguali: {jumps}. Come continuano i salti?',
    'num.sequence.feedback.first-step':
      'Guarda tutti i salti, non solo il primo: {jumps}. Quale salto viene dopo?',
    'num.sequence.feedback.count-start':
      'Con il salto {jump} non conti {from}: il primo passo porta al numero dopo {from}.',
  },
  en: {
    'num.sequence.jump': '{dir, select, down {−{k}} other {+{k}}}',
    'num.sequence.jump.spoken': '{dir, select, down {minus {k}} other {plus {k}}}',
    'num.sequence.prompt.next': 'Which number comes next? {row}',
    'num.sequence.prompt.gap': 'Which number is missing? {row}',
    'num.sequence.prompt.houses':
      'The houses on one side of a street have the numbers {row}. What number does the next house have?',
    'num.sequence.step.jumps': 'Write the jumps between the numbers: {jumps}',
    'num.sequence.step.constant': 'The jump is always the same: {jump}.',
    'num.sequence.step.alternating': 'Two jumps take turns: {first}, {second}, {first}, …',
    'num.sequence.step.growing': 'The jumps grow: each one is {k} bigger than the one before.',
    'num.sequence.step.doubling': 'Each number is double the one before: {eq}',
    'num.sequence.step.triangular':
      'These are triangular numbers: 1, then 1 + 2, then 1 + 2 + 3, and so on. That many dots make a triangle.',
    'num.sequence.step.next': 'From {prev} comes the jump {jump}: {eq}',
    'num.sequence.step.double-next': 'Double {prev}: {eq}',
    'num.sequence.step.gap':
      'From {prev} comes the jump {jump}: {eq}. Check with the number after it: {check}',
    'num.sequence.step.double-gap': 'Double {prev}: {eq}. Check with the number after it: {check}',
    'num.sequence.step.squares': 'These are square numbers: {eq}',
    'num.sequence.hint.jumps': 'How big is the jump from one number to the next?',
    'num.sequence.hint.first-jump': 'From {a} to {b} is {jump}.',
    'num.sequence.hint.alternating': 'Compare every second jump.',
    'num.sequence.hint.doubling': 'Compare each number with the one before. Try doubling.',
    'num.sequence.hint.growing': 'Compare the jumps: how do they change?',
    'num.sequence.feedback.repeat-last':
      'The jumps are not all the same: {jumps}. How do the jumps go on?',
    'num.sequence.feedback.first-step':
      'Look at all the jumps, not only the first: {jumps}. Which jump comes next?',
    'num.sequence.feedback.count-start':
      'For the jump {jump}, do not count {from}: the first step takes you to the number after {from}.',
  },
  rm: {
    'num.sequence.jump': '{dir, select, down {−{k}} other {+{k}}}',
    'num.sequence.jump.spoken': '{dir, select, down {minus {k}} other {plus {k}}}',
    'num.sequence.prompt.next': 'Tge dumber vegn sco proxim? {row}',
    'num.sequence.prompt.gap': 'Tge dumber manca? {row}',
    'num.sequence.prompt.houses':
      'Las chasas d’ina vart da la via han ils numers {row}. Tge numer ha la proxima chasa?',
    'num.sequence.step.jumps': 'Scriva ils sigls tranter ils dumbers: {jumps}',
    'num.sequence.step.constant': 'Il sigl è adina il medem: {jump}.',
    'num.sequence.step.alternating': 'Dus sigls sa midan: {first}, {second}, {first}, …',
    'num.sequence.step.growing': 'Ils sigls creschan: Mintgin è {k} pli grond ch’il sigl avant.',
    'num.sequence.step.doubling': 'Mintga dumber è il dubel dal dumber avant: {eq}',
    'num.sequence.step.triangular':
      'Quai èn dumbers triangulars: 1, lura 1 + 2, lura 1 + 2 + 3 e uschia vinavant. Uschè blers puncts fan in triangel.',
    'num.sequence.step.next': 'Da {prev} vegn il sigl {jump}: {eq}',
    'num.sequence.step.double-next': 'Dubla {prev}: {eq}',
    'num.sequence.step.gap':
      'Da {prev} vegn il sigl {jump}: {eq}. Cumprova cun il dumber suenter: {check}',
    'num.sequence.step.double-gap': 'Dubla {prev}: {eq}. Cumprova cun il dumber suenter: {check}',
    'num.sequence.step.squares': 'Quai èn dumbers quadrats: {eq}',
    'num.sequence.hint.jumps': 'Quant grond è il sigl d’in dumber al proxim?',
    'num.sequence.hint.first-jump': 'Da {a} a {b} èsi {jump}.',
    'num.sequence.hint.alternating': 'Cumpara mintga segund sigl.',
    'num.sequence.hint.doubling': 'Cumpara mintga dumber cun il dumber avant. Emprova il dubel.',
    'num.sequence.hint.growing': 'Cumpara ils sigls: Co sa midan els?',
    'num.sequence.feedback.repeat-last':
      'Ils sigls n’èn betg tuts tuttina: {jumps}. Co van ils sigls vinavant?',
    'num.sequence.feedback.first-step':
      'Guarda tut ils sigls, betg mo l’emprim: {jumps}. Tge sigl vegn sco proxim?',
    'num.sequence.feedback.count-start':
      'Tar il sigl {jump} na dumbras ti betg {from}: L’emprim pass maina al dumber suenter {from}.',
  },
}
