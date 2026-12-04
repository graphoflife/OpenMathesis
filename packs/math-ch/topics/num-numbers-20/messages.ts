/**
 * Messages of the topic num.numbers-20 (vocabulary: theory.md section 9).
 * Very short sentences for year 1; every prompt reads aloud well.
 * Romansh is AI-written and unreviewed (gate G4).
 */
import type { Messages } from '@openmathesis/pack-sdk'
import { NBSP, NNBSP } from '../../src/lib.ts'

export const messages: Messages = {
  'de-CH': {
    'num.count20.prompt.frame': 'Wie viele Plättchen sind es?',
    'num.count20.prompt.word': 'Schreibe die Zahl mit Ziffern: {word}',
    'num.count20.prompt.word.spoken': 'Schreibe die Zahl {word} mit Ziffern.',
    'num.count20.word':
      '{n, plural, =11 {elf} =12 {zwölf} =13 {dreizehn} =14 {vierzehn} =15 {fünfzehn} =16 {sechzehn} =17 {siebzehn} =18 {achtzehn} =19 {neunzehn} =20 {zwanzig} other {#}}',
    'num.count20.prompt.pick': 'Wie viele Plättchen sind es? Wähle die richtige Zahl.',
    'num.count20.prompt.row': 'Wie geht die Reihe weiter? {row}',
    'num.count20.step.row-rule':
      '{dir, select, up {Jede Zahl ist {k} mehr als die Zahl davor.} other {Jede Zahl ist {k} weniger als die Zahl davor.}}',
    'num.count20.step.row-next': 'Nach {last} kommt also {x}: {eq}',
    'num.count20.step.word-twenty': 'Die Zahl {word} ist 10 und 10: zwei volle Reihen.',
    'num.count20.step.write-twenty': 'Zwei Zehner: Du schreibst 20.',
    'num.count20.step.word': 'Die Zahl {word} ist 10 und {ones}.',
    'num.count20.step.write':
      'Du schreibst {x}: zuerst die 1 für die volle Reihe, dann die {ones}.',
    'num.count20.step.small': 'Das sind {x} Plättchen. So wenige siehst du auf einen Blick.',
    'num.count20.step.five': 'Eine halbe Reihe: Das sind 5 Plättchen.',
    'num.count20.step.five-and':
      'Eine halbe Reihe sind 5. {rest, plural, one {Dazu kommt noch # Plättchen.} other {Dazu kommen noch # Plättchen.}}',
    'num.count20.step.five-sum': '5 und {rest} sind {x}.',
    'num.count20.step.ten': 'Die Reihe ist voll. Eine volle Reihe sind 10 Plättchen.',
    'num.count20.step.full-row': 'Die obere Reihe ist voll: Das sind 10.',
    'num.count20.step.twenty': 'Die untere Reihe ist auch voll: 10 und 10 sind 20.',
    'num.count20.step.ten-and':
      'Unten {ones, plural, one {liegt noch # Plättchen} other {liegen noch # Plättchen}}. 10 und {ones} sind {x}.',
    'num.count20.hint.half': 'Eine halbe Reihe sind 5.',
    'num.count20.hint.touch': 'Zeige auf jedes Plättchen genau einmal und zähle.',
    'num.count20.hint.five-more': 'Sieh zuerst die 5. Wie viele kommen noch dazu?',
    'num.count20.hint.row': 'Eine volle Reihe sind 10.',
    'num.count20.hint.count-on': 'Beginne bei 10 und zähle unten weiter: 11, 12, …',
    'num.count20.hint.word-tens': 'Wie viele Zehner und wie viele Einer hat die Zahl?',
    'num.count20.hint.twenty': 'Zwanzig sind zwei volle Zehner.',
    'num.count20.hint.ten-first':
      'Der Zehner kommt zuerst: Schreibe zuerst die 1, dann die {ones}.',
    'num.count20.hint.row-compare': 'Schau {a} und {b} an: Wird es mehr oder weniger? Um wie viel?',
    'num.count20.hint.row-next':
      '{dir, select, up {Die Zahlen werden immer um {k} grösser. Was kommt nach {last}?} other {Die Zahlen werden immer um {k} kleiner. Was kommt nach {last}?}}',
    'num.count20.feedback.reversed':
      'Achtung, Zahlendreher! Die 1 für den Zehner schreibst du zuerst, dann die {ones}.',
    'num.count20.feedback.missed':
      '{big, select, yes {Fast! Ein Plättchen fehlt. Nimm die volle Reihe als 10 und zähle unten weiter.} other {Fast! Ein Plättchen fehlt. Sieh zuerst die halbe Reihe: Das sind 5.}}',
    'num.count20.feedback.twice':
      'Fast! Ein Plättchen hast du zweimal gezählt. Zeige auf jedes Plättchen nur einmal.',
    'num.count20.feedback.step-of-one':
      'Die Reihe geht in Zweierschritten. Flüstere die Zahl dazwischen und sag die nächste laut.',
    'num.count20.feedback.backward': 'Die Reihe geht rückwärts: Die Zahlen werden kleiner.',
    'num.count20.lesson.five':
      'Eine halbe Reihe sind 5. Siehst du 5 und noch 3, dann sind es 8. So musst du nicht einzeln zählen.',
    'num.count20.lesson.ten':
      'Die obere Reihe ist voll: Das sind 10. Unten liegen 3. 10 und 3 sind 13. In 13 steht die 1 für die volle Reihe und die 3 für die Plättchen unten.',

    'num.order20.prompt.after': 'Welche Zahl kommt nach {n}?',
    'num.order20.prompt.before': 'Welche Zahl kommt vor {n}?',
    'num.order20.prompt.between': 'Welche Zahl fehlt? {row}',
    'num.order20.prompt.between.spoken': 'Welche Zahl liegt zwischen {low} und {high}?',
    'num.order20.prompt.position':
      'Hier ist eine Reihe: {row}. Welches ist die {k, plural, =2 {zweite} =3 {dritte} =4 {vierte} =5 {fünfte} =6 {sechste} other {#.}} Zahl?',
    'num.order20.prompt.read': 'Welche Zahl gehört zum Fragezeichen?',
    'num.order20.prompt.mark': 'Wo ist die {n}? Wähle den Buchstaben.',
    'num.order20.prompt.mark.spoken': 'Wo ist die {n} auf dem Zahlenstrahl? Wähle den Buchstaben.',
    'num.order20.step.after': 'Die Zahl nach {n} ist um 1 grösser: ein Sprung nach rechts.',
    'num.order20.step.before': 'Die Zahl vor {n} ist um 1 kleiner: ein Sprung nach links.',
    'num.order20.step.after-result': 'Nach {n} kommt {x}: {eq}',
    'num.order20.step.before-result': 'Vor {n} kommt {x}: {eq}',
    'num.order20.step.between': 'Zwischen {low} und {high} liegt genau eine Zahl.',
    'num.order20.step.between-result':
      'Nach {low} kommt {x}, nach {x} kommt {high}. Gesucht ist {x}.',
    'num.order20.step.position':
      'Zähle von links: Die erste Zahl ist {first}, die zweite ist {second}.',
    'num.order20.step.position-result':
      'Zähle so weiter. Die {k, plural, =2 {zweite} =3 {dritte} =4 {vierte} =5 {fünfte} =6 {sechste} other {#.}} Zahl ist {x}.',
    'num.order20.step.start-at': 'Beginne bei der nächsten beschrifteten Zahl: {label}.',
    'num.order20.step.jumps':
      'Von {label} aus {dist, plural, one {ist es # Sprung} other {sind es # Sprünge}} nach {dir, select, right {rechts} other {links}}.',
    'num.order20.step.read-result': '{eq}. Beim Fragezeichen steht {x}.',
    'num.order20.step.mark-result': '{eq}. Die {x} ist beim Buchstaben {letter}.',
    'num.order20.hint.after': 'Nach heisst: um 1 grösser.',
    'num.order20.hint.before': 'Vor heisst: um 1 kleiner.',
    'num.order20.hint.after-line':
      'Denk an den Zahlenstrahl: Mach von {n} aus einen Sprung nach rechts.',
    'num.order20.hint.before-line':
      'Denk an den Zahlenstrahl: Mach von {n} aus einen Sprung nach links.',
    'num.order20.hint.between': 'Zähle von {low} bis {high}.',
    'num.order20.hint.between-next': 'Welche Zahl kommt nach {low}?',
    'num.order20.hint.position': 'Zähle die Zahlen von links: erste, zweite, dritte …',
    'num.order20.hint.position-finger': 'Zeige mit dem Finger auf jede Zahl und zähle mit.',
    'num.order20.hint.nearest': 'Beginne bei der nächsten beschrifteten Zahl.',
    'num.order20.hint.count-jumps':
      'Zähle die Sprünge von {label} bis zum Fragezeichen, nicht die Striche.',
    'num.order20.hint.nearest-to': 'Welche beschriftete Zahl liegt nahe bei {x}?',
    'num.order20.hint.jumps-from':
      'Beginne bei {label} und mach {dist, plural, one {# Sprung} other {# Sprünge}} nach {dir, select, right {rechts} other {links}}.',
    'num.order20.feedback.swapped':
      '{form, select, after {Nach {n} heisst: einen Schritt weiter. Die Zahl wird grösser.} other {Vor {n} heisst: einen Schritt zurück. Die Zahl wird kleiner.}}',
    'num.order20.feedback.lines':
      'Du hast den Strich bei {label} mitgezählt. Zähle die Sprünge von Strich zu Strich.',
    'num.order20.lesson.jumps':
      'Die Zahlen sitzen auf den Strichen. Von 10 bis 13 machst du 3 Sprünge. Zähle die Sprünge, nicht die Striche. Nach 13 kommt 14: ein Sprung nach rechts. Vor 13 kommt 12: ein Sprung nach links.',

    'num.compare20.read':
      '{rel, select, lt {{a} ist kleiner als {b}} gt {{a} ist grösser als {b}} other {{a} ist gleich {b}}}',
    'num.compare20.prompt.frames': 'Wo sind mehr Plättchen: oben oder unten?',
    'num.compare20.option.top': 'oben',
    'num.compare20.option.bottom': 'unten',
    'num.compare20.option.same': 'gleich viele',
    'num.compare20.prompt.sign': 'Setze das richtige Zeichen ein: {task}',
    'num.compare20.prompt.sign.spoken':
      'Was gehört zwischen {a} und {b}: kleiner als, grösser als oder gleich?',
    'num.compare20.prompt.larger': 'Welche Zahl ist grösser: {a} oder {b}?',
    'num.compare20.prompt.extreme':
      '{want, select, largest {Welche Zahl ist die grösste?} other {Welche Zahl ist die kleinste?}} {list}',
    'num.compare20.prompt.more':
      'Oben liegen {top} Plättchen, unten {bottom}. {ask, select, more {Wie viele sind es {side, select, top {oben} other {unten}} mehr?} other {Wie viele sind es {side, select, top {oben} other {unten}} weniger?}}',
    'num.compare20.step.pairs': 'Lege die Plättchen in zwei Reihen und bilde Paare.',
    'num.compare20.step.same': 'Jedes Plättchen hat einen Partner: Es sind gleich viele.',
    'num.compare20.step.no-partner':
      '{small, plural, one {# Paar} other {# Paare}}. {diff, plural, one {# Plättchen hat} other {# Plättchen haben}} keinen Partner: {side, select, top {Oben} other {Unten}} sind mehr.',
    'num.compare20.step.more-result':
      '{eq}: {side, select, top {Oben} other {Unten}} {diff, plural, one {liegt # Plättchen} other {liegen # Plättchen}} {ask, select, more {mehr} other {weniger}}.',
    'num.compare20.step.equal': 'Beide Zahlen sind {a}: Sie sind gleich gross.',
    'num.compare20.step.larger': 'Also ist {big} grösser als {small}.',
    'num.compare20.step.one-ten':
      '{ones, plural, =0 {{big} ist ein voller Zehner.} other {{big} ist 10 und {ones}.}} {small} hat keinen vollen Zehner.',
    'num.compare20.step.both-tens':
      'Beide Zahlen haben einen Zehner. Vergleiche die Einer: {a} hat {ua} Einer, {b} hat {ub} Einer.',
    'num.compare20.step.right': '{big} liegt auf dem Zahlenstrahl weiter rechts als {small}.',
    'num.compare20.step.sign-equal': 'Du setzt das Gleichheitszeichen: {rel}',
    'num.compare20.step.sign': 'Die offene Seite zeigt zur grösseren Zahl: {rel}',
    'num.compare20.step.ten-first':
      'Zahlen mit einem vollen Zehner sind grösser als Zahlen ohne Zehner.',
    'num.compare20.step.order': 'Der Grösse nach: {chain}',
    'num.compare20.step.extreme':
      '{want, select, largest {Die grösste Zahl ist {x}.} other {Die kleinste Zahl ist {x}.}}',
    'num.compare20.hint.pairs': 'Bilde Paare: ein Plättchen oben, eines unten.',
    'num.compare20.hint.no-partner': 'Wo bleiben Plättchen ohne Partner?',
    'num.compare20.hint.count-up':
      'Zähle nur die Plättchen ohne Partner. Oder: Wie viele sind es von {small} bis {large}?',
    'num.compare20.hint.which': 'Welche Zahl ist grösser?',
    'num.compare20.hint.same-number': 'Schau genau hin: Sind die Zahlen verschieden?',
    'num.compare20.hint.full-row':
      '{ones, plural, =0 {{big} ist eine volle Reihe.} other {{big} ist eine volle Reihe und {ones} mehr.}} Ist {small} eine volle Reihe?',
    'num.compare20.hint.both-tens': 'Beide Zahlen haben einen Zehner. Welche hat mehr Einer?',
    'num.compare20.hint.right': 'Welche Zahl liegt auf dem Zahlenstrahl weiter rechts?',
    'num.compare20.hint.open-side': 'Die offene Seite des Zeichens zeigt zur grösseren Zahl.',
    'num.compare20.hint.tens-first': 'Suche zuerst die Zahlen mit einem vollen Zehner.',
    'num.compare20.hint.order': 'Ordne die Zahlen der Grösse nach, von klein bis gross.',
    'num.compare20.feedback.ones-only':
      'Schau nicht nur auf die Einer. {big} hat einen vollen Zehner, {small} nicht.',
    'num.compare20.feedback.ones-only-many':
      'Schau nicht nur auf die Einer. Zahlen mit einem vollen Zehner sind grösser als Zahlen ohne Zehner.',
    'num.compare20.feedback.sign-reversed':
      'Die offene Seite des Zeichens zeigt zur grösseren Zahl. Lies von links nach rechts.',
    'num.compare20.feedback.larger-not-difference':
      '{large} ist die ganze Anzahl. Gefragt ist der Unterschied: Zähle nur die Plättchen ohne Partner.',
    'num.compare20.lesson.ten':
      '12 ist eine volle Reihe und 2 mehr. 9 ist keine volle Reihe. Darum ist 12 grösser als 9.',
    'num.compare20.lesson.sign':
      'Das Zeichen ist offen zur grösseren Zahl: {gt}. Man liest: 12 ist grösser als 9. Umgekehrt heisst es {lt}: 9 ist kleiner als 12.',
    'num.compare20.lesson.pairs':
      'Lege die Plättchen in zwei Reihen. Bilde Paare: eines oben, eines unten. Wo Plättchen ohne Partner bleiben, sind mehr. Hier bleiben 3 übrig: 12 ist 3 mehr als 9.',

    'num.numbers-20.summary.count': 'Zählen bis 20',
    'num.numbers-20.summary.five': 'Eine halbe Reihe sind 5. 5 und 3 sind 8.',
    'num.numbers-20.summary.ten': 'Eine volle Reihe sind 10. 10 und 3 sind 13.',
    'num.numbers-20.summary.write':
      'In 13 steht die 1 für den Zehner und die 3 für die Einer. Den Zehner schreibst du zuerst.',
    'num.numbers-20.summary.order': 'Zahlen ordnen',
    'num.numbers-20.summary.line':
      'Vor 13 kommt 12, nach 13 kommt 14. Weiter rechts heisst grösser.',
    'num.numbers-20.summary.jumps':
      'Auf dem Zahlenstrahl zählst du die Sprünge, nicht die Striche.',
    'num.numbers-20.summary.compare': 'Zahlen vergleichen',
    'num.numbers-20.summary.sign': 'Die offene Seite des Zeichens zeigt zur grösseren Zahl.',
    'num.numbers-20.summary.by-ten':
      'Eine Zahl mit einem vollen Zehner ist grösser als eine Zahl ohne Zehner. Haben beide einen Zehner, dann entscheiden die Einer.',
    'num.numbers-20.summary.word.ten': 'Zehner und Einer',
    'num.numbers-20.summary.meaning.ten': '13 hat 1 Zehner und 3 Einer.',
    'num.numbers-20.summary.word.neighbours': 'Vorgänger und Nachfolger',
    'num.numbers-20.summary.meaning.neighbours':
      '12 ist der Vorgänger von 13. 14 ist der Nachfolger von 13.',
    'num.numbers-20.summary.word.signs': 'grösser als, kleiner als',
    'num.numbers-20.summary.meaning.signs': '{gt} und {lt}',
    'num.numbers-20.summary.word.line': 'Zahlenstrahl',
    'num.numbers-20.summary.meaning.line':
      'Eine Linie mit Strichen. Die Zahlen sitzen der Reihe nach auf den Strichen.',

    'num.numbers-20.use.kiosk.who': 'Ein Kind am Kiosk',
    'num.numbers-20.use.kiosk.said':
      'Ein Comic kostet 12 Franken. Das Kind hat eine 10-Franken-Note. 12 ist mehr als 10: Das Geld reicht noch nicht.',
    'num.numbers-20.use.houses.who': 'Unterwegs in einer Strasse',
    'num.numbers-20.use.houses.said':
      'Auf einer Strassenseite stehen oft die geraden Hausnummern: 2, 4, 6, 8 … Wer die 14 sucht, zählt in Zweierschritten weiter.',
    'num.numbers-20.use.kita.who': 'Ein Fachmann Betreuung EFZ in der Kita',
    'num.numbers-20.use.kita.said':
      'Vor dem Weg zurück vom Waldplatz zählt er die Kinder: 14. Bei der Kita zählt er noch einmal. Es müssen wieder 14 sein.',
    'num.numbers-20.use.parcels.who': 'Eine Logistikerin EFZ',
    'num.numbers-20.use.parcels.said':
      'Auf dem Lieferschein stehen 20 Pakete. Sie zählt nur 18. 18 ist weniger als 20: Es fehlen 2 Pakete, und sie meldet das.',
  },
  'fr-CH': {
    'num.count20.prompt.frame': `Combien y a-t-il de jetons${NNBSP}?`,
    'num.count20.prompt.word': `Écris ce nombre avec des chiffres${NBSP}: {word}`,
    'num.count20.prompt.word.spoken': 'Écris le nombre {word} avec des chiffres.',
    'num.count20.word':
      '{n, plural, =11 {onze} =12 {douze} =13 {treize} =14 {quatorze} =15 {quinze} =16 {seize} =17 {dix-sept} =18 {dix-huit} =19 {dix-neuf} =20 {vingt} other {#}}',
    'num.count20.prompt.pick': `Combien y a-t-il de jetons${NNBSP}? Choisis le bon nombre.`,
    'num.count20.prompt.row': `Comment la suite continue-t-elle${NNBSP}? {row}`,
    'num.count20.step.row-rule':
      '{dir, select, up {Chaque nombre vaut {k} de plus que le nombre d’avant.} other {Chaque nombre vaut {k} de moins que le nombre d’avant.}}',
    'num.count20.step.row-next': `Après {last} vient donc {x}${NBSP}: {eq}`,
    'num.count20.step.word-twenty': `Le nombre {word}, c’est 10 et 10${NBSP}: deux rangées pleines.`,
    'num.count20.step.write-twenty': `Deux dizaines${NBSP}: tu écris 20.`,
    'num.count20.step.word': 'Le nombre {word}, c’est 10 et {ones}.',
    'num.count20.step.write': `Tu écris {x}${NBSP}: d’abord le 1 pour la rangée pleine, puis le {ones}.`,
    'num.count20.step.small': 'Il y a {x} jetons. Si peu, tu les vois d’un coup d’œil.',
    'num.count20.step.five': `Une demi-rangée${NBSP}: c’est 5 jetons.`,
    'num.count20.step.five-and':
      'Une demi-rangée, c’est 5. {rest, plural, one {Il y a encore # jeton en plus.} other {Il y a encore # jetons en plus.}}',
    'num.count20.step.five-sum': '5 et {rest} font {x}.',
    'num.count20.step.ten': 'La rangée est pleine. Une rangée pleine, c’est 10 jetons.',
    'num.count20.step.full-row': `La rangée du haut est pleine${NBSP}: c’est 10.`,
    'num.count20.step.twenty': `La rangée du bas est aussi pleine${NBSP}: 10 et 10 font 20.`,
    'num.count20.step.ten-and':
      'En bas, {ones, plural, one {il y a encore # jeton} other {il y a encore # jetons}}. 10 et {ones} font {x}.',
    'num.count20.hint.half': 'Une demi-rangée, c’est 5.',
    'num.count20.hint.touch': 'Montre chaque jeton une seule fois et compte.',
    'num.count20.hint.five-more': `Vois d’abord les 5. Combien y en a-t-il en plus${NNBSP}?`,
    'num.count20.hint.row': 'Une rangée pleine, c’est 10.',
    'num.count20.hint.count-on': `Commence à 10 et continue à compter en bas${NBSP}: 11, 12…`,
    'num.count20.hint.word-tens': `Combien de dizaines et combien d’unités a ce nombre${NNBSP}?`,
    'num.count20.hint.twenty': 'Vingt, ce sont deux dizaines pleines.',
    'num.count20.hint.ten-first': `La dizaine vient en premier${NBSP}: écris d’abord le 1, puis le {ones}.`,
    'num.count20.hint.row-compare': `Regarde {a} et {b}${NBSP}: est-ce que ça augmente ou diminue${NNBSP}? De combien${NNBSP}?`,
    'num.count20.hint.row-next': `{dir, select, up {Les nombres augmentent toujours de {k}. Qu’est-ce qui vient après {last}${NNBSP}?} other {Les nombres diminuent toujours de {k}. Qu’est-ce qui vient après {last}${NNBSP}?}}`,
    'num.count20.feedback.reversed': `Attention, tu as inversé les chiffres${NNBSP}! On écrit d’abord le 1 de la dizaine, puis le {ones}.`,
    'num.count20.feedback.missed': `{big, select, yes {Presque${NNBSP}! Il manque un jeton. Prends la rangée pleine pour 10 et continue à compter en bas.} other {Presque${NNBSP}! Il manque un jeton. Vois d’abord la demi-rangée${NBSP}: c’est 5.}}`,
    'num.count20.feedback.twice': `Presque${NNBSP}! Tu as compté un jeton deux fois. Montre chaque jeton une seule fois.`,
    'num.count20.feedback.step-of-one':
      'La suite avance de 2 en 2. Chuchote le nombre du milieu et dis le suivant à voix haute.',
    'num.count20.feedback.backward': `La suite va en arrière${NBSP}: les nombres diminuent.`,
    'num.count20.lesson.five':
      'Une demi-rangée, c’est 5. Si tu vois 5 et encore 3, cela fait 8. Ainsi, tu n’as pas besoin de compter un par un.',
    'num.count20.lesson.ten': `La rangée du haut est pleine${NBSP}: c’est 10. En bas, il y a 3 jetons. 10 et 3 font 13. Dans 13, le 1 représente la rangée pleine et le 3 les jetons du bas.`,

    'num.order20.prompt.after': `Quel nombre vient après {n}${NNBSP}?`,
    'num.order20.prompt.before': `Quel nombre vient avant {n}${NNBSP}?`,
    'num.order20.prompt.between': `Quel nombre manque${NNBSP}? {row}`,
    'num.order20.prompt.between.spoken': `Quel nombre se trouve entre {low} et {high}${NNBSP}?`,
    'num.order20.prompt.position': `Voici une suite${NBSP}: {row}. Quel est le {k, plural, =2 {deuxième} =3 {troisième} =4 {quatrième} =5 {cinquième} =6 {sixième} other {#e}} nombre${NNBSP}?`,
    'num.order20.prompt.read': `Quel nombre se trouve au point d’interrogation${NNBSP}?`,
    'num.order20.prompt.mark': `Où est le {n}${NNBSP}? Choisis la lettre.`,
    'num.order20.prompt.mark.spoken': `Où est le {n} sur la droite numérique${NNBSP}? Choisis la lettre.`,
    'num.order20.step.after': `Le nombre après {n} a 1 de plus${NBSP}: un saut vers la droite.`,
    'num.order20.step.before': `Le nombre avant {n} a 1 de moins${NBSP}: un saut vers la gauche.`,
    'num.order20.step.after-result': `Après {n} vient {x}${NBSP}: {eq}`,
    'num.order20.step.before-result': `Avant {n} vient {x}${NBSP}: {eq}`,
    'num.order20.step.between': 'Entre {low} et {high}, il y a un seul nombre.',
    'num.order20.step.between-result':
      'Après {low} vient {x}, après {x} vient {high}. Le nombre cherché est {x}.',
    'num.order20.step.position': `Compte depuis la gauche${NBSP}: le premier nombre est {first}, le deuxième est {second}.`,
    'num.order20.step.position-result':
      'Continue à compter. Le {k, plural, =2 {deuxième} =3 {troisième} =4 {quatrième} =5 {cinquième} =6 {sixième} other {#e}} nombre est {x}.',
    'num.order20.step.start-at': `Commence au nombre inscrit le plus proche${NBSP}: {label}.`,
    'num.order20.step.jumps':
      'Depuis {label}, il y a {dist, plural, one {# saut} other {# sauts}} vers la {dir, select, right {droite} other {gauche}}.',
    'num.order20.step.read-result': '{eq}. Au point d’interrogation, il y a {x}.',
    'num.order20.step.mark-result': '{eq}. Le {x} est à la lettre {letter}.',
    'num.order20.hint.after': `Après veut dire${NBSP}: 1 de plus.`,
    'num.order20.hint.before': `Avant veut dire${NBSP}: 1 de moins.`,
    'num.order20.hint.after-line': `Pense à la droite numérique${NBSP}: depuis {n}, fais un saut vers la droite.`,
    'num.order20.hint.before-line': `Pense à la droite numérique${NBSP}: depuis {n}, fais un saut vers la gauche.`,
    'num.order20.hint.between': 'Compte de {low} jusqu’à {high}.',
    'num.order20.hint.between-next': `Quel nombre vient après {low}${NNBSP}?`,
    'num.order20.hint.position': `Compte les nombres depuis la gauche${NBSP}: premier, deuxième, troisième…`,
    'num.order20.hint.position-finger': 'Montre chaque nombre du doigt et compte.',
    'num.order20.hint.nearest': 'Commence au nombre inscrit le plus proche.',
    'num.order20.hint.count-jumps':
      'Compte les sauts de {label} jusqu’au point d’interrogation, pas les traits.',
    'num.order20.hint.nearest-to': `Quel nombre inscrit est proche de {x}${NNBSP}?`,
    'num.order20.hint.jumps-from':
      'Commence à {label} et fais {dist, plural, one {# saut} other {# sauts}} vers la {dir, select, right {droite} other {gauche}}.',
    'num.order20.feedback.swapped': `{form, select, after {Après {n} veut dire${NBSP}: un pas plus loin. Le nombre devient plus grand.} other {Avant {n} veut dire${NBSP}: un pas en arrière. Le nombre devient plus petit.}}`,
    'num.order20.feedback.lines':
      'Tu as compté le trait de {label}. Compte les sauts d’un trait à l’autre.',
    'num.order20.lesson.jumps': `Les nombres sont sur les traits. De 10 à 13, tu fais 3 sauts. Compte les sauts, pas les traits. Après 13 vient 14${NBSP}: un saut vers la droite. Avant 13 vient 12${NBSP}: un saut vers la gauche.`,

    'num.compare20.read':
      '{rel, select, lt {{a} est plus petit que {b}} gt {{a} est plus grand que {b}} other {{a} est égal à {b}}}',
    'num.compare20.prompt.frames': `Où y a-t-il le plus de jetons${NBSP}: en haut ou en bas${NNBSP}?`,
    'num.compare20.option.top': 'en haut',
    'num.compare20.option.bottom': 'en bas',
    'num.compare20.option.same': 'autant',
    'num.compare20.prompt.sign': `Mets le bon signe${NBSP}: {task}`,
    'num.compare20.prompt.sign.spoken': `Que faut-il mettre entre {a} et {b}${NBSP}: plus petit que, plus grand que ou égal${NNBSP}?`,
    'num.compare20.prompt.larger': `Quel nombre est le plus grand${NBSP}: {a} ou {b}${NNBSP}?`,
    'num.compare20.prompt.extreme': `{want, select, largest {Quel est le plus grand nombre${NNBSP}?} other {Quel est le plus petit nombre${NNBSP}?}} {list}`,
    'num.compare20.prompt.more': `En haut, il y a {top} jetons, en bas {bottom}. {ask, select, more {Combien y en a-t-il de plus {side, select, top {en haut} other {en bas}}${NNBSP}?} other {Combien y en a-t-il de moins {side, select, top {en haut} other {en bas}}${NNBSP}?}}`,
    'num.compare20.step.pairs': 'Pose les jetons sur deux rangées et forme des paires.',
    'num.compare20.step.same': `Chaque jeton a un partenaire${NBSP}: il y en a autant.`,
    'num.compare20.step.no-partner': `{small, plural, one {# paire} other {# paires}}. {diff, plural, one {# jeton n’a} other {# jetons n’ont}} pas de partenaire${NBSP}: il y en a plus {side, select, top {en haut} other {en bas}}.`,
    'num.compare20.step.more-result': `{eq}${NBSP}: {side, select, top {en haut} other {en bas}}, il y en a {diff} de {ask, select, more {plus} other {moins}}.`,
    'num.compare20.step.equal': `Les deux nombres sont {a}${NBSP}: ils sont égaux.`,
    'num.compare20.step.larger': 'Donc {big} est plus grand que {small}.',
    'num.compare20.step.one-ten':
      '{ones, plural, =0 {{big} est une dizaine pleine.} other {{big}, c’est 10 et {ones}.}} {small} n’a pas de dizaine pleine.',
    'num.compare20.step.both-tens': `Les deux nombres ont une dizaine. Compare les unités${NBSP}: {a} a {ua, plural, one {# unité} other {# unités}}, {b} en a {ub}.`,
    'num.compare20.step.right': '{big} est plus à droite que {small} sur la droite numérique.',
    'num.compare20.step.sign-equal': `Tu mets le signe égal${NBSP}: {rel}`,
    'num.compare20.step.sign': `Le côté ouvert est tourné vers le plus grand nombre${NBSP}: {rel}`,
    'num.compare20.step.ten-first':
      'Les nombres avec une dizaine pleine sont plus grands que les nombres sans dizaine.',
    'num.compare20.step.order': `Du plus petit au plus grand${NBSP}: {chain}`,
    'num.compare20.step.extreme':
      '{want, select, largest {Le plus grand nombre est {x}.} other {Le plus petit nombre est {x}.}}',
    'num.compare20.hint.pairs': `Forme des paires${NBSP}: un jeton en haut, un en bas.`,
    'num.compare20.hint.no-partner': `Où reste-t-il des jetons sans partenaire${NNBSP}?`,
    'num.compare20.hint.count-up': `Compte seulement les jetons sans partenaire. Ou bien${NBSP}: combien y a-t-il de {small} à {large}${NNBSP}?`,
    'num.compare20.hint.which': `Quel nombre est le plus grand${NNBSP}?`,
    'num.compare20.hint.same-number': `Regarde bien${NBSP}: les nombres sont-ils différents${NNBSP}?`,
    'num.compare20.hint.full-row': `{ones, plural, =0 {{big} est une rangée pleine.} other {{big} est une rangée pleine et encore {ones}.}} Est-ce que {small} est une rangée pleine${NNBSP}?`,
    'num.compare20.hint.both-tens': `Les deux nombres ont une dizaine. Lequel a le plus d’unités${NNBSP}?`,
    'num.compare20.hint.right': `Quel nombre est le plus à droite sur la droite numérique${NNBSP}?`,
    'num.compare20.hint.open-side': 'Le côté ouvert du signe est tourné vers le plus grand nombre.',
    'num.compare20.hint.tens-first': 'Cherche d’abord les nombres avec une dizaine pleine.',
    'num.compare20.hint.order': 'Range les nombres du plus petit au plus grand.',
    'num.compare20.feedback.ones-only':
      'Ne regarde pas seulement les unités. {big} a une dizaine pleine, {small} non.',
    'num.compare20.feedback.ones-only-many':
      'Ne regarde pas seulement les unités. Les nombres avec une dizaine pleine sont plus grands que les nombres sans dizaine.',
    'num.compare20.feedback.sign-reversed':
      'Le côté ouvert du signe est tourné vers le plus grand nombre. Lis de gauche à droite.',
    'num.compare20.feedback.larger-not-difference': `{large}, c’est le nombre total. On cherche la différence${NBSP}: compte seulement les jetons sans partenaire.`,
    'num.compare20.lesson.ten':
      '12, c’est une rangée pleine et encore 2. 9 n’est pas une rangée pleine. C’est pourquoi 12 est plus grand que 9.',
    'num.compare20.lesson.sign': `Le signe est ouvert vers le plus grand nombre${NBSP}: {gt}. On lit${NBSP}: 12 est plus grand que 9. Dans l’autre sens, on écrit {lt}${NBSP}: 9 est plus petit que 12.`,
    'num.compare20.lesson.pairs': `Pose les jetons sur deux rangées. Forme des paires${NBSP}: un en haut, un en bas. Là où des jetons restent sans partenaire, il y en a plus. Ici, il en reste 3${NBSP}: 12, c’est 3 de plus que 9.`,

    'num.numbers-20.summary.count': 'Compter jusqu’à 20',
    'num.numbers-20.summary.five': 'Une demi-rangée, c’est 5. 5 et 3 font 8.',
    'num.numbers-20.summary.ten': 'Une rangée pleine, c’est 10. 10 et 3 font 13.',
    'num.numbers-20.summary.write':
      'Dans 13, le 1 représente la dizaine et le 3 les unités. Tu écris la dizaine en premier.',
    'num.numbers-20.summary.order': 'Ordonner les nombres',
    'num.numbers-20.summary.line':
      'Avant 13 vient 12, après 13 vient 14. Plus à droite veut dire plus grand.',
    'num.numbers-20.summary.jumps':
      'Sur la droite numérique, tu comptes les sauts, pas les traits.',
    'num.numbers-20.summary.compare': 'Comparer les nombres',
    'num.numbers-20.summary.sign': 'Le côté ouvert du signe est tourné vers le plus grand nombre.',
    'num.numbers-20.summary.by-ten':
      'Un nombre avec une dizaine pleine est plus grand qu’un nombre sans dizaine. Si les deux ont une dizaine, ce sont les unités qui décident.',
    'num.numbers-20.summary.word.ten': 'dizaine et unité',
    'num.numbers-20.summary.meaning.ten': '13 a 1 dizaine et 3 unités.',
    'num.numbers-20.summary.word.neighbours': 'le précédent et le suivant',
    'num.numbers-20.summary.meaning.neighbours':
      '12 est le précédent de 13. 14 est le suivant de 13.',
    'num.numbers-20.summary.word.signs': 'plus grand que, plus petit que',
    'num.numbers-20.summary.meaning.signs': '{gt} et {lt}',
    'num.numbers-20.summary.word.line': 'droite numérique',
    'num.numbers-20.summary.meaning.line':
      'Une ligne avec des traits. Les nombres sont sur les traits, dans l’ordre.',

    'num.numbers-20.use.kiosk.who': 'Un enfant au kiosque',
    'num.numbers-20.use.kiosk.said': `Une bande dessinée coûte 12 francs. L’enfant a un billet de 10 francs. 12, c’est plus que 10${NBSP}: l’argent ne suffit pas encore.`,
    'num.numbers-20.use.houses.who': 'Dans une rue',
    'num.numbers-20.use.houses.said': `D’un côté de la rue, il y a souvent les numéros pairs${NBSP}: 2, 4, 6, 8… Pour trouver le 14, on continue de 2 en 2.`,
    'num.numbers-20.use.kita.who': 'Un assistant socio-éducatif CFC à la crèche',
    'num.numbers-20.use.kita.said': `Avant de quitter la place dans la forêt, il compte les enfants${NBSP}: 14. À la crèche, il compte encore une fois. Il doit y en avoir de nouveau 14.`,
    'num.numbers-20.use.parcels.who': 'Une logisticienne CFC',
    'num.numbers-20.use.parcels.said': `Le bulletin de livraison indique 20 colis. Elle n’en compte que 18. 18, c’est moins que 20${NBSP}: il manque 2 colis, et elle le signale.`,
  },
  'it-CH': {
    'num.count20.prompt.frame': 'Quanti gettoni ci sono?',
    'num.count20.prompt.word': 'Scrivi il numero in cifre: {word}',
    'num.count20.prompt.word.spoken': 'Scrivi il numero {word} in cifre.',
    'num.count20.word':
      '{n, plural, =11 {undici} =12 {dodici} =13 {tredici} =14 {quattordici} =15 {quindici} =16 {sedici} =17 {diciassette} =18 {diciotto} =19 {diciannove} =20 {venti} other {#}}',
    'num.count20.prompt.pick': 'Quanti gettoni ci sono? Scegli il numero giusto.',
    'num.count20.prompt.row': 'Come continua la sequenza? {row}',
    'num.count20.step.row-rule':
      '{dir, select, up {Ogni numero è {k} in più del numero prima.} other {Ogni numero è {k} in meno del numero prima.}}',
    'num.count20.step.row-next': 'Dopo {last} viene quindi {x}: {eq}',
    'num.count20.step.word-twenty': 'Il numero {word} è 10 e 10: due file piene.',
    'num.count20.step.write-twenty': 'Due decine: scrivi 20.',
    'num.count20.step.word': 'Il numero {word} è 10 e {ones}.',
    'num.count20.step.write':
      'Scrivi {x}: prima la cifra 1 per la fila piena, poi la cifra {ones}.',
    'num.count20.step.small': 'Sono {x} gettoni. Così pochi li vedi a colpo d’occhio.',
    'num.count20.step.five': 'Mezza fila: sono 5 gettoni.',
    'num.count20.step.five-and':
      'Mezza fila sono 5. {rest, plural, one {Poi c’è ancora # gettone.} other {Poi ci sono ancora # gettoni.}}',
    'num.count20.step.five-sum': '5 e {rest} fanno {x}.',
    'num.count20.step.ten': 'La fila è piena. Una fila piena sono 10 gettoni.',
    'num.count20.step.full-row': 'La fila in alto è piena: sono 10.',
    'num.count20.step.twenty': 'Anche la fila in basso è piena: 10 e 10 fanno 20.',
    'num.count20.step.ten-and':
      'In basso {ones, plural, one {c’è ancora # gettone} other {ci sono ancora # gettoni}}. 10 e {ones} fanno {x}.',
    'num.count20.hint.half': 'Mezza fila sono 5.',
    'num.count20.hint.touch': 'Indica ogni gettone una sola volta e conta.',
    'num.count20.hint.five-more': 'Guarda prima i 5. Quanti ce ne sono in più?',
    'num.count20.hint.row': 'Una fila piena sono 10.',
    'num.count20.hint.count-on': 'Comincia da 10 e continua a contare in basso: 11, 12, …',
    'num.count20.hint.word-tens': 'Quante decine e quante unità ha il numero?',
    'num.count20.hint.twenty': 'Venti sono due decine piene.',
    'num.count20.hint.ten-first':
      'La decina viene prima: scrivi prima la cifra 1, poi la cifra {ones}.',
    'num.count20.hint.row-compare': 'Guarda {a} e {b}: aumenta o diminuisce? Di quanto?',
    'num.count20.hint.row-next':
      '{dir, select, up {I numeri aumentano sempre di {k}. Che cosa viene dopo {last}?} other {I numeri diminuiscono sempre di {k}. Che cosa viene dopo {last}?}}',
    'num.count20.feedback.reversed':
      'Attenzione, hai invertito le cifre! Si scrive prima la cifra 1 della decina, poi la cifra {ones}.',
    'num.count20.feedback.missed':
      '{big, select, yes {Quasi! Manca un gettone. Prendi la fila piena come 10 e continua a contare in basso.} other {Quasi! Manca un gettone. Guarda prima la mezza fila: sono 5.}}',
    'num.count20.feedback.twice':
      'Quasi! Hai contato un gettone due volte. Indica ogni gettone una sola volta.',
    'num.count20.feedback.step-of-one':
      'La sequenza va di due in due. Sussurra il numero in mezzo e di’ il successivo ad alta voce.',
    'num.count20.feedback.backward': 'La sequenza va all’indietro: i numeri diminuiscono.',
    'num.count20.lesson.five':
      'Mezza fila sono 5. Se vedi 5 e ancora 3, sono 8. Così non devi contare uno per uno.',
    'num.count20.lesson.ten':
      'La fila in alto è piena: sono 10. In basso ci sono 3 gettoni. 10 e 3 fanno 13. In 13 la cifra 1 sta per la fila piena e la cifra 3 per i gettoni in basso.',

    'num.order20.prompt.after': 'Quale numero viene dopo {n}?',
    'num.order20.prompt.before': 'Quale numero viene prima di {n}?',
    'num.order20.prompt.between': 'Quale numero manca? {row}',
    'num.order20.prompt.between.spoken': 'Quale numero sta tra {low} e {high}?',
    'num.order20.prompt.position':
      'Ecco una fila: {row}. Qual è il {k, plural, =2 {secondo} =3 {terzo} =4 {quarto} =5 {quinto} =6 {sesto} other {#°}} numero?',
    'num.order20.prompt.read': 'Quale numero sta al punto interrogativo?',
    'num.order20.prompt.mark': 'Dov’è il numero {n}? Scegli la lettera.',
    'num.order20.prompt.mark.spoken':
      'Dov’è il numero {n} sulla retta dei numeri? Scegli la lettera.',
    'num.order20.step.after': 'Il numero dopo {n} è 1 in più: un salto verso destra.',
    'num.order20.step.before': 'Il numero prima di {n} è 1 in meno: un salto verso sinistra.',
    'num.order20.step.after-result': 'Dopo {n} viene {x}: {eq}',
    'num.order20.step.before-result': 'Prima di {n} viene {x}: {eq}',
    'num.order20.step.between': 'Tra {low} e {high} c’è un solo numero.',
    'num.order20.step.between-result':
      'Dopo {low} viene {x}, dopo {x} viene {high}. Il numero cercato è {x}.',
    'num.order20.step.position':
      'Conta da sinistra: il primo numero è {first}, il secondo è {second}.',
    'num.order20.step.position-result':
      'Continua a contare. Il {k, plural, =2 {secondo} =3 {terzo} =4 {quarto} =5 {quinto} =6 {sesto} other {#°}} numero è {x}.',
    'num.order20.step.start-at': 'Comincia dal numero scritto più vicino: {label}.',
    'num.order20.step.jumps':
      'Da {label} {dist, plural, one {c’è # salto} other {ci sono # salti}} verso {dir, select, right {destra} other {sinistra}}.',
    'num.order20.step.read-result': '{eq}. Al punto interrogativo c’è {x}.',
    'num.order20.step.mark-result': '{eq}. Il numero {x} è alla lettera {letter}.',
    'num.order20.hint.after': 'Dopo vuol dire: 1 in più.',
    'num.order20.hint.before': 'Prima vuol dire: 1 in meno.',
    'num.order20.hint.after-line': 'Pensa alla retta dei numeri: da {n} fai un salto verso destra.',
    'num.order20.hint.before-line':
      'Pensa alla retta dei numeri: da {n} fai un salto verso sinistra.',
    'num.order20.hint.between': 'Conta da {low} fino a {high}.',
    'num.order20.hint.between-next': 'Quale numero viene dopo {low}?',
    'num.order20.hint.position': 'Conta i numeri da sinistra: primo, secondo, terzo …',
    'num.order20.hint.position-finger': 'Indica ogni numero con il dito e conta.',
    'num.order20.hint.nearest': 'Comincia dal numero scritto più vicino.',
    'num.order20.hint.count-jumps':
      'Conta i salti da {label} fino al punto interrogativo, non le lineette.',
    'num.order20.hint.nearest-to': 'Quale numero scritto è vicino a {x}?',
    'num.order20.hint.jumps-from':
      'Comincia da {label} e fai {dist, plural, one {# salto} other {# salti}} verso {dir, select, right {destra} other {sinistra}}.',
    'num.order20.feedback.swapped':
      '{form, select, after {Dopo {n} vuol dire: un passo avanti. Il numero diventa più grande.} other {Prima di {n} vuol dire: un passo indietro. Il numero diventa più piccolo.}}',
    'num.order20.feedback.lines':
      'Hai contato anche la lineetta di {label}. Conta i salti da una lineetta all’altra.',
    'num.order20.lesson.jumps':
      'I numeri stanno sulle lineette. Da 10 a 13 fai 3 salti. Conta i salti, non le lineette. Dopo 13 viene 14: un salto verso destra. Prima di 13 viene 12: un salto verso sinistra.',

    'num.compare20.read':
      '{rel, select, lt {{a} è minore di {b}} gt {{a} è maggiore di {b}} other {{a} è uguale a {b}}}',
    'num.compare20.prompt.frames': 'Dove ci sono più gettoni: sopra o sotto?',
    'num.compare20.option.top': 'sopra',
    'num.compare20.option.bottom': 'sotto',
    'num.compare20.option.same': 'tanti quanti',
    'num.compare20.prompt.sign': 'Metti il segno giusto: {task}',
    'num.compare20.prompt.sign.spoken':
      'Che cosa va tra {a} e {b}: minore di, maggiore di o uguale?',
    'num.compare20.prompt.larger': 'Quale numero è più grande: {a} o {b}?',
    'num.compare20.prompt.extreme':
      '{want, select, largest {Qual è il numero più grande?} other {Qual è il numero più piccolo?}} {list}',
    'num.compare20.prompt.more':
      'Sopra ci sono {top} gettoni, sotto {bottom}. {ask, select, more {Quanti ce ne sono in più {side, select, top {sopra} other {sotto}}?} other {Quanti ce ne sono in meno {side, select, top {sopra} other {sotto}}?}}',
    'num.compare20.step.pairs': 'Metti i gettoni in due file e forma delle coppie.',
    'num.compare20.step.same': 'Ogni gettone ha un compagno: sono tanti quanti.',
    'num.compare20.step.no-partner':
      '{small, plural, one {# coppia} other {# coppie}}. {diff, plural, one {# gettone non ha} other {# gettoni non hanno}} un compagno: ce ne sono di più {side, select, top {sopra} other {sotto}}.',
    'num.compare20.step.more-result':
      '{eq}: {side, select, top {sopra} other {sotto}} {diff, plural, one {c’è # gettone} other {ci sono # gettoni}} in {ask, select, more {più} other {meno}}.',
    'num.compare20.step.equal': 'Tutti e due i numeri sono {a}: sono uguali.',
    'num.compare20.step.larger': 'Quindi {big} è maggiore di {small}.',
    'num.compare20.step.one-ten':
      '{ones, plural, =0 {{big} è una decina piena.} other {{big} è 10 e {ones}.}} {small} non ha una decina piena.',
    'num.compare20.step.both-tens':
      'Tutti e due i numeri hanno una decina. Confronta le unità: {a} ha {ua} unità, {b} ne ha {ub}.',
    'num.compare20.step.right': 'Sulla retta dei numeri {big} sta più a destra di {small}.',
    'num.compare20.step.sign-equal': 'Metti il segno uguale: {rel}',
    'num.compare20.step.sign': 'La parte aperta è rivolta verso il numero più grande: {rel}',
    'num.compare20.step.ten-first':
      'I numeri con una decina piena sono più grandi dei numeri senza decina.',
    'num.compare20.step.order': 'Dal più piccolo al più grande: {chain}',
    'num.compare20.step.extreme':
      '{want, select, largest {Il numero più grande è {x}.} other {Il numero più piccolo è {x}.}}',
    'num.compare20.hint.pairs': 'Forma delle coppie: un gettone sopra, uno sotto.',
    'num.compare20.hint.no-partner': 'Dove restano gettoni senza compagno?',
    'num.compare20.hint.count-up':
      'Conta solo i gettoni senza compagno. Oppure: quanti ce ne sono da {small} a {large}?',
    'num.compare20.hint.which': 'Quale numero è più grande?',
    'num.compare20.hint.same-number': 'Guarda bene: i numeri sono diversi?',
    'num.compare20.hint.full-row':
      '{ones, plural, =0 {{big} è una fila piena.} other {{big} è una fila piena e ancora {ones}.}} {small} è una fila piena?',
    'num.compare20.hint.both-tens': 'Tutti e due i numeri hanno una decina. Quale ha più unità?',
    'num.compare20.hint.right': 'Quale numero sta più a destra sulla retta dei numeri?',
    'num.compare20.hint.open-side':
      'La parte aperta del segno è rivolta verso il numero più grande.',
    'num.compare20.hint.tens-first': 'Cerca prima i numeri con una decina piena.',
    'num.compare20.hint.order': 'Metti i numeri in ordine dal più piccolo al più grande.',
    'num.compare20.feedback.ones-only':
      'Non guardare solo le unità. {big} ha una decina piena, {small} no.',
    'num.compare20.feedback.ones-only-many':
      'Non guardare solo le unità. I numeri con una decina piena sono più grandi dei numeri senza decina.',
    'num.compare20.feedback.sign-reversed':
      'La parte aperta del segno è rivolta verso il numero più grande. Leggi da sinistra a destra.',
    'num.compare20.feedback.larger-not-difference':
      '{large} è il numero totale. Si cerca la differenza: conta solo i gettoni senza compagno.',
    'num.compare20.lesson.ten':
      '12 è una fila piena e ancora 2. 9 non è una fila piena. Per questo 12 è maggiore di 9.',
    'num.compare20.lesson.sign':
      'Il segno è aperto verso il numero più grande: {gt}. Si legge: 12 è maggiore di 9. Al contrario si scrive {lt}: 9 è minore di 12.',
    'num.compare20.lesson.pairs':
      'Metti i gettoni in due file. Forma delle coppie: uno sopra, uno sotto. Dove restano gettoni senza compagno, ce ne sono di più. Qui ne restano 3: 12 è 3 in più di 9.',

    'num.numbers-20.summary.count': 'Contare fino a 20',
    'num.numbers-20.summary.five': 'Mezza fila sono 5. 5 e 3 fanno 8.',
    'num.numbers-20.summary.ten': 'Una fila piena sono 10. 10 e 3 fanno 13.',
    'num.numbers-20.summary.write':
      'In 13 la cifra 1 sta per la decina e la cifra 3 per le unità. La decina si scrive per prima.',
    'num.numbers-20.summary.order': 'Ordinare i numeri',
    'num.numbers-20.summary.line':
      'Prima di 13 viene 12, dopo 13 viene 14. Più a destra vuol dire più grande.',
    'num.numbers-20.summary.jumps': 'Sulla retta dei numeri conti i salti, non le lineette.',
    'num.numbers-20.summary.compare': 'Confrontare i numeri',
    'num.numbers-20.summary.sign':
      'La parte aperta del segno è rivolta verso il numero più grande.',
    'num.numbers-20.summary.by-ten':
      'Un numero con una decina piena è più grande di un numero senza decina. Se tutti e due hanno una decina, decidono le unità.',
    'num.numbers-20.summary.word.ten': 'decina e unità',
    'num.numbers-20.summary.meaning.ten': '13 ha 1 decina e 3 unità.',
    'num.numbers-20.summary.word.neighbours': 'il precedente e il successivo',
    'num.numbers-20.summary.meaning.neighbours':
      '12 è il precedente di 13. 14 è il successivo di 13.',
    'num.numbers-20.summary.word.signs': 'maggiore di, minore di',
    'num.numbers-20.summary.meaning.signs': '{gt} e {lt}',
    'num.numbers-20.summary.word.line': 'retta dei numeri',
    'num.numbers-20.summary.meaning.line':
      'Una linea con delle lineette. I numeri stanno in ordine sulle lineette.',

    'num.numbers-20.use.kiosk.who': 'Un bambino al chiosco',
    'num.numbers-20.use.kiosk.said':
      'Un fumetto costa 12 franchi. Il bambino ha una banconota da 10 franchi. 12 è più di 10: i soldi non bastano ancora.',
    'num.numbers-20.use.houses.who': 'Per strada',
    'num.numbers-20.use.houses.said':
      'Su un lato della strada ci sono spesso i numeri civici pari: 2, 4, 6, 8 … Chi cerca il 14 continua a contare di due in due.',
    'num.numbers-20.use.kita.who': 'Un operatore socioassistenziale AFC all’asilo nido',
    'num.numbers-20.use.kita.said':
      'Prima di lasciare il posto nel bosco conta i bambini: 14. All’asilo nido conta ancora una volta. Devono essere di nuovo 14.',
    'num.numbers-20.use.parcels.who': 'Una logistica AFC',
    'num.numbers-20.use.parcels.said':
      'Sulla bolla di consegna ci sono 20 pacchi. Lei ne conta solo 18. 18 è meno di 20: mancano 2 pacchi, e lei lo segnala.',
  },
  en: {
    'num.count20.prompt.frame': 'How many counters are there?',
    'num.count20.prompt.word': 'Write the number in digits: {word}',
    'num.count20.prompt.word.spoken': 'Write the number {word} in digits.',
    'num.count20.word':
      '{n, plural, =11 {eleven} =12 {twelve} =13 {thirteen} =14 {fourteen} =15 {fifteen} =16 {sixteen} =17 {seventeen} =18 {eighteen} =19 {nineteen} =20 {twenty} other {#}}',
    'num.count20.prompt.pick': 'How many counters are there? Choose the right number.',
    'num.count20.prompt.row': 'How does the row go on? {row}',
    'num.count20.step.row-rule':
      '{dir, select, up {Each number is {k} more than the one before.} other {Each number is {k} less than the one before.}}',
    'num.count20.step.row-next': 'So after {last} comes {x}: {eq}',
    'num.count20.step.word-twenty': 'The number {word} is 10 and 10: two full rows.',
    'num.count20.step.write-twenty': 'Two tens: you write 20.',
    'num.count20.step.word': 'The number {word} is 10 and {ones}.',
    'num.count20.step.write': 'You write {x}: first the 1 for the full row, then the {ones}.',
    'num.count20.step.small': 'There are {x} counters. You can see so few at a glance.',
    'num.count20.step.five': 'Half a row: that is 5 counters.',
    'num.count20.step.five-and':
      'Half a row is 5. {rest, plural, one {There is # more counter.} other {There are # more counters.}}',
    'num.count20.step.five-sum': '5 and {rest} make {x}.',
    'num.count20.step.ten': 'The row is full. A full row is 10 counters.',
    'num.count20.step.full-row': 'The top row is full: that is 10.',
    'num.count20.step.twenty': 'The bottom row is full too: 10 and 10 make 20.',
    'num.count20.step.ten-and':
      'Below {ones, plural, one {there is # more counter} other {there are # more counters}}. 10 and {ones} make {x}.',
    'num.count20.hint.half': 'Half a row is 5.',
    'num.count20.hint.touch': 'Point to each counter once and count.',
    'num.count20.hint.five-more': 'See the 5 first. How many more are there?',
    'num.count20.hint.row': 'A full row is 10.',
    'num.count20.hint.count-on': 'Start at 10 and count on below: 11, 12, …',
    'num.count20.hint.word-tens': 'How many tens and how many ones does the number have?',
    'num.count20.hint.twenty': 'Twenty is two full tens.',
    'num.count20.hint.ten-first': 'The ten comes first: write the 1 first, then the {ones}.',
    'num.count20.hint.row-compare': 'Look at {a} and {b}: does it go up or down? By how much?',
    'num.count20.hint.row-next':
      '{dir, select, up {The numbers always go up by {k}. What comes after {last}?} other {The numbers always go down by {k}. What comes after {last}?}}',
    'num.count20.feedback.reversed':
      'Careful, the digits are swapped! Write the 1 for the ten first, then the {ones}.',
    'num.count20.feedback.missed':
      '{big, select, yes {Almost! One counter is missing. Take the full row as 10 and count on below.} other {Almost! One counter is missing. See half a row first: that is 5.}}',
    'num.count20.feedback.twice':
      'Almost! You counted one counter twice. Point to each counter only once.',
    'num.count20.feedback.step-of-one':
      'The row goes in twos. Whisper the number in between and say the next one aloud.',
    'num.count20.feedback.backward': 'The row goes backwards: the numbers get smaller.',
    'num.count20.lesson.five':
      'Half a row is 5. If you see 5 and 3 more, that makes 8. So you do not have to count one by one.',
    'num.count20.lesson.ten':
      'The top row is full: that is 10. There are 3 below. 10 and 3 make 13. In 13, the 1 stands for the full row and the 3 for the counters below.',

    'num.order20.prompt.after': 'Which number comes after {n}?',
    'num.order20.prompt.before': 'Which number comes before {n}?',
    'num.order20.prompt.between': 'Which number is missing? {row}',
    'num.order20.prompt.between.spoken': 'Which number is between {low} and {high}?',
    'num.order20.prompt.position':
      'Here is a row: {row}. Which is the {k, plural, =2 {second} =3 {third} =4 {fourth} =5 {fifth} =6 {sixth} other {#th}} number?',
    'num.order20.prompt.read': 'Which number is at the question mark?',
    'num.order20.prompt.mark': 'Where is {n}? Choose the letter.',
    'num.order20.prompt.mark.spoken': 'Where is {n} on the number line? Choose the letter.',
    'num.order20.step.after': 'The number after {n} is 1 more: one jump to the right.',
    'num.order20.step.before': 'The number before {n} is 1 less: one jump to the left.',
    'num.order20.step.after-result': 'After {n} comes {x}: {eq}',
    'num.order20.step.before-result': 'Before {n} comes {x}: {eq}',
    'num.order20.step.between': 'There is exactly one number between {low} and {high}.',
    'num.order20.step.between-result':
      'After {low} comes {x}, after {x} comes {high}. The missing number is {x}.',
    'num.order20.step.position':
      'Count from the left: the first number is {first}, the second is {second}.',
    'num.order20.step.position-result':
      'Keep counting. The {k, plural, =2 {second} =3 {third} =4 {fourth} =5 {fifth} =6 {sixth} other {#th}} number is {x}.',
    'num.order20.step.start-at': 'Start at the nearest labelled number: {label}.',
    'num.order20.step.jumps':
      'From {label} it is {dist, plural, one {# jump} other {# jumps}} to the {dir, select, right {right} other {left}}.',
    'num.order20.step.read-result': '{eq}. The number at the question mark is {x}.',
    'num.order20.step.mark-result': '{eq}. The number {x} is at the letter {letter}.',
    'num.order20.hint.after': 'After means: 1 more.',
    'num.order20.hint.before': 'Before means: 1 less.',
    'num.order20.hint.after-line':
      'Think of the number line: from {n}, make one jump to the right.',
    'num.order20.hint.before-line':
      'Think of the number line: from {n}, make one jump to the left.',
    'num.order20.hint.between': 'Count from {low} to {high}.',
    'num.order20.hint.between-next': 'Which number comes after {low}?',
    'num.order20.hint.position': 'Count the numbers from the left: first, second, third …',
    'num.order20.hint.position-finger': 'Point to each number with your finger and count.',
    'num.order20.hint.nearest': 'Start at the nearest labelled number.',
    'num.order20.hint.count-jumps':
      'Count the jumps from {label} to the question mark, not the lines.',
    'num.order20.hint.nearest-to': 'Which labelled number is close to {x}?',
    'num.order20.hint.jumps-from':
      'Start at {label} and make {dist, plural, one {# jump} other {# jumps}} to the {dir, select, right {right} other {left}}.',
    'num.order20.feedback.swapped':
      '{form, select, after {After {n} means: one step on. The number gets larger.} other {Before {n} means: one step back. The number gets smaller.}}',
    'num.order20.feedback.lines':
      'You counted the line at {label} too. Count the jumps from line to line.',
    'num.order20.lesson.jumps':
      'The numbers sit on the lines. From 10 to 13 you make 3 jumps. Count the jumps, not the lines. After 13 comes 14: one jump to the right. Before 13 comes 12: one jump to the left.',

    'num.compare20.read':
      '{rel, select, lt {{a} is less than {b}} gt {{a} is greater than {b}} other {{a} is equal to {b}}}',
    'num.compare20.prompt.frames': 'Where are there more counters: at the top or at the bottom?',
    'num.compare20.option.top': 'at the top',
    'num.compare20.option.bottom': 'at the bottom',
    'num.compare20.option.same': 'the same number',
    'num.compare20.prompt.sign': 'Put in the right sign: {task}',
    'num.compare20.prompt.sign.spoken':
      'What goes between {a} and {b}: less than, greater than or equal to?',
    'num.compare20.prompt.larger': 'Which number is larger: {a} or {b}?',
    'num.compare20.prompt.extreme':
      '{want, select, largest {Which is the largest number?} other {Which is the smallest number?}} {list}',
    'num.compare20.prompt.more':
      'There are {top} counters at the top and {bottom} at the bottom. {ask, select, more {How many more are there at the {side, select, top {top} other {bottom}}?} other {How many fewer are there at the {side, select, top {top} other {bottom}}?}}',
    'num.compare20.step.pairs': 'Put the counters in two rows and make pairs.',
    'num.compare20.step.same': 'Every counter has a partner: there are the same number.',
    'num.compare20.step.no-partner':
      '{small, plural, one {# pair} other {# pairs}}. {diff, plural, one {# counter has} other {# counters have}} no partner: there are more at the {side, select, top {top} other {bottom}}.',
    'num.compare20.step.more-result':
      '{eq}: there {diff, plural, one {is # counter} other {are # counters}} {ask, select, more {more} other {fewer}} at the {side, select, top {top} other {bottom}}.',
    'num.compare20.step.equal': 'Both numbers are {a}: they are equal.',
    'num.compare20.step.larger': 'So {big} is greater than {small}.',
    'num.compare20.step.one-ten':
      '{ones, plural, =0 {{big} is a full ten.} other {{big} is 10 and {ones}.}} {small} has no full ten.',
    'num.compare20.step.both-tens':
      'Both numbers have a ten. Compare the ones: {a} has {ua}, {b} has {ub}.',
    'num.compare20.step.right': '{big} is further right on the number line than {small}.',
    'num.compare20.step.sign-equal': 'You put the equals sign: {rel}',
    'num.compare20.step.sign': 'The open side faces the larger number: {rel}',
    'num.compare20.step.ten-first':
      'Numbers with a full ten are larger than numbers without a ten.',
    'num.compare20.step.order': 'From smallest to largest: {chain}',
    'num.compare20.step.extreme':
      '{want, select, largest {The largest number is {x}.} other {The smallest number is {x}.}}',
    'num.compare20.hint.pairs': 'Make pairs: one counter at the top, one at the bottom.',
    'num.compare20.hint.no-partner': 'Where are counters left without a partner?',
    'num.compare20.hint.count-up':
      'Count only the counters without a partner. Or: how many is it from {small} to {large}?',
    'num.compare20.hint.which': 'Which number is larger?',
    'num.compare20.hint.same-number': 'Look carefully: are the numbers different?',
    'num.compare20.hint.full-row':
      '{ones, plural, =0 {{big} is a full row.} other {{big} is a full row and {ones} more.}} Is {small} a full row?',
    'num.compare20.hint.both-tens': 'Both numbers have a ten. Which one has more ones?',
    'num.compare20.hint.right': 'Which number is further right on the number line?',
    'num.compare20.hint.open-side': 'The open side of the sign faces the larger number.',
    'num.compare20.hint.tens-first': 'Look for the numbers with a full ten first.',
    'num.compare20.hint.order': 'Put the numbers in order from smallest to largest.',
    'num.compare20.feedback.ones-only':
      'Don’t look only at the ones. {big} has a full ten, {small} does not.',
    'num.compare20.feedback.ones-only-many':
      'Don’t look only at the ones. Numbers with a full ten are larger than numbers without a ten.',
    'num.compare20.feedback.sign-reversed':
      'The open side of the sign faces the larger number. Read from left to right.',
    'num.compare20.feedback.larger-not-difference':
      '{large} is the whole amount. The question is the difference: count only the counters without a partner.',
    'num.compare20.lesson.ten':
      '12 is a full row and 2 more. 9 is not a full row. That is why 12 is greater than 9.',
    'num.compare20.lesson.sign':
      'The sign opens towards the larger number: {gt}. You read: 12 is greater than 9. The other way round you write {lt}: 9 is less than 12.',
    'num.compare20.lesson.pairs':
      'Put the counters in two rows. Make pairs: one at the top, one at the bottom. Where counters are left without a partner, there are more. Here 3 are left: 12 is 3 more than 9.',

    'num.numbers-20.summary.count': 'Counting to 20',
    'num.numbers-20.summary.five': 'Half a row is 5. 5 and 3 make 8.',
    'num.numbers-20.summary.ten': 'A full row is 10. 10 and 3 make 13.',
    'num.numbers-20.summary.write':
      'In 13, the 1 stands for the ten and the 3 for the ones. You write the ten first.',
    'num.numbers-20.summary.order': 'Putting numbers in order',
    'num.numbers-20.summary.line':
      'Before 13 comes 12, after 13 comes 14. Further right means larger.',
    'num.numbers-20.summary.jumps': 'On the number line you count the jumps, not the lines.',
    'num.numbers-20.summary.compare': 'Comparing numbers',
    'num.numbers-20.summary.sign': 'The open side of the sign faces the larger number.',
    'num.numbers-20.summary.by-ten':
      'A number with a full ten is larger than a number without a ten. If both have a ten, the ones decide.',
    'num.numbers-20.summary.word.ten': 'tens and ones',
    'num.numbers-20.summary.meaning.ten': '13 has 1 ten and 3 ones.',
    'num.numbers-20.summary.word.neighbours': 'the number before, the number after',
    'num.numbers-20.summary.meaning.neighbours':
      '12 is the number before 13. 14 is the number after 13.',
    'num.numbers-20.summary.word.signs': 'greater than, less than',
    'num.numbers-20.summary.meaning.signs': '{gt} and {lt}',
    'num.numbers-20.summary.word.line': 'number line',
    'num.numbers-20.summary.meaning.line':
      'A line with marks. The numbers sit on the marks in order.',

    'num.numbers-20.use.kiosk.who': 'A child at the kiosk',
    'num.numbers-20.use.kiosk.said':
      'A comic costs 12 francs. The child has a 10-franc note. 12 is more than 10: the money is not enough yet.',
    'num.numbers-20.use.houses.who': 'Out in the street',
    'num.numbers-20.use.houses.said':
      'One side of a street often has the even house numbers: 2, 4, 6, 8 … To find number 14, you count on in twos.',
    'num.numbers-20.use.kita.who': 'A childcare worker (Fachmann Betreuung EFZ) at a day nursery',
    'num.numbers-20.use.kita.said':
      'Before leaving the place in the forest, he counts the children: 14. At the nursery he counts again. There must be 14 again.',
    'num.numbers-20.use.parcels.who': 'A logistics worker (Logistikerin EFZ)',
    'num.numbers-20.use.parcels.said':
      'The delivery note says 20 parcels. She counts only 18. 18 is less than 20: 2 parcels are missing, and she reports it.',
  },
  rm: {
    'num.count20.prompt.frame': 'Quantas plattinas èn quai?',
    'num.count20.prompt.word': 'Scriva il dumber cun cifras: {word}',
    'num.count20.prompt.word.spoken': 'Scriva il dumber {word} cun cifras.',
    'num.count20.word':
      '{n, plural, =11 {indesch} =12 {dudesch} =13 {tredesch} =14 {quattordesch} =15 {quindesch} =16 {sedesch} =17 {deschset} =18 {deschdotg} =19 {deschnov} =20 {ventg} other {#}}',
    'num.count20.prompt.pick': 'Quantas plattinas èn quai? Tscherna il dumber correct.',
    'num.count20.prompt.row': 'Co va la retscha vinavant? {row}',
    'num.count20.step.row-rule':
      '{dir, select, up {Mintga dumber è {k} dapli ch’il dumber avant.} other {Mintga dumber è {k} damain ch’il dumber avant.}}',
    'num.count20.step.row-next': 'Suenter {last} vegn pia {x}: {eq}',
    'num.count20.step.word-twenty': 'Il dumber {word} è 10 e 10: duas retschas plainas.',
    'num.count20.step.write-twenty': 'Duas dieschinas: ti scrivas 20.',
    'num.count20.step.word': 'Il dumber {word} è 10 e {ones}.',
    'num.count20.step.write':
      'Ti scrivas {x}: l’emprim la cifra 1 per la retscha plaina, lura la cifra {ones}.',
    'num.count20.step.small': 'Quai èn {x} plattinas. Uschè paucas vesas ti cun in egliada.',
    'num.count20.step.five': 'Ina mesa retscha: quai èn 5 plattinas.',
    'num.count20.step.five-and':
      'Ina mesa retscha èn 5. {rest, plural, one {Lura vegn anc # plattina vitiers.} other {Lura vegnan anc # plattinas vitiers.}}',
    'num.count20.step.five-sum': '5 e {rest} fan {x}.',
    'num.count20.step.ten': 'La retscha è plaina. Ina retscha plaina èn 10 plattinas.',
    'num.count20.step.full-row': 'La retscha sura è plaina: quai èn 10.',
    'num.count20.step.twenty': 'Era la retscha sut è plaina: 10 e 10 fan 20.',
    'num.count20.step.ten-and':
      'Sutvart {ones, plural, one {è anc # plattina} other {èn anc # plattinas}}. 10 e {ones} fan {x}.',
    'num.count20.hint.half': 'Ina mesa retscha èn 5.',
    'num.count20.hint.touch': 'Mussa mintga plattina mo ina giada e dumbra.',
    'num.count20.hint.five-more': 'Guarda l’emprim las 5. Quantas vegnan anc vitiers?',
    'num.count20.hint.row': 'Ina retscha plaina èn 10.',
    'num.count20.hint.count-on': 'Cumenza cun 10 e dumbra vinavant sutvart: 11, 12, …',
    'num.count20.hint.word-tens': 'Quantas dieschinas e quantas unitads ha il dumber?',
    'num.count20.hint.twenty': 'Ventg èn duas dieschinas plainas.',
    'num.count20.hint.ten-first':
      'La dieschina vegn l’emprim: scriva l’emprim la cifra 1, lura la cifra {ones}.',
    'num.count20.hint.row-compare': 'Guarda {a} e {b}: dat quai dapli u damain? Per quant?',
    'num.count20.hint.row-next':
      '{dir, select, up {Ils dumbers creschan adina per {k}. Tge vegn suenter {last}?} other {Ils dumbers vegnan adina {k} pli pitschens. Tge vegn suenter {last}?}}',
    'num.count20.feedback.reversed':
      'Attenziun, ti has barattà las cifras! Ins scriva l’emprim la cifra 1 per la dieschina, lura la cifra {ones}.',
    'num.count20.feedback.missed':
      '{big, select, yes {Quasi! I manca ina plattina. Prenda la retscha plaina sco 10 e dumbra vinavant sutvart.} other {Quasi! I manca ina plattina. Guarda l’emprim la mesa retscha: quai èn 5.}}',
    'num.count20.feedback.twice':
      'Quasi! Ti has dumbrà ina plattina duas giadas. Mussa mintga plattina mo ina giada.',
    'num.count20.feedback.step-of-one':
      'La retscha va en pass da dus. Di il dumber tranteren plaun e di il proxim dad aut.',
    'num.count20.feedback.backward': 'La retscha va enavos: ils dumbers vegnan pli pitschens.',
    'num.count20.lesson.five':
      'Ina mesa retscha èn 5. Sche ti vesas 5 ed anc 3, èn quai 8. Uschia na stos ti betg dumbrar mintgina.',
    'num.count20.lesson.ten':
      'La retscha sura è plaina: quai èn 10. Sutvart èn 3 plattinas. 10 e 3 fan 13. En 13 stat la cifra 1 per la retscha plaina e la cifra 3 per las plattinas sutvart.',

    'num.order20.prompt.after': 'Tge dumber vegn suenter {n}?',
    'num.order20.prompt.before': 'Tge dumber vegn avant {n}?',
    'num.order20.prompt.between': 'Tge dumber manca? {row}',
    'num.order20.prompt.between.spoken': 'Tge dumber è tranter {low} e {high}?',
    'num.order20.prompt.position':
      'Qua è ina retscha: {row}. Tge è il {k, plural, =2 {segund} =3 {terz} =4 {quart} =5 {tschintgavel} =6 {sisavel} other {#.}} dumber?',
    'num.order20.prompt.read': 'Tge dumber è tar il segn da dumonda?',
    'num.order20.prompt.mark': 'Nua è il dumber {n}? Tscherna la letra.',
    'num.order20.prompt.mark.spoken':
      'Nua è il dumber {n} sin la lingia da dumbers? Tscherna la letra.',
    'num.order20.step.after': 'Il dumber suenter {n} è 1 dapli: in sigl a dretga.',
    'num.order20.step.before': 'Il dumber avant {n} è 1 damain: in sigl a sanestra.',
    'num.order20.step.after-result': 'Suenter {n} vegn {x}: {eq}',
    'num.order20.step.before-result': 'Avant {n} vegn {x}: {eq}',
    'num.order20.step.between': 'Tranter {low} e {high} è precis in dumber.',
    'num.order20.step.between-result':
      'Suenter {low} vegn {x}, suenter {x} vegn {high}. Il dumber tschertgà è {x}.',
    'num.order20.step.position':
      'Dumbra da sanestra: l’emprim dumber è {first}, il segund è {second}.',
    'num.order20.step.position-result':
      'Dumbra vinavant. Il {k, plural, =2 {segund} =3 {terz} =4 {quart} =5 {tschintgavel} =6 {sisavel} other {#.}} dumber è {x}.',
    'num.order20.step.start-at': 'Cumenza tar il proxim dumber scrit: {label}.',
    'num.order20.step.jumps':
      'Da {label} èn quai {dist, plural, one {# sigl} other {# sigls}} a {dir, select, right {dretga} other {sanestra}}.',
    'num.order20.step.read-result': '{eq}. Tar il segn da dumonda stat {x}.',
    'num.order20.step.mark-result': '{eq}. Il dumber {x} è tar la letra {letter}.',
    'num.order20.hint.after': 'Suenter vul dir: 1 dapli.',
    'num.order20.hint.before': 'Avant vul dir: 1 damain.',
    'num.order20.hint.after-line': 'Pensa a la lingia da dumbers: fa da {n} in sigl a dretga.',
    'num.order20.hint.before-line': 'Pensa a la lingia da dumbers: fa da {n} in sigl a sanestra.',
    'num.order20.hint.between': 'Dumbra da {low} fin {high}.',
    'num.order20.hint.between-next': 'Tge dumber vegn suenter {low}?',
    'num.order20.hint.position': 'Dumbra ils dumbers da sanestra: emprim, segund, terz …',
    'num.order20.hint.position-finger': 'Mussa cun il det sin mintga dumber e dumbra.',
    'num.order20.hint.nearest': 'Cumenza tar il proxim dumber scrit.',
    'num.order20.hint.count-jumps':
      'Dumbra ils sigls da {label} fin tar il segn da dumonda, betg ils stritgs.',
    'num.order20.hint.nearest-to': 'Tge dumber scrit è datiers da {x}?',
    'num.order20.hint.jumps-from':
      'Cumenza tar {label} e fa {dist, plural, one {# sigl} other {# sigls}} a {dir, select, right {dretga} other {sanestra}}.',
    'num.order20.feedback.swapped':
      '{form, select, after {Suenter {n} vul dir: in pass vinavant. Il dumber daventa pli grond.} other {Avant {n} vul dir: in pass enavos. Il dumber daventa pli pitschen.}}',
    'num.order20.feedback.lines':
      'Ti has era dumbrà il stritg tar {label}. Dumbra ils sigls da stritg a stritg.',
    'num.order20.lesson.jumps':
      'Ils dumbers èn sin ils stritgs. Da 10 fin 13 fas ti 3 sigls. Dumbra ils sigls, betg ils stritgs. Suenter 13 vegn 14: in sigl a dretga. Avant 13 vegn 12: in sigl a sanestra.',

    'num.compare20.read':
      '{rel, select, lt {{a} è pli pitschen che {b}} gt {{a} è pli grond che {b}} other {{a} è egual a {b}}}',
    'num.compare20.prompt.frames': 'Nua èn dapli plattinas: survart u sutvart?',
    'num.compare20.option.top': 'survart',
    'num.compare20.option.bottom': 'sutvart',
    'num.compare20.option.same': 'tuttina bleras',
    'num.compare20.prompt.sign': 'Metta il segn correct: {task}',
    'num.compare20.prompt.sign.spoken':
      'Tge tutga tranter {a} e {b}: pli pitschen che, pli grond che u egual?',
    'num.compare20.prompt.larger': 'Tge dumber è pli grond: {a} u {b}?',
    'num.compare20.prompt.extreme':
      '{want, select, largest {Tge dumber è il pli grond?} other {Tge dumber è il pli pitschen?}} {list}',
    'num.compare20.prompt.more':
      'Survart èn {top} plattinas, sutvart {bottom}. {ask, select, more {Quantas èn {side, select, top {survart} other {sutvart}} dapli?} other {Quantas èn {side, select, top {survart} other {sutvart}} damain?}}',
    'num.compare20.step.pairs': 'Metta las plattinas en duas retschas e furma pèrs.',
    'num.compare20.step.same': 'Mintga plattina ha in partenari: i èn tuttina bleras.',
    'num.compare20.step.no-partner':
      '{small, plural, one {# pèr} other {# pèrs}}. {diff, plural, one {# plattina n’ha} other {# plattinas n’han}} nagin partenari: {side, select, top {survart} other {sutvart}} èn dapli.',
    'num.compare20.step.more-result':
      '{eq}: {side, select, top {survart} other {sutvart}} {diff, plural, one {è # plattina} other {èn # plattinas}} {ask, select, more {dapli} other {damain}}.',
    'num.compare20.step.equal': 'Omadus dumbers èn {a}: els èn eguals.',
    'num.compare20.step.larger': 'Pia è {big} pli grond che {small}.',
    'num.compare20.step.one-ten':
      '{ones, plural, =0 {{big} è ina dieschina plaina.} other {{big} è 10 e {ones}.}} {small} n’ha nagina dieschina plaina.',
    'num.compare20.step.both-tens':
      'Omadus dumbers han ina dieschina. Cumpareglia las unitads: {a} ha {ua}, {b} ha {ub}.',
    'num.compare20.step.right': 'Sin la lingia da dumbers è {big} pli a dretga che {small}.',
    'num.compare20.step.sign-equal': 'Ti metas il segn egual: {rel}',
    'num.compare20.step.sign': 'La vart averta mussa vers il dumber pli grond: {rel}',
    'num.compare20.step.ten-first':
      'Dumbers cun ina dieschina plaina èn pli gronds che dumbers senza dieschina.',
    'num.compare20.step.order': 'Dal pli pitschen al pli grond: {chain}',
    'num.compare20.step.extreme':
      '{want, select, largest {Il dumber il pli grond è {x}.} other {Il dumber il pli pitschen è {x}.}}',
    'num.compare20.hint.pairs': 'Furma pèrs: ina plattina survart, ina sutvart.',
    'num.compare20.hint.no-partner': 'Nua restan plattinas senza partenari?',
    'num.compare20.hint.count-up':
      'Dumbra mo las plattinas senza partenari. U: quantas èn quai da {small} fin {large}?',
    'num.compare20.hint.which': 'Tge dumber è pli grond?',
    'num.compare20.hint.same-number': 'Guarda bain: èn ils dumbers differents?',
    'num.compare20.hint.full-row':
      '{ones, plural, =0 {{big} è ina retscha plaina.} other {{big} è ina retscha plaina ed anc {ones}.}} È {small} ina retscha plaina?',
    'num.compare20.hint.both-tens': 'Omadus dumbers han ina dieschina. Tgenin ha dapli unitads?',
    'num.compare20.hint.right': 'Tge dumber è pli a dretga sin la lingia da dumbers?',
    'num.compare20.hint.open-side': 'La vart averta dal segn mussa vers il dumber pli grond.',
    'num.compare20.hint.tens-first': 'Tschertga l’emprim ils dumbers cun ina dieschina plaina.',
    'num.compare20.hint.order': 'Metta ils dumbers en urden dal pli pitschen al pli grond.',
    'num.compare20.feedback.ones-only':
      'Na guarda betg mo las unitads. {big} ha ina dieschina plaina, {small} betg.',
    'num.compare20.feedback.ones-only-many':
      'Na guarda betg mo las unitads. Dumbers cun ina dieschina plaina èn pli gronds che dumbers senza dieschina.',
    'num.compare20.feedback.sign-reversed':
      'La vart averta dal segn mussa vers il dumber pli grond. Legia da sanestra a dretga.',
    'num.compare20.feedback.larger-not-difference':
      '{large} è il dumber total. I vegn tschertgà la differenza: dumbra mo las plattinas senza partenari.',
    'num.compare20.lesson.ten':
      '12 è ina retscha plaina ed anc 2. 9 n’è betg ina retscha plaina. Perquai è 12 pli grond che 9.',
    'num.compare20.lesson.sign':
      'Il segn è avert vers il dumber pli grond: {gt}. Ins legia: 12 è pli grond che 9. Al revers scriva ins {lt}: 9 è pli pitschen che 12.',
    'num.compare20.lesson.pairs':
      'Metta las plattinas en duas retschas. Furma pèrs: ina survart, ina sutvart. Nua che plattinas restan senza partenari, èn dapli. Qua restan 3: 12 è 3 dapli che 9.',

    'num.numbers-20.summary.count': 'Dumbrar fin 20',
    'num.numbers-20.summary.five': 'Ina mesa retscha èn 5. 5 e 3 fan 8.',
    'num.numbers-20.summary.ten': 'Ina retscha plaina èn 10. 10 e 3 fan 13.',
    'num.numbers-20.summary.write':
      'En 13 stat la cifra 1 per la dieschina e la cifra 3 per las unitads. La dieschina scrivas ti l’emprim.',
    'num.numbers-20.summary.order': 'Ordinar dumbers',
    'num.numbers-20.summary.line':
      'Avant 13 vegn 12, suenter 13 vegn 14. Pli a dretga vul dir pli grond.',
    'num.numbers-20.summary.jumps':
      'Sin la lingia da dumbers dumbras ti ils sigls, betg ils stritgs.',
    'num.numbers-20.summary.compare': 'Cumparegliar dumbers',
    'num.numbers-20.summary.sign': 'La vart averta dal segn mussa vers il dumber pli grond.',
    'num.numbers-20.summary.by-ten':
      'In dumber cun ina dieschina plaina è pli grond ch’in dumber senza dieschina. Han omadus ina dieschina, decidan las unitads.',
    'num.numbers-20.summary.word.ten': 'dieschina ed unitad',
    'num.numbers-20.summary.meaning.ten': '13 ha 1 dieschina e 3 unitads.',
    'num.numbers-20.summary.word.neighbours': 'il precedent ed il suandant',
    'num.numbers-20.summary.meaning.neighbours': '12 è il precedent da 13. 14 è il suandant da 13.',
    'num.numbers-20.summary.word.signs': 'pli grond che, pli pitschen che',
    'num.numbers-20.summary.meaning.signs': '{gt} e {lt}',
    'num.numbers-20.summary.word.line': 'lingia da dumbers',
    'num.numbers-20.summary.meaning.line':
      'Ina lingia cun stritgs. Ils dumbers èn en urden sin ils stritgs.',

    'num.numbers-20.use.kiosk.who': 'In uffant al kiosc',
    'num.numbers-20.use.kiosk.said':
      'In comic custa 12 francs. L’uffant ha ina bancnota da 10 francs. 12 è dapli che 10: il daner na tanscha anc betg.',
    'num.numbers-20.use.houses.who': 'En ina via',
    'num.numbers-20.use.houses.said':
      'Sin ina vart da la via èn savens ils numers da chasa pers: 2, 4, 6, 8 … Tgi che tschertga il 14, dumbra vinavant en pass da dus.',
    'num.numbers-20.use.kita.who': 'In spezialist da tgira EFZ en la canorta',
    'num.numbers-20.use.kita.said':
      'Avant che bandunar la plazza en il guaud dumbra el ils uffants: 14. Tar la canorta dumbra el anc ina giada. I ston puspè esser 14.',
    'num.numbers-20.use.parcels.who': 'Ina logistica EFZ',
    'num.numbers-20.use.parcels.said':
      'Sin la cedla da furniziun stattan 20 paquets. Ella dumbra mo 18. 18 è damain che 20: i mancan 2 paquets, ed ella annunzia quai.',
  },
}
