/** Messages of num.order1000 (vocabulary: theory.md section 9). Romansh is AI-written and unreviewed (G4). */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '@openmathesis/pack-sdk'

export const orderMessages: Messages = {
  'de-CH': {
    'num.order1000.prompt.neighbour':
      'Welche Zahl kommt direkt {ask, select, before {vor} other {nach}} {n}?',
    'num.order1000.prompt.between':
      'Welches ist der {side, select, below {kleinere} other {grössere}} Nachbar{unit, select, 10 {zehner} other {hunderter}} von {n}?',
    'num.order1000.prompt.line': 'Welche Zahl gehört zum Fragezeichen?',
    'num.order1000.prompt.mark': 'Welcher Buchstabe zeigt die Zahl {n}?',
    'num.order1000.prompt.row': 'Zähle weiter: Welche Zahl kommt als Nächstes? {row}',
    'num.order1000.prompt.sign': 'Setze das richtige Zeichen ein: <, > oder =. {task}',
    'num.order1000.prompt.sign.spoken':
      'Setze das richtige Zeichen ein: kleiner als, grösser als oder gleich. {task}',
    'num.order1000.prompt.extreme':
      'Welche Zahl ist die {want, select, largest {grösste} other {kleinste}}?',
    'num.order1000.step.roll':
      '{dir, select, up {{place, select, hundred {Es geht über den Hunderter: Der Hunderter wird um 1 grösser.} other {Es geht über den Zehner: Der Zehner wird um 1 grösser.}}} other {{place, select, hundred {Rückwärts über den Hunderter: Der Hunderter wird um 1 kleiner.} other {Rückwärts über den Zehner: Der Zehner wird um 1 kleiner.}}}}',
    'num.order1000.step.neighbour':
      '{ask, select, before {Die Zahl davor ist 1 weniger} other {Die Zahl danach ist 1 mehr}}: {eq}',
    'num.order1000.step.between': '{n} liegt zwischen {lo} und {hi}.',
    'num.order1000.step.neighbour-place':
      'Der {side, select, below {kleinere} other {grössere}} Nachbar{unit, select, 10 {zehner} other {hunderter}} ist {x}.',
    'num.order1000.step.tick': 'Von {from} bis {to} sind es 5 Striche. Ein Strich ist also {tick}.',
    'num.order1000.step.count':
      'Von {from} aus {k, plural, one {1 Strich} other {# Striche}} weiter: {eq}',
    'num.order1000.step.letter': 'Das ist der Buchstabe {letter}.',
    'num.order1000.step.jump': 'Der Sprung ist immer {dir, select, down {−{k}} other {+{k}}}.',
    'num.order1000.step.jump.spoken':
      'Der Sprung ist immer {dir, select, down {minus {k}} other {plus {k}}}.',
    'num.order1000.step.next': 'Die nächste Zahl: {eq}',
    'num.order1000.step.length': '{big} hat Hunderter, {small} nicht. Also ist {big} grösser.',
    'num.order1000.step.same': 'Alle Stellen sind gleich.',
    'num.order1000.step.place':
      '{place, select, hundreds {Vergleiche die Hunderter: {x} und {y}.} tens {Die Hunderter sind gleich. Vergleiche die Zehner: {x} und {y}.} other {Hunderter und Zehner sind gleich. Vergleiche die Einer: {x} und {y}.}}',
    'num.order1000.step.relation': 'Also: {rel}',
    'num.order1000.step.order': 'Vergleiche zuerst die Hunderter, dann die Zehner, dann die Einer.',
    'num.order1000.step.chain': 'Der Grösse nach: {chain}',
    'num.order1000.step.extreme':
      'Die {want, select, largest {grösste} other {kleinste}} Zahl ist {x}.',
    'num.order1000.hint.neighbour':
      '{ask, select, before {Zähle 1 zurück.} other {Zähle 1 weiter.}}',
    'num.order1000.hint.full':
      'Ist eine Stelle voll, wird sie 0, und die Stelle links davon wird um 1 grösser.',
    'num.order1000.hint.between':
      'Zwischen welchen {unit, select, 10 {Zehnern} other {Hundertern}} liegt {n}?',
    'num.order1000.hint.tick': 'Von {from} bis {to} sind es 5 Striche.',
    'num.order1000.hint.tick-value': 'Ein Strich ist {tick}.',
    'num.order1000.hint.jump': 'Wie gross ist der Sprung von einer Zahl zur nächsten?',
    'num.order1000.hint.digits': 'Zähle zuerst die Stellen. Mehr Stellen heisst grösser.',
    'num.order1000.hint.left':
      'Vergleiche von links: zuerst die Hunderter, dann die Zehner, dann die Einer.',
    'num.order1000.feedback.hundred-not-changed':
      '{dir, select, up {Vorwärts über den Hunderter wird auch der Hunderter um 1 grösser.} other {Rückwärts über den Hunderter wird auch der Hunderter um 1 kleiner.}}',
    'num.order1000.feedback.ten-not-changed':
      '{dir, select, up {Vorwärts über den Zehner wird auch der Zehner um 1 grösser.} other {Rückwärts über den Zehner wird auch der Zehner um 1 kleiner.}}',
    'num.order1000.feedback.tick-read-as-one':
      'Ein Strich ist hier nicht 1, sondern {tick}. Zähle in Schritten von {tick}.',
    'num.order1000.feedback.first-digit-only':
      'Zähle zuerst die Stellen: Eine Zahl mit Hundertern ist grösser als eine Zahl ohne Hunderter.',
    'num.order1000.feedback.ones-before-tens':
      'Vergleiche von links: zuerst die Hunderter, dann die Zehner. Die Einer kommen zuletzt.',
  },
  'fr-CH': {
    'num.order1000.prompt.neighbour': `Quel nombre vient juste {ask, select, before {avant} other {après}} {n}${NNBSP}?`,
    'num.order1000.prompt.between': `Quelle est la {unit, select, 10 {dizaine} other {centaine}} voisine {side, select, below {inférieure} other {supérieure}} de {n}${NNBSP}?`,
    'num.order1000.prompt.line': `Quel nombre correspond au point d’interrogation${NNBSP}?`,
    'num.order1000.prompt.mark': `Quelle lettre montre le nombre {n}${NNBSP}?`,
    'num.order1000.prompt.row': `Continue à compter${NBSP}: quel nombre vient ensuite${NNBSP}? {row}`,
    'num.order1000.prompt.sign': `Mets le bon signe${NBSP}: <, > ou =. {task}`,
    'num.order1000.prompt.sign.spoken': `Mets le bon signe${NBSP}: plus petit que, plus grand que ou égal. {task}`,
    'num.order1000.prompt.extreme': `Quel est le plus {want, select, largest {grand} other {petit}} nombre${NNBSP}?`,
    'num.order1000.step.roll': `{dir, select, up {{place, select, hundred {On passe la centaine${NBSP}: la centaine augmente de 1.} other {On passe la dizaine${NBSP}: la dizaine augmente de 1.}}} other {{place, select, hundred {En reculant par-dessus la centaine${NBSP}: la centaine diminue de 1.} other {En reculant par-dessus la dizaine${NBSP}: la dizaine diminue de 1.}}}}`,
    'num.order1000.step.neighbour': `{ask, select, before {Le nombre d’avant, c’est 1 de moins} other {Le nombre d’après, c’est 1 de plus}}${NBSP}: {eq}`,
    'num.order1000.step.between': '{n} est entre {lo} et {hi}.',
    'num.order1000.step.neighbour-place':
      'La {unit, select, 10 {dizaine} other {centaine}} voisine {side, select, below {inférieure} other {supérieure}} est {x}.',
    'num.order1000.step.tick': 'De {from} à {to}, il y a 5 traits. Un trait vaut donc {tick}.',
    'num.order1000.step.count': `Depuis {from}, {k, plural, one {1 trait} other {# traits}} plus loin${NBSP}: {eq}`,
    'num.order1000.step.letter': 'C’est la lettre {letter}.',
    'num.order1000.step.jump': 'Le saut est toujours {dir, select, down {−{k}} other {+{k}}}.',
    'num.order1000.step.jump.spoken':
      'Le saut est toujours {dir, select, down {moins {k}} other {plus {k}}}.',
    'num.order1000.step.next': `Le nombre suivant${NBSP}: {eq}`,
    'num.order1000.step.length':
      '{big} a des centaines, {small} n’en a pas. Donc {big} est plus grand.',
    'num.order1000.step.same': 'Toutes les positions sont pareilles.',
    'num.order1000.step.place': `{place, select, hundreds {Compare les centaines${NBSP}: {x} et {y}.} tens {Les centaines sont pareilles. Compare les dizaines${NBSP}: {x} et {y}.} other {Les centaines et les dizaines sont pareilles. Compare les unités${NBSP}: {x} et {y}.}}`,
    'num.order1000.step.relation': `Donc${NBSP}: {rel}`,
    'num.order1000.step.order':
      'Compare d’abord les centaines, puis les dizaines, puis les unités.',
    'num.order1000.step.chain': `Par ordre de grandeur${NBSP}: {chain}`,
    'num.order1000.step.extreme':
      'Le plus {want, select, largest {grand} other {petit}} nombre est {x}.',
    'num.order1000.hint.neighbour':
      '{ask, select, before {Compte 1 en arrière.} other {Compte 1 en avant.}}',
    'num.order1000.hint.full':
      'Quand une position est pleine, elle devient 0 et la position à sa gauche augmente de 1.',
    'num.order1000.hint.between': `Entre quelles {unit, select, 10 {dizaines} other {centaines}} se trouve {n}${NNBSP}?`,
    'num.order1000.hint.tick': 'De {from} à {to}, il y a 5 traits.',
    'num.order1000.hint.tick-value': 'Un trait vaut {tick}.',
    'num.order1000.hint.jump': `Quelle est la taille du saut d’un nombre au suivant${NNBSP}?`,
    'num.order1000.hint.digits':
      'Compte d’abord les chiffres. Plus de chiffres veut dire plus grand.',
    'num.order1000.hint.left': `Compare depuis la gauche${NBSP}: d’abord les centaines, puis les dizaines, puis les unités.`,
    'num.order1000.feedback.hundred-not-changed':
      '{dir, select, up {En avançant par-dessus la centaine, la centaine augmente aussi de 1.} other {En reculant par-dessus la centaine, la centaine diminue aussi de 1.}}',
    'num.order1000.feedback.ten-not-changed':
      '{dir, select, up {En avançant par-dessus la dizaine, la dizaine augmente aussi de 1.} other {En reculant par-dessus la dizaine, la dizaine diminue aussi de 1.}}',
    'num.order1000.feedback.tick-read-as-one':
      'Ici, un trait ne vaut pas 1, mais {tick}. Compte par pas de {tick}.',
    'num.order1000.feedback.first-digit-only': `Compte d’abord les chiffres${NBSP}: un nombre avec des centaines est plus grand qu’un nombre sans centaines.`,
    'num.order1000.feedback.ones-before-tens': `Compare depuis la gauche${NBSP}: d’abord les centaines, puis les dizaines. Les unités viennent en dernier.`,
  },
  'it-CH': {
    'num.order1000.prompt.neighbour':
      'Quale numero viene subito {ask, select, before {prima di} other {dopo}} {n}?',
    'num.order1000.prompt.between':
      'Qual è {unit, select, 10 {la decina vicina} other {il centinaio vicino}} più {side, select, below {{unit, select, 10 {piccola} other {piccolo}}} other {grande}} di {n}?',
    'num.order1000.prompt.line': 'Quale numero corrisponde al punto di domanda?',
    'num.order1000.prompt.mark': 'Quale lettera mostra il numero {n}?',
    'num.order1000.prompt.row': 'Continua a contare: quale numero viene dopo? {row}',
    'num.order1000.prompt.sign': 'Metti il segno giusto: <, > o =. {task}',
    'num.order1000.prompt.sign.spoken':
      'Metti il segno giusto: minore di, maggiore di o uguale. {task}',
    'num.order1000.prompt.extreme':
      'Qual è il numero più {want, select, largest {grande} other {piccolo}}?',
    'num.order1000.step.roll':
      '{dir, select, up {{place, select, hundred {Si passa il centinaio: il centinaio aumenta di 1.} other {Si passa la decina: la decina aumenta di 1.}}} other {{place, select, hundred {Indietro oltre il centinaio: il centinaio diminuisce di 1.} other {Indietro oltre la decina: la decina diminuisce di 1.}}}}',
    'num.order1000.step.neighbour':
      '{ask, select, before {Il numero prima è 1 in meno} other {Il numero dopo è 1 in più}}: {eq}',
    'num.order1000.step.between': '{n} sta tra {lo} e {hi}.',
    'num.order1000.step.neighbour-place':
      '{unit, select, 10 {La decina vicina} other {Il centinaio vicino}} più {side, select, below {{unit, select, 10 {piccola} other {piccolo}}} other {grande}} è {x}.',
    'num.order1000.step.tick': 'Da {from} a {to} ci sono 5 tacche. Una tacca vale quindi {tick}.',
    'num.order1000.step.count':
      'Da {from}, {k, plural, one {1 tacca} other {# tacche}} più in là: {eq}',
    'num.order1000.step.letter': 'È la lettera {letter}.',
    'num.order1000.step.jump': 'Il salto è sempre {dir, select, down {−{k}} other {+{k}}}.',
    'num.order1000.step.jump.spoken':
      'Il salto è sempre {dir, select, down {meno {k}} other {più {k}}}.',
    'num.order1000.step.next': 'Il numero successivo: {eq}',
    'num.order1000.step.length': '{big} ha delle centinaia, {small} no. Quindi {big} è più grande.',
    'num.order1000.step.same': 'Tutte le posizioni sono uguali.',
    'num.order1000.step.place':
      '{place, select, hundreds {Confronta le centinaia: {x} e {y}.} tens {Le centinaia sono uguali. Confronta le decine: {x} e {y}.} other {Centinaia e decine sono uguali. Confronta le unità: {x} e {y}.}}',
    'num.order1000.step.relation': 'Quindi: {rel}',
    'num.order1000.step.order': 'Confronta prima le centinaia, poi le decine, poi le unità.',
    'num.order1000.step.chain': 'In ordine di grandezza: {chain}',
    'num.order1000.step.extreme':
      'Il numero più {want, select, largest {grande} other {piccolo}} è {x}.',
    'num.order1000.hint.neighbour':
      '{ask, select, before {Conta 1 indietro.} other {Conta 1 avanti.}}',
    'num.order1000.hint.full':
      'Quando una posizione è piena, diventa 0 e la posizione alla sua sinistra aumenta di 1.',
    'num.order1000.hint.between':
      'Tra quali {unit, select, 10 {decine} other {centinaia}} sta {n}?',
    'num.order1000.hint.tick': 'Da {from} a {to} ci sono 5 tacche.',
    'num.order1000.hint.tick-value': 'Una tacca vale {tick}.',
    'num.order1000.hint.jump': 'Quanto è grande il salto da un numero al successivo?',
    'num.order1000.hint.digits': 'Conta prima le cifre. Più cifre vuol dire più grande.',
    'num.order1000.hint.left':
      'Confronta da sinistra: prima le centinaia, poi le decine, poi le unità.',
    'num.order1000.feedback.hundred-not-changed':
      '{dir, select, up {Avanti oltre il centinaio, anche il centinaio aumenta di 1.} other {Indietro oltre il centinaio, anche il centinaio diminuisce di 1.}}',
    'num.order1000.feedback.ten-not-changed':
      '{dir, select, up {Avanti oltre la decina, anche la decina aumenta di 1.} other {Indietro oltre la decina, anche la decina diminuisce di 1.}}',
    'num.order1000.feedback.tick-read-as-one':
      'Qui una tacca non vale 1, ma {tick}. Conta a passi di {tick}.',
    'num.order1000.feedback.first-digit-only':
      'Conta prima le cifre: un numero con le centinaia è più grande di un numero senza centinaia.',
    'num.order1000.feedback.ones-before-tens':
      'Confronta da sinistra: prima le centinaia, poi le decine. Le unità vengono per ultime.',
  },
  en: {
    'num.order1000.prompt.neighbour':
      'Which number comes just {ask, select, before {before} other {after}} {n}?',
    'num.order1000.prompt.between':
      'What is the neighbouring {unit, select, 10 {ten} other {hundred}} of {n} {side, select, below {below} other {above}} it?',
    'num.order1000.prompt.line': 'Which number belongs at the question mark?',
    'num.order1000.prompt.mark': 'Which letter shows the number {n}?',
    'num.order1000.prompt.row': 'Count on: which number comes next? {row}',
    'num.order1000.prompt.sign': 'Put in the right sign: <, > or =. {task}',
    'num.order1000.prompt.sign.spoken':
      'Put in the right sign: less than, greater than or equal. {task}',
    'num.order1000.prompt.extreme':
      'Which number is the {want, select, largest {largest} other {smallest}}?',
    'num.order1000.step.roll':
      '{dir, select, up {{place, select, hundred {Across the hundred: the hundreds go up by 1.} other {Across the ten: the tens go up by 1.}}} other {{place, select, hundred {Back across the hundred: the hundreds go down by 1.} other {Back across the ten: the tens go down by 1.}}}}',
    'num.order1000.step.neighbour':
      '{ask, select, before {The number before is 1 less} other {The number after is 1 more}}: {eq}',
    'num.order1000.step.between': '{n} lies between {lo} and {hi}.',
    'num.order1000.step.neighbour-place':
      'The neighbouring {unit, select, 10 {ten} other {hundred}} {side, select, below {below} other {above}} is {x}.',
    'num.order1000.step.tick': 'From {from} to {to} there are 5 ticks. So one tick is {tick}.',
    'num.order1000.step.count': 'From {from}, {k, plural, one {1 tick} other {# ticks}} on: {eq}',
    'num.order1000.step.letter': 'That is the letter {letter}.',
    'num.order1000.step.jump': 'The jump is always {dir, select, down {−{k}} other {+{k}}}.',
    'num.order1000.step.jump.spoken':
      'The jump is always {dir, select, down {minus {k}} other {plus {k}}}.',
    'num.order1000.step.next': 'The next number: {eq}',
    'num.order1000.step.length': '{big} has hundreds, {small} does not. So {big} is larger.',
    'num.order1000.step.same': 'All places are the same.',
    'num.order1000.step.place':
      '{place, select, hundreds {Compare the hundreds: {x} and {y}.} tens {The hundreds are the same. Compare the tens: {x} and {y}.} other {The hundreds and the tens are the same. Compare the ones: {x} and {y}.}}',
    'num.order1000.step.relation': 'So: {rel}',
    'num.order1000.step.order': 'Compare the hundreds first, then the tens, then the ones.',
    'num.order1000.step.chain': 'In order of size: {chain}',
    'num.order1000.step.extreme':
      'The {want, select, largest {largest} other {smallest}} number is {x}.',
    'num.order1000.hint.neighbour': '{ask, select, before {Count back 1.} other {Count on 1.}}',
    'num.order1000.hint.full':
      'When a place is full, it becomes 0 and the place to its left goes up by 1.',
    'num.order1000.hint.between':
      'Between which {unit, select, 10 {tens} other {hundreds}} does {n} lie?',
    'num.order1000.hint.tick': 'From {from} to {to} there are 5 ticks.',
    'num.order1000.hint.tick-value': 'One tick is {tick}.',
    'num.order1000.hint.jump': 'How big is the jump from one number to the next?',
    'num.order1000.hint.digits': 'Count the digits first. More digits means larger.',
    'num.order1000.hint.left':
      'Compare from the left: the hundreds first, then the tens, then the ones.',
    'num.order1000.feedback.hundred-not-changed':
      '{dir, select, up {Forward across a hundred, the hundreds go up by 1 too.} other {Back across a hundred, the hundreds go down by 1 too.}}',
    'num.order1000.feedback.ten-not-changed':
      '{dir, select, up {Forward across a ten, the tens go up by 1 too.} other {Back across a ten, the tens go down by 1 too.}}',
    'num.order1000.feedback.tick-read-as-one':
      'Here one tick is not 1 but {tick}. Count in steps of {tick}.',
    'num.order1000.feedback.first-digit-only':
      'Count the digits first: a number with hundreds is larger than a number without hundreds.',
    'num.order1000.feedback.ones-before-tens':
      'Compare from the left: the hundreds first, then the tens. The ones come last.',
  },
  rm: {
    'num.order1000.prompt.neighbour':
      'Tge dumber vegn directamain {ask, select, before {avant} other {suenter}} {n}?',
    'num.order1000.prompt.between':
      'Tgenin è il {unit, select, 10 {diescher} other {tschientaner}} vischin {side, select, below {pli pitschen} other {pli grond}} da {n}?',
    'num.order1000.prompt.line': 'Tge dumber tutga tar il segn da dumonda?',
    'num.order1000.prompt.mark': 'Tge bustab mussa il dumber {n}?',
    'num.order1000.prompt.row': 'Dumbra vinavant: Tge dumber vegn sco proxim? {row}',
    'num.order1000.prompt.sign': 'Metta il segn endretg: <, > u =. {task}',
    'num.order1000.prompt.sign.spoken':
      'Metta il segn endretg: pli pitschen che, pli grond che u egual. {task}',
    'num.order1000.prompt.extreme':
      'Tge dumber è il pli {want, select, largest {grond} other {pitschen}}?',
    'num.order1000.step.roll':
      '{dir, select, up {{place, select, hundred {I va sur il tschientaner: Il tschientaner daventa 1 pli grond.} other {I va sur il diescher: Il diescher daventa 1 pli grond.}}} other {{place, select, hundred {Enavos sur il tschientaner: Il tschientaner daventa 1 pli pitschen.} other {Enavos sur il diescher: Il diescher daventa 1 pli pitschen.}}}}',
    'num.order1000.step.neighbour':
      '{ask, select, before {Il dumber avant è 1 pli pauc} other {Il dumber suenter è 1 dapli}}: {eq}',
    'num.order1000.step.between': '{n} è tranter {lo} e {hi}.',
    'num.order1000.step.neighbour-place':
      'Il {unit, select, 10 {diescher} other {tschientaner}} vischin {side, select, below {pli pitschen} other {pli grond}} è {x}.',
    'num.order1000.step.tick': 'Da {from} fin {to} èn i 5 stritgs. In stritg vala pia {tick}.',
    'num.order1000.step.count':
      'Da {from} {k, plural, one {1 stritg} other {# stritgs}} vinavant: {eq}',
    'num.order1000.step.letter': 'Quai è il bustab {letter}.',
    'num.order1000.step.jump': 'Il sigl è adina {dir, select, down {−{k}} other {+{k}}}.',
    'num.order1000.step.jump.spoken':
      'Il sigl è adina {dir, select, down {minus {k}} other {plus {k}}}.',
    'num.order1000.step.next': 'Il proxim dumber: {eq}',
    'num.order1000.step.length': '{big} ha tschientaners, {small} betg. Pia è {big} pli grond.',
    'num.order1000.step.same': 'Tut las posiziuns èn tuttina.',
    'num.order1000.step.place':
      '{place, select, hundreds {Cumpara ils tschientaners: {x} e {y}.} tens {Ils tschientaners èn tuttina. Cumpara ils dieschers: {x} e {y}.} other {Tschientaners e dieschers èn tuttina. Cumpara las unitads: {x} e {y}.}}',
    'num.order1000.step.relation': 'Pia: {rel}',
    'num.order1000.step.order':
      'Cumpara l’emprim ils tschientaners, lura ils dieschers, lura las unitads.',
    'num.order1000.step.chain': 'Tenor la grondezza: {chain}',
    'num.order1000.step.extreme':
      'Il dumber il pli {want, select, largest {grond} other {pitschen}} è {x}.',
    'num.order1000.hint.neighbour':
      '{ask, select, before {Dumbra 1 enavos.} other {Dumbra 1 vinavant.}}',
    'num.order1000.hint.full':
      'Sch’ina posiziun è plaina, daventa ella 0, e la posiziun a sanestra daventa 1 pli gronda.',
    'num.order1000.hint.between':
      'Tranter tge {unit, select, 10 {dieschers} other {tschientaners}} è {n}?',
    'num.order1000.hint.tick': 'Da {from} fin {to} èn i 5 stritgs.',
    'num.order1000.hint.tick-value': 'In stritg vala {tick}.',
    'num.order1000.hint.jump': 'Quant grond è il sigl d’in dumber al proxim?',
    'num.order1000.hint.digits': 'Dumbra l’emprim las cifras. Dapli cifras vul dir pli grond.',
    'num.order1000.hint.left':
      'Cumpara da sanestra: l’emprim ils tschientaners, lura ils dieschers, lura las unitads.',
    'num.order1000.feedback.hundred-not-changed':
      '{dir, select, up {Vinavant sur il tschientaner daventa er il tschientaner 1 pli grond.} other {Enavos sur il tschientaner daventa er il tschientaner 1 pli pitschen.}}',
    'num.order1000.feedback.ten-not-changed':
      '{dir, select, up {Vinavant sur il diescher daventa er il diescher 1 pli grond.} other {Enavos sur il diescher daventa er il diescher 1 pli pitschen.}}',
    'num.order1000.feedback.tick-read-as-one':
      'Qua na vala in stritg betg 1, mabain {tick}. Dumbra en pass da {tick}.',
    'num.order1000.feedback.first-digit-only':
      'Dumbra l’emprim las cifras: In dumber cun tschientaners è pli grond ch’in dumber senza tschientaners.',
    'num.order1000.feedback.ones-before-tens':
      'Cumpara da sanestra: l’emprim ils tschientaners, lura ils dieschers. Las unitads vegnan l’ultim.',
  },
}
